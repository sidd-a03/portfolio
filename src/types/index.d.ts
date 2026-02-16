import { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

export interface ItemTypes {
    icon: LucideIcon | IconType;
    title: string;
    url: string;
}

export interface FileTypes {
    name: string;
    body: string;
}