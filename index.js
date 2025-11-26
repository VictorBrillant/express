import express from 'express';
import path from 'path';
import cors from "cors";
import { fileURLToPath } from 'url';
import { testConnection } from './database/connection.js';
import { Itemsrouter } from './routes/items.route.js'
import { uploadRouter } from './routes/upload.route.js';

const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.join(__dirname, 'uploads');

testConnection();

app.use(express.json());

app.use(cors());
app.use('/uploads', express.static(uploadsDir));

app.use('/api', Itemsrouter);
app.use('/api', uploadRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});