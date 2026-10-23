import { SearchXIcon } from "lucide-react"

export function EmptyState({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center gap-2 py-10 text-center">
      <span className="flex size-10 items-center justify-center rounded-full border border-foreground/10 bg-foreground/10">
        <SearchXIcon className="size-5" />
      </span>
      <p className="text-sm font-medium">{title}</p>
      <p className="text-xs text-muted-foreground">
        Try a different search or clear the filters.
      </p>
    </div>
  )
}
