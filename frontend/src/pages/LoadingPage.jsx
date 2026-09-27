import React from 'react'

const LoadingPage = () => {
    return (
        <main className='min-h-screen w-full bg-[#08031b] flex items-center justify-center'>
            <div className='h-10 w-10 animate-spin rounded-full border-4 border-gray-700 border-t-violet-500' />
        </main>
    )
}

export default LoadingPage