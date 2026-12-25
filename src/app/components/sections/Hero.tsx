import { ArrowDown, ArrowRight, Mail } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import profilePhoto from '../../../assets/kayombo03.jpg';
import { Reveal, RevealGroup, RevealItem } from '../motion/Reveal';
import { AvailabilityBadge } from '../ui/availability-badge';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { toneClasses } from '../../lib/tone';

const focusAreas = [
  { label: 'Next.js', tone: 'primary' },
  { label: 'NestJS', tone: 'secondary' },
  { label: 'Django REST', tone: 'accent' },
  { label: 'PostgreSQL', tone: 'primary' },
  { label: 'Docker', tone: 'secondary' },
  { label: 'MikroTik', tone: 'accent' },
  { label: 'Flutter', tone: 'primary' },
  { label: 'Figma', tone: 'secondary' },
] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid gap-10 px-6 py-10 md:px-10 md:py-12 lg:px-16 xl:grid-cols-[minmax(0,1.05fr)_minmax(20rem,0.95fr)] xl:items-center xl:gap-12 xl:px-20 xl:py-14">
        <div className="max-w-3xl">
          <Reveal>
            <AvailabilityBadge />
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-5xl leading-[1.05] font-semibold text-foreground md:text-6xl">
              HIRORIMS KAYOMBO
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <h2 className="mt-5 max-w-3xl text-xl leading-tight font-light text-muted-foreground md:text-3xl">
              Full-Stack Developer &amp; Graphic Designer
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
              I turn ideas and business problems into working software, web applications and creative
              designs. I handle the full project, from the first plan to the finished product, and I make
              sure it is secure and easy to use.
            </p>
          </Reveal>

          <RevealGroup className="mt-8 flex flex-wrap gap-2">
            {focusAreas.map(({ label, tone }) => (
              <RevealItem key={label}>
                <Badge variant="outline" className={`rounded-full border-transparent px-4 py-1.5 text-sm ${toneClasses[tone]}`}>
                  {label}
                </Badge>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.28}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button asChild size="lg" className="group rounded-full px-7">
                <Link to="/projects">
                  View My Work
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-7">
                <Link to="/reach-me">
                  <Mail className="h-4 w-4" />
                  Get In Touch
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} y={26}>
          <div className="relative mx-auto max-w-sm xl:mx-0">
            <div className="overflow-hidden rounded-2xl bg-muted shadow-[0_30px_80px_rgba(19,18,38,0.2)]">
              <img
                src={profilePhoto}
                alt="HIRORIMS KAYOMBO"
                className="aspect-[4/3] max-h-[280px] w-full object-cover object-[center_15%]"
              />
            </div>
          </div>
        </Reveal>
      </div>

      <motion.div
        className="hidden justify-center pb-6 xl:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown className="h-5 w-5 text-muted-foreground/60" />
      </motion.div>
    </section>
  );
}
