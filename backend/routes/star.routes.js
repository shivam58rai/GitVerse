const router =
require("express")
.Router();

const auth =
require(
"../middleware/authMiddleware"
);

const starController =
require(
"../controllers/star.controller"
);

router.patch(
"/:id",
auth,
starController.toggleStar
);

module.exports =
router;