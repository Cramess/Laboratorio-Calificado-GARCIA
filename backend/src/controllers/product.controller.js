const Product = require("../models/product.model");


// CREATE PRODUCT
const createProduct = async (req, res) => {

    try {

        const product =
        await Product.create(req.body);

        res.status(201).json(product);

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// GET PRODUCTS
const getProducts = async (req, res) => {

    try {

        const products =
        await Product.findAll();

        res.json(products);

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// GET PRODUCT BY ID
const getProductById = async (req, res) => {

    try {

        const product =
        await Product.findByPk(req.params.id);

        if(!product){

            return res.status(404).json({
                message: "Producto no encontrado"
            });

        }

        res.json(product);

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// UPDATE PRODUCT
const updateProduct = async (req, res) => {

    try {

        const product =
        await Product.findByPk(req.params.id);

        if(!product){

            return res.status(404).json({
                message: "Producto no encontrado"
            });

        }

        await product.update(req.body);

        res.json({
            message: "Producto actualizado",
            product
        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


// DELETE PRODUCT
const deleteProduct = async (req, res) => {

    try {

        const product =
        await Product.findByPk(req.params.id);

        if(!product){

            return res.status(404).json({
                message: "Producto no encontrado"
            });

        }

        await product.destroy();

        res.json({
            message: "Producto eliminado"
        });

    } catch(error){

        res.status(500).json({
            message: error.message
        });

    }
};


module.exports = {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
};