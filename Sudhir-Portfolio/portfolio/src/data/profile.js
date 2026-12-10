// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update the site.
//  Items marked  TODO  are placeholders — replace them with your real info.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Sudhir Gupta',
  firstName: 'Sudhir',
  title: 'Java Full Stack Developer',
  subtitle: 'Software Engineer',
  intro:
    'Final-year B.Tech CSE student building web applications and REST APIs with Java, Spring Boot and MySQL — with a security-aware mindset and a growing React toolkit.',
  email: 'sudhir20112003@gmail.com',
  github: 'https://github.com/Sudhir7pro',
  githubUser: 'Sudhir7pro',
  linkedin: 'https://www.linkedin.com/in/sudhir-gupta-827a54302/',
  resume: './resume.pdf',
  // Real GitHub avatar. To use your own photo, put it in /public (e.g. photo.webp) and set './photo.webp'
  avatar: 'https://github.com/Sudhir7pro.png?size=480',
  location: 'Greater Noida, India',
  available: 'Open to Full Stack / SDE internships',
};

export const about = {
  paragraphs: [
    "I'm a final-year Computer Science & Engineering student at Galgotias University (graduating 2027). I like building the parts of software people never see but always rely on — clean APIs, well-shaped data and services that keep working.",
    'Most of my hands-on work is in Java: Spring Boot services with JPA and MySQL, and servlet/JSP apps backed by JDBC. On the front end I work with HTML, CSS, JavaScript and React.',
    'An ethical hacking internship (Outstanding grade) taught me to think about how things break — so I write code with validation, least privilege and secure defaults in mind.',
  ],
  goal:
    'To join a product-focused engineering team as a Java Full Stack Developer, ship features end to end and grow into a strong backend engineer.',
  mindset: [
    { k: 'Understand first', v: 'Read the problem and the data model before writing code.' },
    { k: 'Debug methodically', v: 'Reproduce, isolate, fix, verify — no guess-and-check.' },
    { k: 'Secure by default', v: 'Validate input and treat every endpoint as public.' },
  ],
  facts: [
    { label: 'Degree', value: 'B.Tech CSE' },
    { label: 'Graduating', value: '2027' },
    { label: 'Internships', value: '2' },
    { label: 'Based in', value: 'Greater Noida' },
  ],
};

export const skillGroups = [
  { title: 'Languages', icon: '{ }', items: ['Java', 'Python', 'C', 'JavaScript', 'SQL'] },
  { title: 'Backend', icon: '⌁', items: ['Spring Boot', 'Hibernate', 'Spring Data JPA', 'REST APIs', 'JDBC', 'Servlets / JSP'] },
  { title: 'Frontend', icon: '◧', items: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'] },
  { title: 'Database & Tools', icon: '◫', items: ['MySQL', 'Git', 'GitHub', 'Postman', 'VS Code', 'Spring Tool Suite'] },
];

// repoMatch: words used to find the matching repo in your live GitHub repos.
// If found, the "Code" button links to it; otherwise it links to your repositories list.
// liveUrl: '' shows "Demo coming soon" (no broken link). Add a URL when you deploy one.
// image: '' shows a styled placeholder. Add a screenshot to /public and set e.g. './findmydoctor.webp'
export const projects = [
  {
    name: 'FindMyDoctor',
    tagline: 'Nesu Medi Assist — AI-assisted doctor discovery',
    description:
      'A Spring Boot + MySQL web service for doctor data and application workflows. Built REST endpoints and JPA repositories and worked through API routing, configuration and service connectivity issues. AI/NLP features are in progress.',
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'REST APIs'],
    repoMatch: ['findmydoctor', 'find-my-doctor', 'nesu', 'medi', 'doctor'],
    liveUrl: '',
    image: '',
    status: 'In progress',
  },
  {
    name: 'Hyperlocal Shop Management System',
    tagline: 'Management platform for neighbourhood shops',
    // TODO: replace with your real description, features and stack
    description:
      'A management system for local shops. Detailed description, features and screenshots coming soon.',
    tech: ['TODO: add tech stack'],
    repoMatch: ['hyperlocal', 'shop'],
    liveUrl: '',
    image: '',
    status: '',
  },
  {
    name: 'Mail Sender Application',
    tagline: 'Send email from the web via SMTP',
    description:
      'A web application for sending email over SMTP, using servlet-based request handling and JDBC database connectivity to store and manage data.',
    tech: ['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL', 'SMTP'],
    repoMatch: ['mail', 'email', 'sender'],
    liveUrl: '',
    image: '',
    status: '',
  },
];

export const timeline = [
  {
    when: 'Aug 2026 — Oct 2026',
    title: 'Ethical Hacking Virtual Internship',
    org: 'AICTE · EduSkills Academy',
    badge: 'Outstanding (O) grade',
    points: [
      'Completed the 8-week internship supported by AICTE / Ministry of Education.',
      'Built cybersecurity fundamentals that support writing safer web applications and APIs.',
    ],
  },
  {
    when: 'Jul 2025 — Sep 2025',
    title: 'Java Developer Virtual Internship',
    org: 'EduSkills Academy',
    points: ['Guided learning and project-oriented exercises in Java and full-stack development fundamentals.'],
  },
  {
    when: '2023 — 2027 (expected)',
    title: 'B.Tech, Computer Science & Engineering',
    org: 'Galgotias University · Greater Noida',
    points: ['Core coursework: OOP, data structures, DBMS, operating systems and computer networks.'],
  },
];

export const certifications = [
  { name: 'Ethical Hacking Virtual Internship', issuer: 'AICTE · EduSkills', year: '2026' },
  { name: 'AWS Academy Cloud Architecting', issuer: 'AWS Academy', year: '' },
  { name: 'Java Programming', issuer: 'Galgotias University', year: '' },
];
