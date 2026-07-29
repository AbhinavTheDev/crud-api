import Database from 'better-sqlite3';

import { DB_NAME } from "../constants.js";

const data = [
    {
        "title": "Read a book",
        "done": 0
    },
    {
        "title": "Write code",
        "done": 0
    },
    {
        "title": "Go for walk",
        "done": 0
    }
]

let db;

const getDB = () => {
    if (db) return db;
    try {
        db = new Database(DB_NAME);
        db.pragma('journal_mode = WAL'); // recommeded in docs

        // Create the table if it doesn't exist
        db.exec(`
CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

        // Only insert default data if the table is empty
        const { count } = db.prepare('SELECT COUNT(*) AS count FROM tasks').get();
        if (count === 0) {
            const insert = db.prepare('INSERT INTO tasks (title, done, created_at, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)');
            const insertMany = db.transaction((tasks) => {
                for (const t of tasks) insert.run(t.title, t.done);
            });

            insertMany(data);
            console.log('Inserted default tasks.');
        }

        // return db instance
        return db
    } catch (error) {
        console.error('connectDB error:', err);
        db.close();
        process.exit(1);
    }
}

export default getDB;