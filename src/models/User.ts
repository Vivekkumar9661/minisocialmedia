import { Schema, model, models } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String },
    email: { type: String, unique: true, required: true },
    image: { type: String },
    bio: { type: String, default: "" },
  },
  { timestamps: true }
);

export const UserModel = models.User || model("User", UserSchema);
