// ============================================================
// EXTRACURRICULARS CONTENT
// Each club/organization can have multiple roles (e.g. different
// portfolios, positions held over time, or committees within the
// same club). Add or edit entries here.
// ============================================================

export interface ExtracurricularRole {
  title: string;           // e.g. "External Vice President"
  duration: string;        // e.g. "Sep 2023 – Present"
  responsibilities: string[];
}

export interface ExtracurricularEntry {
  slug: string;
  organization: string;    // e.g. "NTU Welfare Services Club – Deaf Community Portfolio"
  logo?: string;            // path to club/organization logo
  photo?: string;           // path to a representative photo (event, team, activity)
  roles: ExtracurricularRole[];
}

export const extracurriculars: ExtracurricularEntry[] = [
  {
    slug: "ntu-wsc-deaf-community",
    organization: "NTU Welfare Services Club – Deaf Community Portfolio",
    logo: "/images/logos/rspdc-logo.png", // PLACEHOLDER: add real club logo
    photo: "/images/extracurriculars/ntu-wsc-deaf-community.jpg", // PLACEHOLDER: add real photo
    roles: [
      {
        title: "External Vice President",
        duration: "Jul 2024 – Aug 2025",
        responsibilities: [
          "Maintained and monitored attendance records for over 100 volunteers and participants using Excel, ensuring accurate and up-to-date data for reporting and evaluation purposes.",
          "Organized multiple events aimed at fostering engagement and providing educational or social opportunities for the Deaf Community. This involved coordinating logistics, securing venues, and ensuring accessibility for all attendees.",
          "Maintained relationships with external organizations, such as advocacy groups and local partners, to collaborate on joint initiatives, secure resources, and expand the impact of our programs.",
          "Cooperated with the financial controller to draft the project's annual budget, projecting costs for upcoming events, operational needs, and future initiatives, while ensuring financial sustainability for the next year.",
        ],
      },
      {
        title: "DConnect Event Main Committee – Publicity and Publications Head",
        duration: "Sep 2023 – Mar 2024",
        responsibilities: [
          "Lead and delegated publications work to 3 subcommittee members.",
          "Organized the event's publications schedule and managed the event Instagram account, increasing engagement by 40%.",
          "Sourced items for a canvassing event – Social Impact Week, attracting 200-300 students to visit the booth and raised over $500.",
          "Liaised with third parties to print event materials and over 90 t-shirts; led photography of related events.",
        ],
      },
      {
        title: "RSPDC Tutoring Program – Tutor",
        duration: "Sep 2023 – Present",
        responsibilities: [
          "Taught a tutee in mathematics and english weekly.",
        ],
      },
    ],
  },
  {
    slug: "ntu-wsc-ignite-change",
    organization: "NTU Welfare Services Club – Ignite Change Portfolio",
    logo: "/images/logos/igc-logo.png", // PLACEHOLDER: same club logo as above, reuse if applicable
    photo: "/images/extracurriculars/ntu-wsc-ignite-change.jpg", // PLACEHOLDER: add real photo
    roles: [
      {
        title: "Publicity and Publications Member",
        duration: "Sep 2023 – Jul 2024",
        responsibilities: [
          "Collaborated on theme ideation for the next year's flagship event.",
          "Designed the main committee t-shirt and illustrated characters for clan t-shirts.",
          "Developed a theme mood board to guide event aesthetics and branding.",
          "Organized and executed a Valentine's Day canvassing event as part of a team of 4.",
        ],
      },
    ],
  },
  {
    slug: "pintu-get-together-day",
    organization: "Pelajar Indonesia NTU – Get Together Day",
    logo: "/images/logos/pintu-logo.png", // PLACEHOLDER: add real club logo
    photo: "/images/extracurriculars/pintu-get-together-day.jpg", // PLACEHOLDER: add real photo
    roles: [
      {
        title: "Publicity and Publications – IT Division",
        duration: "Sep 2023 – Aug 2024",
        responsibilities: [
          "Created a website using Node.js.",
          "Took photos for related events.",
        ],
      },
    ],
  },
];

export function getExtracurricularBySlug(slug: string): ExtracurricularEntry | undefined {
  return extracurriculars.find((e) => e.slug === slug);
}
