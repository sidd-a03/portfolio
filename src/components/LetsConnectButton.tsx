import { ArrowRight, X } from "lucide-react"
import { HoverBorderGradient } from "./ui/hover-border-gradient"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import ConnectComponent from "./ConnectComponent"
import { FaXTwitter, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa6";
import { linkItems } from "@/constants";
import Link from "next/link";

const LetsConnectButton = () => {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <HoverBorderGradient
          containerClassName="rounded-full cursor-pointer hover:scale-105 active:scale-95 transition-transform duration-300"
          as="button"
          className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 text-lg"
        >
          <span>Let&apos;s connect</span>
          <ArrowRight className="size-5" />
        </HoverBorderGradient>
      </DrawerTrigger>
      <DrawerContent className="max-w-xl mx-auto border border-gray-500/20">
        <DrawerHeader className="text-left px-6">
          <DrawerTitle className="font-instrument font-light flex justify-between text-2xl">
            Get in touch
            <DrawerClose asChild>
              <button><X className="size-5" /></button>
            </DrawerClose>
          </DrawerTitle>
        </DrawerHeader>
        <div className="pb-0 px-6">
           <ConnectComponent />
        </div>
        <DrawerFooter className="flex flex-col items-center justify-center gap-4 mt-8 pb-8">
          <div className="font-outfit text-sm font-medium tracking-wide text-zinc-400">CONNECT ON SOCIALS</div>
          <div className="flex gap-6">
            {linkItems.filter(item => item.title !== "Instagram").map((item, index) => (
              <Link key={index} href={item.url} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                <item.icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export default LetsConnectButton
