import apiEndPoints from "../config/config.js";

function checkAuth(){
    const token = localStorage.getItem('onemed_auth_token');
    if(!token){
        localStorage.removeItem('onemed_auth_token');
        sessionStorage.clear();
        window.location.href = apiEndPoints.loginPage;
    }
}
checkAuth();

const uploadBtn = document.getElementById('uploadBtn');
const fileInput = document.getElementById('fileInput');



uploadBtn.addEventListener('click', async () => {
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a file first!");
        return;
    } 
    
    const formData = new FormData();
    formData.append('file', file);
    try {
        const response = await fetch(apiEndPoints.upload, {
            method: 'POST',
            body: formData 
        });
        const result = await response.json();
        if (response.ok) {
            alert("File uploaded and processed successfully!");
        } else {
            alert(`Error: ${result.message || 'Failed to process the file.'}`);
        }
    } catch (error) {
        console.error("Error uploading file:", error);
    }

});


document.getElementById('logoutbtn').addEventListener('click', () => {
    window.location.href = '../index.html';
});