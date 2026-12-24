import { portfolio } from "@/content/portfolio";
const attempts = new Map<string, number[]>();
function fail(status: number) {
  return Response.json({ sent: false }, { status });
}
export async function POST(req: Request) {
  if (req.headers.get("sec-fetch-site") === "cross-site") return fail(403);
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return fail(415);
  if (Number(req.headers.get("content-length")) > 24000) return fail(413);
  const data = await req.json().catch(() => null);
  if (
    !data ||
    data.website ||
    !["name", "email", "message"].every(
      (k) => typeof data[k] === "string" && data[k].trim(),
    )
  )
    return fail(400);
  const { name, email, message } = data;
  if (
    name.length > 100 ||
    message.length > 4000 ||
    email.length > 254 ||
    /[\r\n]/.test(name + email) ||
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
  )
    return fail(400);
  const key = process.env.RESEND_API_KEY,
    from = process.env.CONTACT_FROM;
  if (!key || !from) return fail(503);
  const ip = req.headers.get("x-real-ip") || "local";
  const now = Date.now();
  for (const [id, list] of attempts)
    if (list.at(-1)! < now - 60000) attempts.delete(id);
  const recent = (attempts.get(ip) || []).filter((t) => t > now - 60000);
  if (recent.length >= 3 || attempts.size > 5000) return fail(429);
  attempts.set(ip, [...recent, now]);
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [portfolio.email],
        reply_to: email,
        subject: "Portfolio inquiry",
        text: name + " <" + email + ">\n\n" + message,
      }),
    });
    if (result.ok && (await result.json()).id)
      return Response.json({ sent: true });
  } catch {}
  return fail(502);
}
