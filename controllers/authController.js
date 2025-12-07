import { normalizeEmail } from "../helpers/normalizeEmail.js";
import * as authService from "../services/authServices.js";

export const createUser = async (req, res) => {
  const { email } = req.body;
  const normalizedEmail = normalizeEmail(email);

  const user = await authService.createUser({
    ...req.body,
    email: normalizedEmail,
  });

  res.status(201).json({
    user: {
      email: user.email,
      subscription: user.subscription,
    },
  });
};

export const loginUser = async (req, res) => {
  const { email } = req.body;
  const normalizedEmail = normalizeEmail(email);

  const data = await authService.loginUser({
    ...req.body,
    email: normalizedEmail,
  });

  res.json(data);
};

export const getCurrentUser = async (req, res) => {
  res.json({
    email: req.user.email,
    subscription: req.user.subscription,
  });
};

export const logoutUser = async (req, res) => {
  await authService.logoutUser(req.user);

  res.status(204).send();
};

export const updateSubscription = async (req, res) => {
  const updatedUser = await authService.updateSubscription(req.user, req.body);

  res.json({
    email: updatedUser.email,
    subscription: updatedUser.subscription,
  });
};
