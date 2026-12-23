import { Link, MetaFunction } from '@remix-run/react';
import { projects } from '~/data/projects';
import ProjectCard from '~/components/ProjectCard';
import TerminalButton from '~/components/TerminalButton';
import TableOfContents from '~/components/TableOfContents';

export const meta: MetaFunction = () => {
  return [
    { title: "Home - LMNTS" },
    { name: "description", content: "LMNTS - Making the world a better place. Explore portfolios and projects." }
  ];
};

export default function Index() {
  // Use the first 3 projects from the shared data
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">
      {/* ASCII Art Header */}
      <div className="p-8 border-b border-green-400/30">
        <div className="max-w-6xl mx-auto">
          <pre className="text-xs sm:text-sm overflow-x-auto">
{`
██╗     ███╗   ███╗███╗   ██╗████████╗███████╗
██║     ████╗ ████║████╗  ██║╚══██╔══╝██╔════╝
██║     ██╔████╔██║██╔██╗ ██║   ██║   ███████╗
██║     ██║╚██╔╝██║██║╚██╗██║   ██║   ╚════██║
███████╗██║ ╚═╝ ██║██║ ╚████║   ██║   ███████║
╚══════╝╚═╝     ╚═╝╚═╝  ╚═══╝   ╚═╝   ╚══════╝
`}
          </pre>
        </div>
      </div>

      {/* Terminal-style Navigation */}
      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
              <span className="text-red-400">guest@lmnts:~/portfolio/hans$</span>
              <span className="text-green-400">ls -la</span>
            </div>
            <TableOfContents
              items={[
                {
                  permissions: "drwxr-xr-x",
                  icon: "📁",
                  name: "hans/",
                  description: "See my portfolio",
                  href: "/hans"
                },
                {
                  permissions: "drwxr-xr-x",
                  icon: "📁",
                  name: "projects/",
                  description: `Featured projects and work (${projects.length} items)`,
                  onClick: () => document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth' })
                },
                {
                  permissions: "-rw-r--r--",
                  icon: "📄",
                  name: "about.txt",
                  description: "Personal information and contact details",
                  onClick: () => document.getElementById('profile-section')?.scrollIntoView({ behavior: 'smooth' })
                }
              ]}
            />
          </div>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-red-400">guest@lmnts:~$</span>
            <span>→</span>
          </div>

          <div className="mb-8">
            <div className="text-sm">
              <div className="mb-2">Available commands:</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                <div><span className="text-blue-400">ls [dir]</span> - list files in directory</div>
                <div><span className="text-blue-400">cd hans</span> - view my portfolio</div>
                <div><span className="text-blue-400">cat about.txt</span> - read about</div>
              </div>
            </div>
          </div>

          {/* Projects Section */}
          <div className="mb-12" id="projects-section">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-red-400">guest@lmnts:~$</span>
              <span className="text-green-400">ls -la projects/</span>
            </div>
            <div className="space-y-4 mb-6">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} variant="compact" />
              ))}
            </div>

            <div className="flex items-center gap-2 mb-6">
              <span className="text-red-400">$</span>
              <span className="text-green-400">cd projects</span>
            </div>

            <TerminalButton to="/projects" variant="blue" size="lg" className="mt-4">
                <div className="flex items-center gap-4 p-2">
                  <span className="text-blue-400">📁</span>
                  <div>
                    <div className="text-blue-400 font-bold">View All Projects</div>
                    <div className="text-gray-400 text-sm">Browse complete project portfolio with filtering and sorting</div>
                  </div>
                </div>
              </TerminalButton>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-red-400">guest@lmnts:~/portfolio/hans$</span>
              <span className="text-green-400">ls -la</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TerminalButton to="/hans" variant="green" size="lg" className="bg-black/50">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-red-400">$</span>
                  <span className="text-green-400">cd hans</span>
                </div>
                <div className="text-sm text-gray-300">
                  Navigate to Hans's personal portfolio
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  → View bio, skills, and detailed projects
                </div>
              </TerminalButton>

              <TerminalButton variant="green" size="lg" className="bg-black/50" disabled>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-red-400">$</span>
                  <span className="text-green-400">cat about.txt</span>
                </div>
                <div className="text-sm text-gray-300">
                  Home website of Hans
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  Built with Remix, PrimeReact, and Tailwind CSS
                </div>
              </TerminalButton>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-red-400">guest@lmnts:~$</span>
            <span className="animate-pulse">█</span>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-green-400/30">
            <div className="text-center text-xs text-gray-500">
              <div className="mb-2">
                Terminal session active • Type <span className="text-blue-400">help</span> for commands
              </div>
              <div className="flex justify-center gap-4">
                <span>© {new Date().getFullYear()} LMNTS</span>
                <span>•</span>
                <span>Made with ❤️</span>
                <span>•</span>
                <Link to="/credits">
                  <span className="text-blue-400 hover:underline">and credits 💝</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
