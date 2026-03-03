"use client"

import { usePathname } from "next/navigation"
import CTASection from "../CTA"
import FooterBento from "../FooterBento"
import NotificationCenter from "../kokonutui/liquid-glass-card"
import { AuroraText } from "../ui/aurora-text"
import Footer from "../ui/Footer"
import { Activity } from "react"

const FooterSection = () => {
  
  const pathname = usePathname();
  const hiddenPaths = ["/projects", "/links", "/guestbook"];

  const hide = hiddenPaths.some(path => pathname.startsWith(path));

  return (
    <div className="mt-20 flex flex-col items-center">
        <Activity mode={hide ? "hidden" : "visible"}>
            <span className="mb-4 text-center text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">200 OK</span>
            <h1 className="mb-12 text-center font-instrument font-light text-5xl font-bold leading-tight tracking-tight md:text-7xl">
                Sync && <AuroraText>Connect</AuroraText> 
            </h1>
        </Activity>
        <div className="px-8 md:px-14 flex flex-col items-center w-full">
            {!hide && (
                <div className="w-full">
                    <FooterBento />
                </div>
            )}
            <CTASection />
        </div>
        <Footer />
    </div>
)
}

export default FooterSection