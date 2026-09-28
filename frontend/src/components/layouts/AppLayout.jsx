import React, { Children } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import Footer from './Footer'

const AppLayout = ({ children }) => {

    return (
        <div className='min-h-screen text-gray-100'>
            <Sidebar />
            <div className='min-h-screen md:pl-59.5'>
                <Header children={children} />
                <main className='w-full px-4 py-6 sm:px-6 lg:px-8 xl:px-9'>
                    <div className='mx-auto w-full max-w-350'>
                        {children}
                    </div>
                </main>
                <Footer />
            </div>
        </div>
    )
}

export default AppLayout