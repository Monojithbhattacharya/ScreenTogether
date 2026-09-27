import React from 'react'
import { FeatureLayoutConst, features } from '../../Constants'

const FeatureIcon = ({ type }) => {
    const icons = {
        users: (
            <svg className='w-7 h-7' viewBox='0 0 24 24' fill='currentColor'>
                <path d='M16 11a4 4 0 1 0-3.9-5A4 4 0 0 0 16 11ZM8 11a4 4 0 1 0-3.9-5A4 4 0 0 0 8 11Zm8 2c-2.2 0-4.2 1.1-5.4 2.8A6.9 6.9 0 0 0 6 13c-3.3 0-6 2.7-6 6v1h12v-1c0-1-.2-1.9-.6-2.8A6.8 6.8 0 0 1 16 15c3.3 0 6 2.2 6 5h2c0-3.9-3.6-7-8-7Z' />
            </svg>
        ),
        play: (
            <svg className='w-7 h-7' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                <path d='M7 4.5v15L19 12 7 4.5Z' strokeLinecap='round' strokeLinejoin='round' />
            </svg>
        ),
        chat: (
            <svg className='w-7 h-7' viewBox='0 0 24 24' fill='currentColor'>
                <path d='M20 3H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3v3l4-3h9a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm-12 8h2v2H8v-2Zm4 0h2v2h-2v-2Zm4 0h2v2h-2v-2Z' />
            </svg>
        ),
        mic: (
            <svg className='w-7 h-7' viewBox='0 0 24 24' fill='currentColor'>
                <path d='M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm7-3h-2a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21H8v2h8v-2h-3v-2.08A7 7 0 0 0 19 12Z' />
            </svg>
        )
    }
    return icons[type]
}

const Features = () => {
    return (
        <section className='w-full px-5 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-14 lg:py-16 text-white' id='features'>
            <div className='w-full max-w-325 mx-auto'>
                <div className='text-center'>
                    <p className='text-xs font-semibold uppercase tracking-widest text-violet-400'>
                        {FeatureLayoutConst.Title}
                    </p>
                    <h2 className='mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-100'>
                        {FeatureLayoutConst.Description}
                    </h2>
                </div>
                <div className='mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-9 sm:gap-10 lg:gap-8 xl:gap-12'>
                    {features.map((feature) => (
                        <article key={feature.title} className='flex flex-col items-center text-center'>
                            <div className={`w-16 h-16 sm:w-17 sm:h-17 flex items-center justify-center rounded-xl ${feature.iconClass}`}>
                                <FeatureIcon type={feature.icon} />
                            </div>
                            <h3 className='mt-4 text-base sm:text-lg font-semibold text-gray-100'>
                                {feature.title}
                            </h3>
                            <p className='mt-2 max-w-57.5 text-xs sm:text-sm leading-relaxed text-gray-400'>
                                {feature.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Features