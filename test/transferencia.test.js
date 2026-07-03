const request = require("supertest");
const { expect } = require("chai");
const { fazerLogin } = require("./helpers/auth");

describe("Transferencias", () => {
  describe("POST /transferencias", () => {
    it("Deve retornar sucesso com 201 quando valor da transferencia for igual ou maior que R$10,00", async () => {
      const respostaLogin = await fazerLogin();
      const token = respostaLogin.body.token;

      const resposta = await request("http://localhost:3000")
        .post("/transferencias")
        .set("Content-Type", "application/json")
        .set("Authorization", `Bearer ${token}`)
        .send({
          contaOrigem: 3,
          contaDestino: 2,
          valor: 100,
        });
      console.log(resposta.body);
      expect(resposta.status).to.equal(201);
      console.log(resposta.status, resposta.body);
    });
    const cenarioInvalido = [
      {
        descricao: "valor da transferencia abaixo de R$10,00",
        body: {
          contaOrigem: 2,
          contaDestino: 1,
          valor: 9,
        },
        status: 422,
        mensagem: "O valor da transferência deve ser maior ou igual a R$10,00.",
        enviarToken: true,
      },
      {
        descricao: "Token de autenticação não fornecido",
        body: {
          contaOrigem: 3,
          contaDestino: 2,
          valor: 100,
        },
        status: 401,
        mensagem: "Token de autenticação não fornecido.",
        enviarToken: false,
      },
      {
        descricao: "Transferência acima de R$10,00 e abaixo de R$4999,99",
        body: {
          contaOrigem: 3,
          contaDestino: 2,
          valor: 100,
        },
        status: 201,
        mensagem: "Transferência realizada com sucesso.",
        enviarToken: true,
      },
      {
        descricao: "Transferência acima de R$5000 sem token no body",
        body: {
          contaOrigem: 1,
          contaDestino: 2,
          valor: 6000,
        },
        status: 401,
        mensagem:
          "Autenticação necessária para transferências acima de R$5.000,00.",
        enviarToken: true,
      },
      {
        descricao: "Transferência acima de R$5000 com token no body",
        body: {
          contaOrigem: 1,
          contaDestino: 2,
          valor: 6000,
          token: "123456",
        },
        status: 201,
        mensagem: "Transferência realizada com sucesso.",
        enviarToken: true,
      },
    ];

    cenarioInvalido.forEach(
      ({ descricao, body, status, mensagem, enviarToken }) => {
        it(`Deve retornar ${status} quando ${descricao}`, async () => {
          // captuar o token caso a requisição precisar
          let requisicao = request("http://localhost:3000")
            .post("/transferencias")
            .set("Content-Type", "application/json");

          if (enviarToken) {
            const respostaLogin = await fazerLogin();
            const token = respostaLogin.body.token;
            requisicao = requisicao.set("Authorization", `Bearer ${token}`);
          }

          const resposta = await requisicao.send(body);
          console.log(resposta.status, resposta.body);
          expect(resposta.status).to.equal(status);

          if (mensagem) {
            expect(resposta.body.message || resposta.body.error).to.equal(
              mensagem,
            );
          }
        });
      },
    );
    it("deve retornar 200 quando usar metodo GET em /transferencias", async () => {
      const respostaLogin = await fazerLogin();
      const token = respostaLogin.body.token;

      const resposta = await request("http://localhost:3000")
        .get("/transferencias")
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).to.equal(200);
    });
  });
});
