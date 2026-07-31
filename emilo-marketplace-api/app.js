import express from 'express';
import cors from 'cors';
import authRoutes from './src/routes/authRoutes.js';
import marketplaceSettingsRoutes from './src/routes/marketplaceSettingsRoutes.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/marketplace-settings', marketplaceSettingsRoutes);

export default app;
