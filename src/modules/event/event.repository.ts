

import { pool } from "../../config/db";

const getAllEventsFromDB = async (search?: string) => {
    let query = `
        SELECT *
        FROM events
    `;

    const values: string[] = [];

    if (search) {
        query += `
            WHERE title ILIKE $1
            OR description ILIKE $1
        `;
        values.push(`%${search}%`);
    }

    query += ` ORDER BY created_at DESC`;

    const result = await pool.query(query, values);

    return result.rows;
};
const getSingleEventFromDB = async (id : string) => {
     const result = await pool.query(`SELECT * FROM events WHERE id = $1`, [id]);
     return result.rows[0] ? result.rows[0] : null;
}

export { getAllEventsFromDB, getSingleEventFromDB };
