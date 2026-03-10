(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [3116],
  {
    31882: (e, a, s) => {
      "use strict";
      s.d(a, { B: () => u });
      var i = s(95155),
        t = s(12115),
        n = s(8913);
      let l = (e) => {
        let { percentage: a } = e,
          s = (0, n.bg)("buyForm"),
          t = {
            width: `${a}%`,
            height: "100%",
            borderRadius: "10px",
            boxSizing: "border-box",
            border: "solid 2px white",
            transition: "width 0.3s ease",
            background: "rgb(247, 148, 29)",
          };
        return (0, i.jsxs)("div", {
          style: {
            position: "relative",
            width: "100%",
            height: 20,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            borderRadius: "10px",
            background: "#535660",
            padding: "1px 1px",
          },
          children: [
            (0, i.jsx)("div", { style: t }),
            (0, i.jsx)("div", {
              style: {
                position: "absolute",
                left: "50%",
                top: "50%",
                width: "max-content",
                fontWeight: 500,
                transform: "translate(-50%, -50%)",
                color: "white",
                fontSize: "12px",
              },
              children: s?.nextPriceAlert,
            }),
          ],
        });
      };
      var r = s(86014),
        c = s(36415),
        d = s(72822),
        o = s(42382),
        h = s(28242),
        g = s(82660),
        m = s(30015);
      s(86330), s(15846);
      let u = () => {
        let e = (0, n.bg)("buyForm"),
          a = (0, r.h)(),
          s = (0, d.V)(),
          u = c.yR[a],
          [p, f] = (0, t.useState)();
        (0, t.useEffect)(() => {
          f(u[0]), b(""), L("");
        }, [u]);
        let { days: x, hours: j, minutes: v, seconds: w } = (0, o.L4)(),
          [N, b] = (0, t.useState)(""),
          [k, y] = (0, t.useState)(!1);
        (0, t.useEffect)(() => {
          if (k) {
            let e = setTimeout(() => y(!1), 2e3);
            return () => clearTimeout(e);
          }
        }, [k]);
        let [_, L] = (0, t.useState)(""),
          z = async () => {
            k ||
              (y(!0),
              p.curr === c.pV.BNB || p.curr === c.pV.ETH
                ? await s?.buyTokensWithRef(_, "")
                : await s?.buyTokensUSDTWifRef(_, ""));
          },
          $ = (e) => {
            f(u[e]), b(""), L("");
          };
        return null;
      };
    },
    82660: (e, a, s) => {
      "use strict";
      s.d(a, { F: () => c });
      var i = s(95155),
        t = s(12115);
      s(66267);
      var n = s(86014),
        l = s(36415),
        r = s(8913);
      let c = (e) => {
        let { walletETH: a } = e,
          [s, c] = (0, t.useState)(!1),
          d = (0, r.bg)("buyForm");
        (0, n.h)();
        let o = d?.switchOption;
        return (0, i.jsx)("div", {
          className: "curr-dropdown-container",
          children: (0, i.jsxs)("button", {
            type: "button",
            onClick: () => {
              a.swicthNativeNetwork();
            },
            className: " curr-custom-dropdown",
            children: [
              " ",
              o,
              (0, i.jsx)("img", {
                style: { marginRight: 5 },
                src: l.ir.base.img,
                width: 20,
                height: 20,
              }),
              (0, i.jsx)("img", {
                style: { marginRight: 5 },
                src: l.ir.eth.img,
                width: 20,
                height: 20,
              }),
              (0, i.jsx)("img", {
                style: { marginRight: 5 },
                src: l.ir.bsc.img,
                width: 20,
                height: 20,
              }),
              (0, i.jsx)("img", {
                style: { marginRight: 5 },
                src: l.ir.op.img,
                width: 20,
                height: 20,
              }),
              (0, i.jsx)("img", {
                style: { marginRight: 5 },
                src: l.ir.arb.img,
                width: 20,
                height: 20,
              }),
            ],
          }),
        });
      };
    },
    59059: (e, a, s) => {
      "use strict";
      s.d(a, { w: () => c });
      var i = s(95155),
        t = s(12115),
        n = s(8913),
        l = s(59600),
        r = s.n(l);
      let c = () => {
        let [e, a] = (0, t.useState)(!1),
          s = (0, n.bg)("footer");
        return (0, i.jsx)("section", {
          id: "footer",
          className: r().container,
          children: (0, i.jsxs)("div", {
            className: r().mainContent,
            children: [
              (0, i.jsx)("p", { className: r().copyright, children: s?.desc }),
              (0, i.jsx)("p", {
                style: {
                  color: "#6b6a68ff",
                  marginRight: 30,
                  marginLeft: 30,
                  textAlign: "justify",
                },
                children: s?.content1,
              }),
              (0, i.jsx)("p", {
                className: r().copyright,
                children: s?.content2,
              }),
              (0, i.jsx)("img", {
                className: r().avatar,
                src: "/img/btchyper/logo-white.svg",
              }),
            ],
          }),
        });
      };
    },
    33840: (e, a, s) => {
      "use strict";
      s.d(a, { F: () => g });
      var i = s(95155),
        t = s(12115),
        n = s(8913),
        l = s(28242);
      s(87688), s(13476);
      var r = s(64276),
        c = s(35965),
        d = s(72822);
      let o = JSON.parse(
        '{"ar":{"flag":"fi fi-sa width-size","name":"العربية","selectLanguage":"","locale":"ar_SA"},"bn":{"flag":"fi fi-bd width-size","name":"বাংলা","selectLanguage":"","locale":"bn_BD"},"de":{"flag":"fi fi-de width-size","name":"Deutsch","selectLanguage":"","locale":"de_DE"},"el":{"flag":"fi fi-gr width-size","name":"Ελληνικά","selectLanguage":"","locale":"el_GR"},"en":{"flag":"fi fi-gb width-size","name":"English","selectLanguage":"","locale":"en_US"},"es":{"flag":"fi fi-es width-size","name":"Espa\xf1ol","selectLanguage":"","locale":"es_ES"},"fa":{"flag":"fi fi-ir width-size","name":"فارسی","selectLanguage":"","locale":"fa_IR"},"fr":{"flag":"fi fi-fr width-size","name":"Fran\xe7ais","selectLanguage":"","locale":"fr_FR"},"he":{"flag":"fi fi-il width-size","name":"עברית","selectLanguage":"","locale":"he_IL"},"hi":{"flag":"fi fi-in width-size","name":"हिन्दी","selectLanguage":"","locale":"hi_IN"},"id":{"flag":"fi fi-id width-size","name":"Bahasa Indonesia","selectLanguage":"","locale":"id_ID"},"it":{"flag":"fi fi-it width-size","name":"Italiano","selectLanguage":"","locale":"it_IT"},"jp":{"flag":"fi fi-jp width-size","name":"日本語","selectLanguage":"","locale":"ja_JP"},"ka":{"flag":"fi fi-ge width-size","name":"ქართული","selectLanguage":"","locale":"ka_GE"},"ko":{"flag":"fi fi-kr width-size","name":"한국어","selectLanguage":"","locale":"ko_KR"},"ms":{"flag":"fi fi-my width-size","name":"Bahasa Melayu","selectLanguage":"","locale":"ms_MY"},"nl":{"flag":"fi fi-nl width-size","name":"Nederlands","selectLanguage":"","locale":"nl_NL"},"pl":{"flag":"fi fi-pl width-size","name":"Polski","selectLanguage":"","locale":"pl_PL"},"pt":{"flag":"fi fi-pt width-size","name":"Portugu\xeas","selectLanguage":"","locale":"pt_PT"},"ru":{"flag":"fi fi-ru width-size","name":"Русский","selectLanguage":"","locale":"ru_RU"},"sv":{"flag":"fi fi-se width-size","name":"Svenska","selectLanguage":"","locale":"sv_SE"},"ta":{"flag":"fi fi-in width-size","name":"தமிழ்","selectLanguage":"","locale":"ta_IN"},"th":{"flag":"fi fi-th width-size","name":"ไทย","selectLanguage":"","locale":"th_TH"},"tr":{"flag":"fi fi-tr width-size","name":"T\xfcrk\xe7e","selectLanguage":"","locale":"tr_TR"},"uk":{"flag":"fi fi-ua width-size","name":"Українська","selectLanguage":"","locale":"uk_UA"},"vi":{"flag":"fi fi-vn width-size","name":"Tiếng Việt","selectLanguage":"","locale":"vi_VN"},"zh":{"flag":"fi fi-cn width-size","name":"中文","selectLanguage":"","locale":"zh_ZH"}}'
      );
      var h = s(78369);
      let g = (e) => {
        let { isStakingPage: a = !1 } = e,
          { openAccountModal: s } = (0, r.wL)(),
          g = (0, c.F)(),
          m = (0, n.ok)(),
          u = (0, h.u)(),
          p = (0, h.a)(),
          [f, x] = (0, t.useState)(!1),
          j = (0, n.bg)("nav"),
          v = (0, d.V)(),
          [w, N] = (0, t.useState)(!1),
          [b, k] = (0, t.useState)(!1),
          y = () => {
            N(!w);
          },
          _ = () => {
            k(!b);
          },
          L = async () => {
            g.address ? (y(), s()) : (y(), v?.connect());
          };
        return (
          (0, t.useEffect)(() => {
            let e = () => {
                u(window.innerWidth <= 1024);
              },
              a = () => {
                0 === window.scrollY ? x(!1) : x(!0);
              };
            return (
              e(),
              window.addEventListener("resize", e),
              window.addEventListener("scroll", a),
              () => {
                window.removeEventListener("resize", e),
                  window.removeEventListener("scroll", a);
              }
            );
          }, []),
          (0, i.jsxs)("nav", {
            className: `appnav-navbar sticky ${f ? "scrolled" : ""}`,
            children: [
              (0, i.jsxs)("div", {
                className: "nav-container",
                children: [
                  (0, i.jsxs)("div", {
                    className: "appnav-navbar-brand",
                    children: [
                      (0, i.jsx)("a", {
                        href: "/",
                        children: (0, i.jsx)("img", {
                          src: "/img/btchyper/logo.svg",
                          alt: "Brand Logo",
                          className: "appnav-logo",
                        }),
                      }),
                      (0, i.jsx)("button", {
                        className: "appnav-menu-toggle",
                        onClick: y,
                        children: (0, i.jsxs)("div", {
                          className: `appnav-hamburger ${
                            w ? "appnav-is-active" : ""
                          }`,
                          children: [
                            (0, i.jsx)("span", {}),
                            (0, i.jsx)("span", {}),
                            (0, i.jsx)("span", {}),
                          ],
                        }),
                      }),
                    ],
                  }),
                  (0, i.jsxs)("div", {
                    className: "appnav-navbar-right",
                    children: [
                      (0, i.jsxs)("div", {
                        className: "appnav-navbar-menu",
                        children: [
                          (0, i.jsx)("a", {
                            href: a ? `/${m}/#about` : "#about",
                            children: j?.about,
                          }),
                          "          ",
                          (0, i.jsx)("a", {
                            href: a ? `/${m}/#howtobuy` : "#howtobuy",
                            children: j?.howtobuy,
                          }),
                          (0, i.jsx)("a", {
                            href: a ? `/${m}/#tokenomics` : "#tokenomics",
                            children: j?.tokenomics,
                          }),
                          (0, i.jsx)("a", {
                            href: a ? `/${m}/#faqs` : "#faqs",
                            children: j?.faq,
                          }),
                          (0, i.jsx)("a", {
                            onClick: y,
                            href: "https://app.uniswap.org/swap?outputCurrency=0xf34e632cD8C856225c2a7447709Dc37040100014",
                            className: "buynowbtn",
                            target: "_blank",
                            children: "Buy Now",
                          }),
                        ],
                      }),
                      (0, i.jsx)("a", {
                        href: "https://x.com/hyper2eth",
                        target: "_blank",
                        children: (0, i.jsx)("img", {
                          src: "/img/btchyper/twitter.svg",
                          className: "appnav-social-icon",
                        }),
                      }),
                      (0, i.jsx)("a", {
                        href: "https://t.me/hyper2eth",
                        target: "_blank",
                        children: (0, i.jsx)("img", {
                          src: "/img/btchyper/telegram.svg",
                          className: "appnav-social-icon",
                        }),
                      }),
                    ],
                  }),
                ],
              }),
              p &&
                (0, i.jsxs)("div", {
                  className: `appnav-navbar-menu-mobile ${
                    w ? "appnav-is-active" : ""
                  }`,
                  children: [
                    (0, i.jsx)("a", { href: "/", children: j?.staking }),
                    (0, i.jsx)("a", {
                      onClick: y,
                      href: a ? `/${m}/#about` : "#about",
                      children: j?.about,
                    }),
                    (0, i.jsx)("a", {
                      onClick: y,
                      href: a ? `/${m}/#howtobuy` : "#howtobuy",
                      children: j?.howtobuy,
                    }),
                    (0, i.jsx)("a", {
                      onClick: y,
                      href: a ? `/${m}/#tokenomics` : "#tokenomics",
                      children: j?.tokenomics,
                    }),
                    (0, i.jsx)("a", {
                      onClick: y,
                      href: a ? `/${m}/#faqs` : "#faqs",
                      children: j?.faq,
                    }),
                    (0, i.jsx)("a", {
                      onClick: y,
                      href: "https://app.uniswap.org/swap?outputCurrency=0xf34e632cD8C856225c2a7447709Dc37040100014",
                      target: "_blank",
                      className: "buynowbtn",
                      children: "Buy Now",
                    }),
                    (0, i.jsxs)("div", {
                      className: "social-container",
                      children: [
                        (0, i.jsx)("a", {
                          href: "https://x.com/hyper2eth",
                          target: "_blank",
                          children: (0, i.jsx)("img", {
                            src: "/img/btchyper/twitter.svg",
                            className: "appnav-social-icon",
                          }),
                        }),
                        (0, i.jsx)("a", {
                          href: "https://t.me/hyper2eth",
                          target: "_blank",
                          children: (0, i.jsx)("img", {
                            src: "/img/btchyper/telegram.svg",
                            className: "appnav-social-icon",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
            ],
          })
        );
      };
    },
    8913: (e, a, s) => {
      "use strict";
      s.d(a, { YO: () => r, bg: () => n, ok: () => l });
      var i = s(83391),
        t = s(71551);
      let n = (e) => (0, i.d4)((0, t.cr)(e)),
        l = () => (0, i.d4)(t.wb),
        r = () => {
          let e = (0, i.wA)();
          return (a) => {
            e((0, t.xC)(a));
          };
        };
    },
    78369: (e, a, s) => {
      "use strict";
      s.d(a, { a: () => n, u: () => l });
      var i = s(83391),
        t = s(640);
      let n = () => (0, i.d4)(t.H6),
        l = () => {
          let e = (0, i.wA)();
          return (a) => {
            e((0, t.J0)(a));
          };
        };
    },
    22830: () => {},
    86330: () => {},
    15846: () => {},
    66267: () => {},
    87688: () => {},
    13476: () => {},
    59600: (e) => {
      e.exports = {
        container: "footer_container___35cj",
        mainContent: "footer_mainContent__aJeLl",
        copyright: "footer_copyright__HTDDo",
        avatar: "footer_avatar__Fr7dU",
      };
    },
  },
]);
