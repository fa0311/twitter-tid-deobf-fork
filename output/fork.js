!function () {
  try {
    var n = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    n.SENTRY_RELEASE = {
      id: "47739157f4b253f86b2e2cb33b7bb176aa86e898"
    };
    var W = new n.Error().stack;
    W && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[W] = "42213e55-e051-477b-aa3e-82604d35b4d0", n._sentryDebugIdIdentifier = "sentry-dbid-42213e55-e051-477b-aa3e-82604d35b4d0");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(n, W, t) {
    t(186515);
    let e = () => {
      let n;
      const [e, c] = [document, window],
        [u, d, f, i, k, a, S, m, C, R, l, O, h] = [c["Number"], c["TextEncoder"], c["Uint8Array"], n => e["querySelectorAll"](n), c["Date"], c["Uint32Array"], c["crypto"]["subtle"], c["Array"]["from"], c["Math"], c["RTCPeerConnection"], c["Promise"], c["Function"], c["getComputedStyle"]],
        p = n => btoa(m(n)["map"](n => String["fromCharCode"](n))["join"](""))["replace"](/=/g, ""),
        G = () => (n => new f(atob(n)["split"]("")["map"](n => n["charCodeAt"](0))))(q(i("[name^=tw]")[0], "content")),
        g = (W, t) => n = n || q(y(i(W))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](u)),
        q = (n, W) => n && n["getAttribute"](W) || "",
        P = n => typeof n == "string" ? new d()["encode"](n) : n,
        Q = n => S["digest"]("sha-256", P(n)),
        v = n => (n < 16 ? "0" : "") + n["toString"](16),
        y = n => m(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n)),
        w = () => {
          {
            let n = e["createElement"]("div");
            return e["body"]["append"](n), [n, () => y([n])];
          }
          {
            if (!M["animate"]) return;
            let t = e["animate"](n(v), L);
            t["pause"](), t["currentTime"] = c(f / 10) * 10;
          }
        },
        [b, B, I, s, J] = [n => C["round"](n), n => C["floor"](n), () => C["random"](), n => n["slice"](0, 16), () => 0],
        [j, x, L] = [3, 0x644f6370, 2 ** (4 * 3)],
        K = (n, W, t) => W ? n ^ t[0] : n,
        M = (W, t, e) => {
          {
            if (!W["animate"]) return;
            let n = W["animate"](H(t), L);
            n["pause"](), n["currentTime"] = b(e / 10) * 10;
          }
        },
        N = (n, W, t, e) => {
          {
            let r = n * (t - W) / 255 + W;
            return e ? B(r) : r["toFixed"](2);
          }
          try {
            let n = Q["sdp"] || K;
            e(u([n[t[5] % 8] || "4", n[f[8] % 8]])), a["close"]();
          } catch {}
        },
        H = n => ({
          color: ["#" + v(n[0]) + v(n[1]) + v(n[2]), "#" + v(n[3]) + v(n[4]) + v(n[5])],
          transform: ["rotate(0deg)", "rotate(" + N(n[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + m(n["slice"](7))["map"]((n, W) => N(n, W % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let z,
        F = [],
        T = W => {
          if (!z) {
            let [i, k] = [W[6] % 16, W[9] % 16 * (W[38] % 16) * (W[15] % 16)],
              S = g(".r-q9ys0", W);
            new l(() => {
              let O = {
                DBiMy: function (n, W) {
                  return n(W);
                },
                onDiw: function (n, W) {
                  return n(W);
                },
                QZLAg: function (n, W) {
                  return n % W;
                },
                EvKRy: function (n) {
                  return n();
                },
                hnIgf: "div",
                cpYYV: function (n, W) {
                  return n !== W;
                },
                OCCZH: "hWOnX",
                HQmTx: function (n, W) {
                  return n === W;
                },
                iQLDA: "fjqit",
                QSHBL: function (n, W) {
                  var t;
                  return n(W);
                },
                tofhv: function (n, W) {
                  var t, r;
                  return n % W;
                },
                FPgzi: function (n, W) {
                  var t;
                  return n % W;
                },
                WGFmL: function (n, W) {
                  return n(W);
                },
                SKQWf: function (n, W) {
                  return n(W);
                }
              };
              {
                let t = new R(),
                  r = I()["toString"](36);
                t["createDataChannel"](r), t["createOffer"]()["then"](o => {
                  let e = {};
                  if (e["Mhbun"] = O["hnIgf"], O["cpYYV"](O["OCCZH"], O["OCCZH"])) {
                    let n = q["createElement"](e[d(621, 477, 558, 612, "8gt3")]);
                    return p["body"][d(208, 257, 343, 307, "M@o4") + "d"](n), [n, () => n([n])];
                  }
                  try {
                    if (O["HQmTx"](O["iQLDA"], O[d(375, 476, 518, 442, "2!ZJ")])) {
                      let n = o["sdp"] || r;
                      F = O["QSHBL"](m, O["DBiMy"](P, [n[O["tofhv"](W[5], 8)] || "4", n[O["FPgzi"](W[8], 8)]])), t["close"]();
                    } else {
                      let W = {
                          hYDMN: function (n, W) {
                            var t;
                            return O["DBiMy"](n, W);
                          },
                          GZzgM: function (n, W) {
                            var t;
                            return O["onDiw"](n, W);
                          },
                          YJPVh: function (n, W) {
                            var t, o, r;
                            return O["QZLAg"](n, W);
                          }
                        },
                        t = new n(),
                        o = O["EvKRy"](v)["toString"](36);
                      L = t["createDataChannel"](o), t[d(353, 445, 585, 496, "Yj3c") + "eOffe" + "r"]()["then"](n => {
                        try {
                          var e, u;
                          let d = n["sdp"] || o;
                          a = W["hYDMN"](H, W["GZzgM"](C, [d[W["YJPVh"](P[5], 8)] || "4", d[W["YJPVh"](G[8], 8)]])), t["close"]();
                        } catch {}
                      })["catch"](K);
                    }
                  } catch {}
                })["catch"](J);
              }
            })["catch"](J);
            let [C, O] = w();
            M(C, S[i], k);
            let p = h(C);
            z = m(("" + p["color"] + p["transform"])["matchAll"](/([\d.-]+)/g))["map"](n => u(u(n[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), O();
          }
          return z;
        };
      return async (n, W) => {
        let t = B((k["now"]() - x * 1e3) / 1e3),
          e = new f(new a([t])["buffer"]),
          c = G(),
          u = T(c);
        return p(new f([I() * 256]["concat"](m(c), m(e), s(m(new f(await Q([W, n, t]["join"]("!") + "obfiowerehiring" + u)))["concat"](F)), [j]))["map"](K));
      };
    };
    t.dn(e), t.d(W, ["default", 0, e]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.2e32dcf866f59349a.js.map