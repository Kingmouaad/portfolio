// www.benmaltimouaad.com sends everyone to the same page without www, so search engines see one site and not two.
// It is a worker of its own, so the pages of the real site stay plain files. Publish: npx wrangler deploy -c wrangler.www.jsonc
export default {
  fetch(request: Request): Response {
    const { pathname, search } = new URL(request.url);
    return new Response(null, { status: 301, headers: { location: `https://benmaltimouaad.com${pathname}${search}` } });
  },
};
