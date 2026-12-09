// Intentionally vulnerable demo file. DO NOT use in real code.
const express = require("express");
const fs = require("fs");
const crypto = require("crypto");
const { exec } = require("child_process");
const app = express();

const dbPassword = "SuperSecret123!";            // hardcoded secret
const awsKey = "AKIAIOSFODNN7EXAMPLE";            // known key format

app.get("/user", (req, res) => {
  db.query(`SELECT * FROM users WHERE id = ${req.query.id}`); // SQL injection
});

app.get("/search", (req, res) => {
  db.query("SELECT * FROM items WHERE name = '" + req.query.q + "'"); // SQL injection
});

app.get("/greet", (req, res) => {
  document.getElementById("out").innerHTML = req.query.name;  // XSS
});

app.get("/run", (req, res) => {
  eval(req.query.code);                                       // code injection
  exec(`ping ${req.query.host}`);                             // command injection
});

app.get("/file", (req, res) => {
  fs.readFile("./uploads/" + req.query.name, () => {});       // path traversal
});

const hash = crypto.createHash("md5").update("x").digest("hex"); // weak hash
const agent = { rejectUnauthorized: false };                      // TLS off
