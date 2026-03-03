export type Level = 'Beginner' | 'Intermediate' | 'Expert';

export type PersonalInfo = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
  photo: string; // base64
  jobTitle: string;
};

export type Experience = {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
};

export type Education = {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  current: boolean;
  score: string;
};

export type Skill = {
  id: string;
  name: string;
  level: Level;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  link: string;
};

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  date: string;
};

export type Language = {
  id: string;
  name: string;
  proficiency: string;
};

export type CustomItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
};

export type CustomSection = {
  title: string;
  items: CustomItem[];
};

export type Settings = {
  template: 'classic' | 'modern' | 'minimal' | 'executive' | 'creative';
  color: string;
  sectionOrder: string[];
};

export type ResumeData = {
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  languages: Language[];
  hobbies: string;
  achievements: string;
  customSection: CustomSection;
  settings: Settings;
};

export const DEFAULT_SECTION_ORDER = [
  'experience',
  'education',
  'skills',
  'projects',
  'certifications',
  'languages',
  'achievements',
  'hobbies',
  'custom',
];

export const INITIAL_DATA: ResumeData = {
  personalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    photo: '',
    jobTitle: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  hobbies: '',
  achievements: '',
  customSection: {
    title: 'Custom Section',
    items: [],
  },
  settings: {
    template: 'classic',
    color: '#3b82f6', // default blue
    sectionOrder: DEFAULT_SECTION_ORDER,
  },
};
