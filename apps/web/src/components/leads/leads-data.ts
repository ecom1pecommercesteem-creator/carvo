import { syncBookingWithLead } from "./lead-booking"

export type LeadStatus =
  | "New"
  | "Contacted"
  | "Quoted"
  | "Booked"
  | "Lost"

export type LeadSource =
  | "Website"
  | "Referral"
  | "Walk-in"
  | "Phone"
  | "Corporate"
  | "Campaign"
  | "Social"

export type LeadOwner = {
  name: string
  avatar?: string
}

export type Lead = {
  id: string
  /** Booking created when this lead was marked Booked */
  bookingId?: string
  name: string
  email: string
  // what the customer wants to rent (car and trip), shown as "Interested In"
  company: string
  status: LeadStatus
  score: number
  source: LeadSource
  owner: LeadOwner
  lastActivity: string
}

export const statusStyles: Record<LeadStatus, string> = {
  New:
    "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-400",

  Contacted:
    "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-900 dark:bg-violet-950 dark:text-violet-400",

  Quoted:
    "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-400",

  Booked:
    "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-400",

  Lost:
    "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-400",
}

export const statusDots: Record<LeadStatus, string> = {
  New: "bg-blue-500",
  Contacted: "bg-violet-500",
  Quoted: "bg-amber-500",
  Booked: "bg-emerald-500",
  Lost: "bg-red-500",
}

export const leads: Lead[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah.chen@gmail.com",
    company: "BMW M4 · Weekend",
    status: "Booked",
    score: 86,
    source: "Referral",
    owner: {
      name: "Alex Morgan",
    },
    lastActivity: "2 hours ago",
  },
  {
    id: "2",
    name: "Marcus Rivera",
    email: "marcus.rivera@gmail.com",
    company: "Nissan Juke · 2 weeks",
    status: "Quoted",
    score: 72,
    source: "Walk-in",
    owner: {
      name: "Priya Nair",
    },
    lastActivity: "5 hours ago",
  },
  {
    id: "3",
    name: "Emily Watson",
    email: "emily.watson@outlook.com",
    company: "Tesla Model 3 · 3 days",
    status: "Contacted",
    score: 54,
    source: "Phone",
    owner: {
      name: "Daniel Cho",
    },
    lastActivity: "Yesterday",
  },
  {
    id: "4",
    name: "David Wilson",
    email: "david.wilson@gmail.com",
    company: "Ford Mustang · Weekend",
    status: "New",
    score: 31,
    source: "Website",
    owner: {
      name: "Alex Morgan",
    },
    lastActivity: "Yesterday",
  },
  {
    id: "5",
    name: "Priya Nair",
    email: "priya.nair@gmail.com",
    company: "Mercedes-Benz C-Class · 4 days",
    status: "Booked",
    score: 91,
    source: "Referral",
    owner: {
      name: "Priya Nair",
    },
    lastActivity: "2 days ago",
  },
  {
    id: "6",
    name: "James Carter",
    email: "james.carter@outlook.com",
    company: "Ford Expedition · 1 week",
    status: "Lost",
    score: 18,
    source: "Walk-in",
    owner: {
      name: "Daniel Cho",
    },
    lastActivity: "3 days ago",
  },
  {
    id: "7",
    name: "Lena Fischer",
    email: "lena.fischer@gmail.com",
    company: "Mercedes-AMG GT · 6 days",
    status: "New",
    score: 44,
    source: "Website",
    owner: {
      name: "Alex Morgan",
    },
    lastActivity: "3 days ago",
  },
  {
    id: "8",
    name: "Tomás Rodríguez",
    email: "tomas.rodriguez@gmail.com",
    company: "Fiat 500 · 10 days",
    status: "Contacted",
    score: 63,
    source: "Corporate",
    owner: {
      name: "Priya Nair",
    },
    lastActivity: "4 days ago",
  },
  {
    id: "9",
    name: "Aisha Patel",
    email: "aisha.patel@outlook.com",
    company: "Audi A4 · 3 days",
    status: "Booked",
    score: 88,
    source: "Phone",
    owner: {
      name: "Alex Morgan",
    },
    lastActivity: "1 hour ago",
  },
  {
    id: "10",
    name: "Benjamin Hayes",
    email: "benjamin.hayes@gmail.com",
    company: "Hyundai Accent · 5 days",
    status: "Quoted",
    score: 79,
    source: "Referral",
    owner: {
      name: "Daniel Cho",
    },
    lastActivity: "3 hours ago",
  },
  {
    id: "11",
    name: "Sophia Zhang",
    email: "sophia.zhang@gmail.com",
    company: "BMW M4 · Weekend",
    status: "New",
    score: 25,
    source: "Website",
    owner: {
      name: "Priya Nair",
    },
    lastActivity: "4 hours ago",
  },
  {
    id: "12",
    name: "Oliver Bennett",
    email: "oliver.bennett@outlook.com",
    company: "Nissan Juke · 2 weeks",
    status: "Contacted",
    score: 61,
    source: "Walk-in",
    owner: {
      name: "Alex Morgan",
    },
    lastActivity: "6 hours ago",
  },
  {
    id: "13",
    name: "Camila Vance",
    email: "camila.vance@gmail.com",
    company: "Tesla Model 3 · 3 days",
    status: "Booked",
    score: 94,
    source: "Corporate",
    owner: {
      name: "Priya Nair",
    },
    lastActivity: "8 hours ago",
  },
  {
    id: "14",
    name: "Liam O'Connor",
    email: "liam.oconnor@gmail.com",
    company: "Ford Mustang · Weekend",
    status: "Lost",
    score: 12,
    source: "Website",
    owner: {
      name: "Daniel Cho",
    },
    lastActivity: "1 day ago",
  },
  {
    id: "15",
    name: "Isabelle Dubois",
    email: "isabelle.dubois@outlook.com",
    company: "Mercedes-Benz C-Class · 4 days",
    status: "Quoted",
    score: 83,
    source: "Referral",
    owner: {
      name: "Alex Morgan",
    },
    lastActivity: "1 day ago",
  },
  {
    id: "16",
    name: "Tariq Al-Mansoor",
    email: "tariq.almansoor@gmail.com",
    company: "Ford Expedition · 1 week",
    status: "Contacted",
    score: 58,
    source: "Phone",
    owner: {
      name: "Daniel Cho",
    },
    lastActivity: "1 day ago",
  },
  {
    id: "17",
    name: "Chloe Tanaka",
    email: "chloe.tanaka@gmail.com",
    company: "Mercedes-AMG GT · 6 days",
    status: "Booked",
    score: 89,
    source: "Walk-in",
    owner: {
      name: "Priya Nair",
    },
    lastActivity: "2 days ago",
  },
  {
    id: "18",
    name: "Ethan Wright",
    email: "ethan.wright@outlook.com",
    company: "Fiat 500 · 10 days",
    status: "New",
    score: 37,
    source: "Website",
    owner: {
      name: "Alex Morgan",
    },
    lastActivity: "2 days ago",
  },
  {
    id: "19",
    name: "Amara Okezie",
    email: "amara.okezie@gmail.com",
    company: "Audi A4 · 3 days",
    status: "Quoted",
    score: 76,
    source: "Corporate",
    owner: {
      name: "Daniel Cho",
    },
    lastActivity: "2 days ago",
  },
  {
    id: "20",
    name: "Lucas Moreira",
    email: "lucas.moreira@gmail.com",
    company: "Hyundai Accent · 5 days",
    status: "Lost",
    score: 22,
    source: "Walk-in",
    owner: {
      name: "Priya Nair",
    },
    lastActivity: "3 days ago",
  },
  {
    id: "21",
    name: "Hannah Schmidt",
    email: "hannah.schmidt@outlook.com",
    company: "BMW M4 · Weekend",
    status: "Contacted",
    score: 67,
    source: "Phone",
    owner: {
      name: "Alex Morgan",
    },
    lastActivity: "3 days ago",
  },
  {
    id: "22",
    name: "Rohan Kapoor",
    email: "rohan.kapoor@gmail.com",
    company: "Nissan Juke · 2 weeks",
    status: "Booked",
    score: 92,
    source: "Referral",
    owner: {
      name: "Priya Nair",
    },
    lastActivity: "3 days ago",
  },
  {
    id: "23",
    name: "Zoe Kravitz",
    email: "zoe.kravitz@gmail.com",
    company: "Tesla Model 3 · 3 days",
    status: "New",
    score: 41,
    source: "Website",
    owner: {
      name: "Daniel Cho",
    },
    lastActivity: "4 days ago",
  },
  {
    id: "24",
    name: "Mateo Silva",
    email: "mateo.silva@outlook.com",
    company: "Ford Mustang · Weekend",
    status: "Quoted",
    score: 74,
    source: "Walk-in",
    owner: {
      name: "Alex Morgan",
    },
    lastActivity: "4 days ago",
  },
  {
    id: "25",
    name: "Nadia Hussain",
    email: "nadia.hussain@gmail.com",
    company: "Mercedes-Benz C-Class · 4 days",
    status: "Contacted",
    score: 52,
    source: "Phone",
    owner: {
      name: "Priya Nair",
    },
    lastActivity: "4 days ago",
  },
  {
    id: "26",
    name: "Gabriel Rossi",
    email: "gabriel.rossi@gmail.com",
    company: "Ford Expedition · 1 week",
    status: "Booked",
    score: 85,
    source: "Corporate",
    owner: {
      name: "Daniel Cho",
    },
    lastActivity: "5 days ago",
  },
  {
    id: "27",
    name: "Victoria Sterling",
    email: "victoria.sterling@outlook.com",
    company: "Mercedes-AMG GT · 6 days",
    status: "Lost",
    score: 15,
    source: "Website",
    owner: {
      name: "Alex Morgan",
    },
    lastActivity: "5 days ago",
  },
  {
    id: "28",
    name: "Kenji Sato",
    email: "kenji.sato@gmail.com",
    company: "Fiat 500 · 10 days",
    status: "Quoted",
    score: 81,
    source: "Referral",
    owner: {
      name: "Priya Nair",
    },
    lastActivity: "5 days ago",
  },
  {
    id: "29",
    name: "Fiona Gallagher",
    email: "fiona.gallagher@gmail.com",
    company: "Audi A4 · 3 days",
    status: "New",
    score: 29,
    source: "Walk-in",
    owner: {
      name: "Daniel Cho",
    },
    lastActivity: "6 days ago",
  },
  {
    id: "30",
    name: "Devon Miller",
    email: "devon.miller@outlook.com",
    company: "Hyundai Accent · 5 days",
    status: "Contacted",
    score: 65,
    source: "Phone",
    owner: {
      name: "Alex Morgan",
    },
    lastActivity: "6 days ago",
  },
  {
    id: "31",
    name: "Astrid Lindgren",
    email: "astrid.lindgren@gmail.com",
    company: "BMW M4 · Weekend",
    status: "Booked",
    score: 87,
    source: "Corporate",
    owner: {
      name: "Priya Nair",
    },
    lastActivity: "1 week ago",
  },
  {
    id: "32",
    name: "Julian Vance",
    email: "julian.vance@gmail.com",
    company: "Nissan Juke · 2 weeks",
    status: "Quoted",
    score: 70,
    source: "Website",
    owner: {
      name: "Daniel Cho",
    },
    lastActivity: "1 week ago",
  },
  {
    id: "33",
    name: "Maya Lin",
    email: "maya.lin@outlook.com",
    company: "Tesla Model 3 · 3 days",
    status: "New",
    score: 38,
    source: "Referral",
    owner: {
      name: "Alex Morgan",
    },
    lastActivity: "1 week ago",
  },
  {
    id: "34",
    name: "Carlos Gomez",
    email: "carlos.gomez@gmail.com",
    company: "Ford Mustang · Weekend",
    status: "Lost",
    score: 19,
    source: "Walk-in",
    owner: {
      name: "Priya Nair",
    },
    lastActivity: "1 week ago",
  },
  {
    id: "35",
    name: "Kaitlyn Ross",
    email: "kaitlyn.ross@gmail.com",
    company: "Mercedes-Benz C-Class · 4 days",
    status: "Contacted",
    score: 59,
    source: "Phone",
    owner: {
      name: "Daniel Cho",
    },
    lastActivity: "1 week ago",
  },
  {
    id: "36",
    name: "Dimitri Volkov",
    email: "dimitri.volkov@outlook.com",
    company: "Ford Expedition · 1 week",
    status: "Booked",
    score: 95,
    source: "Corporate",
    owner: {
      name: "Alex Morgan",
    },
    lastActivity: "2 weeks ago",
  },
  {
    id: "37",
    name: "Ananya Roy",
    email: "ananya.roy@gmail.com",
    company: "Mercedes-AMG GT · 6 days",
    status: "Quoted",
    score: 78,
    source: "Referral",
    owner: {
      name: "Priya Nair",
    },
    lastActivity: "2 weeks ago",
  },
  {
    id: "38",
    name: "Soren Rasmussen",
    email: "soren.rasmussen@gmail.com",
    company: "Fiat 500 · 10 days",
    status: "Contacted",
    score: 62,
    source: "Website",
    owner: {
      name: "Daniel Cho",
    },
    lastActivity: "2 weeks ago",
  },
]

export const statusFilters = [
  "All",
  "New",
  "Contacted",
  "Quoted",
  "Booked",
  "Lost",
] as const

export function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

export function scoreColor(score: number) {
  if (score >= 75) return "bg-emerald-500"
  if (score >= 45) return "bg-amber-500"
  return "bg-red-500"
}

// Mock persistence: lets the table and pipeline see the same edits until reload.
export function saveLead(updated: Lead) {
  const index = leads.findIndex((lead) => lead.id === updated.id)
  if (index === -1) return
  syncBookingWithLead(updated)
  leads[index] = updated
}

// Mock persistence for the Add Lead form: new leads show up in the list and board.
export function addLead(lead: Omit<Lead, "id">): Lead {
  const id = String(Math.max(0, ...leads.map((l) => Number(l.id) || 0)) + 1)
  const created: Lead = { ...lead, id }
  syncBookingWithLead(created)
  leads.unshift(created)
  return created
}

// Mock persistence: delete from the shared array so the list and board agree until reload.
export function removeLeads(ids: string[]) {
  const gone = new Set(ids)
  for (let i = leads.length - 1; i >= 0; i--) {
    if (gone.has(leads[i]!.id)) leads.splice(i, 1)
  }
}
