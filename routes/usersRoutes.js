import express from 'express';
import {
  getAllusers,
  getuserById,
  addNewUser,
  updateUser,
  deleteUser,
} from '../controllers/usersControllers.js';

export const router = express.Router();

router.route('/').get(getAllusers).post(addNewUser);
router.route('/:id').get(getuserById).patch(updateUser).delete(deleteUser);
