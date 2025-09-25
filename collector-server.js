// index.js
const express = require("express");

const app = express();
const port = 4318;

// Add middleware to parse different content types
app.use(express.json({ type: 'application/json' }));

// post trace OTLP
app.post("/v1/traces", (req, res) => {
  console.log("Content-Type:", req.headers['content-type']);
  console.log("Request body type:", typeof req.body);
  console.log("Request body length:", req.body ? req.body.length : 'undefined');
  console.log("Recebendo traces:", JSON.stringify(req.body, null, 2));
  res.sendStatus(202);
});

// post metrics OTLP
app.post("/v1/metrics", (req, res) => {
  console.log("Content-Type:", req.headers['content-type']);
  console.log("Request body type:", typeof req.body);
  console.log("Request body length:", req.body ? req.body.length : 'undefined');
  console.log("Recebendo métricas:", JSON.stringify(req.body, null, 2));
  res.sendStatus(202);
});

// Colete métricas padrão (CPU, memória, etc.)
app.listen(port, () => {
  console.log(`Collector rodando em http://localhost:${port}`);
});
