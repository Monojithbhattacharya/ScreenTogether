import React from 'react'
import { Plus, Link } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import ActionCard from './ActionCard'

const DashboardActions = () => {
    const navigate = useNavigate()

    return (
        <section className='mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2'>
            <ActionCard
                title='Create a Room'
                description='Start a private room and invite your friends.'
                icon={Plus}
                primary
                onClick={() => navigate('/create-room')}
            />
            <ActionCard
                title='Join a Room'
                description='Enter a Room ID and join instantly.'
                icon={Link}
                onClick={() => navigate('/join-room')}
            />
        </section>
    )
}

export default DashboardActions