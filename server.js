const express = require("express");
const app = express();
const PORT = 3000;

// Middleware para entender JSON
app.use(express.json());

// Ruta base
app.get("/", (req, res) => {
  res.send("¡El servidor del Centro de Prensa está funcionando completamente!");
});

// CONEXIÓN DEL ROUTER DE GOLES
const golesRouter = require("./routes/goles");
app.use("/goles", golesRouter);

// CONEXIÓN DEL ROUTER DE TARJETAS
const tarjetasRouter = require("./routes/tarjetas");
app.use("/tarjetas", tarjetasRouter);

// Levantar servidor
app.listen(PORT, () => {
  console.log(`GoalAPI corriendo con éxito en http://localhost:${PORT}`);
});