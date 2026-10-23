"use client"

import * as React from "react"
import {
  CalendarIcon,
  CarFrontIcon,
  KeyRoundIcon,
  MoreHorizontalIcon,
  PlusIcon,
  Trash2Icon,
  WrenchIcon,
} from "lucide-react"

import { cn } from "@workspace/ui/lib/utils"
import { Button } from "@workspace/ui/components/button"
import { Checkbox } from "@workspace/ui/components/checkbox"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@workspace/ui/components/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"

// ---------------------------------------------------------------------------
// Data — today's pickups, returns & service
// ---------------------------------------------------------------------------

type TaskKind = "pickup" | "return" | "service"

const initialItems: {
  id: string
  kind: TaskKind
  title: string
  subtitle: string
  time: string
  done?: boolean
}[] = [
  {
    id: "1",
    kind: "pickup",
    title: "Pickup — Hyundai Accent",
    subtitle: "Daniel Carter · Airport Terminal",
    time: "9:00 AM",
  },
  {
    id: "2",
    kind: "return",
    title: "Return — Nissan Juke",
    subtitle: "Marcus Lee · Downtown",
    time: "11:30 AM",
  },
  {
    id: "3",
    kind: "service",
    title: "Oil change — Ford Expedition",
    subtitle: "Scheduled maintenance",
    time: "1:00 PM",
    done: true,
  },
  {
    id: "4",
    kind: "pickup",
    title: "Pickup — BMW M4",
    subtitle: "Sophia Reyes · Hotel District",
    time: "2:30 PM",
  },
  {
    id: "5",
    kind: "service",
    title: "Clean & inspect — Ford Expedition",
    subtitle: "Prepare for next booking",
    time: "4:00 PM",
  },
  {
    id: "6",
    kind: "return",
    title: "Return — Tesla Model 3",
    subtitle: "Emily Watson · Central Station",
    time: "5:00 PM",
  },
]

const kindIconMap: Record<TaskKind, { icon: React.ElementType; className: string }> = {
  pickup: { icon: KeyRoundIcon, className: "border border-foreground/10 bg-foreground/10 text-foreground" },
  return: { icon: CarFrontIcon, className: "border border-foreground/10 bg-foreground/10 text-foreground" },
  service: { icon: WrenchIcon, className: "border border-foreground/10 bg-foreground/10 text-foreground" },
}

export function UpcomingTasksCard() {
  const [tasks, setTasks] = React.useState(initialItems)
  const [checked, setChecked] = React.useState<Record<string, boolean>>(
    Object.fromEntries(initialItems.map((i) => [i.id, !!i.done]))
  )

  const pendingCount = tasks.filter((i) => !checked[i.id]).length

  const removeTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <Card className="w-full flex-col">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <p className="text-sm font-semibold">Today's Schedule</p>
          <span className="rounded-full bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">
            {pendingCount} left
          </span>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="size-7 text-muted-foreground"
              />
            }
          >
            <MoreHorizontalIcon className="size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44 rounded-xl p-2">
            <DropdownMenuItem className="gap-2">
              <PlusIcon className="size-4" />
              <span>Add Task</span>
            </DropdownMenuItem>

            <DropdownMenuItem className="gap-2">
              <CalendarIcon className="size-4" />
              <span>View Calendar</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="divide-y">
          {tasks.map((item) => {
            const { icon: Icon, className } = kindIconMap[item.kind]
            const isChecked = checked[item.id]

            return (
              <div key={item.id} className="group flex items-center gap-3 py-3">
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full",
                    className
                  )}
                >
                  <Icon className="size-4" />
                </span>

                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "truncate text-sm font-medium",
                      isChecked && "text-muted-foreground line-through"
                    )}
                  >
                    {item.title}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {item.subtitle}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    {item.time}
                  </span>

                  <Checkbox
                    checked={isChecked}
                    onCheckedChange={(value) =>
                      setChecked((prev) => ({ ...prev, [item.id]: !!value }))
                    }
                  />

                  {isChecked && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-6 text-muted-foreground hover:text-red-600"
                      onClick={() => removeTask(item.id)}
                      aria-label="Delete task"
                    >
                      <Trash2Icon className="size-3.5" />
                    </Button>
                  )}
                </div>
              </div>
            )
          })}

          {tasks.length === 0 && (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No pickups, returns, or service scheduled for today.
            </p>
          )}
        </div>
      </CardContent>

      <CardFooter className="border-t bg-background">
        <Button variant="outline" className="w-full gap-1.5">
          <CalendarIcon className="size-3.5" />
          View full calendar
        </Button>
      </CardFooter>
    </Card>
  )
}