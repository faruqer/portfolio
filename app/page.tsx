"use client"

import Navigation from "@/components/Navigation"
import Hero from "@/sections/Hero"
import Projects from "@/sections/Projects"
import Skills from "@/sections/Skills"
import About from "@/sections/About"
import Contact from "@/sections/Contact"
import Footer from "@/components/Footer"
import CursorFollower from "@/components/CursorFollower"
import ScrollAnimator from "@/components/ScrollAnimator"

export default function Home() {
  return (
    <main>
      <CursorFollower />
      <ScrollAnimator />
      <Navigation />
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}
