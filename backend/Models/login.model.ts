import { User } from "@Shared/User";
import { pool } from "../db";

export async function getUser(user: User): Promise<User|null>{
    const result = await pool.query<User>(
        `SELECT * FROM Users WHERE email = $1`, [user.email]
    );
    
    return result.rows[0];
}