import { MetaFunction } from '@remix-run/react';
import { getProjectByRoute } from '~/data/projects';
import ProjectPage from '~/components/ProjectPage';

export const meta: MetaFunction = () => {
  const project = getProjectByRoute('euterpe');
  return [
    { title: project ? `${project.title} - LMNTS` : "Project - LMNTS" },
    { name: "description", content: project ? project.description : "Project details and information." }
  ];
};

export default function EuterpeProject() {
  const project = getProjectByRoute('euterpe');

  if (!project) {
    return <div>Project not found</div>;
  }

  return <ProjectPage project={project} />;
}
