import React from 'react'
import { Search, Bell, ChevronDown } from 'lucide-react'

const Header = ({ children }) => {

    return (
        <header className='sticky top-0 z-30 h-19 border-b border-gray-900/70 bg-[#0b1018]/95 backdrop-blur-md'>
            <div className={`flex h-full items-center ${children.type.name === 'Dashboard' ? 'justify-between' : 'justify-end'} gap-4 px-4 pl-16 sm:px-6 sm:pl-16 md:px-7 md:pl-7 lg:px-8`}>
                <div className={`relative w-full max-w-102.5 ${children.type.name === 'Dashboard' ? 'block' : 'hidden'}`}>
                    <Search
                        size={19}
                        className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500'
                    />
                    <input
                        type='search'
                        placeholder='Search Rooms or Connections'
                        className='h-11 w-full rounded-lg border border-gray-800 bg-[#101722] pl-11 pr-4 text-sm text-gray-200 outline-none placeholder:text-gray-500 focus:border-violet-500/50'
                    />
                </div>
                <div className='flex shrink-0 items-center gap-4 sm:gap-5'>
                    <button
                        type='button'
                        className='relative text-gray-300 hover:text-white'
                    >
                        <Bell size={21} />
                        <span className='absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[#0b1018] bg-violet-500' />
                    </button>
                    <button
                        type='button'
                        className='flex items-center gap-2.5'
                    >
                        <span className='flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-medium'>
                            A
                        </span>
                        <span className='hidden text-sm text-gray-300 sm:block'>
                            Alex
                        </span>
                        <ChevronDown
                            size={16}
                            className='hidden text-gray-500 sm:block'
                        />
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Header