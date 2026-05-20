import express from "express";

import {

    createChat,

    sendMessage,

    getUserChats,

    deleteChat

} from "../controllers/chatController.mjs";

import authMiddleware from "../middleware/authMiddleware.mjs";

const router = express.Router();



/*
==================================
CREATE CHAT
==================================
*/

router.post(

    "/create",

    authMiddleware,

    createChat
);




/*
==================================
SEND MESSAGE
==================================
*/

router.post(

    "/message",

    authMiddleware,

    sendMessage
);




/*
==================================
GET USER CHATS
==================================
*/

router.get(

    "/",

    authMiddleware,

    getUserChats
);




/*
==================================
DELETE CHAT
==================================
*/

router.delete(

    "/:id",

    authMiddleware,

    deleteChat
);



export default router;