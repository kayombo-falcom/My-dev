import { Mail } from 'lucide-react';
import { SiGithub, SiWhatsapp } from 'react-icons/si';
import { Reveal, RevealGroup, RevealItem } from '../motion/Reveal';
import { AvailabilityBadge } from '../ui/availability-badge';
import { toneClasses } from '../../lib/tone';

const CONTACT_EMAIL = 'hirorimskayombo@gmail.com';
const GITHUB_URL = 'https://github.com/kayombo-falcom';
const WHATSAPP_DISPLAY = '+255 685 927 451';
const WHATSAPP_URL = 'https://wa.me/255685927451';

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: SiGithub,
    label: 'GitHub',
    value: 'github.com/kayombo-falcom',
    href: GITHUB_URL,
  },
  {
    icon: SiWhatsapp,
    label: 'WhatsApp',
    value: WHATSAPP_DISPLAY,
    href: WHATSAPP_URL,
  },
];

const services = [
  { label: 'Network & Billing Systems', tone: 'primary' },
  { label: 'Civic Tech', tone: 'secondary' },
  { label: 'Full-Stack Web Apps', tone: 'accent' },
  { label: 'Design-to-Code', tone: 'primary' },
] as const;

export function Contact() {
  return (
    <section id="contact" className="bg-background px-6 py-12 md:px-10 md:py-16 lg:px-16 xl:px-20">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <div className="max-w-3xl">
            <div className="flex items-start gap-4">
              <span className="accent-bar mt-2 h-12 w-1.5 rounded-full" />
              <div>
                <h2 className="text-4xl font-semibold text-foreground md:text-5xl">Reach Me</h2>
                <p className="mt-5 text-lg leading-8 text-muted-foreground">
                  Open to freelance work and collaboration on network, billing and civic-tech
                  projects, as well as web apps and brand design. Here's how to get in touch.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {services.map(({ label, tone }) => (
                    <span
                      key={label}
                      className={`rounded-full px-4 py-1.5 text-sm font-medium ${toneClasses[tone]}`}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <RevealGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {contactMethods.map(({ icon: Icon, label, value, href }) => (
            <RevealItem key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="glass-panel flex h-full items-center gap-4 rounded-2xl border border-border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_50px_rgba(37,99,235,0.16)]"
              >
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                    {label}
                  </p>
                  <p className="mt-1 text-base text-foreground">{value}</p>
                </div>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-6">
          <div className="glass-panel flex flex-col items-center gap-3 rounded-[28px] border border-border px-8 py-10 text-center">
            <AvailabilityBadge />
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">
              Reach out directly by email, WhatsApp or GitHub — I typically respond within 1 business day.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
