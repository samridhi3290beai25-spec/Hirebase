// Companies shown on the Suggestions page
const companies = [
  {
    "id": 1,
    "category": "design",
    "icon": "🎨",
    "name": "Nimbus Labs",
    "sub": "Design Systems & Productivity · Remote",
    "rating": "4.9",
    "tags": [
      "Design",
      "Figma",
      "50-200 Employees"
    ],
    "desc": "Building next-generation design systems and collaborative scheduling software for remote teams.",
    "roles": 4,
    "query": "Nimbus"
  },
  {
    "id": 2,
    "category": "fintech",
    "icon": "💳",
    "name": "Cursive Payments",
    "sub": "Fintech & API Infrastructure · Bengaluru, IN",
    "rating": "4.8",
    "tags": [
      "Fintech",
      "Node.js",
      "Series B"
    ],
    "desc": "Global merchant payments infrastructure processing over $50M in high-concurrency cross-border transactions.",
    "roles": 6,
    "query": "Cursive"
  },
  {
    "id": 3,
    "category": "ai",
    "icon": "🤖",
    "name": "OpenLoop AI",
    "sub": "Artificial Intelligence & LLMs · Hyderabad, IN",
    "rating": "4.9",
    "tags": [
      "AI/ML",
      "Python",
      "High Growth"
    ],
    "desc": "Pioneering foundation models and recommendation engines for enterprise automation and personalization.",
    "roles": 5,
    "query": "OpenLoop"
  },
  {
    "id": 4,
    "category": "design",
    "icon": "🛍️",
    "name": "Petal & Co",
    "sub": "Consumer Tech & E-Commerce · Pune, IN",
    "rating": "4.7",
    "tags": [
      "E-Commerce",
      "Marketing",
      "D2C Brand"
    ],
    "desc": "Fast-growing direct-to-consumer brand combining sustainable products with personalized customer experiences.",
    "roles": 3,
    "query": "Petal"
  },
  {
    "id": 5,
    "category": "cloud",
    "icon": "☁️",
    "name": "Nexus Systems",
    "sub": "Cloud & Kubernetes · Remote",
    "rating": "4.8",
    "tags": [
      "DevOps",
      "AWS",
      "Kubernetes"
    ],
    "desc": "Enterprise cloud orchestration platform helping engineering teams scale infrastructure seamlessly.",
    "roles": 4,
    "query": "DevOps"
  },
  {
    "id": 6,
    "category": "engineering",
    "icon": "🦾",
    "name": "Hyperion Robotics",
    "sub": "Robotics & Embedded Systems · Gurugram, IN",
    "rating": "4.9",
    "tags": [
      "Robotics",
      "C++",
      "Hardware"
    ],
    "desc": "Building autonomous industrial robots and real-time control software for smart logistics centers.",
    "roles": 2,
    "query": "Engineering"
  },
  {
    "id": 7,
    "category": "engineering",
    "icon": "🩺",
    "name": "Pulse Health",
    "sub": "HealthTech & Telemedicine · Remote",
    "rating": "4.8",
    "tags": [
      "HealthTech",
      "React",
      "HIPAA Compliant"
    ],
    "desc": "Connecting patients with specialized healthcare providers via secure video consultation platforms.",
    "roles": 3,
    "query": "Health"
  },
  {
    "id": 8,
    "category": "fintech",
    "icon": "💸",
    "name": "Zenith Pay",
    "sub": "Neobanking & Cards · Mumbai, IN",
    "rating": "4.7",
    "tags": [
      "Fintech",
      "Kotlin",
      "Mobile"
    ],
    "desc": "Modern corporate card management and automated expense tracking platform for high-growth tech startups.",
    "roles": 5,
    "query": "Fintech"
  },
  {
    "id": 9,
    "category": "cloud",
    "icon": "⚡",
    "name": "Astra Cloud",
    "sub": "Serverless Compute · Remote",
    "rating": "4.9",
    "tags": [
      "Cloud",
      "Go",
      "Infrastructure"
    ],
    "desc": "Next-gen serverless database edge runtime delivering sub-10ms response times globally.",
    "roles": 4,
    "query": "Cloud"
  },
  {
    "id": 10,
    "category": "ai",
    "icon": "📊",
    "name": "Vector Data",
    "sub": "Analytics & Data Pipeline · Chennai, IN",
    "rating": "4.6",
    "tags": [
      "Data Science",
      "PyTorch",
      "Big Data"
    ],
    "desc": "High-throughput data streaming and real-time business intelligence pipelines for Fortune 500 companies.",
    "roles": 3,
    "query": "Data"
  }
];

export default companies;
