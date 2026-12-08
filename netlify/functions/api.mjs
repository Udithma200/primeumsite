import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";

const J = (o, s = 200, c = "no-store") => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": c } });
const sign = e => crypto.createHmac("sha256", process.env.ADMIN_PASSWORD || "x").update(String(e)).digest("hex");
const mk = () => { const e = Date.now() + 7 * 864e5; return e + "." + sign(e); };
const ok = req => {
  const t = (req.headers.get("authorization") || "").replace("Bearer ", "");
  const [e, s] = t.split(".");
  if (!e || !s || Date.now() > +e) return false;
  const a = Buffer.from(sign(e)), b = Buffer.from(s);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};
const def = {
  config: { name: "FF Store", tagline: "Free Fire services - fast and trusted" },
  contacts: [],
  faqs: [],
  categories: ["FF Likes", "FF Glory", "FF Panel", "FF Rare ID"],
  products: [],
  maintenance: { enabled: false, message: "We are updating our store. Please check back soon!" }
};

export default async req => {
  const p = new URL(req.url).pathname.replace(/^\/api\//, "");
  const st = getStore("shop");
  if (p === "login" && req.method === "POST") {
    const { password } = await req.json();
    if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) return J({ error: 1 }, 401);
    return J({ token: mk() });
  }
  if (p === "data") {
    if (req.method === "GET") {
      const data = (await st.get("data", { type: "json" })) || def;
      // Authenticated admins can always view the full dashboard data.
      if (ok(req)) return J(data);
      // Public visitors receive only the maintenance notice while the shop is closed.
      if (data.maintenance?.enabled) return J({ maintenance: data.maintenance }, 200, "no-store");
      return J(data, 200, "public, max-age=10, stale-while-revalidate=60");
    }
    if (req.method === "PUT") {
      if (!ok(req)) return J({ error: 1 }, 401);
      const b = await req.json();
      if (!b || !Array.isArray(b.products) || !Array.isArray(b.categories)) return J({ error: 1 }, 400);
      await st.setJSON("data", b);
      return J({ ok: 1 });
    }
  }
  return J({ error: "not found" }, 404);
};
export const config = { path: "/api/*" };
