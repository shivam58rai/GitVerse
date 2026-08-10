const fs =
require("fs");

const path =
require("path");

module.exports =
function(){

   const branchName =
   process.argv[3];

   const headsPath =
   path.join(

      process.cwd(),

      ".gitverse",

      "refs",

      "heads"
   );

   fs.mkdirSync(

      headsPath,

      {
         recursive:true
      }
   );

   if(
      !branchName
   ){

      const branches =
      fs.readdirSync(
         headsPath
      );

      branches.forEach(
         branch=>{

            console.log(
               branch
            );
         }
      );

      return;
   }

   const head =
   fs
   .readFileSync(

      path.join(

         process.cwd(),

         ".gitverse",

         "HEAD"
      )
   )
   .toString()
   .trim();

   fs.writeFileSync(

      path.join(
         headsPath,
         branchName
      ),

      head
   );

   console.log(

      "Created branch:",

      branchName
   );
};