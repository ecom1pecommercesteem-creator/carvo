"use client"

import * as React from "react"
import { useTable } from "@tanstack/react-table"

import { createLeadsColumns, features } from "./leads-columns"
import {
  removeLeads,
  saveLead,
  statusStyles,
  type Lead,
  type LeadStatus,
} from "./leads-data"

export function useLeadsTable(initialLeads: Lead[]) {
  // Local copy so rows can be removed. Swap setData for your API mutation later.
  const [data, setData] = React.useState<Lead[]>(initialLeads)

  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [deleteTargets, setDeleteTargets] = React.useState<Lead[]>([])

  const [search, setSearch] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState("all")

  const requestDelete = React.useCallback((lead: Lead) => {
    setDeleteTargets([lead])
    setDialogOpen(true)
  }, [])

  // Edit sheet. Keeps the lead after closing so the sheet can animate out.
  const [edit, setEdit] = React.useState<{ open: boolean; lead: Lead | null }>({
    open: false,
    lead: null,
  })

  const requestEdit = React.useCallback((lead: Lead) => {
    setEdit({ open: true, lead })
  }, [])

  const updateLead = (updated: Lead) => {
    saveLead(updated)
    setData((prev) => prev.map((lead) => (lead.id === updated.id ? updated : lead)))
  }

  // Details dialog. Keeps the lead after closing so the dialog can animate out.
  const [details, setDetails] = React.useState<{
    open: boolean
    lead: Lead | null
  }>({ open: false, lead: null })

  const requestView = React.useCallback((lead: Lead) => {
    setDetails({ open: true, lead })
  }, [])

  const changeStatus = (lead: Lead, status: LeadStatus) => {
    const updated = { ...lead, status, lastActivity: "Just now" }
    updateLead(updated)
    setDetails((d) => (d.lead?.id === lead.id ? { ...d, lead: updated } : d))
  }

  const columns = React.useMemo(
    () => createLeadsColumns(requestDelete, requestEdit, requestView),
    [requestDelete, requestEdit, requestView],
  )

  const table = useTable({
    key: "leads-table",
    features,
    columns,
    data,
    getRowId: (row) => row.id,
    autoResetPageIndex: false,
    globalFilterFn: (row, _columnId, filterValue) => {
      const query = String(filterValue).toLowerCase().trim()
      const lead = row.original

      return [
        lead.name,
        lead.email,
        lead.company,
        lead.status,
        lead.owner.name,
      ].some((value) => value.toLowerCase().includes(query))
    },
    initialState: {
      pagination: { pageIndex: 0, pageSize: 10 },
    },
  })

  // ---------------------------------------------------------------------------
  // Search
  // ---------------------------------------------------------------------------

  const handleSearch = (value: string) => {
    setSearch(value)
    table.setGlobalFilter(value)
    table.setPageIndex(0)
  }

  // ---------------------------------------------------------------------------
  // Status tabs
  // ---------------------------------------------------------------------------

  const statusOptions = React.useMemo(
    () => Object.keys(statusStyles) as LeadStatus[],
    [],
  )

  const handleStatusChange = (value: string) => {
    setStatusFilter(value)
    table
      .getColumn("status")
      ?.setFilterValue(value === "all" ? undefined : value)
    table.setPageIndex(0)
  }

  // ---------------------------------------------------------------------------
  // Delete
  // ---------------------------------------------------------------------------

  const selectedRows = table.getSelectedRowModel().rows

  const requestBulkDelete = () => {
    setDeleteTargets(selectedRows.map((row) => row.original))
    setDialogOpen(true)
  }

  const confirmDelete = () => {
    const ids = new Set(deleteTargets.map((lead) => lead.id))
    removeLeads([...ids])

    setData((prev) => prev.filter((lead) => !ids.has(lead.id)))

    table.setRowSelection((prev) => {
      const next = { ...prev }
      ids.forEach((id) => delete next[id])
      return next
    })
  }

  // If the last rows on the last page are deleted, step back a page
  React.useEffect(() => {
    const { pageIndex } = table.atoms.pagination.get()
    const lastPage = Math.max(table.getPageCount() - 1, 0)
    if (pageIndex > lastPage) table.setPageIndex(lastPage)
  }, [data.length, table])

  return {
    table,
    totalCount: data.length,
    selectedCount: selectedRows.length,
    requestBulkDelete,
    requestView,
    detailsDialog: {
      open: details.open,
      lead: details.lead,
      onOpenChange: (open: boolean) => setDetails((d) => ({ ...d, open })),
      onEdit: (lead: Lead) => {
        setDetails((d) => ({ ...d, open: false }))
        requestEdit(lead)
      },
      onDelete: (lead: Lead) => {
        setDetails((d) => ({ ...d, open: false }))
        requestDelete(lead)
      },
      onStatusChange: changeStatus,
    },
    editDialog: {
      open: edit.open,
      lead: edit.lead,
      onOpenChange: (open: boolean) =>
        setEdit((current) => ({ ...current, open })),
      onSave: updateLead,
    },
    search,
    handleSearch,
    status: {
      value: statusFilter,
      options: statusOptions as string[],
      onChange: handleStatusChange,
    },
    dialog: {
      open: dialogOpen,
      onOpenChange: setDialogOpen,
      targets: deleteTargets,
      onConfirm: confirmDelete,
    },
  }
}

export type LeadsTableInstance = ReturnType<typeof useLeadsTable>["table"]