import { ResumeData, DEFAULT_SECTION_ORDER } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const EXAMPLE_DATA: ResumeData = {
  personalInfo: {
    firstName: 'Alex',
    lastName: 'Carter',
    email: 'alex.carter@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    website: 'alexcarter.dev',
    linkedin: 'linkedin.com/in/alexcarter',
    github: 'github.com/alexcarter',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop',
    jobTitle: 'Senior Full Stack Engineer',
  },
  summary: 'Innovative and detail-oriented Senior Full Stack Engineer with over 7 years of experience building scalable web applications. Proficient in React, Node.js, and cloud architectures. Proven track record of leading cross-functional teams to deliver high-impact projects on time. Passionate about clean code, performance optimization, and mentoring junior developers.',
  experience: [
    {
      id: uuidv4(),
      company: 'TechNova Solutions',
      position: 'Senior Full Stack Engineer',
      startDate: '2020-03',
      endDate: '',
      current: true,
      description: '• Architected and developed a microservices-based e-commerce platform, increasing system scalability by 40%.\n• Led a team of 6 engineers, conducting code reviews and establishing best practices for CI/CD pipelines.\n• Optimized database queries, reducing average API response time by 25%.\n• Implemented real-time features using WebSockets, enhancing user engagement by 15%.',
    },
    {
      id: uuidv4(),
      company: 'InnovateTech',
      position: 'Software Engineer',
      startDate: '2017-06',
      endDate: '2020-02',
      current: false,
      description: '• Developed and maintained multiple React-based single-page applications for enterprise clients.\n• Integrated third-party APIs (Stripe, Twilio) to add payment processing and SMS notifications.\n• Migrated legacy monolithic architecture to AWS serverless functions, reducing hosting costs by 30%.\n• Collaborated with UX designers to implement accessible and responsive user interfaces.',
    }
  ],
  education: [
    {
      id: uuidv4(),
      institution: 'University of California, Berkeley',
      degree: 'Master of Science',
      field: 'Computer Science',
      startDate: '2015-08',
      endDate: '2017-05',
      current: false,
      score: '3.9/4.0',
    },
    {
      id: uuidv4(),
      institution: 'University of Washington',
      degree: 'Bachelor of Science',
      field: 'Software Engineering',
      startDate: '2011-08',
      endDate: '2015-05',
      current: false,
      score: '3.8/4.0',
    }
  ],
  skills: [
    { id: uuidv4(), name: 'React / Next.js', level: 'Expert' },
    { id: uuidv4(), name: 'TypeScript', level: 'Expert' },
    { id: uuidv4(), name: 'Node.js / Express', level: 'Expert' },
    { id: uuidv4(), name: 'PostgreSQL / MongoDB', level: 'Intermediate' },
    { id: uuidv4(), name: 'AWS / Docker', level: 'Intermediate' },
    { id: uuidv4(), name: 'GraphQL', level: 'Intermediate' },
  ],
  projects: [
    {
      id: uuidv4(),
      name: 'DevFlow - Developer Productivity Tool',
      description: 'An open-source Kanban board tailored for developers with GitHub integration. Built using React, Redux, and Firebase. Reached 2,000+ active users within the first month of launch.',
      link: 'github.com/alexcarter/devflow',
    },
    {
      id: uuidv4(),
      name: 'EcoTrack API',
      description: 'A RESTful API built with Node.js and Express for tracking personal carbon footprints. Features JWT authentication and rate limiting. Deployed on Heroku with automated testing via GitHub Actions.',
      link: 'github.com/alexcarter/ecotrack',
    }
  ],
  certifications: [
    {
      id: uuidv4(),
      name: 'AWS Certified Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      date: '2022-05',
    },
    {
      id: uuidv4(),
      name: 'Meta Front-End Developer Professional Certificate',
      issuer: 'Coursera',
      date: '2021-11',
    }
  ],
  languages: [
    { id: uuidv4(), name: 'English', proficiency: 'Native' },
    { id: uuidv4(), name: 'Spanish', proficiency: 'Fluent' },
    { id: uuidv4(), name: 'French', proficiency: 'Intermediate' },
  ],
  hobbies: 'Rock Climbing, Photography, Open Source Contributing, Specialty Coffee',
  achievements: '• Winner of the 2021 Global Hackathon (FinTech Category)\n• Published article on "Optimizing React Performance" in Smashing Magazine\n• Recognized as "Employee of the Year" at InnovateTech in 2019',
  customSection: {
    title: 'Volunteer Work',
    items: [
      {
        id: uuidv4(),
        title: 'Code for Good',
        subtitle: 'Mentor',
        description: 'Mentored high school students in introductory web development bootcamps, helping them build their first portfolio websites.',
      }
    ],
  },
  settings: {
    template: 'modern',
    color: '#3b82f6',
    sectionOrder: DEFAULT_SECTION_ORDER,
  },
};
