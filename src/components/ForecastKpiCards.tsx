import type { ForecastKpiCard } from '../data/mockData'

interface Props {
    cards: ForecastKpiCard[]
}

export function ForecastKpiCards({ cards }: Props) {
    return (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {cards.map((card, i) => {
                const isPositive = (card.delta ?? 0) > 0
                const deltaColor = isPositive ? 'text-emerald-400' : 'text-red-400'
                const deltaBg   = isPositive ? 'bg-emerald-400/10' : 'bg-red-400/10'
                const deltaSymbol = isPositive ? '▲' : '▼'

                return (
                    <div
                        key={i}
                        className={`
                            relative rounded-xl border p-5 flex flex-col gap-2 overflow-hidden
                            ${card.highlight
                                ? 'border-amber-500/40 bg-amber-500/5'
                                : 'border-white/8 bg-white/3'}
                        `}
                    >
                        {card.highlight && (
                            <div className="absolute inset-0 pointer-events-none rounded-xl"
                                style={{ boxShadow: 'inset 0 0 40px 0 rgba(245,158,11,0.06)' }} />
                        )}

                        <span className="text-xs font-medium text-muted-foreground tracking-wide uppercase">
                            {card.label}
                        </span>

                        <span className={`text-3xl font-bold tracking-tight ${card.highlight ? 'text-amber-400' : 'text-foreground'}`}>
                            {card.value}
                        </span>

                        {card.subValue && (
                            <span className="text-xs text-muted-foreground">{card.subValue}</span>
                        )}

                        {card.delta !== undefined && (
                            <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full w-fit ${deltaColor} ${deltaBg}`}>
                                {deltaSymbol} {Math.abs(card.delta)}pp {card.deltaLabel}
                            </span>
                        )}
                    </div>
                )
            })}
        </div>
    )
}

export default ForecastKpiCards
