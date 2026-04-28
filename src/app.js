const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(express.json());

const userRoutes = require('./routes/userRoutes');

app.use('/api/v1/users', userRoutes);

module.exports = app;