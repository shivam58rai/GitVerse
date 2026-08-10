const fs =
require("fs");

const path =
require("path");

const gitAdd =
require("../git/add");

module.exports =
function(){

   const filePath =
   process.argv[3];

   if(
      !filePath
   ){

      console.log(
         "Please provide file"
      );

      return;
   }

   const absolute =
   path.join(

      process.cwd(),

      filePath
   );

   if(
      !fs.existsSync(
         absolute
      )
   ){

      console.log(
         "File not found"
      );

      return;
   }

   const content =
   fs.readFileSync(
      absolute,
      "utf8"
   );

   const hash =
   gitAdd(

      process.cwd(),

      filePath,

      content
   );

   console.log(

      "Added:",

      hash
   );
};