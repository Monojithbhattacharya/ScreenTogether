import React, { useState } from 'react'
import ProfileOverview from '../Profile/ProfileOverview'
import ProfileInformation from '../Profile/ProfileInformation'
import { ProfileConst } from '../../../Constants'

const initialUser = {
    name: 'Alex',
    userId: 'i_am_alex',
    email: 'alex@example.com',
    bio: 'Movie lover. Better together! 🍿',
    memberSince: 'Mar 2025',
    profileImage: '',
}

const friends = [
    { id: 1, name: 'John', userId: 'john_movies'},
    { id: 2, name: 'Sarah', userId: 'sarah_21'},
    { id: 3, name: 'Mike', userId: 'mike_watch'},
    { id: 4, name: 'Emma', userId: 'emma_movies'},
]

const backgrounds = [
    'linear-gradient(120deg, #312e81, #4c1d95, #0f172a)',
    'linear-gradient(120deg, #0f766e, #164e63, #0f172a)',
    'linear-gradient(120deg, #1e3a8a, #3730a3, #111827)',
    'linear-gradient(120deg, #7c2d12, #9a3412, #171717)',
]

const defaultBackground = backgrounds[0]

const ProfilePage = () => {
    const [user, setUser] = useState(initialUser)
    const [formData, setFormData] = useState(initialUser)

    const [background, setBackground] = useState(() => {
        return localStorage.getItem('profileBackground') || defaultBackground
    })

    const [showBackgrounds, setShowBackgrounds] = useState(false)
    const [showFriends, setShowFriends] = useState(false)
    const [isEditing, setIsEditing] = useState(false)

    const updateField = (key, value) => {
        setFormData((prev) => ({
            ...prev,
            [key]: value,
        }))
    }

    const handleProfileImageChange = (file) => {
        if (!file) return

        const imageUrl = URL.createObjectURL(file)

        setUser((prev) => ({
            ...prev,
            profileImage: imageUrl,
        }))
    }

    const handleBackgroundChange = (value) => {
        setBackground(value)
        localStorage.setItem('profileBackground', value)
        setShowBackgrounds(false)
    }

    const startEditing = () => {
        setFormData(user)
        setIsEditing(true)
    }

    const cancelEditing = () => {
        setFormData(user)
        setIsEditing(false)
    }

    const saveProfile = () => {
        setUser(formData)
        setIsEditing(false)
    }

    return (
        <main className='w-full'>
            <div className='mx-auto w-full max-w-5xl space-y-4'>
                <ProfileOverview
                    user={user}
                    friendsCount={friends.length}
                    watchedCount={24}
                    createdCount={8}
                    background={background}
                    backgrounds={backgrounds}
                    showBackgrounds={showBackgrounds}
                    onFriendsClick={() => setShowFriends(true)}
                    onBackgroundToggle={() =>
                        setShowBackgrounds((value) => !value)
                    }
                    onBackgroundSelect={handleBackgroundChange}
                    onProfileImageChange={handleProfileImageChange}
                />
                <ProfileInformation
                    user={user}
                    formData={formData}
                    isEditing={isEditing}
                    onChange={updateField}
                    onEdit={startEditing}
                    onCancel={cancelEditing}
                    onSave={saveProfile}
                />
            </div>
            {showFriends && (
                <div
                    className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm'
                    onClick={() => setShowFriends(false)}
                >
                    <div
                        className='w-full max-w-md overflow-hidden rounded-xl border border-gray-700 bg-[#0b121b] shadow-2xl'
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className='flex items-center justify-between border-b border-gray-800 px-5 py-4'>
                            <div>
                                <h2 className='text-sm font-semibold text-white'>
                                    {ProfileConst.friends[0]}
                                </h2>
                                <p className='mt-1 text-[11px] text-gray-500'>
                                    {friends.length} {ProfileConst.friends[1]}
                                </p>
                            </div>
                            <button
                                type='button'
                                onClick={() => setShowFriends(false)}
                                className='flex h-8 w-8 items-center justify-center rounded-md text-gray-400 transition hover:bg-white/5 hover:text-white'
                                aria-label='Close friends'
                            >
                                ✕
                            </button>
                        </div>
                        <div className='max-h-96 overflow-y-auto p-2'>
                            {friends.map((friend) => (
                                <div
                                    key={friend.id}
                                    className='flex items-center gap-3 rounded-lg px-3 py-3 transition hover:bg-white/5'
                                >
                                    <div className='relative shrink-0'>
                                        <div className='flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-violet-500 to-indigo-600 text-sm font-semibold text-white'>
                                            {friend.name
                                                .charAt(0)
                                                .toUpperCase()}
                                        </div>
                                    </div>
                                    <div className='min-w-0'>
                                        <p className='truncate text-xs font-medium text-gray-200'>
                                            {friend.name}
                                        </p>
                                        <p className='truncate text-[10px] text-gray-500'>
                                            @{friend.userId}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </main>
    )
}

export default ProfilePage