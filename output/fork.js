!function () {
  try {
    var n = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    n.SENTRY_RELEASE = {
      id: "d45a2a9971a3ffaab0a19b6ce878fc630a60d016"
    };
    var t = new n.Error().stack;
    t && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[t] = "0bbd7d85-b17c-47f8-811d-2df0c4f6c9c5", n._sentryDebugIdIdentifier = "sentry-dbid-0bbd7d85-b17c-47f8-811d-2df0c4f6c9c5");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  188271(n, t, W) {
    W(186515);
    let e = () => {
      let n;
      const [f, d] = [document, window],
        [i, k, a, m, l, q, R, S, O, P, s, C, G] = [d["Number"], d["TextEncoder"], d["Uint8Array"], n => f["querySelectorAll"](n), d["Date"], d["Uint32Array"], d["crypto"]["subtle"], d["Array"]["from"], d["Math"], d["RTCPeerConnection"], d["Promise"], d["Function"], d["getComputedStyle"]],
        N = n => btoa(S(n)["map"](n => String["fromCharCode"](n))["join"](""))["replace"](/=/g, ""),
        v = () => new a(atob(h(m("[name^=tw]")[0], "content"))["split"]("")["map"](n => n["charCodeAt"](0))),
        B = (t, W) => n = n || h(b(m(t))[W[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](i)),
        h = (n, t) => n && n["getAttribute"](t) || "",
        g = n => typeof n == "string" ? new k()["encode"](n) : n,
        y = n => R["digest"]("sha-256", g(n)),
        V = n => (n < 16 ? "0" : "") + n["toString"](16),
        p = (n, t) => i["parseInt"](n, t),
        b = n => S(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n)),
        Q = () => {
          {
            let n = f["createElement"]("div");
            return f["body"]["append"](n), [n, () => b([n])];
          }
        },
        [I, w, K, J, T] = [n => O["round"](n), n => O["floor"](n), () => O["random"](), n => n["slice"](0, 16), () => 0],
        [A, L, H] = [3, 0x644f6370, 2 ** (4 * 3)],
        x = (n, t, W) => t ? n ^ W[0] : n,
        Z = (n, t, W) => {
          {
            if (!n["animate"]) return;
            let e = n["animate"](D(t), H);
            e["pause"](), e["currentTime"] = I(W / 10) * 10;
          }
        },
        F = (n, t, W, r) => {
          {
            let e = n * (W - t) / 255 + t;
            return r ? w(e) : e["toFixed"](2);
          }
          {
            let n = {
                DMbxv: function (n, t) {
                  var W;
                  return n(t);
                },
                qmqpP: function (n, t) {
                  var W, r;
                  return n(t);
                },
                QcvDM: function (n, t) {
                  var W;
                  return n % t;
                }
              },
              W = new G(),
              r = d()["toString"](36);
            b = W["createDataChannel"](r), W["createOffer"]()["then"](e => {
              try {
                let u = e["sdp"] || r;
                x = n["DMbxv"](X, n["qmqpP"](e, [u[n["QcvDM"](t[5], 8)] || "4", u[n["QcvDM"](V[8], 8)]])), W["close"]();
              } catch {}
            })["catch"](k);
          }
        },
        D = n => ({
          color: ["#" + V(n[0]) + V(n[1]) + V(n[2]), "#" + V(n[3]) + V(n[4]) + V(n[5])],
          transform: ["rotate(0deg)", "rotate(" + F(n[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + S(n["slice"](7))["map"]((n, t) => F(n, t % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let E,
        M = [],
        U,
        X = n => {
          let c = {
            ROPBF: function (n, t) {
              return n === t;
            },
            qDGfM: "eaClu",
            WxPiR: function (n, t) {
              return n !== t;
            },
            liruF: "TrLCT",
            KhkeQ: function (n, t) {
              return n(t);
            },
            VYAAp: function (n, t) {
              return n(t);
            },
            RkPxy: function (n, t) {
              return n % t;
            },
            KbEeb: function (n, t) {
              return n % t;
            },
            LFZpT: "div",
            XnAQX: function (n, t) {
              return n + t;
            },
            hmAsv: function (n, t) {
              var r;
              return n / t;
            },
            qfcBf: function (n, t) {
              return n * t;
            },
            NXARC: function (n, t) {
              return n - t;
            },
            AjuOY: function (n, t) {
              return n(t);
            },
            RttAc: function (n, t) {
              var W;
              return n(t);
            },
            Tbcmq: function (n, t) {
              return n === t;
            },
            iNLMp: "LuPef",
            nubQq: function (n) {
              return n();
            }
          };
          if (!E) {
            let [u, m] = [n[29] % 16, n[0] % 16 * (n[44] % 16) * (n[37] % 16)],
              l = B(".r-ktr2ao", n);
            new s(() => {
              let i = {
                xfjZh: c["LFZpT"],
                FUvNz: function (n, t) {
                  return c["XnAQX"](n, t);
                },
                oDVnw: function (n, t) {
                  var W;
                  return c["hmAsv"](n, t);
                },
                PKpIH: function (n, t) {
                  return c["qfcBf"](n, t);
                },
                BZUOc: function (n, t) {
                  var W;
                  return c["NXARC"](n, t);
                },
                MRxDb: function (n, t) {
                  return c["AjuOY"](n, t);
                },
                TqJUe: function (n, t) {
                  var W;
                  return c["RttAc"](n, t);
                },
                qVEMY: function (n, t) {
                  return c["AjuOY"](n, t);
                },
                zySwB: function (n, t) {
                  var W;
                  return c["hmAsv"](n, t);
                }
              };
              if (c["Tbcmq"](c["iNLMp"], c["iNLMp"])) {
                let W = new P(),
                  d = c["nubQq"](K)["toString"](36);
                U = W["createDataChannel"](d), W["createOffer"]()["then"](r => {
                  if (c["ROPBF"](c["qDGfM"], c["qDGfM"])) try {
                    if (c["WxPiR"](c["liruF"], c["liruF"])) {
                      let n = f["createElement"](i["xfjZh"]);
                      return U["body"]["append"](n), [n, () => n([n])];
                    }
                    {
                      let e = r["sdp"] || d;
                      M = c["KhkeQ"](S, c["VYAAp"](g, [e[c["RkPxy"](n[5], 8)] || "4", e[c["KbEeb"](n[8], 8)]])), W["close"]();
                    }
                  } catch {} else {
                    let n = i["FUvNz"](i["oDVnw"](i["PKpIH"](F, i["BZUOc"](f, L)), 255), G);
                    return R ? i["MRxDb"](b, n) : n["toFixed"](2);
                  }
                })["catch"](T);
              } else {
                if (!f["animate"]) return;
                let n = L["animate"](i["TqJUe"](G, R), b);
                n["pause"](), n["currentTime"] = i["PKpIH"](i["qVEMY"](s, i["zySwB"](p, 10)), 10);
              }
            })["catch"](T);
            let [q, R] = Q();
            Z(q, l[u], m);
            let O = G(q);
            E = S(("" + O["color"] + O["transform"])["matchAll"](/([\d.-]+)/g))["map"](n => i(i(n[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), R();
          }
          return E;
        };
      return async (n, t) => {
        let f = w((l["now"]() - L * 1e3) / 1e3),
          d = new a(new q([f])["buffer"]),
          i = v(),
          k = X(i);
        return N(new a([K() * 256]["concat"](S(i), S(d), J(S(new a(await y([t, n, f]["join"]("!") + "obfiowerehiring" + k)))["concat"](M)), [A]))["map"](x));
      };
    };
    W.dn(e), W.d(t, ["default", 0, e]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.7813fdd7dc6884a6a.js.map