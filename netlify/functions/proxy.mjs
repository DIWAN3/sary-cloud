const HOP_BY_HOP = [
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade"
];

function jsonError(message, status) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}

export default async function proxyRequest(request) {
  const configuredOrigin = process.env.SARY_API_ORIGIN;

  if (!configuredOrigin) {
    return jsonError("لم يتم ربط خدمة SARY الخلفية بعد. أضف SARY_API_ORIGIN في إعدادات Netlify.", 503);
  }

  let backend;
  try {
    backend = new URL(configuredOrigin);
  } catch {
    return jsonError("إعداد عنوان خدمة SARY الخلفية غير صالح.", 500);
  }

  if (backend.protocol !== "https:" || backend.username || backend.password || backend.pathname !== "/" || backend.search || backend.hash) {
    return jsonError("يجب أن يكون SARY_API_ORIGIN عنوان HTTPS أساسياً فقط، من دون مسار أو بيانات دخول.", 500);
  }

  const incoming = new URL(request.url);
  const target = new URL(incoming.pathname + incoming.search, backend.origin);
  const headers = new Headers(request.headers);

  headers.delete("host");
  headers.delete("content-length");
  headers.delete("accept-encoding");
  for (const name of HOP_BY_HOP) headers.delete(name);

  // The Express backend trusts one proxy hop. Forward the public Netlify host
  // so secure cookies and OAuth redirects keep using the website's own domain.
  headers.set("x-forwarded-host", incoming.host);
  headers.set("x-forwarded-proto", incoming.protocol.slice(0, -1));

  let body;
  if (request.method !== "GET" && request.method !== "HEAD") {
    const bytes = await request.arrayBuffer();
    if (bytes.byteLength) body = bytes;
  }

  try {
    const upstream = await fetch(target, {
      method: request.method,
      headers,
      body,
      redirect: "manual",
      cache: "no-store"
    });

    const responseHeaders = new Headers();
    upstream.headers.forEach((value, name) => {
      const lower = name.toLowerCase();
      if (
        lower === "set-cookie" ||
        lower === "content-length" ||
        lower === "content-encoding" ||
        HOP_BY_HOP.includes(lower)
      ) return;
      responseHeaders.append(name, value);
    });

    const cookies = typeof upstream.headers.getSetCookie === "function"
      ? upstream.headers.getSetCookie()
      : [upstream.headers.get("set-cookie")].filter(Boolean);

    for (const cookie of cookies) responseHeaders.append("set-cookie", cookie);

    if (!responseHeaders.has("cache-control")) {
      responseHeaders.set("cache-control", "no-store");
    }

    const responseBody = request.method === "HEAD" || [204, 304].includes(upstream.status)
      ? null
      : upstream.body;

    return new Response(responseBody, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: responseHeaders
    });
  } catch (error) {
    console.error("SARY backend proxy failed:", error?.message || "unknown error");
    return jsonError("تعذر الاتصال بخدمة SARY الخلفية. حاول مرة أخرى بعد قليل.", 502);
  }
}

export const config = {
  path: ["/api/*", "/auth/*", "/webhooks/*", "/health"]
};
