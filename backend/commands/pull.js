const gitPull =
require("../git/pull");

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

    await gitPull(
        process.cwd(),
        repoName
    );

    console.log(
        "Pull successful"
    );
};