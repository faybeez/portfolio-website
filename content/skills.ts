export interface SkillGroup {
  title: string; description: string; categories: { label: string; items: string[] }[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Software Development",
    description: "Building and shipping full-stack applications across mobile and web.",
    categories: [
      { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "C", "C++", "Java"] },
      { label: "Mobile", items: ["Flutter", "Android SDK"] },
      { label: "Web & Backend", items: ["Next.js", "React", "Node.js", "Supabase", "Edge Functions", "ASP.NET"] },
    ],
  },
  {
    title: "Computer Security",
    description: "Analyzing, testing, and hardening systems against real-world threats.",
    categories: [
      { label: "Application Security", items: ["Secure SDLC", "API Security Testing"] },
      { label: "Vulnerability Management", items: ["Vulnerability Scanning", "Risk Triage"] },
      { label: "Threat Analysis", items: ["PCAP Analysis", "Network Forensics"] },
      { label: "Offensive Security", items: ["CTF Challenges", "Reverse Engineering", "Binary Exploitation"] },
    ],
  },
  {
    title: "Data Analytics",
    description: "Turning raw data into decisions through analysis and modeling.",
    categories: [
      { label: "Analysis & Processing", items: ["Pandas", "NumPy", "Data Cleaning"] },
      { label: "Visualization", items: ["Matplotlib", "Data Dashboards", "Statistical Reporting"] },
      { label: "Modeling", items: ["Statistical Analysis", "Predictive Analytics", "scikit-learn"] },
    ],
  },
  {
    title: "Tools & Technologies",
    description: "The daily toolkit across development, security, and infrastructure.",
    categories: [
      { label: "Dev Tools", items: ["Git", "VS Code", "Xcode", "gdb"] },
      { label: "Databases", items: ["PostgreSQL", "Supabase", "SQLite"] },
      { label: "Cloud & DevOps", items: ["Google Cloud Platform", "Vercel", "CI/CD", "Docker"] },
      { label: "Security Tools", items: ["Wireshark", "Zeek", "Suricata", "Ghidra"] },
      { label: "Design Tools", items: ["Figma", "[PLACEHOLDER: add tools you use]"] },
    ],
  },
];
