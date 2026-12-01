import { Router } from "express";
import { availabilityRouter } from "../modules/availability/availability.route.ts";
import { trainRouter } from "../modules/train/train.routes.ts";
import { paymentRouter } from "../modules/payment/payment.route.ts";


const router = Router();
router.use('/availability', availabilityRouter);
router.use('/payments', paymentRouter);
router.use('/trains', trainRouter);

export default router;