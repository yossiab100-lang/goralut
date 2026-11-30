// שומר הסף: כל בקשה לאתר נבדקת כאן (Edge Middleware של ורסל).
// בלי עוגיית אימות תקפה - הפניה למסך הלוגין. הסיסמה עצמה לעולם אינה בקוד:
// היא ב-Environment Variables של ורסל (GORAL_USER / GORAL_PASS).
export const config = { matcher: ['/((?!api/|login|favicon.ico|_vercel).*)'] };

async function expectedToken() {
  const data = new TextEncoder().encode(
    `${process.env.GORAL_USER}:${process.env.GORAL_PASS}:goral-v1`);
  const d = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export default async function middleware(req) {
  const cookie = req.headers.get('cookie') || '';
  const m = cookie.match(/(?:^|;\s*)goral_auth=([a-f0-9]{64})/);
  if (m && process.env.GORAL_USER && process.env.GORAL_PASS
        && m[1] === await expectedToken()) {
    return; // מאומת - ממשיכים לאתר
  }
  return Response.redirect(new URL('/login', req.url), 302);
}
