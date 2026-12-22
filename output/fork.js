!function () {
  try {
    var n = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    n.SENTRY_RELEASE = {
      id: "7af00c16992d0cfed193181d60f040dc8d7ca09e"
    };
    var t = new n.Error().stack;
    t && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[t] = "3fd922f8-e776-4f87-9077-d58c5cabb704", n._sentryDebugIdIdentifier = "sentry-dbid-3fd922f8-e776-4f87-9077-d58c5cabb704");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(n, t, r) {
    r(186515);
    let e = () => {
      let n;
      const [u, o] = [document, window],
        [c, d, f, i, k, a, R, S, l, m, C, h, Q] = [o["Number"], o["TextEncoder"], o["Uint8Array"], n => u["querySelectorAll"](n), o["Date"], o["Uint32Array"], o["crypto"]["subtle"], o["Array"]["from"], o["Math"], o["RTCPeerConnection"], o["Promise"], o["Function"], o["getComputedStyle"]],
        P = n => btoa(S(n)["map"](n => String["fromCharCode"](n))["join"](""))["replace"](/=/g, ""),
        g = () => new f(atob(I(i("[name^=tw]")[0], "content"))["split"]("")["map"](n => n["charCodeAt"](0))),
        q = (t, r) => n = n || I(G(i(t))[r[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](c)),
        I = (n, t) => n && n["getAttribute"](t) || "",
        O = n => typeof n == "string" ? new d()["encode"](n) : n,
        s = n => R["digest"]("sha-256", O(n)),
        v = n => (n < 16 ? "0" : "") + n["toString"](16),
        G = n => S(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n)),
        H = () => {
          {
            let o = u["createElement"]("div");
            return u["body"]["append"](o), [o, () => G([o])];
          }
        },
        [J, p, N, y, z] = [n => l["round"](n), n => l["floor"](n), () => l["random"](), n => n["slice"](0, 16), () => 0],
        [b, x, F] = [3, 0x644f6370, 2 ** (4 * 3)],
        M = (n, t, r) => t ? n ^ r[0] : n,
        Y = (t, r, u) => {
          {
            if (!t["animate"]) return;
            let n = t["animate"](V(r), F);
            n["pause"](), n["currentTime"] = J(u / 10) * 10;
          }
        },
        w = (n, t, r, u) => {
          {
            let W = n * (r - t) / 255 + t;
            return u ? p(W) : W["toFixed"](2);
          }
          {
            let n = new q(),
              r = I()["toString"](36);
            c = n["createDataChannel"](r), n["createOffer"]()["then"](t => {
              try {
                var u, o;
                let c = t["sdp"] || r;
                y = k(d([c[s[5] % 8] || "4", c[J[8] % 8]])), n["close"]();
              } catch {}
            })["catch"](t);
          }
        },
        V = n => ({
          color: ["#" + v(n[0]) + v(n[1]) + v(n[2]), "#" + v(n[3]) + v(n[4]) + v(n[5])],
          transform: ["rotate(0deg)", "rotate(" + w(n[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + S(n["slice"](7))["map"]((n, t) => w(n, t % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let T,
        Z = [],
        K = n => {
          let r = {
            KXuDw: function (n, t) {
              return n + t;
            },
            wovtG: function (n, t) {
              return n / t;
            },
            scFWZ: function (n, t) {
              return n * t;
            },
            vgzDw: function (n, t) {
              return n - t;
            },
            WegVW: function (n, t) {
              return n(t);
            },
            wcQWu: function (n, t) {
              return n === t;
            },
            MLxtX: "qaHkw",
            FadTA: "cPLOp",
            jzgIy: function (n, t) {
              var r;
              return n !== t;
            },
            ZFpXs: "zhcli",
            QTNbo: "HxAkx",
            aySrC: function (n, t) {
              var r;
              return n(t);
            },
            WwuYj: function (n, t) {
              return n % t;
            },
            rbGRo: function (n, t) {
              var r;
              return n % t;
            }
          };
          if (!T) {
            let [i, k] = [n[40] % 16, n[38] % 16 * (n[24] % 16) * (n[15] % 16)],
              a = q(".r-6d7cw0", n);
            new C(() => {
              {
                let t = new m(),
                  u = N()["toString"](36);
                t["createDataChannel"](u), t["createOffer"]()["then"](e => {
                  if (r["wcQWu"](r["MLxtX"], r["FadTA"])) {
                    let n = r["KXuDw"](r["wovtG"](r["scFWZ"](h, r["vgzDw"](K, a)), 255), q);
                    return I ? r["WegVW"](c, n) : n["toFixed"](2);
                  }
                  try {
                    if (r["jzgIy"](r["ZFpXs"], r["QTNbo"])) {
                      let W = e["sdp"] || u;
                      Z = r["WegVW"](S, r["aySrC"](O, [W[r["WwuYj"](n[5], 8)] || "4", W[r["rbGRo"](n[8], 8)]])), t["close"]();
                    } else {
                      if (!K["animate"]) return;
                      let n = n["animate"](q(I), c);
                      n["pause"](), n["currentTime"] = F(Z / 10) * 10;
                    }
                  } catch {}
                })["catch"](z);
              }
            })[function (n, t, r, e, u) {
              return W(t - 292 - -946, e);
            }(-251, -164, -62, "C8I)", -34)](z);
            let [R, l] = H();
            Y(R, a[i], k);
            let P = Q(R);
            T = S(("" + P["color"] + P["transform"])[function (n, t, r, e, u) {
              return W(n - -372 - 473, t);
            }(767, "6^6$", 775, 665, 745) + function (n, t, r, e, u) {
              return W(n - -372 - 473, t);
            }(639, "x&dS", 750, 655, 662)](/([\d.-]+)/g))["map"](n => c(c(n[0])[function (n, t, r, e, u) {
              return W(t - 292 - -946, e);
            }(32, 49, 19, "Zzte", -97) + "ed"](2))[function (n, t, r, e, u) {
              return W(n - -372 - 473, t);
            }(689, "HZvt", 595, 802, 780) + "ing"](16))[function (n, t, r, e, u) {
              return W(n - -372 - 473, t);
            }(597, "S4nY", 691, 479, 672)]("")["replace"](/[.-]/g, ""), l();
          }
          return T;
        };
      return async (n, t) => {
        let u = p((k["now"]() - x * 1e3) / 1e3),
          o = new f(new a([u])[function (n, t, r, e, u) {
            return W(t - -113 - 343, e);
          }(937, 928, 850, "QJvM", 851) + "r"]),
          c = g(),
          d = K(c);
        return P(new f([N() * 256]["concat"](S(c), S(o), y(S(new f(await s([t, n, u]["join"]("!") + "obfiowerehiring" + d)))["concat"](Z)), [b]))["map"](M));
      };
    };
    r.dn(e), r.d(t, ["default", 0, e]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.d837a79e77d894f7a.js.map