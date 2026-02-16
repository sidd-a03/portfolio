import { Bento } from "@/components/Bento";
import HeroSection from "@/components/home/HeroSection";

export default function Home() {
  return (
      <main className="min-h-screen">
          <HeroSection />
          <Bento/>
      </main>
  );
}
