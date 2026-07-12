const fs =
require("fs");

const path =
require("path");

const crypto =
require("crypto");

function writeTree(
   repoPath
){

   const indexPath =
   path.join(

      repoPath,

      ".gitverse",

      "index"
   );

   const index =
   JSON.parse(

      fs.readFileSync(
         indexPath
      )
   );

   const tree =
   {};

   index.forEach(
      item=>{

         tree[
            item.path
         ] =
         item.blobHash;
      }
   );

   const treeString =
   JSON.stringify(
      tree
   );

   const treeHash =
   crypto
   .createHash(
      "sha1"
   )
   .update(
      treeString
   )
   .digest(
      "hex"
   );

   fs.writeFileSync(

      path.join(

         repoPath,

         ".gitverse",

         "objects",

         treeHash
      ),

      JSON.stringify({

         type:"tree",

         tree
      })
   );

   return treeHash;
}

module.exports =
writeTree;