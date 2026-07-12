const Notification =
require("../models/Notification");

exports.getNotifications =
async (req,res)=>{
   try{

      const notifications =
      await Notification.find({
         user:req.user
      })
      .populate(
         "sender",
         "username avatar"
      )
      .populate(
         "repository",
         "name"
      )
      .sort({
         createdAt:-1
      });

      res.json(
         notifications
      );

   }catch(err){

      console.log(err);

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
};

exports.markAsRead =
async (req,res)=>{
   try{

      await Notification.findByIdAndUpdate(
         req.params.id,
         {
            isRead:true
         }
      );

      res.json({
         message:
         "Updated"
      });

   }catch(err){

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}