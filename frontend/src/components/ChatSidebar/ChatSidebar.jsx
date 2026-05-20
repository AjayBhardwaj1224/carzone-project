import React from "react";

import styles from "./ChatSidebar.module.css";

export default function ChatSidebar({

    chats,

    setActiveChat

}) {

    return (

        <div className={styles.sidebar}>

            <h2>
                Chats
            </h2>

            {

                chats.length > 0 ? (

                    chats.map((chat) => (

                        <div

                            key={chat._id}

                            className={
                                styles.chatUser
                            }

                            onClick={() =>
                                setActiveChat(chat)
                            }
                        >

                            <h3>

                                {
                                    chat.car?.title
                                }

                            </h3>

                            <p>

                                {
                                    chat.messages?.[
                                        chat.messages.length - 1
                                    ]?.text ||
                                    "No Messages"
                                }

                            </p>

                        </div>

                    ))

                ) : (

                    <p className={styles.noChat}>
                        No Chats Found
                    </p>

                )

            }

        </div>
    );
}