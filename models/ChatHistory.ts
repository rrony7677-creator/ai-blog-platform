import mongoose, { Schema, models, model } from "mongoose";

export interface IMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface IChatHistory {
  user: mongoose.Types.ObjectId;
  messages: IMessage[];
  updatedAt?: Date;
}

const chatHistorySchema = new Schema<IChatHistory>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    messages: [
      {
        role: { type: String, enum: ["user", "assistant"], required: true },
        content: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default models.ChatHistory || model<IChatHistory>("ChatHistory", chatHistorySchema);