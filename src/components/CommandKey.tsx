"use client"

import * as React from "react"
import {
    Command,
} from "lucide-react"

import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator
} from "@/components/ui/command"
import { useRouter } from "next/navigation";
import { linkItems, pageItems } from "@/constants";
import Logo from "./Logo";
import useActive from "@/stores/useActive";

export function CommandKey() {
    const [open, setOpen] = React.useState(false)
    const router = useRouter()

    const setActiveTab = useActive((state) => state.setActiveTab)

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setOpen((open) => !open)
            }
        }

        document.addEventListener("keydown", down)
        return () => document.removeEventListener("keydown", down)
    }, [])

    const buttonRef = React.useRef<HTMLParagraphElement>(null)

    return (
        <>
            <p ref={buttonRef} className="text-muted-foreground text-sm cursor-pointer" onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setOpen((open) => !open);
            }}>
                <kbd className="bg-white/5 border border-gray-500/20 backdrop-blur-lg text-muted-foreground pointer-events-none inline-flex h-7 items-center gap-1 rounded-full md:rounded-md max-sm:py-4 md:px-2 font-mono font-medium opacity-100 select-none transition-colors hover:bg-white/10">
                    <span className="hidden md:block text-base"> <Command className="w-3.5 h-3.5" /> </span>
                    <span className="md:hidden flex justify-center items-center gap-6 text-lg px-4">
                        <Logo />
                        <span className="font-outfit font-medium text-white">
                            achinta
                        </span>
                    </span>
                </kbd>
            </p>
            <CommandDialog
                open={open}
                onOpenChange={setOpen}
                contentProps={{
                    onPointerDownOutside: (e: any) => {
                        if (buttonRef.current && (e.target as Node) && buttonRef.current.contains(e.target as Node)) {
                            e.preventDefault();
                        }
                    }
                }}
            >
                <CommandInput placeholder="Type a command or search..." />
                <CommandList className={"max-h-[300px] overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent hover:scrollbar-thumb-white/30"
                }>
                    <CommandEmpty>No results found.</CommandEmpty>
                    <CommandGroup heading="Pages">
                        {pageItems.map((page) => {
                            const Icon = page.icon;

                            return (
                                <CommandItem
                                    className="cursor-pointer"
                                    key={page.title}
                                    onSelect={() => {
                                        setActiveTab(page.title);
                                        router.push(page.url);
                                        setOpen(false);
                                    }}
                                >
                                    <Icon className="size-4" />
                                    <span>{page.title}</span>
                                </CommandItem>
                            );
                        })}

                    </CommandGroup>
                    <CommandSeparator />
                    <CommandGroup heading="Connect">
                        {linkItems.filter(item => item.title !== "Guest Book" && item.title !== "Bluesky").map((link) => {
                            const Icon = link.icon;

                            return (
                                <CommandItem
                                    className={"cursor-pointer"}
                                    key={link.title}
                                    onSelect={() => {
                                        window.open(link.url, "_blank", "noopener,noreferrer");
                                        setOpen(false);
                                    }}
                                >
                                    <Icon className="size-4" />
                                    <span>{link.title}</span>
                                </CommandItem>
                            );
                        })}

                    </CommandGroup>
                </CommandList>
            </CommandDialog>
        </>
    )
}
