import api from './api.js'

let refreshTokenRequest

export const registerUser = (data) => {
    return api.post('/auth/register',data)
}

export const loginUser = (data) => {
    return api.post('/auth/login',data)
}

export const logoutUser = () => {
    return api.post('/auth/logout')
}

export const refreshAccessToken = () => {
    if (!refreshTokenRequest) {
        refreshTokenRequest = api.post('/auth/refresh-token').finally(() => {
            refreshTokenRequest = null
        })
    }

    return refreshTokenRequest
}

export const getCurrentUser = (accessToken) => {
    return api.get('/auth/me', {
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    })
}

export const verifyOtp = (data) => {
    return api.post('/auth/verify-otp',data)
}