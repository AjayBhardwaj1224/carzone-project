import React, {
    useEffect,
    useState,
    useRef
}
from "react";

import API
from "../../services/api";

import Navbar
from "../../components/Navbar/Navbar";

import ChatSidebar
from "../../components/ChatSidebar/ChatSidebar";

import styles
from "./Chat.module.css";

export default function Chat() {

    const [chats, setChats] =
    useState([]);

    const [selectedChat,
    setSelectedChat] =
    useState(null);

    const [message,
    setMessage] =
    useState("");

    const [filter,
    setFilter] =
    useState("all");

    const [loading,
    setLoading] =
    useState(true);

    const messagesEndRef =
    useRef(null);

    const currentUser =
    JSON.parse(
        localStorage.getItem("user")
    );



    /*
    =========================
    FETCH CHATS
    =========================
    */

    const fetchChats =
    async () => {

        try {

            const res =
            await API.get("/chat");

            setChats(res.data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };



    /*
    =========================
    LOAD CHATS
    =========================
    */

    useEffect(() => {

        

    }, []);

fetchChats();


    /*
    =========================
    AUTO SCROLL
    =========================
    */

    useEffect(() => {

        messagesEndRef.current
        ?.scrollIntoView({

            behavior: "smooth"

        });

    }, [selectedChat]);





    /*
    =========================
    FILTER CHATS
    =========================
    */

    const filteredChats =
    chats.filter((chat) => {

        if (filter === "all") {

            return true;
        }

        if (filter === "buy") {

            return (
                chat.buyer?._id ===
                currentUser?._id
            );
        }

        if (filter === "sell") {

            return (
                chat.seller?._id ===
                currentUser?._id
            );
        }

        return true;
    });





    /*
    =========================
    SEND MESSAGE
    =========================
    */

    const sendMessageHandler =
    async () => {

        if (!message.trim()) return;

        try {

            const res =
            await API.post(

                "/chat/message",

                {
                    chatId:
                    selectedChat._id,

                    text: message
                }

            );

            setSelectedChat(
                res.data
            );

            setMessage("");

            fetchChats();

        } catch (error) {

            console.log(error);
        }
    };






    /*
    =========================
    DELETE CHAT
    =========================
    */

    const deleteChatHandler =
    async (chatId) => {

        const confirmDelete =
        window.confirm(
            "Delete this chat?"
        );

        if (!confirmDelete) return;

        try {

            await API.delete(
                `/chat/${chatId}`
            );

            if (
                selectedChat?._id ===
                chatId
            ) {

                setSelectedChat(null);
            }

            fetchChats();

        } catch (error) {

            console.log(error);
        }
    };






    return (

        <>

        <Navbar />



        <div className={styles.chatPage}>


            {/* SIDEBAR */}

            <ChatSidebar

                chats={filteredChats}

                setActiveChat={
                    setSelectedChat
                }

                activeChatId={
                    selectedChat?._id
                }

            />




            {/* CHAT AREA */}

            <div className={styles.chatContainer}>


                {/* TOP */}

                <div className={styles.chatHeader}>


                    <h2>
                        Messages
                    </h2>


                    <div
                    className={styles.headerRight}
                    >

                        <select

                            value={filter}

                            onChange={(e)=>
                            setFilter(
                                e.target.value
                            )}

                            className={
                                styles.filter
                            }
                        >

                            <option value="all">
                                All
                            </option>

                            <option value="buy">
                                Buy
                            </option>

                            <option value="sell">
                                Sell
                            </option>

                        </select>



                        {
                            selectedChat && (

                                <button

                                    className={
                                        styles.deleteChatBtn
                                    }

                                    onClick={()=>
                                    deleteChatHandler(
                                        selectedChat._id
                                    )}
                                >
                                    Delete Chat
                                </button>

                            )
                        }

                    </div>

                </div>





                {
                    loading ? (

                        <div
                        className={styles.emptyChat}
                        >

                            <h2>
                                Loading Chats...
                            </h2>

                        </div>

                    ) : selectedChat ? (

                        <>

                        {/* CHAT INFO */}

                        <div
                        className={styles.chatInfo}
                        >

                            <img
                                src={
                                    selectedChat
                                    ?.car?.image
                                }

                                alt=""
                            />

                            <div>

                                <h3>
                                    {
                                        selectedChat
                                        ?.car?.title
                                    }
                                </h3>

                                <p>
                                    ₹
                                    {
                                        selectedChat
                                        ?.car?.price
                                    }
                                </p>

                            </div>

                        </div>





                        {/* MESSAGES */}

                        <div
                        className={styles.messages}
                        >

                            {
                                selectedChat
                                .messages
                                ?.map((msg, index)=>{

                                    const senderId =
                                    msg.sender?._id ||
                                    msg.sender;

                                    const isMyMessage =

                                    senderId ===
                                    currentUser?._id;

                                    return (

                                        <div

                                            key={index}

                                            className={

                                                isMyMessage

                                                ?

                                                styles.myMessage

                                                :

                                                styles.receivedMessage
                                            }
                                        >

                                            <p>
                                                {msg.text}
                                            </p>

                                            <span>

                                                {
                                                    new Date(
                                                        msg.createdAt
                                                    )
                                                    .toLocaleTimeString()
                                                }

                                            </span>

                                        </div>
                                    );
                                })
                            }

                            <div
                            ref={
                                messagesEndRef
                            }
                            />

                        </div>





                        {/* INPUT */}

                        <div
                        className={styles.inputArea}
                        >

                            <input

                                type="text"

                                placeholder="Type message..."

                                value={message}

                                onChange={(e)=>
                                setMessage(
                                    e.target.value
                                )}

                                onKeyDown={(e)=>{

                                    if (
                                        e.key === "Enter"
                                    ) {

                                        sendMessageHandler();
                                    }
                                }}
                            />

                            <button

                                onClick={
                                    sendMessageHandler
                                }

                                disabled={
                                    !message.trim()
                                }
                            >
                                Send
                            </button>

                        </div>

                        </>

                    ) : (

                        <div
                        className={styles.emptyChat}
                        >

                            <h2>
                                Select Chat
                            </h2>

                            <p>
                                Start conversation with buyers or sellers
                            </p>

                        </div>

                    )
                }

            </div>

        </div>

        </>

    );
}