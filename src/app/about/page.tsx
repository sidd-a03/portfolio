import AboutSection from "@/components/about/AboutSection";
import CodeSection from "@/components/about/CodeSection";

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
