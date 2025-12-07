import Joi from "joi";
import { emailRegExp } from "../db/constants/authConstants.js";

export const createUserSchema = Joi.object({
  password: Joi.string().required(),
  email: Joi.string().pattern(emailRegExp).required().messages({
    "string.pattern.base": "Email format is invalid",
    "any.required": "Email is required",
  }),
  subscription: Joi.string()
    .valid("starter", "pro", "business")
    .default("starter"),
});

export const loginUserSchema = Joi.object({
  password: Joi.string().required(),
  email: Joi.string().pattern(emailRegExp).required().messages({
    "string.pattern.base": "Email format is invalid",
    "any.required": "Email is required",
  }),
});

export const updateSubscriptionSchema = Joi.object({
  subscription: Joi.string().valid("starter", "pro", "business").required(),
});
