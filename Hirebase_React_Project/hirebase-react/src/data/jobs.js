// Starting list of jobs (an array of objects). The Home page shows one JobCard per item using .map()
const jobs = [
  {
    "id": "j1",
    "title": "Product Designer",
    "company": "Nimbus Labs",
    "postedBy": "usr_provider_2",
    "location": "Remote, India",
    "worktype": "Remote",
    "jobtype": "Full-time",
    "salaryMin": 110,
    "salaryMax": 140,
    "skills": [
      "Figma",
      "TypeScript"
    ],
    "category": "Design",
    "experience": "mid",
    "companySize": "mid",
    "postedDaysAgo": 1,
    "match": 96,
    "status": "Open",
    "summary": "Own end-to-end product design for our core scheduling app, from research through polished UI.",
    "responsibilities": [
      "Lead design for 2-3 product areas across web and mobile",
      "Run user research, prototype interactions, and usability tests",
      "Partner closely with engineering on tokenized design system implementation"
    ],
    "qualifications": [
      "4+ years product design experience in high-growth SaaS",
      "Strong portfolio demonstrating Figma component architectures",
      "Comfortable working with design systems and user journey flows"
    ]
  },
  {
    "id": "j2",
    "title": "Backend Engineer",
    "company": "Cursive Labs",
    "postedBy": "usr_provider_1",
    "location": "Bengaluru, IN",
    "worktype": "On-site",
    "jobtype": "Full-time",
    "salaryMin": 90,
    "salaryMax": 120,
    "skills": [
      "Node.js",
      "TypeScript"
    ],
    "category": "Engineering",
    "experience": "mid",
    "companySize": "mid",
    "postedDaysAgo": 2,
    "match": 91,
    "status": "Open",
    "summary": "Build and scale high-throughput APIs powering our global payments and settlement infrastructure.",
    "responsibilities": [
      "Design and ship backend microservices in Node.js and TypeScript",
      "Own reliability and on-call for core transaction settlement pipelines",
      "Mentor junior developers and participate in design reviews"
    ],
    "qualifications": [
      "3+ years backend engineering experience",
      "Deep familiarity with distributed caching, SQL, and event streams",
      "Strong system design and API security fundamentals"
    ]
  },
  {
    "id": "j3",
    "title": "Marketing Intern",
    "company": "Petal & Co",
    "postedBy": "system",
    "location": "Pune, IN",
    "worktype": "Hybrid",
    "jobtype": "Internship",
    "salaryMin": 40,
    "salaryMax": 50,
    "skills": [
      "Digital Marketing"
    ],
    "category": "Marketing",
    "experience": "entry",
    "companySize": "startup",
    "postedDaysAgo": 4,
    "match": 74,
    "status": "Open",
    "summary": "Support campaign planning, content creation, and analytics tracking for a fast-growing consumer brand.",
    "responsibilities": [
      "Assist with social media scheduling and email newsletter campaigns",
      "Draft engaging copy and creative briefs for design partners",
      "Track campaign performance metrics across Google and Meta analytics"
    ],
    "qualifications": [
      "Currently pursuing or recent graduate in marketing, communications, or business",
      "Strong written English communication and copywriting skills",
      "Familiarity with social platforms, Canva, and trend research"
    ]
  },
  {
    "id": "j4",
    "title": "Software Engineer",
    "company": "Cursive Labs",
    "postedBy": "usr_provider_1",
    "location": "Remote, India",
    "worktype": "Remote",
    "jobtype": "Full-time",
    "salaryMin": 100,
    "salaryMax": 135,
    "skills": [
      "React",
      "TypeScript",
      "Node.js"
    ],
    "category": "Engineering",
    "experience": "mid",
    "companySize": "mid",
    "postedDaysAgo": 1,
    "match": 95,
    "status": "Open",
    "summary": "Develop robust merchant-facing web apps and high-performance financial dashboards used by thousands of businesses daily.",
    "responsibilities": [
      "Build accessible, responsive features in React and TypeScript",
      "Collaborate with UI/UX designers to implement design system tokens",
      "Improve core web vitals and client-side caching efficiency"
    ],
    "qualifications": [
      "3+ years professional software engineering experience",
      "Deep proficiency in modern React, state management, and TypeScript",
      "Strong understanding of browser networking and performance optimization"
    ]
  },
  {
    "id": "j5",
    "title": "Data Analyst",
    "company": "OpenLoop Analytics",
    "postedBy": "system",
    "location": "Hyderabad, IN",
    "worktype": "Hybrid",
    "jobtype": "Full-time",
    "salaryMin": 85,
    "salaryMax": 115,
    "skills": [
      "Python",
      "SQL"
    ],
    "category": "Engineering",
    "experience": "mid",
    "companySize": "mid",
    "postedDaysAgo": 3,
    "match": 89,
    "status": "Open",
    "summary": "Analyze multi-terabyte customer engagement telemetry and construct executive BI dashboards.",
    "responsibilities": [
      "Build scalable SQL data transformation workflows and Tableau dashboards",
      "Conduct cohort retention analysis and A/B test statistical modeling",
      "Present analytical findings and product recommendations to VP leadership"
    ],
    "qualifications": [
      "2+ years experience as a Data Analyst or BI Developer",
      "Mastery of advanced SQL and Python data libraries (pandas, matplotlib)",
      "Proven ability to translate ambiguous business questions into actionable insights"
    ]
  },
  {
    "id": "j6",
    "title": "Fashion Designer",
    "company": "Atelier Haute Living",
    "postedBy": "system",
    "location": "Mumbai, IN",
    "worktype": "On-site",
    "jobtype": "Full-time",
    "salaryMin": 65,
    "salaryMax": 90,
    "skills": [
      "Fashion Design",
      "Figma"
    ],
    "category": "Design",
    "experience": "mid",
    "companySize": "startup",
    "postedDaysAgo": 2,
    "match": 83,
    "status": "Open",
    "summary": "Lead seasonal contemporary apparel collections, fabric sourcing, and digital tech-pack design for an eco-luxury fashion line.",
    "responsibilities": [
      "Create mood boards, conceptual sketches, and digital apparel illustrations",
      "Oversee sample development, fittings, and material quality assurance",
      "Collaborate with merchandising on trend forecasting and collection calendars"
    ],
    "qualifications": [
      "Degree in Fashion Design or Textile Arts",
      "Proficiency in Adobe Illustrator, CLO 3D, or digital tech packs",
      "Comprehensive knowledge of fabric construction and apparel manufacturing"
    ]
  },
  {
    "id": "j7",
    "title": "Graphic Designer",
    "company": "Prism Creative Studio",
    "postedBy": "system",
    "location": "Bengaluru, IN",
    "worktype": "Hybrid",
    "jobtype": "Full-time",
    "salaryMin": 60,
    "salaryMax": 85,
    "skills": [
      "Figma"
    ],
    "category": "Design",
    "experience": "entry",
    "companySize": "startup",
    "postedDaysAgo": 3,
    "match": 86,
    "status": "Open",
    "summary": "Craft striking visual brand identities, marketing collateral, social graphics, and packaging concepts for fast-scaling startups.",
    "responsibilities": [
      "Produce high-fidelity digital and print graphics for multi-channel campaigns",
      "Design brand style guides, pitch decks, and digital banner packages",
      "Maintain visual consistency across all customer touchpoints"
    ],
    "qualifications": [
      "2+ years graphic design experience with an outstanding portfolio",
      "Strong typography, color theory, and layout fundamentals in Figma and Photoshop",
      "Ability to manage multiple project deadlines efficiently"
    ]
  },
  {
    "id": "j8",
    "title": "UI/UX Designer",
    "company": "Nimbus Labs",
    "postedBy": "usr_provider_2",
    "location": "Remote, India",
    "worktype": "Remote",
    "jobtype": "Full-time",
    "salaryMin": 115,
    "salaryMax": 150,
    "skills": [
      "Figma",
      "React"
    ],
    "category": "Design",
    "experience": "senior",
    "companySize": "mid",
    "postedDaysAgo": 2,
    "match": 94,
    "status": "Open",
    "summary": "Transform complex cloud computing workflows into intuitive, beautiful user experiences and design systems.",
    "responsibilities": [
      "Architect user journeys, wireframes, and interactive micro-prototypes",
      "Establish design tokens and maintain unified component specs for engineers",
      "Conduct usability testing and iterate based on customer feedback"
    ],
    "qualifications": [
      "4+ years UI/UX design experience for web and mobile SaaS",
      "Deep mastery of Figma auto-layout, components, and variables",
      "Basic understanding of HTML/CSS/React component structure"
    ]
  },
  {
    "id": "j9",
    "title": "Digital Marketing Specialist",
    "company": "Orbit Growth Partners",
    "postedBy": "system",
    "location": "Remote, India",
    "worktype": "Remote",
    "jobtype": "Full-time",
    "salaryMin": 75,
    "salaryMax": 105,
    "skills": [
      "Digital Marketing"
    ],
    "category": "Marketing",
    "experience": "mid",
    "companySize": "mid",
    "postedDaysAgo": 3,
    "match": 87,
    "status": "Open",
    "summary": "Manage multi-channel digital acquisition pipelines across paid search, social advertising, and conversion rate optimization.",
    "responsibilities": [
      "Execute and optimize Google Ads, LinkedIn Ads, and Meta campaigns",
      "Conduct landing page A/B tests to increase signup conversion rates",
      "Track customer acquisition cost (CAC) and LTV metrics"
    ],
    "qualifications": [
      "3+ years running performance digital marketing campaigns",
      "Demonstrated success managing substantial paid ad budgets",
      "Data-driven mindset with Google Analytics 4 certification"
    ]
  },
  {
    "id": "j10",
    "title": "HR Executive",
    "company": "Cursive Labs",
    "postedBy": "usr_provider_1",
    "location": "Bengaluru, IN",
    "worktype": "Hybrid",
    "jobtype": "Full-time",
    "salaryMin": 55,
    "salaryMax": 80,
    "skills": [],
    "category": "Support",
    "experience": "entry",
    "companySize": "mid",
    "postedDaysAgo": 4,
    "match": 82,
    "status": "Open",
    "summary": "Coordinate employee onboarding, talent operations, company culture programs, and internal policy administration.",
    "responsibilities": [
      "Facilitate seamless onboarding experiences for new global hires",
      "Maintain HRIS employee records, attendance, and compliance files",
      "Support employee engagement initiatives and wellness events"
    ],
    "qualifications": [
      "Bachelor's degree in Human Resources, Business, or Psychology",
      "1-3 years experience in HR operations or people coordination",
      "Exceptional interpersonal empathy and verbal communication"
    ]
  },
  {
    "id": "j11",
    "title": "Accountant",
    "company": "Zenith Financial Services",
    "postedBy": "system",
    "location": "Mumbai, IN",
    "worktype": "On-site",
    "jobtype": "Full-time",
    "salaryMin": 65,
    "salaryMax": 95,
    "skills": [],
    "category": "Support",
    "experience": "mid",
    "companySize": "enterprise",
    "postedDaysAgo": 5,
    "match": 85,
    "status": "Open",
    "summary": "Manage general ledger accounting, accounts payable/receivable, payroll processing, and financial reporting compliance.",
    "responsibilities": [
      "Prepare monthly financial statements, reconciliations, and tax filings",
      "Audit vendor invoices, expense reports, and accounts receivable balances",
      "Collaborate with external auditors during annual financial audits"
    ],
    "qualifications": [
      "Degree in Accounting, Commerce, or CA/CPA inter qualification",
      "3+ years corporate accounting experience",
      "Proficiency in QuickBooks, Tally Prime, and advanced Excel"
    ]
  },
  {
    "id": "j12",
    "title": "Web Developer (Fresher / Junior)",
    "company": "Nexus Software Labs",
    "postedBy": "system",
    "location": "Bengaluru, IN",
    "worktype": "Hybrid",
    "jobtype": "Full-time",
    "salaryMin": 45,
    "salaryMax": 65,
    "skills": [
      "React",
      "TypeScript"
    ],
    "category": "Engineering",
    "experience": "entry",
    "companySize": "startup",
    "postedDaysAgo": 1,
    "match": 92,
    "status": "Open",
    "summary": "Exciting opportunity for freshers and early-career developers to build modern web applications and level up with senior engineering mentors.",
    "responsibilities": [
      "Implement responsive web pages using modern HTML, CSS, and React",
      "Write clean, modular code with unit test coverage",
      "Fix bugs and improve frontend accessibility"
    ],
    "qualifications": [
      "Bachelor's degree in Computer Science, IT, or equivalent practical portfolio",
      "Solid grounding in JavaScript (ES6+), HTML5, and CSS3",
      "Eagerness to learn cloud architectures and modern development tooling"
    ]
  },
  {
    "id": "j13",
    "title": "DevOps Engineer",
    "company": "OpenLoop",
    "postedBy": "system",
    "location": "Remote, India",
    "worktype": "Remote",
    "jobtype": "Contract",
    "salaryMin": 95,
    "salaryMax": 130,
    "skills": [
      "Node.js",
      "Python"
    ],
    "category": "Engineering",
    "experience": "mid",
    "companySize": "mid",
    "postedDaysAgo": 2,
    "match": 88,
    "status": "Open",
    "summary": "Harden our automated deployment pipelines, maintain Kubernetes infrastructure, and improve telemetry.",
    "responsibilities": [
      "Maintain CI/CD pipelines across GitHub Actions and AWS",
      "Improve monitoring, alerting, and automated failover recovery",
      "Partner with engineering on containerized microservices"
    ],
    "qualifications": [
      "3+ years experience with cloud infrastructure (AWS/GCP)",
      "Proficient with Docker, Linux, and infrastructure-as-code",
      "Strong scripting background in Python or Bash"
    ]
  },
  {
    "id": "j14",
    "title": "Customer Support Specialist",
    "company": "Petal & Co",
    "postedBy": "system",
    "location": "Chennai, IN",
    "worktype": "On-site",
    "jobtype": "Full-time",
    "salaryMin": 48,
    "salaryMax": 60,
    "skills": [],
    "category": "Support",
    "experience": "entry",
    "companySize": "mid",
    "postedDaysAgo": 3,
    "match": 80,
    "status": "Open",
    "summary": "Be the first point of contact for our customers, resolving inquiries with empathy, precision, and speed.",
    "responsibilities": [
      "Respond to customer tickets across live chat, email, and phone",
      "Troubleshoot ordering and account issues efficiently",
      "Maintain help center documentation and report recurring customer bugs"
    ],
    "qualifications": [
      "1+ years in customer service or technical support",
      "Clear and courteous written English communication",
      "Patient, problem-solving mindset under fast-paced situations"
    ]
  }
];

export default jobs;
