// Starting content = what the website showed before the page editor existed.
// The editor saves your changes to data/content.json; this file is only the fallback
// (used until the first save, or if data/content.json is deleted).
import type { Content } from "./types";

export const defaultContent: Content = {
  profile: {
    name: "Ashishya Barik",
    titles: ["Sr. Software Engineer", "Full-Stack Developer", "Freelancer"],
    photo: "/images/self-7.webp",
    residence: "Bhubaneswar, Odisha, India",
    githubUsername: "ashishya-barik",
    phone: "+91 7377266338",
    email: "aashishya.barik@gmail.com",
    whatsapp: "917377266338",
    cv: "/ashishya-barik-6-8-26.pdf",
    linkedin: "https://www.linkedin.com/in/ashishyabarik/",
    x: "https://x.com/BarikAshishya",
    instagram: "https://www.instagram.com/ashis_malati_kumar/",
    facebook: "https://www.facebook.com/fb.ashishya",
    availabilityText: "Open to freelance roles and projects.",
  },
  intro: {
    headline: "Transforming Business",
    headlineAccent: "Needs into Digital Success Stories",
    leadWord: "Passionate",
    text: "about crafting seamless digital experiences that blend creativity, performance, and functionality.",
    highlights: ["Let’s Work Together", "Open for Full-Time Collaboration"],
    buttonText: "Get a quote today!",
    heroImage: "/images/asu-black-white.webp",
    trustedLabel: "Trusted companies",
    companies: [
      {
        src: "/images/trust-logo/andolasoft.svg",
        alt: "Andolasoft",
      },
      {
        src: "/images/trust-logo/ajatus-logo.svg",
        alt: "Ajatus",
      },
      {
        src: "/images/trust-logo/sims.png",
        alt: "SIMS",
      },
      {
        src: "/images/trust-logo/quantaskill.png",
        alt: "Quantaskill",
      },
      {
        src: "/images/trust-logo/WebGiant.png",
        alt: "WebGiant",
      },
      {
        src: "/images/trust-logo/rsabhisek.png",
        alt: "RS Abhisek",
      },
      {
        src: "/images/trust-logo/q-logo.webp",
        alt: "Qtonix",
      },
      {
        src: "/images/trust-logo/kasa-logo.webp",
        alt: "Kasa Hospital",
      },
    ],
  },
  about: {
    paragraph:
      "Hi, my name is Ashishya Barik For the past 5 years, I’ve spent most of my time designing, developing, and managing websites, constantly pushing boundaries to deliver creative and exclusive digital experiences.",
    languages: "English, Hindi, & Odia",
  },
  contact: {
    paragraph:
      "I design products that are more than pretty. I make them shippable and usable, ttempor non mollit dolor et do aute",
    address: "1082, Satya Vihar, Bhubaneswer, Odisha, India, Pin- 751010",
    mapUrl: "https://maps.app.goo.gl/aEyEfZCDkQcQwQsf7",
  },
  certificates: [
    {
      src: "/images/certificates/Certificate-20-07-26.png",
      alt: "Certificate 1",
    },
    {
      src: "/images/certificates/Certificate-12-10-26.webp",
      alt: "Certificate 2",
    },
    {
      src: "/images/certificates/placeholder-certificate.svg",
      alt: "Certificate 3",
    },
  ],
  topRatedProjects: [
    {
      title: "Hisaab",
      url: "https://hisaab-nu-three.vercel.app/",
    },
  ],
  passionProjects: [
    {
      title: "Idea name one",
      url: "https://example.com",
    },
  ],
  wordpressPlugins: [
    {
      title: "Custom Contact Form",
      url: "https://github.com/ashishya-barik/WordPress-Plugins/tree/main/custom-contact-form",
      logo: "/images/logos/custom-contact-form.png",
    },
  ],
  expertiseFeatured: {
    icon: "fal fa-code",
    title: "Web Development",
    text: "Fast, scalable, user-friendly websites tailored to your business goals.",
    tags: ["Next.js", "Laravel", "Tailwind", "JavaScript"],
  },
  expertise: [
    {
      icon: "fal fa-plug",
      title: "Plugin & Extension Development",
      text: "Custom plugins & add-ons",
    },
    {
      icon: "fal fa-shopping-cart",
      title: "E-Commerce",
      text: "Shopify & custom stores",
    },
    {
      icon: "fal fa-project-diagram",
      title: "API Development",
      text: "REST & GraphQL",
    },
    {
      icon: "fal fa-database",
      title: "Database Management",
      text: "MySQL, Postgres, Mongo",
    },
    {
      icon: "fal fa-layer-group",
      title: "Headless CMS",
      text: "PayloadCMS + Next.js",
    },
    {
      icon: "fal fa-laptop-code",
      title: "Software Development",
      text: "Custom-built software",
    },
    {
      icon: "fal fa-mobile-alt",
      title: "Mobile App Development",
      text: "Android & iOS apps",
    },
    {
      icon: "fal fa-cloud",
      title: "Cloud & Deployment",
      text: "Hosting on AWS",
    },
    {
      icon: "fal fa-server",
      title: "Server Transfer",
      text: "Safe server migration",
    },
    {
      icon: "fal fa-globe",
      title: "Domain Renew & Change",
      text: "Renewals & DNS setup",
    },
    {
      icon: "fal fa-palette",
      title: "UI/UX Design",
      text: "Intuitive, responsive and engaging interfaces",
    },
  ],
  techStack: [
    {
      icon: "fal fa-browser",
      title: "Frontend",
      skills: ["Next.js", "JavaScript", "jQuery", "Tailwind UI & CSS", "Bootstrap"],
    },
    {
      icon: "fal fa-server",
      title: "Backend & APIs",
      skills: ["Laravel", "REST APIs", "GraphQL", "Postman", "AWS"],
    },
    {
      icon: "fal fa-th-large",
      title: "CMS",
      skills: ["WordPress", "PayloadCMS", "Shopify"],
    },
    {
      icon: "fal fa-database",
      title: "Database",
      skills: ["MySQL", "PostgreSQL", "MongoDB"],
    },
  ],
  stats: [
    {
      value: 6.1,
      decimals: 1,
      suffix: "+",
      label: "Years Of Experience",
    },
    {
      value: 250,
      decimals: 0,
      suffix: "+",
      label: "Projects delivered",
    },
    {
      value: 9,
      decimals: 0,
      suffix: "+",
      label: "plugins built",
    },
    {
      value: 3,
      decimals: 0,
      suffix: "",
      label: "Certifications earned",
    },
  ],
  jobs: [
    {
      company: "Qtonix Software Pvt. Ltd.",
      period: "September, 2025 - Current",
      role: "Software Engineer - Team Lead",
      points: [
        "Designed and developed custom web solutions, ensuring clean, scalable, and maintainable code.",
        "Built and optimized dynamic websites, applications, and APIs for high performance.",
        "Implemented responsive UI/UX designs, enhancing accessibility and user engagement.",
        "Integrated third-party APIs and services to extend application functionality.",
        "Conducted debugging, testing, and deployment to ensure smooth project delivery.",
        "Leading the development team, assigning tasks, and ensuring timely project delivery.",
        "Collaborating with cross-functional teams to align technical solutions with business goals.",
        "Overseeing project planning, code reviews, and providing technical guidance to team members.",
      ],
    },
    {
      company: "Andolasoft Inc.",
      period: "February, 2023 - August, 2025",
      role: "Software Engineer",
      points: [
        "Implemented a headless project using Next.js, WordPress, and GraphQL for scalable content delivery.",
        "Built dynamic, scalable front-end interfaces using Next.js, Tailwind CSS, HTML5, and JavaScript, translating design assets into reusable, component-based code.",
        "Developed dynamic websites and eCommerce platforms with custom themes, plugins, and page builders.",
        "Implemented backend logic, APIs, and database management using Laravel.",
        "Integrated RESTful APIs and GraphQL for interactive data flow.",
        "Applied component-based architecture for consistency and maintainability.",
      ],
    },
    {
      company: "Ajatus Software Pvt. Ltd",
      period: "December, 2020 - February, 2023",
      role: "Software Developer",
      points: [
        "Created interactive design prototypes with Figma to enhance UX.",
        "Collaborated with designers and stakeholders to refine UI/UX.",
        "Integrated CMS solutions with Next.js and WordPress for easy content management.",
        "Developed responsive, cross-browser compatible interfaces for consistent performance.",
      ],
    },
  ],
  education: [
    {
      school: "DDCE (Utkal University)",
      period: "2022-2024",
      degree: "Master of Computer Applications (MCA)",
    },
    {
      school: "Motto +3 Degree College",
      period: "2014 - 2017",
      degree: "B.com",
    },
  ],
};
