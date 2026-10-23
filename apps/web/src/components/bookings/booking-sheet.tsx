"use client"

import { useState, type FormEvent } from "react"

import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@workspace/ui/components/sheet"

import {
  carCategories,
  carPhoto,
  fleet,
  type Car,
  type CarCategory,
} from "../fleet/fleet-data"
import {
  agents,
  bookingPayments,
  bookingStatuses,
  formatUSD,
  nextBookingId,
  pickupLocations,
  type Booking,
  type BookingPayment,
  type BookingStatus,
} from "./bookings-data"

type BookingSheetProps = {
  booking: Booking | null
  open: boolean
  formKey: number
  onOpenChange: (open: boolean) => void
  onSave: (booking: Booking) => void
}

const emptyBooking = (): Booking => ({
  id: nextBookingId(),
  customer: "",
  email: "",
  car: "",
  plate: "",
  pickupDate: "",
  returnDate: "",
  pickupLocation: pickupLocations[0]!,
  status: "Reserved",
  total: 0,
  payment: "Unpaid",
  agent: agents[0]!,
})

// "2026-10-21" <-> "Oct 21, 2026" (parsed at noon to dodge timezone shifts)
const toLabel = (iso: string) =>
  iso
    ? new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : ""

const toIso = (label: string) => {
  const t = Date.parse(label)
  if (Number.isNaN(t)) return ""
  const d = new Date(t)
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const carOf = (b: Pick<Booking, "car" | "plate">): Car | undefined =>
  fleet.find((c) => c.plate === b.plate) ??
  fleet.find((c) => `${c.make} ${c.model}` === b.car)

const daysBetween = (pickup: string, ret: string) => {
  const days = Math.round((Date.parse(ret) - Date.parse(pickup)) / 86_400_000)
  return Number.isFinite(days) && days > 0 ? days : 0
}

// Total = days x the car's daily rate, so it always agrees with the Cars page
const priceOf = (b: Booking) => {
  const car = carOf(b)
  const days = daysBetween(b.pickupDate, b.returnDate)
  return car && days > 0 ? car.dailyRate * days : 0
}

export function BookingSheet(props: BookingSheetProps) {
  // Remount the form each time the sheet opens so it starts from fresh values
  return <BookingSheetForm key={props.formKey} {...props} />
}

function BookingSheetForm({
  booking,
  open,
  onOpenChange,
  onSave,
}: BookingSheetProps) {
  const isEdit = booking !== null
  const [form, setForm] = useState<Booking>(() => booking ?? emptyBooking())
  const [category, setCategory] = useState<CarCategory | "">(
    () => (booking ? carOf(booking)?.category : undefined) ?? ""
  )
  const [error, setError] = useState("")

  const car = carOf(form)
  const days = daysBetween(form.pickupDate, form.returnDate)
  const models = fleet.filter((c) => c.category === category)

  const update = <K extends keyof Booking>(field: K, value: Booking[K]) => {
    setForm((current) => {
      const next = { ...current, [field]: value }
      // dates change the price
      if (field === "pickupDate" || field === "returnDate") next.total = priceOf(next)
      return next
    })
    setError("")
  }

  const pickCar = (label: string) => {
    const chosen = fleet.find((c) => `${c.make} ${c.model}` === label)
    if (!chosen) return
    setForm((current) => {
      const next = { ...current, car: label, plate: chosen.plate }
      next.total = priceOf(next)
      return next
    })
    setError("")
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!car) {
      setError("Please choose a car type and a car model.")
      return
    }
    if (days === 0) {
      setError("The return date must be after the pickup date.")
      return
    }

    onSave({
      ...form,
      customer: form.customer.trim(),
      email: form.email.trim(),
      car: form.car.trim(),
      plate: form.plate.trim().toUpperCase(),
      total: Math.max(0, Number(form.total) || 0),
    })
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto p-6 sm:max-w-lg"
      >
        <SheetHeader className="p-0">
          <SheetTitle>{isEdit ? `Edit ${form.id}` : "New Booking"}</SheetTitle>
          <SheetDescription>
            {isEdit
              ? "Update this booking's details."
              : `Create a new rental booking (${form.id}).`}
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="booking-customer">Customer</Label>
              <Input
                id="booking-customer"
                required
                value={form.customer}
                onChange={(e) => update("customer", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="booking-email">Email Address</Label>
              <Input
                id="booking-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Car type</Label>
              <Select
                value={category}
                onValueChange={(value) => {
                  setCategory((value ?? "") as CarCategory | "")
                  setForm((current) => ({ ...current, car: "", plate: "", total: 0 }))
                  setError("")
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select car type" />
                </SelectTrigger>
                <SelectContent>
                  {carCategories.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Car model</Label>
              <Select
                value={form.car}
                onValueChange={(value) => value && pickCar(value)}
                disabled={!category}
              >
                <SelectTrigger className="w-full">
                  <SelectValue
                    placeholder={category ? "Select car model" : "Choose a car type first"}
                  >
                    {form.car || null}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {models.map((c) => (
                    <SelectItem key={c.id} value={`${c.make} ${c.model}`}>
                      {c.make} {c.model} · ${c.dailyRate}/day
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {car && (
            <div className="flex items-center gap-4 rounded-lg border bg-muted/30 p-3">
              <img
                src={carPhoto(car, 600)}
                alt={`${car.make} ${car.model}`}
                className="h-16 w-28 shrink-0 rounded-md border bg-muted object-contain"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {car.make} {car.model}
                </p>
                <p className="text-xs text-muted-foreground">
                  {car.plate} · {car.transmission} · {car.fuel}
                </p>
                <p className="mt-0.5 text-sm font-medium">${car.dailyRate} / day</p>
              </div>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="booking-pickup">Pickup Date</Label>
              <Input
                id="booking-pickup"
                type="date"
                required
                min="2020-01-01"
                value={toIso(form.pickupDate)}
                onChange={(e) => update("pickupDate", toLabel(e.target.value))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="booking-return">Return Date</Label>
              <Input
                id="booking-return"
                type="date"
                required
                min={toIso(form.pickupDate) || "2020-01-01"}
                value={toIso(form.returnDate)}
                onChange={(e) => update("returnDate", toLabel(e.target.value))}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Pickup Location</Label>
              <Select
                value={form.pickupLocation}
                onValueChange={(value) => value && update("pickupLocation", value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  {pickupLocations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Agent</Label>
              <Select
                value={form.agent}
                onValueChange={(value) => value && update("agent", value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select agent" />
                </SelectTrigger>
                <SelectContent>
                  {agents.map((agent) => (
                    <SelectItem key={agent} value={agent}>
                      {agent}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={form.status}
                onValueChange={(value) =>
                  value && update("status", value as BookingStatus)
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  {bookingStatuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Payment</Label>
              <Select
                value={form.payment}
                onValueChange={(value) =>
                  value && update("payment", value as BookingPayment)
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Payment" />
                </SelectTrigger>
                <SelectContent>
                  {bookingPayments.map((payment) => (
                    <SelectItem key={payment} value={payment}>
                      {payment}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Total (USD)</Label>
              <div className="flex h-8 items-center rounded-lg border bg-muted/40 px-2.5 text-sm">
                <span className="font-semibold tabular-nums">{formatUSD(form.total)}</span>
              </div>
              {car && days > 0 && (
                <p className="text-xs text-muted-foreground">
                  {days} days × ${car.dailyRate}/day
                </p>
              )}
            </div>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <div className="flex justify-end gap-2 border-t pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              {isEdit ? "Save changes" : "Create booking"}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  )
}
