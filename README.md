# DoveAI Productions Website

A modern, responsive website built with Node.js and custom CSS featuring the "Nocturn Heavens" dark theme and a complementary light theme. This website showcases AI-powered tools for network engineers and serves as a personal brand platform.

## 🚀 Features

- **Modern Design**: Clean, professional layout with glassmorphism effects
- **Dual Themes**: 
  - **Nocturn Heavens** (Dark): Deep dark blue with electric blue accents
  - **Light Theme**: Gold and dark green with white background
- **Responsive**: Mobile-first design that works on all devices
- **Interactive**: Smooth animations, hover effects, and theme toggle
- **Blog System**: Built-in blog with full article support
- **Contact Form**: Functional contact form with validation
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **GitHub Integration**: Direct links to repositories and project stats

## 🛠 Tech Stack

- **Backend**: Node.js with Express.js
- **Frontend**: HTML5, Custom CSS (Tailwind-inspired), Vanilla JavaScript
- **Template Engine**: EJS
- **Styling**: Custom CSS with CSS variables for theming
- **Icons**: Heroicons (SVG)
- **Fonts**: Inter and JetBrains Mono from Google Fonts

## 📁 Project Structure

```
doveai-productions/
├── package.json                 # Dependencies and scripts
├── server.js                   # Express server configuration
├── tailwind.config.js          # Tailwind configuration (for reference)
├── src/
│   └── input.css               # Source CSS file
├── public/
│   ├── css/
│   │   └── styles.css          # Compiled CSS styles
│   └── js/
│       ├── theme-toggle.js     # Theme switching functionality
│       └── main.js             # Main JavaScript functionality
├── views/
│   ├── layouts/
│   │   └── main-layout.ejs     # Main layout template
│   ├── partials/
│   │   ├── header.ejs          # Header component
│   │   ├── footer.ejs          # Footer component
│   │   └── navigation.ejs      # Navigation component
│   ├── index.ejs               # Homepage
│   ├── about.ejs               # About page
│   ├── tools.ejs               # Tools showcase
│   ├── blog.ejs                # Blog listing
│   ├── blog-post.ejs           # Individual blog post
│   ├── contact.ejs             # Contact page
│   ├── 404.ejs                 # 404 error page
│   └── 500.ejs                 # 500 error page
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd doveai-productions
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

### Development

For development with auto-restart:
```bash
npm run dev
```

## 🎨 Themes

### Nocturn Heavens (Dark Theme)
- **Primary**: Deep dark blue (#0B1426)
- **Secondary**: Midnight blue (#1E293B)
- **Accent**: Electric blue (#3B82F6)
- **Text**: Pure white (#FFFFFF)
- **Highlight**: Cyan (#06B6D4)

### Light Theme
- **Primary**: Gold (#F59E0B)
- **Secondary**: Dark green (#065F46)
- **Background**: Pure white (#FFFFFF)
- **Text**: Dark gray (#1F2937)
- **Accent**: Emerald (#10B981)

## 📱 Pages

- **Homepage** (`/`): Hero section, featured tools, and latest blog posts
- **About** (`/about`): Personal story, skills, and professional timeline
- **Tools** (`/tools`): Showcase of AI-powered networking tools
- **Blog** (`/blog`): Articles about AI and networking
- **Contact** (`/contact`): Contact form and professional information
- **Individual Blog Posts** (`/blog/:id`): Full article content

## 🔧 Customization

### Adding New Pages

1. Create a new EJS file in the `views/` directory
2. Add a route in `server.js`:
```javascript
app.get('/new-page', (req, res) => {
  res.render('layouts/main-layout', {
    title: 'New Page - DoveAI Productions',
    page: 'new-page',
    currentPage: 'new-page'
  });
});
```
3. Update the navigation in `views/partials/navigation.ejs`

### Modifying Themes

Edit the CSS variables in `public/css/styles.css`:
```css
:root {
  --bg-primary: #FFFFFF;
  --text-primary: #1F2937;
  /* ... other variables */
}

.dark {
  --bg-primary: #0B1426;
  --text-primary: #FFFFFF;
  /* ... other variables */
}
```

### Adding New Tools

Update the `toolsData` array in `server.js`:
```javascript
const toolsData = [
  {
    id: 4,
    name: "Your New Tool",
    description: "Description of your tool",
    technologies: ["Technology1", "Technology2"],
    githubUrl: "https://github.com/username/repo",
    demoUrl: "#",
    featured: true
  }
];
```

### Adding Blog Posts

Update the `blogPosts` array in `server.js` and add content to `views/blog-post.ejs`.

## 🌟 Features in Detail

### Theme Toggle
- Automatic detection of system preference
- Manual toggle with smooth transitions
- Persistent storage in localStorage
- Keyboard shortcut: `Ctrl+Shift+T`

### Responsive Design
- Mobile-first approach
- Breakpoints: 640px (sm), 768px (md), 1024px (lg)
- Flexible grid system
- Touch-friendly interactions

### Animations
- Scroll-triggered animations
- Hover effects and micro-interactions
- Smooth page transitions
- Loading states

### SEO Optimization
- Semantic HTML structure
- Meta tags for social sharing
- Structured data markup
- Optimized images and fonts

## 🚀 Deployment

### Environment Variables
Set the following environment variables for production:
- `NODE_ENV=production`
- `PORT=3000` (or your preferred port)

### Production Build
```bash
npm run build
npm start
```

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Contact

- **Website**: [DoveAI Productions](http://localhost:3000)
- **GitHub**: [ntovarsolorzano](https://github.com/ntovarsolorzano)
- **Email**: contact@doveai.productions

---

Built with ❤️ and AI by DoveAI Productions# doveai.cloud
