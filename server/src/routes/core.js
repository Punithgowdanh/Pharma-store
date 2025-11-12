import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { enforce } from '../middleware/rbac.js';
import { Company, MedicalStore, Worker, Medicine } from '../models/index.js';
import { buildCrudController } from '../utils/crudFactory.js';

const router = Router();

// Medicines
(() => {
  const ctrl = buildCrudController(Medicine);
  router.post('/medicines', requireAuth, enforce('Medicines', 'create'), ctrl.create);
  router.get('/medicines', requireAuth, enforce('Medicines', 'read'), ctrl.list);
  router.get('/medicines/:id', requireAuth, enforce('Medicines', 'read'), ctrl.get);
  router.put('/medicines/:id', requireAuth, enforce('Medicines', 'update'), ctrl.update);
  router.delete('/medicines/:id', requireAuth, enforce('Medicines', 'delete'), ctrl.remove);
})();

// Companies (CRUD)
(() => {
  const ctrl = buildCrudController(Company);
  router.post('/companies', requireAuth, enforce('Companies', 'crud'), ctrl.create);
  router.get('/companies', requireAuth, enforce('Companies', 'crud'), ctrl.list);
  router.get('/companies/:id', requireAuth, enforce('Companies', 'crud'), ctrl.get);
  router.put('/companies/:id', requireAuth, enforce('Companies', 'crud'), ctrl.update);
  router.delete('/companies/:id', requireAuth, enforce('Companies', 'crud'), ctrl.remove);
})();

// Medical Stores (CRUD)
(() => {
  const ctrl = buildCrudController(MedicalStore);
  router.post('/stores', requireAuth, enforce('MedicalStores', 'crud'), ctrl.create);
  router.get('/stores', requireAuth, enforce('MedicalStores', 'crud'), ctrl.list);
  router.get('/stores/:id', requireAuth, enforce('MedicalStores', 'crud'), ctrl.get);
  router.put('/stores/:id', requireAuth, enforce('MedicalStores', 'crud'), ctrl.update);
  router.delete('/stores/:id', requireAuth, enforce('MedicalStores', 'crud'), ctrl.remove);
})();

// Workers (CRUD admin only)
(() => {
  const ctrl = buildCrudController(Worker);
  router.post('/workers', requireAuth, enforce('Workers', 'crud'), ctrl.create);
  router.get('/workers', requireAuth, enforce('Workers', 'crud'), ctrl.list);
  router.get('/workers/:id', requireAuth, enforce('Workers', 'crud'), ctrl.get);
  router.put('/workers/:id', requireAuth, enforce('Workers', 'crud'), ctrl.update);
  router.delete('/workers/:id', requireAuth, enforce('Workers', 'crud'), ctrl.remove);
})();

export default router;

