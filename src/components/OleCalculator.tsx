import { Calculator, RefreshCw, Save } from "lucide-react";
import { useEffect, useState } from "react";

export function OleCalculator() {
    // BASELINE: The starting point (e.g., Next Week's Plan)
    const BASELINE = {
        headcount: 1562 ,
        shiftHours: 8,
        workDays: 5,
        outputQty: 12500,
        avgSmh: 3.5,
        efficiencyLoss: 15,
    };

    const [inputs, setInputs] = useState(BASELINE);
    const [result, setResult] = useState({ ole: 0, outputSmh: 0, inputHours: 0 });
    const [isModified, setIsModified] = useState(false);

    // Recalculate whenever inputs change
    useEffect(() => {
        const totalInputHours = inputs.headcount * inputs.shiftHours * inputs.workDays;
        const totalOutputSmh = inputs.outputQty * inputs.avgSmh;

        // 1. Raw OLE (Output / Input)
        const rawOle = totalInputHours > 0 ? (totalOutputSmh / totalInputHours) : 0;

        // 2. Apply Reality Factor (Efficiency Loss)
        const adjustedOle = rawOle * (1 - inputs.efficiencyLoss / 100);

        setResult({
            ole: adjustedOle * 100,
            outputSmh: totalOutputSmh,
            inputHours: totalInputHours
        });

        // Check if modified from baseline
        const hasChanges = JSON.stringify(inputs) !== JSON.stringify(BASELINE);
        setIsModified(hasChanges);

    }, [inputs]);

    const TARGET_OLE = 60.5;
    const gap = result.ole - TARGET_OLE;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">

            {/* LEFT COLUMN: The Control Panel */}
            <div className="lg:col-span-2 space-y-6">
                <div className="bg-white dark:bg-slate-950 rounded-xl shadow-sm border dark:border-slate-800 p-6">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-semibold text-lg flex items-center gap-2 text-slate-900 dark:text-white">
                            <Calculator className="w-5 h-5 text-blue-600" />
                            Scenario Parameters
                        </h3>
                        {isModified && (
                            <button
                                onClick={() => setInputs(BASELINE)}
                                className="text-xs text-blue-600 font-medium flex items-center gap-1 hover:underline"
                            >
                                <RefreshCw className="w-3 h-3" /> Reset to Baseline
                            </button>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* OUTPUTS (Plan) */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded uppercase">Output</span>
                                <span className="text-xs text-slate-500">Production Plan</span>
                            </div>

                            <div className="space-y-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-lg">
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <label className="text-slate-700 dark:text-slate-300 font-medium">Volume (Units)</label>
                                        <span className="font-mono text-slate-500">{inputs.outputQty.toLocaleString()}</span>
                                    </div>
                                    <input
                                        type="range" min="5000" max="20000" step="100"
                                        value={inputs.outputQty}
                                        onChange={(e) => setInputs({ ...inputs, outputQty: Number(e.target.value) })}
                                        className="w-full accent-blue-600 cursor-pointer"
                                    />
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <label className="text-slate-700 dark:text-slate-300 font-medium">Product Mix (Avg SMH)</label>
                                        <span className="font-mono text-slate-500">{inputs.avgSmh} hrs</span>
                                    </div>
                                    <input
                                        type="range" min="0.2" max="10.0" step="0.1"
                                        value={inputs.avgSmh}
                                        onChange={(e) => setInputs({ ...inputs, avgSmh: Number(e.target.value) })}
                                        className="w-full accent-blue-600 cursor-pointer"
                                    />
                                </div>
                            </div>
                        </div>
                        {/* INPUTS (Resources) */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded uppercase">Input</span>
                                <span className="text-xs text-slate-500">Resource Allocation</span>
                            </div>

                            <div className="space-y-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-lg">
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <label className="text-slate-700 dark:text-slate-300 font-medium">Headcount (DL)</label>
                                        <span className="font-mono text-slate-500">{inputs.headcount} pax</span>
                                    </div>
                                    <input
                                        type="range" min="20" max="5000" step="1"
                                        value={inputs.headcount}
                                        onChange={(e) => setInputs({ ...inputs, headcount: Number(e.target.value) })}
                                        className="w-full accent-purple-600 cursor-pointer"
                                    />
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <label className="text-slate-700 dark:text-slate-300 font-medium">Working Days</label>
                                        <span className="font-mono text-slate-500">{inputs.workDays} days</span>
                                    </div>
                                    <input
                                        type="range" min="0.1" max="7" step="0.1"
                                        value={inputs.workDays}
                                        onChange={(e) => setInputs({ ...inputs, workDays: Number(e.target.value) })}
                                        className="w-full accent-purple-600 cursor-pointer"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Efficiency Factor */}
                    <div className="mt-8 pt-6 border-t dark:border-slate-800">
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Operational Inefficiency (Loss Factor)</label>
                            <span className="text-sm font-bold text-slate-900 dark:text-white">{inputs.efficiencyLoss}%</span>
                        </div>
                        <input
                            type="range" min="0" max="30" step="1"
                            value={inputs.efficiencyLoss}
                            onChange={(e) => setInputs({ ...inputs, efficiencyLoss: Number(e.target.value) })}
                            className="w-full accent-slate-500 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                        />
                        <p className="text-xs text-slate-400 mt-2">Represents Line Balance Loss, Downtime, and NVA activities.</p>
                    </div>
                </div>
            </div>

            {/* RIGHT COLUMN: The Results */}
            <div className="lg:col-span-1">
                <div className={`h-full rounded-xl p-8 flex flex-col justify-between transition-colors duration-500 border shadow-sm ${gap >= 0
                    ? 'bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-900'
                    : 'bg-white border-slate-200 dark:bg-slate-950 dark:border-slate-800'
                    }`}>

                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-6">Simulated Outcome</h4>

                        <div className="flex items-baseline gap-1 mb-2">
                            <span className={`text-7xl font-extrabold tracking-tighter ${gap >= 0 ? 'text-green-600 dark:text-green-400' : 'text-slate-900 dark:text-white'
                                }`}>
                                {result.ole.toFixed(1)}
                            </span>
                            <span className="text-2xl font-bold text-slate-400">%</span>
                        </div>

                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${gap >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>
                            {gap >= 0 ? 'Target Achieved' : `Missed by ${Math.abs(gap).toFixed(1)}%`}
                        </div>
                    </div>

                    <div className="space-y-4 mt-8">
                        <div className="p-4 bg-white/50 dark:bg-black/20 rounded-lg border border-slate-100 dark:border-white/10">
                            <div className="flex justify-between mb-1">
                                <span className="text-sm text-slate-500">Output Generated</span>
                                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                                    {(result.outputSmh / 1000).toFixed(1)}k <span className="text-xs font-normal text-slate-400">SMH</span>
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-slate-500">Labor Cost</span>
                                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                                    {(result.inputHours / 1000).toFixed(1)}k <span className="text-xs font-normal text-slate-400">Hrs</span>
                                </span>
                            </div>
                        </div>

                        <button className="w-full py-3 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                            <Save className="w-4 h-4" /> Save Scenario
                        </button>
                    </div>

                </div>
            </div>

        </div>
    );
}