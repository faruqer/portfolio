"use client"

import { useEffect } from "react"

export default function ScrollAnimator() {
  useEffect(() => {
    const rootElement = document.documentElement
    rootElement.classList.add("scroll-animate-enabled")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view")
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -8% 0px",
      }
    )

    const observedElements = new WeakSet<Element>()

    const registerElements = () => {
      const revealElements = document.querySelectorAll<HTMLElement>(".fade-in-up, .fade-in, .slide-in-left")
      revealElements.forEach((element) => {
        if (observedElements.has(element) || element.classList.contains("in-view")) return
        observedElements.add(element)
        observer.observe(element)
      })
    }

    registerElements()

    const mutationObserver = new MutationObserver(() => {
      registerElements()
    })

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    })

    return () => {
      mutationObserver.disconnect()
      observer.disconnect()
      rootElement.classList.remove("scroll-animate-enabled")
    }
  }, [])

  return null
}
