export const site = {
  name: "Faybeata",
  shortName: "Faybeata",
  title: "Software Developer / Security Researcher / Data Analyst",
  positioningStatement: "Software. Security. Data.",
  location: "Singapore",
  availability: "Open to work!",
  email: "faybeata.k@gmail.com",
  heroIntro:
    "I build resilient software, break it to make it safer, and read the data it leaves behind.",
  aboutSummary:
    "As a penultimate Computer Science undergraduate at Nanyang Technological University, I am a highly adaptable builder driven by a profound love for learning and exploring new technologies. I thrive at the intersection of software development, cybersecurity, and data science, always eager to dive into unfamiliar tools, frameworks, and methodologies to solve complex problems. My hands-on experience includes building secure internal web applications, developing authentication workflows, and creating predictive models. I constantly seek out modern, cutting-edge solutions to integrate secure coding practices with data-driven insights, building robust and intelligent systems.",
  social: {
    github: "https://github.com/faybeez",
    linkedin: "https://linkedin.com/in/faybeata",
    twitter: "",
  },
  resume: { viewUrl: "/resume.pdf", downloadUrl: "/resume.pdf" },
  photo: { src: "/images/profile.png", alt: "Faybeata's portrait photo" },
} as const;

export const navLinks = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/about#skills" },
  { label: "Writing", href: "/writing" },
  { label: "Contact", href: "/contact" },
] as const;
