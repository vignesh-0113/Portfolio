import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Magnetic from "@/components/ui/Magnetic";

const items = [
  { icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, text: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: MapPin, text: profile.location, href: "#contact" },
  { icon: Linkedin, text: "LinkedIn", href: profile.linkedin },
  { icon: Github, text: "GitHub", href: profile.github },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-18">
      <SectionTitle kicker="Contact" title="Let's build something together" />
      <Reveal>
        <Card className="grid gap-4 sm:grid-cols-2">
          {items.map(({ icon: Icon, text, href }) => (
            <a key={text} href={href} className="group hover:text-plum flex items-center gap-3 transition-colors">
              <Icon className="box-content rounded-lg bg-gradient-to-br from-rose to-plum p-1.5 text-on-plum transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" size={20} /> {text}
            </a>
          ))}
        </Card>
        <div className="mt-8">
          <Magnetic>
            <Button href={`mailto:${profile.email}`}>Say hello</Button>
          </Magnetic>
        </div>
      </Reveal>
    </section>
  );
}
