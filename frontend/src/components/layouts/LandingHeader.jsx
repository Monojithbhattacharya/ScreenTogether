import React from 'react'
import Button1 from '../common/Button1'
import Button2 from '../common/Button2'
import appLogo from '../../assets/images/app-logo.png'
import { AppName} from '../../Constants'
import { LandingPageConst } from '../../Constants'
import { useScrollToSection } from '../../hooks/useScrollToSection'

const LandingHeader = () => {
    return (
        <>
            <div className='main-h flex justify-between items-center border-0  md:border border-gray-900 rounded bg-none md:bg-linear-to-r from-gray-900/80 to-gray-900/80 m-1 p-2 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-15 sticky top-1 z-50'>
                <div className='left-h flex items-center gap-2 text-gray-200/90 shrink-0'>
                    <img src={appLogo} alt="App logo" width={60} height={60} className='w-12 h-12 sm:w-14 sm:h-14 md:w-15 md:h-15' />
                    <h1 className='text-xl font-semibold whitespace-nowrap'>{AppName}</h1>
                </div>
                <div className='centre-h hidden md:flex gap-6 lg:gap-10 items-center text-md text-gray-200/90'>
                    <a className='cursor-pointer hover:text-white hover:underline underline-offset-6 decoration-fuchsia-500' onClick={() => useScrollToSection('steps')}>{LandingPageConst.nav[0]}</a>
                    <a className='cursor-pointer hover:text-white hover:underline underline-offset-6 decoration-fuchsia-500' onClick={() => useScrollToSection('features')}>{LandingPageConst.nav[1]}</a>
                </div>
                <div className='right-h flex items-center gap-2 sm:gap-3 md:gap-5 font-semibold text-gray-200/90 shrink-0'>
                <Button1 ButtonName={LandingPageConst.ButtonNames[0]}/>
                <Button2 ButtonName={LandingPageConst.ButtonNames[1]}/>
                </div>
            </div>
        </>
    )
}

export default LandingHeader