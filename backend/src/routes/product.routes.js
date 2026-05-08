// src/routes/product.routes.js
const express = require("express");

const router = express.Router();

const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} = require("../controllers/product.controller");

const authMiddleware =
require("../middlewares/auth.middleware");

const rbacMiddleware =
require("../middlewares/rbac.middleware");

const abacMiddleware =
require("../middlewares/abac.middleware");


// CREATE PRODUCT
router.post(
    "/",
    authMiddleware,
    rbacMiddleware(
        "Admin",
        "Gerente",
        "Empleado"
    ),
    createProduct
);


// GET PRODUCTS
router.get(
    "/",
    authMiddleware,
    getProducts
);


// GET PRODUCT BY ID
router.get(
    "/:id",
    authMiddleware,
    getProductById
);


// UPDATE PRODUCT
router.put(
    "/:id",
    authMiddleware,
    abacMiddleware("update"),
    updateProduct
);


// DELETE PRODUCT
router.delete(
    "/:id",
    authMiddleware,
    abacMiddleware("delete"),
    deleteProduct
);


module.exports = router;