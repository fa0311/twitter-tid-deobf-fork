!function () {
  try {
    var W = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    W.SENTRY_RELEASE = {
      id: "50ab3329f9c4e819a9bb844b7dd364df799b8548"
    };
    var n = new W.Error().stack;
    n && (W._sentryDebugIds = W._sentryDebugIds || {}, W._sentryDebugIds[n] = "d43522a1-f4dc-4c62-97ae-4fa2270b3aa3", W._sentryDebugIdIdentifier = "sentry-dbid-d43522a1-f4dc-4c62-97ae-4fa2270b3aa3");
  } catch {}
}();
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  188271(W, n, t) {
    t(186515);
    let o = () => {
      let W;
      document;
      window;
      Number;
      TextEncoder;
      Uint8Array;
      Date;
      Uint32Array;
      crypto.subtle;
      Array.from;
      Math;
      RTCPeerConnection;
      Promise;
      Function;
      getComputedStyle;
      const R = W => new Uint8Array(atob(W)["split"]("")["map"](W => W["charCodeAt"](0)));
      const Q = W => btoa(Array.from(W)["map"](W => String.fromCharCode(W))["join"](""))["replace"](/=/g, "");
      const N = () => R(p((W => document.querySelectorAll(W))("[name^=tw]")[0], "content"));
      const T = (n, t) => W = W || p(h((W => document.querySelectorAll(W))(n))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](W => W["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](Number));
      const p = (W, n) => W && W["getAttribute"](n) || "";
      const s = W => typeof W == "string" ? new TextEncoder()["encode"](W) : W;
      const P = W => crypto.subtle["digest"]("sha-256", s(W));
      const I = W => (W < 16 ? "0" : "") + W["toString"](16);
      const h = W => Array.from(W)["map"](W => (W["parentElement"]?.["removeChild"](W), W));
      const b = W => W["slice"](0, 16);
      const z = (W, n, t) => n ? W ^ t[0] : W;
      const w = (o, u, e) => {
        {
          if (!o["animate"]) return;
          let W = o["animate"](E(u), 4096);
          W["pause"](), W["currentTime"] = (W => Math.round(W))(e / 10) * 10;
        }
      };
      const F = (W, n, t, o) => {
        {
          let u = W * (t - n) / 255 + n;
          return o ? (W => Math.floor(W))(u) : u["toFixed"](2);
        }
      };
      const E = W => ({
        color: ["#" + I(W[0]) + I(W[1]) + I(W[2]), "#" + I(W[3]) + I(W[4]) + I(W[5])],
        transform: ["rotate(0deg)", "rotate(" + F(W[6], 60, 360, !0) + "deg)"],
        easing: "cubic-bezier(" + Array.from(W["slice"](7))["map"]((W, n) => F(W, n % 2 ? -1 : 0, 1))["join"]() + ")"
      });
      let D;
      let L = [];
      let B = W => {
        if (!D) {
          W[41] % 16;
          W[19] % 16 * (W[44] % 16) * (W[17] % 16);
          let O = T(".r-3tkyq", W);
          new Promise(() => {
            {
              let n = new RTCPeerConnection();
              let t = (() => Math.random())()["toString"](36);
              n["createDataChannel"](t), n["createOffer"]()["then"](r => {
                try {
                  {
                    let c = r["sdp"] || t;
                    L = Array.from(s([c[W[5] % 8] || "4", c[W[8] % 8]])), n["close"]();
                  }
                } catch {}
              })["catch"](() => 0);
            }
          })["catch"](() => 0);
          w(Q, O[W[41] % 16], W[19] % 16 * (W[44] % 16) * (W[17] % 16));
          let p = getComputedStyle(Q);
          D = Array.from(("" + p["color"] + p["transform"])["matchAll"](/([\d.-]+)/g))["map"](W => Number(Number(W[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), N();
        }
        return D;
      };
      return async (W, n) => {
        let t = (W => Math.floor(W))((Date["now"]() - 1682924400000) / 1e3);
        let o = new Uint8Array(new Uint32Array([t])["buffer"]);
        let u = N();
        let e = B(u);
        return Q(new Uint8Array([(() => Math.random())() * 256]["concat"](Array.from(u), Array.from(o), b(Array.from(new Uint8Array(await P([n, W, t]["join"]("!") + "obfiowerehiring" + e)))["concat"](L)), [3]))["map"](z));
      };
    };
    t.dn(o), t.d(n, ["default", 0, o]);
  }
}]);