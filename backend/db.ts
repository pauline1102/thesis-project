import { Pool } from 'pg';
import dotenv from 'dotenv';
import path from "path";

// Move the smart path logic HERE
const env = process.env.NODE_ENV || 'development'; 
dotenv.config({
  path: path.resolve(__dirname, `../../.env.${env}`)
});

interface DBConfig {
  user: string;
  host: string;
  database: string;
  password: string;
  port: number;
}

export const pool = new Pool({
  user: process.env.DB_USER,
  host: "localhost",
  database: process.env.DB_NAME,
  password: process.env.DB_PASS,
  port: 5432,
});
