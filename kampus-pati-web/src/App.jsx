import { useCallback, useEffect, useState } from 'react'
import './App.css'
import ReportFeed from './components/ReportFeed'
import NewReportForm from './components/NewReportForm'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api'
const TOKEN_KEY = 'kampus_pati_token'
const USER_KEY = 'kampus_pati_user'

async function requestJson(path, options = {}) {
  const bodyIsFormData = options.body instanceof FormData
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...(bodyIsFormData ? {} : { 'Content-Type': 'application/json' }),
      ...options.headers,
    },
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const firstValidationError = data?.errors
      ? Object.values(data.errors).flat().filter(Boolean)[0]
      : null
    throw new Error(firstValidationError || data?.message || 'İşlem tamamlanamadı.')
  }

  return data
}

function getStoredUser() {
  try {
    const rawUser = localStorage.getItem(USER_KEY)
    return rawUser ? JSON.parse(rawUser) : null
  } catch {
    return null
  }
}

function App() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY))
  const [user, setUser] = useState(getStoredUser)
  const [screen, setScreen] = useState(() => (localStorage.getItem(TOKEN_KEY) ? 'feed' : 'login'))
  const [authMode, setAuthMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const [reports, setReports] = useState([])
  const [reportsLoading, setReportsLoading] = useState(false)
  const [reportsError, setReportsError] = useState('')

  const loadReports = useCallback(async () => {
    setReportsLoading(true)
    setReportsError('')

    try {
      const data = await requestJson('/reports')
      setReports(Array.isArray(data) ? data : [])
    } catch (error) {
      setReportsError(error.message || 'İlanlar yüklenemedi.')
    } finally {
      setReportsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (screen !== 'feed') return undefined

    const timerId = window.setTimeout(() => {
      loadReports()
    }, 0)

    return () => window.clearTimeout(timerId)
  }, [loadReports, screen])

  async function handleSubmit(e) {
    e.preventDefault()
    setAuthError('')
    setAuthLoading(true)

    try {
      const endpoint = authMode === 'register' ? '/register' : '/login'
      const payload =
        authMode === 'register'
          ? { name: name.trim(), email: email.trim(), password }
          : { email: email.trim(), password }

      const data = await requestJson(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      })

      localStorage.setItem(TOKEN_KEY, data.token)
      localStorage.setItem(USER_KEY, JSON.stringify(data.user))
      setToken(data.token)
      setUser(data.user)
      setScreen('feed')
    } catch (error) {
      setAuthError(error.message || 'Giriş yapılamadı.')
    } finally {
      setAuthLoading(false)
    }
  }

  function handleNewReport() {
    setScreen('new-report')
  }

  function handleCancelNewReport() {
    setScreen('feed')
  }

  async function handleSubmitNewReport(report) {
    if (!token) {
      throw new Error('İlan yayınlamak için giriş yapmalısın.')
    }

    const formData = new FormData()
    Object.entries(report).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        formData.append(key, value)
      }
    })

    const createdReport = await requestJson('/reports', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    })

    setReports((currentReports) => [createdReport, ...currentReports])
    setScreen('feed')
  }

  function handleLogout() {
    if (token) {
      requestJson('/logout', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).catch(() => {})
    }

    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setToken(null)
    setUser(null)
    setReports([])
    setScreen('login')
  }

  return (
    <>
      <div className="paw-background">
        <span className="floating-paw" style={{ left: '8%', animationDuration: '14s', animationDelay: '0s' }}>🐾</span>
        <span className="floating-paw" style={{ left: '22%', animationDuration: '18s', animationDelay: '2s' }}>🐾</span>
        <span className="floating-paw" style={{ left: '38%', animationDuration: '12s', animationDelay: '5s' }}>🐾</span>
        <span className="floating-paw" style={{ left: '55%', animationDuration: '16s', animationDelay: '1s' }}>🐾</span>
        <span className="floating-paw" style={{ left: '70%', animationDuration: '13s', animationDelay: '4s' }}>🐾</span>
        <span className="floating-paw" style={{ left: '85%', animationDuration: '17s', animationDelay: '3s' }}>🐾</span>
      </div>

      {screen === 'login' && (
        <div className="login-wrapper">
          <div className="login-card">
            <span className="paw-icon">🐾</span>
            <h1 className="login-title">Kampüs Pati</h1>
            <p className="login-subtitle">Kayıp ilanını fotoğraf ve konumla paylaş</p>

            <form onSubmit={handleSubmit}>
              {authMode === 'register' && (
                <div className="input-group">
                  <input
                    type="text"
                    placeholder="Ad Soyad"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              )}
              <div className="input-group">
                <input
                  type="email"
                  placeholder="E-posta"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="input-group">
                <input
                  type="password"
                  placeholder="Şifre"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              {authError && <p className="auth-error">{authError}</p>}
              <button type="submit" className="login-button" disabled={authLoading}>
                {authLoading ? 'Bekleyin...' : authMode === 'register' ? 'Hesap oluştur' : 'Giriş yap'}
              </button>
            </form>

            <button
              type="button"
              className="login-switch"
              onClick={() => {
                setAuthError('')
                setAuthMode((currentMode) => (currentMode === 'login' ? 'register' : 'login'))
              }}
            >
              {authMode === 'login' ? 'Hesabın yok mu? Kayıt ol' : 'Zaten hesabın var mı? Giriş yap'}
            </button>
          </div>
        </div>
      )}

      {screen === 'feed' && (
        <ReportFeed
          reports={reports}
          loading={reportsLoading}
          error={reportsError}
          onNewReport={handleNewReport}
          onLogout={handleLogout}
          user={user}
        />
      )}
      {screen === 'new-report' && (
        <NewReportForm onSubmit={handleSubmitNewReport} onCancel={handleCancelNewReport} />
      )}
    </>
  )
}

export default App
