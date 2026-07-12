const Activity =
require("../models/Activity");

exports.getFeed =
async (req,res)=>{
   try{

      const activities =
      await Activity.find()
      .populate(
         "user",
         "username avatar"
      )
      .populate(
         "repository",
         "name"
      )
      .sort({
         createdAt:-1
      })
      .limit(50);

      res.json(
         activities
      );

   }catch(err){

      console.log(err);

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}