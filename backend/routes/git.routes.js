const router =
require("express")
.Router();

const auth =
require(
"../middleware/authMiddleware"
);

const controller =
require(
"../controllers/git.controller"
);

router.post(
"/init/:id",
auth,
controller.initRepo
);

router.post(

   "/add/:id",

   auth,

   controller.addFile
);

router.post(

   "/commit/:id",

   auth,

   controller.commit
);
router.get(

   "/log/:id",

   auth,

   controller.log
);
router.post(

   "/checkout/:id",

   auth,

   controller.checkout
);

router.post(

   "/revert/:id",

   auth,

   controller.revert
);

router.post(

   "/push/:id",

   auth,

   controller.push
);

router.post(

   "/pull/:id",

   auth,

   controller.pull
);
module.exports =
router;