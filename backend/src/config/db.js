import {neon} from "@neondatabase/serverless";
import dotenv from "dotenv";
dotenv.config();

//create a sql connection using db
export const sql=neon(process.env.DATABASE_URL);