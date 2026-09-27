import React from 'react'
import { ArrowRight } from 'lucide-react'

const ActionCard = ({
    title,
    description,
    icon: Icon,
    primary,
    onClick
}) => {
    return (
        <button
            type='button'
            onClick={onClick}
            className={`group flex min-h-27 w-full items-center gap-4 rounded-xl border p-4 text-left transition sm:p-5 ${
                primary
                    ? 'border-violet-700/40 bg-linear-to-r from-violet-900/50 to-indigo-900/30 hover:border-violet-500/60'
                    : 'border-gray-800 bg-[#101720] hover:border-gray-700 hover:bg-[#131b27]'
            }`}
        >
            <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${
                    primary
                        ? 'bg-violet-600 text-white'
                        : 'bg-slate-700/70 text-gray-300'
                }`}
            >
                <Icon size={27} />
            </div>
            <div className='min-w-0 flex-1'>
                <h3 className='text-base font-semibold text-gray-100'>
                    {title}
                </h3>
                <p className='mt-1 text-xs leading-relaxed text-gray-400 sm:text-sm'>
                    {description}
                </p>
            </div>
            <span className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-800/70 text-gray-300 transition group-hover:bg-violet-600 group-hover:text-white'>
                <ArrowRight size={19} />
            </span>
        </button>
    )
}

export default ActionCard