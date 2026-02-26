import { useState } from 'react'
import HeroMetrics from '../components/HeroMetrics'
import PlantSummaryCards from '../components/PlantSummaryCards'
import TrendChart from '../components/TrendChart'
import WorkcellTable from '../components/WorkcellTable'
import { mockDashboardData } from '../data/mockData'

export function DashboardPage() {
  const [data] = useState(mockDashboardData)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">OLE overview and workcell status</p>
      </div>

      <div>
        <HeroMetrics {...data.hero_metrics} />

        <PlantSummaryCards {...data.plant_summary} />

        <TrendChart data={data.trend_data} />

        <WorkcellTable workcells={data.workcells} />
      </div>
    </div>
  )
}

export default DashboardPage
