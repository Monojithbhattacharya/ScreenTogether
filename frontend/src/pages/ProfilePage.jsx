import React from 'react'
import AppLayout from '../components/layouts/AppLayout'
import Profile from '../components/layouts/Profile/Profile'

const ProfilePage = () => {
    return (
        <AppLayout children={<Profile />}>
        </AppLayout>
    )
}

export default ProfilePage