import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { SearchChangedSection } from "./components/SearchChangedSection";
import { MissionSection } from "./components/MissionSection";
import { SolutionSection } from "./components/SolutionSection";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-foreground selection:text-background font-sans">
      <Navbar />
      <main>
        <HeroSection />
        <SearchChangedSection />
        <MissionSection />
        <SolutionSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
