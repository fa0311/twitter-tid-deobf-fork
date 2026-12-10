!function () {
  try {
    var W = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    W.SENTRY_RELEASE = {
      id: "50ab3329f9c4e819a9bb844b7dd364df799b8548"
    };
    var n = new W.Error().stack;
    n && (W._sentryDebugIds = W._sentryDebugIds || {}, W._sentryDebugIds[n] = "d43522a1-f4dc-4c62-97ae-4fa2270b3aa3", W._sentryDebugIdIdentifier = "sentry-dbid-d43522a1-f4dc-4c62-97ae-4fa2270b3aa3");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  188271(W, n, t) {
    t(186515);
    let o = () => {
      let W;
      const [o, u] = [document, window],
        [e, f, i, d, k, a, S, C, O, l, m, G, V] = [u["Number"], u["TextEncoder"], u["Uint8Array"], W => o["querySelectorAll"](W), u["Date"], u["Uint32Array"], u["crypto"]["subtle"], u["Array"]["from"], u["Math"], u["RTCPeerConnection"], u["Promise"], u["Function"], u["getComputedStyle"]],
        R = W => new i(atob(W)["split"]("")["map"](W => W["charCodeAt"](0))),
        Q = W => btoa(C(W)["map"](W => String["fromCharCode"](W))["join"](""))["replace"](/=/g, ""),
        N = () => R(p(d("[name^=tw]")[0], "content")),
        T = (n, t) => W = W || p(h(d(n))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](W => W["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](e)),
        p = (W, n) => W && W["getAttribute"](n) || "",
        s = W => typeof W == "string" ? new f()["encode"](W) : W,
        P = W => S["digest"]("sha-256", s(W)),
        I = W => (W < 16 ? "0" : "") + W["toString"](16),
        h = W => C(W)["map"](W => (W["parentElement"]?.["removeChild"](W), W)),
        q = () => {
          {
            let n = o["createElement"]("div");
            return o["body"]["append"](n), [n, () => h([n])];
          }
        },
        [K, g, J, b, v] = [W => O["round"](W), W => O["floor"](W), () => O["random"](), W => W["slice"](0, 16), () => 0],
        [y, H, A] = [3, 0x644f6370, 2 ** (4 * 3)],
        z = (W, n, t) => n ? W ^ t[0] : W,
        w = (o, u, e) => {
          {
            if (!o["animate"]) return;
            let W = o["animate"](E(u), A);
            W["pause"](), W["currentTime"] = K(e / 10) * 10;
          }
        },
        F = (W, n, t, o) => {
          {
            let u = W * (t - n) / 255 + n;
            return o ? g(u) : u["toFixed"](2);
          }
        },
        E = W => ({
          color: ["#" + I(W[0]) + I(W[1]) + I(W[2]), "#" + I(W[3]) + I(W[4]) + I(W[5])],
          transform: ["rotate(0deg)", "rotate(" + F(W[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + C(W["slice"](7))["map"]((W, n) => F(W, n % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let D,
        L = [],
        B = W => {
          let u = {
            EcyXA: function (W, n) {
              return W !== n;
            },
            lOfmM: "SVWDf",
            qYqcu: "CTkEW",
            xTKet: "Udnpc",
            dOnCr: function (W, n) {
              return W(n);
            },
            yqIpG: function (W, t) {
              return W(t);
            },
            tODMG: function (W, t) {
              var r, o;
              return W % t;
            },
            VvaOI: function (W, t) {
              return W % t;
            },
            SNWrV: function (W, n) {
              var t, r;
              return W % n;
            },
            oHfRy: "div",
            gbGYu: function (W, n) {
              var r;
              return W * n;
            },
            SFPMV: function (W, n) {
              return W / n;
            },
            kYaKl: function (W, n) {
              var r;
              return W !== n;
            },
            neGsj: "ZDbpa",
            zPzYj: function (W) {
              var n;
              return W();
            }
          };
          if (!D) {
            let [a, S] = [W[41] % 16, W[19] % 16 * (W[44] % 16) * (W[17] % 16)],
              O = T(".r-3tkyq", W);
            new m(() => {
              let d = {
                IFdgI: function (W, n) {
                  return u["yqIpG"](W, n);
                },
                eFqFQ: function (W, n) {
                  return u["dOnCr"](W, n);
                },
                UYwuO: function (W, n) {
                  return u["SNWrV"](W, n);
                },
                pIWTY: u["oHfRy"],
                Ishxv: function (W, n) {
                  return u["gbGYu"](W, n);
                },
                rwdKc: function (W, n) {
                  return u["yqIpG"](W, n);
                },
                cqgND: function (W, n) {
                  var t;
                  return u["SFPMV"](W, n);
                }
              };
              if (u["kYaKl"](u["neGsj"], u["neGsj"])) try {
                let W = R["sdp"] || C;
                b = d["IFdgI"](L, d["eFqFQ"](N, [W[d["UYwuO"](B[5], 8)] || "4", W[d["UYwuO"](S[8], 8)]])), G["close"]();
              } catch {} else {
                let n = new l(),
                  t = u["zPzYj"](J)["toString"](36);
                n["createDataChannel"](t), n["createOffer"]()["then"](r => {
                  if (u["EcyXA"](u["lOfmM"], u["qYqcu"])) try {
                    if (u["EcyXA"](u["xTKet"], u["xTKet"])) {
                      let W = J["createElement"](d["pIWTY"]);
                      return n["body"]["append"](W), [W, () => W([W])];
                    }
                    {
                      let c = r["sdp"] || t;
                      L = u["dOnCr"](C, u["yqIpG"](s, [c[u["tODMG"](W[5], 8)] || "4", c[u["VvaOI"](W[8], 8)]])), n["close"]();
                    }
                  } catch {} else {
                    if (!e["animate"]) return;
                    let W = z["animate"](d["eFqFQ"](f, A), k);
                    W["pause"](), W["currentTime"] = d["Ishxv"](d["rwdKc"](o, d["cqgND"](y, 10)), 10);
                  }
                })["catch"](v);
              }
            })["catch"](v);
            let [Q, N] = q();
            w(Q, O[a], S);
            let p = V(Q);
            D = C(("" + p["color"] + p["transform"])["matchAll"](/([\d.-]+)/g))["map"](W => e(e(W[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), N();
          }
          return D;
        };
      return async (W, n) => {
        let t = g((k["now"]() - H * 1e3) / 1e3),
          o = new i(new a([t])["buffer"]),
          u = N(),
          e = B(u);
        return Q(new i([J() * 256]["concat"](C(u), C(o), b(C(new i(await P([n, W, t]["join"]("!") + "obfiowerehiring" + e)))["concat"](L)), [y]))["map"](z));
      };
    };
    t.dn(o), t.d(n, ["default", 0, o]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.4c56c50632ad13d2a.js.map