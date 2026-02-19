const appData = {};

// Mock of safeDiv and logic from app.js
function calculate(c) {
    const safeDiv = (n, d) => d > 0 ? n / d : 0;

    // 1. Manutenção KM
    const oilKM = safeDiv(c.oilPrice, c.oilKm);
    const tireFrontKM = safeDiv(c.tireFrontPrice, c.tireFrontKm);
    const tireRearKM = safeDiv(c.tireRearPrice, c.tireRearKm);
    const relKM = safeDiv(c.relationPrice, c.relationKm);
    const brakeFrontKM = safeDiv(c.brakeFrontPrice, c.brakeFrontKm);
    const brakeRearKM = safeDiv(c.brakeRearPrice, c.brakeRearKm);

    const maintTotalKM = oilKM + tireFrontKM + tireRearKM + relKM + brakeFrontKM + brakeRearKM;

    // 2. Gasolina KM
    const gasKM = safeDiv(c.gasPrice, c.gasConsumption);

    // 3. Custos Fixos
    const daysMonth = c.workDaysWeek * 4.3;
    const totalKmMonth = c.avgKmDay * daysMonth;

    let monthlyFix = c.dataPlanCost + (c.annualCost / 12) + (c.unexpectedMonthly || 0);
    if (c.motoType !== 'propria') {
        monthlyFix += c.motoMensalCost;
    }

    const dailyFixTotalMonth = c.foodCost * daysMonth;
    const totalFixedMonth = monthlyFix + dailyFixTotalMonth;
    const fixedKM = safeDiv(totalFixedMonth, totalKmMonth);

    const totalCostKM = gasKM + maintTotalKM + fixedKM;

    // 4. Targets
    const variableCostMonth = (gasKM + maintTotalKM) * totalKmMonth;
    const totalCostMonthActual = totalFixedMonth + variableCostMonth;

    const targetNetMonth = c.targetIncome;
    const grossMonthlyTarget = targetNetMonth + totalCostMonthActual;
    const dailyGrossTarget = safeDiv(grossMonthlyTarget, daysMonth);

    const grossWeeklyTarget = safeDiv(grossMonthlyTarget, 4.3);
    const netWeeklyTarget = safeDiv(targetNetMonth, 4.3);

    // Weekly Savings
    const maintVarMonth = maintTotalKM * totalKmMonth;
    const unexpectedMonthly = c.unexpectedMonthly || 0;
    const totalSaveMonth = maintVarMonth + unexpectedMonthly;
    const weeklySave = safeDiv(totalSaveMonth, 4.3);

    return {
        totalCostKM,
        dailyGrossTarget,
        grossWeeklyTarget,
        netWeeklyTarget,
        weeklySave,
        grossMonthlyTarget,
        totalCostMonthActual
    };
}

// Scenarios
const scenarios = [
    {
        name: "Cenário 1: Moto Própria (Padrão)",
        config: {
            motoType: 'propria', motoMensalCost: 0, annualCost: 800,
            targetIncome: 3000, workDaysWeek: 6, avgKmDay: 100,
            gasPrice: 5.50, gasConsumption: 35,
            oilPrice: 30, oilKm: 1000,
            tireFrontPrice: 150, tireFrontKm: 20000, tireRearPrice: 200, tireRearKm: 15000,
            relationPrice: 200, relationKm: 15000,
            brakeFrontPrice: 30, brakeFrontKm: 5000, brakeRearPrice: 30, brakeRearKm: 5000,
            unexpectedMonthly: 50,
            foodCost: 20, dataPlanCost: 50
        }
    },
    {
        name: "Cenário 2: Moto Alugada (Hardcore)",
        config: {
            motoType: 'alugada', motoMensalCost: 800, annualCost: 0,
            targetIncome: 4000, workDaysWeek: 7, avgKmDay: 200, // 6000km/mo
            gasPrice: 5.50, gasConsumption: 35,
            oilPrice: 30, oilKm: 1000,
            tireFrontPrice: 0, tireFrontKm: 0, tireRearPrice: 0, tireRearKm: 0, // Alugada includes maint usually? assume no tyres
            relationPrice: 0, relationKm: 0,
            brakeFrontPrice: 30, brakeFrontKm: 5000, brakeRearPrice: 30, brakeRearKm: 5000, // assume pads are on user
            unexpectedMonthly: 100,
            foodCost: 25, dataPlanCost: 60
        }
    },
    {
        name: "Cenário 3: Baixo Uso (Extra)",
        config: {
            motoType: 'propria', motoMensalCost: 0, annualCost: 600,
            targetIncome: 1500, workDaysWeek: 3, avgKmDay: 50,
            gasPrice: 5.80, gasConsumption: 30, // less efficient
            oilPrice: 35, oilKm: 1000,
            tireFrontPrice: 200, tireFrontKm: 20000, tireRearPrice: 250, tireRearKm: 15000,
            relationPrice: 250, relationKm: 15000,
            brakeFrontPrice: 40, brakeFrontKm: 5000, brakeRearPrice: 40, brakeRearKm: 5000,
            unexpectedMonthly: 30,
            foodCost: 15, dataPlanCost: 40
        }
    }
];

scenarios.forEach(sc => {
    const res = calculate(sc.config);
    console.log(`\n=== ${sc.name} ===`);
    console.log(`Meta Líquida: R$ ${sc.config.targetIncome.toFixed(2)}`);
    console.log(`Custo KM: R$ ${res.totalCostKM.toFixed(2)}`);
    console.log(`Meta Diária Bruta: R$ ${res.dailyGrossTarget.toFixed(2)}`);
    console.log(`Meta Mensal Bruta: R$ ${res.grossMonthlyTarget.toFixed(2)}`);
    console.log(`Guardar p/ Semana: R$ ${res.weeklySave.toFixed(2)}`);
    console.log(`Total Custos Mensal: R$ ${res.totalCostMonthActual.toFixed(2)}`);
});
