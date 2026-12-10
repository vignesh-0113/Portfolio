import type { Project } from "@/types";

export const projects: Project[] = [
  {
    overview: "Operators need to see what the process is doing now and what to change next. The platform loads past data through REST APIs, receives live values over WebSockets and plots actual against predicted results. Operators can then view, accept or reject each AI recommendation.",
    title: "AI-Driven Industrial Process Optimization Platform",
    description: "One screen for plant operators to monitor a live industrial process and act on AI-generated optimization recommendations.",
    tech: ["React", "TypeScript", "Tailwind CSS", "REST APIs", "WebSockets"],
    highlights: [
      "Built modules for feed blending, production yield monitoring, process tracking and quality analysis.",
      "Combined REST history with WebSocket live data for real-time values and actual-vs-predicted charts.",
      "Implemented recommendation workflows (view, accept, reject) for operators.",
    ],
  },
  {
    overview: "This application uses quality and sales data collected by the Email Report Automation Pipeline and stored in PostgreSQL. The React dashboard compares these actuals with predictions and updates through Server-Sent Events.",
    title: "Live Production Monitoring System",
    description: "Tracks production in real time and compares actual quality and sales data against predicted metrics.",
    tech: ["React", "TypeScript", "Python", "PostgreSQL", "REST APIs", "SSE"],
    highlights: [
      "Dashboard fed by Server-Sent Events with charts, tables, date filters and historical reports.",
      "Uses validated data from the Python email pipeline for analysis in production.",
      "Stores validated actuals alongside predictions for direct comparison.",
    ],
  },
  {
    overview: "Plant quality and sales reports arrive as Excel attachments in a shared Microsoft mailbox. A Python service checks it every hour through the Microsoft Graph API, downloads files from approved senders, extracts the required values, skips reports already saved and stores the rest in PostgreSQL. Files it cannot process are set aside for review.",
    title: "Email Report Automation Pipeline",
    description: "Turns emailed Excel reports into clean, structured data for production analysis.",
    tech: ["Python", "Microsoft Graph API", "OAuth 2.0", "pandas", "openpyxl", "PostgreSQL", "Docker"],
    highlights: [
      "Extracts 20+ quality fields from multiple worksheets, plus sold, waste and total figures from sales reports.",
      "Validates senders and file types, checks for duplicate reports and logs every processing step.",
      "Deployed to production, feeding the Live Production Monitoring System.",
    ],
  },
  {
    overview: "An AI system measures box dimensions, and this application makes those results usable. New measurements appear live over WebSockets, while date filters, tables and charts help teams review earlier readings.",
    title: "Box Dimensional Measurement System",
    description: "Displays AI-based box dimension measurements live and lets teams review past measurements.",
    tech: ["React", "TypeScript", "REST APIs", "WebSockets"],
    highlights: [
      "WebSocket sync of measurement data with the React frontend in real time.",
      "Historical analysis with date-range filtering, tabular reports and visualizations.",
      "Improved responsive layouts and UI performance for production-floor screens.",
    ],
  },
  {
    overview: "Safety teams use this to follow up on incidents detected by AI. They can review each incident image and its details, validate it, study trends and risk levels, and track vehicles against geofenced zones on Google Maps.",
    title: "Vehicle Monitoring System",
    description: "Monitors industrial vehicle safety by reviewing AI-detected incidents and tracking vehicles within zones.",
    tech: ["Angular", "TypeScript", "Google Maps", "REST APIs"],
    highlights: [
      "Dashboards with incident images, metadata, trends and risk distribution.",
      "Incident validation workflows plus user and vehicle management modules.",
      "Google Maps integration for geofencing, vehicle tracking and zone monitoring.",
    ],
  },
];
