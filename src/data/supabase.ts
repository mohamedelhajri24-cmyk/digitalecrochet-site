// Supabase public config. The anon/publishable key is safe in the browser:
// Row Level Security (supabase/schema.sql) decides what it may do.
// NEVER put the service_role key or any password here or in any frontend file.
// Values come from build env (see .env.example) — empty = feature off,
// storefront falls back to the static catalog and nothing breaks.
export const supabaseConfig = {
  // Project URL is public; the publishable key comes from build env only
  // (Cloudflare Pages variables) and is never committed to the repo.
  url: (import.meta.env.PUBLIC_SUPABASE_URL || 'https://buavxwrspwqajcmrnpvh.supabase.co').replace(/\/$/, ''),
  anonKey: import.meta.env.PUBLIC_SUPABASE_ANON_KEY || '',
  // The ONE Gmail allowed into /admin/ (magic-link sign-in). UI gate only
  // (not a secret): real enforcement is RLS + the admin_allowlist table.
  adminEmail: (import.meta.env.PUBLIC_ADMIN_EMAIL || 'mohamedelhajri00000@gmail.com').toLowerCase(),
};
export const supabaseEnabled = Boolean(supabaseConfig.url && supabaseConfig.anonKey);
