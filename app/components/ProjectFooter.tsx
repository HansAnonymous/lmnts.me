import type { Project } from '~/data/projects';

interface ProjectFooterProps {
  project: Project;
}

export default function ProjectFooter({ project }: ProjectFooterProps) {
  return (
    <div className="pt-8 border-t border-green-400/30">
      <div className="text-center text-xs text-gray-500">
        <div className="mb-2">
          Project: {project.title} • Status: {project.status.join(' • ')}
          <br />
          Terminal session active • Type <span className="text-blue-400">help</span> for commands
        </div>
        <div className="flex justify-center gap-4">
          <span>© {new Date().getFullYear()} LMNTS</span>
          <span>•</span>
          <span>Trying to make the world a better place</span>
        </div>
      </div>
    </div>
  );
} 