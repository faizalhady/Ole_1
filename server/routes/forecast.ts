// server/routes/forecast.ts
import { eq } from "drizzle-orm";
import { Elysia } from "elysia";
import { db } from "../db";
import { efficiencyHistory, headcountPlans, productionPlans, products } from "../db/schema";

export const forecastRoutes = new Elysia({ prefix: "/api/forecast" })
    .get("/:workWeek", async ({ params: { workWeek } }) => {

        // 1. FETCH INPUTS (Parallel queries for speed)
        const [prodPlan, dlPlan, history] = await Promise.all([
            // Get Output Plan & Join with SMH (Product)
            db.select({
                qty: productionPlans.quantity,
                smh: products.standardSmh,
                partNumber: products.partNumber
            })
                .from(productionPlans)
                .leftJoin(products, eq(productionPlans.productId, products.id))
                .where(eq(productionPlans.workWeek, workWeek)),

            // Get Input Plan (Headcount)
            db.select()
                .from(headcountPlans)
                .where(eq(headcountPlans.workWeek, workWeek)),

            // Get 12-week History for Adjustment
            db.select()
                .from(efficiencyHistory)
                .limit(12)
        ]);

        // 2. CALCULATE PREDICTED OUTPUT
        // Logic: Σ(proDPlan[assembly].qty × smhDatabase[assembly].smh)
        let totalOutputSmh = 0;
        let missingSmhCount = 0;

        prodPlan.forEach(item => {
            if (item.smh) {
                totalOutputSmh += item.qty * item.smh;
            } else {
                missingSmhCount++;
            }
        });

        // 3. CALCULATE PREDICTED INPUT
        // Logic: Σ(dlSizingForecast[workcell].headcount × 40hrs)
        let totalInputHours = 0;
        dlPlan.forEach(plan => {
            const hours = plan.headcount * (plan.shiftHours || 8) * (plan.workDays || 5);
            totalInputHours += hours;
        });

        // 4. BASE PREDICTION
        const basePrediction = totalInputHours > 0 ? (totalOutputSmh / totalInputHours) : 0;

        // 5. APPLY HISTORICAL ADJUSTMENT
        // Logic: avg(last12Weeks.actualOLE / last12Weeks.theoreticalOLE)
        // (Simplified for demo: assuming history stores the efficiency ratio directly)
        const avgEfficiency = history.length > 0
            ? history.reduce((acc, curr) => acc + (curr.actualOle || 0.5), 0) / history.length
            : 0.85; // Default safety factor if no history

        const adjustedPrediction = basePrediction * avgEfficiency;

        // 6. CONFIDENCE SCORE
        // Logic: Deduct for missing data
        let confidence = 100;
        if (missingSmhCount > 0) confidence -= 20;
        if (history.length < 4) confidence -= 15;

        return {
            success: true,
            data: {
                workWeek,
                prediction: {
                    ole: adjustedPrediction,
                    range: {
                        low: adjustedPrediction * 0.95,
                        high: adjustedPrediction * 1.05
                    },
                    confidence,
                    details: {
                        totalOutputSmh,
                        totalInputHours,
                        missingSmhCount
                    }
                },
                assumptions: {
                    headcount: dlPlan.reduce((a, b) => a + b.headcount, 0),
                    efficiencyFactor: avgEfficiency
                }
            }
        };
    });