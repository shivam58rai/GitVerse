const router =
require("express")
.Router();

const auth =
require(
"../middleware/authMiddleware"
);

const userController =
require(
"../controllers/user.controller"
);

router.patch(
"/follow/:id",
auth,
userController.toggleFollow
);

router.get(
"/:id",
userController.getProfile
);

module.exports =
router;