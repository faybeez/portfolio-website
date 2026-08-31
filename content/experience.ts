// ============================================================
// EXPERIENCE CONTENT
// Replace placeholders with real roles, in reverse chronological order.
//
// Field guide:
// - Work experience entries: `logo` (company logo) is optional but
//   `photo` (a real photo representing that role — team, product, event)
//   is the primary visual and should be prioritized.
// - Education entries: `logo` (school/institution crest or logo) is the
//   primary visual. `photo` (campus, graduation, project demo day, etc.)
//   is optional and only shown if provided.
// ============================================================

export interface ExperienceEntry {
  title: string;
  company: string;
  location: string;
  duration: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  logo?: string;   // optional: company logo, e.g. "/images/logos/company-name.png"
  photo?: string;  // primary visual: a real photo from this role, e.g. "/images/experience/company-name.jpg"
}

export const experience: ExperienceEntry[] = [
  {
    title: "Full Stack Developer Internship",
    company: "AASTAR Trading Pte. Ltd.",
    location: "Singapore",
    duration: "May 2025 — Dec 2025",
responsibilities: [
      "Assisted in developing and enhancing an internal backend application with React, Tailwind CSS, HTML, and JavaScript for frontend functionality and user experience improvements.",
      "Worked with MySQL and Oracle databases to query, analyze, and manage large datasets for reporting and accounting modules.",
      "Performed bug fixing, testing, and debugging across multiple modules to ensure accuracy and system stability."
    ],
    achievements: [
      "Supported backend development using ASP.NET and C#, implementing APIs, business logic, and performance optimizations, improving API response times by 20%."
    ],
    technologies: ["React", "Tailwind CSS", "HTML", "JavaScript", "ASP.NET", "C#", "MySQL", "Oracle"],
    logo: "/images/logos/aastar-logo.png",       // PLACEHOLDER: optional
    photo: "/images/experience/aastar-photo.jpg", // PLACEHOLDER: add a real photo
  },
  {
    title: "IT Internship",
    company: "PT Angkasa Komunikasi Global Utama",
    location: "Jakarta, Indonesia",
    duration: "Apr 2024 — Apr 2024",
"responsibilities": [
      "Authored documentation of an internal company application using Markdown with the help of git and GitLab.",
      "Designed UML flowcharts and diagrams for an internal company application to monitor and keep track of tasks and responsibilities."
    ],
    "achievements": [
      "Performed internal application testing and bug finding, reporting over 30 corrections to the engineers."
    ],
    "technologies": ["Markdown", "Git", "GitLab", "UML"],
    "logo": "/images/logos/angkasa-logo.png",
    "photo": "/images/experience/angkasa-photo.jpg"
  },
];

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  focus: string;
  logo?: string;   // primary visual: school/institution crest or logo
  photo?: string;  // optional: campus, graduation, capstone project, etc.
}

export const education: EducationEntry[] = [
  {
    degree: "B.Comp. Computer Science (Highest Distinction Honours)",
    institution: "Nanyang Technological University (NTU), Singapore",
    period: "Aug 2023 - Dec 2026 (Expected)",
    focus: "Specialization in Computer Security and Data Analytics",
    logo: "/images/logos/ntu-logo.png",         // PLACEHOLDER: add your school's real logo/crest
    photo: "/images/experience/ntu-photo.jpg",  // PLACEHOLDER: optional, e.g. campus or capstone photo
  },
];

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  logo?: string; // optional: issuing organization's logo (e.g. AWS, ISC2, Offensive Security)
}

export const certifications: Certification[] = [
  {
    name: "[CERTIFICATION NAME]",
    issuer: "[ISSUING ORGANIZATION]",
    date: "[MONTH YEAR]",
    credentialUrl: "[PLACEHOLDER: credential URL, or leave empty string]",
    logo: "/images/logos/[issuer-name]-logo.png", // PLACEHOLDER: optional
  },
  {
    name: "[CERTIFICATION NAME 2]",
    issuer: "[ISSUING ORGANIZATION]",
    date: "[MONTH YEAR]",
    credentialUrl: "",
    logo: "",
  },
];
