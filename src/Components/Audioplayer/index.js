import { useContext, useEffect  } from "react";
import Player from "./Player"
import Volume from "./Volume"
import Next from "./Next";
import { _data } from "../../Context/Context"
import Spectro from "./Spectro";
import Record from "./Record";
import connectAudio from "../../lib/connectAudio";
import LoadingAnimation from "../Animations/LoadingAnimation";



export default function Audioplayer () {
    
    const context = useContext(_data);

    useEffect(() => {

        if (context.sourceAudio && !window.audioContext) {
            //console.log("User want to listen ", context.sourceAudio ,)
            const source = connectAudio(document.getElementById('audioSource'))
            source.connect(window.audioContext.destination)
            context.setSourceNode(source)
        }
    }, [])

    return(
        <>
            <div className="flex min-h-[5rem] w-full min-w-0 max-w-full flex-nowrap items-center justify-evenly gap-0 md:flex-wrap md:justify-start md:gap-4">
                {/* <VolumeMobile /> */}
                <Record/>
                { context.loadingRadio === true
                    ? <LoadingAnimation />
                    :(<>
                        <Player />
                        <Volume />
                        <Next/>
                    </>)
                }
            </div>
            <div className="hidden md:block ">
                <Spectro />
            </div>
        </>
    )
}