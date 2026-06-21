import Cookies from 'js-cookie'

export const getToken = () => Cookies.get('jwt_token')

export const buildAuthHeaders = () => {
  const token = getToken()
  return token
    ? {
        Authorization: `Bearer ${token}`,
      }
    : {}
}
