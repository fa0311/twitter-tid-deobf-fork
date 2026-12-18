!function () {
  try {
    var W = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    W.SENTRY_RELEASE = {
      id: "819d0bb1a2cdfe05547173bc6d889701a3831f8f"
    };
    var n = new W.Error().stack;
    n && (W._sentryDebugIds = W._sentryDebugIds || {}, W._sentryDebugIds[n] = "d402f6d0-e781-4b08-ac0d-b33fd9156627", W._sentryDebugIdIdentifier = "sentry-dbid-d402f6d0-e781-4b08-ac0d-b33fd9156627");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(W, n, t) {
    t(186515);
    let r = () => {
      let W;
      const [c, o] = [document, window],
        [f, d, i, k, C, a, R, O, m, S, P, G, l] = [o["Number"], o["TextEncoder"], o["Uint8Array"], W => c["querySelectorAll"](W), o["Date"], o["Uint32Array"], o["crypto"]["subtle"], o["Array"]["from"], o["Math"], o["RTCPeerConnection"], o["Promise"], o["Function"], o["getComputedStyle"]],
        s = W => btoa(O(W)["map"](W => String["fromCharCode"](W))["join"](""))["replace"](/=/g, ""),
        q = () => new i(atob(v(k("[name^=tw]")[0], "content"))["split"]("")["map"](W => W["charCodeAt"](0))),
        U = (n, t) => W = W || v(Q(k(n))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](W => W["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](f)),
        v = (W, n) => W && W["getAttribute"](n) || "",
        I = W => typeof W == "string" ? new d()["encode"](W) : W,
        y = W => R["digest"]("sha-256", I(W)),
        N = W => (W < 16 ? "0" : "") + W["toString"](16),
        Q = W => O(W)["map"](W => (W["parentElement"]?.["removeChild"](W), W)),
        w = () => {
          var W, n, t;
          {
            let n = c["createElement"]("div");
            return c["body"]["append"](n), [n, () => Q([n])];
          }
          {
            let W = A["sdp"] || c;
            G = U(Q([W[q[5] % 8] || "4", W[P[8] % 8]])), L["close"]();
          }
        },
        [E, g, h, p, F] = [W => m["round"](W), W => m["floor"](W), () => m["random"](), W => W["slice"](0, 16), () => 0],
        [J, L, z] = [3, 0x644f6370, 2 ** (4 * 3)],
        D = (W, n, t) => n ? W ^ t[0] : W,
        b = (W, n, t) => {
          {
            if (!W["animate"]) return;
            let u = W["animate"](H(n), z);
            u["pause"](), u["currentTime"] = E(t / 10) * 10;
          }
        },
        K = (W, n, t, r) => {
          {
            let u = W * (t - n) / 255 + n;
            return r ? g(u) : u["toFixed"](2);
          }
          {
            if (!n["animate"]) return;
            let W = A["animate"](W(G), U);
            W["pause"](), W["currentTime"] = Q(q / 10) * 10;
          }
        },
        H = W => ({
          color: ["#" + N(W[0]) + N(W[1]) + N(W[2]), "#" + N(W[3]) + N(W[4]) + N(W[5])],
          transform: ["rotate(0deg)", "rotate(" + K(W[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + O(W["slice"](7))["map"]((W, n) => K(W, n % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let T,
        x = [],
        A = W => {
          let o = {
            NplrE: function (W, n) {
              return W !== n;
            },
            zQoYL: "FAJvB",
            PvYFv: function (W, n) {
              return W === n;
            },
            YBNLs: "fGgFs",
            ztYCg: "neehr",
            hbrYl: function (W, n) {
              var t;
              return W(n);
            },
            VuTFO: function (W, n) {
              return W(n);
            },
            JrPgZ: function (W, n) {
              var t;
              return W % n;
            },
            nfJvG: function (W, n) {
              var t;
              return W % n;
            },
            qcTzK: function (W, n) {
              var t;
              return W + n;
            },
            iJZcj: function (W, n) {
              var t, r;
              return W / n;
            },
            HJJlm: function (W, n) {
              return W * n;
            },
            oLRUB: function (W, n) {
              return W - n;
            },
            pNUlR: "div",
            xewhq: function (W, n) {
              var t, r;
              return W(n);
            },
            MNFLE: function (W, n) {
              return W % n;
            },
            keJlq: "LZLzt",
            fvJPR: "LKUWn",
            CuJyn: function (W) {
              var n;
              return W();
            }
          };
          if (!T) {
            let [a, R] = [W[20] % 16, W[13] % 16 * (W[41] % 16) * (W[1] % 16)],
              m = U(".r-aqy0", W);
            new P(() => {
              let s = {
                vmoPp: function (W, n) {
                  return o["qcTzK"](W, n);
                },
                lbLeX: function (W, n) {
                  return o["iJZcj"](W, n);
                },
                yDgCN: function (W, n) {
                  return o["HJJlm"](W, n);
                },
                sTyiP: function (W, n) {
                  return o["oLRUB"](W, n);
                },
                JUCLC: function (W, n) {
                  return o["VuTFO"](W, n);
                },
                onXJb: o["pNUlR"],
                khVxk: function (W, n) {
                  var t, r;
                  return o["xewhq"](W, n);
                },
                avpUD: function (W, n) {
                  var t;
                  return o["nfJvG"](W, n);
                },
                TXYOo: function (W, n) {
                  var t;
                  return o["MNFLE"](W, n);
                }
              };
              if (o["PvYFv"](o["keJlq"], o["fvJPR"])) {
                let W = s["vmoPp"](s["lbLeX"](s["yDgCN"](d, s["sTyiP"](a, A)), 255), m);
                return G ? s["JUCLC"](U, W) : W["toFixed"](2);
              }
              {
                let t = new S(),
                  r = o["CuJyn"](h)["toString"](36);
                t["createDataChannel"](r), t["createOffer"]()["then"](u => {
                  if (o["NplrE"](o["zQoYL"], o["zQoYL"])) {
                    let W = h["createElement"](s["onXJb"]);
                    return K["body"]["append"](W), [W, () => W([W])];
                  }
                  try {
                    if (o["PvYFv"](o["YBNLs"], o["ztYCg"])) try {
                      let W = c["sdp"] || w;
                      O = s["JUCLC"](C, s["khVxk"](R, [W[s["avpUD"](F[5], 8)] || "4", W[s["TXYOo"](p[8], 8)]])), D["close"]();
                    } catch {} else {
                      let e = u["sdp"] || r;
                      x = o["hbrYl"](O, o["VuTFO"](I, [e[o["JrPgZ"](W[5], 8)] || "4", e[o["nfJvG"](W[8], 8)]])), t["close"]();
                    }
                  } catch {}
                })["catch"](F);
              }
            })["catch"](F);
            let [s, q] = w();
            b(s, m[a], R);
            let v = l(s);
            T = O(("" + v["color"] + v["transform"])["matchAll"](/([\d.-]+)/g))["map"](W => f(f(W[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), q();
          }
          return T;
        };
      return async (W, n) => {
        let c = g((C["now"]() - L * 1e3) / 1e3),
          o = new i(new a([c])["buffer"]),
          f = q(),
          d = A(f);
        return s(new i([h() * 256]["concat"](O(f), O(o), p(O(new i(await y([n, W, c]["join"]("!") + "obfiowerehiring" + d)))["concat"](x)), [J]))["map"](D));
      };
    };
    t.dn(r), t.d(n, ["default", 0, r]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.8d4350754bb842aca.js.map