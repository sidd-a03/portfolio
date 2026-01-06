"use client"
import Particles from "@/components/particles/Particles";

const HeroSection = () => {
    return (
        <div style={{ width: '100%', height: '600px', position: 'relative' }}>
            <Particles
                particleColors={['#ffffff', '#ffffff']}
                particleCount={2000}
                particleSpread={15}
                speed={0.1}
                particleBaseSize={100}
                moveParticlesOnHover={false}
                alphaParticles={true}
                disableRotation={false}
            />
        </div>
    );
}

export default HeroSection;