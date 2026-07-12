const fs =
require("fs");

const path =
require("path");

function gitInit(
   repoPath
){

   const gitDir =
   path.join(
      repoPath,
      ".gitverse"
   );

   fs.mkdirSync(
      gitDir,
      {
         recursive:true
      }
   );

   fs.mkdirSync(
      path.join(
         gitDir,
         "objects"
      ),
      {
         recursive:true
      }
   );

   fs.mkdirSync(
      path.join(
         gitDir,
         "refs",
         "heads"
      ),
      {
         recursive:true
      }
   );

   fs.writeFileSync(

      path.join(
         gitDir,
         "HEAD"
      ),

      "refs/heads/main"
   );

   fs.writeFileSync(

      path.join(
         gitDir,
         "index"
      ),

      JSON.stringify([])
   );

   return {
      message:
      "Initialized GitVerse repository"
   };
}

module.exports =
gitInit;