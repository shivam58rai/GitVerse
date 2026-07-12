const fs =
require("fs");

const path =
require("path");

function gitMerge(

   repoPath,

   targetBranch,

   sourceBranch
){

   const targetPath =
   path.join(

      repoPath,

      ".gitverse",

      "refs",

      "heads",

      targetBranch
   );

   const sourcePath =
   path.join(

      repoPath,

      ".gitverse",

      "refs",

      "heads",

      sourceBranch
   );

   if(
      !fs.existsSync(
         sourcePath
      )
   ){

      throw Error(
         "Source branch not found"
      );
   }

   const latestCommit =
   fs
   .readFileSync(
      sourcePath
   )
   .toString();

   fs.writeFileSync(

      targetPath,

      latestCommit
   );

   return {

      message:
      `Merged ${sourceBranch} into ${targetBranch}`
   };
}

module.exports =
gitMerge;