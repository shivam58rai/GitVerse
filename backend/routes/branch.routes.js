const router =
require("express")
.Router();

const auth =
require(
"../middleware/authMiddleware"
);

const controller =
require(
"../controllers/branch.controller"
);

router.post(
"/create/:repoId",
auth,
controller.createBranch
);

router.patch(
"/checkout/:id",
auth,
controller.checkoutBranch
);

router.get(
"/repo/:repoId",
controller.getBranches
);

router.post(
   "/merge",
   auth,
   controller.mergeBranch
);
module.exports =
router;