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

async function uploadFolder(

   localFolder,

   remoteFolder
){

   const files =
   fs.readdirSync(
      localFolder
   );

   for(
      const file
      of files
   ){

      const fullPath =
      path.join(
         localFolder,
         file
      );

      const stats =
      fs.statSync(
         fullPath
      );

      if(
         stats.isDirectory()
      ){

         await uploadFolder(

            fullPath,

            `${remoteFolder}/${file}`
         );

      }else{

         const content =
         fs.readFileSync(
            fullPath
         );

         await s3.putObject({

            Bucket:
            S3_BUCKET,

            Key:
            `${remoteFolder}/${file}`,

            Body:
            content
         })
         .promise();
      }
   }
}

async function gitPush(
   repoPath,
   repoId
){

   const gitPath =
   path.join(
      repoPath,
      ".gitverse"
   );

   await uploadFolder(

      gitPath,

      `gitverse/${repoId}`
   );

   return {
      message:
      "Push successful"
   };
}

module.exports =
gitPush;