const { Application, APPLICATION_STATUSES } = require('../models/Application');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/apiResponse');

const ALLOWED_FIELDS = [
  'company',
  'role',
  'status',
  'appliedDate',
  'location',
  'jobLink',
  'notes',
];

const pickAllowedFields = (source) => {
  const payload = {};
  for (const field of ALLOWED_FIELDS) {
    if (source[field] !== undefined) {
      payload[field] = source[field];
    }
  }
  return payload;
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * POST /api/applications
 */
const createApplication = asyncHandler(async (req, res) => {
  const payload = pickAllowedFields(req.body);
  const application = await Application.create(payload);

  return sendResponse(res, 201, {
    success: true,
    data: application,
    message: 'Application created successfully',
  });
});

/**
 * GET /api/applications
 * Supports ?status=, ?search= (company/role), and ?sort=
 */
const getApplications = asyncHandler(async (req, res) => {
  const { status, search, sort } = req.query;
  const filter = {};

  if (status) {
    filter.status = status;
  }

  if (search) {
    const pattern = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [{ company: pattern }, { role: pattern }];
  }

  const sortMap = {
    '-appliedDate': { appliedDate: -1, createdAt: -1 },
    appliedDate: { appliedDate: 1, createdAt: 1 },
    '-createdAt': { createdAt: -1 },
    createdAt: { createdAt: 1 },
    '-updatedAt': { updatedAt: -1 },
    updatedAt: { updatedAt: 1 },
    company: { company: 1, appliedDate: -1 },
    '-company': { company: -1, appliedDate: -1 },
    role: { role: 1, appliedDate: -1 },
    '-role': { role: -1, appliedDate: -1 },
    status: { status: 1, appliedDate: -1 },
    '-status': { status: -1, appliedDate: -1 },
  };

  const sortOrder = sortMap[sort] || sortMap['-appliedDate'];

  const applications = await Application.find(filter).sort(sortOrder);

  return sendResponse(res, 200, {
    success: true,
    data: applications,
    message: 'Applications retrieved successfully',
  });
});

/**
 * GET /api/applications/stats
 */
const getApplicationStats = asyncHandler(async (req, res) => {
  const grouped = await Application.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
      },
    },
  ]);

  const counts = APPLICATION_STATUSES.reduce((acc, status) => {
    acc[status] = 0;
    return acc;
  }, {});

  let total = 0;
  for (const entry of grouped) {
    if (Object.prototype.hasOwnProperty.call(counts, entry._id)) {
      counts[entry._id] = entry.count;
      total += entry.count;
    }
  }

  return sendResponse(res, 200, {
    success: true,
    data: {
      total,
      ...counts,
    },
    message: 'Application statistics retrieved successfully',
  });
});

/**
 * GET /api/applications/:id
 */
const getApplicationById = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id);

  if (!application) {
    throw new AppError('Application not found', 404);
  }

  return sendResponse(res, 200, {
    success: true,
    data: application,
    message: 'Application retrieved successfully',
  });
});

/**
 * PUT /api/applications/:id
 */
const updateApplication = asyncHandler(async (req, res) => {
  const payload = pickAllowedFields(req.body);

  const application = await Application.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });

  if (!application) {
    throw new AppError('Application not found', 404);
  }

  return sendResponse(res, 200, {
    success: true,
    data: application,
    message: 'Application updated successfully',
  });
});

/**
 * DELETE /api/applications/:id
 */
const deleteApplication = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndDelete(req.params.id);

  if (!application) {
    throw new AppError('Application not found', 404);
  }

  return sendResponse(res, 200, {
    success: true,
    data: application,
    message: 'Application deleted successfully',
  });
});

module.exports = {
  createApplication,
  getApplications,
  getApplicationStats,
  getApplicationById,
  updateApplication,
  deleteApplication,
};
