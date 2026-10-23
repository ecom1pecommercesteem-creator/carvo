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

import { fleet } from "../fleet/fleet-data"
import type { Lead, LeadSource, LeadStatus } from "./leads-data"

const CARS = [...new Set(fleet.map((car) => `${car.make} ${car.model}`))]

const STATUSES: LeadStatus[] = [
  "New",
  "Contacted",
  "Quoted",
  "Booked",
  "Lost",
]

const SOURCES: LeadSource[] = [
  "Website",
  "Referral",
  "Walk-in",
  "Phone",
  "Corporate",
  "Campaign",
  "Social",
]

type LeadEditSheetProps = {
  lead: Lead | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (lead: Lead) => void
}

export function LeadEditSheet({
  lead,
  open,
  onOpenChange,
  onSave,
}: LeadEditSheetProps) {
  const [form, setForm] = useState<Lead | null>(lead)

  // Start from the latest saved values every time the sheet opens
  useEffect(() => {
    if (open) setForm(lead)
  }, [open, lead])

  if (!form) return null

  // "Car · Trip" — the dropdown edits the car part and keeps the trip
  const [carText = "", ...tripParts] = form.company.split(" · ")
  const trip = tripParts.join(" · ")

  const update = <K extends keyof Lead>(field: K, value: Lead[K]) =>
    setForm((current) => (current ? { ...current, [field]: value } : current))

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!form) return

    onSave({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
      owner: { ...form.owner, name: form.owner.name.trim() },
      score: Math.min(100, Math.max(0, Number(form.score) || 0)),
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
          <SheetTitle>Edit Enquiry</SheetTitle>
          <SheetDescription>Update this enquiry's details.</SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
          <div className="space-y-2">
            <Label htmlFor="edit-lead-name">Full Name</Label>
            <Input
              id="edit-lead-name"
              required
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-lead-email">Email Address</Label>
            <Input
              id="edit-lead-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Car</Label>
            <Select
              value={carText.trim()}
              onValueChange={(value) =>
                value &&
                update("company", trip ? `${value} · ${trip}` : value)
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select car" />
              </SelectTrigger>
              <SelectContent>
                {CARS.map((car) => (
                  <SelectItem key={car} value={car}>
                    {car}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={form.status}
                onValueChange={(value) =>
                  value && update("status", value as LeadStatus)
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {STATUSES.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Source</Label>
              <Select
                value={form.source}
                onValueChange={(value) =>
                  value && update("source", value as LeadSource)
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select source" />
                </SelectTrigger>
                <SelectContent>
                  {SOURCES.map((source) => (
                    <SelectItem key={source} value={source}>
                      {source}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="edit-lead-owner">Agent</Label>
              <Input
                id="edit-lead-owner"
                value={form.owner.name}
                onChange={(e) =>
                  update("owner", { ...form.owner, name: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-lead-score">Score (0-100)</Label>
              <Input
                id="edit-lead-score"
                type="number"
                min={0}
                max={100}
                value={form.score}
                onChange={(e) => update("score", Number(e.target.value))}
              />
            </div>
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
