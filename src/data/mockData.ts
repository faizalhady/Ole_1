export const mockDashboardData = {
    hero_metrics: {
        current_ole: 45.4,
        previous_ole: 47.7,
        target: 57.0,
        week_label: "WW8 (Feb 15-21, 2026)",
        month_avg: 46.2,
    },

    plant_summary: {
        output_smh: 298326,
        input_hours: 657153,
        va_hours: 440773,
        nva_hours: 216380,
        output_delta: 3200,
    },

    trend_data: [
        { week: "WW24", ole: 42.98, target: 60.5 },
        { week: "WW25", ole: 43.54, target: 60.5 },
        { week: "WW26", ole: 42.86, target: 60.5 },
        { week: "WW27", ole: 43.09, target: 60.5 },
        { week: "WW28", ole: 40.76, target: 60.5 },
        { week: "WW29", ole: 40.41, target: 60.5 },
        { week: "WW30", ole: 42.7, target: 60.5 },
        { week: "WW31", ole: 42.56, target: 60.5 },
        { week: "WW32", ole: 42.08, target: 60.5 },
        { week: "WW33", ole: 42.88, target: 60.5 },
        { week: "WW1", ole: 43.46, target: 60.5 },
        { week: "WW2", ole: 47.7, target: 60.5 },
        { week: "WW3", ole: 45.4, target: 60.5 },
        { week: "WW4", ole: 66.10, target: 60.5 },
        { week: "WW5", ole: 45.85, target: 60.5 },
        { week: "WW6", ole: 47.20, target: 60.5 },
        { week: "WW7", ole: 46.90, target: 60.5 },
        { week: "WW8", ole: 68.15, target: 60.5 },
    ],

    workcells: [
        { workcell: "ARISTA", ole: 35.1, trend: -3.2, input_hours: 119036, missing_smh: 23, status: "critical" },
        { workcell: "MSI", ole: 44.8, trend: -0.1, input_hours: 98603, missing_smh: 12, status: "critical" },
        { workcell: "AOP1", ole: 59.8, trend: 2.1, input_hours: 106445, missing_smh: 3, status: "warning" },
        { workcell: "ARISTA PCA", ole: 60.9, trend: 1.5, input_hours: 61056, missing_smh: 0, status: "good" },
        { workcell: "Photonics", ole: 63.8, trend: 5.2, input_hours: 46135, missing_smh: 0, status: "good" },
        { workcell: "IMED PCA", ole: 79.3, trend: 1.5, input_hours: 45632, missing_smh: 0, status: "good" },
        { workcell: "INFINERA", ole: 62.7, trend: 3.1, input_hours: 42551, missing_smh: 0, status: "good" },
        { workcell: "MSI PCA", ole: 50.1, trend: -2.3, input_hours: 31155, missing_smh: 5, status: "warning" },
    ],
}

// ─── Forecast Page Data ────────────────────────────────────────────────────────

export interface ForecastKpiCard {
    label: string
    value: string
    subValue?: string
    delta?: number     // positive = good, negative = bad
    deltaLabel?: string
    highlight?: boolean
}

export interface ForecastWeekRow {
    week: string
    forecastOle: number
    inputHrs: number
    outputSmh: number
    headcount: number
    status: 'above' | 'below' | 'forecast'
    isForecast?: boolean
}

export interface ForecastAssumption {
    category: string
    items: { label: string; value: string; source: string }[]
}

export interface ForecastRiskFlag {
    week: string
    severity: 'high' | 'medium' | 'low'
    title: string
    description: string
}

export interface ForecastTrendInsight {
    label: string
    value: string
    description: string
}

export const mockForecastData = {
    // ── Hero metrics (reused by HeroMetrics component on forecast page) ──────────
    hero_metrics: {
        current_ole: 65.0,      // WW10 forecast
        previous_ole: 63.0,     // WW9 actual
        target: 60.5,
        week_label: "Forecast: WW10 (Mar 3–9, 2026)",
        month_avg: 57.3,
    },

    // ── Chart data (historical actuals + WW10 forecast) ─────────────────────────
    chart_data: [
        { week: "WW1",  ole: 52, target: 60.5, isForecast: false },
        { week: "WW2",  ole: 55, target: 60.5, isForecast: false },
        { week: "WW3",  ole: 49, target: 60.5, isForecast: false },
        { week: "WW4",  ole: 61, target: 60.5, isForecast: false },
        { week: "WW5",  ole: 58, target: 60.5, isForecast: false },
        { week: "WW6",  ole: 54, target: 60.5, isForecast: false },
        { week: "WW7",  ole: 60, target: 60.5, isForecast: false },
        { week: "WW8",  ole: 57, target: 60.5, isForecast: false },
        { week: "WW9",  ole: 63, target: 60.5, isForecast: false },
        { week: "WW10", ole: 65, target: 60.5, isForecast: true  },
    ],

    // ── KPI summary cards ────────────────────────────────────────────────────────
    kpi_cards: [
        {
            label: "WW10 Forecast OLE",
            value: "65.0%",
            subValue: "Target: 60.5%",
            delta: 4.5,
            deltaLabel: "above target",
            highlight: true,
        },
        {
            label: "Gap to Target",
            value: "+4.5pp",
            subValue: "vs last week +2.5pp",
            delta: 4.5,
            deltaLabel: "vs WW9",
        },
        {
            label: "Projected Input Hrs",
            value: "648,000",
            subValue: "DL Sizing based",
            delta: -1.4,
            deltaLabel: "vs WW9 actual",
        },
        {
            label: "Projected Output SMH",
            value: "421,200",
            subValue: "ProD packout plan",
            delta: 6.3,
            deltaLabel: "vs WW9 actual",
        },
    ] as ForecastKpiCard[],

    // ── Weekly breakdown table ───────────────────────────────────────────────────
    weekly_breakdown: [
        { week: "WW1",  forecastOle: 52, inputHrs: 670000, outputSmh: 348400, headcount: 1340, status: "below",    isForecast: false },
        { week: "WW2",  forecastOle: 55, inputHrs: 660000, outputSmh: 363000, headcount: 1320, status: "below",    isForecast: false },
        { week: "WW3",  forecastOle: 49, inputHrs: 680000, outputSmh: 333200, headcount: 1360, status: "below",    isForecast: false },
        { week: "WW4",  forecastOle: 61, inputHrs: 648000, outputSmh: 395280, headcount: 1296, status: "above",    isForecast: false },
        { week: "WW5",  forecastOle: 58, inputHrs: 655000, outputSmh: 379900, headcount: 1310, status: "below",    isForecast: false },
        { week: "WW6",  forecastOle: 54, inputHrs: 672000, outputSmh: 362880, headcount: 1344, status: "below",    isForecast: false },
        { week: "WW7",  forecastOle: 60, inputHrs: 651000, outputSmh: 390600, headcount: 1302, status: "above",    isForecast: false },
        { week: "WW8",  forecastOle: 57, inputHrs: 658000, outputSmh: 375060, headcount: 1316, status: "below",    isForecast: false },
        { week: "WW9",  forecastOle: 63, inputHrs: 644000, outputSmh: 405720, headcount: 1288, status: "above",    isForecast: false },
        { week: "WW10", forecastOle: 65, inputHrs: 648000, outputSmh: 421200, headcount: 1296, status: "forecast", isForecast: true  },
    ] as ForecastWeekRow[],

    // ── Forecast assumptions ─────────────────────────────────────────────────────
    assumptions: [
        {
            category: "Demand (ProD)",
            items: [
                { label: "Packout Plan Units",  value: "42,120 units",    source: "ProD WW10 Commit" },
                { label: "Avg SMH per Unit",    value: "10.0 hrs/unit",   source: "OLE Webtool" },
                { label: "Customer Commit Type",value: "Forecast",        source: "ProD System" },
            ],
        },
        {
            category: "Headcount (DL Sizing)",
            items: [
                { label: "Planned HC",          value: "1,296 operators", source: "DL Sizing v2.3" },
                { label: "Shift Pattern",       value: "2-shift, 12hr",   source: "MFG Schedule" },
                { label: "Working Days",        value: "5 days",          source: "Factory Calendar" },
            ],
        },
        {
            category: "Efficiency Factors",
            items: [
                { label: "Line Balance Loss",   value: "8.5%",            source: "IE Historical Avg" },
                { label: "Material Downtime",   value: "3.2%",            source: "MES Last 4 Weeks" },
                { label: "NVA Activities",      value: "5.1%",            source: "OLE Webtool Avg" },
                { label: "DL Attendance Rate",  value: "97%",             source: "eTMS WW9 Actual" },
            ],
        },
    ] as ForecastAssumption[],

    // ── Risk flags ───────────────────────────────────────────────────────────────
    risk_flags: [
        {
            week: "WW3",
            severity: "high",
            title: "OLE dipped to 49% — lowest in cycle",
            description: "Suspected material downtime from ARISTA BOM shortage. Validate with MES logs before WW10 planning.",
        },
        {
            week: "WW10",
            severity: "medium",
            title: "WW10 forecast assumes 97% attendance",
            description: "Any HC shortfall >3% will push OLE below target. Monitor eTMS daily.",
        },
        {
            week: "WW10",
            severity: "low",
            title: "SMH data for 2 models pending validation",
            description: "WABTEC and MSI PCA SMH not yet confirmed in OLE Webtool. Using WW9 values as proxy.",
        },
    ] as ForecastRiskFlag[],

    // ── Trend insights ───────────────────────────────────────────────────────────
    trend_insights: [
        {
            label: "Recovery Trend",
            value: "+16pp",
            description: "OLE improved from WW3 low of 49% to WW9 actual of 63% — a strong recovery over 6 weeks.",
        },
        {
            label: "Confidence Level",
            value: "High",
            description: "WW10 forecast of 65% is based on confirmed ProD packout plan and validated DL sizing. Assumptions align with WW7/WW9 performance.",
        },
        {
            label: "Weeks Above Target",
            value: "3 of 9",
            description: "WW4, WW7, and WW9 cleared the 60.5% target. WW10 is projected to be the 4th — and highest — this cycle.",
        },
    ] as ForecastTrendInsight[],
}