import { useEffect, useState } from "react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"

import { CalendarPage } from "@/components/calendar/calendar-page"

export const Route = createFileRoute("/_admin/calendar")({
  // ?leadId=... opens a pre-filled pickup for that lead (used by "Create booking" on a lead)
  validateSearch: (search: Record<string, unknown>): { leadId?: string } => ({
    leadId: typeof search.leadId === "string" ? search.leadId : undefined,
  }),
  component: CalendarRoute,
})

function CalendarRoute() {
  // The calendar depends on the visitor's local date and time zone, so it is
  // rendered on the client only (avoids server/client hydration mismatches).
  const [mounted, setMounted] = useState(false)
  const { leadId } = Route.useSearch()
  const navigate = useNavigate()

  useEffect(() => setMounted(true), [])

  if (!mounted) return <div className="flex-1" />

  return (
    <CalendarPage
      newForLeadId={leadId}
      // drop the ?leadId so a refresh doesn't open the form again
      onHandled={() => void navigate({ to: "/calendar", search: {}, replace: true })}
    />
  )
}