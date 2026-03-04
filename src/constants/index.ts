import { Book, FolderKanban, House, LinkIcon, User, } from "lucide-react";
import { FaXTwitter, FaInstagram, FaLinkedin, FaGithub, FaBluesky } from "react-icons/fa6";
import { ItemTypes, FileTypes, CarouselItem } from "@/types";
import {
  siHtml5,
  siCss,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siVite,
  siMarkdown,
  siNodedotjs,
  siExpress,
  siMongodb,
  siPostgresql,
  siJsonwebtokens,
  siSocketdotio,
  siPostman,
  siGit,
  siGithub,
  siTurborepo,
  siNpm,
  siPnpm,
  siUbuntu,
  siLinux,
  siIntellijidea,
  siWebstorm,
  siPycharm,
  siCplusplus,
  siPython,
  siOpenjdk,
  siPrisma,
  siGo,
  siRust,
  siPhp,
  siRuby,
  siC,
  siTailwindcss,
  siShadcnui,
  siVercel,
  siAppwrite,
  siZod,
  siMongoose,
  siClerk,
  siExpo,
  siBetterauth,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";



export const linkItems: ItemTypes[] = [
    {
        icon: FaGithub,
        title: "GitHub",
        url: "https://github.com/sidd-a03"
    },
    {
        icon: FaLinkedin,
        title: "Linkedin",
        url: "https://www.linkedin.com/in/achinta-siddhanta"
    },
    {
        icon: FaXTwitter,
        title: "X",
        url: "https://x.com/sidd_a03"
    },
    {
        icon: FaInstagram,
        title: "Instagram",
        url: "https://www.instagram.com/sidd.a03"
    },
    {
      icon: FaBluesky,
      title: "Bluesky",
      url: "https://bsky.app/profile/sidd03.bsky.social"
    },
    {
      icon: Book,
      title: "Guest Book",
      url: "/guestbook"
    }
]

export const myEmail = "hello@achinta.in";

export const pageItems: ItemTypes[] = [
    {
        icon: House,
        title: "Home",
        url: "/"
    },
    {
        icon: User,
        title: "About",
        url: "/about"
    },
    {
        icon: FolderKanban,
        title: "Projects",
        url: "/projects"
    },
    { 
      icon: LinkIcon, 
      title: "Links", 
      url: "/links" 
    },
    { 
      icon: Book,
      title: "Guest Book",  
      url: "/guestbook" 
    }
]

export const files: FileTypes[] = [
  {
    name: "package.json",
    body: "The manifest file for Node.js projects that defines metadata, scripts, and dependencies required to run the application.",
  },
  {
    name: "docker-compose.yml",
    body: "A configuration file used to define and run multi-container Docker applications, orchestrating services, networks, and volumes.",
  },
  {
    name: "tsconfig.json",
    body: "Specifies the root files and compiler options required to compile a TypeScript project into standard JavaScript.",
  },
  {
    name: "README.md",
    body: "The primary documentation file that provides an overview of the project, installation instructions, and usage examples for contributors.",
  },
  {
    name: ".env.local",
    body: "Stores environment variables locally to keep sensitive data like API keys and database secrets out of the version control system.",
  },
  {
    name: ".gitignore",
    body: "Specifies intentionally untracked files that Git should ignore, preventing temporary or sensitive files from being committed.",
  },
  {
    name: "App.tsx",
    body: "The main root component in a React application using TypeScript, serving as the entry point for the user interface structure.",
  },
  {
    name: "schema.sql",
    body: "Contains SQL commands to define the database structure, including tables, relationships, and constraints for data storage.",
  },
  {
    name: "ci-pipeline.yml",
    body: "Defines the Continuous Integration workflow steps, such as building, testing, and deploying code automatically on push.",
  },
  {
    name: "LICENSE",
    body: "A legal document describing how the software can be used, modified, and distributed, protecting the intellectual property of the author.",
  },
];

export const row1 = [
  siHtml5,
  siCss,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siVite,
  siExpo,
  siMarkdown,
];

export const row2 = [
  siNodedotjs,
  siExpress,
  siMongodb,
  siPostgresql,
  siBetterauth,
  siPrisma,
  siJsonwebtokens, 
  siSocketdotio,     // websocket fallback
  siPostman,         // api fallback
];

export const row3 = [
  siGit,
  siGithub,
  siTurborepo,
  siNpm,
  siPnpm,
  siUbuntu,
  siLinux,
  siIntellijidea,
  siWebstorm,
  siPycharm,
  siCplusplus,
  siPython,
  siOpenjdk,
];


export const programmingLanguages: Record<string, SimpleIcon> = {
  "JavaScript": siJavascript,
  "TypeScript": siTypescript,
  "Python": siPython,
  "Java": siOpenjdk,      
  "C++": siCplusplus,
  "Go": siGo,
  "Rust": siRust,
  "PHP": siPhp,
  "Ruby": siRuby,
  "C": siC
};


export const DEFAULT_ITEMS: CarouselItem[] = [
  {
    title: 'Mee',
    imageUrl: "/assets/images/my_photo.jpg",
    id: 1,
  },
  {
    title: 'I code',
    imageUrl: "/assets/images/i_code.jpg",
    id: 2,
  },
  {
    title: "I watch anime",
    imageUrl: "/assets/images/one_piece.jpg",
    id: 3,
  }
];

export const projects = [
    {
      id: 1,
      title: "My Portfolio",
      description: "A serverless, full-stack portfolio built with Next.js and Prisma. Features a sleek, interactive Bento grid UI and a live database-driven guestbook.",
      videoUrl: "/assets/videos/my_portfolio.mp4",
      tags: [siNextdotjs, siTailwindcss, siReact, siTypescript, siShadcnui, siPrisma, siBetterauth, siPostgresql, siVercel, siZod],
      liveUrl: "https://sidd-a03.vercel.app"
    },
    {
      id: 2,
      title: "A Movie App",
      description: "A real-time movie tracking app built with React. Fetches live data from the TMDB API and uses Appwrite for seamless backend services and user management.",
      imageUrl: "/assets/images/react-movie-app.png",
      githubUrl: "https://github.com/sidd-a03/react-movie-app",
      tags: [siReact, siTailwindcss, siJavascript, siVite, siAppwrite],
      liveUrl: "https://sidd-a03-movie.vercel.app"
    },
    {
      id: 3,
      title: "A Movie Ticket Booking App",
      description: "A responsive, full-stack web application for browsing movies and booking tickets in real time. Built with a fast Vite frontend and a robust Express/MongoDB backend, featuring interactive seat mapping, secure user authentication with Clerk, and seamless checkout flows.",
      inProgress: true,
      videoUrl: "/assets/videos/movie_booking_app.mp4",
      tags: [siReact, siTailwindcss, siTypescript, siVite, siExpress, siClerk, siMongodb, siMongoose, siShadcnui],
      liveUrl: "http://localhost:5173"
    },
  ];


export const CARD_COLORS = [
  // Blue Family
  '#182449', // Muted Navy
  '#1B1F3B', // Dark Indigo
  '#1C2541', // Steel Blue
  '#16213E', // Night Blue

  // Purple Family
  '#241734', // Deep Plum
  '#2A1E3F', // Muted Violet
  '#261C2C', // Dark Mauve
  '#2C1A47', // Royal Shadow

  // Teal / Green Family
  '#0F2E2E', // Dark Cyan
  '#0E2A24', // Forest Teal
  '#12372A', // Muted Emerald
  '#102820', // Deep Green

  // Warm Dark Family
  '#2A1A1A', // Dark Wine
  '#2C1624', // Burgundy Shadow
  '#301B2D', // Berry Night
  '#2B1F17', // Burnt Cocoa
];