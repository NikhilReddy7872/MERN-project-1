import express, { request } from "express";
import nodeRoutes from "./routes/nodeRoutes.js";
import { ConnectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/ratelimiter.js";
// we can also use const express=require(express) for commonjs
dotenv.config({ quiet: true });
const PORT = process.env.PORT || 5001;
const app = express();

//middleware
app.use(express.json());
app.use(rateLimiter);

//simple middleware example
//app.use((req, res, next) => {
//  console.log(`request type is ${req.method} and  request url is ${req.url}`);
//next();
//});
app.use("/api/notes", nodeRoutes);
ConnectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server started running on  port", PORT);
  });
});
