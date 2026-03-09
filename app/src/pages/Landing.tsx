import { Navbar } from '@/sections/Navbar';
import { Hero } from '@/sections/Hero';
import { Problem } from '@/sections/Problem';
import { Solution } from '@/sections/Solution';
import { Benefits } from '@/sections/Benefits';
import { WaitlistForm } from '@/sections/WaitlistForm';
import { CTA } from '@/sections/CTA';
import { Footer } from '@/sections/Footer';

export function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Benefits />
        <WaitlistForm />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
