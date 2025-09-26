const express = require("express");
const router = express.Router();
const {
    getCart,
    addToCart,
    removeFromCart,
    clearCart,
} = require("../controllers/cart");

const { auth } = require("../middlewares/auth");

// Add product to cart
router.post("/", auth, addToCart);

// Get current user's cart
router.get("/", auth, getCart);

// Remove product from cart
router.delete("/:productId", auth, removeFromCart);

// Clear cart
router.delete("/", auth, clearCart);

module.exports = router;
