import React from 'react'
import LandingHeader from '../components/layouts/LandingHeader'
import Button2 from '../components/common/Button2'
import { AppDescription, LandingPageConst } from '../Constants'
import Features from '../components/layouts/Features'
import HowItWorksLayout from '../components/layouts/HowItWorksLayout'
import LandingFooter from '../components/layouts/LandingFooter'
import LandingPageVideoPreview from '../components/layouts/LandingPageVideoPreview'
import { useScrollToSection } from '../hooks/useScrollToSection'

const LandingPage = () => {

    return (
        <>
            <LandingHeader />
            <section className='min-h-[calc(100vh-90px)] px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-8 lg:py-10 flex items-center overflow-hidden'>
                <div className='w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-14 xl:gap-20'>
                    <div className='order-1 lg:order-2 relative w-full'>
                        <div className='hidden lg:block absolute -top-12 right-5 text-right font-[cursive] text-base text-gray-300 -rotate-12'>
                            {LandingPageConst.HangingText.map((text) => (
                                <div key={text}>
                                    {text}
                                </div>
                            ))}
                        </div>
                        <div className='w-full max-w-150 lg:ml-auto rounded-xl border border-gray-700/80 bg-[#111820] overflow-hidden shadow-2xl shadow-black/40'>
                            <div className='h-9 flex items-center gap-1.5 border-b border-gray-800 bg-[#141b24] px-3'>
                                <span className='w-2.5 h-2.5 rounded-full bg-red-400' />
                                <span className='w-2.5 h-2.5 rounded-full bg-yellow-400' />
                                <span className='w-2.5 h-2.5 rounded-full bg-green-400' />
                            </div>
                            <div className='grid grid-cols-1 md:grid-cols-[1fr_165px] gap-2.5 bg-[#0d131a] p-3'>
                                <LandingPageVideoPreview />
                                <div className='hidden md:flex flex-col rounded-lg bg-[#121922] p-2.5 min-h-46.25'>
                                    <div className='flex-1 space-y-3'>
                                        {[
                                            ['👨🏻', 'Peter', 'This scene is amazing!'],
                                            ['👩🏻', 'Gwen', 'Totally!'],
                                            ['👨🏻', 'Hary', "spiderman!!"]
                                        ].map(([avatar, name, message]) => (
                                            <div key={name} className='flex gap-1.5'>
                                                <span className='w-6 h-6 shrink-0 flex items-center justify-center rounded-full bg-orange-200 text-xs'>{avatar}</span>
                                                <div>
                                                    <p className='text-[10px] font-semibold'>{name}</p>
                                                    <p className='my-1 rounded-md bg-[#293545] px-2 py-1.5 text-[10px] text-gray-200'>{message}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className='flex rounded-md bg-[#202b3a] px-2 py-1.5 text-[10px] text-gray-500'>
                                        {LandingPageConst.typing}
                                        <span className='ml-auto text-gray-200'>➤</span>
                                    </div>
                                </div>
                            </div>
                            <div className='flex gap-3 bg-[#0d131a] px-4 py-3'>
                                {['👨🏻', '👩🏻', '👨🏻'].map((avatar, i) => (
                                    <span key={i} className='w-9 h-9 flex items-center justify-center rounded-full border-2 border-gray-300/50 bg-violet-200 text-sm'>
                                        {avatar}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className='order-2 lg:order-1 w-full max-w-155'>
                        <p className='mb-3 text-xs sm:text-sm font-semibold uppercase tracking-widest text-violet-400'>
                            {LandingPageConst.motto}
                        </p>
                        <h1 className='text-4xl sm:text-5xl xl:text-[56px] font-bold leading-[1.05] tracking-tight text-gray-100'>
                            {LandingPageConst.highlighttext.map((text) => (
                                <div key={text}>
                                    {text}
                                </div>
                            ))}
                        </h1>
                        <p className='mt-5 max-w-135 text-sm sm:text-base lg:text-lg leading-relaxed text-gray-300'>
                            {AppDescription}
                        </p>
                        <div className='mt-6 flex gap-3 text-gray-200/90'>
                            <Button2 ButtonName={LandingPageConst.ButtonNames[1]} />
                            <button className='h-10 px-7 rounded-xl border border-gray-500 hover:border-gray-300 text-sm font-semibold transition hover:text-white' onClick={() => useScrollToSection('steps')}>
                                <span className='mr-2'>▶</span> See How It Works
                            </button>
                        </div>
                        <div className='mt-5 flex flex-wrap gap-x-3 gap-y-2 text-xs sm:text-sm text-gray-300'>
                            <span>100% private</span>
                            <span>•</span>
                            <span>No video uploads</span>
                            <span>•</span>
                            <span>Free to start</span>
                        </div>
                    </div>

                </div>
            </section>
            <Features />
            <HowItWorksLayout />
            <LandingFooter />
        </>
    )
}

export default LandingPage
