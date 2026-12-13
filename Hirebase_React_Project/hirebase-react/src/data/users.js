// Demo accounts used for sign in (password for all: Password123!)
const users = [
  {
    "id": "usr_seeker_1",
    "name": "Jordan Lee",
    "email": "jordan@hirebase.com",
    "password": "Password123!",
    "role": "seeker",
    "createdAt": "2026-08-15T10:00:00.000Z",
    "profile": {
      "title": "Senior Full Stack Engineer",
      "phone": "+1 (555) 234-5678",
      "location": "Bengaluru, IN / Remote",
      "bio": "Passionate full-stack developer with 4+ years building high-concurrency web apps with React, Node.js, and TypeScript.",
      "experience": "3-5",
      "linkedin": "https://linkedin.com/in/jordanlee",
      "github": "https://github.com/jordanlee",
      "expectedSalary": "135000",
      "noticePeriod": "30days",
      "resumeUrl": "https://drive.google.com/jordan-lee-resume.pdf",
      "skills": [
        "React",
        "TypeScript",
        "Node.js",
        "Figma",
        "AWS / Cloud"
      ]
    }
  },
  {
    "id": "usr_provider_1",
    "name": "Sarah Vance",
    "email": "sarah@cursive.com",
    "password": "Password123!",
    "role": "provider",
    "createdAt": "2026-08-10T09:30:00.000Z",
    "company": "Cursive Labs",
    "website": "https://cursive.com",
    "isVerified": true,
    "profile": {
      "title": "Head of Technical Talent Acquisition",
      "phone": "+1 (555) 987-6543",
      "location": "Bengaluru, IN",
      "bio": "Leading engineering hiring at Cursive Labs. Building next-generation merchant payment infrastructure."
    }
  },
  {
    "id": "usr_provider_2",
    "name": "David Kim",
    "email": "david@nimbus.com",
    "password": "Password123!",
    "role": "provider",
    "company": "Nimbus Labs",
    "website": "https://nimbuslabs.io",
    "isVerified": true,
    "profile": {
      "title": "Staff Design Recruiter",
      "phone": "+1 (555) 456-7890",
      "location": "Remote",
      "bio": "Recruiting world-class product designers and design system engineers for Nimbus Labs."
    }
  }
];

export default users;
