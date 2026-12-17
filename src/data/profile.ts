export const site = {
  name: 'Jean Marie Gatare',
  firstName: 'Jean Marie',
  role: 'Software Developer',
  headline: 'Co-Founder  (Kwanda Group)',
  location: 'Kigali City, Rwanda',
  // TODO: replace with your real contact email before publishing.
  email: 'gatarepatrick05@gmail.com',
  phone: '+250 791 723 030',
  phoneHref: '+250791723030',
  linkedin: 'https://www.linkedin.com/in/jean-marie-gatare/',
  linkedinLabel: 'linkedin.com/in/jean-marie-gatare',
  github: 'https://github.com/gary-glacker',
  githubLabel: 'github.com/gary-glacker',
  companyUrl: 'https://www.kwandacorporation.org',
  companyLinkedIn: 'https://www.linkedin.com/company/kwanda-group',
  profilePhoto: '/images/portrait.webp',
}

export const roles = [
  'Software Developer',
  'Co-Founder ',
  'Full-Stack Builder',
  'Community Leader',
  'Problem Solver',
]

export interface CompanyLogo {
  initials: string
  from: string
  to: string
  image?: string
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  companyTag?: string
  period: string
  location?: string
  type: string
  summary: string
  highlights: string[]
  link?: string
  current?: boolean
  logo: CompanyLogo
}

export const experiences: ExperienceItem[] = [
  {
    id: 'kwandacorporation',
    role: 'Co-Founder',
    company: 'Kwanda Corporation',
    companyTag: 'Software Development',
    period: '2023 ? Present',
    location: 'Kigali, Rwanda',
    type: 'Entrepreneurship',
    summary:
      'Co-founded and lead a Kigali-based software company building websites, mobile apps, and complete digital products for businesses across Rwanda and beyond.',
    highlights: [
      'Lead a team delivering graphic design, web development, mobile apps, and video production.',
      'Define the product roadmap, client relationships, and technical architecture for every project.',
      'Grow the business into a trusted digital partner, expanding capabilities every year.',
    ],
    link: 'https://www.linkedin.com/company/kwanda-group',
    current: true,
    logo: { initials: 'KC', from: '#6366f1', to: '#22d3ee', image: '/images/kwanda-group-logo.webp' },
  },
  {
    id: 'unmute',
    role: 'Rwanda Nation Director',
    company: 'UNMUTE',
    companyTag: 'Community & Leadership',
    period: 'Jul 2024 ? Aug 2025',
    location: 'Rwanda',
    type: 'Leadership',
    summary:
      "Directed UNMUTE's operations in Rwanda, championing youth voice, creativity, and technology as tools for positive change.",
    highlights: [
      'Represented UNMUTE nationally, coordinating programs with young leaders and creators.',
      'Empowered youth to explore technology, music, and innovation as career paths.',
    ],
    logo: { initials: 'UM', from: '#a855f7', to: '#ec4899', image: '/images/logo-unmute.jpg' },
  },
  {
    id: 'unfounders',
    role: 'Ambassador',
    company: 'unfounders',
    companyTag: 'Community',
    period: '2025 ? Present',
    location: 'Remote',
    type: 'Community',
    summary:
      'Ambassador for unfounders, connecting with founders and builders to grow an international community of creators.',
    highlights: [
      'Share and promote resources that help founders and developers turn ideas into products.',
      'Build bridges between the Rwandan tech ecosystem and the global startup community.',
    ],
    link: 'https://unfounders.com',
    logo: { initials: 'uf', from: '#f97316', to: '#facc15', image: '/images/unfounders-logo.webp' },
  },
  {
    id: 'nyas',
    role: 'Young Member',
    company: 'The New York Academy of Sciences',
    companyTag: 'Science & Learning',
    period: '2022 ? 2023',
    location: 'Global',
    type: 'Membership',
    summary:
      'Part of a global community of young scientists, innovators, and thinkers advancing knowledge and collaborative problem-solving.',
    highlights: [
      'Engage with cutting-edge research in science and technology.',
      'Network with young professionals from around the world.',
    ],
    link: 'https://www.nyas.org',
    logo: { initials: 'NY', from: '#3b82f6', to: '#f59e0b', image: '/images/logo-nyas.jpg' },
  },
]

export type Project = {
  id: string
  name: string
  tagline: string
  description: string
  tech: string[]
  link?: string
  category: string
  featured?: boolean
  icon?: string
  platform?: 'Web' | 'Mobile' | 'Desktop' | 'Cross-platform'
}

export const projects: Project[] = [
  {
    id: 'kwanda-corporation',
    name: 'Kwanda Corporation',
    tagline: 'Company product & service site',
    description:
      'The digital home of Kwanda Corporation ? showcasing web, mobile, design, and digital services built for businesses across Rwanda and beyond.',
    tech: ['TypeScript', 'React', 'Frontend'],
    link: 'https://www.kwandacorporation.org',
    category: 'Business',
    featured: true,
    icon: 'building',
    platform: 'Web',
  },
  {
    id: 'eduresource',
    name: 'EduResource Rwanda',
    tagline: 'Open education for every Rwandan student',
    description:
      'An education platform helping Rwandan students access study resources aligned with national curricula, from lower to upper secondary.',
    tech: ['React', 'CSS', 'EdTech'],
    link: 'https://eduresource.netlify.app/',
    category: 'EdTech',
    featured: true,
    icon: 'book',
    platform: 'Web',
  },
  {
    id: 'mc-paradise-apartment',
    name: 'MC Paradise Apartment',
    tagline: 'Modern apartment booking & property management',
    description:
      'A digital platform for apartment bookings, tenant services, and property operations ? bringing management into one connected system.',
    tech: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    link: 'https://mcparadiseapartment.com',
    category: 'Real Estate',
    featured: true,
    icon: 'home',
    platform: 'Web',
  },
  {
    id: 'katisha-today',
    name: 'Katisha.today',
    tagline: 'Official digital platform for Katisha',
    description:
      'The official web platform for Katisha, making bus ticket booking and travel discovery accessible online for customers across East Africa.',
    tech: ['React', 'TypeScript', 'API Integration'],
    link: 'https://katisha.today',
    category: 'Transportation',
    featured: true,
    icon: 'globe',
    platform: 'Web',
  },
  {
    id: 'vaigyanikinda',
    name: 'Vaigyanikinda',
    tagline: 'Education platform & innovation platform',
    description:
      'A technology-focused platform supporting innovation, learning, and access to technical knowledge through practical digital solutions.',
    tech: ['React', 'TypeScript', 'Web Development'],
    link: 'https://www.vaigyaanikindia.com',
    category: 'Technology',
    featured: true,
    icon: 'lightbulb',
    platform: 'Web',
  },
  {
    id: 'gs-des-parents',
    name: 'GS des Parents',
    tagline: 'School website & digital communication platform',
    description:
      'A school website strengthening communication between GS des Parents, students, parents, and the community with organized information and announcements.',
    tech: ['React', 'TypeScript', 'Web Development'],
    link: 'https://www.gsphuye.com',
    category: 'Education',
    featured: true,
    icon: 'school',
    platform: 'Web',
  },
  {
    id: 'katisha-desktop',
    name: 'Katisha Desktop',
    tagline: 'Desktop companion for transport operations',
    description:
      'A Flutter desktop application for managing Katisha transport operations, giving operators a fast native experience on Windows and desktop environments.',
    tech: ['Flutter', 'Dart', 'Desktop'],
    category: 'Transportation',
    featured: true,
    icon: 'desktop',
    platform: 'Desktop',
  },
];

export type SkillGroup = {
  title: string
  blurb: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    blurb: 'Interfaces people love',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Responsive Design'],
  },
  {
    title: 'Mobile & Desktop',
    blurb: 'Apps beyond the browser',
    skills: ['Flutter', 'Dart', 'Android', 'Desktop Apps', 'Cross-platform'],
  },
  {
    title: 'Backend & Data',
    blurb: 'The logic under the hood',
    skills: ['Node.js', 'PHP', 'Python', 'SQL', 'API Design'],
  },
  {
    title: 'Web3 & Emerging',
    blurb: 'Building for tomorrow',
    skills: ['Blockchain', 'MetaMask Integration', 'Web3 Wallets'],
  },
  {
    title: 'Tools & Craft',
    blurb: 'How I ship quality',
    skills: ['Git & GitHub', 'Vite', 'npm', 'Problem Solving', 'Team Collaboration'],
  },
]

export interface Stat {
  value: string
  label: string
}

export const stats: Stat[] = [
  { value: '3+', label: 'Years Experience' },
  { value: '5+', label: 'Projects Built' },
  { value: '2', label: 'Companies Founded' },
  { value: '3+', label: 'Leadership Roles' },
]

export const socials = [
  { name: 'LinkedIn', url: site.linkedin, icon: 'linkedin' },
  { name: 'GitHub', url: site.github, icon: 'github' },
  { name: 'Kwandacorporation', url: site.companyUrl, icon: 'globe' },
]