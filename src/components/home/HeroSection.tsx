import Particles from "@/components/particles/Particles"
import { CopyButton } from "../ui/copy-button";
import LetsConnectButton from "../LetsConnectButton";
import { HoverBorderGradient } from "../ui/hover-border-gradient";
import { ArrowRight } from "lucide-react";
import { myEmail } from "@/constants";

const HeroSection = () => {
    return (
        <section className="relative  min-h-screen w-full overflow-hidden">
            <div className="absolute inset-0 z-0 h-full w-full pointer-events-none">
                <div className="h-full w-full">
                    <Particles
                        particleColors={["#ffffff", "#ffffff"]}
                        particleCount={2000}
                        particleSpread={15}
                        speed={0.1}
                        particleBaseSize={100}
                        moveParticlesOnHover={false}
                        alphaParticles={true}
                        sizeRandomness={1}
                        disableRotation={false}
                    />
                </div>
            </div>

            <div className="relative z-50 grid min-h-screen place-items-center px-4 text-center pointer-events-auto">
                <div className="flex max-w-[900px] flex-col items-center gap-4 text-white">
                    <h1 className="font-instrument [&_*]:font-instrument text-4xl sm:text-5xl md:text-6xl tracking-tight leading-16">
                        Creative Developer
                        <br />
                        building thoughtful web experiences
                    </h1>

                    <p className="font-outfit mt-4 text-md sm:text-2xl leading-8 text-white/70">
                        Hello, I&apos;m{" "}
                        <span className="text-neutral-200">
                            Achinta Siddhanta
                        </span>
                        <span> </span>
                        <span className="text-lg sm:text-2xl leading-10 opacity-80 block sm:inline">a Full Stack Developer</span>
                    </p>

                    <div className="flex flex-wrap gap-4 justify-center">

                        <LetsConnectButton>
                            <HoverBorderGradient
                                containerClassName="rounded-full cursor-pointer hover:scale-105 active:scale-95 transition-transform duration-300"
                                as="button"
                                className="dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 text-lg"
                            >
                                <span>Let&apos;s connect</span>
                                <ArrowRight className="size-5" />
                            </HoverBorderGradient>
                        </LetsConnectButton>

                         <CopyButton
                            content={myEmail}
                            initialText={myEmail}
                            copiedText="Copied!"
                            variant="outline"
                            className="rounded-full font-outfit font-light cursor-pointer hover:scale-105 active:scale-95 transition-transform duration-300 h-full text-lg px-8 w-[180px] justify-center"
                        />
                    </div>

                </div>

            </div>

        </section>
    );
};

export default HeroSection;
