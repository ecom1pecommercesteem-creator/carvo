"use client"

import { Quote, Star } from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar"

import { CountUp } from "./count-up"
import { carImg } from "./images"
import { Section } from "./section"
import { SectionHeading } from "./section-heading"
import { Item, Reveal, Stagger } from "./motion"

const testimonials = [
  {
    quote:
      "I booked the Panamera before my flight. Pickup at the airport was straightforward, and the total matched the price I saw when I booked.",
    name: "Alex Rivera",
    role: "Frequent Traveler",
    initials: "AR",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&h=96&q=80",
    car: "Porsche Panamera",
    gradient: "from-violet-500 to-fuchsia-600",
  },
  {
    quote:
      "We rented the Expedition for a week away. There was plenty of room for our bags, and it was clean and ready when we arrived.",
    name: "Elena Rostova",
    role: "Family Road Trip",
    initials: "ER",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=96&h=96&q=80",
    car: "Ford Expedition",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    quote:
      "We use Carvo for staff travel. Having the rentals together on one monthly invoice has made expenses much easier to track.",
    name: "Marcus Vance",
    role: "Operations Manager",
    initials: "MV",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=96&h=96&q=80",
    car: "BMW M5",
    gradient: "from-orange-500 to-amber-600",
  },
  {
    quote:
      "I got a flat late in the evening and called roadside support. They explained what to do, and help arrived sooner than I expected.",
    name: "Sarah Chen",
    role: "Weekend Renter",
    initials: "SC",
    avatar:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=96&h=96&q=80",
    car: "Fiat 500",
    gradient: "from-pink-500 to-rose-600",
  },
]

const stats = [
  {
    value: (
      <>
        <CountUp value={4.9} decimals={1} />
        /5
      </>
    ),
    label: "Average rating",
  },
  {
    value: (
      <>
        <CountUp value={40} />+
      </>
    ),
    label: "Pickup locations",
  },
  {
    value: (
      <>
        <CountUp value={500} />+
      </>
    ),
    label: "Cars to choose from",
  },
  { value: "24/7", label: "Roadside support" },
]

const Stars = ({ className }: { className: string }) => (
  <div className="flex gap-0.5 text-amber-400">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={`${className} fill-current`} />
    ))}
  </div>
)

export function Testimonials() {
  const [featured, ...rest] = testimonials

  return (
    <Section id="testimonials" className="border-t py-20">
      <Reveal>
        <SectionHeading
          eyebrow="REVIEWS"
          title="Loved by drivers across the country."
          description="A few of the things that make renting with Carvo easier."
        />
      </Reveal>

      {/* Stats */}
      <Stagger
        delay={0.05}
        className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <Item key={stat.label}>
            <div className="rounded-2xl border bg-card px-6 py-5 text-center shadow-xs">
              <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {stat.value}
              </dd>
              <dt className="mt-1 text-xs text-muted-foreground">
                {stat.label}
              </dt>
            </div>
          </Item>
        ))}
      </Stagger>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        {/* Featured */}
        <Reveal variant="slideLeft" className="lg:col-span-3">
          <figure className="relative flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-2xl border bg-foreground p-8 text-white sm:p-10">
            <img
              src={carImg("1503376780353-7e6692767b70", 1400)}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30" />
            <Quote className="absolute top-6 right-6 size-20 text-white/10" />

            <div className="relative flex items-center justify-between">
              <Stars className="size-4" />
              <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
                Rented: {featured.car}
              </span>
            </div>

            <div className="relative">
              <blockquote className="text-xl leading-relaxed font-medium tracking-tight sm:text-2xl">
                “{featured.quote}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/20 pt-5">
                <Avatar className="size-10 ring-2 ring-white/20">
                  <AvatarImage src={featured.avatar} alt={featured.name} />
                  <AvatarFallback
                    className={`bg-gradient-to-br text-xs font-bold text-white ${featured.gradient}`}
                  >
                    {featured.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-sm font-semibold">{featured.name}</div>
                  <div className="text-xs text-white/70">{featured.role}</div>
                </div>
              </figcaption>
            </div>
          </figure>
        </Reveal>

        {/* Supporting */}
        <Stagger delay={0.05} className="grid gap-4 lg:col-span-2">
          {rest.map((t) => (
            <Item key={t.name}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <Stars className="size-3" />
                  <span className="text-xs text-muted-foreground">{t.car}</span>
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-foreground">
                  “{t.quote}”
                </blockquote>

                <figcaption className="mt-5 flex items-center gap-3">
                  <Avatar className="size-8">
                    <AvatarImage src={t.avatar} alt={t.name} />
                    <AvatarFallback
                      className={`bg-gradient-to-br text-[11px] font-semibold text-white ${t.gradient}`}
                    >
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="leading-tight">
                    <div className="text-xs font-semibold text-foreground">
                      {t.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {t.role}
                    </div>
                  </div>
                </figcaption>
              </figure>
            </Item>
          ))}
        </Stagger>
      </div>
    </Section>
  )
}
