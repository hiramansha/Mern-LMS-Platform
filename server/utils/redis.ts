import { Redis } from "ioredis";
require("dotenv").config();

const redisClient = () => {
  if (process.env.REDIS_URL) {
    console.log("Redis connected");
    return process.env.REDIS_URL;
  }
  throw new Error("Redis connection failed: REDIS_URL missing");
};

export const redis = new Redis(redisClient(), { lazyConnect: true });
