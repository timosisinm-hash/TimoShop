const express = require("express");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const router = express.Router();

const productsFile = path.join(__dirname, "..", "database", "products.json");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "..", "uploads"));
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

const uploadMultiple = upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
    { name: "image5", maxCount: 1 }
]);

// Отримати всі товари
router.get("/", (req, res) => {

    const products = JSON.parse(fs.readFileSync(productsFile));

    res.json(products);

});

// Додати товар
router.post("/", uploadMultiple, (req, res) => {
    console.log("BODY:", req.body);
    console.log(req.body);

    const products = JSON.parse(fs.readFileSync(productsFile));

    console.log(req.body);
    const product = {

        id: Date.now(),

        name: req.body.name,

        price: req.body.price,

        description: req.body.description,

        category: req.body.category,
        
        image1: req.files?.image1 ? "/uploads/" + req.files.image1[0].filename : "",
image2: req.files?.image2 ? "/uploads/" + req.files.image2[0].filename : "",
image3: req.files?.image3 ? "/uploads/" + req.files.image3[0].filename : "",
image4: req.files?.image4 ? "/uploads/" + req.files.image4[0].filename : "",
image5: req.files?.image5 ? "/uploads/" + req.files.image5[0].filename : "",

        shoulderLength: req.body.shoulderLength || "",

        shoulderWidth: req.body.shoulderWidth || "",

        bodyWidth: req.body.bodyWidth || "",

        sleeveLength: req.body.sleeveLength || "",

        pantsLength: req.body.pantsLength || "",

        hipsWidth: req.body.hipsWidth || "",

        legWidth: req.body.legWidth || "",

        insoleLength: req.body.insoleLength || ""

    };

    products.push(product);
    console.log(product);

    fs.writeFileSync(productsFile, JSON.stringify(products, null, 4));

    res.json({

        success: true,

        product

    });

});
// Оновити товар
router.put("/:id", uploadMultiple, (req, res) => {

    const id = Number(req.params.id);

    let products = JSON.parse(fs.readFileSync(productsFile));

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {

        return res.status(404).json({
            success: false,
            message: "Товар не знайдено"
        });

    }

    for (let i = 1; i <= 5; i++) {

    const field = "image" + i;

    if (req.files[field]) {

        if (products[index][field]) {

            const oldImage = path.join(__dirname, "..", products[index][field]);

            if (fs.existsSync(oldImage)) {
                fs.unlinkSync(oldImage);
            }

        }

        products[index][field] = "/uploads/" + req.files[field][0].filename;

    }

}

    products[index].name = req.body.name;
    products[index].price = req.body.price;
    products[index].description = req.body.description;
    products[index].category = req.body.category;

    products[index].shoulderLength = req.body.shoulderLength || "";
    products[index].shoulderWidth = req.body.shoulderWidth || "";
    products[index].bodyWidth = req.body.bodyWidth || "";
    products[index].sleeveLength = req.body.sleeveLength || "";

    products[index].pantsLength = req.body.pantsLength || "";
    products[index].hipsWidth = req.body.hipsWidth || "";
    products[index].legWidth = req.body.legWidth || "";

    products[index].insoleLength = req.body.insoleLength || "";

    fs.writeFileSync(productsFile, JSON.stringify(products, null, 4));

    res.json({
        success: true
    });

});
// Видалити товар
router.delete("/:id", (req, res) => {

    const id = Number(req.params.id);

    let products = JSON.parse(fs.readFileSync(productsFile));

    const product = products.find(p => p.id === id);

    if (!product) {

        return res.status(404).json({
            success: false,
            message: "Товар не знайдено"
        });

    }

    if (product.image) {

        const imagePath = path.join(__dirname, "..", product.image);

        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

    }

    products = products.filter(p => p.id !== id);

    fs.writeFileSync(productsFile, JSON.stringify(products, null, 4));

    res.json({
        success: true
    });

});

module.exports = router;