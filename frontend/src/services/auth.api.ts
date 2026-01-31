export const getGoogleAuthUrl = async () => {
  const res = await fetch('http://localhost:5000/auth/google/url', {
    credentials: 'include',
  })
  const data = await res.json()
  return data.url
}

export const getAuthStatus = async () => {
  const res = await fetch('http://localhost:5000/auth/status', {
    credentials: 'include',
  })
  return res.json()
}

export const logout = async () => {
  await fetch('http://localhost:5000/auth/logout', {
    method: 'POST',
    credentials: 'include',
  })
}
