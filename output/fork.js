!function () {
  try {
    var W = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    W.SENTRY_RELEASE = {
      id: "27817f1cd8a21b6a7546caaf1bbb495e7c9c588f"
    };
    var n = new W.Error().stack;
    n && (W._sentryDebugIds = W._sentryDebugIds || {}, W._sentryDebugIds[n] = "a9f7fc67-8b4c-42a5-9d55-6f685c0107a5", W._sentryDebugIdIdentifier = "sentry-dbid-a9f7fc67-8b4c-42a5-9d55-6f685c0107a5");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(W, n, t) {
    t(186515);
    let r = () => {
      let W,
        [d, f] = [document, window],
        [i, k, O, l, R, S, m, C, a, s, h, L, P] = [f["Number"], f["TextEncoder"], f["Uint8Array"], W => d["querySelectorAll"](W), f["Date"], f["Uint32Array"], f["crypto"]["subtle"], f["Array"]["from"], f["Math"], f["RTCPeerConnection"], f["Promise"], f["Function"], f["getComputedStyle"]];
      const Q = W => new O(atob(W)["split"]("")["map"](W => W["charCodeAt"](0))),
        G = W => btoa(C(W)["map"](W => String["fromCharCode"](W))["join"](""))["replace"](/=/g, ""),
        M = () => Q(g(l("[name^=tw]")[0], "content")),
        p = (n, t) => W = W || g(q(l(n))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](W => W["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](i)),
        g = (W, n) => W && W["getAttribute"](n) || "",
        K = W => typeof W == "string" ? new k()["encode"](W) : W,
        b = W => m["digest"]("sha-256", K(W)),
        y = W => (W < 16 ? "0" : "") + W["toString"](16),
        q = W => C(W)["map"](W => (W["parentElement"]?.["removeChild"](W), W)),
        J = () => {
          {
            let c = d["createElement"]("div");
            return d["body"]["append"](c), [c, () => q([c])];
          }
        },
        [N, w, x, Z, j] = [W => a["round"](W), W => a["floor"](W), () => a["random"](), W => W["slice"](0, 16), () => 0],
        [T, U, D] = [3, 0x644f6370, 2 ** (4 * 3)],
        I = (W, n, t) => n ? W ^ t[0] : W,
        V = (W, n, t) => {
          {
            if (!W["animate"]) return;
            let d = W["animate"](F(n), D);
            d["pause"](), d["currentTime"] = N(t / 10) * 10;
          }
        },
        H = (W, n, e, o) => {
          {
            let d = W * (e - n) / 255 + n;
            return o ? w(d) : d["toFixed"](2);
          }
        },
        F = W => ({
          color: ["#" + y(W[0]) + y(W[1]) + y(W[2]), "#" + y(W[3]) + y(W[4]) + y(W[5])],
          transform: ["rotate(0deg)", "rotate(" + H(W[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + C(W["slice"](7))["map"]((W, n) => H(W, n % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let v,
        B = [],
        A = W => {
          if (!v) {
            const [r, e] = [W[13] % 16, W[44] % 16 * (W[13] % 16) * (W[33] % 16)],
              o = p(".r-441itc", W);
            new h(() => {
              let f = {
                xUqDZ: function (W, n) {
                  return W + n;
                },
                JbKeu: function (W, n) {
                  return W / n;
                },
                vWxSR: function (W, n) {
                  return W * n;
                },
                AoXad: function (W, n) {
                  return W - n;
                },
                YUaUE: function (W, n) {
                  return W(n);
                },
                tLUwn: function (W, n) {
                  return W % n;
                },
                CJpcE: function (W, n) {
                  return W(n);
                },
                kfCvz: function (W, n) {
                  return W * n;
                },
                JfXnX: function (W, n) {
                  return W / n;
                },
                RfyVA: function (W, n) {
                  return W === n;
                },
                HfrsH: "DvXib",
                MHqxB: function (W, n) {
                  return W === n;
                },
                LIiPZ: "cheKB",
                WgLYb: "HoIUi",
                pJkpd: function (W, n) {
                  var t;
                  return W(n);
                },
                rTFCN: function (W, n) {
                  return W % n;
                }
              };
              {
                let t = new s(),
                  c = x()["toString"](36);
                t["createDataChannel"](c), t["createOffer"]()["then"](r => {
                  if (f["RfyVA"](f["HfrsH"], f["HfrsH"])) try {
                    if (f["MHqxB"](f["LIiPZ"], f["WgLYb"])) try {
                      let W = Q["sdp"] || q;
                      e = f["YUaUE"](O, f["YUaUE"](K, [W[f["tLUwn"](i[5], 8)] || "4", W[f["tLUwn"](o[8], 8)]])), W["close"]();
                    } catch {} else {
                      let n = r["sdp"] || c;
                      B = f["pJkpd"](C, f["YUaUE"](K, [n[f["rTFCN"](W[5], 8)] || "4", n[f["tLUwn"](W[8], 8)]])), t["close"]();
                    }
                  } catch {} else {
                    if (!J["animate"]) return;
                    let W = j["animate"](f["CJpcE"](r, B), b);
                    W["pause"](), W["currentTime"] = f["kfCvz"](f["CJpcE"](k, f["JfXnX"](A, 10)), 10);
                  }
                })["catch"](j);
              }
            })["catch"](j);
            let [f, l] = J();
            V(f, o[r], e);
            let R = P(f);
            v = C(("" + R["color"] + R["transform"])["matchAll"](/([\d.-]+)/g))["map"](W => i(i(W[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), l();
          }
          return v;
        };
      return async (W, n) => {
        let t = w((R["now"]() - U * 1e3) / 1e3),
          r = new O(new S([t])["buffer"]),
          e = M(),
          o = A(e);
        return G(new O([x() * 256]["concat"](C(e), C(r), Z(C(new O(await b([n, W, t]["join"]("!") + "obfiowerehiring" + o)))["concat"](B)), [T]))["map"](I));
      };
    };
    t.dn(r), t.d(n, ["default", 0, r]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.98f3af91d4ea4021a.js.map