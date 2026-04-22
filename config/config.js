const BASE_URL = "http://localhost:5000";

const apiEndPoints = {
    login : `${BASE_URL}/login`,
    register: `${BASE_URL}/register`,
    upload: `${BASE_URL}/upload`,
    dashboardpage: "../ui/dashboard.html",
    dashboardData: `${BASE_URL}/reports`,
    loginPage: "../index.html"
    


}

export default apiEndPoints;