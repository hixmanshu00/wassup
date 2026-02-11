import mongoose, {Schema, type Document} from "mongoose";

export interface IMessage extends Document {
    chat: mongoose.Types.ObjectId; // Reference to the chat this message belongs to
    sender: mongoose.Types.ObjectId; // Reference to the user who sent the message
    text: string; // The text content of the message
    createdAt: Date;
    updatedAt: Date;
}

const MessageSchema: Schema = new Schema<IMessage>({
    chat: { type: mongoose.Types.ObjectId, ref: 'Chat', required: true },
    sender: { type: mongoose.Types.ObjectId, ref: 'User', required: true },
    text: { type: String, required: true, trim: true },
}, {
    timestamps: true
});

MessageSchema.index({ chat: 1, createdAt: -1 }); // Index for efficient retrieval of messages by chat and creation time

const Message = mongoose.model<IMessage>('Message', MessageSchema);

export default Message;