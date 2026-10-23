"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@workspace/ui/components/alert-dialog"

import type { Booking } from "./bookings-data"

type BookingsDeleteDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  targets: Booking[]
  onConfirm: () => void
}

export function BookingsDeleteDialog({
  open,
  onOpenChange,
  targets,
  onConfirm,
}: BookingsDeleteDialogProps) {
  const isSingle = targets.length === 1

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isSingle ? "Delete booking?" : `Delete ${targets.length} bookings?`}
          </AlertDialogTitle>

          <AlertDialogDescription>
            This removes{" "}
            <span className="font-medium text-foreground">
              {isSingle
                ? `${targets[0]?.id} (${targets[0]?.customer})`
                : `${targets.length} selected bookings`}
            </span>{" "}
            from your bookings. This action can't be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => {
              onConfirm()
              onOpenChange(false)
            }}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
