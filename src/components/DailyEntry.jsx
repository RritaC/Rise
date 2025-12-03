import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useEntries } from '../hooks/useEntries'

function DailyEntry() {
    const [searchParams] = useSearchParams()
    const dateFromUrl = searchParams.get('date')
    const today = new Date().toISOString().split('T')[0]
    const [date, setDate] = useState(dateFromUrl || today)
    const { getDailyEntry, saveDailyEntry, loading } = useEntries()
    const [entry, setEntry] = useState({
        morning: {
            focus1: '',
            focus2: '',
            focus3: '',
            whyMatter: '',
            showUp1: '',
            showUp2: '',
            notDo: ''
        },
        night: {
            accomplished1: '',
            accomplished2: '',
            accomplished3: '',
            learned: '',
            drained: '',
            adjust: '',
            focus: '',
            energy: '',
            mood: ''
        }
    })

    const showUpOptions = ['focused', 'calm', 'kind', 'disciplined', 'strategic', 'resilient', 'intentional']

    useEffect(() => {
        loadEntry()
    }, [date])

    const loadEntry = async () => {
        const saved = await getDailyEntry(date)
        if (saved) {
            setEntry(saved)
        } else {
            setEntry({
                morning: {
                    focus1: '',
                    focus2: '',
                    focus3: '',
                    whyMatter: '',
                    showUp1: '',
                    showUp2: '',
                    notDo: ''
                },
                night: {
                    accomplished1: '',
                    accomplished2: '',
                    accomplished3: '',
                    learned: '',
                    drained: '',
                    adjust: '',
                    focus: '',
                    energy: '',
                    mood: ''
                }
            })
        }
    }

    const saveEntry = async () => {
        try {
            await saveDailyEntry(date, entry)
            alert('Entry saved')
        } catch (error) {
            alert('Error saving entry: ' + error.message)
        }
    }

    const updateMorning = (field, value) => {
        setEntry(prev => ({
            ...prev,
            morning: { ...prev.morning, [field]: value }
        }))
    }

    const updateNight = (field, value) => {
        setEntry(prev => ({
            ...prev,
            night: { ...prev.night, [field]: value }
        }))
    }

    return (
        <div className="max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
                <h1 className="font-display text-3xl sm:text-4xl font-semibold" style={{ color: 'var(--text-accent)' }}>Daily Entry</h1>
                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="px-4 py-2 border rounded-lg font-body text-sm focus:outline-none transition-colors w-full sm:w-auto"
                    style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                    onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                />
            </div>

            {/* Morning Setup */}
            <section className="backdrop-blur-sm border rounded-lg p-6 sm:p-8 mb-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                <h2 className="font-display text-xl sm:text-2xl font-semibold mb-4 sm:mb-6" style={{ color: 'var(--text-accent)' }}>Morning Setup</h2>

                <div className="space-y-6">
                    <div>
                        <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Today's Focus (max 3)</label>
                        <div className="space-y-2">
                            <input
                                type="text"
                                placeholder="Focus 1"
                                value={entry.morning.focus1}
                                onChange={(e) => updateMorning('focus1', e.target.value)}
                                className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none transition-colors"
                                style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                                onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                            />
                            <input
                                type="text"
                                placeholder="Focus 2"
                                value={entry.morning.focus2}
                                onChange={(e) => updateMorning('focus2', e.target.value)}
                                className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none transition-colors"
                                style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                                onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                            />
                            <input
                                type="text"
                                placeholder="Focus 3"
                                value={entry.morning.focus3}
                                onChange={(e) => updateMorning('focus3', e.target.value)}
                                className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none transition-colors"
                                style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                                onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block font-body text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Why these matter for my 16th-birthday launch</label>
                        <textarea
                            placeholder="How do these focuses connect to your launch goal?"
                            value={entry.morning.whyMatter}
                            onChange={(e) => updateMorning('whyMatter', e.target.value)}
                            className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none resize-none transition-colors"
                            style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                            rows="3"
                        />
                    </div>

                    <div>
                        <label className="block font-body text-sm font-medium mb-3" style={{ color: 'var(--text-secondary)' }}>How I want to show up today (choose 2)</label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            {showUpOptions.map(option => {
                                const isChecked = entry.morning.showUp1 === option || entry.morning.showUp2 === option
                                const isDisabled = !isChecked && entry.morning.showUp1 && entry.morning.showUp2
                                return (
                                    <label key={option} className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all ${isChecked
                                        ? 'bg-burgundy/10 border-burgundy/50'
                                        : isDisabled
                                            ? 'bg-stone/20 border-stone/30 opacity-50 cursor-not-allowed'
                                            : 'bg-white/60 border-stone/40 hover:border-burgundy/30'
                                        }`}>
                                        <input
                                            type="checkbox"
                                            checked={isChecked}
                                            disabled={isDisabled}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    if (!entry.morning.showUp1) {
                                                        updateMorning('showUp1', option)
                                                    } else if (!entry.morning.showUp2) {
                                                        updateMorning('showUp2', option)
                                                    }
                                                } else {
                                                    if (entry.morning.showUp1 === option) {
                                                        updateMorning('showUp1', '')
                                                    } else if (entry.morning.showUp2 === option) {
                                                        updateMorning('showUp2', '')
                                                    }
                                                }
                                            }}
                                            className="w-4 h-4 text-burgundy border-stone/40 rounded focus:ring-burgundy/20"
                                        />
                                        <span className="font-body text-xs capitalize" style={{ color: 'var(--text-secondary)' }}>{option}</span>
                                    </label>
                                )
                            })}
                        </div>
                    </div>

                    <div>
                        <label className="block font-body text-sm font-medium text-taupe mb-2">One thing I will NOT do today</label>
                        <input
                            type="text"
                            placeholder="What will you avoid today?"
                            value={entry.morning.notDo}
                            onChange={(e) => updateMorning('notDo', e.target.value)}
                            className="w-full px-4 py-2.5 border border-stone/40 rounded-lg bg-white/90 font-body text-sm focus:outline-none focus:border-burgundy/50"
                        />
                    </div>
                </div>
            </section>

            {/* Night Reflection */}
            <section className="backdrop-blur-sm border rounded-lg p-6 sm:p-8 mb-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                <h2 className="font-display text-xl sm:text-2xl font-semibold mb-4 sm:mb-6" style={{ color: 'var(--text-accent)' }}>Night Reflection</h2>

                <div className="space-y-6">
                    <div>
                        <label className="block font-body text-sm font-medium text-taupe mb-2">What I accomplished</label>
                        <div className="space-y-2">
                            <input
                                type="text"
                                placeholder="Accomplishment 1"
                                value={entry.night.accomplished1}
                                onChange={(e) => updateNight('accomplished1', e.target.value)}
                                className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none transition-colors"
                                style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                                onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                            />
                            <input
                                type="text"
                                placeholder="Accomplishment 2"
                                value={entry.night.accomplished2}
                                onChange={(e) => updateNight('accomplished2', e.target.value)}
                                className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none transition-colors"
                                style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                                onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                            />
                            <input
                                type="text"
                                placeholder="Accomplishment 3"
                                value={entry.night.accomplished3}
                                onChange={(e) => updateNight('accomplished3', e.target.value)}
                                className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none transition-colors"
                                style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                                onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                                onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block font-body text-sm font-medium text-taupe mb-2">What I learned about myself today</label>
                        <textarea
                            placeholder="Reflect on what you discovered..."
                            value={entry.night.learned}
                            onChange={(e) => updateNight('learned', e.target.value)}
                            className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none resize-none transition-colors"
                            style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                            rows="3"
                        />
                    </div>

                    <div>
                        <label className="block font-body text-sm font-medium text-taupe mb-2">What drained my energy</label>
                        <textarea
                            placeholder="What took energy away from you?"
                            value={entry.night.drained}
                            onChange={(e) => updateNight('drained', e.target.value)}
                            className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none resize-none transition-colors"
                            style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                            rows="2"
                        />
                    </div>

                    <div>
                        <label className="block font-body text-sm font-medium text-taupe mb-2">How I will adjust tomorrow</label>
                        <textarea
                            placeholder="What will you do differently?"
                            value={entry.night.adjust}
                            onChange={(e) => updateNight('adjust', e.target.value)}
                            className="w-full px-4 py-2.5 border rounded-lg font-body text-sm focus:outline-none resize-none transition-colors"
                            style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                            rows="2"
                        />
                    </div>

                    <div>
                        <label className="block font-body text-sm font-medium text-taupe mb-3">Rate the day</label>
                        <div className="flex gap-6 flex-wrap">
                            <div className="flex items-center gap-2">
                                <span className="font-body text-sm text-taupe min-w-[60px]">Focus:</span>
                                <input
                                    type="number"
                                    min="0"
                                    max="10"
                                    value={entry.night.focus}
                                    onChange={(e) => updateNight('focus', e.target.value)}
                                    className="w-16 px-3 py-2 border border-stone/40 rounded-lg bg-white/90 font-body text-sm text-center focus:outline-none focus:border-burgundy/50"
                                    placeholder="0"
                                />
                                <span className="font-body text-sm text-taupe">/10</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="font-body text-sm text-taupe min-w-[70px]">Energy:</span>
                                <input
                                    type="number"
                                    min="0"
                                    max="10"
                                    value={entry.night.energy}
                                    onChange={(e) => updateNight('energy', e.target.value)}
                                    className="w-16 px-3 py-2 border border-stone/40 rounded-lg bg-white/90 font-body text-sm text-center focus:outline-none focus:border-burgundy/50"
                                    placeholder="0"
                                />
                                <span className="font-body text-sm text-taupe">/10</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="font-body text-sm text-taupe min-w-[60px]">Mood:</span>
                                <input
                                    type="number"
                                    min="0"
                                    max="10"
                                    value={entry.night.mood}
                                    onChange={(e) => updateNight('mood', e.target.value)}
                                    className="w-16 px-3 py-2 border border-stone/40 rounded-lg bg-white/90 font-body text-sm text-center focus:outline-none focus:border-burgundy/50"
                                    placeholder="0"
                                />
                                <span className="font-body text-sm text-taupe">/10</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <button
                onClick={saveEntry}
                disabled={loading}
                className="w-full py-3 text-white font-body font-medium rounded-lg transition-colors disabled:opacity-50"
                style={{ backgroundColor: 'var(--color-burgundy)' }}
                onMouseEnter={(e) => e.target.style.opacity = '0.9'}
                onMouseLeave={(e) => e.target.style.opacity = '1'}
            >
                {loading ? 'Saving...' : 'Save Entry'}
            </button>
        </div>
    )
}

export default DailyEntry
