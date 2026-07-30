import express from 'express';
import * as authController from '../controllers/auth.Controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/register', authController.signup);
router.post('/signin', authController.login);
router.get('/me', protect, authController.getMe);

export default router;
