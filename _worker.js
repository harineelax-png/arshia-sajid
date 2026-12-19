export default {
    async fetch(request, env) {
        const url = new URL(request.url);

        // If the request is for the root path, rewrite it to the actual index.html
        if (url.pathname === "/") {
            const rewrittenUrl = new URL(request.url);
            rewrittenUrl.pathname = "/templates/wedding/t4/index.html";
            return env.ASSETS.fetch(rewrittenUrl);
        }

        // Otherwise, serve the requested asset normally
        return env.ASSETS.fetch(request);
    },
};