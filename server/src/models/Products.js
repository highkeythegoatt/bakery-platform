
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({

    id: {
        type: Number,
        required: true,
        unique: true
    },
    image: {
        type: String
    },
    name: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    weight: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true,
        enum: ["Chocolate", "Classic", "Premium", "Special"]
    }

}, { timestamps: true });

const Products = mongoose.model("Products", productSchema);

export default Products;
