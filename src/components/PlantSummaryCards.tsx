import { ArrowDown, ArrowUp, Cpu, Package, Users } from 'lucide-react';

interface PlantSummaryProps {
    output_smh: number
    input_hours: number
    va_hours: number
    nva_hours: number
    output_delta: number
}

export function PlantSummaryCards({ output_smh, input_hours, va_hours, nva_hours, output_delta }: PlantSummaryProps) {
    const utilization_rate = (va_hours / input_hours) * 100

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

            {/* CARD 1: OUTPUT */}
            <div className="bg-white dark:bg-slate-950 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
                        <Package className="w-5 h-5" />
                    </div>
                    {output_delta !== 0 && (
                        <span className={`text-xs font-medium flex items-center ${output_delta > 0 ? 'text-green-600' : 'text-red-600'
                            }`}>
                            {output_delta > 0 ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
                            {Math.abs(output_delta / 1000).toFixed(1)}k
                        </span>
                    )}
                </div>
                <div>
                    <h3 className="text-slate-500 text-sm font-medium">Total Output</h3>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        {(output_smh / 1000).toFixed(1)}k <span className="text-sm font-normal text-slate-400">SMH</span>
                    </div>
                </div>
            </div>

            {/* CARD 2: INPUT */}
            <div className="bg-white dark:bg-slate-950 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600 dark:text-purple-400">
                        <Users className="w-5 h-5" />
                    </div>
                </div>
                <div>
                    <h3 className="text-slate-500 text-sm font-medium">Total Input</h3>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        {(input_hours / 1000).toFixed(1)}k <span className="text-sm font-normal text-slate-400">Hrs</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-900 h-1.5 mt-3 rounded-full overflow-hidden flex">
                        <div className="bg-purple-500 h-full" style={{ width: `${(va_hours / input_hours) * 100}%` }}></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-wider">
                        <span>VA</span>
                        <span>NVA</span>
                    </div>
                </div>
            </div>

            {/* CARD 3: UTILIZATION */}
            <div className="bg-white dark:bg-slate-950 rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg text-emerald-600 dark:text-emerald-400">
                        <Cpu className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                        Efficient
                    </div>
                </div>
                <div>
                    <h3 className="text-slate-500 text-sm font-medium">Utilization Rate</h3>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        {utilization_rate.toFixed(1)}%
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                        Ratio of VA to Total Input
                    </p>
                </div>
            </div>

        </div>
    )
}

export default PlantSummaryCards