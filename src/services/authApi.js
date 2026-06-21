import { AUTH_URL } from '../constants/apiEndpoints'

export const loginUser = async (email, password) => {
  const response = await fetch(AUTH_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Unable to sign in')
  }

  return data
}
