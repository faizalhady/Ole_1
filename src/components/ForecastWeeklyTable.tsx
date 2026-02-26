import type { ForecastWeekRow } from '../data/mockData'

interface Props {
    rows: ForecastWeekRow[]
}

const STATUS_CONFIG = {
    above:    { label: 'Above Target', className: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' },
    below:    { label: 'Below Target', className: 'text-red-400 bg-red-400/10 border-red-400/20' },
    forecast: { label: 'Forecast',     className: 'text-amber-400 bg-amber-400/10 border-amber-400/20' },
}

export function ForecastWeeklyTable({ rows }: Props) {
    return (
        <div className="rounded-xl border border-white/8 bg-white/3 overflow-hidden">
            <div className="px-5 py-4 border-b border-white/8">
                <h2 className="text-sm font-semibold text-foreground">Weekly Forecast Breakdown</h2>
                <p className="text-xs text-muted-foreground mt-0.5">WW1 – WW10 actuals and forecast detail</p>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-white/8 text-xs text-muted-foreground uppercase tracking-wide">
                            <th className="px-5 py-3 text-left font-medium">Week</th>
                            <th className="px-5 py-3 text-right font-medium">OLE%</th>
                            <th className="px-5 py-3 text-right font-medium">Input Hrs</th>
                            <th className="px-5 py-3 text-right font-medium">Output SMH</th>
                            <th className="px-5 py-3 text-right font-medium">Headcount</th>
                            <th className="px-5 py-3 text-center font-medium">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, i) => {
                            const cfg = STATUS_CONFIG[row.status]
                            const isForecast = row.isForecast

                            return (
                                <tr
                                    key={row.week}
                                    className={`
                                        border-b border-white/5 transition-colors
                                        ${isForecast
                                            ? 'bg-amber-500/5 hover:bg-amber-500/8'
                                            : 'hover:bg-white/3'}
                                        ${i === rows.length - 1 ? 'border-b-0' : ''}
                                    `}
                                >
                                    <td className="px-5 py-3 font-semibold text-foreground flex items-center gap-2">
                                        {row.week}
                                        {isForecast && (
                                            <span className="text-[10px] font-medium text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-400/20">
                                                EST
                                            </span>
                                        )}
                                    </td>
                                    <td className={`px-5 py-3 text-right font-bold ${isForecast ? 'text-amber-400' : 'text-foreground'}`}>
                                        {row.forecastOle}%
                                    </td>
                                    <td className="px-5 py-3 text-right text-muted-foreground">
                                        {row.inputHrs.toLocaleString()}
                                    </td>
                                    <td className="px-5 py-3 text-right text-muted-foreground">
                                        {row.outputSmh.toLocaleString()}
                                    </td>
                                    <td className="px-5 py-3 text-right text-muted-foreground">
                                        {row.headcount.toLocaleString()}
                                    </td>
                                    <td className="px-5 py-3 text-center">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${cfg.className}`}>
                                            {cfg.label}
                                        </span>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ForecastWeeklyTable
