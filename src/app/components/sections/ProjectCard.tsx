import { ExternalLink, Lock } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { isDevProject, getProjectTags, type DevProject, type DesignProject } from '../../data/projects';
import { toneClasses } from '../../lib/tone';
import { Badge } from '../ui/badge';

/** Cover image for a project, or a branded placeholder tile when there is no image. */
export function ProjectImage({
  image,
  title,
  imageBackground,
}: {
  image?: string;
  title: string;
  imageBackground?: 'white';
}) {
  const isWhiteBackground = imageBackground === 'white';

  if (!image) {
    const initials = title
      .split(/\s+/)
      .map((word) => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return (
      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-primary/25 via-secondary/15 to-accent/25">
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 transition-transform duration-500 group-hover:scale-110">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-background/80 text-2xl font-semibold text-primary shadow-lg">
            {initials}
          </span>
          <span className="text-sm font-medium tracking-wide text-foreground/80">{title}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative aspect-video overflow-hidden ${isWhiteBackground ? 'bg-white' : 'bg-muted'}`}>
      {!isWhiteBackground && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
        />
      )}
      <img
        src={image}
        alt={title}
        className={`relative h-full w-full object-contain transition-transform duration-500 group-hover:scale-110 ${
          isWhiteBackground ? 'p-10' : ''
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
}

const linkClass =
  'inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-primary';

export function ProjectCard({ project }: { project: DevProject | DesignProject }) {
  const isDev = isDevProject(project);
  const isExternal = (href: string) => href.startsWith('http');

  return (
    <div className="project-card group">
      <ProjectImage image={project.image} title={project.title} imageBackground={project.imageBackground} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-2xl">{project.title}</h3>
          {isDev && project.isPrivate && (
            <span className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
              <Lock className="h-3 w-3" />
              Private
            </span>
          )}
        </div>
        <p className="mt-3 mb-5 text-sm leading-7 text-muted-foreground">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {getProjectTags(project).map((item) => (
            <Badge
              key={item}
              variant="outline"
              className={`rounded-full border-transparent text-xs ${isDev ? toneClasses.primary : toneClasses.accent}`}
            >
              {item}
            </Badge>
          ))}
        </div>

        {isDev && (project.github || project.demo) && (
          <div className="mt-auto flex flex-wrap gap-5 pt-6">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className={linkClass}>
                <SiGithub className="h-4 w-4" />
                Code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target={isExternal(project.demo) ? '_blank' : undefined}
                rel={isExternal(project.demo) ? 'noreferrer' : undefined}
                className={linkClass}
              >
                <ExternalLink className="h-4 w-4" />
                Live demo
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
