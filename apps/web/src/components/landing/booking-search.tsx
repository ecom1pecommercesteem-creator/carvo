"use client"

import { useState } from "react"
import { CalendarDays, ChevronDown, MapPin, Search } from "lucide-react"

import { Button } from "@workspace/ui/components/button"

export const LOCATIONS = [
  "New York",
  "Los Angeles",
  "Chicago",
  "Miami",
  "Dallas",
  "San Francisco",
  "Las Vegas",
  "Seattle",
]

const today = () => new Date().toLocaleDateString("en-CA")

const field =
  "h-11 w-full rounded-lg border bg-background pl-10 pr-3 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 [color-scheme:light] dark:[color-scheme:dark]"

export function BookingSearch() {
  const [pickup, setPickup] = useState(today())

  // Front-end only for now: jump to the fleet.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    window.location.hash = "product"
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto grid max-w-4xl gap-3 rounded-2xl border bg-background/80 p-3 text-left shadow-xl backdrop-blur-md sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_auto]"
    >
      <label className="relative block">
        <span className="sr-only">Pickup location</span>
        <MapPin className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <select name="location" className={`${field} appearance-none pr-9`} defaultValue="">
          <option value="" disabled>
            Pickup location
          </option>
          {LOCATIONS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      </label>

      <label className="relative block">
        <span className="sr-only">Pickup date</span>
        <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="date"
          name="pickup"
          required
          min={today()}
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
          className={field}
        />
      </label>

      <label className="relative block">
        <span className="sr-only">Return date</span>
        <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="date"
          name="return"
          required
          min={pickup}
          className={field}
        />
      </label>

      <Button type="submit" size="lg" className="h-11 gap-2 rounded-full px-6 sm:col-span-2 lg:col-span-1">
        <Search className="size-4" />
        Search cars
      </Button>
    </form>
  )
}
