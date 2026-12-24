import { test } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../src/app/api/contact/route";
import { portfolio } from "../src/content/portfolio";
const data = {
  name: "Portfolio test",
  email: "reader@example.com",
  message: "Hello",
};
const submit = (body: object) =>
  POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    }),
  );
test("Contact validation and delivery with a simulated provider", async (t) => {
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_FROM;
  assert.equal((await submit({ ...data, email: "invalid" })).status, 400);
  assert.equal((await submit({ ...data, website: "spam" })).status, 400);
  assert.equal((await submit(data)).status, 503);
  process.env.RESEND_API_KEY = "test";
  process.env.CONTACT_FROM = "from@example.com";
  let status = 502;
  const mock = t.mock.method(
    globalThis,
    "fetch",
    async (_url: string, opts: RequestInit) => {
      const payload = JSON.parse(String(opts.body));
      assert.deepEqual(payload.to, [portfolio.email]);
      assert.equal(payload.reply_to, data.email);
      assert.ok(payload.text.includes("\n\nHello"));
      return Response.json(status === 200 ? { id: "mock" } : {}, { status });
    },
  );
  assert.equal((await submit(data)).status, 502);
  status = 200;
  assert.deepEqual(await (await submit(data)).json(), { sent: true });
  await submit(data);
  assert.equal((await submit(data)).status, 429);
  assert.equal(mock.mock.callCount(), 3);
});
