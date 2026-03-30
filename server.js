import ApplicationRouter from "./tools/router.js";
import { homeController } from "./controllers/home.js";
import { sessionsController } from "./controllers/sessions.js";

const app = new ApplicationRouter();

app.get("/", homeController);
app.get("/sessions", sessionsController);

export function server(request) {
    return app.handle({ request });
}

console.log("Server is successfully running at http://localhost:8000");
Deno.serve({ port: 8000 }, server);