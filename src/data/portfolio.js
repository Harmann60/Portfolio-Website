export const email = 'harmanjss10@gmail.com';
export const github = 'https://github.com/Harmann60';

export const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const projects = [
  {
    id: 'relink',
    title: 'ReLink',
    category: 'Road recovery simulator',
    repo: 'ReLink',
    demo: 'https://relink-red.vercel.app/',
    tools: 'TypeScript, Leaflet, FastAPI, NetworkX',
    description: 'If a landslide cuts off several villages from a hospital, which road should a crew reopen first? My team at SIT Pune built a simulator that lets you change repair priorities and see how long each community stays isolated.',
    detail: 'Try a landslide in Kinnaur or a flood in Pune. Compare your plan with the order the solver recommends, then replay the repairs on the map.',
  },
  {
    id: 'haulsight',
    title: 'HaulSight',
    category: 'Mine vehicle safety',
    repo: 'HaulSight',
    demo: 'https://haul-sight.vercel.app/',
    tools: 'React, FastAPI, WebSockets, SQLite',
    description: 'In a foggy mine, two trucks can approach a blind bend before either driver sees the other. For Smart India Hackathon, our team built a prototype to flag those encounters.',
    detail: 'The dashboard tracks vehicles on a model of the haul roads. A risk engine uses their positions, speeds and stopping distances to decide when to issue a warning.',
  },
  {
    id: 'msap',
    title: 'MSAP Alumni',
    category: 'Community platform',
    repo: 'MSAP-Alumni',
    tools: 'React, Express, PostgreSQL, Nodemailer',
    description: 'A home for the alumni of the Manipur Students’ Association Pune. Graduates can share stories, follow events and apply to join the alumni directory.',
    detail: 'Administrators can review applications, verify members and update records. Each applicant receives an email when the team makes a decision.',
  },
  {
    id: 'identa',
    title: 'Identa',
    category: 'Smart campus prototype',
    repo: 'ble-smart-campus-platform',
    tools: 'ESP32, Bluetooth LE, FastAPI, PostgreSQL',
    description: 'A campus project exploring how a classroom can confirm attendance without passing around a register.',
    detail: 'The design pairs a Bluetooth beacon with a short check-in window. The backend checks proximity and enrolment, with plans to connect the same student account to library and canteen services.',
  },
  {
    id: 'birthday',
    title: 'Happy Birthday',
    category: 'Open-source web template',
    repo: 'Happy-Birthday',
    demo: 'https://happybirthday-template.netlify.app/',
    tools: 'HTML, CSS, JavaScript',
    description: 'I made a birthday website for someone special, then turned it into a template anyone could personalise.',
    detail: 'A photo timeline, music and personal messages tell the story as you scroll. Fork the project, swap in your own memories and share a link on their birthday.',
  },
  {
    id: 'sit',
    title: 'SIT Student Kit',
    category: 'Student guide',
    repo: 'SIT_StudentKit',
    demo: 'https://sit-student-kit.netlify.app/',
    tools: 'React, JavaScript, CSS',
    description: 'When you’re new to college, even finding the right place to ask a question can be hard. We built a guide for incoming students at Symbiosis Institute of Technology, Pune.',
    detail: 'It brings campus facilities, student life and practical information into one place so the next batch can get oriented before arriving.',
  },
];
