import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import DailyEntry from './components/DailyEntry'
import WeeklyReview from './components/WeeklyReview'
import MonthlyReset from './components/MonthlyReset'
import Home from './components/Home'
import Dashboard from './components/Dashboard'
import Timeline from './components/Timeline'
import Databank from './components/Databank'
import Settings from './components/Settings'
import Auth from './components/Auth'
import PrivateRoute from './components/PrivateRoute'
import ScrollToTop from './components/ScrollToTop'
import Footer from './components/Footer'
import logo from './assets/RISE.png'

function Navigation() {
  const location = useLocation()
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/auth')
    } catch (error) {
      console.error('Failed to logout:', error)
    }
  }

  if (!currentUser) return null

  const photoURL = currentUser.photoURL
  const displayName = currentUser.displayName || currentUser.email?.split('@')[0] || 'User'
  const initials = displayName.charAt(0).toUpperCase()

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-sm border-b" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center gap-2">
            <img src={logo} alt="Rise" className="h-8 sm:h-10 w-auto" />
            <span className="font-display text-xl sm:text-2xl font-semibold hidden sm:inline" style={{ color: 'var(--text-accent)' }}>
              Rise
            </span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Mobile: Hide nav links, show menu icon */}
            <div className="hidden sm:flex items-center gap-4">
              <Link
                to="/dashboard"
                className={`font-body text-sm font-medium transition-colors ${location.pathname === '/dashboard'
                  ? 'border-b-2 pb-1'
                  : ''
                  }`}
                style={location.pathname === '/dashboard'
                  ? { color: 'var(--color-burgundy)', borderColor: 'var(--color-burgundy)' }
                  : { color: 'var(--text-secondary)' }
                }
                onMouseEnter={(e) => e.target.style.color = 'var(--color-burgundy)'}
                onMouseLeave={(e) => {
                  if (location.pathname !== '/dashboard') {
                    e.target.style.color = 'var(--text-secondary)'
                  }
                }}
              >
                Dashboard
              </Link>
              <Link
                to="/daily"
                className={`font-body text-sm font-medium transition-colors ${location.pathname === '/daily'
                  ? 'border-b-2 pb-1'
                  : ''
                  }`}
                style={location.pathname === '/daily'
                  ? { color: 'var(--color-burgundy)', borderColor: 'var(--color-burgundy)' }
                  : { color: 'var(--text-secondary)' }
                }
                onMouseEnter={(e) => e.target.style.color = 'var(--color-burgundy)'}
                onMouseLeave={(e) => {
                  if (location.pathname !== '/daily') {
                    e.target.style.color = 'var(--text-secondary)'
                  }
                }}
              >
                Daily
              </Link>
              <Link
                to="/weekly"
                className={`font-body text-sm font-medium transition-colors ${location.pathname === '/weekly'
                  ? 'border-b-2 pb-1'
                  : ''
                  }`}
                style={location.pathname === '/weekly'
                  ? { color: 'var(--color-burgundy)', borderColor: 'var(--color-burgundy)' }
                  : { color: 'var(--text-secondary)' }
                }
                onMouseEnter={(e) => e.target.style.color = 'var(--color-burgundy)'}
                onMouseLeave={(e) => {
                  if (location.pathname !== '/weekly') {
                    e.target.style.color = 'var(--text-secondary)'
                  }
                }}
              >
                Weekly
              </Link>
              <Link
                to="/monthly"
                className={`font-body text-sm font-medium transition-colors ${location.pathname === '/monthly'
                  ? 'border-b-2 pb-1'
                  : ''
                  }`}
                style={location.pathname === '/monthly'
                  ? { color: 'var(--color-burgundy)', borderColor: 'var(--color-burgundy)' }
                  : { color: 'var(--text-secondary)' }
                }
                onMouseEnter={(e) => e.target.style.color = 'var(--color-burgundy)'}
                onMouseLeave={(e) => {
                  if (location.pathname !== '/monthly') {
                    e.target.style.color = 'var(--text-secondary)'
                  }
                }}
              >
                Monthly
              </Link>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 border-l" style={{ borderColor: 'var(--border-color)' }}>
              <Link to="/settings" className="cursor-pointer">
                {photoURL ? (
                  <img
                    src={photoURL}
                    alt={displayName}
                    className="w-8 h-8 rounded-full border-2 transition-opacity hover:opacity-80"
                    style={{ borderColor: 'var(--border-color)' }}
                  />
                ) : (
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-opacity hover:opacity-80"
                    style={{ backgroundColor: 'var(--color-burgundy)', color: 'white' }}
                  >
                    {initials}
                  </div>
                )}
              </Link>
              <button
                onClick={handleLogout}
                className="font-body text-xs sm:text-sm font-medium transition-colors px-2 py-1 rounded"
                style={{ color: 'var(--text-secondary)' }}
                onMouseEnter={(e) => {
                  e.target.style.color = 'var(--color-burgundy)'
                  e.target.style.backgroundColor = 'var(--bg-tertiary)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = 'var(--text-secondary)'
                  e.target.style.backgroundColor = 'transparent'
                }}
              >
                <span className="hidden sm:inline">Logout</span>
                <span className="sm:hidden">Out</span>
              </button>
            </div>
          </div>
        </div>
        {/* Mobile menu */}
        <div className="sm:hidden flex items-center gap-3 mt-3 pt-3 border-t" style={{ borderColor: 'var(--border-color)' }}>
          <Link
            to="/dashboard"
            className={`font-body text-xs font-medium px-2 py-1 rounded ${location.pathname === '/dashboard' ? '' : ''}`}
            style={location.pathname === '/dashboard'
              ? { color: 'var(--color-burgundy)', backgroundColor: 'var(--bg-tertiary)' }
              : { color: 'var(--text-secondary)' }
            }
          >
            Dashboard
          </Link>
          <Link
            to="/daily"
            className={`font-body text-xs font-medium px-2 py-1 rounded ${location.pathname === '/daily' ? '' : ''}`}
            style={location.pathname === '/daily'
              ? { color: 'var(--color-burgundy)', backgroundColor: 'var(--bg-tertiary)' }
              : { color: 'var(--text-secondary)' }
            }
          >
            Daily
          </Link>
          <Link
            to="/weekly"
            className={`font-body text-xs font-medium px-2 py-1 rounded ${location.pathname === '/weekly' ? '' : ''}`}
            style={location.pathname === '/weekly'
              ? { color: 'var(--color-burgundy)', backgroundColor: 'var(--bg-tertiary)' }
              : { color: 'var(--text-secondary)' }
            }
          >
            Weekly
          </Link>
          <Link
            to="/monthly"
            className={`font-body text-xs font-medium px-2 py-1 rounded ${location.pathname === '/monthly' ? '' : ''}`}
            style={location.pathname === '/monthly'
              ? { color: 'var(--color-burgundy)', backgroundColor: 'var(--bg-tertiary)' }
              : { color: 'var(--text-secondary)' }
            }
          >
            Monthly
          </Link>
        </div>
      </div>
    </nav>
  )
}

function App() {
  const { currentUser } = useAuth()

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-primary)' }}>
        {currentUser && <Navigation />}
        <main className={currentUser ? "max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-8 flex-1" : "flex-1"}>
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/daily"
              element={
                <PrivateRoute>
                  <DailyEntry />
                </PrivateRoute>
              }
            />
            <Route
              path="/weekly"
              element={
                <PrivateRoute>
                  <WeeklyReview />
                </PrivateRoute>
              }
            />
            <Route
              path="/monthly"
              element={
                <PrivateRoute>
                  <MonthlyReset />
                </PrivateRoute>
              }
            />
            <Route
              path="/timeline"
              element={
                <PrivateRoute>
                  <Timeline />
                </PrivateRoute>
              }
            />
            <Route
              path="/databank"
              element={
                <PrivateRoute>
                  <Databank />
                </PrivateRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <PrivateRoute>
                  <Settings />
                </PrivateRoute>
              }
            />
          </Routes>
        </main>
        {currentUser && <Footer />}
      </div>
    </Router>
  )
}

export default App
