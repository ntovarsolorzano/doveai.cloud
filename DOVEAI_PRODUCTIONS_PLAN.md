# DoveAI Productions Website Plan

## Project Overview
A modern, blog-style website for DoveAI Productions - a personal brand focused on AI-related productivity and entertainment tools. The site will feature a sophisticated dark theme "Nocturn Heavens" and a complementary light theme.

## Technical Stack
- **Backend**: Node.js with Express.js
- **Frontend**: HTML5, Tailwind CSS v4, Vanilla JavaScript
- **Styling**: Custom Tailwind themes with dark-blue/gold color schemes
- **Deployment**: Node.js server with static file serving

## Theme Specifications

### Nocturn Heavens (Dark Theme)
- **Primary**: Deep dark blue (#0B1426)
- **Secondary**: Midnight blue (#1E293B)
- **Accent**: Electric blue (#3B82F6)
- **Text**: Pure white (#FFFFFF) with light gray (#E5E7EB) for secondary
- **Highlight**: Cyan (#06B6D4)

### Light Theme
- **Primary**: Gold (#F59E0B)
- **Secondary**: Dark green (#065F46)
- **Background**: Pure white (#FFFFFF)
- **Text**: Dark gray (#1F2937)
- **Accent**: Emerald (#10B981)

## Site Structure

### Core Pages
1. **Homepage** (`/`)
   - Hero section with animated introduction
   - Brief about section
   - Latest tools showcase
   - Recent blog posts preview

2. **About** (`/about`)
   - Personal introduction as +5 network engineer
   - AI journey story
   - Skills and expertise
   - Timeline of projects

3. **Tools** (`/tools`)
   - Showcase of AI productivity tools
   - Interactive demos where possible
   - GitHub links for each tool
   - Download/access buttons

4. **Blog** (`/blog`)
   - AI-related articles and tutorials
   - Productivity tips
   - Project development stories
   - Technical deep-dives

5. **Contact** (`/contact`)
   - Professional contact form
   - GitHub integration
   - Social links

### Technical Features
- **Responsive Design**: Mobile-first approach
- **Theme Toggle**: Smooth transitions between dark/light modes
- **SEO Optimization**: Meta tags, structured data
- **Performance**: Optimized images, lazy loading
- **Accessibility**: ARIA labels, keyboard navigation
- **Easy Expansion**: Modular component system

## Project Structure
```
doveai-productions/
├── package.json
├── server.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── theme-toggle.js
│   │   └── main.js
│   └── images/
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   ├── footer.ejs
│   │   └── navigation.ejs
│   ├── layouts/
│   │   └── main-layout.ejs
│   ├── index.ejs
│   ├── about.ejs
│   ├── tools.ejs
│   ├── blog.ejs
│   └── contact.ejs
└── data/
    ├── tools.json
    └── posts.json
```

## Content Strategy

### Homepage Content
- **Hero Headline**: "Crafting AI Solutions for the Modern Network Engineer"
- **Subheadline**: "Transforming complex networking challenges into elegant AI-powered tools"
- **Introduction**: Brief story about the +5 network engineer leveraging AI for productivity

### Tools Section
- Network automation scripts
- AI-powered log analyzers
- Configuration generators
- Monitoring dashboards
- Each tool with GitHub link and live demo

### Blog Topics
- "How AI Changed My Network Engineering Workflow"
- "Building AI Tools for Cisco Configuration Management"
- "Automating Network Documentation with LLMs"
- "From CLI to AI: A Network Engineer's Journey"

## Development Phases

### Phase 1: Foundation (Days 1-2)
- Set up Node.js project structure
- Configure Tailwind v4 with custom themes
- Create basic layout system
- Implement theme toggle functionality

### Phase 2: Core Pages (Days 3-4)
- Build homepage with hero section
- Create about page with personal story
- Implement responsive navigation
- Add footer with GitHub links

### Phase 3: Content Sections (Days 5-6)
- Build tools showcase with GitHub integration
- Create blog section with post templates
- Add contact form functionality
- Implement SEO optimization

### Phase 4: Polish & Launch (Day 7)
- Test responsiveness across devices
- Optimize performance
- Add final animations and interactions
- Deploy to production

## GitHub Integration
- Direct links to repositories
- GitHub API integration for project stats
- README badges and shields
- Contribution graphs display

## Modern Design Elements
- Glassmorphism effects
- Smooth animations and transitions
- Gradient backgrounds
- Hover effects and micro-interactions
- Modern typography (Inter, JetBrains Mono)
- Icon system with Heroicons

## Next Steps
1. Switch to Code mode to begin implementation
2. Set up Node.js project with dependencies
3. Configure Tailwind CSS v4
4. Start building the homepage