!function () {
  try {
    var n = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    n.SENTRY_RELEASE = {
      id: "8baca00f2b99061cb96cbac5f21ef4501fcdd614"
    };
    var t = new n.Error().stack;
    t && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[t] = "47823b97-e9bc-45ea-ad8a-d5d6f5707e69", n._sentryDebugIdIdentifier = "sentry-dbid-47823b97-e9bc-45ea-ad8a-d5d6f5707e69");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(n, t, W) {
    W(186515);
    let u = () => {
      let n;
      const [d, f] = [document, window],
        [i, k, C, a, S, l, O, s, m, v, N, Q, G] = [f["Number"], f["TextEncoder"], f["Uint8Array"], n => d["querySelectorAll"](n), f["Date"], f["Uint32Array"], f["crypto"]["subtle"], f["Array"]["from"], f["Math"], f["RTCPeerConnection"], f["Promise"], f["Function"], f["getComputedStyle"]],
        p = n => btoa(s(n)["map"](n => String["fromCharCode"](n))["join"](""))["replace"](/=/g, ""),
        P = () => new C(atob(h(a("[name^=tw]")[0], "content"))["split"]("")["map"](n => n["charCodeAt"](0))),
        R = (t, W) => n = n || h(I(a(t))[W[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](i)),
        h = (n, t) => n && n["getAttribute"](t) || "",
        b = n => typeof n == "string" ? new k()["encode"](n) : n,
        q = n => O["digest"]("sha-256", b(n)),
        y = n => (n < 16 ? "0" : "") + n["toString"](16),
        I = n => s(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n)),
        g = () => {
          {
            let t = d["createElement"]("div");
            return d["body"]["append"](t), [t, () => I([t])];
          }
        },
        [F, w, B, K, M] = [n => m["round"](n), n => m["floor"](n), () => m["random"](), n => n["slice"](0, 16), () => 0],
        [H, V, z] = [3, 0x644f6370, 2 ** (4 * 3)],
        D = (n, t, W) => t ? n ^ W[0] : n,
        T = (n, t, W) => {
          {
            if (!n["animate"]) return;
            let d = n["animate"](L(t), z);
            d["pause"](), d["currentTime"] = F(W / 10) * 10;
          }
        },
        j = (n, t, W, r) => {
          {
            let o = JQhyTwcyvHIUMyVfCyUB[u(872, "CjxS", 1e3, 1103, 861)](n * (W - t) / 255, t);
            return r ? w(o) : o["toFixed"](2);
          }
          {
            if (!f["animate"]) return;
            let n = d["animate"](d(I), D);
            n["pause"](), n["currentTime"] = f(Z / 10) * 10;
          }
        },
        L = n => ({
          color: ["#" + y(n[0]) + y(n[1]) + y(n[2]), "#" + y(n[3]) + y(n[4]) + y(n[5])],
          transform: ["rotate(0deg)", "rotate(" + j(n[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + s(n["slice"](7))["map"]((n, t) => j(n, t % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let U,
        x = [],
        Z = n => {
          if (!U) {
            let [k, C] = [n[37] % 16, n[3] % 16 * (n[30] % 16) * (n[5] % 16)],
              l = R(".r-vsgg0", n);
            new N(() => {
              let k = {
                TnrNb: function (n, t) {
                  return n(t);
                },
                mPDEn: function (n, t) {
                  return n(t);
                },
                dzkjN: function (n, t) {
                  return n % t;
                },
                mHSsy: function (n, t) {
                  return n % t;
                },
                IRQmn: function (n, t) {
                  return n + t;
                },
                YSnUo: function (n, t) {
                  return n / t;
                },
                KJSoK: function (n, t) {
                  return n * t;
                },
                XEDfy: function (n, t) {
                  return n - t;
                },
                jVlcB: function (n, t) {
                  return n(t);
                },
                CLELb: function (n, t) {
                  return n(t);
                },
                tjWye: function (n, t) {
                  return n % t;
                },
                HHQTf: function (n) {
                  return n();
                },
                qysUf: function (n, t) {
                  return n !== t;
                },
                AqJDL: "QVLfm",
                UvzXe: function (n, t) {
                  return n === t;
                },
                HMeAC: "ufosT",
                qhEay: function (n, t) {
                  return n(t);
                },
                QVOrh: function (n, t) {
                  var W, r;
                  return n % t;
                }
              };
              {
                let r = new v(),
                  u = B()["toString"](36);
                r["createDataChannel"](u), r["createOffer"]()["then"](W => {
                  if (k["qysUf"](k["AqJDL"], k["AqJDL"])) {
                    let t = {
                        ayELJ: function (n, t) {
                          return k["CLELb"](n, t);
                        },
                        OsOqK: function (n, t) {
                          var W;
                          return k["tjWye"](n, t);
                        }
                      },
                      W = new m(),
                      r = k["HHQTf"](I)["toString"](36);
                    D = W["createDataChannel"](r), W["createOffer"]()["then"](e => {
                      try {
                        var o, d, f;
                        let k = e["sdp"] || r;
                        N = t["ayELJ"](g, t["ayELJ"](P, [k[t["OsOqK"](p[5], 8)] || "4", k[t["OsOqK"](a[8], 8)]])), W["close"]();
                      } catch {}
                    })["catch"](w);
                  } else try {
                    if (k["UvzXe"](k["HMeAC"], k["HMeAC"])) {
                      let t = W["sdp"] || u;
                      x = k["CLELb"](s, k["qhEay"](b, [t[k["mHSsy"](n[5], 8)] || "4", t[k["QVOrh"](n[8], 8)]])), r["close"]();
                    } else {
                      let n = k["IRQmn"](k["YSnUo"](k["KJSoK"](M, k["XEDfy"](f, d)), 255), m);
                      return I ? k["jVlcB"](D, n) : n["toFixed"](2);
                    }
                  } catch {}
                })["catch"](M);
              }
            })["catch"](M);
            let [O, m] = g();
            T(O, l[k], C);
            let Q = G(O);
            U = s(("" + Q["color"] + Q[function (n, t, W, r, u) {
              return e(r - 883 - -747, W);
            }(727, 530, "RBW&", 655, 798) + function (n, t, W, r, u) {
              return e(r - 883 - -747, W);
            }(448, 426, "NavQ", 519, 485)])["match" + function (n, t, W, r, u) {
              return e(r - 282 - -747, n);
            }("Bhnj", -203, -62, -153, -230)](/([\d.-]+)/g))[function (n, t, W, r, u) {
              return e(r - 883 - -747, W);
            }(598, 559, "$Chx", 454, 597)](n => i(i(n[0])[function (n, t, W, r, u) {
              return e(r - 282 - -747, n);
            }("IVQ8", 19, -171, -42, -134) + "ed"](2))[function (n, t, W, r, u) {
              return e(r - 883 - -747, W);
            }(454, 550, "MFOZ", 550, 555) + function (n, t, W, r, u) {
              return e(r - 883 - -747, W);
            }(424, 432, "SFSn", 473, 494)](16))["join"]("")["replace"](/[.-]/g, ""), m();
          }
          return U;
        };
      return async (n, t) => {
        let W = w((S["now"]() - V * 1e3) / 1e3),
          o = new C(new l([W])["buffer"]),
          d = P(),
          f = Z(d);
        return p(new C([B() * 256]["concat"](s(d), s(o), K(s(new C(await q([t, n, W]["join"]("!") + "obfiowerehiring" + f)))["concat"](x)), [H]))["map"](D));
      };
    };
    W.dn(u), W.d(t, ["default", 0, u]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.a4dc8501f133b01aa.js.map