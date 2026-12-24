!function () {
  try {
    var n = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    n.SENTRY_RELEASE = {
      id: "9d1d8abba441feafbf2b6eb1262b9a91ef67e163"
    };
    var W = new n.Error().stack;
    W && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[W] = "e463295b-ad01-4f79-9e0f-f00cba6ae916", n._sentryDebugIdIdentifier = "sentry-dbid-e463295b-ad01-4f79-9e0f-f00cba6ae916");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(n, W, t) {
    t(186515);
    let r = () => {
      let n;
      const [o, u] = [document, window],
        [c, d, i, f, a, k, C, l, S, m, P, q, s] = [u["Number"], u["TextEncoder"], u["Uint8Array"], n => o["querySelectorAll"](n), u["Date"], u["Uint32Array"], u["crypto"]["subtle"], u["Array"]["from"], u["Math"], u["RTCPeerConnection"], u["Promise"], u["Function"], u["getComputedStyle"]],
        R = n => btoa(l(n)["map"](n => String["fromCharCode"](n))["join"](""))["replace"](/=/g, ""),
        I = () => new i(atob(w(f("[name^=tw]")[0], "content"))["split"]("")["map"](n => n["charCodeAt"](0))),
        h = (W, t) => n = n || w(y(f(W))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](c)),
        w = (n, W) => n && n["getAttribute"](W) || "",
        G = n => typeof n == "string" ? new d()["encode"](n) : n,
        Q = n => C["digest"]("sha-256", G(n)),
        O = n => (n < 16 ? "0" : "") + n["toString"](16),
        y = n => l(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n)),
        v = () => {
          {
            let n = o["createElement"]("div");
            return o["body"]["append"](n), [n, () => y([n])];
          }
        },
        [N, B, p, g, b] = [n => S["round"](n), n => S["floor"](n), () => S["random"](), n => n["slice"](0, 16), () => 0],
        [x, L, T] = [3, 0x644f6370, 2 ** (4 * 3)],
        A = (n, W, t) => W ? n ^ t[0] : n,
        X = (n, W, t) => {
          {
            if (!n["animate"]) return;
            let e = n["animate"](Z(W), T);
            e["pause"](), e["currentTime"] = N(t / 10) * 10;
          }
        },
        F = (n, W, t, o) => {
          {
            let e = n * (t - W) / 255 + W;
            return o ? B(e) : e["toFixed"](2);
          }
          {
            let n = R["createElement"]("div");
            return O["body"]["append"](n), [n, () => n([n])];
          }
        },
        Z = n => ({
          color: ["#" + O(n[0]) + O(n[1]) + O(n[2]), "#" + O(n[3]) + O(n[4]) + O(n[5])],
          transform: ["rotate(0deg)", "rotate(" + F(n[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + l(n["slice"](7))["map"]((n, W) => F(n, W % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let J,
        j = [];
      const D = n => {
        let a = {
          PHlwC: function (n, W) {
            return n(W);
          },
          uEyoZ: function (n, W) {
            return n % W;
          },
          nFXtx: function (n, W) {
            return n * W;
          },
          XRsWw: function (n, W) {
            return n / W;
          },
          cKGsV: function (n, W) {
            return n === W;
          },
          rXrxj: "ETMLq",
          nNLKq: function (n, W) {
            var t;
            return n !== W;
          },
          papdE: "ePAod",
          AoIdk: "eeRGM",
          wGBVS: function (n, W) {
            return n(W);
          },
          QYXxK: function (n, t) {
            var e;
            return n(t);
          },
          ojWCP: function (n, t) {
            return n % t;
          },
          FmbYN: function (n, W) {
            var t;
            return n % W;
          }
        };
        if (!J) {
          let [S, q] = [n[40] % 16, n[7] % 16 * (n[30] % 16) * (n[30] % 16)],
            R = h(".r-dpv4x4", n);
          new P(() => {
            {
              let t = new m(),
                o = p()["toString"](36);
              t["createDataChannel"](o), t["createOffer"]()["then"](r => {
                if (a["cKGsV"](a["rXrxj"], a["rXrxj"])) try {
                  if (a["nNLKq"](a[i("c$3a", 882, 1037, 947, 985)], a["AoIdk"])) {
                    let e = r[i("hA6I", 929, 794, 832, 709)] || o;
                    j = a["wGBVS"](l, a[i("]h91", 843, 664, 762, 836)](G, [e[a[i("Fdzr", 758, 882, 740, 764)](n[5], 8)] || "4", e[a["FmbYN"](n[8], 8)]])), t[i("ecjZ", 724, 944, 851, 843)]();
                  } else {
                    let n = new p(),
                      t = d()["toString"](36);
                    f = n["createDataChannel"](t), n["createOffer"]()["then"](W => {
                      try {
                        var e, o;
                        let u = W["sdp"] || t;
                        B = a["PHlwC"](b, a["PHlwC"](Q, [u[a["uEyoZ"](T[5], 8)] || "4", u[a["uEyoZ"](h[8], 8)]])), n["close"]();
                      } catch {}
                    })["catch"](y);
                  }
                } catch {} else {
                  if (!v["animate"]) return;
                  let n = k["animate"](a["PHlwC"](p, d), f);
                  n["pause"](), n["curre" + i("B6I!", 913, 659, 795, 863) + "e"] = NNWIQixNjBzHvogoccJe[i("n2Pa", 901, 980, 847, 807)](a["PHlwC"](S, a["XRsWw"](u, 10)), 10);
                }
              })["catch"](b);
            }
          })["catch"](b);
          let [I, w] = v();
          X(I, R[S], q);
          let O = s(I);
          J = l(("" + O["color"] + O["transform"])["matchAll"](/([\d.-]+)/g))["map"](n => c(c(n[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), w();
        }
        return J;
      };
      return async (n, W) => {
        let d = B((a["now"]() - L * 1e3) / 1e3),
          f = new i(new k([d])["buffer"]),
          C = I(),
          S = D(C);
        return R(new i([p() * 256]["concat"](l(C), l(f), g(l(new i(await Q([W, n, d]["join"]("!") + "obfiowerehiring" + S)))["concat"](j)), [x]))["map"](A));
      };
    };
    t.dn(r), t.d(W, ["default", 0, r]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.6e873f5332b8b2bfa.js.map