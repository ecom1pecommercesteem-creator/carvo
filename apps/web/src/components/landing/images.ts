import { Car, CarFront, Gauge, Gem, Truck } from "lucide-react"

// Hotlinked from Unsplash (free license); swap for local files when the client supplies their own fleet photos.
// An id with a "." is a file in public/ (e.g. "cars/bmw-m4.png"); anything else is an Unsplash photo id
export const carImg = (id: string, w = 1400) =>
  id.includes(".")
    ? `${import.meta.env.BASE_URL}${id}`
    : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

// The five car types on the landing page use cars from the Cars page, with the same photos and daily rates.
export const FLEET = [
  { id: "economy", seats: 5, bags: 2, gearbox: "Automatic", label: "Economy", icon: Car, name: "Nissan Juke", price: 58, img: "cars/nissan-juke.png" },
  { id: "sedan", seats: 5, bags: 3, gearbox: "Automatic", label: "Sedan", icon: CarFront, name: "Audi A4", price: 95, img: "cars/audi-a4.png" },
  { id: "suv", seats: 5, bags: 5, gearbox: "Automatic", label: "SUV", icon: Truck, name: "Honda CR-V", price: 78, img: "cars/honda-cr-v.png" },
  { id: "luxury", seats: 4, bags: 2, gearbox: "Automatic", label: "Luxury", icon: Gem, name: "Mercedes-AMG GT S", price: 260, img: "cars/mercedes-amg-gt-s.png" },
  { id: "sports", seats: 4, bags: 2, gearbox: "Automatic", label: "Sports", icon: Gauge, name: "BMW M4", price: 160, img: "cars/bmw-m4.png" },
]
