import { LiaGithub, LiaGlobeSolid, LiaExternalLinkAltSolid } from "react-icons/lia";
import type { Project } from '~/data/projects';
import TerminalButton from './TerminalButton';

interface ProjectHeaderProps {
  project: Project;
  currentPath?: string;
}

export default function ProjectHeader({ project, currentPath = `~/projects/${project.route}` }: ProjectHeaderProps) {
  return (
    <>
      <div className="p-8 border-b border-green-400/30">
        <div className="max-w-6xl mx-auto">
          <pre className="text-xs sm:text-sm overflow-x-auto">
            {project.asciiArt}
          </pre>
        </div>
      </div>

      <div className="pt-8 px-8">
        <div className="max-w-6xl mx-auto">
          {/* Project Header */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-red-400">guest@lmnts:{currentPath}$</span>
              <span className="animate-pulse">█</span>
            </div>
            <div className="border border-green-400/30 p-6 bg-black/50">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="text-2xl font-bold text-green-400 mb-2">
                    📁 {project.title}
                  </div>
                  <div className="text-yellow-400 mb-2">
                    {project.year} • {project.status.join(' • ')}
                  </div>
                  <div className="text-gray-300 text-sm">
                    {project.description}
                  </div>
                </div>
                <div className="flex flex-col gap-2 self-start">
                  {project.links.live && (
                    <TerminalButton href={project.links.live} variant="green" size="md">
                      <div className="flex items-center gap-2">
                        <LiaGlobeSolid size={16} />
                        Live Site
                      </div>
                    </TerminalButton>
                  )}
                  {project.links.github && (
                    <TerminalButton href={project.links.github} variant="blue" size="md">
                      <div className="flex items-center gap-2">
                        <LiaGithub size={16} />
                        GitHub
                      </div>
                    </TerminalButton>
                  )}
                  {project.links.demo && (
                    <TerminalButton href={project.links.demo} variant="yellow" size="md">
                      <div className="flex items-center gap-2">
                        <LiaExternalLinkAltSolid size={16} />
                        Demo
                      </div>
                    </TerminalButton>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
} 