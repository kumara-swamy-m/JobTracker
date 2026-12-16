const { body, param, query, validationResult } = require('express-validator');
const { APPLICATION_STATUSES } = require('../models/Application');
const AppError = require('../utils/AppError');

const ALLOWED_SORT_FIELDS = [
  '-appliedDate',
  'appliedDate',
  '-createdAt',
  'createdAt',
  '-updatedAt',
  'updatedAt',
  'company',
  '-company',
  'role',
  '-role',
  'status',
  '-status',
];

/**
 * Shared body validation rules for creating and updating an application.
 */
const buildApplicationBodyRules = (isUpdate = false) => {
  const requiredTextRule = (field, label) => {
    const chain = body(field);
    if (isUpdate) {
      return chain
        .optional()
        .trim()
        .notEmpty()
        .withMessage(`${label} cannot be empty`)
        .isLength({ max: 120 })
        .withMessage(`${label} cannot exceed 120 characters`);
    }

    return chain
      .trim()
      .notEmpty()
      .withMessage(`${label} is required`)
      .isLength({ max: 120 })
      .withMessage(`${label} cannot exceed 120 characters`);
  };

  return [
    requiredTextRule('company', 'Company name'),
    requiredTextRule('role', 'Job role'),
    body('status')
      .optional()
      .isIn(APPLICATION_STATUSES)
      .withMessage(`Status must be one of: ${APPLICATION_STATUSES.join(', ')}`),
    body('appliedDate')
      .optional({ values: 'falsy' })
      .isISO8601()
      .withMessage('Applied date must be a valid date')
      .toDate(),
    body('location')
      .optional()
      .isString()
      .withMessage('Location must be a text value')
      .trim()
      .isLength({ max: 120 })
      .withMessage('Location cannot exceed 120 characters'),
    body('jobLink')
      .optional({ values: 'falsy' })
      .trim()
      .isURL({ protocols: ['http', 'https'], require_protocol: true })
      .withMessage('Job link must be a valid URL starting with http:// or https://'),
    body('notes')
      .optional()
      .isString()
      .withMessage('Notes must be a text value')
      .trim()
      .isLength({ max: 500 })
      .withMessage('Notes cannot exceed 500 characters'),
  ];
};

const createApplicationValidation = buildApplicationBodyRules(false);
const updateApplicationValidation = buildApplicationBodyRules(true);

const idParamValidation = [
  param('id').isMongoId().withMessage('Invalid application ID'),
];

const listQueryValidation = [
  query('status')
    .optional({ values: 'falsy' })
    .isIn(APPLICATION_STATUSES)
    .withMessage(`Status filter must be one of: ${APPLICATION_STATUSES.join(', ')}`),
  query('search')
    .optional({ values: 'falsy' })
    .trim()
    .isLength({ max: 100 })
    .withMessage('Search query cannot exceed 100 characters'),
  query('sort')
    .optional({ values: 'falsy' })
    .isIn(ALLOWED_SORT_FIELDS)
    .withMessage(`Sort must be one of: ${ALLOWED_SORT_FIELDS.join(', ')}`),
];

/**
 * Collects express-validator errors and forwards them to the centralized error handler.
 */
const handleValidationErrors = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return next();
  }

  const formattedErrors = result.array({ onlyFirstError: true }).map((err) => ({
    field: err.path,
    message: err.msg,
  }));

  const combinedMessage = formattedErrors.map((e) => e.message).join('; ');
  return next(new AppError(combinedMessage, 400, { errors: formattedErrors }));
};

module.exports = {
  ALLOWED_SORT_FIELDS,
  createApplicationValidation,
  updateApplicationValidation,
  idParamValidation,
  listQueryValidation,
  handleValidationErrors,
};
