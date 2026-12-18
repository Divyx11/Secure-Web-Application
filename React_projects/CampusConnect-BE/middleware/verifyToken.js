import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token)
    return res
      .status(401)
      .json({ message: "Token Expired - Login again", status: false });

  const user = jwt.verify(token, process.env.JWT_SECRET_KEY);

  if (!user)
    return res.status(401).json({ message: "Invalid Token", status: false });

  req.user = user;
  next();
};
