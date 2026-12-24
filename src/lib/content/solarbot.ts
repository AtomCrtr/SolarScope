import type { SiteLocale } from '@/lib/i18n/paths'
import { SOLARBOT_TOPICS, type SolarBotTopic } from '@/lib/content/solarbot-answers'
import { SOLARBOT_SOURCES, type SolarBotSource } from '@/lib/content/solarbot-sources'
import { SOLARBOT_PRIVACY_REMINDER, SOLARBOT_PRIVACY_REMINDER_EN, containsSensitivePersonalInformation } from '@/lib/security/solarbot-safety'

export type SolarBotAnswer = { kind: 'answer' | 'close' | 'unknown' | 'privacy'; topicId: string | null; text: string; sources: SolarBotSource[] }

const UNKNOWN: Record<SiteLocale, string> = {
  fr: 'Je n’ai **pas de réponse préparée** à cette question. Essaie avec un ou deux mots simples, comme « trou noir » ou « Saturne », ou choisis une question proposée. Tu peux aussi la poser à un adulte et chercher ensemble.',
  en: 'I have **no prepared answer** to this question. Try one or two simple words, such as “black hole” or “Saturn”, or pick a suggested question. You can also ask an adult and look for the answer together.',
}

const CLOSE: Record<SiteLocale, string> = {
  fr: 'Je n’ai pas la réponse exacte, mais voici ce que j’ai de plus proche.',
  en: 'I do not have the exact answer, but here is the closest one I have.',
}

/** Words that say nothing about the subject of a question. */
const EMPTY_WORDS = new Set(('c ce cest est es quoi koi que qu qui quel quelle un une le la les l d de du des dans sur a au aux et ou y il elle on t tu te toi moi m me je j peux dis '
  + 'pourquoi comment parle explique raconte sont fait sert s se si boreale boreales polaire polaires planete '
  + 'what is are the an of in on do does why how tell about me i you please explain planet').split(' '))

function words(value: string): string[] {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
}

/** One letter added, missing or changed: children often write “planette” or “astronote”. */
function isOneTypoAway(left: string, right: string): boolean {
  if (Math.abs(left.length - right.length) > 1) return false
  let start = 0
  while (start < left.length && left[start] === right[start]) start += 1
  let end = 0
  while (end < Math.min(left.length, right.length) - start && left.at(-1 - end) === right.at(-1 - end)) end += 1
  return Math.max(left.length, right.length) - start - end <= 1
}

function matchesWord(word: string, expected: string): boolean {
  if (expected.endsWith('*')) return word.startsWith(expected.slice(0, -1))
  if (word === expected || word === `${expected}s` || word === `${expected}x`) return true
  // Short words are too close to each other to guess a typo.
  return expected.length >= 7 && isOneTypoAway(word.replace(/s$/, ''), expected)
}

type Match = { topic: SolarBotTopic; points: number; exact: boolean }

/** The most precise match wins: more words first, then longer ones. */
function bestMatch(asked: string[]): Match | undefined {
  return SOLARBOT_TOPICS.flatMap(topic => topic.match.map(entry => ({ topic, entry, expected: entry.split(' ') })))
    .filter(({ expected }) => expected.every(item => asked.some(word => matchesWord(word, item))))
    .map(({ topic, entry, expected }) => ({
      topic,
      points: expected.length * 100 + entry.length,
      // A single word such as “Saturn” is not enough when the question asks for something else about it.
      exact: expected.length > 1 || asked.every(word => EMPTY_WORDS.has(word) || matchesWord(word, expected[0])),
    }))
    .sort((left, right) => right.points - left.points)[0]
}

/** Answers on the device, from prepared texts only: the question never leaves the browser. */
export function answerSolarBot(question: string, locale: SiteLocale): SolarBotAnswer {
  if (containsSensitivePersonalInformation(question)) {
    return { kind: 'privacy', topicId: null, text: locale === 'en' ? SOLARBOT_PRIVACY_REMINDER_EN : SOLARBOT_PRIVACY_REMINDER, sources: [] }
  }

  const asked = words(question)
  const prepared = SOLARBOT_TOPICS.find(topic => Object.values(topic.question).some(item => words(item).join(' ') === asked.join(' ')))
  const match = prepared ? undefined : bestMatch(asked)
  const topic = prepared ?? match?.topic
  if (!topic) return { kind: 'unknown', topicId: null, text: UNKNOWN[locale], sources: [] }

  const close = match?.exact === false
  return {
    kind: close ? 'close' : 'answer',
    topicId: topic.id,
    text: [close && CLOSE[locale], match && `**${topic.question[locale]}**`, topic.answer[locale]].filter(Boolean).join('\n'),
    sources: topic.sources.map(id => SOLARBOT_SOURCES[id]),
  }
}
