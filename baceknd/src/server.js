import { app } from "./app/app.js";
import { connectDatabase } from "./config/database.js";
import { env } from "./config/env.js";

try {
  await connectDatabase();
  app.listen(env.port, () => {
    console.log(`QueryDocs API listening on http://localhost:${env.port}`);
  });
} catch (error) {
  console.error("Could not start QueryDocs API:", error.message);
  process.exitCode = 1;
}
