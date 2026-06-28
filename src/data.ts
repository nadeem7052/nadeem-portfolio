import { Project, Service, Skill } from './types';

export const featuredProjects: Project[] = [
  {
    id: 'ganpati-traders',
    title: 'Ganpati Traders',
    category: 'Wholesale Kirana Business Website',
    description: 'A modern and responsive business website developed for Ganpati Traders, a wholesale kirana merchant. The website helps customers quickly explore products, contact the business through WhatsApp, find the shop location and build trust with a professional online presence.',
    highlights: [
      'Fully Responsive Design',
      'WhatsApp Integration',
      'Google Maps Location',
      'Product Showcase',
      'Fast Loading Performance',
      'Mobile Friendly',
      'SEO Ready'
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite', 'Netlify'],
    liveUrl: 'https://ganpatitrader.netlify.app/',
  }
];

export const skills: Skill[] = [
  {
    category: 'Frontend Development',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React (Learning)', 'Responsive Design', 'Tailwind CSS']
  },
  {
    category: 'AI Development Tools',
    items: ['Google AI Studio', 'ChatGPT', 'GitHub Copilot', 'Prompt Engineering', 'UI Prototyping', 'AI-assisted Development']
  },
  {
    category: 'Deployment & Tools',
    items: ['Git & GitHub', 'Netlify', 'Vite', 'VS Code', 'Basic SEO', 'Performance Optimization']
  }
];

export const services: Service[] = [
  {
    id: 'web-dev',
    title: 'Custom Web Development',
    description: 'Building scalable, secure, and highly performant web applications tailored to your specific business requirements.',
    icon: 'Code'
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Solutions',
    description: 'Creating robust online stores with secure payment gateways, cart management, and intuitive inventory systems.',
    icon: 'ShoppingCart'
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Integration',
    description: 'Transforming beautiful designs into pixel-perfect, interactive, and accessible user interfaces that engage users.',
    icon: 'Layout'
  }
];
