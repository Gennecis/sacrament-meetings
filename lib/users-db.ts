import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
}

/** Finds a bishopric account. Emails are stored in lower case. */
export async function getUserByEmail(email: string): Promise<User | null> {
  const rows = await sql`
    SELECT id, name, email, password_hash AS "passwordHash"
    FROM users
    WHERE email = ${email.toLowerCase()}
  `;

  return (rows[0] as User | undefined) ?? null;
}
