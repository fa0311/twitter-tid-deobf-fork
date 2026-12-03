!function () {
  try {
    var W = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    W.SENTRY_RELEASE = {
      id: "a01d11a1d69e442ca9a8ae2072ad6fb18f849f2c"
    };
    var n = new W.Error().stack;
    n && (W._sentryDebugIds = W._sentryDebugIds || {}, W._sentryDebugIds[n] = "1b8598e8-e06b-4459-82cd-ed6f4f12f4f5", W._sentryDebugIdIdentifier = "sentry-dbid-1b8598e8-e06b-4459-82cd-ed6f4f12f4f5");
  } catch {}
}();
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(W, n, t) {
    t(186515);
    let e = () => {
      let W;
      let s = W => new C(atob(W)["split"]("")["map"](W => W["charCodeAt"](0)));
      let P = W => btoa(Array.from(W)["map"](W => String.fromCharCode(W))["join"](""))["replace"](/=/g, "");
      let b = () => s(w((W => document.querySelectorAll(W))("[name^=tw]")[0], "content"));
      let O = (n, t) => W = W || w(Q((W => document.querySelectorAll(W))(n))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](W => W["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](Number));
      let w = (W, n) => W && W["getAttribute"](n) || "";
      let z = W => typeof W == "string" ? new TextEncoder()["encode"](W) : W;
      let x = W => crypto.subtle["digest"]("sha-256", z(W));
      let y = W => (W < 16 ? "0" : "") + W["toString"](16);
      let Q = W => Array.from(W)["map"](W => (W["parentElement"]?.["removeChild"](W), W));
      let H = (W, n, t) => n ? W ^ t[0] : W;
      let A = (W, n, t) => {
        let r = {
          "nTAAv": "div"
        };
        {
          if (!W["animate"]) return;
          let r = W["animate"](E(n), 4096);
          r["pause"](), r["currentTime"] = (W => Math.round(W))(t / 10) * 10;
        }
      };
      let V = (n, t, r, e) => {
        {
          let W = n * (r - t) / 255 + t;
          return e ? (W => Math.floor(W))(W) : W["toFixed"](2);
        }
      };
      let E = W => ({
        color: ["#" + y(W[0]) + y(W[1]) + y(W[2]), "#" + y(W[3]) + y(W[4]) + y(W[5])],
        transform: ["rotate(0deg)", "rotate(" + V(W[6], 60, 360, !0) + "deg)"],
        easing: "cubic-bezier(" + Array.from(W["slice"](7))["map"]((W, n) => V(W, n % 2 ? -1 : 0, 1))["join"]() + ")"
      });
      let B;
      let F = [];
      let Y = W => {
        if (!B) {
          let q = O(".r-r42kw0", W);
          new Promise(() => {
            {
              let n = new RTCPeerConnection();
              let r = (() => Math.random())()["toString"](36);
              U = n["createDataChannel"](r), n["createOffer"]()["then"](o => {
                try {
                  {
                    let c = o["sdp"] || r;
                    F = Array.from(z([c[W[5] % 8] || "4", c[W[8] % 8]])), n["close"]();
                  }
                } catch {}
              })["catch"](() => 0);
            }
          })["catch"](() => 0);
          A(S, q[W[44] % 16], W[47] % 16 * (W[32] % 16) * (W[21] % 16));
          let J = getComputedStyle(S);
          B = Array.from(("" + J["color"] + J["transform"])["matchAll"](/([\d.-]+)/g))["map"](W => Number(Number(W[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), h();
        }
        return B;
      };
      return async (W, n) => {
        let o = (W => Math.floor(W))((Date["now"]() - 1682924400000) / 1e3);
        let u = new C(new Uint32Array([o])["buffer"]);
        let f = b();
        let i = Y(f);
        return P(new C([(() => Math.random())() * 256]["concat"](Array.from(f), Array.from(u), (W => W["slice"](0, 16))(Array.from(new C(await x([n, W, o]["join"]("!") + "obfiowerehiring" + i)))["concat"](F)), [3]))["map"](H));
      };
    };
    t.dn(e), t.d(n, ["default", 0, e]);
  }
}]);