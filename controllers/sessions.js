import { sessionsView } from '../views/sessions.js';
import { getSessions } from '../models/sessions.js';

export function sessionsController(ctx) {
    // 1. Get the data from the Model
    const sessionsData = getSessions();
    
    // 2. Pass the data to the View
    const html = sessionsView(sessionsData);
    
    return new Response(html, {
        headers: { "content-type": "text/html" }
    });
}