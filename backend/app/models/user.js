const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
    },

    image: {
      type: String,
      default: "",
    },

    cloudinaryId: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      enum: ["user", "farmer", "admin"],
      default: "user",
    },
    refreshToken: {
      type: String,
      default: "",
    },
    
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const UserModel = mongoose.model("user", UserSchema);

module.exports = UserModel;
