import { BASE_URL } from "./url.js";

export async function getToken() {

    const response = await fetch(`${BASE_URL}/auth`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: "admin",
            password: "password123"
        })
    });

    const body = await response.json();

    console.log(body.token);

    return body.token;
}