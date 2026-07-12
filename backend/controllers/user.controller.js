const User =require("../models/User");
const Activity =require("../models/Activity");
const Notification =require("../models/Notification");


exports.toggleFollow =
async (req,res)=>{
   try{

      const targetUserId =
      req.params.id;

      if(
         targetUserId ===
         req.user
      ){
         return res
         .status(400)
         .json({
            message:
            "Cannot follow yourself"
         });
      }

      const currentUser =
      await User.findById(
         req.user
      );

      const targetUser =
      await User.findById(
         targetUserId
      );

      if(!targetUser){
         return res
         .status(404)
         .json({
            message:
            "User not found"
         });
      }

      const alreadyFollowing =
      currentUser.following.includes(
         targetUserId
      );

      if(alreadyFollowing){

         currentUser.following.pull(
            targetUserId
         );

         targetUser.followers.pull(
            req.user
         );

      }else{

         currentUser.following.push(
            targetUserId
         );

         targetUser.followers.push(
            req.user
         );

         await Activity.create({
            user:req.user,
            type:"FOLLOW_USER"
         });

         await Notification.create({
            user:targetUserId,
            sender:req.user,
            type:"FOLLOW"
         });
      }

      await currentUser.save();
      await targetUser.save();

      res.json({
         followers:
         targetUser.followers.length,

         following:
         currentUser.following.length
      });

   }catch(err){

      console.log(err);

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}

exports.getProfile =
async (req,res)=>{
   try{

      const user =
      await User.findById(
         req.params.id
      )
      .populate(
         "repositories"
      );

      if(!user){
         return res
         .status(404)
         .json({
            message:
            "User not found"
         });
      }

      res.json(user);

   }catch(err){

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}