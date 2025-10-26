// ✅ supabase-client.js (NA-AYOS NA VERSION)

const SUPABASE_URL = 'https://hqlkecjhvrmrqidnvikp.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhxbGtlY2podnJtcnFpZG52aWtwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwODU5ODEsImV4cCI6MjA3NjY2MTk4MX0.Xi4lFMdynCIW8yUkt-A1bgIlku99ChCBvEIdfJWN8zI';

// Ang "supabase" na variable ay galing sa library na ni-load natin sa HTML.
// Gagawa tayo ng bagong variable na "supabaseClient" para gamitin sa buong project.
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);