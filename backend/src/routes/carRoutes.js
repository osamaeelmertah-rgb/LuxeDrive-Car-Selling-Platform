import express from 'express';
import { getCars, getCarById, createCar, updateCar, deleteCar } from '../controllers/carController.js';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.route('/').get(getCars);
router.route('/:id').get(getCarById);

// Protected Admin routes (require token)
router.route('/')
  .post(protect, upload.array('images', 10), createCar); // Max 10 images

router.route('/:id')
  .put(protect, upload.array('images', 10), updateCar)
  .delete(protect, deleteCar);

export default router;
