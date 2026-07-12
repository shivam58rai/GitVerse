const router =
require("express")
.Router();

const auth =
require(
"../middleware/authMiddleware"
);

const controller =
require(
"../controllers/commit.controller"
);

router.post(
"/create/:repoId",
auth,
controller.createCommit
);

router.get(
"/repo/:repoId",
controller.getCommits
);

module.exports =
router;