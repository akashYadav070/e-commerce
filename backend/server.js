import express, { json } from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';

const app = express();
const PORT = 5000;

// Connect MongoDB
connectDB();

// CORS Configuration
app.use(
  cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  })
);

// Parse JSON
app.use(json());

// Routes
app.use('/api/products', productRoutes);

// Test Route
app.get('/', (req, res) => {
  res.send('Backend is running successfully');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});