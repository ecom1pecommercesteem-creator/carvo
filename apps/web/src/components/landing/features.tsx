"use client"

import {
  Baby,
  Briefcase,
  CalendarCheck,
  CalendarClock,
  Car,
  Fuel,
  LifeBuoy,
  MapPin,
  ShieldCheck,
} from "lucide-react"

import { carImg } from "./images"
import { Section } from "./section"
import { SectionHeading } from "./section-heading"
import { Item, Reveal, Stagger } from "./motion"

const features = [
  {
    icon: CalendarCheck,
    title: "Instant booking",
    description:
      "Reserve a car in minutes and get instant confirmation by email.",
  },
  {
    icon: ShieldCheck,
    title: "Full insurance included",
    description:
      "Every rental comes with comprehensive coverage and no hidden fees.",
  },
  {
    icon: MapPin,
    title: "40+ pickup locations",
    description:
      "Collect at the airport, downtown or a branch near you and return elsewhere.",
  },
  {
    icon: Car,
    title: "Modern, well-kept cars",
    description:
      "Late-model cars, serviced and cleaned before every single rental.",
  },
  {
    icon: LifeBuoy,
    title: "24/7 roadside support",
    description:
      "Breakdown, flat tyre or lockout: help is one call away, day or night.",
  },
  {
    icon: CalendarClock,
    title: "Free cancellation",
    description:
      "Plans change. Cancel up to 24 hours before pickup at no cost.",
  },
  {
    icon: Briefcase,
    title: "Business rentals",
    description:
      "Monthly plans and corporate accounts with one consolidated invoice.",
  },
  {
    icon: Baby,
    title: "Extras on request",
    description:
      "Child seats, GPS, additional drivers and more, added at booking.",
  },
  {
    icon: Fuel,
    title: "Flexible fuel options",
    description:
      "Prepay a full tank or return it full. You choose what suits you.",
  },
]

const [highlight, ...rest] = [
  features[1],
  ...features.filter((_, i) => i !== 1),
]

export function Features() {
  const HighlightIcon = highlight.icon

  return (
    <Section id="features" className="border-y bg-muted/30">
      <Reveal>
        <SectionHeading
          eyebrow="WHY CARVO"
          title="Everything you need for a smooth rental."
          description="Simple pricing, great cars and real people on hand if you need them."
        />
      </Reveal>

      <Stagger
        delay={0.05}
        className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {/* Highlight card */}
        <Item className="sm:col-span-2 lg:row-span-2">
          <div className="group relative h-full min-h-72 overflow-hidden rounded-2xl border bg-muted">
            <img
              src={carImg("1503736334956-4c8f8e92946d", 1400)}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            <div className="relative flex h-full min-h-72 flex-col justify-end p-6 text-white sm:p-8">
              <div className="flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/15 text-white shadow-sm backdrop-blur-md">
                <HighlightIcon className="size-5" />
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">
                {highlight.title}
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-white/75">
                {highlight.description}
              </p>
            </div>
          </div>
        </Item>

        {rest.map((feature) => {
          const Icon = feature.icon

          return (
            <Item key={feature.title}>
              <div className="group h-full rounded-2xl border bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-lg">
                <div className="flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/15 text-foreground shadow-sm backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-white/25 dark:text-white">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-5 text-sm font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </Item>
          )
        })}
      </Stagger>
    </Section>
  )
}
