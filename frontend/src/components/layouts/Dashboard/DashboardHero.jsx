import React from 'react'
import { DashboardHeroConst, Greetings } from '../../../Constants'

const DashboardHero = () => {
    const hour = new Date().getHours()
    const greeting = Greetings[hour < 12 ? 0 : hour < 18 ? 1 : 2]

    return (
        <section className='relative min-h-57.5 overflow-hidden rounded-2xl bg-[#080d15]'>
            <div className='absolute right-[8%] -top-7.5 h-56 w-56 rounded-full bg-violet-700/10 blur-3xl' />
            <div className='absolute right-[25%] -bottom-15 h-40 w-40 rounded-full bg-blue-600/10 blur-3xl' />
            <div className='absolute bottom-0 right-[8%] hidden h-32 w-[45%] sm:block'>
                <div className='absolute right-[18%] top-2 h-16 w-16 rounded-full bg-orange-300/20 blur-xl' />
                <div className='absolute right-[25%] top-1 h-20.5 w-36.25 rounded-md border-[5px] border-black bg-linear-to-br from-indigo-900 via-blue-900 to-slate-800 shadow-2xl'>
                    <div className='absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-200 shadow-[0_0_20px_rgba(255,200,100,0.7)]' />
                    <div className='absolute bottom-2 left-3 right-3 h-1 rounded-full bg-gray-600'>
                        <div className='h-full w-[40%] rounded-full bg-violet-500' />
                    </div>
                </div>
                <div className='absolute right-[35%] top-20.5 h-2 w-24 rounded-full bg-black/80' />
                <div className='absolute right-[7%] bottom-4'>
                    <div className='h-12 w-12 rounded-t-lg bg-orange-300/80 blur-[1px] shadow-[0_0_25px_rgba(251,146,60,0.25)]' />
                    <div className='mx-auto h-10 w-1 bg-gray-700' />
                    <div className='mx-auto h-1 w-12 rounded-full bg-gray-700' />
                </div>
                <div className='absolute bottom-0 left-[10%] right-0 h-12 rounded-t-2xl bg-[#111c2b]' />
                <div className='absolute bottom-8 left-[20%] h-10 w-24 rounded-t-xl bg-[#162337]' />
                <div className='absolute bottom-8 left-[50%] h-10 w-24 rounded-t-xl bg-[#162337]' />
            </div>
            <div className='relative z-10 flex min-h-57.5 items-center px-1 py-8 sm:px-3 lg:px-4'>
                <div className='max-w-142.5'>
                    <h1 className='text-3xl font-semibold tracking-tight text-gray-100 sm:text-4xl'>
                        {greeting}, Alex!
                    </h1>
                    <p className='mt-3 text-base text-gray-300 sm:text-lg'>
                        {DashboardHeroConst.info[0]}
                    </p>
                    <p className='mt-1.5 text-sm leading-relaxed text-gray-400 sm:text-base'>
                        {DashboardHeroConst.info[1]}
                    </p>
                </div>
            </div>
        </section>
    )
}

export default DashboardHero