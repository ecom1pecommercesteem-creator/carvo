import { useState } from "react"
import { CarFrontIcon } from "lucide-react"

import { Input } from "@workspace/ui/components/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"

import {
  carCategories,
  carPhoto,
  fleet,
  type CarCategory,
} from "../../fleet/fleet-data"
import { LeadFormField } from "./lead-form-field"
import { LeadFormSection } from "./lead-form-section"

const rentalLengths = ["1–2 days", "3–6 days", "1–2 weeks", "2+ weeks"]

export function LeadFormCompany() {
  const [category, setCategory] = useState<CarCategory | "">("")
  const [model, setModel] = useState("")

  // Only the cars of the chosen type, taken from the Cars page
  const models = fleet
    .filter((car) => car.category === category)
    .map((car) => ({ car, label: `${car.make} ${car.model}` }))

  const chosen = models.find((m) => m.label === model)?.car

  return (
    <LeadFormSection
      icon={CarFrontIcon}
      title="Rental details"
      description="What the customer wants to rent and where."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <LeadFormField label="Car type" htmlFor="industry">
          <Select
            name="industry"
            value={category}
            onValueChange={(value) => {
              setCategory((value ?? "") as CarCategory | "")
              setModel("")
            }}
          >
            <SelectTrigger id="industry" className="w-full">
              <SelectValue placeholder="Select car type" />
            </SelectTrigger>
            <SelectContent>
              {carCategories.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </LeadFormField>

        <LeadFormField label="Car model" htmlFor="company">
          <Select
            name="company"
            value={model}
            onValueChange={(value) => setModel(value ?? "")}
            disabled={!category}
          >
            <SelectTrigger id="company" className="w-full">
              <SelectValue
                placeholder={
                  category ? "Select car model" : "Choose a car type first"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {models.map(({ car, label }) => (
                <SelectItem key={car.id} value={label}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </LeadFormField>

        {chosen && (
          <div className="flex items-center gap-4 rounded-lg border bg-muted/30 p-3 sm:col-span-2">
            <img
              src={carPhoto(chosen, 600)}
              alt={`${chosen.make} ${chosen.model}`}
              className="h-20 w-32 shrink-0 rounded-md border bg-muted object-contain"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {chosen.make} {chosen.model}
              </p>
              <p className="text-xs text-muted-foreground">
                {chosen.year} · {chosen.transmission} · {chosen.fuel}
              </p>
              <p className="mt-1 text-sm font-medium">${chosen.dailyRate} / day</p>
            </div>
          </div>
        )}

        <LeadFormField label="Pickup location" htmlFor="pickup-location">
          <Input
            id="pickup-location"
            name="pickupLocation"
            placeholder="Airport Terminal"
          />
        </LeadFormField>

        <LeadFormField label="Rental length" htmlFor="rental-length">
          <Select name="rentalLength">
            <SelectTrigger id="rental-length" className="w-full">
              <SelectValue placeholder="Select length" />
            </SelectTrigger>
            <SelectContent>
              {rentalLengths.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </LeadFormField>

        <LeadFormField
          label="Drop-off location"
          htmlFor="dropoff-location"
          className="sm:col-span-2"
        >
          <Input
            id="dropoff-location"
            name="dropoffLocation"
            placeholder="Same as pickup"
          />
        </LeadFormField>
      </div>
    </LeadFormSection>
  )
}
