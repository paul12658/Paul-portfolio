// ---------------------------------------------------------------
// Everything personal lives in this file. Edit here, not in the
// components, and the whole site updates.
// ---------------------------------------------------------------

export const profile = {
  name: 'Paul Odhiambo',
  initials: 'PO',
  title: 'Full Stack Developer | QA Engineer | Security Specialist',
  location: 'Nairobi, Kenya',
  siteUrl: '', // add your live URL once deployed, e.g. https://paul12658.github.io/portfolio/
  email: 'paulodhimbo376@gmail.com', // optional: shown in the footer/contact if you add one
  linkedin: 'https://linkedin.com/in/paul-odhiambo1/',
  github: 'https://github.com/paul12658',
  cvFile: 'Paul_Odhiambo_CV.pdf', // replace the placeholder file in /public with your real CV
  // Create a free form at https://formspree.io and paste its ID (the part after /f/).
  // You can also set it as VITE_FORMSPREE_ID in a .env file.
  formspreeId: import.meta.env.VITE_FORMSPREE_ID || '',  
} 
console.log('Formspree ID:', profile.formspreeId)

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]


export const intro = {
  headline: 'I build web applications and test them like they matter.',
  summary:
    'Full Stack Developer with a focus on software quality and cybersecurity. I work across React, Node.js and Python, and I care about how software behaves when things go wrong.',
}

export const about = {
  paragraphs: [
    "Hi, I'm Paul Odhiambo, a Software Engineer passionate about building modern web applications, creating reliable software and strengthening application security.",
  ],
  interests: [
    'Full stack web development',
    'Software testing and quality assurance',
    'Application and network security',
    'Cloud services on Microsoft Azure',
  ],
  education: {
    degree: 'BSc Telecommunications and Information Engineering',
    school: 'Machakos University',
    period: '2018 – 2023',
    result: 'Second Class Honours, Upper Division',
  },
}

export const skillGroups = [
  { name: 'Frontend', items: ['React', 'JavaScript', 'HTML5','Bootstrap', 'Tailwind CSS',] },
  { name: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'MySQL','Postgres','Python', 'Flask', 'REST APIs'] },
  { name: 'Testing and QA', items: ['Selenium', 'Postman', 'Jira', 'API Testing', 'Test Automation', 'Manual Testing'] },
  { name: 'Security', items: ['Burp Suite', 'OWASP ZAP', 'Kali Linux'] },
  { name: 'Cloud and networking', items: ['Microsoft Azure', 'Networking'] },
]

// Add a repo URL to any project and its button switches to "View source".
// Add a `tags` array (e.g. ['React', 'Node.js']) once you want tech labels on a card.
export const projects = [
  {
    title: 'QA Bug Tracker',
    category: 'Quality assurance',
    description:
      'A web-based bug tracking application designed to help development teams report, manage and track software defects efficiently.',
    repo: 'https://github.com/paul12658/QA-Bug-Tracker',
    featured: true,
    icon: 'bug',
  },
  {
    title: 'Phishing URL Scanner',
    category: 'Security',
    description: 'A tool that checks web addresses for signs of phishing before you open them.',
    repo: null,
    icon: 'search',
  },
  {
    title: 'Two-Factor Authentication App',
    category: 'Security',
    description: 'An application that adds a second verification step to protect account sign-ins.',
    repo: null,
    icon: 'lock',
  },
]

export const experience = [
  {
    role: 'IT Support Intern',
    company: 'Harnssen Group Ltd',
    period: 'January – April 2021',
    points: [
      'Network troubleshooting.',
      'Router and switch configuration.',
      'Hardware and software support.',
    ],
  },
]

export const certifications = [
  {
    group: 'Microsoft',
    items: ['SC-900: Security, Compliance, and Identity Fundamentals', 'AZ-204: Developing Solutions for Microsoft Azure'],
  },
  {
    group: 'Cisco',
    items: ['CCNA Routing and Switching', 'Ethical Hacking'],
  },
  {
    group: 'Training programmes',
    items: ['PLP Africa Software Development', 'PLP Software Testing', 'CyberShujaa Software Security Specialist'],
  },
]


