import EditNoteIcon from '@mui/icons-material/EditNote';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import { _data } from '@/Context/Context';
import { useContext } from 'react';

export default function EditNote({ edit, setEdit, id, title}) {

    const { fetchRecords, setFetchRecords } = useContext(_data);

    async function modifyNote() {
        try {
        const response = await fetch('/api/modifyTitle', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id, title })
        });
        
            if (response.ok) {
                setEdit(!edit)
                setFetchRecords(fetchRecords + 1)
            }
            
        }catch (error) {
        console.error(`Failed ${error}`);
        }
    }

    return edit ?(
        <div className='ml-2 flex shrink-0'>
            <button 
                onClick={ modifyNote }
                className="mr-2 cursor-pointer"
            >
                <CheckIcon />
            </button>
            <button 
                onClick={() => setEdit(!edit)}
                className="cursor-pointer "
            >
                <CloseIcon />
            </button>

        </div>
    ):(
        <button 
            onClick={() => setEdit(!edit) }
            className="cursor-pointer ml-16"
        >
            <EditNoteIcon />
        </button>
    );
}