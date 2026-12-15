require("dotenv").config({ path: "./secret.env" });
const Redis = require("ioredis");

const REDIS_URL = process.env.REDIS_URL;

const noopRedis = {
  on: () => {},
  set: async () => null,
  publish: async () => 0,
  subscribe: () => {},
};

const pub = REDIS_URL ? new Redis(REDIS_URL, { lazyConnect: true }) : noopRedis;
const sub = REDIS_URL ? new Redis(REDIS_URL, { lazyConnect: true }) : noopRedis;

if (REDIS_URL) {
  pub.on("error", (err) => console.error("Redis pub error:", err.message));
  sub.on("error", (err) => console.error("Redis sub error:", err.message));
}

const redisConnection = async () => {
  if (!REDIS_URL) {
    console.warn("REDIS_URL not configured; Redis pub/sub disabled.");
    return;
  }
  try {
    await pub.set("foo", "bar");
    console.log("Redis connected successfully");
  } catch (error) {
    console.error("Redis connection error:", error);
  }
};
module.exports = { pub, sub, redisConnection };
