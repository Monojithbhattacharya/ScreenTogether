import React from 'react'
import { Check, Pencil, UserRound, X } from 'lucide-react'
import { ProfileConst, ProfileInfoConst } from '../../../Constants'

const ProfileInformation = ({
    user,
    formData,
    isEditing,
    onChange,
    onEdit,
    onCancel,
    onSave,
}) => {
    return (
        <section className='overflow-hidden rounded-2xl border border-white/8 bg-[#0b121b] shadow-[0_12px_40px_rgba(0,0,0,0.18)]'>
            <div className='flex flex-col gap-3 border-b border-white/6 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5'>
                <div>
                    <div className='flex items-center gap-2'>
                        <div className='h-1.5 w-1.5 rounded-full bg-violet-500' />
                        <h2 className='text-sm font-semibold tracking-wide text-gray-100'>
                            {ProfileInfoConst.info[0]}
                        </h2>
                    </div>
                    <p className='mt-1 text-[11px] leading-relaxed text-gray-500'>
                        {ProfileInfoConst.info[1]}
                    </p>
                </div>
                {isEditing ? (
                    <div className='flex items-center gap-2'>
                        <button
                            type='button'
                            onClick={onCancel}
                            className='flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/2 px-3 py-2 text-[11px] font-medium text-gray-400 transition hover:border-white/15 hover:bg-white/5 hover:text-gray-200'
                        >
                            <X size={13} />
                            {ProfileInfoConst.cancelbtn}
                        </button>
                        <button
                            type='button'
                            onClick={onSave}
                            className='flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-2 text-[11px] font-medium text-white shadow-lg shadow-violet-600/10 transition hover:bg-violet-500 active:scale-[0.98]'
                        >
                            <Check size={13} />
                            {ProfileInfoConst.savebtn}
                        </button>
                    </div>
                ) : (
                    <button
                        type='button'
                        onClick={onEdit}
                        className='flex items-center gap-1.5 self-start rounded-lg border border-white/8 bg-white/2 px-3 py-2 text-[11px] font-medium text-gray-300 transition hover:border-violet-500/40 hover:bg-violet-500/5 hover:text-white sm:self-auto'
                    >
                        <Pencil size={13} />
                        {ProfileInfoConst.editbtn}
                    </button>
                )}
            </div>
            {/* Fields */}
            <div className='grid grid-cols-1 gap-2 p-3 sm:grid-cols-2 sm:p-4'>
                {ProfileConst.fields.map(({ label, key, icon: Icon, canEdit }) => (
                    <div
                        key={key}
                        className='group rounded-xl border border-white/2 bg-white/1.5 p-3 transition hover:border-white/10 hover:bg-white/2.5'
                    >
                        <div className='flex items-start gap-3'>
                            <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/6 bg-[#111a25] text-gray-500 transition group-hover:border-violet-500/20 group-hover:text-violet-400'>
                                <Icon size={15} strokeWidth={1.7} />
                            </div>
                            <div className='min-w-0 flex-1'>
                                <div className='flex items-center justify-between gap-2'>
                                    <p className='text-[10px] font-medium uppercase tracking-wider text-gray-500'>
                                        {label}
                                    </p>

                                    {isEditing && canEdit && (
                                        <span className='text-[9px] font-medium text-violet-400/80'>
                                            Editable
                                        </span>
                                    )}
                                </div>

                                {isEditing && canEdit ? (
                                    <input
                                        type='text'
                                        value={formData[key] ?? ''}
                                        onChange={(e) =>
                                            onChange(key, e.target.value)
                                        }
                                        className='mt-1.5 w-full border-b border-gray-700 bg-transparent pb-1 text-xs text-gray-100 outline-none transition placeholder:text-gray-600 focus:border-violet-500'
                                    />
                                ) : (
                                    <p className='mt-1.5 truncate text-xs font-medium text-gray-200'>
                                        {user[key] || '—'}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className='px-3 pb-3 sm:px-4 sm:pb-4'>
                <div className='rounded-xl border border-white/2 bg-white/1.5 p-3'>
                    <div className='flex items-start gap-3'>
                        <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/6 bg-[#111a25] text-gray-500'>
                            <UserRound size={15} strokeWidth={1.7} />
                        </div>

                        <div className='min-w-0 flex-1'>
                            <div className='flex items-center justify-between gap-2'>
                                <p className='text-[10px] font-medium uppercase tracking-wider text-gray-500'>
                                    {ProfileInfoConst.info[2]}
                                </p>
                                {isEditing && (
                                    <span className='text-[9px] font-medium text-violet-400/80'>
                                        Editable
                                    </span>
                                )}
                            </div>

                            {isEditing ? (
                                <textarea
                                    value={formData.bio ?? ''}
                                    onChange={(e) =>
                                        onChange('bio', e.target.value)
                                    }
                                    rows={3}
                                    placeholder='Tell something about yourself...'
                                    className='mt-1.5 w-full resize-none rounded-lg border border-white/8 bg-[#101720] px-3 py-2 text-xs leading-relaxed text-gray-100 outline-none transition placeholder:text-gray-600 focus:border-violet-500/60 focus:bg-[#121b27]'
                                />
                            ) : (
                                <p className='mt-1.5 text-xs leading-relaxed text-gray-300'>
                                    {user.bio || 'No bio added yet.'}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProfileInformation