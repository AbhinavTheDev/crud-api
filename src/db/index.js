import { Pool } from 'pg';

const setupDB = async () => {
    const pool = new Pool({
        user: 'postgres',
        password: 'dev',
        connectionString: process.env.DATABASE_URL
    });

    pool.on('connect', () => {
        console.log('Database connected successfully!');
    })

    try {

        await pool.query(`
CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    done BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW() ,
    updated_at TIMESTAMPTZ DEFAULT NOW());
`);

        const count = await pool.query('SELECT COUNT(*) AS count FROM tasks');
        if (count.rows[0].count === '0') {
            const text = 'INSERT INTO tasks (id, title, done) VALUES ($1, $2, $3), ($4, $5, $6), ($7, $8, $9)'
            const values = [
                1, 'Read a book', false,
                2, 'Go for a walk', false,
                3, 'Touch the grass', false
            ];
            await pool.query(text, values);
        }

        console.log('Database setup completed successfully!');
        return pool;
    } catch (error) {
        console.error('Error setting up database:', error);
        pool.end();
        process.exit(1);
    }
}

const query = (text, params) => {
    const pool = setupDB();
    if (!pool) {
        console.error('Database connection is not established. Cannot execute query.');
        return Promise.reject(new Error('Database connection is not established.'));
    }
    return pool.query(text, params);
}

export { query };
export default setupDB;