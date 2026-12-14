// All site content lives here. Edit this file to update the portfolio.
// Sources: CV (Dec 2026) and LinkedIn profile export.

export const profile = {
  name: 'Sarah Khan',
  role: 'Software Engineer',
  location: 'Faisalabad, Pakistan',
  intro: 'Software engineer building speech pipelines, LLM agents and vision models',
  email: 'sarahkhan8040@gmail.com',
  github: 'https://github.com/Sarahkh4',
  linkedin: 'https://www.linkedin.com/in/sarah-khan-saeed/',
}

export type Recognition = { title: string; detail: string; href?: string }

export const recognition: Recognition[] = [
  {
    title: 'Section Leader, Stanford Code in Place',
    detail: 'Selected twice from 30,000+ applicants',
    href: 'https://digitalcredential.stanford.edu/check/9C3A88FCBE3B99D74FD0D66AD5A58239F0A7CDD61FBB81FC57660818A5EF6376VmZjTzFmdGFFKzlaemhJZVg0TkVMNURMRlBQRHl0SHU4UE1jRmw0eVlCRE80R1gx',
  },
  {
    title: 'Harvard CS50x Puzzle Day',
    detail: 'Two-time winner',
    href: 'https://cs50.harvard.edu/certificates/78a3dd4d-322f-4026-a618-aa0ae252868c',
  },
  {
    title: '1st place, Final Year Project Poster Competition',
    detail: 'Among all graduating students',
    href: 'https://www.linkedin.com/posts/sarah-khan-saeed_techfest-poster-competition-activity-7288248588395028480-qU0d',
  },
  {
    title: 'Merit scholarship & PM Laptop Scheme',
    detail: 'Awarded for academic standing',
  },
]

export type PipelineStage = { label: string; tools: string }

export type Project = {
  id: string
  name: string
  tagline: string
  context: string
  summary: string
  points: string[]
  stack: string[]
  link: { label: string; href: string }
}

export const podlingo: Project & { pipeline: PipelineStage[]; outputs: string[] } = {
  id: 'podlingo',
  name: 'PodLingo',
  tagline: 'Transcribe, translate and summarise any recording',
  context: 'Final year project, 2025',
  summary:
    'A web platform that takes a video, podcast or YouTube link and returns a transcript and summaries in the listener’s own language.',
  points: [
    'Accepts uploaded video and audio files, or a YouTube URL',
    'Produces four outputs: full transcript, bullet summary, medium summary and detailed summary',
    'Translates every output into the user’s preferred language',
    'Won 1st place in the university’s final year poster competition',
  ],
  pipeline: [
    { label: 'Ingest', tools: 'yt-dlp, Pydub' },
    { label: 'Transcribe', tools: 'Whisper' },
    { label: 'Summarise', tools: 'BART' },
    { label: 'Translate', tools: 'Deep Translator' },
  ],
  outputs: ['Transcript', 'Bullets', 'Medium', 'Detailed'],
  stack: ['Python', 'Flask', 'React', 'Node.js', 'Whisper', 'BART'],
  link: {
    label: 'Project document',
    href: 'https://docs.google.com/document/d/1nlPJvZKyy2TwNex91Y2xifQS_SNATBp39R73H84PV0Y/edit',
  },
}

export const cornscan: Project & {
  metrics: { label: string; value: string }[]
  stages: { blocks: number; channels: number }[]
} = {
  id: 'cornscan',
  name: 'CornScan',
  tagline: 'Corn leaf disease classification',
  context: 'Personal project',
  summary:
    'A ResNet-34 written and trained from scratch in PyTorch to tell apart four corn leaf conditions from field photographs.',
  points: [
    'Implemented residual blocks and projection shortcuts by hand, without pretrained weights',
    'Custom training loop with Adam and learning-rate scheduling',
    'Cleaned the dataset, removed duplicates and split it without leakage between sets',
  ],
  metrics: [
    { label: 'Test accuracy', value: '89.67%' },
    { label: 'Macro F1', value: '0.86' },
    { label: 'Classes', value: '4' },
  ],
  // Standard ResNet-34 layout: residual blocks per stage and output channels.
  stages: [
    { blocks: 3, channels: 64 },
    { blocks: 4, channels: 128 },
    { blocks: 6, channels: 256 },
    { blocks: 3, channels: 512 },
  ],
  stack: ['PyTorch', 'NumPy', 'Pandas', 'scikit-learn', 'Matplotlib'],
  link: { label: 'Source on GitHub', href: 'https://github.com/Sarahkh4/CornScan' },
}

export type Hackathon = {
  project: string
  event: string
  description: string
  stack: string
  href: string
}

export const hackathons: Hackathon[] = [
  {
    project: 'Medical Assist AI',
    event: 'Raise Your Hack',
    description:
      'Privacy-first healthcare assistant that accepts text, voice and images for preliminary triage',
    stack: 'Groq, LLaMA, Whisper, EfficientNet, ResNet',
    href: 'https://lablab.ai/event/raise-your-hack/rasie-your-hack-blackbox-ai-track/medical-assist-ai',
  },
  {
    project: 'ThinkForge',
    event: '/execute: AI Genesis',
    description:
      'Generates step-by-step learning paths with curated resources from a learner’s goals',
    stack: 'Gemini 2.0 Flash, LangGraph, LangChain',
    href: 'https://lablab.ai/event/execute-ai-genesis/neuranova/thinkforge',
  },
  {
    project: 'Skill-Bridge',
    event: 'Gemma 2 AI Challenge',
    description: 'Mock interviews, resume analysis and career guidance in one platform',
    stack: 'React, Node.js, Gemma2-9b-it',
    href: 'https://lablab.ai/event/gemma-2-ai-challenge/skillbridge/skillbridge',
  },
  {
    project: 'FormEase',
    event: 'Doge AI Hackathon',
    description:
      'Auto-fills and validates forms using an LLM plus database lookups to cut manual data entry',
    stack: 'Python, Groq, OpenAI, Streamlit',
    href: 'https://lablab.ai/event/doge-ai-hackathon/ai-warriors/formease',
  },
]

export type Role = {
  company: string
  title: string
  period: string
  place: string
  points: string[]
}

export const experience: Role[] = [
  {
    company: 'CyberGen',
    title: 'Software Engineer',
    period: 'Jul 2026 to present',
    place: 'Florida, USA (remote)',
    points: [
      'Build and maintain full-stack applications, backend services, APIs and automated workflows',
      'Integrate third-party services and manage data exchange across platforms',
      'Turn business requirements into working systems, from analysis to deployment',
    ],
  },
  {
    company: 'Tech-Studio Corporation',
    title: 'Back End Developer',
    period: 'Apr 2024 to Feb 2025',
    place: 'Lahore, Pakistan',
    points: [
      'Developed web applications with PHP, MySQL, Node.js and Python',
      'Designed and optimised MySQL schemas and session handling',
      'Mentored junior developers on a cross-functional team',
    ],
  },
  {
    company: 'TECH-HUB IT Agency',
    title: 'Full Stack Developer',
    period: 'Oct 2023 to Mar 2024',
    place: 'Faisalabad, Pakistan',
    points: [
      'Worked across front end and back end on live client projects',
      'Built PHP backends, MySQL databases and WordPress themes',
    ],
  },
]

export type Teaching = {
  org: string
  role: string
  period: string
  text: string
  href?: string
}

export const teaching: Teaching[] = [
  {
    org: 'Stanford Code in Place',
    role: 'Section Leader',
    period: '2025 to 2026',
    text: 'Taught Stanford’s CS106A introduction to Python to students from ten countries, covering Karel, console and graphics programming, and data structures.',
    href: 'https://www.linkedin.com/posts/sarah-khan-saeed_codeinplace-stanfordcip-python-activity-7334547652480532481-15ma',
  },
  {
    org: 'iCodeGuru',
    role: 'Trainer',
    period: '2026',
    text: 'Coached 50+ students in data structures and algorithms through LeetCode problems: two pointers, sliding window, binary search, stacks.',
    href: 'https://www.linkedin.com/posts/sarah-khan-saeed_announcement-icodeguru-is-excited-activity-7428118878922252288-OU-M',
  },
  {
    org: 'NASA Space Apps Challenge',
    role: 'Mentor',
    period: 'Nov 2026',
    text: 'Helped hackathon teams sharpen their ideas and work through the build.',
    href: 'https://www.linkedin.com/posts/sarah-khan-saeed_our-mentors-introducing-our-nsaf-mentors-activity-7526978600529686528-cdrd/',
  },
  {
    org: 'IGI Global',
    role: 'Peer Reviewer',
    period: '2026',
    text: 'Reviewed two chapters for “AI Applications, Tools, and Algorithms for Advancing Library Sciences”, on citation-impact prediction and TinyML for smart libraries.',
  },
]

export const education = {
  school: 'University of Agriculture, Faisalabad',
  degree: 'BS Software Engineering',
  period: '2021 to 2025',
  standing: 'CGPA 3.66 / 4, top 5 in class',
  coursework: [
    'Machine Learning',
    'Natural Language Processing',
    'Big Data Analytics',
    'Agent-based Software Engineering',
    'Operating Systems',
  ],
}

export const skills: { group: string; items: string }[] = [
  { group: 'Languages', items: 'Python, JavaScript, C++, PHP, SQL' },
  { group: 'AI & ML', items: 'PyTorch, LangChain, LangGraph, scikit-learn, pandas, NumPy' },
  { group: 'Backend', items: 'FastAPI, Flask, Node.js, MySQL, SQL Server' },
  { group: 'Frontend', items: 'React, HTML, CSS, Tailwind CSS' },
  { group: 'Tooling', items: 'Git, GitHub, Docker' },
]
