"use client"

import { motion, useReducedMotion } from "motion/react"
import {
  Check,
  ChevronRight,
  Clock,
  KeyRound,
  MapPin
  
} from "lucide-react"
import type {LucideIcon} from "lucide-react";

import { EASE, Item, Reveal, Stagger, VIEWPORT } from "./motion"
import { Section } from "./section"
import { SectionHeading } from "./section-heading"

const steps = [
  {
    title: "Choose your car",
    description:
      "Pick a location and dates, then compare cars by type and rate.",
  },
  {
    title: "Book online",
    description:
      "Confirm in minutes. Insurance and taxes are already included.",
  },
  {
    title: "Pick up and go",
    description: "Collect your keys at the branch or airport and hit the road.",
  },
]

/* ---------- Mini UI mockups (one per step) ---------- */
const mini = "text-[10px] leading-tight"

function CarRow({
  name,
  rate,
  selected,
}: {
  name: string
  rate: string
  selected?: boolean
}) {
  return (
    <div
      className={`flex items-center justify-between rounded-md border px-2 py-2 ${selected ? "border-primary/50 bg-primary/5" : ""}`}
    >
      <div>
        <p className="font-medium">{name}</p>
        <p className="text-[8px] text-muted-foreground">{rate}</p>
      </div>
      <span
        className={`flex size-4 items-center justify-center rounded ${selected ? "bg-primary text-primary-foreground" : "border"}`}
      >
        {selected && <Check className="size-2.5" />}
      </span>
    </div>
  )
}

function ChooseMock() {
  return (
    <div className={`${mini} space-y-2.5`}>
      <p className="text-xs font-semibold">Choose your car</p>
      <div className="flex h-6 items-center justify-between rounded-md border bg-background px-2">
        <span className="flex items-center gap-1.5">
          <MapPin className="size-2.5 text-foreground" />
          Los Angeles
        </span>
        <span className="text-muted-foreground">Oct 24 – Oct 28</span>
      </div>
      <CarRow name="BMW 4 Series" rate="$89 / day · Automatic" selected />
      <CarRow name="Audi A4" rate="$74 / day · Automatic" />
      <CarRow name="Ford Mustang" rate="$96 / day · Manual" />
    </div>
  )
}

function SummaryRow({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className="flex items-center justify-between border-b py-1.5">
      <span className="text-muted-foreground">{label}</span>
      <span className={accent ? "font-medium text-emerald-500" : "font-medium"}>
        {value}
      </span>
    </div>
  )
}

function BookMock() {
  return (
    <div className={`${mini} space-y-2.5`}>
      <p className="text-xs font-semibold">Confirm your booking</p>
      <div className="rounded-md border px-2 py-2">
        <p className="font-medium">BMW 4 Series</p>
        <p className="text-[8px] text-muted-foreground">
          Oct 24 – Oct 28 · 4 days
        </p>
      </div>
      <div>
        <SummaryRow label="4 days × $89" value="$356" />
        <SummaryRow label="Insurance" value="Included" accent />
        <SummaryRow label="Taxes & fees" value="Included" accent />
        <div className="flex items-center justify-between pt-1.5 text-xs font-semibold">
          <span>Total</span>
          <span>$356</span>
        </div>
      </div>
      <div className="flex h-7 items-center justify-center rounded-md bg-primary font-medium text-primary-foreground">
        Confirm booking
      </div>
    </div>
  )
}

function PickupRow({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: LucideIcon
  label: string
  value: string
  tone: string
}) {
  return (
    <div
      className={`flex items-center gap-2 rounded-md border-l-2 bg-muted/50 px-2.5 py-2 ${tone}`}
    >
      <Icon className="size-3.5 shrink-0" />
      <div>
        <p className="text-[8px] text-muted-foreground">{label}</p>
        <p className="font-medium text-foreground">{value}</p>
      </div>
    </div>
  )
}

function PickupMock() {
  return (
    <div className={`${mini} space-y-2`}>
      <div>
        <p className="text-xs font-semibold">Your BMW is ready</p>
        <p className="mt-1 text-[8px] text-muted-foreground">
          Show your booking at the counter and drive away
        </p>
      </div>
      <PickupRow
        icon={MapPin}
        label="Pickup branch"
        value="LAX Airport, Terminal 3"
        tone="border-primary text-primary"
      />
      <PickupRow
        icon={Clock}
        label="Pickup time"
        value="Oct 24 · 10:00 AM"
        tone="border-amber-500 text-amber-500"
      />
      <PickupRow
        icon={KeyRound}
        label="Keys"
        value="Ready at the counter"
        tone="border-emerald-500 text-emerald-500"
      />
    </div>
  )
}

const mocks = [ChooseMock, BookMock, PickupMock]

export function HowItWorks() {
  const reduce = useReducedMotion()

  return (
    <Section id="how-it-works" className="border-y bg-muted/20 py-20 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="HOW IT WORKS"
          title="On the road in three simple steps."
          description="No paperwork surprises and no waiting at the counter."
        />
      </Reveal>

      <Stagger
        delay={0.1}
        className="mt-14 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-10"
      >
        {steps.map((step, i) => {
          const Mock = mocks[i]
          return (
            <Item key={step.title} className="relative">
              {/* Mockup card: fixed height so all three timelines line up */}
              <div className="relative h-[17.5rem] rounded-2xl border bg-card p-4 shadow-sm">
                <div className="size-full overflow-hidden">
                  <Mock />
                </div>

                {/* Arrow between cards */}
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-1/2 -right-[2.125rem] z-10 hidden size-7 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 md:flex"
                  >
                    <ChevronRight className="size-4" />
                  </span>
                )}
              </div>

              {/* Timeline node */}
              <div className="relative mt-8 flex items-center">
                <span className="relative z-10 flex size-5 items-center justify-center rounded-full border-2 border-primary bg-background">
                  <span className="size-2 rounded-full bg-primary" />
                </span>
                <motion.span
                  aria-hidden
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={VIEWPORT}
                  transition={{
                    duration: 0.8,
                    ease: EASE,
                    delay: 0.3 + i * 0.25,
                  }}
                  className={`absolute left-2.5 h-px origin-left bg-gradient-to-r from-primary to-primary/20 ${i < steps.length - 1 ? "right-0 md:-right-10" : "right-0"}`}
                />
              </div>

              <p className="mt-4 text-xs font-medium text-primary">
                Step {i + 1}
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
                {step.description}
              </p>
            </Item>
          )
        })}
      </Stagger>
    </Section>
  )
}
