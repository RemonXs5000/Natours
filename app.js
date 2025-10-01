import express from 'express';
import morgan from 'morgan';
import dotenv from 'dotenv';

import { router as toursRouter } from './routes/toursRoutes.js';
import { router as usersRouter } from './routes/usersRoutes.js';
// import { fileURLToPath } from 'url';
// import { dirname } from 'path';

// // 👇 this gives you the file path of the current module
// const __filename = fileURLToPath(import.meta.url);

// // 👇 this gives you the directory path
// const __dirname = dirname(__filename);

dotenv.config({
  path: './config.env',
});

const app = express();

// Middlewares
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use(express.json());

// app.use(express.static(`${__dirname}/public`));

// Routes
app.use('/api/v1/tours', toursRouter);
app.use('/api/v1/users', usersRouter);

export default app;
