import page from './index.html';

const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const headers = { 'cache-control': 'private, no-store', 'x-frame-options': 'DENY', 'x-content-type-options': 'nosniff', 'referrer-policy': 'same-origin' };

export default {
  async fetch(request, env, ctx) {
    // Set only when Cloudflare Access has verified the visitor. Do not add static assets to this
    // Worker: they would be served without this check, and ctx.access would stop being passed in.
    if (!ctx.access) return new Response('Sign-in required', { status: 403, headers });
    if (new URL(request.url).pathname !== '/') return new Response('Not found', { status: 404, headers });
    const id = await ctx.access.getIdentity().catch(() => null);
    const bar = `<p style="font-size:14px;margin:16px 0 0">${id?.email ? `Signed in as ${esc(id.email)}. ` : ''}<a href="/cdn-cgi/access/logout" style="color:inherit">Sign out</a></p>`;
    return new Response(page.replace('<!--user-->', () => bar), { headers: { ...headers, 'content-type': 'text/html; charset=utf-8' } });
  },
};
