import { Bento } from "@/components/Bento";
import HeroSection from "@/components/home/HeroSection";

export default function Home() {
  return (
      <main className="min-h-screen">
          <HeroSection />
          <div className="px-8 md:px-14">
            <Bento/>
          </div>
      </main>
  );
}
