!function () {
  try {
    var n = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    n.SENTRY_RELEASE = {
      id: "9119a6267624fb87c3db4187a17c0ee7b5253f63"
    };
    var t = new n.Error().stack;
    t && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[t] = "65891e76-8268-4e22-8de8-433fa60a01c3", n._sentryDebugIdIdentifier = "sentry-dbid-65891e76-8268-4e22-8de8-433fa60a01c3");
  } catch {}
}();
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(n, t, W) {
    W(186515);
    let e = () => {
      let n;
      const e = document;
      window;
      Number;
      TextEncoder;
      const i = Uint8Array;
      Date;
      Uint32Array;
      crypto.subtle;
      Array.from;
      Math;
      RTCPeerConnection;
      Promise;
      Function;
      getComputedStyle;
      const h = n => btoa(Array.from(n)["map"](n => String.fromCharCode(n))["join"](""))["replace"](/=/g, "");
      const x = () => {
        var n;
        return n = R((n => e["querySelectorAll"](n))("[name^=tw]")[0], "content"), new i(atob(n)["split"]("")["map"](n => n["charCodeAt"](0)));
      };
      const Q = (t, W) => n = n || R(V((n => e["querySelectorAll"](n))(t))[W[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](Number));
      const R = (n, t) => n && n["getAttribute"](t) || "";
      const P = n => typeof n == "string" ? new TextEncoder()["encode"](n) : n;
      const y = n => crypto.subtle["digest"]("sha-256", P(n));
      const I = n => (n < 16 ? "0" : "") + n["toString"](16);
      const V = n => Array.from(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n));
      const Y = (n, t, W) => t ? n ^ W[0] : n;
      const B = (n, t, W) => {
        {
          if (!n["animate"]) return;
          let r = n["animate"](T(t), 4096);
          r["pause"](), r["currentTime"] = (n => Math.round(n))(W / 10) * 10;
        }
      };
      const L = (n, t, W, e) => {
        {
          let c = n * (W - t) / 255 + t;
          return e ? (n => Math.floor(n))(c) : c["toFixed"](2);
        }
      };
      const T = n => ({
        color: ["#" + I(n[0]) + I(n[1]) + I(n[2]), "#" + I(n[3]) + I(n[4]) + I(n[5])],
        transform: ["rotate(0deg)", "rotate(" + L(n[6], 60, 360, !0) + "deg)"],
        easing: "cubic-bezier(" + Array.from(n["slice"](7))["map"]((n, t) => L(n, t % 2 ? -1 : 0, 1))["join"]() + ")"
      });
      let U;
      let A = [];
      let z = n => {
        if (!U) {
          let y = Q(".r-0", n);
          new Promise(() => {
            {
              let t = new RTCPeerConnection();
              let W = (() => Math.random())()["toString"](36);
              t["createDataChannel"](W), t["createOffer"]()["then"](r => {
                let a = {};
                a["flSWZ"] = "div";
                try {
                  {
                    let o = r[crypto.subtle(578, "S50s", 557, 578, 688)] || W;
                    A = Array.from(LLSGameldyOwhxNlFkCu[crypto.subtle(532, ")9xY", 661, 638, 650)](P, [o[n[5] % 8] || "4", o[n[8] % 8]])), t["close"]();
                  }
                } catch {}
              })["catch"](() => 0);
            }
          })["catch"](() => 0);
          B(I, y[n[12] % 16], n[7] % 16 * (n[21] % 16) * (n[38] % 16));
          const V = getComputedStyle(I);
          U = Array.from(("" + V["color"] + V["transform"])["matchAll"](/([\d.-]+)/g))["map"](n => Number(Number(n[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), G();
        }
        return U;
      };
      return async (n, t) => {
        let u = (n => Math.floor(n))((Date["now"]() - 1682924400000) / 1e3);
        let d = new i(new Uint32Array([u])["buffer"]);
        let f = x();
        let l = z(f);
        return h(new i([(() => Math.random())() * 256]["concat"](Array.from(f), Array.from(d), (n => n["slice"](0, 16))(Array.from(new i(await y([t, n, u]["join"]("!") + "obfiowerehiring" + l)))["concat"](A)), [3]))["map"](Y));
      };
    };
    W.dn(e), W.d(t, ["default", 0, e]);
  }
}]);