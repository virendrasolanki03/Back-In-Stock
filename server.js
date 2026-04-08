const express = require("express");
const fs = require("fs-extra");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

const FILE = "./subscribers.json";

// ===== READ =====
const getSubscribers = async () => {
    try {
        return await fs.readJson(FILE);
    } catch {
        return [];
    }
};

// ===== WRITE =====
const saveSubscribers = async (data) => {
    await fs.writeJson(FILE, data, { spaces: 2 });
};

// ===== SUBSCRIBE =====
app.post("/subscribe", async (req, res) => {
    const { email, variantId } = req.body;

    if (!email || !variantId) {
        return res.status(400).json({ error: "Missing fields" });
    }

    let subscribers = await getSubscribers();

    const exists = subscribers.find(
        (s) => s.email === email && s.variantId == variantId
    );

    if (exists) {
        return res.json({ message: "Already subscribed" });
    }

    subscribers.push({ email, variantId });

    await saveSubscribers(subscribers);

    console.log("✅ Subscribed:", email, variantId);

    res.json({ success: true });
});

// ===== WEBHOOK =====
app.post("/webhook/inventory-update", async (req, res) => {
    try {
        const product = req.body;

        console.log("📦 Product Update Webhook");

        const subscribers = await getSubscribers();

        product.variants.forEach((variant) => {
            const {
                id,
                inventory_quantity
            } = variant;

            console.log("👉 Variant:", id, "Qty:", inventory_quantity);

            // ✅ simplified condition
            if (inventory_quantity > 0) {

                const matchedUsers = subscribers.filter(
                    (s) => s.variantId == id
                );

                console.log("Matched Users:", matchedUsers);

                matchedUsers.forEach((user) => {
                    console.log(`📧 Email sent to ${user.email}`);
                });
            }
        });

        res.sendStatus(200);
    } catch (err) {
        console.error("❌ Webhook error:", err);
        res.sendStatus(500);
    }
});
// ===== TEST =====
app.get("/", (req, res) => {
    res.send("Server running 🚀");
});

app.listen(PORT, () => {
    console.log(`🔥 Server running at http://localhost:${PORT}`);
});