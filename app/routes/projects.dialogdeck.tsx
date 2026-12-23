import { MetaFunction } from '@remix-run/react';
import { getProjectByRoute } from '~/data/projects';
import ProjectPage from '~/components/ProjectPage';

export const meta: MetaFunction = () => {
  const project = getProjectByRoute('dialogdeck');
  return [
    { title: project ? `${project.title} - LMNTS` : "Project - LMNTS" },
    { name: "description", content: project ? project.description : "Project details and information." }
  ];
};

export default function DialogDeckProject() {
  const project = getProjectByRoute('dialogdeck');

  if (!project) {
    return <div>Project not found</div>;
  }

  return <ProjectPage project={project} />;
}
