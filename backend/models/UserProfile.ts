import mongoose from "mongoose";

const userProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    name: {
      display: { type: String, required: true, unique: true },
      full: { type: String, required: true },
    },
    bio: { type: String, default: "" },
    profilePicture: { type: String, default: "" },
    websites: { type: String },
    socials: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

const UserProfile = mongoose.model("UserProfile", userProfileSchema);

export default UserProfile;
