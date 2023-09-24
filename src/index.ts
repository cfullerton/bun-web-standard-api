import { Hono } from "hono";

const app = new Hono();

app.get("/", (context) => {
  return context.json({
    message: "Hello from Bun",
    runtime: Bun.version,
  });
});

app.get("/health", (context) => context.json({ status: "ok" }));

export default {
  port: 3000,
  fetch: app.fetch,
};
