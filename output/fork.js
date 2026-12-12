!function () {
  try {
    var n = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    n.SENTRY_RELEASE = {
      id: "aae434cee7a37ba34941c1a5c523b57896a9a531"
    };
    var W = new n.Error().stack;
    W && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[W] = "39457a66-fe18-40df-9cd5-ed9dc7fd1c68", n._sentryDebugIdIdentifier = "sentry-dbid-39457a66-fe18-40df-9cd5-ed9dc7fd1c68");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  188271(n, W, t) {
    t(186515);
    let e = () => {
      let n;
      const [i, f] = [document, window],
        [k, a, S, m, C, h, R, l, q, G, M, O, b] = [f["Number"], f["TextEncoder"], f["Uint8Array"], n => i["querySelectorAll"](n), f["Date"], f["Uint32Array"], f["crypto"]["subtle"], f["Array"]["from"], f["Math"], f["RTCPeerConnection"], f["Promise"], f["Function"], f["getComputedStyle"]],
        s = n => btoa(l(n)["map"](n => String["fromCharCode"](n))["join"](""))["replace"](/=/g, ""),
        Q = () => (n => new S(atob(n)["split"]("")["map"](n => n["charCodeAt"](0))))(F(m("[name^=tw]")[0], "content")),
        V = (W, t) => n = n || F(x(m(W))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](k)),
        F = (n, W) => n && n["getAttribute"](W) || "",
        P = n => typeof n == "string" ? new a()["encode"](n) : n,
        g = n => R["digest"]("sha-256", P(n)),
        I = n => (n < 16 ? "0" : "") + n["toString"](16),
        y = (n, W) => k["parseInt"](n, W),
        x = n => l(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n)),
        H = () => {
          {
            let e = i["createElement"]("div");
            return i["body"]["append"](e), [e, () => x([e])];
          }
          try {
            var u, k;
            let t = i["sdp"] || Z;
            f = s(y([t[C[5] % 8] || "4", t[f[8] % 8]])), D["close"]();
          } catch {}
        },
        [w, N, v, D, z] = [n => q["round"](n), n => q["floor"](n), () => q["random"](), n => n["slice"](0, 16), () => 0],
        [L, p, Z] = [3, 0x644f6370, 2 ** (4 * 3)],
        E = (n, W, t) => W ? n ^ t[0] : n,
        K = (W, t, e) => {
          {
            if (!W["animate"]) return;
            let n = W["animate"](j(t), Z);
            n["pause"](), n["currentTime"] = w(e / 10) * 10;
          }
        },
        J = (n, W, t, e) => {
          {
            let u = n * (t - W) / 255 + W;
            return e ? N(u) : u["toFixed"](2);
          }
          {
            let n = JVrmayQNMiZEeGtVEghj * (M - L) / 255 + l;
            return p ? x(n) : n["toFixed"](2);
          }
        },
        j = n => ({
          color: ["#" + I(n[0]) + I(n[1]) + I(n[2]), "#" + I(n[3]) + I(n[4]) + I(n[5])],
          transform: ["rotate(0deg)", "rotate(" + J(n[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + l(n["slice"](7))["map"]((n, W) => J(n, W % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let T,
        U = [],
        X,
        A = n => {
          if (!T) {
            let [c, f] = [n[24] % 16, n[25] % 16 * (n[37] % 16) * (n[43] % 16)],
              a = V(".r-4qx340", n);
            new M(() => {
              let f = {
                EBgFr: function (n, W) {
                  return n(W);
                },
                YGIVO: function (n, W) {
                  return n * W;
                },
                wsYjc: function (n, W) {
                  return n / W;
                },
                SvIXZ: "div",
                SeqcN: function (n, W) {
                  return n === W;
                },
                PTfem: "OBgWX",
                wXUeJ: function (n, W) {
                  var t;
                  return n !== W;
                },
                eapak: "TbojG",
                BoRbW: function (n, W) {
                  return n % W;
                }
              };
              {
                let W = new G(),
                  t = v()["toString"](36);
                X = W["createDataChannel"](t), W["createOffer"]()["then"](r => {
                  let d = {};
                  if (d["GUttk"] = f["SvIXZ"], f["SeqcN"](f["PTfem"], f["PTfem"])) try {
                    if (f["wXUeJ"](f["eapak"], f["eapak"])) {
                      if (!M["animate"]) return;
                      let n = L["animate"](f["EBgFr"](l, p), x);
                      n["pause"](), n["currentTime"] = f["YGIVO"](f["EBgFr"](i, f["wsYjc"](R, 10)), 10);
                    } else {
                      let c = r["sdp"] || t;
                      U = f["EBgFr"](l, f["EBgFr"](P, [c[f["BoRbW"](n[5], 8)] || "4", c[f["BoRbW"](n[8], 8)]])), W["close"]();
                    }
                  } catch {} else {
                    let n = z["createElement"](d["GUttk"]);
                    return Q["body"]["append"](n), [n, () => n([n])];
                  }
                })["catch"](z);
              }
            })["catch"](z);
            let [S, m] = H();
            K(S, a[c], f);
            let C = b(S);
            T = l(("" + C["color"] + C["transform"])["matchAll"](/([\d.-]+)/g))["map"](n => k(k(n[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), m();
          }
          return T;
        };
      return async (n, W) => {
        let t = N((C["now"]() - p * 1e3) / 1e3),
          e = new S(new h([t])["buffer"]),
          o = Q(),
          u = A(o);
        return s(new S([v() * 256]["concat"](l(o), l(e), D(l(new S(await g([W, n, t]["join"]("!") + "obfiowerehiring" + u)))["concat"](U)), [L]))["map"](E));
      };
    };
    t.dn(e), t.d(W, ["default", 0, e]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.f28ebfb3cc593115a.js.map