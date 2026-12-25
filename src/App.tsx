import { lazy, Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import { useTheme } from '@/hooks/useTheme';
import { SeasonalProvider } from '@/seasonal/SeasonalContext';
import GlobalSeasonalBackdrop from '@/seasonal/GlobalSeasonalBackdrop';
import SeasonalDivider from '@/seasonal/SeasonalDivider';

const About = lazy(() => import('@/components/About'));
const Skills = lazy(() => import('@/components/Skills'));
const Projects = lazy(() => import('@/components/Projects'));
const Experience = lazy(() => import('@/components/Experience'));
const ServicesSection = lazy(() => import('@/components/Services'));
const Contact = lazy(() => import('@/components/Contact'));
const AiChat = lazy(() => import('@/components/AiChat'));

function SectionLoader() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="surface-card animate-pulse p-8">
        <div className="flex flex-col gap-4">
          <div className="h-3.5 w-28 rounded-full bg-[var(--bg-subtle)]" />
          <div className="h-8 w-64 rounded-xl bg-[var(--bg-subtle)]" />
          <div className="h-4 w-full max-w-lg rounded-full bg-[var(--bg-subtle)]" />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <SeasonalProvider>
      <div className="relative min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--ink-primary)] font-sans antialiased">
        <GlobalSeasonalBackdrop />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[250] focus:rounded-full focus:bg-[var(--ink-primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[var(--bg-canvas)]"
        >
          Skip to main content
        </a>

        <Navbar isDark={isDark} toggleTheme={toggleTheme} />

        <main id="main-content" className="relative z-10">
          <Hero />
          <Suspense fallback={<SectionLoader />}>
            <About />
          </Suspense>
          <SeasonalDivider />
          <Suspense fallback={<SectionLoader />}>
            <Skills />
          </Suspense>
          <Suspense fallback={<SectionLoader />}>
            <Projects />
          </Suspense>
          <SeasonalDivider />
          <Suspense fallback={<SectionLoader />}>
            <Experience />
          </Suspense>
          <Suspense fallback={<SectionLoader />}>
            <ServicesSection />
          </Suspense>
          <SeasonalDivider />
          <Suspense fallback={<SectionLoader />}>
            <Contact />
          </Suspense>
        </main>

        <Footer />

        {/* AI Portfolio Assistant — floating widget */}
        <Suspense fallback={null}>
          <AiChat />
        </Suspense>
      </div>
    </SeasonalProvider>
  );
}
