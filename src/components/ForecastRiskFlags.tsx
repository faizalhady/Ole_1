import type { ForecastRiskFlag } from '../data/mockData'

interface Props {
    flags: ForecastRiskFlag[]
}

const SEVERITY_CONFIG = {
    high:   { dot: 'bg-red-400',    badge: 'text-red-400 bg-red-400/10 border-red-400/20',     label: 'High Risk'   },
    medium: { dot: 'bg-amber-400',  badge: 'text-amber-400 bg-amber-400/10 border-amber-400/20', label: 'Medium'    },
    low:    { dot: 'bg-blue-400',   badge: 'text-blue-400 bg-blue-400/10 border-blue-400/20',   label: 'Low'         },
}

export function ForecastRiskFlags({ flags }: Props) {
    return (
        <div className="rounded-xl border border-white/8 bg-white/3 overflow-hidden">
            <div className="px-5 py-4 border-b border-white/8 flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-semibold text-foreground">Risk Flags & Alerts</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">Assumptions or anomalies to review before WW10</p>
                </div>
                <span className="text-xs text-muted-foreground bg-white/5 rounded-full px-2.5 py-1 border border-white/8">
                    {flags.length} active
                </span>
            </div>

            <div className="divide-y divide-white/5">
                {flags.map((flag, i) => {
                    const cfg = SEVERITY_CONFIG[flag.severity]
                    return (
                        <div key={i} className="px-5 py-4 flex gap-4 hover:bg-white/3 transition-colors">
                            {/* Severity dot */}
                            <div className="mt-1 flex-shrink-0">
                                <div className={`w-2 h-2 rounded-full ${cfg.dot} ring-4 ring-current/10`} />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2 flex-wrap">
                                    <span className="text-sm font-medium text-foreground">{flag.title}</span>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        <span className="text-[10px] text-muted-foreground">{flag.week}</span>
                                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${cfg.badge}`}>
                                            {cfg.label}
                                        </span>
                                    </div>
                                </div>
                                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                    {flag.description}
                                </p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default ForecastRiskFlags
