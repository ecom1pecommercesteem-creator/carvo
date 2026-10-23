import { fleet } from "../fleet/fleet-data"

export type BookingStatus =
  | "Reserved"
  | "Active"
  | "Completed"
  | "Overdue"
  | "Cancelled"

export type BookingPayment = "Paid" | "Partial" | "Unpaid"

export type Booking = {
  id: string
  customer: string
  email: string
  car: string
  plate: string
  pickupDate: string
  returnDate: string
  pickupLocation: string
  status: BookingStatus
  total: number
  payment: BookingPayment
  agent: string
}

export const statusStyles: Record<BookingStatus, string> = {
  Reserved:
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-400",
  Active:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-400",
  Completed:
    "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400",
  Overdue:
    "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-400",
  Cancelled:
    "border-zinc-200 bg-zinc-50 text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-500",
}

export const paymentStyles: Record<BookingPayment, string> = {
  Paid: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-400",
  Partial:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-400",
  Unpaid:
    "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-400",
}

export const bookingStatuses = Object.keys(statusStyles) as BookingStatus[]
export const bookingPayments = Object.keys(paymentStyles) as BookingPayment[]
export const pickupLocations = [
  "Airport Terminal",
  "Downtown",
  "Central Station",
  "Hotel District",
  "City Mall",
]
export const agents = [
  "Alex Morgan",
  "Priya Sharma",
  "Jamie Wilson",
  "Daniel Kim",
]

const femaleNames = new Set([
  "Sarah", "Emily", "Olivia", "Ava", "Sophia", "Isabella", "Mia", "Charlotte",
  "Amelia", "Harper", "Evelyn", "Abigail", "Emma", "Ella", "Grace", "Priya",
  "Aisha", "Amara", "Ananya", "Astrid", "Camila", "Chloe", "Fiona", "Hannah",
  "Isabelle", "Kaitlyn", "Lena", "Maya", "Nadia", "Sophia", "Victoria", "Zoe",
  "Maria",
])

// Stable, gender-matched portrait for a name (randomuser.me); the same name always gets the same photo
export function avatarFor(name: string) {
  const hash = [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 90, 7)
  const gender = femaleNames.has(name.split(" ")[0]!) ? "women" : "men"
  return `https://randomuser.me/api/portraits/${gender}/${hash}.jpg`
}

// "Today" for the mock data set
export const TODAY = "Oct 21, 2026"

type Row = [
  customer: string,
  car: string,
  plate: string,
  pickup: string,
  ret: string,
  location: string,
  status: BookingStatus,
  total: number,
  payment: BookingPayment,
]

const rows: Row[] = [
  ["Sarah Chen", "BMW M4", "CRV-2690", "Oct 18, 2026", "Oct 24, 2026", "Airport Terminal", "Active", 1260, "Paid"],
  ["Marcus Rivera", "Hyundai Accent", "CRV-4867", "Oct 19, 2026", "Oct 22, 2026", "Downtown", "Active", 285, "Paid"],
  ["Emily Watson", "Tesla Model 3", "CRV-8845", "Oct 20, 2026", "Oct 25, 2026", "Central Station", "Active", 640, "Partial"],
  ["Liam Johnson", "Nissan Juke", "CRV-5969", "Oct 14, 2026", "Oct 19, 2026", "City Mall", "Overdue", 330, "Partial"],
  ["Olivia Brown", "Ford Expedition", "CRV-3539", "Oct 12, 2026", "Oct 20, 2026", "Hotel District", "Overdue", 920, "Unpaid"],
  ["Noah Davis", "Mercedes-Benz C-Class", "CRV-7489", "Oct 21, 2026", "Oct 26, 2026", "Airport Terminal", "Reserved", 875, "Partial"],
  ["Ava Martinez", "Hyundai Accent", "CRV-4867", "Oct 21, 2026", "Oct 23, 2026", "Downtown", "Reserved", 240, "Paid"],
  ["Ethan Garcia", "Ford Expedition", "CRV-3539", "Oct 22, 2026", "Oct 29, 2026", "Central Station", "Reserved", 560, "Unpaid"],
  ["Sophia Lee", "Audi A4", "CRV-1324", "Oct 24, 2026", "Oct 27, 2026", "Hotel District", "Reserved", 510, "Partial"],
  ["Mason Clark", "Toyota Tacoma", "CRV-1420", "Oct 25, 2026", "Nov 1, 2026", "City Mall", "Reserved", 980, "Unpaid"],
  ["Isabella Lopez", "Lamborghini Huracán", "CRV-9525", "Oct 15, 2026", "Oct 21, 2026", "Airport Terminal", "Active", 510, "Paid"],
  ["James Wilson", "Nissan GT-R", "CRV-7579", "Oct 1, 2026", "Oct 6, 2026", "Downtown", "Completed", 375, "Paid"],
  ["Mia Anderson", "Audi A4", "CRV-1324", "Oct 3, 2026", "Oct 8, 2026", "Central Station", "Completed", 350, "Paid"],
  ["Benjamin Thomas", "BMW M5", "CRV-2739", "Oct 5, 2026", "Oct 12, 2026", "Airport Terminal", "Completed", 1050, "Paid"],
  ["Charlotte Moore", "Tesla Roadster", "CRV-6902", "Oct 7, 2026", "Oct 10, 2026", "Hotel District", "Completed", 520, "Paid"],
  ["Lucas Taylor", "Honda CR-V", "CRV-5452", "Oct 8, 2026", "Oct 15, 2026", "City Mall", "Completed", 595, "Paid"],
  ["Amelia Jackson", "Volkswagen Polo", "CRV-2089", "Oct 9, 2026", "Oct 12, 2026", "Downtown", "Completed", 190, "Paid"],
  ["Henry White", "Ford Mustang", "CRV-1964", "Oct 10, 2026", "Oct 14, 2026", "Airport Terminal", "Completed", 720, "Paid"],
  ["Harper Harris", "Honda CR-V", "CRV-5452", "Oct 11, 2026", "Oct 16, 2026", "Central Station", "Completed", 460, "Paid"],
  ["Alexander Martin", "Ford Expedition", "CRV-3539", "Oct 13, 2026", "Oct 17, 2026", "Hotel District", "Completed", 380, "Paid"],
  ["Evelyn Thompson", "Fiat 500", "CRV-2476", "Oct 16, 2026", "Oct 19, 2026", "City Mall", "Completed", 165, "Paid"],
  ["Daniel Robinson", "Mercedes-AMG GT", "CRV-5741", "Sep 20, 2026", "Sep 27, 2026", "Airport Terminal", "Completed", 1540, "Paid"],
  ["Abigail Walker", "Hyundai Accent", "CRV-4867", "Sep 22, 2026", "Sep 25, 2026", "Downtown", "Completed", 285, "Paid"],
  ["Michael Young", "Toyota Tacoma", "CRV-1420", "Sep 25, 2026", "Oct 2, 2026", "Central Station", "Completed", 665, "Paid"],
  ["Emma King", "Nissan Juke", "CRV-5969", "Sep 28, 2026", "Oct 1, 2026", "City Mall", "Completed", 165, "Paid"],
  ["Jacob Wright", "Nissan Juke", "CRV-5969", "Sep 15, 2026", "Sep 20, 2026", "Hotel District", "Completed", 425, "Paid"],
  ["Ella Scott", "Mercedes-Benz C-Class", "CRV-7489", "Oct 2, 2026", "Oct 9, 2026", "Airport Terminal", "Completed", 1330, "Paid"],
  ["William Green", "Ford Expedition", "CRV-3539", "Oct 17, 2026", "Oct 20, 2026", "Downtown", "Cancelled", 410, "Unpaid"],
  ["Grace Adams", "Tesla Model 3", "CRV-8845", "Oct 23, 2026", "Oct 26, 2026", "Central Station", "Cancelled", 385, "Partial"],
  ["Jack Baker", "Toyota Tacoma", "CRV-1420", "Oct 6, 2026", "Oct 9, 2026", "City Mall", "Cancelled", 420, "Paid"],
]

// Total = days x the car's daily rate, so it always agrees with the Cars page
function priceFor(r: Row) {
  const car =
    fleet.find((c) => c.plate === r[2]) ??
    fleet.find((c) => `${c.make} ${c.model}` === r[1])
  const days = Math.round(
    (new Date(r[4]).getTime() - new Date(r[3]).getTime()) / 86_400_000
  )
  return car && days > 0 ? car.dailyRate * days : r[7]
}

export const bookings: Booking[] = rows.map((r, i) => ({
  id: `BK-${1001 + i}`,
  customer: r[0],
  email: `${r[0].toLowerCase().replace(" ", ".")}@gmail.com`,
  car: r[1],
  plate: r[2],
  pickupDate: r[3],
  returnDate: r[4],
  pickupLocation: r[5],
  status: r[6],
  total: priceFor(r),
  payment: r[8],
  agent: agents[i % agents.length]!,
}))

export function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export const formatUSD = (n: number) => `$${n.toLocaleString("en-US")}`

export function nextBookingId() {
  const max = bookings.reduce(
    (m, b) => Math.max(m, Number(b.id.replace("BK-", "")) || 0),
    1000
  )
  return `BK-${max + 1}`
}

// Updates an existing booking, or adds a new one at the top (mutates the shared array)
export function saveBooking(booking: Booking) {
  const index = bookings.findIndex((b) => b.id === booking.id)
  if (index !== -1) bookings[index] = booking
  else bookings.unshift(booking)
}

export function removeBookings(ids: Set<string>) {
  for (let i = bookings.length - 1; i >= 0; i--) {
    if (ids.has(bookings[i]!.id)) bookings.splice(i, 1)
  }
}

export function getBookingStats(list: Booking[]) {
  const today = Date.parse(TODAY)
  const month = new Date(today).getMonth()
  return {
    active: list.filter((b) => b.status === "Active").length,
    pickupsToday: list.filter(
      (b) => b.status === "Reserved" && Date.parse(b.pickupDate) === today
    ).length,
    overdue: list.filter((b) => b.status === "Overdue").length,
    revenue: list
      .filter(
        (b) =>
          b.status !== "Cancelled" &&
          new Date(Date.parse(b.pickupDate)).getMonth() === month
      )
      .reduce((sum, b) => sum + b.total, 0),
  }
}
