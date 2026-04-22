import apiEndPoints from "../config/config.js";


export async function loginuser(username,password){
    try {
        const response  = await fetch(apiEndPoints.login,{
            method: 'POST',
            headers: {'content-type':'application/json'},
            body: JSON.stringify({username,password})
        })
        const data = await response.json();
        return { status: response.status, data };
        console.log("Login response:", data.token);
    } catch (error) {
        throw error;
    }
}