"use client"

import { useState } from "react"
import "../styles/navigation.css"

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Projects", id: "projects" },
    { label: "Skills", id: "skills" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ]

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <a href="#home" className="logo">
            <span className="logo-icon">{"</"}</span>
            <span>Portfolio</span>
          </a>
        </div>

        <button
          className={`menu-toggle ${mobileMenuOpen ? "active" : ""}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${mobileMenuOpen ? "active" : ""}`}>
          {navItems.map((item) => (
            <li key={item.id}>
              <button onClick={() => scrollToSection(item.id)} className="nav-link">
                {item.label}
              </button>
            </li>
          ))}
          <li>
            <a href="https://docs.google.com/document/d/1SoIElzqvA-RtcRPyUV__KWiW5jH-2A564t_9pR2cEbY/edit?usp=sharing" className="resume-btn" target="_blank">
              <span className="resume-icon">↓</span>
              Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
