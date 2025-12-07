import { HttpError } from "../helpers/HttpError.js";
import { verifyToken } from "../helpers/jwt.js";
import { findUser } from "../services/authServices.js";

export const authenticate = async (req, res, next) => {
  const authorization = req.get("Authorization");
  if (!authorization) throw HttpError(401, "Not authorized");

  const [bearer, token] = authorization.split(" ");
  if (bearer !== "Bearer" || !token) throw HttpError(401, "Not authorized");

  const { data, error } = verifyToken(token);
  if (error) throw HttpError(401, "Not authorized");

  const user = await findUser({ id: data.id });
  if (!user || user.token !== token) throw HttpError(401, "Not authorized");

  req.user = user;
  next();
};
