import type { Project } from '~/data/projects';

interface ProjectTableOfContentsProps {
  project: Project;
  currentPath?: string;
}

export default function ProjectTableOfContents({ project, currentPath = `~/projects/${project.route}` }: ProjectTableOfContentsProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-red-400">guest@lmnts:{currentPath}$</span>
        <span className="text-green-400">ls -la</span>
      </div>
      <div className="border border-green-400/30 p-4 bg-black/50">
        <div className="text-sm font-mono">
          <div className="text-gray-400 mb-2">total {project.screenshots.length > 0 ? 4 : 3}</div>
          <div className="space-y-1">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 hover:bg-green-400/10 p-1 rounded cursor-pointer transition-colors" onClick={() => window.location.href = '/projects'}>
              <div className="grid grid-cols-[80px_140px] gap-2">
                <span className="text-blue-400">drwxr-xr-x</span>
                <span className="text-green-400">📁 ../</span>
              </div>
              <span className="text-gray-400">Back to projects folder</span>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 hover:bg-green-400/10 p-1 rounded cursor-pointer transition-colors" onClick={() => scrollToSection('project-features')}>
              <div className="grid grid-cols-[80px_140px] gap-2">
                <span className="text-blue-400">drwxr-xr-x</span>
                <span className="text-green-400">📁 features/</span>
              </div>
              <span className="text-gray-400">Complete feature list ({project.features.length} items)</span>
            </div>
            {project.screenshots.length > 0 && (
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 hover:bg-green-400/10 p-1 rounded cursor-pointer transition-colors" onClick={() => scrollToSection('project-screenshots')}>
                <div className="grid grid-cols-[80px_140px] gap-2">
                  <span className="text-blue-400">drwxr-xr-x</span>
                  <span className="text-green-400">📁 screenshots/</span>
                </div>
                <span className="text-gray-400">Project screenshots ({project.screenshots.length} images)</span>
              </div>
            )}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 hover:bg-green-400/10 p-1 rounded cursor-pointer transition-colors" onClick={() => scrollToSection('project-challenges')}>
              <div className="grid grid-cols-[80px_140px] gap-2">
                <span className="text-blue-400">-rw-r--r--</span>
                <span className="text-green-400">📄 challenges.md</span>
              </div>
              <span className="text-gray-400">Challenges faced and solutions implemented</span>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 hover:bg-green-400/10 p-1 rounded cursor-pointer transition-colors" onClick={() => scrollToSection('project-details')}>
              <div className="grid grid-cols-[80px_140px] gap-2">
                <span className="text-blue-400">-rw-r--r--</span>
                <span className="text-green-400">📄 README.md</span>
              </div>
              <span className="text-gray-400">Project description and overview</span>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-500">
            Use <span className="text-blue-400">cat [file]</span> or <span className="text-blue-400">ls [directory]</span> to explore
          </div>
        </div>
      </div>
    </div>
  );
} 