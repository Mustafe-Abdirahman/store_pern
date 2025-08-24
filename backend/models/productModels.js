import { sql } from "../config/db.js";



export async function createTable() {
    // Create products table if it doesn't exist
    await sql`
        CREATE TABLE IF NOT EXISTS products (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            image VARCHAR(100) NOT NULL,
            price NUMERIC(10, 2) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        
    `;
      console.log("✅ Products table is ready!");
}