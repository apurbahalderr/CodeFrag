import "dotenv/config";
import dotenv from 'dotenv';
dotenv.config();
import express, { Request, Response } from 'express';
import cors from 'cors';
import connectDB from './db/connect';
import authRoutes from './routes/authRoutes';
import submissionRoutes from "./routes/submissionRoutes";
import problemRoutes from "./routes/problemRoutes";
const app = express();
const PORT = 5000;
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/problems', problemRoutes);
app.use('/api/submissions', submissionRoutes);

connectDB();


app.get('/', (req: Request, res: Response) => {
  res.send('CodeFrag backend is running');
});
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Backend is connected' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});