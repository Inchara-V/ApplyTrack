import { useCallback, useEffect, useState } from 'react'
import {
  createApplication,
  deleteApplication as deleteApplicationRequest,
  getApplications,
  updateApplication as updateApplicationRequest,
} from '../services/applicationsApi'

function getErrorMessage(error) {
  return (
    error.response?.data?.message ||
    error.response?.data?.error ||
    error.message ||
    'An unexpected error occurred.'
  )
}

function parseApplications(data) {
  const applications = Array.isArray(data) ? data : data?.applications

  if (!Array.isArray(applications)) {
    throw new Error('The applications API returned an invalid response.')
  }

  return applications
}

export default function useApplications() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const refreshApplications = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await getApplications()
      const nextApplications = parseApplications(data)
      setApplications(nextApplications)
      return nextApplications
    } catch (requestError) {
      setError(getErrorMessage(requestError))
      throw requestError
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    Promise.resolve()
      .then(() => refreshApplications())
      .catch((requestError) => {
        setError(getErrorMessage(requestError))
      })
  }, [refreshApplications])

  const addApplication = useCallback(
    async (application) => {
      setError(null)
      setLoading(true)

      try {
        const createdApplication = await createApplication(application)
        await refreshApplications()
        return createdApplication
      } catch (requestError) {
        setError(getErrorMessage(requestError))
        throw requestError
      } finally {
        setLoading(false)
      }
    },
    [refreshApplications],
  )

  const updateApplication = useCallback(
    async (id, application) => {
      setError(null)
      setLoading(true)

      try {
        const updatedApplication = await updateApplicationRequest(
          id,
          application,
        )
        await refreshApplications()
        return updatedApplication
      } catch (requestError) {
        setError(getErrorMessage(requestError))
        throw requestError
      } finally {
        setLoading(false)
      }
    },
    [refreshApplications],
  )

  const deleteApplication = useCallback(
    async (id) => {
      setError(null)
      setLoading(true)

      try {
        const result = await deleteApplicationRequest(id)
        await refreshApplications()
        return result
      } catch (requestError) {
        setError(getErrorMessage(requestError))
        throw requestError
      } finally {
        setLoading(false)
      }
    },
    [refreshApplications],
  )

  return {
    applications,
    loading,
    error,
    refreshApplications,
    addApplication,
    updateApplication,
    deleteApplication,
  }
}
