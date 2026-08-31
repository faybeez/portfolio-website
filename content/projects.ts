export type ProjectCategory = "Software Development" | "Machine Learning" | "Data Science" | "Artificial Intelligence" | "Mobile Development" | "Computer Security" | "Data Analytics" | "Database Design";

export interface Project {
  slug: string; name: string; index: string; year: string; overview: string; role: string;
  problem: string; objectives: string[]; contributions: string[]; technicalApproach: string;
  architecture: string; implementation: string; challenges: string; results: string;
  lessonsLearned: string; technologies: string[]; categories: ProjectCategory[];
  coverImage: string; gallery: string[]; githubUrl: string; demoUrl: string;
  caseStudyUrl: string; featured: boolean;
}

export const projects: Project[] = [
{
  "slug": "fypapp",
  "name": "NTU CCDS FYP Management Platform",
  "index": "01",
  "year": "2026",
  "overview": "A comprehensive web application designed to automate, streamline, and secure the complex allocation of students, professors, and examination venues for NTU's College of Computing and Data Science.",
  "role": "Project Team Lead",
  "problem": "With an annual intake of over 600 students and 100 faculty members, manually allocating students to final year projects and matching professors to examination slots under tight constraints was mathematically and logistically infeasible.",
  "objectives": [
    "Modernize legacy frontend interfaces of the staff modules into a unified, responsive single-page flow.",
    "Enforce strict compile-time type safety across backend services through a systematic JavaScript-to-TypeScript migration.",
    "Strengthen platform security, data integrity, and auditability across allocation procedures and deployment environments."
  ],
  "contributions": [
    "Orchestrated development cycles using a Kanban project workflow, led weekly synchronization meetings, and authored technical documentation on Confluence.",
    "Redesigned the Student Selection System (SSS) user interface to a clean single-page experience using Tailwind CSS and the shadcn/ui component library.",
    "Engineered a multi-tab Microsoft Excel (.xlsx) allocation audit tool to replace unreadable CSV files, enabling immediate local parsing of student preferences and workload limits.",
    "Implemented JSON Web Token (JWT) backend authentication and established validation rules to block duplicate examination room bookings."
  ],
  "technicalApproach": "The technical strategy focused on modernizing legacy dependencies and introducing strict typing without causing runtime regressions. Transitioning from raw JavaScript to TypeScript was executed module-by-module, and UI modernization utilized Tailwind CSS with shadcn/ui to build highly modular, re-usable React elements.",
  "architecture": "The system follows a multi-layered architectural pattern consisting of a React-based presentation layer, an Express/Node.js backend business logic layer, and a MySQL relational database access layer, fully containerized in a singular virtual machine across four isolated Docker containers (NGINX, Frontend, Backend, Database).",
  "implementation": "Implemented the SSS dashboard as a step-by-step unified process. Built the backend Excel generation using dynamic row-mapping to output 'FYP Details', 'Unassigned Students', and 'Staff Workload' sheets. Modernized the code quality and validation flow through unified ESLint rule files, GitHub Releases packaging, and safe database validations.",
  "challenges": "Managing significant technical debt, undocumented virtual machine key stores, and a lack of standardized operational guides. Addressed these barriers by auditing and cleaning legacy VM certificates, implementing flexible symbolic links in NGINX, and publishing a comprehensive zero-downtime SSL renewal runbook on Confluence.",
  "results": "Transformed a disjointed administrative allocation procedure into an audit-ready, single-page application dashboard. Successfully eliminated double-booking conflicts within the Final Examination Scheduling (FEAS) module and reduced future onboarding time by centralizing technical assets.",
  "lessonsLearned": "Adopting symbolic links for server configuration avoids hardcoding version-specific paths and keeps server cutovers simple. Additionally, separating functional business logic from file-writing libraries allows for cleaner, unit-testable database queries.",
  "technologies": [
    "React",
    "TypeScript",
    "Node.js",
    "Express",
    "MySQL",
    "Sequelize ORM",
    "Docker",
    "NGINX",
    "Tailwind CSS",
    "shadcn/ui",
    "JWT",
    "Git",
    "ESLint",
    "Confluence"
  ],
  "categories": [
    "Software Development",
    "Computer Security"
  ],
  "coverImage": "/images/projects/fypapp-cover.png",
  "gallery": [
    // "/images/projects/ntu-fyp-sss-dashboard.jpg",
    // "/images/projects/ntu-fyp-architecture.jpg"
  ],
  "githubUrl": "https://github.com/faybeez",
  "demoUrl": "",
  "caseStudyUrl": "/projects/ntu-fyp-management-system",
  "featured": true
},
{
  slug: "elytsx",
  name: "Elytsx AI Wardrobe App",
  index: "02",
  year: "2026",
  overview:
    "An AI-assisted wardrobe app that helps people digitize their clothing, understand their personal style, and generate outfit ideas from the items they already own. It makes daily outfit decisions more practical by considering context such as occasion, weather, colour, and desired vibe.",
  role: "Product Designer & Full-Stack Mobile Developer",
  problem:
    "People often struggle to keep track of what they own and decide what to wear, leading to repeated purchases, underused clothes, and time-consuming outfit decisions. The project aims to turn a physical wardrobe into a searchable digital library with personalised styling support.",
  objectives: [
    "Create a secure, easy-to-use digital catalogue for clothing and accessories.",
    "Use multimodal AI to improve clothing photos, extract useful visual attributes, and support outfit generation.",
    "Provide context-aware outfit suggestions based on weather, occasion, colour preferences, wardrobe items, and personal style."
  ],
  contributions: [
    "Designed the mobile wardrobe-management experience, including onboarding, authentication, photo permissions, and clothing categorisation.",
    "Built the digital clothing-library workflow for adding, polishing, tagging, and organising wardrobe photos.",
    "Designed AI-assisted outfit-generation and outfit-rating flows using Reka AI's multimodal capabilities."
  ],
  technicalApproach:
    "The product combines a Flutter mobile client with Supabase for authentication, database storage, and backend services. Reka AI is used as the multimodal intelligence layer for analysing clothing images and supporting AI-assisted outfit recommendations, while structured wardrobe metadata makes items searchable and reusable in recommendation flows.",
  architecture:
    "Users authenticate through the Flutter app and upload clothing photos with permission-based access. Images and wardrobe records are stored through Supabase, alongside tags such as clothing type, usage context, colour information, and accessories. The app sends relevant clothing images and user-selected constraints to Reka AI, then presents generated outfit suggestions or feedback back in the mobile interface.",
  implementation:
    "Core modules include user login, first-time taste-profile onboarding, a digital wardrobe library, AI-assisted photo polishing, item tags, colour-percentage metadata, and two outfit-of-the-day modes: generating a look from scratch or completing an outfit around a selected item. The product design also includes an outfit log and wardrobe export, with shopping recommendations, monthly trend updates, shoes support, and AR fitting identified as future extensions.",
  challenges:
    "The main challenge is turning unstructured wardrobe photos into reliable, useful styling inputs while keeping the experience simple for users. This is addressed by combining AI-assisted image understanding with user-controlled tags and constraints, so recommendations can account for real-world factors rather than relying only on automated guesses.",
  results:
    "Prototype project for SummerBuild 2026. The initial scope delivers a functional concept for wardrobe digitisation and AI-assisted outfit ideation; quantitative usage, accuracy, and performance metrics should be added after usability testing and deployment.[file:2]",
  lessonsLearned:
    "A useful fashion AI product needs more than visually appealing generation: it must understand the user's actual available clothing and the context in which an outfit will be worn. Keeping user preferences and editable wardrobe metadata in the loop is essential for trustworthy recommendations.",
  technologies: [
    "Flutter",
    "Reka AI",
    "Supabase",
    "Computer Vision",
    "Mobile App Development"
  ],
  categories: ["Software Development", "Artificial Intelligence", "Mobile Development"],
  coverImage: "/images/projects/elytsx-cover.png",
  gallery: [],
  githubUrl: "https://github.com/faybeez/summerbuild",
  demoUrl: "https://youtu.be/-6qqmskFUyU?si=kLhDDFLv8Y-CCUag",
  caseStudyUrl: "/projects/elytsx",
  featured: true,
},
  {
    slug: "parkngo",
    name: "ParkNGo Website",
    index: "03",
    year: "2024",
    overview: "A user-friendly and responsive web application designed to help users find real-time parking spaces and availability. The system streamlines parking navigation by integrating live data and robust search options for laptop and mobile users.",
    role: "Full-Stack Developer & UI/UX Designer",
    problem: "Drivers often struggle to find available parking spaces in real time, leading to wasted time, increased congestion, and frustration due to a lack of centralized, accessible parking data and rates.",
    objectives: [
      "Deliver a highly responsive, user-friendly interface optimized for both laptop and mobile viewport sizes.",
      "Integrate live, external APIs to provide drivers with real-time updates on parking slot availability.",
      "Establish a robust system to perform CRUD operations for managing complex car park information and rates."
    ],
    contributions: [
      "Designed and developed a responsive, mobile-optimized front-end interface using React, HTML, CSS, Javascript, and Typescript.",
      "Integrated external APIs to fetch and render real-time parking availability and parsed the data for live updates.",
      "Created comprehensive project documentation, including use case models, sequence diagrams, functional/non-functional requirements, and a data dictionary."
    ],
    technicalApproach: "Adopted a modern full-stack approach using React for a component-driven user interface and Node.js with SQL for managing data operations. TypeScript was utilized alongside JavaScript to introduce type safety and reduce runtime errors during API integration and data parsing. The project was planned using Agile methodology with iterative sprints to continuously incorporate feedback.",
    architecture: "The application uses a client-server architecture where the React front-end interacts with a Node.js backend. The backend orchestrates requests to external parking APIs to fetch real-time availability, processes that data, and manages persistent car park records stored in an SQL database.",
    implementation: "Implemented the core user interface with custom CSS and Figma designs for responsive rendering. Developed backend endpoints in Node.js to handle CRUD operations on car park data, and built scheduled API integration services to poll, parse, and deliver live parking space counts to the user interface.",
    challenges: "Handling real-time API rate limits and structuring the schema to support dynamic parking availability updates while maintaining rapid search and filter performance for parking types and rates.",
    results: "Successfully built and deployed a fully functional, highly responsive parking application that provides instantaneous, filtered search results and real-time availability updates for diverse parking locations.",
    lessonsLearned: "Gained hands-on experience in managing software development lifecycles via Agile sprints and realized the value of strong up-front documentation (like sequence diagrams and data dictionaries) in accelerating full-stack implementation.",
    technologies: ["React", "HTML", "CSS", "Javascript", "Typescript", "NodeJS", "SQL", "Figma"],
    categories: ["Software Development"],
    coverImage: "/images/projects/parkngo-cover.jpg",
    gallery: [],
    githubUrl: "https://github.com/faybeez/SC2006-ParkNGo",
    demoUrl: "",
    caseStudyUrl: "/projects/parkngo",
    featured: false,
  },
    {
    slug: "heartdiseasepredictor",
    name: "Heart Disease Predictor",
    index: "04",
    year: "2024",
    overview: "A collaborative machine learning mini-project that builds and compares multiple predictive models to identify the key clinical indicators of heart disease and predict diagnosis outcomes with high accuracy.",
    role: "Machine Learning Engineer (Core Developer)",
    problem: "Identifying the critical demographic and clinical risk factors of heart disease and determining which machine learning model provides the most accurate and reliable diagnostic predictions.",
    objectives: [
      "Conduct thorough data cleaning and exploratory data analysis to isolate key independent variables contributing to heart disease.",
      "Train, evaluate, and benchmark four different machine learning models: Decision Tree, Random Forest, Logistic Regression, and a multi-layer Neural Network.",
      "Achieve optimal prediction accuracy while managing overfitting to identify a high-performance clinical diagnostic model."
    ],
    contributions: [
      "Performed data preparation, cleaning, and exploratory data analysis (EDA) for primary dataset features.",
      "Built, optimized, and evaluated the Decision Tree model (achieving 94.55% accuracy) and designed multi-layer Neural Network models in TensorFlow.",
      "Authored the final evaluation comparisons, analyzing the impacts of overfitting, and formulated actionable recommendations for model optimization."
    ],
    technicalApproach: "Engineered an end-to-end machine learning pipeline starting with thorough data cleaning and EDA. Evaluated statistical relationships using Point Biserial Correlation for numerical features and Chi-Square Tests for categorical independence. Modeled predictions using Scikit-Learn (Decision Trees, Random Forest, Logistic Regression) and developed a customizable Neural Network in TensorFlow, systematically tuning the number of hidden layers to identify the configuration with the highest predictive performance.",
    architecture: "The analytical pipeline consists of automated data cleaning modules, a feature selection engine utilizing correlation scoring (Point Biserial and Chi-Square), an stratified train-test splitting layout, and a model execution runner that trains and evaluates four parallel algorithms, exporting classification metrics (accuracy, precision, recall, F1-score) and learning curves.",
    implementation: "Built entirely in Jupyter Notebook utilizing Pandas, NumPy, and Scipy for statistical operations. Implemented visual EDA and correlation heatmaps with Seaborn and Matplotlib. Developed the classification algorithms using Sklearn, and constructed the deep learning model with TensorFlow/Keras, testing structures with 1 to 3 hidden layers.",
    challenges: "Encountering model performance degradation when scaling the Neural Network from 2 to 3 hidden layers (accuracy dropped from 97.20% to 92.40%), which highlighted the challenge of overfitting on training data and necessitated careful tuning of network depth.",
    results: "The 2-layer Neural Network emerged as the optimal model, delivering a peak diagnostic accuracy of 97.20% (loss: 0.4122). Random Forest also yielded strong performance with 96.50% accuracy and a 1.0 recall rate. The analysis isolated thalassemia, chest pain type, and the number of major vessels as the most critical predictors of heart disease.",
    lessonsLearned: "Observed first-hand that increasing model complexity (e.g., adding a third neural network layer) can introduce overfitting and degrade test performance, demonstrating that a streamlined, hyperparameter-tuned architecture is often superior.",
    technologies: ["Python", "Tensorflow", "Sklearn", "Pandas", "Seaborn", "NumPy", "Matplotlib", "Scipy", "Jupyter Notebook"],
    categories: ["Machine Learning", "Data Science"],
    coverImage: "/images/projects/heartdiseasepredictor-cover.png",
    gallery: ["/images/projects/heartdiseasepredictor-1.png"],
    githubUrl: "https://github.com/faybeez/heart-disease-predictor",
    demoUrl: "",
    caseStudyUrl: "/projects/heartdiseasepredictor",
    featured: true,
  },

  //   {
  //   slug: "finance-app-db",
  //   name: "Financial App Database",
  //   index: "04", // Incremented index based on previous entry
  //   year: "2024", // Adjusted based on typical chronological flow, please update if needed
  //   overview: "A highly optimized and normalized relational database built to support the transactional and analytical demands of a modern financial application.",
  //   role: "Database Engineer & Team Lead",
  //   problem: "Financial applications require highly structured, consistent, and secure data storage schemas to prevent transactional anomalies, ensure data integrity, and support complex analytical queries efficiently.",
  //   objectives: [
  //     "Design an optimized and fully normalized Entity-Relationship Diagram (ERD) that eliminates data redundancy.",
  //     "Implement the relational schema and write complex, high-performance SQL queries for financial reporting.",
  //     "Establish efficient team workflow practices and clean version control structures to coordinate development."
  //   ],
  //   contributions: [
  //     "Designed and modeled the database structure using Visual Paradigm, ensuring proper entity normalization and constraint definition.",
  //     "Implemented the relational database schema, tables, keys, and advanced query logic using Microsoft Azure Data Studio.",
  //     "Managed the collaborative development pipeline, setting up repository structures and version workflows using Git and GitHub."
  //   ],
  //   technicalApproach: "Prioritized normalization principles (up to 3NF) during the design phase to protect transactional integrity. Selected SQL for its robust transactional support and structured query capabilities. Used Azure Data Studio to execute and profile queries, and Visual Paradigm for visual schema design.",
  //   architecture: "A relational database schema modeled to capture core financial domains (e.g., users, transactions, accounts, budgets) with explicitly defined primary/foreign keys, cascade behaviors, and index structures designed to optimize read/write query ratios.",
  //   implementation: "Translated the logical ERD into physical DDL SQL scripts, built out tables with precise data types and constraints, and wrote optimized queries to aggregate transaction data and generate financial summaries.",
  //   challenges: "Balancing strict normalization constraints to prevent anomalies while writing performance-optimized JOIN queries to aggregate transactional data across multiple tables without high latency.",
  //   results: "Delivered a fully implemented, normalized SQL database structure capable of reliably managing financial records and responding to analytical user queries with zero data redundancy.",
  //   lessonsLearned: "Deepened practical understanding of relational database schema design trade-offs and the importance of using visual modeling tools like Visual Paradigm to align team understanding before writing DDL.",
  //   technologies: ["SQL", "Microsoft Azure Data Studio", "Git", "GitHub", "Visual Paradigm"],
  //   categories: ["Database Design", "Software Development"],
  //   coverImage: "/images/projects/finance-app-db-cover.jpg",
  //   gallery: [],
  //   githubUrl: "https://github.com/faybeez/FinanceAppDB-SC2207",
  //   demoUrl: "",
  //   caseStudyUrl: "/projects/finance-app-db",
  //   featured: false,
  // },

];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
