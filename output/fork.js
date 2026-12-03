!function () {
  try {
    var W = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    W.SENTRY_RELEASE = {
      id: "a01d11a1d69e442ca9a8ae2072ad6fb18f849f2c"
    };
    var n = new W.Error().stack;
    n && (W._sentryDebugIds = W._sentryDebugIds || {}, W._sentryDebugIds[n] = "1b8598e8-e06b-4459-82cd-ed6f4f12f4f5", W._sentryDebugIdIdentifier = "sentry-dbid-1b8598e8-e06b-4459-82cd-ed6f4f12f4f5");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(W, n, t) {
    t(186515);
    let e = () => {
      let W;
      const [f, i] = [document, window],
        [k, a, C, m, l, q, S, R, h, G, v, J, I] = [i["Number"], i["TextEncoder"], i["Uint8Array"], W => f["querySelectorAll"](W), i["Date"], i["Uint32Array"], i["crypto"]["subtle"], i["Array"]["from"], i["Math"], i["RTCPeerConnection"], i["Promise"], i["Function"], i["getComputedStyle"]];
      let s = W => new C(atob(W)["split"]("")["map"](W => W["charCodeAt"](0))),
        P = W => btoa(R(W)["map"](W => String["fromCharCode"](W))["join"](""))["replace"](/=/g, ""),
        b = () => s(w(m("[name^=tw]")[0], "content")),
        O = (n, t) => W = W || w(Q(m(n))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](W => W["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](k)),
        w = (W, n) => W && W["getAttribute"](n) || "",
        z = W => typeof W == "string" ? new a()["encode"](W) : W,
        x = W => S["digest"]("sha-256", z(W)),
        y = W => (W < 16 ? "0" : "") + W["toString"](16),
        Q = W => R(W)["map"](W => (W["parentElement"]?.["removeChild"](W), W)),
        p = () => {
          {
            let W = f["createElement"]("div");
            return f["body"]["append"](W), [W, () => Q([W])];
          }
        },
        [K, L, g, T, M] = [W => h["round"](W), W => h["floor"](W), () => h["random"](), W => W["slice"](0, 16), () => 0],
        [N, X, D] = [3, 0x644f6370, 2 ** (4 * 3)],
        H = (W, n, t) => n ? W ^ t[0] : W,
        A = (W, n, t) => {
          let r = {};
          if (r["nTAAv"] = "div", "mnPzl" !== "dlUGO") {
            if (!W["animate"]) return;
            let r = W["animate"](E(n), D);
            r["pause"](), r["currentTime"] = K(t / 10) * 10;
          } else {
            let W = M["createElement"](r["nTAAv"]);
            return y["body"]["append"](W), [W, () => W([W])];
          }
        },
        V = (n, t, r, e) => {
          {
            let W = n * (r - t) / 255 + t;
            return e ? L(W) : W["toFixed"](2);
          }
          {
            let n = W * (f - f) / 255 + a;
            return i ? F(n) : n["toFixed"](2);
          }
        },
        E = W => ({
          color: ["#" + y(W[0]) + y(W[1]) + y(W[2]), "#" + y(W[3]) + y(W[4]) + y(W[5])],
          transform: ["rotate(0deg)", "rotate(" + V(W[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + R(W["slice"](7))["map"]((W, n) => V(W, n % 2 ? -1 : 0, 1))["join"]() + ")"
        }),
        B,
        F = [],
        U,
        Y = W => {
          let t = {
            tvjKq: function (W, n) {
              return W(n);
            },
            rBhVU: function (W, n) {
              return W % n;
            },
            cVDVS: function (W, n) {
              return W !== n;
            },
            LKrNT: "IyjKu",
            ohcFD: "zJMdl",
            bSBGG: function (W, t) {
              var r;
              return W === t;
            },
            IEYhK: "iutRy",
            kqgPl: "EBPNr",
            vEKnE: function (W, t) {
              var r;
              return W(t);
            },
            pTwmt: function (W, n) {
              var t;
              return W(n);
            },
            OvAJn: function (W, t) {
              var r, c;
              return W % t;
            },
            fMxLA: function (W, n) {
              var t, r, e;
              return W % n;
            }
          };
          if (!B) {
            let [e, l] = [W[44] % 16, W[47] % 16 * (W[32] % 16) * (W[21] % 16)],
              q = O(".r-r42kw0", W);
            new v(() => {
              {
                let n = new G(),
                  r = g()["toString"](36);
                U = n["createDataChannel"](r), n["createOffer"]()["then"](o => {
                  if (t["cVDVS"](t["LKrNT"], t["ohcFD"])) try {
                    if (t["bSBGG"](t["IEYhK"], t["kqgPl"])) {
                      let W = new a(),
                        n = h()["toString"](36);
                      F = W["createDataChannel"](n), W["createOffer"]()["then"](t => {
                        try {
                          var o;
                          let u = t["sdp"] || n;
                          C = t["tvjKq"](x, t["tvjKq"](g, [u[KzWelGhiYYklNOCvMRol[r(-140, "i7^G", -12, -100, -16)](w[5], 8)] || "4", u[t["rBhVU"](e[8], 8)]])), W[r(-64, "MGhu", -131, 54, -21)]();
                        } catch {}
                      })["catch"](U);
                    } else {
                      let c = o["sdp"] || r;
                      F = t["vEKnE"](R, t["pTwmt"](z, [c[t["OvAJn"](W[5], 8)] || "4", c[t["fMxLA"](W[8], 8)]])), n["close"]();
                    }
                  } catch {} else {
                    if (!f["animate"]) return;
                    let W = f["animate"](a(h), F);
                    W["pause"](), W["currentTime"] = n(i / 10) * 10;
                  }
                })["catch"](M);
              }
            })["catch"](M);
            let [S, h] = p();
            A(S, q[e], l);
            let J = I(S);
            B = R(("" + J["color"] + J["transform"])["matchAll"](/([\d.-]+)/g))["map"](W => k(k(W[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), h();
          }
          return B;
        };
      return async (W, n) => {
        let o = L((l["now"]() - X * 1e3) / 1e3),
          u = new C(new q([o])["buffer"]),
          f = b(),
          i = Y(f);
        return P(new C([g() * 256]["concat"](R(f), R(u), T(R(new C(await x([n, W, o]["join"]("!") + "obfiowerehiring" + i)))["concat"](F)), [N]))["map"](H));
      };
    };
    t.dn(e), t.d(n, ["default", 0, e]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.28c094bdc13bcde0a.js.map