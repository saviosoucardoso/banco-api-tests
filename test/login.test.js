// describe nome e uma função
const request = require("supertest");
const { expect } = require("chai");

describe("Login", () => {
  describe("POST /login", () => {
    it("deve retornar  200 com token em string quando usar credencias validas", async () => {
      const response = await request("http://localhost:3000")
        .post("/login")
        .set("Content-Type", "application/json")
        .send({
          username: "julio.lima",
          senha: "123456",
        });
      // validando a resposta
      expect(response.status).to.equal(200);
      // buscando a resposta no corpo do swagger esse "resposta" apenas uma variavel qualquer criada em tempo de execução
      expect(response.body.token).to.be.a("string");
    });
  });
});
