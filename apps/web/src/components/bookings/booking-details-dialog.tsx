"use client"

import { CarFrontIcon, MailIcon, PencilIcon, Trash2Icon } from "lucide-react"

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
  bookingPayments,
  avatarFor,
  bookingStatuses,
  formatUSD,
  initials,
  paymentStyles,
  statusStyles,
  type Booking,
  type BookingPayment,
  type BookingStatus,
} from "./bookings-data"

function rentalDays(booking: Booking) {
  const days = Math.round(
    (new Date(booking.returnDate).getTime() -
      new Date(booking.pickupDate).getTime()) /
      86_400_000
  )
  return Number.isFinite(days) && days > 0 ? days : 1
}

function carOf(booking: Booking) {
  return (
    fleet.find((c) => c.plate === booking.plate) ??
    fleet.find((c) => `${c.make} ${c.model}` === booking.car)
  )
}

function StatusTags({
  booking,
  className,
  onImage = false,
}: {
  booking: Booking
  className?: string
  onImage?: boolean
}) {
  const base = cn(
    "rounded-md px-2 py-0.5 text-xs font-medium",
    onImage && "bg-background/90 backdrop-blur"
  )

  return (
    <div className={className}>
      <Badge
        variant="outline"
        className={cn(base, statusStyles[booking.status])}
      >
        {booking.status}
      </Badge>
      <Badge
        variant="outline"
        className={cn(base, paymentStyles[booking.payment])}
      >
        {booking.payment}
      </Badge>
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 bg-popover px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="truncate text-sm font-medium" title={value}>
        {value}
      </p>
    </div>
  )
}

type BookingDetailsDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  booking: Booking | null
  onEdit: (booking: Booking) => void
  onDelete: (booking: Booking) => void
  onStatusChange: (booking: Booking, status: BookingStatus) => void
  onPaymentChange: (booking: Booking, payment: BookingPayment) => void
}

export function BookingDetailsDialog({
  open,
  onOpenChange,
  booking,
  onEdit,
  onDelete,
  onStatusChange,
  onPaymentChange,
}: BookingDetailsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="min-w-0 gap-0 overflow-hidden p-0 sm:max-w-2xl">
        {booking && (
          <div className="max-h-[92vh] overflow-x-hidden overflow-y-auto">
            {/* Car photo */}
            {(() => {
              const car = carOf(booking)
              if (!car) return null

              return (
                <div className="relative aspect-[2/1] w-full overflow-hidden bg-muted">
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

                  <StatusTags
                    booking={booking}
                    onImage
                    className="absolute top-3 left-3 flex items-center gap-2"
                  />

                  <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg border bg-background/90 px-3 py-1.5 text-sm shadow-sm backdrop-blur">
                    <CarFrontIcon className="size-4 text-muted-foreground" />
                    <span className="font-medium">
                      {car.make} {car.model}
                    </span>
                    <span className="text-muted-foreground">
                      {car.plate} · ${car.dailyRate}/day
                    </span>
                  </div>
                </div>
              )
            })()}

            {/* Header */}
            <div className="bg-linear-to-br from-primary/15 via-primary/5 to-transparent p-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pr-8">
                <div className="flex min-w-48 flex-1 items-center gap-3">
                  <Avatar className="size-10">
                    <AvatarImage
                      src={avatarFor(booking.customer)}
                      alt={booking.customer}
                    />
                    <AvatarFallback>
                      {initials(booking.customer)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0">
                    <DialogTitle className="truncate text-lg font-semibold">
                      {booking.customer}
                    </DialogTitle>
                    <DialogDescription className="truncate">
                      {booking.id} · {booking.email}
                    </DialogDescription>
                  </div>
                </div>

                <div className="contents">
                  <div className="flex shrink-0 items-center gap-1.5">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="gap-1.5 text-red-600 hover:text-red-600"
                      onClick={() => onDelete(booking)}
                    >
                      <Trash2Icon className="size-3.5" />
                      Delete
                    </Button>

                    <a
                      href={`mailto:${booking.email}`}
                      className={buttonVariants({
                        variant: "outline",
                        size: "sm",
                      })}
                    >
                      <MailIcon className="size-3.5" />
                      Email
                    </a>

                    <Button
                      type="button"
                      size="sm"
                      className="gap-1.5"
                      onClick={() => onEdit(booking)}
                    >
                      <PencilIcon className="size-3.5" />
                      Edit
                    </Button>
                  </div>

                  {!carOf(booking) && (
                    <StatusTags
                      booking={booking}
                      className="order-last flex shrink-0 flex-col items-end gap-1.5"
                    />
                  )}
                </div>
              </div>

              {/* Quick numbers */}
              <div className="mt-3 grid grid-cols-3 divide-x rounded-lg border bg-background/60">
                <div className="px-3 py-2">
                  <p className="text-xs text-muted-foreground">Total</p>
                  <p className="text-base font-semibold tabular-nums">
                    {formatUSD(booking.total)}
                  </p>
                </div>
                <div className="px-3 py-2">
                  <p className="text-xs text-muted-foreground">Days</p>
                  <p className="text-base font-semibold tabular-nums">
                    {rentalDays(booking)}
                  </p>
                </div>
                <div className="px-3 py-2">
                  <p className="text-xs text-muted-foreground">Per day</p>
                  <p className="text-base font-semibold tabular-nums">
                    {formatUSD(Math.round(booking.total / rentalDays(booking)))}
                  </p>
                </div>
              </div>
            </div>

            <div className="min-w-0 space-y-3 p-4">
              {/* Details: two rows of three */}
              <div className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border bg-border">
                <Info label="Pickup" value={booking.pickupDate} />
                <Info label="Return" value={booking.returnDate} />
                <Info label="Pickup point" value={booking.pickupLocation} />
                <Info label="Agent" value={booking.agent} />
                <Info label="Payment" value={booking.payment} />
                <Info label="Booking no." value={booking.id} />
              </div>

              {/* Status */}
              <div className="min-w-0 space-y-1.5">
                <p className="text-sm font-medium">Change status</p>
                <div className="flex flex-wrap gap-2">
                  {bookingStatuses.map((status) => (
                    <Button
                      key={status}
                      type="button"
                      size="sm"
                      variant={
                        booking.status === status ? "default" : "outline"
                      }
                      onClick={() => onStatusChange(booking, status)}
                    >
                      {status}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Payment */}
              <div className="min-w-0 space-y-1.5">
                <p className="text-sm font-medium">Payment</p>
                <div className="flex flex-wrap gap-2">
                  {bookingPayments.map((payment) => (
                    <Button
                      key={payment}
                      type="button"
                      size="sm"
                      variant={
                        booking.payment === payment ? "default" : "outline"
                      }
                      onClick={() => onPaymentChange(booking, payment)}
                    >
                      {payment}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
