import { Router } from "express";
const productRoutes = require('./product.route');
import userRoutes from './user.route';

const router = Router();

router.use("/product", productRoutes);
router.use("/users", userRoutes);

export default router;