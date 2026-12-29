import app from "../server/index.js";
import { initializeDatabase } from "../server/database.js";

let dbReady: Promise<void> | null = null;

export default async function handler(req: any, res: any) {
  if (!dbReady) {
    dbReady = initializeDatabase().catch((err) => {
      dbReady = null;
      throw err;
    });
  }
  await dbReady;
  return app(req, res);
}
