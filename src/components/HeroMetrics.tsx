import { Activity, Target, TrendingDown, TrendingUp } from 'lucide-react';

interface HeroMetricsProps {
    current_ole: number
    previous_ole: number
    target: number
    week_label: string
    month_avg: number
}

export function HeroMetrics({ current_ole, previous_ole, target, week_label }: HeroMetricsProps) {
    const delta = current_ole - previous_ole
    const gap = target - current_ole

    // FIX: Use absolute percentage (0-100) instead of relative to target
    const progress = Math.min(current_ole, 100)

    const getStatusColor = (ole: number) => {
        if (ole < 57) return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border-red-100 dark:border-red-900'
        if (ole < 65) return 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 border-amber-100 dark:border-amber-900'
        return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30 border-green-100 dark:border-green-900'
    }

    const statusStyle = getStatusColor(current_ole)

    return (
        <div className="bg-white dark:bg-slate-950 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 mb-6 relative overflow-hidden">
            {/* Background Decorator */}
            <Activity className="absolute -right-6 -top-6 w-32 h-32 text-slate-50 dark:text-slate-900/50 -z-10" />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div>
                    <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Weekly Performance</h2>
                    <div className="flex items-center gap-2">
                        <span className="text-slate-900 dark:text-slate-100 font-semibold">{week_label}</span>
                        {delta !== 0 && (
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex items-center ${delta > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>
                                {delta > 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                                {Math.abs(delta).toFixed(1)}%
                            </span>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-2 mt-4 md:mt-0 text-sm bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded-lg">
                    <Target className="w-4 h-4 text-slate-500" />
                    <span className="text-slate-500">Target:</span>
                    <span className="font-bold text-slate-900 dark:text-white">{target}%</span>
                </div>
            </div>

            {/* CENTERED METRIC SECTION */}
            <div className="flex flex-col items-center justify-center py-6">
                <div className="flex items-center gap-4">
                    <div className="text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                        {current_ole.toFixed(1)}
                        <span className="text-4xl text-slate-400 font-bold ml-1">%</span>
                    </div>
                    <div className={`px-4 py-1.5 rounded-lg text-sm font-bold border whitespace-nowrap ${statusStyle}`}>
                        {gap > 0 ? `-${gap.toFixed(1)}% Gap` : 'Target Met'}
                    </div>
                </div>
            </div>

            {/* PROGRESS BAR SECTION */}
            <div className="relative mt-4">
                {/* Track */}
                <div className="w-full h-4 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
                    {/* Fill Bar */}
                    <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out ${current_ole >= target ? 'bg-green-500' : 'bg-blue-600'}`}
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Target Marker Line */}
                <div
                    className="absolute top-0 bottom-0 w-0.5 bg-slate-800 dark:bg-white z-10 opacity-30"
                    style={{ left: `${target}%`, height: '100%' }}
                />

                {/* Labels */}
                <div className="relative h-6 mt-2 text-xs text-slate-400 font-medium w-full">
                    <span className="absolute left-0">0%</span>

                    {/* Dynamic Target Label Position */}
                    <span
                        className="absolute transform -translate-x-1/2 text-slate-900 dark:text-white font-bold flex flex-col items-center"
                        style={{ left: `${target}%` }}
                    >
                        <span className="w-0.5 h-1.5 bg-slate-300 mb-1"></span>
                        Target ({target}%)
                    </span>

                    <span className="absolute right-0">100%</span>
                </div>
            </div>
        </div>
    )
}

export default HeroMetrics