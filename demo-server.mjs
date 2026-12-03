import http from "node:http";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("ready");
});

server.listen(3000, "127.0.0.1", () => {
  console.log("Server is listening on http://127.0.0.1:3000");
});
