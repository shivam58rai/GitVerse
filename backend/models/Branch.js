const mongoose =
require("mongoose");

const BranchSchema =
new mongoose.Schema(
{
   name:{
      type:String,
      required:true
   },

   repository:{
      type:
      mongoose.Schema.Types.ObjectId,
      ref:"Repository"
   },

   latestCommit:{
      type:
      mongoose.Schema.Types.ObjectId,
      ref:"Commit",
      default:null
   },

   createdBy:{
      type:
      mongoose.Schema.Types.ObjectId,
      ref:"User"
   },

   isDefault:{
      type:Boolean,
      default:false
   }
},
{
   timestamps:true
});

BranchSchema.index(
{
   repository:1,
   name:1
},
{
   unique:true
});

module.exports =
mongoose.model(
   "Branch",
   BranchSchema
);