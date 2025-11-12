import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { enforce } from '../middleware/rbac.js';
import { createPurchase, createSale } from '../controllers/txController.js';

const router = Router();

router.post('/purchases', requireAuth, enforce('Purchases', 'create'), createPurchase);
router.post('/sales', requireAuth, enforce('Sales', 'create'), createSale);

export default router;

