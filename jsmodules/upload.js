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
            fileInput.value = '';
        } else {
            alert(`Error: ${result.message || 'Failed to process the file.'}`);
            fileInput.value = '';
        }
    } catch (error) {
        console.error("Error uploading file:", error);
    }
});
document.getElementById('logoutbtn').addEventListener('click', () => {
    window.location.href = '../index.html';
});
function loadHistory() {
  const history = JSON.parse(localStorage.getItem("uploadHistory")) || [];
  const tbody = document.getElementById("uploadedFilesTable"); 
  tbody.innerHTML = "";

  if (history.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="table-empty">No files uploaded yet.</td></tr>`;
    return;
  }

  history.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.file}</td>
      <td>${item.time}</td>
      <td>Success</td>
      
    `;
    tbody.appendChild(row);
  });
}

document.getElementById("uploadBtn").addEventListener("click", () => {
  const fileInput = document.getElementById("fileInput");
  if (!fileInput.files.length) {
    alert("Please select a file first!");
    return;
  }
  const file = fileInput.files[0];
  const now = new Date().toLocaleString();
  const history = JSON.parse(localStorage.getItem("uploadHistory")) || [];
  history.push({ file: file.name, time: now });
  localStorage.setItem("uploadHistory", JSON.stringify(history));
  loadHistory();
  const animation = document.getElementById("uploadAnimation");
  if (animation) {
    animation.style.display = "block";
    const bar = animation.querySelector(".bar");
    bar.style.animation = "none";
    bar.offsetHeight;
    bar.style.animation = "loading 2.5s linear forwards";
    setTimeout(() => {
      animation.style.display = "none";
     
    }, 2500);
  } else {
    setTimeout(() => {}, 2500);
  }
});
window.onload = loadHistory;
document.getElementById("resetHistoryBtn").addEventListener("click", () => {
  const history = JSON.parse(localStorage.getItem("uploadHistory")) || [];
  if (history.length === 0) {
    alert("No upload history to clear!");
    return;
  }
  if (confirm("Are you sure you want to clear all upload history?")) {
    localStorage.removeItem("uploadHistory");
    loadHistory();
    alert("Upload history cleared!");
  }
});

