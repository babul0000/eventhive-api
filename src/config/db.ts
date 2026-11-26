
import { Pool } from "pg";
import { database } from "./env";



export const pool = new Pool({
connectionString: database
})

export const initDB = async () => {
    try {
await pool.query(`
SELECT NOW();
    `)
    console.log("database is connected");

    } catch (error) {
console.log(error);

    }
}
