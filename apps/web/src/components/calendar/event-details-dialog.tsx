import { AlignLeft, CarFront, Clock, MapPin, Pencil, Trash2, UserRound, Users } from "lucide-react"

import { Link } from "@tanstack/react-router"

import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog"
import { carPhoto, fleet } from "../fleet/fleet-data"
import { leads, statusStyles as leadStatusStyles } from "../leads/leads-data"
import { EVENT_TYPE_CONFIG, type CalendarEvent } from "./calendar-data"
import { formatEventWhen } from "./calendar-utils"

interface EventDetailsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  event: CalendarEvent | null
  onEdit: (event: CalendarEvent) => void
  onDelete: (event: CalendarEvent) => void
}

export function EventDetailsDialog({
  open,
  onOpenChange,
  event,
  onEdit,
  onDelete,
}: EventDetailsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-md">
        {event && (
          <>
            {(() => {
              const car = fleet.find((c) => c.id === event.carId)
              if (!car) return null
              return (
                <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
                  <img
                    src={carPhoto(car, 400)}
                    alt=""
                    className="absolute inset-0 size-full scale-125 object-cover opacity-70 blur-2xl"
                  />
                  <img
                    src={carPhoto(car, 1000)}
                    alt={`${car.make} ${car.model}`}
                    className="relative size-full object-contain"
                  />
                  <div className="absolute bottom-2 left-2 flex items-center gap-2 rounded-md border bg-background/90 px-2.5 py-1 text-xs shadow-sm backdrop-blur">
                    <CarFront className="size-3.5 text-muted-foreground" />
                    <span className="font-medium">
                      {car.make} {car.model}
                    </span>
                    <span className="text-muted-foreground">{car.plate}</span>
                  </div>
                </div>
              )
            })()}

            <DialogHeader>
              <div>
                <Badge variant="outline" className="gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full ${EVENT_TYPE_CONFIG[event.type].dot}`}
                  />
                  {EVENT_TYPE_CONFIG[event.type].label}
                </Badge>
              </div>
              <DialogTitle className="text-xl">{event.title}</DialogTitle>
              <DialogDescription>Event details</DialogDescription>
            </DialogHeader>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <span>{formatEventWhen(event)}</span>
              </div>

              {event.location && (
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <span>{event.location}</span>
                </div>
              )}

              {event.attendees.length > 0 && (
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div className="flex flex-wrap gap-1.5">
                    {event.attendees.map((name) => (
                      <Badge key={name} variant="secondary">
                        {name}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {(() => {
                const lead = leads.find((l) => l.id === event.leadId)
                if (!lead) return null
                return (
                  <div className="flex items-start gap-3">
                    <UserRound className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    <Link
                      to="/leads"
                      className="flex flex-wrap items-center gap-2 hover:underline"
                    >
                      <span>{lead.name}</span>
                      <Badge
                        variant="outline"
                        className={`rounded-md px-1.5 py-0 text-[11px] ${leadStatusStyles[lead.status]}`}
                      >
                        {lead.status}
                      </Badge>
                    </Link>
                  </div>
                )
              })()}

              {event.description && (
                <div className="flex items-start gap-3">
                  <AlignLeft className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <p className="text-muted-foreground">{event.description}</p>
                </div>
              )}
            </div>

            <DialogFooter className="gap-2 sm:justify-between">
              <Button
                variant="outline"
                className="gap-2 text-destructive hover:text-destructive"
                onClick={() => onDelete(event)}
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
              <Button className="gap-2" onClick={() => onEdit(event)}>
                <Pencil className="h-4 w-4" />
                Edit
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
