import { Link, MetaFunction } from '@remix-run/react';
import { useState } from 'react';
import { projects } from '~/data/projects';
import ProjectCard from '~/components/ProjectCard';
import TerminalButton from '~/components/TerminalButton';

export const meta: MetaFunction = () => {
  return [
    { title: "Projects - LMNTS" },
    { name: "description", content: "Browse all projects with filtering and sorting options. View detailed project information, technologies used, and project status." }
  ];
};

export default function ProjectsPage() {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('year');

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true;
    if (filter === 'live') return project.status.some(s => s.includes('LIVE'));
    if (filter === 'dev') return project.status.some(s => s.includes('DEV') || s.includes('DEVELOPMENT'));
    if (filter === 'complete') return project.status.some(s => s.includes('COMPLETE'));
    if (filter === 'archive') return project.status.some(s => s.includes('ARCHIVE'));
    return true;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case 'year':
        return parseInt(b.year) - parseInt(a.year);
      case 'name':
        return a.title.localeCompare(b.title);
      case 'status':
        return a.status[0].localeCompare(b.status[0]);
      default:
        return 0;
    }
  });

  const statusCounts = {
    all: projects.length,
    live: projects.filter(p => p.status.some(s => s.includes('LIVE'))).length,
    dev: projects.filter(p => p.status.some(s => s.includes('DEV') || s.includes('DEVELOPMENT'))).length,
    complete: projects.filter(p => p.status.some(s => s.includes('COMPLETE'))).length,
  };

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">
      <div className="p-8 border-b border-green-400/30">
        <div className="max-w-6xl mx-auto">
          <pre className="text-xs sm:text-sm overflow-x-auto">
{`
██████╗ ██████╗  ██████╗      ██╗███████╗ ██████╗████████╗███████╗
██╔══██╗██╔══██╗██╔═══██╗     ██║██╔════╝██╔════╝╚══██╔══╝██╔════╝
██████╔╝██████╔╝██║   ██║     ██║█████╗  ██║        ██║   ███████╗
██╔═══╝ ██╔══██╗██║   ██║██   ██║██╔══╝  ██║        ██║   ╚════██║
██║     ██║  ██║╚██████╔╝╚█████╔╝███████╗╚██████╗   ██║   ███████║
╚═╝     ╚═╝  ╚═╝ ╚═════╝  ╚════╝ ╚══════╝ ╚═════╝   ╚═╝   ╚══════╝
`}
          </pre>
        </div>
      </div>

      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-red-400">guest@lmnts:~/projects$</span>
              <span className="animate-pulse">█</span>
            </div>
            <div className="border border-green-400/30 p-6 bg-black/50">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <div className="text-2xl font-bold text-green-400 mb-2">
                    📁 Projects Directory
                  </div>
                  <div className="text-yellow-400 mb-2">
                    {projects.length} Total Projects
                  </div>
                  <div className="text-gray-300 text-sm">
                    Explore my portfolio of web applications, tools, and experiments
                  </div>
                </div>
                <div className="flex gap-2 self-start">
                  <TerminalButton to="/hans" variant='blue' size='md'>
                    <div className="flex items-center gap-2 p-2">
                      <span className="text-blue-400">←</span>
                      <div>
                        <div className="text-blue-400 font-bold">Back to Portfolio</div>
                      </div>
                    </div>
                  </TerminalButton>
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Sorting */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-red-400">guest@lmnts:~/projects$</span>
              <span className="text-green-400">./filter.sh</span>
            </div>
            <div className="border border-green-400/30 p-4 bg-black/50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Status Filter */}
                <div>
                  <div className="text-green-400 font-bold mb-3">🔍 Filter by Status</div>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(statusCounts).map(([key, count]) => (
                      <TerminalButton key={key} onClick={() => setFilter(key)} variant={filter === key ? 'blue' : 'green'} disabled={filter === key}>
                        <span>{key.charAt(0).toUpperCase() + key.slice(1)} ({count})</span>
                      </TerminalButton>
                    ))}
                  </div>
                </div>

                {/* Sort Options */}
                <div>
                  <div className="text-green-400 font-bold mb-3">📊 Sort by</div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { key: 'year', label: 'Year (Newest)' },
                      { key: 'name', label: 'Name (A-Z)' },
                      { key: 'status', label: 'Status' }
                    ].map((option) => (
                      <TerminalButton key={option.key} onClick={() => setSortBy(option.key)} variant={sortBy === option.key ? 'blue' : 'green'} disabled={sortBy === option.key}>
                        <span>{option.label}</span>
                      </TerminalButton>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Projects List */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-red-400">guest@lmnts:~/projects$</span>
              <span className="text-green-400">ls -la</span>
            </div>
            <div className="space-y-4">
              {sortedProjects.length > 0 ? (
                sortedProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} variant="detailed" />
                ))
              ) : (
                <div className="border border-green-400/30 p-8 bg-black/50 text-center">
                  <div className="text-gray-400 mb-2">No projects found matching the current filter.</div>
                  <button
                    onClick={() => setFilter('all')}
                    className="px-4 py-2 border border-green-400/30 text-green-400 text-sm hover:bg-green-400/10 transition-colors"
                  >
                    Show All Projects
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Project Statistics */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-red-400">guest@lmnts:~/projects$</span>
              <span className="text-green-400">cat stats.txt</span>
            </div>
            <div className="border border-green-400/30 p-6 bg-black/50">
              <div className="text-green-400 font-bold mb-4">📈 Project Statistics</div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">{projects.length}</div>
                  <div className="text-xs text-gray-400">Total Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">
                    {projects.filter(p => p.status.some(s => s.includes('LIVE'))).length}
                  </div>
                  <div className="text-xs text-gray-400">Live Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">
                    {projects.filter(p => p.status.some(s => s.includes('DEV') || s.includes('DEVELOPMENT'))).length}
                  </div>
                  <div className="text-xs text-gray-400">In Development</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">
                    {projects.filter(p => p.status.some(s => s.includes('COMPLETE'))).length}
                  </div>
                  <div className="text-xs text-gray-400">Completed</div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-red-400">guest@lmnts:~/projects$</span>
              <span className="text-green-400">cd ..</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TerminalButton to="/" variant='green' size='lg'>
                <div className="text-green-400">
                  ← Back to Home
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Return to the main directory
                </div>
              </TerminalButton>
              <TerminalButton to="/hans" variant='blue' size='lg'>
                <div className="text-blue-400">
                  View Portfolio →
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Hans's complete portfolio
                </div>
              </TerminalButton>
            </div>
          </div>

          {/* Footer */}
          <div className="pt-8 border-t border-green-400/30">
            <div className="text-center text-xs text-gray-500">
              <div className="mb-2">
                Projects Directory • {sortedProjects.length} of {projects.length} projects shown
              </div>
              <div className="flex justify-center gap-4">
                <span>© {new Date().getFullYear()} LMNTS</span>
                <span>•</span>
                <span>Trying to make the world a better place</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 