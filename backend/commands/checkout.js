const fs =
require("fs");

const path =
require("path");

module.exports =
function(){

   const branch =
   process.argv[3];

   if(
      !branch
   ){

      console.log(
         "Branch required"
      );

      return;
   }

   const branchPath =
   path.join(

      process.cwd(),

      ".gitverse",

      "refs",

      "heads",

      branch
   );

   if(
      !fs.existsSync(
         branchPath
      )
   ){

      console.log(
         "Branch not found"
      );

      return;
   }

   fs.writeFileSync(

      path.join(

         process.cwd(),

         ".gitverse",

         "HEAD"
      ),

      fs
      .readFileSync(
         branchPath
      )
      .toString()
   );

   console.log(

      "Switched to",

      branch
   );
};