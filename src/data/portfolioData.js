// Centralized static portfolio data for Vishnuprasath S
// Update resumeUrl or project links here without modifying component code.

export const personalInfo = {
  brandName: "Portfolio Vishnu",
  fullName: "Vishnuprasath S",
  initials: "VP",
  title: "Aspiring Software Developer | B.Tech IT Student",
  animatedTitles: [
    "Aspiring Software Developer",
    "B.Tech IT Student",
    "Frontend Enthusiast",
    "Problem Solver",
  ],
  heroIntro:
    "I'm an enthusiastic Information Technology student passionate about software development, problem-solving, and building practical technology solutions. I enjoy learning new technologies and developing applications that solve real-world problems.",
  location: "Coimbatore, Tamil Nadu",
  fullAddress: "Coimbatore, Tamil Nadu 641032",
  email: "v2343190@gmail.com",
  phone: "+91 8754688183",
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
  resumeFileName: "Vishnuprasath_S_Resume.pdf",
  socialLinks: [
    {
      id: "linkedin",
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/vishnuprasath-s-649922420/",
      handle: "vishnuprasath-s",
    },
    {
      id: "github",
      name: "GitHub",
      url: "https://github.com/Vishnu-creator-cpu",
      handle: "Vishnu-creator-cpu",
    },
    {
      id: "leetcode",
      name: "LeetCode",
      url: "https://leetcode.com/u/vishnu1222007/",
      handle: "vishnu1222007",
    },
  ],
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export const aboutData = {
  heading: "About Me",
  paragraphs: [
    "I'm Vishnuprasath S, currently pursuing B.Tech in Information Technology at Karpagam College of Engineering.",
    "I have a strong interest in software development, frontend development, programming, and problem-solving.",
    "I have experience learning and working with programming languages, web technologies, and database concepts. I continuously improve my technical knowledge through coding practice, certifications, workshops, and academic projects.",
    "My goal is to become a skilled software developer and contribute to innovative software solutions.",
  ],
  highlights: [
    {
      id: "degree",
      title: "B.Tech Information Technology",
      subtitle: "Karpagam College of Engineering",
      icon: "GraduationCap",
    },
    {
      id: "cgpa",
      title: "CGPA: 8.00",
      subtitle: "Consistent Academic Record",
      icon: "Award",
    },
    {
      id: "leetcode",
      title: "LeetCode 50 Days Badge",
      subtitle: "Daily Coding Consistency",
      icon: "Flame",
    },
    {
      id: "availability",
      title: "Open to Internships",
      subtitle: "Software Development & Frontend",
      icon: "Briefcase",
    },
  ],
};

export const skillCategories = [
  {
    id: "programming",
    category: "Programming Languages",
    description: "Core languages for algorithmic problem-solving and software development.",
    icon: "Code2",
    skills: [
      { name: "C", iconKey: "c" },
      { name: "C++", iconKey: "cpp" },
      { name: "C#", iconKey: "csharp" },
      { name: "Java", iconKey: "java" },
      { name: "Python", iconKey: "python" },
    ],
  },
  {
    id: "frontend",
    category: "Frontend Development",
    description: "Building clean, responsive, and interactive user interfaces.",
    icon: "Layout",
    skills: [
      { name: "HTML", iconKey: "html" },
      { name: "CSS", iconKey: "css" },
      { name: "React.js", iconKey: "react" },
    ],
  },
  {
    id: "database",
    category: "Database Technologies",
    description: "Structured data modeling, relational queries, and database principles.",
    icon: "Database",
    skills: [
      { name: "SQL", iconKey: "sql" },
      { name: "DBMS", iconKey: "dbms" },
    ],
  },
  {
    id: "core-cs",
    category: "Core Computer Science",
    description: "Fundamental problem-solving patterns and system-level foundations.",
    icon: "Cpu",
    skills: [
      { name: "Data Structures and Algorithms", iconKey: "dsa" },
      { name: "Operating Systems", iconKey: "os" },
    ],
  },
  {
    id: "tools",
    category: "Development Tools",
    description: "Everyday IDEs and environments used to write, debug, and ship code.",
    icon: "Wrench",
    skills: [
      { name: "Visual Studio Code", iconKey: "vscode" },
      { name: "Visual Studio", iconKey: "vs" },
    ],
  },
];

export const projectsData = [
  {
    id: "smart-complaint-management-system",
    title: "Smart Complaint Management System",
    subtitle: "Centralized Issue Tracking & Resolution Platform",
    description: [
      "Designed a centralized complaint management platform that enables users to register complaints and monitor their progress through a structured complaint-handling workflow.",
      "The system organizes complaints so administrators can review, categorize, manage, and work toward resolving reported issues.",
      "Its proposed features include complaint registration, category-wise tracking, status updates, and an administrative view for managing complaints.",
      "The project aims to improve transparency and communication by allowing users to follow the progress of their complaints.",
    ],
    workflowHighlights: [
      "Complaint Registration",
      "Category-Wise Tracking",
      "Status Updates",
      "Administrative Management View",
    ],
    // Keep technologies and projectUrl empty unless backed by verified implementation/links
    technologies: [],
    projectUrl: "",
  },
];

export const educationData = [
  {
    id: "kce",
    institution: "Karpagam College of Engineering",
    degree: "B.Tech – Information Technology",
    location: "Coimbatore, Tamil Nadu",
    duration: "Expected Completion: January 2028",
    score: "CGPA: 8.00",
    current: true,
  },
  {
    id: "hsc",
    institution: "Sree Gokulam Matric Higher Secondary School",
    degree: "Higher Secondary Education – 12th Standard",
    location: "",
    duration: "Completed",
    score: "Percentage: 82.33%",
    current: false,
  },
  {
    id: "sslc",
    institution: "Sree Gokulam Matric Higher Secondary School",
    degree: "Secondary Education – 10th Standard",
    location: "",
    duration: "Completed",
    score: "Percentage: 88.00%",
    current: false,
  },
];

export const certificationsData = [
  {
    id: "nptel-iot",
    title: "Introduction to Internet of Things (IoT)",
    issuer: "NPTEL, Government of India",
    badge: "Government Certified",
    topics: [
      "IoT fundamentals",
      "Smart sensors",
      "IoT architecture",
      "Real-world applications",
    ],
  },
  {
    id: "uniq-java",
    title: "Java Programming",
    issuer: "Uniq Technologies, Chennai",
    badge: "Programming",
    topics: [],
  },
  {
    id: "infosys",
    title: "Infosys – Certification",
    issuer: "Infosys",
    badge: "Industry Certification",
    topics: [],
  },
  {
    id: "snowflake",
    title: "Snowflake – Certification",
    issuer: "Snowflake",
    badge: "Cloud Data",
    topics: [],
  },
];

export const achievementsData = [
  {
    id: "leetcode-50",
    category: "LeetCode Achievement",
    title: "LeetCode 50 Days Badge",
    description:
      "Demonstrated coding consistency through regular problem-solving practice.",
    icon: "Flame",
    accent: "amber",
    profileUrl: "https://leetcode.com/u/vishnu1222007/",
  },
  {
    id: "oosc-hackathon",
    category: "Hackathon",
    title: "OOSC Hackathon – Participation Certificate",
    description:
      "Participated in collaborative technical activities and problem-solving challenges.",
    icon: "Trophy",
    accent: "purple",
  },
  {
    id: "servicenow-ai",
    category: "Workshop",
    title: "ServiceNow AI Skill Summit",
    description:
      "Attended a workshop focused on Artificial Intelligence, emerging AI technologies, and AI-driven industry solutions.",
    icon: "Sparkles",
    accent: "blue",
  },
];

export const languagesData = [
  {
    id: "tamil",
    language: "Tamil",
    proficiency: "Native",
    nativeScript: "தமிழ்",
  },
  {
    id: "english",
    language: "English",
    proficiency: "Working Proficiency",
    nativeScript: "En",
  },
];

export const contactData = {
  heading: "Let's Connect and Build Something Great!",
  subheading:
    "I'm actively looking for software development internships, collaborative projects, and opportunities to learn and contribute.",
};
