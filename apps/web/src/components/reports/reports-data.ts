import { bookings, getBookingStats, type BookingStatus } from "../bookings/bookings-data"
import { contacts, rentalCount } from "../contacts/contacts-data"
import { fleet } from "../fleet/fleet-data"

const DAY = 86_400_000

export const compactUSD = (n: number) =>
  n >= 1000 ? `$${(n / 1000).toFixed(1)}K` : `$${Math.round(n)}`

const pct = (part: number, whole: number) =>
  whole > 0 ? Math.round((part / whole) * 100) : 0

// Numbers for the Reports page, worked out from the Bookings, Cars, Leads and
// Customers pages so every page tells the same story. Call it while rendering.
export function getReportNumbers() {
  const count = (status: BookingStatus) =>
    bookings.filter((b) => b.status === status).length

  const live = bookings.filter((b) => b.status !== "Cancelled")
  const days = (b: (typeof bookings)[number]) =>
    Math.max(1, Math.round((Date.parse(b.returnDate) - Date.parse(b.pickupDate)) / DAY))

  const completed = count("Completed")
  const active = count("Active")
  const overdue = count("Overdue")
  const reserved = count("Reserved")
  const cancelled = count("Cancelled")
  const started = completed + active + overdue

  // Money still to come in: all of Unpaid, half of Partial
  const toCollect = live.reduce(
    (sum, b) =>
      sum + (b.payment === "Unpaid" ? b.total : b.payment === "Partial" ? b.total / 2 : 0),
    0
  )

  const rented = fleet.filter((c) => c.status === "Rented").length
  const available = fleet.filter((c) => c.status === "Available").length
  const reservedCars = fleet.filter((c) => c.status === "Reserved").length
  const unavailable = fleet.length - rented - available - reservedCars

  const stats = getBookingStats(bookings)

  return {
    revenue: live.reduce((sum, b) => sum + b.total, 0),
    monthRevenue: stats.revenue,
    monthTargetPct: Math.min(100, pct(stats.revenue, 20000)),
    toCollect: Math.round(toCollect),
    completed,
    active,
    overdue,
    reserved,
    started,
    perWeek: Math.round(live.length / 4.3),
    completionRate: pct(completed, completed + cancelled),
    avgDays: live.length ? live.reduce((sum, b) => sum + days(b), 0) / live.length : 0,
    customers: contacts.length,
    inUse: pct(rented, fleet.length),
    onTime: pct(started - overdue, started),
    repeat: pct(contacts.filter((c) => rentalCount(c) > 1).length, contacts.length),
    // share of the cars, in percent
    share: {
      rented: pct(rented, fleet.length),
      available: pct(available, fleet.length),
      reserved: pct(reservedCars, fleet.length),
      unavailable: pct(unavailable, fleet.length),
    },
  }
}

// How many bookings, and how much money, in each status
export function getBookingsByStatus() {
  const statuses: BookingStatus[] = ["Reserved", "Active", "Overdue", "Completed", "Cancelled"]
  return statuses.map((status) => {
    const list = bookings.filter((b) => b.status === status)
    return { status, count: list.length, value: list.reduce((sum, b) => sum + b.total, 0) }
  })
}
