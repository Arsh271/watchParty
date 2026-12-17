import { useEffect, useMemo, useRef } from 'react'
import { useAuthContext } from '../context/AuthContext.jsx'
import { refreshAccessToken } from '../services/authService.js'
import { createApiClient } from '../services/api.js'

const isAuthEndpoint = (url = '') =>
  /\/auth\/(login|register|logout|refresh-token)$/.test(url.split('?')[0])

export default function useApi() {
  const { accessToken, setAccessToken, setUser } = useAuthContext()
  const authRef = useRef({ accessToken, setAccessToken, setUser })
  const api = useMemo(() => createApiClient(), [])

  useEffect(() => {
    authRef.current = { accessToken, setAccessToken, setUser }
  }, [accessToken, setAccessToken, setUser])

  useEffect(() => {
    const requestInterceptorId = api.interceptors.request.use((config) => {
      const token = authRef.current.accessToken
      config.headers = config.headers ?? {}

      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      } else {
        delete config.headers.Authorization
      }

      return config
    })

    const responseInterceptorId = api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config

        if (
          error.response?.status !== 401 ||
          !originalRequest ||
          originalRequest._retry ||
          isAuthEndpoint(originalRequest.url)
        ) {
          return Promise.reject(error)
        }

        originalRequest._retry = true

        try {
          const response = await refreshAccessToken()
          const newToken = response.data?.data?.user?.accessToken

          if (!newToken) {
            throw new Error('Refresh response did not include an access token.')
          }

          authRef.current.accessToken = newToken
          authRef.current.setAccessToken(newToken)
          originalRequest.headers = originalRequest.headers ?? {}
          originalRequest.headers.Authorization = `Bearer ${newToken}`

          return api.request(originalRequest)
        } catch (refreshError) {
          authRef.current.accessToken = null
          authRef.current.setAccessToken(null)
          authRef.current.setUser(null)
          return Promise.reject(refreshError)
        }
      }
    )

    return () => {
      api.interceptors.request.eject(requestInterceptorId)
      api.interceptors.response.eject(responseInterceptorId)
    }
  }, [api])

  return api
}
