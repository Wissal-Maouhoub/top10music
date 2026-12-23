const express = require("express");

const app = express();

app.use(express.static("public"));

// Importation du Controller
const { afficherTop10 } = require("./controllers/musicController");

// Route
app.get("/api/top10", afficherTop10);

app.listen(3000, () =>
  console.log("Serveur lancé sur http://localhost:3000")
);