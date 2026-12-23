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
    live?: string;
    github?: string;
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
    id: 3,
    title: "Project Euterpe",
    description: "A performant web rhythm game platform where creators can submit songs and build their own kinds of rhythm games.",
    longDescription: "Project Euterpe is a rhythm game that runs in the browser and is built to stay fast on most modern devices. Creators chart their own songs in the built-in editor, share charts through The Studio community space, and customize menus, gameplay, and effects with themes. It supports 3 to 8 lane charts, hold notes, Taiko modes, and procedural chart generation with seeds, all local-first with no account needed to play or create.",
    technologies: ["Rust", "WebAssembly", "wgpu", "WebGPU", "JavaScript", "IndexedDB", "Vercel"],
    year: "2026",
    status: ["🔥 LIVE", "🖥️ IN DEVELOPMENT"],
    route: "euterpe",
    features: [
      "Playable in the browser with tight audio sync and low input latency",
      "Chart editor with beat grid, snap, playback, and test play",
      "Bring your own audio and chart it locally",
      "The Studio: share and download community charts",
      "Themes that customize menus, gameplay, and effects",
      "3 to 8 lanes, hold notes, Taiko modes, and seeded procedural generation"
    ],
    challenges: [
      "Keeping audio, input, and rendering in sync in a browser",
      "Holding a steady frame rate on modest devices",
      "Letting creators share charts without hosted accounts or audio",
      "Making themes reshape layouts, not just colors"
    ],
    solutions: [
      "Rust and WebAssembly for the performance-critical core",
      "wgpu rendering with a WebGL2 fallback",
      "A versioned chart format with song fingerprints for sharing",
      "Local-first storage in the browser, community charts via GitHub"
    ],
    links: {
      live: "https://euterpe-kappa.vercel.app/",
      github: "https://github.com/HansAnonymous/euterpe-community"
    },
    screenshots: [],
    asciiArt: `
███████╗██╗   ██╗████████╗███████╗██████╗ ██████╗ ███████╗
██╔════╝██║   ██║╚══██╔══╝██╔════╝██╔══██╗██╔══██╗██╔════╝
█████╗  ██║   ██║   ██║   █████╗  ██████╔╝██████╔╝█████╗
██╔══╝  ██║   ██║   ██║   ██╔══╝  ██╔══██╗██╔═══╝ ██╔══╝
███████╗╚██████╔╝   ██║   ███████╗██║  ██║██║     ███████╗
╚══════╝ ╚═════╝    ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝     ╚══════╝
`},
  {
    id: 4,
    title: "Brain Space",
    description: "A local-first, offline-capable canvas for connected notes and reusable objects.",
    longDescription: "Brain Space is a canvas for thinking in connected notes. Workspaces hold spaces full of notes, checklists, tables, code, and reusable objects that reference each other, all stored locally in your browser and fully usable offline. There is no built-in backend, no accounts, no analytics, and no cloud storage. When you want your work somewhere else, you move it yourself: export it, sync it to your own WebDAV endpoint, share it device to device, or publish a read-only link.",
    technologies: ["Vite", "React 19", "TypeScript", "React Flow", "TipTap", "Dexie", "Dagre", "Workbox", "WebDAV", "WebRTC"],
    year: "2026",
    status: ["🔥 LIVE", "🖥️ IN DEVELOPMENT"],
    route: "brain-space",
    features: [
      "Multiple workspaces, each with its own spaces, library, and collections",
      "Rich text notes, checklists, tables, code, and reusable object templates",
      "Works fully offline as an installable PWA",
      "Sync on your terms with your own WebDAV endpoint",
      "Device-to-device sharing and real-time collaboration over WebRTC",
      "Publish a workspace as a read-only link"
    ],
    challenges: [
      "Making a local-first app feel as capable as a cloud one",
      "Syncing without a server in the middle",
      "Keeping a dense canvas fast and navigable",
      "Letting objects reference each other without breaking"
    ],
    solutions: [
      "IndexedDB storage via Dexie, with export and restore points",
      "Explicit WebDAV sync with freshness comparison",
      "React Flow canvas with Dagre layout and minimap",
      "Typed templates with validation and single or multiple references"
    ],
    links: {
      live: "https://notes.lmnts.tech"
    },
    screenshots: [],
    asciiArt: `
██████╗ ██████╗  █████╗ ██╗███╗   ██╗   ███████╗██████╗  █████╗  ██████╗███████╗
██╔══██╗██╔══██╗██╔══██╗██║████╗  ██║   ██╔════╝██╔══██╗██╔══██╗██╔════╝██╔════╝
██████╔╝██████╔╝███████║██║██╔██╗ ██║   ███████╗██████╔╝███████║██║     █████╗
██╔══██╗██╔══██╗██╔══██║██║██║╚██╗██║   ╚════██║██╔═══╝ ██╔══██║██║     ██╔══╝
██████╔╝██║  ██║██║  ██║██║██║ ╚████║   ███████║██║     ██║  ██║╚██████╗███████╗
╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝╚═╝  ╚═══╝   ╚══════╝╚═╝     ╚═╝  ╚═╝ ╚═════╝╚══════╝
`},
  {
    id: 5,
    title: "DialogDeck",
    description: "A free, open source Minecraft plugin for custom dialogs and menus, with a web editor that syncs to your live server.",
    longDescription: "DialogDeck is a free, open source alternative to the mostly paid Minecraft GUI plugins. Server owners build native Paper dialogs, chest inventory menus, and drawn resource-pack menu backgrounds in a web editor, then sync edits into a live server the way LuckPerms' web editor does. Sync sessions are encrypted, and nothing applies in game until an admin reviews the diff and confirms.",
    technologies: ["Java", "Paper", "Minecraft", "React", "TypeScript", "JSON Schema", "GPL-3.0"],
    year: "2026",
    status: ["🔥 LIVE", "🖥️ IN DEVELOPMENT", "🆓 OPEN SOURCE"],
    route: "dialogdeck",
    features: [
      "Native Paper dialogs with inputs, buttons, and actions",
      "Chest inventory menus with slot items and click actions",
      "Drawn resource-pack menu backgrounds, generated by the plugin",
      "Web editor with preview, templates, and import/export",
      "Encrypted editor-to-server sync with in-game diff and apply confirmation",
      "Free and open source under GPL-3.0"
    ],
    challenges: [
      "Syncing a web editor into a live game server safely",
      "Keeping the encryption key out of the relay's hands",
      "Rendering drawn GUI backgrounds inside Minecraft menus",
      "One schema that the plugin, editor, and docs all agree on"
    ],
    solutions: [
      "AES-256-GCM encrypted sessions, key only in the link fragment",
      "Nothing applies until an admin runs the apply command in game",
      "Generated resource pack with font glyphs for menu backgrounds",
      "A shared JSON schema validated on both sides"
    ],
    links: {
      live: "https://dialogdeck-nine.vercel.app",
      github: "https://github.com/HansAnonymous/dialogdeck"
    },
    screenshots: [],
    asciiArt: `
██████╗ ██╗ █████╗ ██╗      ██████╗  ██████╗ ██████╗ ███████╗ ██████╗██╗  ██╗
██╔══██╗██║██╔══██╗██║     ██╔═══██╗██╔════╝ ██╔══██╗██╔════╝██╔════╝██║ ██╔╝
██║  ██║██║███████║██║     ██║   ██║██║  ███╗██║  ██║█████╗  ██║     █████╔╝
██║  ██║██║██╔══██║██║     ██║   ██║██║   ██║██║  ██║██╔══╝  ██║     ██╔═██╗
██████╔╝██║██║  ██║███████╗╚██████╔╝╚██████╔╝██████╔╝███████╗╚██████╗██║  ██╗
╚═════╝ ╚═╝╚═╝  ╚═╝╚══════╝ ╚═════╝  ╚═════╝ ╚═════╝ ╚══════╝ ╚═════╝╚═╝  ╚═╝
`},
  {
    id: 1,
    title: "Survival of the Fittest Championships",
    description: "Also known as SOTFC, it is a weekly home-made minecraft minigame competition and community. Co-hosted with a friend @jones799.",
    longDescription: "Survival of the Fittest Championships, or SOTFC, was a weekly home-made Minecraft minigame competition and community, co-hosted with @jones799. Each week brought custom minigames built with datapacks, command blocks, and original resource packs, with a Discord community around the events and a website carrying live leaderboards and player stats.",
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