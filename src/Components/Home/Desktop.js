import Burger from "../Hamburger/Hamburger"
import Audioplayer from "../Audioplayer"
import Lucky from "../Lucky"
//import PayPal from "../PayPal"
import About from "../About"

export default function Desktop({ context }) {
    return(
        <>
            <div className={`grid w-full items-center p-4 md:flex md:p-[2rem] ${context.sourceAudio ? "grid-cols-1" : "grid-cols-[1fr_auto_1fr]"}`}>
                <div className={`flex min-w-0 max-w-full items-center gap-2 justify-self-start self-center ${context.sourceAudio ? "w-full" : ""}`}>
                    <Burger />
                    {context.sourceAudio ? (
                        <div className="min-w-0 max-w-full flex-1">
                            <Audioplayer />
                        </div>
                    ) : null}
                </div>
                {!context.sourceAudio && (
                    <div className="mx-4 ">
                        <Lucky />
                    </div>
                )}
            </div>
            <p 
                id='message' 
                className="text-[1.5rem] mt-[1.5rem] ml-[10vw] fixed top-[60vh] text-center md:top-[80vh] zAudioplayer items-center "
                style={{display:'none'}}
            > 
            </p>
            {/* <div className="fixed bottom-0 text-[1rem] m-16">
                <PayPal />
            </div> */}
            <div className="fixed bottom-0 text-[1rem] m-16">
                <About />
            </div>
        </>
    )
}