import { formatUSD, getBookingStats, type Booking } from "./bookings-data"

export function BookingsStats({ bookings }: { bookings: Booking[] }) {
  const s = getBookingStats(bookings)
  const items = [
    { label: "Active rentals", value: String(s.active) },
    { label: "Pickups today", value: String(s.pickupsToday) },
    { label: "Overdue returns", value: String(s.overdue) },
    { label: "Revenue this month", value: formatUSD(s.revenue) },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">{item.label}</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  )
}
