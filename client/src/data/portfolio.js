export const profile = {
  name: 'Manoj Kumar',
  role: 'Aspiring Full-Stack Developer | Computer Science Engineering Student',
  email: 'sidzerax@gmail.com',
  phone: '+919952420554',
  whatsapp: '919952420554',
  summary:
    "I'm a Computer Science and Engineering student at Sri Shakthi Institute of Engineering and Technology, passionate about building modern web applications and solving real-world problems through technology.",
  about:
    "I enjoy transforming ideas into functional digital products, exploring new technologies, and continuously improving my development skills. My interests include frontend development, backend engineering, database management, and building scalable applications.",
  whatIDo:
    "I'm focused on developing my full-stack development skills, understanding how modern applications work from frontend to backend, and creating responsive, user-friendly digital experiences. I'm exploring technologies including Java, Python, JavaScript, React, SQL, Node.js, Express.js, and Supabase through learning and hands-on projects.",
  approach:
    "I believe in learning by building. Instead of limiting myself to theoretical knowledge, I focus on understanding concepts, experimenting with technologies, and applying what I learn to practical projects. I'm always interested in exploring better ways to write code, solve problems, and create meaningful digital experiences.",
  goal:
    'My goal is to grow into a skilled Full-Stack Developer, strengthen my software engineering fundamentals, and contribute to building impactful products.',
  quote: 'Turning ideas into applications, and learning something new with every build.',
  stats: [
    { value: '10+', label: 'Technologies explored' },
    { value: '5', label: 'Featured projects' },
    { value: '81%', label: 'NPTEL Cloud Computing (Elite)' },
    { value: '24h', label: "HACKSPRINT'26 Hackathon" },
  ],
};

export const education = [
  {
    id: 1,
    period: 'Present',
    degree: 'Bachelor of Engineering (B.E.) — Computer Science and Engineering',
    institution: 'Sri Shakthi Institute of Engineering and Technology (SSIET), Coimbatore',
  },
];

export const certifications = [
  {
    id: 1,
    period: 'Jul – Oct 2026',
    title: 'NPTEL Online Certification — Cloud Computing (Elite)',
    issuer: 'IIT Kharagpur · Swayam · MoE, Govt. of India',
    details: 'Consolidated score: 81% (Assignments: 21.88/25, Proctored Exam: 58.5/75) among 46,098 registered candidates.',
    image: '/certificates/nptel-cloud-computing.jpg',
  },
  {
    id: 2,
    period: 'July 22–23, 2026',
    title: "HACKSPRINT'26 — 24 Hour Hackathon",
    issuer: 'Artificial Intelligence Research Laboratory · Sri Shakthi Institute of Engineering and Technology',
    details: 'Participated in a 24-hour intensive hackathon building practical solutions under tight deadlines.',
    image: '/certificates/hacksprint-26.jpg',
  },
];

export const skills = [
  { category: 'Programming Languages', items: ['Java', 'Python', 'JavaScript', 'SQL', 'HTML', 'CSS'] },
  { category: 'Frontend', items: ['React', 'Vite', 'HTML', 'CSS'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { category: 'Databases', items: ['Supabase', 'PostgreSQL', 'SQL'] },
  { category: 'Development Tools', items: ['Git', 'GitHub', 'VS Code', 'Vitest'] },
  { category: 'Other Technologies', items: ['Computer Vision', 'Gemini API', 'Cloud Computing'] },
];

export const projects = [
  {
    title: 'Locara – Smart Local Explorer',
    category: 'Location Discovery',
    artType: 'geo-radar',
    images: ['/projects/locara-1.jpg', '/projects/locara-2.jpg', '/projects/locara-3.png'],
    description:
      'An India-focused platform designed to help people discover real-world places, explore nearby locations, and find useful local information.',
    highlights: [
      'India-focused real-world place discovery workflow',
      'Nearby location exploration and structured local details',
      'Full-stack React frontend paired with Node.js REST APIs',
    ],
    tech: ['React', 'JavaScript', 'Node.js', 'REST APIs'],
    url: '#',
    color: '#89B4FA',
    active: true,
  },
  {
    title: 'Digital Twin — Real-Time Monitoring and Predictive Analysis Platform',
    category: '3D & Computer Vision',
    artType: 'digital-twin',
    images: ['/projects/twin-1.jpg', '/projects/twin-2.jpg', '/projects/twin-3.jpg'],
    description:
      'A web-based Digital Twin platform combining interactive 3D visualization, real-time webcam monitoring, and AI-powered computer vision — bridging 3D technology, artificial intelligence, and real-time analysis.',
    highlights: [
      'Interactive 3D model with rotation, zoom, exploded view, wireframe, X-ray, and inner/outer inspection',
      'Real-time WebRTC webcam monitoring with YOLOv8 / YOLOv8n & TensorFlow.js (COCO-SSD) object detection',
      'MediaPipe Hands gesture recognition, Web Speech API voice interaction & OBJ MeshPhysicalMaterial rendering',
    ],
    tech: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Three.js (WebGL)',
      'Python',
      'YOLOv8',
      'TensorFlow.js (COCO-SSD)',
      'MediaPipe Hands',
      'WebRTC',
      'Web Speech API',
    ],
    url: '#',
    color: '#A6E3A1',
    active: true,
  },
  {
    title: 'CareerVerse AI',
    category: 'Agentic AI',
    artType: 'agentic-ai',
    images: ['/projects/careerverse-1.jpg', '/projects/careerverse-2.jpg', '/projects/careerverse-3.jpg'],
    description:
      'An AI-powered career platform for job seekers — verifies resumes, guides placement preparation, finds real-time hackathons and online/offline internships, conducts mock AI voice interviews via Gemini API, and tracks applications with a Kanban board.',
    highlights: [
      'Resume verification, generation & placement guidance',
      'Real-time hackathon and online/offline internship discovery',
      'Mock AI voice interviews powered by Gemini API & Kanban tracker',
    ],
    tech: ['JavaScript', 'HTML', 'CSS', 'Gemini API'],
    url: 'https://github.com/manoj-404/Agentic-ai',
    color: '#7C5CFF',
    active: true,
  },
  {
    title: 'Smart Student Tracker',
    category: 'Productivity & Habits',
    artType: 'student-tracker',
    images: ['/projects/tracker-1.jpg', '/projects/tracker-2.png', '/projects/tracker-3.png'],
    description:
      'A comprehensive student productivity dashboard with course management, timetable scheduling, task tracking, habit monitoring, performance analytics charts, and dark mode.',
    highlights: [
      'Tracks student activities to build daily consistency & habits',
      'Course management, timetable scheduling & task tracking',
      'Performance analytics charts with built-in dark mode',
    ],
    tech: ['JavaScript', 'HTML', 'CSS'],
    url: 'https://github.com/manoj-404/Student-Tracker-App',
    color: '#22D3EE',
    active: true,
  },
  {
    title: 'Personal Portfolio',
    category: 'Full-Stack Web',
    artType: 'portfolio',
    images: ['/projects/portfolio-1.jpg', '/projects/portfolio-2.png', '/projects/portfolio-3.png'],
    description:
      'My personal space to showcase my skills, projects, learning journey, and development progress — built with React, Express, and Supabase.',
    highlights: [
      'Cinematic Three.js, GSAP & Framer Motion choreography',
      'Express.js + Supabase contact backend with validation & rate limiting',
      'Verified with Vitest unit tests and Playwright E2E coverage',
    ],
    tech: ['React', 'Vite', 'Express.js', 'Supabase'],
    url: 'https://github.com/manoj-404',
    color: '#F5C2E7',
    active: true,
  },
];

export const experience = [
  {
    id: 1,
    period: 'Present',
    type: 'Academic & Independent Builds',
    role: 'Aspiring Full-Stack Developer',
    company: 'Sri Shakthi Institute of Engineering and Technology (SSIET) · Independent Projects',
    description:
      'Learning by building full-stack web applications with React, Node.js, Express.js, Supabase, Java, and Python — focusing on clean architecture, responsive interfaces, and practical problem solving.',
  },
  {
    id: 2,
    period: 'July 2026',
    type: 'Hackathon Milestone',
    role: "Hackathon Participant — HACKSPRINT'26",
    company: 'Artificial Intelligence Research Laboratory, Coimbatore',
    description:
      'Collaborated in a 24-hour intensive hackathon to prototype, build, and present a working technical solution under tight deadlines.',
  },
];

export const socials = [
  { name: 'GitHub', url: 'https://github.com/manoj-404' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/manoj-kumar-716266424/' },
];
