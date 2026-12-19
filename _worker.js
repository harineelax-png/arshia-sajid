export default {
    async fetch(request, env) {
        const url = new URL(request.url);

        // Redirect root to the template folder so relative paths (assets/, etc.) resolve correctly
        if (url.pathname === "/" || url.pathname === "") {
            return Response.redirect(new URL("/templates/wedding/t4/", url).toString(), 302);
        }

        return env.ASSETS.fetch(request);
    },
};