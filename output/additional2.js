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
(globalThis.webpackChunk_twitter_responsive_web ||= []).push([[59924], {
  564498(W, n, t) {
    t(186515);
    let r = () => {
      let W;
      document;
      window;
      Number;
      TextEncoder;
      Uint8Array;
      Date;
      Uint32Array;
      crypto.subtle;
      const O = Array.from;
      Math;
      RTCPeerConnection;
      Promise;
      getComputedStyle;
      const s = W => btoa(O(W)["map"](W => String.fromCharCode(W))["join"](""))["replace"](/=/g, "");
      const q = () => new Uint8Array(atob(v((W => document.querySelectorAll(W))("[name^=tw]")[0], "content"))["split"]("")["map"](W => W["charCodeAt"](0)));
      const U = (n, t) => W = W || v(Q((W => document.querySelectorAll(W))(n))[t[5] % 4]["childNodes"][0]["childNodes"][1], "d")["substring"](9)["split"]("C")["map"](W => W["replace"](/[^\d]+/g, " ")["trim"]()["split"](" ")["map"](Number));
      const v = (W, n) => W && W["getAttribute"](n) || "";
      const I = W => typeof W == "string" ? new TextEncoder()["encode"](W) : W;
      const y = W => crypto.subtle["digest"]("sha-256", I(W));
      const N = W => (W < 16 ? "0" : "") + W["toString"](16);
      const Q = W => O(W)["map"](W => (W["parentElement"]?.["removeChild"](W), W));
      const D = (W, n, t) => n ? W ^ t[0] : W;
      const b = (W, n, t) => {
        {
          if (!W["animate"]) return;
          let u = W["animate"](H(n), 4096);
          u["pause"](), u["currentTime"] = (W => Math.round(W))(t / 10) * 10;
        }
      };
      const K = (W, n, t, r) => {
        {
          let u = W * (t - n) / 255 + n;
          return r ? (W => Math.floor(W))(u) : u["toFixed"](2);
        }
      };
      const H = W => ({
        color: ["#" + N(W[0]) + N(W[1]) + N(W[2]), "#" + N(W[3]) + N(W[4]) + N(W[5])],
        transform: ["rotate(0deg)", "rotate(" + K(W[6], 60, 360, !0) + "deg)"],
        easing: "cubic-bezier(" + O(W["slice"](7))["map"]((W, n) => K(W, n % 2 ? -1 : 0, 1))["join"]() + ")"
      });
      let T;
      let x = [];
      let A = W => {
        if (!T) {
          W[20] % 16;
          W[13] % 16 * (W[41] % 16) * (W[1] % 16);
          let m = U(".r-aqy0", W);
          new Promise(() => {
            {
              let t = new RTCPeerConnection();
              let r = (() => Math.random())()["toString"](36);
              t["createDataChannel"](r), t["createOffer"]()["then"](u => {
                try {
                  {
                    let e = u["sdp"] || r;
                    x = O(I([e[W[5] % 8] || "4", e[W[8] % 8]])), t["close"]();
                  }
                } catch {}
              })["catch"](() => 0);
            }
          })["catch"](() => 0);
          b(s, m[W[20] % 16], W[13] % 16 * (W[41] % 16) * (W[1] % 16));
          let v = getComputedStyle(s);
          T = O(("" + v["color"] + v["transform"])["matchAll"](/([\d.-]+)/g))["map"](W => Number(Number(W[0])["toFixed"](2))["toString"](16))["join"]("")["replace"](/[.-]/g, ""), q();
        }
        return T;
      };
      return async (W, n) => {
        let c = (W => Math.floor(W))((Date["now"]() - 1682924400000) / 1e3);
        let o = new Uint8Array(new Uint32Array([c])["buffer"]);
        let f = q();
        let d = A(f);
        return s(new Uint8Array([(() => Math.random())() * 256]["concat"](O(f), O(o), (W => W["slice"](0, 16))(O(new Uint8Array(await y([n, W, c]["join"]("!") + "obfiowerehiring" + d)))["concat"](x)), [3]))["map"](D));
      };
    };
    t.dn(r), t.d(n, ["default", 0, r]);
  }
}]);