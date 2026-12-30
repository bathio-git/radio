import { useState, useContext } from "react";
import Modal from 'react-modal';
import { modalStylesIndex } from "../modalStyles/modalStylesIndex";
import { _data } from "@/Context/Context";
import Stream from "./Stream";
import UserX from "../UserProfile/UserX";


export default function Burger() {

    const { currentUser, showMenu, setMenu, burgerContent, burgerUser } = useContext(_data)

    const [showRadioList, setRadioList] = useState(true)   

    const close = () => {setMenu(false); }
    const open = () => {setMenu(true); setRadioList(true)}

    return (
        <>
            <button 
                className="flex h-[2rem] w-[2rem] items-center justify-center p-0"
                onClick={ showMenu ? close : open}
                key="burger"
            >
                <svg
                    aria-hidden="true"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                >
                    {showMenu ? (
                        <>
                            <path d="M5 5l14 14" />
                            <path d="M19 5L5 19" />
                        </>
                    ) : (
                        <>
                            <path d="M3 5h18" />
                            <path d="M3 12h18" />
                            <path d="M3 19h18" />
                        </>
                    )}
                </svg>

            </button>
            <Modal
                isOpen={showMenu}
                onRequestClose={close}
                style={modalStylesIndex}
                closeTimeoutMS={50}
                ariaHideApp= {false}
                contentLabel="Modal" 
                htmlOpenClassName="ReactModal__Html--open" 
                overlayClassName="header__overlay " 
            >
             
                {
                    burgerContent === 'streams' &&
                    <Stream
                        setRadioList={setRadioList}
                        currentUser={currentUser}
                        showRadioList={showRadioList}
                    />
                }
                {
                    burgerContent === 'user' &&
                    <UserX
                        username={burgerUser}
                    />
                }
      
            </Modal>
        </>
    )
}