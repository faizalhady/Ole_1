import { AlertCircle, AlertTriangle, ArrowUpDown, CheckCircle2, Search } from 'lucide-react'
import { useState } from 'react'

type Status = 'critical' | 'warning' | 'good'

interface Workcell {
    workcell: string
    ole: number
    trend: number
    input_hours: number
    missing_smh: number
    status: Status
}

interface WorkcellTableProps {
    workcells: Workcell[]
}

export function WorkcellTable({ workcells }: WorkcellTableProps) {
    const [sortConfig, setSortConfig] = useState<{ key: keyof Workcell; direction: 'asc' | 'desc' }>({ key: 'ole', direction: 'desc' })

    const sortedWorkcells = [...workcells].sort((a, b) => {
        const key = sortConfig.key
        const aVal = a[key]
        const bVal = b[key]
        if (typeof aVal === 'number' && typeof bVal === 'number') {
            return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal
        }
        return sortConfig.direction === 'asc' ? String(aVal).localeCompare(String(bVal)) : String(bVal).localeCompare(String(aVal))
    })

    const toggleSort = (key: keyof Workcell) => {
        setSortConfig((prev) => ({ key, direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc' }))
    }

    const getStatusBadge = (status: Status) => {
        switch (status) {
            case 'critical':
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border border-red-200 dark:border-red-900">
                        <AlertCircle className="w-3 h-3 mr-1" /> Critical
                    </span>
                )
            case 'warning':
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-900">
                        <AlertTriangle className="w-3 h-3 mr-1" /> Warning
                    </span>
                )
            case 'good':
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border border-green-200 dark:border-green-900">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Good
                    </span>
                )
        }
    }

    return (
        <div className="bg-white dark:bg-slate-950 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 my-6 overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Workcell Breakdown</h2>
                    <p className="text-xs text-slate-500">Detailed performance metrics by area</p>
                </div>
                {/* Search Placeholder for future */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Filter workcells..."
                        className="pl-9 pr-4 py-2 text-sm border border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                        <tr>
                            <th className="text-left py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-700" onClick={() => toggleSort('workcell')}>
                                <div className="flex items-center gap-1">Workcell <ArrowUpDown className="w-3 h-3" /></div>
                            </th>
                            <th className="text-right py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-700" onClick={() => toggleSort('ole')}>
                                <div className="flex items-center justify-end gap-1">OLE % <ArrowUpDown className="w-3 h-3" /></div>
                            </th>
                            <th className="text-right py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Trend</th>
                            <th className="text-right py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Input Hrs</th>
                            <th className="text-right py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Missing SMH</th>
                            <th className="text-center py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {sortedWorkcells.map((wc, idx) => (
                            <tr
                                key={idx}
                                className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer group"
                                onClick={() => console.log('Workcell clicked', wc.workcell)}
                            >
                                <td className="py-4 px-6 text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600">
                                    {wc.workcell}
                                </td>
                                <td className="py-4 px-6 text-right text-sm font-mono font-medium text-slate-700 dark:text-slate-300">
                                    {wc.ole.toFixed(1)}%
                                </td>
                                <td className={`py-4 px-6 text-right text-sm font-medium ${wc.trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    {wc.trend >= 0 ? '+' : ''}{wc.trend.toFixed(1)}%
                                </td>
                                <td className="py-4 px-6 text-right text-sm text-slate-500">
                                    {wc.input_hours.toLocaleString()}
                                </td>
                                <td className="py-4 px-6 text-right text-sm">
                                    {wc.missing_smh > 0 ? (
                                        <span className="text-red-600 font-bold bg-red-50 px-2 py-0.5 rounded text-xs">
                                            {wc.missing_smh}
                                        </span>
                                    ) : (
                                        <span className="text-slate-300">-</span>
                                    )}
                                </td>
                                <td className="py-4 px-6 text-center">
                                    {getStatusBadge(wc.status)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default WorkcellTable