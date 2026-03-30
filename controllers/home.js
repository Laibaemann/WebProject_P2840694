import { homeView } from '../views/home.js';

export function homeController(ctx) {
    const html = homeView();
    
    // Send the HTML back with a 200 OK status
    return new Response(html, {
        headers: { "content-type": "text/html" }
    });
}