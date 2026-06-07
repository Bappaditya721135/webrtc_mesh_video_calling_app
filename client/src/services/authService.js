import api from '../api/axios.js'

export async function signUpUser(payload) {
  const { data } = await api.post('/auth/sign-up', payload)
  return data
}

export async function signInUser(payload) {
  const { data } = await api.post('/auth/sign-in', payload)
  return data
}

export async function getCurrentUser() {
  const { data } = await api.get('/auth/me')
  return data
}

export async function logoutUser() {
  const { data } = await api.post('/auth/logout')
  return data
}
