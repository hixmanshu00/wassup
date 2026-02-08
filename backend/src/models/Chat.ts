import mongoose, {Schema, type Document} from "mongoose";

export interface IChat extends Document {
    participants: mongoose.Types.ObjectId[]; // Array of user IDs
    lastMessage?: mongoose.Types.ObjectId; // Reference to the last message in the chat
    lastMessageAt?: Date; // Timestamp of the last message
    createdAt: Date;
    updatedAt: Date;
}

const ChatSchema: Schema = new Schema<IChat>({
    participants: [{ type: mongoose.Types.ObjectId, ref: 'User', required: true }],
    lastMessage: { type: mongoose.Types.ObjectId, ref: 'Message', default: null },
    lastMessageAt: { type: Date, default: Date.now },
}, {
    timestamps: true
});

const Chat = mongoose.model<IChat>('Chat', ChatSchema);

export default Chat;