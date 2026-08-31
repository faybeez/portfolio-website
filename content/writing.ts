export type WritingCategory = "Software Engineering" | "Cybersecurity" | "Data Science" | "Research" | "Technical Notes";

export interface WritingEntry {
  slug: string; title: string; topic: string; description: string; date: string;
  category: WritingCategory; externalUrl: string; readTime: string;
}

export const writingEntries: WritingEntry[] = [
  {
    slug: "ir-report", title: "Apex Global Logistics Incident Report", topic: "Network Forensics, Incident Response, and AI Analysis",
    description: "Writing an incident report for a simulated cybersecurity breach, detailing the investigation process, findings, and recommendations.",
    date: "April 2026", category: "Cybersecurity", externalUrl: "https://drive.google.com/file/d/1hH-CzrJxgVqf72DEANnU8hDfyMjuIYZs/view?usp=sharing", readTime: "15 min read",
  },
  {
    slug: "ctf-writeup", title: "NTU CTF Writeup", topic: "Capture-the-Flag",
    description: "A detailed walkthrough of a capture-the-flag challenge involving pwn, reverse engineering, and web exploitation.",
    date: "April 2026", category: "Cybersecurity", externalUrl: "https://drive.google.com/file/d/1hH-CzrJxgVqf72DEANnU8hDfyMjuIYZs/view?usp=sharing", readTime: "10 min read",
  },
  {
    slug: "ureca", title: "Neural Network Image Enhancement As a Solution to Low-Light Object Detection", topic: "Image Processing, Neural Networks, and Object Detection",
    description: "Exploring the application of neural networks for enhancing image quality in low-light conditions to improve object detection accuracy.",
    date: "May 2025", category: "Research", externalUrl: "https://drive.google.com/file/d/1WngGwNdr3rbDcwV7w06anza-nDaVrRm2/view?usp=sharing", readTime: "5 min read",
  },
];

export function getWritingBySlug(slug: string): WritingEntry | undefined {
  return writingEntries.find((w) => w.slug === slug);
}
