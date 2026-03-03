"use client"

import { cn } from "@/lib/utils"
import { AnimatedList } from "./ui/animated-list"
import { useRef } from "react"
import { useInView } from "motion/react"

interface Item {
  name: string
  description: string
  icon: string
  color: string
  time: string
}

const notifications = [
  {
    name: "CI Build Success",
    description: "GitHub Actions workflow completed successfully",
    time: "5m ago",
    icon: "✅",
    color: "#2ECC71",
  },
  {
    name: "AWS Deployment",
    description: "App deployed to AWS EC2 instance",
    time: "12m ago",
    icon: "☁️",
    color: "#FF9900", // AWS Orange
  },
  {
    name: "New Commit",
    description: "Updated portfolio hero section",
    time: "18m ago",
    icon: "🐙",
    color: "#ffffff", // GitHub White
  },
  {
    name: "User Signup",
    description: "New user registered via Google OAuth",
    time: "30m ago",
    icon: "👤",
    color: "#FFB800",
  },
  {
    name: "Database Connected",
    description: "MongoDB Atlas cluster connected",
    time: "45m ago",
    icon: "🍃",
    color: "#4DB33D",
  },
  {
    name: "API Response",
    description: "GET /api/projects responded in 120ms",
    time: "1h ago",
    icon: "⚡",
    color: "#1E86FF",
  },
  {
    name: "Docker Build",
    description: "Docker image built and pushed to registry",
    time: "2h ago",
    icon: "🐳",
    color: "#2496ED", // Docker Blue
  },
  {
    name: "System Alert",
    description: "High traffic spike detected on server",
    time: "4h ago",
    icon: "📈",
    color: "#FF3D71",
  },
];



const Notification = ({ name, description, icon, color, time }: Item) => {
  return (
    <figure
      className={cn(
        "relative mx-auto min-h-fit w-full max-w-[400px] cursor-pointer overflow-hidden rounded-2xl p-4",
        // animation styles
        "transition-all duration-200 ease-in-out hover:scale-[103%]",
        // light styles
        "bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
        // dark styles
        "transform-gpu dark:bg-transparent dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset] dark:backdrop-blur-md dark:[border:1px_solid_rgba(255,255,255,.1)]"
      )}
    >
      <div className="flex flex-row items-center gap-3">
        <div
          className="flex size-10 items-center justify-center rounded-2xl"
          style={{
            backgroundColor: color,
          }}
        >
          <span className="text-lg">{icon}</span>
        </div>
        <div className="flex flex-col overflow-hidden">
          <figcaption className="flex flex-row items-center text-lg font-medium whitespace-pre dark:text-white">
            <span className="text-sm sm:text-lg">{name}</span>
            <span className="mx-1">·</span>
            <span className="text-xs text-gray-500">{time}</span>
          </figcaption>
          <p className="text-sm font-normal dark:text-white/60">
            {description}
          </p>
        </div>
      </div>
    </figure>
  )
}

export function AnimatedNotificationList({
  className,
}: {
  className?: string
}) {
  
  const containerRef = useRef(null);  
  const isInView = useInView(containerRef, {
    once: true,
    amount: 0.3,
  });
  return (
    <div
      ref={containerRef}  
      className={cn(
        "relative flex h-[500px] w-full flex-col overflow-hidden p-2",
        className
      )}
    >
      {isInView && <AnimatedList delay={400}>
        {notifications.map((notification, idx) => (
          <Notification key={idx} {...notification} />
        ))}
      </AnimatedList>}

      <div className="from-background pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t"></div>
    </div>
  )
}
