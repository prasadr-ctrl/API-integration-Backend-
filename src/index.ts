import express from 'express';
import cors from 'cors';
import connectDB from './config/db.config';
import productRoutes from './routes/product.route';
import userRoutes from './routes/user.route';

const app = express();
app.use(cors({
  origin: 'http://localhost:5173'
}));
app.use(express.json());

console.log('Setting up routes...');
app.use("/api/products", productRoutes);
app.use("/api/product", productRoutes);
app.use("/api/users", userRoutes);
console.log('Routes setup complete');

connectDB();

app.listen(3000, () => {
  console.log("Server running on port 3000");
});