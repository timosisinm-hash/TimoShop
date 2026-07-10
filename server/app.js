const express = require("express");
const cors = require("cors");
const path = require("path");

const productRoutes = require("../routes/products");
const orderRoutes = require("../routes/orders");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Статичні файли
app.use(express.static(path.join(__dirname, "..")));
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

// API
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// Головна сторінка
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "index.html"));
});

// Адмін-панель
app.get("/admin", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "admin", "index.html"));
});

app.listen(PORT, () => {
    console.log(`🚀 Сервер працює: http://localhost:${PORT}`);
});