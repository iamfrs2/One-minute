import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { PrismaClient } from '@prisma/client';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

const app = express();
const prisma = new PrismaClient();
const port = Number(process.env.PORT ?? 4000);
const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret || jwtSecret.length < 32) {
  throw new Error('JWT_SECRET must be set and contain at least 32 characters.');
}

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN ?? 'http://localhost:4200' }));
app.use(express.json({ limit: '20kb' }));
app.use('/api/v1/auth/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-8', legacyHeaders: false }));

app.get('/api/v1/health', (_req, res) => res.json({ status: 'ok' }));

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128)
});

app.post('/api/v1/auth/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: 'Enter a valid email and password.' });

  try {
    const email = parsed.data.email.toLowerCase();
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.isActive || !(await argon2.verify(user.passwordHash, parsed.data.password))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    // This admin application currently accepts Super Admin accounts only.
    if (user.role !== 'SUPER_ADMIN') {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const accessToken = jwt.sign(
      { sub: user.id, role: user.role },
      jwtSecret,
      { expiresIn: '15m', issuer: 'one-minute-api', audience: 'one-minute-admin' }
    );

    return res.json({
      accessToken,
      user: { id: user.id, email: user.email, name: user.name, role: user.role.toLowerCase() }
    });
  } catch (error) {
    console.error('Login failed:', error);
    return res.status(500).json({ message: 'Unable to sign in right now.' });
  }
});

app.listen(port, () => console.log(`API listening on port ${port}`));

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});