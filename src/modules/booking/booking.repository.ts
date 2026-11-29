import { pool } from "../../config/db";

type CreateBookingPayload = {
    event_id: number;
    attendee_id: number;
    tickets_booked: number;
    total_price: number;
};

const createBookingIntoDB = async (payload: CreateBookingPayload) => {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const seatResult = await client.query(
            `UPDATE events
             SET available_seats = available_seats - $1
             WHERE id = $2 AND available_seats >= $1
             RETURNING id`,
            [payload.tickets_booked, payload.event_id]
        );

        if (seatResult.rowCount === 0) {
            throw new Error("Not enough available seats");
        }

        const result = await client.query(
            `INSERT INTO bookings
            (event_id, attendee_id, tickets_booked, total_price, status)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [
                payload.event_id,
                payload.attendee_id,
                payload.tickets_booked,
                payload.total_price,
                "confirmed"
            ]
        );

        await client.query("COMMIT");

        return result.rows[0];

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
};

const getMyBookingsFromDB = async (attendee_id: number) => {
const result = await pool.query(
    `SELECT
        b.*,
        json_build_object(
            'id', e.id,
            'title', e.title,
            'date', e.date,
            'location', e.location
        ) AS event
    FROM bookings b
    JOIN events e ON b.event_id = e.id
    WHERE b.attendee_id = $1
    ORDER BY b.created_at DESC`,
    [attendee_id]
);
return result.rows;
};

const getSingleBookingFromDB = async (id: string) => {
const result = await pool.query(
    `SELECT
        b.*,
        e.date AS event_date
    FROM bookings b
    JOIN events e ON b.event_id = e.id
    WHERE b.id = $1`,
    [id]
);
return result.rows[0] ?? null;
};

const cancelBookingIntoDB = async (id: string) => {
const client = await pool.connect();
try {
await client.query("BEGIN");
const bookingResult = await client.query(
    `SELECT event_id, tickets_booked
     FROM bookings
     WHERE id = $1
     FOR UPDATE`,
    [id]
);
const booking = bookingResult.rows[0];
await client.query(
    `UPDATE bookings
     SET status = 'cancelled',
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $1`,
    [id]
);
await client.query(
    `UPDATE events
     SET available_seats = available_seats + $1
     WHERE id = $2`,
    [booking.tickets_booked, booking.event_id]
);
await client.query("COMMIT");
return bookingResult.rows[0];

} catch (error) {
    await client.query("ROLLBACK");
    throw error;
} finally {
    client.release();
}
};

export default createBookingIntoDB;
export {
    getMyBookingsFromDB,
    getSingleBookingFromDB,
    cancelBookingIntoDB
};
