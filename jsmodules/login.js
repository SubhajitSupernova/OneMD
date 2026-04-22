import apiEndPoints from "../config/config.js";


export async function loginuser(username,password){
    try {
        const response  = await fetch(apiEndPoints.login,{
            method: 'POST',
            headers: {'content-type':'application/json'},
            body: JSON.stringify({username,password})
        })
        const data = await response.json();
        if(response.ok){
            localStorage.setItem('onemed_auth_token', data.token);
        }
        return { status: response.status, data };
        console.log("Login response:", data.token);
    } catch (error) {
        throw error;
    }
}