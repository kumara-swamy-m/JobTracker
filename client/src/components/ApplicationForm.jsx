import { useEffect, useState } from 'react';

const STATUS_OPTIONS = ['Applied', 'Interview', 'Offer', 'Rejected'];
const MAX_NOTES_LENGTH = 500;

const getTodayDateInput = () => new Date().toISOString().split('T')[0];

const toDateInputValue = (dateValue) => {
  if (!dateValue) return getTodayDateInput();
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return getTodayDateInput();
  return parsed.toISOString().split('T')[0];
};

const isValidHttpUrl = (value) => {
  if (!value.trim()) return true;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

export default function ApplicationForm({
  isOpen,
  initialData,
  onClose,
  onSubmit,
  submitting,
}) {
  const isEditMode = Boolean(initialData?._id);

  const [formData, setFormData] = useState({
    company: '',
    role: '',
    status: 'Applied',
    appliedDate: getTodayDateInput(),
    location: '',
    jobLink: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    if (initialData) {
      setFormData({
        company: initialData.company || '',
        role: initialData.role || '',
        status: initialData.status || 'Applied',
        appliedDate: toDateInputValue(initialData.appliedDate),
        location: initialData.location || '',
        jobLink: initialData.jobLink || '',
        notes: initialData.notes || '',
      });
    } else {
      setFormData({
        company: '',
        role: '',
        status: 'Applied',
        appliedDate: getTodayDateInput(),
        location: '',
        jobLink: '',
        notes: '',
      });
    }
    setErrors({});
    setSubmitError('');
  }, [isOpen, initialData]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !submitting) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, submitting, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};

    if (!formData.company.trim()) {
      nextErrors.company = 'Company name is required.';
    } else if (formData.company.trim().length > 120) {
      nextErrors.company = 'Company name cannot exceed 120 characters.';
    }

    if (!formData.role.trim()) {
      nextErrors.role = 'Job role is required.';
    } else if (formData.role.trim().length > 120) {
      nextErrors.role = 'Job role cannot exceed 120 characters.';
    }

    if (!STATUS_OPTIONS.includes(formData.status)) {
      nextErrors.status = 'Please choose a valid application stage.';
    }

    if (formData.location.trim().length > 120) {
      nextErrors.location = 'Location cannot exceed 120 characters.';
    }

    if (!isValidHttpUrl(formData.jobLink)) {
      nextErrors.jobLink = 'Enter a valid URL starting with http:// or https://.';
    }

    if (formData.notes.length > MAX_NOTES_LENGTH) {
      nextErrors.notes = `Notes cannot exceed ${MAX_NOTES_LENGTH} characters.`;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    const payload = {
      company: formData.company.trim(),
      role: formData.role.trim(),
      status: formData.status,
      appliedDate: formData.appliedDate || getTodayDateInput(),
      location: formData.location.trim(),
      jobLink: formData.jobLink.trim(),
      notes: formData.notes.trim(),
    };

    try {
      await onSubmit(payload);
    } catch (error) {
      if (Array.isArray(error.fieldErrors) && error.fieldErrors.length > 0) {
        const serverFieldErrors = {};
        for (const item of error.fieldErrors) {
          if (item.field) {
            serverFieldErrors[item.field] = item.message;
          }
        }
        setErrors((prev) => ({ ...prev, ...serverFieldErrors }));
      }
      setSubmitError(error.message || 'Could not save application.');
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-form-title"
      onClick={() => {
        if (!submitting) onClose();
      }}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="application-form-title">
            {isEditMode ? 'Edit Application' : 'Add Job Application'}
          </h2>
          <button
            type="button"
            className="btn-icon"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="modal-form">
          {submitError && (
            <div className="form-alert" role="alert">
              {submitError}
            </div>
          )}

          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="company">
                Company <span className="required-star">*</span>
              </label>
              <input
                id="company"
                name="company"
                type="text"
                className={`input ${errors.company ? 'input-error' : ''}`}
                placeholder="e.g., Stripe"
                value={formData.company}
                onChange={handleChange}
                disabled={submitting}
                autoFocus
              />
              {errors.company && <p className="field-error">{errors.company}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="role">
                Role <span className="required-star">*</span>
              </label>
              <input
                id="role"
                name="role"
                type="text"
                className={`input ${errors.role ? 'input-error' : ''}`}
                placeholder="e.g., Full Stack Engineer"
                value={formData.role}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.role && <p className="field-error">{errors.role}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="status">Stage</label>
              <select
                id="status"
                name="status"
                className={`input ${errors.status ? 'input-error' : ''}`}
                value={formData.status}
                onChange={handleChange}
                disabled={submitting}
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.status && <p className="field-error">{errors.status}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="appliedDate">Applied Date</label>
              <input
                id="appliedDate"
                name="appliedDate"
                type="date"
                className="input"
                value={formData.appliedDate}
                onChange={handleChange}
                disabled={submitting}
              />
            </div>

            <div className="form-field">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                name="location"
                type="text"
                className={`input ${errors.location ? 'input-error' : ''}`}
                placeholder="e.g., Remote / Bengaluru"
                value={formData.location}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.location && <p className="field-error">{errors.location}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="jobLink">Job Posting URL</label>
              <input
                id="jobLink"
                name="jobLink"
                type="url"
                className={`input ${errors.jobLink ? 'input-error' : ''}`}
                placeholder="https://company.com/careers/role"
                value={formData.jobLink}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.jobLink && <p className="field-error">{errors.jobLink}</p>}
            </div>
          </div>

          <div className="form-field">
            <div className="label-row">
              <label htmlFor="notes">Notes</label>
              <span
                className={`char-counter ${
                  formData.notes.length > MAX_NOTES_LENGTH ? 'char-counter-over' : ''
                }`}
              >
                {formData.notes.length} / {MAX_NOTES_LENGTH}
              </span>
            </div>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              className={`input textarea ${errors.notes ? 'input-error' : ''}`}
              placeholder="Recruiter contact, interview dates, compensation notes, or follow-up reminders..."
              value={formData.notes}
              onChange={handleChange}
              disabled={submitting}
            />
            {errors.notes && <p className="field-error">{errors.notes}</p>}
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting
                ? 'Saving...'
                : isEditMode
                  ? 'Save Changes'
                  : 'Create Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
