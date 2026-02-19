// DOM Elements
const screens = {
    onboarding: document.getElementById('onboarding'),
    dashboard: document.getElementById('dashboard')
};

// State
let appData = {
    config: {
        motoType: 'propria', // pria, financiada, alugada
        motoMensalCost: 0,
        annualCost: 0,

        targetIncome: 3000,
        workDaysWeek: 6,
        workHoursDay: 10,
        avgKmDay: 100,

        gasPrice: 5.50,
        gasConsumption: 35,

        oilPrice: 30, oilKm: 1000,
        tireFrontPrice: 150, tireFrontKm: 20000,
        tireRearPrice: 200, tireRearKm: 15000,
        relationPrice: 200, relationKm: 15000,
        brakeFrontPrice: 30, brakeFrontKm: 5000,
        brakeRearPrice: 30, brakeRearKm: 5000,
        unexpectedMonthly: 50, // Changed to monthly

        foodCost: 20,
        dataPlanCost: 50
    }
};

// Lifecycle
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    if (localStorage.getItem('motoAppConfigured')) {
        showDashboard();
    } else {
        // Show Step 1 default
    }
});

// Navigation
function nextStep(stepNum) {
    if (!validateCurrentStep(stepNum - 1)) return;
    document.querySelectorAll('.step').forEach(el => el.classList.add('hidden'));
    document.querySelector(`.step[data-step="${stepNum}"]`).classList.remove('hidden');
}

function prevStep(stepNum) {
    document.querySelectorAll('.step').forEach(el => el.classList.add('hidden'));
    document.querySelector(`.step[data-step="${stepNum}"]`).classList.remove('hidden');
}

// Logic
function toggleMotoCost() {
    const type = document.getElementById('motoType').value;
    const group = document.getElementById('motoCostGroup');
    const annualGroup = document.getElementById('annualCostGroup');

    if (type === 'propria') {
        group.classList.add('hidden');
        annualGroup.classList.remove('hidden');
    } else if (type === 'alugada') {
        group.classList.remove('hidden');
        annualGroup.classList.add('hidden'); // Hide Annual Cost for rented
    } else {
        // financiada
        group.classList.remove('hidden');
        annualGroup.classList.remove('hidden');
    }
}




function validateCurrentStep(stepNum) {
    // Basic validation implementation (can be expanded)
    return true;
}

// Data Handling
function gatherInputs() {
    const getVal = (id) => parseFloat(document.getElementById(id).value) || 0;

    appData.config.motoType = document.getElementById('motoType').value;
    appData.config.motoMensalCost = getVal('motoMensalCost');
    appData.config.annualCost = getVal('annualCost');

    appData.config.targetIncome = getVal('targetIncome');
    appData.config.workDaysWeek = getVal('workDaysWeek');
    appData.config.workHoursDay = getVal('workHoursDay');
    appData.config.avgKmDay = getVal('avgKmDay');

    appData.config.gasPrice = getVal('gasPrice');
    appData.config.gasConsumption = getVal('gasConsumption');

    appData.config.oilPrice = getVal('oilPrice');
    appData.config.oilKm = getVal('oilKm');

    appData.config.tireFrontPrice = getVal('tireFrontPrice');
    appData.config.tireFrontKm = getVal('tireFrontKm');
    appData.config.tireRearPrice = getVal('tireRearPrice');
    appData.config.tireRearKm = getVal('tireRearKm');

    appData.config.relationPrice = getVal('relationPrice');
    appData.config.relationKm = getVal('relationKm');

    appData.config.brakeFrontPrice = getVal('brakeFrontPrice');
    appData.config.brakeFrontKm = getVal('brakeFrontKm');
    appData.config.brakeRearPrice = getVal('brakeRearPrice');
    appData.config.brakeRearKm = getVal('brakeRearKm');

    appData.config.unexpectedMonthly = getVal('unexpectedMonthly');

    appData.config.foodCost = getVal('foodCost');
    appData.config.dataPlanCost = getVal('dataPlanCost');
}

function saveData() {
    localStorage.setItem('motoAppData', JSON.stringify(appData));
    localStorage.setItem('motoAppConfigured', 'true');
}

function loadData() {
    const data = localStorage.getItem('motoAppData');
    if (data) {
        appData = JSON.parse(data);
        populateInputs();
    }
}

function populateInputs() {
    const setVal = (id, val) => document.getElementById(id).value = val;

    document.getElementById('motoType').value = appData.config.motoType;
    toggleMotoCost(); // Update visibility
    setVal('motoMensalCost', appData.config.motoMensalCost);
    setVal('annualCost', appData.config.annualCost);

    setVal('targetIncome', appData.config.targetIncome);
    setVal('workDaysWeek', appData.config.workDaysWeek);
    setVal('workHoursDay', appData.config.workHoursDay);
    setVal('avgKmDay', appData.config.avgKmDay);

    setVal('gasPrice', appData.config.gasPrice);
    setVal('gasConsumption', appData.config.gasConsumption);

    setVal('oilPrice', appData.config.oilPrice);
    setVal('oilKm', appData.config.oilKm);

    setVal('tireFrontPrice', appData.config.tireFrontPrice || 0);
    setVal('tireFrontKm', appData.config.tireFrontKm || 0);
    setVal('tireRearPrice', appData.config.tireRearPrice || 0);
    setVal('tireRearKm', appData.config.tireRearKm || 0);

    setVal('relationPrice', appData.config.relationPrice);
    setVal('relationKm', appData.config.relationKm);

    setVal('brakeFrontPrice', appData.config.brakeFrontPrice || 0);
    setVal('brakeFrontKm', appData.config.brakeFrontKm || 0);
    setVal('brakeRearPrice', appData.config.brakeRearPrice || 0);
    setVal('brakeRearKm', appData.config.brakeRearKm || 0);

    setVal('unexpectedMonthly', appData.config.unexpectedMonthly || 0);

    setVal('foodCost', appData.config.foodCost);
    setVal('dataPlanCost', appData.config.dataPlanCost);
}

// Logic
function finishSetup() {
    gatherInputs();
    saveData();
    showDashboard();
}

function showDashboard() {
    screens.onboarding.classList.add('hidden');
    screens.dashboard.classList.remove('hidden');
    calculateAndRender();
}

function editConfig() {
    screens.dashboard.classList.add('hidden');
    screens.onboarding.classList.remove('hidden');
    // Start at step 1? Or maintain state? For now, step 1
    prevStep(2); prevStep(3); prevStep(4); prevStep(5); // Reset to 1 crude way
    document.querySelectorAll('.step').forEach(el => el.classList.add('hidden'));
    document.querySelector(`.step[data-step="1"]`).classList.remove('hidden');
}

function calculateAndRender() {
    const c = appData.config;

    // 1. Manutenção KM
    const safeDiv = (n, d) => d > 0 ? n / d : 0;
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
    const daysMonth = c.workDaysWeek * 4.3; // avg weeks/month
    const totalKmMonth = c.avgKmDay * daysMonth;

    // Monthly Fixes
    // Annual Cost logic: if rented, ignore annualCost (IPVA/Seguro usually included)
    let annualCostMonth = (c.motoType === 'alugada') ? 0 : (c.annualCost / 12);

    let monthlyFix = c.dataPlanCost + annualCostMonth + (c.unexpectedMonthly || 0);

    if (c.motoType !== 'propria') {
        monthlyFix += c.motoMensalCost;
    }

    // Daily Fixes to Monthly
    const dailyFixTotalMonth = c.foodCost * daysMonth;

    const totalFixedMonth = monthlyFix + dailyFixTotalMonth;
    const fixedKM = safeDiv(totalFixedMonth, totalKmMonth);

    // Total Cost KM
    const totalCostKM = gasKM + maintTotalKM + fixedKM;

    // 4. Targets
    // Variable Cost Month
    const variableCostMonth = (gasKM + maintTotalKM) * totalKmMonth;
    const totalCostMonthActual = totalFixedMonth + variableCostMonth;

    // Gross Targets
    const targetNetMonth = c.targetIncome;
    const grossMonthlyTarget = targetNetMonth + totalCostMonthActual;

    const dailyGrossTarget = safeDiv(grossMonthlyTarget, daysMonth);

    // Weekly Stats
    const grossWeeklyTarget = safeDiv(grossMonthlyTarget, 4.3);
    const netWeeklyTarget = safeDiv(targetNetMonth, 4.3);

    // Weekly Savings (Maintenance + Unexpected)
    // Variable Maintenance per Month
    const maintVarMonth = maintTotalKM * totalKmMonth;
    // Fixed Unexpected per Month
    const unexpectedMonthly = c.unexpectedMonthly || 0;

    const totalSaveMonth = maintVarMonth + unexpectedMonthly;
    const weeklySave = safeDiv(totalSaveMonth, 4.3);

    // Render
    const fmtMoney = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    document.getElementById('dispCostKm').innerText = fmtMoney(totalCostKM);

    // Daily
    document.getElementById('dispDailyTarget').innerText = fmtMoney(dailyGrossTarget);

    // Weekly
    const elWeeklyGross = document.getElementById('dispWeeklyGross');
    if (elWeeklyGross) elWeeklyGross.innerText = fmtMoney(grossWeeklyTarget);

    const elWeeklyNet = document.getElementById('dispWeeklyNet');
    if (elWeeklyNet) elWeeklyNet.innerText = fmtMoney(netWeeklyTarget);

    const elWeeklySave = document.getElementById('dispWeeklySave');
    if (elWeeklySave) elWeeklySave.innerText = fmtMoney(weeklySave);

    // Monthly
    const elMonthlyGross = document.getElementById('dispMonthlyGross');
    if (elMonthlyGross) elMonthlyGross.innerText = fmtMoney(grossMonthlyTarget);

    // Removed Monthly Expenses display
    /*
    const elMonthlyExpenses = document.getElementById('dispMonthlyExpenses');
    if (elMonthlyExpenses) elMonthlyExpenses.innerText = fmtMoney(totalCostMonthActual);
    */

    // Chart
    renderChart(gasKM, maintTotalKM, fixedKM);

    // Expose for simulator
    window.currentCostKM = totalCostKM;
}

function simulateRun() {
    const dist = parseFloat(document.getElementById('simDistance').value);
    const results = document.getElementById('simResults');

    if (!dist || dist <= 0) {
        results.classList.add('hidden');
        return;
    }

    results.classList.remove('hidden');
    const cost = dist * window.currentCostKM;

    const fmtMoney = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    document.getElementById('simCost').innerText = fmtMoney(cost);
}

// Chart.js
let myChart = null;

function renderChart(gas, maint, fixed) {
    const ctx = document.getElementById('costChart').getContext('2d');

    if (myChart) myChart.destroy();

    const total = gas + maint + fixed;
    const pct = (val) => total > 0 ? ((val / total) * 100).toFixed(1) + '%' : '0%';

    myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: [
                `Gasolina (${pct(gas)})`,
                `Manutenção (${pct(maint)})`,
                `Fixos (${pct(fixed)})`
            ],
            datasets: [{
                data: [gas, maint, fixed],
                backgroundColor: ['#FF9100', '#FF3D00', '#00B0FF'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { color: '#FFF' } },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            let label = context.label || '';
                            let value = context.raw;
                            let formattedValue = value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
                            return `${label.split(' (')[0]}: ${formattedValue}`;
                        }
                    }
                }
            }
        }
    });
}
