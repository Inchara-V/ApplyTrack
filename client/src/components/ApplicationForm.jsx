import { useState } from 'react'
import { X } from 'lucide-react'

const statuses = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected']

function toDateInputValue(value) {
  if (!value) return new Date().toISOString().slice(0, 10)
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? new Date().toISOString().slice(0, 10)
    : date.toISOString().slice(0, 10)
}

function getErrorMessage(error) {
  return (
    error.response?.data?.message ||
    error.response?.data?.error ||
    error.message ||
    'Could not save this application. Please try again.'
  )
}

export default function ApplicationForm({ application, onSave, onClose }) {
  const [formData, setFormData] = useState(() => ({
    company: application?.company || '',
    role: application?.role || '',
    status: application?.status || 'Applied',
    appliedDate: toDateInputValue(application?.appliedDate),
    notes: application?.notes || '',
  }))
  const [validationError, setValidationError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [saving, setSaving] = useState(false)

  function updateField(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
    setValidationError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setValidationError('')
    setSubmitError('')

    const company = formData.company.trim()
    const role = formData.role.trim()
    if (!company || !role) {
      setValidationError('Company and role are required.')
      return
    }

    setSaving(true)
    try {
      await onSave({
        ...formData,
        company,
        role,
        appliedDate: formData.appliedDate
          ? new Date(`${formData.appliedDate}T00:00:00`).toISOString()
          : undefined,
      })
    } catch (error) {
      setSubmitError(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onClose()
      }}
    >
      <section
        className="application-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-form-title"
      >
        <div className="modal-header">
          <div>
            <p className="eyebrow">{application ? 'UPDATE YOUR TRACKER' : 'NEW OPPORTUNITY'}</p>
            <h2 id="application-form-title">
              {application ? 'Edit application' : 'Add application'}
            </h2>
            <p>Capture the details so you can focus on what comes next.</p>
          </div>
          <button
            type="button"
            className="icon-button modal-close"
            onClick={onClose}
            disabled={saving}
            aria-label="Close form"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <form className="application-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label className="form-field">
              <span>Company <span className="required-mark">*</span></span>
              <input
                name="company"
                value={formData.company}
                onChange={updateField}
                placeholder="e.g. Northstar Labs"
                autoFocus
                maxLength={120}
                aria-required="true"
              />
            </label>
            <label className="form-field">
              <span>Role <span className="required-mark">*</span></span>
              <input
                name="role"
                value={formData.role}
                onChange={updateField}
                placeholder="e.g. Product Designer"
                maxLength={120}
                aria-required="true"
              />
            </label>
            <label className="form-field">
              <span>Status</span>
              <select name="status" value={formData.status} onChange={updateField}>
                {statuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </label>
            <label className="form-field">
              <span>Applied date</span>
              <input
                type="date"
                name="appliedDate"
                value={formData.appliedDate}
                onChange={updateField}
              />
            </label>
            <label className="form-field form-field-wide">
              <span>Notes <span className="optional-label">Optional</span></span>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={updateField}
                placeholder="Add a reminder, contact, or next step..."
                rows="3"
                maxLength={1000}
              />
            </label>
          </div>

          {(validationError || submitError) && (
            <p className="form-error" role="alert">
              {validationError || submitError}
            </p>
          )}

          <div className="modal-actions">
            <button
              type="button"
              className="button button-secondary"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>
            <button type="submit" className="button button-primary" disabled={saving}>
              {saving ? 'Saving…' : application ? 'Save changes' : 'Add application'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
