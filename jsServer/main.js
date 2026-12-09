import http from "http";

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain"); // 1. Tell the client what data type you're sending
  res.end("Hello, World!"); //
});

server.listen((3000, "127.0.0.1"));

import { multiply } from "./m,th.js";

console.log(multiply(10, 12));
