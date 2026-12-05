// אימות שם משתמש וסיסמה מול משתני הסביבה של ורסל (GORAL_USER / GORAL_PASS).
// בהצלחה: עוגיית HttpOnly ל-30 יום. ההשוואה בזמן קבוע (timingSafeEqual).
const crypto = require('crypto');

// האטת כוח-גס: השהיה אחידה בכל כישלון + צינון אחרי 8 כישלונות רצופים
// (מונה לכל מופע serverless; הגנה משלימה, לא תחליף לסיסמה חזקה)
let _fails = 0, _lockUntil = 0;
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ ok: false }); return; }
  if (Date.now() < _lockUntil) {
    res.status(429).json({ ok: false, err: 'too-many-attempts' }); return;
  }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const { user, pass } = body || {};
  const U = process.env.GORAL_USER, P = process.env.GORAL_PASS;
  if (!U || !P) { res.status(500).json({ ok: false, err: 'missing-env' }); return; }
  const eq = (a, b) => {
    const x = Buffer.from(String(a || '')), y = Buffer.from(String(b || ''));
    return x.length === y.length && crypto.timingSafeEqual(x, y);
  };
  if (!(eq(user, U) && eq(pass, P))) {
    _fails++;
    if (_fails >= 8) { _lockUntil = Date.now() + 60000; _fails = 0; }
    await sleep(400 + Math.floor(Math.random() * 300));
    res.status(401).json({ ok: false }); return;
  }
  _fails = 0;
  const tok = crypto.createHash('sha256').update(`${U}:${P}:goral-v1`).digest('hex');
  res.setHeader('Set-Cookie',
    `goral_auth=${tok}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`);
  res.status(200).json({ ok: true });
};
