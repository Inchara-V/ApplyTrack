import axios from 'axios'

const APPLICATIONS_URL = 'http://localhost:5000/api/applications'

export async function getApplications() {
  const response = await axios.get(APPLICATIONS_URL)
  return response.data
}

export async function createApplication(application) {
  const response = await axios.post(APPLICATIONS_URL, application)
  return response.data
}

export async function updateApplication(id, application) {
  const response = await axios.put(`${APPLICATIONS_URL}/${id}`, application)
  return response.data
}

export async function deleteApplication(id) {
  const response = await axios.delete(`${APPLICATIONS_URL}/${id}`)
  return response.data
}
