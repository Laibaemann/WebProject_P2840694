import { sessionsView } from '../views/sessions.js';
import { getSessions, addSession } from '../models/sessions.js';

export async function sessionsController(ctx) {
    if (ctx.request.method === "POST") {
        // Grab the data from the HTML form
        const formData = await ctx.request.formData();
        
        addSession(
            formData.get("module_code"),
            formData.get("date"),
            formData.get("time"),
            formData.get("location")
        );

        return new Response(null, {
            status: 303,
            headers: { "Location": "/sessions" }
        });
    }

    const sessionsData = getSessions();
    const html = sessionsView(sessionsData);
    
    return new Response(html, {
        headers: { "content-type": "text/html" }
    });
}