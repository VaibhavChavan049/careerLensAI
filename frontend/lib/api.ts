import axios from 'axios'
import { createClient } from './supabase'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Auto-attach Supabase auth token
api.interceptors.request.use(async (config) => {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`
  }
  return config
})

export const analyzeResume = async (formData: FormData) => {
  const res = await api.post('/api/resume/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return res.data
}

export const startInterview = async (data: { resumeText: string; jobDescription: string; role: string }) => {
  const res = await api.post('/api/interview/start', data)
  return res.data
}

export const sendInterviewAnswer = async (data: { sessionId: string; question: string; answer: string }) => {
  const res = await api.post('/api/interview/answer', data)
  return res.data
}

export const generateColdEmail = async (data: { resumeText: string; jobDescription: string; recruiterName?: string; companyName: string }) => {
  const res = await api.post('/api/coldemail/generate', data)
  return res.data
}

export const getUserAnalyses = async () => {
  const res = await api.get('/api/resume/history')
  return res.data
}

export default api
