import { Link, MetaFunction } from '@remix-run/react';
import { LiaGithub, LiaLinkedin, LiaYoutube, LiaTwitter, LiaInstagram, LiaDiscord, LiaSteam, LiaGlobeSolid, LiaPatreon, LiaPaypal } from "react-icons/lia";
import { SiKofi } from "react-icons/si";
import { TbMailFilled } from "react-icons/tb";
import { useState } from 'react';
import { Tooltip } from 'primereact/tooltip';
import { projects } from '~/data/projects';
import TerminalButton from '~/components/TerminalButton';
import TableOfContents from '~/components/TableOfContents';
import ProjectCard from '~/components/ProjectCard';

export const meta: MetaFunction = () => {
  return [
    { title: "Hans Husurianto Portfolio - LMNTS" },
    { name: "description", content: "Hans Husurianto's portfolio - Full Stack Developer specializing in C#, Java, React, Vue, Python, and more. View my projects, skills, and experience." }
  ];
};

export default function HansPortfolio() {
  // Your personal information - customize these
  const personalInfo = {
    name: "Hans Husurianto",
    title: "Full Stack Developer",
    bio: "Trying to make the world a better place, one line of code at a time. Hey! I'm Hans. I love to constantly learn and I'm always working on my next project no matter if it succeeds or fails!",
    location: "📍 United States",
    email: "hans@lmnts.me"
  };

  // Your social media links - customize these
  const iconSize = 28;
  const socialLinks = [
    {
        name: "Website",
        url: "https://lmnts.me/hans",
        "pi-icon": <LiaGlobeSolid size={iconSize} />,
        color: "text-green-400"
    },
    {
      name: "GitHub",
      url: "https://github.com/HansAnonymous",
      "pi-icon": <LiaGithub size={iconSize} />,
      color: "text-gray-400"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/hansanonymous/",
      "pi-icon": <LiaLinkedin size={iconSize} />,
      color: "text-blue-400"
    },
    {
        name: "YouTube",
        url: "https://www.youtube.com/hansanonymous",
        "pi-icon": <LiaYoutube size={iconSize} />,
        color: "text-red-400"
    },
    {
      name: "X",
      url: "https://x.com/HxnsAnonymous",
      "pi-icon": <LiaTwitter size={iconSize} />,
      color: "text-blue-300"
    },
    {
        name: "Instagram",
        url: "https://www.instagram.com/hansanonymous/",
        "pi-icon": <LiaInstagram size={iconSize} />,
        color: "text-pink-400"
    },
    {
        name: "Discord",
        url: "https://discord.gg/JVWhvFMVpN",
        "pi-icon": <LiaDiscord size={iconSize} />,
        color: "text-purple-400"
    },
    {
        name: "Steam",
        url: "https://steamcommunity.com/id/hansanonymous/",
        "pi-icon": <LiaSteam size={iconSize} />,
        color: "text-blue-400"
    },
    {
        name: "Patreon",
        url: "https://www.patreon.com/hansanonymous",
        "pi-icon": <LiaPatreon size={iconSize} />,
        color: "text-[#ff5900]"
    },
    {
        name: "Ko-fi",
        url: "https://ko-fi.com/hansanonymous",
        "pi-icon": <SiKofi size={iconSize} />,
        color: "text-[#ff5900]"
    },
    {
        name: "PayPal",
        url: "https://paypal.me/hansanonymous",
        "pi-icon": <LiaPaypal size={iconSize} />,
        color: "text-[#00457c]"
    }
  ];

  // Your skills - customize these
  const skills = [
    { 
      category: "Frontend", 
      subcategories: [
        { name: "Frameworks", items: [
          { name: "React", rating: 4, status: ["using"], url: "https://react.dev" },
          { name: "Vue.js", rating: 5, status: ["using"], url: "https://vuejs.org" },
          { name: "Next.js", rating: 4, status: ["using", "learning"], url: "https://nextjs.org" },
          { name: "Nuxt", rating: 5, status: ["using"], url: "https://nuxt.com" },
          { name: "Svelte", rating: 3, status: ["none"], url: "https://svelte.dev" },
          { name: "ASP.NET", rating: 5, status: ["using"], url: "https://dotnet.microsoft.com" },
          { name: "Blazor", rating: 5, status: ["using"], url: "https://blazor.net" },
          { name: "Express", rating: 3, status: ["none"], url: "https://expressjs.com" },
          { name: "Flask", rating: 4, status: ["none"], url: "https://flask.palletsprojects.com" },
          { name: "React Native", rating: 4, status: ["learning"], url: "https://reactnative.dev" },
        ]},
        { name: "Languages", items: [
          { name: "TypeScript", rating: 4, status: ["using"], url: "https://www.typescriptlang.org" },
          { name: "JavaScript", rating: 5, status: ["using"], url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
          { name: "HTML", rating: 5, status: ["using"], url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
          { name: "CSS", rating: 5, status: ["using"], url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
          { name: "Tailwind CSS", rating: 5, status: ["using"], url: "https://tailwindcss.com" },
          { name: "Bootstrap", rating: 4, status: ["none"], url: "https://getbootstrap.com" },
          { name: "Razor", rating: 4, status: ["using"], url: "https://docs.microsoft.com/en-us/aspnet/core/mvc/views/razor" }
        ]},
        { name: "Styling", items: [
          { name: "Tailwind CSS", rating: 5, status: ["using"], url: "https://tailwindcss.com" },
          { name: "Sass", rating: 4, status: ["using"], url: "https://sass-lang.com" },
          { name: "Styled Components", rating: 3, status: ["none"], url: "https://styled-components.com" },
        ]},
        { name: "State Management", items: [
          { name: "Redux", rating: 4, status: ["using"], url: "https://redux.js.org" },
          { name: "Context API", rating: 4, status: ["using"], url: "https://react.dev/learn/passing-data-deeply-with-context" },
          { name: "Pinia", rating: 4, status: ["none"], url: "https://pinia.vuejs.org" }
        ]}
      ]
    },
    { 
      category: "Backend", 
      subcategories: [
        { name: "Languages", items: [
          { name: "Node.js", rating: 5, status: ["using"], url: "https://nodejs.org" },
          { name: "Python", rating: 5, status: ["using"], url: "https://python.org" },
          { name: "Java", rating: 5, status: ["using"], url: "https://java.com" },
          { name: "Kotlin", rating: 3, status: ["learning"], url: "https://kotlinlang.org" },
          { name: "C++", rating: 4, status: ["none"], url: "https://isocpp.org" },
          { name: "C", rating: 3, status: ["none"], url: "https://www.cprogramming.com" },
          { name: "PHP", rating: 3, status: ["none"], url: "https://php.net" },
          { name: "Ruby", rating: 2, status: ["learning"], url: "https://ruby-lang.org" },
          { name: "Rust", rating: 2, status: ["learning"], url: "https://rust-lang.org" },
          { name: "Visual Basic", rating: 4, status: ["none"], url: "https://learn.microsoft.com/en-us/dotnet/visual-basic" },
          { name: "Minecraft (Data Packs)", rating: 5, status: ["using"], url: "https://minecraft.net" }
        ]},
        { name: "Databases", items: [
          { name: "PostgreSQL", rating: 4, status: ["using"], url: "https://postgresql.org" },
          { name: "MongoDB", rating: 4, status: ["none"], url: "https://mongodb.com" },
          { name: "SQLite", rating: 4, status: ["using"], url: "https://sqlite.org" },
          { name: "MySQL", rating: 4, status: ["none"], url: "https://mysql.com" },
          { name: "Redis", rating: 2, status: ["learning"], url: "https://redis.io" },
          { name: "Prisma", rating: 4, status: ["using"], url: "https://prisma.io" },
          { name: "Supabase", rating: 4, status: ["using"], url: "https://supabase.com" },
          { name: "Spacetime DB", rating: 1, status: ["learning"], url: "https://spacetimedb.com" }
        ]},
        { name: "Frameworks", items: [
          { name: "Express.js", rating: 5, status: ["using"], url: "https://expressjs.com" },
          { name: "FastAPI", rating: 4, status: ["learning"], url: "https://fastapi.tiangolo.com" },
          { name: "Django", rating: 3, status: ["none"], url: "https://djangoproject.com" },
          { name: "Flask", rating: 4, status: ["using"], url: "https://flask.palletsprojects.com" },
          { name: "Blazor", rating: 5, status: ["using"], url: "https://blazor.net" },
          { name: "ASP.NET", rating: 5, status: ["using"], url: "https://dotnet.microsoft.com" },
          { name: "ASP.NET Core", rating: 4, status: ["using"], url: "https://dotnet.microsoft.com/en-us/apps/aspnet/core" },
          { name: "ASP.NET MVC", rating: 5, status: ["none"], url: "https://dotnet.microsoft.com/en-us/apps/aspnet/mvc" }
        ]},
        { name: "APIs", items: [
          { name: "REST APIs", rating: 5, status: ["using"], url: "https://restfulapi.net" },
          { name: "GraphQL", rating: 4, status: ["none"], url: "https://graphql.org" },
          { name: "OpenAI", rating: 4, status: ["using"], url: "https://openai.com" },
          { name: "Microsoft Graph", rating: 4, status: ["using"], url: "https://learn.microsoft.com/en-us/graph/overview" },
          { name: "gRPC", rating: 3, status: ["learning"], url: "https://grpc.io" },
          { name: "WebSockets", rating: 4, status: ["none"], url: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API" }
        ]}
      ]
    },
    { 
      category: "Tools", 
      subcategories: [
        { name: "Version Control", items: [
          { name: "Git", rating: 5, status: ["using"], url: "https://git-scm.com" },
          { name: "GitHub", rating: 5, status: ["using"], url: "https://github.com" },
          { name: "Azure DevOps", rating: 4, status: ["using"], url: "https://azure.microsoft.com/en-us/products/devops" }
        ]},
        { name: "DevOps", items: [
          { name: "Docker", rating: 4, status: ["using"], url: "https://docker.com" },
          { name: "AWS", rating: 4, status: ["using"], url: "https://aws.amazon.com" },
          { name: "Azure DevOps", rating: 4, status: ["using"], url: "https://azure.microsoft.com/en-us/products/devops" },
          { name: "GitHub Actions", rating: 4, status: ["using"], url: "https://docs.github.com/en/actions" }
        ]},
        { name: "Development", items: [
          { name: "Visual Studio", rating: 5, status: ["using"], url: "https://visualstudio.microsoft.com" },
          { name: "VS Code", rating: 5, status: ["using"], url: "https://code.visualstudio.com" },
          { name: "Postman", rating: 4, status: ["none"], url: "https://postman.com" },
          { name: "Figma", rating: 3, status: ["using"], url: "https://figma.com" },
          { name: "Notion", rating: 4, status: ["using"], url: "https://notion.so" }
        ]},
        { name: "Testing", items: [
          { name: "Playwright", rating: 3, status: ["learning"], url: "https://playwright.dev" }
        ]}
      ]
    },
    { 
      category: "Professional Skills", 
      subcategories: [
        { name: "Leadership", items: [
          { name: "Team Leadership", rating: 4, status: ["using"], url: "#" },
          { name: "Project Coordination", rating: 4, status: ["using", "learning"], url: "#" },
          { name: "Mentoring", rating: 5, status: ["using", "learning"], url: "#" },
          { name: "Decision Making", rating: 5, status: ["using", "learning"], url: "#" },
          { name: "Conflict Resolution", rating: 4, status: ["using", "learning"], url: "#" }
        ]},
        { name: "Project Management", items: [
          { name: "Agile/Scrum", rating: 3, status: ["using", "learning"], url: "#" },
          { name: "Project Planning", rating: 4, status: ["using", "learning"], url: "#" },
          { name: "Risk Management", rating: 3, status: ["using", "learning"], url: "#" },
          { name: "Resource Allocation", rating: 4, status: ["using", "learning"], url: "#" },
          { name: "Time Management", rating: 4, status: ["using", "learning"], url: "#" }
        ]},
        { name: "Communication", items: [
          { name: "Technical Writing", rating: 3, status: ["using", "learning"], url: "#" },
          { name: "Presentation Skills", rating: 3, status: ["using", "learning"], url: "#" },
          { name: "Client Communication", rating: 4, status: ["using", "learning"], url: "#" },
          { name: "Cross-functional Collaboration", rating: 4, status: ["using", "learning"], url: "#" },
          { name: "Documentation", rating: 5, status: ["using", "learning"], url: "#" }
        ]},
        { name: "Soft Skills", items: [
          { name: "Problem Solving", rating: 5, status: ["using", "learning"], url: "#" },
          { name: "Critical Thinking", rating: 4, status: ["using", "learning"], url: "#" },
          { name: "Adaptability", rating: 5, status: ["using", "learning"], url: "#" },
          { name: "Time Management", rating: 4, status: ["using", "learning"], url: "#" },
          { name: "Attention to Detail", rating: 4, status: ["using", "learning"], url: "#" },
          { name: "Creativity", rating: 5, status: ["using", "learning"], url: "#" }
        ]}
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono">
      <Tooltip target=".skill-status" />
      <Tooltip target=".egg" />
      <div className="p-8 border-b border-green-400/30">
        <div className="max-w-6xl mx-auto">
          <pre className="text-[4px] sm:text-[8px] md:text-sm overflow-x-auto">
{`
██╗  ██╗ █████╗ ███╗   ██╗███████╗    ██╗  ██╗██╗   ██╗███████╗██╗   ██╗██████╗ ██╗ █████╗ ███╗   ██╗████████╗ ██████╗ 
██║  ██║██╔══██╗████╗  ██║██╔════╝    ██║  ██║██║   ██║██╔════╝██║   ██║██╔══██╗██║██╔══██╗████╗  ██║╚══██╔══╝██╔═══██╗
███████║███████║██╔██╗ ██║███████╗    ███████║██║   ██║███████╗██║   ██║██████╔╝██║███████║██╔██╗ ██║   ██║   ██║   ██║
██╔══██║██╔══██║██║╚██╗██║╚════██║    ██╔══██║██║   ██║╚════██║██║   ██║██╔══██╗██║██╔══██║██║╚██╗██║   ██║   ██║   ██║
██║  ██║██║  ██║██║ ╚████║███████║    ██║  ██║╚██████╔╝███████║╚██████╔╝██║  ██║██║██║  ██║██║ ╚████║   ██║   ╚██████╔╝
╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚══════╝    ╚═╝  ╚═╝ ╚═════╝ ╚══════╝ ╚═════╝ ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝   ╚═╝    ╚═════╝ 
`}
          </pre>
        </div>
      </div>

      {/* Terminal Interface */}
      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          {/* Table of Contents */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-red-400">guest@lmnts:~/portfolio/hans$</span>
              <span className="text-green-400">ls -la</span>
            </div>
            <TableOfContents
              items={[
                {
                  permissions: "drwxr-xr-x",
                  icon: "📁",
                  name: "../",
                  description: "Back to home",
                  href: "/"
                },
                {
                  permissions: "drwxr-xr-x",
                  icon: "📁",
                  name: "projects/",
                  description: `Featured projects and work (${projects.length} items)`,
                  onClick: () => document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth' })
                },
                {
                  permissions: "drwxr-xr-x",
                  icon: "📁",
                  name: "skills/",
                  description: `Technical skills and expertise (${skills.length} categories)`,
                  onClick: () => document.getElementById('skills-section')?.scrollIntoView({ behavior: 'smooth' })
                },
                {
                  permissions: "-rw-r--r--",
                  icon: "📄",
                  name: "profile.txt",
                  description: "Personal information and contact details",
                  onClick: () => document.getElementById('profile-section')?.scrollIntoView({ behavior: 'smooth' })
                }
              ]}
            />
          </div>

          {/* Personal Info Section */}
          <div id="profile-section" className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-red-400">guest@lmnts:~/portfolio/hans$</span>
              <span className="text-green-400">cat profile.txt</span>
            </div>
            <div className="border border-green-400/30 p-6 bg-black/50">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Basic Info */}
                <div>
                  <div className="text-2xl font-bold text-green-400 mb-2">
                    {personalInfo.name}
                  </div>
                  <div className="text-yellow-400 mb-4">
                    {personalInfo.title}
                  </div>
                  <div className="text-gray-300 mb-4">
                    {personalInfo.location}
                  </div>
                  <div className="text-sm text-gray-400 mb-6">
                    <a href={`mailto:${personalInfo.email}`} className="hover:underline flex items-center gap-2">
                        <TbMailFilled size={16} />
                        {personalInfo.email}
                    </a>
                  </div>
                  
                  {/* Social Links */}
                  <div className="flex flex-wrap gap-3 max-w-[calc(6*2rem+5*0.75rem)]">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${social.color} text-2xl hover:scale-110 transition-transform`}
                        title={social.name}
                      >
                        {social["pi-icon"]}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Right Column - Bio */}
                <div>
                  <div className="text-lg text-green-400 mb-4">About Me</div>
                  <div className="text-gray-300 leading-relaxed">
                    {personalInfo.bio}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <TerminalButton variant="green" size="md">
                      📄 Download Resume
                    </TerminalButton>
                    <TerminalButton variant="blue" size="md">
                      ✉️ Contact Me
                    </TerminalButton>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Projects Section */}
          <div id="projects-section" className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-red-400">guest@lmnts:~/portfolio/hans$</span>
              <span className="text-green-400">ls -la projects</span>
            </div>
            <div className="space-y-4">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} variant="compact" />
              ))}
              
              {/* View All Projects Link */}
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
          </div>

          {/* Skills Section */}
          <div id="skills-section" className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-red-400">guest@lmnts:~/portfolio/hans$</span>
              <span className="text-green-400">ls -R skills</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {skills.map((skillGroup) => {
                const totalItems = skillGroup.subcategories.reduce((sum, sub) => sum + sub.items.length, 0);
                
                return (
                  <div key={skillGroup.category} className="border border-green-400/30 p-4 bg-black/50">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-green-400 font-bold">
                        📁 {skillGroup.category}/
                      </div>
                      <div className="text-xs text-blue-400">
                        📂 {totalItems} items
                      </div>
                    </div>
                    <div className="max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-green-400/30 scrollbar-track-transparent">
                      <div className="space-y-4 pr-2">
                        {skillGroup.subcategories.map((subcategory) => (
                          <div key={subcategory.name}>
                            <div className="text-xs text-yellow-400 mb-2">
                              📂 {subcategory.name}/
                            </div>
                            <div className="space-y-1 ml-4">
                              {subcategory.items
                                .sort((a, b) => {
                                  // First sort by rating (highest first)
                                  const ratingDiff = b.rating - a.rating;
                                  
                                  // If rating is the same, sort by status priority: using > learning > none
                                  if (ratingDiff === 0) {
                                    const statusPriority: { [key: string]: number } = { using: 3, learning: 2, none: 1 };
                                    
                                    // Get the highest priority status for each skill
                                    const getHighestPriority = (statuses: string[]) => {
                                      return Math.max(...statuses.map(s => statusPriority[s] || 0));
                                    };
                                    
                                    const statusDiff = getHighestPriority(b.status) - getHighestPriority(a.status);
                                    
                                    // If status is the same, sort alphabetically (A-Z)
                                    if (statusDiff === 0) {
                                      return a.name.localeCompare(b.name);
                                    }
                                    
                                    return statusDiff;
                                  }
                                  
                                  return ratingDiff;
                                })
                                .map((skill) => (
                                <div key={skill.name} className="flex items-center justify-between text-sm">
                                  <div className="flex items-center gap-2">
                                    <span className="text-blue-400">📄</span>
                                    {skill.url && skill.url !== "#" ? (
                                      <a
                                        href={skill.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-300 hover:text-blue-400 hover:underline transition-colors"
                                        title={`Visit ${skill.name} documentation`}
                                      >
                                        {skill.name}
                                      </a>
                                    ) : (
                                      <span className="text-gray-300">{skill.name}</span>
                                    )}
                                    {skill.status.includes("learning") && (
                                      <span 
                                        className="skill-status text-xs text-blue-400"
                                        data-pr-tooltip="Currently Learning - Actively studying this skill/technology"
                                        data-pr-position="top"
                                      >
                                        📚
                                      </span>
                                    )}
                                    {skill.status.includes("using") && (
                                      <span 
                                        className="skill-status text-xs text-green-400"
                                        data-pr-tooltip="Currently Using - Actively using this in projects/work"
                                        data-pr-position="top"
                                      >
                                        ⚡
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <span 
                                        key={star}
                                        className={`text-xs ${star <= skill.rating ? 'text-yellow-400' : 'text-gray-600'}`}
                                      >
                                        ★
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-red-400">guest@lmnts:~/portfolio/hans$</span>
              <span className="text-green-400">ls -la</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TerminalButton to="/" variant="green" size="lg" className="bg-black/50">
                <div className="text-green-400">
                  ← Back to home
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Return to the main directory
                </div>
              </TerminalButton>
              <TerminalButton to="/credits" variant="blue" size="lg" className="bg-black/50">
                <div className="text-blue-400">
                  📄 View Credits
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Acknowledgments and open-source credits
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
                <span className="egg" data-pr-tooltip="I love you!" data-pr-position="top">143</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 