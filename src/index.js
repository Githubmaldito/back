// src/index.js
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import metaRoutes from './routes/metaRoutes.js';
import { connectDB } from './db/db.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/metas', metaRoutes);

app.listen(PORT, () => {
  console.log(`Rodando na porta ${PORT}`)
  connectDB();
});