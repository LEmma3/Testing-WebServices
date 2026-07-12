import { expect } from "chai";
import { BASE_URL } from "../setup/url.js";
import { createBooking } from "../setup/bookingHelper.js";
import { getToken } from "../setup/auth.js";


describe("Delete Booking", () => {

    it("Should delete booking", async () => {

        const bookingId = await createBooking();

        const token = await getToken();

        const response = await fetch(`${BASE_URL}/booking/${bookingId}`,
            {
                method: "DELETE",
                headers: {
                    "Cookie": `token=${token}`
                }
            }
        );

        const body = await response.text();

        console.log(body);

        expect(response.status).to.equal(201);

        expect(response.headers.get("content-type")).to.include("text/plain");

        expect(body).to.equal("Created");

    });

});