import { MapPin } from "lucide-react"

import { LOCATIONS } from "./booking-search"
import { Reveal } from "./motion"

export function Locations() {
  return (
    <Reveal className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <p className="text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Pick up in 40+ cities including
      </p>
      <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {LOCATIONS.map((city) => (
          <li
            key={city}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <MapPin className="size-3.5" />
            {city}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
