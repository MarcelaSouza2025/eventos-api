import request from "supertest";
import app from "../src/app"; // vamos criar `app.ts` separado do server.ts para testes

let adminToken: string;
let userToken: string;

describe("Auth", () => {
  it("deve registrar um admin", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Admin",
        email: "admin@test.com",
        password: "123456",
        role: "ADMIN",
      });

    expect(res.status).toBe(201);
    expect(res.body.role).toBe("ADMIN");
  });

  it("deve registrar um usuário comum", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "User",
        email: "user@test.com",
        password: "123456",
      });

    expect(res.status).toBe(201);
    expect(res.body.role).toBe("USER");
  });

  it("deve logar como admin", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "admin@test.com", password: "123456" });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();

    adminToken = res.body.token;
  });

  it("deve logar como user", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "user@test.com", password: "123456" });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();

    userToken = res.body.token;
  });
});

export { adminToken, userToken };
