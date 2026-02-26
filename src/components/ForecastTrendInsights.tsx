import type { ForecastTrendInsight } from '../data/mockData'

interface Props {
    insights: ForecastTrendInsight[]
}

const ACCENT_COLORS = [
    'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    'text-blue-400 bg-blue-400/10 border-blue-400/20',
    'text-amber-400 bg-amber-400/10 border-amber-400/20',
]

export function ForecastTrendInsights({ insights }: Props) {
    return (
        <div className="rounded-xl border border-white/8 bg-white/3 overflow-hidden">
            <div className="px-5 py-4 border-b border-white/8">
                <h2 className="text-sm font-semibold text-foreground">Trend Insights</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                    What the data is telling us heading into WW10
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/5">
                {insights.map((insight, i) => {
                    const color = ACCENT_COLORS[i % ACCENT_COLORS.length]
                    return (
                        <div key={i} className="px-5 py-5 flex flex-col gap-2">
                            <span className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
                                {insight.label}
                            </span>
                            <span className={`text-2xl font-bold border rounded-lg px-3 py-1 w-fit ${color}`}>
                                {insight.value}
                            </span>
                            <p className="text-xs text-muted-foreground leading-relaxed mt-1">
                                {insight.description}
                            </p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default ForecastTrendInsights
