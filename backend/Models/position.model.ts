import { pool } from "../db";
import type { Position } from "../../Shared/Position";

/**
 * Fetches an employee's positions
 * @param id The ituusername of the employee
 * @returns An array of {@link Position} objects
 */
export async function getPositionsPerPerson(id: string): Promise<Position[]>{
  const result = await pool.query<Position>(
    `SELECT po.Position FROM Positions po WHERE ituusername=$1`, [id],
  );
  return result.rows;
}