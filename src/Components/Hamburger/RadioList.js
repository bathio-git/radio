import { useContext, useEffect, useRef, useState} from "react"
import { _data } from "../../Context/Context"
import { v4 } from "uuid";

export default function RadioList() {

    const context = useContext(_data);
    const [ radios, setRadios ] = useState(null)
    const pendingPlayback = useRef(null);
    const audio = context.getAudio();

    useEffect(() => {
        setRadios(context.radios)
    }, [context.radios])

    function startPlayback(radio) {
        audio.addEventListener('playing', () => {
            context.setLoadingRadio(false)
        }, { once: true });

        audio.play().catch(error => {
            context.setLoadingRadio(false)
            if (error.name !== 'AbortError') {
                console.error(`Failed to play ${radio.name}:`, error)
            }
        });
    }

    return (<>
        {radios && radios.map((radio) =>
            <p className="m-[0.75rem] text-[1.5rem]" key={v4()}>
                {
                    context.sourceAudio === radio
                    ? <>ø&nbsp;</>
                    : <>&nbsp;&nbsp;</>
                }
                <button
                    onClick={() => {                    
                        if (context.sourceAudio === radio && !audio.paused) {
                            audio.pause()
                            return
                        }

                        if (context.sourceAudio === radio) {
                            if (!pendingPlayback.current) {
                                startPlayback(radio)
                            }
                            return
                        }

                        if (pendingPlayback.current) {
                            audio.removeEventListener('canplay', pendingPlayback.current.onCanPlay)
                            audio.removeEventListener('error', pendingPlayback.current.onError)
                            pendingPlayback.current = null
                        }

                        context.setLoadingRadio(true)
                        const pending = {
                            onCanPlay: () => {
                                pendingPlayback.current = null
                                audio.removeEventListener('error', pending.onError)
                                startPlayback(radio)
                            },
                            onError: () => {
                                pendingPlayback.current = null
                                context.setLoadingRadio(false)
                                console.error(`Failed to load ${radio.name}:`, audio.error)
                            }
                        }
                        pendingPlayback.current = pending
                        audio.addEventListener('canplay', pending.onCanPlay, { once: true })
                        audio.addEventListener('error', pending.onError, { once: true })
                        context.setSourceAudio(radio)
                    }}
                >
                    {radio.name}
                </button>
            </p>
        )}
    </>)
}