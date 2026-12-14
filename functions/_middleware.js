const BLOCKED = [
  /^\/(android-app|bioquiz-app|tools|functions|\.github|\.git)(\/|$)/i,
  /\.(gs|md|jks|keystore|pem|gradle|java|kt|yml|yaml|sh|py|properties|txt)$/i,
  /^\/(\.gitignore|_routes\.json)$/i
];

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow'
};

export async function onRequest(ctx) {
  const url = new URL(ctx.request.url);
  let path;
  try {
    path = decodeURIComponent(url.pathname);
  } catch (e) {
    return new Response('Bad request', { status: 400 });
  }

  if (BLOCKED.some((rule) => rule.test(path))) {
    return new Response('Not found', { status: 404, headers: SECURITY_HEADERS });
  }

  const response = await ctx.next();
  const result = new Response(response.body, response);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    result.headers.set(name, value);
  }
  return result;
}
