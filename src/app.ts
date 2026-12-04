import express, { type Request, type Response } from "express";

export const app = express();
const startedAt = new Date();

app.get("/", (_req: Request, res: Response) => {
  res.send(`<!DOCTYPE html>
<html lang="sq">
  <head>
    <meta charset="UTF-8" />
    <title>Projekti DevOps</title>
    <style>
      body { font-family: system-ui, sans-serif; max-width: 640px; margin: 4rem auto; padding: 0 1rem; }
      a { color: #2563eb; }
    </style>
  </head>
  <body>
    <h1>Mirë se vini në Projektin DevOps</h1>
    <p>Ky është një web aplikacion i thjeshtë i ndërtuar me Node.js, Express dhe TypeScript.</p>
    <p>Shiko statusin e aplikacionit te <a href="/health">/health</a>.</p>
  </body>
</html>`);
});

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "ok",
    uptimeSeconds: Math.round(process.uptime()),
    startedAt: startedAt.toISOString(),
    timestamp: new Date().toISOString(),
  });
});
