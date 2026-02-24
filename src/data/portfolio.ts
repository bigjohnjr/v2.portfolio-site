export const personalInfo = {
  name: "John White",
  title: "Front End Engineer",
  location: "Austin, TX",
  yearsExperience: "9+",
  bio:
    "Front End Engineer with over 9 years of experience building high-performance, responsive web applications. I specialize in turning complex designs into clean, accessible, and blazing-fast experiences, from crafting custom WordPress themes to architecting modern React applications.",
  linkedin: "https://www.linkedin.com/in/john-white-developer/",
  github: "https://github.com/bigjohnjr",
  resumeUrl: "/John_White_Resume.pdf",
};

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string;
  tech: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Intellibright",
    role: "Lead Front End Developer",
    period: "Oct 2020 – Oct 2025",
    description:
      "Oversaw development of ~20 client websites and built 6 sites from design to completion. Collaborated with Digital Strategy and SEO teams to maximize goal completion, improving GTMetrix page speed scores from C/D to A/B on both desktop and mobile.",
    tech: ["HTML5", "CSS3", "JavaScript", "WordPress", "SEO", "Performance"],
  },
  {
    company: "Prove",
    role: "Front End Developer",
    period: "Sep 2018 – Aug 2020",
    description:
      "Architected and built sites using Craft CMS and WordPress. Grew and customized Shopify stores with Liquid and Shopify Apps. Mentored junior developers on HTML5, CSS3, Bootstrap 4, and CSS architecture.",
    tech: ["Craft CMS", "WordPress", "Shopify", "Liquid", "Bootstrap 4"],
  },
  {
    company: "GrowthMed, Inc.",
    role: "Front End Developer",
    period: "Jul 2018 – Sep 2018",
    description:
      "Built responsive WordPress sites using Bootstrap 3, CSS3, HTML5, and jQuery. Formatted page layouts for improved SEO rankings.",
    tech: ["WordPress", "Bootstrap 3", "jQuery", "HTML5", "CSS3"],
  },
  {
    company: "Firmitive Consulting",
    role: "Front End Developer",
    period: "Dec 2017 – Jul 2018",
    description:
      "Built reusable React components connected to the Redux store. Integrated React-Bootstrap for responsive layouts and event handling.",
    tech: ["React", "Redux", "React-Bootstrap", "JavaScript"],
  },
  {
    company: "Centerfield Corporation",
    role: "Front End Developer",
    period: "Aug 2016 – Jan 2018",
    description:
      "Built custom WordPress themes for diverse clients. Used SASS and Grunt.js to compile SCSS and minify assets. Implemented Critical CSS and image lazy loading for significantly faster load speeds.",
    tech: ["WordPress", "SASS", "Grunt.js", "Critical CSS", "jQuery"],
  },
];

export interface ProjectItem {
  name: string;
  description: string;
  url: string;
  category: "Personal" | "Client";
  tech: string[];
  accent: string;
}

export const projects: ProjectItem[] = [
  {
    name: "Amazon Clone",
    description:
      "Full-featured e-commerce clone with product listings, shopping cart, and checkout flow built in React with Firebase backend.",
    url: "https://ecommerce-app-1121b.web.app/",
    category: "Personal",
    tech: ["React", "Firebase", "Context API", "CSS3"],
    accent: "#f59e0b",
  },
  {
    name: "Pokédex App",
    description:
      "Interactive Pokédex fetching live data from the PokéAPI with search, filtering, and detailed Pokémon stat views.",
    url: "https://velvety-fairy-1ac304.netlify.app/",
    category: "Personal",
    tech: ["React", "PokéAPI", "Hooks", "CSS3"],
    accent: "#ef4444",
  },
  {
    name: "DAOU Vineyards",
    description:
      "Premium winery website with immersive storytelling, WooCommerce integration, and top-tier GTMetrix performance scores.",
    url: "https://daouvineyards.com/",
    category: "Client",
    tech: ["WordPress", "WooCommerce", "CSS3", "JavaScript"],
    accent: "#dc2626",
  },
  {
    name: "Andrew Wolin, M.D.",
    description:
      "Professional medical practice site with clean UX, appointment request flow, and strong on-page SEO.",
    url: "https://awolin.com/",
    category: "Client",
    tech: ["WordPress", "HTML5", "CSS3", "PHP"],
    accent: "#0ea5e9",
  },
  {
    name: "MOBS Shoes",
    description:
      "Shopify-powered footwear e-commerce store with custom Liquid templates and optimized product page performance.",
    url: "https://mobsdesign.com/",
    category: "Client",
    tech: ["Shopify", "Liquid", "CSS3", "JavaScript"],
    accent: "#10b981",
  },
];

export const skills: Record<string, string[]> = {
  "Core Languages": ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "PHP"],
  "Frameworks & Libraries": ["React", "Next.js", "Redux", "jQuery"],
  Styling: ["Tailwind CSS", "SASS/SCSS", "CSS Animations", "Bootstrap"],
  "CMS & E-commerce": ["WordPress", "Shopify", "Craft CMS", "WooCommerce"],
  "Tooling & Build": ["Git", "Webpack", "Grunt.js", "npm"],
  "Performance & Quality": [
    "Web Vitals",
    "Lighthouse",
    "Critical CSS",
    "Lazy Loading",
    "Accessibility (WCAG)",
    "SEO",
  ],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const sectionIds = [
  "about",
  "experience",
  "projects",
  "skills",
  "contact",
];
