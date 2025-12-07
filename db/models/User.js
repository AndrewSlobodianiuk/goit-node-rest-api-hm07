import { DataTypes } from "sequelize";

import { emailRegExp } from "../constants/authConstants.js";
import { sequelize } from "../sequelize.js";

export const User = sequelize.define("user", {
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notNull: {
        msg: "Password is required",
      },
      notEmpty: {
        msg: "Password is required",
      },
    },
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: {
      args: true,
      msg: "Email already exists",
    },
    validate: {
      notNull: {
        msg: "Email is required",
      },
      notEmpty: {
        msg: "Email is required",
      },
      is: {
        args: emailRegExp,
        msg: "Email format is invalid",
      },
    },
  },

  subscription: {
    type: DataTypes.ENUM,
    values: ["starter", "pro", "business"],
    defaultValue: "starter",
  },

  token: {
    type: DataTypes.STRING,
    defaultValue: null,
  },
});
