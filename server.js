const express = require('express');
const path = require('path');
const helmet = require('helmet');
const compression = require('compression');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "https://api.github.com"]
    }
  }
}));

// Compression middleware
app.use(compression());

// CORS middleware
app.use(cors());

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Sample data for tools and blog posts
const toolsData = [
  {
    id: 1,
    name: "Network Config Generator",
    description: "AI-powered Cisco configuration generator that creates optimized network configurations based on requirements.",
    technologies: ["Python", "OpenAI API", "Cisco IOS"],
    githubUrl: "https://github.com/ntovarsolorzano/network-config-ai",
    demoUrl: "#",
    featured: true
  },
  {
    id: 2,
    name: "Log Analyzer Pro",
    description: "Intelligent log analysis tool that identifies patterns and anomalies in network logs using machine learning.",
    technologies: ["Node.js", "TensorFlow.js", "React"],
    githubUrl: "https://github.com/ntovarsolorzano/log-analyzer-pro",
    demoUrl: "#",
    featured: true
  },
  {
    id: 3,
    name: "Network Automation Suite",
    description: "Comprehensive automation toolkit for network engineers with AI-assisted troubleshooting capabilities.",
    technologies: ["Python", "Ansible", "FastAPI"],
    githubUrl: "https://github.com/ntovarsolorzano/network-automation",
    demoUrl: "#",
    featured: false
  }
];

const blogPosts = [
  {
    id: 1,
    title: "How AI Transformed My Network Engineering Workflow",
    excerpt: "Discover how integrating AI tools into daily network operations increased productivity by 300% and reduced troubleshooting time significantly.",
    date: "2024-01-15",
    readTime: "8 min read",
    tags: ["AI", "Network Engineering", "Productivity"],
    featured: true
  },
  {
    id: 2,
    title: "Building AI-Powered Configuration Management",
    excerpt: "A deep dive into creating intelligent configuration management systems that learn from network patterns and optimize automatically.",
    date: "2024-01-08",
    readTime: "12 min read",
    tags: ["AI", "Configuration Management", "Automation"],
    featured: true
  },
  {
    id: 3,
    title: "From CLI to AI: A Network Engineer's Journey",
    excerpt: "My personal journey from traditional command-line network management to AI-assisted operations and the lessons learned along the way.",
    date: "2024-01-01",
    readTime: "6 min read",
    tags: ["Career", "AI", "Personal Story"],
    featured: false
  }
];

// Routes
app.get('/', (req, res) => {
  const featuredTools = toolsData.filter(tool => tool.featured);
  const featuredPosts = blogPosts.filter(post => post.featured);
  
  res.render('layouts/main-layout', {
    title: 'DoveAI Productions - AI Solutions for Network Engineers',
    page: 'index',
    featuredTools,
    featuredPosts,
    currentPage: 'home'
  });
});

app.get('/about', (req, res) => {
  res.render('layouts/main-layout', {
    title: 'About - DoveAI Productions',
    page: 'about',
    currentPage: 'about'
  });
});

app.get('/tools', (req, res) => {
  res.render('layouts/main-layout', {
    title: 'Tools & Projects - DoveAI Productions',
    page: 'tools',
    tools: toolsData,
    currentPage: 'tools'
  });
});

app.get('/blog', (req, res) => {
  res.render('layouts/main-layout', {
    title: 'Blog - DoveAI Productions',
    page: 'blog',
    posts: blogPosts,
    currentPage: 'blog'
  });
});

app.get('/blog/:id', (req, res) => {
  const postId = parseInt(req.params.id);
  const post = blogPosts.find(p => p.id === postId);
  
  if (!post) {
    return res.status(404).render('layouts/main-layout', {
      title: 'Post Not Found - DoveAI Productions',
      page: '404',
      currentPage: 'blog'
    });
  }
  
  res.render('layouts/main-layout', {
    title: `${post.title} - DoveAI Productions`,
    page: 'blog-post',
    post,
    currentPage: 'blog'
  });
});

app.get('/contact', (req, res) => {
  res.render('layouts/main-layout', {
    title: 'Contact - DoveAI Productions',
    page: 'contact',
    query: req.query,
    currentPage: 'contact'
  });
});

// Contact form submission
app.post('/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  
  // In a real application, you would process the form data here
  // For now, we'll just redirect back with a success message
  console.log('Contact form submission:', { name, email, subject, message });
  
  res.redirect('/contact?success=true');
});

// API endpoint for GitHub integration
app.get('/api/github-stats', async (req, res) => {
  try {
    // In a real application, you would fetch actual GitHub stats here
    const mockStats = {
      publicRepos: 15,
      followers: 42,
      following: 28,
      totalStars: 156
    };
    
    res.json(mockStats);
  } catch (error) {
    console.error('Error fetching GitHub stats:', error);
    res.status(500).json({ error: 'Failed to fetch GitHub stats' });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('layouts/main-layout', {
    title: 'Page Not Found - DoveAI Productions',
    page: '404',
    currentPage: ''
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('layouts/main-layout', {
    title: 'Server Error - DoveAI Productions',
    page: '500',
    currentPage: ''
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 DoveAI Productions server running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;