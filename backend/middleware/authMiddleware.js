const jwt = require(
  "jsonwebtoken"
);

module.exports = (
  req,
  res,
  next
) => {
  try {
    const token =
      req.headers.authorization;

    if (!token)
      return res
        .status(401)
        .json({
          message:
            "Unauthorized",
        });

    const decoded =
      jwt.verify(
        token.split(" ")[1],
        process.env.JWT_SECRET
      );

    req.user =
      decoded.id;

    next();
  } catch (err) {
    return res
      .status(401)
      .json({
        message:
          "Invalid Token",
      });
  }
};