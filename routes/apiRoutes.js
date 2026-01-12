const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const productController = require('../controllers/productController');


router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/generate-key', authController.generateKey);


router.get('/stores', authController.getAllStores); 
router.get('/admin/products', authController.adminGetAllProducts);

router.get('/products', productController.getAllProducts); 
router.post('/products', productController.createProduct);  
router.put('/products', productController.updateProduct);   
router.delete('/products', productController.deleteProduct); 

module.exports = router;