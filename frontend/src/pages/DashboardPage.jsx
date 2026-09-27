import React from 'react'
import AppLayout from '../components/layouts/AppLayout'
import Dashboard from '../components/layouts/Dashboard/Dashboard'

const DashboardPage = () => {
    return (
        <AppLayout children={<Dashboard />}>
        </AppLayout>
    )
}

export default DashboardPage