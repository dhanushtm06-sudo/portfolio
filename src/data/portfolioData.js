import expenseTrackerImg from '../assets/project-expense-tracker.jpg'
import numberGuessingImg from '../assets/project-number-guessing.jpg'
import studentManagementImg from '../assets/project-student-management.jpg'
import portfolioWebsiteImg from '../assets/project-portfolio-website.jpg'

export const PROFILE = {
  name: 'Dhanush T M',
  initials: 'DTM',
  headline: "Hi, I'm Dhanush T M",
  subtitle: 'Aspiring Software Developer | Web Developer | Tech Enthusiast',
  heroDescription:
    'I love building creative digital experiences, exploring new technologies, and turning ideas into reality through code.',
  aboutIntro:
    "I'm a passionate technology enthusiast and aspiring software developer with an interest in web development, programming, and innovative digital solutions. I enjoy learning new technologies and developing projects that solve real-world problems.",
  location: 'Bengaluru, Karnataka, India',
  resumeUrl: '/Dhanush_TM_Resume.pdf',
  resumeFilename: 'Dhanush_TM_Resume.pdf',
  availability: 'Open to Internships & Collaborations',
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const SOCIAL_LINKS = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@dhanushtm',
    href: 'https://github.com/dhanushtm',
    placeholderNote: 'Update with your GitHub profile URL',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'in/dhanush-tm',
    href: 'https://www.linkedin.com/in/dhanush-tm',
    placeholderNote: 'Update with your LinkedIn profile URL',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@dhanush.tm',
    href: 'https://www.instagram.com/dhanush.tm',
    placeholderNote: 'Update with your Instagram profile URL',
  },
]

export const ABOUT_CARDS = [
  {
    id: 'name',
    label: 'Name',
    value: 'Dhanush T M',
    icon: 'User',
    accent: 'from-purple-500/25 to-indigo-500/10',
  },
  {
    id: 'location',
    label: 'Location',
    value: 'Bengaluru, Karnataka, India',
    icon: 'MapPin',
    accent: 'from-sky-500/25 to-blue-500/10',
  },
  {
    id: 'education',
    label: 'Education',
    value: 'Computer Science Engineering Student',
    icon: 'GraduationCap',
    accent: 'from-violet-500/25 to-purple-500/10',
  },
  {
    id: 'interests',
    label: 'Interests',
    value: 'Web Development, Programming, UI/UX Design',
    icon: 'Sparkles',
    accent: 'from-fuchsia-500/25 to-indigo-500/10',
  },
  {
    id: 'goal',
    label: 'Career Goal',
    value: 'Full Stack Developer',
    icon: 'Rocket',
    accent: 'from-cyan-500/25 to-purple-500/10',
  },
]

export const SKILL_CATEGORIES = ['All', 'Frontend', 'Languages', 'Database & Tools']

export const SKILLS = [
  {
    name: 'HTML',
    level: 90,
    category: 'Frontend',
    tag: 'Semantic Markup & Accessibility',
    color: 'from-purple-500 via-violet-400 to-sky-400',
  },
  {
    name: 'CSS',
    level: 85,
    category: 'Frontend',
    tag: 'Responsive Grid, Flexbox & Animations',
    color: 'from-sky-400 via-blue-500 to-indigo-500',
  },
  {
    name: 'JavaScript',
    level: 75,
    category: 'Frontend',
    tag: 'ES6+, DOM & Async Workflows',
    color: 'from-indigo-400 via-purple-500 to-fuchsia-400',
  },
  {
    name: 'Python',
    level: 80,
    category: 'Languages',
    tag: 'Scripting, Problem Solving & Automation',
    color: 'from-sky-400 via-indigo-400 to-purple-500',
  },
  {
    name: 'C Programming',
    level: 75,
    category: 'Languages',
    tag: 'Pointers, Memory & Core Algorithms',
    color: 'from-violet-500 via-purple-400 to-indigo-400',
  },
  {
    name: 'Java',
    level: 70,
    category: 'Languages',
    tag: 'OOP Principles & Application Logic',
    color: 'from-blue-400 via-violet-500 to-purple-500',
  },
  {
    name: 'React',
    level: 65,
    category: 'Frontend',
    tag: 'Hooks, Component Architecture & State',
    color: 'from-cyan-400 via-sky-500 to-purple-500',
  },
  {
    name: 'MySQL',
    level: 75,
    category: 'Database & Tools',
    tag: 'Relational Schemas, Joins & Queries',
    color: 'from-indigo-400 via-blue-500 to-cyan-400',
  },
  {
    name: 'Git & GitHub',
    level: 70,
    category: 'Database & Tools',
    tag: 'Branching, Version Control & Collaboration',
    color: 'from-purple-500 via-fuchsia-400 to-indigo-400',
  },
]

export const PROJECT_CATEGORIES = ['All', 'Web Apps', 'Games', 'Systems']

export const PROJECTS = [
  {
    id: 'expense-tracker',
    title: 'Personal Expense Tracker',
    category: 'Web Apps',
    description:
      'A web application to manage daily income and expenses with clean category breakdowns, real-time balance calculation, and visual spending insights.',
    image: expenseTrackerImg,
    imageAlt: 'Personal Expense Tracker dark dashboard UI mockup',
    tags: ['React', 'JavaScript', 'CSS', 'LocalStorage'],
    githubUrl: 'https://github.com/dhanushtm/personal-expense-tracker',
    demoType: 'expense',
    highlights: [
      'Real-time income, expense, and net balance computation',
      'Categorized transactions with instant filtering and deletion',
      'Persistent browser storage and responsive dark-mode layout',
    ],
  },
  {
    id: 'number-guessing-game',
    title: 'Number Guessing Game',
    category: 'Games',
    description:
      'An interactive number guessing game with difficulty levels (Easy, Medium, Hard), smart warm/cold hints, attempt tracking, and high-score streaks.',
    image: numberGuessingImg,
    imageAlt: 'Number Guessing Game interactive neon UI mockup',
    tags: ['HTML', 'CSS', 'JavaScript', 'Game Logic'],
    githubUrl: 'https://github.com/dhanushtm/number-guessing-game',
    demoType: 'guessing',
    highlights: [
      'Three selectable difficulty tiers with scaled ranges & attempt limits',
      'Dynamic feedback engine ("Too High", "Too Low", "Getting Close!")',
      'Tracks attempts used, guess history, and personal best score',
    ],
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    category: 'Systems',
    description:
      'A system to manage student records and academic details, enabling fast lookup, attendance monitoring, grade updates, and structured database storage.',
    image: studentManagementImg,
    imageAlt: 'Student Management System dark analytics dashboard mockup',
    tags: ['Python', 'Java', 'MySQL', 'CRUD'],
    githubUrl: 'https://github.com/dhanushtm/student-management-system',
    demoType: 'student',
    highlights: [
      'Full CRUD operations for student profiles, courses, and marks',
      'Normalized MySQL schema for reliable academic record keeping',
      'Searchable student directory with GPA and attendance overview',
    ],
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    category: 'Web Apps',
    description:
      'A responsive portfolio showcasing skills and projects with a futuristic dark navy-and-purple glassmorphic aesthetic, Framer Motion transitions, and interactive previews.',
    image: portfolioWebsiteImg,
    imageAlt: 'Personal Portfolio Website multi-device UI showcase mockup',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/dhanushtm/portfolio',
    demoType: 'portfolio',
    highlights: [
      'Smooth scroll navigation with active section spy & mobile drawer',
      'Interactive skill filtering, live mini-demos, and validated contact form',
      'SEO metadata, optimized visual assets, and reduced-motion support',
    ],
  },
]

export const EDUCATION_TIMELINE = [
  {
    id: 'be-cse',
    degree: 'Bachelor of Engineering – Computer Science Engineering',
    institution: 'Engineering College, Bengaluru (Sample Placeholder)',
    period: '2023 – Present (Expected 2027)',
    status: 'Currently Pursuing',
    isCurrent: true,
    grade: 'CGPA: 8.5 / 10 (Sample Placeholder)',
    summary:
      'Building a strong foundation in computer science fundamentals, full-stack web engineering, algorithms, and software design through coursework and hands-on coding.',
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems (MySQL)',
      'Object-Oriented Programming (Java & C)',
      'Web Application Development',
      'Operating Systems & Computer Networks',
    ],
  },
  {
    id: 'puc-12th',
    degree: 'Pre-University / Higher Secondary Education (Class XII)',
    institution: 'PU College, Karnataka (Sample Placeholder)',
    period: '2021 – 2023',
    status: 'Completed',
    isCurrent: false,
    grade: 'Science Stream – PCM & Computer Science (Sample Placeholder)',
    summary:
      'Developed analytical problem-solving habits and an early curiosity for programming logic, mathematics, and computing concepts.',
    coursework: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
  },
]

export const EXPERIENCE_ITEMS = [
  {
    id: 'personal-web-projects',
    title: 'Personal Web Development Projects',
    subtitle: 'Frontend & Full-Stack Practice',
    timeframe: 'Ongoing · Editable Placeholder',
    icon: 'Globe',
    isPlaceholder: true,
    description:
      'Designed and built responsive web apps including an expense tracker, interactive browser game, and this portfolio using HTML, CSS, JavaScript, and React.',
    highlights: ['Component-based UI', 'Responsive layouts', 'Interactive DOM & state'],
  },
  {
    id: 'programming-practice',
    title: 'Programming Practice',
    subtitle: 'Python, C & Java Fundamentals',
    timeframe: 'Daily Practice · Editable Placeholder',
    icon: 'Terminal',
    isPlaceholder: true,
    description:
      'Regularly practicing core programming concepts, data structures, and algorithmic problem solving across Python, C, and Java to sharpen logical thinking.',
    highlights: ['Arrays & Strings', 'Recursion & Sorting', 'OOP & Modular Code'],
  },
  {
    id: 'workshops-learning',
    title: 'Technical Learning & Workshops',
    subtitle: 'Bootcamps, Seminars & Self-Study',
    timeframe: '2023 – Present · Editable Placeholder',
    icon: 'Award',
    isPlaceholder: true,
    description:
      'Actively attending college tech workshops, developer webinars, and hands-on coding sessions exploring modern web frameworks, Git workflows, and UI/UX.',
    highlights: ['Git & GitHub Workflows', 'UI/UX Fundamentals', 'Modern Web Tooling'],
  },
  {
    id: 'problem-solving',
    title: 'Problem-Solving Experience',
    subtitle: 'Debugging & Real-World Solutions',
    timeframe: 'Academic & Self-Initiated · Editable Placeholder',
    icon: 'Cpu',
    isPlaceholder: true,
    description:
      'Tackling structured coding challenges and debugging database-driven academic tools like the Student Management System from requirement to working prototype.',
    highlights: ['Logical Decomposition', 'SQL Schema Design', 'Clean Debugging'],
  },
]

export const CONTACT_INFO = [
  {
    id: 'email',
    label: 'Email Address (Placeholder)',
    value: 'dhanushtm.dev@example.com',
    href: 'mailto:dhanushtm.dev@example.com',
    copyable: true,
    icon: 'Mail',
  },
  {
    id: 'phone',
    label: 'Phone / WhatsApp (Placeholder)',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
    copyable: true,
    icon: 'Phone',
  },
  {
    id: 'location',
    label: 'Location',
    value: 'Bengaluru, Karnataka, India',
    href: null,
    copyable: false,
    icon: 'MapPin',
  },
]
