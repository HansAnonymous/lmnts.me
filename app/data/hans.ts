export interface SkillItem { name: string; rating: number; status: string[]; url: string; }
export interface SkillSubcategory { name: string; items: SkillItem[]; }
export interface SkillCategory { category: string; subcategories: SkillSubcategory[]; }

// The full inventory, duplicates included on purpose: tools that fall under
// multiple categories are listed in each, unlike a resume that must squeeze.
export const skills: SkillCategory[] = [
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
