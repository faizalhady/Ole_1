import { useUIStore } from '@/lib/store'
import { TrendingUp } from 'lucide-react'
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    ReferenceLine,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'

const mockData = [
    { week: 'WW1', ole: 52 },
    { week: 'WW2', ole: 55 },
    { week: 'WW3', ole: 49 },
    { week: 'WW4', ole: 61 },
    { week: 'WW5', ole: 58 },
    { week: 'WW6', ole: 54 },
    { week: 'WW7', ole: 60 },
    { week: 'WW8', ole: 57 },
    { week: 'WW9', ole: 63, forecast: true },
    // { week: 'WW10', ole: 65 },
]

const CustomTooltip = ({ active, payload, label, isDark }: any) => {
    if (!active || !payload?.length) return null
    const isForecast = payload[0]?.payload?.forecast

    return (
        <div
            style={{
                backgroundColor: isDark ? '#0f172a' : '#ffffff',
                border: isForecast ? '1px solid #f59e0b' : 'none',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                color: isDark ? '#f1f5f9' : '#1e293b',
                padding: '10px 14px',
                fontSize: '12px',
            }}
        >
            <p style={{ fontWeight: 600, marginBottom: 4 }}>
                {label}
                {isForecast && (
                    <span style={{ marginLeft: 6, fontSize: 10, backgroundColor: '#fef3c7', color: '#92400e', borderRadius: 4, padding: '1px 5px', fontWeight: 600 }}>
                        FORECAST
                    </span>
                )}
            </p>
            <p style={{ color: isForecast ? '#f59e0b' : '#2563eb', fontWeight: 500 }}>
                OLE: {payload[0].value}%
            </p>
        </div>
    )
}

export function OLEForecast() {
    const theme = useUIStore((s) => s.theme)
    const isDark =
        theme === 'dark' ||
        (theme === 'system' &&
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-color-scheme: dark)').matches)

    return (
        <div className="bg-white dark:bg-slate-950 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 my-6 w-full">
            <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-slate-100 dark:bg-slate-900 rounded-lg text-slate-600 dark:text-slate-300">
                    <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">OLE Forecast</h2>
                    <p className="text-xs text-slate-500">Weekly OLE Performance + WW10 Forecast</p>
                </div>
                <div className="ml-auto flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                        <span className="inline-block w-3 h-3 rounded-sm bg-blue-600" />
                        Actual
                    </span>
                    <span className="flex items-center gap-1.5">
                        <span className="inline-block w-3 h-3 rounded-sm bg-amber-400" />
                        Forecast
                    </span>
                </div>
            </div>

            <div style={{ width: '100%', height: 350 }}>
                <ResponsiveContainer>
                    <BarChart data={mockData} margin={{ top: 5, right: 90, bottom: 5, left: -10 }} barCategoryGap="35%">
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#334155' : '#f1f5f9'} />
                        <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                        <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(v) => `${v}%`} />
                        <Tooltip content={<CustomTooltip isDark={isDark} />} cursor={{ fill: isDark ? '#1e293b' : '#f8fafc' }} />
                        <ReferenceLine y={60.5} stroke="#44ef69" strokeDasharray="3 3" label={{ value: 'Target (60.50%)', position: 'right', fill: '#44ef69', fontSize: 12 }} />
                        <Bar
                            dataKey="ole"
                            radius={[4, 4, 0, 0]}
                            label={{
                                position: 'top',
                                formatter: (value: number) => `${value.toFixed(2)}%`,
                                fontSize: 14,
                                fill: '#666'
                            }}
                        >
                            {mockData.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={entry.forecast ? '#fbbf24' : '#2563eb'}
                                    opacity={entry.forecast ? 0.9 : 1}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

export default OLEForecast