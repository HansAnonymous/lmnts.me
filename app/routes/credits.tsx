import { Link, MetaFunction } from '@remix-run/react';
import { LiaGithub, LiaLinkedin, LiaYoutube, LiaTwitter, LiaInstagram, LiaDiscord, LiaSteam, LiaGlobeSolid, LiaPatreon, LiaPaypal } from "react-icons/lia";
import { SiKofi } from "react-icons/si";
import { TbMailFilled } from "react-icons/tb";
import TerminalButton from '~/components/TerminalButton';

export const meta: MetaFunction = () => {
  return [
    { title: "Credits & Acknowledgments - LMNTS" },
    { name: "description", content: "Credits and acknowledgments for the technologies, libraries, and resources used in this portfolio. Special thanks to the open-source community." }
  ];
};

export default function CreditsPage() {
  // Credits information
  const credits = {
    title: "Credits & Acknowledgments",
    description: `A special shoutout to everyone and everything that has led to this very moment. Imagine those odds...`,
    sections: [
      {
        category: "Frontend Framework",
        items: [
          { name: "Remix", description: "Full-stack web framework", url: "https://remix.run", license: "MIT" },
          { name: "React", description: "JavaScript library for building user interfaces", url: "https://react.dev", license: "MIT" },
          { name: "TypeScript", description: "Typed JavaScript at scale", url: "https://www.typescriptlang.org", license: "Apache 2.0" }
        ]
      },
      {
        category: "Styling & UI",
        items: [
          { name: "Tailwind CSS", description: "Utility-first CSS framework", url: "https://tailwindcss.com", license: "MIT" },
          { name: "PrimeReact", description: "React UI component library", url: "https://primereact.org", license: "MIT" },
          { name: "React Icons", description: "Popular icon library for React", url: "https://react-icons.github.io/react-icons", license: "MIT" }
        ]
      },
      {
        category: "Development Tools",
        items: [
          { name: "Vite", description: "Next generation frontend tooling", url: "https://vitejs.dev", license: "MIT" },
          { name: "PostCSS", description: "CSS transformation tool", url: "https://postcss.org", license: "MIT" },
          { name: "ESLint", description: "JavaScript linting utility", url: "https://eslint.org", license: "MIT" }
        ]
      },
      {
        category: "Icons & Graphics",
        items: [
          { name: "Icons8 Line Awesome", description: "Swap Font Awesome for modern line icons in one line of code.", url: "https://icons8.com/line-awesome", license: "MIT" },
          { name: "Simple Icons", description: "SVG icons for popular brands", url: "https://simpleicons.org", license: "CC0 1.0" },
          { name: "Tabler Icons", description: "Free and open source icons designed to make your website or app attractive, visually consistent and simply beautiful.", url: "https://tabler.io/icons", license: "MIT" }
        ]
      },
      {
        category: "Fonts",
        items: [
          { name: "JetBrains Mono", description: "Developer-friendly monospace font", url: "https://www.jetbrains.com/lp/mono", license: "SIL Open Font License" },
          { name: "Inter", description: "Variable font for modern web", url: "https://rsms.me/inter", license: "SIL Open Font License" }
        ]
      },
      {
        category: "Inspiration & Resources",
        items: [
          { name: "Terminal Design Patterns", description: "Inspired by classic terminal interfaces", url: "#", license: "Design inspiration" },
          { name: "ASCII Art Generator", description: "Generating ASCII Art!", url: "https://patorjk.com/software/taag/#p=display&f=ANSI%20Shadow", license: "Creative inspiration" }
        ]
      }
    ],
    specialThanks: [
      "Everyone who has ever contributed to the progression of technology and the internet that has led to this point",
      "All the beautiful people who have ever been a part of my life",
      "The open-source community for building amazing tools",
      "Remix team for the incredible framework",
      "Tailwind CSS team for the utility-first approach",
      "All contributors to the libraries used in this project",
      "The developer community for inspiration and support"
    ]
  };

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">
      {/* ASCII Art Header */}
      <div className="p-8 border-b border-green-400/30">
        <div className="max-w-6xl mx-auto">
          <pre className="text-xs sm:text-sm overflow-x-auto">
{`
 ██████╗██████╗ ███████╗██████╗ ██╗████████╗███████╗
██╔════╝██╔══██╗██╔════╝██╔══██╗██║╚══██╔══╝██╔════╝
██║     ██████╔╝█████╗  ██║  ██║██║   ██║   ███████╗
██║     ██╔══██╗██╔══╝  ██║  ██║██║   ██║   ╚════██║
╚██████╗██║  ██║███████╗██████╔╝██║   ██║   ███████║
 ╚═════╝╚═╝  ╚═╝╚══════╝╚═════╝ ╚═╝   ╚═╝   ╚══════╝
`}
          </pre>
        </div>
      </div>

      {/* Terminal Interface */}
      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Message */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-red-400">guest@lmnts:~/credits$</span>
              <span className="animate-pulse">█</span>
            </div>
            <div className="border border-green-400/30 p-4 bg-black/50">
              <div className="text-sm">
                <div className="text-yellow-400 mb-2">{credits.title}</div>
                <div className="text-gray-300">
                  {credits.description}
                </div>
              </div>
            </div>
          </div>

          {/* Credits Sections */}
          <div className="space-y-8">
            {credits.sections.map((section, sectionIndex) => (
              <div key={section.category} className="border border-green-400/30 p-6 bg-black/50">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 mb-4">
                  <span className="text-red-400">guest@lmnts:~/credits$</span>
                  <span className="text-green-400">cat {section.category.toLowerCase().replace(/\s+/g, '-')}.txt</span>
                </div>
                
                <div className="mb-4">
                  <div className="text-lg text-green-400 font-bold mb-2">
                    📁 {section.category}
                  </div>
                </div>

                <div className="space-y-3">
                  {section.items.map((item, itemIndex) => (
                    <div key={item.name} className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 p-3 border border-green-400/20 bg-black/30 hover:bg-black/50 transition-colors">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-blue-400">📄</span>
                          {item.url && item.url !== "#" ? (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-green-400 hover:text-blue-400 hover:underline transition-colors font-bold"
                            >
                              {item.name}
                            </a>
                          ) : (
                            <span className="text-green-400 font-bold">{item.name}</span>
                          )}
                          <span className="text-xs px-2 py-1 bg-blue-400/10 border border-blue-400/30 text-blue-400">
                            {item.license}
                          </span>
                        </div>
                        <div className="ml-8 text-gray-300 text-sm">
                          {item.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Special Thanks Section */}
          <div className="mt-12 border border-green-400/30 p-6 bg-black/50">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-red-400">guest@lmnts:~/credits$</span>
              <span className="text-green-400">cat special-thanks.txt</span>
            </div>
            
            <div className="mb-4">
              <div className="text-lg text-green-400 font-bold mb-4">
                🙏 Special Thanks
              </div>
            </div>

            <ul className="space-y-2 list-disc list-inside text-gray-300">
              {credits.specialThanks.map((thanks, index) => (
                <li key={index} className="p-2 text-gray-300 text-sm">
                  {thanks}
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="my-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-red-400">guest@lmnts:~/credits$</span>
              <span className="text-green-400">cd ~</span>
            </div>
            <TerminalButton to="/" size='md' variant='blue'>
              <div className="flex items-center gap-2 p-2">
                <span className="text-blue-400">←</span>
                <div>
                  <div className="text-blue-400 font-bold">Back to home</div>
                  <div className="text-gray-400 text-sm">Return to home</div>
                </div>
              </div>
            </TerminalButton>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <span className="text-red-400">guest@lmnts:~$</span>
            <span className="animate-pulse">█</span>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-green-400/30">
            <div className="text-center text-xs text-gray-500">
              <div className="mb-2">
                And thank <span className="font-bold">you</span> 🫵!
                <br />
                Terminal session active • Type <span className="text-blue-400">help</span> for commands
              </div>
              <div className="flex justify-center gap-4">
                <span>© {new Date().getFullYear()} LMNTS</span>
                <span>•</span>
                <span>Powered by amazing open-source tools</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 