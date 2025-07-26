import type { Project } from '~/data/projects';
import { Image } from 'primereact/image';

interface ProjectScreenshotsProps {
  project: Project;
  currentPath?: string;
}

export default function ProjectScreenshots({ project, currentPath = `~/projects/${project.route}` }: ProjectScreenshotsProps) {
  return (
    <div id="project-screenshots" className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-red-400">guest@lmnts:{currentPath}$</span>
        <span className="text-green-400">ls screenshots/</span>
      </div>
      <div className="border border-green-400/30 p-6 bg-black/50">
        <div className="text-green-400 font-bold mb-4">📸 Screenshots</div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.screenshots.map((screenshot, index) => {
            const imagePath = `/projects/${project.route}/${screenshot.filename || `${screenshot.name.toLowerCase().replace(/\s+/g, '-')}.png`}`;
            
            return (
              <div key={index} className="border border-green-400/20 p-4 bg-black/30">
                <div className="text-blue-400 text-sm mb-2">📷 {screenshot.name}</div>
                <div className="text-gray-400 text-xs mb-3">{screenshot.description}</div>
                <div className="w-full h-32 bg-gray-800 border border-gray-700 overflow-hidden">
                  <Image
                    src={imagePath}
                    alt={screenshot.name}
                    width="100%"
                    height="100%"
                    preview
                    imageClassName="w-full h-full object-cover"
                    className="w-full h-full"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const placeholder = target.parentElement?.querySelector('.p-image-placeholder') as HTMLElement;
                      if (placeholder) {
                        placeholder.style.display = 'flex';
                        placeholder.innerHTML = '<div class="w-full h-full flex items-center justify-center text-gray-500 text-xs">[Screenshot Placeholder]</div>';
                      }
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
} 