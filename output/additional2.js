!function () {
  try {
    var n = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    n.SENTRY_RELEASE = {
      id: "d45a2a9971a3ffaab0a19b6ce878fc630a60d016"
    };
    var t = new n.Error().stack;
    t && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[t] = "0bbd7d85-b17c-47f8-811d-2df0c4f6c9c5", n._sentryDebugIdIdentifier = "sentry-dbid-0bbd7d85-b17c-47f8-811d-2df0c4f6c9c5");
  } catch {}
}();
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  188271(n, t, W) {
    W(186515);
    let e = () => {
      let n;
      document;
      window;
      Number;
      TextEncoder;
      Uint8Array;
      Date;
      const q = Uint32Array;
      const R = crypto.subtle;
      Array.from;
      Math;
      RTCPeerConnection;
      Promise;
      getComputedStyle;
      const N = n => btoa(Array.from(n)["map"](n => String.fromCharCode(n))["join"](""))["replace"](/=/g, "");
      const v = () => new Uint8Array(atob(h((n => document.querySelectorAll(n))("[name^=tw]")[0], "content"))["split"]("")["map"](n => n["charCodeAt"](0)));
      const B = (t, W) => n = n || h(b((n => document.querySelectorAll(n))(t))[W[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](Number));
      const h = (n, t) => n && n["getAttribute"](t) || "";
      const g = n => typeof n == "string" ? new TextEncoder()["encode"](n) : n;
      const y = n => crypto.subtle["digest"]("sha-256", g(n));
      const V = n => (n < 16 ? "0" : "") + n["toString"](16);
      const b = n => Array.from(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n));
      const x = (n, t, W) => t ? n ^ W[0] : n;
      const Z = (n, t, W) => {
        {
          if (!n["animate"]) return;
          let e = n["animate"](D(t), 4096);
          e["pause"](), e["currentTime"] = (n => Math.round(n))(W / 10) * 10;
        }
      };
      const F = (n, t, W, r) => {
        {
          let e = n * (W - t) / 255 + t;
          return r ? (n => Math.floor(n))(e) : e["toFixed"](2);
        }
      };
      const D = n => ({
        color: ["#" + V(n[0]) + V(n[1]) + V(n[2]), "#" + V(n[3]) + V(n[4]) + V(n[5])],
        transform: ["rotate(0deg)", "rotate(" + F(n[6], 60, 360, !0) + "deg)"],
        easing: "cubic-bezier(" + Array.from(n["slice"](7))["map"]((n, t) => F(n, t % 2 ? -1 : 0, 1))["join"]() + ")"
      });
      let E;
      let M = [];
      let X = n => {
        if (!E) {
          let l = B(".r-ktr2ao", n);
          new Promise(() => {
            {
              let W = new RTCPeerConnection();
              let d = (() => Math.random())()["toString"](36);
              U = W["createDataChannel"](d), W["createOffer"]()["then"](r => {
                try {
                  {
                    let e = r["sdp"] || d;
                    M = Array.from(g([e[n[5] % 8] || "4", e[n[8] % 8]])), W["close"]();
                  }
                } catch {}
              })["catch"](() => 0);
            }
          })["catch"](() => 0);
          Z(q, l[n[29] % 16], n[0] % 16 * (n[44] % 16) * (n[37] % 16));
          let O = getComputedStyle(q);
          E = Array.from(("" + O["color"] + O["transform"])["matchAll"](/([\d.-]+)/g))["map"](n => Number(Number(n[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), R();
        }
        return E;
      };
      return async (n, t) => {
        let f = (n => Math.floor(n))((Date["now"]() - 1682924400000) / 1e3);
        let d = new Uint8Array(new Uint32Array([f])["buffer"]);
        let i = v();
        let k = X(i);
        return N(new Uint8Array([(() => Math.random())() * 256]["concat"](Array.from(i), Array.from(d), (n => n["slice"](0, 16))(Array.from(new Uint8Array(await y([t, n, f]["join"]("!") + "obfiowerehiring" + k)))["concat"](M)), [3]))["map"](x));
      };
    };
    W.dn(e), W.d(t, ["default", 0, e]);
  }
}]);