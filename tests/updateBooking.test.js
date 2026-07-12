import { expect } from "chai";
import { BASE_URL } from "../setup/url.js";
import { createBooking } from "../setup/bookingHelper.js";
import { getToken } from "../setup/auth.js";

describe("Update Booking", () => {

    it("Should update booking", async () => {

        const bookingId = await createBooking();

        const token = await getToken();

        const response = await fetch(`${BASE_URL}/booking/${bookingId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Cookie": `token=${token}`
                },
                body: JSON.stringify({
                    firstname: "John",
                    lastname: "Smith",
                    totalprice: 500,
                    depositpaid: false,
                    bookingdates: {
                        checkin: "2026-08-01",
                        checkout: "2026-08-10"
                    },
                    additionalneeds: "Dinner"
                })
            }
        );

        const body = await response.json();

        expect(response.status).to.equal(200);

        expect(response.headers.get("content-type")).to.include("application/json");

        expect(body.firstname).to.equal("John");

        expect(body.lastname).to.equal("Smith");

    });

});