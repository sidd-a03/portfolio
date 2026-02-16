import { FolderKanban, House, User, } from "lucide-react";
import { FaXTwitter, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa6";
import { ItemTypes } from "@/types";


export const linkItems: ItemTypes[] = [
    {
        icon: FaGithub,
        title: "GitHub",
        url: "https://github.com/sidd-a03"
    },
    {
        icon: FaLinkedin,
        title: "Linkedin",
        url: "https://www.linkedin.com/in/achinta-siddhanta/"
    },
    {
        icon: FaXTwitter,
        title: "X",
        url: "https://x.com/sidd_a03"
    },
    {
        icon: FaInstagram,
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