const fs =
require("fs");

const path =
require("path");

const {
   s3,
   S3_BUCKET
}
=
require("../config/aws");

async function downloadFolder(

   prefix,

   localPath
){

   const objects =
   await s3
   .listObjectsV2({

      Bucket:
      S3_BUCKET,

      Prefix:
      prefix
   })
   .promise();

   for(
      const obj
      of
      objects.Contents
   ){

      const data =
      await s3
      .getObject({

         Bucket:
         S3_BUCKET,

         Key:
         obj.Key
      })
      .promise();

      const relative =
      obj.Key.replace(

         prefix,

         ""
      );

      const filePath =
      path.join(

         localPath,

         relative
      );

      fs.mkdirSync(

         path.dirname(
            filePath
         ),

         {
            recursive:true
         }
      );

      fs.writeFileSync(

         filePath,

         data.Body
      );
   }
}

async function gitPull(

   repoPath,

   repoId
){

   const gitPath =
   path.join(

      repoPath,

      ".gitverse"
   );

   fs.mkdirSync(

      gitPath,

      {
         recursive:true
      }
   );

   await downloadFolder(

      `gitverse/${repoId}`,

      gitPath
   );

   return {

      message:
      "Pull successful"
   };
}

module.exports =
gitPull;