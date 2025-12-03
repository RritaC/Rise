import { useState, useEffect } from 'react'
import { useEntries } from '../hooks/useEntries'

function WeeklyReview() {
  const getWeekStart = (date) => {
    const d = new Date(date)
    const day = d.getDay()
    const diff = d.getDate() - day
    return new Date(d.setDate(diff)).toISOString().split('T')[0]
  }

  const today = new Date().toISOString().split('T')[0]
  const weekStart = getWeekStart(today)
  const [week, setWeek] = useState(weekStart)
  const { getWeeklyReview, saveWeeklyReview, loading } = useEntries()
  const [entry, setEntry] = useState({
    highlights: '',
    movedCloser: '',
    slowedDown: '',
    mustStop: '',
    mustStart: '',
    willImprove: '',
    identity: {
      focused: false,
      disciplined: false,
      kind: false,
      brave: false,
      strategic: false,
      consistent: false,
      intentional: false
    }
  })

  useEffect(() => {
    loadEntry()
  }, [week])

  const loadEntry = async () => {
    const saved = await getWeeklyReview(week)
    if (saved) {
      setEntry(saved)
    } else {
      setEntry({
        highlights: '',
        movedCloser: '',
        slowedDown: '',
        mustStop: '',
        mustStart: '',
        willImprove: '',
        identity: {
          focused: false,
          disciplined: false,
          kind: false,
          brave: false,
          strategic: false,
          consistent: false,
          intentional: false
        }
      })
    }
  }

  const saveEntry = async () => {
    try {
      await saveWeeklyReview(week, entry)
      alert('Weekly review saved')
    } catch (error) {
      alert('Error saving review: ' + error.message)
    }
  }

  const updateField = (field, value) => {
    setEntry(prev => ({ ...prev, [field]: value }))
  }

  const updateIdentity = (key, value) => {
    setEntry(prev => ({
      ...prev,
      identity: { ...prev.identity, [key]: value }
    }))
  }

  const identityOptions = [
    'focused', 'disciplined', 'kind', 'brave',
    'strategic', 'consistent', 'intentional'
  ]

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: 'var(--text-accent)' }}>Weekly Review</h1>
        <input
          type="date"
          value={week}
          onChange={(e) => setWeek(getWeekStart(e.target.value))}
          className="px-4 py-2 border rounded-lg font-body text-sm focus:outline-none transition-colors w-full sm:w-auto"
          style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
          onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
          onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
        />
      </div>

      <div className="backdrop-blur-sm border rounded-lg p-6 sm:p-8 mb-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        <div className="space-y-6">
          <div>
            <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>1. Highlights of the week</label>
            <textarea
              placeholder="What were the best moments?"
              value={entry.highlights}
              onChange={(e) => updateField('highlights', e.target.value)}
              className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none resize-none transition-colors"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              rows="4"
            />
          </div>

          <div>
            <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>2. What moved me closer to my 2026 goal</label>
            <textarea
              placeholder="What progress did you make?"
              value={entry.movedCloser}
              onChange={(e) => updateField('movedCloser', e.target.value)}
              className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none resize-none transition-colors"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              rows="4"
            />
          </div>

          <div>
            <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>3. What slowed me down</label>
            <textarea
              placeholder="What obstacles did you face?"
              value={entry.slowedDown}
              onChange={(e) => updateField('slowedDown', e.target.value)}
              className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none resize-none transition-colors"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              rows="3"
            />
          </div>

          <div>
            <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>4. One thing I must stop doing</label>
            <input
              type="text"
              placeholder="What needs to stop?"
              value={entry.mustStop}
              onChange={(e) => updateField('mustStop', e.target.value)}
              className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none transition-colors"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
            />
          </div>

          <div>
            <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>5. One thing I must start doing</label>
            <input
              type="text"
              placeholder="What needs to start?"
              value={entry.mustStart}
              onChange={(e) => updateField('mustStart', e.target.value)}
              className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none transition-colors"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
            />
          </div>

          <div>
            <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>6. One thing I will improve next week</label>
            <textarea
              placeholder="What will you focus on improving?"
              value={entry.willImprove}
              onChange={(e) => updateField('willImprove', e.target.value)}
              className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none resize-none transition-colors"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              rows="3"
            />
          </div>

          <div>
            <label className="block font-body text-sm font-medium mb-3" style={{ color: 'var(--text-secondary)' }}>7. Identity check</label>
            <p className="text-xs mb-3 italic" style={{ color: 'var(--text-secondary)', opacity: 0.7 }}>This week I was:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {identityOptions.map(option => (
                <label
                  key={option}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all ${entry.identity[option] ? '' : ''
                    }`}
                  style={entry.identity[option]
                    ? { backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--color-burgundy)', borderWidth: '2px' }
                    : { backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)' }
                  }
                  onMouseEnter={(e) => {
                    if (!entry.identity[option]) {
                      e.currentTarget.style.borderColor = 'var(--border-hover)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!entry.identity[option]) {
                      e.currentTarget.style.borderColor = 'var(--border-color)'
                    }
                  }}
                >
                  <input
                    type="checkbox"
                    checked={entry.identity[option]}
                    onChange={(e) => updateIdentity(option, e.target.checked)}
                    className="w-4 h-4 rounded"
                    style={{ accentColor: 'var(--color-burgundy)' }}
                  />
                  <span className="font-body text-xs capitalize" style={{ color: 'var(--text-primary)' }}>{option}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={saveEntry}
        disabled={loading}
        className="w-full py-3 text-white font-body font-medium rounded-lg transition-colors disabled:opacity-50"
        style={{ backgroundColor: 'var(--color-burgundy)' }}
        onMouseEnter={(e) => e.target.style.opacity = '0.9'}
        onMouseLeave={(e) => e.target.style.opacity = '1'}
      >
        {loading ? 'Saving...' : 'Save Weekly Review'}
      </button>
    </div>
  )
}

export default WeeklyReview
