import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstname: {
      type: String,
      required: true,
      trim: true
    },
  
    lastname: {
      type: String,
      required: true,
      trim: true
    },
  
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
  
    password: {
      type: String,
      required: true
    },
  
    phone: {
      type: String,
      required: true
    }
}, {
    timestamps: true
});

const refreshTokenSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  token: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})
const userModel = mongoose.model("User", userSchema)
const refreshTokenModel = mongoose.model("Refresh Token", refreshTokenSchema)

export {userModel, refreshTokenModel}