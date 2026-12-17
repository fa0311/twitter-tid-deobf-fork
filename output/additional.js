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
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  188271(n, t, W) {
    W(186515);
    let e = () => {
      let n;
      document;
      window;
      Number;
      TextEncoder;
      Uint8Array;
      Date;
      const q = Uint32Array;
      const R = crypto.subtle;
      Array.from;
      Math;
      RTCPeerConnection;
      Promise;
      getComputedStyle;
      const N = n => btoa(Array.from(n)["map"](n => String.fromCharCode(n))["join"](""))["replace"](/=/g, "");
      const v = () => new Uint8Array(atob(h((n => document.querySelectorAll(n))("[name^=tw]")[0], "content"))["split"]("")["map"](n => n["charCodeAt"](0)));
      const B = (t, W) => n = n || h(b((n => document.querySelectorAll(n))(t))[W[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](n => n["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](Number));
      const h = (n, t) => n && n["getAttribute"](t) || "";
      const g = n => typeof n == "string" ? new TextEncoder()["encode"](n) : n;
      const y = n => crypto.subtle["digest"]("sha-256", g(n));
      const V = n => (n < 16 ? "0" : "") + n["toString"](16);
      const p = (n, t) => Number["parseInt"](n, t);
      const b = n => Array.from(n)["map"](n => (n["parentElement"]?.["removeChild"](n), n));
      const x = (n, t, W) => t ? n ^ W[0] : n;
      const Z = (n, t, W) => {
        {
          if (!n["animate"]) return;
          let e = n["animate"](D(t), 4096);
          e["pause"](), e["currentTime"] = (n => Math.round(n))(W / 10) * 10;
        }
      };
      const F = (n, t, W, r) => {
        {
          let e = n * (W - t) / 255 + t;
          return r ? (n => Math.floor(n))(e) : e["toFixed"](2);
        }
      };
      const D = n => ({
        color: ["#" + V(n[0]) + V(n[1]) + V(n[2]), "#" + V(n[3]) + V(n[4]) + V(n[5])],
        transform: ["rotate(0deg)", "rotate(" + F(n[6], 60, 360, !0) + "deg)"],
        easing: "cubic-bezier(" + Array.from(n["slice"](7))["map"]((n, t) => F(n, t % 2 ? -1 : 0, 1))["join"]() + ")"
      });
      let E;
      let M = [];
      let U;
      let X = n => {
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
          let u = n[29] % 16;
          let m = n[0] % 16 * (n[44] % 16) * (n[37] % 16);
          let l = B(".r-ktr2ao", n);
          new Promise(() => {
            let i = {
              xfjZh: c["LFZpT"],
              FUvNz: function (n, t) {
                return c["XnAQX"](n, t);
              },
              oDVnw: function (n, t) {
                return c["hmAsv"](n, t);
              },
              PKpIH: function (n, t) {
                return c["qfcBf"](n, t);
              },
              BZUOc: function (n, t) {
                return c["NXARC"](n, t);
              },
              MRxDb: function (n, t) {
                return c["AjuOY"](n, t);
              },
              TqJUe: function (n, t) {
                return c["RttAc"](n, t);
              },
              qVEMY: function (n, t) {
                return c["AjuOY"](n, t);
              },
              zySwB: function (n, t) {
                return c["hmAsv"](n, t);
              }
            };
            if (c["Tbcmq"](c["iNLMp"], c["iNLMp"])) {
              let W = new RTCPeerConnection();
              let d = c["nubQq"](() => Math.random())["toString"](36);
              U = W["createDataChannel"](d), W["createOffer"]()["then"](r => {
                if (c["ROPBF"](c["qDGfM"], c["qDGfM"])) try {
                  if (c["WxPiR"](c["liruF"], c["liruF"])) {
                    let n = document.createElement(i["xfjZh"]);
                    return U["body"]["append"](n), [n, () => n([n])];
                  }
                  {
                    let e = r["sdp"] || d;
                    M = c["KhkeQ"](Array.from, c["VYAAp"](g, [e[c["RkPxy"](n[5], 8)] || "4", e[c["KbEeb"](n[8], 8)]])), W["close"]();
                  }
                } catch {} else {
                  let n = i["FUvNz"](i["oDVnw"](i["PKpIH"](F, i["BZUOc"](document, 0x644f6370)), 255), getComputedStyle);
                  return R ? i["MRxDb"](b, n) : n["toFixed"](2);
                }
              })["catch"](() => 0);
            } else {
              if (!document.animate) return;
              let n = 0x644f6370["animate"](i["TqJUe"](getComputedStyle, R), b);
              n["pause"](), n["currentTime"] = i["PKpIH"](i["qVEMY"](Promise, i["zySwB"](p, 10)), 10);
            }
          })["catch"](() => 0);
          Z(q, l[n[29] % 16], n[0] % 16 * (n[44] % 16) * (n[37] % 16));
          let O = getComputedStyle(q);
          E = Array.from(("" + O["color"] + O["transform"])["matchAll"](/([\d.-]+)/g))["map"](n => Number(Number(n[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), R();
        }
        return E;
      };
      return async (n, t) => {
        let f = (n => Math.floor(n))((Date["now"]() - 1682924400000) / 1e3);
        let d = new Uint8Array(new Uint32Array([f])["buffer"]);
        let i = v();
        let k = X(i);
        return N(new Uint8Array([(() => Math.random())() * 256]["concat"](Array.from(i), Array.from(d), (n => n["slice"](0, 16))(Array.from(new Uint8Array(await y([t, n, f]["join"]("!") + "obfiowerehiring" + k)))["concat"](M)), [3]))["map"](x));
      };
    };
    W.dn(e), W.d(t, ["default", 0, e]);
  }
}]);