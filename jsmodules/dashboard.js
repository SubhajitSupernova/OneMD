import apiEndPoints from "../config/config.js";

async function loadDashboard() {
    try {
        const response = await fetch(apiEndPoints.dashboard); // http://localhost:5000/dashboard
        const data = await response.json();

        // Update the "Welcome, Admin" text
        const welcomeSpan = document.querySelector('.welcome');
        if (welcomeSpan) {
            welcomeSpan.innerText = data.message;
        }
    } catch (error) {
        console.error("Error loading dashboard data:", error);
    }
}

export default loadDashboard();