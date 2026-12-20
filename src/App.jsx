import { lazy, Suspense } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import WhyField from './components/sections/WhyField'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Education from './components/sections/Education'
import Contact from './components/sections/Contact'

const ParticleBackground = lazy(() =>
  import('./components/canvas/ParticleBackground')
)

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-100 overflow-x-clip">
        {/* Lazy-loaded 3D Animated Particle Starfield */}
        <Suspense fallback={null}>
          <ParticleBackground />
        </Suspense>

        {/* Subtle ambient CSS glows for rich depth */}
        <div
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-grid-pattern"
          aria-hidden="true"
        >
          <div className="ambient-glow absolute -top-40 -left-32 w-[34rem] h-[34rem] rounded-full bg-violet-700/15 blur-[120px]" />
          <div className="ambient-glow ambient-glow-medium absolute top-1/3 -right-40 w-[30rem] h-[30rem] rounded-full bg-blue-600/15 blur-[120px]" />
          <div className="ambient-glow ambient-glow-slow absolute bottom-20 left-1/4 w-[26rem] h-[26rem] rounded-full bg-purple-600/12 blur-[120px]" />
        </div>

        <Navbar />

        <main>
          <Hero />
          <About />
          <WhyField />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
