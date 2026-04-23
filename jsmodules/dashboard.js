import apiEndPoints from "../config/config.js";
const logoutBtn = document.getElementById('logoutbtn');
function checkAuth() {
    const token = localStorage.getItem('onemed_auth_token');
    if (!token) {
        localStorage.removeItem('onemed_auth_token');
        sessionStorage.clear();
        window.location.href = apiEndPoints.loginPage;
    }
}
checkAuth();
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('onemed_auth_token');
        sessionStorage.clear();
        window.location.href = apiEndPoints.loginPage;
        });
}
async function fetchDashboardData() {
    try {
        const response = await fetch(apiEndPoints.dashboardData);
        const data = await response.json();
        document.getElementById('ar90Value').innerText = `$${Number(data.arOver90).toLocaleString()}`;
        const arTypeBody = document.getElementById('arTypeTableBody');
        arTypeBody.innerHTML = '';
        data.arType.forEach(item => {
            const avgDaily = item.maxDays > 0 ? (item.sumBilled / item.maxDays) : 0;
            const daysInAR = avgDaily > 0 ? (item.sumBalance / avgDaily) : 0;
            if (item.ar_type === 'Insurance AR') {
                document.getElementById('daysInARIns').innerText = daysInAR.toFixed(2);
            } else if (item.ar_type === 'Self-Pay AR') {
                document.getElementById('daysInARSelfPay').innerText = daysInAR.toFixed(2);
            }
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
        const dosBody = document.getElementById('dosYearTableBody');
        dosBody.innerHTML = '';
        const years = data.dosYear.map(y => y.dos_year);
        const rates = data.dosYear.map(y => {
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
        const index2025 = years.indexOf(2025);
        if (index2025 !== -1) {
            document.getElementById('netColl2025').innerText = `${rates[index2025]}%`;
        }
        renderCharts(data.arType, years, rates, data.agingBuckets);

    } catch (error) {
        console.error("Dashboard Error:", error);
    }
}

function renderCharts(arTypeData, years, rates, agingBuckets) {
    new Chart(document.getElementById('arTypeChart'), {
        type: 'pie',
        data: {
            labels: arTypeData.map(d => d.ar_type),
            datasets: [{
                data: arTypeData.map(d => d.sumBalance),
                backgroundColor: ['#3c3ed4da', '#fa7f13']
            }]
        },
        options: 
            { 
                maintainAspectRatio: false,
                plugins: { 

                    legend: { 
                        position: 'bottom' ,
                        labels:{
                            color: '#000000',
                            padding: 20,
                            margin: 20,
                            font: {
                                size: '15'
                            }
                        }
                    } 
                }
             }
    });
    new Chart(document.getElementById('netCollectionChart'), {
        type: 'bar',
        data: {

            labels: years,
            datasets: [{
                label: 'Net Collection %',
                data: rates,
                backgroundColor: ['#ffb6d8', '#dfa7ff']
            }]
        },
        options: { 
            maintainAspectRatio: false,
            scales: { 
                    y: { 
                        beginAtZero: true, 
                        max: 100 
                    } 
                },plugins: { 
                    legend: { 
                        position: 'bottom' ,
                        labels:{
                            color: '#000000',
                            padding: 20,
                            margin: 20,
                            font: {
                                size: '12'
                            }
                        }
                    } 
                } 
            }
    });
    new Chart(document.getElementById('agingChart'), {
        type: 'doughnut',
        data: {
            labels: agingBuckets.map(b => b.bucket),
            datasets: [{
                data: agingBuckets.map(b => b.balance),
                backgroundColor: ['#1a535c', '#4eb3ac', '#2a4ec4', '#ff6b6b', '#ffe66d', '#292f36']
            },]
        },
        options: { 
            maintainAspectRatio: false,
            plugins: { 
                legend: {   
                    position: 'bottom' ,
                    labels:{
                        color: '#000000',
                        padding: 20,
                        margin: 20,
                        font: {         
                            size: '12'      
                        }
                    }

                }
            }
        }
    });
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
        },
        options: { 
            maintainAspectRatio: false,
            plugins: { 
                legend: {   
                    position: 'bottom' ,
                    labels:{
                        color: '#000000',
                        padding: 20,
                        margin: 20,
                        font: {         
                            size: '12'      
                        }
                    }
                    
                }
            }
        }
    });
}

fetchDashboardData();