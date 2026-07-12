const fs =
require("fs");

const path =
require("path");

function checkout(

   repoPath,

   commitHash
){

   const commitPath =
   path.join(

      repoPath,

      ".gitverse",

      "objects",

      commitHash
   );

   if(
      !fs.existsSync(
         commitPath
      )
   ){
      throw Error(
         "Commit not found"
      );
   }

   const commit =
   JSON.parse(

      fs.readFileSync(
         commitPath
      )
   );

   const treeHash =
   commit.tree;

   const treePath =
   path.join(

      repoPath,

      ".gitverse",

      "objects",

      treeHash
   );

   const tree =
   JSON.parse(

      fs.readFileSync(
         treePath
      )
   );

   for(

      const filePath
      in
      tree.tree

   ){

      const blobHash =
      tree.tree[
         filePath
      ];

      const blob =
      JSON.parse(

         fs.readFileSync(

            path.join(

               repoPath,

               ".gitverse",

               "objects",

               blobHash
            )
         )
      );

      const fullPath =
      path.join(

         repoPath,

         filePath
      );

      fs.mkdirSync(

         path.dirname(
            fullPath
         ),

         {
            recursive:true
         }
      );

      fs.writeFileSync(

         fullPath,

         blob.content
      );
   }

   fs.writeFileSync(

      path.join(

         repoPath,

         ".gitverse",

         "HEAD"
      ),

      commitHash
   );

   return {
      message:
      "Checkout complete"
   };
}

module.exports =
checkout;