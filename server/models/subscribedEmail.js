import mongoose from "mongoose";

const subscribedEmailSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\S+@\S+\.\S+$/,
        "Please enter a valid email address",
      ],
    },
  },
  {
    timestamps: true, // Optional: adds createdAt and updatedAt fields
  }
);

const subscribedEmail = mongoose.model("subscribedEmail", subscribedEmailSchema);

export default subscribedEmail;
