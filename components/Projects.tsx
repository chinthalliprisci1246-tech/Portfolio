import Link from "next/link";
import { projects } from "@/lib/data";
import type { Project } from "@/types";

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group flex flex-col p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors bg-white dark:bg-neutral-900">

      {/* Title + Links */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="font-playfair text-xl font-bold text-neutral-900 dark:text-white">
          {project.title}
        </h3>
        <div className="flex items-center gap-3 shrink-0">
          {project.live && (
            <Link
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
              aria-label={`${project.title} live demo`}
            >
              Live ↗
            </Link>
          )}
          <Link
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
            aria-label={`${project.title} GitHub`}
          >
            GitHub ↗
          </Link>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed flex-1 mb-5">
        {project.description}
      </p>

      {/* Stack Pills */}
      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 text-xs font-medium rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  return (
    <section id="projects" className="py-24 border-t border-neutral-100 dark:border-neutral-800">
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <p className="text-sm font-medium text-neutral-400 tracking-widest uppercase mb-4">
          Projects
        </p>
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white leading-tight">
            Things Ive built
          </h2>
          <Link
            href="https://github.com/chinthalliprisci1246-tech"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors hidden sm:block"
          >
            All projects ↗
          </Link>
        </div>

        {/* Featured Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Mobile all-projects link */}
        <div className="mt-8 sm:hidden">
          <Link
            href="https://github.com/chinthalliprisci1246-tech"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            All projects ↗
          </Link>
        </div>

      </div>
    </section>
  );
}