import React, { useEffect, useMemo, useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight, Search, Users, Video } from 'lucide-react'
import { RecentroomsConst } from '../../../Constants'

const ROOMS_PER_PAGE = 4

const RecentRoomsCard = ({ rooms , page}) => {
    const [currentPage, setCurrentPage] = useState(1)
    const [isTransitioning, setIsTransitioning] = useState(false)

    const totalPages = Math.max(
        Math.ceil(rooms.length / ROOMS_PER_PAGE),
        1
    )

    useEffect(() => {
        setCurrentPage(1)
    }, [rooms])

    const paginatedRooms = useMemo(() => {
        const startIndex = (currentPage - 1) * ROOMS_PER_PAGE

        return rooms.slice(
            startIndex,
            startIndex + ROOMS_PER_PAGE
        )
    }, [rooms, currentPage])

    const pageNumbers = Array.from(
        { length: totalPages },
        (_, index) => index + 1
    )

    const changePage = (page) => {
        if (
            page === currentPage ||
            page < 1 ||
            page > totalPages ||
            isTransitioning
        ) {
            return
        }

        setIsTransitioning(true)

        window.setTimeout(() => {
            setCurrentPage(page)

            window.setTimeout(() => {
                setIsTransitioning(false)
            }, 80)
        }, 120)
    }

    const showEmptyState = rooms.length === 0

    return (
        <div className={`overflow-hidden ${page === 'Dashboard' ? 'rounded-none' : 'rounded-2xl mt-3'} border border-white/10 bg-[#0f1722] shadow-[0_15px_50px_rgba(0,0,0,0.2)]`}>
            {/* Table Header */}
            <div className='hidden h-14.5 grid-cols-[minmax(260px,2fr)_120px_150px_100px_130px] items-center gap-4 border-b border-white/10 bg-[#131d29] px-5 md:grid'>
                <span className='text-[10px] font-bold uppercase tracking-[0.12em] text-gray-400'>
                    {RecentroomsConst.cardtableheader[0]}
                </span>
                <span className='text-[10px] font-bold uppercase tracking-[0.12em] text-gray-400'>
                    {RecentroomsConst.cardtableheader[1]}
                </span>
                <span className='text-[10px] font-bold uppercase tracking-[0.12em] text-gray-400'>
                    {RecentroomsConst.cardtableheader[2]}
                </span>
                <span className='text-[10px] font-bold uppercase tracking-[0.12em] text-gray-400'>
                    {RecentroomsConst.cardtableheader[3]}
                </span>
                <span className='text-[10px] font-bold uppercase tracking-[0.12em] text-gray-400'>
                    {RecentroomsConst.cardtableheader[4]}
                </span>
            </div>
            {/* Fixed Table Body */}
            <div className='relative min-h-81 overflow-hidden'>
                {/* Empty State */}
                {showEmptyState ? (
                    <div className='absolute inset-0 flex flex-col items-center justify-center px-6 text-center'>
                        <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400'>
                            <Search size={19} />
                        </div>
                        <h2 className='mt-4 text-sm font-bold text-white'>
                            No rooms found
                        </h2>
                        <p className='mt-1.5 text-xs text-gray-500'>
                            Try another room name or change the filter.
                        </p>
                    </div>
                ) : (
                    <div
                        className={`transition-all duration-300 ease-out ${
                            isTransitioning
                                ? 'translate-y-1 opacity-0 blur-[1px]'
                                : 'translate-y-0 opacity-100 blur-0'
                        }`}
                    >
                        {/* Desktop Rows */}
                        <div className='hidden md:block'>
                            {paginatedRooms.map((room, index) => (
                                <div
                                    key={room.id}
                                    className={`group h-20.25 border-b border-white/2 transition-colors duration-200 ${
                                        index % 2 === 0
                                            ? 'bg-[#0f1722]'
                                            : 'bg-[#111a26]'
                                    } hover:bg-[#172233]`}
                                >
                                    <div className='grid h-full grid-cols-[minmax(260px,2fr)_120px_150px_100px_130px] items-center gap-4 px-5'>
                                        {/* Room */}
                                        <div className='flex min-w-0 items-center gap-3'>
                                            <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/15 bg-violet-500/10 text-violet-400 transition-all duration-200 group-hover:border-violet-500/30 group-hover:bg-violet-500/15 group-hover:scale-105'>
                                                <Video size={17} />
                                            </div>
                                            <div className='min-w-0'>
                                                <p className='truncate text-sm font-bold tracking-tight text-white'>
                                                    {room.name}
                                                </p>
                                                <p className='mt-1 text-[10px] font-medium text-gray-500'>
                                                    {RecentroomsConst.roomId}
                                                    {String(room.id).padStart(
                                                        4,
                                                        '0'
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                        {/* Activity */}
                                        <div>
                                            <span
                                                className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-bold ${
                                                    room.type === 'Created'
                                                        ? 'border-violet-500/20 bg-violet-500/10 text-violet-300'
                                                        : 'border-cyan-500/20 bg-cyan-500/10 text-cyan-300'
                                                }`}
                                            >
                                                <span
                                                    className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
                                                        room.type === 'Created'
                                                            ? 'bg-violet-400'
                                                            : 'bg-cyan-400'
                                                    }`}
                                                />
                                                {room.type}
                                            </span>
                                        </div>
                                        {/* Created By */}
                                        <p className='truncate text-xs font-semibold text-gray-200'>
                                            {room.createdBy}
                                        </p>
                                        {/* People */}
                                        <div className='flex items-center gap-2'>
                                            <div className='flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 text-gray-400'>
                                                <Users size={13} />
                                            </div>
                                            <span className='text-xs font-semibold text-gray-200'>
                                                {room.participants}
                                            </span>
                                        </div>
                                        {/* Date */}
                                        <div className='flex items-center gap-2'>
                                            <CalendarDays
                                                size={13}
                                                className='text-gray-500'
                                            />
                                            <span className='text-[11px] font-medium text-gray-400'>
                                                {room.date}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {/* Reserved Rows */}
                            {Array.from({
                                length:
                                    ROOMS_PER_PAGE -
                                    paginatedRooms.length,
                            }).map((_, index) => (
                                <div
                                    key={`desktop-empty-${index}`}
                                    className='h-20.25 border-b border-white/2 bg-[#0f1722]'
                                    aria-hidden='true'
                                />
                            ))}
                        </div>
                        {/* Mobile Rows */}
                        <div className='md:hidden'>
                            {paginatedRooms.map((room) => (
                                <div
                                    key={room.id}
                                    className='h-35 border-b border-white/2 bg-[#0f1722] p-4 transition-colors duration-200 hover:bg-[#172233]'
                                >
                                    <div className='flex items-start gap-3'>
                                        <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/15 bg-violet-500/10 text-violet-400'>
                                            <Video size={16} />
                                        </div>
                                        <div className='min-w-0 flex-1'>
                                            <div className='flex items-start justify-between gap-3'>
                                                <div className='min-w-0'>
                                                    <p className='truncate text-sm font-bold text-white'>
                                                        {room.name}
                                                    </p>
                                                    <p className='mt-1 text-[10px] text-gray-500'>
                                                        {RecentroomsConst.roomId}
                                                        {String(
                                                            room.id
                                                        ).padStart(4, '0')}
                                                    </p>
                                                </div>
                                                <span
                                                    className={`shrink-0 rounded-full border px-2.5 py-1 text-[9px] font-bold ${
                                                        room.type === 'Created'
                                                            ? 'border-violet-500/20 bg-violet-500/10 text-violet-300'
                                                            : 'border-cyan-500/20 bg-cyan-500/10 text-cyan-300'
                                                    }`}
                                                >
                                                    {room.type}
                                                </span>
                                            </div>
                                            <div className='mt-4 grid grid-cols-2 gap-3 border-t border-white/8 pt-3'>
                                                <div>
                                                    <p className='text-[9px] font-semibold uppercase tracking-wider text-gray-600'>
                                                        {RecentroomsConst.cardtableheader[2]}
                                                    </p>
                                                    <p className='mt-1 truncate text-xs font-semibold text-gray-200'>
                                                        {room.createdBy}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className='text-[9px] font-semibold uppercase tracking-wider text-gray-600'>
                                                        {RecentroomsConst.cardtableheader[3]}
                                                    </p>
                                                    <p className='mt-1 text-xs font-semibold text-gray-200'>
                                                        {room.participants}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className='text-[9px] font-semibold uppercase tracking-wider text-gray-600'>
                                                        {RecentroomsConst.cardtableheader[4]}
                                                    </p>
                                                    <p className='mt-1 truncate text-xs font-medium text-gray-300'>
                                                        {room.date}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {/* Reserved Mobile Rows */}
                            {Array.from({
                                length:
                                    ROOMS_PER_PAGE -
                                    paginatedRooms.length,
                            }).map((_, index) => (
                                <div
                                    key={`mobile-empty-${index}`}
                                    className='h-35 border-b border-white/7 bg-[#0f1722]'
                                    aria-hidden='true'
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
            {/* Pagination */}
            <div className='flex h-14.5 items-center justify-between border-t border-white/10 bg-[#131d29] px-4 sm:px-5'>
                <p className='text-[10px] font-medium text-gray-500'>
                    {rooms.length > 0
                        ? `Page ${currentPage} of ${totalPages}`
                        : 'No results'}
                </p>
                {totalPages > 1 && (
                    <div className='flex items-center gap-1.5'>
                        {/* Previous */}
                        <button
                            type='button'
                            onClick={() =>
                                changePage(currentPage - 1)
                            }
                            disabled={
                                currentPage === 1 ||
                                isTransitioning
                            }
                            className='flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition-all duration-200 hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-30'
                            aria-label='Previous page'
                        >
                            <ChevronLeft size={15} />
                        </button>
                        {/* Page Numbers */}
                        {pageNumbers.map((page) => (
                            <button
                                key={page}
                                type='button'
                                onClick={() => changePage(page)}
                                disabled={isTransitioning}
                                className={`flex h-8 min-w-8 items-center justify-center rounded-lg px-2 text-[11px] font-semibold transition-all duration-200 ${
                                    currentPage === page
                                        ? 'bg-violet-500 text-white shadow-lg shadow-violet-500/20'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }`}
                            >
                                {page}
                            </button>
                        ))}
                        {/* Next */}
                        <button
                            type='button'
                            onClick={() =>
                                changePage(currentPage + 1)
                            }
                            disabled={
                                currentPage === totalPages ||
                                isTransitioning
                            }
                            className='flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition-all duration-200 hover:border-violet-500/30 hover:bg-violet-500/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-30'
                            aria-label='Next page'
                        >
                            <ChevronRight size={15} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default RecentRoomsCard