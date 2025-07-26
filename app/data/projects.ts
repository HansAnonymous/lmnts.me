export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  year: string;
  status: string[];
  route: string;
  features: string[];
  challenges: string[];
  solutions: string[];
  links: {
    live: string;
    github: string;
    demo?: string;
  };
  screenshots: Array<{
    name: string;
    description: string;
    filename?: string;
  }>;
  asciiArt: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Survival of the Fittest Championships",
    description: "Also known as SOTFC, it is a weekly home-made minecraft minigame competition and community. Co-hosted with a friend @jones799.",
    longDescription: "A modern weather dashboard application that provides real-time weather data, forecasts, and interactive visualizations. The app features location-based weather information, historical data analysis, customizable widgets, and responsive design for all devices. Users can save favorite locations and receive weather alerts.",
    technologies: ["Minecraft", "Java", "Nuxt", "Vue", "Digital Ocean", "Supabase", "Tailwind CSS", "Minecraft Resource Packs", "Discord", "Minecraft Datapacks", "Minecraft Command Blocks"],
    year: "2023",
    status: ["🔥 LIVE", "💯 COMPLETE"],
    route: "sotfc",
    features: [
      "Weekly minigames for community engagement",
      "Custom 3D models and textures",
      "Unique datapacks for exclusive minigames",
      "Active Discord community",
      "Website with live leaderboards and stats",
      "Enhanced Minecraft commands"
    ],
    challenges: [
      "Syncing server and website in real time",
      "Building complex custom datapacks",
      "Advanced command block automation",
      "Designing original resource packs",
      "Scaling for large player counts",
      "Developing a feature-rich website"
    ],
    solutions: [
      "Supabase for scalable database",
      "Digital Ocean for hosting",
      "Nuxt and Vue for the website",
      "Java and PaperMC for the server",
      "Tailwind CSS for modern styling",
      "Discord for community",
      "Custom resource packs and datapacks"
    ],
    links: {
      live: "https://sotfc.pro/",
      github: "https://github.com/HansAnonymous/sotfc-pro"
    },
    screenshots: [
      { name: "Website Homepage", description: "Main SOTFC website with leaderboards and stats", filename: "homepage.png" },
      { name: "Website Leaderboards", description: "Leaderboards and player statistics", filename: "leaderboards.png" },
      { name: "Discord Community", description: "Active Discord server with community engagement", filename: "discord.png" },
      { name: "Minecraft Server", description: "In-game minigame competition setup", filename: "minecraft-server.png" },
      { name: "In-game Leaderboards", description: "Leaderboards and player statistics", filename: "leaderboards-ingame.png" },
      { name: "Resource Packs", description: "Custom 3D models and textures in action", filename: "resource-packs.png" },
      { name: "1st Place Modeling", description: "Timelapse of modeling the 1st place medal", filename: "firstplacemedal.gif" },
      { name: "Mario Kart", description: "Mario Kart's Rainbow Road minigame", filename: "mariokart.png" },
      { name: "Arcade Laser Tag", description: "Arcade Laser Tag minigame", filename: "lasertag.png" },
    ],
    asciiArt: `
███████╗ ██████╗ ████████╗███████╗ ██████╗
██╔════╝██╔═══██╗╚══██╔══╝██╔════╝██╔════╝
███████╗██║   ██║   ██║   █████╗  ██║     
╚════██║██║   ██║   ██║   ██╔══╝  ██║     
███████║╚██████╔╝   ██║   ██║     ╚██████╗
╚══════╝ ╚═════╝    ╚═╝   ╚═╝      ╚═════╝
`},
  {
    id: 2,
    title: "LMNTS Portfolio",
    description: "A modern, terminal-themed portfolio website showcasing my projects and skills.",
    longDescription: "This portfolio website is built with modern web technologies and features a unique terminal-inspired design. It showcases my projects, skills, and experience in an interactive and engaging way. The site uses server-side rendering for optimal performance and SEO, with a responsive design that works perfectly on all devices.",
    technologies: ["React", "Remix", "TypeScript", "Tailwind CSS", "PrimeReact", "Vite", "PostCSS", "ESLint"],
    year: "2025",
    status: ["🔥 LIVE", "🖥️ IN DEVELOPMENT"],
    route: "portfolio",
    features: [
      "Server-side rendering with Remix",
      "Responsive design for all devices",
      "Interactive project showcase",
      "Terminal-themed user interface",
      "PrimeReact components integration",
    ],
    challenges: [
      "Creating a unique terminal aesthetic",
      "Integrating PrimeReact with custom styling",
      "Building responsive navigation",
      "Maintaining performance with SSR",
      "Ensuring accessibility standards"
    ],
    solutions: [
      "Custom CSS with Tailwind for terminal styling",
      "PrimeReact Image component for previews",
      "Remix for server-side rendering and routing",
      "TypeScript for type safety and better DX",
      "Responsive grid layouts with Tailwind",
      "Custom components for consistency"
    ],
    links: {
      live: "https://lmnts.me/",
      github: "https://github.com/HansAnonymous/lmnts.me"
    },
    screenshots: [
      { name: "Homepage", description: "Main portfolio homepage with terminal interface", filename: "homepage.png" },
      { name: "Projects List", description: "Interactive projects showcase page", filename: "projects-list.png" },
      { name: "Project Details", description: "Detailed project view with screenshots", filename: "project-details.png" },
      { name: "Personal Portfolio", description: "Personal portfolio page", filename: "personal-portfolio.png" },
      { name: "Mobile Responsive", description: "Responsive design on mobile devices", filename: "mobile-view.png" }
    ],
    asciiArt: `
██╗     ███╗   ███╗███╗   ██╗████████╗███████╗   ███╗   ███╗███████╗
██║     ████╗ ████║████╗  ██║╚══██╔══╝██╔════╝   ████╗ ████║██╔════╝
██║     ██╔████╔██║██╔██╗ ██║   ██║   ███████╗   ██╔████╔██║█████╗  
██║     ██║╚██╔╝██║██║╚██╗██║   ██║   ╚════██║   ██║╚██╔╝██║██╔══╝  
███████╗██║ ╚═╝ ██║██║ ╚████║   ██║   ███████║██╗██║ ╚═╝ ██║███████╗
╚══════╝╚═╝     ╚═╝╚═╝  ╚═══╝   ╚═╝   ╚══════╝╚═╝╚═╝     ╚═╝╚══════╝
`}
];

export const getProjectByRoute = (route: string): Project | undefined => {
  return projects.find(project => project.route === route);
};

export const getProjectById = (id: number): Project | undefined => {
  return projects.find(project => project.id === id);
}; 