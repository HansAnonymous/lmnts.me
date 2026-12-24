import type { MetaFunction } from "@remix-run/react";
import { Link } from "@remix-run/react";
import { projects } from "~/data/projects";
import Terminal, { Prompt } from "~/components/Terminal";
import ProjectListing from "~/components/ProjectListing";

export const meta: MetaFunction = () => {
  return [
    { title: "LMNTS" },
    {
      name: "description",
      content:
        "LMNTS: software, games, and tools by Hans Husurianto. Trying to make the world a better place.",
    },
  ];
};

const BANNER = `██╗     ███╗   ███╗███╗   ██╗████████╗███████╗
██║     ████╗ ████║████╗  ██║╚══██╔══╝██╔════╝
██║     ██╔████╔██║██╔██╗ ██║   ██║   ███████╗
██║     ██║╚██╔╝██║██║╚██╗██║   ██║   ╚════██║
███████╗██║ ╚═╝ ██║██║ ╚████║   ██║   ███████║
╚══════╝╚═╝     ╚═╝╚═╝  ╚═══╝   ╚═╝   ╚══════╝`;

export default function Index() {
  const featured = projects.slice(0, 3);

  return (
    <Terminal path="~">
      <h1 className="sr-only">LMNTS</h1>
      <pre aria-hidden="true" className="term-ascii mt-5 text-[7px] sm:text-[10px]">
        {BANNER}
      </pre>
      <p className="mt-3">
        <span className="term-bright">LMNTS</span>{" "}
        <span className="term-dim">
          — software, games, and tools by Hans Husurianto.
        </span>
      </p>

      <Prompt path="~" command="ls projects/" />
      <ProjectListing projects={featured} defaultOpenRoute={featured[0]?.route} />

      <Link to="/projects" className="term-row">
        <span className="term-faint hidden text-[13px] sm:inline">drwxr-xr-x</span>
        <span className="term-name">projects/</span>
        <span className="term-dim text-sm">all of them</span>
        <span className="term-faint ml-auto">→</span>
      </Link>
      <Link to="/hans" className="term-row">
        <span className="term-faint hidden text-[13px] sm:inline">drwxr-xr-x</span>
        <span className="term-name">hans/</span>
        <span className="term-dim text-sm">about, skills, contact</span>
        <span className="term-faint ml-auto">→</span>
      </Link>
    </Terminal>
  );
}
