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

import { useEffect, useState, useTransition } from "react";
import { cn } from "@/lib/utils";
import { Post, SpotlightItem } from "@/types";
import Image from "next/image";
import { deleteMessage, editMessage, getMessage } from "@/actions/guestbook";
import { Loader2, Quote, Trash2, Pencil } from "lucide-react";
import { useInView } from "react-intersection-observer";
import toast from "react-hot-toast";
import { useSession } from "@/lib/auth-client";

interface CardProps {
  item: SpotlightItem;
  dimmed: boolean;
  canDelete: boolean;
  onDelete?: () => void;
  onEdit?: (newContent: string) => void;
}

function Card({ item, canDelete, onDelete, onEdit }: CardProps) {
  const [isPending, startTransition] = useTransition();
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(item.message);

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    startTransition(async () => {
      const result = await deleteMessage(item.id);

      if (result?.error) {
        toast.error(result.error, {
          position: "top-center",
        });
      } else {
        toast.success("Message deleted!", {
          position: "top-center",
        });
        if (onDelete) {
          onDelete();
        }
      }
    });
  };

  const handleEditSubmit = async (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!editContent.trim() || editContent === item.message) {
      setIsEditing(false);
      return;
    }

    startTransition(async () => {
      const result = await editMessage(item.id, editContent);

      if (result?.error) {
        toast.error(result.error, { position: "top-center" });
      } else {
        toast.success("Message updated!", { position: "top-center" });
        setIsEditing(false);
        if (onEdit) {
          onEdit(editContent);
        }
      }
    });
  };

  const cancelEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditContent(item.message);
    setIsEditing(false);
  };

  return (
    <div
      style={{ backgroundColor: item.color }}
      className="group relative w-full rounded-3xl p-5 sm:p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col h-full border border-white/5 backdrop-blur-md"
    >
      {/* Decorative gradient overlay to give it a premium "glass" feel */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20 pointer-events-none" />

      {/* Large decorative quote icon in the background */}
      <Quote className="absolute -bottom-6 -right-6 w-32 h-32 text-white opacity-[0.03] rotate-12 pointer-events-none transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12" />

      {/* Action Buttons - Only visible on hover for a cleaner default look */}
      {canDelete && !isEditing && (
        <div className="absolute top-4 right-4 flex items-center gap-2 z-20 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsEditing(true);
            }}
            aria-label="Edit feedback"
            className="p-3 md:p-2 rounded-full bg-black/20 text-white/40 active:scale-95 active:bg-blue-500/30 hover:bg-blue-500/20 hover:text-blue-400 transition-all duration-300 backdrop-blur-sm cursor-pointer"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={handleDelete}
            disabled={isPending}
            aria-label="Delete feedback"
            className="p-3 md:p-2 rounded-full bg-black/20 text-white/40 active:scale-95 active:bg-red-500/30 hover:bg-red-500/20 hover:text-red-400 transition-all duration-300 backdrop-blur-sm cursor-pointer"
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </button>
        </div>
      )}

      {/* Header: Avatar, Name, and Date */}
      <div className="flex items-center gap-3 mb-4 relative z-10">
        <div className="relative">
          {item.imageUrl ? (
            <Image
              src={item.imageUrl}
              alt={item.name}
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
          ) : (
            <span className="text-sm font-bold" style={{ color: item.color }}>
              {item.name.charAt(0)}
            </span>
          )}
          <div className="absolute inset-0 rounded-full shadow-[inset_0_2px_4px_rgba(255,255,255,0.3)] pointer-events-none" />
        </div>

        <div className="flex flex-col">
          <h3 className="text-white font-semibold text-lg tracking-wide">
            {item.name}
          </h3>
          <span className="text-white/50 text-sm font-medium">{item.time}</span>
        </div>
      </div>

      {/* Feedback Message */}
      <div className="relative z-10 flex-grow">
        {isEditing ? (
          <div className="flex flex-col gap-2 mt-2">
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-white/10 text-white placeholder-white/50 border border-white/20 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none font-outfit text-[15px] md:text-base backdrop-blur-md"
              rows={3}
              autoFocus
            />
            <div className="flex gap-2 justify-end mt-1">
              <button
                onClick={cancelEdit}
                disabled={isPending}
                className="p-2 rounded-full bg-black/20 text-white/60 hover:text-white transition-colors flex items-center justify-center cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSubmit}
                disabled={isPending}
                className="p-2 px-4 rounded-full bg-blue-500 text-white font-medium hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                Save
              </button>
            </div>
          </div>
        ) : (
          <p className="text-white/80 leading-relaxed text-[15px] md:text-base font-outfit font-light tracking-wide break-words">
            &quot;{item.message}&quot;
          </p>
        )}
      </div>
    </div>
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
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  currentUser: _currentUser,
  eyebrow = "Community Wall",
  className,
}: SpotlightCardsProps) {
  const { data: session } = useSession();
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);

  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialPosts.length === 12);

  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: "100px",
  });

  useEffect(() => {
    setPosts(initialPosts);
  }, [initialPosts]);

  async function loadMorePosts() {
    const result = await getMessage(page, 12);

    if (result?.posts) {
      if (result.posts.length === 0) {
        setHasMore(false);
      } else {
        setPosts((prevPosts) => {
          // Only add posts that don't already exist to prevent duplicates during fast scrolling
          const newPosts = result.posts.filter(
            (newP) => !prevPosts.find((p) => p.id === newP.id),
          );
          return [...prevPosts, ...newPosts];
        });
        setPage((prevPage) => prevPage + 1);

        if (result.posts.length < 12) {
          setHasMore(false);
        }
      }
    }
  }

  useEffect(() => {
    if (inView && hasMore) {
      loadMorePosts();
    }
  }, [inView, hasMore]);

  const handleDeletePost = (postId: string) => {
    setPosts((prev) => prev.filter((post) => post.id !== postId));
  };

  const handleEditPost = (postId: string, newContent: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, content: newContent } : post,
      ),
    );
  };

  const formatTime = (date: Date | string) => {
    const now = new Date();
    const past = new Date(date);
    const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

    if (diffInSeconds < 60) return "Just now";

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;

    // If it's older than a week, show the actual date
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
    }).format(past);
  };

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-2xl px-4 sm:px-8 md:px-16 pt-6 pb-10",
        "bg-background/70",
        className,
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
          const isAuthor = session?.user?.id === post.userId;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const isAdmin = (session?.user as any)?.role === "ADMIN";
          const canDelete = isAuthor || isAdmin;

          const cardItem = {
            id: post.id,
            name: post.user.name,
            message: post.content,
            imageUrl: post.user.image || "",
            time: formatTime(post.createdAt),
            color: post.color,
          };

          return (
            <Card
              dimmed={hoveredTitle !== null && hoveredTitle !== post.id}
              item={cardItem}
              key={post.id}
              canDelete={canDelete}
              onDelete={() => handleDeletePost(post.id)}
              onEdit={(newContent: string) =>
                handleEditPost(post.id, newContent)
              }
            />
          );
        })}
      </div>

      {hasMore && (
        <div
          ref={ref}
          className="w-full flex justify-center items-center py-8 mt-4"
        >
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
