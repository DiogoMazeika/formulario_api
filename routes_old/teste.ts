import { Router } from 'express';
const router = Router();

import { teste } from '../controllers/teste.controller.ts';

// Rota GET para '/teste'
router.get('/aqui', teste);

export default router;
