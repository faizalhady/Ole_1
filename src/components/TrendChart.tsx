import { useUIStore } from '@/lib/store'
import { LineChart as ChartIcon } from 'lucide-react'
import { CartesianGrid, Legend, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

interface TrendData {
    week: string
    ole: number
    target: number
}

interface TrendChartProps {
    data: TrendData[]
}

export function TrendChart({ data }: TrendChartProps) {
    const theme = useUIStore((s) => s.theme)
    const isDark = theme === 'dark' || (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches)

    return (
        <div className="bg-white dark:bg-slate-950 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 my-6 w-full">
            <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-slate-100 dark:bg-slate-900 rounded-lg text-slate-600 dark:text-slate-300">
                    <ChartIcon className="w-5 h-5" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Performance Trend</h2>
                    <p className="text-xs text-slate-500">12-Week Historical OLE vs Target</p>
                </div>
            </div>

            <div style={{ width: '100%', height: 350 }}>
                <ResponsiveContainer>
                    <LineChart data={data} margin={{ top: 5, right: 80, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#334155' : '#f1f5f9'} />
                        <XAxis
                            dataKey="week"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis
                            domain={[30, 80]}
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: isDark ? '#0f172a' : '#ffffff',
                                border: 'none',
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                color: isDark ? '#f1f5f9' : '#1e293b',
                            }}
                            itemStyle={{ fontSize: '12px', fontWeight: 500 }}
                            cursor={{ stroke: '#cbd5e1', strokeWidth: 1 }}
                        />
                        <Legend wrapperStyle={{ paddingTop: '20px' }} />

                        <ReferenceLine
                            y={60.5}
                            stroke="#44ef69"
                            strokeDasharray="3 3"
                            label={{ value: 'Target (60.5%)', position: 'right', fill: '#44ef69', fontSize: 12 }}
                        />

                        <Line
                            type="monotone"
                            dataKey="ole"
                            stroke="#2563eb"
                            strokeWidth={3}
                            dot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: isDark ? '#0f172a' : '#fff' }}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

export default TrendChart