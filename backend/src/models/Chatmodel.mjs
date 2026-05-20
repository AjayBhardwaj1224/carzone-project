import mongoose from "mongoose";



// MESSAGE SCHEMA

const messageSchema =
new mongoose.Schema({

    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    text: {
        type: String,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});




// CHAT SCHEMA

const chatSchema =
new mongoose.Schema({

    // BUYER

    buyer: {

        type:
        mongoose.Schema.Types.ObjectId,

        ref: "User",

        required: true
    },



    // SELLER

    seller: {

        type:
        mongoose.Schema.Types.ObjectId,

        ref: "User",

        required: true
    },



    // CAR

    car: {

        type:
        mongoose.Schema.Types.ObjectId,

        ref: "Car",

        required: true
    },



    // ALL USERS

    users: [

        {

            type:
            mongoose.Schema.Types.ObjectId,

            ref: "User"
        }

    ],



    // MESSAGES

    messages: [messageSchema]

},
{
    timestamps: true
});



const Chat =
mongoose.model(
    "Chat",
    chatSchema
);

export default Chat;