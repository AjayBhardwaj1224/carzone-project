import Chat from "../models/ChatModel.mjs";

import Car from "../models/CarModel.mjs";


/*
==================================
CREATE CHAT
==================================
*/

export const createChat = async (req, res) => {

    try {

        const {
            receiverId,
            carId
        } = req.body;


        // CHECK CAR

        const car = await Car.findById(carId);

        if (!car) {

            return res.status(404).json({

                message: "Car not found"

            });
        }


        // PREVENT SELF CHAT

        if (receiverId === req.user.id) {

            return res.status(400).json({

                message:
                "You cannot chat with yourself"

            });
        }


        // CHECK EXISTING CHAT

        const existingChat = await Chat.findOne({

            buyer: req.user.id,

            seller: receiverId,

            car: carId

        })

        .populate("buyer")
        .populate("seller")
        .populate("car")
        .populate("messages.sender");


        if (existingChat) {

            return res.status(200).json(existingChat);
        }


        // CREATE NEW CHAT

        const newChat = await Chat.create({

            buyer: req.user.id,

            seller: receiverId,

            users: [
                req.user.id,
                receiverId
            ],

            car: carId,

            messages: []

        });


        // POPULATE NEW CHAT

        const populatedChat = await Chat.findById(
            newChat._id
        )

        .populate("buyer")
        .populate("seller")
        .populate("car")
        .populate("messages.sender");


        res.status(201).json(populatedChat);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });
    }
};





/*
==================================
SEND MESSAGE
==================================
*/

export const sendMessage = async (req, res) => {

    try {

        const {
            chatId,
            text
        } = req.body;


        if (!text.trim()) {

            return res.status(400).json({

                message:
                "Message cannot be empty"

            });
        }


        // FIND CHAT

        const chat = await Chat.findById(chatId);

        if (!chat) {

            return res.status(404).json({

                message: "Chat not found"

            });
        }


        // ADD MESSAGE

        chat.messages.push({

            sender: req.user.id,

            text

        });


        await chat.save();


        // RETURN UPDATED CHAT

        const updatedChat = await Chat.findById(chatId)

        .populate("buyer")
        .populate("seller")
        .populate("car")
        .populate("messages.sender");


        res.status(200).json(updatedChat);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });
    }
};






/*
==================================
GET USER CHATS
==================================
*/

export const getUserChats = async (req, res) => {

    try {

        const chats = await Chat.find({

            users: {
                $in: [req.user.id]
            }

        })

        .populate("buyer")
        .populate("seller")
        .populate("car")
        .populate("messages.sender")

        .sort({
            updatedAt: -1
        });


        res.status(200).json(chats);

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message: error.message

        });
    }
};






/*
==================================
DELETE CHAT
==================================
*/

export const deleteChat = async (req, res) => {

    try {

        const chat = await Chat.findById(
            req.params.id
        );

        if (!chat) {

            return res.status(404).json({

                message:
                "Chat not found"

            });
        }


        await Chat.findByIdAndDelete(
            req.params.id
        );


        res.status(200).json({

            message:
            "Chat deleted successfully"

        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            message:
            error.message

        });
    }
};