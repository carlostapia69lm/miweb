const express = require("express");
const { Pool } = require("pg");

const app = express();

const pool = new Pool({
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  port: Number(process.env.PGPORT),
});

app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.send(`Hora en PostgreSQL: ${result.rows[0].now}`);
  } catch (e) {
    console.error(e);
    res.status(500).send("Error en la base de datos de Carlos");
  }
});

app.listen(3000, () => {
  console.log("Servidor web escuchando en puerto 3000");
});

