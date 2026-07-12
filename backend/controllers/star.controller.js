const Repository =
require("../models/Repository");
const Activity =
require("../models/Activity");

const Notification =
require("../models/Notification");


const User =
require("../models/User");

exports.toggleStar =
async (req,res)=>{
   try{

      const repo =
      await Repository.findById(
         req.params.id
      );

      if(!repo){
         return res.status(404)
         .json({
            message:
            "Repository not found"
         });
      }

      const alreadyStarred =
      repo.stars.includes(
         req.user
      );

      if(alreadyStarred){

         repo.stars.pull(
            req.user
         );

         await User.findByIdAndUpdate(
            req.user,
            {
               $pull:{
                  starredRepos:
                  repo._id
               }
            }
         );

      }else{

         repo.stars.push(
            req.user
         );

         await User.findByIdAndUpdate(
            req.user,
            {
               $push:{
                  starredRepos:
                  repo._id
               }
            }
         );
      }
      await Activity.create({
      user:req.user,
      repository:repo._id,
      type:"STAR_REPO"
   });

   if(
      repo.owner.toString()
      !== req.user
   ){
      await Notification.create({
         user:repo.owner,
         sender:req.user,
         repository:repo._id,
         type:"STAR"
      });
   }

      await repo.save();

      res.json({
         stars:
         repo.stars.length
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