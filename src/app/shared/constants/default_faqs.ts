import { Faq } from "../models/faq";

export const DEFAULT_FAQS: readonly Faq[] = [
  {
    id: 'portfolio',
    question: 'What is this portfolio about?',
    answer: 'This is my personal portfolio, created to share my work, skills, and approach to modern software development.'
  },
  {
    id: 'projects',
    question: 'What projects can I explore?',
    answer: 'Visit the Projects page to browse selected work and learn more about the ideas and technologies behind each project.'
  },
  {
    id: 'technology',
    question: 'What technologies do you work with?',
    answer: 'I build web applications with modern tools including Angular, TypeScript, and SCSS. Each project highlights the tools used.'
  },
  {
    id: 'contact',
    question: 'How can I reach out to Kranthi?',
    answer: 'Email Kranthi at kranthia24@gmail.com.'
  }
]
