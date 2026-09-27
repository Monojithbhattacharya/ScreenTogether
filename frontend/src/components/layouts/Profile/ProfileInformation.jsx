import React from 'react'
import { Check, Pencil, UserRound, X } from 'lucide-react'
import { ProfileConst, ProfileInfoConst } from '../../../Constants'

const ProfileInformation = ({ user, formData, isEditing, onChange, onEdit, onCancel, onSave }) => {
    return (
        <section className='overflow-hidden rounded-xl border border-gray-800 bg-[#0b121b]'>
            <div className='flex items-center justify-between border-b border-gray-800 px-4 py-3.5 sm:px-5'>
                <div>
                    <h2 className='text-sm font-semibold text-gray-100'>
                        {ProfileInfoConst.info[0]}
                    </h2>
                    <p className='mt-0.5 text-[11px] text-gray-500'>
                        {ProfileInfoConst.info[1]}
                    </p>
                </div>
                {isEditing ? (
                    <div className='flex gap-2'>
                        <button
                            type='button'
                            onClick={onCancel}
                            className='flex items-center gap-1 rounded-md border border-gray-700 px-2.5 py-1.5 text-xs text-gray-400 transition hover:text-white'
                        >
                            <X size={13} />
                            {ProfileInfoConst.cancelbtn}
                        </button>
                        <button
                            type='button'
                            onClick={onSave}
                            className='flex items-center gap-1 rounded-md bg-violet-600 px-2.5 py-1.5 text-xs text-white transition hover:bg-violet-500'
                        >
                            <Check size={13} />
                            {ProfileInfoConst.savebtn}
                        </button>
                    </div>
                ) : (
                    <button
                        type='button'
                        onClick={onEdit}
                        className='flex items-center gap-1.5 rounded-md border border-gray-700 px-3 py-1.5 text-xs font-medium text-gray-300 transition hover:border-violet-500 hover:text-white'
                    >
                        <Pencil size={13} />
                        {ProfileInfoConst.editbtn}
                    </button>
                )}
            </div>
            {/* Fields */}
            <div className='grid grid-cols-1 sm:grid-cols-2'>
                {ProfileConst.fields.map(({ label, key, icon: Icon, canEdit }) => (
                    <div
                        key={key}
                        className='flex items-start gap-3 px-4 py-3.5 sm:px-5'
                    >
                        <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#111a25] text-gray-400'>
                            <Icon size={15} />
                        </div>
                        <div className='min-w-0 flex-1'>
                            <p className='text-[10px] text-gray-500'>
                                {label}
                            </p>
                            {isEditing && canEdit ? (
                                <input
                                    value={formData[key]}
                                    onChange={(e) =>
                                        onChange(key, e.target.value)
                                    }
                                    className='mt-0.5 w-full border-b border-gray-800 bg-transparent text-xs text-gray-100 outline-none'
                                />
                            ) : (
                                <p className='mt-0.5 truncate text-xs text-gray-200'>
                                    {user[key]}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            <div className='flex items-start gap-3 px-4 py-3.5 sm:px-5'>
                <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#111a25] text-gray-400'>
                    <UserRound size={15} />
                </div>
                <div className='min-w-0 flex-1'>
                    <p className='text-[10px] text-gray-500'>
                        {ProfileInfoConst.info[2]}
                    </p>
                    {isEditing ? (
                        <textarea
                            value={formData.bio}
                            onChange={(e) => onChange('bio', e.target.value)}
                            rows={2}
                            className='mt-1 w-full resize-none rounded-md border border-gray-800 bg-[#101720] p-2 text-xs text-gray-100 outline-none focus:border-violet-500'
                        />
                    ) : (
                        <p className='mt-0.5 text-xs text-gray-200'>
                            {user.bio}
                        </p>
                    )}
                </div>
            </div>
        </section>
    )
}

export default ProfileInformation