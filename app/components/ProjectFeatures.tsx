import type { Project } from '~/data/projects';

interface ProjectFeaturesProps {
  project: Project;
  currentPath?: string;
}

export default function ProjectFeatures({ project, currentPath = `~/projects/${project.route}` }: ProjectFeaturesProps) {
  return (
    <div id="project-features" className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-red-400">guest@lmnts:{currentPath}$</span>
        <span className="text-green-400">ls features/</span>
      </div>
      <div className="border border-green-400/30 p-6 bg-black/50">
        <div className="text-green-400 font-bold mb-4">📂 Features</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3 p-3 border border-green-400/20 bg-black/30">
              <span className="text-blue-400 text-sm">📄</span>
              <span className="text-gray-300 text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 