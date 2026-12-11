import "dotenv/config";

const nodeEnv = process.env.NODE_ENV ?? "development";
const isProduction = nodeEnv === "production";

const toInt = (value: string | undefined, fallback: number): number => {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isNaN(parsed) ? fallback : parsed;
};

const requireSecret = (name: string, devFallback: string): string => {
  const value = process.env[name];
  if (value) return value;

  if (isProduction) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  console.warn(`${name} not set — using an insecure development fallback.`);
  return devFallback;
};

export const config = {
  isProduction,
  server: {
    port: toInt(process.env.PORT, 5000),
    nodeEnv,
    corsOrigin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
  },
  db: {
    database: process.env.DB_NAME ?? "cssjourney_db",
    username: process.env.DB_USER ?? "postgres",
    password: process.env.DB_PASSWORD ?? "postgres",
    host: process.env.DB_HOST ?? "localhost",
    port: toInt(process.env.DB_PORT, 5432),
  },
  jwt: {
    accessSecretKey: requireSecret("ACCESS_SECRET_KEY", "dev_access_secret_key"),
    refreshSecretKey: requireSecret("REFRESH_SECRET_KEY", "dev_refresh_secret_key"),
    accessTokenExpiry: "120m",
    refreshTokenExpiry: "7d",
    refreshTokenMaxAgeMs: 7 * 24 * 60 * 60 * 1000,
  },
  ai: {
    geminiApiKey: process.env.GEMINI_API_KEY ?? "",
    geminiUrl: process.env.GEMINI_URL ?? "https://generativelanguage.googleapis.com/v1beta",
    model: process.env.GEMINI_MODEL ?? "gemini-2.5-flash",
    timeoutMs: toInt(process.env.GEMINI_TIMEOUT_MS, 120000),
  },
} as const;
