
const API_BASE_URL = '/api'

export async function getApplications() {
  const response = await fetch(`${API_BASE_URL}/applications`)

  if (!response.ok) {
    throw new Error('Unable to fetch applications')
  }

  return response.json()
}

export async function createApplication(application) {
  const response = await fetch(`${API_BASE_URL}/applications`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(application),
  })

  if (!response.ok) {
    throw new Error('Unable to create application')
  }

  return response.json()
}

export async function updateApplication(id, application) {
  const response = await fetch(`${API_BASE_URL}/applications/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(application),
  })

  if (!response.ok) {
    throw new Error('Unable to update application')
  }

  return response.json()
}

export async function deleteApplication(id) {
  const response = await fetch(`${API_BASE_URL}/applications/${id}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Unable to delete application')
  }

  return response.text()
}

export async function getHealth() {
  const response = await fetch(`${API_BASE_URL}/health`)

  if (!response.ok) {
    throw new Error('Backend health check failed')
  }

  return response.json()
}

