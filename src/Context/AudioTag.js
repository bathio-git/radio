import { useEffect, useRef } from 'react';
import attachHlsStream from '@/lib/attachHlsStream';

export default function AudioTag({sourceAudio}) {

    const silentMp3 = "data:audio/mp3;base64,//uQxAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAACcQCAAWGluZwAAAA8AAAACAAACcQCA";
    const audioRef = useRef(null);
    const stream = sourceAudio?.stream;

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        let cleanupHls;
        audio.pause();

        if (!stream) {
            audio.src = silentMp3;
            return;
        }

        if (/\.m3u8(?:$|[?#])/i.test(stream)) {
            cleanupHls = attachHlsStream(audio, stream);
        } else {
            audio.src = stream;
            audio.load();
        }

        return () => {
            audio.pause();
            cleanupHls?.();
        };
    }, [stream]);

    return (
        <div className="hidden">
            <audio 
                ref={audioRef}
                id='audioSource'
                crossOrigin="anonymous"
            />
        </div>
    )
}
