import apiEndPoints from "../config/config.js";
const registerForm = document.getElementById('registerForm');
registerForm.addEventListener('submit', async (e) => {
    // Prevent the page from refreshing when you submit the form
    e.preventDefault();
    const username = document.getElementById('reg-username').value;
    const password = document.getElementById('reg-password').value;
    const confirmPassword = document.getElementById('reg-confirm-password').value;
    const role = document.getElementById('reg-role').value;
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }
    try {
        const response = await fetch(apiEndPoints.register, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, confirmPassword, role })
        });
        const data = await response.json();
        if (response.status === 201) {
            alert("Registration successful! You can now log in.");
            window.location.href = '../../index.html'; 
        } else {
            alert(`Registration failed: ${data.message}`);
        }

    } catch (error) {
        console.error("Error during registration:", error);
        alert("An error occurred connecting to the server.");
    }
});