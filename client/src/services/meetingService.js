import api from '../api/axios.js'

export async function getMeetings() {
  const { data } = await api.get('/meetings')
  return data
}

export async function createMeeting(payload) {
  const { data } = await api.post('/meetings', payload)
  return data
}
