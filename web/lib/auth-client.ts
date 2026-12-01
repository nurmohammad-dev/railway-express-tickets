import { createAuthClient } from "better-auth/react"

// Same-origin by default: the Next app proxies /api/* to the API server
// (see next.config.ts), so the session cookie stays first-party.
export const authClient = createAuthClient()
