import {
  agents,
  bookings,
  nextBookingId,
  saveBooking,
  TODAY,
  type Booking,
} from "../bookings/bookings-data"
import { fleet } from "../fleet/fleet-data"
import type { Lead } from "./leads-data"

const DAY = 86_400_000

// "5 days" -> 5, "2 weeks" -> 14, "Weekend" -> 2
function tripDays(text?: string) {
  if (!text) return 3
  const n = parseInt(text, 10)
  if (/weekend/i.test(text)) return 2
  if (/week/i.test(text)) return (Number.isFinite(n) ? n : 1) * 7
  if (/day/i.test(text)) return Number.isFinite(n) ? n : 3
  return 3
}

const label = (time: number) =>
  new Date(time).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })

/** The booking that belongs to this lead, if there is one. */
export function bookingForLead(lead: Lead): Booking | undefined {
  return (
    bookings.find((b) => b.id === lead.bookingId) ??
    bookings.find((b) => b.customer === lead.name)
  )
}

/**
 * Keeps bookings in step with a lead's status (mock data, so this edits the shared array):
 *  - Booked: create a booking from the lead's car and trip length, unless it has one already
 *  - Lost: cancel the booking if the rental has not started yet
 * Mutates `lead.bookingId` so the lead remembers its booking.
 */
export function syncBookingWithLead(lead: Lead) {
  const existing = bookingForLead(lead)

  if (lead.status === "Lost") {
    if (existing?.status === "Reserved") saveBooking({ ...existing, status: "Cancelled" })
    return
  }
  if (lead.status !== "Booked") return
  if (existing) {
    lead.bookingId = existing.id
    return
  }

  const [carText, tripText] = lead.company.split(" · ")
  const car = fleet.find((c) => `${c.make} ${c.model}` === carText?.trim())
  // No specific car chosen yet: there is nothing to book
  if (!car) return

  const days = tripDays(tripText)
  const start = Date.parse(TODAY) + DAY
  const booking: Booking = {
    id: nextBookingId(),
    customer: lead.name,
    email: lead.email,
    car: `${car.make} ${car.model}`,
    plate: car.plate,
    pickupDate: label(start),
    returnDate: label(start + days * DAY),
    pickupLocation: car.branch,
    status: "Reserved",
    total: days * car.dailyRate,
    payment: "Unpaid",
    agent: agents.includes(lead.owner.name) ? lead.owner.name : agents[0]!,
  }
  saveBooking(booking)
  lead.bookingId = booking.id
}
