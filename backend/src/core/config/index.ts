import dotenv from "dotenv";

// Load environment variables
const result = dotenv.config();

// Handle .env loading errors
if (result.error) {
  const isVercel = process.env.VERCEL === "1";
  const isProduction = process.env.NODE_ENV === "production";

  if (result.error.message.includes("ENOENT")) {
    if (!isVercel && !isProduction) {
      throw new Error(
        "⚠️  .env file not found. Please create one based on .env.example",
      );
    } else {
      console.warn(
        "⚠️  .env file not found. Using platform environment variables.",
      );
    }
  } else {
    throw new Error(`Failed to load .env file: ${result.error.message}`);
  }
}

// Validate and parse configuration
export const config = {
  server: {
    port: parseInt(process.env.PORT || "3030"),
    env: process.env.NODE_ENV,
    isProduction: process.env.NODE_ENV === "production",
    isDevelopment: process.env.NODE_ENV === "development",
    isTest: process.env.NODE_ENV === "test",
    requestTimeout: parseInt(process.env.REQUEST_TIMEOUT || "30000"),
  },
  database: {
    url: process.env.DATABASE_URL,
    logging: process.env.DB_LOGGING === "true",
  },
  security: {
    cors: {
      allowedOrigins: process.env.ALLOWED_ORIGINS || "http://localhost:3000",
    },
    rateLimit: {
      windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || "900000"),
      max: parseInt(process.env.RATE_LIMIT_MAX || "100"),
    },
    jwt: {
      secret: process.env.JWT_SECRET,
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
      issuer: process.env.JWT_ISSUER || "ignitor-app",
    },
    bcrypt: {
      saltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS || "12", 10),
    },
  },
  defaultAdmin: {
    email: process.env.DEFAULT_ADMIN_EMAIL,
    password: process.env.DEFAULT_ADMIN_PASSWORD,
  },
  logging: {
    level: process.env.LOG_LEVEL || "info",
    path: process.env.LOG_FILE_PATH || "logs/app.log",
  },
  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY || "",
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || "",
    currency: process.env.STRIPE_CURRENCY || "eur",
  },
};

export default config;
