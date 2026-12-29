import { studies } from './cases.js';

export const email = 'harmanjss10@gmail.com';
export const phone = '+91 76508 76024';
export const github = 'https://github.com/Harmann60';
export const profiles = [
  { id: 'github', label: 'GitHub', href: github },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/harman-jassal60/' },
];

export const sections = [
  { id: 'hero', label: 'Home', href: '/' },
  { id: 'projects', label: 'Work', href: '/work/' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
];

export const projects = [
  {
    id: 'relink',
    title: 'ReLink',
    category: 'Road recovery simulator',
    repo: 'ReLink',
    demo: 'https://relink-red.vercel.app/',
    tools: 'React, TypeScript, Leaflet, FastAPI, NetworkX',
  },
  {
    id: 'msap',
    title: 'MSAP Alumni',
    category: 'Community platform',
    repo: 'MSAP-Alumni',
    demo: 'https://alumni-msap-assn.vercel.app/',
    tools: 'React, Express, PostgreSQL, Nodemailer',
  },
  {
    id: 'haulsight',
    title: 'HaulSight',
    category: 'Mine vehicle safety',
    repo: 'HaulSight',
    demo: 'https://haul-sight.vercel.app/',
    tools: 'React, FastAPI, WebSockets, SQLite',
  },
  {
    id: 'kalpa',
    title: 'Kalpa',
    category: 'Travel guide and trip planner',
    repo: 'Kalpa',
    demo: 'https://visit-kalpa.vercel.app/',
    tools: 'React, Vite, GSAP, Lenis, OpenAI Responses API',
  },
  {
    id: 'nako',
    title: 'Nako',
    category: 'Interactive village guide',
    repo: 'Nako',
    demo: 'https://visit-nako.vercel.app/',
    tools: 'React, Vite, Leaflet, GSAP, Lenis',
  },
  {
    id: 'birthday',
    title: 'Happy Birthday',
    category: 'Open-source web template',
    repo: 'Happy-Birthday',
    githubStats: { stars: 175, forks: 157 },
    demo: 'https://wesianhappybirthday.netlify.app/',
    tools: 'HTML, CSS, JavaScript',
  },
  {
    id: 'aio',
    title: 'AiO World',
    category: 'Student workspace',
    repo: 'AiO-World',
    demo: 'https://aio-world.vercel.app/',
    tools: 'React, TypeScript, Tailwind CSS, Express',
  },
  {
    id: 'identa',
    title: 'Identa',
    category: 'Smart campus simulator',
    repo: 'ble-smart-campus-platform',
    demo: 'https://smart-campus-platform-identa.vercel.app/',
    tools: 'React, Vite, GSAP, Lenis',
  },
  {
    id: 'sit',
    title: 'SIT Student Kit',
    category: 'Student guide',
    repo: 'SIT_StudentKit',
    demo: 'https://sit-student-kit.netlify.app/',
    tools: 'React, JavaScript, CSS',
  },
].map(project => ({ ...project, ...studies[project.id] }));
