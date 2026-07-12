import { expect } from "chai";
import { BASE_URL } from "../setup/url.js";


describe("Create Booking", () => {

    it("Should create a booking", async () => {

        const response = await fetch(`${BASE_URL}/booking`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                firstname: "Emma",
                lastname: "Cooper",
                totalprice: 150,
                depositpaid: true,
                bookingdates: {
                    checkin: "2026-07-15",
                    checkout: "2026-07-20"
                },
                additionalneeds: "Breakfast"
            })
        });

        const body = await response.json();

        console.log(body);

        expect(response.status).to.equal(200);

        expect(response.headers.get("content-type")).to.include("application/json");

        expect(body.booking.firstname).to.equal("Emma");

        expect(body.booking.bookingdates.checkin).to.be.equal("2026-07-15");

    });

});