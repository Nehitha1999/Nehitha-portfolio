import {
  Code2,
  Atom,
  Sparkles,
  Database,
  Wrench,
  Gauge,
  Globe,
  Building2,
  BarChart3,
  Palette,
  Monitor,
  Search,
  PencilRuler,
  PenTool,
  TestTube2,
  Rocket,
  LifeBuoy,
  Star,
  Zap,
  ShieldCheck,
  Layers,
  Accessibility,
  Search as SearchIcon,
  Clock,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';

export const WHATSAPP_NUMBER = '919999999999';
export const WHATSAPP_MESSAGE =
  'Hello Nehitha,\n\nI visited your portfolio and I\u2019m interested in building a website for my business.\n\nI would like to discuss my project.';
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
export const EMAIL_ADDRESS = 'nehitha@example.com';
export const LINKEDIN_URL = 'https://linkedin.com/in/nehitha';

export const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
export const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
export const EMAILJS_AUTO_REPLY_TEMPLATE_ID = 'YOUR_AUTO_REPLY_TEMPLATE_ID';
export const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export type Stat = { value: string; label: string; suffix?: string };

export const stats: Stat[] = [
  { value: '3', label: 'Professional Projects', suffix: '+' },
  { value: '100', label: 'Responsive Design', suffix: '%' },
  { value: '15', label: 'Technologies', suffix: '+' },
  { value: '20', label: 'Years Young', suffix: '' },
];

export type SkillCategory = {
  id: string;
  title: string;
  icon: LucideIcon;
  accent: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    icon: Code2,
    accent: 'from-indigo-500 to-blue-500',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: Atom,
    accent: 'from-cyan-500 to-teal-500',
    skills: ['React', 'Vite', 'Next.js', 'Tailwind CSS', 'Shadcn UI', 'Bootstrap', 'Redux Toolkit', 'React Router'],
  },
  {
    id: 'animation',
    title: 'Animation',
    icon: Sparkles,
    accent: 'from-fuchsia-500 to-pink-500',
    skills: ['Framer Motion', 'GSAP', 'Three.js'],
  },
  {
    id: 'backend-skills',
    title: 'Backend Skills',
    icon: Database,
    accent: 'from-emerald-500 to-green-500',
    skills: ['REST API', 'API Integration']
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: Wrench,
    accent: 'from-amber-500 to-orange-500',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Vercel', 'Netlify'],
  },
];

export type Project = {
  id: string;
  title: string;
  tagline: string;
  category: string;
  description: string;
  features: string[];
  highlights: string[];
  tags: string[];
  liveUrl: string;
  gradient: string;
  accentColor: string;
  screenshot: string;
  emoji: string;
  caseStudy: {
    overview: string;
    problem: string;
    solution: string;
    research: string;
    planning: string;
    uiDesign: string;
    development: string;
    challenges: string;
    results: string;
    technologies: string[];
  };
};

export const projects: Project[] = [
  {
    id: 'bakery',
    title: 'Premium Bakery Website',
    tagline: 'Elegant storefront for modern bakeries',
    category: 'E-Commerce / Bakery',
    description:
      'A premium bakery management website designed for modern bakeries. Features an elegant storefront, product catalog, online ordering, category browsing, featured products, customer testimonials, responsive UI, and a beautiful shopping experience.',
    features: [
      'Beautiful Landing Page',
      'Product Showcase',
      'Category Filtering',
      'Online Ordering UI',
      'Featured Products',
      'Responsive Design',
      'Modern Animations',
      'Premium UI Components',
    ],
    highlights: [
      'Modern UI/UX',
      'Fully Responsive',
      'Performance Optimized',
      'Built with React + TypeScript + Tailwind CSS + API integration',
      'Production-Ready Architecture',
    ],
    tags: ['React', 'Tailwind CSS', 'API integration', 'Framer Motion'],
    liveUrl: 'https://sweet-crumble-artisan-bakery.vercel.app/',
    gradient: 'from-amber-500 via-orange-500 to-rose-500',
    accentColor: 'hsl(35 90% 55%)',
    screenshot: '/images/projects/image.png',
    emoji: '🥐',
    caseStudy: {
      overview:
        'A complete digital storefront for a modern bakery, blending warm visual branding with a smooth, conversion-focused shopping experience.',
      problem:
        'The bakery had no online presence and relied entirely on walk-in customers. They needed a way to showcase products, attract online orders, and communicate their premium brand.',
      solution:
        'A responsive React-based storefront with a curated product catalog, category filtering, featured items, and a frictionless ordering UI — all wrapped in a warm, appetizing design system.',
      research:
        'Analyzed top bakery and food-delivery websites to identify layout patterns, color psychology for food brands, and the friction points users face when ordering online.',
      planning:
        'Mapped the user journey from landing to checkout, defined content structure, and wireframed key pages including home, catalog, product detail, and testimonials.',
      uiDesign:
        'Crafted a warm palette of amber, cream, and chocolate tones with glassmorphic product cards, smooth hover states, and appetizing imagery placement.',
      development:
        'Built with React, TypeScript, and Tailwind CSS. Used Framer Motion for page transitions and micro-interactions. API integration listed as a backend skill for data modeling.',
      challenges:
        'Balancing visual richness with performance — keeping the image-heavy storefront fast through lazy loading, code splitting, and optimized assets.',
      results:
        'A polished, production-ready storefront that elevates the bakery brand and provides a delightful, responsive online ordering experience.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'API integration', 'Vite'],
    },
  },
  // {
  //   id: 'fitness',
  //   title: 'Premium Fitness Gym Website',
  //   tagline: 'Motivational experience for fitness centers',
  //   category: 'Fitness / Gym',
  //   description:
  //     'A modern gym and fitness website created to help fitness centers showcase memberships, trainers, workout programs, schedules, and transformation stories with engaging animations and a professional fitness experience.',
  //   features: [
  //     'Membership Plans',
  //     'Personal Trainers',
  //     'Workout Programs',
  //     'BMI Calculator UI',
  //     'Class Schedule',
  //     'Success Stories',
  //     'Contact & Inquiry Form',
  //     'Fully Responsive Design',
  //   ],
  //   highlights: [
  //     'Modern UI/UX',
  //     'Fully Responsive',
  //     'Performance Optimized',
  //     'Built with React + TypeScript + Tailwind CSS + API integration',
  //     'Production-Ready Architecture',
  //   ],
  //   tags: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
  //   liveUrl: '#',
  //   gradient: 'from-lime-500 via-emerald-500 to-teal-500',
  //   accentColor: 'hsl(160 75% 45%)',
  //   screenshot: '/images/projects/fitness.png',
  //   emoji: '🏋️',
  //   caseStudy: {
  //     overview:
  //       'A high-energy, motivational website for a fitness center — designed to convert visitors into members through immersive visuals and clear program communication.',
  //     problem:
  //       'The gym struggled to communicate its offerings online. Membership plans, trainer profiles, and class schedules were scattered and hard to navigate.',
  //     solution:
  //       'A single, responsive platform with membership tiers, trainer spotlights, workout programs, a BMI calculator, class schedules, and transformation stories.',
  //     research:
  //       'Studied leading fitness brands to understand motivational design language, conversion-focused membership layouts, and how to present schedules clearly.',
  //     planning:
  //       'Structured the site around the member journey: discover → explore programs → meet trainers → choose membership → contact. Wireframed each step.',
  //     uiDesign:
  //       'Used a bold, energetic palette of lime, emerald, and teal with strong typography, dynamic imagery, and motion that reinforces motivation.',
  //     development:
  //       'React + TypeScript with GSAP for scroll-triggered animations and Framer Motion for component-level interactions. Fully responsive across devices.',
  //     challenges:
  //       'Creating a sense of energy and motion without overwhelming the user or hurting performance — balanced animation density with smooth 60fps scrolling.',
  //     results:
  //       'A motivational, conversion-ready fitness website that clearly communicates offerings and drives membership inquiries.',
  //     technologies: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Vite'],
  //   },
  // },
  {
    id: 'restaurant',
    title: 'Premium Restaurant Website',
    tagline: 'Full-stack dining & analytics platform',
    category: 'Restaurant / Dashboard',
    description:
      'A modern restaurant management website crafted for an Indian restaurant. It includes an elegant menu showcase, online table reservation, food ordering, chef highlights, customer reviews, sales dashboard, analytics cards, and premium UI.',
    features: [
      'Premium Food Menu',
      'Table Reservation',
      'Online Ordering',
      'Sales Dashboard',
      'Daily Reports',
      'Weekly Reports',
      'Customer Reviews',
      'Responsive Design',
      'Modern Dashboard UI',
    ],
    highlights: [
      'Modern UI/UX',
      'Fully Responsive',
      'Performance Optimized',
      'Built with React + TypeScript + Tailwind CSS + API integration',
      'Production-Ready Architecture',
    ],
    tags: ['React', 'TypeScript', 'API integration', 'Recharts'],
    liveUrl: 'https://spice-garden-restaurant-gilt.vercel.app/',
    gradient: 'from-red-500 via-rose-500 to-fuchsia-500',
    accentColor: 'hsl(350 85% 55%)',
    screenshot: '/images/projects/imagecopy.png',
    emoji: '🍽️',
    caseStudy: {
      overview:
        'A comprehensive restaurant platform combining a beautiful customer-facing site with a powerful analytics dashboard for daily and weekly sales insights.',
      problem:
        'The restaurant needed both a customer-facing experience (menu, reservations, ordering) and an internal dashboard to track sales, reviews, and performance.',
      solution:
        'A dual-interface website: an elegant storefront for diners and a modern analytics dashboard with daily/weekly reports, charts, and KPI cards.',
      research:
        'Researched restaurant UX patterns for menu browsing, reservation flows, and the data visualization needs of restaurant operators.',
      planning:
        'Separated the experience into customer flows and admin dashboard, defining data structures for menu items, reservations, orders, and sales metrics.',
      uiDesign:
        'Designed a rich, appetizing palette of red, rose, and fuchsia for the storefront, and a clean dark dashboard with data viz for analytics.',
      development:
        'Built with React, TypeScript, and Recharts for data visualization. API integration listed as a backend skill for data modeling and API design.',
      challenges:
        'Integrating a data-rich dashboard alongside a visually rich storefront while keeping both fast, responsive, and cohesive in design language.',
      results:
        'A production-grade restaurant platform that enhances the dining experience and gives operators real business insight through analytics.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'API integration', 'Framer Motion'],
    },
  },
  {
    id: 'shreecare',
    title: 'ShreeCare Medical Clinic Website',
    tagline: 'Premium healthcare digital experience',
    category: 'Healthcare Website',
    description:
      'A premium medical clinic website designed for modern healthcare providers. The website offers an intuitive appointment booking experience, detailed doctor profiles, medical services, health packages, patient testimonials, emergency contact information, and a clean, trustworthy user interface. Built with a responsive layout, modern animations, and performance-focused architecture, it delivers a professional digital experience for patients while helping clinics establish a strong online presence.',
    features: [
      'Modern Healthcare Landing Page',
      'Online Appointment Booking',
      'Doctor Profiles',
      'Medical Services Showcase',
      'Health Packages',
      'Patient Testimonials',
      'Emergency Contact Section',
      'Responsive Design',
      'SEO Optimized',
      'Premium UI/UX',
      'Smooth Animations',
      'Contact Form Integration',
    ],
    highlights: [
      'Modern UI/UX',
      'Fully Responsive',
      'Performance Optimized',
      'Built with React + TypeScript + Tailwind CSS',
      'Production-Ready Architecture',
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://shreecare-medical-clinic.vercel.app/',
    gradient: 'from-sky-500 via-cyan-500 to-teal-500',
    accentColor: 'hsl(190 85% 50%)',
    screenshot: '/images/projects/shreecare.png',
    emoji: '🏥',
    caseStudy: {
      overview:
        'A comprehensive medical clinic platform that helps healthcare providers establish a trusted online presence while giving patients a seamless way to book appointments and access care information.',
      problem:
        'The clinic needed a professional, trustworthy online presence where patients could easily book appointments, learn about services and doctors, and find emergency contact information.',
      solution:
        'A clean, modern healthcare website with intuitive appointment booking, detailed doctor profiles, medical service showcases, health packages, and patient testimonials.',
      research:
        'Researched healthcare UX patterns for appointment booking, doctor profiles, and the trust signals patients look for in a medical provider website.',
      planning:
        'Structured the experience around patient needs: quick appointment access, clear service information, doctor credibility, and emergency contacts.',
      uiDesign:
        'Designed a calming, trustworthy palette of sky blue, cyan, and teal with clean whitespace and medical-grade clarity.',
      development:
        'Built with React, TypeScript, and Tailwind CSS. Framer Motion powers smooth, reassuring animations throughout the patient journey.',
      challenges:
        'Balancing a warm, welcoming feel with the clinical trust and professionalism patients expect from a healthcare provider.',
      results:
        'A production-grade healthcare platform that enhances patient experience and helps the clinic establish a strong, credible online presence.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'API integration'],
    },
  },
];

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
};

export const services: Service[] = [
  { title: 'Business Website Development', description: 'Modern business websites for restaurants, gyms, clinics, bakeries, salons, and startups with responsive layouts and premium UI.', icon: Building2, accent: 'from-blue-500 to-indigo-500' },
  { title: 'Landing Page Development', description: 'High-converting landing pages optimized for marketing campaigns, product launches, and lead generation.', icon: Rocket, accent: 'from-cyan-500 to-blue-500' },
  { title: 'Dashboard Development', description: 'Modern admin dashboards with analytics, reports, charts, CRUD operations, authentication, and role-based access.', icon: BarChart3, accent: 'from-fuchsia-500 to-pink-500' },
  { title: 'Website Redesign', description: 'Transform outdated websites into modern, responsive, premium user experiences.', icon: Palette, accent: 'from-violet-500 to-purple-500' },
  { title: 'API integration Integration', description: 'Authentication, database integration, storage, real-time data, contact forms, and backend functionality using API integration.', icon: Database, accent: 'from-emerald-500 to-green-500' },
  { title: 'UI Implementation', description: 'Convert Figma designs into pixel-perfect React applications with reusable components and smooth animations.', icon: Monitor, accent: 'from-amber-500 to-orange-500' },
];

export type ProcessStep = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const processSteps: ProcessStep[] = [
  { title: 'Discover', description: 'Understand your goals, audience, and vision for the project.', icon: Search },
  { title: 'Research', description: 'Analyze competitors, trends, and best practices in your industry.', icon: SearchIcon },
  { title: 'Wireframe', description: 'Map the structure and user flow with low-fidelity wireframes.', icon: PencilRuler },
  { title: 'UI Design', description: 'Craft a premium visual design system tailored to your brand.', icon: PenTool },
  { title: 'Development', description: 'Build with clean, modern, type-safe React and TypeScript code.', icon: Code2 },
  { title: 'Testing', description: 'Test across browsers, devices, and screen sizes for consistency.', icon: TestTube2 },
  { title: 'Deployment', description: 'Deploy to Vercel or Netlify with optimized performance.', icon: Rocket },
  { title: 'Support', description: 'Ongoing maintenance, updates, and improvements post-launch.', icon: LifeBuoy },
];

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  rating: number;
  text: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Arjun Mehta',
    role: 'Founder',
    company: 'Crust & Co. Bakery',
    rating: 5,
    text: 'Nehitha transformed our bakery&apos;s online presence. The website is stunning, fast, and our online orders have never been smoother. Truly premium work.',
    avatar: 'AM',
  },
  {
    name: 'Priya Sharma',
    role: 'Marketing Director',
    company: 'FitLife Gym',
    rating: 5,
    text: 'The fitness website Nehitha built exceeded our expectations. The animations are smooth, the design is motivating, and our membership inquiries doubled.',
    avatar: 'PS',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Owner',
    company: 'Spice Garden Restaurant',
    rating: 5,
    text: 'From the elegant menu to the sales dashboard, every detail is polished. Nehitha delivered a product that feels like it belongs to a top agency.',
    avatar: 'RK',
  },
  {
    name: 'Sneha Reddy',
    role: 'Startup Founder',
    company: 'Bloom Labs',
    rating: 5,
    text: 'Working with Nehitha was effortless. She understood our vision instantly and delivered a landing page that converted visitors from day one.',
    avatar: 'SR',
  },
  {
    name: 'Vikram Singh',
    role: 'Product Manager',
    company: 'Nexus Digital',
    rating: 5,
    text: 'Clean code, beautiful UI, and delivered ahead of schedule. Nehitha is easily one of the most talented young developers I&apos;ve worked with.',
    avatar: 'VS',
  },
];

export type PricingPlan = {
  name: string;
  price: string;
  priceNote?: string;
  delivery: string;
  features: string[];
  popular: boolean;
  accent: string;
  cta: string;
};

export const pricingPlans: PricingPlan[] = [
   {
    name: 'Landing page',
    price: '₹2,999',
    delivery: '3–5 Days',
    features: ['1 Pages','automtic email' ,'Responsive Design', 'Contact Form', 'Basic SEO', 'Mobile Optimization', 'Delivery in 3–5Days', '1 Free Revisions'],
    popular: false,
    accent: 'from-cyan-500 to-blue-500',
    cta: 'Get Started',
  },
  {
    name: 'Starter Website',
    price: '₹4,999',
    delivery: '5–7 Days',
    features: ['Up to 5 Pages', 'Responsive Design','Automatic email' ,'Contact Form', 'Basic SEO', 'Performance Optimization', 'Delivery in 5–7 Days', '2 Free Revisions'],
    popular: false,
    accent: 'from-cyan-500 to-blue-500',
    cta: 'Get Started',
  },
  {
    name: 'Professional Business Website',
    price: '₹9,999',
    delivery: '2–3 Weeks',
    features: ['Up to 12 Pages', 'Premium UI/UX', 'Admin Dashboard', 'API integration Integration', 'Authentication', 'CRUD Operations', 'Performance Optimization', 'SEO Optimization', 'Responsive Design', 'Deployment', '30 Days Support', '5 Free Revisions'],
    popular: true,
    accent: 'from-indigo-500 to-fuchsia-500',
    cta: 'Hire Me',
  },
  {
    name: 'Premium Custom Web Application',
    price: '₹14,999',
    priceNote: 'Starting from',
    delivery: 'Custom Timeline',
    features: ['Fully Custom Solution', 'Advanced Dashboard', 'Authentication', 'API integration Backend', 'Real-time Features', 'API Integration', 'Premium Animations', 'Performance Optimization', 'Deployment', '60 Days Support', 'Unlimited Consultation'],
    popular: false,
    accent: 'from-amber-500 to-rose-500',
    cta: "Let's Talk",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  { question: 'What types of websites do you build?', answer: 'I build premium business websites, restaurant websites, bakery websites, gym websites, medical clinic websites, portfolios, landing pages, dashboards, and custom web applications tailored to business needs.' },
  { question: 'What do you need before we get started?', answer: 'I need your business requirements, logo, branding assets, content, preferred color scheme, feature list, and any design inspiration or reference websites.' },
  { question: 'How does the project development process work?', answer: 'The process includes requirement gathering, UI/UX planning, development, testing, client review, revisions, deployment, and post-launch support to ensure a smooth and successful delivery.' },
  { question: 'What is the starting price for a project?', answer: 'Business websites start from \u20b99,999. The final cost depends on the project scope, features, design complexity, and timeline.' },
  { question: 'Can you build a website from my Figma or Adobe XD design?', answer: 'Yes. I can convert your Figma or Adobe XD designs into fully responsive, pixel-perfect React applications.' },
  { question: 'Will my website work on mobile devices?', answer: 'Yes. Every website is fully responsive and optimized for desktop, tablet, and mobile devices.' },
  { question: 'Can I request additional features after the project starts?', answer: 'Absolutely. New features can be added at any stage after discussing the updated requirements and timeline.' },
  { question: 'Will I own the website after completion?', answer: 'Yes. Once the project is completed and payment is finalized, you receive full ownership of the source code and project files.' },
  { question: 'Do you provide website maintenance?', answer: 'Yes. I offer ongoing maintenance, updates, bug fixes, and performance improvements after project delivery.' },
  { question: 'Why should I choose you?', answer: 'I focus on building premium, modern, responsive, and high-performance web applications with clean code, beautiful UI/UX, and scalable architecture that help businesses grow online.' },
];

export type DashboardMetric = {
  label: string;
  value: string;
  suffix?: string;
  icon: LucideIcon;
  accent: string;
};

export const dashboardMetrics: DashboardMetric[] = [
  { label: 'Projects Completed', value: '3', suffix: '+', icon: Layers, accent: 'from-indigo-500 to-blue-500' },
  { label: 'Client Satisfaction', value: '100', suffix: '%', icon: Star, accent: 'from-amber-500 to-orange-500' },
  { label: 'Responsive Score', value: '100', suffix: '%', icon: Smartphone, accent: 'from-cyan-500 to-teal-500' },
  { label: 'Performance Score', value: '98', suffix: '%', icon: Zap, accent: 'from-lime-500 to-emerald-500' },
  { label: 'UI Quality', value: '99', suffix: '%', icon: Palette, accent: 'from-fuchsia-500 to-pink-500' },
  { label: 'Experience Level', value: '2', suffix: '+ yrs', icon: Gauge, accent: 'from-rose-500 to-red-500' },
];

export const dashboardBars = [
  { label: 'Jan', value: 40 },
  { label: 'Feb', value: 65 },
  { label: 'Mar', value: 50 },
  { label: 'Apr', value: 75 },
  { label: 'May', value: 85 },
  { label: 'Jun', value: 70 },
  { label: 'Jul', value: 95 },
];

export const dashboardRings = [
  { label: 'React', value: 95, color: 'hsl(190 95% 52%)' },
  { label: 'TypeScript', value: 90, color: 'hsl(220 85% 65%)' },
  { label: 'Tailwind', value: 98, color: 'hsl(160 75% 50%)' },
  { label: 'Animation', value: 88, color: 'hsl(280 75% 65%)' },
];

export type HireReason = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const hireReasons: HireReason[] = [
  { title: 'Responsive Development', description: 'Flawless from 320px mobile to 4K displays, mobile-first.', icon: Smartphone },
  { title: 'Modern UI', description: 'Glassmorphism, gradients, and micro-interactions that feel alive.', icon: Sparkles },
  { title: 'Pixel Perfect', description: 'Every element matches the design with surgical precision.', icon: Layers },
  { title: 'Performance Optimized', description: 'Lazy loading, code splitting, and sub-second load times.', icon: Zap },
  { title: 'Clean Code', description: 'Type-safe, readable, and structured for long-term maintainability.', icon: Code2 },
  { title: 'Reusable Components', description: 'Composable architecture built to scale with your product.', icon: Layers },
  { title: 'SEO Friendly', description: 'Semantic markup, meta tags, and optimized content structure.', icon: SearchIcon },
  { title: 'Accessibility', description: 'WCAG-compliant, keyboard-navigable, and screen-reader friendly.', icon: Accessibility },
  { title: 'Cross Browser Support', description: 'Tested across Chrome, Firefox, Safari, and Edge.', icon: Globe },
  { title: 'Fast Delivery', description: 'Agile workflow with clear milestones and on-time launches.', icon: Clock },
];

// Re-export icons used in components
export { ShieldCheck };
