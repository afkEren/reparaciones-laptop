const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

// servir archivos
app.use(express.static(path.join(__dirname, "public")));

// ruta principal
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
});