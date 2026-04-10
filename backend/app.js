const express = require("express");
const ErrorHandler = require("./utils/ErrorHandler");
const cookieParser = require("cookie-parser");
const app = express();
const bodyParser = require("body-parser");

//middlewares
app.use(express.json());
app.use(cookieParser());
app.use("/", express.static("uploads")); //is used to serve static files (like images, PDFs, or any uploaded files) from the uploads folder so they can be accessed directly through a URL in the browser.
app.use(bodyParser.urlencoded({ extended: true }));

//config
if (process.env.NODE_ENV !== "production") {
  //it means NODE.ENV==development
  require("dotenv").config({
    path: "backend/config/.env",
  });
}

//import routes
const user = require("./controller/user");

app.use("/api/v2/user", user); //This line connects your user router module to the main Express app and makes all user-related routes available under the prefix /api/v2/user, helping keep the backend structured, scalable, and organized.

//it's for error handling:
app.use(ErrorHandler);
module.exports = app;
