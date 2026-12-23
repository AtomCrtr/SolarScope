'use client'

import { Fragment, useState, useRef, useEffect } from 'react'
import SpaceIcon from '@/components/ui/SpaceIcon'

import KidsGuide from '@/components/learning/KidsGuide'
import SolarBotSourceLinks from '@/components/assistant/SolarBotSourceLinks'
import { answerSolarBot } from '@/lib/content/solarbot'
import { SOLARBOT_THEMES, SOLARBOT_TOPICS } from '@/lib/content/solarbot-answers'
import { SOLARBOT_SOURCES, type SolarBotSource } from '@/lib/content/solarbot-sources'
import { SOLARBOT_STORIES } from '@/lib/content/solarbot-stories'
import { useSiteLocale } from '@/components/layout/LanguageToggle'
import type { SiteLocale } from '@/lib/i18n/paths'

interface Message {
    role: 'user' | 'bot'
    text: string
    time: string
    sources?: SolarBotSource[]
}

const QUICK_TOPICS = ['stars-shine', 'black-hole', 'mars-life', 'telescopes', 'galaxy', 'moon-phases', 'planet-count', 'star-birth']

function questionOf(id: string, locale: SiteLocale) {
    return SOLARBOT_TOPICS.find(topic => topic.id === id)!.question[locale]
}

const COPY = {
    fr: {
        time: 'fr-FR', now: 'maintenant',
        welcome: 'Bonjour ! Je suis **SolarBot**, ton compagnon spatial.\n\nJe ne suis pas une intelligence artificielle : je choisis parmi des réponses **déjà écrites** à partir de pages de la NASA. Pose-moi une question à la fois, ou choisis-en une dans la liste. Si je ne sais pas, je te le dirai !',
        subtitle: 'Pose une question sur l’espace, ou lis une petite histoire. Chaque réponse indique ses sources.',
        badge: 'Réponses préparées, sans IA', all: 'Voir toutes les questions', tabs: { chat: 'Questions', story: 'Histoires' }, inputLabel: 'Question pour SolarBot', placeholder: 'Pose ta question sur l’espace…', send: 'Envoyer la question', clear: 'Effacer la conversation', clearTitle: 'Effacer',
        storiesTitle: 'Histoires de l’espace', storiesText: 'Choisis une histoire à lire. À la fin, découvre ce qui est vrai et ce qui est inventé.',
        kind: { true: 'Histoire vraie', invented: 'Histoire inventée' }, truth: 'Vrai ou inventé ?',
        privacy: 'Tes questions restent dans ton navigateur : elles ne sont envoyées nulle part et s’effacent quand tu quittes la page. Garde tout de même l’habitude de ne jamais écrire ton nom, ton adresse ou ton école sur Internet.',
    },
    en: {
        time: 'en-GB', now: 'now',
        welcome: 'Hello! I am **SolarBot**, your space companion.\n\nI am not an artificial intelligence: I choose from answers that were **already written** using NASA pages. Ask me one question at a time, or pick one from the list. If I do not know, I will tell you!',
        subtitle: 'Ask a question about space, or read a short story. Every answer names its sources.',
        badge: 'Prepared answers, no AI', all: 'See all the questions', tabs: { chat: 'Questions', story: 'Stories' }, inputLabel: 'Question for SolarBot', placeholder: 'Ask your question about space…', send: 'Send the question', clear: 'Clear the conversation', clearTitle: 'Clear',
        storiesTitle: 'Space stories', storiesText: 'Choose a story to read. At the end, find out what is true and what is made up.',
        kind: { true: 'True story', invented: 'Made-up story' }, truth: 'True or made up?',
        privacy: 'Your questions stay in your browser: they are not sent anywhere and disappear when you leave the page. Still, keep the habit of never writing your name, your address or your school on the Internet.',
    },
}

function FormattedText({ text }: { text: string }) {
    return (
        <>
            {text.split('\n').map((line, lineIndex) => (
                <Fragment key={`${lineIndex}-${line}`}>
                    {lineIndex > 0 && <br />}
                    {line.split(/(\*\*[^*]+\*\*)/g).map((part, partIndex) => (
                        part.startsWith('**') && part.endsWith('**')
                            ? <strong key={partIndex}>{part.slice(2, -2)}</strong>
                            : <Fragment key={partIndex}>{part}</Fragment>
                    ))}
                </Fragment>
            ))}
        </>
    )
}

export default function SolarBotPage() {
    const locale = useSiteLocale()
    const t = COPY[locale]
    // The welcome message is not stored: it follows the page language.
    const [conversation, setConversation] = useState<Message[]>([])
    const messages: Message[] = [{ role: 'bot', text: t.welcome, time: t.now }, ...conversation]
    const [input, setInput] = useState('')
    const [tab, setTab] = useState<'chat' | 'story'>('chat')
    const [storyIndex, setStoryIndex] = useState(0)
    const story = SOLARBOT_STORIES[storyIndex]
    const messagesRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (conversation.length === 0) return
        const panel = messagesRef.current
        // Show the question and the start of its answer: a long answer is read from the top.
        const question = panel?.children[conversation.length - 1]
        if (panel && question) panel.scrollBy({ top: question.getBoundingClientRect().top - panel.getBoundingClientRect().top - 16, behavior: 'smooth' })
    }, [conversation])

    const sendMessage = (text?: string) => {
        const question = (text || input).trim()
        if (!question) return
        setInput('')
        const time = new Date().toLocaleTimeString(t.time, { hour: '2-digit', minute: '2-digit' })
        const answer = answerSolarBot(question, locale)
        setConversation(prev => [...prev, { role: 'user', text: question, time }, { role: 'bot', text: answer.text, sources: answer.sources, time }])
        // The full list sits below the conversation: bring the answer back into view.
        messagesRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }

    return (
        <div className="container" style={{ paddingTop: '3rem', paddingBottom: '6rem', maxWidth: 860 }}>
            <div className="page-header motion-enter">
                <div className="badge solarbot-hero-status" style={{ background: 'rgba(142, 197, 255, 0.12)', color: 'var(--nebula)', borderColor: 'rgba(142, 197, 255, 0.25)' }}>
                    <SpaceIcon name="robot" size={18} className="inline-icon" /> {t.badge}
                </div>
                <h1 className="page-title">SolarBot</h1>
                <p className="page-subtitle">{t.subtitle}</p>
            </div>

            <KidsGuide topic="solarbot" />

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', marginBottom: '2rem' }}>
                {(['chat', 'story'] as const).map(id => (
                    <button key={id} aria-pressed={tab === id} onClick={() => setTab(id)} style={{
                        padding: '0.6rem 1.5rem', borderRadius: 10, fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer',
                        background: tab === id ? 'var(--sun)' : 'rgba(255,255,255,0.04)',
                        color: tab === id ? 'var(--ink)' : 'var(--text-muted)',
                        border: tab === id ? 'none' : '1px solid rgba(255,255,255,0.07)',
                    }}>{t.tabs[id]}</button>
                ))}
            </div>

            <>
                {tab === 'chat' ? (
                    <div className="motion-enter" key="chat">
                        {/* Quick questions */}
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '1.5rem' }}>
                            {QUICK_TOPICS.map(id => questionOf(id, locale)).map(q => (
                                <button key={q} onClick={() => sendMessage(q)} style={{
                                    padding: '0.4rem 0.875rem', borderRadius: 999, fontSize: '0.78rem', cursor: 'pointer',
                                    background: 'var(--card-2)', color: 'var(--nebula)',
                                    border: '1px solid var(--orbit)', fontWeight: 500,
                                    transition: 'all 0.15s',
                                }}>{q}</button>
                            ))}
                        </div>

                        {/* Chat window */}
                        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                            {/* Messages */}
                            <div ref={messagesRef} aria-live="polite" style={{ height: 420, overflowY: 'auto', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {messages.map((msg, i) => (
                                    <div className="motion-enter" key={i} style={{ display: 'flex', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row', gap: '0.75rem', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                                        <div style={{
                                            width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                                            background: msg.role === 'bot' ? 'var(--sun)' : 'linear-gradient(135deg, #0f172a, #1e293b)',
                                            border: msg.role === 'bot' ? '2px solid rgba(142, 197, 255, 0.4)' : '2px solid rgba(255,255,255,0.1)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem'
                                        }}>
                                            <SpaceIcon name={msg.role === 'bot' ? 'robot' : 'child'} size={20} />
                                        </div>
                                        <div style={{ maxWidth: '75%' }}>
                                            <div style={{
                                                padding: '0.875rem 1rem', borderRadius: msg.role === 'user' ? '1rem 1rem 0 1rem' : '1rem 1rem 1rem 0',
                                                background: msg.role === 'user' ? '#2a3566' : 'rgba(255,255,255,0.05)',
                                                border: msg.role === 'bot' ? '1px solid rgba(255,255,255,0.07)' : 'none',
                                                color: 'var(--text)', fontSize: '0.88rem', lineHeight: 1.7,
                                            }}><FormattedText text={msg.text} /></div>
                                            {msg.role === 'bot' && <SolarBotSourceLinks sources={msg.sources} />}
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', textAlign: msg.role === 'user' ? 'right' : 'left' }}>{msg.time}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Input */}
                            <div style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.07)', display: 'flex', gap: '0.75rem' }}>
                                <input
                                    aria-label={t.inputLabel}
                                    value={input}
                                    onChange={e => setInput(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                                    placeholder={t.placeholder}
                                    maxLength={300}
                                    style={{
                                        flex: 1, padding: '0.75rem 1rem', borderRadius: 12, fontSize: '0.9rem',
                                        background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                                        color: 'var(--text)', outline: 'none',
                                    }}
                                />
                                <button aria-label={t.send} onClick={() => sendMessage()} disabled={!input.trim()} style={{
                                    padding: '0.75rem 1.25rem', borderRadius: 12, fontWeight: 700,
                                    background: 'var(--sun)',
                                    color: 'var(--ink)', border: 'none', cursor: 'pointer', fontSize: '1rem',
                                    opacity: !input.trim() ? 0.5 : 1,
                                }}><SpaceIcon name="rocket" size={18} className="inline-icon" /></button>
                                {conversation.length > 0 && (
                                    <button aria-label={t.clear} onClick={() => setConversation([])} title={t.clearTitle} style={{
                                        padding: '0.75rem', borderRadius: 12, background: 'rgba(239,68,68,0.1)',
                                        color: '#f87171', border: '1px solid rgba(239,68,68,0.2)', cursor: 'pointer',
                                    }}><SpaceIcon name="trash" size={18} className="inline-icon" /></button>
                                )}
                            </div>
                        </div>

                        <details className="card solarbot-all-questions">
                            <summary>{t.all} ({SOLARBOT_TOPICS.length})</summary>
                            {SOLARBOT_THEMES.map(theme => (
                                <section key={theme.id}>
                                    <h2>{theme.label[locale]}</h2>
                                    <ul>
                                        {SOLARBOT_TOPICS.filter(topic => topic.theme === theme.id).map(topic => (
                                            <li key={topic.id}><button type="button" onClick={() => sendMessage(topic.question[locale])}>{topic.question[locale]}</button></li>
                                        ))}
                                    </ul>
                                </section>
                            ))}
                        </details>
                    </div>
                ) : (
                    <div className="motion-enter" key="story">
                        <div className="card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
                            <h2 className="section-title" style={{ color: '#c084fc' }}>{t.storiesTitle}</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{t.storiesText}</p>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem', marginBottom: '1.5rem' }}>
                                {SOLARBOT_STORIES.map((item, i) => (
                                    <button key={item.id} aria-pressed={storyIndex === i} onClick={() => setStoryIndex(i)} style={{
                                        padding: '0.875rem', borderRadius: 12, cursor: 'pointer', textAlign: 'center',
                                        background: storyIndex === i ? 'linear-gradient(135deg, rgba(142, 197, 255, 0.2), rgba(142, 197, 255, 0.2))' : 'rgba(255,255,255,0.04)',
                                        border: `1px solid ${storyIndex === i ? 'rgba(142, 197, 255, 0.4)' : 'rgba(255,255,255,0.07)'}`,
                                        color: storyIndex === i ? 'var(--text)' : 'var(--text-muted)', fontWeight: 600, fontSize: '0.82rem',
                                    }}>
                                        <div style={{ marginBottom: '0.3rem' }}><SpaceIcon name={item.icon} size={24} /></div>
                                        {item.title[locale]}
                                    </button>
                                ))}
                            </div>

                            <article className="motion-enter" key={story.id} style={{
                                padding: '1.5rem', borderRadius: '1rem',
                                background: 'rgba(142, 197, 255, 0.06)', border: '1px solid var(--orbit)',
                                borderLeft: '4px solid var(--sun)',
                            }}>
                                <h3 style={{ color: '#c084fc', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>
                                    <SpaceIcon name={story.icon} size={18} className="inline-icon" /> {story.title[locale]}
                                </h3>
                                <p className="badge" style={{ marginBottom: '1rem' }}>{t.kind[story.kind]}</p>
                                <div style={{ color: 'var(--text-subtle)', lineHeight: 1.85, fontSize: '0.95rem' }}><FormattedText text={story.text[locale]} /></div>
                                <p style={{ marginTop: '1.25rem', color: 'var(--text)', lineHeight: 1.7, fontSize: '0.9rem' }}><strong>{t.truth}</strong> {story.truth[locale]}</p>
                                <SolarBotSourceLinks sources={story.sources.map(id => SOLARBOT_SOURCES[id])} />
                            </article>
                        </div>
                    </div>
                )}
            </>

            {/* Privacy note */}
            <div style={{
                marginTop: '1.5rem', padding: '1rem 1.25rem', borderRadius: '0.875rem',
                background: 'rgba(142, 197, 255, 0.06)', border: '1px solid rgba(142, 197, 255, 0.15)',
            }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', lineHeight: 1.6 }}>
                    <SpaceIcon name="lock" size={18} className="inline-icon" /> {t.privacy}
                </p>
            </div>
        </div>
    )
}
