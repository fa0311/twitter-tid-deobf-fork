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
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  188271(W, n, t) {
    t(186515);
    let o = () => {
      let W;
      document;
      window;
      Number;
      TextEncoder;
      Uint8Array;
      Date;
      Uint32Array;
      crypto.subtle;
      Array.from;
      Math;
      RTCPeerConnection;
      Promise;
      Function;
      getComputedStyle;
      const R = W => new Uint8Array(atob(W)["split"]("")["map"](W => W["charCodeAt"](0)));
      const Q = W => btoa(Array.from(W)["map"](W => String.fromCharCode(W))["join"](""))["replace"](/=/g, "");
      const N = () => R(p((W => document.querySelectorAll(W))("[name^=tw]")[0], "content"));
      const T = (n, t) => W = W || p(h((W => document.querySelectorAll(W))(n))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](W => W["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](Number));
      const p = (W, n) => W && W["getAttribute"](n) || "";
      const s = W => typeof W == "string" ? new TextEncoder()["encode"](W) : W;
      const P = W => crypto.subtle["digest"]("sha-256", s(W));
      const I = W => (W < 16 ? "0" : "") + W["toString"](16);
      const h = W => Array.from(W)["map"](W => (W["parentElement"]?.["removeChild"](W), W));
      const b = W => W["slice"](0, 16);
      const z = (W, n, t) => n ? W ^ t[0] : W;
      const w = (o, u, e) => {
        {
          if (!o["animate"]) return;
          let W = o["animate"](E(u), 4096);
          W["pause"](), W["currentTime"] = (W => Math.round(W))(e / 10) * 10;
        }
      };
      const F = (W, n, t, o) => {
        {
          let u = W * (t - n) / 255 + n;
          return o ? (W => Math.floor(W))(u) : u["toFixed"](2);
        }
      };
      const E = W => ({
        color: ["#" + I(W[0]) + I(W[1]) + I(W[2]), "#" + I(W[3]) + I(W[4]) + I(W[5])],
        transform: ["rotate(0deg)", "rotate(" + F(W[6], 60, 360, !0) + "deg)"],
        easing: "cubic-bezier(" + Array.from(W["slice"](7))["map"]((W, n) => F(W, n % 2 ? -1 : 0, 1))["join"]() + ")"
      });
      let D;
      let L = [];
      let B = W => {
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
            return W % t;
          },
          VvaOI: function (W, t) {
            return W % t;
          },
          SNWrV: function (W, n) {
            return W % n;
          },
          oHfRy: "div",
          gbGYu: function (W, n) {
            return W * n;
          },
          SFPMV: function (W, n) {
            return W / n;
          },
          kYaKl: function (W, n) {
            return W !== n;
          },
          neGsj: "ZDbpa",
          zPzYj: function (W) {
            return W();
          }
        };
        if (!D) {
          W[41] % 16;
          W[19] % 16 * (W[44] % 16) * (W[17] % 16);
          let O = T(".r-3tkyq", W);
          new Promise(() => {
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
                return u["SFPMV"](W, n);
              }
            };
            if (u["kYaKl"](u["neGsj"], u["neGsj"])) try {
              let W = R["sdp"] || Array.from;
              b = d["IFdgI"](L, d["eFqFQ"](N, [W[d["UYwuO"](B[5], 8)] || "4", W[d["UYwuO"]((W[19] % 16 * (W[44] % 16) * (W[17] % 16))[8], 8)]])), Function["close"]();
            } catch {} else {
              let n = new RTCPeerConnection();
              let t = u["zPzYj"](() => Math.random())["toString"](36);
              n["createDataChannel"](t), n["createOffer"]()["then"](r => {
                if (u["EcyXA"](u["lOfmM"], u["qYqcu"])) try {
                  if (u["EcyXA"](u["xTKet"], u["xTKet"])) {
                    let W = (() => Math.random())["createElement"](d["pIWTY"]);
                    return n["body"]["append"](W), [W, () => W([W])];
                  }
                  {
                    let c = r["sdp"] || t;
                    L = u["dOnCr"](Array.from, u["yqIpG"](s, [c[u["tODMG"](W[5], 8)] || "4", c[u["VvaOI"](W[8], 8)]])), n["close"]();
                  }
                } catch {} else {
                  if (!Number["animate"]) return;
                  let W = z["animate"](d["eFqFQ"](TextEncoder, 4096), Date);
                  W["pause"](), W["currentTime"] = d["Ishxv"](d["rwdKc"](document, d["cqgND"](3, 10)), 10);
                }
              })["catch"](() => 0);
            }
          })["catch"](() => 0);
          w(Q, O[W[41] % 16], W[19] % 16 * (W[44] % 16) * (W[17] % 16));
          let p = getComputedStyle(Q);
          D = Array.from(("" + p["color"] + p["transform"])["matchAll"](/([\d.-]+)/g))["map"](W => Number(Number(W[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), N();
        }
        return D;
      };
      return async (W, n) => {
        let t = (W => Math.floor(W))((Date["now"]() - 1682924400000) / 1e3);
        let o = new Uint8Array(new Uint32Array([t])["buffer"]);
        let u = N();
        let e = B(u);
        return Q(new Uint8Array([(() => Math.random())() * 256]["concat"](Array.from(u), Array.from(o), b(Array.from(new Uint8Array(await P([n, W, t]["join"]("!") + "obfiowerehiring" + e)))["concat"](L)), [3]))["map"](z));
      };
    };
    t.dn(o), t.d(n, ["default", 0, o]);
  }
}]);