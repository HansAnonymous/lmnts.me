# Adding Screenshots to Projects

## How Screenshots Work

The screenshot system uses PrimeReact's Image component with preview functionality. Images are automatically loaded from the `/public/projects/[project-route]/` directory. For example, for the SOTFC project, screenshots should be placed in `/public/projects/sotfc/`.

### Features
- **Click to Preview**: Click any screenshot to open it in a full-screen preview
- **Zoom & Pan**: Use mouse wheel to zoom in/out and drag to pan around
- **Keyboard Navigation**: Use arrow keys to navigate between screenshots
- **Responsive Design**: Works perfectly on all device sizes

## Adding Screenshots

1. **Place your screenshot images** in the appropriate project directory:
   ```
   public/projects/sotfc/
   ├── homepage.png
   ├── discord.png
   ├── minecraft-server.png
   ├── leaderboards.png
   └── resource-packs.png
   ```

2. **Update the project data** in `app/data/projects.ts` to include the filename:
   ```typescript
   screenshots: [
     { 
       name: "Website Homepage", 
       description: "Main SOTFC website with leaderboards and stats", 
       filename: "homepage.png" 
     },
     // ... more screenshots
   ]
   ```

## Image Requirements

- **Format**: PNG, JPG, WebP, or GIF supported
- **Size**: Recommended aspect ratio around 16:9 or 4:3
- **File size**: Keep under 2MB for optimal loading and preview performance
- **Naming**: Use lowercase with hyphens (e.g., `homepage.png`, `discord-community.png`)
- **Animated**: GIF files are supported and will animate in both thumbnail and preview modes

## Fallback Behavior

If an image file doesn't exist, the component will automatically show a placeholder with the text "[Screenshot Placeholder]".

## Current Project Screenshots

### SOTFC Project
- `homepage.png` - Main SOTFC website with leaderboards and stats
- `discord.png` - Active Discord server with community engagement  
- `minecraft-server.png` - In-game minigame competition setup
- `leaderboards.png` - Live leaderboards and player statistics
- `resource-packs.png` - Custom 3D models and textures in action

### Portfolio Project
- `homepage.png` - Main portfolio homepage with terminal interface
- `projects-list.png` - Interactive projects showcase page
- `project-details.png` - Detailed project view with screenshots
- `terminal-nav.png` - Terminal-style navigation and buttons
- `image-preview.png` - PrimeReact image preview functionality
- `mobile-view.png` - Responsive design on mobile devices

## Adding New Projects

When adding a new project:

1. Create the project directory: `public/projects/[project-route]/`
2. Add screenshot images to that directory
3. Update the project data in `app/data/projects.ts` with screenshot information
4. The component will automatically handle the rest! 