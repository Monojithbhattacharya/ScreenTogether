import React, { useRef, useState } from 'react'
import { Play, Pause } from 'lucide-react'
import videoPreview from '../../assets/videos/video-preview.mp4'

const LandingPageVideoPreview = () => {
    const videoRef = useRef(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const togglePlay = async () => {
        if (!videoRef.current) return
        try {
            if (videoRef.current.paused) {
                await videoRef.current.play()
            } else {
                videoRef.current.pause()
            }
        } catch (error) {
            console.error('Video playback failed:', error)
        }
    }
    return (
        <div className='relative aspect-video w-full overflow-hidden rounded-lg bg-black'>
            <video
                ref={videoRef}
                src={videoPreview}
                className='absolute inset-0 h-full w-full object-cover'
                playsInline
                preload='metadata'
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
            />
            {!isPlaying && (
                <button
                    type='button'
                    onClick={togglePlay}
                    aria-label='Play video'
                    className='absolute inset-0 z-10 flex items-center justify-center'
                >
                    <span className='flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:bg-violet-600 sm:h-14 sm:w-14'>
                        <Play
                            size={24}
                            fill='currentColor'
                            strokeWidth={1.5}
                            className='ml-0.5 sm:h-7 sm:w-7'
                        />
                    </span>
                </button>
            )}
            <div className='absolute bottom-0 left-0 right-0 z-20 bg-linear-to-t from-black/80 to-transparent p-3'>
                <div className='flex items-center gap-3'>
                    <button
                        type='button'
                        onClick={togglePlay}
                        aria-label={isPlaying ? 'Pause video' : 'Play video'}
                        className='flex h-7 w-7 items-center justify-center rounded-md text-white transition hover:bg-white/10'
                    >
                        {isPlaying ? (
                            <Pause size={17} fill='currentColor' />
                        ) : (
                            <Play size={17} fill='currentColor' />
                        )}
                    </button>
                    <div className='h-1 flex-1 overflow-hidden rounded-full bg-gray-500/70'>
                        <div className='h-full w-0 rounded-full bg-violet-500 transition-all' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LandingPageVideoPreview