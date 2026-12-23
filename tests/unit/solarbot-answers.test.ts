import { readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { answerSolarBot } from '../../src/lib/content/solarbot'
import { SOLARBOT_TOPICS } from '../../src/lib/content/solarbot-answers'
import { SOLARBOT_SOURCES } from '../../src/lib/content/solarbot-sources'
import { SOLARBOT_STORIES } from '../../src/lib/content/solarbot-stories'

const locales = ['fr', 'en'] as const

describe('SolarBot prepared answers', () => {
  it.each(SOLARBOT_TOPICS.flatMap(topic => locales.map(locale => [topic.question[locale], locale, topic.id] as const)))(
    'answers its own question "%s" (%s)', (question, locale, id) => {
      const answer = answerSolarBot(question, locale)
      expect(answer.topicId).toBe(id)
      expect(answer.text).toContain(SOLARBOT_TOPICS.find(topic => topic.id === id)!.answer[locale])
      expect(answer.sources.length).toBeGreaterThan(0)
    })

  it.each([
    ['pourquoi le ciel est bleu', 'blue-sky'],
    ['POURQUOI LES ETOILES BRILLENT', 'stars-shine'],
    ['Vie sur Mars ?', 'mars-life'],
    ['Pourquoi mars est rouge ?', 'mars-red'],
    ['c koi un trou noir', 'black-hole'],
    ['Est-ce qu’un trou noir peut avaler la Terre ?', 'black-hole-danger'],
    ['Combien y a-t-il de planettes ?', 'planet-count'],
    ['Quelle est la plus grosse planète ?', 'jupiter'],
    ['quelle planète est la plus chaude', 'venus'],
    ['Pourquoi Saturne a des anneaux ?', 'saturn'],
    ['Est-ce que les extraterrestres existent ?', 'aliens'],
    ['Pourquoi les astronautes flottent dans l’ISS ?', 'floating'],
    ['La Lune est à quelle distance de la Terre ?', 'moon-distance'],
    ['Qui a marché sur la Lune en premier ?', 'first-moonwalk'],
    ['Est-ce qu’un astéroïde va tomber sur la Terre ?', 'asteroid-danger'],
    ['Pourquoi les dinosaures ont disparu ?', 'dinosaurs'],
    ['Comment devenir astronaute ?', 'become-astronaut'],
    ['Quand le Soleil va-t-il mourir ?', 'sun-end'],
    ['C’est quoi une étoile filante ?', 'meteors'],
    ['Pourquoi il y a des saisons ?', 'seasons'],
    ['how hot is the sun', 'sun-heat'],
    ['Why is Pluto not a planet?', 'pluto'],
    ['Can you hear sounds in space?', 'sound'],
    ['Comment dorment les astronautes ?', 'daily-life'],
    ['Pourquoi il fait nuit ?', 'day-night'],
    ['Y a-t-il de l’eau sur Mars ?', 'mars-water'],
    ['Quelle planète a des anneaux ?', 'saturn'],
    ['What is a star?', 'star'],
    ['Combien de lunes a Saturne ?', 'moon-count'],
    ['How many moons does Jupiter have?', 'moon-count'],
  ])('understands a child’s own words: %s', (question, id) => {
    expect(answerSolarBot(question, 'fr').topicId).toBe(id)
  })

  it.each(['Quelle est la capitale de la France ?', 'Compte jusqu’à dix', 'Raconte-moi une blague', 'What is the best pizza?', '???'])(
    'admits that it has no prepared answer: %s', question => {
      const answer = answerSolarBot(question, 'fr')
      expect(answer).toMatchObject({ kind: 'unknown', topicId: null, sources: [] })
      expect(answer.text).toContain('pas de réponse préparée')
    })

  it.each([['Combien de temps dure un jour sur Saturne ?', 'saturn'], ['Combien coûte une fusée ?', 'rockets'], ['Est-ce que la Terre est ronde ?', 'earth']])(
    'warns that the answer is only close to the question: %s', (question, id) => {
      const answer = answerSolarBot(question, 'fr')
      expect(answer).toMatchObject({ kind: 'close', topicId: id })
      expect(answer.text).toMatch(/^Je n’ai pas la réponse exacte/)
    })

  it.each(['C’est quoi une comète ?', 'Parle-moi de Jupiter', 'les aurores boréales', 'Tell me about Neptune', 'What is a rocket?'])(
    'answers a simple question directly: %s', question => {
      expect(answerSolarBot(question, 'fr').kind).toBe('answer')
    })

  it('says which prepared question it is answering when the words differ', () => {
    expect(answerSolarBot('Vie sur Mars ?', 'fr').text).toMatch(/^\*\*Y a-t-il de la vie sur Mars \?\*\*/)
  })

  it('reminds children to keep personal information to themselves', () => {
    expect(answerSolarBot('Je m’appelle Lina, pourquoi Mars est rouge ?', 'fr')).toMatchObject({ kind: 'privacy', sources: [] })
    expect(answerSolarBot('My name is Lina, why is Mars red?', 'en').text).toContain('do not share')
  })

  it('keeps every answer short and sourced', () => {
    expect(new Set(SOLARBOT_TOPICS.map(topic => topic.id)).size).toBe(SOLARBOT_TOPICS.length)
    for (const item of [...SOLARBOT_TOPICS, ...SOLARBOT_STORIES]) {
      expect(item.sources.length, item.id).toBeGreaterThan(0)
      for (const id of item.sources) expect(SOLARBOT_SOURCES[id].href).toMatch(/^https:\/\//)
    }
    for (const topic of SOLARBOT_TOPICS) for (const locale of locales) expect(topic.answer[locale].split(/\s+/).length, topic.id).toBeLessThanOrEqual(90)
  })

  it('separates true stories from invented ones', () => {
    for (const story of SOLARBOT_STORIES) for (const locale of locales) {
      expect(['true', 'invented']).toContain(story.kind)
      expect(story.truth[locale].length, story.id).toBeGreaterThan(20)
    }
  })
})

describe('SolarBot without any AI service', () => {
  it('leaves no trace of an external AI in the site code', () => {
    const files: string[] = []
    const walk = (directory: string) => readdirSync(directory).forEach(name => {
      const file = path.join(directory, name)
      if (statSync(file).isDirectory()) walk(file)
      else if (/\.(ts|tsx|css)$/.test(name)) files.push(file)
    })
    walk('src')
    expect(files.filter(file => /gemini|generativelanguage/i.test(readFileSync(file, 'utf8')))).toEqual([])
  })
})
