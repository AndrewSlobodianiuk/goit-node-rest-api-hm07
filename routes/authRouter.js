import express from "express";

import {
  createUser,
  getCurrentUser,
  loginUser,
  logoutUser,
  updateSubscription,
} from "../controllers/authController.js";
import { validateBody } from "../helpers/validateBody.js";
import { authenticate } from "../middlewares/authenticate.js";
import {
  createUserSchema,
  loginUserSchema,
  updateSubscriptionSchema,
} from "../schemas/authSchemas.js";

const authRouter = express.Router();

authRouter.post("/register", validateBody(createUserSchema), createUser);

authRouter.post("/login", validateBody(loginUserSchema), loginUser);

authRouter.get("/current", authenticate, getCurrentUser);

authRouter.post("/logout", authenticate, logoutUser);

authRouter.patch(
  "/subscription",
  authenticate,
  validateBody(updateSubscriptionSchema),
  updateSubscription
);

export { authRouter };
