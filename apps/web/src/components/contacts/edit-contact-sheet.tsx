"use client"

import { useEffect, useState, type FormEvent } from "react"

import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@workspace/ui/components/sheet"

import type { Contact, ContactStatus } from "./contacts-data"

type EditContactSheetProps = {
  contact: Contact | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (contact: Contact) => void
}

export function EditContactSheet({
  contact,
  open,
  onOpenChange,
  onSave,
}: EditContactSheetProps) {
  const [form, setForm] = useState<Contact | null>(contact)

  // Start from the latest saved values every time the sheet opens
  useEffect(() => {
    if (open) setForm(contact)
  }, [open, contact])

  if (!form) return null

  const update = <K extends keyof Contact>(field: K, value: Contact[K]) =>
    setForm((current) => (current ? { ...current, [field]: value } : current))

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!form) return

    onSave({
      ...form,
      name: form.name.trim(),
      company: form.company.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      location: form.location?.trim() || undefined,
      timezone: form.timezone?.trim() || undefined,
    })
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto p-6 sm:max-w-lg"
      >
        <SheetHeader className="p-0">
          <SheetTitle>Edit Customer</SheetTitle>
          <SheetDescription>Update this customer's details.</SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
          <div className="space-y-2">
            <Label htmlFor="edit-contact-name">Full Name</Label>
            <Input
              id="edit-contact-name"
              required
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-contact-company">Employer</Label>
            <Input
              id="edit-contact-company"
              value={form.company}
              onChange={(e) => update("company", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-contact-email">Email Address</Label>
            <Input
              id="edit-contact-email"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-contact-phone">Phone Number</Label>
            <Input
              id="edit-contact-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="edit-contact-location">Location</Label>
              <Input
                id="edit-contact-location"
                value={form.location ?? ""}
                onChange={(e) => update("location", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-contact-timezone">Time Zone</Label>
              <Input
                id="edit-contact-timezone"
                value={form.timezone ?? ""}
                onChange={(e) => update("timezone", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Status</Label>
            <Select
              value={form.status}
              onValueChange={(value) =>
                value && update("status", value as ContactStatus)
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="VIP">VIP</SelectItem>
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
                <SelectItem value="Blacklisted">Blacklisted</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-2 border-t pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  )
}
