import { useState } from 'react'
import type { ForecastAssumption } from '../data/mockData'

interface Props {
    assumptions: ForecastAssumption[]
}

export function ForecastAssumptions({ assumptions }: Props) {
    const [open, setOpen] = useState(false)

    return (
        <div className="rounded-xl border border-white/8 bg-white/3 overflow-hidden">
            {/* Header — always visible, click to expand */}
            <button
                onClick={() => setOpen(v => !v)}
                className="w-full px-5 py-4 flex items-center justify-between hover:bg-white/3 transition-colors"
            >
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                    <div className="text-left">
                        <h2 className="text-sm font-semibold text-foreground">Forecast Assumptions</h2>
                        <p className="text-xs text-muted-foreground mt-0.5">
                            Inputs driving the WW10 prediction — click to expand
                        </p>
                    </div>
                </div>
                <span className={`text-muted-foreground transition-transform duration-200 text-lg ${open ? 'rotate-180' : ''}`}>
                    ⌄
                </span>
            </button>

            {/* Expandable body */}
            {open && (
                <div className="border-t border-white/8 px-5 py-4 grid grid-cols-1 gap-5 md:grid-cols-3">
                    {assumptions.map((group) => (
                        <div key={group.category}>
                            <h3 className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-3">
                                {group.category}
                            </h3>
                            <div className="space-y-2">
                                {group.items.map((item) => (
                                    <div key={item.label} className="flex flex-col gap-0.5">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-muted-foreground">{item.label}</span>
                                            <span className="text-xs font-semibold text-foreground">{item.value}</span>
                                        </div>
                                        <div className="text-[10px] text-muted-foreground/60 text-right">
                                            Source: {item.source}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default ForecastAssumptions
