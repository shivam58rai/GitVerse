const gitRevert =
require("../git/revert");

module.exports =
function(){

    const hash =
    process.argv[3];

    if(!hash){
        console.log(
            "Commit hash required"
        );
        return;
    }

    gitRevert(
        process.cwd(),
        hash
    );

    console.log(
        "Repository reverted"
    );
};