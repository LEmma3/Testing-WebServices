import { expect } from "chai";
import { BASE_URL } from "../setup/url.js";
import { createBooking } from "../setup/bookingHelper.js";


describe("Get Booking", () => {

    it("Should get booking by id", async () => {

        const bookingId = await createBooking();


        const response = await fetch(`${BASE_URL}/booking/${bookingId}`,
            {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        const body = await response.json();

        expect(response.status).to.equal(200);

        expect(response.headers.get("content-type")).to.include("application/json");

        expect(body.firstname).to.equal("Daisy");

        expect(body.lastname).to.equal("White");

        expect(body.totalprice).to.equal(340);

    });

});