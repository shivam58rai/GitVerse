const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    type: {
      type: String,
      enum: [
        "STAR",
        "FOLLOW",
        "ISSUE",
        "COMMIT",
        "FORK"
      ],
    },

    repository: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Repository",
    },

    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.model(
    "Notification",
    NotificationSchema
  );