import { useState, useEffect } from 'react'
import { useEntries } from '../hooks/useEntries'
import { Link } from 'react-router-dom'

function Databank() {
    const { getAllDailyEntries } = useEntries()
    const [entries, setEntries] = useState([])
    const [filteredEntries, setFilteredEntries] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [filterType, setFilterType] = useState('all')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadEntries()
    }, [])

    useEffect(() => {
        filterEntries()
    }, [searchTerm, filterType, entries])

    const loadEntries = async () => {
        setLoading(true)
        const allEntries = await getAllDailyEntries()
        const sorted = allEntries.sort((a, b) => new Date(b.date) - new Date(a.date))
        setEntries(sorted)
        setFilteredEntries(sorted)
        setLoading(false)
    }

    const filterEntries = () => {
        let filtered = [...entries]

        // Filter by type
        if (filterType === 'with-ratings') {
            filtered = filtered.filter(e => e.night && (e.night.focus || e.night.energy || e.night.mood))
        } else if (filterType === 'with-focus') {
            filtered = filtered.filter(e => e.morning && (e.morning.focus1 || e.morning.focus2 || e.morning.focus3))
        } else if (filterType === 'with-accomplishments') {
            filtered = filtered.filter(e => e.night && (e.night.accomplished1 || e.night.accomplished2 || e.night.accomplished3))
        }

        // Search filter
        if (searchTerm) {
            const term = searchTerm.toLowerCase()
            filtered = filtered.filter(entry => {
                const morningText = entry.morning
                    ? `${entry.morning.focus1 || ''} ${entry.morning.focus2 || ''} ${entry.morning.focus3 || ''} ${entry.morning.whyMatter || ''} ${entry.morning.notDo || ''}`.toLowerCase()
                    : ''
                const nightText = entry.night
                    ? `${entry.night.accomplished1 || ''} ${entry.night.accomplished2 || ''} ${entry.night.accomplished3 || ''} ${entry.night.learned || ''} ${entry.night.drained || ''} ${entry.night.adjust || ''}`.toLowerCase()
                    : ''
                return morningText.includes(term) || nightText.includes(term) || entry.date.includes(term)
            })
        }

        setFilteredEntries(filtered)
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        })
    }

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto">
                <h1 className="font-display text-4xl text-navy font-semibold mb-8">Databank</h1>
                <p className="text-taupe">Loading...</p>
            </div>
        )
    }

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="font-display text-4xl text-navy font-semibold">Databank</h1>
                <p className="text-taupe text-sm">{filteredEntries.length} entries</p>
            </div>

            {/* Filters */}
            <div className="bg-white/60 backdrop-blur-sm border border-stone/30 rounded-lg p-6 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                    <input
                        type="text"
                        placeholder="Search entries..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-1 px-4 py-2.5 border border-stone/40 rounded-lg bg-white/90 font-body text-sm focus:outline-none focus:border-burgundy/50"
                    />
                    <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="px-4 py-2.5 border border-stone/40 rounded-lg bg-white/90 font-body text-sm focus:outline-none focus:border-burgundy/50"
                    >
                        <option value="all">All Entries</option>
                        <option value="with-ratings">With Ratings</option>
                        <option value="with-focus">With Focus</option>
                        <option value="with-accomplishments">With Accomplishments</option>
                    </select>
                </div>
            </div>

            {/* Entries Grid */}
            {filteredEntries.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredEntries.map((entry) => (
                        <Link
                            key={entry.id || entry.date}
                            to={`/daily?date=${entry.date}`}
                            className="bg-white/60 backdrop-blur-sm border border-stone/30 rounded-lg p-6 hover:border-burgundy/50 transition-all hover:shadow-lg"
                        >
                            <div className="flex justify-between items-start mb-3">
                                <p className="font-body text-sm font-medium text-navy">{formatDate(entry.date)}</p>
                                {entry.night && (entry.night.focus || entry.night.energy || entry.night.mood) && (
                                    <div className="flex gap-2 text-xs text-taupe">
                                        {entry.night.focus && <span>F:{entry.night.focus}</span>}
                                        {entry.night.energy && <span>E:{entry.night.energy}</span>}
                                        {entry.night.mood && <span>M:{entry.night.mood}</span>}
                                    </div>
                                )}
                            </div>

                            {entry.morning && entry.morning.focus1 && (
                                <p className="text-taupe text-sm mb-2 line-clamp-1">Focus: {entry.morning.focus1}</p>
                            )}
                            {entry.night && entry.night.accomplished1 && (
                                <p className="text-taupe text-sm line-clamp-1">✓ {entry.night.accomplished1}</p>
                            )}
                            {entry.night && entry.night.learned && (
                                <p className="text-taupe text-xs mt-2 line-clamp-2 italic">{entry.night.learned}</p>
                            )}
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="bg-white/60 backdrop-blur-sm border border-stone/30 rounded-lg p-8 text-center">
                    <p className="text-taupe">
                        {searchTerm || filterType !== 'all'
                            ? 'No entries match your filters.'
                            : 'No entries yet. Start your journal journey!'}
                    </p>
                </div>
            )}
        </div>
    )
}

export default Databank

