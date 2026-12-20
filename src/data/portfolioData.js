import { FaCode } from 'react-icons/fa'
import {
  SiBootstrap,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMui,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si'

export const PERSONAL_INFO = {
  name: 'Fathima T',
  logo: 'FATHIMA.T',
  role: 'Aspiring MERN Stack Developer',
  intro:
    'I build thoughtful, responsive web experiences and am growing my skills across the MERN stack. I bring a curious mindset, a foundation in mathematics, and a love of turning ideas into useful products.',
  location: 'Kollam, Kerala, India',
  email: 'fathimat963@gmail.com',
  phone: '9207789972',
  github: 'https://github.com/fathimat963-t',
  linkedin: 'https://www.linkedin.com/in/fathimat2005/',
  cvUrl: '/Fathima_T_CV.pdf',
  navbarAvatar: '/images/navbar-profile.jpg',
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'math',
    label: 'The foundation',
    title: 'Mathematics mindset',
    description:
      'A mathematical background helps me approach problems with structure, patience, and clear reasoning.',
    accent: 'from-blue-500/20 to-cyan-500/10 border-blue-400/25',
  },
  {
    id: 'mern',
    label: 'The journey',
    title: 'Learning the MERN stack',
    description:
      'Building confidence with React interfaces, Node and Express APIs, and MongoDB data.',
    accent: 'from-violet-500/20 to-purple-500/10 border-violet-400/25',
  },
  {
    id: 'objective',
    label: 'The next step',
    title: 'Growing with a team',
    description:
      'Looking for an opportunity to contribute, learn from experienced developers, and grow into a well-rounded engineer.',
    accent: 'from-fuchsia-500/20 to-blue-500/10 border-fuchsia-400/25',
  },
]

export const SKILL_CATEGORIES = [
  { id: 'all', label: 'All Skills' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'frameworks', label: 'Frameworks & Libraries' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Development Tools' },
]

export const SKILL_LEVEL_META = {
  Beginner: { label: 'Beginner' },
  Learning: { label: 'Learning' },
  Familiar: { label: 'Familiar' },
}

export const SKILLS = [
  { name: 'HTML', category: 'frontend', level: 'Familiar', icon: SiHtml5, color: '#f97316', glow: 'rgba(249, 115, 22, .2)' },
  { name: 'CSS', category: 'frontend', level: 'Familiar', icon: SiCss, color: '#38bdf8', glow: 'rgba(56, 189, 248, .2)' },
  { name: 'JavaScript', category: 'frontend', level: 'Familiar', icon: SiJavascript, color: '#facc15', glow: 'rgba(250, 204, 21, .2)' },
  { name: 'React.js', category: 'frontend', level: 'Familiar', icon: SiReact, color: '#38bdf8', glow: 'rgba(56, 189, 248, .2)' },
  { name: 'Bootstrap', category: 'frameworks', level: 'Familiar', icon: SiBootstrap, color: '#a78bfa', glow: 'rgba(167, 139, 250, .2)' },
  { name: 'Tailwind CSS', category: 'frameworks', level: 'Familiar', icon: SiTailwindcss, color: '#38bdf8', glow: 'rgba(56, 189, 248, .2)' },
  { name: 'Material UI', category: 'frameworks', level: 'Familiar', icon: SiMui, color: '#60a5fa', glow: 'rgba(96, 165, 250, .2)' },
  { name: 'Node.js', category: 'backend', level: 'Learning', icon: SiNodedotjs, color: '#4ade80', glow: 'rgba(74, 222, 128, .2)' },
  { name: 'Express.js', category: 'backend', level: 'Learning', icon: SiExpress, color: '#e2e8f0', glow: 'rgba(226, 232, 240, .16)' },
  { name: 'MongoDB', category: 'database', level: 'Learning', icon: SiMongodb, color: '#4ade80', glow: 'rgba(74, 222, 128, .2)' },
  { name: 'Git', category: 'tools', level: 'Familiar', icon: SiGit, color: '#fb7185', glow: 'rgba(251, 113, 133, .2)' },
  { name: 'GitHub', category: 'tools', level: 'Familiar', icon: SiGithub, color: '#e2e8f0', glow: 'rgba(226, 232, 240, .16)' },
  { name: 'VS Code', category: 'tools', level: 'Familiar', icon: FaCode, color: '#38bdf8', glow: 'rgba(56, 189, 248, .2)' },
]

export const PROJECTS = [
  {
    id: 'twinkle-xmas',
    title: "Twinkle X'mas 🎄",
    subtitle: 'Interactive Festive Website',
    description:
      'A Christmas-themed interactive website featuring an animated Christmas tree, Santa Claus, falling snow, Christmas gallery, live countdown, interactive gift box and background Christmas music.',
    image: '/images/project-twinkle-xmas.svg',
    tags: ['React.js', 'JavaScript', 'Material UI', 'Tailwind CSS', 'CSS'],
    demo: 'https://react-xmas-three.vercel.app/',
    github: 'https://github.com/fathimat963-t/react.xmas.git',
    linkedinPost: 'https://lnkd.in/p/gWH4GCgD',
    accent: 'from-amber-400/20 via-violet-500/20 to-blue-500/20',
  },
  {
    id: 'connecthub',
    title: 'ConnectHub 📇',
    subtitle: 'Contact Management System',
    description:
      'A React-based Contact Management System that allows users to add, view, edit, update, delete, search and filter contacts.',
    image: '/images/project-connecthub.svg',
    tags: ['React.js', 'JavaScript', 'Tailwind CSS', 'Material UI', 'Axios', 'JSON Server'],
    demo: 'https://connectfy-fe-1ll3.vercel.app/',
    github: 'https://github.com/fathimat963-t/connectfy.fe.git',
    linkedinPost: 'https://lnkd.in/p/gWpNNcM5',
    accent: 'from-violet-500/20 via-purple-500/20 to-blue-500/20',
  },
  {
    id: 'joke-generator',
    title: 'Joke Generator 😂',
    subtitle: 'API-Powered Web App',
    description:
      'An interactive Joke Generator that displays random jokes with a button click using API integration.',
    image: '/images/project-joke-generator.svg',
    tags: ['HTML', 'Tailwind CSS', 'JavaScript', 'API Integration'],
    demo: 'https://fathimat963-t.github.io/js.html/',
    github: 'https://github.com/fathimat963-t/js.html.git',
    linkedinPost: 'https://lnkd.in/p/gJbz4H-J',
    accent: 'from-fuchsia-500/20 via-violet-500/20 to-sky-400/20',
  },
  {
    id: 'quiz-game',
    title: 'Quiz Game 📝',
    subtitle: 'Interactive Quiz Application',
    description:
      'An interactive quiz application with multiple-choice questions, instant answer validation, score calculation and Play Again functionality.',
    image: '/images/project-quiz-game.svg',
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://fathimat963-t.github.io/html-css-javascript/',
    github: 'https://github.com/fathimat963-t/html-css-javascript',
    linkedinPost: 'https://lnkd.in/p/gF-AhFnf',
    accent: 'from-violet-500/20 via-fuchsia-500/20 to-emerald-400/20',
  },
  {
    id: 'tastytrack',
    title: 'TastyTrack 🍔',
    subtitle: 'Food Delivery Website',
    description:
      'A modern food delivery website with a simple and user-friendly interface.',
    image: '/images/project-tastytrack.svg',
    tags: ['HTML', 'CSS'],
    demo: 'https://fathimat963-t.github.io/food-delivery-website-_html_css/',
    github: 'https://github.com/fathimat963-t/food-delivery-website-_html_css.git',
    linkedinPost: 'https://lnkd.in/p/gHj4u936',
    accent: 'from-orange-400/20 via-violet-500/20 to-cyan-400/20',
  },
  {
    id: 'bmi-calculator',
    title: 'BMI Calculator 🧮',
    subtitle: 'Health Metrics Utility',
    description:
      'A BMI Calculator that calculates Body Mass Index based on user height and weight and displays the corresponding BMI category.',
    image: '/images/project-bmi-calculator.svg',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    demo: 'https://fathimat963-t.github.io/bootstrap.script.js/',
    github: null,
    linkedinPost: null,
    accent: 'from-cyan-500/20 via-blue-500/20 to-violet-500/20',
  },
]

export const EDUCATION = [
  {
    id: 'mathematics',
    badge: 'Education',
    title: 'Mathematics',
    institution: 'TKM College of Arts and Science, Kollam',
    university: 'University of Kerala',
    location: '',
    period: '2023–2026',
  },
  {
    id: 'luminar',
    badge: 'Professional Training',
    title: 'MERN Stack Development',
    institution: 'Luminar Technolab, Trivandrum.',
    period: 'July 2026 – January 2027',
  },
]
