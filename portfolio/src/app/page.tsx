import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { About } from "@/components/About"
import { Experience } from "@/components/Experience"
import { Skills } from "@/components/Skills"
import { Products } from "@/components/Products"
import { Projects } from "@/components/Projects"
import { Certifications } from "@/components/Certifications"
import { Contact } from "@/components/Contact"
import { BackgroundSpline } from "@/components/BackgroundSpline"

export default function Home() {
  return (
    <main className="relative w-full overflow-x-hidden">
      <BackgroundSpline />
      {/*
        No backdrop-blur here. A 2px blur over an already-soft gradient is
        invisible, but it forced the browser to re-filter the whole page on
        every frame of the animated background — a major source of scroll
        jitter on phones.
      */}
      <div className="relative z-10 w-full bg-white/10 dark:bg-black/10 transition-colors">
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Products />
        <Projects />
        <Certifications />
        <Contact />
      </div>
    </main>
  )
}
