import { createAuthClient } from "better-auth/react";
import { getBaseUrl } from ".";

export const authClient = createAuthClient({
  baseURL: getBaseUrl(),
  fetchOptions: {
    headers: {
      "x-trpc-source": "vite-react"
    }
  }
});
