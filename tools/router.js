export default class ApplicationRouter {
    constructor() {
        this.routes = [];
    }

    register(method, pattern, handler) {
        if (typeof pattern === "string") {
            pattern = new URLPattern({ pathname: pattern });
        }
        this.routes.push({ method, pattern, handler });
    }

    get(...args) { this.register("GET", ...args); }
    post(...args) { this.register("POST", ...args); }

    handle(ctx) {
        const { request } = ctx;
        const finder = ({ method, pattern }) => request.method === method && pattern.test(request.url);
        const match = this.routes.find(finder);

        if (match) {
            ctx.params = match.pattern.exec(request.url).pathname.groups;
            return match.handler(ctx);
        }

        return new Response("404 - Page Not Found", { status: 404 });
    }
}