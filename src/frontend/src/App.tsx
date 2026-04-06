import { Toaster } from "@/components/ui/sonner";
import { useRef } from "react";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { HistorySection } from "./components/HistorySection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { Navbar } from "./components/Navbar";
import { UploadSection } from "./components/UploadSection";

export default function App() {
  const uploadRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLDivElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Toaster richColors position="top-right" />

      <Navbar
        onGetStarted={() => scrollTo(uploadRef)}
        onHistoryClick={() => scrollTo(historyRef)}
        onHowItWorksClick={() => scrollTo(howItWorksRef)}
      />

      <main className="flex-1">
        <HeroSection onStartCounting={() => scrollTo(uploadRef)} />

        <div ref={howItWorksRef}>
          <HowItWorksSection />
        </div>

        <div ref={uploadRef}>
          <UploadSection />
        </div>

        <div ref={historyRef}>
          <HistorySection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
