import { useState } from "react";
import { Link } from "@remix-run/react";
import type { Project } from "~/data/projects";

/**
 * Projects as an `ls` listing. Each row unfolds in place with the short
 * pitch and links, so the page stays quiet until a visitor asks for more.
 */

// Short listing descriptions, in the spirit of `ls` comments.
const SHORT: Record<string, string> = {
  euterpe: "web rhythm game platform",
  "brain-space": "local-first notes canvas",
  dialogdeck: "Minecraft dialog plugin",
  sotfc: "Minecraft minigame championship",
  portfolio: "this site",
};

function liveLabel(project: Project): string {
  if (!project.links.live) return "";
  try {
    return `${new URL(project.links.live).hostname} →`;
  } catch {
    return "live →";
  }
}

export default function ProjectListing({
  projects,
  defaultOpenRoute,
}: {
  projects: Project[];
  defaultOpenRoute?: string;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>(
    defaultOpenRoute ? { [defaultOpenRoute]: true } : {}
  );

  return (
    <div>
      {projects.map((project) => {
        const isOpen = !!open[project.route];
        return (
          <div key={project.id}>
            <button
              type="button"
              className="term-row"
              aria-expanded={isOpen}
              onClick={() =>
                setOpen((prev) => ({
                  ...prev,
                  [project.route]: !prev[project.route],
                }))
              }
            >
              <span className="term-faint hidden text-[13px] sm:inline">
                -rwxr-xr-x
              </span>
              <span className="term-name whitespace-nowrap">
                ./{project.route}
              </span>
              <span className="term-dim text-sm">
                {SHORT[project.route] ?? project.description}
              </span>
              <span className="term-faint ml-auto">{isOpen ? "▾" : "▸"}</span>
            </button>

            {isOpen && (
              <div className="term-reveal mb-3 ml-3 px-4 py-2 text-sm sm:ml-9">
                <p>
                  <span className="term-bright">{project.title}</span>
                  <span className="term-dim"> — {project.description}</span>
                </p>
                <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  {project.links.live && (
                    <a
                      className="term-link"
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {liveLabel(project)}
                    </a>
                  )}
                  <Link className="term-link" to={`/projects/${project.route}`}>
                    details →
                  </Link>
                  <span className="term-amber text-[13px]">
                    {project.technologies.slice(0, 3).join(" · ")}
                  </span>
                  <span className="term-faint text-[13px]">{project.year}</span>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
