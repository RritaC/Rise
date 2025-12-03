import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useTheme } from '../contexts/ThemeContext'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../firebase/config'

function Settings() {
  const { currentUser } = useAuth()
  const { theme, setTheme } = useTheme()
  const [settings, setSettings] = useState({
    notifications: true,
    streakReminder: true,
    streakReminderDays: 1,
    dailyReminder: false,
    weeklyReminder: false
  })
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    if (!currentUser) return
    try {
      const settingsRef = doc(db, 'users', currentUser.uid, 'settings', 'preferences')
      const docSnap = await getDoc(settingsRef)
      if (docSnap.exists()) {
        setSettings(docSnap.data())
      }
    } catch (error) {
      console.error('Error loading settings:', error)
    }
  }

  const saveSettings = async () => {
    if (!currentUser) return
    setLoading(true)
    try {
      const settingsRef = doc(db, 'users', currentUser.uid, 'settings', 'preferences')
      await setDoc(settingsRef, {
        ...settings,
        updatedAt: new Date()
      })
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (error) {
      console.error('Error saving settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="font-display text-3xl sm:text-4xl font-semibold mb-6 sm:mb-8" style={{ color: 'var(--text-accent)' }}>
        Settings
      </h1>

      {saved && (
        <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', borderWidth: '1px' }}>
          <p className="text-sm" style={{ color: 'var(--color-burgundy)' }}>Settings saved!</p>
        </div>
      )}

      {/* Theme Settings */}
      <section className="backdrop-blur-sm border rounded-lg p-6 sm:p-8 mb-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        <h2 className="font-display text-xl sm:text-2xl font-semibold mb-4 sm:mb-6" style={{ color: 'var(--text-accent)' }}>
          Appearance
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-body font-medium mb-1" style={{ color: 'var(--text-primary)' }}>Theme</p>
              <p className="font-body text-sm" style={{ color: 'var(--text-secondary)' }}>
                {theme === 'dark' ? 'Dark mode' : 'Light mode'} (follows system)
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setTheme('light')}
                className={`px-4 py-2 rounded-lg font-body text-sm font-medium transition-colors ${
                  theme === 'light' ? '' : ''
                }`}
                style={theme === 'light'
                  ? { backgroundColor: 'var(--color-burgundy)', color: 'white' }
                  : { backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)', borderWidth: '1px', borderColor: 'var(--border-color)' }
                }
              >
                Light
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`px-4 py-2 rounded-lg font-body text-sm font-medium transition-colors ${
                  theme === 'dark' ? '' : ''
                }`}
                style={theme === 'dark'
                  ? { backgroundColor: 'var(--color-burgundy)', color: 'white' }
                  : { backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)', borderWidth: '1px', borderColor: 'var(--border-color)' }
                }
              >
                Dark
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Notification Settings */}
      <section className="backdrop-blur-sm border rounded-lg p-6 sm:p-8 mb-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        <h2 className="font-display text-xl sm:text-2xl font-semibold mb-4 sm:mb-6" style={{ color: 'var(--text-accent)' }}>
          Notifications
        </h2>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="font-body font-medium mb-1" style={{ color: 'var(--text-primary)' }}>Enable Notifications</p>
              <p className="font-body text-sm" style={{ color: 'var(--text-secondary)' }}>
                Receive notifications about your journal
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) => updateSetting('notifications', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 rounded-full peer peer-focus:outline-none transition-colors"
                style={settings.notifications
                  ? { backgroundColor: 'var(--color-burgundy)' }
                  : { backgroundColor: 'var(--border-color)' }
                }
              >
                <div className={`w-5 h-5 rounded-full transition-transform mt-0.5 ${
                  settings.notifications ? 'translate-x-5' : 'translate-x-0.5'
                }`}
                style={{ backgroundColor: 'white' }}
                ></div>
              </div>
            </label>
          </div>

          {settings.notifications && (
            <>
              <div className="border-t pt-6" style={{ borderColor: 'var(--border-color)' }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1">
                    <p className="font-body font-medium mb-1" style={{ color: 'var(--text-primary)' }}>Streak Reminder</p>
                    <p className="font-body text-sm" style={{ color: 'var(--text-secondary)' }}>
                      Get notified when your streak is about to end
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.streakReminder}
                      onChange={(e) => updateSetting('streakReminder', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 rounded-full peer peer-focus:outline-none transition-colors"
                      style={settings.streakReminder
                        ? { backgroundColor: 'var(--color-burgundy)' }
                        : { backgroundColor: 'var(--border-color)' }
                      }
                    >
                      <div className={`w-5 h-5 rounded-full transition-transform mt-0.5 ${
                        settings.streakReminder ? 'translate-x-5' : 'translate-x-0.5'
                      }`}
                      style={{ backgroundColor: 'white' }}
                      ></div>
                    </div>
                  </label>
                </div>
                {settings.streakReminder && (
                  <div className="pl-4">
                    <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                      Remind me when streak is ending in:
                    </label>
                    <select
                      value={settings.streakReminderDays}
                      onChange={(e) => updateSetting('streakReminderDays', parseInt(e.target.value))}
                      className="px-4 py-2 border rounded-lg font-body text-sm focus:outline-none transition-colors"
                      style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                      onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                      onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                    >
                      <option value={1}>1 day</option>
                      <option value={2}>2 days</option>
                      <option value={3}>3 days</option>
                    </select>
                  </div>
                )}
              </div>

              <div className="border-t pt-6" style={{ borderColor: 'var(--border-color)' }}>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-body font-medium mb-1" style={{ color: 'var(--text-primary)' }}>Daily Reminder</p>
                    <p className="font-body text-sm" style={{ color: 'var(--text-secondary)' }}>
                      Remind me to write my daily entry
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.dailyReminder}
                      onChange={(e) => updateSetting('dailyReminder', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 rounded-full peer peer-focus:outline-none transition-colors"
                      style={settings.dailyReminder
                        ? { backgroundColor: 'var(--color-burgundy)' }
                        : { backgroundColor: 'var(--border-color)' }
                      }
                    >
                      <div className={`w-5 h-5 rounded-full transition-transform mt-0.5 ${
                        settings.dailyReminder ? 'translate-x-5' : 'translate-x-0.5'
                      }`}
                      style={{ backgroundColor: 'white' }}
                      ></div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="border-t pt-6" style={{ borderColor: 'var(--border-color)' }}>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-body font-medium mb-1" style={{ color: 'var(--text-primary)' }}>Weekly Reminder</p>
                    <p className="font-body text-sm" style={{ color: 'var(--text-secondary)' }}>
                      Remind me to do my weekly review
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.weeklyReminder}
                      onChange={(e) => updateSetting('weeklyReminder', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 rounded-full peer peer-focus:outline-none transition-colors"
                      style={settings.weeklyReminder
                        ? { backgroundColor: 'var(--color-burgundy)' }
                        : { backgroundColor: 'var(--border-color)' }
                      }
                    >
                      <div className={`w-5 h-5 rounded-full transition-transform mt-0.5 ${
                        settings.weeklyReminder ? 'translate-x-5' : 'translate-x-0.5'
                      }`}
                      style={{ backgroundColor: 'white' }}
                      ></div>
                    </div>
                  </label>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <button
        onClick={saveSettings}
        disabled={loading}
        className="w-full py-3 text-white font-body font-medium rounded-lg transition-colors disabled:opacity-50"
        style={{ backgroundColor: 'var(--color-burgundy)' }}
        onMouseEnter={(e) => e.target.style.opacity = '0.9'}
        onMouseLeave={(e) => e.target.style.opacity = '1'}
      >
        {loading ? 'Saving...' : 'Save Settings'}
      </button>
    </div>
  )
}

export default Settings

