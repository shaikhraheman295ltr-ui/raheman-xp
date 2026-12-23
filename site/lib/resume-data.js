// Structured résumé data for Raheman XP (the on-screen CV and the About Me window).
// Source: Shaikh Abdul Raheman Gaffar's own portfolio PDF (AR.DEV) and GitHub profile
// (github.com/shaikhraheman295ltr-ui). Only facts he has published.
// Deliberately excluded: phone number.
// Email and LinkedIn are NOT stored here: apps read them from ctx.site settings
// (contactEmail, linkedin) so the admin panel stays the single source for contact details.

export const resume = {
  name: 'Shaikh Abdul Raheman Gaffar',
  nickname: 'Raheman',
  tagline: 'Full-Stack & Frontend Developer | Available for Work',
  location: 'Latur, Maharashtra, India',

  summary:
    "I'm Shaikh Abdul Raheman Gaffar — a second-year Computer Science student (B.Sc. CS, COCSIT Latur) who codes " +
    'way more than the syllabus asks for. While others memorise theory, I\'m shipping full-stack apps, desktop tools, ' +
    'and AI-powered projects. My stack spans both ends of the web — from designing pixel-sharp UIs in React and ' +
    'Next.js to wiring up Node.js backends, databases, and APIs that actually hold up under pressure.',

  // the numbers a reader should leave with (a strip under the summary)
  stats: [
    { n: '2nd Year', l: 'B.Sc. CS at COCSIT Latur' },
    { n: '23', l: 'public projects on GitHub' },
    { n: '6', l: 'skill categories, frontend to AI' },
    { n: 'Available', l: 'for freelance & full-time work' },
  ],

  experience: [
    {
      title: 'Full-Stack & Frontend Developer',
      org: 'Freelance — open to work',
      location: 'Latur, Maharashtra, India',
      dates: 'Available',
      note: 'App Development · Web Design · Digital Marketing · SEO',
      bullets: [
        'Builds full-stack web applications and slick frontend interfaces — from database to pixel.',
        'React and Next.js frontends wired to Node.js backends, databases and REST APIs with JWT auth.',
        'Also ships desktop tools and AI-powered projects (Electron, Claude API, OpenAI, AI voice assistants).',
      ],
    },
  ],

  ventures: [],

  projects: [
    {
      title: 'Kickforge',
      org: 'Web App',
      location: 'HTML · CSS · JS',
      dates: '2026',
      bullets: ['A sleek web app — bold product-forward design with clean layout and smooth user experience.', 'Code: github.com/shaikhraheman295ltr-ui/kickforge'],
    },
    {
      title: 'TEMPUS — Watch Store',
      org: 'E-Commerce',
      location: 'Next.js · Tailwind · JS',
      dates: '2026',
      bullets: ['Luxury timepiece e-commerce — Next.js 14, GSAP, Lenis, canvas autoplay hero.', 'Live: tempus-gold.vercel.app'],
    },
    {
      title: 'Weather Forecast',
      org: 'Dashboard',
      location: 'HTML · CSS · JS · API',
      dates: '2026',
      bullets: ['Monochrome weather dashboard — full 24h chart, 4-day forecast, dark/light theme.', 'Code: github.com/shaikhraheman295ltr-ui/forecast'],
    },
    {
      title: 'NEXUS — Game Dashboard',
      org: 'Dashboard',
      location: 'HTML · CSS · JS',
      dates: '2026',
      bullets: ['PC gaming dashboard with strict black/grey palette, animated task cards and real-time stats layout.', 'Code: github.com/shaikhraheman295ltr-ui/nexus-dashboard'],
    },
    {
      title: 'Aureon',
      org: 'Web App',
      location: 'Next.js · GSAP · Three.js',
      dates: '2026',
      bullets: ['AUREON — Private Architectural Worlds. A luxury architecture brand website built with Next.js, GSAP, Three.js, and Framer Motion.', 'Code: github.com/shaikhraheman295ltr-ui/aureon'],
    },
  ],

  // older roles, one line each
  earlier: [],

  education: [
    {
      title: 'B.Sc. Computer Science',
      org: 'COCSIT Latur',
      location: 'Latur, Maharashtra, India',
      dates: '2nd Year',
      note: 'Shipping real things beyond the curriculum — full-stack apps, desktop tools, and AI-powered projects.',
    },
  ],

  skills: [
    { label: 'Frontend', items: ['React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind', 'JavaScript', 'TypeScript'] },
    { label: 'Backend', items: ['Node.js', 'Express', 'Python', 'REST APIs', 'JWT Auth'] },
    { label: 'Database', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Mongoose'] },
    { label: 'Desktop & AI', items: ['Electron', 'Claude API', 'OpenAI', 'Python', 'AI Voice Assistants'] },
    { label: 'Tools & DevOps', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Linux', 'npm'] },
    { label: 'Currently Learning', items: ['Docker', 'Redis', 'WebSockets', 'Three.js', 'LangChain'] },
  ],
  // kept for older callers
  tools: ['Git', 'GitHub', 'VS Code', 'Postman', 'Linux', 'npm'],
  languages: [],
  interests: [],

  // Short highlight cards (About Me window). `key` picks an existing badge icon in apps/about.js.
  highlights: [
    { key: 'su', title: 'B.Sc. CS — COCSIT Latur', text: 'Second-year Computer Science student, shipping real projects beyond the curriculum.' },
    { key: 'research', title: '23 projects on GitHub', text: 'Full-stack apps, dashboards, e-commerce and procedural 3D in Python — most with live demos.' },
    { key: 'canopy', title: 'Open to work', text: 'Freelance projects, collaborations, and full-time opportunities. Drop me a line — I reply fast.' },
    { key: 'sharpz', title: 'Full-stack & frontend', text: 'Pixel-sharp React and Next.js UIs wired to Node.js backends, databases and APIs.' },
  ],

  // Chips for the About Me window (all from the CV skills section)
  chips: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express', 'Python', 'REST APIs', 'JWT Auth', 'MongoDB', 'PostgreSQL', 'MySQL', 'Electron', 'Git & GitHub', 'Three.js'],
};

export default resume;
