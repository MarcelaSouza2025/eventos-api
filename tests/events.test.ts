import request from "supertest";
import app from "../src/app";
import { adminToken, userToken } from "./auth.test";

let eventId: string;

describe("Eventos", () => {
  it("admin deve criar um evento", async () => {
    const res = await request(app)
      .post("/api/events")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        title: "Festa Teste",
        description: "Uma festa de teste",
        location: "Rua A",
        startsAt: "2025-10-01T20:00:00Z",
      });

    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
    eventId = res.body.id;
  });

  it("user deve listar eventos", async () => {
    const res = await request(app)
      .get("/api/events")
      .set("Authorization", `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("user deve visualizar um evento por ID", async () => {
    const res = await request(app)
      .get(`/api/events/${eventId}`)
      .set("Authorization", `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(eventId);
  });
});

export { eventId };
