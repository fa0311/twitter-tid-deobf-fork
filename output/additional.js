!function () {
  try {
    var n = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    n.SENTRY_RELEASE = {
      id: "26d68aad667ed81fcaddf120f635aa8e81396a2b"
    };
    var W = new n.Error().stack;
    W && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[W] = "317f4a42-cfb4-4843-8f53-1b28309f12c9", n._sentryDebugIdIdentifier = "sentry-dbid-317f4a42-cfb4-4843-8f53-1b28309f12c9");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  188271(n, W, t) {
    t(186515);
    let r = () => {
      let n;
      const [i, f] = [document, window],
        [k, a, R, S, P, l, m, C, G, q, O, s, Q] = [f["Number"], f["TextEncoder"], f["Uint8Array"], n => i["querySelectorAll"](n), f["Date"], f["Uint32Array"], f["crypto"]["subtle"], f["Array"]["from"], f["Math"], f["RTCPeerConnection"], f["Promise"], f["Function"], f["getComputedStyle"]];
      let h = n => btoa(C(n)["map"](n => String["fromCharCode"](n))["join"](""))["replace"](/=/g, ""),
        N = () => new R(atob(K(S("[name^=tw]")[0], "content"))["split"]("")["map"](n => n["charCodeAt"](0))),
        y = (W, t) => n = n || K(b(S(W))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](k)),
        K = (n, W) => n && n["getAttribute"](W) || "",
        g = n => typeof n == "string" ? new a()["encode"](n) : n,
        I = n => m["digest"]("sha-256", g(n)),
        T = n => (n < 16 ? "0" : "") + n["toString"](16),
        b = n => C(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n)),
        D = () => {
          {
            let W = i["createElement"]("div");
            return i["body"]["append"](W), [W, () => b([W])];
          }
          {
            let c = h["sdp"] || w;
            k = f(i([c[q[5] % 8] || "4", c[a[8] % 8]])), D["close"]();
          }
        },
        [H, V, F, v, L] = [n => G["round"](n), n => G["floor"](n), () => G["random"](), n => n["slice"](0, 16), () => 0],
        [p, J, M] = [3, 0x644f6370, 2 ** (4 * 3)],
        E = (n, W, t) => W ? n ^ t[0] : n,
        w = (n, W, t) => {
          {
            if (!n["animate"]) return;
            let c = n["animate"](x(W), M);
            c["pause"](), c["currentTime"] = H(t / 10) * 10;
          }
        },
        A = (W, t, r, e) => {
          {
            let n = W * (r - t) / 255 + t;
            return e ? V(n) : n["toFixed"](2);
          }
        },
        x = n => ({
          color: ["#" + T(n[0]) + T(n[1]) + T(n[2]), "#" + T(n[3]) + T(n[4]) + T(n[5])],
          transform: ["rotate(0deg)", "rotate(" + A(n[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + C(n["slice"](7))["map"]((n, W) => A(n, W % 2 ? -1 : 0, 1))["join"]() + ")"
        }),
        Z,
        B = [],
        j = n => {
          let W = {
            AzulQ: function (n, W) {
              return n + W;
            },
            ZkjnF: function (n, W) {
              return n / W;
            },
            IQiao: function (n, W) {
              return n * W;
            },
            pdQlN: function (n, W) {
              return n - W;
            },
            ODCiF: function (n, W) {
              return n(W);
            },
            rkEsp: "div",
            pOhug: function (n, W) {
              return n % W;
            },
            eUCVU: function (n, W) {
              var t;
              return n !== W;
            },
            mFByk: "wIpWA",
            xYFrx: "hLTyR",
            UMJiB: function (n, W) {
              var t, r;
              return n === W;
            },
            uBQwN: "PXKrr",
            jyPMe: function (n, W) {
              var t;
              return n(W);
            },
            SoKmD: function (n, W) {
              var t;
              return n % W;
            },
            HcyCG: function (n, W) {
              var t;
              return n % W;
            },
            cgPLz: function (n) {
              return n();
            },
            PjTIM: function (n, W) {
              return n === W;
            },
            ORZvK: "enzRe",
            furda: "LOkCp",
            FootP: function (n) {
              return n();
            }
          };
          if (!Z) {
            const [R, P] = [n[33] % 16, n[18] % 16 * (n[3] % 16) * (n[8] % 16)],
              l = y(".r-1icjq4", n);
            new O(() => {
              if (W["PjTIM"](W["ORZvK"], W["furda"])) {
                let n = W["AzulQ"](W["ZkjnF"](W["IQiao"](m, W["pdQlN"](f, h)), 255), w);
                return P ? W["ODCiF"](f, n) : n["toFixed"](2);
              }
              {
                let c = new q(),
                  o = W["FootP"](F)["toString"](36);
                c["createDataChannel"](o), c["createOffer"]()["then"](d => {
                  let O = {
                    QbtsA: W["rkEsp"],
                    MYQaU: function (n, t) {
                      var c;
                      return W["ODCiF"](n, t);
                    },
                    EIWEV: function (n, t) {
                      var c, r;
                      return W["pOhug"](n, t);
                    }
                  };
                  if (W["eUCVU"](W["mFByk"], W["xYFrx"])) try {
                    if (W["UMJiB"](W["uBQwN"], W["uBQwN"])) {
                      let t = d["sdp"] || o;
                      B = W["jyPMe"](C, W["jyPMe"](g, [t[W["SoKmD"](n[5], 8)] || "4", t[W["HcyCG"](n[8], 8)]])), c["close"]();
                    } else {
                      let n = n["createElement"](O["QbtsA"]);
                      return a["body"]["append"](n), [n, () => n([n])];
                    }
                  } catch {} else {
                    let n = new w(),
                      W = W["cgPLz"](P)["toString"](36);
                    f = n["createDataChannel"](W), n["createOffer"]()["then"](t => {
                      try {
                        var e;
                        let u = t[r(501, 507, 523, 577, "3u5X")] || W;
                        R = O[r(378, 438, 301, 459, "EC(T")](S, O["MYQaU"](N, [u[O[r(528, 555, 482, 635, "ON81")](F[5], 8)] || "4", u[O["EIWEV"](J[8], 8)]])), n["close"]();
                      } catch {}
                    })["catch"](s);
                  }
                })["catch"](L);
              }
            })["catch"](L);
            let [G, K] = D();
            w(G, l[R], P);
            let I = Q(G);
            Z = C(("" + I["color"] + I["transform"])["matchAll"](/([\d.-]+)/g))["map"](n => k(k(n[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), K();
          }
          return Z;
        };
      return async (n, W) => {
        let u = V((P["now"]() - J * 1e3) / 1e3),
          o = new R(new l([u])[e(853, 1106, 1083, 1e3, "l5Wn") + "r"]),
          i = N(),
          f = j(i);
        return h(new R([F() * 256]["concat"](C(i), C(o), v(C(new R(await I([W, n, u]["join"]("!") + "obfiowerehiring" + f)))["concat"](B)), [p]))["map"](E));
      };
    };
    t.dn(r), t.d(W, ["default", 0, r]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.d834be152b590de6a.js.map