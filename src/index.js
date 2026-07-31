import dotenv from 'dotenv'

import { app } from "./app.js";
import setupDB from './db/index.js';
import { setupSupabase } from './utils/supabase.js';

dotenv.config({
    path: './.env'
})

const port = process.env.PORT || 3000;

setupDB()
    .then(async () => {
        await setupSupabase(); // supabase initialization
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`)
        })
    })
    .catch((error) => {
        console.error('Postgres DB connection failed!!!:', error);
    })