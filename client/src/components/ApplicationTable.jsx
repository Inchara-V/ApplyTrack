import {
  Building2,
  CalendarDays,
  MoreHorizontal,
  Pencil,
  Search,
  Trash2,
} from 'lucide-react'

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

function statusClass(status = '') {
  return status.toLocaleLowerCase().replaceAll(' ', '-')
}

export default function ApplicationTable({
  applications,
  hasApplications,
  loading,
  onEdit,
  onDelete,
  onAdd,
}) {
  if (applications.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">
          {hasApplications ? <Search size={23} /> : <Building2 size={23} />}
        </span>
        <h3>{hasApplications ? 'No matching applications' : 'Your tracker starts here'}</h3>
        <p>
          {hasApplications
            ? 'Try another search or choose a different status filter.'
            : 'Add your first opportunity and keep every next step in one place.'}
        </p>
        {!hasApplications && (
          <button type="button" className="button button-primary" onClick={onAdd}>
            Add your first application
          </button>
        )}
      </div>
    )
  }

  return (
    <div className="table-scroll">
      <table className="applications-table">
        <thead>
          <tr>
            <th scope="col">Company</th>
            <th scope="col">Role</th>
            <th scope="col">Status</th>
            <th scope="col">Applied date</th>
            <th scope="col"><span className="visually-hidden">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {applications.map((application) => (
            <tr key={application._id || application.id}>
              <td>
                <div className="company-cell">
                  <span className="company-avatar">
                    {(application.company || '?').trim().charAt(0).toUpperCase()}
                  </span>
                  <span className="company-name">{application.company || 'Company'}</span>
                </div>
              </td>
              <td className="role-cell">{application.role || '—'}</td>
              <td>
                <span className={`status-badge ${statusClass(application.status)}`}>
                  <span className="status-dot" />
                  {application.status || 'Applied'}
                </span>
              </td>
              <td>
                <span className="date-cell">
                  <CalendarDays size={15} aria-hidden="true" />
                  {formatDate(application.appliedDate)}
                </span>
              </td>
              <td>
                <div className="row-actions">
                  <button
                    type="button"
                    className="icon-button"
                    onClick={() => onEdit(application)}
                    disabled={loading}
                    aria-label={`Edit ${application.company || 'application'}`}
                    title="Edit application"
                  >
                    <Pencil size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="icon-button delete-action"
                    onClick={() => onDelete(application)}
                    disabled={loading}
                    aria-label={`Delete ${application.company || 'application'}`}
                    title="Delete application"
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                  <MoreHorizontal size={17} className="row-more" aria-hidden="true" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {loading && <p className="table-sync-note">Updating applications…</p>}
    </div>
  )
}
