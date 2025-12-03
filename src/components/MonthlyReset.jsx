import { useState, useEffect } from 'react'
import { useEntries } from '../hooks/useEntries'

function MonthlyReset() {
  const getMonthStart = (date) => {
    const d = new Date(date)
    return new Date(d.getFullYear(), d.getMonth(), 1).toISOString().split('T')[0]
  }

  const today = new Date().toISOString().split('T')[0]
  const monthStart = getMonthStart(today)
  const [month, setMonth] = useState(monthStart)
  const { getMonthlyReset, saveMonthlyReset, loading } = useEntries()
  const [entry, setEntry] = useState({
    achieved: '',
    grewMentally: '',
    grewAcademically: '',
    habitsAdjust: '',
    proudOf: '',
    priority1: '',
    priority2: '',
    priority3: '',
    identityIntention: ''
  })

  useEffect(() => {
    loadEntry()
  }, [month])

  const loadEntry = async () => {
    const saved = await getMonthlyReset(month)
    if (saved) {
      setEntry(saved)
    } else {
      setEntry({
        achieved: '',
        grewMentally: '',
        grewAcademically: '',
        habitsAdjust: '',
        proudOf: '',
        priority1: '',
        priority2: '',
        priority3: '',
        identityIntention: ''
      })
    }
  }

  const saveEntry = async () => {
    try {
      await saveMonthlyReset(month, entry)
      alert('Monthly reset saved')
    } catch (error) {
      alert('Error saving reset: ' + error.message)
    }
  }

  const updateField = (field, value) => {
    setEntry(prev => ({ ...prev, [field]: value }))
  }

  const formatMonth = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: 'var(--text-accent)' }}>Monthly Reset</h1>
        <input
          type="date"
          value={month}
          onChange={(e) => setMonth(getMonthStart(e.target.value))}
          className="px-4 py-2 border rounded-lg font-body text-sm focus:outline-none transition-colors w-full sm:w-auto"
          style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
          onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
          onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
        />
      </div>

      <div className="backdrop-blur-sm border rounded-lg p-6 sm:p-8 mb-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
        <div className="text-center mb-6 sm:mb-8 pb-4 sm:pb-6 border-b" style={{ borderColor: 'var(--border-color)' }}>
          <h2 className="font-display text-xl sm:text-2xl font-semibold" style={{ color: 'var(--color-burgundy)' }}>{formatMonth(month)}</h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>1. What I achieved this month</label>
            <textarea
              placeholder="Celebrate your wins..."
              value={entry.achieved}
              onChange={(e) => updateField('achieved', e.target.value)}
              className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none resize-none transition-colors"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              rows="4"
            />
          </div>

          <div>
            <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>2. What I grew in mentally</label>
            <textarea
              placeholder="How did you grow as a person?"
              value={entry.grewMentally}
              onChange={(e) => updateField('grewMentally', e.target.value)}
              className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none resize-none transition-colors"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              rows="3"
            />
          </div>

          <div>
            <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>3. What I grew in academically or technically</label>
            <textarea
              placeholder="What skills or knowledge did you gain?"
              value={entry.grewAcademically}
              onChange={(e) => updateField('grewAcademically', e.target.value)}
              className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none resize-none transition-colors"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              rows="3"
            />
          </div>

          <div>
            <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>4. What habits need adjusting</label>
            <textarea
              placeholder="What habits should you change or improve?"
              value={entry.habitsAdjust}
              onChange={(e) => updateField('habitsAdjust', e.target.value)}
              className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none resize-none transition-colors"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              rows="3"
            />
          </div>

          <div>
            <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>5. What I am proud of</label>
            <textarea
              placeholder="What are you most proud of this month?"
              value={entry.proudOf}
              onChange={(e) => updateField('proudOf', e.target.value)}
              className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none resize-none transition-colors"
              style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              rows="3"
            />
          </div>

          <div>
            <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>6. My top 3 priorities for next month</label>
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Priority 1"
                value={entry.priority1}
                onChange={(e) => updateField('priority1', e.target.value)}
                className="w-full px-4 py-2.5 border rounded-lg font-body text-sm font-medium focus:outline-none transition-colors"
                style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              />
              <input
                type="text"
                placeholder="Priority 2"
                value={entry.priority2}
                onChange={(e) => updateField('priority2', e.target.value)}
                className="w-full px-4 py-2.5 border rounded-lg font-body text-sm font-medium focus:outline-none transition-colors"
                style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              />
              <input
                type="text"
                placeholder="Priority 3"
                value={entry.priority3}
                onChange={(e) => updateField('priority3', e.target.value)}
                className="w-full px-4 py-2.5 border rounded-lg font-body text-sm font-medium focus:outline-none transition-colors"
                style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              />
            </div>
          </div>

          <div className="border rounded-lg p-4 sm:p-6" style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--color-burgundy)', borderWidth: '1px' }}>
            <label className="block font-body text-sm font-medium mb-3" style={{ color: 'var(--text-secondary)' }}>7. My identity intention for next month</label>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-display text-base sm:text-lg italic" style={{ color: 'var(--text-secondary)', opacity: 0.7 }}>"I choose to be</span>
              <input
                type="text"
                placeholder="focused, kind, strategic..."
                value={entry.identityIntention}
                onChange={(e) => updateField('identityIntention', e.target.value)}
                className="flex-1 min-w-[200px] px-4 py-2.5 border rounded-lg font-body text-sm font-medium focus:outline-none transition-colors"
                style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
              />
              <span className="font-display text-base sm:text-lg italic" style={{ color: 'var(--text-secondary)', opacity: 0.7 }}>."</span>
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
        {loading ? 'Saving...' : 'Save Monthly Reset'}
      </button>
    </div>
  )
}

export default MonthlyReset
