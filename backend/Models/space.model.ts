import { pool } from "../db";
import { Space } from "../../Shared/Space";

/**
 * Fetches all spaces
 * @returns An array of {@link Space} objects
 */
export async function getAllSpaces(): Promise<Space[]>{
  const result = await pool.query<Space>(
    `SELECT * FROM Space`
  );
  return result.rows;
};