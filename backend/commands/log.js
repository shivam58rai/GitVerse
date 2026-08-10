const gitLog =
require("../git/log");

module.exports =
function(){

   const commits =
   gitLog(
      process.cwd()
   );

   commits.forEach(
      commit=>{

         console.log(
            "\nCommit:",
            commit.hash
         );

         console.log(
            "Message:",
            commit.message
         );

         console.log(
            "Author:",
            commit.author
         );
      }
   );
};