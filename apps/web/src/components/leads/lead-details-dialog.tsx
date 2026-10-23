"use client"

import { Link } from "@tanstack/react-router"
import {
  CalendarClockIcon,
  CalendarPlusIcon,
  CarFrontIcon,
  MailIcon,
  PencilIcon,
  TagIcon,
  Trash2Icon,
  UserIcon,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar"
import { avatarFor } from "../bookings/bookings-data"
import { Badge } from "@workspace/ui/components/badge"
import { Button, buttonVariants } from "@workspace/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@workspace/ui/components/dialog"

import { formatUSD } from "../bookings/bookings-data"
import { carPhoto, fleet } from "../fleet/fleet-data"
import { bookingForLead } from "./lead-booking"
import {
  initials,
  scoreColor,
  statusDots,
  statusStyles,
  type Lead,
  type LeadStatus,
} from "./leads-data"

const statuses = Object.keys(statusStyles) as LeadStatus[]

// "BMW M4 · Weekend" -> the matching car on the Cars page, if there is one
function findCar(interest: string) {
  const name = interest.split(" · ")[0]?.trim().toLowerCase()
  return fleet.find((car) => `${car.make} ${car.model}`.toLowerCase() === name)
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

type LeadDetailsDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead: Lead | null
  onEdit: (lead: Lead) => void
  onStatusChange: (lead: Lead, status: LeadStatus) => void
  // Not every page can delete (the board has no delete flow yet)
  onDelete?: (lead: Lead) => void
}

export function LeadDetailsDialog({
  open,
  onOpenChange,
  lead,
  onEdit,
  onStatusChange,
  onDelete,
}: LeadDetailsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="block max-h-[92vh] min-w-0 gap-0 overflow-x-hidden overflow-y-auto p-0 sm:max-w-xl">
        {lead && (
          <>
            {/* Car photo */}
            {(() => {
              const car = findCar(lead.company)
              if (!car) return null

              return (
                <div className="relative aspect-[2/1] w-full overflow-hidden bg-muted">
                  {/* Blurred copy fills the frame; the sharp photo is never cropped */}
                  <img
                    src={carPhoto(car, 400)}
                    alt=""
                    className="absolute inset-0 size-full scale-125 object-cover opacity-70 blur-2xl"
                  />
                  <img
                    src={carPhoto(car, 1400)}
                    alt={`${car.make} ${car.model}`}
                    className="relative size-full object-contain"
                  />

                  <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg border bg-background/90 px-3 py-1.5 text-sm shadow-sm backdrop-blur">
                    <CarFrontIcon className="size-4 text-muted-foreground" />
                    <span className="font-medium">
                      {lead.status === "Booked" ? "Booked car" : "Interested in"}:{" "}
                      {car.make} {car.model}
                    </span>
                    <span className="text-muted-foreground">
                      ${car.dailyRate}/day
                    </span>
                  </div>
                </div>
              )
            })()}

            {/* Header */}
            <div className="bg-gradient-to-br from-primary/15 via-primary/5 to-transparent p-4 pb-3">
              <div className="flex items-start justify-between gap-4 pr-8">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar className="size-12 text-base">
                    <AvatarImage src={avatarFor(lead.name)} alt={lead.name} />
                    <AvatarFallback>{initials(lead.name)}</AvatarFallback>
                  </Avatar>

                  <div className="min-w-0">
                    <DialogTitle className="truncate text-lg font-semibold">
                      {lead.name}
                    </DialogTitle>
                    <DialogDescription className="truncate">
                      {lead.email}
                    </DialogDescription>
                  </div>
                </div>

                <Badge
                  variant="outline"
                  className={cn(
                    "shrink-0 gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium",
                    statusStyles[lead.status]
                  )}
                >
                  <span
                    className={cn("size-1.5 rounded-full", statusDots[lead.status])}
                  />
                  {lead.status}
                </Badge>
              </div>

              {/* Score */}
              <div className="mt-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Lead score</span>
                  <span className="font-semibold">{lead.score} / 100</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn("h-full rounded-full", scoreColor(lead.score))}
                    style={{ width: `${lead.score}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3 p-4">
              {/* Details */}
              <div className="grid gap-2 sm:grid-cols-2">
                <Info icon={CarFrontIcon} label="Interested in" value={lead.company} />
                <Info icon={TagIcon} label="Found us through" value={lead.source} />
                <Info icon={UserIcon} label="Agent" value={lead.owner.name} />
                <Info
                  icon={CalendarClockIcon}
                  label="Last activity"
                  value={lead.lastActivity}
                />
              </div>

              {/* Booking made from this lead */}
              {(() => {
                const booking = lead.status === "Booked" ? bookingForLead(lead) : undefined
                if (!booking) return null

                return (
                  <Link
                    to="/bookings"
                    className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 rounded-lg border bg-muted/30 px-3 py-2 text-sm transition-colors hover:bg-muted/60"
                  >
                    <span className="font-medium">Booking {booking.id}</span>
                    <span className="text-xs text-muted-foreground">
                      {booking.pickupDate} to {booking.returnDate} · {booking.status} ·{" "}
                      {formatUSD(booking.total)}
                    </span>
                  </Link>
                )
              })()}

              {/* Status */}
              <div className="space-y-1.5">
                <p className="text-sm font-medium">Change status</p>
                <div className="flex flex-wrap gap-2">
                  {statuses.map((status) => (
                    <Button
                      key={status}
                      type="button"
                      size="sm"
                      variant={lead.status === status ? "default" : "outline"}
                      className="gap-1.5"
                      onClick={() => onStatusChange(lead, status)}
                    >
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          lead.status === status
                            ? "bg-primary-foreground"
                            : statusDots[status]
                        )}
                      />
                      {status}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
                {onDelete ? (
                  <Button
                    type="button"
                    variant="outline"
                    className="gap-1.5 text-red-600 hover:text-red-600"
                    onClick={() => onDelete(lead)}
                  >
                    <Trash2Icon className="size-4" />
                    Delete
                  </Button>
                ) : (
                  <span />
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${lead.email}`}
                    className={buttonVariants({ variant: "outline" })}
                  >
                    <MailIcon className="size-4" />
                    Email
                  </a>

                  <Button
                    type="button"
                    variant="outline"
                    className="gap-1.5"
                    onClick={() => onEdit(lead)}
                  >
                    <PencilIcon className="size-4" />
                    Edit
                  </Button>

                  <Link
                    to="/calendar"
                    search={{ leadId: lead.id }}
                    className={buttonVariants()}
                  >
                    <CalendarPlusIcon className="size-4" />
                    Schedule pickup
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
