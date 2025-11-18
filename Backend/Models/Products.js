const express = require('express');
const router = express.Router();
const products = require('../Models/Products');

// Inserting (Creating) Data
router.post("/insertproduct", async (req, res) => {
    const { ProductName, ProductPrice, ProductBarcode } = req.body;

    try {
        const exists = await products.findOne({ ProductBarcode });

        if (exists) {
            return res.status(422).json("Product already exists with this barcode.");
        }

        const addProduct = new products({ ProductName, ProductPrice, ProductBarcode });
        await addProduct.save();

        return res.status(201).json(addProduct);

    } catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Server error while inserting product." });
    }
});

// Getting All Products
router.get('/products', async (req, res) => {
    try {
        const getProducts = await products.find({});
        return res.status(200).json(getProducts);
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Server error while getting products." });
    }
});

// Getting Individual Product
router.get('/products/:id', async (req, res) => {
    try {
        const product = await products.findById(req.params.id);
        return res.status(200).json(product);
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Server error while getting product." });
    }
});

// Updating Product
router.put('/updateproduct/:id', async (req, res) => {
    const { ProductName, ProductPrice, ProductBarcode } = req.body;

    try {
        const updated = await products.findByIdAndUpdate(
            req.params.id,
            { ProductName, ProductPrice, ProductBarcode },
            { new: true }
        );

        return res.status(200).json(updated);
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Server error while updating product." });
    }
});

// Deleting Product
router.delete('/deleteproduct/:id', async (req, res) => {
    try {
        const deleted = await products.findByIdAndDelete(req.params.id);
        return res.status(200).json(deleted);
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Server error while deleting product." });
    }
});

module.exports = router;
