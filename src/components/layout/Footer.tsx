import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="relative z-10 border-line border-t py-8 text-muted text-center text-sm">
      © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript, Tailwind CSS & Framer Motion.
    </footer>
  );
}
