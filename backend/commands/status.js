const fs = require("fs");
const path = require("path");

module.exports = function(){

    const indexPath = path.join(
        process.cwd(),
        ".gitverse",
        "index"
    );

    if(!fs.existsSync(indexPath)){
        console.log("Not a GitVerse repository");
        return;
    }

    const index = JSON.parse(
        fs.readFileSync(indexPath)
    );

    console.log("\nStaged Files:\n");

    if(index.length===0){
        console.log("Nothing to commit");
        return;
    }

    index.forEach(file=>{
        console.log(file.path);
    });
};