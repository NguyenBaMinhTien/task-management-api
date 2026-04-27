import dotenv from "dotenv";

dotenv.config();

export const env = {
    PORT: process.env.PORT || 3001,
    MONGODB_URI: process.env.MONGODB_URI!,
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET!,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET!,
};