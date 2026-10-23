import { bookings } from "../bookings/bookings-data"
import { fleet } from "../fleet/fleet-data"
import { leads } from "../leads/leads-data"

export type EventType = "pickup" | "return" | "service" | "delivery" | "meeting"

export type CalendarView = "month" | "week" | "day" | "agenda"

export interface CalendarEvent {
  id: string
  title: string
  type: EventType
  start: Date
  /** Exclusive end. All-day events end at 00:00 of the day after their last day. */
  end: Date
  allDay: boolean
  location?: string
  description?: string
  attendees: string[]
  /** Car from the Cars page this event is about */
  carId?: string
  /** Lead from the Leads page this event is about */
  leadId?: string
}

export const EVENT_TYPES: EventType[] = [
  "pickup",
  "return",
  "service",
  "delivery",
  "meeting",
]

export const CALENDAR_VIEWS: { value: CalendarView; label: string }[] = [
  { value: "month", label: "Month" },
  { value: "week", label: "Week" },
  { value: "day", label: "Day" },
  { value: "agenda", label: "Agenda" },
]

/**
 * Tailwind needs full class names, so every colour is written out per type.
 * dot    – small colour marker
 * chip   – translucent pill (month view, agenda)
 * block  – solid-ish card (week / day time grid)
 * solid  – filled pill for all-day events
 * accent – left border colour for time-grid cards
 */
export const EVENT_TYPE_CONFIG: Record<
  EventType,
  { label: string; dot: string; chip: string; block: string; solid: string; accent: string }
> = {
  pickup: {
    label: "Pickup",
    dot: "bg-blue-500",
    chip: "bg-blue-500/10 text-blue-700 hover:bg-blue-500/20 dark:text-blue-300",
    block:
      "bg-blue-100 text-blue-900 hover:bg-blue-200 dark:bg-blue-950 dark:text-blue-100 dark:hover:bg-blue-900",
    solid: "bg-blue-500 text-white",
    accent: "border-l-blue-500",
  },
  return: {
    label: "Return",
    dot: "bg-emerald-500",
    chip: "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300",
    block:
      "bg-emerald-100 text-emerald-900 hover:bg-emerald-200 dark:bg-emerald-950 dark:text-emerald-100 dark:hover:bg-emerald-900",
    solid: "bg-emerald-500 text-white",
    accent: "border-l-emerald-500",
  },
  delivery: {
    label: "Delivery",
    dot: "bg-purple-500",
    chip: "bg-purple-500/10 text-purple-700 hover:bg-purple-500/20 dark:text-purple-300",
    block:
      "bg-purple-100 text-purple-900 hover:bg-purple-200 dark:bg-purple-950 dark:text-purple-100 dark:hover:bg-purple-900",
    solid: "bg-purple-500 text-white",
    accent: "border-l-purple-500",
  },
  service: {
    label: "Service",
    dot: "bg-amber-500",
    chip: "bg-amber-500/10 text-amber-700 hover:bg-amber-500/20 dark:text-amber-300",
    block:
      "bg-amber-100 text-amber-900 hover:bg-amber-200 dark:bg-amber-950 dark:text-amber-100 dark:hover:bg-amber-900",
    solid: "bg-amber-500 text-white",
    accent: "border-l-amber-500",
  },
  meeting: {
    label: "Meeting",
    dot: "bg-rose-500",
    chip: "bg-rose-500/10 text-rose-700 hover:bg-rose-500/20 dark:text-rose-300",
    block:
      "bg-rose-100 text-rose-900 hover:bg-rose-200 dark:bg-rose-950 dark:text-rose-100 dark:hover:bg-rose-900",
    solid: "bg-rose-500 text-white",
    accent: "border-l-rose-500",
  },
}

// ---------------------------------------------------------------------------
// Demo data - generated relative to today so the calendar is never empty.
// ---------------------------------------------------------------------------

function at(dayOffset: number, hour: number, minute = 0) {
  const date = new Date()
  date.setHours(hour, minute, 0, 0)
  date.setDate(date.getDate() + dayOffset)
  return date
}

function allDayRange(dayOffset: number, days = 1) {
  return { start: at(dayOffset, 0), end: at(dayOffset + days, 0) }
}

function createBaseEvents(): CalendarEvent[] {
  return [
    {
      id: "evt-1",
      title: "Pickup - Hyundai Accent (Daniel Carter)",
      type: "pickup",
      start: at(0, 10),
      end: at(0, 10, 30),
      allDay: false,
      location: "Downtown Branch",
      description: "Customer pickup, 5-day rental. Check ID and deposit.",
      attendees: ["Daniel Carter", "Alex Morgan"],
    },
    {
      id: "evt-2",
      title: "Return - Nissan Juke",
      type: "return",
      start: at(0, 14),
      end: at(0, 14, 30),
      allDay: false,
      location: "Airport Branch",
      description: "Inspect for damage and check fuel level on return.",
      attendees: ["Olivia Martin"],
    },
    {
      id: "evt-3",
      title: "Team standup",
      type: "meeting",
      start: at(0, 9),
      end: at(0, 9, 30),
      allDay: false,
      location: "Main Office",
      description: "Daily review of pickups, returns and car status.",
      attendees: ["Alex Morgan", "Jamie Wilson", "Sophia Chen"],
    },
    {
      id: "evt-4",
      title: "Oil change - Ford Expedition",
      type: "service",
      start: at(1, 11),
      end: at(1, 12),
      allDay: false,
      location: "Service Bay 2",
      description: "Scheduled 10,000 km service.",
      attendees: ["Caleb Reed"],
    },
    {
      id: "evt-5",
      title: "Delivery - BMW M5 (Sophia Chen)",
      type: "delivery",
      start: at(1, 15, 30),
      end: at(1, 16, 30),
      allDay: false,
      location: "Customer address",
      attendees: ["Sophia Chen", "Jamie Wilson"],
    },
    {
      id: "evt-6",
      title: "Pre-rental inspection - Tesla Model 3",
      type: "service",
      start: at(2, 9),
      end: at(2, 9, 45),
      allDay: false,
      description: "Photograph all panels and log mileage before handover.",
      attendees: ["Caleb Reed"],
    },
    {
      id: "evt-7",
      title: "Corporate account meeting",
      type: "meeting",
      start: at(3, 13),
      end: at(3, 14, 30),
      allDay: false,
      location: "Main Boardroom",
      description: "Discuss long-term car rental terms with a corporate customer.",
      attendees: ["Alex Morgan", "Jamie Wilson", "Caleb Reed"],
    },
    {
      id: "evt-8",
      title: "Pickup - Nissan Juke (Liam Brooks)",
      type: "pickup",
      start: at(4, 10, 30),
      end: at(4, 11),
      allDay: false,
      location: "Downtown Branch",
      attendees: ["Liam Brooks"],
    },
    {
      id: "evt-9",
      title: "Car maintenance week",
      type: "service",
      ...allDayRange(5, 2),
      allDay: true,
      location: "Service Centre",
      description: "Brake and tyre checks across the small cars.",
      attendees: ["Caleb Reed", "Jamie Wilson"],
    },
    {
      id: "evt-10",
      title: "Return - Hyundai Accent",
      type: "return",
      start: at(-1, 9, 30),
      end: at(-1, 10),
      allDay: false,
      location: "Airport Branch",
      attendees: ["Alex Morgan"],
    },
    {
      id: "evt-11",
      title: "Delivery - Ford Expedition (Noah Patel)",
      type: "delivery",
      start: at(-2, 16),
      end: at(-2, 17),
      allDay: false,
      location: "Customer hotel",
      attendees: ["Jamie Wilson"],
    },
    {
      id: "evt-12",
      title: "Staff training",
      type: "meeting",
      start: at(-3, 9),
      end: at(-3, 10, 30),
      allDay: false,
      location: "Conference Room B",
      attendees: ["Alex Morgan", "Jamie Wilson", "Sophia Chen"],
    },
    {
      id: "evt-13",
      title: "Insurance renewal",
      type: "meeting",
      ...allDayRange(8),
      allDay: true,
      description: "Car insurance policy expires, renew before this date.",
      attendees: ["Alex Morgan"],
    },
    {
      id: "evt-14",
      title: "Return - Hyundai Accent (Daniel Carter)",
      type: "return",
      start: at(9, 11),
      end: at(9, 11, 30),
      allDay: false,
      location: "Downtown Branch",
      attendees: ["Daniel Carter"],
    },
    {
      id: "evt-15",
      title: "Weekly car review",
      type: "meeting",
      start: at(7, 9),
      end: at(7, 9, 30),
      allDay: false,
      location: "Main Office",
      attendees: ["Alex Morgan", "Jamie Wilson"],
    },
    {
      id: "evt-16",
      title: "Tyre rotation - Nissan Juke",
      type: "service",
      start: at(-6, 15),
      end: at(-6, 16),
      allDay: false,
      location: "Service Bay 1",
      attendees: ["Caleb Reed"],
    },
  ]
}

// ---------------------------------------------------------------------------
// Cars and leads feed the calendar
// ---------------------------------------------------------------------------

const carName = (car: { make: string; model: string }) => `${car.make} ${car.model}`

/**
 * Seed events plus, all taken from the other pages:
 *  - a Pickup and a Return for every booking (cancelled ones are left out)
 *  - a service event for every car, on its "next service" date
 *  - a follow-up for the first few open leads (New / Contacted / Quoted)
 * Events that already mention a car or a customer by name are linked to them too.
 */
export function createSeedEvents(): CalendarEvent[] {
  const base = createBaseEvents()
    .filter((event) => event.type !== "pickup" && event.type !== "return")
    .map((event) => {
    const car = fleet.find((c) => event.title.includes(carName(c)))
    const lead = leads.find((l) => event.attendees.includes(l.name))
    return { ...event, carId: car?.id, leadId: lead?.id }
  })

  const services: CalendarEvent[] = fleet.flatMap((car) => {
    const date = new Date(car.nextService)
    if (Number.isNaN(date.getTime())) return []
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 9)
    const end = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 10)
    return [
      {
        id: `svc-${car.id}`,
        title: `Service - ${carName(car)}`,
        type: "service" as const,
        start,
        end,
        allDay: false,
        location: car.branch,
        description: `Scheduled service for ${car.plate}.`,
        attendees: [],
        carId: car.id,
      },
    ]
  })

  const carFor = (interest: string) => {
    const name = interest.split(" · ")[0]?.trim()
    return fleet.find((c) => carName(c) === name)
  }

  const atTime = (date: Date, hour: number, minute = 0) =>
    new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour, minute)

  const bookingEvents: CalendarEvent[] = bookings
    .filter((b) => b.status !== "Cancelled")
    .flatMap((b) => {
      const pickup = new Date(b.pickupDate)
      const back = new Date(b.returnDate)
      if (Number.isNaN(pickup.getTime()) || Number.isNaN(back.getTime())) return []

      const car = fleet.find((c) => c.plate === b.plate)
      const lead = leads.find((l) => l.name === b.customer)
      const common = {
        allDay: false,
        attendees: [b.customer, b.agent],
        carId: car?.id,
        leadId: lead?.id,
      }

      return [
        {
          ...common,
          id: `bk-pickup-${b.id}`,
          title: `Pickup - ${b.car} (${b.customer})`,
          type: "pickup" as const,
          start: atTime(pickup, 10),
          end: atTime(pickup, 10, 30),
          location: b.pickupLocation,
          description: `Booking ${b.id}. ${b.payment}, $${b.total}. Check ID and deposit.`,
        },
        {
          ...common,
          id: `bk-return-${b.id}`,
          title: `Return - ${b.car} (${b.customer})`,
          type: "return" as const,
          start: atTime(back, 17),
          end: atTime(back, 17, 30),
          location: b.pickupLocation,
          description: `Booking ${b.id}. Check the car and fuel level.`,
        },
      ]
    })

  const followUps: CalendarEvent[] = leads
    .filter((l) => l.status === "New" || l.status === "Contacted" || l.status === "Quoted")
    .slice(0, 8)
    .map((lead, i) => {
      const car = carFor(lead.company)
      return {
        id: `lead-follow-${lead.id}`,
        title: `Follow up - ${lead.name}`,
        type: "meeting" as const,
        start: at((i % 6) + 1, 11 + (i % 5)),
        end: at((i % 6) + 1, 11 + (i % 5), 30),
        allDay: false,
        description: `Call about ${lead.company}.`,
        attendees: [lead.name, lead.owner.name],
        carId: car?.id,
        leadId: lead.id,
      }
    })

  return [...base, ...services, ...bookingEvents, ...followUps]
}
