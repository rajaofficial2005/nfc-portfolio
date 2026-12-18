/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * ============================================================================
 * Single source of truth for all personal details, experience, skills,
 * projects, achievements, education, and vCard contact fields.
 *
 * Asset replacement tips:
 * 1. Profile photo: Drop your photo into `public/images/profile.jpg` (or .webp)
 *    and update `profile.avatarUrl` below to `'/images/profile.jpg'`.
 * 2. Resume PDF: Currently serving your resume at `public/resume.pdf`.
 * 3. Project thumbnails: Drop images in `public/images/` and update `image`.
 * ============================================================================
 */

export const portfolioData = {
  profile: {
    firstName: 'Rajaram',
    lastName: 'Sridhar',
    fullName: 'Rajaram Sridhar',
    initials: 'RS',
    headline: 'Entrepreneur | Innovation & Startup Ecosystem | Digital Transformation',
    subHeadline: 'Computer Science Engineer · AI Enthusiast · Incubation Manager',
    shortIntro:
      'Computer Science Engineer and Incubation Manager with hands-on experience across startup ecosystems, AI training, software engineering, and IoT innovation—from Madurai & EDII-TN to Tokyo.',
    availabilityBadge: 'Incubation Manager • Open for Collaboration',
    location: 'Madurai, Tamil Nadu, India',
    organization: 'Alagappa Incubation Forum',
    roleTitle: 'Incubation Manager & AI Trainer',
    avatarUrl: '/images/profile.jpg',
    resumeUrl: '/resume.pdf',
    resumeFileName: 'Rajaram_Sridhar_Resume.pdf',
    // IMPORTANT: Replace this with your live deployed URL (used by the QR code when previewing locally)
    portfolioUrl: 'https://rajaramsridhar.com',
  },

  metrics: [
    { label: 'B.E. CSE CGPA', value: '8.93' },
    { label: 'NEC IIT Bombay', value: 'Finalist' },
    { label: 'Ecosystem & Tech Roles', value: '6+' },
    { label: 'Languages Spoken', value: '4' },
  ],

  about: {
    kicker: 'Executive Profile',
    title: 'Bridging Entrepreneurship, AI Engineering & Startup Incubation',
    paragraphs: [
      'I am a Computer Science Engineer (B.E. CSE, CGPA 8.93) and innovation ecosystem builder based in Madurai, Tamil Nadu, with hands-on experience across software development, Artificial Intelligence, entrepreneurship, IoT, and technical training.',
      'Currently serving as Incubation Manager at Alagappa Incubation Forum, I also bring international engineering exposure as a Technical Intern at Nexgen Corp, Tokyo, ecosystem experience at EDII-TN, and active delivery as an AI Trainer at SkillGrew.',
      'From building full-stack web platforms and REST APIs to mentoring founders, pitching at IIT Bombay (NEC 2025 Finalist), and designing AI & IoT prototypes, I focus on transforming early-stage ideas into scalable real-world impact.',
    ],
    education: {
      degree: 'Bachelor of Engineering — Computer Science and Engineering',
      institution: 'Pandian Saraswathi Yadav Engineering College (PSYEC), Tamil Nadu',
      duration: '2022 – 2026',
      score: 'CGPA: 8.93',
      languages: ['Tamil', 'English', 'Hindi', 'Japanese'],
    },
    pillars: [
      {
        title: 'Startup Incubation & Ecosystem',
        description:
          'Managing startup screening, incubatee selection, government schemes, funding access, and academic-industry partnerships.',
        icon: 'Building2',
      },
      {
        title: 'AI, Full-Stack & IoT Engineering',
        description:
          'Building backend APIs, authentication, databases, LLM/RAG workflows, and ESP8266/Arduino IoT solutions.',
        icon: 'Cpu',
      },
      {
        title: 'Entrepreneurship & AI Training',
        description:
          'Delivering practical AI & Generative AI workshops and guiding student and founder teams from ideation to investor pitch.',
        icon: 'Rocket',
      },
    ],
  },

  experience: [
    {
      id: 'exp-1',
      organization: 'Alagappa Incubation Forum',
      designation: 'Incubation Manager',
      duration: 'October 2026 – Present',
      location: 'Tamil Nadu, India',
      type: 'Incubation Leadership',
      responsibilities: [
        'Coordinate startup incubation activities, supporting entrepreneurs throughout their startup journey.',
        'Facilitate startup screening, incubatee selection, and stakeholder coordination.',
        'Support entrepreneurs in identifying government schemes, funding opportunities, and startup development programmes.',
        'Organize incubatee meetings, entrepreneurship development activities, and networking initiatives.',
      ],
      achievements: [
        'Built collaborations across incubation centres, academic institutions, mentors, and startup ecosystem partners.',
        'Streamlined incubatee progression and ecosystem outreach initiatives.',
      ],
    },
    {
      id: 'exp-2',
      organization: 'Nexgen Corp, Tokyo',
      designation: 'Technical Intern',
      duration: 'July 2026 – August 2026',
      location: 'Tokyo, Japan',
      type: 'Software & AI Engineering',
      responsibilities: [
        'Worked on software development and technology-oriented projects in an international professional environment.',
        'Developed and integrated backend APIs, authentication flows, database integration, and web application components.',
        'Explored and implemented AI and emerging technology concepts in practical engineering tasks.',
      ],
      achievements: [
        'Contributed across full delivery cycles including documentation, testing, debugging, and deployment.',
        'Collaborated seamlessly across technical teams in Tokyo using modern web & AI stacks.',
      ],
    },
    {
      id: 'exp-3',
      organization: 'Entrepreneurship Development Innovation Institute – Tamil Nadu (EDII-TN)',
      designation: 'Intern',
      duration: 'April 2026 – September 2026',
      location: 'Tamil Nadu, India',
      type: 'Startup Ecosystem',
      responsibilities: [
        'Supported entrepreneurship development programs and state-level startup ecosystem initiatives.',
        'Assisted in organising bootcamps, mentorship sessions, and ideation workshops.',
        'Contributed to research and documentation on emerging startup trends and innovation frameworks.',
      ],
      achievements: [
        'Guided cohort participants through ideation, project development, pitching, and venture-building activities.',
      ],
    },
    {
      id: 'exp-4',
      organization: 'SkillGrew – The Training Company',
      designation: 'AI Trainer',
      duration: 'October 2024 – Present',
      location: 'Tamil Nadu, India',
      type: 'AI Education',
      responsibilities: [
        'Design and deliver practical AI training programs for students and working professionals.',
        'Explain AI, Machine Learning, Generative AI, and emerging technologies through applied use cases.',
      ],
      achievements: [
        'Enabled participants to integrate AI tools, LLMs, and prompt engineering into academic and startup projects.',
      ],
    },
    {
      id: 'exp-5',
      organization: 'Partner & Technical Enablement',
      designation: 'Application Partner Support Specialist',
      duration: 'February 2025 – May 2025',
      location: 'India',
      type: 'Technical Enablement',
      responsibilities: [
        'Supported partner onboarding and structured technical training activities.',
        'Delivered sessions focused on AI and emerging technology adoption.',
      ],
      achievements: [
        'Assisted partner teams in adopting technology-driven operational solutions.',
      ],
    },
    {
      id: 'exp-6',
      organization: 'Centre for Innovation and Entrepreneurship Cell, PSYEC',
      designation: 'Project Designer & Developer',
      duration: 'February 2022 – December 2023',
      location: 'Tamil Nadu, India',
      type: 'Campus E-Cell',
      responsibilities: [
        'Conceptualised and developed student-led projects addressing real-world problem statements.',
        'Mentored peers through ideation, rapid prototyping, and pitch preparation.',
        'Supported E-Cell initiatives connecting students with startup ecosystems and industry partners.',
      ],
      achievements: [
        'Facilitated hands-on innovation workshops and hackathons fostering campus entrepreneurship.',
      ],
    },
  ],

  skills: [
    {
      name: 'Startup Ecosystem Development',
      category: 'Ecosystem',
      level: 'Core Expertise',
      description: 'Academic-industry collaborations, E-Cell building, hackathons, and regional startup networks.',
      icon: 'Network',
    },
    {
      name: 'Incubation Management',
      category: 'Operations',
      level: 'Core Expertise',
      description: 'Startup screening, incubatee selection, government schemes, and funding facilitation.',
      icon: 'Layers',
    },
    {
      name: 'Entrepreneurship Development',
      category: 'Ventures',
      level: 'Executive',
      description: 'Business model design, pitching & presentation, venture building, and founder mentoring.',
      icon: 'Rocket',
    },
    {
      name: 'Project Management',
      category: 'Execution',
      level: 'Advanced',
      description: 'End-to-end project documentation, testing, debugging, deployment, and event management.',
      icon: 'Kanban',
    },
    {
      name: 'Business Development',
      category: 'Growth',
      level: 'Advanced',
      description: 'Partner onboarding, stakeholder coordination, ecosystem MoUs, and institutional outreach.',
      icon: 'Briefcase',
    },
    {
      name: 'Digital Marketing',
      category: 'Outreach',
      level: 'Proficient',
      description: 'Program outreach, startup storytelling, pitch positioning, and community engagement.',
      icon: 'TrendingUp',
    },
    {
      name: 'Innovation & Strategy',
      category: 'Leadership',
      level: 'Executive',
      description: 'Critical thinking, problem solving, innovation frameworks, and emerging startup research.',
      icon: 'Compass',
    },
    {
      name: 'Technology & AI Tools',
      category: 'Engineering',
      level: 'Hands-On',
      description: 'Python, Node.js, REST APIs, MySQL, Firebase, LLMs, RAG, OpenAI, Gemini, Streamlit & IoT.',
      icon: 'Bot',
    },
  ],

  technicalStack: [
    {
      group: 'Programming & Backend',
      items: ['Python', 'JavaScript', 'Java', 'HTML & CSS', 'Node.js', 'Express.js', 'REST APIs'],
    },
    {
      group: 'Databases & Auth',
      items: ['MySQL', 'Firebase Realtime Database', 'Authentication', 'API Integration'],
    },
    {
      group: 'AI, LLMs & Platforms',
      items: ['Generative AI', 'LLMs & RAG', 'Prompt Engineering', 'OpenAI', 'Gemini', 'Hugging Face', 'Streamlit'],
    },
    {
      group: 'IoT, Data & Dev Tools',
      items: ['Arduino', 'ESP8266 / NodeMCU', 'Sensors & Relays', 'Git & GitHub', 'Chart.js', 'Excel'],
    },
  ],

  projects: [
    {
      id: 'proj-1',
      title: 'AgroMind / Field Opti-Kit',
      category: 'IoT & AI',
      year: '2024',
      image: '/images/project-1.svg',
      description:
        'Smart agriculture solution engineered for sugarcane cultivation using real-time IoT sensor telemetry and intelligent AI/ML decision support.',
      technologies: ['ESP8266', 'IoT Sensors', 'Firebase', 'Arduino', 'Python', 'AI/ML'],
      liveUrl: 'https://github.com/rajaofficial2005',
      highlights: 'Pitch Presenter at EDII-TN Bootcamp (IVP) 2024 for Field Opti-Kit Innovation.',
    },
    {
      id: 'proj-2',
      title: 'NihongoTrack',
      category: 'Web & EdTech',
      year: '2025',
      image: '/images/project-2.svg',
      description:
        'Full-stack web application built for Japanese language learning and structured learner progress management with backend REST APIs.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MySQL', 'REST API'],
      liveUrl: 'https://github.com/rajaofficial2005',
      highlights: 'Supports structured JLPT/Japanese study tracking and relational MySQL persistence.',
    },
    {
      id: 'proj-3',
      title: 'YAVI — Agri-Tech & Sustainability',
      category: 'Sustainability',
      year: '2024',
      image: '/images/project-3.svg',
      description:
        'Agri-tech and sustainability venture concept focused on practical innovation, resource efficiency, and scalable rural enterprise impact.',
      technologies: ['Agri-Tech', 'Sustainability', 'Business Model Design', 'Venture Pitching'],
      liveUrl: 'https://github.com/rajaofficial2005',
      highlights: 'Third Prize Winner at Poultry Tech Summit & Expo 2024.',
    },
    {
      id: 'proj-4',
      title: 'EcoCraft Pen & Isaikalaiga',
      category: 'Innovation',
      year: '2026',
      image: '/images/project-4.svg',
      description:
        'Award-winning ideation and sustainable product ventures pitched across state-level bootcamps and regional ideathons.',
      technologies: ['Product Prototyping', 'Entrepreneurship', 'Design Thinking', 'Pitching'],
      liveUrl: 'https://github.com/rajaofficial2005',
      highlights: '1st Prize Nativelead Ideathon 2023 (Isaikalaiga) & EDII-TN IVP 2026 Presenter (EcoCraft Pen).',
    },
  ],

  achievements: [
    {
      id: 'ach-1',
      title: 'Finalist — National Entrepreneurship Challenge (NEC) 2025',
      issuer: 'IIT Bombay',
      year: '2025',
      category: 'Honor',
      description:
        'Recognized as a national finalist at IIT Bombay’s flagship entrepreneurship competition representing campus E-Cell & venture leadership.',
      credentialUrl: 'https://github.com/rajaofficial2005',
    },
    {
      id: 'ach-2',
      title: 'Best Emerging Leader — SSLP 2025',
      issuer: 'SSLP Program',
      year: '2025',
      category: 'Honor',
      description:
        'Awarded Best Emerging Leader recognition in 2025 for leadership, team mentoring, and ecosystem initiative execution.',
      credentialUrl: 'https://github.com/rajaofficial2005',
    },
    {
      id: 'ach-3',
      title: 'Third Prize — Poultry Tech Summit & Expo 2024 (YAVI)',
      issuer: 'Poultry Tech Summit & Expo',
      year: '2024',
      category: 'Honor',
      description:
        'Won Third Prize (Runner-Up Certificate) for YAVI, an agri-tech and sustainability concept.',
      credentialUrl: 'https://github.com/rajaofficial2005',
    },
    {
      id: 'ach-4',
      title: 'First Prize — Nativelead Ideathon 2023 (Isaikalaiga)',
      issuer: 'Nativelead',
      year: '2023',
      category: 'Honor',
      description:
        'Secured First Place at the Nativelead Ideathon 2023 for Isaikalaiga, recognized for problem-solving and pitch clarity.',
      credentialUrl: 'https://github.com/rajaofficial2005',
    },
    {
      id: 'ach-5',
      title: 'Pitch Presenter — EDII-TN Bootcamp (IVP) 2024 & 2026',
      issuer: 'EDII Tamil Nadu',
      year: '2024 / 2026',
      category: 'Pitching',
      description:
        'Selected pitch presenter at EDII-TN Innovation Voucher Programme bootcamps for Field Opti-Kit (2024) and EcoCraft Pen (2026).',
      credentialUrl: 'https://github.com/rajaofficial2005',
    },
    {
      id: 'ach-6',
      title: 'Data Analytics in Excel — Certified',
      issuer: 'Certification',
      year: '2024',
      category: 'Certification',
      description:
        'Certified in Data Analytics using Microsoft Excel for structured reporting, trend analysis, and operational decision support.',
      credentialUrl: 'https://github.com/rajaofficial2005',
    },
  ],

  contact: {
    email: 'rajaramsridhar2@gmail.com',
    phone: '+91 63820 65371',
    phoneRaw: '+916382065371',
    whatsappNumber: '916382065371',
    whatsappPrefill:
      'Hello Rajaram, I visited your digital portfolio and would love to connect!',
    website: 'https://rajaramsridhar.com',
    websiteDisplay: 'rajaramsridhar.com',
    // Replace with your direct custom LinkedIn profile URL (e.g. https://www.linkedin.com/in/your-handle)
    linkedin: 'https://www.linkedin.com/search/results/all/?keywords=Rajaram%20%28RR%29%20Sridhar',
    linkedinDisplay: 'Rajaram (RR) Sridhar',
    github: 'https://github.com/rajaofficial2005',
    githubDisplay: 'github.com/rajaofficial2005',
    addressLabel: 'Madurai, Tamil Nadu, India',
  },
};
