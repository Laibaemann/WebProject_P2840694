import { sessionsView } from '../views/sessions.js';

export function sessionsController(ctx) {
    const html = sessionsView();
    
    // Send the HTML back to the browser
    return new Response(html, {
        headers: { "content-type": "text/html" }
    });
}