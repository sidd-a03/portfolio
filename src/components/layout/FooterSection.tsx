import CTASection from "../CTA"
import FooterBento from "../FooterBento"
import NotificationCenter from "../kokonutui/liquid-glass-card"
import { AuroraText } from "../ui/aurora-text"
import Footer from "../ui/Footer"


const FooterSection = () => {
  return (
    <div className="mt-20 flex flex-col items-center">
        <span className="mb-4 text-center text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">200 OK</span>
        <h1 className="mb-12 text-center font-instrument font-light text-5xl font-bold leading-tight tracking-tight md:text-7xl">
            Sync && <AuroraText>Connect</AuroraText> 
        </h1>
        <div className="px-8 md:px-14">
            <FooterBento />
            <CTASection />
        </div>
        <Footer />
    </div>
)
}

export default FooterSection