require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const pool = require("./config/database");
const path = require("path");
const authRoutes = require("./routes/auth");

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.WEB_ORIGIN
}));

app.use(express.json());
app.use(express.static(path.join(__dirname, "..")));
app.get("/api/health", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        res.json({
            estado: "correcto",
            mensaje: "API conectada con PostgreSQL de Spectra Innova."
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            estado: "error",
            mensaje: "No se pudo conectar con PostgreSQL."
        });
    }
});

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Spectra Innova API funcionando en puerto ${PORT}`);
});