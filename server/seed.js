import "dotenv/config";
import bcrypt from "bcrypt";
import { getDb } from "./db.js";

const username = "admin";
const password = "1234";

const run = async () => {
  const db = await getDb();
  const hashed = await bcrypt.hash(password, 10);

  try {
    await db.run(
      "INSERT INTO users (username, password) VALUES (?, ?)",
      [username, hashed]
    );
    console.log("✅ Created seed user ->", username, "/", password);
  } catch (e) {
    if (String(e).includes("UNIQUE")) {
      console.log("ℹ️ User already exists, skipping.");
    } else {
      console.error(e);
    }
  }
  process.exit(0);
};

run();
