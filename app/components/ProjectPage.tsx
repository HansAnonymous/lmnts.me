import { useState, type ReactNode } from "react";
import { Link } from "@remix-run/react";
import { projects, type Project } from "~/data/projects";
import Terminal, { Prompt } from "./Terminal";

/**
 * A project as a directory: README first, then files that unfold on
 * request (features, challenges, screenshots) instead of everything
 * expanded at once.
 */

function FileReveal({
  name,
  note,
  defaultOpen = false,
  children,
}: {
  name: string;
  note?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <button
        type="button"
        className="term-row"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="term-faint hidden text-[13px] sm:inline">-rw-r--r--</span>
        <span className="term-name">{name}</span>
        {note ? <span className="term-dim text-sm">{note}</span> : null}
        <span className="term-faint ml-auto">{open ? "▾" : "▸"}</span>
      </button>
      {open && (
        <div className="term-reveal mb-3 ml-3 px-4 py-2 text-sm sm:ml-9">
          {children}
        </div>
      )}
    </div>
  );
}

export default function ProjectPage({ project }: { project: Project }) {
  const path = `~/projects/${project.route}`;
  const index = projects.findIndex((p) => p.id === project.id);
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <Terminal path={path}>
      <Prompt path="~/projects" command={`cat ${project.route}/README.md`} />
      <h1 className="term-bright text-xl font-bold">{project.title}</h1>
      <p className="term-dim mt-2 max-w-prose text-sm">
        {project.longDescription}
      </p>

      <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm">
        {project.links.live && (
          <a
            className="term-link"
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
          >
            live →
          </a>
        )}
        {project.links.github && (
          <a
            className="term-link"
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            github →
          </a>
        )}
        {project.links.demo && (
          <a
            className="term-link"
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
          >
            demo →
          </a>
        )}
        <span className="term-amber text-[13px]">
          {project.technologies.join(" · ")}
        </span>
      </div>
      <div className="term-faint mt-1 text-[13px]">
        {project.year} · {project.status.join(" · ")}
      </div>

      <Prompt path={path} command="ls" />
      <FileReveal name="features.md" defaultOpen>
        <ul className="space-y-1">
          {project.features.map((feature) => (
            <li key={feature}>
              <span className="term-faint">- </span>
              {feature}
            </li>
          ))}
        </ul>
      </FileReveal>

      <FileReveal name="challenges.md" note="and how they were solved">
        <ul className="space-y-2">
          {project.challenges.map((challenge, i) => (
            <li key={challenge}>
              <div>{challenge}</div>
              {project.solutions[i] && (
                <div className="term-dim">→ {project.solutions[i]}</div>
              )}
            </li>
          ))}
        </ul>
        {project.solutions.length > project.challenges.length && (
          <ul className="mt-2 space-y-1">
            {project.solutions
              .slice(project.challenges.length)
              .map((solution) => (
                <li key={solution} className="term-dim">
                  → {solution}
                </li>
              ))}
          </ul>
        )}
      </FileReveal>

      {project.screenshots.length > 0 && (
        <FileReveal
          name="screenshots/"
          note={`${project.screenshots.length} files`}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.screenshots.map((shot) => {
              const src = `/projects/${project.route}/${
                shot.filename ||
                `${shot.name.toLowerCase().replace(/\s+/g, "-")}.png`
              }`;
              return (
                <figure key={shot.name}>
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={src}
                      alt={shot.name}
                      loading="lazy"
                      className="w-full rounded border object-cover"
                      style={{ borderColor: "var(--term-border)" }}
                    />
                  </a>
                  <figcaption className="term-dim mt-1 text-[13px]">
                    {shot.name} — {shot.description}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </FileReveal>
      )}

      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <Link className="term-link" to="/projects">
          ← all projects
        </Link>
        {prev && (
          <Link className="term-link" to={`/projects/${prev.route}`}>
            ← {prev.title}
          </Link>
        )}
        {next && (
          <Link className="term-link" to={`/projects/${next.route}`}>
            {next.title} →
          </Link>
        )}
      </div>
    </Terminal>
  );
}
