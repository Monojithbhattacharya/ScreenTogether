import React from 'react'

const Button1 = ({ButtonName}) => {
    return (
        <button type='button' className='btn-1 border border-gray-600/70 rounded-xl w-24 sm:w-28 md:w-30 h-10 cursor-pointer hover:text-white text-sm'>{ButtonName}</button>
    )
}

export default Button1