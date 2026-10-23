"use client"

import { useState, type FormEvent } from "react"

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

import {
  carBranches,
  carCategories,
  carFuels,
  nextCarId,
  statusStyles,
  type Car,
  type CarTransmission,
} from "./fleet-data"

const STATUSES = Object.keys(statusStyles) as Car["status"][]
const TRANSMISSIONS: CarTransmission[] = ["Automatic", "Manual"]

type AddCarSheetProps = {
  car?: Car | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (car: Car) => void
}

// Create when `car` is empty, edit otherwise. Parent remounts via key.
export function AddCarSheet({
  car,
  open,
  onOpenChange,
  onSave,
}: AddCarSheetProps) {
  const [form, setForm] = useState<Car>(
    () =>
      car ?? {
        id: "",
        plate: "",
        make: "",
        model: "",
        year: new Date().getFullYear(),
        category: "Sedan",
        status: "Available",
        dailyRate: 60,
        mileage: 0,
        fuel: "Petrol",
        transmission: "Automatic",
        branch: carBranches[0]!,
        nextService: "",
      }
  )

  const update = <K extends keyof Car>(field: K, value: Car[K]) =>
    setForm((current) => ({ ...current, [field]: value }))

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    onSave({
      ...form,
      id: form.id || nextCarId(),
      plate: form.plate.trim().toUpperCase(),
      make: form.make.trim(),
      model: form.model.trim(),
      nextService: form.nextService.trim() || "TBD",
    })
    onOpenChange(false)
  }

  // Compact select field, same idiom as the lead edit sheet
  const select = <T extends string>(
    label: string,
    value: T,
    options: readonly T[],
    onChange: (value: T) => void
  ) => (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select value={value} onValueChange={(v) => v && onChange(v as T)}>
        <SelectTrigger className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full overflow-y-auto p-6 sm:max-w-lg"
      >
        <SheetHeader className="p-0">
          <SheetTitle>{car ? "Edit Car" : "Add Car"}</SheetTitle>
          <SheetDescription>
            {car ? "Update this car's details." : "Add a new car to your list."}
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="car-make">Make</Label>
              <Input
                id="car-make"
                required
                value={form.make}
                onChange={(e) => update("make", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="car-model">Model</Label>
              <Input
                id="car-model"
                required
                value={form.model}
                onChange={(e) => update("model", e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="car-plate">License Plate</Label>
              <Input
                id="car-plate"
                required
                value={form.plate}
                onChange={(e) => update("plate", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="car-year">Year</Label>
              <Input
                id="car-year"
                type="number"
                min={1990}
                max={2100}
                required
                value={form.year}
                onChange={(e) => update("year", Number(e.target.value))}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {select("Category", form.category, carCategories, (v) =>
              update("category", v)
            )}
            {select("Status", form.status, STATUSES, (v) =>
              update("status", v)
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="car-rate">Daily Rate (USD)</Label>
              <Input
                id="car-rate"
                type="number"
                min={0}
                required
                value={form.dailyRate}
                onChange={(e) => update("dailyRate", Number(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="car-mileage">Mileage (km)</Label>
              <Input
                id="car-mileage"
                type="number"
                min={0}
                value={form.mileage}
                onChange={(e) => update("mileage", Number(e.target.value))}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {select("Fuel", form.fuel, carFuels, (v) => update("fuel", v))}
            {select("Transmission", form.transmission, TRANSMISSIONS, (v) =>
              update("transmission", v)
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {select("Branch", form.branch, carBranches, (v) =>
              update("branch", v)
            )}
            <div className="space-y-2">
              <Label htmlFor="car-service">Next Service</Label>
              <Input
                id="car-service"
                placeholder="Nov 12, 2026"
                value={form.nextService}
                onChange={(e) => update("nextService", e.target.value)}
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
            <Button type="submit">{car ? "Save changes" : "Add car"}</Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  )
}
