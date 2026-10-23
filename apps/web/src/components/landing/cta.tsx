"use client"

import { ArrowRight, Phone } from "lucide-react"

import { buttonVariants } from "@workspace/ui/components/button"

import { carImg } from "./images"
import { Reveal } from "./motion"

export function Cta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <Reveal variant="scaleIn">
        <div className="relative overflow-hidden rounded-3xl border bg-zinc-950 text-white">
          <img
            src={carImg("1494976388531-d1058494cdd8", 1800)}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-y-0 right-0 hidden h-full w-3/5 object-cover md:block [mask-image:linear-gradient(to_right,transparent,black_45%)]"
          />
          <div className="relative max-w-xl px-8 py-14 sm:px-12 sm:py-20">
            <h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
              Ready to hit the road?
            </h2>
            <p className="mt-4 text-base text-white/70 sm:text-lg">
              Book in minutes, pick up today. Free cancellation up to 24 hours
              before pickup.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#home"
                className={`${buttonVariants({ size: "lg" })} h-11 gap-2 !rounded-full px-6`}
              >
                Book a car
                <ArrowRight className="size-4" />
              </a>
              <a
                href="tel:+18005550123"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-sm font-medium transition-colors hover:bg-white/10"
              >
                <Phone className="size-4" />
                Call us
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
