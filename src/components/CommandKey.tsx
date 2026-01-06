"use client"

import * as React from "react"
import {
    Command,
    CreditCard,
    FolderKanban, Github,
    Hamburger,
    House, Instagram, Linkedin,
    Menu,
    Settings, Twitter,
    User, XIcon,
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

export function CommandKey() {
    const [open, setOpen] = React.useState(false)
    const router = useRouter()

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
                <kbd className="bg-white/5 border border-gray-500/20 backdrop-blur-lg text-muted-foreground pointer-events-none inline-flex h-5 items-center gap-1 rounded-md py-4 px-1.5 font-mono font-medium opacity-100 select-none">
                    <span className="hidden md:block text-xl"> <Command /> </span>
                    <span className="md:hidden text-xl"> <Menu /> </span>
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
                        {linkItems.map((link) => {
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
