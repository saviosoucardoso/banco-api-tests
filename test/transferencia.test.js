const request = require("supertest");
const { expect } = require("chai");

describe("Transferencia", () => {
  describe("POST /transferencias", () => {
    it("Deve retornar sucesso com 201 quando valor da transferencia for igual ou acima de R$10,00", async () => {
      const resposta = await request("http://localhost:3000")
        .post("/transferencias")
        .set("Content-Type", "application/json")
        .send({
          contaOrigem: 1,
          contaDestino: 2,
          valor: 100.0,
          token: "",
        });
    });
  });
  it("Deve retornar falha com 422 quando valor da transferencia for abaixo de R$10,00", async () => {});
});
