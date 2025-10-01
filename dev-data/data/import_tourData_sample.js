import fs from 'fs';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

import tourModel from '../../models/toursModel.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const filePath = join(__dirname, 'tours-simple.json');

// read the Enviroment variables
dotenv.config({
  path: './config.env',
});

// connect to the remote DB
const dbConnectionString = process.env.DB_connection_string.replace(
  '<PASSWORD>',
  process.env.DB_PASSWORD
);

mongoose
  .connect(dbConnectionString)
  .then(() => console.log('Succussfully connected to DB'))
  .catch(() => console.log('Err connecting to the DB '));

// read Data
const tours = JSON.parse(fs.readFileSync(filePath, { encoding: 'utf-8' }));

// import Data to DB
const importData = async () => {
  try {
    await tourModel.create(tours);
    console.log('data Loaded Succusfully');
  } catch (err) {
    console.log(err);
  }
};

importData();
