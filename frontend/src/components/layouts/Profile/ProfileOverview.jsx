import React, { useRef } from 'react'
import { Camera, ImagePlus } from 'lucide-react'
import { ProfileConst } from '../../../Constants'

const ProfileOverview = ({
    user,
    friendsCount,
    watchedCount,
    createdCount,
    background,
    backgrounds,
    showBackgrounds,
    onFriendsClick,
    onBackgroundToggle,
    onBackgroundSelect,
    onProfileImageChange,
}) => {
    const fileInputRef = useRef(null)

    const handleImageChange = (event) => {
        const file = event.target.files?.[0]
        if (file) onProfileImageChange(file)
    }

    return (
        <section
            className='relative overflow-hidden rounded-xl border border-gray-800'
            style={{ background }}
        >
            <div className='absolute inset-0 bg-black/25' />
            <div className='relative px-5 py-6 sm:px-7'>
                <div className='flex items-center gap-4 sm:gap-5'>
                    <div className='relative shrink-0'>
                        <div className='flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 border-white/20 bg-linear-to-br from-violet-500 to-indigo-600 text-3xl font-semibold text-white shadow-lg sm:h-24 sm:w-24 sm:text-4xl'>
                            {user.profileImage ? (
                                <img
                                    src={user.profileImage}
                                    alt={user.name}
                                    className='h-full w-full object-cover'
                                />
                            ) : (
                                user.name.charAt(0).toUpperCase()
                            )}
                        </div>
                        <button
                            type='button'
                            onClick={() => fileInputRef.current?.click()}
                            className='absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0b121b] bg-violet-600 text-white shadow-md transition hover:bg-violet-500'
                            aria-label='Change profile picture'
                        >
                            <Camera size={13} />
                        </button>
                        <input
                            ref={fileInputRef}
                            type='file'
                            accept='image/*'
                            onChange={handleImageChange}
                            className='hidden'
                        />
                    </div>
                    <div className='min-w-0'>
                        <h1 className='text-xl font-semibold text-white sm:text-2xl'>
                            {user.name}
                        </h1>
                        <p className='mt-0.5 truncate text-xs text-gray-300 sm:text-sm'>
                            {user.userId}
                        </p>
                        <p className='mt-2 max-w-lg text-xs text-gray-200 sm:text-sm'>
                            {user.bio}
                        </p>
                    </div>
                </div>
                <div className='mt-5 flex items-center gap-6 sm:gap-10'>
                    <button
                        type='button'
                        onClick={onFriendsClick}
                        className='text-left transition hover:opacity-80'
                    >
                        <p className='text-base font-semibold text-white'>
                            {friendsCount}
                        </p>
                        <p className='text-[11px] text-gray-300'>
                            {ProfileConst.friends[0]}
                        </p>
                    </button>
                    <div>
                        <p className='text-base font-semibold text-white'>
                            {watchedCount}
                        </p>
                        <p className='text-[11px] text-gray-300'>
                            {ProfileConst.rooms[0]}
                        </p>
                    </div>
                    <div>
                        <p className='text-base font-semibold text-white'>
                            {createdCount}
                        </p>
                        <p className='text-[11px] text-gray-300'>
                            {ProfileConst.rooms[1]}
                        </p>
                    </div>
                </div>
                <div className='mt-5'>
                    <button
                        type='button'
                        onClick={onBackgroundToggle}
                        className='flex items-center gap-2 rounded-md border border-white/10 bg-black/10 px-3 py-1.5 text-xs text-gray-200 backdrop-blur-sm transition hover:bg-black/30'
                    >
                        <ImagePlus size={14} />
                        {ProfileConst.ChangeBackground}
                    </button>
                    {showBackgrounds && (
                        <div className='mt-3 flex flex-wrap gap-2'>
                            {backgrounds.map((item, index) => (
                                <button
                                    key={index}
                                    type='button'
                                    onClick={() => onBackgroundSelect(item)}
                                    aria-label={`Background ${index + 1}`}
                                    className='h-7 w-10 rounded-md border border-white/20 transition hover:scale-105'
                                    style={{ background: item }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}

export default ProfileOverview