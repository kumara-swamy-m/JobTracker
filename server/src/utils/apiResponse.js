/**
 * Sends a standardized JSON response across all API endpoints.
 */
const sendResponse = (res, statusCode, { success = true, data = null, message = '' }) => {
  return res.status(statusCode).json({
    success,
    data,
    message,
  });
};

module.exports = sendResponse;
