const mongoose =
require("mongoose");

const CommitSchema =
new mongoose.Schema(
{
   message:{
      type:String,
      required:true
   },

   commitHash:{
      type:String,
      required:true,
      unique:true
   },

   repository:{
      type:
      mongoose.Schema.Types.ObjectId,
      ref:"Repository"
   },

   author:{
      type:
      mongoose.Schema.Types.ObjectId,
      ref:"User"
   },

   files:[
      {
         path:String,
         content:String
      }
   ],

   branch:{
      type:
      mongoose.Schema.Types.ObjectId,
      ref:"Branch"
   },

   parentCommit:{
      type:
      mongoose.Schema.Types.ObjectId,
      ref:"Commit",
      default:null
   }
},
{
   timestamps:true
});

module.exports =
mongoose.model(
   "Commit",
   CommitSchema
);