import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { enforce } from '../middleware/rbac.js';
import { stats } from '../controllers/reportsController.js';

const router = Router();
router.get('/reports/stats', requireAuth, enforce('Reports', 'read'), stats);
export default router;

