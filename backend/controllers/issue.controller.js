const Issue =
require("../models/Issue");

const Repository =
require("../models/Repository");

const Activity =
require("../models/Activity");

const Notification =
require("../models/Notification");

exports.createIssue =
async (req,res)=>{
   try{

      const {
         title,
         description,
         labels
      } = req.body;

      const repo =
      await Repository.findById(
         req.params.repoId
      );

      if(!repo){
         return res.status(404)
         .json({
            message:
            "Repository not found"
         });
      }

      const issue =
      await Issue.create({

         title,

         description,

         labels,

         author:req.user,

         repository:
         repo._id
      });

      repo.issues.push(
         issue._id
      );

      await repo.save();

      if(
         repo.owner.toString()
         !== req.user
      ){

         await Notification.create({

            user:
            repo.owner,

            sender:
            req.user,

            repository:
            repo._id,

            type:
            "ISSUE"
         });
      }

      res.status(201)
      .json(issue);

   }catch(err){

      console.log(err);

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}


exports.getRepoIssues =
async (req,res)=>{

   try{

      const issues =
      await Issue.find({

         repository:
         req.params.repoId
      })
      .populate(
         "author",
         "username avatar"
      );

      res.json(
         issues
      );

   }catch(err){

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}



exports.commentIssue =
async (req,res)=>{

   try{

      const issue =
      await Issue.findById(
         req.params.id
      );

      issue.comments.push({

         user:req.user,

         text:req.body.text
      });

      await issue.save();

      res.json(issue);

   }catch(err){

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}



exports.toggleIssue =
async (req,res)=>{

   try{

      const issue =
      await Issue.findById(
         req.params.id
      );

      issue.status =
      issue.status ===
      "OPEN"

      ?

      "CLOSED"

      :

      "OPEN";

      await issue.save();

      res.json(issue);

   }catch(err){

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}