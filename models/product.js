const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        image: {
            type: String,
            required: [true, "Image is required"],
        },
        name: {
            type: String,
            required: [true, "Product name is required"],
            trim: true,
        },
        price: {
            type: Number,
            required: [true, "Price is required"],
        },
        discount: {
            type: Number,
            default: 0, // in percentage
            min: 0,
            max: 100,
        },
        type: {
            type: String,
            enum: ["premium", "luxury", "exclusive"],
            required: [true, "Product type is required"],
        },
        discountedPrice: {
            type: Number,
        },
    },
    { timestamps: true }
);

// Auto-calculate discountedPrice before save
productSchema.pre("save", function (next) {
    if (this.discount && this.price) {
        this.discountedPrice = this.price - (this.price * this.discount) / 100;
    } else {
        this.discountedPrice = this.price;
    }
    next();
});

module.exports = mongoose.model("Product", productSchema);
