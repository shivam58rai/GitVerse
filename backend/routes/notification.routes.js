const router =
require("express")
.Router();

const auth =
require(
"../middleware/authMiddleware"
);

const controller =
require(
"../controllers/notification.controller"
);

router.get(
"/",
auth,
controller.getNotifications
);

router.patch(
"/:id",
auth,
controller.markAsRead
);

module.exports =
router;