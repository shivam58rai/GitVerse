const fs =
require("fs");

const path =
require("path");

const hashObject =
require("./hashObject");

function gitAdd(

   repoPath,

   filePath,

   content
){

   const hash =
   hashObject(

      repoPath,

      filePath,

      content
   );

   const indexPath =
   path.join(

      repoPath,

      ".gitverse",

      "index"
   );

   let index = [];

   if(
      fs.existsSync(
         indexPath
      )
   ){

      index =
      JSON.parse(

         fs.readFileSync(
            indexPath
         )
      );
   }

   index.push({

      path:filePath,

      blobHash:hash
   });

   fs.writeFileSync(

      indexPath,

      JSON.stringify(
         index,
         null,
         2
      )
   );

   return hash;
}

module.exports =
gitAdd;