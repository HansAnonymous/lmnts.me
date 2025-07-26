import { Project, projects } from '~/data/projects';
import TerminalButton from './TerminalButton';

interface ProjectNavigationProps {
  project: Project;
  currentPath?: string;
}

export default function ProjectNavigation({ project, currentPath = `~/projects/${project.route}` }: ProjectNavigationProps) {
  const currentIndex = projects.findIndex(p => p.id === project.id);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <div id="project-navigation" className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-red-400">guest@lmnts:{currentPath}$</span>
        <span className="text-green-400">cd ..</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {prevProject ? (
          <TerminalButton to={`/projects/${prevProject.route}`} variant="green" size="lg" className="h-full">
            <div className="text-left">
              <div className="text-green-400">
                ← Previous Project
              </div>
              <div className="text-xs text-gray-400 mt-1">
                {prevProject.title}
              </div>
            </div>
          </TerminalButton>
        ) : (
          <TerminalButton to="/projects" variant="green" size="lg" className="h-full">
            <div className="text-left">
              <div className="text-green-400">
                ← Return to projects
              </div>
            </div>
          </TerminalButton>
        )}
        
        {nextProject ? (
          <TerminalButton to={`/projects/${nextProject.route}`} variant="blue" size="lg" className="h-full">
            <div className="text-right">
              <div className="text-blue-400">
                Next Project →
              </div>
              <div className="text-xs text-gray-400 mt-1">
                {nextProject.title}
              </div>
            </div>
          </TerminalButton>
        ) : (
          <TerminalButton to="/hans" variant="blue" size="lg" className="h-full">
            <div className="text-right">
              <div className="text-blue-400">
                Back to Hans's portfolio →
              </div>
            </div>
          </TerminalButton>
        )}
      </div>
    </div>
  );
} 