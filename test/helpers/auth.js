const request = require("supertest");
// função para armazer o caminho da api os header que se repete
function fazerLogin(
  body = {
    username: "julio.lima",
    senha: "123456",
  },
) {
  return request("http://localhost:3000")
    .post("/login")
    .set("Content-Type", "application/json")
    .send(body);
}

module.exports = {
  fazerLogin,
};
