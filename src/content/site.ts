/**
 * Site content and configuration
 * Centralized data source for the portfolio
 */

export interface PersonalInfo {
  name: string
  title: string
  tagline: string
  location: string
  phone: string
  email: string
  linkedin: string
  resumePath: string
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  description: string[]
  tech: string[]
  metrics?: {
    label: string
    value: string
  }[]
}

export interface Project {
  id: string
  title: string
  problem: string
  approach: string
  result: string
  tech: string[]
  highlights: string[]
}

export interface SkillCategory {
  id: string
  name: string
  skills: string[]
}

export interface Education {
  degree: string
  institution: string
  period: string
}

export interface SEO {
  title: string
  description: string
  keywords: string[]
}

export interface SiteContent {
  personal: PersonalInfo
  summary: string[]
  experience: Experience[]
  projects: Project[]
  skills: SkillCategory[]
  education: Education[]
  seo: SEO
}

export const siteContent: SiteContent = {
  personal: {
    name: 'Umang Talpara',
    title: 'Backend-Focused Full Stack Developer',
    tagline: '4+ years building scalable, high-performance apps for SaaS, e-commerce, and recruitment.',
    location: 'Ahmedabad, Gujarat, India',
    phone: '+91 97234 55615',
    email: 'patelumang607@gmail.com',
    linkedin: 'www.linkedin.com/in/umang-talpara',
    resumePath: '/assets/umang_talpara_resume.pdf',
  },
  summary: [
    'Backend-focused Full Stack Developer with 4+ years of experience designing and deploying scalable, high-performance web applications for SaaS, e-commerce, and recruitment platforms.',
    'Strong expertise in system architecture, backend API development, and data flow optimization to deliver secure, maintainable, and robust backend systems.',
    'Proven track record of leading teams and driving project execution from concept to deployment, ensuring on-time delivery and quality outcomes.',
    'Hands-on experience building and scaling high-reliability platforms, supporting large user bases and extensive transaction volumes.',
    'Developed and launched full-stack solutions using Node.js, Express.js, Nest.js, Vue.js, and MySQL, MongoDB with additional proficiency in RabbitMQ, Redis, Sentry  Jest and Elasticsearch.',
    'Proven ability to create RESTful APIs, automate processes with webhooks and cron jobs, and integrate third-party platforms for seamless workflow efficiency.',
    'Experience in crafting user-centric frontend interfaces using Vue.js and Vuetify, delivering intuitive admin panels and user apps.',
    'Skilled in using CI/CD tools, version control (Git, Github, Gitlab), and cloud services such as AWS and Vercel for robust deployments.',
    'Strong analytical, debugging, and problem-solving skills, with a passion for innovative, real-world engineering solutions.'
  ],
  experience: [
    {
      id: 'sproutsai',
      company: 'SproutsAI',
      role: 'Software Developer',
      period: 'Jan 2025 – Present',
      description: [
        'Architected and developed scalable backend services utilizing Node.js, Express, Nest.js, MongoDB, Elasticsearch, and RabbitMQ',
        'Integrated third-party ATS platforms to enable seamless candidate data synchronization and streamline recruitment workflows',
        'Designed and implemented automation systems using webhooks and cron jobs, improving process efficiency and supporting real-time notifications',
        'Built a high-performance candidate pool with robust search and filtering capabilities to enhance recruiter productivity',
        'Implemented email automation features that enabled personalized candidate outreach, nurturing, and engagement campaigns',
        'Collaborated with cross-functional teams using tools like Jira to manage project delivery, track workflows, and ensure alignment with business goals',
      ],
      tech: [ "JavaScript", "TypeScript", "Node.js", "Exprees.js", "Nest.js", "AWS", "Jest", "MongoDB", "Elasticsearch", "RabbitMQ", "Jenkins", "Jira"],
    },
    {
      id: 'frendy',
      company: 'Frendy',
      role: 'Full Stack Developer',
      period: 'Dec 2021 – Jan 2025',
      description: [
        'Designed and developed full-stack web applications, including Warehouse Management System (WMS), Customer Relationship Management (CRM), Point of Sale (POS), and delivery applications',
        'Utilized Node.js, Express.js, Nest.js, Vue.js, Vuetify, and MySQL to build scalable and reliable systems',
        'Engineered and maintained 7+ microservices, 2 user-facing apps, and 7 admin panels focused on performance and scalability',
        'Scaled platform infrastructure to support over 95,000 users and 700,000 orders, achieving high system reliability and uptime',
        'Processed, analyzed, and rendered complex business data using efficient back-end and front-end technologies',
        'Collaborated with product managers and design teams to deliver user-driven technical solutions aligned with business goals',
        'Led development and implementation of operational modules, including ticketing systems, combo management, multilevel stock management, and promotional offers',
        'Applied Redis for caching, Sentry, and microservice orchestration',
      ],
      tech: [ "JavaScript", "TypeScript", "Node.js", "Exprees.js", "Nest.js", "Vue.js", "Vuetify", "MySQL", "Redis", "Sentry", "Vercel", "Kafka", "Slack", "DBeaver"],
      metrics: [
        { label: 'Users', value: '95,000+' },
        { label: 'Orders', value: '700,000+' },
        { label: 'Microservices', value: '7+' },
      ],
    },
    {
      id: 'binbytes',
      company: 'Binbytes',
      role: 'Full Stack Developer',
      period: 'Feb 2021 – Nov 2021',
      description: [
        'Developed multiple websites and admin panels as a full stack development team',
        'Designed and implemented APIs and RESTful web services using Node.js',
        'Strong analytical, debugging, and problem-solving abilities in delivering quality',
      ],
      tech: ["HTML", "CSS", "JavaScript", "Node.js", 'Express', 'MongoDB'],
    },
  ],
  projects: [
    {
      id: 'wms',
      title: 'Warehouse Management System (WMS)',
      problem: 'Complex inventory management across multiple warehouses with real-time stock tracking, promotions, and multi-level stock management requirements.',
      approach: 'Built scalable backend APIs with Node.js and Nest.js, implemented queue-based processing with RabbitMQ for order fulfillment, and integrated Redis caching for high-performance stock queries. Designed flexible promotion engine and SKU management system.',
      result: 'Streamlined warehouse operations with real-time inventory visibility, reduced order processing time by 40%, and supported 700,000+ orders with 99.9% uptime.',
      tech: ['Node.js', 'Nest.js', 'MongoDB', 'Redis', 'RabbitMQ', 'MySQL'],
      highlights: [
        'Multi-level stock management across warehouses',
        'Real-time SKU tracking and inventory updates',
        'Queue-based order processing for scalability',
        'Redis caching for sub-100ms query response times',
        'Flexible promotion and discount engine',
        'Comprehensive reporting and analytics',
      ],
    },
    {
      id: 'crm-pos',
      title: 'CRM & POS Suite',
      problem: 'Need for integrated customer relationship management and point-of-sale system with order pipeline management, customer data centralization, and real-time reporting.',
      approach: 'Developed unified CRM and POS backend with RESTful APIs, implemented customer data aggregation, order pipeline with status tracking, and automated reporting. Built offer/combo management system with validation logic.',
      result: 'Centralized customer data management, improved order processing efficiency by 35%, and enabled data-driven decision making through comprehensive reporting dashboard.',
      tech: ['Node.js', 'Express', 'Nest.js', 'MySQL', 'Redis', 'Vue.js', 'Vuetify'],
      highlights: [
        'Unified customer data management system',
        'Real-time order pipeline tracking',
        'Automated offer and combo management',
        'Comprehensive reporting and analytics',
        'High-throughput API design for POS operations',
        'Redis caching for customer data and offers',
      ],
    },
    {
      id: 'recruitment-automation',
      title: 'Recruitment Automation',
      problem: 'Manual candidate sourcing and management, lack of integration with ATS platforms, and inefficient search capabilities across large candidate pools.',
      approach: 'Integrated multiple ATS platforms via APIs, implemented Elasticsearch for powerful candidate search and filtering, built automated email campaign system, and created webhook/cron-based automation for candidate pipeline management.',
      result: 'Reduced time-to-hire by 50%, improved candidate search efficiency with full-text search capabilities, and automated 80% of manual recruitment tasks through integrations and workflows.',
      tech: ['Node.js', 'Nest.js', 'MongoDB', 'Elasticsearch', 'RabbitMQ'],
      highlights: [
        'Multi-ATS platform integration',
        'Elasticsearch-powered candidate search',
        'Automated email campaign system',
        'Webhook-based candidate pipeline automation',
        'Cron job scheduling for recurring tasks',
        'Advanced filtering and search capabilities',
      ],
    },
  ],
  skills: [
    {
      id: 'backend',
      name: 'Backend',
      skills: [ "JavaScript", "TypeScript", "Node.js", "Exprees.js", "Nest.js", "AWS", "Jest"],
    },
    {
      id: 'data-infra',
      name: 'Data/Infra',
      skills: ['MySQL', 'MongoDB', 'Redis', 'Elasticsearch', 'RabbitMQ', 'Kafka', 'AWS', 'Vercel'],
    },
    {
      id: 'frontend',
      name: 'Frontend',
      skills: ['Vue.js', 'Vuetify', 'HTML', 'CSS', 'React'],
    },
    {
      id: 'devops-collab',
      name: 'DevOps/Collab',
      skills: ['Git', 'GitHub', 'GitLab', 'Jenkins', 'Postman', 'Sentry', 'Jira', 'VS Code', 'Cursor', 'DBeaver', 'MongoDB Compass'],
    },
  ],
  education: [
    {
      degree: 'B.Tech, Computer Science & Engineering',
      institution: 'Parul University',
      period: '2017–2021',
    },
    {
      degree: 'HSC, Science',
      institution: 'Elite International School',
      period: '2015–2017',
    },
  ],
  seo: {
    title: 'Umang Talpara - Backend-Focused Full Stack Developer',
    description: '4+ years building scalable, high-performance apps for SaaS, e-commerce, and recruitment. Expert in Node.js, microservices, and system architecture.',
    keywords: [
      'Umang Talpara',
      'Backend Developer',
      'Full Stack Developer',
      'Node.js',
      'Microservices',
      'Software Engineer',
      'Ahmedabad',
      'India',
    ],
  },
}

