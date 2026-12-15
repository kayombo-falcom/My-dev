import { useEffect, useState } from 'react';
import {
  GraduationCap,
  Hammer,
  Info,
  Lightbulb,
  Target,
} from 'lucide-react';
import type { IconType } from 'react-icons';
import {
  SiDart,
  SiDjango,
  SiDocker,
  SiFigma,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiJavascript,
  SiJsonwebtokens,
  SiMikrotik,
  SiNestjs,
  SiNetlify,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiShadcnui,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  SiWireguard,
} from 'react-icons/si';
import {
  TbApi,
  TbBrandAdobeIllustrator,
  TbBrandAdobePhotoshop,
  TbBrandVisualStudio,
  TbBrandVscode,
  TbBrandWindows,
  TbRouter,
} from 'react-icons/tb';
import { Reveal, RevealGroup, RevealItem } from '../motion/Reveal';
import { toneClasses, type Tone } from '../../lib/tone';

const education = [
  {
    institute: 'Institute of Accountancy Arusha',
    program: 'Bachelor of Science in Cyber Security',
    studied:
      'Built a strong foundation in cyber security, digital protection, and safe technology practices through academic study and practical learning.',
  },
  {
    institute: 'IT Knowledge Hub Tanzania',
    program: 'Software Engineering',
    studied:
      'Developed software engineering skills through hands-on projects, modern development tools, and practical implementation work.',
  },
];

const certificates = [
  'Bachelor of Science in Cyber Security',
  'Certificate of Professional Associate in IT',
  'Certificate of Scrum Methodology',
  'Certificate of Presentation Skills',
  'Certificate of Customer Focus',
];

const skillGroups: Array<{ title: string; tone: Tone; skills: string[] }> = [
  {
    title: 'Frontend Development',
    tone: 'primary',
    skills: [
      'Responsive web apps with React and Next.js',
      'Type-safe components with TypeScript',
      'Design systems with Tailwind CSS and shadcn/ui',
      'Live dashboards for real-time data',
      'Scroll and page animations with Motion',
    ],
  },
  {
    title: 'Backend & APIs',
    tone: 'secondary',
    skills: [
      'REST APIs with Django REST Framework',
      'Server-side apps with NestJS',
      'JWT authentication and role-based access',
      'PostgreSQL schema design and queries',
      'Caching and sessions with Redis',
    ],
  },
  {
    title: 'Networking & Billing Systems',
    tone: 'accent',
    skills: [
      'MikroTik router and hotspot configuration',
      'FreeRADIUS authentication and accounting',
      'WireGuard VPN tunnels between sites',
      'LAN device discovery and OS detection (nmap)',
      'Mobile-money payment integration',
    ],
  },
  {
    title: 'DevOps & Deployment',
    tone: 'primary',
    skills: [
      'Containerising apps with Docker',
      'CI/CD pipelines with GitHub Actions',
      'Frontend hosting and deploys on Netlify',
      'Git branching and collaboration on GitHub',
    ],
  },
  {
    title: 'Desktop Apps',
    tone: 'secondary',
    skills: [
      'Windows desktop apps with Flutter and fluent_ui',
      'Video and live-stream playback with media_kit',
      'Local data storage with SQLite',
      'Torrent-based streaming with libtorrent',
    ],
  },
  {
    title: 'Graphic & UI/UX Design',
    tone: 'accent',
    skills: [
      'Logos and brand identity',
      'Posters, banners and social media graphics',
      'Wireframes and prototypes in Figma',
      'Photo editing in Photoshop, vector art in Illustrator',
    ],
  },
  {
    title: 'Security',
    tone: 'primary',
    skills: [
      'Cyber security foundations (BSc)',
      'Secure authentication and access control',
      'Security awareness training for users',
    ],
  },
];

type Tool = { name: string; description: string; icon: IconType };

const toolGroups: Array<{ title: string; tools: Tool[] }> = [
  {
    title: 'Frontend',
    tools: [
      { name: 'TypeScript', description: 'Adds structure and type safety to modern JavaScript applications.', icon: SiTypescript },
      { name: 'JavaScript', description: 'Core language for interactive and dynamic web functionality.', icon: SiJavascript },
      { name: 'React', description: 'Builds interactive, component-based user interfaces.', icon: SiReact },
      { name: 'Next.js', description: 'Builds fast React applications with modern routing and rendering.', icon: SiNextdotjs },
      { name: 'Tailwind CSS', description: 'Enables fast, consistent styling across the interface.', icon: SiTailwindcss },
      { name: 'shadcn/ui', description: 'Accessible UI components for dashboards and admin panels.', icon: SiShadcnui },
      { name: 'Vite', description: 'Fast dev server and build tool for React projects.', icon: SiVite },
    ],
  },
  {
    title: 'Backend',
    tools: [
      { name: 'NestJS', description: 'Builds scalable, well-structured server-side Node.js applications.', icon: SiNestjs },
      { name: 'Python', description: 'Applied for backend logic, scripting, and automation tasks.', icon: SiPython },
      { name: 'Django', description: 'Framework for building structured, secure, and maintainable web applications.', icon: SiDjango },
      { name: 'DRF', description: 'Builds clear, scalable REST APIs on top of Django.', icon: TbApi },
      { name: 'JWT', description: 'Token-based authentication for APIs and dashboards.', icon: SiJsonwebtokens },
      { name: 'PostgreSQL', description: 'Manages structured application data through a reliable relational database.', icon: SiPostgresql },
      { name: 'Redis', description: 'Caching, sessions and fast queues for backend services.', icon: SiRedis },
    ],
  },
  {
    title: 'Networking & DevOps',
    tools: [
      { name: 'Docker', description: 'Packages applications consistently across development and deployment environments.', icon: SiDocker },
      { name: 'MikroTik', description: 'Router configuration and hotspot management for Wi-Fi billing systems.', icon: SiMikrotik },
      { name: 'FreeRADIUS', description: 'Authentication and accounting for hotspot users and internet packages.', icon: TbRouter },
      { name: 'WireGuard', description: 'Secure VPN tunnels between servers and network sites.', icon: SiWireguard },
      { name: 'Netlify', description: 'Hosting and continuous deployment for frontend sites.', icon: SiNetlify },
      { name: 'GitHub Actions', description: 'Automates builds, tests and deployments on every push.', icon: SiGithubactions },
    ],
  },
  {
    title: 'Design',
    tools: [
      { name: 'Figma', description: 'Used for interface planning, wireframes, and design collaboration.', icon: SiFigma },
      { name: 'Photoshop', description: 'Photo editing, posters and social media graphics.', icon: TbBrandAdobePhotoshop },
      { name: 'Illustrator', description: 'Vector logos, icons and brand assets.', icon: TbBrandAdobeIllustrator },
    ],
  },
  {
    title: 'Desktop & Mobile',
    tools: [
      { name: 'Flutter', description: 'Cross-platform framework used for Windows desktop apps.', icon: SiFlutter },
      { name: 'Dart', description: 'Language behind the Flutter desktop apps.', icon: SiDart },
      { name: 'SQLite', description: 'Lightweight local storage for desktop applications.', icon: SiSqlite },
      { name: 'Windows Desktop', description: 'Native-feeling Windows apps built with fluent_ui.', icon: TbBrandWindows },
    ],
  },
  {
    title: 'Tools',
    tools: [
      { name: 'VS Code', description: 'Main editor for web, backend and Flutter work.', icon: TbBrandVscode },
      { name: 'Visual Studio', description: 'IDE for Windows builds and native tooling.', icon: TbBrandVisualStudio },
      { name: 'Git', description: 'Supports version control and structured project workflows.', icon: SiGit },
      { name: 'GitHub', description: 'Manages repositories, collaboration, and project delivery.', icon: SiGithub },
    ],
  },
];

const experiences = [
  {
    title: 'Software Developer',
    organization: 'Quadraat Global Software House',
    period: 'May 2026 - Present',
    description:
      'Developing and maintaining web applications, working across frontend and backend to deliver features that are functional, well-structured, and aligned with project requirements.',
  },
  {
    title: 'Junior Software Developer',
    organization: 'IT Knowledge Hub',
    period: 'Nov 2025 - Apr 2026',
    description:
      'Built responsive web applications using Next.js, developed APIs with Django, and worked with PostgreSQL databases, with focus on clean code, performance, and secure authentication.',
  },
  {
    title: 'Graphics Designer',
    organization: 'IT Knowledge Hub',
    period: 'Dec 2025',
    description:
      'Designed logos, banners, and marketing materials while maintaining brand consistency and creating clear, engaging visuals for campaigns.',
  },
  {
    title: 'Graphics Designer',
    organization: 'Trust Microfinance Company Limited',
    period: 'Sep 2024 - Sep 2025',
    description:
      'Created digital and print designs that supported branding and communication, and worked with teams to produce promotional content.',
  },
  {
    title: 'IT Support Trainee',
    organization: 'TANESCO',
    period: '2021 - 2022',
    description:
      'Assisted with network setup, maintenance, and troubleshooting, and supported stable and secure system operations.',
  },
];

const goals = [
  'To design and build secure, reliable, and user-friendly digital solutions that combine strong technical foundations with clear, effective design.',
  'To keep growing as a developer by writing clean, maintainable code and contributing to projects that create real value for users and teams.',
];

function CardHeading({
  icon: Icon,
  tone,
  title,
  description,
}: {
  icon: IconType | typeof GraduationCap;
  tone: Tone;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className={`rounded-2xl p-3 ${toneClasses[tone]}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">{title}</p>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

function ToolTile({
  name,
  description,
  icon: Icon,
  isActive,
  onToggle,
}: {
  name: string;
  description: string;
  icon: IconType;
  isActive: boolean;
  onToggle: () => void;
}) {
  return (
    <RevealItem className="group relative">
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onToggle();
        }}
        aria-expanded={isActive}
        aria-label={`${name}: show details`}
        className={`relative flex w-full flex-col items-center gap-2 rounded-2xl border px-3 py-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_50px_rgba(37,99,235,0.16)] ${
          isActive ? 'border-primary/30 bg-card shadow-[0_20px_50px_rgba(37,99,235,0.16)]' : 'border-border bg-card/70'
        }`}
      >
        <Info className="absolute top-2 right-2 h-3 w-3 text-muted-foreground/50 transition-colors duration-300 group-hover:text-primary/70" />
        <div className="rounded-xl bg-primary/10 p-2 text-primary">
          <Icon className="h-4.5 w-4.5" />
        </div>
        <span className="text-xs text-foreground">{name}</span>
      </button>

      <div
        className={`pointer-events-none absolute bottom-full left-1/2 z-20 mb-3 w-52 -translate-x-1/2 rounded-2xl border border-primary/30 bg-card/95 px-4 py-3 text-left text-xs leading-6 text-muted-foreground shadow-[0_20px_60px_rgba(19,18,38,0.18)] backdrop-blur-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 ${
          isActive ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'
        }`}
      >
        <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
          {name}
        </span>
        {description}
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-card/95" />
      </div>
    </RevealItem>
  );
}

export function About() {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  useEffect(() => {
    if (!activeTool) return;
    const close = () => setActiveTool(null);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, [activeTool]);

  return (
    <section id="about" className="bg-background px-6 py-12 md:px-10 md:py-16 lg:px-16 xl:px-20">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <div className="max-w-5xl">
            <div className="flex items-start gap-4">
              <span className="accent-bar mt-2 h-12 w-1.5 rounded-full" />
              <div>
                <h2 className="text-4xl font-semibold text-foreground md:text-5xl">About Me</h2>
                <p className="mt-5 text-base leading-8 text-muted-foreground md:text-lg">
                  Full-stack developer and graphic designer building network, billing and civic-tech
                  systems, from the router to the UI.
                </p>
                <p className="mt-4 text-base leading-8 text-muted-foreground md:text-lg">
                  I combine development, design, and security awareness to deliver applications
                  that are functional, secure, and easy to use.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 border-t border-border pt-10">
            <div className="max-w-6xl">
              <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Profile</p>
              <h3 className="mt-3 text-2xl leading-tight text-foreground md:text-3xl">
                Software Developer, Graphic Designer, and Security Awareness Specialist
              </h3>
              <p className="mt-5 text-pretty text-base leading-8 text-muted-foreground md:text-lg">
                I combine full-stack development, visual design, and cybersecurity to build
                digital solutions that are functional, intuitive, and secure. I work across both
                frontend and backend development, with a strong focus on clean architecture,
                performance, usability, and responsive design.
              </p>
              <p className="mt-4 text-pretty text-base leading-8 text-muted-foreground md:text-lg">
                I also apply visual and UI/UX principles to create interfaces that are modern,
                consistent, and easy to navigate. With a cybersecurity mindset, I consider
                security and best practices throughout the development process, helping create
                solutions that are not only visually engaging but also reliable, scalable, and
                user-focused.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 border-t border-border pt-10">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Experience</p>
            <h3 className="mt-3 text-2xl text-foreground md:text-3xl">
              Roles in software development, design, and IT support.
            </h3>
          </Reveal>

          <div className="relative mt-10 max-w-4xl mx-auto">
            <span className="absolute top-0 bottom-0 left-4 w-px bg-border md:left-1/2 md:-translate-x-1/2" />

            <RevealGroup className="space-y-10 md:space-y-6">
              {experiences.map(({ title, organization, period, description }, index) => {
                const isEven = index % 2 === 0;
                return (
                  <RevealItem
                    key={`${title}-${organization}-${period}`}
                    className="relative pl-14 md:grid md:grid-cols-[1fr_2.5rem_1fr] md:items-start md:gap-x-6 md:pl-0"
                  >
                    <span className="absolute top-1.5 left-4 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-background bg-primary md:static md:top-6 md:col-start-2 md:mx-auto md:translate-x-0" />

                    <div
                      className={`rounded-2xl border border-border bg-card/70 p-5 transition-colors hover:border-primary/30 ${
                        isEven ? 'md:col-start-1' : 'md:col-start-3'
                      }`}
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-primary">{period}</p>
                      <h4 className="mt-2 text-lg text-foreground">{title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">{organization}</p>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
                    </div>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-10">
          <RevealGroup className="grid gap-6">
            <RevealItem>
              <article className="glass-panel h-full rounded-[28px] border border-border px-6 py-6 md:px-7">
                <CardHeading
                  icon={GraduationCap}
                  tone="primary"
                  title="Education"
                  description="Academic and practical training that supports my work in cyber security and software development."
                />

                <div className="mt-6 space-y-4">
                  {education.map(({ institute, program, studied }) => (
                    <div key={program} className="rounded-2xl border border-border bg-card/70 p-5">
                      <p className="text-xs uppercase tracking-[0.18em] text-primary">{institute}</p>
                      <h4 className="mt-2 text-base text-foreground">{program}</h4>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{studied}</p>
                    </div>
                  ))}

                  <div className="rounded-2xl border border-border bg-card/70 p-5">
                    <p className="text-xs uppercase tracking-[0.18em] text-primary">Certificates</p>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {certificates.map((certificate) => (
                        <li
                          key={certificate}
                          className="rounded-xl bg-background/70 px-4 py-3 text-sm text-muted-foreground"
                        >
                          {certificate}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </RevealItem>

            <RevealItem>
              <article className="glass-panel h-full rounded-[28px] border border-border px-6 py-6 md:px-7">
                <CardHeading
                  icon={Lightbulb}
                  tone="secondary"
                  title="Skills"
                  description="What I can build and deliver, grouped by area."
                />

                <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {skillGroups.map(({ title, tone, skills }) => (
                    <div key={title} className="rounded-2xl border border-border bg-card/70 p-5">
                      <h4 className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${toneClasses[tone]}`}>
                        {title}
                      </h4>
                      <ul className="mt-4 space-y-2.5">
                        {skills.map((skill) => (
                          <li key={skill} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            </RevealItem>
          </RevealGroup>

          <Reveal delay={0.06} className="mt-6">
            <article className="glass-panel rounded-[28px] border border-border px-6 py-6 md:px-7">
              <CardHeading
                icon={Hammer}
                tone="accent"
                title="Tools"
                description="Everything in my stack, grouped the same way as my GitHub profile."
              />

              <div className="mt-6 space-y-8">
                {toolGroups.map(({ title, tools }) => (
                  <div key={title}>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      {title}
                    </p>
                    <RevealGroup className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                      {tools.map(({ name, description, icon }) => (
                        <ToolTile
                          key={name}
                          name={name}
                          description={description}
                          icon={icon}
                          isActive={activeTool === name}
                          onToggle={() => setActiveTool((prev) => (prev === name ? null : name))}
                        />
                      ))}
                    </RevealGroup>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="mt-6">
            <article className="glass-panel rounded-[28px] border border-border px-6 py-6 md:px-7">
              <CardHeading
                icon={Target}
                tone="primary"
                title="Goals"
                description="The direction I am continuing to build toward in my career and work."
              />

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {goals.map((goal) => (
                  <p
                    key={goal}
                    className="rounded-2xl border border-border bg-card/70 px-5 py-4 text-sm leading-7 text-muted-foreground"
                  >
                    {goal}
                  </p>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
