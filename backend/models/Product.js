import mongoose from "mongoose";

const productSchema = mongoose.Schema({
    productname: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    imageurl: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});

const Product = mongoose.model("Product", productSchema);

export default Product;

    