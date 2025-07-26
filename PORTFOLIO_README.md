# Portfolio Website - Terminal Edition

A unique, terminal-inspired portfolio website built with Remix, featuring ASCII art, command-line aesthetics, and a distinctive text-based design.

## 🎨 Design Philosophy

This portfolio breaks away from conventional web design with:
- **Terminal Aesthetics**: Black background with green text, mimicking classic computer terminals
- **ASCII Art Headers**: Custom text-based artwork for visual impact
- **Command-Line Interface**: Navigation that feels like using a terminal
- **Text-First Approach**: Minimalist, content-focused design
- **Unique Visual Identity**: Stands out from typical portfolio templates

## Structure

- **Root (`/`)**: Terminal-style landing page with ASCII art and command navigation
- **`/hans`**: Personal portfolio terminal with bio, skills, and projects
- **`/components`**: PrimeReact components showcase (for development reference)

## Customization

### Main Landing Page (`app/routes/_index.tsx`)

Update the `featuredProjects` array to showcase your primary projects:

```typescript
const featuredProjects = [
  {
    id: 1,
    title: "Your Project Name",
    description: "Project description",
    technologies: ["React", "Node.js", "TypeScript"],
    year: "2024"
  }
  // Add more projects...
];
```

### Personal Portfolio (`app/routes/hans.tsx`)

#### Personal Information
Update the `personalInfo` object:

```typescript
const personalInfo = {
  name: "Your Name",
  title: "Your Title",
  bio: "Your bio description",
  location: "📍 Your Location",
  email: "your.email@example.com"
};
```

#### Social Media Links
Update the `socialLinks` array with emoji icons:

```typescript
const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/yourusername",
    icon: "🐙",
    color: "text-gray-400"
  }
  // Add more social links...
];
```

#### Projects
Update the `projects` array with status indicators:

```typescript
const projects = [
  {
    id: 1,
    title: "Project Name",
    description: "Project description",
    technologies: ["React", "Node.js"],
    year: "2024",
    status: "🚀 LIVE" // or "🔧 IN DEV" or "✅ COMPLETE"
  }
  // Add more projects...
];
```

#### Skills
Update the `skills` array:

```typescript
const skills = [
  { category: "Frontend", items: ["React", "Vue.js", "TypeScript"] },
  { category: "Backend", items: ["Node.js", "Python", "PostgreSQL"] },
  { category: "Tools", items: ["Git", "Docker", "AWS"] }
];
```

## 🎯 Unique Features

- **ASCII Art Headers**: Custom text-based artwork for visual branding
- **Terminal Commands**: Navigation that mimics command-line interface
- **Status Indicators**: Visual project status (🚀 LIVE, 🔧 IN DEV, ✅ COMPLETE)
- **Emoji Icons**: Playful social media and navigation icons
- **Monospace Typography**: Authentic terminal feel with `font-mono`
- **Color-Coded Elements**: Green for primary text, blue for links, yellow for highlights
- **Interactive Elements**: Hover effects that maintain terminal aesthetics

## 🎨 Design Elements

### Color Scheme
- **Background**: Black (`bg-black`)
- **Primary Text**: Green (`text-green-400`)
- **Secondary Text**: Gray (`text-gray-300`, `text-gray-400`)
- **Links**: Blue (`text-blue-400`)
- **Highlights**: Yellow (`text-yellow-400`)
- **Borders**: Green with transparency (`border-green-400/30`)

### Typography
- **Font Family**: Monospace (`font-mono`)
- **Responsive**: Scales from `text-xs` to `text-sm` for ASCII art
- **Terminal Feel**: Authentic command-line appearance

### Interactive Elements
- **Hover Effects**: Subtle background changes (`hover:bg-green-400/5`)
- **Transitions**: Smooth color transitions
- **Cursor States**: Terminal-appropriate cursor styles

## 🚀 Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Open http://localhost:5173 in your browser

## 🎨 Customization Tips

### ASCII Art
- Replace the ASCII art headers with your own designs
- Use online ASCII art generators for custom text
- Keep it simple for mobile responsiveness

### Terminal Commands
- Add more "commands" for additional navigation
- Create interactive command-line features
- Use authentic terminal syntax

### Color Customization
- Modify the color scheme while maintaining contrast
- Consider different terminal themes (matrix green, amber, etc.)
- Ensure accessibility with proper contrast ratios

### Adding More Portfolios
To add more portfolio pages:
1. Create new route files like `app/routes/[username].tsx`
2. Copy the terminal design structure
3. Customize ASCII art and content
4. Update navigation links

## 🎯 Why This Design Works

- **Memorable**: Stands out from typical portfolio templates
- **Developer-Friendly**: Appeals to technical audiences
- **Content-Focused**: Text-based design emphasizes information
- **Responsive**: Works well on all device sizes
- **Accessible**: High contrast and clear typography
- **Unique**: Creates a distinctive personal brand

## 🛠️ Technologies Used

- **Remix**: Full-stack web framework
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type-safe JavaScript
- **ASCII Art**: Custom text-based graphics
- **Monospace Fonts**: Terminal-appropriate typography

This design creates a memorable, unique portfolio that showcases both technical skills and creative thinking while maintaining excellent usability and accessibility. 