import express from "express";
import mysql from "mysql2";

const app = express();

app.get("/api/dbtest", (req, res) => {
  const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  connection.connect((err) => {
    if (err) {
      return res.json({ db_status: "error ❌", message: err.message });
    }
    connection.query("SELECT NOW()", (err, results) => {
      if (err) return res.json({ db_status: "error ❌", message: err.message });
      res.json({ db_status: "connected ✅", time: results[0]["NOW()"] });
      connection.end();
    });
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));

