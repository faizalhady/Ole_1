import { useState } from 'react'
import ForecastChart from '../components/OLEForecast'
import { ForecastKpiCards } from '../components/ForecastKpiCards'
import { ForecastWeeklyTable } from '../components/ForecastWeeklyTable'
import { ForecastAssumptions } from '../components/ForecastAssumptions'
import { ForecastRiskFlags } from '../components/ForecastRiskFlags'
import { ForecastTrendInsights } from '../components/ForecastTrendInsights'
import { mockForecastData } from '../data/mockData'

export function ForecastPage() {
    const [data] = useState(mockForecastData)

    return (
        <div className="space-y-6">
            {/* ── Page Header ──────────────────────────────────────────────────────── */}
            <div>
                <h1 className="text-3xl font-bold">Forecast</h1>
                <p className="text-muted-foreground">View future production forecasts and trends</p>
            </div>

            {/* ── OLE Forecast Bar Chart ────────────────────────────────────────────── */}
            <ForecastChart />

            {/* ── KPI Summary Cards ─────────────────────────────────────────────────── */}
            <ForecastKpiCards cards={data.kpi_cards} />

             {/* ── Bottom row: Assumptions + Risk side by side ───────────────────────── */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
                {/* Assumptions takes more width */}
                <div className="xl:col-span-3">
                    <ForecastAssumptions assumptions={data.assumptions} />
                </div>

                {/* Risk flags */}
                <div className="xl:col-span-2">
                    <ForecastRiskFlags flags={data.risk_flags} />
                </div>
            </div>

            {/* ── Trend Insights ────────────────────────────────────────────────────── */}
            {/* <ForecastTrendInsights insights={data.trend_insights} /> */}

            {/* ── Weekly Breakdown Table ────────────────────────────────────────────── */}
            <ForecastWeeklyTable rows={data.weekly_breakdown} />

           
        </div>
    )
}

export default ForecastPage
