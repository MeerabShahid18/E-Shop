const express = require("express");
const ErrorHandler = require("./middleware/error");
const cookieParser = require("cookie-parser");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");

//middlewares
app.use(
  cors({
    origin: ["http://localhost:3000",],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept", "X-Requested-With"],
  }),
);

app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static("uploads"));
// app.use("/", express.static("uploads")); //is used to serve static files (like images, PDFs, or any uploaded files) from the uploads folder so they can be accessed directly through a URL in the browser.
app.use(bodyParser.urlencoded({ extended: true }));

const path = require("path");
//config
if (process.env.NODE_ENV !== "production") {
  //it means NODE.ENV==development
  require("dotenv").config({
    path: "config/.env",
  });
}

//import routes
const user = require("./controller/user");
const shop = require("./controller/shop");
const product = require("./controller/product");
const event = require("./controller/event");
const coupon = require("./controller/coupounCode");
const payment=require('./controller/payment')
const order = require("./controller/order");
const conversation = require("./controller/conversation");
const message = require("./controller/message");

app.use("/api/v2/user", user);
app.use("/api/v2/shop", shop); //This line connects your user router module to the main Express app and makes all user-related routes available under the prefix /api/v2/user, helping keep the backend structured, scalable, and organized.
app.use("/api/v2/product", product);
app.use("/api/v2/event", event);
app.use("/api/v2/coupon", coupon);
app.use('/api/v2/payment',payment);
app.use("/api/v2/order", order);
app.use("/api/v2/conversation", conversation);
app.use("/api/v2/message", message);

//it's for error handling:
app.use(ErrorHandler);
module.exports = app;
