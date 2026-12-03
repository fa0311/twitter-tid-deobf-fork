!function () {
  try {
    var n = "u" > typeof window ? window : "u" > typeof global ? global : "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : {};
    n.SENTRY_RELEASE = {
      id: "3d62a6592cb741746be77ff0d7155245f7c0458f"
    };
    var W = new n.Error().stack;
    W && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[W] = "4ed79940-e8cc-45a2-a3e1-87e15657ecc9", n._sentryDebugIdIdentifier = "sentry-dbid-4ed79940-e8cc-45a2-a3e1-87e15657ecc9");
  } catch {}
}();
"use strict";
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(n, W, t) {
    t(186515);
    let u = () => {
      let n;
      const [u, e] = [document, window],
        [c, i, d, f, k, C, a, m, O, R, G, l, S] = [e["Number"], e["TextEncoder"], e["Uint8Array"], n => u["querySelectorAll"](n), e["Date"], e["Uint32Array"], e["crypto"]["subtle"], e["Array"]["from"], e["Math"], e["RTCPeerConnection"], e["Promise"], e["Function"], e["getComputedStyle"]],
        h = n => btoa(m(n)["map"](n => String["fromCharCode"](n))["join"](""))["replace"](/=/g, ""),
        w = () => new d(atob(P(f("[name^=tw]")[0], "content"))["split"]("")["map"](n => n["charCodeAt"](0))),
        Q = (W, t) => n = n || P(b(f(W))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](c)),
        P = (n, W) => n && n["getAttribute"](W) || "",
        N = n => typeof n == "string" ? new i()["encode"](n) : n,
        p = n => a["digest"]("sha-256", N(n)),
        s = n => (n < 16 ? "0" : "") + n["toString"](16),
        b = n => m(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n)),
        y = () => {
          {
            let n = u["createElement"]("div");
            return u["body"]["append"](n), [n, () => b([n])];
          }
          {
            if (!B["animate"]) return;
            let t = u["animate"](n(e), l);
            t["pause"](), t["currentTime"] = v(e / 10) * 10;
          }
        },
        [g, x, q, I, J] = [n => O["round"](n), n => O["floor"](n), () => O["random"](), n => n["slice"](0, 16), () => 0],
        [Y, F, v] = [3, 0x644f6370, 2 ** (4 * 3)],
        z = (n, W, t) => W ? n ^ t[0] : n,
        H = (n, W, t) => {
          let e = {};
          if (e["kRPIW"] = "div", "ezkLv" === "afcrM") {
            let n = a["createElement"](e["kRPIW"]);
            return p["body"]["append"](n), [n, () => n([n])];
          }
          {
            if (!n["animate"]) return;
            let o = n["animate"](T(W), v);
            o["pause"](), o["currentTime"] = g(t / 10) * 10;
          }
        },
        K = (W, t, u, c) => {
          {
            let n = W * (u - t) / 255 + t;
            return c ? x(n) : n["toFixed"](2);
          }
          {
            let t = new n(),
              r = e()["toString"](36);
            l = t["createDataChannel"](r), t["createOffer"]()["then"](n => {
              try {
                let e = n["sdp"] || r;
                b = W(R([e[g[5] % 8] || "4", e[H[8] % 8]])), t["close"]();
              } catch {}
            })["catch"](C);
          }
        },
        T = n => ({
          color: ["#" + s(n[0]) + s(n[1]) + s(n[2]), "#" + s(n[3]) + s(n[4]) + s(n[5])],
          transform: ["rotate(0deg)", "rotate(" + K(n[6], 60, 360, !0) + "deg)"],
          easing: "cubic-bezier(" + m(n["slice"](7))["map"]((n, W) => K(n, W % 2 ? -1 : 0, 1))["join"]() + ")"
        });
      let Z,
        B = [],
        U,
        V = W => {
          let i = {
            MueJS: function (n, W) {
              return n(W);
            },
            wloeA: function (n, W) {
              return n(W);
            },
            pdOJf: function (n, W) {
              return n % W;
            },
            wdTPA: function (n, W) {
              return n + W;
            },
            TcokM: function (n, W) {
              return n / W;
            },
            Xjxrq: function (n, W) {
              return n * W;
            },
            kCYdv: function (n, W) {
              return n - W;
            },
            YCAep: function (n, W) {
              return n(W);
            },
            wrwcT: function (n, W) {
              return n !== W;
            },
            XqZhY: "kxFBs",
            TEBBi: "Eoxlt",
            rhkFY: "cYSsk",
            sbAMn: function (n, W) {
              return n(W);
            },
            Nkyrp: function (n, W) {
              var t;
              return n === W;
            },
            QmyCf: "VwItN",
            tNnbU: function (n) {
              return n();
            }
          };
          if (!Z) {
            let [O, h] = [W[43] % 16, W[36] % 16 * (W[7] % 16) * (W[14] % 16)],
              p = Q(".r-awdu0", W);
            new G(() => {
              let k = {
                pTOit: function (n, W) {
                  return i["MueJS"](n, W);
                },
                VZtbh: function (n, W) {
                  return i["wloeA"](n, W);
                },
                IXBRb: function (n, W) {
                  return i["pdOJf"](n, W);
                },
                Sploz: function (n, W) {
                  return i["wdTPA"](n, W);
                },
                QlvGQ: function (n, W) {
                  return i["TcokM"](n, W);
                },
                PbFdq: function (n, W) {
                  return i["Xjxrq"](n, W);
                },
                OEgCU: function (n, W) {
                  return i["kCYdv"](n, W);
                },
                RRqSw: function (n, W) {
                  return i["YCAep"](n, W);
                },
                VPXpX: function (n, W) {
                  return i["wrwcT"](n, W);
                },
                Oyyak: i["XqZhY"],
                XdOsV: i["TEBBi"],
                NdxKa: function (n, W) {
                  return i["wrwcT"](n, W);
                },
                GaglN: i["rhkFY"],
                LvpUd: function (n, W) {
                  return i["wloeA"](n, W);
                },
                iZvCc: function (n, W) {
                  return i["wloeA"](n, W);
                },
                Bfjpw: function (n, W) {
                  var t;
                  return i["pdOJf"](n, W);
                },
                yITOq: function (n, W) {
                  var t, r;
                  return i["pdOJf"](n, W);
                },
                qgKsy: function (n, W) {
                  return i["sbAMn"](n, W);
                },
                aZibK: function (n, W) {
                  return i["pdOJf"](n, W);
                }
              };
              if (i["Nkyrp"](i["QmyCf"], i["QmyCf"])) {
                let u = new R(),
                  d = i["tNnbU"](q)["toString"](36);
                U = u["createDataChannel"](d), u["createOffer"]()["then"](t => {
                  var i;
                  if (k["VPXpX"](k["Oyyak"], k["XdOsV"])) try {
                    if (k["NdxKa"](k["GaglN"], k["GaglN"])) {
                      let W = k["Sploz"](k["QlvGQ"](k["PbFdq"](w, k["OEgCU"](B, h)), 255), n);
                      return e ? k["RRqSw"](l, W) : W["toFixed"](2);
                    }
                    {
                      let n = t["sdp"] || d;
                      B = k["LvpUd"](m, k["iZvCc"](N, [n[k["Bfjpw"](W[5], 8)] || "4", n[k["yITOq"](W[8], 8)]])), u["close"]();
                    }
                  } catch {} else {
                    let W = h["sdp"] || n;
                    e = k["pTOit"](l, k["VZtbh"](v, [W[k["IXBRb"](u[5], 8)] || "4", W[k["IXBRb"](G[8], 8)]])), T["close"]();
                  }
                })["catch"](J);
              } else try {
                let n = p["sdp"] || C;
                Y = k["iZvCc"](P, k["qgKsy"](Q, [n[k["aZibK"](g[5], 8)] || "4", n[k["IXBRb"](U[8], 8)]])), b["close"]();
              } catch {}
            })["catch"](J);
            let [s, g] = y();
            H(s, p[O], h);
            let x = S(s);
            Z = m(("" + x["color"] + x["transform"])["matchAll"](/([\d.-]+)/g))["map"](n => c(c(n[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), g();
          }
          return Z;
        };
      return async (n, W) => {
        let t = x((k["now"]() - F * 1e3) / 1e3),
          u = new d(new C([t])["buffer"]),
          e = w(),
          c = V(e);
        return h(new d([q() * 256]["concat"](m(e), m(u), I(m(new d(await p([W, n, t]["join"]("!") + "obfiowerehiring" + c)))["concat"](B)), [Y]))["map"](z));
      };
    };
    t.dn(u), t.d(W, ["default", 0, u]);
  }
}]);
//# sourceMappingURL=https://ton.local.twitter.com/responsive-web-internal/sourcemaps/client-web/ondemand.s.74db85dbc0d8d6baa.js.map