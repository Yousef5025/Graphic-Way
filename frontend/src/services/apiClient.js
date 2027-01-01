import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_user')

      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login'
      }
    }

    return Promise.reject(error)
  },
)

export const healthApi = () => apiClient.get('/health')

export const loginApi = (credentials) => apiClient.post('/login', credentials)

export const registerApi = (payload) => apiClient.post('/register', payload)

export const getUserApi = () => apiClient.get('/user')

export const logoutApi = () => apiClient.post('/logout')

export const getCoursesApi = (page = 1) => apiClient.get(`/courses?page=${page}`)
export const getCourseApi = (courseId) => apiClient.get(`/courses/${courseId}`)
export const getCourseImageUrl = (imagePath) => imagePath
  ? new URL(`/storage/${imagePath}`, API_BASE_URL).toString()
  : null
export const getCourseLessonsApi = (courseId) => apiClient.get(`/courses/${courseId}/lessons`)
export const getLessonApi = (courseId, lessonId) => apiClient.get(`/courses/${courseId}/lessons/${lessonId}`)

export const getEnrolledCoursesApi = () => apiClient.get('/me/courses')
export const enrollCourseApi = (courseId) => apiClient.post(`/courses/${courseId}/enroll`)
export const updateCourseProgressApi = (courseId, progress) => apiClient.patch(`/courses/${courseId}/progress`, { progress })

export const adminGetUsersApi = (page = 1) => apiClient.get(`/admin/users?page=${page}`)
export const adminGetUserApi = (userId) => apiClient.get(`/admin/users/${userId}`)
export const adminCreateUserApi = (payload) => apiClient.post('/admin/users', payload)
export const adminUpdateUserApi = (userId, payload) => apiClient.put(`/admin/users/${userId}`, payload)
export const adminDeleteUserApi = (userId) => apiClient.delete(`/admin/users/${userId}`)

export const adminGetCoursesApi = (page = 1) => apiClient.get(`/admin/courses?page=${page}`)
export const adminCreateCourseApi = (payload) => apiClient.post('/admin/courses', payload)
export const adminUpdateCourseApi = (courseId, payload) => {
  if (payload instanceof FormData) {
    return apiClient.post(`/admin/courses/${courseId}`, payload)
  }

  return apiClient.put(`/admin/courses/${courseId}`, payload)
}
export const adminDeleteCourseApi = (courseId) => apiClient.delete(`/admin/courses/${courseId}`)

export const adminGetLessonsApi = (courseId) => apiClient.get(`/admin/courses/${courseId}/lessons`)
export const adminCreateLessonApi = (courseId, payload) => apiClient.post(`/admin/courses/${courseId}/lessons`, payload)
export const adminUpdateLessonApi = (courseId, lessonId, payload) => apiClient.put(`/admin/courses/${courseId}/lessons/${lessonId}`, payload)
export const adminDeleteLessonApi = (courseId, lessonId) => apiClient.delete(`/admin/courses/${courseId}/lessons/${lessonId}`)

export default apiClient
