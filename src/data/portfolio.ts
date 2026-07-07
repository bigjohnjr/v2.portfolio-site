export const personalInfo = {
  name: "John White",
  title: "Front End Engineer",
  location: "Austin, TX",
  yearsExperience: "9+",
  bio:
    "Front End Engineer with over 9 years of experience building high-performance, responsive web applications. I specialize in turning complex designs into clean, accessible, and blazing-fast experiences, from crafting custom WordPress themes to building Webflow websites to architecting modern React applications.",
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
    period: "Oct 2020 – Present",
    description:
      "Oversaw development of ~20 client websites and built 6 sites from design to completion. Collaborated with Digital Strategy and SEO teams to maximize goal completion, improving GTMetrix page speed scores from C/D to A/B on both desktop and mobile.",
    tech: [
      "React",
      "JavaScript",
      "CSS",
      "AWS",
      "HTML",
      "jQuery",
      "WordPress",
      "Webflow",
      "PHP",
    ],
  },
  {
    company: "Prove",
    role: "Senior Front End Developer",
    period: "Sep 2018 – Aug 2020",
    description:
      "Architected and built sites using Craft CMS and WordPress. Grew and customized Shopify stores with Liquid and Shopify Apps. Mentored junior developers on HTML, CSS, Bootstrap 4, and CSS architecture.",
    tech: [
      "React",
      "GraphQL",
      "AWS",
      "JavaScript",
      "HTML",
      "CSS",
      "Git",
      "MAMP",
      "Craft CMS",
      "Shopify",
      "MySQL",
      "SASS",
      "Express.js",
    ],
  },
  {
    company: "GrowthMed, Inc.",
    role: "Front End Developer",
    period: "Jul 2018 – Sep 2018",
    description:
      "Built responsive WordPress sites using Bootstrap 3, CSS, HTML, and jQuery. Formatted page layouts for improved SEO rankings.",
    tech: ["WordPress", "Bootstrap 3", "jQuery", "HTML", "CSS"],
  },
  {
    company: "Firmitive Consulting",
    role: "Front End Developer",
    period: "Dec 2017 – Jul 2018",
    description:
      "Built reusable React components connected to the Redux store. Integrated React-Bootstrap for responsive layouts and event handling.",
    tech: [
      "React",
      "Redux",
      "JavaScript",
      "Front-end Development",
      "CSS",
      "Node.js",
      "Git",
      "Bootstrap",
    ],
  },
  {
    company: "Centerfield Corporation",
    role: "Front End Developer",
    period: "Aug 2016 – Jan 2018",
    description:
      "Built custom WordPress themes for diverse clients. Used SASS and Grunt.js to compile SCSS and minify assets. Implemented Critical CSS and image lazy loading for significantly faster load speeds.",
    tech: [
      "HTML",
      "CSS",
      "jQuery",
      "JavaScript",
      "Git",
      "PHP",
      "SASS",
      "WordPress",
      "GitHub",
    ],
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
    name: "Proximity Learning",
    description:
      "Educational platform website built with Webflow, featuring clean design and responsive layouts.",
    url: "https://www.proxlearn.com/",
    category: "Client",
    tech: ["Webflow", "HTML", "CSS", "JavaScript"],
    accent: "#6366f1",
  },
  {
    name: "Amazon Clone",
    description:
      "Full-featured e-commerce clone with product listings, shopping cart, and checkout flow built in React with Firebase backend.",
    url: "https://ecommerce-app-1121b.web.app/",
    category: "Personal",
    tech: ["React", "Firebase", "Context API", "CSS"],
    accent: "#f59e0b",
  },
  {
    name: "Pokédex App",
    description:
      "Interactive Pokédex fetching live data from the PokéAPI with search, filtering, and detailed Pokémon stat views.",
    url: "https://velvety-fairy-1ac304.netlify.app/",
    category: "Personal",
    tech: ["React", "PokéAPI", "Hooks", "CSS"],
    accent: "#ef4444",
  },
  {
    name: "DAOU Vineyards",
    description:
      "Premium winery website with immersive storytelling, Gatsby.js frontend, and top-tier GTMetrix performance scores.",
    url: "https://daouvineyards.com/",
    category: "Client",
    tech: ["Gatsby.js", "GraphQL", "Craft CMS", "CSS", "JavaScript"],
    accent: "#dc2626",
  },
  {
    name: "Andrew Wolin, M.D.",
    description:
      "Professional medical practice site with clean UX, appointment request flow, and strong on-page SEO.",
    url: "https://awolin.com/",
    category: "Client",
    tech: ["WordPress", "HTML", "CSS", "PHP"],
    accent: "#0ea5e9",
  },
  {
    name: "Fluence LED",
    description:
      "Horticultural LED lighting company website with custom WordPress theme, ACF Pro content management, and optimized performance.",
    url: "https://fluence-led.com/",
    category: "Client",
    tech: ["WordPress", "HTML", "CSS", "JavaScript", "ACF Pro"],
    accent: "#22c55e",
  },
  {
    name: "MOBS Shoes",
    description:
      "Shopify-powered footwear e-commerce store with custom Liquid templates and optimized product page performance.",
    url: "https://mobsdesign.com/",
    category: "Client",
    tech: ["Shopify", "Liquid", "CSS", "JavaScript"],
    accent: "#10b981",
  },
  {
    name: "Kyle Bunting",
    description:
      "High-end custom cowhide rug e-commerce site with WooCommerce, ACF Pro custom fields, and AI-assisted content workflows.",
    url: "https://kylebunting.com/",
    category: "Client",
    tech: ["WordPress", "WooCommerce", "ACF Pro", "JavaScript", "PHP", "AI"],
    accent: "#8b5cf6",
  },
];

export const skills: Record<string, string[]> = {
  "Core Languages": ["JavaScript (ES6+)", "TypeScript", "HTML", "CSS", "PHP"],
  "Frameworks & Libraries": ["React", "Next.js", "Redux", "jQuery"],
  Styling: ["Tailwind CSS", "SASS/SCSS", "CSS Animations", "Bootstrap"],
  "CMS & E-commerce": ["WordPress", "Webflow", "Shopify", "Craft CMS", "WooCommerce"],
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
