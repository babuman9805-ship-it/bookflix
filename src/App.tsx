import { Navbar } from './components/Navbar';
import { HeroContent } from './components/HeroContent';
import { Book3DGrid } from './components/Book3DGrid';
import { FeaturedBooks } from './components/FeaturedBooks';
import { Categories } from './components/Categories';
import { WhyChoose } from './components/WhyChoose';
import { AboutSection } from './components/AboutSection';
import { LibrarySection } from './components/LibrarySection';
import { ReadingExperience } from './components/ReadingExperience';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Newsletter } from './components/Newsletter';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div id="flix-landing-root" className="min-h-screen w-full bg-[#090d0b] text-white flex flex-col relative overflow-x-hidden font-sans antialiased selection:bg-[#22c55e]/30 selection:text-white">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="radial-glow absolute inset-0 w-full h-full" />
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#15803d]/4 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[10%] w-[40%] h-[40%] bg-[#22c55e]/5 rounded-full blur-[100px]" />
      </div>

      <Navbar />

      <main id="home" className="flex-1 w-full max-w-[1440px] mx-auto min-h-screen flex flex-col lg:flex-row items-center justify-between relative z-10 pt-24 pb-16 lg:pt-24 lg:pb-0">
        <div className="w-full lg:w-[50%] h-full flex flex-col justify-center items-center">
          <HeroContent />
        </div>

        <div className="w-full lg:w-[50%] h-[600px] sm:h-[700px] lg:h-full relative flex items-center justify-center mt-12 lg:mt-0 px-4">
          <Book3DGrid />
        </div>
      </main>

      <div className="relative z-10">
        <FeaturedBooks />
        <Categories />
        <WhyChoose />
        <AboutSection />
        <LibrarySection />
        <ReadingExperience />
        <Pricing />
        <Testimonials />
        <FAQ />
        <ContactSection />
        <Newsletter />
      </div>

      <Footer />
    </div>
  );
}

