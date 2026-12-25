import dotenv from "dotenv";
dotenv.config();

const config = {
  PORT: process.env.PORT || 3000,
  MONGO_URI: process.env.MONGO_URI || "mongodb://localhost:27017/watchparty",
  Access_Token_Secret: process.env.Access_Token_Secret,
  Refresh_Token_Secret: process.env.Refresh_Token_Secret,
  REDIS_URL: process.env.REDIS_URL,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
};

export default config;