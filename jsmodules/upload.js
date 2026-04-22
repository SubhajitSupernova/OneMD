
const uploadBtn = document.getElementById('uploadBtn');
const fileInput = document.getElementById('fileInput');

uploadBtn.addEventListener('click', async () => {
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a file first!");
        return;
    }

    console.log("File selected:", file.name);

    
    alert(`File "${file.name}" is ready to be processed.`);
});


document.getElementById('logoutbtn').addEventListener('click', () => {
    window.location.href = '../index.html';
});