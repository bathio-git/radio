import { useState, useContext } from "react";
import EditNote from "./EditNote";
import PauseCircleOutlineOutlinedIcon from "@mui/icons-material/PauseCircleOutlineOutlined";
import PlayCircleFilledWhiteOutlinedIcon from "@mui/icons-material/PlayCircleFilledWhiteOutlined"
import { _data } from "@/Context/Context";
import playAudioStream from "@/lib/playAudioStream";


export default function PlayButton ({record, isPlaying, edits}){

    const [title, setTitle] = useState(record.text)
    const [edit, setEdit] = useState(false)
    const context = useContext(_data);

    return (
        <div className="flex w-2/3 min-w-0">
            { edit === false && 
                <button
                    className="flex min-w-0 flex-1 items-center text-left"
                    onClick={()=>playAudioStream(record, context, isPlaying)}
                >
                    <span className="shrink-0">
                        {isPlaying ? (
                            <PauseCircleOutlineOutlinedIcon />
                        ) : (
                            <PlayCircleFilledWhiteOutlinedIcon />
                        )}
                    </span>
                    <span className="ml-1 min-w-0 flex-1 truncate">&nbsp;{title}</span>
                    <span className="ml-auto shrink-0 whitespace-nowrap">
                        &nbsp;&nbsp;{record.duration}
                    </span>
                </button>
            }
            {
                edit &&
                <>
                    <input 
                        type="text" 
                        value={title}
                        className="textInput2 box-border min-w-0 flex-1"
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </>
            }
            { edits && 
                <EditNote edit={edit} setEdit={setEdit} title={title} id={record._id} />
            }
        </div>
    )
}