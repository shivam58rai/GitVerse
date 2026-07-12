const crypto =
require("crypto");

const fs =
require("fs");

const path =
require("path");

function hashObject(
   repoPath,
   filePath,
   content
){

   const hash =
   crypto
   .createHash("sha1")
   .update(content)
   .digest("hex");

   const objectPath =
   path.join(

      repoPath,

      ".gitverse",

      "objects",

      hash
   );

   fs.writeFileSync(

      objectPath,

      JSON.stringify({

         type:"blob",

         content
      })
   );

   return hash;
}

module.exports =
hashObject;