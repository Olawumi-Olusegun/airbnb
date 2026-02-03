import express from 'express';
import pingRoutes from './ping.routes';
import hotelRoutes from './hotel.route';

const router = express.Router();

router.use("/ping", pingRoutes);
router.use("/hotels", hotelRoutes);

export default router;