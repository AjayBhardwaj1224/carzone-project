import dotenv from "dotenv";

dotenv.config();

export const mongoURI =
    process.env.mongoURI;

export const port =
    process.env.port;

export const JWT_SECRET =
    process.env.JWT_SECRET;