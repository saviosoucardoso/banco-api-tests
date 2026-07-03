// describe nome e uma função
const request = require("supertest");
const { expect } = require("chai");
const { fazerLogin } = require("./helpers/auth");

describe("Login", () => {
  describe("POST /login", () => {
    it("deve retornar  200 com token em string quando usar credencias validas", async () => {
      const resposta = await fazerLogin({
        username: "julio.lima",
        senha: "123456",
      });
      console.log(resposta.body);

      expect(resposta.status).to.equal(200);
      expect(resposta.body.token).to.exist;
      expect(resposta.body.token).to.be.a("string");
    });

    //Aquis faz a verificação de qual cenario vai retornar o 400 a API não faz tratamento de mensaegem retornarnos mensagem gernerica então temos que retornar corforme a API.

    // boas praticas pra não precisar repitir varios it para validar
    const cenariosInvalidos = [
      {
        descricao: "username e senha ausentes",
        body: { username: "", senha: "" },
        status: 400,
        mensagem: "Usuário e senha são obrigatórios.",
      },
      {
        descricao: "username ausente",
        body: { senha: "123456" },
        status: 400,
        mensagem: "Usuário e senha são obrigatórios.",
      },
      {
        descricao: "senha ausente",
        body: { username: "julio.lima", senha: "" },
        status: 400,
        mensagem: "Usuário e senha são obrigatórios.",
      },
      {
        descricao: "credenciais invalidas",
        body: { username: "julio.lima", senha: "errada" },
        status: 401,
      },
      {
        descricao: "credenciais invalidas",
        body: { username: "julio.lima", senha: "errada" },
        status: 401,
      },
      {
        descricao: "credenciais invalidas",
        body: { username: "errada", senha: "123456" },
        status: 401,
      },
    ];
    // como a api não faz tratamento da mensagem e retornar somente generico não e possivel ser feito o tratamento aqui
    // forEach percorre o array de cenariosInvalidos
    cenariosInvalidos.forEach(({ descricao, body, status, mensagem }) => {
      it(`deve retornar ${status} quando ${descricao}`, async () => {
        const resposta = await fazerLogin(body);

        expect(resposta.status).to.equal(status);
        if (mensagem) {
          expect(resposta.body.error).to.equal(mensagem);
        }
      });
    });

    it("deve retornar 405 quando usar metodo GET em /login", async () => {
      const resposta = await request("http://localhost:3000").get("/login");

      expect(resposta.status).to.equal(405);
    });
  });
});
