type FleetStatsProps = {
  stats: {
    total: number
    available: number
    rented: number
    maintenance: number
  }
}

export function FleetStats({ stats }: FleetStatsProps) {
  const items = [
    { label: "Total cars", value: stats.total },
    { label: "Available", value: stats.available },
    { label: "Rented", value: stats.rented },
    { label: "In maintenance", value: stats.maintenance },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">{item.label}</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  )
}
