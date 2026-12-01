// Creates a bishopric account, or resets its password if the email already exists.
// Usage: npm run create-bishopric
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";

const sql = neon(process.env.DATABASE_URL);

let hidden = false;
const output = new Writable({
  write(chunk, encoding, done) {
    if (!hidden) process.stdout.write(chunk, encoding);
    done();
  },
});
const rl = createInterface({ input: process.stdin, output, terminal: true });

async function askHidden(question) {
  process.stdout.write(question);
  hidden = true;
  const answer = await rl.question("");
  hidden = false;
  process.stdout.write("\n");
  return answer;
}

const name = (await rl.question("Name: ")).trim();
const email = (await rl.question("Email: ")).trim().toLowerCase();
const password = await askHidden("Password (at least 12 characters): ");
const confirmation = await askHidden("Confirm password: ");
rl.close();

if (!name || !email.includes("@")) {
  console.error("A name and a valid email are required.");
  process.exit(1);
}
if (password.length < 12 || Buffer.byteLength(password) > 72) {
  console.error("The password must be at least 12 characters and no more than 72 bytes.");
  process.exit(1);
}
if (password !== confirmation) {
  console.error("The passwords do not match.");
  process.exit(1);
}

await sql`
  CREATE TABLE IF NOT EXISTS users (
    id            SERIAL       PRIMARY KEY,
    name          VARCHAR(255) NOT NULL,
    email         VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT         NOT NULL
  )
`;
const passwordHash = await bcrypt.hash(password, 12);
await sql`
  INSERT INTO users (name, email, password_hash)
  VALUES (${name}, ${email}, ${passwordHash})
  ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash
`;
console.log(`Bishopric account saved for ${email}.`);
process.exit(0);
