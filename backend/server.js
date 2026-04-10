const app = require("./app");
const connectDatabase = require("./db/Database");

//handling uncaught exception
process.on("uncaughtException", (err) => {
  console.log(`Error : ${err.message}`);
  console.log(`shutting down the server for handling uncaught exception`);
});

//config
if (process.env.NODE_ENV !== "production") {
  //it means NODE.ENV==development
  require("dotenv").config({
    path: "backend/config/.env",
  });
}

//connect to db
connectDatabase();

//create server
const server = app.listen(process.env.PORT, () => {
  console.log(
    `server is running on http://localhost:${process.env.PORT}`,
  );
});

// unhandled promise rejection
process.on("unhandledRejection", (err) => {
  console.log(`shutting down the server for ${err.message}`);
  console.log(`shutting down the server for unhandled promise rejection`);

  server.close(() => {
    process.exit(1);
  });
});
