"use client"

import * as React from "react"
import { Link } from "@tanstack/react-router"
import {
  CalendarClockIcon,
  CarFrontIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  MailIcon,
  MapPinIcon,
  PencilIcon,
  PhoneIcon,
  Trash2Icon,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import { Button, buttonVariants } from "@workspace/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@workspace/ui/components/dialog"

import { carPhoto, fleet } from "../fleet/fleet-data"
import {
  contactStatusStyles,
  rentalCount,
  type Contact,
  type ContactStatus,
} from "./contacts-data"

const statuses = Object.keys(contactStatusStyles) as ContactStatus[]

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

// Mock rental history: a few cars from the Cars page for this customer
function rentedCars(contact: Contact) {
  const n = Number(contact.id.replace(/\D/g, "")) || 1
  const count = Math.min(rentalCount(contact), 8)

  return Array.from({ length: count }, (_, i) => {
    const car = fleet[(n * 3 + i * 5) % fleet.length]!
    const days = 2 + ((n + i) % 6)
    return { key: `${car.id}-${i}`, car, days, total: days * car.dailyRate }
  })
}

function Info({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border bg-muted/30 p-2.5">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-background text-muted-foreground shadow-xs">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-medium">{value}</p>
      </div>
    </div>
  )
}

type CustomerDetailsDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  contact: Contact | null
  onEdit: (contact: Contact) => void
  onDelete: (contact: Contact) => void
  onStatusChange: (contact: Contact, status: ContactStatus) => void
}

export function CustomerDetailsDialog({
  open,
  onOpenChange,
  contact,
  onEdit,
  onDelete,
  onStatusChange,
}: CustomerDetailsDialogProps) {
  const sliderRef = React.useRef<HTMLDivElement>(null)

  const scroll = (direction: 1 | -1) =>
    sliderRef.current?.scrollBy({ left: direction * 220, behavior: "smooth" })

  const cars = contact ? rentedCars(contact) : []
  const total = contact ? rentalCount(contact) : 0

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="block max-h-[92vh] min-w-0 gap-0 overflow-x-hidden overflow-y-auto p-0 sm:max-w-2xl">
        {contact && (
          <>
            {/* Header */}
            <div className="bg-linear-to-br from-primary/15 via-primary/5 to-transparent p-4">
              <div className="flex items-start justify-between gap-4 pr-8">
                <div className="flex min-w-0 items-center gap-4">
                  <Avatar className="size-12 text-base">
                    <AvatarImage src={contact.avatarUrl} alt={contact.name} />
                    <AvatarFallback>{initials(contact.name)}</AvatarFallback>
                  </Avatar>

                  <div className="min-w-0">
                    <DialogTitle className="truncate text-lg font-semibold">
                      {contact.name}
                    </DialogTitle>
                    <DialogDescription className="truncate">
                      {contact.email}
                    </DialogDescription>
                  </div>
                </div>

                <Badge
                  variant="outline"
                  className={cn(
                    "shrink-0 rounded-md px-2 py-0.5 text-xs font-medium",
                    contactStatusStyles[contact.status]
                  )}
                >
                  {contact.status}
                </Badge>
              </div>

              {/* Quick numbers */}
              <div className="mt-3 grid grid-cols-3 divide-x rounded-lg border bg-background/60">
                <div className="px-3 py-2">
                  <p className="text-xs text-muted-foreground">Total rentals</p>
                  <p className="text-base font-semibold tabular-nums">{total}</p>
                </div>
                <div className="px-3 py-2">
                  <p className="text-xs text-muted-foreground">Last rental</p>
                  <p className="truncate text-sm font-semibold leading-7">
                    {contact.lastContacted}
                  </p>
                </div>
                <div className="px-3 py-2">
                  <p className="text-xs text-muted-foreground">Total spent</p>
                  <p className="text-base font-semibold tabular-nums">
                    ${cars.reduce((sum, c) => sum + c.total, 0).toLocaleString("en-US")}
                  </p>
                </div>
              </div>
            </div>

            <div className="min-w-0 space-y-3 p-4">
              {/* Contact details */}
              <div className="grid gap-2 sm:grid-cols-2">
                <Info icon={MailIcon} label="Email" value={contact.email} />
                <Info icon={PhoneIcon} label="Phone" value={contact.phone} />
                <Info
                  icon={MapPinIcon}
                  label="Location"
                  value={contact.location || "Not added yet"}
                />
                <Info
                  icon={CalendarClockIcon}
                  label="Last rental"
                  value={contact.lastContacted}
                />
              </div>

              {/* Rented cars slider */}
              <div className="min-w-0 space-y-1.5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">
                    Recent rentals{" "}
                    <span className="text-muted-foreground">({cars.length}{total > cars.length ? ` of ${total}` : ""})</span>
                  </p>

                  <div className="flex items-center gap-1">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="size-7"
                      aria-label="Previous cars"
                      onClick={() => scroll(-1)}
                    >
                      <ChevronLeftIcon className="size-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="size-7"
                      aria-label="Next cars"
                      onClick={() => scroll(1)}
                    >
                      <ChevronRightIcon className="size-4" />
                    </Button>
                  </div>
                </div>

                <div
                  ref={sliderRef}
                  className="-mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {cars.map(({ key, car, days, total: price }) => (
                    <div
                      key={key}
                      className="w-48 shrink-0 snap-start overflow-hidden rounded-lg border bg-card"
                    >
                      <div className="relative h-24 bg-muted">
                        <img
                          src={carPhoto(car, 400)}
                          alt=""
                          className="absolute inset-0 size-full scale-125 object-cover opacity-60 blur-xl"
                        />
                        <img
                          src={carPhoto(car, 500)}
                          alt={`${car.make} ${car.model}`}
                          loading="lazy"
                          className="relative size-full object-contain"
                        />
                      </div>

                      <div className="p-2.5">
                        <p className="truncate text-sm font-medium">
                          {car.make} {car.model}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {days} days · ${price}
                        </p>
                      </div>
                    </div>
                  ))}

                  {cars.length === 0 && (
                    <div className="flex h-24 w-full items-center justify-center gap-2 rounded-lg border border-dashed text-sm text-muted-foreground">
                      <CarFrontIcon className="size-4" />
                      No rentals yet
                    </div>
                  )}
                </div>
              </div>

              {/* Status */}
              <div className="min-w-0 space-y-1.5">
                <p className="text-sm font-medium">Change status</p>
                <div className="flex flex-wrap gap-2">
                  {statuses.map((status) => (
                    <Button
                      key={status}
                      type="button"
                      size="sm"
                      variant={contact.status === status ? "default" : "outline"}
                      onClick={() => onStatusChange(contact, status)}
                    >
                      {status}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
                <Button
                  type="button"
                  variant="outline"
                  className="gap-1.5 text-red-600 hover:text-red-600"
                  onClick={() => onDelete(contact)}
                >
                  <Trash2Icon className="size-4" />
                  Delete
                </Button>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${contact.email}`}
                    className={buttonVariants({ variant: "outline" })}
                  >
                    <MailIcon className="size-4" />
                    Email
                  </a>

                  <Button
                    type="button"
                    variant="outline"
                    className="gap-1.5"
                    onClick={() => onEdit(contact)}
                  >
                    <PencilIcon className="size-4" />
                    Edit
                  </Button>

                  <Link
                    to="/contacts/$contactId"
                    params={{ contactId: contact.id }}
                    className={buttonVariants()}
                  >
                    <ExternalLinkIcon className="size-4" />
                    Full profile
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
