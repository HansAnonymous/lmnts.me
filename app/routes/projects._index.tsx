import type { MetaFunction } from "@remix-run/react";
import { projects } from "~/data/projects";
import Terminal, { Prompt } from "~/components/Terminal";
import ProjectListing from "~/components/ProjectListing";

export const meta: MetaFunction = () => {
  return [
    { title: "Projects - LMNTS" },
    {
      name: "description",
      content: "Projects built under LMNTS by Hans Husurianto.",
    },
  ];
};

export default function ProjectsPage() {
  return (
    <Terminal path="~/projects">
      <h1 className="sr-only">Projects</h1>
      <Prompt path="~/projects" command="ls -la" />
      <ProjectListing projects={projects} defaultOpenRoute={projects[0]?.route} />
    </Terminal>
  );
}
