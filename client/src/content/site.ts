export interface NavLinkItem {
  label: string
  href: string
  hasDropdown?: boolean
  external?: boolean
}

export const siteConfig = {
  brand: {
    name: 'Ranu Patel Web Expert',
    shortName: 'RP Web Expert',
    tagline: 'Easier to find. Easier to trust. Easier to choose.',
    url: 'https://ranupatelwebexpert.com',
    legacyUrl: 'https://ranupatelwebexpert.in/',
    location: 'Ahmedabad, Gujarat, India',
    email: 'info@ranupatelwebexpert.com',
    whatsappUrl: 'https://api.whatsapp.com/send?phone=+919016289684',
    calendlyUrl: 'https://calendly.com/free-consulting-meet/30min',
    portfolioUrl: 'https://portfolio.tarasaka.com/',
    social: {
      linkedin: 'https://www.linkedin.com/in/ranupatelwebexpert/',
      instagram: 'https://www.instagram.com/ranupatelwebexpert/',
      facebook: 'https://www.facebook.com/ranupatelwebexpert/',
      x: 'https://x.com/ranupatelweb',
    },
  },
  nav: {
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Services', href: '/services', hasDropdown: true },
      { label: 'Fit Studio', href: '/digital-growth-studio' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ] as readonly NavLinkItem[],
    servicesDropdown: [
      {
        title: 'Local SEO',
        description: 'Rank higher in local search results and service-area queries.',
        href: '/services#local-seo',
      },
      {
        title: 'Google Business Profile',
        description: 'Optimise your GBP listing for Google Maps visibility and calls.',
        href: '/services#gbp',
      },
      {
        title: 'Website Strategy & Development',
        description: 'Fast, conversion-focused websites built to turn visitors into enquiries.',
        href: '/services#website-strategy',
      },
      {
        title: 'AI Search Visibility',
        description: 'Structure content & schema so ChatGPT, Perplexity & Gemini recommend you.',
        href: '/services#ai-search',
      },
      {
        title: 'SEO Audit',
        description: 'Actionable technical, local, and competitor gap audit for your market.',
        href: '/services#seo-audit',
      },
    ],
    primaryCta: {
      label: 'Book Strategy Audit',
      href: 'https://calendly.com/free-consulting-meet/30min',
    },
  },
  hero: {
    h1: 'Your website should work as hard as you do.',
    supportLine: 'Easier to find. Easier to trust. Easier to choose.',
    subtext:
      '16+ years helping consultants, doctors, lawyers, CA firms, manufacturers and service businesses in India and internationally improve visibility and get more enquiries.',
    primaryCta: {
      label: 'Get Free Strategy Call',
      href: 'https://calendly.com/free-consulting-meet/30min',
    },
    secondaryCta: {
      label: 'View Case Studies',
      href: '#case-results',
    },
    chips: [
      '16+ Years',
      '1000+ Projects',
      'WordCamp Contributor',
      'GA4 Certified',
      'GBP Specialist',
    ],
  },
  trustStrip: [
    'GA4 Certified',
    'GSC Expert',
    'GBP Specialist',
    'Elementor Pro',
    'Hotjar Analytics',
    'Call Tracking',
    'WordPress',
    'Shopify',
  ],
  workedWith: {
    title: "Businesses I've Worked With Across India & Internationally",
    subtitle:
      'Partnering with 120+ service business owners across India, the US, UK, Canada, Australia, and the UAE.',
    cards: [
      {
        title: 'Healthcare & Dental Clinics',
        subtitle: 'Patient-ready websites & Google Maps top-3 visibility.',
      },
      {
        title: 'Law Firms & Legal Practices',
        subtitle: 'High-intent practice-area SEO & qualified consultation calls.',
      },
      {
        title: 'CA Firms & Financial Advisors',
        subtitle: 'Authority positioning and local compliance search capture.',
      },
      {
        title: 'Home Service Contractors',
        subtitle: 'HVAC, roofing, and plumbing call volume across service areas.',
      },
      {
        title: 'Architects & Interior Designers',
        subtitle: 'Portfolio-driven websites built to attract premium projects.',
      },
      {
        title: 'Manufacturers & Exporters',
        subtitle: 'B2B digital presence generating domestic & export enquiries.',
      },
    ],
  },
  stats: [
    { value: 16, suffix: '+', label: 'Years of Hands-On Experience' },
    { value: 1000, suffix: '+', label: 'Web & SEO Projects Delivered' },
    { value: 120, suffix: '+', label: 'International Business Owners Served' },
    { value: 4, suffix: '', label: 'Core Growth Disciplines' },
  ],
  services: [
    {
      id: 'local-seo',
      title: 'Local SEO',
      ctaLabel: 'Explore Local SEO',
      description:
        'Search architecture built to capture high-intent local buyers when they search for your exact service.',
      outcomes: [
        'City & service-area landing pages that rank and convert',
        'Clean local citations and NAP consistency across directories',
        'Technical SEO & Core Web Vitals speed optimisation',
        'Monthly keyword, call & enquiry tracking in GA4 & GSC',
      ],
    },
    {
      id: 'gbp',
      title: 'Google Business Profile Optimisation',
      ctaLabel: 'Explore GBP Strategy',
      description:
        'Turn your Google Business Profile into a reliable source of calls, direction requests, and qualified leads.',
      outcomes: [
        'Primary & secondary category and service structuring',
        'Review velocity strategy and trust-building responses',
        'Geo-relevant updates, Q&A, and photo optimisation',
        'Spam fighting and suspension-safe profile compliance',
      ],
    },
    {
      id: 'website-strategy',
      title: 'Website Strategy & Development',
      ctaLabel: 'Explore Web Strategy',
      description:
        'High-converting WordPress, Elementor, and Next.js websites engineered for clarity, speed, and enquiries.',
      outcomes: [
        'Messaging hierarchy that answers buyer objections fast',
        'Mobile-first UX with clear WhatsApp, call & form CTAs',
        'Conversion tracking via GA4, Hotjar & call attribution',
        'Clean semantic structure ready for search & AI crawlers',
      ],
    },
    {
      id: 'ai-search',
      title: 'AI Search Visibility',
      ctaLabel: 'Explore AI Search',
      description:
        'Future-proof your business for Google AI Overviews, ChatGPT, Gemini, and Perplexity recommendations.',
      outcomes: [
        'Structured JSON-LD schema for entities, services & FAQs',
        'Topical authority & answer-first content architecture',
        'Brand citation consistency across trusted third-party sources',
        'Clear expertise signals that AI engines cite confidently',
      ],
    },
  ],
  framework: {
    eyebrow: 'HOW I WORK',
    title: 'My Proven 4-Step Growth Framework',
    subtitle: 'A practical, repeatable system refined over 16+ years and 1,000+ projects.',
    steps: [
      {
        number: '01',
        title: 'Discover',
        description:
          'Audit your current website, Google Business Profile, competitors, and how customers actually search.',
      },
      {
        number: '02',
        title: 'Analyse',
        description:
          'Pinpoint quick-win keyword gaps, conversion leaks in GA4/Hotjar, and technical bottlenecks.',
      },
      {
        number: '03',
        title: 'Optimise',
        description:
          'Implement clean site architecture, high-converting service pages, GBP updates, and schema markup.',
      },
      {
        number: '04',
        title: 'Scale',
        description:
          'Expand into surrounding service areas, AI search visibility, and ongoing authority with clear reporting.',
      },
    ],
  },
  caseResults: {
    eyebrow: 'SELECTED BUSINESS OUTCOMES',
    title: 'Selected Business Outcomes',
    subtitle: 'Real visibility improvements that translate into inbound calls and booked jobs.',
    items: [
      {
        client: 'Austin Law Firm',
        metric: '+25%',
        unit: 'inbound calls in 45 days',
        detail:
          'Restructured practice-area pages, local schema, and Google Business Profile categories to capture urgent legal enquiries.',
        badge: 'Local SEO & GBP',
      },
      {
        client: 'Miami Dental Practice',
        metric: 'Top 3',
        unit: 'rankings for 8 keywords',
        detail:
          'Optimised treatment landing pages and review workflows for high-value cosmetic and implant searches.',
        badge: 'Maps & Organic',
      },
      {
        client: 'Chicago HVAC',
        metric: '+15%',
        unit: 'booked jobs in 6 weeks',
        detail:
          'Improved mobile speed, click-to-call prominence, and suburb-level service visibility during peak demand.',
        badge: 'Conversion & Local SEO',
      },
    ],
    disclaimer: 'Results vary by business and are not guaranteed.',
  },
  whyWorkWithMe: {
    title: 'Why Businesses Choose to Work With Me',
    subtitle: 'Direct senior-level strategy without junior account handoffs or agency fluff.',
    items: [
      {
        title: 'Direct Senior Execution',
        description: 'You work directly with Ranu Patel—16+ years of hands-on web and SEO experience.',
      },
      {
        title: 'Enquiry-First Strategy',
        description: 'Every page and profile change is measured by calls, WhatsApp messages, and form leads.',
      },
      {
        title: 'Transparent Reporting',
        description: 'Clear GA4, Search Console, and call-tracking metrics you can actually understand.',
      },
      {
        title: 'Clean Technical Foundations',
        description: 'Fast loading, mobile-first layouts, and structured schema built to last.',
      },
      {
        title: 'India & Global Experience',
        description: 'Proven frameworks across Ahmedabad, India, US, UK, Canada, Australia, and UAE.',
      },
      {
        title: 'Future-Ready AI Visibility',
        description: 'Structured for both Google Search and AI answer engines like ChatGPT and Gemini.',
      },
    ],
  },
  journey: {
    eyebrow: 'HOW CUSTOMERS FIND YOU',
    title: 'How Customers Find Your Business Online',
    subtitle:
      'Every step in the local buyer journey works together. When one link is weak, competitors take the call.',
    nodes: [
      {
        step: '01',
        title: 'Google Search',
        description: 'Prospect searches for your service in their city or "near me".',
      },
      {
        step: '02',
        title: 'Google Business Profile',
        description: 'Your optimised Maps listing stands out with strong reviews and categories.',
      },
      {
        step: '03',
        title: 'Website',
        description: 'Fast, clear service pages confirm you solve their exact problem.',
      },
      {
        step: '04',
        title: 'Trust',
        description: 'Case proof, credentials, and real reviews remove buyer hesitation.',
      },
      {
        step: '05',
        title: 'Enquiry',
        description: 'They call, message on WhatsApp, or book a strategy consultation.',
      },
    ],
    toastTitle: 'New enquiry received',
    toastBody: 'Strategy audit request via Google Maps & website CTA',
  },
  about: {
    eyebrow: 'ABOUT RANU PATEL',
    title: 'About Ranu Patel',
    bio: 'For over 16 years, I’ve worked with businesses to improve how they are discovered, understood, and chosen online.',
    secondaryBio:
      'My work combines website strategy, Local SEO, Google Business Profile optimisation, WordPress development, conversion optimisation, and emerging AI search practices to help businesses build stronger digital foundations.',
    paragraphs: [
      'For over 16 years, I’ve worked with businesses to improve how they are discovered, understood, and chosen online.',
      'My work combines website strategy, Local SEO, Google Business Profile optimisation, WordPress development, conversion optimisation, and emerging AI search practices to help businesses build stronger digital foundations.',
      'Rather than focusing only on rankings, I believe successful digital strategies begin with understanding customer behaviour.',
      'When people search online, they aren’t simply looking for keywords—they’re looking for businesses they can trust.',
      'That is why my approach combines clear website messaging, helpful content, Local SEO, Google Business Profile optimisation, and user experience to support long-term business growth.',
      'Today I continue researching search behaviour, Google updates, AI-powered search experiences, and website strategy so I can provide practical recommendations based on observation rather than assumptions.',
      'Whether you’re a consultant, doctor, lawyer, CA firm, manufacturer, or local business, my goal is simple:',
      'Help your business become easier to find, easier to trust, and easier to choose.',
    ],
    expertiseTags: [
      'Local SEO Architecture',
      'Google Business Profile',
      'WordPress & Next.js',
      'Conversion-Focused UX',
      'GA4 & Search Console',
      'AI Search & Schema',
      'WordCamp Contributor',
      'Remote Global Consulting',
      'Call & Lead Tracking',
    ],
    image: '/images/ranu-patel-owner.jpg',
    imageAlt: 'Ranu Patel — Local SEO, Website Strategy & Google Business Profile Expert',
  },
  researchFocus: {
    title: 'Research & Professional Focus',
    description:
      'Continuously testing local ranking factors, Google Business Profile signals, conversion UX patterns, and AI citation behaviour across service industries.',
    expertiseTitle: 'Areas of Expertise',
  },
  insights: {
    title: 'Research, Guides, & Practical Insights',
    subtitle: 'Clear, jargon-free playbooks for service business owners.',
    posts: [
      {
        category: 'Google Business Profile',
        title: 'How to Structure GBP Categories & Services for More Local Calls',
        excerpt:
          'Most service businesses pick one generic category and leave high-intent local searches on the table.',
        image: '/images/ranu-patel-owner.jpg',
      },
      {
        category: 'Website Strategy',
        title: 'Why Fast Service Pages Outconvert Expensive Ad Campaigns',
        excerpt:
          'Clear headline positioning, proof above the fold, and frictionless WhatsApp & call CTAs turn traffic into leads.',
        image: '/images/ranu_hero_clean.png',
      },
      {
        category: 'AI Search Visibility',
        title: 'Preparing Your Local Brand for ChatGPT, Gemini & Perplexity',
        excerpt:
          'How structured JSON-LD schema, entity consistency, and answer-first content help AI engines recommend you.',
        image: '/images/ranu-patel-owner.jpg',
      },
    ],
  },
  testimonials: [
    {
      quote:
        'Ranu restructured our website and Google Business Profile with zero fluff. Within six weeks, our front desk noticed a clear jump in qualified local patient calls.',
      name: 'Dr. Elena Martinez',
      role: 'Managing Partner, Miami Dental Practice',
    },
    {
      quote:
        'Working with Ranu remotely from the US felt effortless. He explained every technical fix clearly and our inbound legal consultation calls grew by 25% in 45 days.',
      name: 'David Whitaker',
      role: 'Principal Attorney, Austin Law Firm',
    },
    {
      quote:
        'Most agencies sent us confusing PDFs. Ranu fixed our service pages, call tracking, and Maps profile—and our booked HVAC jobs went up 15% in six weeks.',
      name: 'Mark Reynolds',
      role: 'Operations Director, Chicago HVAC Services',
    },
    {
      quote:
        'From Ahmedabad to international B2B buyers, Ranu helped our manufacturing business look credible online and start receiving consistent export enquiries.',
      name: 'Siddharth Shah',
      role: 'Director, Precision Engineering Exports',
    },
  ],
  industryFaqs: [
    {
      question: 'How do you help doctors and dental clinics get more local patients?',
      answer:
        'We optimise treatment-specific pages, Google Business Profile medical categories, and review trust signals so high-intent patients searching nearby choose your clinic first.',
    },
    {
      question: 'What works best for law firms and CA firms?',
      answer:
        'Clear practice-area architecture, strong authority signals, local schema markup, and fast consultation-booking flows that turn urgent searches into scheduled calls.',
    },
    {
      question: 'Can you help home service contractors (HVAC, roofing, plumbing) get more calls?',
      answer:
        'Yes. We build suburb and service-area landing pages paired with click-to-call mobile UX and Google Maps optimisation to capture emergency and seasonal demand.',
    },
    {
      question: 'How do manufacturers and exporters benefit from Website Strategy & SEO?',
      answer:
        'We position your capabilities, certifications, and product categories clearly for B2B buyers searching both in India and internationally, making RFQ enquiries effortless.',
    },
    {
      question: 'What makes websites effective for architects, interior designers, and consultants?',
      answer:
        'Visual proof paired with clear service scope, city-level search visibility, and structured discovery-call funnels that filter for serious clients.',
    },
    {
      question: 'Do you support multi-location or multi-city service businesses?',
      answer:
        'Yes. We design scalable location-page and Google Business Profile structures that avoid duplicate content while ranking cleanly in each target city.',
    },
  ],
  industries: [
    'Consultants',
    'Coaches',
    'Doctors',
    'Dental clinics',
    'Lawyers',
    'CA firms',
    'Architects',
    'Interior designers',
    'Manufacturers',
    'Exporters',
    'Home service businesses',
  ],
  faqs: [
    {
      question: 'How long does Local SEO take to show measurable results?',
      answer:
        'Technical fixes, conversion improvements, and Google Business Profile optimisations often show early movement within 4 to 8 weeks. Competitive organic rankings typically compound over 3 to 6 months depending on your market and starting authority.',
    },
    {
      question: 'Do you work with businesses outside Ahmedabad and India?',
      answer:
        'Yes. While I am based in Ahmedabad, Gujarat, India, I work remotely with 120+ business owners across the US, UK, Canada, Australia, UAE, and India using async updates, Loom walkthroughs, and scheduled Zoom/Google Meet reviews.',
    },
    {
      question: 'What is included in Google Business Profile optimisation?',
      answer:
        'It includes primary and secondary category alignment, service and product structuring, profile copywriting, geo-relevant photo and post cadence, review generation guidance, Q&A setup, and competitor spam monitoring.',
    },
    {
      question: 'Do I need a brand-new website or can you improve my existing one?',
      answer:
        'Both options are possible. During the Discover & Analyse phase, we evaluate whether your current WordPress, Shopify, or custom site can be optimised for speed and conversions or if a focused rebuild will deliver better ROI.',
    },
    {
      question: 'How does AI Search Visibility differ from traditional SEO?',
      answer:
        'AI engines like ChatGPT, Perplexity, and Google AI Overviews rely heavily on clear entity signals, structured JSON-LD schema, concise answer-ready content, and consistent third-party citations. We build both traditional SEO and AI readiness together.',
    },
    {
      question: 'How do you measure success beyond keyword rankings?',
      answer:
        'Rankings only matter if they produce business. We set up GA4 conversion events, Google Search Console tracking, Hotjar behaviour insights, and call/WhatsApp click tracking so you can see real enquiries.',
    },
    {
      question: 'What happens during the Free Strategy Call & Website Report?',
      answer:
        'We review your current website, Google Business Profile, and top 3 local competitors, then walk you through the highest-impact fixes you can apply immediately—with zero obligation.',
    },
    {
      question: 'Can you collaborate with our in-house team or developer?',
      answer:
        'Yes. I regularly work directly with founders as a consultant or alongside internal marketing and development teams to implement SEO, schema, and conversion architecture cleanly.',
    },
  ],
  contact: {
    eyebrow: 'GET YOUR FREE WEBSITE REPORT',
    title: "Let's Grow Your Business Online",
    subtitle:
      'Share your website and city below to receive a personalised video or written audit covering Local SEO gaps, Google Business Profile opportunities, and conversion quick wins.',
    serviceTypes: [
      'Local SEO',
      'Google Business Profile Optimisation',
      'Website Strategy & Development',
      'AI Search Visibility',
      'Comprehensive SEO Audit',
    ],
  },
} as const
