import app from './app.js';
import mongoose from 'mongoose';

const dbConnectionString = process.env.DB_connection_string.replace(
  '<PASSWORD>',
  process.env.DB_PASSWORD
);

mongoose
  .connect(dbConnectionString)
  .then(() => console.log('Succussfully connected to DB'))
  .catch(() => console.log('Err connecting to the DB '));

const port = 3000;
// Server Initialization
app.listen(port, '127.0.0.1', () => {
  console.log('Server Up and running');
});
