import apiEndPoints from "../config/config.js";

async function fetchDashboardData() {
    try {
        const response = await fetch(apiEndPoints.dashboardData);
        const data = await response.json();

        // --- 1. Update Summary Cards ---
        document.getElementById('ar90Value').innerText = `$${Number(data.arOver90).toLocaleString()}`;
        
        // --- 2. Process AR Type Table & Days in AR Stats ---
        const arTypeBody = document.getElementById('arTypeTableBody');
        arTypeBody.innerHTML = '';
        
        data.arType.forEach(item => {
            // Formula: Average Daily Charge = Sum Billed / Max Days [cite: 33]
            const avgDaily = item.maxDays > 0 ? (item.sumBilled / item.maxDays) : 0;
            // Formula: Days in AR = Sum Balance / Average Daily Charge [cite: 34]
            const daysInAR = avgDaily > 0 ? (item.sumBalance / avgDaily) : 0;

            // Update Summary Cards for Insurance and Self-Pay [cite: 52, 54]
            if (item.ar_type === 'Insurance AR') {
                document.getElementById('daysInARIns').innerText = daysInAR.toFixed(2);
            } else if (item.ar_type === 'Self-Pay AR') {
                document.getElementById('daysInARSelfPay').innerText = daysInAR.toFixed(2);
            }

            // Inject Table Row [cite: 6, 24]
            arTypeBody.innerHTML += `
                <tr>
                    <td>${item.ar_type}</td>
                    <td>$${Number(item.sumBilled).toLocaleString()}</td>
                    <td>$${Number(item.sumBalance).toLocaleString()}</td>
                    <td>${item.maxDays}</td>
                    <td>$${avgDaily.toFixed(2)}</td>
                    <td>${daysInAR.toFixed(2)}</td>
                </tr>
            `;
        });

        // --- 3. Process DOS Year Table & Net Collection Rate ---
        const dosBody = document.getElementById('dosYearTableBody');
        dosBody.innerHTML = '';
        
        const years = data.dosYear.map(y => y.dos_year);
        const rates = data.dosYear.map(y => {
            // Formula: Payment / (Billed - Adjustment) [cite: 49]
            const denominator = y.billed - y.adjustment;
            const rate = denominator > 0 ? ((y.payment / denominator) * 100) : 0;

            dosBody.innerHTML += `
                <tr>
                    <td>${y.dos_year}</td>
                    <td>$${Number(y.billed).toLocaleString()}</td>
                    <td>$${Number(y.payment).toLocaleString()}</td>
                    <td>$${Number(y.adjustment).toLocaleString()}</td>
                    <td>${rate.toFixed(2)}%</td>
                </tr>
            `;
            return rate.toFixed(2);
        });

        // Set top summary card for 2025 [cite: 56]
        const index2025 = years.indexOf(2025);
        if (index2025 !== -1) {
            document.getElementById('netColl2025').innerText = `${rates[index2025]}%`;
        }

        // --- 4. Render All Charts [cite: 5, 61, 75, 94] ---
        renderCharts(data.arType, years, rates, data.agingBuckets);

    } catch (error) {
        console.error("Dashboard Error:", error);
    }
}

function renderCharts(arTypeData, years, rates, agingBuckets) {
    // 1. AR Type Analysis (Pie)
    new Chart(document.getElementById('arTypeChart'), {
        type: 'pie',
        data: {
            labels: arTypeData.map(d => d.ar_type),
            datasets: [{
                data: arTypeData.map(d => d.sumBalance),
                backgroundColor: ['#3498db', '#e67e22']
            }]
        }
    });

    // 2. Net Collection Rate Trends (Bar)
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
        options: { scales: { y: { beginAtZero: true, max: 100 } } }
    });

    // 3. Aging Bucket vs Claim Balance (Doughnut) [cite: 94, 98]
    new Chart(document.getElementById('agingChart'), {
        type: 'doughnut',
        data: {
            labels: agingBuckets.map(b => b.bucket),
            datasets: [{
                data: agingBuckets.map(b => b.balance),
                backgroundColor: ['#1a535c', '#4ecdc4', '#f7fff7', '#ff6b6b', '#ffe66d', '#292f36']
            }]
        }
    });

    // 4. Days in AR Comparison (Bar) [cite: 61]
    new Chart(document.getElementById('daysInARChart'), {
        type: 'bar',
        data: {
            labels: arTypeData.map(d => d.ar_type),
            datasets: [{
                label: 'Days in AR',
                data: arTypeData.map(d => {
                    const avgDaily = d.sumBilled / (d.maxDays || 1);
                    return avgDaily > 0 ? (d.sumBalance / avgDaily) : 0;
                }),
                backgroundColor: ['#8e44ad', '#2c3e50']
            }]
        }
    });
}

fetchDashboardData();