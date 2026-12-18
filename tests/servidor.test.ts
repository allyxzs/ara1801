import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";

test("health, demo and board endpoints", async () => {
  const srv = makeServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const addr = srv.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json() as any;
    assert.equal(health.agente, "ara1801");
    assert.equal(health.porta, 18010);
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json() as any;
    assert.equal(demo.lines.length, 5);
    const bad = await fetch(`http://127.0.0.1:${port}/api/board`, { method: "POST", body: "{}" });
    assert.equal(bad.status, 400);
  } finally {
    srv.close();
  }
});
