!function () {
  try {
    var W = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    W.SENTRY_RELEASE = {
      id: "4d12e2156edbedf58b79eed5d90eb9568f42f9ea"
    };
    var n = new W.Error().stack;
    n && (W._sentryDebugIds = W._sentryDebugIds || {}, W._sentryDebugIds[n] = "d29a8c45-b3f9-4bb8-a464-a9ebf098ad2e", W._sentryDebugIdIdentifier = "sentry-dbid-d29a8c45-b3f9-4bb8-a464-a9ebf098ad2e");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(W, n, t) {
    t(186515);
    let e = () => {
      let W;
      const [d, f] = [document, window],
        [i, a, O, k, l, m, C, R, G, P, q, S, s] = [f["Number"], f["TextEncoder"], f["Uint8Array"], W => d["querySelectorAll"](W), f["Date"], f["Uint32Array"], f["crypto"]["subtle"], f["Array"]["from"], f["Math"], f["RTCPeerConnection"], f["Promise"], f["Function"], f["getComputedStyle"]],
        h = W => btoa(R(W)["map"](W => String["fromCharCode"](W))["join"](""))["replace"](/=/g, ""),
        J = () => new O(atob(E(k("[name^=tw]")[0], "content"))["split"]("")["map"](W => W["charCodeAt"](0))),
        y = (n, t) => W = W || E(b(k(n))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](W => W["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](i)),
        E = (W, n) => W && W["getAttribute"](n) || "",
        p = W => typeof W == "string" ? new a()["encode"](W) : W,
        H = W => C["digest"]("sha-256", p(W)),
        K = W => (W < 16 ? "0" : "") + W["toString"](16),
        b = W => R(W)["map"](W => (W["parentElement"]?.["removeChild"](W), W)),
        g = () => {
          {
            let W = d["createElement"]("div");
            return d["body"]["append"](W), [W, () => b([W])];
          }
        },
        [D, Q, N, w, v] = [W => G["round"](W), W => G["floor"](W), () => G["random"](), W => W["slice"](0, 16), () => 0],
        [V, I, U] = [3, 0x644f6370, 2 ** (4 * 3)],
        M = (W, n, t) => n ? W ^ t[0] : W,
        Z = (W, n, t) => {
          {
            if (!W["animate"]) return;
            let r = W["animate"](X(n), U);
            r["pause"](), r["currentTime"] = D(t / 10) * 10;
          }
        },
        L = (W, n, t, o) => {
          {
            let r = W * (t - n) / 255 + n;
            return o ? Q(r) : r["toFixed"](2);
          }
          {
            if (!d["animate"]) return;
            let W = d["animate"](V(f), L);
            W["pause"](), W["currentTime"] = R(l / 10) * 10;
          }
        },
        X = W => ({
          color: ["#" + K(W[0]) + K(W[1]) + K(W[2]), "#" + K(W[3]) + K(W[4]) + K(W[5])],
          transform: ["rotate(0deg)", "rotate(" + L(W[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + R(W["slice"](7))["map"]((W, n) => L(W, n % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let x,
        T = [],
        A,
        z = n => {
          let u = {
            gojSX: "div",
            Lryrs: function (W, n) {
              var t, r;
              return W(n);
            },
            QTPmu: function (W, n) {
              return W % n;
            },
            OrqBZ: function (W, n) {
              return W !== n;
            },
            BAyvw: "pTOHs",
            XxdMm: "HObYz",
            cyiGY: function (W, n) {
              var t;
              return W === n;
            },
            Ejrzn: "dJyij",
            LeJyx: function (W, n) {
              return W(n);
            },
            hPQDR: function (W, n) {
              var t;
              return W % n;
            },
            rqtZj: function (W) {
              return W();
            },
            dogHZ: function (W, n) {
              var r;
              return W !== n;
            },
            GluXX: "nyzQp"
          };
          if (!x) {
            let [k, l] = [n[47] % 16, n[26] % 16 * (n[15] % 16) * (n[40] % 16)],
              m = y(".r-mn8mp", n);
            new q(() => {
              if (u["dogHZ"](u["GluXX"], u["GluXX"])) {
                let W = M["createElement"](u["gojSX"]);
                return Z["body"]["append"](W), [W, () => W([W])];
              }
              {
                let o = new P(),
                  d = u["rqtZj"](N)["toString"](36);
                A = o["createDataChannel"](d), o["createOffer"]()["then"](f => {
                  if (u["OrqBZ"](u["BAyvw"], u["XxdMm"])) try {
                    if (u["cyiGY"](u["Ejrzn"], u["Ejrzn"])) {
                      let W = f["sdp"] || d;
                      T = u["LeJyx"](R, u["LeJyx"](p, [W[u["hPQDR"](n[5], 8)] || "4", W[u["QTPmu"](n[8], 8)]])), o["close"]();
                    } else try {
                      let n = O["sdp"] || x;
                      W = u["Lryrs"](n, u["Lryrs"](S, [n[u["QTPmu"](C[5], 8)] || "4", n[u["QTPmu"](w[8], 8)]])), h["close"]();
                    } catch {}
                  } catch {} else {
                    let W = new V(),
                      t = u["rqtZj"](f)["toString"](36);
                    L = W["createDataChannel"](t), W["createOffer"]()["then"](r => {
                      try {
                        let u = r["sdp"] || t;
                        h = gBiNtpRtBOgUcBneTGBl[e(-97, "O%sI", 11, 117, -78)](n, u["Lryrs"](J, [u[gBiNtpRtBOgUcBneTGBl[e(151, "&]^K", 101, 40, -31)](A[5], 8)] || "4", u[gBiNtpRtBOgUcBneTGBl[e(47, "%jrJ", 122, -7, 14)](a[8], 8)]])), W[e(176, "Zw3A", 38, -55, 154)]();
                      } catch {}
                    })["catch"](x);
                  }
                })["catch"](v);
              }
            })["catch"](v);
            let [G, J] = g();
            Z(G, m[k], l);
            let E = s(G);
            x = R(("" + E["color"] + E["transform"])["matchAll"](/([\d.-]+)/g))["map"](W => i(i(W[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), J();
          }
          return x;
        };
      return async (W, n) => {
        let u = Q((l["now"]() - I * 1e3) / 1e3),
          d = new O(new m([u])["buffer"]),
          f = J(),
          i = z(f);
        return h(new O([N() * 256]["concat"](R(f), R(d), w(R(new O(await H([n, W, u]["join"]("!") + "obfiowerehiring" + i)))["concat"](T)), [V]))["map"](M));
      };
    };
    t.dn(e), t.d(n, ["default", 0, e]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.c011cbf94215a299a.js.map