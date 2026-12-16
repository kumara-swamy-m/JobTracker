const AppError = require('../utils/AppError');
const sendResponse = require('../utils/apiResponse');

/**
 * Handles requests to undefined API routes.
 */
const notFoundHandler = (req, res, next) => {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
};

/**
 * Centralized error handler normalizing validation, ObjectId, not-found, and server errors.
 */
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  let data = err.data || null;

  // Invalid MongoDB ObjectId (Mongoose CastError)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path === '_id' ? 'application ID' : err.path}`;
    data = null;
  }

  // Mongoose schema validation error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    const errors = Object.values(err.errors).map((item) => ({
      field: item.path,
      message: item.message,
    }));
    message = errors.map((e) => e.message).join('; ');
    data = { errors };
  }

  // Malformed JSON request body
  if (err instanceof SyntaxError && err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Invalid JSON payload in request body';
    data = null;
  }

  // Duplicate key error
  if (err.code === 11000) {
    statusCode = 400;
    message = 'Duplicate field value entered';
    data = null;
  }

  if (statusCode >= 500) {
    console.error('[Server Error]', err);
    if (process.env.NODE_ENV === 'production') {
      message = 'Internal server error';
      data = null;
    }
  }

  return sendResponse(res, statusCode, {
    success: false,
    data,
    message,
  });
};

module.exports = {
  notFoundHandler,
  errorHandler,
};
