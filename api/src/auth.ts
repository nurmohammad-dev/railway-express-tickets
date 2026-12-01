import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

import { db, mongoClient } from "./config/db.ts";

const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000";

export const auth = betterAuth({
  appName: "Railpath",
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL ?? webOrigin,
  basePath: "/api/auth",
  trustedOrigins: [webOrigin],
  database: mongodbAdapter(db, { client: mongoClient }),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
  },
  user: {
    additionalFields: {
      // Server-owned: clients can never set or change their role.
      role: {
        type: "string",
        required: false,
        defaultValue: "PASSENGER",
        input: false,
      },
    },
  },
});
