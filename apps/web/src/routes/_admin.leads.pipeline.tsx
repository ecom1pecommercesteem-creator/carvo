import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"

import {
  leads as initialLeads,
  removeLeads,
  saveLead,
  type Lead,
  type LeadStatus,
} from "@/components/leads/leads-data"
import { LeadEditSheet } from "@/components/leads/lead-edit-sheet"
import { LeadDetailsDialog } from "@/components/leads/lead-details-dialog"
import { LeadsDeleteDialog } from "@/components/leads/leads-delete-dialog"
import { PipelineBoard } from "@/components/leads/pipeline/pipeline-board"
import { PipelineHeader } from "@/components/leads/pipeline/pipeline-header"
import { PipelineToolbar } from "@/components/leads/pipeline/pipeline-toolbar"

export const Route = createFileRoute("/_admin/leads/pipeline")({
  component: PipelinePage,
})

function PipelinePage() {
  const [leads, setLeads] = useState<Lead[]>(() => [...initialLeads])

  // Keeps the lead after closing so the sheet can animate out
  const [edit, setEdit] = useState<{ open: boolean; lead: Lead | null }>({
    open: false,
    lead: null,
  })

  // Details dialog; keeps the lead after closing so it can animate out
  const [details, setDetails] = useState<{ open: boolean; lead: Lead | null }>({
    open: false,
    lead: null,
  })

  // Delete confirmation
  const [deleteTarget, setDeleteTarget] = useState<Lead | null>(null)
  const [deleteOpen, setDeleteOpen] = useState(false)

  const requestDelete = (lead: Lead) => {
    setDeleteTarget(lead)
    setDeleteOpen(true)
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    removeLeads([deleteTarget.id])
    setLeads((current) => current.filter((lead) => lead.id !== deleteTarget.id))
  }

  const changeStatus = (lead: Lead, status: LeadStatus) => {
    const updated = { ...lead, status, lastActivity: "Just now" }
    updateLead(updated)
    setDetails((d) => (d.lead?.id === lead.id ? { ...d, lead: updated } : d))
  }

  const updateLead = (updated: Lead) => {
    saveLead(updated)
    setLeads((current) =>
      current.map((lead) => (lead.id === updated.id ? updated : lead)),
    )
  }

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-6">
      <PipelineHeader />
      <PipelineToolbar />
      <PipelineBoard
        leads={leads}
        onEdit={(lead) => setEdit({ open: true, lead })}
        onView={(lead) => setDetails({ open: true, lead })}
        onDelete={requestDelete}
      />

      <LeadDetailsDialog
        open={details.open}
        onOpenChange={(open) => setDetails((d) => ({ ...d, open }))}
        lead={details.lead}
        onEdit={(lead) => {
          setDetails((d) => ({ ...d, open: false }))
          setEdit({ open: true, lead })
        }}
        onStatusChange={changeStatus}
        onDelete={(lead) => {
          setDetails((d) => ({ ...d, open: false }))
          requestDelete(lead)
        }}
      />

      <LeadsDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        targets={deleteTarget ? [deleteTarget] : []}
        onConfirm={confirmDelete}
      />

      <LeadEditSheet
        lead={edit.lead}
        open={edit.open}
        onOpenChange={(open) => setEdit((current) => ({ ...current, open }))}
        onSave={updateLead}
      />
    </div>
  )
}