import { knowledgeRecords, type KnowledgeRecord } from '../data/nsbtKnowledge'

export type ChatMessage = {
  id: string
  role: 'assistant' | 'user'
  text: string
  sources?: KnowledgeRecord[]
}

type RankedRecord = {
  record: KnowledgeRecord
  score: number
}

const unavailableAnswer =
  'I do not have that information in the NSBT sources available to me. For the most accurate answer, please contact NSBT directly through the official website or admissions@nsbt.edu.gh.'

const sensitivePattern =
  /(my|mine|personal|password|portal|grade|grades|transcript|receipt|payment status|application status|student id|index number)/i

const tokenize = (input: string) =>
  input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 2)

const recordText = (record: KnowledgeRecord) =>
  [
    record.category,
    record.title,
    record.summary,
    record.details.join(' '),
    record.keywords.join(' '),
  ]
    .join(' ')
    .toLowerCase()

export const findRelevantRecords = (question: string, limit = 3) => {
  const tokens = tokenize(question)

  return knowledgeRecords
    .map<RankedRecord>((record) => {
      const haystack = recordText(record)
      const keywordHits = record.keywords.reduce(
        (sum, keyword) => sum + (question.toLowerCase().includes(keyword) ? 3 : 0),
        0,
      )
      const tokenHits = tokens.reduce(
        (sum, token) => sum + (haystack.includes(token) ? 1 : 0),
        0,
      )
      const categoryHit = question
        .toLowerCase()
        .includes(record.category.toLowerCase())
        ? 2
        : 0

      return {
        record,
        score: keywordHits + tokenHits + categoryHit,
      }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.record)
}

export const answerQuestion = (question: string): ChatMessage => {
  const trimmed = question.trim()

  if (!trimmed) {
    return {
      id: crypto.randomUUID(),
      role: 'assistant',
      text: 'Ask me a question about NSBT admissions, programmes, fees, contacts, calendar, or official sources.',
    }
  }

  if (sensitivePattern.test(trimmed)) {
    return {
      id: crypto.randomUUID(),
      role: 'assistant',
      text:
        'I cannot access or verify personal student records, portal accounts, applications, grades, transcripts, or payments. Please contact the appropriate NSBT office directly for help with private records.',
      sources: [knowledgeRecords.find((record) => record.id === 'official-contact')].filter(
        Boolean,
      ) as KnowledgeRecord[],
    }
  }

  const sources = findRelevantRecords(trimmed)

  if (sources.length === 0) {
    return {
      id: crypto.randomUUID(),
      role: 'assistant',
      text: unavailableAnswer,
    }
  }

  const lead = 'Based on the NSBT information available to me:'
  const facts = sources
    .flatMap((source) => [source.summary, ...source.details.slice(0, 2)])
    .filter(Boolean)
    .slice(0, 5)

  const hasTimeSensitiveSource = sources.some((source) =>
    ['Admissions', 'Fees', 'Calendar'].includes(source.category),
  )

  const caution = hasTimeSensitiveSource
    ? '\n\nPlease confirm time-sensitive details such as fees, deadlines, semester dates, and requirements directly with NSBT.'
    : ''

  return {
    id: crypto.randomUUID(),
    role: 'assistant',
    text: `${lead}\n\n${facts.map((fact) => `- ${fact}`).join('\n')}${caution}`,
    sources,
  }
}

export const createUserMessage = (text: string): ChatMessage => ({
  id: crypto.randomUUID(),
  role: 'user',
  text,
})
