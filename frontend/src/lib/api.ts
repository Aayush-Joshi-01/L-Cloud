import axios from 'axios'

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authApi = {
  login: (email: string, password: string) =>
    apiClient.post('/api/auth/login', { email, password }),
  
  register: (email: string, password: string, name: string) =>
    apiClient.post('/api/auth/register', { email, password, name }),
  
  me: () => apiClient.get('/api/auth/me'),
}

export const iamApi = {
  listUsers: () => apiClient.get('/api/iam/users'),
  
  createUser: (data: any) => apiClient.post('/api/iam/users', data),
  
  updateUser: (id: string, data: any) => apiClient.put(`/api/iam/users/${id}`, data),
  
  deleteUser: (id: string) => apiClient.delete(`/api/iam/users/${id}`),
  
  listRoles: () => apiClient.get('/api/iam/roles'),
  
  createRole: (data: any) => apiClient.post('/api/iam/roles', data),
}

export const databaseApi = {
  listConnections: () => apiClient.get('/api/databases/connections'),
  
  createConnection: (data: any) => apiClient.post('/api/databases/connections', data),
  
  testConnection: (id: string) => apiClient.post(`/api/databases/connections/${id}/test`),
  
  deleteConnection: (id: string) => apiClient.delete(`/api/databases/connections/${id}`),
  
  query: (connectionId: string, query: string) =>
    apiClient.post(`/api/databases/connections/${connectionId}/query`, { query }),
}

export default apiClient
