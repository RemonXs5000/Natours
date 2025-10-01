import tourModel from '../models/toursModel.js';
import parseQuery from '../util/helpers.js';

// Controllers
export const getTours = async (req, res) => {
  try {
    // Reguler simple Filtering
    // const filters = req.query;
    // const excludedFields = ['page', 'sort', 'fields', 'limit'];
    // excludedFields.forEach((el) => delete filters[el]);

    // Advanced Filtering using operators
    const queryObj = parseQuery(req.query);

    let queryStr = JSON.stringify(queryObj);
    queryStr = JSON.parse(
      queryStr.replace(/\b(gt|gte|lt|lte)\b/g, (matched) => `$${matched}`)
    );

    const tours = await tourModel.find(queryStr);
    res.status(200).json({
      status: 'Success',
      length: tours.length,
      data: { tours },
    });
  } catch (err) {
    res.status(404).json({
      status: 'Failed',
      message: 'No Tours Found',
    });
  }
};

export const getTourByID = async (req, res) => {
  try {
    const { id } = req.params;
    const tour = await tourModel.findById(id);
    res.status(200).json({
      status: 'Success',
      data: { tour },
    });
  } catch (err) {
    res.status(404).json({
      status: 'Failed',
      message: 'No Tours Found',
    });
  }
};

export const addNewTour = (req, res) => {
  try {
    const data = req.body;
    const newtour = tourModel.insertOne(data);
    res.status(200).json({
      status: 'Success',
      data: { newtour },
    });
  } catch (err) {
    res.status(404).json({
      status: 'Failed',
      message: 'No Tours Found',
    });
  }
};

export const updateTour = (req, res) => {
  res.status(200).json({
    status: 'Success',
    message: 'Tour updated',
  });
};
