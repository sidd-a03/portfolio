import { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";
import { SimpleIcon } from "simple-icons";

export interface ItemTypes {
    icon: LucideIcon | IconType;
    title: string;
    url: string;
}

export interface FileTypes {
    name: string;
    body: string;
}

export interface CarouselItem {
  title: string;
  imageUrl: string;
  id: number;
}

export interface CarouselProps {
  items?: CarouselItem[];
  baseWidth?: number;
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
  loop?: boolean;
  round?: boolean;
}

interface CarouselItemProps {
  item: CarouselItem;
  index: number;
  itemWidth: number;
  round: boolean;
  trackItemOffset: number;
  x: any;
  transition: any;
}

type LastFmTrack = {
  title: string;
  artist: string;
  coverUrl: string;
  duration: number;
};

export interface SpotlightItem {
  id: string;
  imageUrl: string
  name: string;
  message: string;
  time: string
  color: string
}

export interface Post {
    id: string;
    content: string;
    createdAt: Date;
    userId: string;
    color: string;
    user: { name: string; image: string | null; role: string };
};

export interface Project {
    id: number;
    title: string;
    inProgress?: boolean;
    description: string;
    isMobile?: boolean;
    imageUrl?: string;
    videoUrl?: string;
    tags: SimpleIcon[];
    githubUrl?: string;
    liveUrl: string;
}


export interface LanguageNode {
  name: string;
}

export interface LanguageEdge {
  size: number;
  node: LanguageNode;
}

export interface RepositoryNode {
  name: string;
  languages: {
    edges: LanguageEdge[];
  };
}

export interface GraphQLResponse {
  data: {
    viewer: {
      repositories: {
        pageInfo: {
          hasNextPage: boolean;
          endCursor: string | null;
        };
        nodes: RepositoryNode[];
      };
    };
  };
  errors?: any[];
}
