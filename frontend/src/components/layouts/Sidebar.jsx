import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import appLogo from '../../assets/images/app-logo.png'
import { AppName, SidebarNavigation } from '../../Constants'

const Sidebar = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const [open, setOpen] = useState(false)

    const handleNavigate = (path) => {
        navigate(path)
        setOpen(false)
    }

    return (
        <>
            <button
                type='button'
                onClick={() => setOpen(true)}
                className='fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-lg border border-gray-800 bg-[#0d131d] text-gray-300 md:hidden'
            >
                <Menu size={20} />
            </button>
            {open && (
                <button
                    type='button'
                    aria-label='Close sidebar'
                    onClick={() => setOpen(false)}
                    className='fixed inset-0 z-40 bg-black/60 md:hidden'
                />
            )}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-59.5 flex-col bg-[#0b111a] transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'
                    } md:translate-x-0`}
            >
                <div className='flex h-19 items-center border-b border-gray-900/70 px-5'>
                    <img
                        src={appLogo}
                        alt='ScreenTogether'
                        className='h-9 w-9 object-contain'
                    />
                    <span className='ml-2.5 text-lg font-semibold text-gray-100'>
                        {AppName}
                    </span>
                    <button
                        type='button'
                        onClick={() => setOpen(false)}
                        className='ml-auto text-gray-500 md:hidden'
                    >
                        <X size={20} />
                    </button>
                </div>
                <nav className='flex-1 px-3 py-5 border-r border-gray-900/80'>
                    <div className='space-y-1.5'>
                        {SidebarNavigation.map(({ label, icon: Icon, path }) => {
                            const active = location.pathname === path
                            return (
                                <button
                                    key={path}
                                    type='button'
                                    onClick={() => handleNavigate(path)}
                                    className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm transition ${active
                                        ? 'bg-linear-to-r from-indigo-700/70 to-violet-700/60 text-white shadow-lg shadow-violet-950/20'
                                        : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-100'
                                        }`}
                                >
                                    <Icon size={20} strokeWidth={1.8} />
                                    <span>{label}</span>
                                </button>
                            )
                        })}
                    </div>
                </nav>
            </aside>
        </>
    )
}

export default Sidebar