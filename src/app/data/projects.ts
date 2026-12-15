import portfolioPreview from '../../assets/portfolio-preview.jpg';
import netwatchLogo from '../../assets/netwatch-logo-horizontal.png';
import kaycastLogo from '../../assets/kaycast-logo.png';
import wajibikaPreview from '../../assets/wajibika-preview.jpg';
import kayflixIcon from '../../assets/kayflix-icon.png';

export type DevProject = {
  id: number;
  category: 'development';
  title: string;
  description: string;
  /** Optional cover image. Projects without one get a generated placeholder tile. */
  image?: string;
  imageBackground?: 'white';
  tech: string[];
  /** Live demo URL, if the project is deployed. */
  demo?: string;
  /** Public source code URL. Leave out for private repositories. */
  github?: string;
  /** Marks a project whose source code is private. */
  isPrivate?: boolean;
};

export type DesignProject = {
  id: number;
  category: 'design';
  title: string;
  description: string;
  image?: string;
  imageBackground?: 'white';
  tools: string[];
  view: string;
};

export type Project = DevProject | DesignProject;

export function isDevProject(project: Project): project is DevProject {
  return project.category === 'development';
}

export function getProjectTags(project: Project): string[] {
  return isDevProject(project) ? project.tech : project.tools;
}

export const developmentProjects: DevProject[] = [
  {
    id: 1,
    category: 'development',
    title: 'NetWatch',
    description:
      'LAN monitoring dashboard with live device discovery, nmap OS detection, Wi-Fi info, speed tests and DNS activity, backed by a Django REST API with JWT auth.',
    image: netwatchLogo,
    imageBackground: 'white',
    tech: ['Next.js', 'Django REST', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/kayombo-falcom/Netwatch-frontend',
  },
  {
    id: 2,
    category: 'development',
    title: 'NetBilling',
    description:
      'Wi-Fi hotspot billing platform: internet packages, mobile-money payments, and MikroTik + FreeRADIUS integration for user access control.',
    tech: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis'],
    isPrivate: true,
  },
  {
    id: 3,
    category: 'development',
    title: 'Wajibika Kidigitali',
    description:
      'AI civic assistant demo that explains public budgets, CAG audits and anti-corruption information in Kiswahili and English, over web, WhatsApp, USSD and SMS.',
    image: wajibikaPreview,
    tech: ['HTML', 'JavaScript', 'Civic Tech'],
    demo: 'https://kayombo-falcom.github.io/wajibika-kidigitali-AI-demo/',
    github: 'https://github.com/kayombo-falcom/wajibika-kidigitali-AI-demo',
  },
  {
    id: 4,
    category: 'development',
    title: 'KayCast',
    description:
      'Windows desktop app for live TV from around the world: browse channels by country, with a live player that falls back automatically between streams.',
    image: kaycastLogo,
    imageBackground: 'white',
    tech: ['Flutter', 'Dart', 'media_kit', 'SQLite'],
    github: 'https://github.com/kayombo-falcom/kaycast',
  },
  {
    id: 6,
    category: 'development',
    title: 'KayFlix',
    description:
      'Windows app to search, download and stream free public-domain movies: watch while it downloads, queue several downloads, and inspect any torrent with a built-in risk report.',
    image: kayflixIcon,
    imageBackground: 'white',
    tech: ['Flutter', 'Dart', 'libtorrent', 'media_kit'],
    isPrivate: true,
  },
  {
    id: 5,
    category: 'development',
    title: 'Personal Portfolio',
    description:
      'This portfolio site and blog, with a small admin panel, dark/light theming and smooth animations.',
    image: portfolioPreview,
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    demo: 'https://hirorims.netlify.app',
    github: 'https://github.com/kayombo-falcom/My-dev',
  },
];
