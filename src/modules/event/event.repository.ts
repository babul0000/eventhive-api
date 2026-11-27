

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

export { getAllEventsFromDB };
