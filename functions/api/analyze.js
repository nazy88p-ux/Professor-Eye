
export async function onRequestPost({ request }) {
  try {
    const contentType = request.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return json({ error: 'Content-Type باید application/json باشد.' }, 415);
    }
    const body = await request.json();
    const username = typeof body?.username === 'string' ? body.username.trim().replace(/^@/, '') : '';
    if (!/^[A-Za-z0-9._]{1,30}$/.test(username)) {
      return json({ error: 'نام کاربری معتبر نیست.' }, 400);
    }
    // این endpoint عمداً به اینستاگرام متصل نیست؛ خروجی صرفاً demo است.
    return json({
      ok: true,
      username,
      mode: 'demo',
      message: `آیدی @${username} دریافت شد. در نسخه فعلی فقط ورودی بررسی شده و هیچ داده‌ای از حساب اینستاگرام دریافت یا تحلیل نشده است. برای بررسی واقعی، باید منبع داده و روش تحلیل امن و مجاز به این پروژه اضافه شود.`
    });
  } catch (error) {
    return json({ error: 'در پردازش درخواست خطایی رخ داد.' }, 400);
  }
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });
}
