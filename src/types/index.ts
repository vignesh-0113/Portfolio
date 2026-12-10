export interface Project {
  title: string;
  description: string;
  overview: string;
  tech: string[];
  highlights: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
}
export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  points: string[];
}
export interface Stat { label: string; value: number; suffix: string }
