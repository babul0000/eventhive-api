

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

export type CreateEventPayload = {
    title: string;
    description: string;
    category: string;
    date: string;
    location: string;
    total_seats: number;
    price: number;
    organizer_id: number;
};

const createEventIntoDB = async (payload: CreateEventPayload) => {
    const {
        title,
        description,
        category,
        date,
        location,
        total_seats,
        price,
        organizer_id
    } = payload;
     const result = await pool.query(
        `INSERT INTO events
        (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
        VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
        RETURNING *`,
        [title, description, category, date, location, total_seats, price, organizer_id]
    );

    return result.rows[0];

}

export { getAllEventsFromDB, getSingleEventFromDB, createEventIntoDB };
