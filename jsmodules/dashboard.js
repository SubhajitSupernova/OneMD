import apiEndPoints from "../config/config.js";

async function fetchDashboardData() {
    try {
        const response = await fetch(apiEndPoints.dashboardData);
        const data = await response.json();

        // --- Calculations ---
        const ins = data.arType.find(d => d.ar_type === 'Insurance AR') || { sumBilled: 0, sumBalance: 0, maxDays: 1 };
        const insAvgDaily = ins.sumBilled / (ins.maxDays || 1);
        const insDaysInAR = insAvgDaily > 0 ? (ins.sumBalance / insAvgDaily) : 0;

        // --- Summary Cards ---
        document.getElementById('ar90Value').innerText = `$${Number(data.arOver90).toLocaleString()}`;
        document.getElementById('daysInARIns').innerText = insDaysInAR.toFixed(2);
        
        // --- Process Year Data for Chart ---
        const years = data.dosYear.map(y => y.dos_year);
        const rates = data.dosYear.map(y => {
            const denominator = y.billed - y.adjustment;
            return denominator > 0 ? ((y.payment / denominator) * 100).toFixed(2) : 0;
        });

        if(years.length > 0) {
            document.getElementById('netColl2025').innerText = `${rates[0]}%`;
        }

        renderCharts(data.arType, years, rates);

    } catch (error) {
        console.error("Dashboard Error:", error);
    }
}

function renderCharts(arTypeData, years, rates) {
    // 1. Pie Chart
    new Chart(document.getElementById('arTypeChart'), {
        type: 'pie',
        data: {
            labels: arTypeData.map(d => d.ar_type),
            datasets: [{
                data: arTypeData.map(d => d.sumBalance),
                backgroundColor: ['#3498db', '#e67e22']
            }]
        },
        options: { maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
    });

    // 2. Bar Chart
    new Chart(document.getElementById('netCollectionChart'), {
        type: 'bar',
        data: {
            labels: years,
            datasets: [{
                label: 'Net Collection %',
                data: rates,
                backgroundColor: '#2ecc71'
            }]
        },
        options: { maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } } }
    });
}

fetchDashboardData();