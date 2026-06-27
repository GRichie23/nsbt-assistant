import { useMemo, useState } from 'react'
import { knowledgeRecords, starterQuestions, topicLabels } from './data/nsbtKnowledge'
import { answerQuestion, createUserMessage, type ChatMessage } from './lib/assistant'
import './App.css'

const initialMessages: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    text:
      'Welcome to NSBT Assistant. I answer from the NSBT knowledge database and show the sources I used. Ask about programmes, admissions, fees, calendars, contacts, or affiliation.',
    sources: [knowledgeRecords[0], knowledgeRecords[1]],
  },
]

function App() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [input, setInput] = useState('')
  const [activeTopic, setActiveTopic] = useState('Overview')

  const visibleRecords = useMemo(
    () =>
      knowledgeRecords.filter((record) =>
        activeTopic === 'All' ? true : record.category === activeTopic,
      ),
    [activeTopic],
  )

  const latestSources = useMemo(() => {
    const withSources = [...messages].reverse().find((message) => message.sources?.length)
    return withSources?.sources ?? knowledgeRecords.slice(0, 3)
  }, [messages])

  const ask = (question: string) => {
    const cleanQuestion = question.trim()
    if (!cleanQuestion) return

    const userMessage = createUserMessage(cleanQuestion)
    const assistantMessage = answerQuestion(cleanQuestion)
    setMessages((current) => [...current, userMessage, assistantMessage])
    setInput('')
  }

  return (
    <main className="app-shell">
      <aside className="knowledge-rail" aria-label="NSBT knowledge database">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            NS
          </div>
          <div>
            <p>Nduom School of Business and Technology</p>
            <h1>NSBT Assistant</h1>
          </div>
        </div>

        <nav className="topic-nav" aria-label="Knowledge topics">
          {['All', ...topicLabels].map((topic) => (
            <button
              className={topic === activeTopic ? 'active' : ''}
              key={topic}
              type="button"
              onClick={() => setActiveTopic(topic)}
            >
              {topic}
            </button>
          ))}
        </nav>

        <section className="rail-section">
          <div className="section-heading">
            <span>Database</span>
            <strong>{knowledgeRecords.length} records</strong>
          </div>
          <div className="record-list">
            {visibleRecords.map((record) => (
              <article className="record-card" key={record.id}>
                <span>{record.category}</span>
                <h2>{record.title}</h2>
                <p>{record.summary}</p>
              </article>
            ))}
          </div>
        </section>
      </aside>

      <section className="chat-panel" aria-label="Chat with NSBT Assistant">
        <header className="chat-header">
          <div>
            <p>Public information assistant</p>
            <h2>Ask anything about NSBT</h2>
          </div>
          <a href="https://nsbt.edu.gh/apply/" target="_blank" rel="noreferrer">
            Apply
          </a>
        </header>

        <div className="chat-stream" aria-live="polite">
          {messages.map((message) => (
            <article className={`message ${message.role}`} key={message.id}>
              <div className="avatar" aria-hidden="true">
                {message.role === 'assistant' ? 'A' : 'You'}
              </div>
              <div className="bubble">
                {message.text.split('\n').map((line, index) =>
                  line.startsWith('- ') ? (
                    <p className="bullet" key={`${message.id}-${index}`}>
                      {line}
                    </p>
                  ) : (
                    <p key={`${message.id}-${index}`}>{line}</p>
                  ),
                )}
                {message.sources?.length ? (
                  <div className="message-sources">
                    {message.sources.map((source) => (
                      <a
                        href={source.sourceUrl}
                        key={source.id}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {source.sourceTitle}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="suggestions" aria-label="Suggested questions">
          {starterQuestions.slice(0, 6).map((question) => (
            <button key={question} type="button" onClick={() => ask(question)}>
              {question}
            </button>
          ))}
        </div>

        <form
          className="chat-input"
          onSubmit={(event) => {
            event.preventDefault()
            ask(input)
          }}
        >
          <label htmlFor="question">Question</label>
          <input
            id="question"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about admissions, programmes, fees, calendar, contacts..."
          />
          <button type="submit">Send</button>
        </form>
      </section>

      <aside className="source-panel" aria-label="Answer sources and guardrails">
        <section className="status-card">
          <span>Answer mode</span>
          <h2>Source-bound</h2>
          <p>
            The assistant retrieves from local NSBT records, cites sources, and refuses to
            guess when information is missing.
          </p>
        </section>

        <section className="source-stack">
          <div className="section-heading">
            <span>Latest sources</span>
            <strong>{latestSources.length}</strong>
          </div>
          {latestSources.map((source) => (
            <article className="source-card" key={source.id}>
              <div>
                <span>{source.category}</span>
                <strong>{source.confidence}</strong>
              </div>
              <h3>{source.title}</h3>
              <p>{source.summary}</p>
              <a href={source.sourceUrl} target="_blank" rel="noreferrer">
                Open source
              </a>
            </article>
          ))}
        </section>

        <section className="policy-card">
          <h2>Guardrails</h2>
          <p>Fees, deadlines, calendars, and requirements must be confirmed with NSBT.</p>
          <p>Private records such as grades, portal passwords, and applications stay offline.</p>
        </section>
      </aside>
    </main>
  )
}

export default App
