import mongoose from "mongoose"

const messageSchema = new mongoose.Schema({
    senderId: {
        typeof: mongoose.Schema.Types.ObjectId,
        ref: "user",
        require: true,
    },
    receiverId: {
        typeof: mongoose.Schema.Types.ObjectId,
        ref: "user",
        require: true,
    },
    text: {
        type: String
    },
    image: {
        type: String,
    },
    video: {
        type: String
    },
}, {timestamps: true}) // createdAt, updatedAt

const Message = mongoose.model("Message",messageSchema)

export default Message