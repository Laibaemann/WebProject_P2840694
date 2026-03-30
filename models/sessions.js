import { db } from '../tools/db.js';

export function getSessions() {
    return db.prepare("SELECT * FROM sessions").all();
}

export function addSession(moduleCode, date, time, location) {
    db.prepare(`
        INSERT INTO sessions (module_code, date, time, location) 
        VALUES (?, ?, ?, ?)
    `).run(moduleCode, date, time, location);
}