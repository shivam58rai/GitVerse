const router =
require("express")
.Router();

const auth =
require(
"../middleware/authMiddleware"
);

const controller =
require(
"../controllers/issue.controller"
);

router.post(
"/create/:repoId",
auth,
controller.createIssue
);

router.get(
"/repo/:repoId",
controller.getRepoIssues
);

router.patch(
"/toggle/:id",
auth,
controller.toggleIssue
);

router.post(
"/comment/:id",
auth,
controller.commentIssue
);

module.exports =
router;