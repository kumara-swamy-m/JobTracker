const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const applicationRoutes = require('./routes/applicationRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');
const sendResponse = require('./utils/apiResponse');

const app = express();

const corsOptions = {
  origin: process.env.CLIENT_URL || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '100kb' }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

app.get('/api/health', (req, res) => {
  return sendResponse(res, 200, {
    success: true,
    data: { status: 'ok' },
    message: 'Job Application Tracker API is running',
  });
});

app.use('/api/applications', applicationRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
