"use client"

import { AddContactSheet } from "./add-contact-sheet"
import type { Contact } from "./contacts-data"

export function ContactsHeader({
  onAddContact,
}: {
  onAddContact: (contact: Omit<Contact, "id">) => void
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Customers</h1>
        <p className="text-sm text-muted-foreground">
          Manage rental customers, their details and booking history.
        </p>
      </div>

      <AddContactSheet onAddContact={onAddContact} />
    </div>
  )
}