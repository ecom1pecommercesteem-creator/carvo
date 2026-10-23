"use client"

import { EyeIcon, MoreHorizontalIcon, PencilIcon, TrashIcon } from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar"
import { avatarFor } from "../../bookings/bookings-data"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"

import { carPhoto, fleet } from "../../fleet/fleet-data"
import { initials, scoreColor, type Lead } from "../leads-data"

// "BMW M4 · Weekend" -> the matching car on the Cars page, if there is one
function carFor(lead: Lead) {
  const name = lead.company.split(" · ")[0]?.trim()
  return fleet.find((car) => `${car.make} ${car.model}` === name)
}

export function PipelineCard({
  lead,
  onEdit,
  onView,
  onDelete,
}: {
  lead: Lead
  onEdit?: (lead: Lead) => void
  onView?: (lead: Lead) => void
  onDelete?: (lead: Lead) => void
}) {
  return (
    <div
      className="cursor-pointer rounded-lg border bg-card p-3 shadow-xs transition-shadow hover:shadow-sm"
      onClick={() => onView?.(lead)}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <Avatar className="size-8">
            <AvatarImage src={avatarFor(lead.name)} alt={lead.name} />
            <AvatarFallback className="text-xs">
              {initials(lead.name)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{lead.name}</p>
            <p className="truncate text-xs text-muted-foreground">
              {lead.company}
            </p>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="size-6 shrink-0 text-muted-foreground"
                onClick={(e) => e.stopPropagation()}
              />
            }
          >
            <MoreHorizontalIcon className="size-4" />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-40 rounded-xl p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <DropdownMenuItem className="gap-2" onClick={() => onView?.(lead)}>
              <EyeIcon className="size-4" />
              <span>View</span>
            </DropdownMenuItem>

            <DropdownMenuItem className="gap-2" onClick={() => onEdit?.(lead)}>
              <PencilIcon className="size-4" />
              <span>Edit</span>
            </DropdownMenuItem>

            <DropdownMenuItem
              className="gap-2 text-red-600 focus:text-red-600"
              onClick={() => onDelete?.(lead)}
            >
              <TrashIcon className="size-4" />
              <span>Delete</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="mt-3 flex items-center gap-2.5">
        {(() => {
          const car = carFor(lead)
          if (!car) return null
          return (
            <img
              src={carPhoto(car, 200)}
              alt={`${car.make} ${car.model}`}
              loading="lazy"
              className="h-9 w-14 shrink-0 rounded-md border bg-muted object-contain"
            />
          )
        })()}
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div
            className={cn("h-full rounded-full", scoreColor(lead.score))}
            style={{ width: `${lead.score}%` }}
          />
        </div>

        <span className="text-xs font-medium text-muted-foreground">
          {lead.score}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <Badge
          variant="outline"
          className="rounded-md px-1.5 py-0 text-[11px] font-normal"
        >
          {lead.source}
        </Badge>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>{lead.lastActivity}</span>

          <Avatar className="size-5">
            <AvatarImage
              src={avatarFor(lead.owner.name)}
              alt={lead.owner.name}
            />
            <AvatarFallback className="text-[9px]">
              {initials(lead.owner.name)}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  )
}