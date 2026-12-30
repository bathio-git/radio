import { useContext } from "react"
import { _data } from "../Context/Context"
import shuffle from "../lib/shuffle";
import LoadingAnimation2 from "./Animations/LoadingAnimation2";

export default function Lucky() {

    const context = useContext(_data);

    return (
            context.loadingRadio === null
            ?(
                <button
                    onClick={() => shuffle({context})}
                    className="mx-[1rem] h-[5rem] "
                >
                    fortune cookies
                </button>
            ):(
                <LoadingAnimation2/>
            ) 
    )
}