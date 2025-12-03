import { useState, useEffect } from 'react'
import { useEntries } from '../hooks/useEntries'

function Timeline() {
    const { getAllDailyEntries } = useEntries()
    const [entries, setEntries] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadEntries()
    }, [])

    const loadEntries = async () => {
        setLoading(true)
        const allEntries = await getAllDailyEntries()
        // Sort by date descending
        const sorted = allEntries.sort((a, b) => new Date(b.date) - new Date(a.date))
        setEntries(sorted)
        setLoading(false)
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            weekday: 'short'
        })
    }

    const getMonthYear = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    }

    const groupByMonth = (entries) => {
        const grouped = {}
        entries.forEach(entry => {
            const monthYear = getMonthYear(entry.date)
            if (!grouped[monthYear]) {
                grouped[monthYear] = []
            }
            grouped[monthYear].push(entry)
        })
        return grouped
    }

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto">
                <h1 className="font-display text-4xl text-navy font-semibold mb-8">Timeline</h1>
                <p className="text-taupe">Loading...</p>
            </div>
        )
    }

    const groupedEntries = groupByMonth(entries)

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="font-display text-4xl text-navy font-semibold mb-8">Timeline</h1>

            {Object.keys(groupedEntries).length === 0 ? (
                <div className="bg-white/60 backdrop-blur-sm border border-stone/30 rounded-lg p-8 text-center">
                    <p className="text-taupe">No entries yet. Start your journal journey!</p>
                </div>
            ) : (
                <div className="space-y-12">
                    {Object.keys(groupedEntries).map((monthYear) => (
                        <div key={monthYear}>
                            <h2 className="font-display text-2xl text-burgundy font-semibold mb-6 sticky top-20 bg-cream py-2">
                                {monthYear}
                            </h2>
                            <div className="relative pl-8 border-l-2 border-stone/30">
                                {groupedEntries[monthYear].map((entry, index) => (
                                    <div key={entry.id || entry.date} className="mb-8 relative">
                                        <div className="absolute -left-12 top-1 w-3 h-3 bg-burgundy rounded-full border-2 border-cream"></div>
                                        <div className="bg-white/60 backdrop-blur-sm border border-stone/30 rounded-lg p-6">
                                            <div className="flex justify-between items-start mb-4">
                                                <p className="font-body text-sm font-medium text-navy">{formatDate(entry.date)}</p>
                                                {entry.night && (entry.night.focus || entry.night.energy || entry.night.mood) && (
                                                    <div className="flex gap-3 text-xs text-taupe">
                                                        {entry.night.focus && <span>F: {entry.night.focus}</span>}
                                                        {entry.night.energy && <span>E: {entry.night.energy}</span>}
                                                        {entry.night.mood && <span>M: {entry.night.mood}</span>}
                                                    </div>
                                                )}
                                            </div>

                                            {entry.morning && (
                                                <div className="mb-4">
                                                    <p className="text-taupe text-xs font-medium mb-2">Morning Focus</p>
                                                    <div className="space-y-1">
                                                        {entry.morning.focus1 && (
                                                            <p className="text-taupe text-sm">• {entry.morning.focus1}</p>
                                                        )}
                                                        {entry.morning.focus2 && (
                                                            <p className="text-taupe text-sm">• {entry.morning.focus2}</p>
                                                        )}
                                                        {entry.morning.focus3 && (
                                                            <p className="text-taupe text-sm">• {entry.morning.focus3}</p>
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                            {entry.night && (
                                                <div>
                                                    <p className="text-taupe text-xs font-medium mb-2">Accomplishments</p>
                                                    <div className="space-y-1">
                                                        {entry.night.accomplished1 && (
                                                            <p className="text-taupe text-sm">• {entry.night.accomplished1}</p>
                                                        )}
                                                        {entry.night.accomplished2 && (
                                                            <p className="text-taupe text-sm">• {entry.night.accomplished2}</p>
                                                        )}
                                                        {entry.night.accomplished3 && (
                                                            <p className="text-taupe text-sm">• {entry.night.accomplished3}</p>
                                                        )}
                                                    </div>
                                                    {entry.night.learned && (
                                                        <div className="mt-3 pt-3 border-t border-stone/20">
                                                            <p className="text-taupe text-xs font-medium mb-1">Learned</p>
                                                            <p className="text-taupe text-sm italic">{entry.night.learned}</p>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Timeline

