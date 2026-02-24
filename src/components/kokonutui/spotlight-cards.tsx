"use client";

/**
 * @author dorianbaffier
 * @description Feature grid with aurora ambient, magnetic 3D tilt, and focus-dim siblings.
 * @version 2.0.0
 * @date 2025-02-20
 * @license MIT
 * @website https://kokonutui.com
 * @github https://github.com/kokonut-labs/kokonutui
 */

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Post, SpotlightItem } from "@/types";
import Image from "next/image";
import { deleteMessage, getMessage } from "@/actions/guestbook";
import { Loader2, Trash2 } from "lucide-react";
import { useInView } from "react-intersection-observer"

// ─── Constants ──────────────────────────────────────────────────────────────────

const TILT_MAX = 9;
const TILT_SPRING = { stiffness: 300, damping: 28 } as const;
const GLOW_SPRING = { stiffness: 180, damping: 22 } as const;

// ─── Data ────────────────────────────────────────────────────────────────────────


const colors = [
  "#f59e0b",
  "#60a5fa",
  "#34d399",
  "#a78bfa",
  "#f59e0b",
  "#60a5fa",
  "#34d399",
  "#a78bfa",
]

const DEFAULT_ITEMS: SpotlightItem[] = [
  {
    id: "1",
    imageUrl: "",
    name: "Achinta",
    message:
      "Sub-100ms latency on every request, globally distributed across every region.",
    color: colors[Math.floor(Math.random() * colors.length)],
  }
];

// ─── Card ────────────────────────────────────────────────────────────────────────

interface CardProps {
  item: SpotlightItem;
  dimmed: boolean;
  canDelete: boolean
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onDelete?: () => void;
}

function Card({ item, dimmed, canDelete, onHoverStart, onHoverEnd, onDelete }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const normX = useMotionValue(0.5);
  const normY = useMotionValue(0.5);

  const rawRotateX = useTransform(normY, [0, 1], [TILT_MAX, -TILT_MAX]);
  const rawRotateY = useTransform(normX, [0, 1], [-TILT_MAX, TILT_MAX]);

  const rotateX = useSpring(rawRotateX, TILT_SPRING);
  const rotateY = useSpring(rawRotateY, TILT_SPRING);
  const glowOpacity = useSpring(0, GLOW_SPRING);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) {
      return;
    }
    const rect = el.getBoundingClientRect();
    normX.set((e.clientX - rect.left) / rect.width);
    normY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseEnter = () => {
    glowOpacity.set(1);
    onHoverStart();
  };

  const handleMouseLeave = () => {
    normX.set(0.5);
    normY.set(0.5);
    glowOpacity.set(0);
    onHoverEnd();
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDeleting(true);
    const result = await deleteMessage(item.id);
    if (result?.error) {
      alert(result.error);
      setIsDeleting(false);
    } else {
        if (onDelete) {
            onDelete();
        }
    }
  }

  return (
    <motion.div
      animate={{
        scale: dimmed ? 0.96 : 1,
        opacity: dimmed ? 0.5 : 1,
      }}
      className={cn(
        "group relative flex flex-col gap-5 overflow-hidden rounded-2xl border p-6",
        // Light
        "border-zinc-200 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]",
        // Dark
        "dark:border-white/10 dark:bg-zinc-900/80 dark:shadow-none",
        "transition-all duration-300",
        "hover:border-zinc-300 dark:hover:border-white/20 dark:hover:bg-zinc-900",
        isDeleting && "pointer-events-none"
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      ref={cardRef}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 900,
      }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    >
      {canDelete && (
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="absolute top-2 right-2 z-10 rounded-full bg-white p-1 text-zinc-900 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition duration-300 hover:bg-zinc-100 dark:bg-white/3 dark:text-white dark:hover:bg-white/14 cursor-pointer"
        >
          {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
        </button>
      )}
      {/* Static accent tint — always visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          backgroundImage: `radial-gradient(ellipse at 20% 20%, ${item.color}14, transparent 65%)`,
        }}
      />

      {/* Hover glow layer */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          opacity: glowOpacity,
          backgroundImage: `radial-gradient(ellipse at 20% 20%, ${item.color}2e, transparent 65%)`,
        }}
      />

      {/* Shimmer sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[55%] -translate-x-full -skew-x-12 bg-linear-to-r from-transparent via-white/4.5 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[280%]"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          {/* Icon badge */}
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full overflow-hidden"
            style={{
              backgroundImage: `${item.color}18`,
              boxShadow: `inset 0 0 0 1px ${item.color}30`,
            }}
          >
            {item.imageUrl ? (
                <Image src={item.imageUrl} alt={item.name} width={40} height={40} className="rounded-full object-cover" />
            ) : (
                <span className="text-sm font-bold" style={{ color: item.color }}>
                    {item.name.charAt(0)}
                </span>
            )}
          </div>
          
          <h3 className="font-outfit font-medium text-[15px] text-zinc-900 tracking-tight dark:text-white">
            {item.name}
          </h3>
        </div>

        <p className="font-outfit font-light text-[14px] text-zinc-700 leading-relaxed dark:text-zinc-300">
          {item.message}
        </p>
      </div>

      {/* Accent bottom line */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full transition-all duration-500 group-hover:w-full"
        style={{
          backgroundImage: `linear-gradient(to right, ${item.color}80, transparent)`,
        }}
      />
    </motion.div>
  );
}

Card.displayName = "Card";

// ─── Main export ──────────────────────────────────────────────────────────────────

export interface SpotlightCardsProps {
  eyebrow?: string;
  heading?: string;
  className?: string;
  posts: Post[];
  currentUser: any;
}

export default function SpotlightCards({
  posts: initialPosts,
  currentUser,
  eyebrow = "Community Wall",
  className,
}: SpotlightCardsProps) {
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);

  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialPosts.length === 12);

  const { ref, inView } = useInView({
      threshold: 0, 
      rootMargin: "100px", 
  });

  useEffect(() => {
      // Keep state in sync with external prop changes (new posts)
      setPosts(initialPosts);
  }, [initialPosts]);

  useEffect(() => {
      if (inView && hasMore) {
          loadMorePosts();
      }
  }, [inView, hasMore]);

  const loadMorePosts = async () => {
      const result = await getMessage(page, 12);
      
      if (result?.posts) {
          if (result.posts.length === 0) {
              setHasMore(false); 
          } else {
              setPosts((prevPosts) => {
                  // Only add posts that don't already exist to prevent duplicates during fast scrolling
                  const newPosts = result.posts.filter(
                      newP => !prevPosts.find(p => p.id === newP.id)
                  );
                  return [...prevPosts, ...newPosts];
              });
              setPage((prevPage) => prevPage + 1);
              
              if (result.posts.length < 12) {
                  setHasMore(false); 
              }
          }
      }
  };

  const handleDeletePost = (postId: string) => {
      setPosts(prev => prev.filter(post => post.id !== postId));
  };

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-2xl px-4 sm:px-8 md:px-16 pt-6 pb-10",
        "bg-background/70",
        className
      )}
    >
      {/* Dot grid — light mode only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dark:hidden"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0.055) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Header */}
      <div className="relative mb-8 flex flex-col gap-1.5">
        <p className="font-semibold text-[10px] text-indigo-600 uppercase tracking-[0.22em] dark:text-indigo-400/80">
          {eyebrow}
        </p>
      </div>

      {/* Card grid */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {posts.map((post) => {

          const isAuthor = currentUser?.id === post.userId;
          const isAdmin = currentUser?.role === "ADMIN";
          const canDelete = isAuthor || isAdmin;

          const cardItem = {
              id: post.id,
              name: post.user.name,
              message: post.content,
              imageUrl: post.user.image || "",
              color: colors[Math.floor(Math.random() * colors.length)],
          };

          return (
          <Card
            dimmed={hoveredTitle !== null && hoveredTitle !== post.id}
            item={cardItem}
            key={post.id}
            onHoverEnd={() => setHoveredTitle(null)}
            onHoverStart={() => setHoveredTitle(cardItem.name)}
            canDelete={canDelete}
            onDelete={() => handleDeletePost(post.id)}
          />
          )
        })}
      </div>

      {hasMore && (
          <div ref={ref} className="w-full flex justify-center items-center py-8 mt-4">
              <Loader2 className="w-6 h-6 text-zinc-500 animate-spin" />
          </div>
      )}
      
      {!hasMore && posts.length > 12 && (
          <div className="w-full text-center py-8 mt-4 text-xs text-zinc-500 font-medium tracking-wider uppercase">
              End of messages
          </div>
      )}

    </div>
  );
}