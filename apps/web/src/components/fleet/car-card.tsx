"use client"

import { cn } from "@workspace/ui/lib/utils"
import { Badge } from "@workspace/ui/components/badge"

import {
  carPhoto,
  statusDots,
  statusStyles,
  type Car,
} from "./fleet-data"

// A car as a photo card. The whole car always shows: the photo is never cropped.
export function CarCard({
  car,
  onView,
}: {
  car: Car
  onView: (car: Car) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onView(car)}
      className="group flex flex-col overflow-hidden rounded-xl border bg-card text-left shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <img
          src={carPhoto(car, 300)}
          alt=""
          className="absolute inset-0 size-full scale-125 object-cover opacity-70 blur-2xl"
        />
        <img
          src={carPhoto(car, 800)}
          alt={`${car.make} ${car.model}`}
          loading="lazy"
          className="relative size-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />

        <Badge
          variant="outline"
          className={cn(
            "absolute top-2.5 left-2.5 gap-1.5 bg-background/90 backdrop-blur",
            statusStyles[car.status]
          )}
        >
          <span className={cn("size-1.5 rounded-full", statusDots[car.status])} />
          {car.status}
        </Badge>

        <div className="absolute top-2.5 right-2.5 rounded-lg border bg-background/90 px-2 py-1 text-xs font-semibold backdrop-blur">
          ${car.dailyRate}
          <span className="font-normal text-muted-foreground"> /day</span>
        </div>
      </div>

      <div className="space-y-2 p-3">
        <div>
          <p className="truncate text-sm font-semibold">
            {car.make} {car.model}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {car.year} · {car.category} · {car.plate}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 text-[11px] text-muted-foreground">
          <span className="rounded-md bg-muted px-1.5 py-0.5">{car.fuel}</span>
          <span className="rounded-md bg-muted px-1.5 py-0.5">{car.transmission}</span>
          <span className="rounded-md bg-muted px-1.5 py-0.5">
            {car.mileage.toLocaleString("en-US")} km
          </span>
        </div>

        <p className="truncate text-xs text-muted-foreground">{car.branch}</p>
      </div>
    </button>
  )
}
