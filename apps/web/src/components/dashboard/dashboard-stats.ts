import { bookings, getBookingStats } from "../bookings/bookings-data"
import { fleet, type CarStatus } from "../fleet/fleet-data"
import { leads } from "../leads/leads-data"

const DAY = 86_400_000

// Numbers for the Dashboard, worked out from the Cars, Bookings and Leads pages
// so every page tells the same story. Call it while rendering so edits show up.
export function getDashboardNumbers() {
  const count = (status: CarStatus) =>
    fleet.filter((car) => car.status === status).length

  const live = bookings.filter((b) => b.status !== "Cancelled")
  const totalDays = live.reduce(
    (sum, b) =>
      sum + Math.max(1, Math.round((Date.parse(b.returnDate) - Date.parse(b.pickupDate)) / DAY)),
    0
  )
  const bookedLeads = leads.filter((l) => l.status === "Booked").length
  const rented = count("Rented")
  const stats = getBookingStats(bookings)

  return {
    available: count("Available"),
    rented,
    reserved: count("Reserved"),
    cleaning: count("Cleaning"),
    maintenance: count("Maintenance"),
    inUsePercent: fleet.length ? Math.round((rented / fleet.length) * 100) : 0,
    activeRentals: stats.active,
    revenue: stats.revenue,
    avgDays: live.length ? totalDays / live.length : 0,
    bookedRate: leads.length ? Math.round((bookedLeads / leads.length) * 100) : 0,
  }
}

export const formatK = (n: number) =>
  n >= 1000 ? `$${(n / 1000).toFixed(1)}K` : `$${n}`
