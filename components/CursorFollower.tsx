"use client"

import { useEffect, useState } from "react"
import "../styles/cursor.css"

export default function CursorFollower() {
  const [isVisible, setIsVisible] = useState(false)
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([])

  useEffect(() => {
    // Don't run on touch devices
    if ("ontouchstart" in window) return

    let trailId = 0

    const handleMouseMove = (e: MouseEvent) => {
      setIsVisible(true)

      // Add trail particle
      trailId++
      setTrail((prev) => [
        ...prev.slice(-20),
        { x: e.clientX, y: e.clientY, id: trailId },
      ])
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
      setTrail([])
    }

    // Clean up old trail particles
    const cleanupInterval = setInterval(() => {
      setTrail((prev) => prev.slice(-12))
    }, 50)

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      clearInterval(cleanupInterval)
    }
  }, [])

  // Don't render on touch devices
  if (typeof window !== "undefined" && "ontouchstart" in window) {
    return null
  }

  if (!isVisible) return null

  return (
    <>
      {/* Trail particles only - keep default cursor */}
      {trail.map((particle, index) => (
        <div
          key={particle.id}
          className="cursor-trail"
          style={{
            left: particle.x,
            top: particle.y,
            opacity: ((index + 1) / trail.length) * 0.7,
            transform: `translate(-50%, -50%) scale(${((index + 1) / trail.length) * 0.9 + 0.1})`,
          }}
        />
      ))}
    </>
  )
}
