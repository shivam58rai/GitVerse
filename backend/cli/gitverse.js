#!/usr/bin/env node

const command =
process.argv[2];

switch(command){

   case "init":

      require(
         "../commands/init"
      )();

      break;


    case "add":

       require(
          "../commands/add"
       )();

       break;

    case "commit":

       require(
          "../commands/commit"
       )();

       break;

    case "log":

        require(
           "../commands/log"
        )();

        break;

     case "branch":

        require(
           "../commands/branch"
        )();

        break;

    case "checkout":

        require(
           "../commands/checkout"
        )();

        break;

    case "status":
        require("../commands/status")();
        break;
   
    case "revert":
        require("../commands/revert")();
        break;

    case "push":
        require("../commands/push")();
        break;

    case "pull":
        require("../commands/pull")();
        break;
   
   default:

      console.log(
         "Unknown command"
      );
}