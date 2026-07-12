const router =
  require("express")
    .Router();

const repoController =
  require(
    "../controllers/repo.controller"
  );

const auth =
  require(
    "../middleware/authMiddleware"
  );

router.post(
  "/create",
  auth,
  repoController.createRepo
);

router.get(
  "/me",
  auth,
  repoController.getMyRepos
);

router.get(
  "/search",
  repoController.searchRepo
);

router.get(
  "/:id",
  repoController.getRepo
);

router.delete(
  "/:id",
  auth,
  repoController.deleteRepo
);

module.exports =
  router;