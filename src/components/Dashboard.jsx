import { useState, useEffect } from 'react'
import { useEntries } from '../hooks/useEntries'
import { Link } from 'react-router-dom'

function Dashboard() {
    const { getAllDailyEntries } = useEntries()
    const [entries, setEntries] = useState([])
    const [stats, setStats] = useState({
        totalEntries: 0,
        thisWeek: 0,
        thisMonth: 0,
        streak: 0,
        missedDays: 0,
        avgFocus: 0,
        avgEnergy: 0,
        avgMood: 0
    })
    const [recentEntries, setRecentEntries] = useState([])

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        const allEntries = await getAllDailyEntries()
        setEntries(allEntries)
        calculateStats(allEntries)
        setRecentEntries(allEntries.slice(0, 5))
    }

    const calculateStats = (allEntries) => {
        const now = new Date()
        const weekStart = new Date(now.setDate(now.getDate() - now.getDay()))
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)

        const thisWeekEntries = allEntries.filter(e => {
            const entryDate = new Date(e.date)
            return entryDate >= weekStart
        })

        const thisMonthEntries = allEntries.filter(e => {
            const entryDate = new Date(e.date)
            return entryDate >= monthStart
        })

        // Calculate streak
        let streak = 0
        const sortedEntries = [...allEntries].sort((a, b) => new Date(b.date) - new Date(a.date))
        const today = new Date().toISOString().split('T')[0]

        for (let i = 0; i < sortedEntries.length; i++) {
            const entryDate = new Date(sortedEntries[i].date)
            const expectedDate = new Date()
            expectedDate.setDate(expectedDate.getDate() - i)
            const expectedDateStr = expectedDate.toISOString().split('T')[0]

            if (sortedEntries[i].date === expectedDateStr) {
                streak++
            } else {
                break
            }
        }

        // Calculate missed days (last 30 days)
        const thirtyDaysAgo = new Date()
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
        const recentEntries = allEntries.filter(e => new Date(e.date) >= thirtyDaysAgo)
        const missedDays = 30 - recentEntries.length

        // Calculate averages
        const entriesWithRatings = allEntries.filter(e => e.night && (e.night.focus || e.night.energy || e.night.mood))
        const avgFocus = entriesWithRatings.length > 0
            ? entriesWithRatings.reduce((sum, e) => sum + (parseInt(e.night.focus) || 0), 0) / entriesWithRatings.length
            : 0
        const avgEnergy = entriesWithRatings.length > 0
            ? entriesWithRatings.reduce((sum, e) => sum + (parseInt(e.night.energy) || 0), 0) / entriesWithRatings.length
            : 0
        const avgMood = entriesWithRatings.length > 0
            ? entriesWithRatings.reduce((sum, e) => sum + (parseInt(e.night.mood) || 0), 0) / entriesWithRatings.length
            : 0

        setStats({
            totalEntries: allEntries.length,
            thisWeek: thisWeekEntries.length,
            thisMonth: thisMonthEntries.length,
            streak,
            missedDays: Math.max(0, missedDays),
            avgFocus: Math.round(avgFocus * 10) / 10,
            avgEnergy: Math.round(avgEnergy * 10) / 10,
            avgMood: Math.round(avgMood * 10) / 10
        })
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    }

    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="font-display text-3xl sm:text-4xl font-semibold mb-6 sm:mb-8" style={{ color: 'var(--text-accent)' }}>Dashboard</h1>

            {/* Quick Links - Mobile: smaller, Desktop: normal */}
            <div className="grid grid-cols-2 md:grid-cols-2 gap-4 mb-6 sm:mb-8">
                <Link
                    to="/timeline"
                    className="backdrop-blur-sm border rounded-lg p-4 sm:p-6 transition-all hover:shadow-lg group"
                    style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
                    onMouseEnter={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                    onMouseLeave={(e) => e.target.style.borderColor = 'var(--border-color)'}
                >
                    <h2 className="font-display text-base sm:text-xl font-semibold mb-1 sm:mb-2 group-hover:opacity-80 transition-opacity" style={{ color: 'var(--text-accent)' }}>Timeline</h2>
                    <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>View your journey</p>
                </Link>
                <Link
                    to="/databank"
                    className="backdrop-blur-sm border rounded-lg p-4 sm:p-6 transition-all hover:shadow-lg group"
                    style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}
                    onMouseEnter={(e) => e.target.style.borderColor = 'var(--border-hover)'}
                    onMouseLeave={(e) => e.target.style.borderColor = 'var(--border-color)'}
                >
                    <h2 className="font-display text-base sm:text-xl font-semibold mb-1 sm:mb-2 group-hover:opacity-80 transition-opacity" style={{ color: 'var(--text-accent)' }}>Databank</h2>
                    <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>Search entries</p>
                </Link>
            </div>

            {/* Stats Grid - Mobile: 2 columns, Desktop: 4 columns */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 sm:mb-8">
                <div className="backdrop-blur-sm border rounded-lg p-4 sm:p-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                    <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Total Entries</p>
                    <p className="font-display text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--color-burgundy)' }}>{stats.totalEntries}</p>
                </div>
                <div className="backdrop-blur-sm border rounded-lg p-4 sm:p-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                    <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>This Week</p>
                    <p className="font-display text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--color-burgundy)' }}>{stats.thisWeek}</p>
                </div>
                <div className="backdrop-blur-sm border rounded-lg p-4 sm:p-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                    <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Current Streak</p>
                    <p className="font-display text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--color-burgundy)' }}>{stats.streak} <span className="text-sm sm:text-base">days</span></p>
                </div>
                <div className="backdrop-blur-sm border rounded-lg p-4 sm:p-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                    <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Missed (30d)</p>
                    <p className="font-display text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--color-burgundy)' }}>{stats.missedDays}</p>
                </div>
            </div>

            {/* Averages - Mobile: 3 columns, Desktop: 3 columns */}
            <div className="grid grid-cols-3 gap-4 mb-6 sm:mb-8">
                <div className="backdrop-blur-sm border rounded-lg p-4 sm:p-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                    <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Avg Focus</p>
                    <div className="flex items-baseline gap-2">
                        <p className="font-display text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--text-accent)' }}>{stats.avgFocus}</p>
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>/10</span>
                    </div>
                </div>
                <div className="backdrop-blur-sm border rounded-lg p-4 sm:p-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                    <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Avg Energy</p>
                    <div className="flex items-baseline gap-2">
                        <p className="font-display text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--text-accent)' }}>{stats.avgEnergy}</p>
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>/10</span>
                    </div>
                </div>
                <div className="backdrop-blur-sm border rounded-lg p-4 sm:p-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                    <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>Avg Mood</p>
                    <div className="flex items-baseline gap-2">
                        <p className="font-display text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--text-accent)' }}>{stats.avgMood}</p>
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>/10</span>
                    </div>
                </div>
            </div>

            {/* Recent Entries */}
            <div className="backdrop-blur-sm border rounded-lg p-6 sm:p-8 mb-6" style={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border-color)' }}>
                <div className="flex justify-between items-center mb-4 sm:mb-6">
                    <h2 className="font-display text-xl sm:text-2xl font-semibold" style={{ color: 'var(--text-accent)' }}>Recent Entries</h2>
                    <Link to="/databank" className="text-sm hover:underline font-medium" style={{ color: 'var(--color-burgundy)' }}>
                        View All
                    </Link>
                </div>
                {recentEntries.length > 0 ? (
                    <div className="space-y-4">
                        {recentEntries.map((entry) => (
                            <div key={entry.id} className="border-b pb-3 sm:pb-4 last:border-0 last:pb-0" style={{ borderColor: 'var(--border-color)' }}>
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-0 mb-2">
                                    <p className="font-body text-xs sm:text-sm font-medium" style={{ color: 'var(--text-accent)' }}>{formatDate(entry.date)}</p>
                                    {entry.night && (entry.night.focus || entry.night.energy || entry.night.mood) && (
                                        <div className="flex gap-2 sm:gap-4 text-xs" style={{ color: 'var(--text-secondary)' }}>
                                            {entry.night.focus && <span>F:{entry.night.focus}</span>}
                                            {entry.night.energy && <span>E:{entry.night.energy}</span>}
                                            {entry.night.mood && <span>M:{entry.night.mood}</span>}
                                        </div>
                                    )}
                                </div>
                                {entry.morning && entry.morning.focus1 && (
                                    <p className="text-xs sm:text-sm truncate" style={{ color: 'var(--text-secondary)' }}>Focus: {entry.morning.focus1}</p>
                                )}
                                {entry.night && entry.night.accomplished1 && (
                                    <p className="text-xs sm:text-sm truncate mt-1" style={{ color: 'var(--text-secondary)' }}>✓ {entry.night.accomplished1}</p>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>No entries yet. Start your journal journey!</p>
                )}
            </div>
        </div>
    )
}

export default Dashboard

