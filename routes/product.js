const express = require("express");
const router = express.Router();

const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
} = require("../controllers/product");

const multer = require("multer");
const storage = multer.memoryStorage();
const upload = multer({ storage });

const { auth, admin } = require("../middlewares/auth");

// ======================
// Public Routes
// ======================
router.get("/", getProducts);        // Get all products
router.get("/:id", getProductById);  // Get single product by ID

// ======================
// Admin Routes
// ======================
router.post("/", auth, admin, upload.single("image"), createProduct);
router.put("/:id", auth, admin, upload.single("image"), updateProduct);    // Update product
router.delete("/:id", auth, admin, deleteProduct); // Delete product

module.exports = router;
