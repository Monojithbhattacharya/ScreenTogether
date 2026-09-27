import React from 'react'
import { HowItWorksLayoutConst, steps } from '../../Constants'

const HowItWorksLayout = () => {
    return (
        <section className='w-full px-5 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-14 lg:py-16 text-white' id='steps'>
            <div className='w-full max-w-325 mx-auto'>
                <div className='text-center'>
                    <p className='text-xs font-semibold uppercase tracking-widest text-violet-400'>
                        {HowItWorksLayoutConst.Title}
                    </p>
                    <h2 className='mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-100'>
                        {HowItWorksLayoutConst.Description}
                    </h2>
                </div>
                <div className='mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-5 xl:gap-8'>
                    {steps.map((step, index) => (
                        <div key={step.number} className='relative flex flex-col items-center text-center'>
                            <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-600 text-lg font-semibold shadow-lg shadow-violet-900/20'>
                                {step.number}
                            </div>
                            <div className='mt-3'>
                                <h3 className='text-base sm:text-lg font-semibold text-gray-100'>
                                    {step.title}
                                </h3>
                                <p className='mt-1.5 mx-auto max-w-55 text-xs sm:text-sm leading-relaxed text-gray-400'>
                                    {step.description}
                                </p>
                            </div>
                            {index < steps.length - 1 && (
                                <span className='hidden lg:block absolute top-7 -right-2.5 xl:-right-3.75 text-3xl font-light text-gray-500'>
                                    →
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HowItWorksLayout