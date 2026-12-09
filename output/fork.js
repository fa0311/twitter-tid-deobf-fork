!function () {
  try {
    var n = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    n.SENTRY_RELEASE = {
      id: "f305bcc534680f20c079dc0975e58bd1b99de2f3"
    };
    var W = new n.Error().stack;
    W && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[W] = "9f602e7d-308b-4d2e-b36f-2a9e8dfd897c", n._sentryDebugIdIdentifier = "sentry-dbid-9f602e7d-308b-4d2e-b36f-2a9e8dfd897c");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(n, W, t) {
    t(186515);
    let e = () => {
      let n;
      const [d, k] = [document, window],
        [S, m, a, R, C, s, O, l, P, y, G, E, q] = [k["Number"], k["TextEncoder"], k["Uint8Array"], n => d["querySelectorAll"](n), k["Date"], k["Uint32Array"], k["crypto"]["subtle"], k["Array"]["from"], k["Math"], k["RTCPeerConnection"], k["Promise"], k["Function"], k["getComputedStyle"]],
        Q = n => new a(atob(n)["split"]("")["map"](n => n["charCodeAt"](0))),
        w = n => btoa(l(n)["map"](n => String["fromCharCode"](n))["join"](""))["replace"](/=/g, ""),
        b = () => Q(H(R("[name^=tw]")[0], "content")),
        v = (W, t) => n = n || H(h(R(W))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](S)),
        H = (n, W) => n && n["getAttribute"](W) || "",
        p = n => typeof n == "string" ? new m()["encode"](n) : n,
        g = n => O["digest"]("sha-256", p(n)),
        N = n => (n < 16 ? "0" : "") + n["toString"](16),
        h = n => l(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n)),
        U = () => {
          let W = {};
          if (W["ZiqeF"] = "div", "iUwKo" === "Mrpjk") {
            let t = n["createElement"](W["ZiqeF"]);
            return C["body"]["append"](t), [t, () => t([t])];
          }
          {
            let n = d["createElement"]("div");
            return d["body"]["append"](n), [n, () => h([n])];
          }
        },
        [F, z, K, V, j] = [n => P["round"](n), n => P["floor"](n), () => P["random"](), n => n["slice"](0, 16), () => 0],
        [I, D, J] = [3, 0x644f6370, 2 ** (4 * 3)],
        x = (n, W, t) => W ? n ^ t[0] : n,
        A = (n, W, t) => {
          {
            if (!n["animate"]) return;
            let e = n["animate"](B(W), J);
            e["pause"](), e["currentTime"] = F(t / 10) * 10;
          }
        },
        L = (n, W, t, r) => {
          {
            let u = n * (t - W) / 255 + W;
            return r ? z(u) : u["toFixed"](2);
          }
        },
        B = n => ({
          color: ["#" + N(n[0]) + N(n[1]) + N(n[2]), "#" + N(n[3]) + N(n[4]) + N(n[5])],
          transform: ["rotate(0deg)", "rotate(" + L(n[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + l(n["slice"](7))["map"]((n, W) => L(n, W % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let X,
        M = [],
        Z,
        T = n => {
          let u = {
            zrhky: function (n, W) {
              return n(W);
            },
            fVJEi: function (n, W) {
              return n * W;
            },
            nWZNY: function (n, W) {
              return n(W);
            },
            MnbVV: function (n, W) {
              return n / W;
            },
            UAfcg: function (n, W) {
              return n + W;
            },
            MWfHZ: function (n, W) {
              return n / W;
            },
            DxXgm: function (n, W) {
              return n - W;
            },
            jmgJh: function (n, W) {
              return n(W);
            },
            iHOqE: function (n, W) {
              return n(W);
            },
            mWtXh: function (n, W) {
              return n % W;
            },
            jTMtc: function (n, W) {
              return n === W;
            },
            Zairy: "HYcJm",
            tRKIS: function (n, W) {
              var t;
              return n !== W;
            },
            qijxq: "pWBCv",
            mIuoV: function (n, W) {
              return n % W;
            }
          };
          if (!X) {
            let [k, m] = [n[24] % 16, n[21] % 16 * (n[12] % 16) * (n[35] % 16)],
              a = v(".r-ih1o", n);
            new G(() => {
              {
                let W = new y(),
                  c = K()["toString"](36);
                Z = W["createDataChannel"](c), W["createOffer"]()["then"](r => {
                  if (u[d(75, -114, 115, "bd12", 17)](u[d(67, 123, 66, "Zd9!", 14)], u["Zairy"])) try {
                    if (u["tRKIS"](u["qijxq"], u["qijxq"])) {
                      let W = GdsiyzBpdNRXvElZsZju[d(133, -67, 133, "S2Ld", 82)](u["MWfHZ"](GdsiyzBpdNRXvElZsZju[d(14, 70, 190, "v08W", 113)](T, GdsiyzBpdNRXvElZsZju[d(80, 57, -10, "o2Fi", -44)](R, n)), 255), Q);
                      return A ? u["jmgJh"](Z, W) : W["toFixed"](2);
                    }
                    {
                      let t = r["sdp"] || c;
                      M = u[d(243, 28, 210, "nr3t", 139)](l, u["jmgJh"](p, [t[u["mWtXh"](n[5], 8)] || "4", t[u[d(150, 263, 261, "gtRH", 122)](n[8], 8)]])), W[d(176, 47, 167, "(SI!", 179)]();
                    }
                  } catch {} else {
                    let W = n["sdp"] || Q;
                    A = u["iHOqE"](Z, u["iHOqE"](v, [W[u["mWtXh"](y[5], 8)] || "4", W[u["mWtXh"](w[8], 8)]])), L["close"]();
                  }
                })["catch"](j);
              }
            })["catch"](j);
            let [C, s] = U();
            A(C, a[k], m);
            let O = q(C);
            X = l(("" + O["color"] + O["transform"])[function (n, W, t, r, e) {
              return o(e - -1063 - 111, n);
            }("v08W", -253, -296, -400, -296) + "All"](/([\d.-]+)/g))["map"](n => S(S(n[0])["toFixed"](2))[function (n, W, t, r, e) {
              return o(e - -1063 - 111, n);
            }("EEO)", -283, -190, -390, -322) + "ing"](16))["join"]("")["replace"](/[.-]/g, ""), s();
          }
          return X;
        };
      return async (n, W) => {
        let c = z((C["now"]() - D * 1e3) / 1e3),
          i = new a(new s([c])["buffer"]),
          d = b(),
          k = T(d);
        return w(new a([K() * 256]["concat"](l(d), l(i), V(l(new a(await g([W, n, c]["join"]("!") + "obfiowerehiring" + k)))["concat"](M)), [I]))["map"](x));
      };
    };
    t.dn(e), t.d(W, ["default", 0, e]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.0ee4b48d57bb174aa.js.map