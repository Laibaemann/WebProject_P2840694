import { db } from '../tools/db.js';

export function getSessions() {
    return db.prepare("SELECT * FROM sessions").all();
}