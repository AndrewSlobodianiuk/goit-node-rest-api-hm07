import cors from "cors";
import express from "express";
import morgan from "morgan";

import "dotenv/config";

import { connectDatabase } from "./db/connectDatabase.js";
import { errorHandler } from "./middlewares/errorhandler.js";
import { notFoundHandler } from "./middlewares/notFoundHandler.js";
import { authRouter } from "./routes/authRouter.js";
import { contactsRouter } from "./routes/contactsRouter.js";

const app = express();

app.use(morgan("tiny"));
app.use(cors());
app.use(express.json());

app.use("/api/contacts", contactsRouter);
app.use("/api/auth", authRouter);

app.use(notFoundHandler);
app.use(errorHandler);

await connectDatabase();

const port = Number(process.env.SERVER_PORT) || 3000;

app.listen(port, () => {
  console.log(`Server is running. Use our API on port: ${port}`);
});
