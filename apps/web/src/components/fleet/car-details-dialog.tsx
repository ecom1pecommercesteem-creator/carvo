"use client"

import { Link } from "@tanstack/react-router"
import {
  CalendarClockIcon,
  CalendarPlusIcon,
  FuelIcon,
  GaugeIcon,
  MapPinIcon,
  PencilIcon,
  SettingsIcon,
  Trash2Icon,
  TagIcon,
  type LucideIcon,
} from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { Badge } from "@workspace/ui/components/badge"
import { Button, buttonVariants } from "@workspace/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@workspace/ui/components/dialog"

import {
  carPhoto,
  statusDots,
  statusStyles,
  type Car,
  type CarStatus,
} from "./fleet-data"

const statuses = Object.keys(statusStyles) as CarStatus[]

function Spec({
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

type CarDetailsDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  car: Car | null
  onEdit: (car: Car) => void
  onDelete: (car: Car) => void
  onStatusChange: (car: Car, status: CarStatus) => void
}

export function CarDetailsDialog({
  open,
  onOpenChange,
  car,
  onEdit,
  onDelete,
  onStatusChange,
}: CarDetailsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent initialFocus={false} className="block max-h-[92vh] min-w-0 gap-0 overflow-x-hidden overflow-y-auto p-0 sm:max-w-2xl">
        {car && (
          <>
            {/* Photo */}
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

              <Badge
                variant="outline"
                className={cn(
                  "absolute left-4 top-4 gap-1.5 bg-background/90 backdrop-blur",
                  statusStyles[car.status]
                )}
              >
                <span
                  className={cn("size-1.5 rounded-full", statusDots[car.status])}
                />
                {car.status}
              </Badge>
            </div>

            <div className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <DialogTitle className="truncate text-lg font-semibold">
                    {car.make} {car.model}
                  </DialogTitle>
                  <DialogDescription>
                    {car.year} · {car.category} · {car.plate}
                  </DialogDescription>
                </div>

                <div className="shrink-0 rounded-xl border bg-muted/40 px-3 py-2 text-right">
                  <p className="text-lg font-semibold leading-none">
                    ${car.dailyRate}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">per day</p>
                </div>
              </div>

              {/* Details */}
              <div className="grid gap-2 sm:grid-cols-2">
                <Spec icon={TagIcon} label="Type" value={car.category} />
                <Spec icon={FuelIcon} label="Fuel" value={car.fuel} />
                <Spec
                  icon={SettingsIcon}
                  label="Gearbox"
                  value={car.transmission}
                />
                <Spec
                  icon={GaugeIcon}
                  label="Distance driven"
                  value={`${car.mileage.toLocaleString("en-US")} km`}
                />
                <Spec icon={MapPinIcon} label="Pickup point" value={car.branch} />
                <Spec
                  icon={CalendarClockIcon}
                  label="Next service"
                  value={car.nextService}
                />
              </div>

              {/* Status */}
              <div className="space-y-1.5">
                <p className="text-sm font-medium">Change status</p>
                <div className="flex flex-wrap gap-2">
                  {statuses.map((status) => (
                    <Button
                      key={status}
                      type="button"
                      size="sm"
                      variant={car.status === status ? "default" : "outline"}
                      className="gap-1.5"
                      onClick={() => onStatusChange(car, status)}
                    >
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          car.status === status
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
                <Button
                  type="button"
                  variant="outline"
                  className="gap-1.5 text-red-600 hover:text-red-600"
                  onClick={() => onDelete(car)}
                >
                  <Trash2Icon className="size-4" />
                  Delete
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="gap-1.5"
                    onClick={() => onEdit(car)}
                  >
                    <PencilIcon className="size-4" />
                    Edit
                  </Button>

                  <Link to="/bookings" className={buttonVariants()}>
                    <CalendarPlusIcon className="size-4" />
                    Book this car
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
