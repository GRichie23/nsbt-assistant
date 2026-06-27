export type KnowledgeCategory =
  | 'Overview'
  | 'Programs'
  | 'Admissions'
  | 'Fees'
  | 'Calendar'
  | 'Contact'
  | 'Governance'
  | 'News'

export type KnowledgeRecord = {
  id: string
  category: KnowledgeCategory
  title: string
  summary: string
  details: string[]
  sourceTitle: string
  sourceUrl: string
  confidence: 'high' | 'medium' | 'needs-confirmation'
  lastChecked: string
  keywords: string[]
}

export const knowledgeRecords: KnowledgeRecord[] = [
  {
    id: 'official-home',
    category: 'Overview',
    title: 'Official NSBT website',
    summary:
      'Nduom School of Business and Technology maintains its official public website at nsbt.edu.gh.',
    details: [
      'The website presents NSBT as Nduom School of Business and Technology.',
      'The site navigation includes pages for About, Academics, Admissions, News, Fees and Scholarship, FAQ, Gallery, Team, and Apply.',
      'The site uses NSBT brand colors including deep navy and warm red-orange accents.',
    ],
    sourceTitle: 'Nduom School of Business and Technology official website',
    sourceUrl: 'https://nsbt.edu.gh/',
    confidence: 'high',
    lastChecked: '2026-06-27',
    keywords: ['nsbt', 'official', 'website', 'about', 'school', 'university'],
  },
  {
    id: 'official-contact',
    category: 'Contact',
    title: 'Official contact emails',
    summary:
      'The official NSBT homepage exposes contact links for general enquiries and admissions.',
    details: [
      'General enquiries are linked to info@nsbt.edu.gh.',
      'Admissions enquiries are linked to admissions@nsbt.edu.gh.',
      'For personal application, fee, transcript, or student-record matters, users should contact NSBT directly through official channels.',
    ],
    sourceTitle: 'Nduom School of Business and Technology official website',
    sourceUrl: 'https://nsbt.edu.gh/',
    confidence: 'high',
    lastChecked: '2026-06-27',
    keywords: ['contact', 'email', 'admissions', 'info', 'office', 'help'],
  },
  {
    id: 'programs-official-links',
    category: 'Programs',
    title: 'Programs visible on the official NSBT website',
    summary:
      'The official NSBT homepage links to technology-focused bachelor programme pages.',
    details: [
      'The homepage links to BSc Information Technology Management for Business.',
      'The homepage links to BSc Information and Communication Technology.',
      'The homepage also links to a Departments/Courses page, which should be checked for current programme details before publicizing a complete list.',
    ],
    sourceTitle: 'NSBT official programmes links',
    sourceUrl: 'https://nsbt.edu.gh/',
    confidence: 'high',
    lastChecked: '2026-06-27',
    keywords: ['programmes', 'programs', 'courses', 'departments', 'bsc', 'ict', 'information technology'],
  },
  {
    id: 'ucc-affiliation',
    category: 'Governance',
    title: 'University of Cape Coast affiliation',
    summary:
      'The University of Cape Coast lists Nduom School of Business and Technology among its affiliate institutions.',
    details: [
      'UCC publishes an official affiliate-institutions page that includes Nduom School of Business and Technology.',
      'For accreditation, affiliation, and award details, users should confirm against the latest UCC and Ghana tertiary regulator records.',
      'The assistant should not infer accreditation scope beyond what the available source explicitly states.',
    ],
    sourceTitle: 'University of Cape Coast affiliate institutions',
    sourceUrl: 'https://ucc.edu.gh/aboutus/affiliate-institutions',
    confidence: 'medium',
    lastChecked: '2026-06-27',
    keywords: ['ucc', 'affiliation', 'affiliate', 'accreditation', 'governance', 'degree'],
  },
  {
    id: 'admissions-links',
    category: 'Admissions',
    title: 'Admissions and online application',
    summary:
      'The official NSBT website links to admission requirements and an online Apply page.',
    details: [
      'The official navigation includes Admission Requirements.',
      'The official navigation includes Apply.',
      'Admission requirements, deadlines, and required documents can change, so applicants should verify the current page or contact admissions@nsbt.edu.gh.',
    ],
    sourceTitle: 'NSBT official admissions pages',
    sourceUrl: 'https://nsbt.edu.gh/admission-requirements/',
    confidence: 'medium',
    lastChecked: '2026-06-27',
    keywords: ['admission', 'admissions', 'apply', 'application', 'requirements', 'deadline', 'documents'],
  },
  {
    id: 'fees-scholarship-link',
    category: 'Fees',
    title: 'Fees and scholarship page',
    summary:
      'NSBT publishes a Fees and Scholarship page in its official website navigation.',
    details: [
      'Fees, payment plans, and scholarship details are time-sensitive and should be confirmed directly with NSBT.',
      'This assistant should avoid quoting fee amounts unless the latest approved fee schedule is added to the knowledge database.',
      'For the safest answer, direct users to the official Fees and Scholarship page or NSBT admissions office.',
    ],
    sourceTitle: 'NSBT Fees and Scholarship page',
    sourceUrl: 'https://nsbt.edu.gh/fees-scholarship/',
    confidence: 'medium',
    lastChecked: '2026-06-27',
    keywords: ['fees', 'tuition', 'scholarship', 'payment', 'financial aid', 'cost'],
  },
  {
    id: 'calendar-link',
    category: 'Calendar',
    title: 'Academic calendar',
    summary:
      'The official NSBT website links to academic calendar pages, including a 2024/2025 academic calendar item.',
    details: [
      'The official navigation includes Academic Calendar.',
      'The homepage links to a 2024/2025 academic calendar news item.',
      'Academic dates can change, so the assistant should tell users to confirm current semester, reopening, registration, and examination dates with NSBT.',
    ],
    sourceTitle: 'NSBT academic calendar pages',
    sourceUrl: 'https://nsbt.edu.gh/academic-calendar/',
    confidence: 'medium',
    lastChecked: '2026-06-27',
    keywords: ['calendar', 'semester', 'reopening', 'registration', 'exam', 'orientation', 'date'],
  },
  {
    id: 'news-tvet-collaboration',
    category: 'News',
    title: 'TVET collaboration news',
    summary:
      'The official NSBT homepage links to a news item about NSBT collaborating with the Ministry of Technical, Vocational Education and Training of La Cote d Ivoire.',
    details: [
      'The news item is listed on the official NSBT homepage.',
      'Because the full article was not available in the local knowledge extraction, the assistant should summarize only the visible headline unless the article content is added later.',
    ],
    sourceTitle: 'NSBT official news item',
    sourceUrl:
      'https://nsbt.edu.gh/2025/07/the-nduom-school-of-business-and-technology-nsbt-in-collaboration-with-the-ministry-of-technical-vocational-education-and-training-tvet-of-la-cote-divoire/',
    confidence: 'needs-confirmation',
    lastChecked: '2026-06-27',
    keywords: ['news', 'tvet', 'cote d ivoire', 'collaboration', 'ministry'],
  },
  {
    id: 'faq-link',
    category: 'Overview',
    title: 'Official FAQ page',
    summary:
      'NSBT has an official FAQ page linked from the homepage navigation.',
    details: [
      'The FAQ page should be added to the knowledge database when its page content is extracted cleanly.',
      'Until then, the assistant can point users to the official FAQ page for additional public questions.',
    ],
    sourceTitle: 'NSBT FAQ page',
    sourceUrl: 'https://nsbt.edu.gh/faq/',
    confidence: 'medium',
    lastChecked: '2026-06-27',
    keywords: ['faq', 'questions', 'help', 'public'],
  },
]

export const starterQuestions = [
  'What is NSBT?',
  'What programmes does NSBT offer?',
  'How do I apply to NSBT?',
  'How can I contact admissions?',
  'Where can I find fees and scholarships?',
  'Is NSBT affiliated with UCC?',
  'Where is the academic calendar?',
  'What should I do if my question is not in the sources?',
]

export const topicLabels: KnowledgeCategory[] = [
  'Overview',
  'Programs',
  'Admissions',
  'Fees',
  'Calendar',
  'Contact',
  'Governance',
  'News',
]
