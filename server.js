const express = require("express");
const cors = require("cors");
const { MercadoPagoConfig, Preference } = require("mercadopago");

const app = express();
app.use(express.json());
app.use(cors());

// Se configura usando variables de entorno seguras para producción
const ACCESS_TOKEN = process.env.MP_ACCESS_TOKEN || "Pon tus datos aquí";

app.post("/create_preference", async (req, res) => {
    try {
        if (ACCESS_TOKEN === "Pon tus datos aquí") {
            return res.status(500).json({ error: "Falta configurar el ACCESS_TOKEN del servidor" });
        }

        const client = new MercadoPagoConfig({ accessToken: ACCESS_TOKEN });
        const preference = new Preference(client);

        const body = {
            items: req.body.items,
            payer: req.body.payer,
            back_urls: {
                success: "https://www.google.com", // Aquí pones tu web final cuando esté lista
                failure: "https://www.google.com",
                pending: "https://www.google.com",
            },
            auto_return: "approved",
        };

        const result = await preference.create({ body });
        res.json({ id: result.id });
    } catch (error) {
        console.error("Error Mercado Pago:", error);
        res.status(500).json({ error: "Error interno al crear el pago" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor de pagos activo en puerto ${PORT}`);
});