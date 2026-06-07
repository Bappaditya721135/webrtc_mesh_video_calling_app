import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  async (error) => {

    const originalRequest = error.config;
    const skipRefresh = [
      '/auth/sign-in',
      '/auth/sign-up',
      '/auth/refresh-token',
    ].some((path) => originalRequest?.url?.includes(path))

    if(error.response?.status === 401 && !originalRequest?._retry && !skipRefresh) {
      originalRequest._retry = true;
      try {
        await axios.post("/api/auth/refresh-token", {}, {
        withCredentials: true
      })
      return api(originalRequest)
      } catch (error) {
        return Promise.reject(error);
      }

    }
    const message =
      error.response?.data?.message || error.message || 'Request failed'

    return Promise.reject(new Error(message))
  }
)

export default api
