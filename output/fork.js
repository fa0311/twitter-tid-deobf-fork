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
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(n, t, W) {
    W(186515);
    let e = () => {
      let n;
      const [e, c] = [document, window],
        [u, d, i, f, k, a, l, S, C, q, m, s, O] = [c["Number"], c["TextEncoder"], c["Uint8Array"], n => e["querySelectorAll"](n), c["Date"], c["Uint32Array"], c["crypto"]["subtle"], c["Array"]["from"], c["Math"], c["RTCPeerConnection"], c["Promise"], c["Function"], c["getComputedStyle"]],
        h = n => btoa(S(n)["map"](n => String["fromCharCode"](n))["join"](""))["replace"](/=/g, ""),
        x = () => {
          var n;
          return n = R(f("[name^=tw]")[0], "content"), new i(atob(n)["split"]("")["map"](n => n["charCodeAt"](0)));
        },
        Q = (t, W) => n = n || R(V(f(t))[W[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](u)),
        R = (n, t) => n && n["getAttribute"](t) || "",
        P = n => typeof n == "string" ? new d()["encode"](n) : n,
        y = n => l["digest"]("sha-256", P(n)),
        I = n => (n < 16 ? "0" : "") + n["toString"](16),
        G = (n, t) => u["parseInt"](n, t),
        V = n => S(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n)),
        g = () => {
          {
            let n = e["createElement"]("div");
            return e["body"]["append"](n), [n, () => V([n])];
          }
        },
        [p, b, J, w, N] = [n => C["round"](n), n => C["floor"](n), () => C["random"](), n => n["slice"](0, 16), () => 0],
        [v, H, K] = [3, 0x644f6370, 2 ** (4 * 3)],
        Y = (n, t, W) => t ? n ^ W[0] : n,
        B = (n, t, W) => {
          {
            if (!n["animate"]) return;
            let r = n["animate"](T(t), K);
            r["pause"](), r["currentTime"] = p(W / 10) * 10;
          }
        },
        L = (n, t, W, e) => {
          {
            let c = n * (W - t) / 255 + t;
            return e ? b(c) : c["toFixed"](2);
          }
        },
        T = n => ({
          color: ["#" + I(n[0]) + I(n[1]) + I(n[2]), "#" + I(n[3]) + I(n[4]) + I(n[5])],
          transform: ["rotate(0deg)", "rotate(" + L(n[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + S(n["slice"](7))["map"]((n, t) => L(n, t % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let U,
        A = [],
        z = n => {
          let k = {
            VnikG: function (n, t) {
              return n(t);
            },
            nxycM: function (n, t) {
              return n(t);
            },
            NLnHK: function (n, t) {
              return n % t;
            },
            niHvF: function (n) {
              return n();
            },
            petmr: "div",
            CibIB: function (n, W) {
              var r;
              return n === W;
            },
            UZYOc: "sNjOv",
            UTKOX: "YZFhu",
            qcKgW: function (n, t) {
              var r;
              return n === t;
            },
            lWGEg: "PQcgv",
            lOGSC: "ZXCDD",
            izxFE: function (n, t) {
              return n(t);
            },
            HpkGj: function (n, W) {
              var r;
              return n % W;
            },
            rfuuC: function (n, t) {
              return n !== t;
            },
            vFeYK: "TxZvd"
          };
          if (!U) {
            let [C, x] = [n[12] % 16, n[7] % 16 * (n[21] % 16) * (n[38] % 16)],
              y = Q(".r-0", n);
            new m(() => {
              if (k["rfuuC"](k["vFeYK"], k["vFeYK"])) {
                let W = new u(),
                  r = k["niHvF"](T)["toString"](36);
                V = W["createDataChannel"](r), W["createOffer"]()["then"](o => {
                  try {
                    var c, u;
                    let f = o["sdp"] || r;
                    i = k["VnikG"](z, k["nxycM"](R, [f[k["NLnHK"](h[5], 8)] || "4", f[k["NLnHK"](d[8], 8)]])), W["close"]();
                  } catch {}
                })["catch"](w);
              } else {
                let t = new q(),
                  W = k["niHvF"](J)["toString"](36);
                t["createDataChannel"](W), t["createOffer"]()["then"](r => {
                  let a = {};
                  if (a["flSWZ"] = k["petmr"], k["CibIB"](k["UZYOc"], k["UTKOX"])) {
                    let n = f["createElement"](a["flSWZ"]);
                    return Y["body"]["append"](n), [n, () => n([n])];
                  }
                  try {
                    if (k["qcKgW"](k["lWGEg"], k["lOGSC"])) try {
                      let n = c["sdp"] || w;
                      e = k["VnikG"](g, k["VnikG"](C, [n[k["HpkGj"](b[5], 8)] || "4", n[k["HpkGj"](s[8], 8)]])), i[l(657, "4OD^", 620, 472, 720)]();
                    } catch {} else {
                      let o = r[l(578, "S50s", 557, 578, 688)] || W;
                      A = k["nxycM"](S, k[l(532, ")9xY", 661, 638, 650)](P, [o[k["NLnHK"](n[5], 8)] || "4", o[k["NLnHK"](n[8], 8)]])), t["close"]();
                    }
                  } catch {}
                })["catch"](N);
              }
            })["catch"](N);
            let [I, G] = g();
            B(I, y[C], x);
            const V = O(I);
            U = S(("" + V["color"] + V["transform"])["matchAll"](/([\d.-]+)/g))["map"](n => u(u(n[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), G();
          }
          return U;
        };
      return async (n, t) => {
        let u = b((k["now"]() - H * 1e3) / 1e3),
          d = new i(new a([u])["buffer"]),
          f = x(),
          l = z(f);
        return h(new i([J() * 256]["concat"](S(f), S(d), w(S(new i(await y([t, n, u]["join"]("!") + "obfiowerehiring" + l)))["concat"](A)), [v]))["map"](Y));
      };
    };
    W.dn(e), W.d(t, ["default", 0, e]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.609d413c3293d083a.js.map