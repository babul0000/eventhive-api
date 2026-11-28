import { pool } from "../../config/db"


const findUserByEmail = async(email: string) => {
const user = await pool.query(`

    SELECT * FROM users WHERE email = $1`,[email]);
    if(user.rowCount === 0){
return null
    }
    return user.rows[0]
}


const createUser = async(payload: {name: string, email: string, password: string, role: string}) => {
const { name, email, password, role } = payload;
const user = await pool.query(`
INSERT INTO users (name, email, password, role)
VALUES ($1, $2, $3, $4)
RETURNING id, name, email, role, created_at, updated_at;
    `,[name, email, password, role])
return user.rows[0];
}

export const signupRepo = { findUserByEmail, createUser };

