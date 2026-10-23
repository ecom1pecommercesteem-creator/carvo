"use client"

import { ArrowUpRight, Briefcase, Check, Cog, Users } from "lucide-react"

import { buttonVariants } from "@workspace/ui/components/button"

import { carImg, FLEET } from "./images"
import { Section } from "./section"
import { SectionHeading } from "./section-heading"
import { Item, Reveal, Stagger } from "./motion"

export function Product() {
  return (
    <Section
      id="product"
      className="dark relative overflow-hidden border-t bg-background pt-16 text-foreground sm:pt-24 lg:pt-28"
    >
      {/* Background Radial Dot Pattern */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Section Heading */}
      <Reveal>
        <SectionHeading
          eyebrow="CARS"
          title="A car for every trip, every budget."
          description="Choose from economy, sedans, SUVs, luxury and sports cars, all maintained and cleaned before every rental."
        />
      </Reveal>

      <div className="relative mt-16 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Content */}
        <Reveal variant="slideLeft">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs">
              <span className="size-1.5 rounded-full bg-primary" />
              EASY BOOKING
            </p>

            <h3 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
              From booking to return, in a few taps.
            </h3>

            <p className="mt-5 text-base leading-7 text-muted-foreground">
              Pick your car, choose your dates and pick it up at the branch nearest you. Carvo keeps pricing clear and the process fast, with no paperwork surprises at the counter.
            </p>

            {/* Benefits */}
            <Stagger className="mt-8 space-y-4">
              <Item>
                <div className="flex gap-3">
                  <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-foreground/10 bg-foreground/10 text-foreground">
                    <Check className="size-3" />
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold">
                      Book in minutes
                    </h4>

                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      Search by date and location, compare cars side by side and confirm instantly.
                    </p>
                  </div>
                </div>
              </Item>

              <Item>
                <div className="flex gap-3">
                  <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-foreground/10 bg-foreground/10 text-foreground">
                    <Check className="size-3" />
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold">
                      Flexible pickup and return
                    </h4>

                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      Collect from any of our branches or the airport and return to a different location.
                    </p>
                  </div>
                </div>
              </Item>

              <Item>
                <div className="flex gap-3">
                  <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-foreground/10 bg-foreground/10 text-foreground">
                    <Check className="size-3" />
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold">
                      Clear, fair pricing
                    </h4>

                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      Daily rates include insurance and taxes. What you see is what you pay.
                    </p>
                  </div>
                </div>
              </Item>
            </Stagger>

            {/* CTA */}
            <Reveal>
              <a
                href="#features"
                className="mt-8 inline-flex items-center gap-2 rounded-lg border bg-background px-4 py-2.5 text-sm font-medium shadow-sm transition-colors hover:bg-muted"
              >
                Why choose Carvo
                <ArrowUpRight className="size-4" />
              </a>
            </Reveal>
          </div>
        </Reveal>

        {/* Fleet cards */}
        <Reveal variant="slideRight">
          <div className="grid gap-4 sm:grid-cols-2">
            {FLEET.slice(1).map((car) => (
              <div
                key={car.id}
                className="group overflow-hidden rounded-2xl border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="overflow-hidden">
                  <img
                    src={carImg(car.img, 800)}
                    alt={`${car.label} car`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold">{car.label}</h4>
                    <p className="text-right">
                      <span className="text-lg font-bold">${car.price}</span>
                      <span className="text-xs text-muted-foreground"> /day</span>
                    </p>
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <li className="flex items-center gap-1"><Users className="size-3.5" />{car.seats} seats</li>
                    <li className="flex items-center gap-1"><Briefcase className="size-3.5" />{car.bags} bags</li>
                    <li className="flex items-center gap-1"><Cog className="size-3.5" />{car.gearbox}</li>
                  </ul>
                  <a
                    href="#home"
                    className={`${buttonVariants({ variant: "outline", size: "sm" })} mt-4 w-full`}
                  >
                    Book {car.label}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}