import React from 'react'
import DashboardHero from './DashboardHero'
import DashboardActions from './DashboardActions'
import RecentRooms from './RecentRooms'

const Dashboard = () => {
    return (
        <div>
            <DashboardHero />
            <DashboardActions />
            <RecentRooms />
        </div>
    )
}

export default Dashboard