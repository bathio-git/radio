import PlayCircleFilledWhiteOutlinedIcon from '@mui/icons-material/PlayCircleFilledWhiteOutlined';
import PauseCircleOutlineOutlinedIcon from '@mui/icons-material/PauseCircleOutlineOutlined';
import { useEffect, useRef, useState } from 'react';

export default function PlayPause({isPlaying, playPaused, context}) {
    const name = context.sourceAudio.name;
    const nameViewportRef = useRef(null);
    const nameTextRef = useRef(null);
    const [isNameOverflowing, setIsNameOverflowing] = useState(false);

    useEffect(() => {
        const viewport = nameViewportRef.current;
        const text = nameTextRef.current;
        if (!viewport || !text) return;

        const updateOverflow = () => {
            setIsNameOverflowing(text.getBoundingClientRect().width > viewport.clientWidth);
        };

        updateOverflow();
        const observer = new ResizeObserver(updateOverflow);
        observer.observe(viewport);
        observer.observe(text);

        return () => observer.disconnect();
    }, [name]);

    useEffect(() => {
        if (
            typeof navigator === 'undefined' ||
            !('mediaSession' in navigator) ||
            typeof MediaMetadata === 'undefined'
        ) {
            return;
        }

        const metadata = new MediaMetadata({ title: name });
        navigator.mediaSession.metadata = metadata;

        return () => {
            if (navigator.mediaSession.metadata === metadata) {
                navigator.mediaSession.metadata = null;
            }
        };
    }, [name]);

    return (
        <button 
            onClick={playPaused}
            className="flex min-w-0 max-w-full items-center text-white"
        >
                {isPlaying ? (
                    <PauseCircleOutlineOutlinedIcon />
                ) : (
                    <PlayCircleFilledWhiteOutlinedIcon />
                )}
                &nbsp;
                <div ref={nameViewportRef} className="name-marquee ml-1 flex items-center" title={name}>
                    <div className={`name-marquee__track${isNameOverflowing ? ' is-scrolling' : ''}`}>
                        <span className="name-marquee__group">
                            <span ref={nameTextRef}>{name}</span>
                        </span>
                        {isNameOverflowing && (
                            <span className="name-marquee__group" aria-hidden="true">
                                <span>{name}</span>
                            </span>
                        )}
                    </div>
                </div>
                &nbsp;
        </button>
    )
}