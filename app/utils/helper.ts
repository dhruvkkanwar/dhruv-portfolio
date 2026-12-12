
const emailAddress = 'dhruvkkanwar2@gmail.com'

const emailSubject = encodeURIComponent('Business Project Inquiry')
const emailBody = encodeURIComponent(
  'Hi Dhruv,\n\nI am interested in discussing a website or custom application for my business.\n\nHere are some details about my project:\n'
)

export const portfolioData = {
  name: 'Dhruv Kanwar',

  profileAlt: 'Portrait of Dhruv Kanwar',

  location: 'India',

  availability: 'Open to freelance projects',

  headline: 'Full-Stack Developer | Business Websites & Custom Applications',

  intro:
    "I build websites and custom web applications that help small businesses simplify operations, connect with customers, and grow online. From business websites to booking platforms and management systems, I turn business requirements into practical digital solutions.",

  email: emailAddress,

  emailLink: `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}&su=${emailSubject}&body=${emailBody}`,

  navItems: [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Tech Stack', href: '#tech-stack' },
    { name: 'Contact', href: '#contact' }
  ],

  featuredTools: [
    'Full-Stack Development',
    'Python',
    'FastAPI',
    'TypeScript',
    'NestJS',
    'React Native'
  ],

  about: [
    "I'm a software developer focused on building practical digital products, backend systems, and custom applications. I enjoy understanding how businesses operate and translating their requirements into software that makes everyday work simpler.",

    "My development experience includes Python, FastAPI, TypeScript, NestJS, REST APIs, web automation, and application development. I also work with modern frontend and mobile technologies to build complete solutions, from backend architecture to user-facing applications.",

    "I believe good software should solve a real problem, be easy to use, and remain reliable as a business grows. My approach is simple: understand the requirement, plan the solution, build it carefully, and deliver something that serves a genuine purpose."
  ],

  stats: [
    { value: '05', label: 'Projects & prototypes' },
    { value: '12+', label: 'Core technologies' },
    { value: '03', label: 'Certifications' }
  ],

  services: [
    {
      title: 'Business Websites',
      description:
        'Professional, responsive websites that help businesses establish an online presence, showcase their services, and generate customer enquiries.',
      features: [
        'Responsive website development',
        'Business information and service pages',
        'Contact and enquiry forms',
        'SEO-friendly structure'
      ],
      icon: 'globe'
    },
    {
      title: 'Booking & Reservation Systems',
      description:
        'Custom booking solutions that make it easier for customers to discover services, submit bookings, and manage their reservations.',
      features: [
        'Online booking functionality',
        'Availability management',
        'Customer information management',
        'Booking administration'
      ],
      icon: 'calendar-check'
    },
    {
      title: 'Custom Business Applications',
      description:
        'Web applications designed around your business operations, helping reduce repetitive work and organize everyday processes.',
      features: [
        'Custom application development',
        'Backend API development',
        'Database integration',
        'Business workflow automation'
      ],
      icon: 'code'
    },
    {
      title: 'Admin Dashboards & Integrations',
      description:
        'Centralized dashboards and software integrations that help businesses manage information, monitor operations, and connect different systems.',
      features: [
        'Admin dashboards',
        'Customer and record management',
        'Third-party API integrations',
        'Role-based access'
      ],
      icon: 'layout-dashboard'
    }
  ],

  process: [
    {
      step: '01',
      title: 'Understand Your Business',
      description:
        'We discuss your business, current challenges, requirements, and the outcome you want to achieve.'
    },
    {
      step: '02',
      title: 'Plan the Solution',
      description:
        'I define the features, technical approach, project scope, and development milestones.'
    },
    {
      step: '03',
      title: 'Build & Test',
      description:
        'I develop the solution, test its functionality, and share progress throughout the project.'
    },
    {
      step: '04',
      title: 'Deploy & Deliver',
      description:
        'I deploy the application, assist with handover, and explain how to use the delivered solution.'
    }
  ],

  experience: {
    role: 'Junior Python Developer',
    company: 'TechMarbles Web Solutions Pvt. Ltd.',
    period: 'August 2024 — November 2025',
    location: 'Mohali, India',

    highlights: [
      'Developed Python-based backend applications and contributed to AI-powered solutions designed to automate business workflows.',

      'Built web automation and data collection workflows using Playwright, BeautifulSoup, and Python to streamline information gathering.',

      'Designed and implemented RESTful APIs using FastAPI, supporting communication between backend services and application interfaces.',

      'Implemented application security improvements, including OAuth 2.0 authentication, access-level validation, and credential-handling mechanisms.',

      'Worked on data extraction workflows for healthcare platforms, handling authorized patient demographic and medical data collection requirements.',

      'Collaborated with development teams to build, test, and deploy applications with an emphasis on maintainability, security, and reliability.',

      'Used Git and GitHub for source control and collaborative development workflows.'
    ]
  },

  projects: [
    {
      title: 'HimCabs',
      category: 'Full-Stack Mobile Application',
      status: 'In Progress',

      description:
        'A taxi-booking application designed to connect customers with nearby taxi drivers and make requesting a pickup more convenient.',

      problem:
        'Finding and contacting nearby taxi operators can be inconvenient for customers, particularly when booking transportation locally.',

      solution:
        'Developing a mobile application that allows customers to discover nearby taxis and request pickups through a location-based experience.',

      technologies: [
        'TypeScript',
        'Node.js',
        'NestJS',
        'React Native',
        'Expo',
        'OpenStreetMap'
      ],

      github: null,
      liveDemo: null
    },

    {
      title: 'Intellichat',
      category: 'AI Application',

      description:
        'An AI-powered document question-answering application that allows users to interact with PDF documents and retrieve relevant information.',

      technologies: [
        'Python',
        'Streamlit',
        'SQLite',
        'LangChain',
        'RAG',
        'NLP'
      ],

      github: null,
      liveDemo: null
    },

    {
      title: 'CommerceHub',
      category: 'E-commerce Application',

      description:
        'An e-commerce application project focused on product management, customer shopping experiences, and digital commerce workflows.',

      technologies: [
        'Salesforce',
        'Apex',
        'Lightning Web Components',
        'SOQL'
      ],

      github: null,
      liveDemo: null
    },

    {
      title: 'Flipkart Scraping',
      category: 'Web Automation',

      description:
        'A Python-based product data collection project that extracts structured e-commerce information such as product names, prices, ratings, and reviews.',

      technologies: [
        'Python',
        'BeautifulSoup',
        'Requests',
        'Web Scraping'
      ],

      github: null,
      liveDemo: null
    },

    {
      title: 'WeatherNow',
      category: 'Web Application',

      description:
        'A responsive weather application that retrieves current weather information for different cities through a weather API.',

      technologies: [
        'Python',
        'Flask',
        'REST APIs',
        'HTML',
        'CSS'
      ],

      github: null,
      liveDemo: null
    },

    {
      title: 'PCOS Prediction',
      category: 'Machine Learning',

      description:
        'A machine-learning project exploring PCOS-related data through preprocessing, feature engineering, and predictive model analysis.',

      technologies: [
        'Python',
        'scikit-learn',
        'Machine Learning',
        'Data Science'
      ],

      github: null,
      liveDemo: null
    }
  ],

  certifications: [
    {
      title: 'Google Analytics Certification',
      issuer: 'Google',
      date: '2025',
      link: 'https://drive.google.com/file/d/19PNniV5rcjkEZsPzZQRBdix10eRMLI37/view',
      logo: '/google-analytics-logo.svg'
    },
    {
      title: 'Cloud Networking with AWS VPC',
      issuer: 'Amazon Web Services (AWS)',
      date: '2025',
      link: 'https://drive.google.com/file/d/1GHwuTk_RS60IQ--NCtgsHfJtE8Z9tVep/view',
      logo: '/vpc-logo.svg'
    },
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services (AWS)',
      date: '2025',
      link: 'https://drive.google.com/file/d/1kDGaIVARbne_OAAKs_ZXiOUNbl4t2BVC/view',
      logo: '/aws-certified-logo.svg'
    }
  ],

  technologies: [
    { name: 'Python', icon: 'simple-icons:python', color: '#3776AB' },
    { name: 'FastAPI', icon: 'simple-icons:fastapi', color: '#009688' },
    { name: 'Flask', icon: 'simple-icons:flask', color: '#000000' },
    { name: 'TypeScript', icon: 'simple-icons:typescript', color: '#3178C6' },
    { name: 'NestJS', icon: 'simple-icons:nestjs', color: '#E0234E' },
    { name: 'React Native', icon: 'simple-icons:react', color: '#61DAFB' },
    { name: 'Expo', icon: 'simple-icons:expo', color: '#000020' },
    { name: 'REST APIs', icon: 'simple-icons:openapiinitiative', color: '#6BA539' },
    { name: 'Playwright', icon: 'simple-icons:playwright', color: '#2EAD33' },
    { name: 'BeautifulSoup', icon: 'simple-icons:python', color: '#3776AB' },
    { name: 'Salesforce', icon: 'simple-icons:salesforce', color: '#00A1E0' },
    { name: 'GitHub', icon: 'simple-icons:github', color: '#181717' },
    { name: 'AWS', icon: 'simple-icons:amazonaws', color: '#FF9900' },
    { name: 'SQLite', icon: 'simple-icons:sqlite', color: '#003B57' },
    { name: 'scikit-learn', icon: 'simple-icons:scikitlearn', color: '#F7931E' },
    { name: 'OpenStreetMap', icon: 'simple-icons:openstreetmap', color: '#7EBC6F' }
  ],

  socialLinks: [
    {
      href: 'https://github.com/ravenx4win',
      label: 'GitHub',
      icon: 'simple-icons:github'
    },
    {
      href: 'https://www.linkedin.com/in/dhruvkkanwar/',
      label: 'LinkedIn',
      icon: 'simple-icons:linkedin'
    },
    {
      href: `mailto:${emailAddress}`,
      label: 'Email',
      icon: 'simple-icons:gmail'
    }
  ]
}
