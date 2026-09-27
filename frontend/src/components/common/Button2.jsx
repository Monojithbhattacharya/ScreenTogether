import React from 'react'

const Button2 = ({ButtonName}) => {
    return (
        <button type='button' className='btn-2 border border-gray-600/70 rounded-xl w-32 sm:w-36 md:w-40 h-10 cursor-pointer hover:text-white text-sm font-semibold'>{ButtonName}</button>
    )
}

export default Button2