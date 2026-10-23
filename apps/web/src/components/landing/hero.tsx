"use client"

import { useState, type CSSProperties } from "react"
import { Link } from "@tanstack/react-router"
import { motion } from "motion/react"
import { ArrowRight, Check, MapPin, Play, Sparkles, Star } from "lucide-react"

import { buttonVariants } from "@workspace/ui/components/button"
import { BookingSearch } from "./booking-search"
import { HeroBackground } from "./hero-background"
import { carImg, FLEET } from "./images"
import { pressable } from "./motion"

// Stagger step for the CSS entrance animation (70ms each)
const step = (i: number) => ({ "--i": i }) as CSSProperties

export function Hero() {
  const [tab, setTab] = useState(FLEET[0]!)

  return (
    <section id="home" className="relative isolate overflow-hidden">
      <HeroBackground />

      <div className="mx-auto max-w-7xl px-4 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-36">
        <div className="mx-auto max-w-4xl text-center">
          <div className="hero-in" style={step(0)}>
            <a
              href="#features"
              className="group mb-6 inline-flex items-center gap-2 rounded-full border bg-background/70 py-1 pl-1 pr-3.5 text-xs font-medium shadow-xs backdrop-blur transition-colors hover:bg-muted"
            >
              <span className="flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-primary-foreground">
                <Sparkles className="size-3" />
                New
              </span>
              Free cancellation on every booking
              <ArrowRight className="size-3 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <h1
            className="hero-in text-balance text-4xl font-medium leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-6xl"
            style={step(1)}
          >
            Rent the perfect car,
            <br />
            <span className="font-serif font-normal italic tracking-[-0.02em] text-primary">
              ready when you are.
            </span>
          </h1>

          <p
            className="hero-in mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg"
            style={step(2)}
          >
            From city runabouts to luxury and sports cars, Carvo gets you on
            the road in minutes. Transparent daily rates, no hidden fees, and
            pickup at 40+ locations.
          </p>

          <div
            className="hero-in mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={step(3)}
          >
            <motion.div {...pressable}>
              <a
                href="#pricing"
                className={`${buttonVariants({ size: "lg" })} h-11 gap-2 !rounded-full px-6 shadow-lg shadow-foreground/10`}
              >
                Book a car
                <ArrowRight className="size-4" />
              </a>
            </motion.div>
            <motion.div {...pressable}>
              <Link
                to="/reports"
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonVariants({ size: "lg", variant: "outline" })} h-11 gap-2 !rounded-full border-foreground/15 bg-background px-6 shadow-sm hover:border-foreground/25 hover:bg-muted`}
              >
                <Play className="size-4 fill-current" />
                View dashboard
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="hero-in mt-10" style={step(5)}>
          <BookingSearch />
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </span>
              <b className="font-semibold text-foreground">4.9</b> from 2,000+ reviews
            </span>
            {["No hidden fees", "Free cancellation", "24/7 roadside support"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-foreground" />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Fleet preview */}
        <div
          className="hero-in mx-auto mt-12 max-w-7xl pb-20 sm:mt-14 sm:pb-24"
          style={step(6)}
        >
          <div className="mb-4 flex justify-center">
            <div
              role="tablist"
              className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border bg-background/80 p-1.5 shadow-xs backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {FLEET.map((t) => {
                const active = tab.id === t.id

                return (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={active}
                    aria-label={t.label}
                    onClick={() => setTab(t)}
                    className={`relative flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-medium transition-colors sm:px-4 ${active
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="hero-tab"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                        className="absolute inset-0 rounded-full bg-primary shadow-xs"
                      />
                    )}
                    <t.icon className="relative size-3.5" />
                    <span className={`relative ${active ? "" : "hidden sm:inline"}`}>
                      {t.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border bg-muted shadow-2xl ring-1 ring-foreground/5">
            <motion.img
              key={tab.id}
              src={carImg(tab.img, 1800)}
              alt={`${tab.label} car`}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="block aspect-[4/3] w-full object-cover sm:aspect-[16/8]"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/70 to-transparent p-5 text-white sm:p-7">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-white/70">
                  Starting from
                </p>
                <p className="text-xl font-semibold sm:text-2xl">
                  {tab.label} cars
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-semibold sm:text-3xl">
                  ${tab.price}
                  <span className="text-sm font-normal text-white/70"> / day</span>
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-white/70">
                  <MapPin className="size-3" /> Pickup at 40+ locations
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}