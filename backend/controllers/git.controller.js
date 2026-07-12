const gitInit =
require(
"../git/init"
);

const gitAdd =
require("../git/add");

const gitCommit =
require(
"../git/commit"
);

const gitLog =
require(
"../git/log"
);

const gitCheckout =
require(
"../git/checkout"
);

const gitRevert =
require(
"../git/revert"
);

const gitPush =
require(
"../git/push"
);

const gitPull =
require(
"../git/pull"
);

exports.initRepo =
async (req,res)=>{

   try{

      const path =
      `repos/${req.params.id}`;

      const result =
      gitInit(path);

      res.json(
         result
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

exports.addFile =
async (req,res)=>{

   try{

      const {
         path,
         content
      } = req.body;

      const repoPath =
      `repos/${req.params.id}`;

      const hash =
      gitAdd(

         repoPath,

         path,

         content
      );

      res.json({

         blobHash:
         hash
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

exports.commit =
async (req,res)=>{

   try{

      const hash =
      gitCommit(

         `repos/${req.params.id}`,

         req.body.message,

         req.user
      );

      res.json({

         commitHash:
         hash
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

exports.log =
(req,res)=>{

   try{

      const commits =
      gitLog(

         `repos/${req.params.id}`
      );

      res.json(
         commits
      );

   }catch(err){

      res.status(500)
      .json({
         message:
         "Server Error"
      });
   }
}

exports.checkout =
(req,res)=>{

   try{

      const result =
      gitCheckout(

         `repos/${req.params.id}`,

         req.body.commitHash
      );

      res.json(
         result
      );

   }catch(err){

      console.log(err);

      res.status(500)
      .json({

         message:
         err.message
      });
   }
}


exports.revert =
(req,res)=>{

   try{

      const result =
      gitRevert(

         `repos/${req.params.id}`,

         req.body.commitHash
      );

      res.json(
         result
      );

   }catch(err){

      console.log(err);

      res.status(500)
      .json({

         message:
         err.message
      });
   }
}

exports.push =
async (req,res)=>{

   try{

      const result =
      await gitPush(

         `repos/${req.params.id}`,

         req.params.id
      );

      res.json(
         result
      );

   }catch(err){

      console.log(err);

      res.status(500)
      .json({

         message:
         err.message
      });
   }
}

exports.pull =
async (req,res)=>{

   try{

      const result =
      await gitPull(

         `repos/${req.params.id}`,

         req.params.id
      );

      res.json(
         result
      );

   }catch(err){

      console.log(err);

      res.status(500)
      .json({

         message:
         err.message
      });
   }
}