import ApplicationRouter from "./tools/router.js";
import { homeController } from "./controllers/home.js";

const app = new ApplicationRouter();

app.get("/", homeController);

export function server(request) {
    return app.handle({ request });
}

console.log("Server is successfully running at http://localhost:8000");
Deno.serve({ port: 8000 }, server);