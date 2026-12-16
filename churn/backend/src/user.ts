import crypto from "crypto";
import { pool } from "./db";

export const activeSessions = new Map<string, number>();

// Aktív munkamenetek (sessionök) tárolása.
// A Map kulcsa a token, az értéke pedig a felhasználó azonosítója (ID).
export class User {
  public Id: number = 0;
  public Email: string = "";
  private PasswordHash: string = "";
  public CreatedAt: Date = new Date();

  // Jelszó hashelése.
  public static hashPassword(rawPassword: string): string {
    const salt = crypto.randomBytes(16).toString("hex");
    // Jelszó hash PBKDF2 algoritmussal, 100000 iteráció, 64 bájt
    const hash = crypto.pbkdf2Sync(rawPassword, salt, 100_000, 64, "sha256").toString("hex");
    return `${salt}:${hash}`;
  }

  // Megadott jelszó hash összehasonlítása az adatbázisban tároltéval.
  private static verifyPassword(rawPassword: string, storedHash: string): boolean {
    const [salt, orig] = storedHash.split(":");
    if (!salt || !orig) return false;
    const hash = crypto.pbkdf2Sync(rawPassword, salt, 100_000, 64, "sha256").toString("hex");
    return crypto.timingSafeEqual(Buffer.from(orig, "hex"), Buffer.from(hash, "hex"));
  }

  // Felhasználó regisztrálása az adatbázisban.
  public async register(Email: string, PasswordHash: string): Promise<boolean> {
    try {
      const res = await pool.query(
        "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, password_hash, created_at",
        [Email, PasswordHash]
      );
      const row = res.rows[0];
      this.Id = row.id;
      this.Email = row.email;
      this.PasswordHash = row.password_hash;
      this.CreatedAt = row.created_at;
      return true;
    } catch {
      return false;
    }
  }

  // Felhasználó bejelentkeztetése.
  public async authenticate(Email: string, PasswordHash: string): Promise<string | null> {
    const res = await pool.query("SELECT * FROM users WHERE email = $1", [Email]);
    const row = res.rows[0];
    if (!row || !User.verifyPassword(PasswordHash, row.password_hash)) {
      return null;
    }

    this.Id = row.id;
    this.Email = row.email;
    this.PasswordHash = row.password_hash;
    this.CreatedAt = row.created_at;

    // Session tokent ad vissza.
    const token = crypto.randomBytes(24).toString("hex");
    activeSessions.set(token, this.Id);
    return token;
  }
  
}

