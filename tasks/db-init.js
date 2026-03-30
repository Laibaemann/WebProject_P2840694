import { db } from '../tools/db.js';

console.log("Initializing database...");

db.exec(`
    CREATE TABLE IF NOT EXISTS sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        module_code TEXT NOT NULL,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        location TEXT NOT NULL
    );
`);

db.exec(`
    INSERT INTO sessions (module_code, date, time, location) 
    VALUES ('CTEC2712', '2026-04-10', '14:00', 'Library Room 3');
`);

console.log("Database initialized successfully!");