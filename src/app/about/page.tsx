import AboutSection from "@/components/about/AboutSection";
import CodeSection from "@/components/about/CodeSection";
import ShinyText from "@/components/shiny-text/Loading";
import { Suspense } from "react";

const About = () => {
    return (
        <>
            <AboutSection />
            <div className="px-8 md:px-14">
                <CodeSection />
            </div>
        </>
    )
}
export default About
