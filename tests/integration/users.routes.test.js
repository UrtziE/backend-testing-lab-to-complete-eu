const request = require("supertest");
const app = require("../../src/app");

describe("Users routes", () => {
  test("GET /users returns 200", async () => {
      const res = await request(app).get("/users");
      expect(res.status).toBe(200);

  });
    // TODO: POST /users autentifikazio-bururik gabe, 401 itzultzen du

    test("POST /users returns 401", async () => {
        const res = await request(app)
            .post("/users")
            .send({ name: "Alice", email: "a@a.com" });
        expect(res.status).toBe(401);


    });
    // TODO: POST /users autentifikazio-buruakin, 201 itzultzen du eta sortutako erabiltzailea

    test("POST /users returns 201", async () => {
        const res = await request(app)
            .post("/users")
            .set("Authorization", "token")
            .send({ name: "Alice", email: "a@a.com" });
        expect(res.status).toBe(201);
        expect(res.body.name).toBe("Alice");
        expect(res.body.email).toBe("a@a.com");

    });


});
