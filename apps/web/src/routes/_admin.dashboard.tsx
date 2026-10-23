import { lazy } from "react"
import { createFileRoute } from "@tanstack/react-router"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardAttention } from "@/components/dashboard/dashboard-attention"
import { DashboardKpi } from "@/components/dashboard/dashboard-kpi"

// -----------------------------------------------------------------------------
// Lazy loaded components
// -----------------------------------------------------------------------------

const PipelinePulseCard = lazy(() =>
  import("@/components/dashboard/pipeline-pulse-card").then((module) => ({
    default: module.PipelinePulseCard,
  }))
)

const DealVelocityCard = lazy(() =>
  import("@/components/dashboard/deal-velocity-card").then((module) => ({
    default: module.DealVelocityCard,
  }))
)

const SourcedPipeline = lazy(() =>
  import("@/components/dashboard/sourced-pipeline").then((module) => ({
    default: module.SourcedPipeline,
  }))
)

const LifecycleCard = lazy(() =>
  import("@/components/dashboard/lifecycle-card").then((module) => ({
    default: module.LifecycleCard,
  }))
)

const SalesOverviewCard = lazy(() =>
  import("@/components/dashboard/sales-overview-card").then((module) => ({
    default: module.SalesOverviewCard,
  }))
)

const TopRegionsCard = lazy(() =>
  import("@/components/dashboard/top-regions-card").then((module) => ({
    default: module.TopRegionsCard,
  }))
)

const UpcomingTasksCard = lazy(() =>
  import("@/components/dashboard/upcoming-tasks-card").then((module) => ({
    default: module.UpcomingTasksCard,
  }))
)

// -----------------------------------------------------------------------------
// Route
// -----------------------------------------------------------------------------

export const Route = createFileRoute("/_admin/dashboard")({
  component: DashboardPage,
})

// -----------------------------------------------------------------------------
// Page
// -----------------------------------------------------------------------------

function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <DashboardHeader />

      <DashboardAttention />

      <DashboardKpi />

      <div className="grid grid-cols-12 gap-4">
        {/* ------------------------------------------------------------------ */}
        {/* Primary analytics */}
        {/* ------------------------------------------------------------------ */}

        <div className="col-span-12 flex xl:col-span-6">
          <PipelinePulseCard />
        </div>

        <div className="col-span-12 flex xl:col-span-6">
          <DealVelocityCard />
        </div>

        <div className="col-span-12 flex xl:col-span-6">
          <SourcedPipeline />
        </div>

        <div className="col-span-12 flex xl:col-span-6">
          <LifecycleCard />
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Secondary analytics */}
        {/* ------------------------------------------------------------------ */}

        <div className="col-span-12 flex">
          <SalesOverviewCard />
        </div>

        <div className="col-span-12 flex xl:col-span-6">
          <TopRegionsCard />
        </div>

        <div className="col-span-12 flex xl:col-span-6">
          <UpcomingTasksCard />
        </div>
      </div>
    </div>
  )
}
