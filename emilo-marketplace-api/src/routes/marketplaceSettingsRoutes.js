import express from 'express';
import { getSettings, updateSettings } from '../controllers/marketplaceSettings.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getSettings)
  .put(updateSettings);

export default router;
