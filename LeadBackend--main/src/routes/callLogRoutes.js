// backend/src/routes/callLogRoutes.js
import { Router } from 'express';
import * as CallLogController from '../controllers/callLog.controller.js';
// import { authenticateToken } from '../middleware/auth.middleware.js'; // Uncomment if you have auth middleware

const router = Router();

// router.post('/', authenticateToken, CallLogController.createCallLog); // Example with auth
router.post('/', CallLogController.createCallLog); // Create a new call log
// router.get('/', authenticateToken, CallLogController.getAllCallLogs); // Example with auth
router.get('/', CallLogController.getAllCallLogs); // Get all call logs

export default router;