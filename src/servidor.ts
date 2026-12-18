import { createServer } from "node:http";
import { buildBoard, demoRequest, type BoardRequest } from "./core.ts";
import { pageHTML } from "./pagina.ts";

export const PORT = 18010;

export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, type: string, body: string) => {
      res.writeHead(code, { "Content-Type": type });
      res.end(body);
    };
    if (req.url === "/" && req.method === "GET") return send(200, "text/html; charset=utf-8", pageHTML);
    if (req.url === "/api/health") return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1801", porta: PORT }));
    if (req.url === "/api/demo") return send(200, "application/json", JSON.stringify(buildBoard(demoRequest())));
    if (req.url === "/api/board") {
      if (req.method !== "POST") return send(405, "application/json", JSON.stringify({ error: "POST only" }));
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try {
          const parsed = JSON.parse(body) as BoardRequest;
          send(200, "application/json", JSON.stringify(buildBoard(parsed)));
        } catch (e) {
          send(400, "application/json", JSON.stringify({ error: String(e instanceof Error ? e.message : e) }));
        }
      });
      return;
    }
    send(404, "application/json", JSON.stringify({ error: "not found" }));
  });
}

export function serve(): void {
  makeServer().listen(PORT, "127.0.0.1", () => {
    console.log("ARA 1801 Bus Stop Departure Board at http://127.0.0.1:" + PORT);
  });
}
