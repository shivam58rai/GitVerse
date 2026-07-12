const checkout =
require("./checkout");

function revert(

   repoPath,

   commitHash
){

   checkout(

      repoPath,

      commitHash
   );

   return {

      message:
      "Repository reverted"
   };
}

module.exports =
revert;