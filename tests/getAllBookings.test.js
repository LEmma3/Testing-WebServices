import { expect } from "chai";
import { BASE_URL } from "../setup/url.js";


describe("Get All Bookings", () => {

    it("Should return all booking ids", async () => {

        const response = await fetch(`${BASE_URL}/booking`,
            {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        const body = await response.json();

        console.log(body);

        expect(response.status).to.equal(200);

        expect(response.headers.get("content-type")).to.include("application/json");

        expect(body).to.be.an("array");

        expect(body.length).to.be.greaterThan(0);

        expect(body[0]).to.have.property("bookingid");

    });

});