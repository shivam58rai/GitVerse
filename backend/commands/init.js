const gitInit =
require("../git/init");

module.exports =
function(){

   gitInit(
      process.cwd()
   );

   console.log(
      "Repository initialized"
   );
};