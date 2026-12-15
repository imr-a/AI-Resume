const express = require("express");
const app = express();
const http = require("http");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
const errorMiddleware = require("./middleware/error");
const dotenv = require("dotenv");
require("dotenv").config({ path: path.join(__dirname, "secret.env") });
const mongoose = require("mongoose");
const connectDatabase = require("./database/database");
const { redisConnection } = require("./socketHandlers/pubSub");
const User = require("./models/userModel");
const Skill = require("./models/skillModel");
// GraphQL imports
const typeDefs = require("./graphql/typeDefs");
const resolvers = require("./graphql/resolvers");
const { isAuthenticatedUserGraphQl } = require("./middleware/auth");

const allowedOrigins = [
  "http://localhost:3000",
  "https://recruitingwebsite.online",
  "https://www.recruitingwebsite.online",
  process.env.CLIENT_URL,
  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
  process.env.VERCEL_BRANCH_URL
    ? `https://${process.env.VERCEL_BRANCH_URL}`
    : null,
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : null,
].filter(Boolean);

// Middleware Setup
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        origin.endsWith(".vercel.app")
      ) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

// Route Imports
app.get("/", (req, res) => {
  res.send("Recruitify Api is working fine");
});
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.use("/api", (req, res, next) => {
  connectDatabase().then(() => next()).catch(next);
});
const user = require("./routes/userRoute");
const group = require("./routes/groupRoutes");
const friendInvitationRoutes = require("./routes/friendInvitationRoutes");
const posts = require("./routes/postRouter");
const jobs = require("./routes/jobsRouter");
const profile = require("./routes/profileRouter");
const skills = require("./routes/skillsRouter");

app.use("/api/v1", user);
app.use("/api/v1", group);
app.use("/api/friend-invitation", friendInvitationRoutes);
app.use("/api/posts", posts);
app.use("/api/jobs", jobs);
app.use("/api/profile", profile);
app.use("/api/skills", skills);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Connecting to the database
connectDatabase().catch((error) => {
  console.error("MongoDB startup connection failed:", error.message);
});
if (!process.env.VERCEL) {
  redisConnection();
}

// ApolloServer Setup (GraphQL)
const apolloServer = new ApolloServer({
  typeDefs,
  resolvers,
});
let apolloHandler = null;
const apolloStartPromise = apolloServer.start().then(() => {
  apolloHandler = expressMiddleware(apolloServer, {
    context: async ({ req }) => ({
      user: req.user,
    }),
  });
});

app.use(
  "/graphql",
  isAuthenticatedUserGraphQl,
  async (req, res, next) => {
    await apolloStartPromise;
    return apolloHandler(req, res, next);
  }
);

// Error Middleware
app.use(errorMiddleware);

if (require.main === module && !process.env.VERCEL) {
  // Handling Uncaught Exception
  process.on("uncaughtException", (err) => {
    console.log(`Error: ${err.message}`);
    console.log(`Shutting down the server due to Uncaught Exception`);
    process.exit(1);
  });

  // Creating HTTP Server
  const server = http.createServer(app);

  // Register Socket.IO server
  const socketServer = require("./socketServer");
  socketServer.registerSocketServer(server);

  // Start the server
  const PORT = process.env.PORT || 4000;
  server.listen(PORT, () => {
    console.log(`Server is working on http://localhost:${PORT}`);
  });

  // Unhandled Promise Rejection
  process.on("unhandledRejection", (err) => {
    console.log(`Error: ${err.message}`);
    console.log(`Shutting down the server due to Unhandled Promise Rejection`);

    server.close(() => {
      process.exit(1);
    });
  });
}

module.exports = app;
