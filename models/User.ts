import { Schema, models, model } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  password?: string;
  photoURL?: string;
  provider: "credentials" | "google";
  role: "user" | "admin";
  createdAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, select: false }, // Google login হলে password লাগবে না
    photoURL: { type: String, default: "" },
    provider: { type: String, enum: ["credentials", "google"], default: "credentials" },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true }
);

export default models.User || model<IUser>("User", userSchema);