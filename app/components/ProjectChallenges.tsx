import type { Project } from '~/data/projects';

interface ProjectChallengesProps {
  project: Project;
  currentPath?: string;
}

export default function ProjectChallenges({ project, currentPath = `~/projects/${project.route}` }: ProjectChallengesProps) {
  return (
    <div id="project-challenges" className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-red-400">guest@lmnts:{currentPath}$</span>
        <span className="text-green-400">cat challenges.md</span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Challenges */}
        <div className="border border-red-400/30 p-6 bg-black/50">
          <div className="text-red-400 font-bold mb-4">⚠️ Challenges Faced</div>
          <ul className="space-y-2 text-sm text-gray-300">
            {project.challenges.map((challenge, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-red-400 mt-1">•</span>
                <span>{challenge}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Solutions */}
        <div className="border border-green-400/30 p-6 bg-black/50">
          <div className="text-green-400 font-bold mb-4">✅ Solutions Implemented</div>
          <ul className="space-y-2 text-sm text-gray-300">
            {project.solutions.map((solution, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-green-400 mt-1">•</span>
                <span>{solution}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
} 