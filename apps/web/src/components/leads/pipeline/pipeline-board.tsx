import type { Lead, LeadStatus } from "../leads-data"
import { PipelineColumn } from "./pipeline-column"

const stages: LeadStatus[] = [
  "New",
  "Contacted",
  "Quoted",
  "Booked",
  "Lost",
]

export function PipelineBoard({
  leads,
  onEdit,
  onView,
  onDelete,
}: {
  leads: Lead[]
  onEdit?: (lead: Lead) => void
  onView?: (lead: Lead) => void
  onDelete?: (lead: Lead) => void
}) {
  return (
    <div className="-mx-4 min-h-0 flex-1 overflow-x-auto px-4 pb-2">
      <div className="flex h-full items-stretch gap-4">
        {stages.map((stage) => (
          <PipelineColumn
            key={stage}
            status={stage}
            onEdit={onEdit}
            onView={onView}
            onDelete={onDelete}
            leads={leads.filter((lead) => lead.status === stage)}
          />
        ))}
      </div>
    </div>
  )
}