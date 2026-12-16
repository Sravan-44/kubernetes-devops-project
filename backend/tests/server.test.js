const request = require("supertest");
const app = require("../server");

describe("Backend API Tests", () => {

    test("GET /health should return successful response", async () => {
        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("OK");
        expect(response.body.message).toBe("Backend is running successfully");
    });

    test("GET /api/message should return application message", async () => {
        const response = await request(app).get("/api/message");

        expect(response.statusCode).toBe(200);
        expect(response.body.technology).toBe("Node.js + Express");
    });

});
