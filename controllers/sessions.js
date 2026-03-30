import { sessionsView } from '../views/sessions.js';
import { getSessions } from '../models/sessions.js';

export function sessionsController(ctx) {
    const sessionsData = getSessions();
    
    const html = sessionsView(sessionsData);
    
    return new Response(html, {
        headers: { "content-type": "text/html" }
    });
}