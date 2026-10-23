import { createFileRoute } from "@tanstack/react-router"

import { leads } from "@/components/leads/leads-data"
import { LeadsHeader } from "@/components/leads/leads-header"
import { LeadsTable } from "@/components/leads/leads-table"
import { LeadsDeleteDialog } from "@/components/leads/leads-delete-dialog"
import { useLeadsTable } from "@/components/leads/use-leads-table"
import { LeadsToolbar } from "@/components/leads/leads-toolbar"
import { LeadEditSheet } from "@/components/leads/lead-edit-sheet"
import { LeadDetailsDialog } from "@/components/leads/lead-details-dialog"

export const Route = createFileRoute("/_admin/leads/")({
  component: LeadsPage,
})

function LeadsPage() {
  const {
    table,
    totalCount,
    selectedCount,
    requestBulkDelete,
    search,
    handleSearch,
    status,
    dialog,
    editDialog,
    detailsDialog,
    requestView,
  } = useLeadsTable(leads)

  return (
    <div className="flex flex-1 flex-col gap-6">
      <LeadsHeader
        selectedCount={selectedCount}
        onDeleteSelected={requestBulkDelete}
      />

      <LeadsToolbar
        search={search}
        onSearchChange={handleSearch}
        status={status}
      />

      <LeadsTable
        table={table}
        totalCount={totalCount}
        onView={requestView}
      />

      <LeadDetailsDialog {...detailsDialog} />

      <LeadEditSheet
        lead={editDialog.lead}
        open={editDialog.open}
        onOpenChange={editDialog.onOpenChange}
        onSave={editDialog.onSave}
      />

      <LeadsDeleteDialog
        open={dialog.open}
        onOpenChange={dialog.onOpenChange}
        targets={dialog.targets}
        onConfirm={dialog.onConfirm}
      />
    </div>
  )
}