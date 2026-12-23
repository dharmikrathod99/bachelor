export interface NavLinkItem {
  label: string
  href: string
  hasDropdown?: boolean
  external?: boolean
}

export interface ServiceItem {
  id: string
  slug: string
  title: string
  ctaLabel: string
  shortDescription: string
  description: string
  outcomes: string[]
  techStack: string[]
}

export interface ProjectItem {
  slug: string
  title: string
  type: string
  problem: string
  solution: string
  result: string
  tech: string[]
  liveUrl: string
  githubUrl: string
  image: string
  imageAlt: string
  highlights: string[]
}

export interface BlogPostItem {
  slug: string
  title: string
  category: string
  excerpt: string
  publishedAt: string
  updatedAt: string
  readTime: string
  image: string
  imageAlt: string
  content: string[]
}

export interface TestimonialItem {
  quote: string
  name: string
  role: string
}

export const siteConfig = {
  brand: {
    name: 'Bachelor Info Tech',
    shortName: 'Bachelor Info Tech',
    role: 'Web Development & AI Automation Agency',
    tagline: 'Engineering Digital Experiences. Automating Business Growth.',
    // TODO: replace with your real production domain
    url: 'https://bachelor.com',
    legacyUrl: 'https://bachelor.in/',
    location: 'Ahmedabad, India',
    pricingNote: 'Depends on scope and requirements',
    // TODO: replace with your real email and WhatsApp number
    email: 'info@bachelor.com',
    whatsappNumber: '+91 9016289684',
    whatsappUrl: 'https://api.whatsapp.com/send?phone=+919016289684',
    calendlyUrl: 'https://calendly.com/free-consulting-meet/30min',
    portfolioUrl: 'https://portfolio.tarasaka.com/',
    social: {
      // TODO: replace with your real LinkedIn, GitHub, and X URLs
      linkedin: 'https://www.linkedin.com/in/bachelor/',
      github: 'https://github.com/bachelor',
      instagram: 'https://www.instagram.com/bachelor/',
      facebook: 'https://www.facebook.com/bachelor/',
      x: 'https://x.com/bachelor',
    },
  },
  nav: {
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Services', href: '/services', hasDropdown: true },
      { label: 'Projects', href: '/projects' },
      { label: 'Blog', href: '/blog' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Contact', href: '/contact' },
    ] as readonly NavLinkItem[],
    servicesDropdown: [
      {
        title: 'Custom Web App Development',
        description: 'React and Next.js apps built for speed and scale.',
        href: '/services/nextjs-development',
      },
      {
        title: 'Business & Portfolio Websites',
        description: 'Fast, responsive sites that bring in leads.',
        href: '/services/react-development',
      },
      {
        title: 'API & Backend Development',
        description: 'Secure Node.js and Express APIs with MongoDB or PostgreSQL.',
        href: '/services/nodejs-api-development',
      },
      {
        title: 'Performance & Technical SEO',
        description: 'Core Web Vitals, clean code, schema, and crawlable structure.',
        href: '/services/technical-seo',
      },
    ],
    primaryCta: {
      label: 'Start a Project',
      href: '/#contact',
    },
  },
  hero: {
    h1: 'Full-Stack Developer for React, Next.js & Node.js Web Apps',
    supportLine: 'Freelance Full-Stack Developer • React · Next.js · Node.js',
    subtext:
      "Hi, I'm Bachelor. I build fast, SEO-friendly websites and web apps for startups and businesses, from idea to launch.",
    primaryCta: {
      label: 'Start a Project',
      href: '#contact',
    },
    secondaryCta: {
      label: 'View My Work',
      href: '#projects',
    },
    chips: ['React', 'Next.js', 'Node.js', 'MongoDB', 'PostgreSQL'],
  },
  trustStrip: [
    'React',
    'Next.js',
    'Node.js',
    'Express',
    'MongoDB',
    'PostgreSQL',
    'TypeScript',
    'Tailwind CSS',
  ],
  workedWith: {
    title: 'Digital Solutions for Businesses Across Industries',
    subtitle:
      'Bachelor Info Tech designs custom web applications, websites, and AI automation systems tailored to the operational needs of businesses in India and international markets.',
    cards: [
      {
        title: 'Startups',
        subtitle:
          'MVP web applications, scalable SaaS architectures, user onboarding flows, and rapid product iteration.',
      },
      {
        title: 'E-commerce and Retail',
        subtitle:
          'Fast custom storefronts, inventory and order workflows, payment integrations, and automated customer support.',
      },
      {
        title: 'Professional Services',
        subtitle:
          'Credible agency and consulting websites, client portals, appointment scheduling, and lead qualification.',
      },
      {
        title: 'Education',
        subtitle:
          'Learning portals, student enrollment workflows, enquiry management, and AI-assisted student support.',
      },
      {
        title: 'Healthcare',
        subtitle:
          'Responsive clinic websites, appointment booking systems, patient enquiry routing, and voice AI reminders.',
      },
      {
        title: 'Real Estate',
        subtitle:
          'Property listing platforms, CRM lead capture, automated follow-ups, and AI voice qualification for buyers.',
      },
      {
        title: 'Small and Medium-Sized Businesses',
        subtitle:
          'Custom CRM systems, internal dashboards, and business process automation to reduce manual repetitive work.',
      },
    ],
  },
  capabilities: {
    eyebrow: 'Engineering Capabilities',
    title: 'Technology & Engineering Expertise',
    subtitle:
      'We combine modern web technologies, application engineering, and intelligent automation to create reliable digital solutions designed around real business needs.',
    items: [
      {
        title: 'Custom Web Development',
        description:
          'Responsive, accessible business websites and landing experiences built with semantic HTML, clean UI architecture, and fast page delivery.',
      },
      {
        title: 'Full-Stack Application Engineering',
        description:
          'End-to-end web applications using React.js, Next.js, Node.js, Express.js, MongoDB, and PostgreSQL with structured APIs and authentication.',
      },
      {
        title: 'AI and Business Automation',
        description:
          'Custom AI agents, AI voice calling workflows, CRM integrations, and automated operational pipelines that simplify repetitive tasks.',
      },
      {
        title: 'Search and Performance Optimization',
        description:
          'Technical SEO foundations, structured data, clean URLs, and Core Web Vitals optimization for search engines and AI discovery platforms.',
      },
    ],
  },
  // Verified capabilities only — no invented statistics
  stats: [
    { value: 0, suffix: '+', label: 'Custom Web Development' },
    { value: 0, suffix: '+', label: 'Full-Stack Application Engineering' },
    { value: 0, suffix: '+', label: 'AI and Business Automation' },
    { value: 0, suffix: '', label: 'Search and Performance Optimization' },
  ],
  services: [
    {
      id: 'custom-web-apps',
      slug: 'nextjs-development',
      title: 'Custom Web App Development',
      ctaLabel: 'Explore Next.js Development',
      shortDescription: 'React and Next.js apps built for speed and scale.',
      description:
        'I engineer custom Next.js and React web applications with clean architecture, server-side rendering, and fast client navigation.',
      outcomes: [
        'Next.js App Router architecture with Server & Client Components',
        'Scalable state management and clean TypeScript codebases',
        'Fast page transitions and Core Web Vitals optimization',
        'Production deployment on Vercel or custom cloud servers',
      ],
      techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    },
    {
      id: 'business-websites',
      slug: 'react-development',
      title: 'Business & Portfolio Websites',
      ctaLabel: 'Explore React Development',
      shortDescription: 'Fast, responsive sites that bring in leads.',
      description:
        'I design and build high-converting business, startup, and portfolio websites that load quickly on mobile and convert visitors into enquiries.',
      outcomes: [
        'Responsive layouts built mobile-first with Tailwind CSS',
        'Clear conversion flows, contact forms, and WhatsApp/email routing',
        'Accessible semantic HTML5 with 44px+ touch targets',
        'Zero-bloat bundles and optimized WebP/AVIF media',
      ],
      techStack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
    },
    {
      id: 'api-backend',
      slug: 'nodejs-api-development',
      title: 'API & Backend Development',
      ctaLabel: 'Explore Node.js APIs',
      shortDescription: 'Secure Node.js and Express APIs with MongoDB or PostgreSQL.',
      description:
        'I build reliable REST APIs, authentication systems, and database schemas designed for security, data integrity, and low latency.',
      outcomes: [
        'RESTful APIs with Node.js, Express, and strict input validation',
        'MongoDB / Mongoose and PostgreSQL schema design & indexing',
        'JWT authentication, role-based access control, and rate limiting',
        'Third-party integrations (payments, email, AI APIs, webhooks)',
      ],
      techStack: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL'],
    },
    {
      id: 'performance-seo',
      slug: 'technical-seo',
      title: 'Performance & Technical SEO',
      ctaLabel: 'Explore Technical SEO',
      shortDescription: 'Core Web Vitals, clean code, schema, and crawlable structure.',
      description:
        'I build SEO into your codebase from day one so search engines and AI answer engines can crawl, understand, and rank your site.',
      outcomes: [
        'LCP < 2.5s, CLS < 0.1, and INP < 200ms performance tuning',
        'JSON-LD structured data (Person, Service, Article, FAQPage)',
        'Dynamic XML sitemaps, robots.txt, and clean canonical URLs',
        'llms.txt and semantic HTML structure for AI search visibility',
      ],
      techStack: ['Next.js Metadata', 'JSON-LD', 'Core Web Vitals', 'llms.txt'],
    },
    {
      id: 'full-stack-websites',
      slug: 'full-stack-website-development',
      title: 'Full-Stack Website Development',
      ctaLabel: 'Explore Full-Stack Websites',
      shortDescription: 'End-to-end MERN & Next.js websites engineered from UI to database.',
      description:
        'I build complete full-stack websites combining responsive React/Next.js frontends with Node.js, Express, and MongoDB or PostgreSQL backends.',
      outcomes: [
        'Complete frontend + backend architecture under one roof',
        'Admin dashboards, CMS workflows, and secure user accounts',
        'Clean TypeScript codebase ready for rapid feature iteration',
        'Production hosting on Vercel with automated CI/CD checks',
      ],
      techStack: ['React', 'Next.js', 'Node.js', 'MongoDB'],
    },
    {
      id: 'ai-automation',
      slug: 'ai-automation-development',
      title: 'AI Automation & Workflow Systems',
      ctaLabel: 'Explore AI Automation',
      shortDescription: 'Custom AI chatbots, lead qualification, and automated backend pipelines.',
      description:
        'I integrate Gemini, OpenAI, and custom Node.js webhook pipelines to automate customer support, lead capture, and internal workflows.',
      outcomes: [
        'Custom AI assistants trained on your business & product docs',
        'Automated lead capture, CRM sync, and email/WhatsApp alerts',
        'Streaming API routes with strict rate limiting and validation',
        'Structured analytics & conversation summaries in MongoDB',
      ],
      techStack: ['Gemini API', 'Next.js API', 'Node.js', 'MongoDB'],
    },
    {
      id: '3d-scroll-websites',
      slug: '3d-interactive-websites',
      title: '3D & Interactive Scroll Websites',
      ctaLabel: 'Explore 3D Scroll Sites',
      shortDescription: 'High-craft WebGL, GSAP & Motion scroll experiences that stand out.',
      description:
        'I craft memorable 3D and scroll-driven websites using WebGL/OGL, GSAP ScrollTrigger, and Motion—optimized so visuals never hurt Core Web Vitals.',
      outcomes: [
        '60fps WebGL shaders, particle fields, and interactive 3D scenes',
        'Smooth scroll choreography with GSAP & Motion primitives',
        'Lazy-loaded decorative canvases keeping LCP under 2.5s',
        'Full mobile responsiveness and reduced-motion fallbacks',
      ],
      techStack: ['WebGL / OGL', 'GSAP', 'Motion', 'Next.js'],
    },
    {
      id: 'saas-mvp',
      slug: 'saas-mvp-development',
      title: 'SaaS MVP & Dashboard Engineering',
      ctaLabel: 'Explore SaaS MVP Builds',
      shortDescription: 'Launch-ready SaaS products with auth, billing, and real-time analytics.',
      description:
        'I help startup founders go from idea to live SaaS MVP with multi-tenant data models, Stripe/Razorpay billing, and clean admin dashboards.',
      outcomes: [
        'Multi-tenant PostgreSQL or MongoDB database architecture',
        'Authentication, role permissions, and subscription webhooks',
        'Clean data tables, charts, and exportable reporting',
        'Rapid 3–6 week MVP delivery with post-launch support',
      ],
      techStack: ['Next.js', 'PostgreSQL', 'Node.js', 'TypeScript'],
    },
  ] as ServiceItem[],
  projects: [
    {
      slug: 'saas-analytics-dashboard',
      title: 'Lays Web Design in Modern Tech',
      type: 'Lays Web Design',
      // TODO: replace with your real project details and verified result
      problem: 'Static brand websites lacked interactive 3D product storytelling and smooth scroll choreography.',
      solution: "I built an interactive Lay's 3D web experience using React, Tailwind CSS, Three.js, GSAP, and Lenis.",
      result: 'TODO: add real metric (e.g. Sub-1.2s load time)',
      tech: ['React', 'Tailwind CSS', 'Three.js', 'GSAP', 'Lenis'],
      liveUrl: 'https://lays-seven.vercel.app/',
      githubUrl: 'https://github.com/bachelor',
      image: '/images/founder.jpg',
      imageAlt: 'Lays Web Design in Modern Tech built with React, Tailwind CSS, Three.js, GSAP, and Lenis by Bachelor',
      highlights: [
        'Interactive 3D product showcase powered by Three.js',
        'Smooth scroll choreography and motion timelines with Lenis & GSAP',
        'Responsive React and Tailwind CSS architecture for fast loading',
      ],
    },
    {
      slug: 'nextjs-ecommerce-storefront',
      title: 'Custom E-Commerce Storefront',
      type: 'E-Commerce Web App',
      // TODO: replace with your real project details and verified result
      problem: 'Slow legacy templates were hurting mobile conversions and search visibility for product pages.',
      solution: 'I engineered a server-rendered Next.js storefront with Express APIs, PostgreSQL inventory, and WebP optimization.',
      result: 'TODO: add real metric (e.g. 95+ Lighthouse score)',
      tech: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
      liveUrl: 'https://bachelor.com',
      githubUrl: 'https://github.com/bachelor',
      image: '/images/founder.jpg',
      imageAlt: 'Custom E-Commerce Storefront developed with Next.js and PostgreSQL by Bachelor',
      highlights: [
        'Server-rendered product pages with dynamic SEO metadata',
        'Fast filterable catalog and persistent cart state',
        'Clean checkout API integration with validation',
      ],
    },
    {
      slug: 'developer-portfolio-seo-architecture',
      title: 'SEO-First Portfolio & Content Platform',
      type: 'Portfolio & CMS Website',
      // TODO: replace with your real project details and verified result
      problem: 'Service businesses and founders struggled to rank with client-rendered SPAs lacking structured data.',
      solution: 'I built an App Router Next.js site with static generation, JSON-LD schema, dynamic sitemaps, and llms.txt.',
      result: 'TODO: add real metric (e.g. 100% indexable SSR routes)',
      tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
      liveUrl: 'https://bachelor.com',
      githubUrl: 'https://github.com/bachelor',
      image: '/images/founder.jpg',
      imageAlt: 'SEO-First Portfolio and Content Platform built with Next.js App Router by Bachelor',
      highlights: [
        'Zero-CLS typography via next/font and optimized next/image assets',
        'Reusable JSON-LD structured data across all routes',
        'Dedicated service, case study, and blog article templates',
      ],
    },
  ] as ProjectItem[],
  framework: {
    eyebrow: 'DEVELOPMENT PROCESS',
    title: 'From Idea to Launch — A Clear Development Process',
    subtitle:
      'Every project follows a structured five-stage engineering workflow so you always know what is being built and why.',
    steps: [
      {
        number: '01',
        title: 'Discovery and Planning',
        description: 'Understand business goals, requirements and project scope.',
      },
      {
        number: '02',
        title: 'Strategy and Design',
        description: 'Plan the technical architecture and user experience.',
      },
      {
        number: '03',
        title: 'Development and Integration',
        description: 'Build the solution and integrate necessary technologies and services.',
      },
      {
        number: '04',
        title: 'Testing and Optimization',
        description: 'Test responsiveness, functionality, performance and reliability.',
      },
      {
        number: '05',
        title: 'Deployment and Support',
        description: 'Launch the completed solution and provide agreed post-launch support.',
      },
    ],
  },
  caseResults: {
    eyebrow: 'SELECTED PROJECTS',
    title: 'Selected Projects',
    subtitle: 'Custom full-stack web apps and websites built with React, Next.js, Node.js, MongoDB, and PostgreSQL.',
    items: [
      {
        client: 'SaaS Analytics & AI Platform',
        metric: 'MERN',
        unit: 'Next.js + Node.js + MongoDB',
        detail:
          'Built a full-stack dashboard with JWT auth, lead tracking, and Gemini AI chat integration.',
        badge: 'Full-Stack App',
      },
      {
        client: 'Custom E-Commerce Storefront',
        metric: 'Next.js',
        unit: 'PostgreSQL + Express API',
        detail:
          'Engineered fast server-rendered product pages, clean APIs, and responsive mobile checkout.',
        badge: 'E-Commerce',
      },
      {
        client: 'SEO-First Portfolio Platform',
        metric: '95+',
        unit: 'Target Lighthouse Score',
        detail:
          'App Router static generation with JSON-LD schema, dynamic sitemaps, and clean semantic HTML.',
        badge: 'Technical SEO',
      },
    ],
    disclaimer: 'TODO: replace project metrics above with your verified live production numbers.',
  },
  whyWorkWithMe: {
    title: 'Technology Built Around Your Business Goals',
    subtitle:
      'As a technical agency in India serving local and international clients, we focus on practical engineering decisions that support long-term business operations.',
    items: [
      {
        title: 'Business-Focused Development',
        description:
          'Every feature, workflow, and interface is planned around your operational goals and customer journey rather than unnecessary complexity.',
      },
      {
        title: 'Modern Technology Stack',
        description:
          'We build with proven, widely supported tools including React.js, Next.js, Node.js, Express.js, MongoDB, and PostgreSQL for long-term maintainability.',
      },
      {
        title: 'Intelligent Automation',
        description:
          'We connect AI agents, voice calling workflows, and CRM systems to reduce manual follow-ups and speed up everyday business processes.',
      },
      {
        title: 'Scalable Architecture',
        description:
          'Clean modular codebases, structured database schemas, and documented REST APIs allow your platform to grow as your team and traffic expand.',
      },
      {
        title: 'Performance and Reliability',
        description:
          'Fast page loads, responsive layouts across devices, and technical SEO structure are engineered into every build from the start.',
      },
      {
        title: 'Transparent Communication',
        description:
          'Direct collaboration with clear milestones, realistic timelines, and honest technical guidance from discovery through post-launch support.',
      },
    ],
  },
  bestFit: {
    title: 'Who We Help',
    subtitle:
      'Bachelor Info Tech partners with startups, entrepreneurs, and growing companies ready to invest in dependable custom software and automation.',
    greatFit: [
      'Startups and entrepreneurs launching custom web applications or SaaS MVPs',
      'Small and medium-sized businesses modernizing websites, CRMs, and internal operations',
      'Growing companies in India and internationally adopting AI agents and process automation',
    ],
    notBestFit: [
      'Projects seeking instant pre-made templates without custom engineering or integration',
      'Short-term fixes that compromise security, maintainability, or technical quality',
    ],
  },
  expertise: {
    eyebrow: 'OUR EXPERTISE',
    title: 'Engineering Modern Digital Experiences',
    subtitle:
      'Practical full-stack engineering, database architecture, and AI automation built with reliable modern technologies.',
    items: [
      {
        title: 'Frontend Development',
        description:
          'Interactive, responsive user interfaces built with React.js, Next.js, JavaScript, TypeScript, and Tailwind CSS.',
      },
      {
        title: 'Backend Development',
        description:
          'Structured server-side applications, authentication, and business logic powered by Node.js and Express.js.',
      },
      {
        title: 'Database Engineering',
        description:
          'Reliable data modeling, indexing, and query optimization using MongoDB and PostgreSQL.',
      },
      {
        title: 'API Development and Integration',
        description:
          'Custom REST APIs and third-party integrations connecting payments, CRMs, and internal tools.',
      },
      {
        title: 'AI and Workflow Automation',
        description:
          'Custom AI agents and automated business process workflows that handle repetitive operational tasks.',
      },
      {
        title: 'Voice AI and Conversational Systems',
        description:
          'AI voice calling solutions and conversational chatbots designed for customer support and lead qualification.',
      },
      {
        title: 'Technical SEO and Performance Optimization',
        description:
          'Semantic HTML, structured JSON-LD data, crawlable architecture, and Core Web Vitals tuning.',
      },
    ],
  },
  journey: {
    eyebrow: 'HOW A PROJECT FLOWS',
    title: 'From Idea to Production Launch',
    subtitle: 'Every stage is structured to ship clean, fast, and maintainable software.',
    nodes: [
      {
        step: '01',
        title: 'Discover',
        description: 'Align on goals, users, and technical scope.',
      },
      {
        step: '02',
        title: 'Design & Plan',
        description: 'Define database schemas, APIs, and milestones.',
      },
      {
        step: '03',
        title: 'Build',
        description: 'Develop React, Next.js, and Node.js features cleanly.',
      },
      {
        step: '04',
        title: 'SEO & Speed Check',
        description: 'Verify Core Web Vitals, metadata, and JSON-LD.',
      },
      {
        step: '05',
        title: 'Launch & Support',
        description: 'Deploy to production with ongoing maintenance.',
      },
    ],
    toastTitle: 'Project deployed',
    toastBody: 'Next.js + Node.js build live and indexed',
  },
  about: {
    eyebrow: 'ABOUT BACHELOR INFO TECH',
    title: 'Building Digital Solutions That Move Businesses Forward',
    bio: 'Bachelor Info Tech is a technology agency specializing in custom web development, software engineering, and AI-powered business automation.',
    secondaryBio:
      'We help businesses transform ideas into functional, scalable, and user-focused digital solutions.',
    paragraphs: [
      'Bachelor Info Tech is a web development and AI automation agency based in Ahmedabad, India, serving startups, entrepreneurs, and growing companies across India and international markets.',
      'We specialize in custom website development, full-stack web applications, custom CRM software, AI agents, and AI voice calling solutions engineered to simplify everyday business operations.',
      'Our approach combines modern technologies, thoughtful engineering, and intelligent automation to solve real business challenges—helping teams launch faster, reduce manual work, and build reliable digital foundations.',
    ],
    expertiseTags: [
      'Custom Web Development',
      'Full-Stack Web Apps',
      'AI Agents & Voice AI',
      'CRM & Process Automation',
      'API Integrations',
      'Technical SEO & Speed',
    ],
    image: '/images/founder.jpg',
    imageAlt: 'Bachelor Info Tech — Web Development and AI Automation Agency',
  },
  researchFocus: {
    title: 'Engineering Modern Digital Experiences',
    description:
      'We build custom web applications, APIs, and AI automation systems using React.js, Next.js, Node.js, Express.js, MongoDB, PostgreSQL, and JavaScript.',
    expertiseTitle: 'Core Technologies',
  },
  blogPosts: [
    {
      slug: 'nextjs-seo-checklist',
      title: 'Technical SEO & Performance Guide for Next.js Business Websites',
      category: 'Technical SEO',
      excerpt:
        'How Next.js App Router, clean metadata, semantic HTML, JSON-LD schema, and Core Web Vitals optimization support search visibility.',
      publishedAt: '2026-12-01',
      updatedAt: '2026-12-18',
      readTime: '5 min read',
      image: '/images/founder.jpg',
      imageAlt: 'Technical SEO and Next.js performance guide by Bachelor Info Tech',
      content: [
        'A modern business website needs more than clean visual design—search engines and AI discovery platforms rely on clear page structure, descriptive metadata, and fast performance to understand your services.',
        'Using Next.js App Router, server-rendered HTML ensures every important heading, service description, and FAQ answer is immediately readable without waiting for client-side scripts.',
        'Pair clean URLs and single-H1 heading hierarchy with structured JSON-LD data (Organization, Service, Article, and FAQPage) and optimized next/image assets to keep Core Web Vitals fast across desktop and mobile.',
      ],
    },
    {
      slug: 'how-much-does-a-web-app-cost-in-2026',
      title: 'Custom Website vs. Full-Stack Web App: Planning Scope & Budget',
      category: 'Full-Stack Development',
      excerpt:
        'A practical breakdown of what shapes the timeline and cost of custom React.js, Next.js, and Node.js software for growing businesses.',
      publishedAt: '2026-12-10',
      updatedAt: '2026-12-18',
      readTime: '6 min read',
      image: '/images/founder.jpg',
      imageAlt: 'Custom web application planning guide by Bachelor Info Tech',
      content: [
        'Every custom software project varies based on user workflows, third-party API integrations, database complexity, and automation requirements.',
        'A focused business website built with React.js and Next.js requires a different engineering scope than a multi-role web application or custom CRM with Node.js, Express.js, MongoDB, or PostgreSQL.',
        'Starting with clear discovery and modular architecture lets startups and SMEs launch core functionality quickly and expand with AI workflows or new modules over time.',
      ],
    },
    {
      slug: 'ai-business-automation-agents-and-voice-ai',
      title: 'How AI Agents & Voice AI Simplify Business Process Automation',
      category: 'AI Automation',
      excerpt:
        'Practical ways growing companies use AI agents, conversational chatbots, and AI voice calling to handle enquiries and CRM updates.',
      publishedAt: '2026-12-15',
      updatedAt: '2026-12-20',
      readTime: '5 min read',
      image: '/images/founder.jpg',
      imageAlt: 'AI business automation and voice AI guide by Bachelor Info Tech',
      content: [
        'AI business automation connects intelligent agents and voice systems directly to your website, CRM, and internal APIs to handle repetitive operational steps.',
        'Instead of manually sorting enquiries or repeating qualification calls, AI chatbots and voice calling workflows can capture structured details, answer common questions, and route qualified leads to your team.',
        'When built alongside reliable backend APIs and clear human handoffs, automation saves team hours while keeping customer communication responsive.',
      ],
    },
    {
      slug: 'custom-crm-development-and-api-integrations',
      title: 'When Growing Companies Benefit From Custom CRM Development',
      category: 'CRM & Integrations',
      excerpt:
        'How tailored CRM dashboards and API integrations replace scattered spreadsheets and connect sales, support, and operations.',
      publishedAt: '2026-12-18',
      updatedAt: '2026-12-22',
      readTime: '5 min read',
      image: '/images/founder.jpg',
      imageAlt: 'Custom CRM development guide by Bachelor Info Tech',
      content: [
        'Off-the-shelf tools often force teams to adapt their workflow to rigid software limits or pay for unused features across growing teams.',
        'Custom CRM development with React.js, Node.js, and PostgreSQL or MongoDB lets businesses centralize leads, client onboarding, and automated notifications in one tailored workspace.',
        'Combined with clean API integrations, your website forms, AI chat assistants, and billing tools stay synchronized automatically.',
      ],
    },
  ] as BlogPostItem[],
  insights: {
    title: 'Insights on Web Development, AI & Digital Innovation',
    subtitle:
      'Practical educational articles on custom web development, React.js and Next.js engineering, AI business automation, CRM systems, and technical SEO.',
    posts: [
      {
        category: 'Technical SEO',
        title: 'Technical SEO & Performance Guide for Next.js Business Websites',
        excerpt:
          'How Next.js App Router, clean metadata, semantic HTML, JSON-LD schema, and Core Web Vitals optimization support search visibility.',
        image: '/images/founder.jpg',
      },
      {
        category: 'Full-Stack Development',
        title: 'Custom Website vs. Full-Stack Web App: Planning Scope & Budget',
        excerpt:
          'A practical breakdown of what shapes the timeline and cost of custom React.js, Next.js, and Node.js software for growing businesses.',
        image: '/images/founder.jpg',
      },
      {
        category: 'AI Automation',
        title: 'How AI Agents & Voice AI Simplify Business Process Automation',
        excerpt:
          'Practical ways growing companies use AI agents, conversational chatbots, and AI voice calling to handle enquiries and CRM updates.',
        image: '/images/founder.jpg',
      },
      {
        category: 'CRM & Integrations',
        title: 'When Growing Companies Benefit From Custom CRM Development',
        excerpt:
          'How tailored CRM dashboards and API integrations replace scattered spreadsheets and connect sales, support, and operations.',
        image: '/images/founder.jpg',
      },
    ],
  },
  // No invented testimonials — stays hidden unless real, verifiable client reviews are added
  testimonials: [] as TestimonialItem[],
  industryFaqs: [
    {
      question: 'What services does Bachelor Info Tech provide?',
      answer:
        'Bachelor Info Tech provides custom website development, full-stack web application engineering, AI automation, custom AI agent development, AI voice calling solutions, custom CRM development, API integrations, and technical SEO optimization for businesses in India and internationally.',
    },
    {
      question: 'Does Bachelor Info Tech develop custom websites?',
      answer:
        'Yes. We design and build custom websites from the ground up rather than relying on bloated generic templates, focusing on responsive layouts, clean code, fast loading speeds, and search-friendly structure tailored to your business goals.',
    },
    {
      question: 'What technologies do you use for web development?',
      answer:
        'Our core web development stack includes React.js, Next.js, JavaScript, TypeScript, and Tailwind CSS on the frontend, paired with Node.js, Express.js, MongoDB, and PostgreSQL on the backend for scalable and maintainable applications.',
    },
    {
      question: 'What is AI business automation?',
      answer:
        'AI business automation uses intelligent software workflows, AI assistants, and API integrations to handle repetitive tasks such as lead qualification, customer enquiry responses, appointment routing, and CRM data updates automatically.',
    },
    {
      question: 'Can you develop custom AI agents?',
      answer:
        'Yes. We build custom AI agents tailored to your business knowledge base and operational workflows, capable of answering customer questions, collecting structured enquiry details, and connecting with your backend APIs or CRM.',
    },
    {
      question: 'Do you offer AI voice calling solutions?',
      answer:
        'Yes. We build AI voice calling solutions and conversational voice workflows for inbound and outbound business use cases such as enquiry qualification, appointment confirmations, and automated customer support.',
    },
    {
      question: 'Can you build custom CRM software?',
      answer:
        'Yes. We develop custom CRM platforms and internal business dashboards tailored to how your team tracks leads, manages client pipelines, automates follow-ups, and integrates with your website and communication channels.',
    },
    {
      question: 'Do you work with international clients?',
      answer:
        'Yes. While Bachelor Info Tech is based in Ahmedabad, India, we work with startups, entrepreneurs, and growing companies across India as well as international clients with clear remote communication and milestone-based delivery.',
    },
    {
      question: 'How can I start a project with Bachelor Info Tech?',
      answer:
        'You can start by submitting your project requirements through our contact form or reaching out via email or WhatsApp. We review your goals, schedule a discovery discussion if needed, and outline a clear technical plan.',
    },
    {
      question: 'How do I get an estimate for my project?',
      answer:
        'Share a brief overview of what you want to build—such as a custom website, web application, CRM, or AI automation workflow—along with your target timeline. We review the scope and provide a transparent, requirement-based estimate.',
    },
  ],
  industries: [
    'React.js',
    'Next.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'PostgreSQL',
    'JavaScript',
    'AI & Voice Systems',
  ],
  faqs: [
    {
      question: 'What services does Bachelor Info Tech provide?',
      answer:
        'Bachelor Info Tech provides custom website development, full-stack web application engineering, AI automation, custom AI agent development, AI voice calling solutions, custom CRM development, API integrations, and technical SEO optimization for businesses in India and internationally.',
    },
    {
      question: 'Does Bachelor Info Tech develop custom websites?',
      answer:
        'Yes. We design and build custom websites from the ground up rather than relying on bloated generic templates, focusing on responsive layouts, clean code, fast loading speeds, and search-friendly structure tailored to your business goals.',
    },
    {
      question: 'What technologies do you use for web development?',
      answer:
        'Our core web development stack includes React.js, Next.js, JavaScript, TypeScript, and Tailwind CSS on the frontend, paired with Node.js, Express.js, MongoDB, and PostgreSQL on the backend for scalable and maintainable applications.',
    },
    {
      question: 'What is AI business automation?',
      answer:
        'AI business automation uses intelligent software workflows, AI assistants, and API integrations to handle repetitive tasks such as lead qualification, customer enquiry responses, appointment routing, and CRM data updates automatically.',
    },
    {
      question: 'Can you develop custom AI agents?',
      answer:
        'Yes. We build custom AI agents tailored to your business knowledge base and operational workflows, capable of answering customer questions, collecting structured enquiry details, and connecting with your backend APIs or CRM.',
    },
    {
      question: 'Do you offer AI voice calling solutions?',
      answer:
        'Yes. We build AI voice calling solutions and conversational voice workflows for inbound and outbound business use cases such as enquiry qualification, appointment confirmations, and automated customer support.',
    },
    {
      question: 'Can you build custom CRM software?',
      answer:
        'Yes. We develop custom CRM platforms and internal business dashboards tailored to how your team tracks leads, manages client pipelines, automates follow-ups, and integrates with your website and communication channels.',
    },
    {
      question: 'Do you work with international clients?',
      answer:
        'Yes. While Bachelor Info Tech is based in Ahmedabad, India, we work with startups, entrepreneurs, and growing companies across India as well as international clients with clear remote communication and milestone-based delivery.',
    },
    {
      question: 'How can I start a project with Bachelor Info Tech?',
      answer:
        'You can start by submitting your project requirements through our contact form or reaching out via email or WhatsApp. We review your goals, schedule a discovery discussion if needed, and outline a clear technical plan.',
    },
    {
      question: 'How do I get an estimate for my project?',
      answer:
        'Share a brief overview of what you want to build—such as a custom website, web application, CRM, or AI automation workflow—along with your target timeline. We review the scope and provide a transparent, requirement-based estimate.',
    },
  ],
  contact: {
    eyebrow: 'DISCUSS YOUR PROJECT',
    title: "Have an Idea? Let's Build Something That Matters.",
    subtitle:
      'Whether you need a professional website, a custom web application, or an intelligent AI automation system, Bachelor Info Tech can help turn your business requirements into practical digital solutions.',
    ctaLabel: 'Discuss Your Project',
    serviceTypes: [
      'Custom Website Development',
      'Full-Stack Web Application (React / Next.js / Node.js)',
      'AI Automation & Custom AI Agents',
      'AI Voice Calling Solutions',
      'Custom CRM & Business Process Automation',
      'API Integrations & Technical SEO',
    ],
    budgetRanges: [
      'Under $1,000',
      '$1,000 – $3,000',
      '$3,000 – $7,500',
      '$7,500+',
      'Let’s discuss scope',
    ],
  },
} as const
