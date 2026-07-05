const express = require('express');
const router = express.Router();
const { getAllProducts, getProductById, createProduct } = require('../services/productsService');

router.get('/', (req, res) => {
  res.json(getAllProducts());
});

router.get('/:id', (req, res) => {
  const product = getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

router.post('/', (req, res) => {
  const product = createProduct(req.body);
  res.status(201).json(product);
});

module.exports = router;
