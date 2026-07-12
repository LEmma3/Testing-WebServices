import { BASE_URL } from "../setup/url.js";


export async function createBooking() {

   const response = await fetch(`${BASE_URL}/booking`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                firstname: "Daisy",
                lastname: "White",
                totalprice: 340,
                depositpaid: true,
                bookingdates: {
                    checkin: "2026-07-19",
                    checkout: "2026-07-24"
                }
            })
        });

    const body = await response.json();

    return body.bookingid;
}