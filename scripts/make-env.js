// Creates .env from .env.example with a random secret and admin password. Never overwrites.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";

if (!existsSync(".env")) {
  const env = readFileSync(".env.example", "utf8")
    .replace("put-a-long-random-string-here", randomBytes(32).toString("hex"))
    .replace("choose-a-strong-password", randomBytes(12).toString("base64url"));
  writeFileSync(".env", env);
  console.log("Created .env (your admin password is inside it).");
}
