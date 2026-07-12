const router =
require("express")
.Router();

const controller =
require(
"../controllers/activity.controller"
);

router.get(
"/",
controller.getFeed
);

module.exports =
router;