// require("dotenv").config();
require("dotenv").config({ path: "../secret.env" });
const mongoose = require("mongoose");
let connectionPromise = null;

const connectDatabase = async () => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  const dbUri =
    process.env.DB_URI ||
    "mongodb+srv://Priyam:Pkpriyam%4069@cluster0.ukqohp4.mongodb.net/?retryWrites=true&w=majority";

  connectionPromise = mongoose
    .connect(dbUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
    })
    .then((data) => {
      console.log(`Mongodb connected with server: ${data.connection.host}`);
      return data;
    })
    .catch((err) => {
      connectionPromise = null;
      console.log("The error is: - " + err);
    });

  return connectionPromise;
};

module.exports = connectDatabase;
