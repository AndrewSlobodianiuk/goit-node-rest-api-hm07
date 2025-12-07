import bcrypt from "bcrypt";

import { User } from "../db/models/User.js";
import { HttpError } from "../helpers/HttpError.js";
import { createToken } from "../helpers/jwt.js";

const { JWT_SECRET } = process.env;

export const findUser = (payload) =>
  User.findOne({
    where: {
      ...payload,
    },
  });

export const createUser = async (payload) => {
  const existingUser = await findUser({ email: payload.email });

  if (existingUser) throw HttpError(409, "Email in use");

  const hashPassword = await bcrypt.hash(payload.password, 10);

  return User.create({ ...payload, password: hashPassword });
};

export const loginUser = async ({ email, password }) => {
  const user = await findUser({ email });

  if (!user) throw HttpError(401, "Email or password is wrong");

  const passwordCompare = await bcrypt.compare(password, user.password);
  if (!passwordCompare) throw HttpError(401, "Email or password is wrong");

  const payload = {
    id: user.id,
  };

  const token = createToken(payload);

  await user.update({ token });

  return {
    token,
    user: {
      email: user.email,
      subscription: user.subscription,
    },
  };
};

export const logoutUser = async (user) => {
  await user.update({ token: null });

  return true;
};

export const updateSubscription = async (user, payload) => {
  const updatedUser = await user.update({ subscription: payload.subscription });

  return updatedUser;
};
