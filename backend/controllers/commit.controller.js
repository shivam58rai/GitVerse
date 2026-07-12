const Commit =
require("../models/Commit");

const Repository =
require("../models/Repository");

const User =
require("../models/User");

const Activity =
require("../models/Activity");

const crypto =
require("crypto");

exports.createCommit =
async (req,res)=>{

   try{

      const {
         message,
         files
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

      const latestCommit =
      repo.commits[
         repo.commits.length-1
      ];

      const commitHash =
      crypto
      .createHash("sha1")
      .update(
         message+
         Date.now()
      )
      .digest("hex");

      const commit =
      await Commit.create({

         message,

         commitHash,

         repository:
         repo._id,

         author:
         req.user,

         files,

         parentCommit:
         latestCommit ||
         null
      });

      repo.commits.push(
         commit._id
      );

      await repo.save();

      await User.findByIdAndUpdate(
         req.user,
         {
            $inc:{
               contributionCount:1
            }
         }
      );

      await Activity.create({

         user:req.user,

         repository:
         repo._id,

         type:"COMMIT"
      });

      res.status(201)
      .json(commit);

   }catch(err){

      console.log(err);

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}

exports.getCommits =
async (req,res)=>{

   try{

      const commits =
      await Commit.find({

         repository:
         req.params.repoId
      })
      .populate(
         "author",
         "username avatar"
      )
      .sort({
         createdAt:-1
      });

      res.json(commits);

   }catch(err){

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}

