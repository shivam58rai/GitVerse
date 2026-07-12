const mongoose = require("mongoose");

const ActivitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    type: {
      type: String,
      enum: [
        "CREATE_REPO",
        "STAR_REPO",
        "FOLLOW_USER",
        "COMMIT",
        "FORK_REPO"
      ],
    },

    repository: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Repository",
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.model(
    "Activity",
    ActivitySchema
  );