import type { Project } from '~/data/projects';

interface ProjectDetailsProps {
  project: Project;
  currentPath?: string;
}

export default function ProjectDetails({ project, currentPath = `~/projects/${project.route}` }: ProjectDetailsProps) {
  return (
    <div id="project-details" className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-red-400">guest@lmnts:{currentPath}$</span>
        <span className="text-green-400">cat README.md</span>
      </div>
      <div className="border border-green-400/30 p-6 bg-black/50">
        <div className="text-gray-300 leading-relaxed mb-6">
          {project.longDescription}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Technologies */}
          <div>
            <div className="text-green-400 font-bold mb-3">🛠️ Technologies Used</div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1 bg-blue-400/10 border border-blue-400/30 text-blue-400 text-sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div>
            <div className="text-green-400 font-bold mb-3">✨ Key Features</div>
            <ul className="space-y-1 text-sm text-gray-300">
              {project.features.slice(0, 5).map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 