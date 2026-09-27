import React from 'react'
import { AppMotto, AppName } from '../../Constants'

const Footer = () => {
    return (
        <footer className='border-t border-gray-900/70 px-4 py-6 sm:px-6 lg:px-8 md:pl-59.5'>
            <div className='mx-auto flex w-full max-w-350 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                <div>
                    <h3 className='text-sm font-semibold text-gray-200'>
                        ScreenTogether
                    </h3>
                    <p className='mt-1 text-xs text-gray-500'>
                        {AppMotto}
                    </p>
                </div>
                <div className='flex flex-wrap items-center gap-5 text-xs text-gray-400'>
                    <button className='hover:text-white'>Help</button>
                    <button className='hover:text-white'>Privacy</button>
                    <button className='hover:text-white'>Terms</button>
                    <span>
                        © {new Date().getFullYear()} {AppName}
                    </span>
                </div>
            </div>
        </footer>
    )
}

export default Footer