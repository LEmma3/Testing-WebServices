import { expect } from "chai";
import { BASE_URL } from "../setup/url.js";


describe("Get a specific booking", () => {

    it("Should return 404 when booking does not exist", async () => {

        const response = await fetch(`${BASE_URL}/booking/100000`,
            {
                method: "GET",
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        const body = await response.text();

        console.log(body);

        expect(response.status).to.equal(404);

        expect(response.headers.get("content-type")).to.include("text/plain");

        expect(body).to.equal("Not Found");

    });

});