const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    description: {
        type: String,
        default: ""
    },

    image: {
        type: String,
        default: ""
    },

    category: {
        type: String,
        default: "Одяг"
    },

    sizes: {
        type: [String],
        default: []
    },

    colors: {
        type: [String],
        default: []
    },

    stock: {
        type: Number,
        default: 0
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("Product", productSchema);