import mongoose, { Schema } from 'mongoose';

const tourSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Tour must have a name'],
      trim: true,
      unique: true,
    },
    duration: {
      type: Number,
      required: [true, 'Tour must have a duration'],
    },
    maxGroupSize: {
      type: Number,
      required: [true, 'Tour must have a max group size'],
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'difficult', 'extreme'],
      default: 'easy',
    },
    ratingsAverage: {
      type: Number,
      default: 4.5,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating must be at most 5'],
    },
    ratingsQuantity: {
      type: Number,
      default: 0,
    },
    price: {
      type: Number,
      required: [true, 'Tour must have a price'],
    },
    discount: {
      type: Number,
      min: 0,
      max: 100,
    },
    summary: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      required: [true, 'Tour must have a description'],
    },
    imageCover: {
      type: String,
      required: [true, 'Tour must have a cover image'],
    },
    images: [String],
    startDates: [Date],
  },
  { timestamps: true }
);

const tourModel = mongoose.model('Tour', tourSchema);

export default tourModel;
