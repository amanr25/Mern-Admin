import express from 'express';
import { getProducts, createProduct, deleteProduct } from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getProducts);
router.route('/').post(protect, admin, createProduct);
router.route('/:id').delete(protect, admin, deleteProduct);

export default router;