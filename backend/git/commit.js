const fs =
require("fs");

const path =
require("path");

const crypto =
require("crypto");

const writeTree =
require(
"./writeTree"
);

function gitCommit(

   repoPath,

   message,

   author
){

   const treeHash =
   writeTree(
      repoPath
   );

   const headPath =
   path.join(

      repoPath,

      ".gitverse",

      "HEAD"
   );

   let parent =
   null;

   if(
      fs.existsSync(
         headPath
      )
   ){

      parent =
      fs
      .readFileSync(
         headPath
      )
      .toString()
      .trim();
   }

   const commit = {

      tree:
      treeHash,

      parent,

      author,

      message,

      timestamp:
      Date.now()
   };

   const commitString =
   JSON.stringify(
      commit
   );

   const commitHash =
   crypto
   .createHash(
      "sha1"
   )
   .update(
      commitString
   )
   .digest(
      "hex"
   );

   fs.writeFileSync(

      path.join(

         repoPath,

         ".gitverse",

         "objects",

         commitHash
      ),

      JSON.stringify({

         type:"commit",

         ...commit
      })
   );

   fs.writeFileSync(

      headPath,

      commitHash
   );

   fs.writeFileSync(

      path.join(

         repoPath,

         ".gitverse",

         "index"
      ),

      JSON.stringify([])
   );

   return commitHash;
}

module.exports =
gitCommit;