import React, { useMemo, useState } from 'react'
import { CalendarDays, Clock3, Filter, Search, Users, Video } from 'lucide-react'
import AppLayout from '../components/layouts/AppLayout'
import RecentRoomsCard from '../components/layouts/RecentRooms/RecentroomsCard'
import { RecentroomsConst } from '../Constants'

const rooms = [
    {
        id: 1,
        name: 'Friday Movie Night',
        type: 'Created',
        createdBy: 'Alex',
        participants: 5,
        lastActive: '12 min ago',
        date: 'Sep 28, 2026',
    }
]

const RecentRoomsPage = () => {
    const [search, setSearch] = useState('')
    const [activeFilter, setActiveFilter] = useState('All')

    const filteredRooms = useMemo(() => {
        const query = search.toLowerCase().trim()

        return rooms.filter((room) => {
            const matchesFilter =
                activeFilter === 'All' || room.type === activeFilter

            const matchesSearch =
                !query ||
                room.name.toLowerCase().includes(query) ||
                room.createdBy.toLowerCase().includes(query)

            return matchesFilter && matchesSearch
        })
    }, [search, activeFilter])

    return (
        <AppLayout>
            <main className='min-h-full bg-[#080c13] px-4 py-6 sm:px-6 lg:px-8'>
                <div className='mx-auto w-full max-w-6xl'>
                    <div className='flex items-center gap-3'>
                        <div className='flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-400 shadow-lg shadow-violet-500/5'>
                            <Clock3 size={18} />
                        </div>
                        <div>
                            <h1 className='text-xl font-bold tracking-tight text-white'>
                                {RecentroomsConst.page}
                            </h1>
                            <p className='mt-0.5 text-xs text-gray-400'>
                                {RecentroomsConst.info}
                            </p>
                        </div>
                    </div>
                    <div className='mt-7 flex flex-col gap-3 rounded-xl border border-white/8 bg-[#0d141e] p-3 shadow-lg shadow-black/10 sm:flex-row sm:items-center sm:justify-between'>
                        <div className='relative w-full sm:max-w-sm'>
                            <Search
                                size={16}
                                className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500'
                            />
                            <input
                                type='text'
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder='Search rooms or creators...'
                                className='h-10 w-full rounded-lg border border-white/8 bg-[#111a25] pl-9 pr-3 text-xs font-medium text-white outline-none transition placeholder:text-gray-500 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/10'
                            />
                        </div>
                        <div className='flex items-center gap-1.5'>
                            <Filter
                                size={15}
                                className='mr-1 text-gray-500'
                            />
                            {RecentroomsConst.filters.map((filter) => (
                                <button
                                    key={filter}
                                    type='button'
                                    onClick={() => setActiveFilter(filter)}
                                    className={`rounded-lg px-3.5 py-2 text-[11px] font-semibold transition ${activeFilter === filter
                                        ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                                        : 'border border-white/7 bg-[#111a25] text-gray-400 hover:border-violet-500/30 hover:text-white'
                                        }`}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className='mt-6 flex items-center justify-between'>
                        <div>
                            <span className='text-sm font-semibold text-gray-200'>
                                {filteredRooms.length}
                            </span>
                            <span className='ml-1.5 text-xs text-gray-500'>
                                {filteredRooms.length === 1 ? 'room' : 'rooms'}
                            </span>
                        </div>
                        <span className='text-[10px] font-medium uppercase tracking-wider text-gray-600'>
                            {RecentroomsConst.activity}
                        </span>
                    </div>
                </div>
                <RecentRoomsCard rooms={filteredRooms} page={'recentrooms'} />
            </main>
        </AppLayout>
    )
}

export default RecentRoomsPage