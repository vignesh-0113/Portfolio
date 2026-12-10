import type { Experience } from "@/types";

export const experience: Experience[] = [
  {
    role: "Software Engineer",
    company: "LivNSense GreenOps Private Limited",
    location: "Bangalore, India",
    summary: "I work on the frontend of industrial software that plant teams use to watch production, check quality and act on AI recommendations. My work covers building screens, connecting them to live and historical data, and keeping them fast as the data grows.",
    period: "Oct 2025 – Present",
    points: [
      "Build enterprise web apps in React, Angular and TypeScript for industrial automation, production monitoring and AI-driven analytics.",
      "Designed reusable UI components and a modular frontend architecture, improving consistency and maintainability.",
      "Integrated REST APIs, WebSockets and SSE to stream live process and production data into operator dashboards.",
      "Developed dashboards with charts, tables, filters, historical reports and AI-generated recommendations.",
      "Optimized React components, state management and rendering to keep data-heavy screens responsive.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "LivNSense GreenOps Private Limited",
    location: "Bangalore, India",
    summary: "I started here as an intern, building monitoring and inspection screens in Angular and React. I also wrote a Python automation that turns Excel reports into validated database records.",
    period: "Mar 2025 – Sep 2025",
    points: [
      "Developed responsive Angular and React apps for industrial monitoring, inspection and operational workflows.",
      "Created shared UI components and patterns that standardized the interface across modules.",
      "Integrated REST APIs to display production, inspection and operational data in monitoring dashboards.",
      "Resolved frontend defects and improved performance, usability and reliability.",
      "Automated Excel data processing in Python: extracted quality and sales data from multiple worksheets, validated records and stored them in PostgreSQL.",
    ],
  },
];
