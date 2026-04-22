import { loginuser } from "../jsmodules/login.js";
import apiEndPoints from "../config/config.js";
const loginForm = document.querySelector(".login");

loginForm.addEventListener("submit",async (event) => {
  event.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const submitButton = document.getElementById("submitbtn");
  submitButton.disabled = true;
  try {
    const {status,data}  = await loginuser(username,password);
    if(status === 200){
        window.location.href = apiEndPoints.dashboardpage; 
    }else{
        alert("Login failed. Please check your credentials.");
    }
    }catch (error) {
        console.error("Error during login:", error);
        alert("An error occurred during login. Please try again later.");
    }
  finally{
    submitButton.disabled = false;
    submitButton.value = "Login";
  }
});