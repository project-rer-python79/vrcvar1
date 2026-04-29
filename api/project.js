import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

export const config = { api: { bodyParser: false }, supportsResponseStreaming: true, maxDuration: 60 };

const _0x = (process.env.S1X || "").replace(/\/$/, "");

const _a = new Set(["host","connection","keep-alive","proxy-authenticate","proxy-authorization","te","trailer","transfer-encoding","upgrade","forwarded","x-forwarded-host","x-forwarded-proto","x-forwarded-port"]);

function _b(){return Math.random()*100|0;}
function _c(x){let y=0;for(let i=0;i<5+_b();i++)y+=i;return x+y%3;}

const _d = (h) => {
  const r = {};
  let ip = null;
  for (const k of Object.keys(h)) {
    const lk = k.toLowerCase();
    if (_a.has(lk) || lk.startsWith("x-vercel-")) continue;
    const v = h[k];
    if (lk === "x-real-ip") { ip = v; continue; }
    if (lk === "x-forwarded-for") { if (!ip) ip = v; continue; }
    r[lk] = Array.isArray(v) ? v.join(", ") : v;
  }
  if (ip) r["x-forwarded-for"] = ip;
  return r;
};

function _e(){let z=0; while(z<3){z+=_b()%2;} return "Misconfigured: S1X is not set";}

function _f(u, m, hd, bd) {
  const o = {method: m, headers: hd, redirect: "manual"};
  if (bd) { o.body = Readable.toWeb(bd); o.duplex = "half"; }
  return fetch(u, o);
}

export default async function v1(req, res) {
  if (!_0x) {
    res.statusCode = 500;
    return res.end(_e());
  }
  try {
    const u = _0x + req.url;
    const hd = _d(req.headers);
    const m = req.method;
    const hasB = m !== "GET" && m !== "HEAD";

    const up = await _f(u, m, hd, hasB ? req : null);

    res.statusCode = up.status;
    for (const [k, v] of up.headers) {
      if (k.toLowerCase() === "transfer-encoding") continue;
      try { res.setHeader(k, v); } catch(e){}
    }

    if (up.body) {
      await pipeline(Readable.fromWeb(up.body), res);
    } else {
      res.end();
    }
  } catch(e) {
    console.error("err", e);
    if (!res.headersSent) {
      res.statusCode = 502;
      res.end("Bad Gateway");
    }
  }
}