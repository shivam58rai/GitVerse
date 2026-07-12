const Repository =require("../models/Repository" );
const Branch =
require("../models/Branch");
const User =require("../models/User");
const Activity =require("../models/Activity");

exports.createRepo =
  async (
    req,
    res
  ) => {
    try {
      const {
        name,
        description,
        visibility,
      } = req.body;
      

      const existingRepo =
       await Repository.findOne({      
        owner:req.user,
        name
        });

    if(existingRepo){
        return res
        .status(400)
        .json({
          message:
           "Repository already exists"
         });
    }
      const repo =
        await Repository.create(
          {
            name,
            description,
            visibility,
            owner:
              req.user,
            contributors:
              [req.user],
          }
        );
        // assigning branch to the new repo
        
        const mainBranch =
await Branch.create({

   name:"main",

   repository:
   repo._id,

   createdBy:
   req.user,

   isDefault:true
});

repo.branches.push(
   mainBranch._id
);

repo.currentBranch =
mainBranch._id;

await repo.save();

      await User.findByIdAndUpdate(
        req.user,
        {
          $push: {
            repositories:
              repo._id,
          },
        }
      );
      await Activity.create({
   user:req.user,
   repository:repo._id,
   type:"CREATE_REPO"
});

      res.status(201).json(
        repo
      );
    } catch (err) {
      console.log(err);

      res.status(500).json(
        {
          message:
            "Server Error",
        }
      );
    }
  };

  exports.getMyRepos =
  async (
    req,
    res
  ) => {
    try {
      const repos =
        await Repository.find(
          {
            owner:
              req.user,
          }
        );

      res.json(repos);
    } catch (err) {
      res.status(500).json(
        {
          message:
            "Server Error",
        }
      );
    }
  };

  exports.getRepo =
  async (
    req,
    res
  ) => {
    try {
      const repo =
        await Repository.findById(
          req.params.id
        )
          .populate(
            "owner"
          )
          .populate(
            "issues"
          );

      if (!repo)
        return res
          .status(404)
          .json({
            message:
              "Repository not found",
          });

      res.json(repo);
    } catch (err) {
      res.status(500).json(
        {
          message:
            "Server Error",
        }
      );
    }
  };

  exports.searchRepo =
  async (
    req,
    res
  ) => {
    try {
      const q =
        req.query.q;

      const repos =
        await Repository.find(
          {
            name: {
              $regex:
                q,
              $options:
                "i",
            },
          }
        );

      res.json(repos);
    } catch (err) {
      res.status(500).json(
        {
          message:
            "Server Error",
        }
      );
    }
  };

  exports.deleteRepo =
  async (
    req,
    res
  ) => {
    try {
      await Repository.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message:
          "Repository deleted",
      });
    } catch (err) {
      res.status(500).json(
        {
          message:
            "Server Error",
        }
      );
    }
  };