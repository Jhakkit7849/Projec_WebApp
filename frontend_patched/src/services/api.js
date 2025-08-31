import axios from 'axios'
const API = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api', withCredentials: true })
const token = localStorage.getItem('token'); if (token) API.defaults.headers.common['Authorization'] = `Bearer ${token}`
export const setToken = (t)=>{ if(t){ localStorage.setItem('token', t); API.defaults.headers.common['Authorization'] = `Bearer ${t}` } else { localStorage.removeItem('token'); delete API.defaults.headers.common['Authorization'] } }
export const apiRegister = (payload)=>API.post('/auth/register', payload)
export const apiVerifyOtp = (payload)=>API.post('/auth/verify-otp', payload)
export const apiLogin = (payload)=>API.post('/auth/login', payload)
export const apiForgotPassword = (payload)=>API.post('/auth/forgot-password', payload)
export const apiResetPassword = (payload)=>API.post('/auth/reset-password', payload)
export const apiGetLessons = ()=>API.get('/lessons')
export const apiGetLessonById = (id)=>API.get(`/lessons/${id}`)
export const apiSaveLessonProgress = (id,payload)=>API.post(`/lessons/${id}/progress`, payload)
export const apiGetQuizForLesson = (lessonId)=>API.get(`/lessons/${lessonId}/quiz`)
export const apiSubmitQuiz = (quizId,payload)=>API.post(`/quizzes/${quizId}/submissions`, payload)
export const apiGetChallenges = ()=>API.get('/challenges')
export const apiSubmitChallenge = (id,payload)=>API.post(`/challenges/${id}/submissions`, payload)
export const apiGetPosts = (params={})=>API.get('/community/posts', { params })
export const apiCreatePost = (payload)=>API.post('/community/posts', payload)
export const apiComment = (postId,payload)=>API.post(`/community/posts/${postId}/comments`, payload)
export const apiGetRanking = ()=>API.get('/rankings')
export const apiGetProfile = ()=>API.get('/profile')
export const apiUpdateProfile = (payload)=>API.put('/profile', payload)
export const apiCreateLesson = (payload) => API.post('/lessons', payload)
export const apiCreateChallenge = (payload) => API.post('/challenges', payload)
export const apiCompile = (payload) => API.post('/compile', payload);
export default API
