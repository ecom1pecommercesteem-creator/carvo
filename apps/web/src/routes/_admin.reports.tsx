import { lazy } from "react"
import { createFileRoute } from "@tanstack/react-router"

const ReportsHeader = lazy(() =>
  import("@/components/reports/reports-header").then((module) => ({
    default: module.ReportsHeader,
  }))
)

const AnalyticsWelcomeBanner = lazy(() =>
  import("@/components/reports/analytics-welcome-banner").then((module) => ({
    default: module.AnalyticsWelcomeBanner,
  }))
)

const MetricsGrid = lazy(() =>
  import("@/components/reports/metrics-grid").then((module) => ({
    default: module.MetricsGrid,
  }))
)

const KpiCards = lazy(() =>
  import("@/components/reports/kpi-cards").then((module) => ({
    default: module.KpiCards,
  }))
)

const TopPerformingDealsTable = lazy(() =>
  import("@/components/reports/top-performing-reps").then((module) => ({
    default: module.TopPerformingDealsTable,
  }))
)

const PipelineStageChart = lazy(() =>
  import("@/components/reports/pipeline-stage-chart").then((module) => ({
    default: module.PipelineStageChart,
  }))
)

const LeadSourcesChart = lazy(() =>
  import("@/components/reports/lead-sources-chart").then((module) => ({
    default: module.LeadSourcesChart,
  }))
)

const TopDeals = lazy(() =>
  import("@/components/reports/top-deals").then((module) => ({
    default: module.TopDeals,
  }))
)

export const Route = createFileRoute("/_admin/reports")({
  component: ReportsRoute,
})

function ReportsRoute() {
  return (
    <div className="flex flex-1 flex-col gap-4">
      <ReportsHeader />

      <AnalyticsWelcomeBanner />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <MetricsGrid />

        <KpiCards />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="flex xl:col-span-8">
          <TopPerformingDealsTable />
        </div>

        <div className="flex xl:col-span-4">
          <PipelineStageChart />
        </div>

        <div className="flex xl:col-span-6">
          <LeadSourcesChart />
        </div>

        <div className="flex xl:col-span-6">
          <TopDeals />
        </div>
      </div>
    </div>
  )
}
