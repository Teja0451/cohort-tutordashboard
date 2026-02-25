// UI SHELL: API client stub — replace with your own fetch logic when connecting to your backend
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,   // Mock data never goes stale
      retry: false,
    },
  },
});

// Stub for apiRequest — does nothing in UI shell
// Replace this with your real API base URL and fetch logic
export async function apiRequest(
  _method: string,
  _url: string,
  _body?: unknown,
  _options?: object
): Promise<Response> {
  // Returns an empty 200 response — prevents crashes on form submits etc.
  return new Response(JSON.stringify({}), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
