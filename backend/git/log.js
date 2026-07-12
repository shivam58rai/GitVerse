const fs =
require("fs");

const path =
require("path");

function gitLog(
   repoPath
){

   const headPath =
   path.join(

      repoPath,

      ".gitverse",

      "HEAD"
   );

   if(
      !fs.existsSync(
         headPath
      )
   ){

      return [];
   }

   let current =
   fs
   .readFileSync(
      headPath
   )
   .toString()
   .trim();

   const commits =
   [];

   while(current){

      const objectPath =
      path.join(

         repoPath,

         ".gitverse",

         "objects",

         current
      );

      if(
         !fs.existsSync(
            objectPath
         )
      ){
         break;
      }

      const commit =
      JSON.parse(

         fs.readFileSync(
            objectPath
         )
      );

      commits.push({

         hash:
         current,

         ...commit
      });

      current =
      commit.parent;
   }

   return commits;
}

module.exports =
gitLog;