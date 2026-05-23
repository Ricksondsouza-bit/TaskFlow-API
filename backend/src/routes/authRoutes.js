import express from 'express';
import { getProfile, login, register } from '../controllers/authController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { loginValidator, registerValidator, validateRequest } from '../validators/authValidator.js';

const router = express.Router();

router.post('/register', registerValidator, validateRequest, register);
router.post('/login', loginValidator, validateRequest, login);
router.get('/me', authMiddleware, getProfile);

export default router;
