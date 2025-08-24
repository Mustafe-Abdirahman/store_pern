import { neon } from "@neondatabase/serverless"
import dotenv from "dotenv"

dotenv.config();

const { PGHOST, PGDATABASE, PGUSER, PGPASSWORD} = process.env;

export const sql = neon(
    `postgres://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}`
);


// check database connected or not 

export async function checkConnection() {
    try {
        const result = await sql`SELECT 1+1 AS result`;
        console.log("Database connected:");
    } catch (error) {
        console.error("Database connection error:", error);
    }
}