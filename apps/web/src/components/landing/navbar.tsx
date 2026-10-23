"use client"

import { useEffect, useState } from "react"
import type { CSSProperties } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { Link, useLocation } from "@tanstack/react-router"

import { Button, buttonVariants } from "@workspace/ui/components/button"
import { ThemeToggle } from "@workspace/ui/components/theme-toggle"

import { Logo } from "../logo"
import { EASE, pressable } from "./motion"

const navItems: { label: string; href: string; to?: string }[] = [
  { label: "Home", href: "#home" },
  { label: "Cars", href: "#product" },
  { label: "Why Carvo", href: "#features" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Rates", href: "#pricing" },
  { label: "FAQs", href: "#faqs" },
]

const menuItem = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.25, ease: EASE } },
}

// Stagger step for the CSS entrance animation (60ms each)
const step = (i: number) => ({ "--i": i }) as CSSProperties

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  const pathname = useLocation({ select: (l) => l.pathname })
  const onHome = pathname === "/"
  // Hash links only work on the landing page; elsewhere point back to it.
  const hashPrefix = onHome ? "" : import.meta.env.BASE_URL
  const isItemActive = (item: (typeof navItems)[number]) =>
    item.to
      ? pathname === item.to
      : onHome && activeSection === item.href.slice(1)

  useEffect(() => {
    const sections = navItems
      .filter((item) => !item.to)
      .map((item) => document.querySelector(item.href))
      .filter(Boolean) as HTMLElement[]

    const handleScroll = () => {
      const scrollTop = window.scrollY
      setScrolled(scrollTop > 20)

      if (scrollTop < 100) {
        setActiveSection("home")
        return
      }

      const position = scrollTop + 120
      let current = "home"

      for (const section of sections) {
        if (section.offsetTop <= position) current = section.id
      }

      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("resize", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
    }
  }, [])

  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <header
      className={[
        "inset-x-0 top-0 z-50 overflow-x-clip transition-colors duration-300",
        scrolled ? "fixed" : "absolute",
        scrolled
          ? "border-b bg-background/85 shadow-sm backdrop-blur-xl"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="nav-in flex items-center gap-2"
          style={step(0)}
        >
          <Logo className="h-7 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="nav-in hidden items-center gap-1 rounded-full border bg-background/60 px-2 py-1.5 shadow-sm backdrop-blur-md lg:flex"
          style={step(1)}
        >
          {navItems.map((item) => {
            const isActive = isItemActive(item)
            const className = [
              "relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors",
              isActive
                ? "text-background"
                : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
            ].join(" ")
            const content = (
              <>
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    className="absolute inset-0 rounded-full bg-foreground shadow-sm"
                  />
                )}
                <span className="relative">{item.label}</span>
              </>
            )

            return item.to ? (
              <Link key={item.href} to={item.to} className={className}>
                {content}
              </Link>
            ) : (
              <a
                key={item.href}
                href={hashPrefix + item.href}
                className={className}
              >
                {content}
              </a>
            )
          })}
        </nav>

        {/* Desktop Actions */}
        <div
          className="nav-in hidden items-center gap-2 md:flex"
          style={step(2)}
        >
          <ThemeToggle compact />

          <motion.div {...pressable}>
            <Button
              variant="outline"
              size="sm"
              className="bg-background"
              onClick={() =>
                window.open(`${import.meta.env.BASE_URL}dashboard`, "_blank")
              }
            >
              Live Preview
            </Button>
          </motion.div>

          <motion.div {...pressable}>
            <Link
              to="/auth/login"
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonVariants({ size: "sm" })} gap-1.5 !rounded-full`}
            >
              Sign in
              <ArrowUpRight className="size-4" />
            </Link>
          </motion.div>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="outline"
          size="icon"
          className="nav-in border bg-background/70 backdrop-blur-md md:hidden"
          style={step(2)}
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mobileMenuOpen ? "close" : "open"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="inline-flex"
            >
              {mobileMenuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </motion.span>
          </AnimatePresence>
        </Button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "110%" }}
            animate={{ x: 0 }}
            exit={{ x: "110%" }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-x-4 top-[68px] overflow-hidden rounded-2xl border bg-background/95 shadow-xl backdrop-blur-xl md:hidden"
          >
            <motion.nav
              initial="hidden"
              animate="show"
              variants={{
                show: {
                  transition: { staggerChildren: 0.04, delayChildren: 0.05 },
                },
              }}
              className="p-3"
            >
              <div className="flex flex-col">
                {navItems.map((item) => {
                  const className = [
                    "rounded-lg px-3 py-3 text-sm font-medium transition-colors",
                    isItemActive(item)
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  ].join(" ")

                  return (
                    <motion.div key={item.href} variants={menuItem}>
                      {item.to ? (
                        <Link
                          to={item.to}
                          onClick={closeMobileMenu}
                          className={`block ${className}`}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          href={hashPrefix + item.href}
                          onClick={closeMobileMenu}
                          className={`block ${className}`}
                        >
                          {item.label}
                        </a>
                      )}
                    </motion.div>
                  )
                })}
              </div>

              <motion.div
                variants={menuItem}
                className="mt-2 flex gap-2 border-t pt-3"
              >
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    window.open(
                      `${import.meta.env.BASE_URL}dashboard`,
                      "_blank"
                    )
                    closeMobileMenu()
                  }}
                >
                  Live Preview
                </Button>

                <Link
                  to="/auth/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  className={`${buttonVariants({ size: "default" })} flex-1 gap-1.5`}
                >
                  Sign in
                  <ArrowUpRight className="size-4" />
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
