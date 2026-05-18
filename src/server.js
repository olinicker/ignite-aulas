import http from "http";

const users = [];

const server = http.createServer((req, res) => {
  const { method, url } = req;

  if (method === "GET" && url === "/users") {
    return res
      .setHeader("Content-type", "application/json")
      .end(JSON.stringify(users));
  }

  if (method === "POST" && url === "/users") {
    return res.end("criando os usuários");
    users.push({
      id: 1,
      name: "John Doe",
      email: "johndoe@example.com",
    });
  }
  console.log(method, url);
});

server.listen(3333);
