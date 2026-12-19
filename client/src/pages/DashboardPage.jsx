import { useMemo, useState } from 'react'
import { Plus, RefreshCw } from 'lucide-react'
import useApplications from '../hooks/useApplications'
import ApplicationFilters from '../components/ApplicationFilters'
import ApplicationForm from '../components/ApplicationForm'
import ApplicationTable from '../components/ApplicationTable'
import Sidebar from '../components/Sidebar'
import StatsCards from '../components/StatsCards'

function getApplicationId(application) {
  return application._id || application.id
}

function getErrorMessage(error) {
  return (
    error.response?.data?.message ||
    error.response?.data?.error ||
    error.message ||
    'Something went wrong. Please try again.'
  )
}

export default function DashboardPage() {
  const {
    applications,
    loading,
    error,
    refreshApplications,
    addApplication,
    updateApplication,
    deleteApplication,
  } = useApplications()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All statuses')
  const [editingApplication, setEditingApplication] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [actionError, setActionError] = useState('')

  const filteredApplications = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()

    return applications.filter((application) => {
      const matchesSearch =
        !query ||
        `${application.company || ''} ${application.role || ''}`
          .toLocaleLowerCase()
          .includes(query)
      const matchesStatus =
        status === 'All statuses' || application.status === status

      return matchesSearch && matchesStatus
    })
  }, [applications, search, status])

  const stats = useMemo(
    () => ({
      total: applications.length,
      interviews: applications.filter(
        (application) => application.status === 'Interview',
      ).length,
      offers: applications.filter(
        (application) => application.status === 'Offer',
      ).length,
      inProgress: applications.filter((application) =>
        ['Applied', 'Assessment', 'Interview'].includes(application.status),
      ).length,
    }),
    [applications],
  )

  function openCreateForm() {
    setEditingApplication(null)
    setIsFormOpen(true)
  }

  function openEditForm(application) {
    setEditingApplication(application)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingApplication(null)
  }

  async function handleSave(applicationData) {
    if (editingApplication) {
      await updateApplication(getApplicationId(editingApplication), applicationData)
    } else {
      await addApplication(applicationData)
    }

    closeForm()
  }

  async function handleDelete(application) {
    const company = application.company || 'this application'
    const confirmed = window.confirm(
      `Delete the application for ${company}? This action cannot be undone.`,
    )

    if (!confirmed) return

    setActionError('')

    try {
      await deleteApplication(getApplicationId(application))
    } catch (deleteError) {
      setActionError(getErrorMessage(deleteError))
    }
  }

  return (
    <div className="dashboard-shell">
      <Sidebar />
      <main className="dashboard-main" id="dashboard">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>Overview</strong>
          </div>
          <div className="profile-chip" aria-label="Your profile">
            <span className="profile-avatar">A</span>
            <span className="profile-name">My workspace</span>
          </div>
        </header>

        <div className="page-content">
          <section className="page-heading" aria-labelledby="page-title">
            <div>
              <p className="eyebrow">YOUR JOB SEARCH, ORGANIZED</p>
              <h1 id="page-title">Application overview</h1>
              <p className="page-description">
                Keep every opportunity moving forward.
              </p>
            </div>
            <button className="button button-primary" onClick={openCreateForm}>
              <Plus size={18} aria-hidden="true" />
              <span>Add application</span>
            </button>
          </section>

          <StatsCards stats={stats} />

          <section className="applications-section" id="applications">
            <div className="section-heading">
              <div>
                <h2>Applications</h2>
                <p>Track and manage your recent opportunities.</p>
              </div>
              <button
                type="button"
                className="button button-secondary refresh-button"
                onClick={() => refreshApplications().catch(() => {})}
                disabled={loading}
                aria-label="Refresh applications"
              >
                <RefreshCw
                  size={16}
                  aria-hidden="true"
                  className={loading ? 'spinning' : ''}
                />
                <span>Refresh</span>
              </button>
            </div>

            <ApplicationFilters
              search={search}
              status={status}
              onSearchChange={setSearch}
              onStatusChange={setStatus}
            />

            {(error || actionError) && (
              <div className="alert alert-error" role="alert">
                <span>{actionError || error}</span>
                <button
                  type="button"
                  className="alert-action"
                  onClick={() => refreshApplications().catch(() => {})}
                  disabled={loading}
                >
                  Try again
                </button>
              </div>
            )}

            {loading && applications.length === 0 ? (
              <div className="loading-state" role="status">
                <span className="loading-spinner" />
                <span>Loading your applications…</span>
              </div>
            ) : (
              <ApplicationTable
                applications={filteredApplications}
                hasApplications={applications.length > 0}
                loading={loading}
                onEdit={openEditForm}
                onDelete={handleDelete}
                onAdd={openCreateForm}
              />
            )}
          </section>
          <footer className="page-footer">
            <span>Stay focused. Your next opportunity is closer than you think.</span>
          </footer>
        </div>
      </main>

      {isFormOpen && (
        <ApplicationForm
          key={editingApplication ? getApplicationId(editingApplication) : 'new'}
          application={editingApplication}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}
    </div>
  )
}
