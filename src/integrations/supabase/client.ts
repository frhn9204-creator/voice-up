import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const url = import.meta.env.VITE_SUPABASE_URL?.trim();
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
export const isBackendConfigured = Boolean(
  url && /^https?:\/\//.test(url) && !url.includes('your-project') &&
  key && key !== 'your-public-anon-key'
);

// A valid local URL lets the SDK initialize without any environment file.
// In unconfigured mode, intercept requests so no demo data or credentials
// are sent to a remote service. Backend-dependent screens show an error.
const unavailableFetch: typeof fetch = async () => new Response(
  JSON.stringify({ message: 'Backend key not set. Configure Supabase to use this feature.', code: 'BACKEND_NOT_CONFIGURED' }),
  { status: 503, headers: { 'Content-Type': 'application/json' } }
);

export const supabase = createClient<Database>(
  isBackendConfigured ? url! : 'http://127.0.0.1:54321',
  isBackendConfigured ? key! : 'backend-not-configured',
  {
    auth: {
      storage: localStorage,
      persistSession: isBackendConfigured,
      autoRefreshToken: isBackendConfigured,
      detectSessionInUrl: isBackendConfigured,
    },
    ...(!isBackendConfigured ? { global: { fetch: unavailableFetch } } : {}),
  }
);

// Realtime is optional too: avoid WebSocket attempts in key-free mode.
if (!isBackendConfigured) {
  const originalChannel = supabase.channel.bind(supabase);
  supabase.channel = ((...args: Parameters<typeof originalChannel>) => {
    const channel = originalChannel(...args);
    channel.subscribe = (() => channel) as typeof channel.subscribe;
    return channel;
  }) as typeof supabase.channel;
}
