import { About } from "@/components/portfolio/about"
import { Certifications } from "@/components/portfolio/certifications"
import { Contact } from "@/components/portfolio/contact"
import { Education } from "@/components/portfolio/education"
import { Experience } from "@/components/portfolio/experience"
import { Hero } from "@/components/portfolio/hero"
import { Marquee } from "@/components/portfolio/marquee"
import { Nav } from "@/components/portfolio/nav"
import { Projects } from "@/components/portfolio/projects"
import { Skills } from "@/components/portfolio/skills"

export default function Page() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Contact />
    </main>
  )
}
