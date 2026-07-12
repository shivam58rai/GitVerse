const mongoose =
  require("mongoose");

const RepositorySchema =
  new mongoose.Schema(
    {
      name: {
        type: String,
        required: true
      },
      description: {
        type: String,
        default: "",
      },

      owner: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      visibility: {
        type: String,
        enum: [
          "PUBLIC",
          "PRIVATE",
        ],
        default: "PUBLIC",
      },

      readme: {
        type: String,
        default: "# README",
      },

      language: {
        type: String,
        default:
          "JavaScript",
      },

      topics: [
        String,
      ],

      stars: [
        {
          type:
            mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
      ],

      forks: [
        {
          type:
            mongoose.Schema.Types.ObjectId,
          ref: "Repository",
        },
      ],

      contributors: [
        {
          type:
            mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
      ],

      commits: [
        {
          type:
            mongoose.Schema.Types.ObjectId,
          ref: "Commit",
        },
      ],

      branches: [
        {
          type:
            mongoose.Schema.Types.ObjectId,
          ref: "Branch",
        },
      ],

      issues: [
        {
          type:
            mongoose.Schema.Types.ObjectId,
          ref: "Issue",
        },
      ],
      currentBranch:{
   type:
   mongoose.Schema.Types.ObjectId,
   ref:"Branch"
},
    },
    {
      timestamps: true,
    }
  );
  RepositorySchema.index(
   {
      owner:1,
      name:1
   },
   
   {
      unique:true
   }
);

module.exports =
  mongoose.model(
    "Repository",
    RepositorySchema
  );