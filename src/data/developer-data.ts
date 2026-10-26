export type StackIcon =
  | "generic"
  | "typescript"
  | "react"
  | "nextjs"
  | "angular"
  | "tailwind"
  | "openjdk"
  | "springboot"
  | "nodejs"
  | "express"
  | "nestjs"
  | "python"
  | "php"
  | "fastapi"
  | "django"
  | "laravel"
  | "mariadb"
  | "mongodb"
  | "postgresql"
  | "graphql";

export type StackItem = {
  name: string;
  kind:
    | "language"
    | "framework"
    | "library"
    | "runtime"
    | "database"
    | "api"
    | "platform"
    | "cloud"
    | "architecture"
    | "security";
  icon: StackIcon;
};

export type DeveloperData = {
  profile: {
    name: string;
    headline: string;
    bio: string;
    email: string;
    phone?: string;
    socials: {
      github?: string;
      linkedin?: string;
      x?: string;
      website?: string;
    };
  };
  projects: Array<{
    slug: string;
    name: string;
    shortDescription: string;
    tags: string[];
    github: string;
    demo?: string;
    readmePath?: string; // optional local public path to detailed MD used by CLI/GUI
  }>;
  certifications: Array<{
    name: string;
    issuer: string;
    verifyUrl?: string;
    certificateId?: string;
    issuedOn?: string;
  }>;
  resume: {
    enPath?: string; // expected PDF path for GUI Resume buttons
    frPath?: string; // expected PDF path for GUI Resume buttons
    aboutMdPath?: string; // optional rich about-me markdown in public
  };
  stack: {
    frontend: StackItem[];
    backend: StackItem[];
  };
  timeline: Array<{
    type: "education" | "experience";
    title: string;
    org: string;
    start: string;
    end: string | "Present";
    description?: string;
  }>;
};

export const developer: DeveloperData = {
  profile: {
    name: "Otmane Touhami",
    headline: "Software Engineer | Distributed Systems, Cloud Infrastructure & Applied AI",
    bio: [
      "Master's graduate in Distributed Systems and Artificial Intelligence with hands-on experience in cloud infrastructure automation, applied AI, and full-stack development.",
      "Recently completed a Research Assistant internship at Oracle's R&D Center, translating operational runbooks and SOPs into repeatable workflows for OCI AI Infrastructure.",
    ].join("\n"),
    email: "otmanetouhami01@gmail.com",
    phone: "+212 615 306 366",
    socials: {
      github: "https://github.com/OtmaneTouhami",
      linkedin: "https://www.linkedin.com/in/otmane-touhami/",
      x: undefined,
      website: "https://otmane.dev",
    },
  },
  projects: [
    {
      slug: "budgetwise",
      name: "BudgetWise+",
      shortDescription:
        "Full-stack personal finance platform with Spring Boot APIs, JWT-secured access, interactive analytics via Recharts, and automated SMS/email budget alerts.",
      tags: [
        "spring-boot",
        "react",
        "jwt",
        "mariadb",
        "swagger",
        "zustand",
        "tailwind",
      ],
      github: "https://github.com/OtmaneTouhami/budget-wise",
      readmePath: "/resume/budget-wise.md",
    },
    {
      slug: "medical-report-generator",
      name: "Medical Report Generator",
      shortDescription:
        "CrewAI-powered multi-agent workflow that transcribes notes, runs RAG pipelines, and ships validated French medical reports via FastAPI + Next.js.",
      tags: ["python", "crewai", "rag", "fastapi", "nextjs", "sqlalchemy"],
      github: "https://github.com/OtmaneTouhami/medical-report-generator",
      readmePath: "/resume/medical-report-generator.md",
    },
    {
      slug: "microservices",
      name: "Microservices Architecture",
      shortDescription:
        "Spring Cloud microservices suite with Eureka discovery, Config Server, API Gateway, GraphQL endpoints, and database-per-service patterns.",
      tags: ["java", "spring-boot", "graphql", "ddd", "microservices"],
      github: "https://github.com/OtmaneTouhami/microservices",
      readmePath: "/resume/microservices.md",
    },
    {
      slug: "project-management-platform",
      name: "Project Management Platform",
      shortDescription:
        "Collaboration platform for workspaces, projects, and tasks with a TypeScript React frontend, Express API, MongoDB, Passport.js, local authentication, and Google OAuth 2.0.",
      tags: [
        "typescript",
        "react",
        "express",
        "mongodb",
        "passport",
        "oauth2",
      ],
      github: "https://github.com/OtmaneTouhami/team-projects-hub",
    },
  ],
  certifications: [
    {
      name: "ALX Software Engineering Programme (Back-end Specialization)",
      issuer: "ALX",
      verifyUrl: "https://savanna.alxafrica.com/certificates/98yHEscSMN",
      issuedOn: "2025-07-24",
    },
    {
      name: "Linux Essentials",
      issuer: "Cisco Networking Academy",
      issuedOn: "2025-05",
    },
    {
      name: "Blockchain: Understanding Its Uses and Implications (LFS170)",
      issuer: "The Linux Foundation",
      issuedOn: "2025-05",
    },
  ],
  resume: {
    enPath: "/resume/otmane-touhami-en.pdf",
    frPath: "/resume/otmane-touhami-fr.pdf",
    aboutMdPath: "/resume/me.md",
  },
  stack: {
    frontend: [
      { name: "TypeScript", kind: "language", icon: "typescript" },
      { name: "JavaScript", kind: "language", icon: "generic" },
      { name: "React", kind: "library", icon: "react" },
      { name: "Next.js", kind: "framework", icon: "nextjs" },
      { name: "Angular", kind: "framework", icon: "angular" },
      { name: "Tailwind CSS", kind: "library", icon: "tailwind" },
    ],
    backend: [
      { name: "Java", kind: "language", icon: "openjdk" },
      { name: "Python", kind: "language", icon: "python" },
      { name: "PHP", kind: "language", icon: "php" },
      { name: "SQL", kind: "language", icon: "generic" },
      { name: "Spring Boot", kind: "framework", icon: "springboot" },
      { name: "Spring Cloud", kind: "framework", icon: "generic" },
      { name: "Node.js", kind: "runtime", icon: "nodejs" },
      { name: "Express", kind: "framework", icon: "express" },
      { name: "NestJS", kind: "framework", icon: "nestjs" },
      { name: "FastAPI", kind: "framework", icon: "fastapi" },
      { name: "Laravel", kind: "framework", icon: "laravel" },
      { name: "Django", kind: "framework", icon: "django" },
      { name: "MariaDB", kind: "database", icon: "mariadb" },
      { name: "MySQL", kind: "database", icon: "mariadb" },
      { name: "PostgreSQL", kind: "database", icon: "postgresql" },
      { name: "MongoDB", kind: "database", icon: "mongodb" },
      { name: "Docker", kind: "platform", icon: "generic" },
      { name: "OCI", kind: "cloud", icon: "generic" },
      { name: "Google Cloud", kind: "cloud", icon: "generic" },
      { name: "Linux", kind: "platform", icon: "generic" },
      { name: "Kafka", kind: "architecture", icon: "generic" },
      { name: "Keycloak", kind: "security", icon: "generic" },
      { name: "JWT & OAuth 2.0", kind: "security", icon: "generic" },
      { name: "GraphQL", kind: "api", icon: "graphql" },
    ],
  },
  timeline: [
    {
      type: "experience",
      title: "Research Assistant Intern - OCI AI Infrastructure",
      org: "Oracle R&D Center, Casablanca",
      start: "2026-03",
      end: "2026-09",
      description:
        "Translated HPC runbooks and SOPs into repeatable automation workflows, documenting dependencies, failure modes, and validation checks with OCI engineers.",
    },
    {
      type: "experience",
      title: "Software Engineer Intern",
      org: "CMGP CAS, Casablanca",
      start: "2024-04",
      end: "2024-06",
      description:
        "Built and deployed a Spring Boot + React document-validation platform, including REST APIs, database integration, reusable UI components, and application testing.",
    },
    {
      type: "experience",
      title: "Full-Stack Developer Intern",
      org: "Start Jobs, Casablanca",
      start: "2023-04",
      end: "2023-08",
      description:
        "Built and deployed a Laravel, React, and MySQL inventory system and a React/TypeScript corporate website; designed the database schema and optimized queries for performance.",
    },
    {
      type: "education",
      title: "Master's Degree - Distributed Systems & AI",
      org: "ENSET Mohammedia",
      start: "2024-09",
      end: "2026-07",
    },
    {
      type: "education",
      title:
        "Bachelor's Degree - Software Engineering and Advanced Systems & Network Administration",
      org: "ESTC Casablanca",
      start: "2023-09",
      end: "2024-06",
    },
    {
      type: "education",
      title: "Specialized Technician - Full-Stack Web Development",
      org: "ISFO Casablanca",
      start: "2021-09",
      end: "2023-06",
    },
  ],
};
