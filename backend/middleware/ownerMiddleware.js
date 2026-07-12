const Repository =
  require(
    "../models/Repository"
  );

module.exports =
  async (
    req,
    res,
    next
  ) => {
    const repo =
      await Repository.findById(
        req.params.id
      );

    if (!repo)
      return res
        .status(404)
        .json({
          message:
            "Repository not found",
        });

    if (
      repo.owner.toString() !==
      req.user
    )
      return res
        .status(403)
        .json({
          message:
            "Forbidden",
        });

    next();
  };