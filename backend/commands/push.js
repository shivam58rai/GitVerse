const gitPush =
require("../git/push");

module.exports =
async function(){

    const repoName =
    process.argv[3];

    if(!repoName){
        console.log(
            "Repository id required"
        );
        return;
    }

    await gitPush(
        process.cwd(),
        repoName
    );

    console.log(
        "Push successful"
    );
};