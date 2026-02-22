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
  siC
} from "simple-icons";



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
  siMarkdown,
];

export const row2 = [
  siNodedotjs,
  siExpress,
  siMongodb,
  siPostgresql,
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


export const programmingLanguages: Record<string, any> = {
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