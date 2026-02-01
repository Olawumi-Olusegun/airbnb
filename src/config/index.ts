import dotenv from "dotenv";

type ServerConfig = {
  PORT: number;
};

type DbConfig = {
  DB_USER: string;
  DB_PASSWORD: string;
  DB_HOST: string;
  DB_NAME: string;
}

const loadEnv = () => {
  dotenv.config();
  console.log("Environment variables loaded");
};

loadEnv();

const serverConfig: ServerConfig = {
  PORT: Number(process.env.PORT) ?? 3001,
};

const dbConfig: DbConfig = {
  DB_HOST: process.env.DB_HOST || "localhost",
  DB_USER: process.env.DB_USER || "root",
  DB_PASSWORD: process.env.DB_PASSWORD || "",
  DB_NAME: process.env.DB_NAME || "hotel_service_db",
};

export { serverConfig, dbConfig };
