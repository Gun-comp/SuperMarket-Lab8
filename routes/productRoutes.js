const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.getAllProducts);
router.get('/add', productController.getAddPage);
router.post('/add', productController.upload.single('image'), productController.createProduct);
router.get('/edit/:id', productController.getEditPage);
router.post('/edit/:id', productController.upload.single('image'), productController.updateProduct);
router.get('/delete/:id', productController.deleteProduct);

module.exports = router;