"use client"

import * as React from "react"
import { ThemeToggle } from "./theme-toggle"
import { motion } from "motion/react"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  // Native smooth scrolling replaces a 1200ms requestAnimationFrame loop. The
  // old version called window.scrollTo from the main thread every frame, so any
  // layout or paint work mid-scroll showed up as stutter; it also ignored the
  // `scroll-margin-top` already set on every section. The browser handles this
  // off the main thread and honours prefers-reduced-motion for free.
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const targetId = href.replace(/.*#/, "")
    const elem = document.getElementById(targetId)
    if (elem) {
      e.preventDefault()
      elem.scrollIntoView({ behavior: "smooth", block: "start" })
      history.replaceState(null, "", `#${targetId}`)
    }
    setIsOpen(false)
  }

  const links = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Products", href: "#products" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <motion.nav 
      initial={false}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className="fixed inset-x-0 top-3 z-50 px-3"
    >
      <div className="glass mx-auto max-w-6xl rounded-2xl px-4 sm:px-5">
        <div className="flex h-[68px] items-center justify-between">
          <div className="flex-shrink-0">
            <a href="#profile" className="flex items-center gap-2.5 text-base font-bold tracking-tight sm:text-lg">
              <img src="/assets/main1.png" alt="" className="h-9 w-9 rounded-full border border-white/50 object-cover" />
              <span>Umar Ilyas</span>
            </a>
          </div>
          <div className="hidden md:block">
            <div className="flex items-center gap-1.5">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className="glass-button h-9 rounded-full px-3 text-xs font-medium cursor-pointer lg:px-3.5 lg:text-sm"
                >
                  {link.name}
                </a>
              ))}
              <ThemeToggle />
            </div>
          </div>
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={toggleMenu}
              className="glass-button inline-flex h-10 w-10 items-center justify-center rounded-full text-current focus-visible:outline-none"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          id="mobile-navigation"
          className="glass mx-auto mt-2 max-w-6xl rounded-2xl md:hidden"
        >
          <div className="grid grid-cols-2 gap-2 p-3 text-center">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="glass-button min-h-11 rounded-xl px-3 py-2 text-sm font-medium cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
