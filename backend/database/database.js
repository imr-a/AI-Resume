const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../secret.env") });
const mongoose = require("mongoose");
let connectionPromise = null;

const connectDatabase = async () => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  const dbUri = process.env.DB_URI;
  if (!dbUri) {
    const error = new Error("DB_URI is not configured. Set it in backend/secret.env.");
    error.statusCode = 503;
    throw error;
  }

  connectionPromise = mongoose
    .connect(dbUri, {
      serverSelectionTimeoutMS: 5000,
    })
    .then((data) => {
      console.log(`Mongodb connected with server: ${data.connection.host}`);
      return data;
    })
    .catch((err) => {
      connectionPromise = null;
      const error = new Error(`MongoDB connection failed: ${err.message}`);
      error.statusCode = 503;
      throw error;
    });

  return connectionPromise;
};

module.exports = connectDatabase;
