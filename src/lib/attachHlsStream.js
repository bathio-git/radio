export default function attachHlsStream(audio, stream) {
    if (audio.canPlayType('application/vnd.apple.mpegurl')) {
        audio.src = stream;
        audio.load();
        return;
    }

    let hls;
    let cancelled = false;

    import('hls.js')
        .then(({ default: Hls }) => {
            if (cancelled) return;
            if (!Hls.isSupported()) {
                console.error('HLS playback is not supported in this browser');
                audio.dispatchEvent(new Event('error'));
                return;
            }

            hls = new Hls();
            hls.on(Hls.Events.ERROR, (_event, data) => {
                console.error(
                    'HLS playback error:',
                    data.type,
                    data.details,
                    data.reason || data.error?.message,
                    data.fatal
                );
                if (data.fatal) {
                    audio.dispatchEvent(new Event('error'));
                }
            });
            hls.loadSource(stream);
            hls.attachMedia(audio);
        })
        .catch(error => {
            if (cancelled) return;
            console.error('Failed to initialize HLS playback:', error);
            audio.dispatchEvent(new Event('error'));
        });

    return () => {
        cancelled = true;
        hls?.destroy();
    };
}
