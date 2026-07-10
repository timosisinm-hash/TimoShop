const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/timoshop");

        console.log("✅ База даних MongoDB підключена");
    } catch (error) {
        console.error("❌ Помилка підключення до MongoDB");
        console.error(error);
    }
}

module.exports = connectDB;