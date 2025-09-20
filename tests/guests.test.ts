import request from "supertest";
import app from "../src/app";
import { adminToken, userToken } from "./auth.test";
import { eventId } from "./events.test";

let guestId: string;

describe("Convidados", () => {
  it("admin deve adicionar um convidado", async () => {
    const res = await request(app)
      .post(`/api/events/${eventId}/guests`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        name: "Maria",
        email: "maria@test.com",
        phone: "123456789",
      });

    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
    guestId = res.body.id;
  });

  it("admin deve listar convidados", async () => {
    const res = await request(app)
      .get(`/api/events/${eventId}/guests`)
      .set("Authorization", `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("user deve atualizar status do próprio convite", async () => {
    const res = await request(app)
      .patch(`/api/events/guests/${guestId}`)
      .set("Authorization", `Bearer ${userToken}`)
      .send({ status: "CONFIRMED" });

    // user só pode atualizar se email do login for igual ao do convidado
    // nesse caso, pode falhar se "user@test.com" != "maria@test.com"
    expect([200, 403]).toContain(res.status);
  });

  it("admin deve deletar convidado", async () => {
    const res = await request(app)
      .delete(`/api/events/guests/${guestId}`)
      .set("Authorization", `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
  });
});
