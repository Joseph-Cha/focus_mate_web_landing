// Supabase Client Initialization
// Replace these values with your actual Supabase project credentials
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

// Initialize Supabase client
const supabase = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

// Check if Supabase is properly initialized
if (!supabase) {
    console.warn('Supabase client could not be initialized. Make sure the Supabase library is loaded.');
}

// Export for use in other scripts
window.supabaseClient = supabase;
