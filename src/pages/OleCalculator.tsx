import { OleCalculator } from "../components/OleCalculator";

export function OleCalculatorPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">OLE Calculator</h1>
          <p className="text-muted-foreground mt-1">
            Simulate resource changes and see their impact on OLE
            {/* Simulate resource changes for <span className="font-semibold text-blue-600">WW4 (Next Week)</span> */}
          </p>
        </div>

        {/* <div className="flex items-center gap-2 text-sm text-slate-500 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          Algorithm v2.1 (Active)
        </div> */}
      </div>

      {/* The Main Stage */}
      <OleCalculator />

    </div >
  );
}