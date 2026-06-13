import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import router from './routes';

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api', router);

app.get('/', (req, res) => res.json({ ok: true, name: 'SIMS API' }));

export default app;
