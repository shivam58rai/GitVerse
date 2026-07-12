const Branch =
require("../models/Branch");

const Repository =
require("../models/Repository");

const Commit =
require("../models/Commit");

const Activity =
require("../models/Activity");

const Branch =
require("../models/Branch");

exports.createBranch =
async (req,res)=>{

   try{

      const repo =
      await Repository.findById(
         req.params.repoId
      )
      .populate(
         "currentBranch"
      );

      if(!repo){

         return res.status(404)
         .json({
            message:
            "Repo not found"
         });
      }

      const existing =
      await Branch.findOne({

         repository:
         repo._id,

         name:
         req.body.name
      });

      if(existing){

         return res.status(400)
         .json({
            message:
            "Branch already exists"
         });
      }

      const branch =
      await Branch.create({

         name:
         req.body.name,

         repository:
         repo._id,

         latestCommit:
         repo.currentBranch
         ?.latestCommit,

         createdBy:
         req.user
      });

      repo.branches.push(
         branch._id
      );

      await repo.save();

      res.status(201)
      .json(branch);

   }catch(err){

      console.log(err);

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}



exports.checkoutBranch =
async (req,res)=>{

   try{

      const branch =
      await Branch.findById(
         req.params.id
      );

      if(!branch){

         return res.status(404)
         .json({
            message:
            "Branch not found"
         });
      }

      await Repository.findByIdAndUpdate(

         branch.repository,

         {
            currentBranch:
            branch._id
         }
      );

      res.json({

         message:
         `Switched to ${branch.name}`

      });

   }catch(err){

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}


exports.getBranches =
async (req,res)=>{

   try{

      const branches =
      await Branch.find({

         repository:
         req.params.repoId
      })
      .populate(
         "latestCommit"
      );

      res.json(
         branches
      );

   }catch(err){

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}

exports.mergeBranch =
async (req,res)=>{

   try{

      const {

         sourceBranchId,
         targetBranchId

      } = req.body;

      const source =
      await Branch.findById(
         sourceBranchId
      );

      const target =
      await Branch.findById(
         targetBranchId
      );

      if(
         !source ||
         !target
      ){
         return res.status(404)
         .json({
            message:
            "Branch not found"
         });
      }

      target.latestCommit =
      source.latestCommit;

      await target.save();

      res.json({

         message:
         `Merged ${source.name}
         into
         ${target.name}`
      });

   }catch(err){

      console.log(err);

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
};
