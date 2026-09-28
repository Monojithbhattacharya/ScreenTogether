import React from 'react'
import { UsersRound, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { RecentRoomLayout } from '../../../Constants'
import RecentRoomsCard from '../RecentRooms/RecentroomsCard'
import Dashboard from './Dashboard'

const RecentRooms = () => {
    const navigate = useNavigate()

    const rooms = [
        // {
        //     id: 1,
        //     name: 'Friday Movie Night',
        //     type: 'Created',
        //     createdBy: 'Alex',
        //     participants: 5,
        //     lastActive: '12 min ago',
        //     date: 'Sep 28, 2026',
        // }
    ]

    return (
        <section className='mt-5 overflow-hidden rounded-xl border border-gray-800 bg-[#0d141d]'>
            <div className='flex items-center justify-between border-b border-gray-800/70 px-5 py-4'>
                <h2 className='text-base font-semibold text-gray-100'>
                    {RecentRoomLayout.info[3]}
                </h2>
                <button
                    type='button'
                    onClick={() => navigate('/recentrooms')}
                    className='text-sm text-violet-400 transition hover:text-violet-300'
                >
                    {RecentRoomLayout.viewoption}
                </button>
            </div>
            {rooms.length === 0 ? (
                <div className='flex min-h-75 flex-col items-center justify-center px-5 text-center'>
                    <div className='flex h-16 w-16 items-center justify-center rounded-full bg-violet-500/15 text-violet-400'>
                        <UsersRound size={34} strokeWidth={1.5} />
                    </div>
                    <h3 className='mt-5 text-base font-semibold text-gray-100'>
                        {RecentRoomLayout.info[0]}
                    </h3>
                    <p className='mt-1.5 max-w-[320px] text-sm text-gray-400'>
                        {RecentRoomLayout.info[1]}
                    </p>
                    <button
                        type='button'
                        onClick={() => navigate('/create-room')}
                        className='mt-5 flex items-center gap-2 rounded-lg bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500'
                    >
                        <Plus size={17} />
                        {RecentRoomLayout.info[2]}
                    </button>
                </div>
            ) : (
                <RecentRoomsCard rooms={rooms} page={'Dashboard'}/>
            )}
        </section>
    )
}

export default RecentRooms