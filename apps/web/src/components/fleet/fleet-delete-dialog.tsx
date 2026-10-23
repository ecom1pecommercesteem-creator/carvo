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

import type { Car } from "./fleet-data"

type FleetDeleteDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  targets: Car[]
  onConfirm: () => void
}

export function FleetDeleteDialog({
  open,
  onOpenChange,
  targets,
  onConfirm,
}: FleetDeleteDialogProps) {
  const isSingle = targets.length === 1

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isSingle ? "Delete car?" : `Delete ${targets.length} cars?`}
          </AlertDialogTitle>

          <AlertDialogDescription>
            This removes{" "}
            <span className="font-medium text-foreground">
              {isSingle
                ? targets[0] && `${targets[0].make} ${targets[0].model}`
                : `${targets.length} selected cars`}
            </span>{" "}
            from your cars. This action can't be undone.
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
