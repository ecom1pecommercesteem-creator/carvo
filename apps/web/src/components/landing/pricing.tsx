"use client"

import { ArrowRight, Check, Percent } from "lucide-react"

import { buttonVariants } from "@workspace/ui/components/button"

import { carImg, FLEET } from "./images"
import { Section } from "./section"
import { SectionHeading } from "./section-heading"
import { Item, Reveal, Stagger } from "./motion"

const byId = (id: string) => FLEET.find((c) => c.id === id)!

const plans = [
  {
    car: byId("economy"),
    blurb: "City driving and short trips.",
    items: ["Up to 4 passengers", "Unlimited mileage", "Full insurance included", "Free cancellation"],
  },
  {
    car: byId("sedan"),
    blurb: "Comfortable for work and longer drives.",
    items: ["Up to 5 passengers", "Unlimited mileage", "Full insurance included", "Free additional driver"],
  },
  {
    car: byId("suv"),
    blurb: "Family trips and extra luggage.",
    items: ["Up to 7 passengers", "Unlimited mileage", "Full insurance included", "Child seat on request"],
    popular: true,
  },
  {
    car: byId("luxury"),
    blurb: "Business travel and special occasions.",
    items: ["Premium interior", "300 km/day included", "Full insurance included", "Priority airport pickup"],
  },
]

export function Pricing() {
  return (
    <Section id="pricing" className="border-t bg-muted/30 py-20">
      <Reveal>
        <SectionHeading
          eyebrow="RATES"
          title="Simple daily rates. No surprises."
          description="Insurance and taxes are included in every price you see. Pay only for the days you drive."
        />
      </Reveal>

      <Stagger delay={0.05} className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {plans.map(({ car, blurb, items, popular }) => (
          <Item key={car.id}>
            <div
              className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${popular ? "border-primary ring-1 ring-primary/40" : ""}`}
            >
              {popular && (
                <span className="absolute right-4 top-4 z-10 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow">
                  Most popular
                </span>
              )}

              <div className="overflow-hidden">
                <img
                  src={carImg(car.img, 900)}
                  alt={`${car.label} car`}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-semibold tracking-tight">
                  {car.label}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{blurb}</p>

                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold tracking-tight">
                    ${car.price}
                  </span>
                  <span className="text-xs font-medium uppercase text-muted-foreground">
                    / day
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-2.5 border-t pt-6">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-foreground" />
                      <span className="text-sm text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#home"
                  className={`${buttonVariants({ variant: popular ? "default" : "outline", size: "lg" })} mt-7 h-11 w-full gap-2`}
                >
                  Book {car.label}
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          </Item>
        ))}
      </Stagger>

      <Reveal className="mt-6">
        <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border bg-muted/30 px-6 py-5 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-foreground/10 bg-foreground/10 text-foreground">
              <Percent className="size-4" />
            </span>
            <p className="text-sm">
              <span className="font-semibold">Renting for a week or longer?</span>{" "}
              <span className="text-muted-foreground">
                Save up to 25% with weekly and monthly rates.
              </span>
            </p>
          </div>
          <a href="#faqs" className="text-sm font-medium underline-offset-4 hover:underline">
            See how it works
          </a>
        </div>
      </Reveal>
    </Section>
  )
}
