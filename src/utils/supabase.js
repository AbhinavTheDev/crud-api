import { createClient } from '@supabase/supabase-js'

const setupSupabase = async () => {
    try {
        const client = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
        console.log('Supabase client created successfully');
        return client;
    } catch (error) {
        console.error('Error setting up Supabase:', error);
        throw error;
    }
}

export { setupSupabase };