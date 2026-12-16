const express = require('express');
const {
  createApplication,
  getApplications,
  getApplicationStats,
  getApplicationById,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');
const {
  createApplicationValidation,
  updateApplicationValidation,
  idParamValidation,
  listQueryValidation,
  handleValidationErrors,
} = require('../middleware/validateRequest');

const router = express.Router();

// Register /stats before /:id so "stats" is not treated as an ObjectId param
router.get('/stats', getApplicationStats);

router
  .route('/')
  .get(listQueryValidation, handleValidationErrors, getApplications)
  .post(createApplicationValidation, handleValidationErrors, createApplication);

router
  .route('/:id')
  .get(idParamValidation, handleValidationErrors, getApplicationById)
  .put(
    idParamValidation,
    updateApplicationValidation,
    handleValidationErrors,
    updateApplication
  )
  .delete(idParamValidation, handleValidationErrors, deleteApplication);

module.exports = router;
