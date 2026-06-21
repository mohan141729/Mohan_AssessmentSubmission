import { REFERRALS_URL } from '../constants/apiEndpoints'
import { buildAuthHeaders } from './api'

export const fetchReferralsData = async ({ search = '', sort = 'desc', id = '' } = {}) => {
  const params = new URLSearchParams()

  if (id) {
    params.append('id', id)
  } else {
    if (search) {
      params.append('search', search)
      params.append('q', search)
    }
    if (sort) {
      params.append('sort', sort)
    }
  }

  const queryString = params.toString()
  const url = queryString ? `${REFERRALS_URL}?${queryString}` : REFERRALS_URL

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...buildAuthHeaders(),
    },
  })

  const payload = await response.json()

  if (!response.ok) {
    const message = payload?.message || 'Unable to load referrals'
    throw new Error(`${message} (Status ${response.status})`)
  }

  return payload
}
