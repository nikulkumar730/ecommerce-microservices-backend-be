module.exports = {
  service: {
    port: 8080,
    host: "0.0.0.0",
    endpoint: "v1/api",
  },
  cookie: {
    secret: process.env.COOKIE_SECRET || "your-cookie-secret",
  },
  cors: {
    origin: process.env.CORS_ORIGIN?.split(",") || ["http://localhost:3000"],
    allowedHeaders: "access-control-allow-origin,content-type",
    credentials: true,
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  },
  postgres: {
    user: process.env.POSTGRES_USER || "postgres",
    password: process.env.POSTGRES_PASSWORD || "password",
    host: process.env.POSTGRES_HOST || "localhost",
    port: parseInt(process.env.POSTGRES_PORT) || 5432,
    database: process.env.POSTGRES_DB || "myapp",
    maxPoolSize: 10,
  },
  redis: {
    password: process.env.REDIS_PASSWORD || "",
    port: parseInt(process.env.REDIS_PORT) || 6379,
    host: process.env.REDIS_HOST || "localhost",
    options: {},
  },
  mongo: {
    url: process.env.MONGO_URL || `mongodb://localhost:27017/`,
    insertOptions: {},
  },
  cloudinary: {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  },
  header: {
    sessionId: "x-session-id",
  },
};
