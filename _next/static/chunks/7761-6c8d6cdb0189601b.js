(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [7761],
  {
    85035: () => {},
    16195: (e, t, r) => {
      "use strict";
      r.d(t, { a: () => s });
      var n = r(36063),
        o = "#1A1B1F",
        i = {
          blue: { accentColor: "#3898FF", accentColorForeground: "#FFF" },
          green: { accentColor: "#4BD166", accentColorForeground: o },
          orange: { accentColor: "#FF983D", accentColorForeground: o },
          pink: { accentColor: "#FF7AB8", accentColorForeground: o },
          purple: { accentColor: "#7A70FF", accentColorForeground: "#FFF" },
          red: { accentColor: "#FF6257", accentColorForeground: "#FFF" },
        },
        a = i.blue,
        s = function () {
          let {
            accentColor: e = a.accentColor,
            accentColorForeground: t = a.accentColorForeground,
            ...r
          } = arguments.length > 0 && void 0 !== arguments[0]
            ? arguments[0]
            : {};
          return {
            ...(0, n.$)(r),
            colors: {
              accentColor: e,
              accentColorForeground: t,
              actionButtonBorder: "rgba(255, 255, 255, 0.04)",
              actionButtonBorderMobile: "rgba(255, 255, 255, 0.08)",
              actionButtonSecondaryBackground: "rgba(255, 255, 255, 0.08)",
              closeButton: "rgba(224, 232, 255, 0.6)",
              closeButtonBackground: "rgba(255, 255, 255, 0.08)",
              connectButtonBackground: o,
              connectButtonBackgroundError: "#FF494A",
              connectButtonInnerBackground:
                "linear-gradient(0deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0.15))",
              connectButtonText: "#FFF",
              connectButtonTextError: "#FFF",
              connectionIndicator: "#30E000",
              downloadBottomCardBackground:
                "linear-gradient(126deg, rgba(0, 0, 0, 0) 9.49%, rgba(120, 120, 120, 0.2) 71.04%), #1A1B1F",
              downloadTopCardBackground:
                "linear-gradient(126deg, rgba(120, 120, 120, 0.2) 9.49%, rgba(0, 0, 0, 0) 71.04%), #1A1B1F",
              error: "#FF494A",
              generalBorder: "rgba(255, 255, 255, 0.08)",
              generalBorderDim: "rgba(255, 255, 255, 0.04)",
              menuItemBackground: "rgba(224, 232, 255, 0.1)",
              modalBackdrop: "rgba(0, 0, 0, 0.5)",
              modalBackground: "#1A1B1F",
              modalBorder: "rgba(255, 255, 255, 0.08)",
              modalText: "#FFF",
              modalTextDim: "rgba(224, 232, 255, 0.3)",
              modalTextSecondary: "rgba(255, 255, 255, 0.6)",
              profileAction: "rgba(224, 232, 255, 0.1)",
              profileActionHover: "rgba(224, 232, 255, 0.2)",
              profileForeground: "rgba(224, 232, 255, 0.05)",
              selectedOptionBorder: "rgba(224, 232, 255, 0.1)",
              standby: "#FFD641",
            },
            shadows: {
              connectButton: "0px 4px 12px rgba(0, 0, 0, 0.1)",
              dialog: "0px 8px 32px rgba(0, 0, 0, 0.32)",
              profileDetailsAction: "0px 2px 6px rgba(37, 41, 46, 0.04)",
              selectedOption: "0px 2px 6px rgba(0, 0, 0, 0.24)",
              selectedWallet: "0px 2px 6px rgba(0, 0, 0, 0.24)",
              walletLogo: "0px 2px 16px rgba(0, 0, 0, 0.16)",
            },
          };
        };
      s.accentColors = i;
    },
    35860: (e, t, r) => {
      "use strict";
      r.d(t, { Z: () => s });
      var n = r(20289),
        o = r(48833),
        i = new Map(),
        a = (e) => {
          let {
              projectId: t,
              walletConnectParameters: r,
              rkDetailsShowQrModal: n,
            } = e,
            a = { ...(r || {}), projectId: t, showQrModal: !1 };
          n && (a = { ...a, showQrModal: !0 });
          let s = JSON.stringify(a),
            l = i.get(s);
          if (l) return l;
          let c = (0, o.u)(a);
          return i.set(s, c), c;
        };
      function s(e) {
        let { projectId: t, walletConnectParameters: r } = e;
        if (!t || "" === t)
          throw Error(
            "No projectId found. Every dApp must now provide a WalletConnect Cloud projectId to enable WalletConnect v2 https://www.rainbowkit.com/docs/installation#configure"
          );
        return (
          "YOUR_PROJECT_ID" === t && (t = "21fef48091f12692cad574a6f7753643"),
          (e) =>
            (function (e) {
              let {
                projectId: t,
                walletDetails: r,
                walletConnectParameters: o,
              } = e;
              return (0, n.U)((e) => ({
                ...a({
                  projectId: t,
                  walletConnectParameters: o,
                  rkDetailsShowQrModal: r.rkDetails.showQrModal,
                })(e),
                ...r,
              }));
            })({ projectId: t, walletDetails: e, walletConnectParameters: r })
        );
      }
    },
    4181: (e, t, r) => {
      "use strict";
      r.d(t, { D: () => o });
      var n = r(37046),
        o = () => ({
          id: "phantom",
          name: "Phantom",
          rdns: "app.phantom",
          iconUrl: async () => (await r.e(181).then(r.bind(r, 10181))).default,
          iconBackground: "#9A8AEE",
          installed: (0, n.q)({ namespace: "phantom.ethereum" }),
          downloadUrls: {
            android:
              "https://play.google.com/store/apps/details?id=app.phantom",
            ios: "https://apps.apple.com/app/phantom-solana-wallet/1598432977",
            mobile: "https://phantom.app/download",
            qrCode: "https://phantom.app/download",
            chrome:
              "https://chrome.google.com/webstore/detail/phantom/bfnaelmomeimhlpmgjnjophhpkkoljpa",
            firefox: "https://addons.mozilla.org/firefox/addon/phantom-app/",
            browserExtension: "https://phantom.app/download",
          },
          extension: {
            instructions: {
              steps: [
                {
                  description:
                    "wallet_connectors.phantom.extension.step1.description",
                  step: "install",
                  title: "wallet_connectors.phantom.extension.step1.title",
                },
                {
                  description:
                    "wallet_connectors.phantom.extension.step2.description",
                  step: "create",
                  title: "wallet_connectors.phantom.extension.step2.title",
                },
                {
                  description:
                    "wallet_connectors.phantom.extension.step3.description",
                  step: "refresh",
                  title: "wallet_connectors.phantom.extension.step3.title",
                },
              ],
              learnMoreUrl: "https://help.phantom.app",
            },
          },
          createConnector: (0, n.o)({ namespace: "phantom.ethereum" }),
        });
    },
    88586: (e, t, r) => {
      "use strict";
      r.d(t, { G: () => a });
      var n = r(37046),
        o = r(99342),
        i = r(35860),
        a = (e) => {
          let { projectId: t, walletConnectParameters: a } = e,
            s = (0, n.q)({ flag: "isRainbow" }),
            l = !s,
            c = (e) =>
              (0, o.m0)()
                ? e
                : (0, o.un)()
                ? `rainbow://wc?uri=${encodeURIComponent(
                    e
                  )}&connector=rainbowkit`
                : `https://rnbwapp.com/wc?uri=${encodeURIComponent(
                    e
                  )}&connector=rainbowkit`;
          return {
            id: "rainbow",
            name: "Rainbow",
            rdns: "me.rainbow",
            iconUrl: async () => (await r.e(836).then(r.bind(r, 836))).default,
            iconBackground: "#0c2f78",
            installed: l ? void 0 : s,
            downloadUrls: {
              android:
                "https://play.google.com/store/apps/details?id=me.rainbow&referrer=utm_source%3Drainbowkit&utm_source=rainbowkit",
              ios: "https://apps.apple.com/app/apple-store/id1457119021?pt=119997837&ct=rainbowkit&mt=8",
              mobile: "https://rainbow.download?utm_source=rainbowkit",
              qrCode:
                "https://rainbow.download?utm_source=rainbowkit&utm_medium=qrcode",
              browserExtension:
                "https://rainbow.me/extension?utm_source=rainbowkit",
            },
            mobile: { getUri: l ? c : void 0 },
            qrCode: l
              ? {
                  getUri: c,
                  instructions: {
                    learnMoreUrl:
                      "https://learn.rainbow.me/connect-to-a-website-or-app?utm_source=rainbowkit&utm_medium=connector&utm_campaign=learnmore",
                    steps: [
                      {
                        description:
                          "wallet_connectors.rainbow.qr_code.step1.description",
                        step: "install",
                        title: "wallet_connectors.rainbow.qr_code.step1.title",
                      },
                      {
                        description:
                          "wallet_connectors.rainbow.qr_code.step2.description",
                        step: "create",
                        title: "wallet_connectors.rainbow.qr_code.step2.title",
                      },
                      {
                        description:
                          "wallet_connectors.rainbow.qr_code.step3.description",
                        step: "scan",
                        title: "wallet_connectors.rainbow.qr_code.step3.title",
                      },
                    ],
                  },
                }
              : void 0,
            createConnector: l
              ? (0, i.Z)({ projectId: t, walletConnectParameters: a })
              : (0, n.o)({ flag: "isRainbow" }),
          };
        };
    },
    37046: (e, t, r) => {
      "use strict";
      r.d(t, { o: () => l, q: () => s });
      var n = r(20289),
        o = r(83202);
      function i(e) {
        let t = "undefined" != typeof window ? window : void 0;
        if (void 0 === t || void 0 === t.ethereum) return;
        let r = t.ethereum.providers;
        return r ? r.find((t) => t[e]) : t.ethereum[e] ? t.ethereum : void 0;
      }
      function a(e) {
        let t = (e, r) => {
          let [n, ...o] = r.split("."),
            i = e[n];
          if (i) return 0 === o.length ? i : t(i, o.join("."));
        };
        if ("undefined" != typeof window) return t(window, e);
      }
      function s(e) {
        let { flag: t, namespace: r } = e;
        return (!!r && void 0 !== a(r)) || (!!t && void 0 !== i(t));
      }
      function l(e) {
        var t;
        let { flag: r, namespace: s, target: l } = e;
        return (
          (t =
            l ||
            (function (e) {
              let { flag: t, namespace: r } = e,
                n = "undefined" != typeof window ? window : void 0;
              if (void 0 === n) return;
              if (r) {
                let e = a(r);
                if (e) return e;
              }
              let o = n.ethereum?.providers;
              if (t) {
                let e = i(t);
                if (e) return e;
              }
              return void 0 !== o && o.length > 0 ? o[0] : n.ethereum;
            })({ flag: r, namespace: s })),
          (e) => {
            let r = t
              ? {
                  target: () => ({
                    id: e.rkDetails.id,
                    name: e.rkDetails.name,
                    provider: t,
                  }),
                }
              : {};
            return (0, n.U)((t) => ({ ...(0, o.b)(r)(t), ...e }));
          }
        );
      }
    },
    29101: (e, t, r) => {
      "use strict";
      r.d(t, { Z: () => o });
      var n = r(35860),
        o = (e) => {
          let { projectId: t, options: o } = e;
          return {
            id: "walletConnect",
            name: "WalletConnect",
            installed: void 0,
            iconUrl: async () =>
              (await r.e(196).then(r.bind(r, 20196))).default,
            iconBackground: "#3b99fc",
            qrCode: { getUri: (e) => e },
            createConnector: (0, n.Z)({
              projectId: t,
              walletConnectParameters: o,
            }),
          };
        };
    },
    67998: (e, t, r) => {
      "use strict";
      r.d(t, { m: () => a });
      var n = r(99342),
        o = r(20289),
        i = r(98023),
        a = (e) => {
          let { appName: t, appIcon: s } = e;
          return {
            id: "coinbase",
            name: "Coinbase Wallet",
            shortName: "Coinbase",
            rdns: "com.coinbase.wallet",
            iconUrl: async () =>
              (await r.e(3478).then(r.bind(r, 23478))).default,
            iconAccent: "#2c5ff6",
            iconBackground: "#2c5ff6",
            installed: !0,
            downloadUrls: {
              android:
                "https://play.google.com/store/apps/details?id=org.toshi",
              ios: "https://apps.apple.com/us/app/coinbase-wallet-store-crypto/id1278383455",
              mobile: "https://coinbase.com/wallet/downloads",
              qrCode: "https://coinbase-wallet.onelink.me/q5Sx/fdb9b250",
              chrome:
                "https://chrome.google.com/webstore/detail/coinbase-wallet-extension/hnfanknocfeofbddgcijnmhnfnkdnaad",
              browserExtension: "https://coinbase.com/wallet",
            },
            ...((0, n.un)()
              ? {}
              : {
                  qrCode: {
                    getUri: (e) => e,
                    instructions: {
                      learnMoreUrl:
                        "https://coinbase.com/wallet/articles/getting-started-mobile",
                      steps: [
                        {
                          description:
                            "wallet_connectors.coinbase.qr_code.step1.description",
                          step: "install",
                          title:
                            "wallet_connectors.coinbase.qr_code.step1.title",
                        },
                        {
                          description:
                            "wallet_connectors.coinbase.qr_code.step2.description",
                          step: "create",
                          title:
                            "wallet_connectors.coinbase.qr_code.step2.title",
                        },
                        {
                          description:
                            "wallet_connectors.coinbase.qr_code.step3.description",
                          step: "scan",
                          title:
                            "wallet_connectors.coinbase.qr_code.step3.title",
                        },
                      ],
                    },
                  },
                  extension: {
                    instructions: {
                      learnMoreUrl:
                        "https://coinbase.com/wallet/articles/getting-started-extension",
                      steps: [
                        {
                          description:
                            "wallet_connectors.coinbase.extension.step1.description",
                          step: "install",
                          title:
                            "wallet_connectors.coinbase.extension.step1.title",
                        },
                        {
                          description:
                            "wallet_connectors.coinbase.extension.step2.description",
                          step: "create",
                          title:
                            "wallet_connectors.coinbase.extension.step2.title",
                        },
                        {
                          description:
                            "wallet_connectors.coinbase.extension.step3.description",
                          step: "refresh",
                          title:
                            "wallet_connectors.coinbase.extension.step3.title",
                        },
                      ],
                    },
                  },
                }),
            createConnector: (e) => {
              let r = (0, i.m)({
                appName: t,
                appLogoUrl: s,
                preference: a.preference,
              });
              return (0, o.U)((t) => ({ ...r(t), ...e }));
            },
          };
        };
    },
    99342: (e, t, r) => {
      "use strict";
      function n() {
        return (
          "undefined" != typeof navigator &&
          /android/i.test(navigator.userAgent)
        );
      }
      function o() {
        return (
          ("undefined" != typeof navigator &&
            /iPhone|iPod/.test(navigator.userAgent)) ||
          ("undefined" != typeof navigator &&
            (/iPad/.test(navigator.userAgent) ||
              ("MacIntel" === navigator.platform &&
                navigator.maxTouchPoints > 1)))
        );
      }
      r.d(t, { m0: () => n, un: () => o });
    },
    54953: (e, t, r) => {
      "use strict";
      r.d(t, { d: () => s });
      var n = r(37046),
        o = r(99342),
        i = r(35860);
      function a(e) {
        return (
          !!e?.isMetaMask &&
          (!e.isBraveWallet || !!e._events || !!e._state) &&
          !e.isApexWallet &&
          !e.isAvalanche &&
          !e.isBackpack &&
          !e.isBifrost &&
          !e.isBitKeep &&
          !e.isBitski &&
          !e.isBlockWallet &&
          !e.isCoinbaseWallet &&
          !e.isDawn &&
          !e.isEnkrypt &&
          !e.isExodus &&
          !e.isFrame &&
          !e.isFrontier &&
          !e.isGamestop &&
          !e.isHyperPay &&
          !e.isImToken &&
          !e.isKuCoinWallet &&
          !e.isMathWallet &&
          !e.isNestWallet &&
          !e.isOkxWallet &&
          !e.isOKExWallet &&
          !e.isOneInchIOSWallet &&
          !e.isOneInchAndroidWallet &&
          !e.isOpera &&
          !e.isPhantom &&
          !e.isPortal &&
          !e.isRabby &&
          !e.isRainbow &&
          !e.isStatus &&
          !e.isTalisman &&
          !e.isTally &&
          !e.isTokenPocket &&
          !e.isTokenary &&
          !e.isTrust &&
          !e.isTrustWallet &&
          !e.isXDEFI &&
          !e.isZeal &&
          !e.isZerion &&
          !e.__seif
        );
      }
      var s = (e) => {
        let { projectId: t, walletConnectParameters: s } = e,
          l = (0, n.q)({ flag: "isMetaMask" }),
          c = !l,
          u = (e) =>
            (0, o.m0)()
              ? e
              : (0, o.un)()
              ? `metamask://wc?uri=${encodeURIComponent(e)}`
              : `https://metamask.app.link/wc?uri=${encodeURIComponent(e)}`;
        return {
          id: "metaMask",
          name: "MetaMask",
          rdns: "io.metamask",
          iconUrl: async () => (await r.e(1718).then(r.bind(r, 91718))).default,
          iconAccent: "#f6851a",
          iconBackground: "#fff",
          installed: c ? void 0 : l,
          downloadUrls: {
            android:
              "https://play.google.com/store/apps/details?id=io.metamask",
            ios: "https://apps.apple.com/us/app/metamask/id1438144202",
            mobile: "https://metamask.io/download",
            qrCode: "https://metamask.io/download",
            chrome:
              "https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn",
            edge: "https://microsoftedge.microsoft.com/addons/detail/metamask/ejbalbakoplchlghecdalmeeeajnimhm",
            firefox: "https://addons.mozilla.org/firefox/addon/ether-metamask",
            opera: "https://addons.opera.com/extensions/details/metamask-10",
            browserExtension: "https://metamask.io/download",
          },
          mobile: { getUri: c ? u : void 0 },
          qrCode: c
            ? {
                getUri: u,
                instructions: {
                  learnMoreUrl: "https://metamask.io/faqs/",
                  steps: [
                    {
                      description:
                        "wallet_connectors.metamask.qr_code.step1.description",
                      step: "install",
                      title: "wallet_connectors.metamask.qr_code.step1.title",
                    },
                    {
                      description:
                        "wallet_connectors.metamask.qr_code.step2.description",
                      step: "create",
                      title: "wallet_connectors.metamask.qr_code.step2.title",
                    },
                    {
                      description:
                        "wallet_connectors.metamask.qr_code.step3.description",
                      step: "refresh",
                      title: "wallet_connectors.metamask.qr_code.step3.title",
                    },
                  ],
                },
              }
            : void 0,
          extension: {
            instructions: {
              learnMoreUrl: "https://metamask.io/faqs/",
              steps: [
                {
                  description:
                    "wallet_connectors.metamask.extension.step1.description",
                  step: "install",
                  title: "wallet_connectors.metamask.extension.step1.title",
                },
                {
                  description:
                    "wallet_connectors.metamask.extension.step2.description",
                  step: "create",
                  title: "wallet_connectors.metamask.extension.step2.title",
                },
                {
                  description:
                    "wallet_connectors.metamask.extension.step3.description",
                  step: "refresh",
                  title: "wallet_connectors.metamask.extension.step3.title",
                },
              ],
            },
          },
          createConnector: c
            ? (0, i.Z)({ projectId: t, walletConnectParameters: s })
            : (0, n.o)({
                target:
                  "undefined" != typeof window
                    ? window.ethereum?.providers?.find(a) ?? window.ethereum
                    : void 0,
              }),
        };
      };
    },
    72212: (e, t, r) => {
      "use strict";
      r.d(t, { U1: () => b });
      var n = r(5647);
      function o(e) {
        return ({ dispatch: t, getState: r }) =>
          (n) =>
          (o) =>
            "function" == typeof o ? o(t, r, e) : n(o);
      }
      var i = o();
      r(87358);
      var a =
        "undefined" != typeof window &&
        window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
          ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
          : function () {
              if (0 != arguments.length)
                return "object" == typeof arguments[0]
                  ? n.Zz
                  : n.Zz.apply(null, arguments);
            };
      "undefined" != typeof window &&
        window.__REDUX_DEVTOOLS_EXTENSION__ &&
        window.__REDUX_DEVTOOLS_EXTENSION__;
      var s = (e) => e && "function" == typeof e.match;
      function l(e, t) {
        function r(...n) {
          if (t) {
            let r = t(...n);
            if (!r) throw Error(T(0));
            return {
              type: e,
              payload: r.payload,
              ...("meta" in r && { meta: r.meta }),
              ...("error" in r && { error: r.error }),
            };
          }
          return { type: e, payload: n[0] };
        }
        return (
          (r.toString = () => `${e}`),
          (r.type = e),
          (r.match = (t) => (0, n.ve)(t) && t.type === e),
          r
        );
      }
      function c(e) {
        return ["type", "payload", "error", "meta"].indexOf(e) > -1;
      }
      var u = class e extends Array {
          constructor(...t) {
            super(...t), Object.setPrototypeOf(this, e.prototype);
          }
          static get [Symbol.species]() {
            return e;
          }
          concat(...e) {
            return super.concat.apply(this, e);
          }
          prepend(...t) {
            return 1 === t.length && Array.isArray(t[0])
              ? new e(...t[0].concat(this))
              : new e(...t.concat(this));
          }
        },
        d = () =>
          function (e) {
            let {
                thunk: t = !0,
                immutableCheck: r = !0,
                serializableCheck: n = !0,
                actionCreatorCheck: a = !0,
              } = e ?? {},
              s = new u();
            return (
              t &&
                ("boolean" == typeof t
                  ? s.push(i)
                  : s.push(o(t.extraArgument))),
              s
            );
          },
        p = (e) => (t) => {
          setTimeout(t, e);
        },
        h =
          "undefined" != typeof window && window.requestAnimationFrame
            ? window.requestAnimationFrame
            : p(10),
        f =
          (e = { type: "raf" }) =>
          (t) =>
          (...r) => {
            let n = t(...r),
              o = !0,
              i = !1,
              a = !1,
              s = new Set(),
              l =
                "tick" === e.type
                  ? queueMicrotask
                  : "raf" === e.type
                  ? h
                  : "callback" === e.type
                  ? e.queueNotification
                  : p(e.timeout),
              c = () => {
                (a = !1), i && ((i = !1), s.forEach((e) => e()));
              };
            return Object.assign({}, n, {
              subscribe(e) {
                let t = n.subscribe(() => o && e());
                return (
                  s.add(e),
                  () => {
                    t(), s.delete(e);
                  }
                );
              },
              dispatch(e) {
                try {
                  return (
                    (i = !(o = !e?.meta?.RTK_autoBatch)) &&
                      !a &&
                      ((a = !0), l(c)),
                    n.dispatch(e)
                  );
                } finally {
                  o = !0;
                }
              },
            });
          },
        m = (e) =>
          function (t) {
            let { autoBatch: r = !0 } = t ?? {},
              n = new u(e);
            return r && n.push(f("object" == typeof r ? r : void 0)), n;
          };
      function b(e) {
        let t, r;
        let o = d(),
          {
            reducer: i,
            middleware: s,
            devTools: l = !0,
            preloadedState: c,
            enhancers: u,
          } = e || {};
        if ("function" == typeof i) t = i;
        else if ((0, n.Qd)(i)) t = (0, n.HY)(i);
        else throw Error(T(1));
        r = "function" == typeof s ? s(o) : o();
        let p = n.Zz;
        l && (p = a({ trace: !1, ...("object" == typeof l && l) }));
        let h = m((0, n.Tw)(...r)),
          f = p(...("function" == typeof u ? u(h) : h()));
        return (0, n.y$)(t, c, f);
      }
      var w = (e, t) => (s(e) ? e.match(t) : e(t)),
        g = (e = 21) => {
          let t = "",
            r = e;
          for (; r--; )
            t +=
              "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW"[
                (64 * Math.random()) | 0
              ];
          return t;
        },
        y = ["name", "message", "stack", "code"],
        x = ((e) => (
          (e.reducer = "reducer"),
          (e.reducerWithPrepare = "reducerWithPrepare"),
          (e.asyncThunk = "asyncThunk"),
          e
        ))(x || {}),
        v = class {
          constructor(e) {
            (this.code = e), (this.message = `task cancelled (reason: ${e})`);
          }
          name = "TaskAbortError";
          message;
        },
        E = (e, t) => {
          if ("function" != typeof e) throw TypeError(T(32));
        },
        k = () => {},
        C = (e, t = k) => (e.catch(t), e),
        _ = (e, t) => (
          e.addEventListener("abort", t, { once: !0 }),
          () => e.removeEventListener("abort", t)
        ),
        O = (e, t) => {
          let r = e.signal;
          r.aborted ||
            ("reason" in r ||
              Object.defineProperty(r, "reason", {
                enumerable: !0,
                value: t,
                configurable: !0,
                writable: !0,
              }),
            e.abort(t));
        },
        q = (e) => {
          if (e.aborted) {
            let { reason: t } = e;
            throw new v(t);
          }
        },
        F = (e) => (t) =>
          C(
            (function (e, t) {
              let r = k;
              return new Promise((n, o) => {
                let i = () => o(new v(e.reason));
                if (e.aborted) {
                  i();
                  return;
                }
                (r = _(e, i)), t.finally(() => r()).then(n, o);
              }).finally(() => {
                r = k;
              });
            })(e, t).then((t) => (q(e), t))
          ),
        { assign: P } = Object,
        j = "listenerMiddleware",
        B = (e) => {
          let {
            type: t,
            actionCreator: r,
            matcher: n,
            predicate: o,
            effect: i,
          } = e;
          if (t) o = l(t).match;
          else if (r) (t = r.type), (o = r.match);
          else if (n) o = n;
          else if (o);
          else throw Error(T(21));
          return E(i, "options.listener"), { predicate: o, type: t, effect: i };
        },
        A = P(
          (e) => {
            let { type: t, predicate: r, effect: n } = B(e);
            return {
              id: g(),
              effect: n,
              type: t,
              predicate: r,
              pending: new Set(),
              unsubscribe: () => {
                throw Error(T(22));
              },
            };
          },
          { withTypes: () => A }
        ),
        M = P(l(`${j}/add`), { withTypes: () => M }),
        D = P(l(`${j}/remove`), { withTypes: () => D }),
        Q = Symbol.for("rtk-state-proxy-original");
      function T(e) {
        return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
      }
    },
    16977: (e, t, r) => {
      "use strict";
      r.d(t, { E: () => m });
      var n = r(84403),
        o = r(47702),
        i = r(15586),
        a = r(99323),
        s = class extends a.Q {
          constructor(e = {}) {
            super(), (this.config = e), (this.#e = new Map());
          }
          #e;
          build(e, t, r) {
            let i = t.queryKey,
              a = t.queryHash ?? (0, n.F$)(i, t),
              s = this.get(a);
            return (
              s ||
                ((s = new o.X({
                  cache: this,
                  queryKey: i,
                  queryHash: a,
                  options: e.defaultQueryOptions(t),
                  state: r,
                  defaultOptions: e.getQueryDefaults(i),
                })),
                this.add(s)),
              s
            );
          }
          add(e) {
            this.#e.has(e.queryHash) ||
              (this.#e.set(e.queryHash, e),
              this.notify({ type: "added", query: e }));
          }
          remove(e) {
            let t = this.#e.get(e.queryHash);
            t &&
              (e.destroy(),
              t === e && this.#e.delete(e.queryHash),
              this.notify({ type: "removed", query: e }));
          }
          clear() {
            i.j.batch(() => {
              this.getAll().forEach((e) => {
                this.remove(e);
              });
            });
          }
          get(e) {
            return this.#e.get(e);
          }
          getAll() {
            return [...this.#e.values()];
          }
          find(e) {
            let t = { exact: !0, ...e };
            return this.getAll().find((e) => (0, n.MK)(t, e));
          }
          findAll(e = {}) {
            let t = this.getAll();
            return Object.keys(e).length > 0
              ? t.filter((t) => (0, n.MK)(e, t))
              : t;
          }
          notify(e) {
            i.j.batch(() => {
              this.listeners.forEach((t) => {
                t(e);
              });
            });
          }
          onFocus() {
            i.j.batch(() => {
              this.getAll().forEach((e) => {
                e.onFocus();
              });
            });
          }
          onOnline() {
            i.j.batch(() => {
              this.getAll().forEach((e) => {
                e.onOnline();
              });
            });
          }
        },
        l = r(1049),
        c = class extends a.Q {
          constructor(e = {}) {
            super(),
              (this.config = e),
              (this.#t = new Map()),
              (this.#r = Date.now());
          }
          #t;
          #r;
          build(e, t, r) {
            let n = new l.s({
              mutationCache: this,
              mutationId: ++this.#r,
              options: e.defaultMutationOptions(t),
              state: r,
            });
            return this.add(n), n;
          }
          add(e) {
            let t = u(e),
              r = this.#t.get(t) ?? [];
            r.push(e),
              this.#t.set(t, r),
              this.notify({ type: "added", mutation: e });
          }
          remove(e) {
            let t = u(e);
            if (this.#t.has(t)) {
              let r = this.#t.get(t)?.filter((t) => t !== e);
              r && (0 === r.length ? this.#t.delete(t) : this.#t.set(t, r));
            }
            this.notify({ type: "removed", mutation: e });
          }
          canRun(e) {
            let t = this.#t
              .get(u(e))
              ?.find((e) => "pending" === e.state.status);
            return !t || t === e;
          }
          runNext(e) {
            let t = this.#t.get(u(e))?.find((t) => t !== e && t.state.isPaused);
            return t?.continue() ?? Promise.resolve();
          }
          clear() {
            i.j.batch(() => {
              this.getAll().forEach((e) => {
                this.remove(e);
              });
            });
          }
          getAll() {
            return [...this.#t.values()].flat();
          }
          find(e) {
            let t = { exact: !0, ...e };
            return this.getAll().find((e) => (0, n.nJ)(t, e));
          }
          findAll(e = {}) {
            return this.getAll().filter((t) => (0, n.nJ)(e, t));
          }
          notify(e) {
            i.j.batch(() => {
              this.listeners.forEach((t) => {
                t(e);
              });
            });
          }
          resumePausedMutations() {
            let e = this.getAll().filter((e) => e.state.isPaused);
            return i.j.batch(() =>
              Promise.all(e.map((e) => e.continue().catch(n.lQ)))
            );
          }
        };
      function u(e) {
        return e.options.scope?.id ?? String(e.mutationId);
      }
      var d = r(34017),
        p = r(38248);
      function h(e) {
        return {
          onFetch: (t, r) => {
            let o = t.options,
              i = t.fetchOptions?.meta?.fetchMore?.direction,
              a = t.state.data?.pages || [],
              s = t.state.data?.pageParams || [],
              l = { pages: [], pageParams: [] },
              c = 0,
              u = async () => {
                let r = !1,
                  u = (e) => {
                    Object.defineProperty(e, "signal", {
                      enumerable: !0,
                      get: () => (
                        t.signal.aborted
                          ? (r = !0)
                          : t.signal.addEventListener("abort", () => {
                              r = !0;
                            }),
                        t.signal
                      ),
                    });
                  },
                  d = (0, n.ZM)(t.options, t.fetchOptions),
                  p = async (e, o, i) => {
                    if (r) return Promise.reject();
                    if (null == o && e.pages.length) return Promise.resolve(e);
                    let a = {
                      queryKey: t.queryKey,
                      pageParam: o,
                      direction: i ? "backward" : "forward",
                      meta: t.options.meta,
                    };
                    u(a);
                    let s = await d(a),
                      { maxPages: l } = t.options,
                      c = i ? n.ZZ : n.y9;
                    return {
                      pages: c(e.pages, s, l),
                      pageParams: c(e.pageParams, o, l),
                    };
                  };
                if (i && a.length) {
                  let e = "backward" === i,
                    t = { pages: a, pageParams: s },
                    r = (
                      e
                        ? function (e, { pages: t, pageParams: r }) {
                            return t.length > 0
                              ? e.getPreviousPageParam?.(t[0], t, r[0], r)
                              : void 0;
                          }
                        : f
                    )(o, t);
                  l = await p(t, r, e);
                } else {
                  let t = e ?? a.length;
                  do {
                    let e = 0 === c ? s[0] ?? o.initialPageParam : f(o, l);
                    if (c > 0 && null == e) break;
                    (l = await p(l, e)), c++;
                  } while (c < t);
                }
                return l;
              };
            t.options.persister
              ? (t.fetchFn = () =>
                  t.options.persister?.(
                    u,
                    {
                      queryKey: t.queryKey,
                      meta: t.options.meta,
                      signal: t.signal,
                    },
                    r
                  ))
              : (t.fetchFn = u);
          },
        };
      }
      function f(e, { pages: t, pageParams: r }) {
        let n = t.length - 1;
        return t.length > 0 ? e.getNextPageParam(t[n], t, r[n], r) : void 0;
      }
      var m = class {
        #n;
        #o;
        #i;
        #a;
        #s;
        #l;
        #c;
        #u;
        constructor(e = {}) {
          (this.#n = e.queryCache || new s()),
            (this.#o = e.mutationCache || new c()),
            (this.#i = e.defaultOptions || {}),
            (this.#a = new Map()),
            (this.#s = new Map()),
            (this.#l = 0);
        }
        mount() {
          this.#l++,
            1 === this.#l &&
              ((this.#c = d.m.subscribe(async (e) => {
                e && (await this.resumePausedMutations(), this.#n.onFocus());
              })),
              (this.#u = p.t.subscribe(async (e) => {
                e && (await this.resumePausedMutations(), this.#n.onOnline());
              })));
        }
        unmount() {
          this.#l--,
            0 === this.#l &&
              (this.#c?.(),
              (this.#c = void 0),
              this.#u?.(),
              (this.#u = void 0));
        }
        isFetching(e) {
          return this.#n.findAll({ ...e, fetchStatus: "fetching" }).length;
        }
        isMutating(e) {
          return this.#o.findAll({ ...e, status: "pending" }).length;
        }
        getQueryData(e) {
          let t = this.defaultQueryOptions({ queryKey: e });
          return this.#n.get(t.queryHash)?.state.data;
        }
        ensureQueryData(e) {
          let t = this.getQueryData(e.queryKey);
          if (void 0 === t) return this.fetchQuery(e);
          {
            let r = this.defaultQueryOptions(e),
              o = this.#n.build(this, r);
            return (
              e.revalidateIfStale &&
                o.isStaleByTime((0, n.d2)(r.staleTime, o)) &&
                this.prefetchQuery(r),
              Promise.resolve(t)
            );
          }
        }
        getQueriesData(e) {
          return this.#n
            .findAll(e)
            .map(({ queryKey: e, state: t }) => [e, t.data]);
        }
        setQueryData(e, t, r) {
          let o = this.defaultQueryOptions({ queryKey: e }),
            i = this.#n.get(o.queryHash),
            a = i?.state.data,
            s = (0, n.Zw)(t, a);
          if (void 0 !== s)
            return this.#n.build(this, o).setData(s, { ...r, manual: !0 });
        }
        setQueriesData(e, t, r) {
          return i.j.batch(() =>
            this.#n
              .findAll(e)
              .map(({ queryKey: e }) => [e, this.setQueryData(e, t, r)])
          );
        }
        getQueryState(e) {
          let t = this.defaultQueryOptions({ queryKey: e });
          return this.#n.get(t.queryHash)?.state;
        }
        removeQueries(e) {
          let t = this.#n;
          i.j.batch(() => {
            t.findAll(e).forEach((e) => {
              t.remove(e);
            });
          });
        }
        resetQueries(e, t) {
          let r = this.#n,
            n = { type: "active", ...e };
          return i.j.batch(
            () => (
              r.findAll(e).forEach((e) => {
                e.reset();
              }),
              this.refetchQueries(n, t)
            )
          );
        }
        cancelQueries(e = {}, t = {}) {
          let r = { revert: !0, ...t };
          return Promise.all(
            i.j.batch(() => this.#n.findAll(e).map((e) => e.cancel(r)))
          )
            .then(n.lQ)
            .catch(n.lQ);
        }
        invalidateQueries(e = {}, t = {}) {
          return i.j.batch(() => {
            if (
              (this.#n.findAll(e).forEach((e) => {
                e.invalidate();
              }),
              "none" === e.refetchType)
            )
              return Promise.resolve();
            let r = { ...e, type: e.refetchType ?? e.type ?? "active" };
            return this.refetchQueries(r, t);
          });
        }
        refetchQueries(e = {}, t) {
          let r = { ...t, cancelRefetch: t?.cancelRefetch ?? !0 };
          return Promise.all(
            i.j.batch(() =>
              this.#n
                .findAll(e)
                .filter((e) => !e.isDisabled())
                .map((e) => {
                  let t = e.fetch(void 0, r);
                  return (
                    r.throwOnError || (t = t.catch(n.lQ)),
                    "paused" === e.state.fetchStatus ? Promise.resolve() : t
                  );
                })
            )
          ).then(n.lQ);
        }
        fetchQuery(e) {
          let t = this.defaultQueryOptions(e);
          void 0 === t.retry && (t.retry = !1);
          let r = this.#n.build(this, t);
          return r.isStaleByTime((0, n.d2)(t.staleTime, r))
            ? r.fetch(t)
            : Promise.resolve(r.state.data);
        }
        prefetchQuery(e) {
          return this.fetchQuery(e).then(n.lQ).catch(n.lQ);
        }
        fetchInfiniteQuery(e) {
          return (e.behavior = h(e.pages)), this.fetchQuery(e);
        }
        prefetchInfiniteQuery(e) {
          return this.fetchInfiniteQuery(e).then(n.lQ).catch(n.lQ);
        }
        ensureInfiniteQueryData(e) {
          return (e.behavior = h(e.pages)), this.ensureQueryData(e);
        }
        resumePausedMutations() {
          return p.t.isOnline()
            ? this.#o.resumePausedMutations()
            : Promise.resolve();
        }
        getQueryCache() {
          return this.#n;
        }
        getMutationCache() {
          return this.#o;
        }
        getDefaultOptions() {
          return this.#i;
        }
        setDefaultOptions(e) {
          this.#i = e;
        }
        setQueryDefaults(e, t) {
          this.#a.set((0, n.EN)(e), { queryKey: e, defaultOptions: t });
        }
        getQueryDefaults(e) {
          let t = [...this.#a.values()],
            r = {};
          return (
            t.forEach((t) => {
              (0, n.Cp)(e, t.queryKey) && (r = { ...r, ...t.defaultOptions });
            }),
            r
          );
        }
        setMutationDefaults(e, t) {
          this.#s.set((0, n.EN)(e), { mutationKey: e, defaultOptions: t });
        }
        getMutationDefaults(e) {
          let t = [...this.#s.values()],
            r = {};
          return (
            t.forEach((t) => {
              (0, n.Cp)(e, t.mutationKey) &&
                (r = { ...r, ...t.defaultOptions });
            }),
            r
          );
        }
        defaultQueryOptions(e) {
          if (e._defaulted) return e;
          let t = {
            ...this.#i.queries,
            ...this.getQueryDefaults(e.queryKey),
            ...e,
            _defaulted: !0,
          };
          return (
            t.queryHash || (t.queryHash = (0, n.F$)(t.queryKey, t)),
            void 0 === t.refetchOnReconnect &&
              (t.refetchOnReconnect = "always" !== t.networkMode),
            void 0 === t.throwOnError && (t.throwOnError = !!t.suspense),
            !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
            !0 !== t.enabled && t.queryFn === n.hT && (t.enabled = !1),
            t
          );
        }
        defaultMutationOptions(e) {
          return e?._defaulted
            ? e
            : {
                ...this.#i.mutations,
                ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
                ...e,
                _defaulted: !0,
              };
        }
        clear() {
          this.#n.clear(), this.#o.clear();
        }
      };
    },
    5647: (e, t, r) => {
      "use strict";
      function n(e) {
        return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
      }
      r.d(t, {
        HY: () => c,
        Qd: () => s,
        Tw: () => d,
        Zz: () => u,
        ve: () => p,
        y$: () => l,
      });
      var o =
          ("function" == typeof Symbol && Symbol.observable) || "@@observable",
        i = () => Math.random().toString(36).substring(7).split("").join("."),
        a = {
          INIT: `@@redux/INIT${i()}`,
          REPLACE: `@@redux/REPLACE${i()}`,
          PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${i()}`,
        };
      function s(e) {
        if ("object" != typeof e || null === e) return !1;
        let t = e;
        for (; null !== Object.getPrototypeOf(t); )
          t = Object.getPrototypeOf(t);
        return (
          Object.getPrototypeOf(e) === t || null === Object.getPrototypeOf(e)
        );
      }
      function l(e, t, r) {
        if ("function" != typeof e) throw Error(n(2));
        if (
          ("function" == typeof t && "function" == typeof r) ||
          ("function" == typeof r && "function" == typeof arguments[3])
        )
          throw Error(n(0));
        if (
          ("function" == typeof t && void 0 === r && ((r = t), (t = void 0)),
          void 0 !== r)
        ) {
          if ("function" != typeof r) throw Error(n(1));
          return r(l)(e, t);
        }
        let i = e,
          c = t,
          u = new Map(),
          d = u,
          p = 0,
          h = !1;
        function f() {
          d === u &&
            ((d = new Map()),
            u.forEach((e, t) => {
              d.set(t, e);
            }));
        }
        function m() {
          if (h) throw Error(n(3));
          return c;
        }
        function b(e) {
          if ("function" != typeof e) throw Error(n(4));
          if (h) throw Error(n(5));
          let t = !0;
          f();
          let r = p++;
          return (
            d.set(r, e),
            function () {
              if (t) {
                if (h) throw Error(n(6));
                (t = !1), f(), d.delete(r), (u = null);
              }
            }
          );
        }
        function w(e) {
          if (!s(e)) throw Error(n(7));
          if (void 0 === e.type) throw Error(n(8));
          if ("string" != typeof e.type) throw Error(n(17));
          if (h) throw Error(n(9));
          try {
            (h = !0), (c = i(c, e));
          } finally {
            h = !1;
          }
          return (
            (u = d).forEach((e) => {
              e();
            }),
            e
          );
        }
        return (
          w({ type: a.INIT }),
          {
            dispatch: w,
            subscribe: b,
            getState: m,
            replaceReducer: function (e) {
              if ("function" != typeof e) throw Error(n(10));
              (i = e), w({ type: a.REPLACE });
            },
            [o]: function () {
              return {
                subscribe(e) {
                  if ("object" != typeof e || null === e) throw Error(n(11));
                  function t() {
                    e.next && e.next(m());
                  }
                  return t(), { unsubscribe: b(t) };
                },
                [o]() {
                  return this;
                },
              };
            },
          }
        );
      }
      function c(e) {
        let t;
        let r = Object.keys(e),
          o = {};
        for (let t = 0; t < r.length; t++) {
          let n = r[t];
          "function" == typeof e[n] && (o[n] = e[n]);
        }
        let i = Object.keys(o);
        try {
          !(function (e) {
            Object.keys(e).forEach((t) => {
              let r = e[t];
              if (void 0 === r(void 0, { type: a.INIT })) throw Error(n(12));
              if (void 0 === r(void 0, { type: a.PROBE_UNKNOWN_ACTION() }))
                throw Error(n(13));
            });
          })(o);
        } catch (e) {
          t = e;
        }
        return function (e = {}, r) {
          if (t) throw t;
          let a = !1,
            s = {};
          for (let t = 0; t < i.length; t++) {
            let l = i[t],
              c = o[l],
              u = e[l],
              d = c(u, r);
            if (void 0 === d) throw (r && r.type, Error(n(14)));
            (s[l] = d), (a = a || d !== u);
          }
          return (a = a || i.length !== Object.keys(e).length) ? s : e;
        };
      }
      function u(...e) {
        return 0 === e.length
          ? (e) => e
          : 1 === e.length
          ? e[0]
          : e.reduce(
              (e, t) =>
                (...r) =>
                  e(t(...r))
            );
      }
      function d(...e) {
        return (t) => (r, o) => {
          let i = t(r, o),
            a = () => {
              throw Error(n(15));
            },
            s = { getState: i.getState, dispatch: (e, ...t) => a(e, ...t) };
          return (
            (a = u(...e.map((e) => e(s)))(i.dispatch)), { ...i, dispatch: a }
          );
        };
      }
      function p(e) {
        return s(e) && "type" in e && "string" == typeof e.type;
      }
    },
    32969: (e, t, r) => {
      "use strict";
      r.d(t, { D: () => n });
      let n = (0, r(68275).x)({
        id: 42161,
        name: "Arbitrum One",
        nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: { default: { http: ["https://arb1.arbitrum.io/rpc"] } },
        blockExplorers: {
          default: {
            name: "Arbiscan",
            url: "https://arbiscan.io",
            apiUrl: "https://api.arbiscan.io/api",
          },
        },
        contracts: {
          multicall3: {
            address: "0xca11bde05977b3631167028862be2a173976ca11",
            blockCreated: 7654707,
          },
        },
      });
    },
    2554: (e, t, r) => {
      "use strict";
      r.d(t, { E: () => o });
      var n = r(67428);
      let o = (0, r(68275).x)({
        ...n.o,
        id: 8453,
        name: "Base",
        nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: { default: { http: ["https://mainnet.base.org"] } },
        blockExplorers: {
          default: {
            name: "Basescan",
            url: "https://basescan.org",
            apiUrl: "https://api.basescan.org/api",
          },
        },
        contracts: {
          ...n.o.contracts,
          disputeGameFactory: {
            1: { address: "0x43edB88C4B80fDD2AdFF2412A7BebF9dF42cB40e" },
          },
          l2OutputOracle: {
            1: { address: "0x56315b90c40730925ec5485cf004d835058518A0" },
          },
          multicall3: {
            address: "0xca11bde05977b3631167028862be2a173976ca11",
            blockCreated: 5022,
          },
          portal: {
            1: {
              address: "0x49048044D57e1C92A77f79988d21Fa8fAF74E97e",
              blockCreated: 0x10ac19f,
            },
          },
          l1StandardBridge: {
            1: {
              address: "0x3154Cf16ccdb4C6d922629664174b904d80F2C35",
              blockCreated: 0x10ac19f,
            },
          },
        },
        sourceId: 1,
      });
    },
    53453: (e, t, r) => {
      "use strict";
      r.d(t, { N: () => n });
      let n = (0, r(68275).x)({
        id: 56,
        name: "BNB Smart Chain",
        nativeCurrency: { decimals: 18, name: "BNB", symbol: "BNB" },
        rpcUrls: { default: { http: ["https://rpc.ankr.com/bsc"] } },
        blockExplorers: {
          default: {
            name: "BscScan",
            url: "https://bscscan.com",
            apiUrl: "https://api.bscscan.com/api",
          },
        },
        contracts: {
          multicall3: {
            address: "0xca11bde05977b3631167028862be2a173976ca11",
            blockCreated: 0xf2f12c,
          },
        },
      });
    },
    10317: (e, t, r) => {
      "use strict";
      r.d(t, { R: () => o });
      var n = r(67428);
      let o = (0, r(68275).x)({
        ...n.o,
        id: 10,
        name: "OP Mainnet",
        nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: { default: { http: ["https://mainnet.optimism.io"] } },
        blockExplorers: {
          default: {
            name: "Optimism Explorer",
            url: "https://optimistic.etherscan.io",
            apiUrl: "https://api-optimistic.etherscan.io/api",
          },
        },
        contracts: {
          ...n.o.contracts,
          disputeGameFactory: {
            1: { address: "0xe5965Ab5962eDc7477C8520243A95517CD252fA9" },
          },
          l2OutputOracle: {
            1: { address: "0xdfe97868233d1aa22e815a266982f2cf17685a27" },
          },
          multicall3: {
            address: "0xca11bde05977b3631167028862be2a173976ca11",
            blockCreated: 4286263,
          },
          portal: {
            1: { address: "0xbEb5Fc579115071764c7423A4f12eDde41f106Ed" },
          },
          l1StandardBridge: {
            1: { address: "0x99C9fc46f92E8a1c0deC1b1747d010903E884bE1" },
          },
        },
        sourceId: 1,
      });
    },
    67428: (e, t, r) => {
      "use strict";
      r.d(t, { o: () => B });
      var n = r(45732),
        o = r(55878),
        i = r(6035),
        a = r(68613);
      let s = {
        block: (0, o.R)({
          format: (e) => ({
            transactions: e.transactions?.map((e) => {
              if ("string" == typeof e) return e;
              let t = i.uP(e);
              return (
                "0x7e" === t.typeHex &&
                  ((t.isSystemTx = e.isSystemTx),
                  (t.mint = e.mint ? n.uU(e.mint) : void 0),
                  (t.sourceHash = e.sourceHash),
                  (t.type = "deposit")),
                t
              );
            }),
            stateRoot: e.stateRoot,
          }),
        }),
        transaction: (0, i.gU)({
          format(e) {
            let t = {};
            return (
              "0x7e" === e.type &&
                ((t.isSystemTx = e.isSystemTx),
                (t.mint = e.mint ? (0, n.uU)(e.mint) : void 0),
                (t.sourceHash = e.sourceHash),
                (t.type = "deposit")),
              t
            );
          },
        }),
        transactionReceipt: (0, a.WB)({
          format: (e) => ({
            l1GasPrice: e.l1GasPrice ? (0, n.uU)(e.l1GasPrice) : null,
            l1GasUsed: e.l1GasUsed ? (0, n.uU)(e.l1GasUsed) : null,
            l1Fee: e.l1Fee ? (0, n.uU)(e.l1Fee) : null,
            l1FeeScalar: e.l1FeeScalar ? Number(e.l1FeeScalar) : null,
          }),
        }),
      };
      var l = r(61117),
        c = r(34354),
        u = r(16704),
        d = r(98979),
        p = r(15456),
        h = r(45757),
        f = r(73492),
        m = r(94949),
        b = r(55512),
        w = r(43279),
        g = r(67368),
        y = r(6999),
        x = r(26542),
        v = r(80477),
        E = r(20624),
        k = r(89780),
        C = r(87939),
        _ = r(91149),
        O = r(22162);
      function q(e) {
        let { chainId: t, maxPriorityFeePerGas: r, maxFeePerGas: n, to: o } = e;
        if (t <= 0) throw new k.qD({ chainId: t });
        if (o && !(0, c.P)(o)) throw new l.M({ address: o });
        if (n && n > x.Ao) throw new C.BG({ maxFeePerGas: n });
        if (r && n && r > n)
          throw new C.lN({ maxFeePerGas: n, maxPriorityFeePerGas: r });
      }
      var F = r(75086);
      function P(e) {
        if (!e || 0 === e.length) return [];
        let t = [];
        for (let r = 0; r < e.length; r++) {
          let { address: n, storageKeys: o } = e[r];
          for (let e = 0; e < o.length; e++)
            if (o[e].length - 2 != 64) throw new h.fZ({ storageKey: o[e] });
          if (!(0, c.P)(n, { strict: !1 })) throw new l.M({ address: n });
          t.push([n, o]);
        }
        return t;
      }
      function j(e, t) {
        let r = t ?? e,
          { v: n, yParity: o } = r;
        if (void 0 === r.r || void 0 === r.s || (void 0 === n && void 0 === o))
          return [];
        let i = (0, g.B)(r.r),
          a = (0, g.B)(r.s);
        return [
          "number" == typeof o
            ? o
              ? (0, d.nj)(1)
              : "0x"
            : 0n === n
            ? "0x"
            : 1n === n
            ? (0, d.nj)(1)
            : 27n === n
            ? "0x"
            : (0, d.nj)(1),
          "0x00" === i ? "0x" : i,
          "0x00" === a ? "0x" : a,
        ];
      }
      let B = {
        contracts: {
          gasPriceOracle: {
            address: "0x420000000000000000000000000000000000000F",
          },
          l1Block: { address: "0x4200000000000000000000000000000000000015" },
          l2CrossDomainMessenger: {
            address: "0x4200000000000000000000000000000000000007",
          },
          l2Erc721Bridge: {
            address: "0x4200000000000000000000000000000000000014",
          },
          l2StandardBridge: {
            address: "0x4200000000000000000000000000000000000010",
          },
          l2ToL1MessagePasser: {
            address: "0x4200000000000000000000000000000000000016",
          },
        },
        formatters: s,
        serializers: {
          transaction: function (e, t) {
            return "deposit" === e.type || void 0 !== e.sourceHash
              ? (function (e) {
                  !(function (e) {
                    let { from: t, to: r } = e;
                    if (t && !(0, c.P)(t)) throw new l.M({ address: t });
                    if (r && !(0, c.P)(r)) throw new l.M({ address: r });
                  })(e);
                  let {
                      sourceHash: t,
                      data: r,
                      from: n,
                      gas: o,
                      isSystemTx: i,
                      mint: a,
                      to: s,
                      value: h,
                    } = e,
                    f = [
                      t,
                      n,
                      s ?? "0x",
                      a ? (0, d.nj)(a) : "0x",
                      h ? (0, d.nj)(h) : "0x",
                      o ? (0, d.nj)(o) : "0x",
                      i ? "0x1" : "0x",
                      r ?? "0x",
                    ];
                  return (0, u.aP)(["0x7e", (0, p.EQ)(f)]);
                })(e)
              : (function (e, t) {
                  let r = (0, F.L)(e);
                  return "eip1559" === r
                    ? (function (e, t) {
                        let {
                          chainId: r,
                          gas: n,
                          nonce: o,
                          to: i,
                          value: a,
                          maxFeePerGas: s,
                          maxPriorityFeePerGas: l,
                          accessList: c,
                          data: h,
                        } = e;
                        q(e);
                        let f = P(c),
                          m = [
                            (0, d.nj)(r),
                            o ? (0, d.nj)(o) : "0x",
                            l ? (0, d.nj)(l) : "0x",
                            s ? (0, d.nj)(s) : "0x",
                            n ? (0, d.nj)(n) : "0x",
                            i ?? "0x",
                            a ? (0, d.nj)(a) : "0x",
                            h ?? "0x",
                            f,
                            ...j(e, t),
                          ];
                        return (0, u.aP)(["0x02", (0, p.EQ)(m)]);
                      })(e, t)
                    : "eip2930" === r
                    ? (function (e, t) {
                        let {
                          chainId: r,
                          gas: n,
                          data: o,
                          nonce: i,
                          to: a,
                          value: s,
                          accessList: h,
                          gasPrice: f,
                        } = e;
                        !(function (e) {
                          let {
                            chainId: t,
                            maxPriorityFeePerGas: r,
                            gasPrice: n,
                            maxFeePerGas: o,
                            to: i,
                          } = e;
                          if (t <= 0) throw new k.qD({ chainId: t });
                          if (i && !(0, c.P)(i)) throw new l.M({ address: i });
                          if (r || o)
                            throw new v.C(
                              "`maxFeePerGas`/`maxPriorityFeePerGas` is not a valid EIP-2930 Transaction attribute."
                            );
                          if (n && n > x.Ao)
                            throw new C.BG({ maxFeePerGas: n });
                        })(e);
                        let m = P(h),
                          b = [
                            (0, d.nj)(r),
                            i ? (0, d.nj)(i) : "0x",
                            f ? (0, d.nj)(f) : "0x",
                            n ? (0, d.nj)(n) : "0x",
                            a ?? "0x",
                            s ? (0, d.nj)(s) : "0x",
                            o ?? "0x",
                            m,
                            ...j(e, t),
                          ];
                        return (0, u.aP)(["0x01", (0, p.EQ)(b)]);
                      })(e, t)
                    : "eip4844" === r
                    ? (function (e, t) {
                        let {
                          chainId: r,
                          gas: o,
                          nonce: i,
                          to: a,
                          value: s,
                          maxFeePerBlobGas: l,
                          maxFeePerGas: c,
                          maxPriorityFeePerGas: h,
                          accessList: g,
                          data: x,
                        } = e;
                        !(function (e) {
                          let { blobVersionedHashes: t } = e;
                          if (t) {
                            if (0 === t.length) throw new E.zF();
                            for (let e of t) {
                              let t = (0, _.E)(e),
                                r = (0, n.ME)((0, O.di)(e, 0, 1));
                              if (32 !== t)
                                throw new E.uP({ hash: e, size: t });
                              if (r !== y.E)
                                throw new E.PK({ hash: e, version: r });
                            }
                          }
                          q(e);
                        })(e);
                        let v = e.blobVersionedHashes,
                          k = e.sidecars;
                        if (e.blobs && (void 0 === v || void 0 === k)) {
                          let t =
                              "string" == typeof e.blobs[0]
                                ? e.blobs
                                : e.blobs.map((e) => (0, d.My)(e)),
                            r = e.kzg,
                            n = (0, f.S)({ blobs: t, kzg: r });
                          if (
                            (void 0 === v && (v = (0, b.d)({ commitments: n })),
                            void 0 === k)
                          ) {
                            let e = (0, m.t)({
                              blobs: t,
                              commitments: n,
                              kzg: r,
                            });
                            k = (0, w.T)({
                              blobs: t,
                              commitments: n,
                              proofs: e,
                            });
                          }
                        }
                        let C = P(g),
                          F = [
                            (0, d.nj)(r),
                            i ? (0, d.nj)(i) : "0x",
                            h ? (0, d.nj)(h) : "0x",
                            c ? (0, d.nj)(c) : "0x",
                            o ? (0, d.nj)(o) : "0x",
                            a ?? "0x",
                            s ? (0, d.nj)(s) : "0x",
                            x ?? "0x",
                            C,
                            l ? (0, d.nj)(l) : "0x",
                            v ?? [],
                            ...j(e, t),
                          ],
                          B = [],
                          A = [],
                          M = [];
                        if (k)
                          for (let e = 0; e < k.length; e++) {
                            let { blob: t, commitment: r, proof: n } = k[e];
                            B.push(t), A.push(r), M.push(n);
                          }
                        return (0, u.aP)([
                          "0x03",
                          k ? (0, p.EQ)([F, B, A, M]) : (0, p.EQ)(F),
                        ]);
                      })(e, t)
                    : "eip7702" === r
                    ? (function (e, t) {
                        let {
                          authorizationList: r,
                          chainId: n,
                          gas: o,
                          nonce: i,
                          to: a,
                          value: s,
                          maxFeePerGas: h,
                          maxPriorityFeePerGas: f,
                          accessList: m,
                          data: b,
                        } = e;
                        !(function (e) {
                          let { authorizationList: t } = e;
                          if (t)
                            for (let e of t) {
                              let { contractAddress: t, chainId: r } = e;
                              if (!(0, c.P)(t)) throw new l.M({ address: t });
                              if (r < 0) throw new k.qD({ chainId: r });
                            }
                          q(e);
                        })(e);
                        let w = P(m),
                          g = (function (e) {
                            if (!e || 0 === e.length) return [];
                            let t = [];
                            for (let r of e) {
                              let {
                                contractAddress: e,
                                chainId: n,
                                nonce: o,
                                ...i
                              } = r;
                              t.push([
                                n ? (0, d.nj)(n) : "0x",
                                e,
                                o ? (0, d.nj)(o) : "0x",
                                ...j({}, i),
                              ]);
                            }
                            return t;
                          })(r);
                        return (0, u.aP)([
                          "0x04",
                          (0, p.EQ)([
                            (0, d.nj)(n),
                            i ? (0, d.nj)(i) : "0x",
                            f ? (0, d.nj)(f) : "0x",
                            h ? (0, d.nj)(h) : "0x",
                            o ? (0, d.nj)(o) : "0x",
                            a ?? "0x",
                            s ? (0, d.nj)(s) : "0x",
                            b ?? "0x",
                            w,
                            g,
                            ...j(e, t),
                          ]),
                        ]);
                      })(e, t)
                    : (function (e, t) {
                        let {
                          chainId: r = 0,
                          gas: n,
                          data: o,
                          nonce: i,
                          to: a,
                          value: s,
                          gasPrice: u,
                        } = e;
                        !(function (e) {
                          let {
                            chainId: t,
                            maxPriorityFeePerGas: r,
                            gasPrice: n,
                            maxFeePerGas: o,
                            to: i,
                          } = e;
                          if (i && !(0, c.P)(i)) throw new l.M({ address: i });
                          if (void 0 !== t && t <= 0)
                            throw new k.qD({ chainId: t });
                          if (r || o)
                            throw new v.C(
                              "`maxFeePerGas`/`maxPriorityFeePerGas` is not a valid Legacy Transaction attribute."
                            );
                          if (n && n > x.Ao)
                            throw new C.BG({ maxFeePerGas: n });
                        })(e);
                        let f = [
                          i ? (0, d.nj)(i) : "0x",
                          u ? (0, d.nj)(u) : "0x",
                          n ? (0, d.nj)(n) : "0x",
                          a ?? "0x",
                          s ? (0, d.nj)(s) : "0x",
                          o ?? "0x",
                        ];
                        if (t) {
                          let e = (() => {
                              if (t.v >= 35n)
                                return (t.v - 35n) / 2n > 0
                                  ? t.v
                                  : 27n + (35n === t.v ? 0n : 1n);
                              if (r > 0)
                                return BigInt(2 * r) + BigInt(35n + t.v - 27n);
                              let e = 27n + (27n === t.v ? 0n : 1n);
                              if (t.v !== e) throw new h.zW({ v: t.v });
                              return e;
                            })(),
                            n = (0, g.B)(t.r),
                            o = (0, g.B)(t.s);
                          f = [
                            ...f,
                            (0, d.nj)(e),
                            "0x00" === n ? "0x" : n,
                            "0x00" === o ? "0x" : o,
                          ];
                        } else r > 0 && (f = [...f, (0, d.nj)(r), "0x", "0x"]);
                        return (0, p.EQ)(f);
                      })(e, t);
                })(e, t);
          },
        },
      };
    },
  },
]);
