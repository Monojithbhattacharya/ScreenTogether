import React from 'react'
import appLogo from '../../assets/images/app-logo.png'
import { AppMotto, AppName, LandingFooterConst } from '../../Constants'

const LandingFooter = () => {
    return (
        <footer className='w-full border-t border-gray-800 bg-[#080d12] text-gray-400'>
            <div className='w-full max-w-350 mx-auto px-5 sm:px-8 lg:px-12 xl:px-16'>
                <div className='flex flex-col md:flex-row items-center justify-between gap-6 py-6'>
                    <div className='flex items-center gap-2'>
                        <img src={appLogo} alt='ScreenTogether logo' className='w-7 h-7 object-contain' />
                        <div>
                            <h2 className='text-xs sm:text-sm font-semibold text-gray-200'>
                                {AppName}
                            </h2>
                            <p className='text-[9px] sm:text-[10px] text-gray-500'>
                                {AppMotto}
                            </p>
                        </div>
                    </div>
                    <div className='flex items-center gap-4'>
                        <a href='https://www.linkedin.com/in/monojit-bhattacharya-m' aria-label='LinkedIn' className='text-gray-400 hover:text-white transition-colors'>
                            <svg className='w-4 h-4' viewBox='0 0 24 24' fill='currentColor'>
                                <path d='M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A2 2 0 1 0 5.25 7 2 2 0 0 0 5.25 3ZM20.44 13.41c0-3.47-1.85-5.09-4.32-5.09-1.99 0-2.88 1.1-3.38 1.87V8.5H9.36V20h3.38v-5.69c0-1.5.28-2.95 2.14-2.95 1.83 0 1.85 1.71 1.85 3.05V20h3.38l.33-6.59Z' />
                            </svg>
                        </a>
                        <a href='https://github.com/Monojithbhattacharya' aria-label='GitHub' className='text-gray-400 hover:text-white transition-colors'>
                            <svg className='w-4 h-4' viewBox='0 0 24 24' fill='currentColor'>
                                <path d='M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.48.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.76.84 1.23 1.91 1.23 3.22 0 4.6-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z' />
                            </svg>
                        </a>
                    </div>
                </div>
                <div className='border-t border-gray-800 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[9px] sm:text-[10px] text-gray-500'>
                    <p>
                        {LandingFooterConst.copyright[0]}{new Date().getFullYear()} {AppName}. {LandingFooterConst.copyright[1]}.
                    </p>
                    <p>
                        {LandingFooterConst.copyright[2]}
                        <span className='ml-1 text-violet-400'>♥</span>
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default LandingFooter