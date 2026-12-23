import { Link } from '@remix-run/react';
import type { Project } from '~/data/projects';
import TerminalButton from './TerminalButton';

interface ProjectCardProps {
  project: Project;
  variant?: 'compact' | 'detailed';
}

export default function ProjectCard({ project, variant = 'compact' }: ProjectCardProps) {
  if (variant === 'compact') {
    return (
      <div className="border border-green-400/30 p-4 bg-black/50 hover:bg-black/70 transition-colors">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="text-yellow-400">📁</span>
                <span className="text-green-400 font-bold">{project.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-sm">{project.year}</span>
                <div className="flex flex-wrap gap-1">
                  {project.status.map((status, index) => (
                    <span 
                      key={index}
                      className="text-xs px-2 py-1 bg-green-400/20 border border-green-400/30"
                    >
                      {status}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="sm:ml-8 text-gray-300 text-sm mb-3">
              {project.description}
            </div>
            <div className="sm:ml-8 flex flex-wrap gap-2">
              {project.technologies.slice(0, 4).map((tech) => (
                <span 
                  key={tech}
                  className="px-2 py-1 bg-blue-400/10 border border-blue-400/30 text-blue-400 text-xs"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 4 && (
                <span className="px-2 py-1 bg-gray-400/10 border border-gray-400/30 text-gray-400 text-xs">
                  +{project.technologies.length - 4} more
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-row lg:flex-col sm:ml-8 lg:ml-0 self-start gap-2">
            <TerminalButton to={`/projects/${project.route}`} variant='green' size='sm'>
              📄 View Details
            </TerminalButton>
            {project.links.github && (
              <TerminalButton to={project.links.github} variant='blue' size='sm'>
                <div className="text-blue-400">
                  🐙 GitHub
                </div>
              </TerminalButton>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Detailed variant for when more space is available
  return (
    <div className="border border-green-400/30 p-6 bg-black/50 hover:bg-black/70 transition-colors">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-3">
            <span className="text-yellow-400 text-xl">📁</span>
            <span className="text-green-400 font-bold text-lg">{project.title}</span>
            <span className="text-gray-400 text-sm">{project.year}</span>
            <div className="flex flex-wrap gap-1">
              {project.status.map((status, index) => (
                <span 
                  key={index}
                  className="text-xs px-2 py-1 bg-green-400/20 border border-green-400/30"
                >
                  {status}
                </span>
              ))}
            </div>
          </div>
          <div className="ml-8 text-gray-300 text-sm mb-4">
            {project.description}
          </div>
          <div className="ml-8 mb-4">
            <div className="text-green-400 font-bold mb-2 text-sm">🛠️ Technologies</div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span 
                  key={tech}
                  className="px-2 py-1 bg-blue-400/10 border border-blue-400/30 text-blue-400 text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="ml-8">
            <div className="text-green-400 font-bold mb-2 text-sm">✨ Key Features</div>
            <ul className="space-y-1 text-xs text-gray-300">
              {project.features.slice(0, 3).map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  <span>{feature}</span>
                </li>
              ))}
              {project.features.length > 3 && (
                <li className="text-gray-400 text-xs">
                  ... and {project.features.length - 3} more features
                </li>
              )}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <TerminalButton to={`/projects/${project.route}`} variant='green' size='sm'>
            <div className="text-green-400">
              📄 View Full Details
            </div>
          </TerminalButton>
          {project.links.live && (
            <TerminalButton to={project.links.live} variant='blue' size='sm'>
              <div className="text-blue-400">
                🌐 Live Demo
              </div>
            </TerminalButton>
          )}
          {project.links.github && (
            <TerminalButton to={project.links.github} variant='blue' size='sm'>
              <div className="text-gray-400">
                🐙 GitHub
              </div>
            </TerminalButton>
          )}
        </div>
      </div>
    </div>
  );
} 