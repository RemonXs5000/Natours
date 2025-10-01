import express from 'express';
import {
  updateTour,
  getTours,
  getTourByID,
  addNewTour,
} from '../controllers/toursControllers.js';

export const router = express.Router();

// Custom param MiddleWare that check the validity of passed Id value
// router.param('id', (req, res, next, value) => {
//   console.log(`Id:${value}`);
//   if (isNaN(value)) {
//     return res.status(404).json({
//       status: 'Failed',
//       message: 'Not a valid Id Enter a numbers',
//     });
//   }
//   const id = Number(value);
//   const tour = tours.find((tour) => tour.id === id);

//   if (!tour) {
//     return res.status(404).json({
//       status: 'Failed',
//       message: 'No Tour found',
//     });
//   }

//   req.tour = tour;
//   next();
// });

router.route('/').get(getTours).post(addNewTour);
router.route('/:id').get(getTourByID).patch(updateTour);
