const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const ordersFile = path.join(__dirname, "..", "database", "orders.json");

// Отримати всі замовлення
router.get("/", (req, res) => {
    console.log("Отримано нове замовлення");
    console.log(req.body);

    const orders = JSON.parse(fs.readFileSync(ordersFile));

    res.json(orders);

});

// Створити замовлення
router.post("/", (req, res) => {

    const orders = JSON.parse(fs.readFileSync(ordersFile));

    const order = {

        id: Date.now(),

        customer: req.body.customer,

        phone: req.body.phone,

        address: req.body.address,

        products: req.body.products,

        total: req.body.total,

        date: new Date().toLocaleString("uk-UA")

    };

    orders.push(order);

    fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 4));

    res.json({
        success: true
    });

});

module.exports = router;