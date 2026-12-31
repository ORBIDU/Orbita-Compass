import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import authRoutes from './routes/authRoutes';
import profileRoutes from './routes/profileRoutes';
import compassRoutes from './routes/compassRoutes';
import ptnRoutes from './routes/ptnRoutes';
import bkRoutes from './routes/bkRoutes';
import actionPlanRoutes from './routes/actionPlanRoutes';
import feedbackRoutes from './routes/feedbackRoutes';
import adminRoutes from './routes/adminRoutes';
import studentStateRoutes from './routes/studentStateRoutes';
import { allowedOrigins, getAuth, GOOGLE_LOGIN_PATHS } from './config/auth';

import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swaggerConfig';

const app = express();
const PORT = process.env.PORT || 5000;

// Di belakang proxy (Vercel/Render): req.ip dibaca dari X-Forwarded-For untuk batas percobaan login.
app.set('trust proxy', 1);
// Sesi memakai cookie, jadi CORS hanya untuk alamat frontend yang dikenal (CORS_ORIGINS).
app.use(cors({ origin: allowedOrigins, credentials: true }));
// Login Google lewat handler Better Auth. Harus sebelum express.json (Better Auth membaca body sendiri).
// Hanya alamat Google yang dibuka; daftar/masuk email tetap lewat /api/v1/auth (validasi dan pesan sendiri).
app.all(GOOGLE_LOGIN_PATHS, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { handler } = await getAuth();
    await handler(req, res);
  } catch (error) {
    next(error);
  }
});

app.use(express.json({ limit: '10mb' }));

// OpenAPI Swagger UI Documentation Endpoint (dinonaktifkan di produksi kecuali ENABLE_SWAGGER=true)
const enableSwagger = process.env.NODE_ENV !== 'production' || process.env.ENABLE_SWAGGER === 'true';
if (enableSwagger) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'ORBIDU Compass Backend API',
    ...(enableSwagger ? { docs: '/api-docs' } : {}),
    timestamp: new Date().toISOString()
  });
});

// API Routes (v1)
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1', profileRoutes);
app.use('/api/v1/compass', compassRoutes);
app.use('/api/v1/ptn', ptnRoutes);
app.use('/api/v1/bk', bkRoutes);
app.use('/api/v1/action-plans', actionPlanRoutes);
app.use('/api/v1/feedback', feedbackRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/student-state', studentStateRoutes);

// Serve Frontend Static Files (for All-in-One Space / Production Deployment)
const frontendDist = process.env.FRONTEND_DIST || path.join(__dirname, '../../frontend/dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.get('*', (req: Request, res: Response, next: NextFunction) => {
    if (req.originalUrl.startsWith('/api') || req.originalUrl.startsWith('/api-docs') || req.originalUrl.startsWith('/health')) {
      return next();
    }
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

// 404 Handler for undefined API routes
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: `Rute API '${req.originalUrl}' tidak ditemukan` });
});

// Centralized Global Error Handler Middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled Server Error:', err);
  const statusCode = err.status || err.statusCode || 500;
  const isProd = process.env.NODE_ENV === 'production';
  const safeMessage =
    statusCode >= 500 && isProd
      ? 'Terjadi kesalahan internal pada server'
      : err.message || 'Terjadi kesalahan internal pada server';
  res.status(statusCode).json({
    error: safeMessage,
    timestamp: new Date().toISOString()
  });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 ORBIDU Compass Backend API running on http://localhost:${PORT}`);
  });
}

export default app;
