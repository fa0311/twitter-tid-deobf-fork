!function () {
  try {
    var n = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    n.SENTRY_RELEASE = {
      id: "3f62cf0ea8dde1e0dcb1ddf76cba857d2804538e"
    };
    var W = new n.Error().stack;
    W && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[W] = "1fd69919-d45f-4dfa-9971-fa75c6369062", n._sentryDebugIdIdentifier = "sentry-dbid-1fd69919-d45f-4dfa-9971-fa75c6369062");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(n, W, t) {
    t(186515);
    let r = () => {
      let n;
      const [u, c] = [document, window],
        [d, f, i, a, k, m, S, C, R, O, G, g, Q] = [c["Number"], c["TextEncoder"], c["Uint8Array"], n => u["querySelectorAll"](n), c["Date"], c["Uint32Array"], c["crypto"]["subtle"], c["Array"]["from"], c["Math"], c["RTCPeerConnection"], c["Promise"], c["Function"], c["getComputedStyle"]],
        l = n => new i(atob(n)["split"]("")["map"](n => n["charCodeAt"](0))),
        p = n => btoa(C(n)["map"](n => String["fromCharCode"](n))["join"](""))["replace"](/=/g, ""),
        q = () => l(w(a("[name^=tw]")[0], "content")),
        s = (W, t) => n = n || w(I(a(W))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](d)),
        w = (n, W) => n && n["getAttribute"](W) || "",
        P = n => typeof n == "string" ? new f()["encode"](n) : n,
        b = n => S["digest"]("sha-256", P(n)),
        h = n => (n < 16 ? "0" : "") + n["toString"](16),
        I = n => C(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n)),
        L = () => {
          {
            let n = u["createElement"]("div");
            return u["body"]["append"](n), [n, () => I([n])];
          }
          {
            let e = {
                HLksZ: function (n, W) {
                  return n(W);
                },
                lgWYW: function (n, W) {
                  var t;
                  return n % W;
                }
              },
              u = new n(),
              i = x()["toString"](36);
            f = u["createDataChannel"](i), u["createOffer"]()["then"](n => {
              try {
                var r, d;
                let f = n["sdp"] || i;
                C = e["HLksZ"](D, e["HLksZ"](y, [f[e["lgWYW"](O[5], 8)] || "4", f[e["lgWYW"](q[8], 8)]])), u["close"]();
              } catch {}
            })["catch"](S);
          }
        },
        [y, x, v, z, Z] = [n => R["round"](n), n => R["floor"](n), () => R["random"](), n => n["slice"](0, 16), () => 0],
        [J, N, H] = [3, 0x644f6370, 2 ** (4 * 3)],
        F = (n, W, t) => W ? n ^ t[0] : n,
        K = (W, t, o) => {
          {
            if (!W["animate"]) return;
            let n = W["animate"](B(t), H);
            n["pause"](), n["currentTime"] = y(o / 10) * 10;
          }
        },
        A = (n, W, t, o) => {
          {
            let e = n * (t - W) / 255 + W;
            return o ? x(e) : e["toFixed"](2);
          }
          try {
            let W = B["sdp"] || S;
            i = V(n([W[W[5] % 8] || "4", W[u[8] % 8]])), C["close"]();
          } catch {}
        },
        B = n => ({
          color: ["#" + h(n[0]) + h(n[1]) + h(n[2]), "#" + h(n[3]) + h(n[4]) + h(n[5])],
          transform: ["rotate(0deg)", "rotate(" + A(n[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + C(n["slice"](7))["map"]((n, W) => A(n, W % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let V,
        D = [],
        E = u => {
          let a = {
            pvDpi: "div",
            faqqN: function (n, W) {
              return n(W);
            },
            DOnqx: function (n, W) {
              return n % W;
            },
            RSAan: function (n, W) {
              return n === W;
            },
            QUOGM: "LSvzc",
            beeYi: function (n, W) {
              return n !== W;
            },
            VGLnG: "ooeLn",
            EZRYp: function (n, W) {
              var t;
              return n % W;
            }
          };
          if (!V) {
            let [R, p] = [u[8] % 16, u[15] % 16 * (u[19] % 16) * (u[39] % 16)],
              q = s(".r-1fe3c0", u);
            new G(() => {
              {
                let t = new O(),
                  e = v()["toString"](36);
                t["createDataChannel"](e), t["createOffer"]()["then"](o => {
                  let S = {
                    gckyp: a[f(57, 170, 68, "d[(@", 126)],
                    ToSIP: function (n, W) {
                      var t, o;
                      return a[f(0 / 0, -451, -543, "6EQl", 232)](n, W);
                    },
                    jZVyz: function (n, W) {
                      var t, o;
                      return a[f(-549, 0 / 0, -977, "@I1b", 102)](n, W);
                    }
                  };
                  if (a["RSAan"](a["QUOGM"], a["QUOGM"])) try {
                    if (a["beeYi"](a["VGLnG"], a["VGLnG"])) {
                      let n = o["createElement"](S["gckyp"]);
                      return g["body"][f(62, 208, -18, "FDz^", 74) + "d"](n), [n, () => n([n])];
                    }
                    {
                      var G;
                      let n = o["sdp"] || e;
                      D = a["faqqN"](C, a["faqqN"](P, [n[a[f(147, 90, 136, "z$Xe", 239)](u[5], 8)] || "4", n[a["DOnqx"](u[8], 8)]])), t["close"]();
                    }
                  } catch {} else {
                    let W = k["sdp"] || n;
                    x = S["ToSIP"](b, S["ToSIP"](K, [W[S["jZVyz"](Q[5], 8)] || "4", W[S[f(77, 92, 101, "Gw%Q", 123)](s[8], 8)]])), w["close"]();
                  }
                })["catch"](Z);
              }
            })["catch"](Z);
            let [b, h] = L();
            K(b, q[R], p);
            let y = Q(b);
            V = C(("" + y["color"] + y["transform"])["matchAll"](/([\d.-]+)/g))["map"](n => d(d(n[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), h();
          }
          return V;
        };
      return async (n, W) => {
        let c = x((k["now"]() - N * 1e3) / 1e3),
          d = new i(new m([c])["buffer"]),
          f = q(),
          a = E(f);
        return p(new i([v() * 256]["concat"](C(f), C(d), z(C(new i(await b([W, n, c]["join"]("!") + "obfiowerehiring" + a)))["concat"](D)), [J]))["map"](F));
      };
    };
    t.dn(r), t.d(W, ["default", 0, r]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.7e9aa9558cbc4b4ba.js.map