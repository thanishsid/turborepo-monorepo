import { QueryClient } from '@tanstack/react-query';
import { createTRPCClient, httpBatchStreamLink, loggerLink } from '@trpc/client';
import { createTRPCOptionsProxy } from '@trpc/tanstack-react-query';
import superjson from 'superjson';
import { getBaseUrl } from '.';
import type { AppRouter } from '@repo/api';

export const queryClient = new QueryClient();

const baseUrl = getBaseUrl();

export const trpc = createTRPCOptionsProxy<AppRouter>({
  client: createTRPCClient<AppRouter>({
    links: [
      loggerLink({
        enabled: opts =>
          process.env.NODE_ENV === 'development' ||
          (opts.direction === 'down' && opts.result instanceof Error),
        colorMode: 'ansi'
      }),
      httpBatchStreamLink({
        transformer: superjson,
        url: `${baseUrl}/api/trpc`,
        headers() {
          const headers = new Map<string, string>();

          headers.set('x-trpc-source', 'vite-react');

          const token = localStorage.getItem('bearer_token');

          if (token) {
            headers.set('Authorization', `Bearer ${token}`);
          }

          return headers;
        }
      })
    ]
  }),
  queryClient: queryClient
});
