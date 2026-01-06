import { FolderKanban, Github, House, Instagram, Linkedin, Twitter, User, } from "lucide-react";
import { ItemTypes } from "@/types";


export const linkItems: ItemTypes[] = [
    {
        icon: Github,
        title: "GitHub",
        url: "https://github.com/sidd-a03"
    },
    {
        icon: Linkedin,
        title: "Linkedin",
        url: "https://www.linkedin.com/in/achinta-siddhanta/"
    },
    {
        icon: Twitter,
        title: "X (Twitter)",
        url: "https://x.com/AchintaSiddhan3"
    },
    {
        icon: Instagram,
        title: "Instagram",
        url: "https://www.instagram.com/sidd.a03/"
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
    }
]