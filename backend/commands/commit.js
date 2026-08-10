const gitCommit =
require("../git/commit");

module.exports =
function(){

   const index =
   process.argv.indexOf(
      "-m"
   );

   if(
      index === -1
   ){

      console.log(
         "Message required"
      );

      return;
   }

   const message =
   process.argv[
      index + 1
   ];

   const hash =
   gitCommit(

      process.cwd(),

      message,

      "CLI_USER"
   );

   console.log(

      "Commit:",

      hash
   );
};