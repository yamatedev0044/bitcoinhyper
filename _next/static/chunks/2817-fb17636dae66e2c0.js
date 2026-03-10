(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [2817],
  {
    85458: (e, t, r) => {
      "use strict";
      function n(e) {
        var t = e.match(/^var\((.*)\)$/);
        return t ? t[1] : e;
      }
      function i(e, t) {
        var r = {};
        if ("object" == typeof t)
          !(function e(t, r) {
            var n =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : [],
              i = {};
            for (var o in t) {
              var s = t[o],
                a = [...n, o];
              "string" == typeof s || "number" == typeof s || null == s
                ? (i[o] = r(s, a))
                : "object" != typeof s || Array.isArray(s)
                ? console.warn(
                    'Skipping invalid key "'
                      .concat(
                        a.join("."),
                        '". Should be a string, number, null or object. Received: "'
                      )
                      .concat(Array.isArray(s) ? "Array" : typeof s, '"')
                  )
                : (i[o] = e(s, r, a));
            }
            return i;
          })(t, (t, i) => {
            null != t &&
              (r[
                n(
                  (function (e, t) {
                    var r = e;
                    for (var n of t) {
                      if (!(n in r))
                        throw Error(
                          "Path ".concat(
                            t.join(" -> "),
                            " does not exist in object"
                          )
                        );
                      r = r[n];
                    }
                    return r;
                  })(e, i)
                )
              ] = String(t));
          });
        else
          for (var i in e) {
            var o = e[i];
            null != o && (r[n(i)] = o);
          }
        return (
          Object.defineProperty(r, "toString", {
            value: function () {
              return Object.keys(this)
                .map((e) => "".concat(e, ":").concat(this[e]))
                .join(";");
            },
            writable: !1,
          }),
          r
        );
      }
      r.d(t, { D: () => i });
    },
    31566: (e, t, r) => {
      "use strict";
      function n(e, t) {
        var r = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var n = Object.getOwnPropertySymbols(e);
          t &&
            (n = n.filter(function (t) {
              return Object.getOwnPropertyDescriptor(e, t).enumerable;
            })),
            r.push.apply(r, n);
        }
        return r;
      }
      function i(e) {
        for (var t = 1; t < arguments.length; t++) {
          var r = null != arguments[t] ? arguments[t] : {};
          t % 2
            ? n(Object(r), !0).forEach(function (t) {
                !(function (e, t, r) {
                  var n;
                  (t =
                    "symbol" ==
                    typeof (n = (function (e, t) {
                      if ("object" != typeof e || !e) return e;
                      var r = e[Symbol.toPrimitive];
                      if (void 0 !== r) {
                        var n = r.call(e, t || "default");
                        if ("object" != typeof n) return n;
                        throw TypeError(
                          "@@toPrimitive must return a primitive value."
                        );
                      }
                      return ("string" === t ? String : Number)(e);
                    })(t, "string"))
                      ? n
                      : String(n)) in e
                    ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (e[t] = r);
                })(e, t, r[t]);
              })
            : Object.getOwnPropertyDescriptors
            ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
            : n(Object(r)).forEach(function (t) {
                Object.defineProperty(
                  e,
                  t,
                  Object.getOwnPropertyDescriptor(r, t)
                );
              });
        }
        return e;
      }
      r.d(t, { U: () => a });
      var o = (e) =>
          function () {
            for (var t = arguments.length, r = Array(t), n = 0; n < t; n++)
              r[n] = arguments[n];
            var o = Object.assign({}, ...r.map((e) => e.styles)),
              s = Object.keys(o),
              a = s.filter((e) => "mappings" in o[e]);
            return Object.assign(
              (t) => {
                var r = [],
                  n = {},
                  s = i({}, t),
                  c = !1;
                for (var l of a) {
                  var u = t[l];
                  if (null != u)
                    for (var d of ((c = !0), o[l].mappings))
                      (n[d] = u), null == s[d] && delete s[d];
                }
                var h = c ? i(i({}, n), s) : t;
                for (var f in h)
                  if (
                    (function () {
                      var e = h[f],
                        t = o[f];
                      try {
                        if (t.mappings) return 1;
                        if ("string" == typeof e || "number" == typeof e)
                          r.push(t.values[e].defaultClass);
                        else if (Array.isArray(e))
                          for (var n = 0; n < e.length; n++) {
                            var i = e[n];
                            if (null != i) {
                              var s = t.responsiveArray[n];
                              r.push(t.values[i].conditions[s]);
                            }
                          }
                        else
                          for (var a in e) {
                            var c = e[a];
                            null != c && r.push(t.values[c].conditions[a]);
                          }
                      } catch (e) {
                        throw e;
                      }
                    })()
                  )
                    continue;
                return e(r.join(" "));
              },
              { properties: new Set(s) }
            );
          },
        s = (e) => e,
        a = function () {
          return o(s)(...arguments);
        };
    },
    1430: (e, t, r) => {
      "use strict";
      r.d(t, { q: () => o, f: () => i });
      var n = function (e, t) {
        return (
          Object.defineProperty(e, "__recipe__", { value: t, writable: !1 }), e
        );
      };
      function i(e) {
        var { conditions: t } = e;
        if (!t) throw Error("Styles have no conditions");
        return n(
          function (e) {
            if (
              "string" == typeof e ||
              "number" == typeof e ||
              "boolean" == typeof e
            ) {
              if (!t.defaultCondition) throw Error("No default condition");
              return { [t.defaultCondition]: e };
            }
            if (Array.isArray(e)) {
              if (!("responsiveArray" in t))
                throw Error("Responsive arrays are not supported");
              var r = {};
              for (var n in t.responsiveArray)
                null != e[n] && (r[t.responsiveArray[n]] = e[n]);
              return r;
            }
            return e;
          },
          {
            importPath: "@vanilla-extract/sprinkles/createUtils",
            importName: "createNormalizeValueFn",
            args: [{ conditions: e.conditions }],
          }
        );
      }
      function o(e) {
        var { conditions: t } = e;
        if (!t) throw Error("Styles have no conditions");
        var r = i(e);
        return n(
          function (e, n) {
            if (
              "string" == typeof e ||
              "number" == typeof e ||
              "boolean" == typeof e
            ) {
              if (!t.defaultCondition) throw Error("No default condition");
              return n(e, t.defaultCondition);
            }
            var i = Array.isArray(e) ? r(e) : e,
              o = {};
            for (var s in i) null != i[s] && (o[s] = n(i[s], s));
            return o;
          },
          {
            importPath: "@vanilla-extract/sprinkles/createUtils",
            importName: "createMapValueFn",
            args: [{ conditions: e.conditions }],
          }
        );
      }
    },
    45130: (e) => {
      "use strict";
      var t = {
        single_source_shortest_paths: function (e, r, n) {
          var i,
            o,
            s,
            a,
            c,
            l,
            u,
            d = {},
            h = {};
          h[r] = 0;
          var f = t.PriorityQueue.make();
          for (f.push(r, 0); !f.empty(); )
            for (s in ((o = (i = f.pop()).value),
            (a = i.cost),
            (c = e[o] || {})))
              c.hasOwnProperty(s) &&
                ((l = a + c[s]),
                (u = h[s]),
                (void 0 === h[s] || u > l) &&
                  ((h[s] = l), f.push(s, l), (d[s] = o)));
          if (void 0 !== n && void 0 === h[n])
            throw Error(
              ["Could not find a path from ", r, " to ", n, "."].join("")
            );
          return d;
        },
        extract_shortest_path_from_predecessor_list: function (e, t) {
          for (var r = [], n = t; n; ) r.push(n), e[n], (n = e[n]);
          return r.reverse(), r;
        },
        find_path: function (e, r, n) {
          var i = t.single_source_shortest_paths(e, r, n);
          return t.extract_shortest_path_from_predecessor_list(i, n);
        },
        PriorityQueue: {
          make: function (e) {
            var r,
              n = t.PriorityQueue,
              i = {};
            for (r in ((e = e || {}), n)) n.hasOwnProperty(r) && (i[r] = n[r]);
            return (i.queue = []), (i.sorter = e.sorter || n.default_sorter), i;
          },
          default_sorter: function (e, t) {
            return e.cost - t.cost;
          },
          push: function (e, t) {
            this.queue.push({ value: e, cost: t }),
              this.queue.sort(this.sorter);
          },
          pop: function () {
            return this.queue.shift();
          },
          empty: function () {
            return 0 === this.queue.length;
          },
        },
      };
      e.exports = t;
    },
    25778: (e) => {
      "use strict";
      var t = Object.prototype.hasOwnProperty,
        r = "~";
      function n() {}
      function i(e, t, r) {
        (this.fn = e), (this.context = t), (this.once = r || !1);
      }
      function o(e, t, n, o, s) {
        if ("function" != typeof n)
          throw TypeError("The listener must be a function");
        var a = new i(n, o || e, s),
          c = r ? r + t : t;
        return (
          e._events[c]
            ? e._events[c].fn
              ? (e._events[c] = [e._events[c], a])
              : e._events[c].push(a)
            : ((e._events[c] = a), e._eventsCount++),
          e
        );
      }
      function s(e, t) {
        0 == --e._eventsCount ? (e._events = new n()) : delete e._events[t];
      }
      function a() {
        (this._events = new n()), (this._eventsCount = 0);
      }
      Object.create &&
        ((n.prototype = Object.create(null)), new n().__proto__ || (r = !1)),
        (a.prototype.eventNames = function () {
          var e,
            n,
            i = [];
          if (0 === this._eventsCount) return i;
          for (n in (e = this._events))
            t.call(e, n) && i.push(r ? n.slice(1) : n);
          return Object.getOwnPropertySymbols
            ? i.concat(Object.getOwnPropertySymbols(e))
            : i;
        }),
        (a.prototype.listeners = function (e) {
          var t = r ? r + e : e,
            n = this._events[t];
          if (!n) return [];
          if (n.fn) return [n.fn];
          for (var i = 0, o = n.length, s = Array(o); i < o; i++)
            s[i] = n[i].fn;
          return s;
        }),
        (a.prototype.listenerCount = function (e) {
          var t = r ? r + e : e,
            n = this._events[t];
          return n ? (n.fn ? 1 : n.length) : 0;
        }),
        (a.prototype.emit = function (e, t, n, i, o, s) {
          var a = r ? r + e : e;
          if (!this._events[a]) return !1;
          var c,
            l,
            u = this._events[a],
            d = arguments.length;
          if (u.fn) {
            switch ((u.once && this.removeListener(e, u.fn, void 0, !0), d)) {
              case 1:
                return u.fn.call(u.context), !0;
              case 2:
                return u.fn.call(u.context, t), !0;
              case 3:
                return u.fn.call(u.context, t, n), !0;
              case 4:
                return u.fn.call(u.context, t, n, i), !0;
              case 5:
                return u.fn.call(u.context, t, n, i, o), !0;
              case 6:
                return u.fn.call(u.context, t, n, i, o, s), !0;
            }
            for (l = 1, c = Array(d - 1); l < d; l++) c[l - 1] = arguments[l];
            u.fn.apply(u.context, c);
          } else {
            var h,
              f = u.length;
            for (l = 0; l < f; l++)
              switch (
                (u[l].once && this.removeListener(e, u[l].fn, void 0, !0), d)
              ) {
                case 1:
                  u[l].fn.call(u[l].context);
                  break;
                case 2:
                  u[l].fn.call(u[l].context, t);
                  break;
                case 3:
                  u[l].fn.call(u[l].context, t, n);
                  break;
                case 4:
                  u[l].fn.call(u[l].context, t, n, i);
                  break;
                default:
                  if (!c)
                    for (h = 1, c = Array(d - 1); h < d; h++)
                      c[h - 1] = arguments[h];
                  u[l].fn.apply(u[l].context, c);
              }
          }
          return !0;
        }),
        (a.prototype.on = function (e, t, r) {
          return o(this, e, t, r, !1);
        }),
        (a.prototype.once = function (e, t, r) {
          return o(this, e, t, r, !0);
        }),
        (a.prototype.removeListener = function (e, t, n, i) {
          var o = r ? r + e : e;
          if (!this._events[o]) return this;
          if (!t) return s(this, o), this;
          var a = this._events[o];
          if (a.fn)
            a.fn !== t ||
              (i && !a.once) ||
              (n && a.context !== n) ||
              s(this, o);
          else {
            for (var c = 0, l = [], u = a.length; c < u; c++)
              (a[c].fn !== t ||
                (i && !a[c].once) ||
                (n && a[c].context !== n)) &&
                l.push(a[c]);
            l.length
              ? (this._events[o] = 1 === l.length ? l[0] : l)
              : s(this, o);
          }
          return this;
        }),
        (a.prototype.removeAllListeners = function (e) {
          var t;
          return (
            e
              ? ((t = r ? r + e : e), this._events[t] && s(this, t))
              : ((this._events = new n()), (this._eventsCount = 0)),
            this
          );
        }),
        (a.prototype.off = a.prototype.removeListener),
        (a.prototype.addListener = a.prototype.on),
        (a.prefixed = r),
        (a.EventEmitter = a),
        (e.exports = a);
    },
    79995: (e, t, r) => {
      let n = r(47685),
        i = r(77245),
        o = r(16383),
        s = r(40934);
      function a(e, t, r, o, s) {
        let a = [].slice.call(arguments, 1),
          c = a.length,
          l = "function" == typeof a[c - 1];
        if (!l && !n()) throw Error("Callback required as last argument");
        if (l) {
          if (c < 2) throw Error("Too few arguments provided");
          2 === c
            ? ((s = r), (r = t), (t = o = void 0))
            : 3 === c &&
              (t.getContext && void 0 === s
                ? ((s = o), (o = void 0))
                : ((s = o), (o = r), (r = t), (t = void 0)));
        } else {
          if (c < 1) throw Error("Too few arguments provided");
          return (
            1 === c
              ? ((r = t), (t = o = void 0))
              : 2 !== c || t.getContext || ((o = r), (r = t), (t = void 0)),
            new Promise(function (n, s) {
              try {
                let s = i.create(r, o);
                n(e(s, t, o));
              } catch (e) {
                s(e);
              }
            })
          );
        }
        try {
          let n = i.create(r, o);
          s(null, e(n, t, o));
        } catch (e) {
          s(e);
        }
      }
      (t.create = i.create),
        (t.toCanvas = a.bind(null, o.render)),
        (t.toDataURL = a.bind(null, o.renderToDataURL)),
        (t.toString = a.bind(null, function (e, t, r) {
          return s.render(e, r);
        }));
    },
    47685: (e) => {
      e.exports = function () {
        return (
          "function" == typeof Promise &&
          Promise.prototype &&
          Promise.prototype.then
        );
      };
    },
    863: (e, t, r) => {
      let n = r(56880).getSymbolSize;
      (t.getRowColCoords = function (e) {
        if (1 === e) return [];
        let t = Math.floor(e / 7) + 2,
          r = n(e),
          i = 145 === r ? 26 : 2 * Math.ceil((r - 13) / (2 * t - 2)),
          o = [r - 7];
        for (let e = 1; e < t - 1; e++) o[e] = o[e - 1] - i;
        return o.push(6), o.reverse();
      }),
        (t.getPositions = function (e) {
          let r = [],
            n = t.getRowColCoords(e),
            i = n.length;
          for (let e = 0; e < i; e++)
            for (let t = 0; t < i; t++)
              (0 !== e || 0 !== t) &&
                (0 !== e || t !== i - 1) &&
                (e !== i - 1 || 0 !== t) &&
                r.push([n[e], n[t]]);
          return r;
        });
    },
    22115: (e, t, r) => {
      let n = r(71932),
        i = [
          "0",
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "8",
          "9",
          "A",
          "B",
          "C",
          "D",
          "E",
          "F",
          "G",
          "H",
          "I",
          "J",
          "K",
          "L",
          "M",
          "N",
          "O",
          "P",
          "Q",
          "R",
          "S",
          "T",
          "U",
          "V",
          "W",
          "X",
          "Y",
          "Z",
          " ",
          "$",
          "%",
          "*",
          "+",
          "-",
          ".",
          "/",
          ":",
        ];
      function o(e) {
        (this.mode = n.ALPHANUMERIC), (this.data = e);
      }
      (o.getBitsLength = function (e) {
        return 11 * Math.floor(e / 2) + (e % 2) * 6;
      }),
        (o.prototype.getLength = function () {
          return this.data.length;
        }),
        (o.prototype.getBitsLength = function () {
          return o.getBitsLength(this.data.length);
        }),
        (o.prototype.write = function (e) {
          let t;
          for (t = 0; t + 2 <= this.data.length; t += 2) {
            let r = 45 * i.indexOf(this.data[t]);
            (r += i.indexOf(this.data[t + 1])), e.put(r, 11);
          }
          this.data.length % 2 && e.put(i.indexOf(this.data[t]), 6);
        }),
        (e.exports = o);
    },
    48071: (e) => {
      function t() {
        (this.buffer = []), (this.length = 0);
      }
      (t.prototype = {
        get: function (e) {
          let t = Math.floor(e / 8);
          return ((this.buffer[t] >>> (7 - (e % 8))) & 1) == 1;
        },
        put: function (e, t) {
          for (let r = 0; r < t; r++)
            this.putBit(((e >>> (t - r - 1)) & 1) == 1);
        },
        getLengthInBits: function () {
          return this.length;
        },
        putBit: function (e) {
          let t = Math.floor(this.length / 8);
          this.buffer.length <= t && this.buffer.push(0),
            e && (this.buffer[t] |= 128 >>> this.length % 8),
            this.length++;
        },
      }),
        (e.exports = t);
    },
    53972: (e) => {
      function t(e) {
        if (!e || e < 1)
          throw Error("BitMatrix size must be defined and greater than 0");
        (this.size = e),
          (this.data = new Uint8Array(e * e)),
          (this.reservedBit = new Uint8Array(e * e));
      }
      (t.prototype.set = function (e, t, r, n) {
        let i = e * this.size + t;
        (this.data[i] = r), n && (this.reservedBit[i] = !0);
      }),
        (t.prototype.get = function (e, t) {
          return this.data[e * this.size + t];
        }),
        (t.prototype.xor = function (e, t, r) {
          this.data[e * this.size + t] ^= r;
        }),
        (t.prototype.isReserved = function (e, t) {
          return this.reservedBit[e * this.size + t];
        }),
        (e.exports = t);
    },
    85688: (e, t, r) => {
      let n = r(71932);
      function i(e) {
        (this.mode = n.BYTE),
          "string" == typeof e
            ? (this.data = new TextEncoder().encode(e))
            : (this.data = new Uint8Array(e));
      }
      (i.getBitsLength = function (e) {
        return 8 * e;
      }),
        (i.prototype.getLength = function () {
          return this.data.length;
        }),
        (i.prototype.getBitsLength = function () {
          return i.getBitsLength(this.data.length);
        }),
        (i.prototype.write = function (e) {
          for (let t = 0, r = this.data.length; t < r; t++)
            e.put(this.data[t], 8);
        }),
        (e.exports = i);
    },
    93684: (e, t, r) => {
      let n = r(20865),
        i = [
          1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 4, 1, 2, 4, 4, 2, 4, 4,
          4, 2, 4, 6, 5, 2, 4, 6, 6, 2, 5, 8, 8, 4, 5, 8, 8, 4, 5, 8, 11, 4, 8,
          10, 11, 4, 9, 12, 16, 4, 9, 16, 16, 6, 10, 12, 18, 6, 10, 17, 16, 6,
          11, 16, 19, 6, 13, 18, 21, 7, 14, 21, 25, 8, 16, 20, 25, 8, 17, 23,
          25, 9, 17, 23, 34, 9, 18, 25, 30, 10, 20, 27, 32, 12, 21, 29, 35, 12,
          23, 34, 37, 12, 25, 34, 40, 13, 26, 35, 42, 14, 28, 38, 45, 15, 29,
          40, 48, 16, 31, 43, 51, 17, 33, 45, 54, 18, 35, 48, 57, 19, 37, 51,
          60, 19, 38, 53, 63, 20, 40, 56, 66, 21, 43, 59, 70, 22, 45, 62, 74,
          24, 47, 65, 77, 25, 49, 68, 81,
        ],
        o = [
          7, 10, 13, 17, 10, 16, 22, 28, 15, 26, 36, 44, 20, 36, 52, 64, 26, 48,
          72, 88, 36, 64, 96, 112, 40, 72, 108, 130, 48, 88, 132, 156, 60, 110,
          160, 192, 72, 130, 192, 224, 80, 150, 224, 264, 96, 176, 260, 308,
          104, 198, 288, 352, 120, 216, 320, 384, 132, 240, 360, 432, 144, 280,
          408, 480, 168, 308, 448, 532, 180, 338, 504, 588, 196, 364, 546, 650,
          224, 416, 600, 700, 224, 442, 644, 750, 252, 476, 690, 816, 270, 504,
          750, 900, 300, 560, 810, 960, 312, 588, 870, 1050, 336, 644, 952,
          1110, 360, 700, 1020, 1200, 390, 728, 1050, 1260, 420, 784, 1140,
          1350, 450, 812, 1200, 1440, 480, 868, 1290, 1530, 510, 924, 1350,
          1620, 540, 980, 1440, 1710, 570, 1036, 1530, 1800, 570, 1064, 1590,
          1890, 600, 1120, 1680, 1980, 630, 1204, 1770, 2100, 660, 1260, 1860,
          2220, 720, 1316, 1950, 2310, 750, 1372, 2040, 2430,
        ];
      (t.getBlocksCount = function (e, t) {
        switch (t) {
          case n.L:
            return i[(e - 1) * 4 + 0];
          case n.M:
            return i[(e - 1) * 4 + 1];
          case n.Q:
            return i[(e - 1) * 4 + 2];
          case n.H:
            return i[(e - 1) * 4 + 3];
          default:
            return;
        }
      }),
        (t.getTotalCodewordsCount = function (e, t) {
          switch (t) {
            case n.L:
              return o[(e - 1) * 4 + 0];
            case n.M:
              return o[(e - 1) * 4 + 1];
            case n.Q:
              return o[(e - 1) * 4 + 2];
            case n.H:
              return o[(e - 1) * 4 + 3];
            default:
              return;
          }
        });
    },
    20865: (e, t) => {
      (t.L = { bit: 1 }),
        (t.M = { bit: 0 }),
        (t.Q = { bit: 3 }),
        (t.H = { bit: 2 }),
        (t.isValid = function (e) {
          return e && void 0 !== e.bit && e.bit >= 0 && e.bit < 4;
        }),
        (t.from = function (e, r) {
          if (t.isValid(e)) return e;
          try {
            return (function (e) {
              if ("string" != typeof e) throw Error("Param is not a string");
              switch (e.toLowerCase()) {
                case "l":
                case "low":
                  return t.L;
                case "m":
                case "medium":
                  return t.M;
                case "q":
                case "quartile":
                  return t.Q;
                case "h":
                case "high":
                  return t.H;
                default:
                  throw Error("Unknown EC Level: " + e);
              }
            })(e);
          } catch (e) {
            return r;
          }
        });
    },
    87428: (e, t, r) => {
      let n = r(56880).getSymbolSize;
      t.getPositions = function (e) {
        let t = n(e);
        return [
          [0, 0],
          [t - 7, 0],
          [0, t - 7],
        ];
      };
    },
    73335: (e, t, r) => {
      let n = r(56880),
        i = n.getBCHDigit(1335);
      t.getEncodedBits = function (e, t) {
        let r = (e.bit << 3) | t,
          o = r << 10;
        for (; n.getBCHDigit(o) - i >= 0; ) o ^= 1335 << (n.getBCHDigit(o) - i);
        return ((r << 10) | o) ^ 21522;
      };
    },
    3455: (e, t) => {
      let r = new Uint8Array(512),
        n = new Uint8Array(256);
      !(function () {
        let e = 1;
        for (let t = 0; t < 255; t++)
          (r[t] = e), (n[e] = t), 256 & (e <<= 1) && (e ^= 285);
        for (let e = 255; e < 512; e++) r[e] = r[e - 255];
      })(),
        (t.log = function (e) {
          if (e < 1) throw Error("log(" + e + ")");
          return n[e];
        }),
        (t.exp = function (e) {
          return r[e];
        }),
        (t.mul = function (e, t) {
          return 0 === e || 0 === t ? 0 : r[n[e] + n[t]];
        });
    },
    47873: (e, t, r) => {
      let n = r(71932),
        i = r(56880);
      function o(e) {
        (this.mode = n.KANJI), (this.data = e);
      }
      (o.getBitsLength = function (e) {
        return 13 * e;
      }),
        (o.prototype.getLength = function () {
          return this.data.length;
        }),
        (o.prototype.getBitsLength = function () {
          return o.getBitsLength(this.data.length);
        }),
        (o.prototype.write = function (e) {
          let t;
          for (t = 0; t < this.data.length; t++) {
            let r = i.toSJIS(this.data[t]);
            if (r >= 33088 && r <= 40956) r -= 33088;
            else if (r >= 57408 && r <= 60351) r -= 49472;
            else
              throw Error(
                "Invalid SJIS character: " +
                  this.data[t] +
                  "\nMake sure your charset is UTF-8"
              );
            (r = ((r >>> 8) & 255) * 192 + (255 & r)), e.put(r, 13);
          }
        }),
        (e.exports = o);
    },
    69616: (e, t) => {
      t.Patterns = {
        PATTERN000: 0,
        PATTERN001: 1,
        PATTERN010: 2,
        PATTERN011: 3,
        PATTERN100: 4,
        PATTERN101: 5,
        PATTERN110: 6,
        PATTERN111: 7,
      };
      let r = { N1: 3, N2: 3, N3: 40, N4: 10 };
      (t.isValid = function (e) {
        return null != e && "" !== e && !isNaN(e) && e >= 0 && e <= 7;
      }),
        (t.from = function (e) {
          return t.isValid(e) ? parseInt(e, 10) : void 0;
        }),
        (t.getPenaltyN1 = function (e) {
          let t = e.size,
            n = 0,
            i = 0,
            o = 0,
            s = null,
            a = null;
          for (let c = 0; c < t; c++) {
            (i = o = 0), (s = a = null);
            for (let l = 0; l < t; l++) {
              let t = e.get(c, l);
              t === s
                ? i++
                : (i >= 5 && (n += r.N1 + (i - 5)), (s = t), (i = 1)),
                (t = e.get(l, c)) === a
                  ? o++
                  : (o >= 5 && (n += r.N1 + (o - 5)), (a = t), (o = 1));
            }
            i >= 5 && (n += r.N1 + (i - 5)), o >= 5 && (n += r.N1 + (o - 5));
          }
          return n;
        }),
        (t.getPenaltyN2 = function (e) {
          let t = e.size,
            n = 0;
          for (let r = 0; r < t - 1; r++)
            for (let i = 0; i < t - 1; i++) {
              let t =
                e.get(r, i) +
                e.get(r, i + 1) +
                e.get(r + 1, i) +
                e.get(r + 1, i + 1);
              (4 === t || 0 === t) && n++;
            }
          return n * r.N2;
        }),
        (t.getPenaltyN3 = function (e) {
          let t = e.size,
            n = 0,
            i = 0,
            o = 0;
          for (let r = 0; r < t; r++) {
            i = o = 0;
            for (let s = 0; s < t; s++)
              (i = ((i << 1) & 2047) | e.get(r, s)),
                s >= 10 && (1488 === i || 93 === i) && n++,
                (o = ((o << 1) & 2047) | e.get(s, r)),
                s >= 10 && (1488 === o || 93 === o) && n++;
          }
          return n * r.N3;
        }),
        (t.getPenaltyN4 = function (e) {
          let t = 0,
            n = e.data.length;
          for (let r = 0; r < n; r++) t += e.data[r];
          return Math.abs(Math.ceil((100 * t) / n / 5) - 10) * r.N4;
        }),
        (t.applyMask = function (e, r) {
          let n = r.size;
          for (let i = 0; i < n; i++)
            for (let o = 0; o < n; o++)
              r.isReserved(o, i) ||
                r.xor(
                  o,
                  i,
                  (function (e, r, n) {
                    switch (e) {
                      case t.Patterns.PATTERN000:
                        return (r + n) % 2 == 0;
                      case t.Patterns.PATTERN001:
                        return r % 2 == 0;
                      case t.Patterns.PATTERN010:
                        return n % 3 == 0;
                      case t.Patterns.PATTERN011:
                        return (r + n) % 3 == 0;
                      case t.Patterns.PATTERN100:
                        return (Math.floor(r / 2) + Math.floor(n / 3)) % 2 == 0;
                      case t.Patterns.PATTERN101:
                        return ((r * n) % 2) + ((r * n) % 3) == 0;
                      case t.Patterns.PATTERN110:
                        return (((r * n) % 2) + ((r * n) % 3)) % 2 == 0;
                      case t.Patterns.PATTERN111:
                        return (((r * n) % 3) + ((r + n) % 2)) % 2 == 0;
                      default:
                        throw Error("bad maskPattern:" + e);
                    }
                  })(e, o, i)
                );
        }),
        (t.getBestMask = function (e, r) {
          let n = Object.keys(t.Patterns).length,
            i = 0,
            o = 1 / 0;
          for (let s = 0; s < n; s++) {
            r(s), t.applyMask(s, e);
            let n =
              t.getPenaltyN1(e) +
              t.getPenaltyN2(e) +
              t.getPenaltyN3(e) +
              t.getPenaltyN4(e);
            t.applyMask(s, e), n < o && ((o = n), (i = s));
          }
          return i;
        });
    },
    71932: (e, t, r) => {
      let n = r(35040),
        i = r(26734);
      (t.NUMERIC = { id: "Numeric", bit: 1, ccBits: [10, 12, 14] }),
        (t.ALPHANUMERIC = { id: "Alphanumeric", bit: 2, ccBits: [9, 11, 13] }),
        (t.BYTE = { id: "Byte", bit: 4, ccBits: [8, 16, 16] }),
        (t.KANJI = { id: "Kanji", bit: 8, ccBits: [8, 10, 12] }),
        (t.MIXED = { bit: -1 }),
        (t.getCharCountIndicator = function (e, t) {
          if (!e.ccBits) throw Error("Invalid mode: " + e);
          if (!n.isValid(t)) throw Error("Invalid version: " + t);
          return t >= 1 && t < 10
            ? e.ccBits[0]
            : t < 27
            ? e.ccBits[1]
            : e.ccBits[2];
        }),
        (t.getBestModeForData = function (e) {
          return i.testNumeric(e)
            ? t.NUMERIC
            : i.testAlphanumeric(e)
            ? t.ALPHANUMERIC
            : i.testKanji(e)
            ? t.KANJI
            : t.BYTE;
        }),
        (t.toString = function (e) {
          if (e && e.id) return e.id;
          throw Error("Invalid mode");
        }),
        (t.isValid = function (e) {
          return e && e.bit && e.ccBits;
        }),
        (t.from = function (e, r) {
          if (t.isValid(e)) return e;
          try {
            return (function (e) {
              if ("string" != typeof e) throw Error("Param is not a string");
              switch (e.toLowerCase()) {
                case "numeric":
                  return t.NUMERIC;
                case "alphanumeric":
                  return t.ALPHANUMERIC;
                case "kanji":
                  return t.KANJI;
                case "byte":
                  return t.BYTE;
                default:
                  throw Error("Unknown mode: " + e);
              }
            })(e);
          } catch (e) {
            return r;
          }
        });
    },
    53773: (e, t, r) => {
      let n = r(71932);
      function i(e) {
        (this.mode = n.NUMERIC), (this.data = e.toString());
      }
      (i.getBitsLength = function (e) {
        return 10 * Math.floor(e / 3) + (e % 3 ? (e % 3) * 3 + 1 : 0);
      }),
        (i.prototype.getLength = function () {
          return this.data.length;
        }),
        (i.prototype.getBitsLength = function () {
          return i.getBitsLength(this.data.length);
        }),
        (i.prototype.write = function (e) {
          let t, r;
          for (t = 0; t + 3 <= this.data.length; t += 3)
            (r = parseInt(this.data.substr(t, 3), 10)), e.put(r, 10);
          let n = this.data.length - t;
          n > 0 &&
            ((r = parseInt(this.data.substr(t), 10)), e.put(r, 3 * n + 1));
        }),
        (e.exports = i);
    },
    90177: (e, t, r) => {
      let n = r(3455);
      (t.mul = function (e, t) {
        let r = new Uint8Array(e.length + t.length - 1);
        for (let i = 0; i < e.length; i++)
          for (let o = 0; o < t.length; o++) r[i + o] ^= n.mul(e[i], t[o]);
        return r;
      }),
        (t.mod = function (e, t) {
          let r = new Uint8Array(e);
          for (; r.length - t.length >= 0; ) {
            let e = r[0];
            for (let i = 0; i < t.length; i++) r[i] ^= n.mul(t[i], e);
            let i = 0;
            for (; i < r.length && 0 === r[i]; ) i++;
            r = r.slice(i);
          }
          return r;
        }),
        (t.generateECPolynomial = function (e) {
          let r = new Uint8Array([1]);
          for (let i = 0; i < e; i++)
            r = t.mul(r, new Uint8Array([1, n.exp(i)]));
          return r;
        });
    },
    77245: (e, t, r) => {
      let n = r(56880),
        i = r(20865),
        o = r(48071),
        s = r(53972),
        a = r(863),
        c = r(87428),
        l = r(69616),
        u = r(93684),
        d = r(78928),
        h = r(54557),
        f = r(73335),
        p = r(71932),
        m = r(28181);
      function g(e, t, r) {
        let n, i;
        let o = e.size,
          s = f.getEncodedBits(t, r);
        for (n = 0; n < 15; n++)
          (i = ((s >> n) & 1) == 1),
            n < 6
              ? e.set(n, 8, i, !0)
              : n < 8
              ? e.set(n + 1, 8, i, !0)
              : e.set(o - 15 + n, 8, i, !0),
            n < 8
              ? e.set(8, o - n - 1, i, !0)
              : n < 9
              ? e.set(8, 15 - n - 1 + 1, i, !0)
              : e.set(8, 15 - n - 1, i, !0);
        e.set(o - 8, 8, 1, !0);
      }
      t.create = function (e, t) {
        let r, f;
        if (void 0 === e || "" === e) throw Error("No input text");
        let y = i.M;
        return (
          void 0 !== t &&
            ((y = i.from(t.errorCorrectionLevel, i.M)),
            (r = h.from(t.version)),
            (f = l.from(t.maskPattern)),
            t.toSJISFunc && n.setToSJISFunction(t.toSJISFunc)),
          (function (e, t, r, i) {
            let f;
            if (Array.isArray(e)) f = m.fromArray(e);
            else if ("string" == typeof e) {
              let n = t;
              if (!n) {
                let t = m.rawSplit(e);
                n = h.getBestVersionForData(t, r);
              }
              f = m.fromString(e, n || 40);
            } else throw Error("Invalid data");
            let y = h.getBestVersionForData(f, r);
            if (!y)
              throw Error(
                "The amount of data is too big to be stored in a QR Code"
              );
            if (t) {
              if (t < y)
                throw Error(
                  "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " +
                    y +
                    ".\n"
                );
            } else t = y;
            let b = (function (e, t, r) {
                let i = new o();
                r.forEach(function (t) {
                  i.put(t.mode.bit, 4),
                    i.put(t.getLength(), p.getCharCountIndicator(t.mode, e)),
                    t.write(i);
                });
                let s =
                  (n.getSymbolTotalCodewords(e) -
                    u.getTotalCodewordsCount(e, t)) *
                  8;
                for (
                  i.getLengthInBits() + 4 <= s && i.put(0, 4);
                  i.getLengthInBits() % 8 != 0;

                )
                  i.putBit(0);
                let a = (s - i.getLengthInBits()) / 8;
                for (let e = 0; e < a; e++) i.put(e % 2 ? 17 : 236, 8);
                return (function (e, t, r) {
                  let i, o;
                  let s = n.getSymbolTotalCodewords(t),
                    a = s - u.getTotalCodewordsCount(t, r),
                    c = u.getBlocksCount(t, r),
                    l = s % c,
                    h = c - l,
                    f = Math.floor(s / c),
                    p = Math.floor(a / c),
                    m = p + 1,
                    g = f - p,
                    y = new d(g),
                    b = 0,
                    w = Array(c),
                    v = Array(c),
                    A = 0,
                    x = new Uint8Array(e.buffer);
                  for (let e = 0; e < c; e++) {
                    let t = e < h ? p : m;
                    (w[e] = x.slice(b, b + t)),
                      (v[e] = y.encode(w[e])),
                      (b += t),
                      (A = Math.max(A, t));
                  }
                  let C = new Uint8Array(s),
                    E = 0;
                  for (i = 0; i < A; i++)
                    for (o = 0; o < c; o++)
                      i < w[o].length && (C[E++] = w[o][i]);
                  for (i = 0; i < g; i++)
                    for (o = 0; o < c; o++) C[E++] = v[o][i];
                  return C;
                })(i, e, t);
              })(t, r, f),
              w = new s(n.getSymbolSize(t));
            return (
              (function (e, t) {
                let r = e.size,
                  n = c.getPositions(t);
                for (let t = 0; t < n.length; t++) {
                  let i = n[t][0],
                    o = n[t][1];
                  for (let t = -1; t <= 7; t++)
                    if (!(i + t <= -1) && !(r <= i + t))
                      for (let n = -1; n <= 7; n++)
                        o + n <= -1 ||
                          r <= o + n ||
                          ((t >= 0 && t <= 6 && (0 === n || 6 === n)) ||
                          (n >= 0 && n <= 6 && (0 === t || 6 === t)) ||
                          (t >= 2 && t <= 4 && n >= 2 && n <= 4)
                            ? e.set(i + t, o + n, !0, !0)
                            : e.set(i + t, o + n, !1, !0));
                }
              })(w, t),
              (function (e) {
                let t = e.size;
                for (let r = 8; r < t - 8; r++) {
                  let t = r % 2 == 0;
                  e.set(r, 6, t, !0), e.set(6, r, t, !0);
                }
              })(w),
              (function (e, t) {
                let r = a.getPositions(t);
                for (let t = 0; t < r.length; t++) {
                  let n = r[t][0],
                    i = r[t][1];
                  for (let t = -2; t <= 2; t++)
                    for (let r = -2; r <= 2; r++)
                      -2 === t ||
                      2 === t ||
                      -2 === r ||
                      2 === r ||
                      (0 === t && 0 === r)
                        ? e.set(n + t, i + r, !0, !0)
                        : e.set(n + t, i + r, !1, !0);
                }
              })(w, t),
              g(w, r, 0),
              t >= 7 &&
                (function (e, t) {
                  let r, n, i;
                  let o = e.size,
                    s = h.getEncodedBits(t);
                  for (let t = 0; t < 18; t++)
                    (r = Math.floor(t / 3)),
                      (n = (t % 3) + o - 8 - 3),
                      (i = ((s >> t) & 1) == 1),
                      e.set(r, n, i, !0),
                      e.set(n, r, i, !0);
                })(w, t),
              (function (e, t) {
                let r = e.size,
                  n = -1,
                  i = r - 1,
                  o = 7,
                  s = 0;
                for (let a = r - 1; a > 0; a -= 2)
                  for (6 === a && a--; ; ) {
                    for (let r = 0; r < 2; r++)
                      if (!e.isReserved(i, a - r)) {
                        let n = !1;
                        s < t.length && (n = ((t[s] >>> o) & 1) == 1),
                          e.set(i, a - r, n),
                          -1 == --o && (s++, (o = 7));
                      }
                    if ((i += n) < 0 || r <= i) {
                      (i -= n), (n = -n);
                      break;
                    }
                  }
              })(w, b),
              isNaN(i) && (i = l.getBestMask(w, g.bind(null, w, r))),
              l.applyMask(i, w),
              g(w, r, i),
              {
                modules: w,
                version: t,
                errorCorrectionLevel: r,
                maskPattern: i,
                segments: f,
              }
            );
          })(e, r, y, f)
        );
      };
    },
    78928: (e, t, r) => {
      let n = r(90177);
      function i(e) {
        (this.genPoly = void 0),
          (this.degree = e),
          this.degree && this.initialize(this.degree);
      }
      (i.prototype.initialize = function (e) {
        (this.degree = e), (this.genPoly = n.generateECPolynomial(this.degree));
      }),
        (i.prototype.encode = function (e) {
          if (!this.genPoly) throw Error("Encoder not initialized");
          let t = new Uint8Array(e.length + this.degree);
          t.set(e);
          let r = n.mod(t, this.genPoly),
            i = this.degree - r.length;
          if (i > 0) {
            let e = new Uint8Array(this.degree);
            return e.set(r, i), e;
          }
          return r;
        }),
        (e.exports = i);
    },
    26734: (e, t) => {
      let r = "[0-9]+",
        n =
          "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+",
        i =
          "(?:(?![A-Z0-9 $%*+\\-./:]|" +
          (n = n.replace(/u/g, "\\u")) +
          ")(?:.|[\r\n]))+";
      (t.KANJI = RegExp(n, "g")),
        (t.BYTE_KANJI = RegExp("[^A-Z0-9 $%*+\\-./:]+", "g")),
        (t.BYTE = RegExp(i, "g")),
        (t.NUMERIC = RegExp(r, "g")),
        (t.ALPHANUMERIC = RegExp("[A-Z $%*+\\-./:]+", "g"));
      let o = RegExp("^" + n + "$"),
        s = RegExp("^" + r + "$"),
        a = RegExp("^[A-Z0-9 $%*+\\-./:]+$");
      (t.testKanji = function (e) {
        return o.test(e);
      }),
        (t.testNumeric = function (e) {
          return s.test(e);
        }),
        (t.testAlphanumeric = function (e) {
          return a.test(e);
        });
    },
    28181: (e, t, r) => {
      let n = r(71932),
        i = r(53773),
        o = r(22115),
        s = r(85688),
        a = r(47873),
        c = r(26734),
        l = r(56880),
        u = r(45130);
      function d(e) {
        return unescape(encodeURIComponent(e)).length;
      }
      function h(e, t, r) {
        let n;
        let i = [];
        for (; null !== (n = e.exec(r)); )
          i.push({ data: n[0], index: n.index, mode: t, length: n[0].length });
        return i;
      }
      function f(e) {
        let t, r;
        let i = h(c.NUMERIC, n.NUMERIC, e),
          o = h(c.ALPHANUMERIC, n.ALPHANUMERIC, e);
        return (
          l.isKanjiModeEnabled()
            ? ((t = h(c.BYTE, n.BYTE, e)), (r = h(c.KANJI, n.KANJI, e)))
            : ((t = h(c.BYTE_KANJI, n.BYTE, e)), (r = [])),
          i
            .concat(o, t, r)
            .sort(function (e, t) {
              return e.index - t.index;
            })
            .map(function (e) {
              return { data: e.data, mode: e.mode, length: e.length };
            })
        );
      }
      function p(e, t) {
        switch (t) {
          case n.NUMERIC:
            return i.getBitsLength(e);
          case n.ALPHANUMERIC:
            return o.getBitsLength(e);
          case n.KANJI:
            return a.getBitsLength(e);
          case n.BYTE:
            return s.getBitsLength(e);
        }
      }
      function m(e, t) {
        let r;
        let c = n.getBestModeForData(e);
        if ((r = n.from(t, c)) !== n.BYTE && r.bit < c.bit)
          throw Error(
            '"' +
              e +
              '" cannot be encoded with mode ' +
              n.toString(r) +
              ".\n Suggested mode is: " +
              n.toString(c)
          );
        switch ((r !== n.KANJI || l.isKanjiModeEnabled() || (r = n.BYTE), r)) {
          case n.NUMERIC:
            return new i(e);
          case n.ALPHANUMERIC:
            return new o(e);
          case n.KANJI:
            return new a(e);
          case n.BYTE:
            return new s(e);
        }
      }
      (t.fromArray = function (e) {
        return e.reduce(function (e, t) {
          return (
            "string" == typeof t
              ? e.push(m(t, null))
              : t.data && e.push(m(t.data, t.mode)),
            e
          );
        }, []);
      }),
        (t.fromString = function (e, r) {
          let i = (function (e, t) {
              let r = {},
                i = { start: {} },
                o = ["start"];
              for (let s = 0; s < e.length; s++) {
                let a = e[s],
                  c = [];
                for (let e = 0; e < a.length; e++) {
                  let l = a[e],
                    u = "" + s + e;
                  c.push(u), (r[u] = { node: l, lastCount: 0 }), (i[u] = {});
                  for (let e = 0; e < o.length; e++) {
                    let s = o[e];
                    r[s] && r[s].node.mode === l.mode
                      ? ((i[s][u] =
                          p(r[s].lastCount + l.length, l.mode) -
                          p(r[s].lastCount, l.mode)),
                        (r[s].lastCount += l.length))
                      : (r[s] && (r[s].lastCount = l.length),
                        (i[s][u] =
                          p(l.length, l.mode) +
                          4 +
                          n.getCharCountIndicator(l.mode, t)));
                  }
                }
                o = c;
              }
              for (let e = 0; e < o.length; e++) i[o[e]].end = 0;
              return { map: i, table: r };
            })(
              (function (e) {
                let t = [];
                for (let r = 0; r < e.length; r++) {
                  let i = e[r];
                  switch (i.mode) {
                    case n.NUMERIC:
                      t.push([
                        i,
                        {
                          data: i.data,
                          mode: n.ALPHANUMERIC,
                          length: i.length,
                        },
                        { data: i.data, mode: n.BYTE, length: i.length },
                      ]);
                      break;
                    case n.ALPHANUMERIC:
                      t.push([
                        i,
                        { data: i.data, mode: n.BYTE, length: i.length },
                      ]);
                      break;
                    case n.KANJI:
                      t.push([
                        i,
                        { data: i.data, mode: n.BYTE, length: d(i.data) },
                      ]);
                      break;
                    case n.BYTE:
                      t.push([
                        { data: i.data, mode: n.BYTE, length: d(i.data) },
                      ]);
                  }
                }
                return t;
              })(f(e, l.isKanjiModeEnabled())),
              r
            ),
            o = u.find_path(i.map, "start", "end"),
            s = [];
          for (let e = 1; e < o.length - 1; e++) s.push(i.table[o[e]].node);
          return t.fromArray(
            s.reduce(function (e, t) {
              let r = e.length - 1 >= 0 ? e[e.length - 1] : null;
              return (
                r && r.mode === t.mode
                  ? (e[e.length - 1].data += t.data)
                  : e.push(t),
                e
              );
            }, [])
          );
        }),
        (t.rawSplit = function (e) {
          return t.fromArray(f(e, l.isKanjiModeEnabled()));
        });
    },
    56880: (e, t) => {
      let r;
      let n = [
        0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581,
        655, 733, 815, 901, 991, 1085, 1156, 1258, 1364, 1474, 1588, 1706, 1828,
        1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196, 3362, 3532,
        3706,
      ];
      (t.getSymbolSize = function (e) {
        if (!e) throw Error('"version" cannot be null or undefined');
        if (e < 1 || e > 40)
          throw Error('"version" should be in range from 1 to 40');
        return 4 * e + 17;
      }),
        (t.getSymbolTotalCodewords = function (e) {
          return n[e];
        }),
        (t.getBCHDigit = function (e) {
          let t = 0;
          for (; 0 !== e; ) t++, (e >>>= 1);
          return t;
        }),
        (t.setToSJISFunction = function (e) {
          if ("function" != typeof e)
            throw Error('"toSJISFunc" is not a valid function.');
          r = e;
        }),
        (t.isKanjiModeEnabled = function () {
          return void 0 !== r;
        }),
        (t.toSJIS = function (e) {
          return r(e);
        });
    },
    35040: (e, t) => {
      t.isValid = function (e) {
        return !isNaN(e) && e >= 1 && e <= 40;
      };
    },
    54557: (e, t, r) => {
      let n = r(56880),
        i = r(93684),
        o = r(20865),
        s = r(71932),
        a = r(35040),
        c = n.getBCHDigit(7973);
      function l(e, t) {
        return s.getCharCountIndicator(e, t) + 4;
      }
      (t.from = function (e, t) {
        return a.isValid(e) ? parseInt(e, 10) : t;
      }),
        (t.getCapacity = function (e, t, r) {
          if (!a.isValid(e)) throw Error("Invalid QR Code version");
          void 0 === r && (r = s.BYTE);
          let o =
            (n.getSymbolTotalCodewords(e) - i.getTotalCodewordsCount(e, t)) * 8;
          if (r === s.MIXED) return o;
          let c = o - l(r, e);
          switch (r) {
            case s.NUMERIC:
              return Math.floor((c / 10) * 3);
            case s.ALPHANUMERIC:
              return Math.floor((c / 11) * 2);
            case s.KANJI:
              return Math.floor(c / 13);
            case s.BYTE:
            default:
              return Math.floor(c / 8);
          }
        }),
        (t.getBestVersionForData = function (e, r) {
          let n;
          let i = o.from(r, o.M);
          if (Array.isArray(e)) {
            if (e.length > 1)
              return (function (e, r) {
                for (let n = 1; n <= 40; n++)
                  if (
                    (function (e, t) {
                      let r = 0;
                      return (
                        e.forEach(function (e) {
                          let n = l(e.mode, t);
                          r += n + e.getBitsLength();
                        }),
                        r
                      );
                    })(e, n) <= t.getCapacity(n, r, s.MIXED)
                  )
                    return n;
              })(e, i);
            if (0 === e.length) return 1;
            n = e[0];
          } else n = e;
          return (function (e, r, n) {
            for (let i = 1; i <= 40; i++)
              if (r <= t.getCapacity(i, n, e)) return i;
          })(n.mode, n.getLength(), i);
        }),
        (t.getEncodedBits = function (e) {
          if (!a.isValid(e) || e < 7) throw Error("Invalid QR Code version");
          let t = e << 12;
          for (; n.getBCHDigit(t) - c >= 0; )
            t ^= 7973 << (n.getBCHDigit(t) - c);
          return (e << 12) | t;
        });
    },
    16383: (e, t, r) => {
      let n = r(62172);
      (t.render = function (e, t, r) {
        var i;
        let o = r,
          s = t;
        void 0 !== o || (t && t.getContext) || ((o = t), (t = void 0)),
          t ||
            (s = (function () {
              try {
                return document.createElement("canvas");
              } catch (e) {
                throw Error("You need to specify a canvas element");
              }
            })()),
          (o = n.getOptions(o));
        let a = n.getImageWidth(e.modules.size, o),
          c = s.getContext("2d"),
          l = c.createImageData(a, a);
        return (
          n.qrToImageData(l.data, e, o),
          (i = s),
          c.clearRect(0, 0, i.width, i.height),
          i.style || (i.style = {}),
          (i.height = a),
          (i.width = a),
          (i.style.height = a + "px"),
          (i.style.width = a + "px"),
          c.putImageData(l, 0, 0),
          s
        );
      }),
        (t.renderToDataURL = function (e, r, n) {
          let i = n;
          void 0 !== i || (r && r.getContext) || ((i = r), (r = void 0)),
            i || (i = {});
          let o = t.render(e, r, i),
            s = i.type || "image/png",
            a = i.rendererOpts || {};
          return o.toDataURL(s, a.quality);
        });
    },
    40934: (e, t, r) => {
      let n = r(62172);
      function i(e, t) {
        let r = e.a / 255,
          n = t + '="' + e.hex + '"';
        return r < 1
          ? n + " " + t + '-opacity="' + r.toFixed(2).slice(1) + '"'
          : n;
      }
      function o(e, t, r) {
        let n = e + t;
        return void 0 !== r && (n += " " + r), n;
      }
      t.render = function (e, t, r) {
        let s = n.getOptions(t),
          a = e.modules.size,
          c = e.modules.data,
          l = a + 2 * s.margin,
          u = s.color.light.a
            ? "<path " +
              i(s.color.light, "fill") +
              ' d="M0 0h' +
              l +
              "v" +
              l +
              'H0z"/>'
            : "",
          d =
            "<path " +
            i(s.color.dark, "stroke") +
            ' d="' +
            (function (e, t, r) {
              let n = "",
                i = 0,
                s = !1,
                a = 0;
              for (let c = 0; c < e.length; c++) {
                let l = Math.floor(c % t),
                  u = Math.floor(c / t);
                l || s || (s = !0),
                  e[c]
                    ? (a++,
                      (c > 0 && l > 0 && e[c - 1]) ||
                        ((n += s ? o("M", l + r, 0.5 + u + r) : o("m", i, 0)),
                        (i = 0),
                        (s = !1)),
                      (l + 1 < t && e[c + 1]) || ((n += o("h", a)), (a = 0)))
                    : i++;
              }
              return n;
            })(c, a, s.margin) +
            '"/>',
          h =
            '<svg xmlns="http://www.w3.org/2000/svg" ' +
            (s.width
              ? 'width="' + s.width + '" height="' + s.width + '" '
              : "") +
            ('viewBox="0 0 ' + l) +
            " " +
            l +
            '" shape-rendering="crispEdges">' +
            u +
            d +
            "</svg>\n";
        return "function" == typeof r && r(null, h), h;
      };
    },
    62172: (e, t) => {
      function r(e) {
        if (("number" == typeof e && (e = e.toString()), "string" != typeof e))
          throw Error("Color should be defined as hex string");
        let t = e.slice().replace("#", "").split("");
        if (t.length < 3 || 5 === t.length || t.length > 8)
          throw Error("Invalid hex color: " + e);
        (3 === t.length || 4 === t.length) &&
          (t = Array.prototype.concat.apply(
            [],
            t.map(function (e) {
              return [e, e];
            })
          )),
          6 === t.length && t.push("F", "F");
        let r = parseInt(t.join(""), 16);
        return {
          r: (r >> 24) & 255,
          g: (r >> 16) & 255,
          b: (r >> 8) & 255,
          a: 255 & r,
          hex: "#" + t.slice(0, 6).join(""),
        };
      }
      (t.getOptions = function (e) {
        e || (e = {}), e.color || (e.color = {});
        let t =
            void 0 === e.margin || null === e.margin || e.margin < 0
              ? 4
              : e.margin,
          n = e.width && e.width >= 21 ? e.width : void 0,
          i = e.scale || 4;
        return {
          width: n,
          scale: n ? 4 : i,
          margin: t,
          color: {
            dark: r(e.color.dark || "#000000ff"),
            light: r(e.color.light || "#ffffffff"),
          },
          type: e.type,
          rendererOpts: e.rendererOpts || {},
        };
      }),
        (t.getScale = function (e, t) {
          return t.width && t.width >= e + 2 * t.margin
            ? t.width / (e + 2 * t.margin)
            : t.scale;
        }),
        (t.getImageWidth = function (e, r) {
          let n = t.getScale(e, r);
          return Math.floor((e + 2 * r.margin) * n);
        }),
        (t.qrToImageData = function (e, r, n) {
          let i = r.modules.size,
            o = r.modules.data,
            s = t.getScale(i, n),
            a = Math.floor((i + 2 * n.margin) * s),
            c = n.margin * s,
            l = [n.color.light, n.color.dark];
          for (let t = 0; t < a; t++)
            for (let r = 0; r < a; r++) {
              let u = (t * a + r) * 4,
                d = n.color.light;
              t >= c &&
                r >= c &&
                t < a - c &&
                r < a - c &&
                (d =
                  l[
                    o[Math.floor((t - c) / s) * i + Math.floor((r - c) / s)]
                      ? 1
                      : 0
                  ]),
                (e[u++] = d.r),
                (e[u++] = d.g),
                (e[u++] = d.b),
                (e[u] = d.a);
            }
        });
    },
    2431: (e, t, r) => {
      "use strict";
      r.d(t, { A: () => H });
      var n,
        i,
        o = r(6476),
        s = r(12115),
        a = "right-scroll-bar-position",
        c = "width-before-scroll-bar";
      function l(e, t) {
        return "function" == typeof e ? e(t) : e && (e.current = t), e;
      }
      var u = "undefined" != typeof window ? s.useLayoutEffect : s.useEffect,
        d = new WeakMap();
      function h(e) {
        return e;
      }
      var f = (function (e) {
          void 0 === e && (e = {});
          var t,
            r,
            n,
            i =
              (void 0 === t && (t = h),
              (r = []),
              (n = !1),
              {
                read: function () {
                  if (n)
                    throw Error(
                      "Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`."
                    );
                  return r.length ? r[r.length - 1] : null;
                },
                useMedium: function (e) {
                  var i = t(e, n);
                  return (
                    r.push(i),
                    function () {
                      r = r.filter(function (e) {
                        return e !== i;
                      });
                    }
                  );
                },
                assignSyncMedium: function (e) {
                  for (n = !0; r.length; ) {
                    var t = r;
                    (r = []), t.forEach(e);
                  }
                  r = {
                    push: function (t) {
                      return e(t);
                    },
                    filter: function () {
                      return r;
                    },
                  };
                },
                assignMedium: function (e) {
                  n = !0;
                  var t = [];
                  if (r.length) {
                    var i = r;
                    (r = []), i.forEach(e), (t = r);
                  }
                  var o = function () {
                      var r = t;
                      (t = []), r.forEach(e);
                    },
                    s = function () {
                      return Promise.resolve().then(o);
                    };
                  s(),
                    (r = {
                      push: function (e) {
                        t.push(e), s();
                      },
                      filter: function (e) {
                        return (t = t.filter(e)), r;
                      },
                    });
                },
              });
          return (i.options = (0, o.__assign)({ async: !0, ssr: !1 }, e)), i;
        })(),
        p = function () {},
        m = s.forwardRef(function (e, t) {
          var r,
            n,
            i,
            a,
            c = s.useRef(null),
            h = s.useState({
              onScrollCapture: p,
              onWheelCapture: p,
              onTouchMoveCapture: p,
            }),
            m = h[0],
            g = h[1],
            y = e.forwardProps,
            b = e.children,
            w = e.className,
            v = e.removeScrollBar,
            A = e.enabled,
            x = e.shards,
            C = e.sideCar,
            E = e.noIsolation,
            I = e.inert,
            B = e.allowPinchZoom,
            P = e.as,
            k = e.gapMode,
            S = (0, o.__rest)(e, [
              "forwardProps",
              "children",
              "className",
              "removeScrollBar",
              "enabled",
              "shards",
              "sideCar",
              "noIsolation",
              "inert",
              "allowPinchZoom",
              "as",
              "gapMode",
            ]),
            M =
              ((r = [c, t]),
              (n = function (e) {
                return r.forEach(function (t) {
                  return l(t, e);
                });
              }),
              ((i = (0, s.useState)(function () {
                return {
                  value: null,
                  callback: n,
                  facade: {
                    get current() {
                      return i.value;
                    },
                    set current(value) {
                      var e = i.value;
                      e !== value && ((i.value = value), i.callback(value, e));
                    },
                  },
                };
              })[0]).callback = n),
              (a = i.facade),
              u(
                function () {
                  var e = d.get(a);
                  if (e) {
                    var t = new Set(e),
                      n = new Set(r),
                      i = a.current;
                    t.forEach(function (e) {
                      n.has(e) || l(e, null);
                    }),
                      n.forEach(function (e) {
                        t.has(e) || l(e, i);
                      });
                  }
                  d.set(a, r);
                },
                [r]
              ),
              a),
            O = (0, o.__assign)((0, o.__assign)({}, S), m);
          return s.createElement(
            s.Fragment,
            null,
            A &&
              s.createElement(C, {
                sideCar: f,
                removeScrollBar: v,
                shards: x,
                noIsolation: E,
                inert: I,
                setCallbacks: g,
                allowPinchZoom: !!B,
                lockRef: c,
                gapMode: k,
              }),
            y
              ? s.cloneElement(
                  s.Children.only(b),
                  (0, o.__assign)((0, o.__assign)({}, O), { ref: M })
                )
              : s.createElement(
                  void 0 === P ? "div" : P,
                  (0, o.__assign)({}, O, { className: w, ref: M }),
                  b
                )
          );
        });
      (m.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 }),
        (m.classNames = { fullWidth: c, zeroRight: a });
      var g = function (e) {
        var t = e.sideCar,
          r = (0, o.__rest)(e, ["sideCar"]);
        if (!t)
          throw Error(
            "Sidecar: please provide `sideCar` property to import the right car"
          );
        var n = t.read();
        if (!n) throw Error("Sidecar medium not found");
        return s.createElement(n, (0, o.__assign)({}, r));
      };
      g.isSideCarExport = !0;
      var y = function () {
          var e = 0,
            t = null;
          return {
            add: function (n) {
              if (
                0 == e &&
                (t = (function () {
                  if (!document) return null;
                  var e = document.createElement("style");
                  e.type = "text/css";
                  var t = i || r.nc;
                  return t && e.setAttribute("nonce", t), e;
                })())
              ) {
                var o, s;
                (o = t).styleSheet
                  ? (o.styleSheet.cssText = n)
                  : o.appendChild(document.createTextNode(n)),
                  (s = t),
                  (
                    document.head || document.getElementsByTagName("head")[0]
                  ).appendChild(s);
              }
              e++;
            },
            remove: function () {
              --e ||
                !t ||
                (t.parentNode && t.parentNode.removeChild(t), (t = null));
            },
          };
        },
        b = function () {
          var e = y();
          return function (t, r) {
            s.useEffect(
              function () {
                return (
                  e.add(t),
                  function () {
                    e.remove();
                  }
                );
              },
              [t && r]
            );
          };
        },
        w = function () {
          var e = b();
          return function (t) {
            return e(t.styles, t.dynamic), null;
          };
        },
        v = { left: 0, top: 0, right: 0, gap: 0 },
        A = function (e) {
          return parseInt(e || "", 10) || 0;
        },
        x = function (e) {
          var t = window.getComputedStyle(document.body),
            r = t["padding" === e ? "paddingLeft" : "marginLeft"],
            n = t["padding" === e ? "paddingTop" : "marginTop"],
            i = t["padding" === e ? "paddingRight" : "marginRight"];
          return [A(r), A(n), A(i)];
        },
        C = function (e) {
          if ((void 0 === e && (e = "margin"), "undefined" == typeof window))
            return v;
          var t = x(e),
            r = document.documentElement.clientWidth,
            n = window.innerWidth;
          return {
            left: t[0],
            top: t[1],
            right: t[2],
            gap: Math.max(0, n - r + t[2] - t[0]),
          };
        },
        E = w(),
        I = "data-scroll-locked",
        B = function (e, t, r, n) {
          var i = e.left,
            o = e.top,
            s = e.right,
            l = e.gap;
          return (
            void 0 === r && (r = "margin"),
            "\n  ."
              .concat("with-scroll-bars-hidden", " {\n   overflow: hidden ")
              .concat(n, ";\n   padding-right: ")
              .concat(l, "px ")
              .concat(n, ";\n  }\n  body[")
              .concat(I, "] {\n    overflow: hidden ")
              .concat(n, ";\n    overscroll-behavior: contain;\n    ")
              .concat(
                [
                  t && "position: relative ".concat(n, ";"),
                  "margin" === r &&
                    "\n    padding-left: "
                      .concat(i, "px;\n    padding-top: ")
                      .concat(o, "px;\n    padding-right: ")
                      .concat(
                        s,
                        "px;\n    margin-left:0;\n    margin-top:0;\n    margin-right: "
                      )
                      .concat(l, "px ")
                      .concat(n, ";\n    "),
                  "padding" === r &&
                    "padding-right: ".concat(l, "px ").concat(n, ";"),
                ]
                  .filter(Boolean)
                  .join(""),
                "\n  }\n  \n  ."
              )
              .concat(a, " {\n    right: ")
              .concat(l, "px ")
              .concat(n, ";\n  }\n  \n  .")
              .concat(c, " {\n    margin-right: ")
              .concat(l, "px ")
              .concat(n, ";\n  }\n  \n  .")
              .concat(a, " .")
              .concat(a, " {\n    right: 0 ")
              .concat(n, ";\n  }\n  \n  .")
              .concat(c, " .")
              .concat(c, " {\n    margin-right: 0 ")
              .concat(n, ";\n  }\n  \n  body[")
              .concat(I, "] {\n    ")
              .concat("--removed-body-scroll-bar-size", ": ")
              .concat(l, "px;\n  }\n")
          );
        },
        P = function () {
          var e = parseInt(document.body.getAttribute(I) || "0", 10);
          return isFinite(e) ? e : 0;
        },
        k = function () {
          s.useEffect(function () {
            return (
              document.body.setAttribute(I, (P() + 1).toString()),
              function () {
                var e = P() - 1;
                e <= 0
                  ? document.body.removeAttribute(I)
                  : document.body.setAttribute(I, e.toString());
              }
            );
          }, []);
        },
        S = function (e) {
          var t = e.noRelative,
            r = e.noImportant,
            n = e.gapMode,
            i = void 0 === n ? "margin" : n;
          k();
          var o = s.useMemo(
            function () {
              return C(i);
            },
            [i]
          );
          return s.createElement(E, {
            styles: B(o, !t, i, r ? "" : "!important"),
          });
        },
        M = !1;
      if ("undefined" != typeof window)
        try {
          var O = Object.defineProperty({}, "passive", {
            get: function () {
              return (M = !0), !0;
            },
          });
          window.addEventListener("test", O, O),
            window.removeEventListener("test", O, O);
        } catch (e) {
          M = !1;
        }
      var N = !!M && { passive: !1 },
        R = function (e, t) {
          if (!(e instanceof Element)) return !1;
          var r = window.getComputedStyle(e);
          return (
            "hidden" !== r[t] &&
            !(
              r.overflowY === r.overflowX &&
              "TEXTAREA" !== e.tagName &&
              "visible" === r[t]
            )
          );
        },
        T = function (e, t) {
          var r = t.ownerDocument,
            n = t;
          do {
            if (
              ("undefined" != typeof ShadowRoot &&
                n instanceof ShadowRoot &&
                (n = n.host),
              F(e, n))
            ) {
              var i = U(e, n);
              if (i[1] > i[2]) return !0;
            }
            n = n.parentNode;
          } while (n && n !== r.body);
          return !1;
        },
        F = function (e, t) {
          return "v" === e ? R(t, "overflowY") : R(t, "overflowX");
        },
        U = function (e, t) {
          return "v" === e
            ? [t.scrollTop, t.scrollHeight, t.clientHeight]
            : [t.scrollLeft, t.scrollWidth, t.clientWidth];
        },
        D = function (e, t, r, n, i) {
          var o,
            s =
              ((o = window.getComputedStyle(t).direction),
              "h" === e && "rtl" === o ? -1 : 1),
            a = s * n,
            c = r.target,
            l = t.contains(c),
            u = !1,
            d = a > 0,
            h = 0,
            f = 0;
          do {
            var p = U(e, c),
              m = p[0],
              g = p[1] - p[2] - s * m;
            (m || g) && F(e, c) && ((h += g), (f += m)),
              c instanceof ShadowRoot ? (c = c.host) : (c = c.parentNode);
          } while (
            (!l && c !== document.body) ||
            (l && (t.contains(c) || t === c))
          );
          return (
            d && ((i && 1 > Math.abs(h)) || (!i && a > h))
              ? (u = !0)
              : !d && ((i && 1 > Math.abs(f)) || (!i && -a > f)) && (u = !0),
            u
          );
        },
        j = function (e) {
          return "changedTouches" in e
            ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY]
            : [0, 0];
        },
        L = function (e) {
          return [e.deltaX, e.deltaY];
        },
        q = function (e) {
          return e && "current" in e ? e.current : e;
        },
        Q = 0,
        z = [];
      let W =
        ((n = function (e) {
          var t = s.useRef([]),
            r = s.useRef([0, 0]),
            n = s.useRef(),
            i = s.useState(Q++)[0],
            a = s.useState(w)[0],
            c = s.useRef(e);
          s.useEffect(
            function () {
              c.current = e;
            },
            [e]
          ),
            s.useEffect(
              function () {
                if (e.inert) {
                  document.body.classList.add("block-interactivity-".concat(i));
                  var t = (0, o.__spreadArray)(
                    [e.lockRef.current],
                    (e.shards || []).map(q),
                    !0
                  ).filter(Boolean);
                  return (
                    t.forEach(function (e) {
                      return e.classList.add("allow-interactivity-".concat(i));
                    }),
                    function () {
                      document.body.classList.remove(
                        "block-interactivity-".concat(i)
                      ),
                        t.forEach(function (e) {
                          return e.classList.remove(
                            "allow-interactivity-".concat(i)
                          );
                        });
                    }
                  );
                }
              },
              [e.inert, e.lockRef.current, e.shards]
            );
          var l = s.useCallback(function (e, t) {
              if (
                ("touches" in e && 2 === e.touches.length) ||
                ("wheel" === e.type && e.ctrlKey)
              )
                return !c.current.allowPinchZoom;
              var i,
                o = j(e),
                s = r.current,
                a = "deltaX" in e ? e.deltaX : s[0] - o[0],
                l = "deltaY" in e ? e.deltaY : s[1] - o[1],
                u = e.target,
                d = Math.abs(a) > Math.abs(l) ? "h" : "v";
              if ("touches" in e && "h" === d && "range" === u.type) return !1;
              var h = T(d, u);
              if (!h) return !0;
              if (
                (h ? (i = d) : ((i = "v" === d ? "h" : "v"), (h = T(d, u))), !h)
              )
                return !1;
              if (
                (!n.current &&
                  "changedTouches" in e &&
                  (a || l) &&
                  (n.current = i),
                !i)
              )
                return !0;
              var f = n.current || i;
              return D(f, t, e, "h" === f ? a : l, !0);
            }, []),
            u = s.useCallback(function (e) {
              if (z.length && z[z.length - 1] === a) {
                var r = "deltaY" in e ? L(e) : j(e),
                  n = t.current.filter(function (t) {
                    var n;
                    return (
                      t.name === e.type &&
                      (t.target === e.target || e.target === t.shadowParent) &&
                      (n = t.delta)[0] === r[0] &&
                      n[1] === r[1]
                    );
                  })[0];
                if (n && n.should) {
                  e.cancelable && e.preventDefault();
                  return;
                }
                if (!n) {
                  var i = (c.current.shards || [])
                    .map(q)
                    .filter(Boolean)
                    .filter(function (t) {
                      return t.contains(e.target);
                    });
                  (i.length > 0 ? l(e, i[0]) : !c.current.noIsolation) &&
                    e.cancelable &&
                    e.preventDefault();
                }
              }
            }, []),
            d = s.useCallback(function (e, r, n, i) {
              var o = {
                name: e,
                delta: r,
                target: n,
                should: i,
                shadowParent: (function (e) {
                  for (var t = null; null !== e; )
                    e instanceof ShadowRoot && ((t = e.host), (e = e.host)),
                      (e = e.parentNode);
                  return t;
                })(n),
              };
              t.current.push(o),
                setTimeout(function () {
                  t.current = t.current.filter(function (e) {
                    return e !== o;
                  });
                }, 1);
            }, []),
            h = s.useCallback(function (e) {
              (r.current = j(e)), (n.current = void 0);
            }, []),
            f = s.useCallback(function (t) {
              d(t.type, L(t), t.target, l(t, e.lockRef.current));
            }, []),
            p = s.useCallback(function (t) {
              d(t.type, j(t), t.target, l(t, e.lockRef.current));
            }, []);
          s.useEffect(function () {
            return (
              z.push(a),
              e.setCallbacks({
                onScrollCapture: f,
                onWheelCapture: f,
                onTouchMoveCapture: p,
              }),
              document.addEventListener("wheel", u, N),
              document.addEventListener("touchmove", u, N),
              document.addEventListener("touchstart", h, N),
              function () {
                (z = z.filter(function (e) {
                  return e !== a;
                })),
                  document.removeEventListener("wheel", u, N),
                  document.removeEventListener("touchmove", u, N),
                  document.removeEventListener("touchstart", h, N);
              }
            );
          }, []);
          var m = e.removeScrollBar,
            g = e.inert;
          return s.createElement(
            s.Fragment,
            null,
            g
              ? s.createElement(a, {
                  styles: "\n  .block-interactivity-"
                    .concat(
                      i,
                      " {pointer-events: none;}\n  .allow-interactivity-"
                    )
                    .concat(i, " {pointer-events: all;}\n"),
                })
              : null,
            m ? s.createElement(S, { gapMode: e.gapMode }) : null
          );
        }),
        f.useMedium(n),
        g);
      var G = s.forwardRef(function (e, t) {
        return s.createElement(
          m,
          (0, o.__assign)({}, e, { ref: t, sideCar: W })
        );
      });
      G.classNames = m.classNames;
      let H = G;
    },
    55720: function (e, t, r) {
      var n;
      !(function (i, o) {
        "use strict";
        var s = "function",
          a = "undefined",
          c = "object",
          l = "string",
          u = "major",
          d = "model",
          h = "name",
          f = "type",
          p = "vendor",
          m = "version",
          g = "architecture",
          y = "console",
          b = "mobile",
          w = "tablet",
          v = "smarttv",
          A = "wearable",
          x = "embedded",
          C = "Amazon",
          E = "Apple",
          I = "ASUS",
          B = "BlackBerry",
          P = "Browser",
          k = "Chrome",
          S = "Firefox",
          M = "Google",
          O = "Huawei",
          N = "Microsoft",
          R = "Motorola",
          T = "Opera",
          F = "Samsung",
          U = "Sharp",
          D = "Sony",
          j = "Xiaomi",
          L = "Zebra",
          q = "Facebook",
          Q = "Chromium OS",
          z = "Mac OS",
          W = " Browser",
          G = function (e, t) {
            var r = {};
            for (var n in e)
              t[n] && t[n].length % 2 == 0
                ? (r[n] = t[n].concat(e[n]))
                : (r[n] = e[n]);
            return r;
          },
          H = function (e) {
            for (var t = {}, r = 0; r < e.length; r++)
              t[e[r].toUpperCase()] = e[r];
            return t;
          },
          K = function (e, t) {
            return typeof e === l && -1 !== V(t).indexOf(V(e));
          },
          V = function (e) {
            return e.toLowerCase();
          },
          $ = function (e, t) {
            if (typeof e === l)
              return (
                (e = e.replace(/^\s\s*/, "")),
                typeof t === a ? e : e.substring(0, 500)
              );
          },
          _ = function (e, t) {
            for (var r, n, i, a, l, u, d = 0; d < t.length && !l; ) {
              var h = t[d],
                f = t[d + 1];
              for (r = n = 0; r < h.length && !l && h[r]; )
                if ((l = h[r++].exec(e)))
                  for (i = 0; i < f.length; i++)
                    (u = l[++n]),
                      typeof (a = f[i]) === c && a.length > 0
                        ? 2 === a.length
                          ? typeof a[1] == s
                            ? (this[a[0]] = a[1].call(this, u))
                            : (this[a[0]] = a[1])
                          : 3 === a.length
                          ? typeof a[1] !== s || (a[1].exec && a[1].test)
                            ? (this[a[0]] = u ? u.replace(a[1], a[2]) : void 0)
                            : (this[a[0]] = u
                                ? a[1].call(this, u, a[2])
                                : void 0)
                          : 4 === a.length &&
                            (this[a[0]] = u
                              ? a[3].call(this, u.replace(a[1], a[2]))
                              : void 0)
                        : (this[a] = u || o);
              d += 2;
            }
          },
          J = function (e, t) {
            for (var r in t)
              if (typeof t[r] === c && t[r].length > 0) {
                for (var n = 0; n < t[r].length; n++)
                  if (K(t[r][n], e)) return "?" === r ? o : r;
              } else if (K(t[r], e)) return "?" === r ? o : r;
            return t.hasOwnProperty("*") ? t["*"] : e;
          },
          Z = {
            ME: "4.90",
            "NT 3.11": "NT3.51",
            "NT 4.0": "NT4.0",
            2e3: "NT 5.0",
            XP: ["NT 5.1", "NT 5.2"],
            Vista: "NT 6.0",
            7: "NT 6.1",
            8: "NT 6.2",
            8.1: "NT 6.3",
            10: ["NT 6.4", "NT 10.0"],
            RT: "ARM",
          },
          Y = {
            browser: [
              [/\b(?:crmo|crios)\/([\w\.]+)/i],
              [m, [h, "Chrome"]],
              [/edg(?:e|ios|a)?\/([\w\.]+)/i],
              [m, [h, "Edge"]],
              [
                /(opera mini)\/([-\w\.]+)/i,
                /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
                /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i,
              ],
              [h, m],
              [/opios[\/ ]+([\w\.]+)/i],
              [m, [h, T + " Mini"]],
              [/\bop(?:rg)?x\/([\w\.]+)/i],
              [m, [h, T + " GX"]],
              [/\bopr\/([\w\.]+)/i],
              [m, [h, T]],
              [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
              [m, [h, "Baidu"]],
              [
                /(kindle)\/([\w\.]+)/i,
                /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,
                /(avant|iemobile|slim)\s?(?:browser)?[\/ ]?([\w\.]*)/i,
                /(?:ms|\()(ie) ([\w\.]+)/i,
                /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio)\/([-\w\.]+)/i,
                /(heytap|ovi)browser\/([\d\.]+)/i,
                /(weibo)__([\d\.]+)/i,
              ],
              [h, m],
              [/quark(?:pc)?\/([-\w\.]+)/i],
              [m, [h, "Quark"]],
              [/\bddg\/([\w\.]+)/i],
              [m, [h, "DuckDuckGo"]],
              [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
              [m, [h, "UC" + P]],
              [
                /microm.+\bqbcore\/([\w\.]+)/i,
                /\bqbcore\/([\w\.]+).+microm/i,
                /micromessenger\/([\w\.]+)/i,
              ],
              [m, [h, "WeChat"]],
              [/konqueror\/([\w\.]+)/i],
              [m, [h, "Konqueror"]],
              [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
              [m, [h, "IE"]],
              [/ya(?:search)?browser\/([\w\.]+)/i],
              [m, [h, "Yandex"]],
              [/slbrowser\/([\w\.]+)/i],
              [m, [h, "Smart Lenovo " + P]],
              [/(avast|avg)\/([\w\.]+)/i],
              [[h, /(.+)/, "$1 Secure " + P], m],
              [/\bfocus\/([\w\.]+)/i],
              [m, [h, S + " Focus"]],
              [/\bopt\/([\w\.]+)/i],
              [m, [h, T + " Touch"]],
              [/coc_coc\w+\/([\w\.]+)/i],
              [m, [h, "Coc Coc"]],
              [/dolfin\/([\w\.]+)/i],
              [m, [h, "Dolphin"]],
              [/coast\/([\w\.]+)/i],
              [m, [h, T + " Coast"]],
              [/miuibrowser\/([\w\.]+)/i],
              [m, [h, "MIUI " + P]],
              [/fxios\/([-\w\.]+)/i],
              [m, [h, S]],
              [/\bqihu|(qi?ho?o?|360)browser/i],
              [[h, "360" + W]],
              [/\b(qq)\/([\w\.]+)/i],
              [[h, /(.+)/, "$1Browser"], m],
              [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
              [[h, /(.+)/, "$1" + W], m],
              [/samsungbrowser\/([\w\.]+)/i],
              [m, [h, F + " Internet"]],
              [/(comodo_dragon)\/([\w\.]+)/i],
              [[h, /_/g, " "], m],
              [/metasr[\/ ]?([\d\.]+)/i],
              [m, [h, "Sogou Explorer"]],
              [/(sogou)mo\w+\/([\d\.]+)/i],
              [[h, "Sogou Mobile"], m],
              [
                /(electron)\/([\w\.]+) safari/i,
                /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
                /m?(qqbrowser|2345Explorer)[\/ ]?([\w\.]+)/i,
              ],
              [h, m],
              [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
              [h],
              [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
              [[h, q], m],
              [
                /(Klarna)\/([\w\.]+)/i,
                /(kakao(?:talk|story))[\/ ]([\w\.]+)/i,
                /(naver)\(.*?(\d+\.[\w\.]+).*\)/i,
                /safari (line)\/([\w\.]+)/i,
                /\b(line)\/([\w\.]+)\/iab/i,
                /(alipay)client\/([\w\.]+)/i,
                /(twitter)(?:and| f.+e\/([\w\.]+))/i,
                /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i,
              ],
              [h, m],
              [/\bgsa\/([\w\.]+) .*safari\//i],
              [m, [h, "GSA"]],
              [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
              [m, [h, "TikTok"]],
              [/headlesschrome(?:\/([\w\.]+)| )/i],
              [m, [h, k + " Headless"]],
              [/ wv\).+(chrome)\/([\w\.]+)/i],
              [[h, k + " WebView"], m],
              [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
              [m, [h, "Android " + P]],
              [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
              [h, m],
              [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
              [m, [h, "Mobile Safari"]],
              [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
              [m, h],
              [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
              [
                h,
                [
                  m,
                  J,
                  {
                    "1.0": "/8",
                    1.2: "/1",
                    1.3: "/3",
                    "2.0": "/412",
                    "2.0.2": "/416",
                    "2.0.3": "/417",
                    "2.0.4": "/419",
                    "?": "/",
                  },
                ],
              ],
              [/(webkit|khtml)\/([\w\.]+)/i],
              [h, m],
              [/(navigator|netscape\d?)\/([-\w\.]+)/i],
              [[h, "Netscape"], m],
              [/(wolvic)\/([\w\.]+)/i],
              [h, m],
              [/mobile vr; rv:([\w\.]+)\).+firefox/i],
              [m, [h, S + " Reality"]],
              [
                /ekiohf.+(flow)\/([\w\.]+)/i,
                /(swiftfox)/i,
                /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,
                /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i,
                /(firefox)\/([\w\.]+)/i,
                /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i,
                /(polaris|lynx|dillo|icab|doris|amaya|w3m|netsurf|obigo|mosaic|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,
                /(links) \(([\w\.]+)/i,
              ],
              [h, [m, /_/g, "."]],
              [/(cobalt)\/([\w\.]+)/i],
              [h, [m, /master.|lts./, ""]],
            ],
            cpu: [
              [/(?:(amd|x(?:(?:86|64)[-_])?|wow|win)64)[;\)]/i],
              [[g, "amd64"]],
              [/(ia32(?=;))/i],
              [[g, V]],
              [/((?:i[346]|x)86)[;\)]/i],
              [[g, "ia32"]],
              [/\b(aarch64|arm(v?8e?l?|_?64))\b/i],
              [[g, "arm64"]],
              [/\b(arm(?:v[67])?ht?n?[fl]p?)\b/i],
              [[g, "armhf"]],
              [/windows (ce|mobile); ppc;/i],
              [[g, "arm"]],
              [/((?:ppc|powerpc)(?:64)?)(?: mac|;|\))/i],
              [[g, /ower/, "", V]],
              [/(sun4\w)[;\)]/i],
              [[g, "sparc"]],
              [
                /((?:avr32|ia64(?=;))|68k(?=\))|\barm(?=v(?:[1-7]|[5-7]1)l?|;|eabi)|(?=atmel )avr|(?:irix|mips|sparc)(?:64)?\b|pa-risc)/i,
              ],
              [[g, V]],
            ],
            device: [
              [
                /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i,
              ],
              [d, [p, F], [f, w]],
              [
                /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
                /samsung[- ]((?!sm-[lr])[-\w]+)/i,
                /sec-(sgh\w+)/i,
              ],
              [d, [p, F], [f, b]],
              [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
              [d, [p, E], [f, b]],
              [
                /\((ipad);[-\w\),; ]+apple/i,
                /applecoremedia\/[\w\.]+ \((ipad)/i,
                /\b(ipad)\d\d?,\d\d?[;\]].+ios/i,
              ],
              [d, [p, E], [f, w]],
              [/(macintosh);/i],
              [d, [p, E]],
              [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
              [d, [p, U], [f, b]],
              [/\b((?:ag[rs][23]?|bah2?|sht?|btv)-a?[lw]\d{2})\b(?!.+d\/s)/i],
              [d, [p, O], [f, w]],
              [
                /(?:huawei|honor)([-\w ]+)[;\)]/i,
                /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i,
              ],
              [d, [p, O], [f, b]],
              [
                /\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i,
                /\b; (\w+) build\/hm\1/i,
                /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,
                /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i,
                /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i,
                /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i,
              ],
              [
                [d, /_/g, " "],
                [p, j],
                [f, b],
              ],
              [
                /oid[^\)]+; (2\d{4}(283|rpbf)[cgl])( bui|\))/i,
                /\b(mi[-_ ]?(?:pad)(?:[\w_ ]+))(?: bui|\))/i,
              ],
              [
                [d, /_/g, " "],
                [p, j],
                [f, w],
              ],
              [
                /; (\w+) bui.+ oppo/i,
                /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i,
              ],
              [d, [p, "OPPO"], [f, b]],
              [/\b(opd2\d{3}a?) bui/i],
              [d, [p, "OPPO"], [f, w]],
              [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
              [d, [p, "Vivo"], [f, b]],
              [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
              [d, [p, "Realme"], [f, b]],
              [
                /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
                /\bmot(?:orola)?[- ](\w*)/i,
                /((?:moto[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i,
              ],
              [d, [p, R], [f, b]],
              [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
              [d, [p, R], [f, w]],
              [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
              [d, [p, "LG"], [f, w]],
              [
                /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
                /\blg[-e;\/ ]+((?!browser|netcast|android tv)\w+)/i,
                /\blg-?([\d\w]+) bui/i,
              ],
              [d, [p, "LG"], [f, b]],
              [
                /(ideatab[-\w ]+)/i,
                /lenovo ?(s[56]000[-\w]+|tab(?:[\w ]+)|yt[-\d\w]{6}|tb[-\d\w]{6})/i,
              ],
              [d, [p, "Lenovo"], [f, w]],
              [/(?:maemo|nokia).*(n900|lumia \d+)/i, /nokia[-_ ]?([-\w\.]*)/i],
              [
                [d, /_/g, " "],
                [p, "Nokia"],
                [f, b],
              ],
              [/(pixel c)\b/i],
              [d, [p, M], [f, w]],
              [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
              [d, [p, M], [f, b]],
              [
                /droid.+ (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i,
              ],
              [d, [p, D], [f, b]],
              [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
              [
                [d, "Xperia Tablet"],
                [p, D],
                [f, w],
              ],
              [
                / (kb2005|in20[12]5|be20[12][59])\b/i,
                /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i,
              ],
              [d, [p, "OnePlus"], [f, b]],
              [
                /(alexa)webm/i,
                /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
                /(kf[a-z]+)( bui|\)).+silk\//i,
              ],
              [d, [p, C], [f, w]],
              [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
              [
                [d, /(.+)/g, "Fire Phone $1"],
                [p, C],
                [f, b],
              ],
              [/(playbook);[-\w\),; ]+(rim)/i],
              [d, p, [f, w]],
              [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
              [d, [p, B], [f, b]],
              [
                /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i,
              ],
              [d, [p, I], [f, w]],
              [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
              [d, [p, I], [f, b]],
              [/(nexus 9)/i],
              [d, [p, "HTC"], [f, w]],
              [
                /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
                /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
                /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i,
              ],
              [p, [d, /_/g, " "], [f, b]],
              [
                /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i,
              ],
              [d, [p, "TCL"], [f, w]],
              [/(itel) ((\w+))/i],
              [
                [p, V],
                d,
                [f, J, { tablet: ["p10001l", "w7001"], "*": "mobile" }],
              ],
              [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
              [d, [p, "Acer"], [f, w]],
              [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
              [d, [p, "Meizu"], [f, b]],
              [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
              [d, [p, "Ulefone"], [f, b]],
              [/droid.+; (a(?:015|06[35]|142p?))/i],
              [d, [p, "Nothing"], [f, b]],
              [
                /(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus|dell|meizu|motorola|polytron|infinix|tecno)[-_ ]?([-\w]*)/i,
                /(hp) ([\w ]+\w)/i,
                /(asus)-?(\w+)/i,
                /(microsoft); (lumia[\w ]+)/i,
                /(lenovo)[-_ ]?([-\w]+)/i,
                /(jolla)/i,
                /(oppo) ?([\w ]+) bui/i,
              ],
              [p, d, [f, b]],
              [
                /(kobo)\s(ereader|touch)/i,
                /(archos) (gamepad2?)/i,
                /(hp).+(touchpad(?!.+tablet)|tablet)/i,
                /(kindle)\/([\w\.]+)/i,
                /(nook)[\w ]+build\/(\w+)/i,
                /(dell) (strea[kpr\d ]*[\dko])/i,
                /(le[- ]+pan)[- ]+(\w{1,9}) bui/i,
                /(trinity)[- ]*(t\d{3}) bui/i,
                /(gigaset)[- ]+(q\w{1,9}) bui/i,
                /(vodafone) ([\w ]+)(?:\)| bui)/i,
              ],
              [p, d, [f, w]],
              [/(surface duo)/i],
              [d, [p, N], [f, w]],
              [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
              [d, [p, "Fairphone"], [f, b]],
              [/(u304aa)/i],
              [d, [p, "AT&T"], [f, b]],
              [/\bsie-(\w*)/i],
              [d, [p, "Siemens"], [f, b]],
              [/\b(rct\w+) b/i],
              [d, [p, "RCA"], [f, w]],
              [/\b(venue[\d ]{2,7}) b/i],
              [d, [p, "Dell"], [f, w]],
              [/\b(q(?:mv|ta)\w+) b/i],
              [d, [p, "Verizon"], [f, w]],
              [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
              [d, [p, "Barnes & Noble"], [f, w]],
              [/\b(tm\d{3}\w+) b/i],
              [d, [p, "NuVision"], [f, w]],
              [/\b(k88) b/i],
              [d, [p, "ZTE"], [f, w]],
              [/\b(nx\d{3}j) b/i],
              [d, [p, "ZTE"], [f, b]],
              [/\b(gen\d{3}) b.+49h/i],
              [d, [p, "Swiss"], [f, b]],
              [/\b(zur\d{3}) b/i],
              [d, [p, "Swiss"], [f, w]],
              [/\b((zeki)?tb.*\b) b/i],
              [d, [p, "Zeki"], [f, w]],
              [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
              [[p, "Dragon Touch"], d, [f, w]],
              [/\b(ns-?\w{0,9}) b/i],
              [d, [p, "Insignia"], [f, w]],
              [/\b((nxa|next)-?\w{0,9}) b/i],
              [d, [p, "NextBook"], [f, w]],
              [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
              [[p, "Voice"], d, [f, b]],
              [/\b(lvtel\-)?(v1[12]) b/i],
              [[p, "LvTel"], d, [f, b]],
              [/\b(ph-1) /i],
              [d, [p, "Essential"], [f, b]],
              [/\b(v(100md|700na|7011|917g).*\b) b/i],
              [d, [p, "Envizen"], [f, w]],
              [/\b(trio[-\w\. ]+) b/i],
              [d, [p, "MachSpeed"], [f, w]],
              [/\btu_(1491) b/i],
              [d, [p, "Rotor"], [f, w]],
              [/(shield[\w ]+) b/i],
              [d, [p, "Nvidia"], [f, w]],
              [/(sprint) (\w+)/i],
              [p, d, [f, b]],
              [/(kin\.[onetw]{3})/i],
              [
                [d, /\./g, " "],
                [p, N],
                [f, b],
              ],
              [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
              [d, [p, L], [f, w]],
              [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
              [d, [p, L], [f, b]],
              [/smart-tv.+(samsung)/i],
              [p, [f, v]],
              [/hbbtv.+maple;(\d+)/i],
              [
                [d, /^/, "SmartTV"],
                [p, F],
                [f, v],
              ],
              [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
              [
                [p, "LG"],
                [f, v],
              ],
              [/(apple) ?tv/i],
              [p, [d, E + " TV"], [f, v]],
              [/crkey/i],
              [
                [d, k + "cast"],
                [p, M],
                [f, v],
              ],
              [/droid.+aft(\w+)( bui|\))/i],
              [d, [p, C], [f, v]],
              [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
              [d, [p, U], [f, v]],
              [/(bravia[\w ]+)( bui|\))/i],
              [d, [p, D], [f, v]],
              [/(mitv-\w{5}) bui/i],
              [d, [p, j], [f, v]],
              [/Hbbtv.*(technisat) (.*);/i],
              [p, d, [f, v]],
              [
                /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
                /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i,
              ],
              [
                [p, $],
                [d, $],
                [f, v],
              ],
              [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
              [[f, v]],
              [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
              [p, d, [f, y]],
              [/droid.+; (shield) bui/i],
              [d, [p, "Nvidia"], [f, y]],
              [/(playstation [345portablevi]+)/i],
              [d, [p, D], [f, y]],
              [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
              [d, [p, N], [f, y]],
              [/\b(sm-[lr]\d\d[05][fnuw]?s?)\b/i],
              [d, [p, F], [f, A]],
              [/((pebble))app/i],
              [p, d, [f, A]],
              [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
              [d, [p, E], [f, A]],
              [/droid.+; (glass) \d/i],
              [d, [p, M], [f, A]],
              [/droid.+; (wt63?0{2,3})\)/i],
              [d, [p, L], [f, A]],
              [/(quest( \d| pro)?)/i],
              [d, [p, q], [f, A]],
              [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
              [p, [f, x]],
              [/(aeobc)\b/i],
              [d, [p, C], [f, x]],
              [
                /droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i,
              ],
              [d, [f, b]],
              [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
              [d, [f, w]],
              [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
              [[f, w]],
              [
                /(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i,
              ],
              [[f, b]],
              [/(android[-\w\. ]{0,9});.+buil/i],
              [d, [p, "Generic"]],
            ],
            engine: [
              [/windows.+ edge\/([\w\.]+)/i],
              [m, [h, "EdgeHTML"]],
              [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
              [m, [h, "Blink"]],
              [
                /(presto)\/([\w\.]+)/i,
                /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna)\/([\w\.]+)/i,
                /ekioh(flow)\/([\w\.]+)/i,
                /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i,
                /(icab)[\/ ]([23]\.[\d\.]+)/i,
                /\b(libweb)/i,
              ],
              [h, m],
              [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
              [m, h],
            ],
            os: [
              [/microsoft (windows) (vista|xp)/i],
              [h, m],
              [/(windows (?:phone(?: os)?|mobile))[\/ ]?([\d\.\w ]*)/i],
              [h, [m, J, Z]],
              [
                /windows nt 6\.2; (arm)/i,
                /windows[\/ ]?([ntce\d\. ]+\w)(?!.+xbox)/i,
                /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i,
              ],
              [
                [m, J, Z],
                [h, "Windows"],
              ],
              [
                /ip[honead]{2,4}\b(?:.*os ([\w]+) like mac|; opera)/i,
                /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
                /cfnetwork\/.+darwin/i,
              ],
              [
                [m, /_/g, "."],
                [h, "iOS"],
              ],
              [
                /(mac os x) ?([\w\. ]*)/i,
                /(macintosh|mac_powerpc\b)(?!.+haiku)/i,
              ],
              [
                [h, z],
                [m, /_/g, "."],
              ],
              [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
              [m, h],
              [
                /(android|webos|qnx|bada|rim tablet os|maemo|meego|sailfish)[-\/ ]?([\w\.]*)/i,
                /(blackberry)\w*\/([\w\.]*)/i,
                /(tizen|kaios)[\/ ]([\w\.]+)/i,
                /\((series40);/i,
              ],
              [h, m],
              [/\(bb(10);/i],
              [m, [h, B]],
              [/(?:symbian ?os|symbos|s60(?=;)|series60)[-\/ ]?([\w\.]*)/i],
              [m, [h, "Symbian"]],
              [
                /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i,
              ],
              [m, [h, S + " OS"]],
              [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
              [m, [h, "webOS"]],
              [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
              [m, [h, "watchOS"]],
              [/crkey\/([\d\.]+)/i],
              [m, [h, k + "cast"]],
              [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
              [[h, Q], m],
              [
                /panasonic;(viera)/i,
                /(netrange)mmh/i,
                /(nettv)\/(\d+\.[\w\.]+)/i,
                /(nintendo|playstation) ([wids345portablevuch]+)/i,
                /(xbox); +xbox ([^\);]+)/i,
                /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,
                /(mint)[\/\(\) ]?(\w*)/i,
                /(mageia|vectorlinux)[; ]/i,
                /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,
                /(hurd|linux) ?([\w\.]*)/i,
                /(gnu) ?([\w\.]*)/i,
                /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,
                /(haiku) (\w+)/i,
              ],
              [h, m],
              [/(sunos) ?([\w\.\d]*)/i],
              [[h, "Solaris"], m],
              [
                /((?:open)?solaris)[-\/ ]?([\w\.]*)/i,
                /(aix) ((\d)(?=\.|\)| )[\w\.])*/i,
                /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i,
                /(unix) ?([\w\.]*)/i,
              ],
              [h, m],
            ],
          },
          X = function (e, t) {
            if ((typeof e === c && ((t = e), (e = o)), !(this instanceof X)))
              return new X(e, t).getResult();
            var r = typeof i !== a && i.navigator ? i.navigator : o,
              n = e || (r && r.userAgent ? r.userAgent : ""),
              y = r && r.userAgentData ? r.userAgentData : o,
              v = t ? G(Y, t) : Y,
              A = r && r.userAgent == n;
            return (
              (this.getBrowser = function () {
                var e,
                  t = {};
                return (
                  (t[h] = o),
                  (t[m] = o),
                  _.call(t, n, v.browser),
                  (t[u] =
                    typeof (e = t[m]) === l
                      ? e.replace(/[^\d\.]/g, "").split(".")[0]
                      : o),
                  A &&
                    r &&
                    r.brave &&
                    typeof r.brave.isBrave == s &&
                    (t[h] = "Brave"),
                  t
                );
              }),
              (this.getCPU = function () {
                var e = {};
                return (e[g] = o), _.call(e, n, v.cpu), e;
              }),
              (this.getDevice = function () {
                var e = {};
                return (
                  (e[p] = o),
                  (e[d] = o),
                  (e[f] = o),
                  _.call(e, n, v.device),
                  A && !e[f] && y && y.mobile && (e[f] = b),
                  A &&
                    "Macintosh" == e[d] &&
                    r &&
                    typeof r.standalone !== a &&
                    r.maxTouchPoints &&
                    r.maxTouchPoints > 2 &&
                    ((e[d] = "iPad"), (e[f] = w)),
                  e
                );
              }),
              (this.getEngine = function () {
                var e = {};
                return (e[h] = o), (e[m] = o), _.call(e, n, v.engine), e;
              }),
              (this.getOS = function () {
                var e = {};
                return (
                  (e[h] = o),
                  (e[m] = o),
                  _.call(e, n, v.os),
                  A &&
                    !e[h] &&
                    y &&
                    y.platform &&
                    "Unknown" != y.platform &&
                    (e[h] = y.platform
                      .replace(/chrome os/i, Q)
                      .replace(/macos/i, z)),
                  e
                );
              }),
              (this.getResult = function () {
                return {
                  ua: this.getUA(),
                  browser: this.getBrowser(),
                  engine: this.getEngine(),
                  os: this.getOS(),
                  device: this.getDevice(),
                  cpu: this.getCPU(),
                };
              }),
              (this.getUA = function () {
                return n;
              }),
              (this.setUA = function (e) {
                return (
                  (n = typeof e === l && e.length > 500 ? $(e, 500) : e), this
                );
              }),
              this.setUA(n),
              this
            );
          };
        (X.VERSION = "1.0.39"),
          (X.BROWSER = H([h, m, u])),
          (X.CPU = H([g])),
          (X.DEVICE = H([d, p, f, y, b, v, w, A, x])),
          (X.ENGINE = X.OS = H([h, m])),
          typeof t !== a
            ? (e.exports && (t = e.exports = X), (t.UAParser = X))
            : r.amdO
            ? o !==
                (n = function () {
                  return X;
                }.call(t, r, t, e)) && (e.exports = n)
            : typeof i !== a && (i.UAParser = X);
        var ee = typeof i !== a && (i.jQuery || i.Zepto);
        if (ee && !ee.ua) {
          var et = new X();
          (ee.ua = et.getResult()),
            (ee.ua.get = function () {
              return et.getUA();
            }),
            (ee.ua.set = function (e) {
              et.setUA(e);
              var t = et.getResult();
              for (var r in t) ee.ua[r] = t[r];
            });
        }
      })("object" == typeof window ? window : this);
    },
    46022: (e, t, r) => {
      "use strict";
      var n = r(12115),
        i =
          "function" == typeof Object.is
            ? Object.is
            : function (e, t) {
                return (
                  (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t)
                );
              },
        o = n.useSyncExternalStore,
        s = n.useRef,
        a = n.useEffect,
        c = n.useMemo,
        l = n.useDebugValue;
      t.useSyncExternalStoreWithSelector = function (e, t, r, n, u) {
        var d = s(null);
        if (null === d.current) {
          var h = { hasValue: !1, value: null };
          d.current = h;
        } else h = d.current;
        var f = o(
          e,
          (d = c(
            function () {
              function e(e) {
                if (!a) {
                  if (
                    ((a = !0), (o = e), (e = n(e)), void 0 !== u && h.hasValue)
                  ) {
                    var t = h.value;
                    if (u(t, e)) return (s = t);
                  }
                  return (s = e);
                }
                if (((t = s), i(o, e))) return t;
                var r = n(e);
                return void 0 !== u && u(t, r) ? t : ((o = e), (s = r));
              }
              var o,
                s,
                a = !1,
                c = void 0 === r ? null : r;
              return [
                function () {
                  return e(t());
                },
                null === c
                  ? void 0
                  : function () {
                      return e(c());
                    },
              ];
            },
            [t, r, n, u]
          ))[0],
          d[1]
        );
        return (
          a(
            function () {
              (h.hasValue = !0), (h.value = f);
            },
            [f]
          ),
          l(f),
          f
        );
      };
    },
    31356: (e, t, r) => {
      "use strict";
      e.exports = r(46022);
    },
    43740: (e, t, r) => {
      "use strict";
      var n = r(12115),
        i =
          "function" == typeof Object.is
            ? Object.is
            : function (e, t) {
                return (
                  (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t)
                );
              },
        o = n.useState,
        s = n.useEffect,
        a = n.useLayoutEffect,
        c = n.useDebugValue;
      function l(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
          var r = t();
          return !i(e, r);
        } catch (e) {
          return !0;
        }
      }
      var u =
        "undefined" == typeof window ||
        void 0 === window.document ||
        void 0 === window.document.createElement
          ? function (e, t) {
              return t();
            }
          : function (e, t) {
              var r = t(),
                n = o({ inst: { value: r, getSnapshot: t } }),
                i = n[0].inst,
                u = n[1];
              return (
                a(
                  function () {
                    (i.value = r), (i.getSnapshot = t), l(i) && u({ inst: i });
                  },
                  [e, r, t]
                ),
                s(
                  function () {
                    return (
                      l(i) && u({ inst: i }),
                      e(function () {
                        l(i) && u({ inst: i });
                      })
                    );
                  },
                  [e]
                ),
                c(r),
                r
              );
            };
      t.useSyncExternalStore =
        void 0 !== n.useSyncExternalStore ? n.useSyncExternalStore : u;
    },
    36475: (e, t, r) => {
      "use strict";
      var n = r(12115),
        i = r(52303),
        o =
          "function" == typeof Object.is
            ? Object.is
            : function (e, t) {
                return (
                  (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t)
                );
              },
        s = i.useSyncExternalStore,
        a = n.useRef,
        c = n.useEffect,
        l = n.useMemo,
        u = n.useDebugValue;
      t.useSyncExternalStoreWithSelector = function (e, t, r, n, i) {
        var d = a(null);
        if (null === d.current) {
          var h = { hasValue: !1, value: null };
          d.current = h;
        } else h = d.current;
        var f = s(
          e,
          (d = l(
            function () {
              function e(e) {
                if (!c) {
                  if (
                    ((c = !0), (s = e), (e = n(e)), void 0 !== i && h.hasValue)
                  ) {
                    var t = h.value;
                    if (i(t, e)) return (a = t);
                  }
                  return (a = e);
                }
                if (((t = a), o(s, e))) return t;
                var r = n(e);
                return void 0 !== i && i(t, r) ? t : ((s = e), (a = r));
              }
              var s,
                a,
                c = !1,
                l = void 0 === r ? null : r;
              return [
                function () {
                  return e(t());
                },
                null === l
                  ? void 0
                  : function () {
                      return e(l());
                    },
              ];
            },
            [t, r, n, i]
          ))[0],
          d[1]
        );
        return (
          c(
            function () {
              (h.hasValue = !0), (h.value = f);
            },
            [f]
          ),
          u(f),
          f
        );
      };
    },
    52303: (e, t, r) => {
      "use strict";
      e.exports = r(43740);
    },
    83961: (e, t, r) => {
      "use strict";
      e.exports = r(36475);
    },
    150: (e, t, r) => {
      "use strict";
      r.d(t, { _: () => s });
      var n = r(36063),
        i = {
          blue: { accentColor: "#0E76FD", accentColorForeground: "#FFF" },
          green: { accentColor: "#1DB847", accentColorForeground: "#FFF" },
          orange: { accentColor: "#FF801F", accentColorForeground: "#FFF" },
          pink: { accentColor: "#FF5CA0", accentColorForeground: "#FFF" },
          purple: { accentColor: "#5F5AFA", accentColorForeground: "#FFF" },
          red: { accentColor: "#FA423C", accentColorForeground: "#FFF" },
        },
        o = i.blue,
        s = function () {
          let {
            accentColor: e = o.accentColor,
            accentColorForeground: t = o.accentColorForeground,
            ...r
          } = arguments.length > 0 && void 0 !== arguments[0]
            ? arguments[0]
            : {};
          return {
            ...(0, n.$)(r),
            colors: {
              accentColor: e,
              accentColorForeground: t,
              actionButtonBorder: "rgba(0, 0, 0, 0.04)",
              actionButtonBorderMobile: "rgba(0, 0, 0, 0.06)",
              actionButtonSecondaryBackground: "rgba(0, 0, 0, 0.06)",
              closeButton: "rgba(60, 66, 66, 0.8)",
              closeButtonBackground: "rgba(0, 0, 0, 0.06)",
              connectButtonBackground: "#FFF",
              connectButtonBackgroundError: "#FF494A",
              connectButtonInnerBackground:
                "linear-gradient(0deg, rgba(0, 0, 0, 0.03), rgba(0, 0, 0, 0.06))",
              connectButtonText: "#25292E",
              connectButtonTextError: "#FFF",
              connectionIndicator: "#30E000",
              downloadBottomCardBackground:
                "linear-gradient(126deg, rgba(255, 255, 255, 0) 9.49%, rgba(171, 171, 171, 0.04) 71.04%), #FFFFFF",
              downloadTopCardBackground:
                "linear-gradient(126deg, rgba(171, 171, 171, 0.2) 9.49%, rgba(255, 255, 255, 0) 71.04%), #FFFFFF",
              error: "#FF494A",
              generalBorder: "rgba(0, 0, 0, 0.06)",
              generalBorderDim: "rgba(0, 0, 0, 0.03)",
              menuItemBackground: "rgba(60, 66, 66, 0.1)",
              modalBackdrop: "rgba(0, 0, 0, 0.3)",
              modalBackground: "#FFF",
              modalBorder: "transparent",
              modalText: "#25292E",
              modalTextDim: "rgba(60, 66, 66, 0.3)",
              modalTextSecondary: "rgba(60, 66, 66, 0.6)",
              profileAction: "#FFF",
              profileActionHover: "rgba(255, 255, 255, 0.5)",
              profileForeground: "rgba(60, 66, 66, 0.06)",
              selectedOptionBorder: "rgba(60, 66, 66, 0.1)",
              standby: "#FFD641",
            },
            shadows: {
              connectButton: "0px 4px 12px rgba(0, 0, 0, 0.1)",
              dialog: "0px 8px 32px rgba(0, 0, 0, 0.32)",
              profileDetailsAction: "0px 2px 6px rgba(37, 41, 46, 0.04)",
              selectedOption: "0px 2px 6px rgba(0, 0, 0, 0.24)",
              selectedWallet: "0px 2px 6px rgba(0, 0, 0, 0.12)",
              walletLogo: "0px 2px 16px rgba(0, 0, 0, 0.16)",
            },
          };
        };
      s.accentColors = i;
    },
    36063: (e, t, r) => {
      "use strict";
      r.d(t, { $: () => a });
      var n =
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
        i = {
          rounded: `SFRounded, ui-rounded, "SF Pro Rounded", ${n}`,
          system: n,
        },
        o = {
          large: {
            actionButton: "9999px",
            connectButton: "12px",
            modal: "24px",
            modalMobile: "28px",
          },
          medium: {
            actionButton: "10px",
            connectButton: "8px",
            modal: "16px",
            modalMobile: "18px",
          },
          none: {
            actionButton: "0px",
            connectButton: "0px",
            modal: "0px",
            modalMobile: "0px",
          },
          small: {
            actionButton: "4px",
            connectButton: "4px",
            modal: "8px",
            modalMobile: "8px",
          },
        },
        s = {
          large: { modalOverlay: "blur(20px)" },
          none: { modalOverlay: "blur(0px)" },
          small: { modalOverlay: "blur(4px)" },
        },
        a = (e) => {
          let {
            borderRadius: t = "large",
            fontStack: r = "rounded",
            overlayBlur: n = "none",
          } = e;
          return {
            blurs: { modalOverlay: s[n].modalOverlay },
            fonts: { body: i[r] },
            radii: {
              actionButton: o[t].actionButton,
              connectButton: o[t].connectButton,
              menuButton: o[t].connectButton,
              modal: o[t].modal,
              modalMobile: o[t].modalMobile,
            },
          };
        };
    },
    71039: (e, t, r) => {
      "use strict";
      r.d(t, { n: () => n });
      var n = `{
  "connect_wallet": {
    "label": "Connect Wallet",
    "wrong_network": {
      "label": "Wrong network"
    }
  },

  "intro": {
    "title": "What is a Wallet?",
    "description": "A wallet is used to send, receive, store, and display digital assets. It's also a new way to log in, without needing to create new accounts and passwords on every website.",
    "digital_asset": {
      "title": "A Home for your Digital Assets",
      "description": "Wallets are used to send, receive, store, and display digital assets like Ethereum and NFTs."
    },
    "login": {
      "title": "A New Way to Log In",
      "description": "Instead of creating new accounts and passwords on every website, just connect your wallet."
    },
    "get": {
      "label": "Get a Wallet"
    },
    "learn_more": {
      "label": "Learn More"
    }
  },

  "sign_in": {
    "label": "Verify your account",
    "description": "To finish connecting, you must sign a message in your wallet to verify that you are the owner of this account.",
    "message": {
      "send": "Sign message",
      "preparing": "Preparing message...",
      "cancel": "Cancel",
      "preparing_error": "Error preparing message, please retry!"
    },
    "signature": {
      "waiting": "Waiting for signature...",
      "verifying": "Verifying signature...",
      "signing_error": "Error signing message, please retry!",
      "verifying_error": "Error verifying signature, please retry!",
      "oops_error": "Oops, something went wrong!"
    }
  },

  "connect": {
    "label": "Connect",
    "title": "Connect a Wallet",
    "new_to_ethereum": {
      "description": "New to Ethereum wallets?",
      "learn_more": {
        "label": "Learn More"
      }
    },
    "learn_more": {
      "label": "Learn more"
    },
    "recent": "Recent",
    "status": {
      "opening": "Opening %{wallet}...",
      "connecting": "Connecting",
      "connect_mobile": "Continue in %{wallet}",
      "not_installed": "%{wallet} is not installed",
      "not_available": "%{wallet} is not available",
      "confirm": "Confirm connection in the extension",
      "confirm_mobile": "Accept connection request in the wallet"
    },
    "secondary_action": {
      "get": {
        "description": "Don't have %{wallet}?",
        "label": "GET"
      },
      "install": {
        "label": "INSTALL"
      },
      "retry": {
        "label": "RETRY"
      }
    },
    "walletconnect": {
      "description": {
        "full": "Need the official WalletConnect modal?",
        "compact": "Need the WalletConnect modal?"
      },
      "open": {
        "label": "OPEN"
      }
    }
  },

  "connect_scan": {
    "title": "Scan with %{wallet}",
    "fallback_title": "Scan with your phone"
  },

  "connector_group": {
    "installed": "Installed",
    "recommended": "Recommended",
    "other": "Other",
    "popular": "Popular",
    "more": "More",
    "others": "Others"
  },

  "get": {
    "title": "Get a Wallet",
    "action": {
      "label": "GET"
    },
    "mobile": {
      "description": "Mobile Wallet"
    },
    "extension": {
      "description": "Browser Extension"
    },
    "mobile_and_extension": {
      "description": "Mobile Wallet and Extension"
    },
    "mobile_and_desktop": {
      "description": "Mobile and Desktop Wallet"
    },
    "looking_for": {
      "title": "Not what you're looking for?",
      "mobile": {
        "description": "Select a wallet on the main screen to get started with a different wallet provider."
      },
      "desktop": {
        "compact_description": "Select a wallet on the main screen to get started with a different wallet provider.",
        "wide_description": "Select a wallet on the left to get started with a different wallet provider."
      }
    }
  },

  "get_options": {
    "title": "Get started with %{wallet}",
    "short_title": "Get %{wallet}",
    "mobile": {
      "title": "%{wallet} for Mobile",
      "description": "Use the mobile wallet to explore the world of Ethereum.",
      "download": {
        "label": "Get the app"
      }
    },
    "extension": {
      "title": "%{wallet} for %{browser}",
      "description": "Access your wallet right from your favorite web browser.",
      "download": {
        "label": "Add to %{browser}"
      }
    },
    "desktop": {
      "title": "%{wallet} for %{platform}",
      "description": "Access your wallet natively from your powerful desktop.",
      "download": {
        "label": "Add to %{platform}"
      }
    }
  },

  "get_mobile": {
    "title": "Install %{wallet}",
    "description": "Scan with your phone to download on iOS or Android",
    "continue": {
      "label": "Continue"
    }
  },

  "get_instructions": {
    "mobile": {
      "connect": {
        "label": "Connect"
      },
      "learn_more": {
        "label": "Learn More"
      }
    },
    "extension": {
      "refresh": {
        "label": "Refresh"
      },
      "learn_more": {
        "label": "Learn More"
      }
    },
    "desktop": {
      "connect": {
        "label": "Connect"
      },
      "learn_more": {
        "label": "Learn More"
      }
    }
  },

  "chains": {
    "title": "Switch Networks",
    "wrong_network": "Wrong network detected, switch or disconnect to continue.",
    "confirm": "Confirm in Wallet",
    "switching_not_supported": "Your wallet does not support switching networks from %{appName}. Try switching networks from within your wallet instead.",
    "switching_not_supported_fallback": "Your wallet does not support switching networks from this app. Try switching networks from within your wallet instead.",
    "disconnect": "Disconnect",
    "connected": "Connected"
  },

  "profile": {
    "disconnect": {
      "label": "Disconnect"
    },
    "copy_address": {
      "label": "Copy Address",
      "copied": "Copied!"
    },
    "explorer": {
      "label": "View more on explorer"
    },
    "transactions": {
      "description": "%{appName} transactions will appear here...",
      "description_fallback": "Your transactions will appear here...",
      "recent": {
        "title": "Recent Transactions"
      },
      "clear": {
        "label": "Clear All"
      }
    }
  },

  "wallet_connectors": {
    "argent": {
      "qr_code": {
        "step1": {
          "description": "Put Argent on your home screen for faster access to your wallet.",
          "title": "Open the Argent app"
        },
        "step2": {
          "description": "Create a wallet and username, or import an existing wallet.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the Scan QR button"
        }
      }
    },

    "best": {
      "qr_code": {
        "step1": {
          "title": "Open the Best Wallet app",
          "description": "Add Best Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "bifrost": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Bifrost Wallet on your home screen for quicker access.",
          "title": "Open the Bifrost Wallet app"
        },
        "step2": {
          "description": "Create or import a wallet using your recovery phrase.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      }
    },

    "bitget": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Bitget Wallet on your home screen for quicker access.",
          "title": "Open the Bitget Wallet app"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Bitget Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Bitget Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "bitski": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Bitski to your taskbar for quicker access to your wallet.",
          "title": "Install the Bitski extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "bitverse": {
      "qr_code": {
        "step1": {
          "title": "Open the Bitverse Wallet app",
          "description": "Add Bitverse Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "bloom": {
      "desktop": {
        "step1": {
          "title": "Open the Bloom Wallet app",
          "description": "We recommend putting Bloom Wallet on your home screen for quicker access."
        },
        "step2": {
          "description": "Create or import a wallet using your recovery phrase.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you have a wallet, click on Connect to connect via Bloom. A connection prompt in the app will appear for you to confirm the connection.",
          "title": "Click on Connect"
        }
      }
    },

    "bybit": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Bybit on your home screen for faster access to your wallet.",
          "title": "Open the Bybit app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "Click at the top right of your browser and pin Bybit Wallet for easy access.",
          "title": "Install the Bybit Wallet extension"
        },
        "step2": {
          "description": "Create a new wallet or import an existing one.",
          "title": "Create or Import a wallet"
        },
        "step3": {
          "description": "Once you set up Bybit Wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "binance": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Binance on your home screen for faster access to your wallet.",
          "title": "Open the Binance app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the WalletConnect button"
        }
      }
    },

    "coin98": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Coin98 Wallet on your home screen for faster access to your wallet.",
          "title": "Open the Coin98 Wallet app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the WalletConnect button"
        }
      },

      "extension": {
        "step1": {
          "description": "Click at the top right of your browser and pin Coin98 Wallet for easy access.",
          "title": "Install the Coin98 Wallet extension"
        },
        "step2": {
          "description": "Create a new wallet or import an existing one.",
          "title": "Create or Import a wallet"
        },
        "step3": {
          "description": "Once you set up Coin98 Wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "coinbase": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Coinbase Wallet on your home screen for quicker access.",
          "title": "Open the Coinbase Wallet app"
        },
        "step2": {
          "description": "You can easily backup your wallet using the cloud backup feature.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Coinbase Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Coinbase Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "compass": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Compass Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Compass Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "core": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Core on your home screen for faster access to your wallet.",
          "title": "Open the Core app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the WalletConnect button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Core to your taskbar for quicker access to your wallet.",
          "title": "Install the Core extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "fox": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting FoxWallet on your home screen for quicker access.",
          "title": "Open the FoxWallet app"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      }
    },

    "frontier": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Frontier Wallet on your home screen for quicker access.",
          "title": "Open the Frontier Wallet app"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Frontier Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Frontier Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "im_token": {
      "qr_code": {
        "step1": {
          "title": "Open the imToken app",
          "description": "Put imToken app on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap Scanner Icon in top right corner",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      }
    },

    "iopay": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting ioPay on your home screen for faster access to your wallet.",
          "title": "Open the ioPay app"
        },
        "step2": {
          "description": "You can easily backup your wallet using our backup feature on your phone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the WalletConnect button"
        }
      }
    },

    "kaikas": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Kaikas to your taskbar for quicker access to your wallet.",
          "title": "Install the Kaikas extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the Kaikas app",
          "description": "Put Kaikas app on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap Scanner Icon in top right corner",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      }
    },

    "kaia": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Kaia to your taskbar for quicker access to your wallet.",
          "title": "Install the Kaia extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the Kaia app",
          "description": "Put Kaia app on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap Scanner Icon in top right corner",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      }
    },

    "kraken": {
      "qr_code": {
        "step1": {
          "title": "Open the Kraken Wallet app",
          "description": "Add Kraken Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "kresus": {
      "qr_code": {
        "step1": {
          "title": "Open the Kresus Wallet app",
          "description": "Add Kresus Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "magicEden": {
      "extension": {
        "step1": {
          "title": "Install the Magic Eden extension",
          "description": "We recommend pinning Magic Eden to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "metamask": {
      "qr_code": {
        "step1": {
          "title": "Open the MetaMask app",
          "description": "We recommend putting MetaMask on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the MetaMask extension",
          "description": "We recommend pinning MetaMask to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "nestwallet": {
      "extension": {
        "step1": {
          "title": "Install the NestWallet extension",
          "description": "We recommend pinning NestWallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "okx": {
      "qr_code": {
        "step1": {
          "title": "Open the OKX Wallet app",
          "description": "We recommend putting OKX Wallet on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the OKX Wallet extension",
          "description": "We recommend pinning OKX Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "omni": {
      "qr_code": {
        "step1": {
          "title": "Open the Omni app",
          "description": "Add Omni to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your home screen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "1inch": {
      "qr_code": {
        "step1": {
          "description": "Put 1inch Wallet on your home screen for faster access to your wallet.",
          "title": "Open the 1inch Wallet app"
        },
        "step2": {
          "description": "Create a wallet and username, or import an existing wallet.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the Scan QR button"
        }
      }
    },

    "token_pocket": {
      "qr_code": {
        "step1": {
          "title": "Open the TokenPocket app",
          "description": "We recommend putting TokenPocket on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the TokenPocket extension",
          "description": "We recommend pinning TokenPocket to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "trust": {
      "qr_code": {
        "step1": {
          "title": "Open the Trust Wallet app",
          "description": "Put Trust Wallet on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap WalletConnect in Settings",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the Trust Wallet extension",
          "description": "Click at the top right of your browser and pin Trust Wallet for easy access."
        },
        "step2": {
          "title": "Create or Import a wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up Trust Wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "uniswap": {
      "qr_code": {
        "step1": {
          "title": "Open the Uniswap app",
          "description": "Add Uniswap Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "zerion": {
      "qr_code": {
        "step1": {
          "title": "Open the Zerion app",
          "description": "We recommend putting Zerion on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      },

      "extension": {
        "step1": {
          "title": "Install the Zerion extension",
          "description": "We recommend pinning Zerion to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "rainbow": {
      "qr_code": {
        "step1": {
          "title": "Open the Rainbow app",
          "description": "We recommend putting Rainbow on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "You can easily backup your wallet using our backup feature on your phone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "enkrypt": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Enkrypt Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Enkrypt Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "frame": {
      "extension": {
        "step1": {
          "description": "We recommend pinning Frame to your taskbar for quicker access to your wallet.",
          "title": "Install Frame & the companion extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "one_key": {
      "extension": {
        "step1": {
          "title": "Install the OneKey Wallet extension",
          "description": "We recommend pinning OneKey Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "paraswap": {
      "qr_code": {
        "step1": {
          "title": "Open the ParaSwap app",
          "description": "Add ParaSwap Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      }
    },

    "phantom": {
      "extension": {
        "step1": {
          "title": "Install the Phantom extension",
          "description": "We recommend pinning Phantom to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "rabby": {
      "extension": {
        "step1": {
          "title": "Install the Rabby extension",
          "description": "We recommend pinning Rabby to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "ronin": {
      "qr_code": {
        "step1": {
          "description": "We recommend putting Ronin Wallet on your home screen for quicker access.",
          "title": "Open the Ronin Wallet app"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "After you scan, a connection prompt will appear for you to connect your wallet.",
          "title": "Tap the scan button"
        }
      },

      "extension": {
        "step1": {
          "description": "We recommend pinning Ronin Wallet to your taskbar for quicker access to your wallet.",
          "title": "Install the Ronin Wallet extension"
        },
        "step2": {
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone.",
          "title": "Create or Import a Wallet"
        },
        "step3": {
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension.",
          "title": "Refresh your browser"
        }
      }
    },

    "ramper": {
      "extension": {
        "step1": {
          "title": "Install the Ramper extension",
          "description": "We recommend pinning Ramper to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "safeheron": {
      "extension": {
        "step1": {
          "title": "Install the Core extension",
          "description": "We recommend pinning Safeheron to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "taho": {
      "extension": {
        "step1": {
          "title": "Install the Taho extension",
          "description": "We recommend pinning Taho to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "talisman": {
      "extension": {
        "step1": {
          "title": "Install the Talisman extension",
          "description": "We recommend pinning Talisman to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import an Ethereum Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "xdefi": {
      "extension": {
        "step1": {
          "title": "Install the XDEFI Wallet extension",
          "description": "We recommend pinning XDEFI Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "zeal": {
      "qr_code": {
        "step1": {
          "title": "Open the Zeal app",
          "description": "Add Zeal Wallet to your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the QR icon and scan",
          "description": "Tap the QR icon on your homescreen, scan the code and confirm the prompt to connect."
        }
      },
      "extension": {
        "step1": {
          "title": "Install the Zeal extension",
          "description": "We recommend pinning Zeal to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "safepal": {
      "extension": {
        "step1": {
          "title": "Install the SafePal Wallet extension",
          "description": "Click at the top right of your browser and pin SafePal Wallet for easy access."
        },
        "step2": {
          "title": "Create or Import a wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up SafePal Wallet, click below to refresh the browser and load up the extension."
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the SafePal Wallet app",
          "description": "Put SafePal Wallet on your home screen for faster access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap WalletConnect in Settings",
          "description": "Choose New Connection, then scan the QR code and confirm the prompt to connect."
        }
      }
    },

    "desig": {
      "extension": {
        "step1": {
          "title": "Install the Desig extension",
          "description": "We recommend pinning Desig to your taskbar for easier access to your wallet."
        },
        "step2": {
          "title": "Create a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      }
    },

    "subwallet": {
      "extension": {
        "step1": {
          "title": "Install the SubWallet extension",
          "description": "We recommend pinning SubWallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your recovery phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the SubWallet app",
          "description": "We recommend putting SubWallet on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "clv": {
      "extension": {
        "step1": {
          "title": "Install the CLV Wallet extension",
          "description": "We recommend pinning CLV Wallet to your taskbar for quicker access to your wallet."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Refresh your browser",
          "description": "Once you set up your wallet, click below to refresh the browser and load up the extension."
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the CLV Wallet app",
          "description": "We recommend putting CLV Wallet on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or Import a Wallet",
          "description": "Be sure to back up your wallet using a secure method. Never share your secret phrase with anyone."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "okto": {
      "qr_code": {
        "step1": {
          "title": "Open the Okto app",
          "description": "Add Okto to your home screen for quick access"
        },
        "step2": {
          "title": "Create an MPC Wallet",
          "description": "Create an account and generate a wallet"
        },
        "step3": {
          "title": "Tap WalletConnect in Settings",
          "description": "Tap the Scan QR icon at the top right and confirm the prompt to connect."
        }
      }
    },

    "ledger": {
      "desktop": {
        "step1": {
          "title": "Open the Ledger Live app",
          "description": "We recommend putting Ledger Live on your home screen for quicker access."
        },
        "step2": {
          "title": "Set up your Ledger",
          "description": "Set up a new Ledger or connect to an existing one."
        },
        "step3": {
          "title": "Connect",
          "description": "A connection prompt will appear for you to connect your wallet."
        }
      },
      "qr_code": {
        "step1": {
          "title": "Open the Ledger Live app",
          "description": "We recommend putting Ledger Live on your home screen for quicker access."
        },
        "step2": {
          "title": "Set up your Ledger",
          "description": "You can either sync with the desktop app or connect your Ledger."
        },
        "step3": {
          "title": "Scan the code",
          "description": "Tap WalletConnect then Switch to Scanner. After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    },

    "valora": {
      "qr_code": {
        "step1": {
          "title": "Open the Valora app",
          "description": "We recommend putting Valora on your home screen for quicker access."
        },
        "step2": {
          "title": "Create or import a wallet",
          "description": "Create a new wallet or import an existing one."
        },
        "step3": {
          "title": "Tap the scan button",
          "description": "After you scan, a connection prompt will appear for you to connect your wallet."
        }
      }
    }
  }
}
`;
    },
    34017: (e, t, r) => {
      "use strict";
      r.d(t, { m: () => o });
      var n = r(99323),
        i = r(84403),
        o = new (class extends n.Q {
          #e;
          #t;
          #r;
          constructor() {
            super(),
              (this.#r = (e) => {
                if (!i.S$ && window.addEventListener) {
                  let t = () => e();
                  return (
                    window.addEventListener("visibilitychange", t, !1),
                    () => {
                      window.removeEventListener("visibilitychange", t);
                    }
                  );
                }
              });
          }
          onSubscribe() {
            this.#t || this.setEventListener(this.#r);
          }
          onUnsubscribe() {
            this.hasListeners() || (this.#t?.(), (this.#t = void 0));
          }
          setEventListener(e) {
            (this.#r = e),
              this.#t?.(),
              (this.#t = e((e) => {
                "boolean" == typeof e ? this.setFocused(e) : this.onFocus();
              }));
          }
          setFocused(e) {
            this.#e !== e && ((this.#e = e), this.onFocus());
          }
          onFocus() {
            let e = this.isFocused();
            this.listeners.forEach((t) => {
              t(e);
            });
          }
          isFocused() {
            return "boolean" == typeof this.#e
              ? this.#e
              : globalThis.document?.visibilityState !== "hidden";
          }
        })();
    },
    1049: (e, t, r) => {
      "use strict";
      r.d(t, { $: () => a, s: () => s });
      var n = r(15586),
        i = r(2955),
        o = r(14267),
        s = class extends i.k {
          #n;
          #i;
          #o;
          constructor(e) {
            super(),
              (this.mutationId = e.mutationId),
              (this.#i = e.mutationCache),
              (this.#n = []),
              (this.state = e.state || a()),
              this.setOptions(e.options),
              this.scheduleGc();
          }
          setOptions(e) {
            (this.options = e), this.updateGcTime(this.options.gcTime);
          }
          get meta() {
            return this.options.meta;
          }
          addObserver(e) {
            this.#n.includes(e) ||
              (this.#n.push(e),
              this.clearGcTimeout(),
              this.#i.notify({
                type: "observerAdded",
                mutation: this,
                observer: e,
              }));
          }
          removeObserver(e) {
            (this.#n = this.#n.filter((t) => t !== e)),
              this.scheduleGc(),
              this.#i.notify({
                type: "observerRemoved",
                mutation: this,
                observer: e,
              });
          }
          optionalRemove() {
            this.#n.length ||
              ("pending" === this.state.status
                ? this.scheduleGc()
                : this.#i.remove(this));
          }
          continue() {
            return this.#o?.continue() ?? this.execute(this.state.variables);
          }
          async execute(e) {
            this.#o = (0, o.II)({
              fn: () =>
                this.options.mutationFn
                  ? this.options.mutationFn(e)
                  : Promise.reject(Error("No mutationFn found")),
              onFail: (e, t) => {
                this.#s({ type: "failed", failureCount: e, error: t });
              },
              onPause: () => {
                this.#s({ type: "pause" });
              },
              onContinue: () => {
                this.#s({ type: "continue" });
              },
              retry: this.options.retry ?? 0,
              retryDelay: this.options.retryDelay,
              networkMode: this.options.networkMode,
              canRun: () => this.#i.canRun(this),
            });
            let t = "pending" === this.state.status,
              r = !this.#o.canStart();
            try {
              if (!t) {
                this.#s({ type: "pending", variables: e, isPaused: r }),
                  await this.#i.config.onMutate?.(e, this);
                let t = await this.options.onMutate?.(e);
                t !== this.state.context &&
                  this.#s({
                    type: "pending",
                    context: t,
                    variables: e,
                    isPaused: r,
                  });
              }
              let n = await this.#o.start();
              return (
                await this.#i.config.onSuccess?.(
                  n,
                  e,
                  this.state.context,
                  this
                ),
                await this.options.onSuccess?.(n, e, this.state.context),
                await this.#i.config.onSettled?.(
                  n,
                  null,
                  this.state.variables,
                  this.state.context,
                  this
                ),
                await this.options.onSettled?.(n, null, e, this.state.context),
                this.#s({ type: "success", data: n }),
                n
              );
            } catch (t) {
              try {
                throw (
                  (await this.#i.config.onError?.(
                    t,
                    e,
                    this.state.context,
                    this
                  ),
                  await this.options.onError?.(t, e, this.state.context),
                  await this.#i.config.onSettled?.(
                    void 0,
                    t,
                    this.state.variables,
                    this.state.context,
                    this
                  ),
                  await this.options.onSettled?.(
                    void 0,
                    t,
                    e,
                    this.state.context
                  ),
                  t)
                );
              } finally {
                this.#s({ type: "error", error: t });
              }
            } finally {
              this.#i.runNext(this);
            }
          }
          #s(e) {
            (this.state = ((t) => {
              switch (e.type) {
                case "failed":
                  return {
                    ...t,
                    failureCount: e.failureCount,
                    failureReason: e.error,
                  };
                case "pause":
                  return { ...t, isPaused: !0 };
                case "continue":
                  return { ...t, isPaused: !1 };
                case "pending":
                  return {
                    ...t,
                    context: e.context,
                    data: void 0,
                    failureCount: 0,
                    failureReason: null,
                    error: null,
                    isPaused: e.isPaused,
                    status: "pending",
                    variables: e.variables,
                    submittedAt: Date.now(),
                  };
                case "success":
                  return {
                    ...t,
                    data: e.data,
                    failureCount: 0,
                    failureReason: null,
                    error: null,
                    status: "success",
                    isPaused: !1,
                  };
                case "error":
                  return {
                    ...t,
                    data: void 0,
                    error: e.error,
                    failureCount: t.failureCount + 1,
                    failureReason: e.error,
                    isPaused: !1,
                    status: "error",
                  };
              }
            })(this.state)),
              n.j.batch(() => {
                this.#n.forEach((t) => {
                  t.onMutationUpdate(e);
                }),
                  this.#i.notify({
                    mutation: this,
                    type: "updated",
                    action: e,
                  });
              });
          }
        };
      function a() {
        return {
          context: void 0,
          data: void 0,
          error: null,
          failureCount: 0,
          failureReason: null,
          isPaused: !1,
          status: "idle",
          variables: void 0,
          submittedAt: 0,
        };
      }
    },
    15586: (e, t, r) => {
      "use strict";
      r.d(t, { j: () => n });
      var n = (function () {
        let e = [],
          t = 0,
          r = (e) => {
            e();
          },
          n = (e) => {
            e();
          },
          i = (e) => setTimeout(e, 0),
          o = (n) => {
            t
              ? e.push(n)
              : i(() => {
                  r(n);
                });
          },
          s = () => {
            let t = e;
            (e = []),
              t.length &&
                i(() => {
                  n(() => {
                    t.forEach((e) => {
                      r(e);
                    });
                  });
                });
          };
        return {
          batch: (e) => {
            let r;
            t++;
            try {
              r = e();
            } finally {
              --t || s();
            }
            return r;
          },
          batchCalls:
            (e) =>
            (...t) => {
              o(() => {
                e(...t);
              });
            },
          schedule: o,
          setNotifyFunction: (e) => {
            r = e;
          },
          setBatchNotifyFunction: (e) => {
            n = e;
          },
          setScheduler: (e) => {
            i = e;
          },
        };
      })();
    },
    38248: (e, t, r) => {
      "use strict";
      r.d(t, { t: () => o });
      var n = r(99323),
        i = r(84403),
        o = new (class extends n.Q {
          #a = !0;
          #t;
          #r;
          constructor() {
            super(),
              (this.#r = (e) => {
                if (!i.S$ && window.addEventListener) {
                  let t = () => e(!0),
                    r = () => e(!1);
                  return (
                    window.addEventListener("online", t, !1),
                    window.addEventListener("offline", r, !1),
                    () => {
                      window.removeEventListener("online", t),
                        window.removeEventListener("offline", r);
                    }
                  );
                }
              });
          }
          onSubscribe() {
            this.#t || this.setEventListener(this.#r);
          }
          onUnsubscribe() {
            this.hasListeners() || (this.#t?.(), (this.#t = void 0));
          }
          setEventListener(e) {
            (this.#r = e),
              this.#t?.(),
              (this.#t = e(this.setOnline.bind(this)));
          }
          setOnline(e) {
            this.#a !== e &&
              ((this.#a = e),
              this.listeners.forEach((t) => {
                t(e);
              }));
          }
          isOnline() {
            return this.#a;
          }
        })();
    },
    47702: (e, t, r) => {
      "use strict";
      r.d(t, { X: () => a, k: () => c });
      var n = r(84403),
        i = r(15586),
        o = r(14267),
        s = r(2955),
        a = class extends s.k {
          #c;
          #l;
          #u;
          #o;
          #d;
          #h;
          constructor(e) {
            super(),
              (this.#h = !1),
              (this.#d = e.defaultOptions),
              this.setOptions(e.options),
              (this.observers = []),
              (this.#u = e.cache),
              (this.queryKey = e.queryKey),
              (this.queryHash = e.queryHash),
              (this.#c = (function (e) {
                let t =
                    "function" == typeof e.initialData
                      ? e.initialData()
                      : e.initialData,
                  r = void 0 !== t,
                  n = r
                    ? "function" == typeof e.initialDataUpdatedAt
                      ? e.initialDataUpdatedAt()
                      : e.initialDataUpdatedAt
                    : 0;
                return {
                  data: t,
                  dataUpdateCount: 0,
                  dataUpdatedAt: r ? n ?? Date.now() : 0,
                  error: null,
                  errorUpdateCount: 0,
                  errorUpdatedAt: 0,
                  fetchFailureCount: 0,
                  fetchFailureReason: null,
                  fetchMeta: null,
                  isInvalidated: !1,
                  status: r ? "success" : "pending",
                  fetchStatus: "idle",
                };
              })(this.options)),
              (this.state = e.state ?? this.#c),
              this.scheduleGc();
          }
          get meta() {
            return this.options.meta;
          }
          get promise() {
            return this.#o?.promise;
          }
          setOptions(e) {
            (this.options = { ...this.#d, ...e }),
              this.updateGcTime(this.options.gcTime);
          }
          optionalRemove() {
            this.observers.length ||
              "idle" !== this.state.fetchStatus ||
              this.#u.remove(this);
          }
          setData(e, t) {
            let r = (0, n.pl)(this.state.data, e, this.options);
            return (
              this.#s({
                data: r,
                type: "success",
                dataUpdatedAt: t?.updatedAt,
                manual: t?.manual,
              }),
              r
            );
          }
          setState(e, t) {
            this.#s({ type: "setState", state: e, setStateOptions: t });
          }
          cancel(e) {
            let t = this.#o?.promise;
            return (
              this.#o?.cancel(e),
              t ? t.then(n.lQ).catch(n.lQ) : Promise.resolve()
            );
          }
          destroy() {
            super.destroy(), this.cancel({ silent: !0 });
          }
          reset() {
            this.destroy(), this.setState(this.#c);
          }
          isActive() {
            return this.observers.some(
              (e) => !1 !== (0, n.Eh)(e.options.enabled, this)
            );
          }
          isDisabled() {
            return this.getObserversCount() > 0
              ? !this.isActive()
              : this.options.queryFn === n.hT ||
                  this.state.dataUpdateCount + this.state.errorUpdateCount ===
                    0;
          }
          isStale() {
            return (
              !!this.state.isInvalidated ||
              (this.getObserversCount() > 0
                ? this.observers.some((e) => e.getCurrentResult().isStale)
                : void 0 === this.state.data)
            );
          }
          isStaleByTime(e = 0) {
            return (
              this.state.isInvalidated ||
              void 0 === this.state.data ||
              !(0, n.j3)(this.state.dataUpdatedAt, e)
            );
          }
          onFocus() {
            let e = this.observers.find((e) => e.shouldFetchOnWindowFocus());
            e?.refetch({ cancelRefetch: !1 }), this.#o?.continue();
          }
          onOnline() {
            let e = this.observers.find((e) => e.shouldFetchOnReconnect());
            e?.refetch({ cancelRefetch: !1 }), this.#o?.continue();
          }
          addObserver(e) {
            this.observers.includes(e) ||
              (this.observers.push(e),
              this.clearGcTimeout(),
              this.#u.notify({
                type: "observerAdded",
                query: this,
                observer: e,
              }));
          }
          removeObserver(e) {
            this.observers.includes(e) &&
              ((this.observers = this.observers.filter((t) => t !== e)),
              this.observers.length ||
                (this.#o &&
                  (this.#h
                    ? this.#o.cancel({ revert: !0 })
                    : this.#o.cancelRetry()),
                this.scheduleGc()),
              this.#u.notify({
                type: "observerRemoved",
                query: this,
                observer: e,
              }));
          }
          getObserversCount() {
            return this.observers.length;
          }
          invalidate() {
            this.state.isInvalidated || this.#s({ type: "invalidate" });
          }
          fetch(e, t) {
            if ("idle" !== this.state.fetchStatus) {
              if (void 0 !== this.state.data && t?.cancelRefetch)
                this.cancel({ silent: !0 });
              else if (this.#o) return this.#o.continueRetry(), this.#o.promise;
            }
            if ((e && this.setOptions(e), !this.options.queryFn)) {
              let e = this.observers.find((e) => e.options.queryFn);
              e && this.setOptions(e.options);
            }
            let r = new AbortController(),
              i = (e) => {
                Object.defineProperty(e, "signal", {
                  enumerable: !0,
                  get: () => ((this.#h = !0), r.signal),
                });
              },
              s = {
                fetchOptions: t,
                options: this.options,
                queryKey: this.queryKey,
                state: this.state,
                fetchFn: () => {
                  let e = (0, n.ZM)(this.options, t),
                    r = { queryKey: this.queryKey, meta: this.meta };
                  return (i(r), (this.#h = !1), this.options.persister)
                    ? this.options.persister(e, r, this)
                    : e(r);
                },
              };
            i(s),
              this.options.behavior?.onFetch(s, this),
              (this.#l = this.state),
              ("idle" === this.state.fetchStatus ||
                this.state.fetchMeta !== s.fetchOptions?.meta) &&
                this.#s({ type: "fetch", meta: s.fetchOptions?.meta });
            let a = (e) => {
              ((0, o.wm)(e) && e.silent) ||
                this.#s({ type: "error", error: e }),
                (0, o.wm)(e) ||
                  (this.#u.config.onError?.(e, this),
                  this.#u.config.onSettled?.(this.state.data, e, this)),
                this.scheduleGc();
            };
            return (
              (this.#o = (0, o.II)({
                initialPromise: t?.initialPromise,
                fn: s.fetchFn,
                abort: r.abort.bind(r),
                onSuccess: (e) => {
                  if (void 0 === e) {
                    a(Error(`${this.queryHash} data is undefined`));
                    return;
                  }
                  try {
                    this.setData(e);
                  } catch (e) {
                    a(e);
                    return;
                  }
                  this.#u.config.onSuccess?.(e, this),
                    this.#u.config.onSettled?.(e, this.state.error, this),
                    this.scheduleGc();
                },
                onError: a,
                onFail: (e, t) => {
                  this.#s({ type: "failed", failureCount: e, error: t });
                },
                onPause: () => {
                  this.#s({ type: "pause" });
                },
                onContinue: () => {
                  this.#s({ type: "continue" });
                },
                retry: s.options.retry,
                retryDelay: s.options.retryDelay,
                networkMode: s.options.networkMode,
                canRun: () => !0,
              })),
              this.#o.start()
            );
          }
          #s(e) {
            (this.state = ((t) => {
              switch (e.type) {
                case "failed":
                  return {
                    ...t,
                    fetchFailureCount: e.failureCount,
                    fetchFailureReason: e.error,
                  };
                case "pause":
                  return { ...t, fetchStatus: "paused" };
                case "continue":
                  return { ...t, fetchStatus: "fetching" };
                case "fetch":
                  return {
                    ...t,
                    ...c(t.data, this.options),
                    fetchMeta: e.meta ?? null,
                  };
                case "success":
                  return {
                    ...t,
                    data: e.data,
                    dataUpdateCount: t.dataUpdateCount + 1,
                    dataUpdatedAt: e.dataUpdatedAt ?? Date.now(),
                    error: null,
                    isInvalidated: !1,
                    status: "success",
                    ...(!e.manual && {
                      fetchStatus: "idle",
                      fetchFailureCount: 0,
                      fetchFailureReason: null,
                    }),
                  };
                case "error":
                  let r = e.error;
                  if ((0, o.wm)(r) && r.revert && this.#l)
                    return { ...this.#l, fetchStatus: "idle" };
                  return {
                    ...t,
                    error: r,
                    errorUpdateCount: t.errorUpdateCount + 1,
                    errorUpdatedAt: Date.now(),
                    fetchFailureCount: t.fetchFailureCount + 1,
                    fetchFailureReason: r,
                    fetchStatus: "idle",
                    status: "error",
                  };
                case "invalidate":
                  return { ...t, isInvalidated: !0 };
                case "setState":
                  return { ...t, ...e.state };
              }
            })(this.state)),
              i.j.batch(() => {
                this.observers.forEach((e) => {
                  e.onQueryUpdate();
                }),
                  this.#u.notify({ query: this, type: "updated", action: e });
              });
          }
        };
      function c(e, t) {
        return {
          fetchFailureCount: 0,
          fetchFailureReason: null,
          fetchStatus: (0, o.v_)(t.networkMode) ? "fetching" : "paused",
          ...(void 0 === e && { error: null, status: "pending" }),
        };
      }
    },
    2955: (e, t, r) => {
      "use strict";
      r.d(t, { k: () => i });
      var n = r(84403),
        i = class {
          #f;
          destroy() {
            this.clearGcTimeout();
          }
          scheduleGc() {
            this.clearGcTimeout(),
              (0, n.gn)(this.gcTime) &&
                (this.#f = setTimeout(() => {
                  this.optionalRemove();
                }, this.gcTime));
          }
          updateGcTime(e) {
            this.gcTime = Math.max(this.gcTime || 0, e ?? (n.S$ ? 1 / 0 : 3e5));
          }
          clearGcTimeout() {
            this.#f && (clearTimeout(this.#f), (this.#f = void 0));
          }
        };
    },
    14267: (e, t, r) => {
      "use strict";
      r.d(t, { II: () => d, v_: () => c, wm: () => u });
      var n = r(34017),
        i = r(38248),
        o = r(41277),
        s = r(84403);
      function a(e) {
        return Math.min(1e3 * 2 ** e, 3e4);
      }
      function c(e) {
        return (e ?? "online") !== "online" || i.t.isOnline();
      }
      var l = class extends Error {
        constructor(e) {
          super("CancelledError"),
            (this.revert = e?.revert),
            (this.silent = e?.silent);
        }
      };
      function u(e) {
        return e instanceof l;
      }
      function d(e) {
        let t,
          r = !1,
          u = 0,
          d = !1,
          h = (0, o.T)(),
          f = () =>
            n.m.isFocused() &&
            ("always" === e.networkMode || i.t.isOnline()) &&
            e.canRun(),
          p = () => c(e.networkMode) && e.canRun(),
          m = (r) => {
            d || ((d = !0), e.onSuccess?.(r), t?.(), h.resolve(r));
          },
          g = (r) => {
            d || ((d = !0), e.onError?.(r), t?.(), h.reject(r));
          },
          y = () =>
            new Promise((r) => {
              (t = (e) => {
                (d || f()) && r(e);
              }),
                e.onPause?.();
            }).then(() => {
              (t = void 0), d || e.onContinue?.();
            }),
          b = () => {
            let t;
            if (d) return;
            let n = 0 === u ? e.initialPromise : void 0;
            try {
              t = n ?? e.fn();
            } catch (e) {
              t = Promise.reject(e);
            }
            Promise.resolve(t)
              .then(m)
              .catch((t) => {
                if (d) return;
                let n = e.retry ?? (s.S$ ? 0 : 3),
                  i = e.retryDelay ?? a,
                  o = "function" == typeof i ? i(u, t) : i,
                  c =
                    !0 === n ||
                    ("number" == typeof n && u < n) ||
                    ("function" == typeof n && n(u, t));
                if (r || !c) {
                  g(t);
                  return;
                }
                u++,
                  e.onFail?.(u, t),
                  (0, s.yy)(o)
                    .then(() => (f() ? void 0 : y()))
                    .then(() => {
                      r ? g(t) : b();
                    });
              });
          };
        return {
          promise: h,
          cancel: (t) => {
            d || (g(new l(t)), e.abort?.());
          },
          continue: () => (t?.(), h),
          cancelRetry: () => {
            r = !0;
          },
          continueRetry: () => {
            r = !1;
          },
          canStart: p,
          start: () => (p() ? b() : y().then(b), h),
        };
      }
    },
    99323: (e, t, r) => {
      "use strict";
      r.d(t, { Q: () => n });
      var n = class {
        constructor() {
          (this.listeners = new Set()),
            (this.subscribe = this.subscribe.bind(this));
        }
        subscribe(e) {
          return (
            this.listeners.add(e),
            this.onSubscribe(),
            () => {
              this.listeners.delete(e), this.onUnsubscribe();
            }
          );
        }
        hasListeners() {
          return this.listeners.size > 0;
        }
        onSubscribe() {}
        onUnsubscribe() {}
      };
    },
    41277: (e, t, r) => {
      "use strict";
      function n() {
        let e, t;
        let r = new Promise((r, n) => {
          (e = r), (t = n);
        });
        function n(e) {
          Object.assign(r, e), delete r.resolve, delete r.reject;
        }
        return (
          (r.status = "pending"),
          r.catch(() => {}),
          (r.resolve = (t) => {
            n({ status: "fulfilled", value: t }), e(t);
          }),
          (r.reject = (e) => {
            n({ status: "rejected", reason: e }), t(e);
          }),
          r
        );
      }
      r.d(t, { T: () => n });
    },
    84403: (e, t, r) => {
      "use strict";
      r.d(t, {
        Cp: () => p,
        EN: () => f,
        Eh: () => l,
        F$: () => h,
        MK: () => u,
        S$: () => n,
        ZM: () => E,
        ZZ: () => x,
        Zw: () => o,
        d2: () => c,
        f8: () => m,
        gn: () => s,
        hT: () => C,
        j3: () => a,
        lQ: () => i,
        nJ: () => d,
        pl: () => v,
        y9: () => A,
        yy: () => w,
      });
      var n = "undefined" == typeof window || "Deno" in globalThis;
      function i() {}
      function o(e, t) {
        return "function" == typeof e ? e(t) : e;
      }
      function s(e) {
        return "number" == typeof e && e >= 0 && e !== 1 / 0;
      }
      function a(e, t) {
        return Math.max(e + (t || 0) - Date.now(), 0);
      }
      function c(e, t) {
        return "function" == typeof e ? e(t) : e;
      }
      function l(e, t) {
        return "function" == typeof e ? e(t) : e;
      }
      function u(e, t) {
        let {
          type: r = "all",
          exact: n,
          fetchStatus: i,
          predicate: o,
          queryKey: s,
          stale: a,
        } = e;
        if (s) {
          if (n) {
            if (t.queryHash !== h(s, t.options)) return !1;
          } else if (!p(t.queryKey, s)) return !1;
        }
        if ("all" !== r) {
          let e = t.isActive();
          if (("active" === r && !e) || ("inactive" === r && e)) return !1;
        }
        return (
          ("boolean" != typeof a || t.isStale() === a) &&
          (!i || i === t.state.fetchStatus) &&
          (!o || !!o(t))
        );
      }
      function d(e, t) {
        let { exact: r, status: n, predicate: i, mutationKey: o } = e;
        if (o) {
          if (!t.options.mutationKey) return !1;
          if (r) {
            if (f(t.options.mutationKey) !== f(o)) return !1;
          } else if (!p(t.options.mutationKey, o)) return !1;
        }
        return (!n || t.state.status === n) && (!i || !!i(t));
      }
      function h(e, t) {
        return (t?.queryKeyHashFn || f)(e);
      }
      function f(e) {
        return JSON.stringify(e, (e, t) =>
          y(t)
            ? Object.keys(t)
                .sort()
                .reduce((e, r) => ((e[r] = t[r]), e), {})
            : t
        );
      }
      function p(e, t) {
        return (
          e === t ||
          (typeof e == typeof t &&
            !!e &&
            !!t &&
            "object" == typeof e &&
            "object" == typeof t &&
            !Object.keys(t).some((r) => !p(e[r], t[r])))
        );
      }
      function m(e, t) {
        if (!t || Object.keys(e).length !== Object.keys(t).length) return !1;
        for (let r in e) if (e[r] !== t[r]) return !1;
        return !0;
      }
      function g(e) {
        return Array.isArray(e) && e.length === Object.keys(e).length;
      }
      function y(e) {
        if (!b(e)) return !1;
        let t = e.constructor;
        if (void 0 === t) return !0;
        let r = t.prototype;
        return (
          !!(b(r) && r.hasOwnProperty("isPrototypeOf")) &&
          Object.getPrototypeOf(e) === Object.prototype
        );
      }
      function b(e) {
        return "[object Object]" === Object.prototype.toString.call(e);
      }
      function w(e) {
        return new Promise((t) => {
          setTimeout(t, e);
        });
      }
      function v(e, t, r) {
        return "function" == typeof r.structuralSharing
          ? r.structuralSharing(e, t)
          : !1 !== r.structuralSharing
          ? (function e(t, r) {
              if (t === r) return t;
              let n = g(t) && g(r);
              if (n || (y(t) && y(r))) {
                let i = n ? t : Object.keys(t),
                  o = i.length,
                  s = n ? r : Object.keys(r),
                  a = s.length,
                  c = n ? [] : {},
                  l = 0;
                for (let o = 0; o < a; o++) {
                  let a = n ? o : s[o];
                  ((!n && i.includes(a)) || n) &&
                  void 0 === t[a] &&
                  void 0 === r[a]
                    ? ((c[a] = void 0), l++)
                    : ((c[a] = e(t[a], r[a])),
                      c[a] === t[a] && void 0 !== t[a] && l++);
                }
                return o === a && l === o ? t : c;
              }
              return r;
            })(e, t)
          : t;
      }
      function A(e, t, r = 0) {
        let n = [...e, t];
        return r && n.length > r ? n.slice(1) : n;
      }
      function x(e, t, r = 0) {
        let n = [t, ...e];
        return r && n.length > r ? n.slice(0, -1) : n;
      }
      var C = Symbol();
      function E(e, t) {
        return !e.queryFn && t?.initialPromise
          ? () => t.initialPromise
          : e.queryFn && e.queryFn !== C
          ? e.queryFn
          : () => Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`));
      }
    },
    35906: (e, t, r) => {
      "use strict";
      r.d(t, { Ht: () => a, jE: () => s });
      var n = r(12115),
        i = r(95155),
        o = n.createContext(void 0),
        s = (e) => {
          let t = n.useContext(o);
          if (e) return e;
          if (!t)
            throw Error(
              "No QueryClient set, use QueryClientProvider to set one"
            );
          return t;
        },
        a = (e) => {
          let { client: t, children: r } = e;
          return (
            n.useEffect(
              () => (
                t.mount(),
                () => {
                  t.unmount();
                }
              ),
              [t]
            ),
            (0, i.jsx)(o.Provider, { value: t, children: r })
          );
        };
    },
    25848: (e, t, r) => {
      "use strict";
      r.d(t, { n: () => d });
      var n = r(12115),
        i = r(1049),
        o = r(15586),
        s = r(99323),
        a = r(84403),
        c = class extends s.Q {
          #p;
          #m = void 0;
          #g;
          #y;
          constructor(e, t) {
            super(),
              (this.#p = e),
              this.setOptions(t),
              this.bindMethods(),
              this.#b();
          }
          bindMethods() {
            (this.mutate = this.mutate.bind(this)),
              (this.reset = this.reset.bind(this));
          }
          setOptions(e) {
            let t = this.options;
            (this.options = this.#p.defaultMutationOptions(e)),
              (0, a.f8)(this.options, t) ||
                this.#p
                  .getMutationCache()
                  .notify({
                    type: "observerOptionsUpdated",
                    mutation: this.#g,
                    observer: this,
                  }),
              t?.mutationKey &&
              this.options.mutationKey &&
              (0, a.EN)(t.mutationKey) !== (0, a.EN)(this.options.mutationKey)
                ? this.reset()
                : this.#g?.state.status === "pending" &&
                  this.#g.setOptions(this.options);
          }
          onUnsubscribe() {
            this.hasListeners() || this.#g?.removeObserver(this);
          }
          onMutationUpdate(e) {
            this.#b(), this.#w(e);
          }
          getCurrentResult() {
            return this.#m;
          }
          reset() {
            this.#g?.removeObserver(this),
              (this.#g = void 0),
              this.#b(),
              this.#w();
          }
          mutate(e, t) {
            return (
              (this.#y = t),
              this.#g?.removeObserver(this),
              (this.#g = this.#p
                .getMutationCache()
                .build(this.#p, this.options)),
              this.#g.addObserver(this),
              this.#g.execute(e)
            );
          }
          #b() {
            let e = this.#g?.state ?? (0, i.$)();
            this.#m = {
              ...e,
              isPending: "pending" === e.status,
              isSuccess: "success" === e.status,
              isError: "error" === e.status,
              isIdle: "idle" === e.status,
              mutate: this.mutate,
              reset: this.reset,
            };
          }
          #w(e) {
            o.j.batch(() => {
              if (this.#y && this.hasListeners()) {
                let t = this.#m.variables,
                  r = this.#m.context;
                e?.type === "success"
                  ? (this.#y.onSuccess?.(e.data, t, r),
                    this.#y.onSettled?.(e.data, null, t, r))
                  : e?.type === "error" &&
                    (this.#y.onError?.(e.error, t, r),
                    this.#y.onSettled?.(void 0, e.error, t, r));
              }
              this.listeners.forEach((e) => {
                e(this.#m);
              });
            });
          }
        },
        l = r(35906),
        u = r(96373);
      function d(e, t) {
        let r = (0, l.jE)(t),
          [i] = n.useState(() => new c(r, e));
        n.useEffect(() => {
          i.setOptions(e);
        }, [i, e]);
        let s = n.useSyncExternalStore(
            n.useCallback((e) => i.subscribe(o.j.batchCalls(e)), [i]),
            () => i.getCurrentResult(),
            () => i.getCurrentResult()
          ),
          a = n.useCallback(
            (e, t) => {
              i.mutate(e, t).catch(u.l);
            },
            [i]
          );
        if (s.error && (0, u.G)(i.options.throwOnError, [s.error]))
          throw s.error;
        return { ...s, mutate: a, mutateAsync: s.mutate };
      }
    },
    547: (e, t, r) => {
      "use strict";
      r.d(t, { I: () => k });
      var n = r(34017),
        i = r(15586),
        o = r(47702),
        s = r(99323),
        a = r(41277),
        c = r(84403),
        l = class extends s.Q {
          constructor(e, t) {
            super(),
              (this.options = t),
              (this.#p = e),
              (this.#v = null),
              (this.#A = (0, a.T)()),
              this.options.experimental_prefetchInRender ||
                this.#A.reject(
                  Error(
                    "experimental_prefetchInRender feature flag is not enabled"
                  )
                ),
              this.bindMethods(),
              this.setOptions(t);
          }
          #p;
          #x = void 0;
          #C = void 0;
          #m = void 0;
          #E;
          #I;
          #A;
          #v;
          #B;
          #P;
          #k;
          #S;
          #M;
          #O;
          #N = new Set();
          bindMethods() {
            this.refetch = this.refetch.bind(this);
          }
          onSubscribe() {
            1 === this.listeners.size &&
              (this.#x.addObserver(this),
              u(this.#x, this.options) ? this.#R() : this.updateResult(),
              this.#T());
          }
          onUnsubscribe() {
            this.hasListeners() || this.destroy();
          }
          shouldFetchOnReconnect() {
            return d(this.#x, this.options, this.options.refetchOnReconnect);
          }
          shouldFetchOnWindowFocus() {
            return d(this.#x, this.options, this.options.refetchOnWindowFocus);
          }
          destroy() {
            (this.listeners = new Set()),
              this.#F(),
              this.#U(),
              this.#x.removeObserver(this);
          }
          setOptions(e, t) {
            let r = this.options,
              n = this.#x;
            if (
              ((this.options = this.#p.defaultQueryOptions(e)),
              void 0 !== this.options.enabled &&
                "boolean" != typeof this.options.enabled &&
                "function" != typeof this.options.enabled &&
                "boolean" != typeof (0, c.Eh)(this.options.enabled, this.#x))
            )
              throw Error(
                "Expected enabled to be a boolean or a callback that returns a boolean"
              );
            this.#D(),
              this.#x.setOptions(this.options),
              r._defaulted &&
                !(0, c.f8)(this.options, r) &&
                this.#p
                  .getQueryCache()
                  .notify({
                    type: "observerOptionsUpdated",
                    query: this.#x,
                    observer: this,
                  });
            let i = this.hasListeners();
            i && h(this.#x, n, this.options, r) && this.#R(),
              this.updateResult(t),
              i &&
                (this.#x !== n ||
                  (0, c.Eh)(this.options.enabled, this.#x) !==
                    (0, c.Eh)(r.enabled, this.#x) ||
                  (0, c.d2)(this.options.staleTime, this.#x) !==
                    (0, c.d2)(r.staleTime, this.#x)) &&
                this.#j();
            let o = this.#L();
            i &&
              (this.#x !== n ||
                (0, c.Eh)(this.options.enabled, this.#x) !==
                  (0, c.Eh)(r.enabled, this.#x) ||
                o !== this.#O) &&
              this.#q(o);
          }
          getOptimisticResult(e) {
            let t = this.#p.getQueryCache().build(this.#p, e),
              r = this.createResult(t, e);
            return (
              (0, c.f8)(this.getCurrentResult(), r) ||
                ((this.#m = r),
                (this.#I = this.options),
                (this.#E = this.#x.state)),
              r
            );
          }
          getCurrentResult() {
            return this.#m;
          }
          trackResult(e, t) {
            let r = {};
            return (
              Object.keys(e).forEach((n) => {
                Object.defineProperty(r, n, {
                  configurable: !1,
                  enumerable: !0,
                  get: () => (this.trackProp(n), t?.(n), e[n]),
                });
              }),
              r
            );
          }
          trackProp(e) {
            this.#N.add(e);
          }
          getCurrentQuery() {
            return this.#x;
          }
          refetch({ ...e } = {}) {
            return this.fetch({ ...e });
          }
          fetchOptimistic(e) {
            let t = this.#p.defaultQueryOptions(e),
              r = this.#p.getQueryCache().build(this.#p, t);
            return r.fetch().then(() => this.createResult(r, t));
          }
          fetch(e) {
            return this.#R({ ...e, cancelRefetch: e.cancelRefetch ?? !0 }).then(
              () => (this.updateResult(), this.#m)
            );
          }
          #R(e) {
            this.#D();
            let t = this.#x.fetch(this.options, e);
            return e?.throwOnError || (t = t.catch(c.lQ)), t;
          }
          #j() {
            this.#F();
            let e = (0, c.d2)(this.options.staleTime, this.#x);
            if (c.S$ || this.#m.isStale || !(0, c.gn)(e)) return;
            let t = (0, c.j3)(this.#m.dataUpdatedAt, e);
            this.#S = setTimeout(() => {
              this.#m.isStale || this.updateResult();
            }, t + 1);
          }
          #L() {
            return (
              ("function" == typeof this.options.refetchInterval
                ? this.options.refetchInterval(this.#x)
                : this.options.refetchInterval) ?? !1
            );
          }
          #q(e) {
            this.#U(),
              (this.#O = e),
              !c.S$ &&
                !1 !== (0, c.Eh)(this.options.enabled, this.#x) &&
                (0, c.gn)(this.#O) &&
                0 !== this.#O &&
                (this.#M = setInterval(() => {
                  (this.options.refetchIntervalInBackground ||
                    n.m.isFocused()) &&
                    this.#R();
                }, this.#O));
          }
          #T() {
            this.#j(), this.#q(this.#L());
          }
          #F() {
            this.#S && (clearTimeout(this.#S), (this.#S = void 0));
          }
          #U() {
            this.#M && (clearInterval(this.#M), (this.#M = void 0));
          }
          createResult(e, t) {
            let r;
            let n = this.#x,
              i = this.options,
              s = this.#m,
              l = this.#E,
              d = this.#I,
              p = e !== n ? e.state : this.#C,
              { state: m } = e,
              g = { ...m },
              y = !1;
            if (t._optimisticResults) {
              let r = this.hasListeners(),
                s = !r && u(e, t),
                a = r && h(e, n, t, i);
              (s || a) && (g = { ...g, ...(0, o.k)(m.data, e.options) }),
                "isRestoring" === t._optimisticResults &&
                  (g.fetchStatus = "idle");
            }
            let { error: b, errorUpdatedAt: w, status: v } = g;
            if (t.select && void 0 !== g.data) {
              if (s && g.data === l?.data && t.select === this.#B) r = this.#P;
              else
                try {
                  (this.#B = t.select),
                    (r = t.select(g.data)),
                    (r = (0, c.pl)(s?.data, r, t)),
                    (this.#P = r),
                    (this.#v = null);
                } catch (e) {
                  this.#v = e;
                }
            } else r = g.data;
            if (
              void 0 !== t.placeholderData &&
              void 0 === r &&
              "pending" === v
            ) {
              let e;
              if (
                s?.isPlaceholderData &&
                t.placeholderData === d?.placeholderData
              )
                e = s.data;
              else if (
                ((e =
                  "function" == typeof t.placeholderData
                    ? t.placeholderData(this.#k?.state.data, this.#k)
                    : t.placeholderData),
                t.select && void 0 !== e)
              )
                try {
                  (e = t.select(e)), (this.#v = null);
                } catch (e) {
                  this.#v = e;
                }
              void 0 !== e &&
                ((v = "success"), (r = (0, c.pl)(s?.data, e, t)), (y = !0));
            }
            this.#v &&
              ((b = this.#v), (r = this.#P), (w = Date.now()), (v = "error"));
            let A = "fetching" === g.fetchStatus,
              x = "pending" === v,
              C = "error" === v,
              E = x && A,
              I = void 0 !== r,
              B = {
                status: v,
                fetchStatus: g.fetchStatus,
                isPending: x,
                isSuccess: "success" === v,
                isError: C,
                isInitialLoading: E,
                isLoading: E,
                data: r,
                dataUpdatedAt: g.dataUpdatedAt,
                error: b,
                errorUpdatedAt: w,
                failureCount: g.fetchFailureCount,
                failureReason: g.fetchFailureReason,
                errorUpdateCount: g.errorUpdateCount,
                isFetched: g.dataUpdateCount > 0 || g.errorUpdateCount > 0,
                isFetchedAfterMount:
                  g.dataUpdateCount > p.dataUpdateCount ||
                  g.errorUpdateCount > p.errorUpdateCount,
                isFetching: A,
                isRefetching: A && !x,
                isLoadingError: C && !I,
                isPaused: "paused" === g.fetchStatus,
                isPlaceholderData: y,
                isRefetchError: C && I,
                isStale: f(e, t),
                refetch: this.refetch,
                promise: this.#A,
              };
            if (this.options.experimental_prefetchInRender) {
              let t = (e) => {
                  "error" === B.status
                    ? e.reject(B.error)
                    : void 0 !== B.data && e.resolve(B.data);
                },
                r = () => {
                  t((this.#A = B.promise = (0, a.T)()));
                },
                i = this.#A;
              switch (i.status) {
                case "pending":
                  e.queryHash === n.queryHash && t(i);
                  break;
                case "fulfilled":
                  ("error" === B.status || B.data !== i.value) && r();
                  break;
                case "rejected":
                  ("error" !== B.status || B.error !== i.reason) && r();
              }
            }
            return B;
          }
          updateResult(e) {
            let t = this.#m,
              r = this.createResult(this.#x, this.options);
            if (
              ((this.#E = this.#x.state),
              (this.#I = this.options),
              void 0 !== this.#E.data && (this.#k = this.#x),
              (0, c.f8)(r, t))
            )
              return;
            this.#m = r;
            let n = {};
            e?.listeners !== !1 &&
              (() => {
                if (!t) return !0;
                let { notifyOnChangeProps: e } = this.options,
                  r = "function" == typeof e ? e() : e;
                if ("all" === r || (!r && !this.#N.size)) return !0;
                let n = new Set(r ?? this.#N);
                return (
                  this.options.throwOnError && n.add("error"),
                  Object.keys(this.#m).some(
                    (e) => this.#m[e] !== t[e] && n.has(e)
                  )
                );
              })() &&
              (n.listeners = !0),
              this.#w({ ...n, ...e });
          }
          #D() {
            let e = this.#p.getQueryCache().build(this.#p, this.options);
            if (e === this.#x) return;
            let t = this.#x;
            (this.#x = e),
              (this.#C = e.state),
              this.hasListeners() &&
                (t?.removeObserver(this), e.addObserver(this));
          }
          onQueryUpdate() {
            this.updateResult(), this.hasListeners() && this.#T();
          }
          #w(e) {
            i.j.batch(() => {
              e.listeners &&
                this.listeners.forEach((e) => {
                  e(this.#m);
                }),
                this.#p
                  .getQueryCache()
                  .notify({ query: this.#x, type: "observerResultsUpdated" });
            });
          }
        };
      function u(e, t) {
        return (
          (!1 !== (0, c.Eh)(t.enabled, e) &&
            void 0 === e.state.data &&
            !("error" === e.state.status && !1 === t.retryOnMount)) ||
          (void 0 !== e.state.data && d(e, t, t.refetchOnMount))
        );
      }
      function d(e, t, r) {
        if (!1 !== (0, c.Eh)(t.enabled, e)) {
          let n = "function" == typeof r ? r(e) : r;
          return "always" === n || (!1 !== n && f(e, t));
        }
        return !1;
      }
      function h(e, t, r, n) {
        return (
          (e !== t || !1 === (0, c.Eh)(n.enabled, e)) &&
          (!r.suspense || "error" !== e.state.status) &&
          f(e, r)
        );
      }
      function f(e, t) {
        return (
          !1 !== (0, c.Eh)(t.enabled, e) &&
          e.isStaleByTime((0, c.d2)(t.staleTime, e))
        );
      }
      var p = r(12115),
        m = r(35906);
      r(95155);
      var g = p.createContext(
          (function () {
            let e = !1;
            return {
              clearReset: () => {
                e = !1;
              },
              reset: () => {
                e = !0;
              },
              isReset: () => e,
            };
          })()
        ),
        y = () => p.useContext(g),
        b = r(96373),
        w = (e, t) => {
          (e.suspense || e.throwOnError || e.experimental_prefetchInRender) &&
            !t.isReset() &&
            (e.retryOnMount = !1);
        },
        v = (e) => {
          p.useEffect(() => {
            e.clearReset();
          }, [e]);
        },
        A = (e) => {
          let {
            result: t,
            errorResetBoundary: r,
            throwOnError: n,
            query: i,
          } = e;
          return (
            t.isError &&
            !r.isReset() &&
            !t.isFetching &&
            i &&
            (0, b.G)(n, [t.error, i])
          );
        },
        x = p.createContext(!1),
        C = () => p.useContext(x);
      x.Provider;
      var E = (e) => {
          e.suspense &&
            (void 0 === e.staleTime && (e.staleTime = 1e3),
            "number" == typeof e.gcTime &&
              (e.gcTime = Math.max(e.gcTime, 1e3)));
        },
        I = (e, t) => e.isLoading && e.isFetching && !t,
        B = (e, t) => e?.suspense && t.isPending,
        P = (e, t, r) =>
          t.fetchOptimistic(e).catch(() => {
            r.clearReset();
          });
      function k(e, t) {
        return (function (e, t, r) {
          let n = (0, m.jE)(r),
            o = C(),
            s = y(),
            a = n.defaultQueryOptions(e);
          n.getDefaultOptions().queries?._experimental_beforeQuery?.(a),
            (a._optimisticResults = o ? "isRestoring" : "optimistic"),
            E(a),
            w(a, s),
            v(s);
          let l = !n.getQueryCache().get(a.queryHash),
            [u] = p.useState(() => new t(n, a)),
            d = u.getOptimisticResult(a);
          if (
            (p.useSyncExternalStore(
              p.useCallback(
                (e) => {
                  let t = o ? b.l : u.subscribe(i.j.batchCalls(e));
                  return u.updateResult(), t;
                },
                [u, o]
              ),
              () => u.getCurrentResult(),
              () => u.getCurrentResult()
            ),
            p.useEffect(() => {
              u.setOptions(a, { listeners: !1 });
            }, [a, u]),
            B(a, d))
          )
            throw P(a, u, s);
          if (
            A({
              result: d,
              errorResetBoundary: s,
              throwOnError: a.throwOnError,
              query: n.getQueryCache().get(a.queryHash),
            })
          )
            throw d.error;
          if (
            (n.getDefaultOptions().queries?._experimental_afterQuery?.(a, d),
            a.experimental_prefetchInRender && !c.S$ && I(d, o))
          ) {
            let e = l
              ? P(a, u, s)
              : n.getQueryCache().get(a.queryHash)?.promise;
            e?.catch(b.l).finally(() => {
              u.updateResult();
            });
          }
          return a.notifyOnChangeProps ? d : u.trackResult(d);
        })(e, l, t);
      }
    },
    96373: (e, t, r) => {
      "use strict";
      function n(e, t) {
        return "function" == typeof e ? e(...t) : !!e;
      }
      function i() {}
      r.d(t, { G: () => n, l: () => i });
    },
    98023: (e, t, r) => {
      "use strict";
      r.d(t, { m: () => c });
      var n = r(20289),
        i = r(22537),
        o = r(40814),
        s = r(76790),
        a = r(98979);
      function c(e = {}) {
        let t, l, u, d, h, f, p, m, g;
        return "3" === e.version || e.headlessMode
          ? (0, n.U)((n) => ({
              id: "coinbaseWalletSDK",
              name: "Coinbase Wallet",
              supportsSimulation: !0,
              type: c.type,
              async connect({ chainId: e } = {}) {
                try {
                  let t = await this.getProvider(),
                    r = (
                      await t.request({ method: "eth_requestAccounts" })
                    ).map((e) => (0, o.b)(e));
                  u ||
                    ((u = this.onAccountsChanged.bind(this)),
                    t.on("accountsChanged", u)),
                    d ||
                      ((d = this.onChainChanged.bind(this)),
                      t.on("chainChanged", d)),
                    h ||
                      ((h = this.onDisconnect.bind(this)),
                      t.on("disconnect", h));
                  let n = await this.getChainId();
                  if (e && n !== e) {
                    let t = await this.switchChain({ chainId: e }).catch(
                      (e) => {
                        if (e.code === s.vx.code) throw e;
                        return { id: n };
                      }
                    );
                    n = t?.id ?? n;
                  }
                  return { accounts: r, chainId: n };
                } catch (e) {
                  if (
                    /(user closed modal|accounts received is empty|user denied account)/i.test(
                      e.message
                    )
                  )
                    throw new s.vx(e);
                  throw e;
                }
              },
              async disconnect() {
                let e = await this.getProvider();
                u && (e.removeListener("accountsChanged", u), (u = void 0)),
                  d && (e.removeListener("chainChanged", d), (d = void 0)),
                  h && (e.removeListener("disconnect", h), (h = void 0)),
                  e.disconnect(),
                  e.close();
              },
              async getAccounts() {
                let e = await this.getProvider();
                return (await e.request({ method: "eth_accounts" })).map((e) =>
                  (0, o.b)(e)
                );
              },
              async getChainId() {
                let e = await this.getProvider();
                return Number(await e.request({ method: "eth_chainId" }));
              },
              async getProvider() {
                if (!l) {
                  t = new (await (async () => {
                    let { default: e } = await Promise.all([
                      r.e(5927),
                      r.e(8101),
                      r.e(9466),
                    ]).then(r.t.bind(r, 48101, 19));
                    return "function" != typeof e &&
                      "function" == typeof e.default
                      ? e.default
                      : e;
                  })())({ ...e, reloadOnDisconnect: !1 });
                  let i = t.walletExtension?.getChainId(),
                    o =
                      n.chains.find((t) =>
                        e.chainId ? t.id === e.chainId : t.id === i
                      ) || n.chains[0],
                    s = e.chainId || o?.id,
                    a = e.jsonRpcUrl || o?.rpcUrls.default.http[0];
                  l = t.makeWeb3Provider(a, s);
                }
                return l;
              },
              async isAuthorized() {
                try {
                  return !!(await this.getAccounts()).length;
                } catch {
                  return !1;
                }
              },
              async switchChain({ addEthereumChainParameter: e, chainId: t }) {
                let r = n.chains.find((e) => e.id === t);
                if (!r) throw new s.ch(new i.nk());
                let o = await this.getProvider();
                try {
                  return (
                    await o.request({
                      method: "wallet_switchEthereumChain",
                      params: [{ chainId: (0, a.cK)(r.id) }],
                    }),
                    r
                  );
                } catch (n) {
                  if (4902 === n.code)
                    try {
                      let n, i;
                      (n = e?.blockExplorerUrls
                        ? e.blockExplorerUrls
                        : r.blockExplorers?.default.url
                        ? [r.blockExplorers?.default.url]
                        : []),
                        (i = e?.rpcUrls?.length
                          ? e.rpcUrls
                          : [r.rpcUrls.default?.http[0] ?? ""]);
                      let s = {
                        blockExplorerUrls: n,
                        chainId: (0, a.cK)(t),
                        chainName: e?.chainName ?? r.name,
                        iconUrls: e?.iconUrls,
                        nativeCurrency: e?.nativeCurrency ?? r.nativeCurrency,
                        rpcUrls: i,
                      };
                      return (
                        await o.request({
                          method: "wallet_addEthereumChain",
                          params: [s],
                        }),
                        r
                      );
                    } catch (e) {
                      throw new s.vx(e);
                    }
                  throw new s.ch(n);
                }
              },
              onAccountsChanged(e) {
                0 === e.length
                  ? this.onDisconnect()
                  : n.emitter.emit("change", {
                      accounts: e.map((e) => (0, o.b)(e)),
                    });
              },
              onChainChanged(e) {
                let t = Number(e);
                n.emitter.emit("change", { chainId: t });
              },
              async onDisconnect(e) {
                n.emitter.emit("disconnect");
                let t = await this.getProvider();
                u && (t.removeListener("accountsChanged", u), (u = void 0)),
                  d && (t.removeListener("chainChanged", d), (d = void 0)),
                  h && (t.removeListener("disconnect", h), (h = void 0));
              },
            }))
          : (0, n.U)((t) => ({
              id: "coinbaseWalletSDK",
              name: "Coinbase Wallet",
              rdns: "com.coinbase.wallet",
              supportsSimulation: !0,
              type: c.type,
              async connect({ chainId: e } = {}) {
                try {
                  let t = await this.getProvider(),
                    r = (
                      await t.request({ method: "eth_requestAccounts" })
                    ).map((e) => (0, o.b)(e));
                  p ||
                    ((p = this.onAccountsChanged.bind(this)),
                    t.on("accountsChanged", p)),
                    m ||
                      ((m = this.onChainChanged.bind(this)),
                      t.on("chainChanged", m)),
                    g ||
                      ((g = this.onDisconnect.bind(this)),
                      t.on("disconnect", g));
                  let n = await this.getChainId();
                  if (e && n !== e) {
                    let t = await this.switchChain({ chainId: e }).catch(
                      (e) => {
                        if (e.code === s.vx.code) throw e;
                        return { id: n };
                      }
                    );
                    n = t?.id ?? n;
                  }
                  return { accounts: r, chainId: n };
                } catch (e) {
                  if (
                    /(user closed modal|accounts received is empty|user denied account|request rejected)/i.test(
                      e.message
                    )
                  )
                    throw new s.vx(e);
                  throw e;
                }
              },
              async disconnect() {
                let e = await this.getProvider();
                p && (e.removeListener("accountsChanged", p), (p = void 0)),
                  m && (e.removeListener("chainChanged", m), (m = void 0)),
                  g && (e.removeListener("disconnect", g), (g = void 0)),
                  e.disconnect(),
                  e.close?.();
              },
              async getAccounts() {
                let e = await this.getProvider();
                return (await e.request({ method: "eth_accounts" })).map((e) =>
                  (0, o.b)(e)
                );
              },
              async getChainId() {
                let e = await this.getProvider();
                return Number(await e.request({ method: "eth_chainId" }));
              },
              async getProvider() {
                if (!f) {
                  let n =
                      "string" == typeof e.preference
                        ? { options: e.preference }
                        : {
                            ...e.preference,
                            options: e.preference?.options ?? "all",
                          },
                    { createCoinbaseWalletSDK: i } = await Promise.all([
                      r.e(5927),
                      r.e(897),
                    ]).then(r.bind(r, 40897));
                  f = i({
                    ...e,
                    appChainIds: t.chains.map((e) => e.id),
                    preference: n,
                  }).getProvider();
                }
                return f;
              },
              async isAuthorized() {
                try {
                  return !!(await this.getAccounts()).length;
                } catch {
                  return !1;
                }
              },
              async switchChain({ addEthereumChainParameter: e, chainId: r }) {
                let n = t.chains.find((e) => e.id === r);
                if (!n) throw new s.ch(new i.nk());
                let o = await this.getProvider();
                try {
                  return (
                    await o.request({
                      method: "wallet_switchEthereumChain",
                      params: [{ chainId: (0, a.cK)(n.id) }],
                    }),
                    n
                  );
                } catch (t) {
                  if (4902 === t.code)
                    try {
                      let t, i;
                      (t = e?.blockExplorerUrls
                        ? e.blockExplorerUrls
                        : n.blockExplorers?.default.url
                        ? [n.blockExplorers?.default.url]
                        : []),
                        (i = e?.rpcUrls?.length
                          ? e.rpcUrls
                          : [n.rpcUrls.default?.http[0] ?? ""]);
                      let s = {
                        blockExplorerUrls: t,
                        chainId: (0, a.cK)(r),
                        chainName: e?.chainName ?? n.name,
                        iconUrls: e?.iconUrls,
                        nativeCurrency: e?.nativeCurrency ?? n.nativeCurrency,
                        rpcUrls: i,
                      };
                      return (
                        await o.request({
                          method: "wallet_addEthereumChain",
                          params: [s],
                        }),
                        n
                      );
                    } catch (e) {
                      throw new s.vx(e);
                    }
                  throw new s.ch(t);
                }
              },
              onAccountsChanged(e) {
                0 === e.length
                  ? this.onDisconnect()
                  : t.emitter.emit("change", {
                      accounts: e.map((e) => (0, o.b)(e)),
                    });
              },
              onChainChanged(e) {
                let r = Number(e);
                t.emitter.emit("change", { chainId: r });
              },
              async onDisconnect(e) {
                t.emitter.emit("disconnect");
                let r = await this.getProvider();
                p && (r.removeListener("accountsChanged", p), (p = void 0)),
                  m && (r.removeListener("chainChanged", m), (m = void 0)),
                  g && (r.removeListener("disconnect", g), (g = void 0));
              },
            }));
      }
      c.type = "coinbaseWallet";
    },
    70559: (e, t, r) => {
      "use strict";
      r.d(t, { g: () => a });
      var n = r(20289),
        i = r(77434),
        o = r(40814),
        s = r(40772);
      function a(e = {}) {
        let t, c;
        let { shimDisconnect: l = !1 } = e;
        return (0, n.U)((n) => ({
          id: "safe",
          name: "Safe",
          type: a.type,
          async connect() {
            let e = await this.getProvider();
            if (!e) throw new i.N();
            let t = await this.getAccounts(),
              r = await this.getChainId();
            return (
              c || ((c = this.onDisconnect.bind(this)), e.on("disconnect", c)),
              l && (await n.storage?.removeItem("safe.disconnected")),
              { accounts: t, chainId: r }
            );
          },
          async disconnect() {
            let e = await this.getProvider();
            if (!e) throw new i.N();
            c && (e.removeListener("disconnect", c), (c = void 0)),
              l && (await n.storage?.setItem("safe.disconnected", !0));
          },
          async getAccounts() {
            let e = await this.getProvider();
            if (!e) throw new i.N();
            return (await e.request({ method: "eth_accounts" })).map(o.b);
          },
          async getProvider() {
            if ("undefined" != typeof window && window?.parent !== window) {
              if (!t) {
                let { default: n } = await Promise.all([
                    r.e(6897),
                    r.e(3344),
                  ]).then(r.bind(r, 43344)),
                  i = new n(e),
                  o = await (0, s.w)(() => i.safe.getInfo(), {
                    timeout: e.unstable_getInfoTimeout ?? 10,
                  });
                if (!o) throw Error("Could not load Safe information");
                t = new (await (async () => {
                  let e = await Promise.all([r.e(6897), r.e(3190)]).then(
                    r.t.bind(r, 3190, 19)
                  );
                  return "function" != typeof e.SafeAppProvider &&
                    "function" == typeof e.default.SafeAppProvider
                    ? e.default.SafeAppProvider
                    : e.SafeAppProvider;
                })())(o, i);
              }
              return t;
            }
          },
          async getChainId() {
            let e = await this.getProvider();
            if (!e) throw new i.N();
            return Number(e.chainId);
          },
          async isAuthorized() {
            try {
              if (l && (await n.storage?.getItem("safe.disconnected")))
                return !1;
              return !!(await this.getAccounts()).length;
            } catch {
              return !1;
            }
          },
          onAccountsChanged() {},
          onChainChanged() {},
          onDisconnect() {
            n.emitter.emit("disconnect");
          },
        }));
      }
      a.type = "safe";
    },
    48833: (e, t, r) => {
      "use strict";
      r.d(t, { u: () => l });
      var n = r(20289),
        i = r(77434),
        o = r(22537),
        s = r(40814),
        a = r(76790),
        c = r(98979);
      function l(e) {
        let t, u, d, h, f, p, m, g;
        let y = e.isNewChainsStale ?? !0;
        return (0, n.U)((n) => ({
          id: "walletConnect",
          name: "WalletConnect",
          type: l.type,
          async setup() {
            let e = await this.getProvider().catch(() => null);
            e &&
              (f || ((f = this.onConnect.bind(this)), e.on("connect", f)),
              m ||
                ((m = this.onSessionDelete.bind(this)),
                e.on("session_delete", m)));
          },
          async connect({ chainId: e, ...t } = {}) {
            try {
              let r = await this.getProvider();
              if (!r) throw new i.N();
              p || ((p = this.onDisplayUri), r.on("display_uri", p));
              let o = e;
              if (!o) {
                let e = (await n.storage?.getItem("state")) ?? {};
                o = n.chains.some((t) => t.id === e.chainId)
                  ? e.chainId
                  : n.chains[0]?.id;
              }
              if (!o) throw Error("No chains found on connector.");
              let a = await this.isChainsStale();
              if ((r.session && a && (await r.disconnect()), !r.session || a)) {
                let e = n.chains.filter((e) => e.id !== o).map((e) => e.id);
                await r.connect({
                  optionalChains: [o, ...e],
                  ...("pairingTopic" in t
                    ? { pairingTopic: t.pairingTopic }
                    : {}),
                }),
                  this.setRequestedChainsIds(n.chains.map((e) => e.id));
              }
              let c = (await r.enable()).map((e) => (0, s.b)(e)),
                l = await this.getChainId();
              return (
                p && (r.removeListener("display_uri", p), (p = void 0)),
                f && (r.removeListener("connect", f), (f = void 0)),
                d ||
                  ((d = this.onAccountsChanged.bind(this)),
                  r.on("accountsChanged", d)),
                h ||
                  ((h = this.onChainChanged.bind(this)),
                  r.on("chainChanged", h)),
                g ||
                  ((g = this.onDisconnect.bind(this)), r.on("disconnect", g)),
                m ||
                  ((m = this.onSessionDelete.bind(this)),
                  r.on("session_delete", m)),
                { accounts: c, chainId: l }
              );
            } catch (e) {
              if (/(user rejected|connection request reset)/i.test(e?.message))
                throw new a.vx(e);
              throw e;
            }
          },
          async disconnect() {
            let e = await this.getProvider();
            try {
              await e?.disconnect();
            } catch (e) {
              if (!/No matching key/i.test(e.message)) throw e;
            } finally {
              h && (e?.removeListener("chainChanged", h), (h = void 0)),
                g && (e?.removeListener("disconnect", g), (g = void 0)),
                f || ((f = this.onConnect.bind(this)), e?.on("connect", f)),
                d && (e?.removeListener("accountsChanged", d), (d = void 0)),
                m && (e?.removeListener("session_delete", m), (m = void 0)),
                this.setRequestedChainsIds([]);
            }
          },
          async getAccounts() {
            return (await this.getProvider()).accounts.map((e) => (0, s.b)(e));
          },
          async getProvider({ chainId: i } = {}) {
            async function o() {
              let t = n.chains.map((e) => e.id);
              if (!t.length) return;
              let { EthereumProvider: i } = await Promise.all([
                r.e(6237),
                r.e(5927),
                r.e(5205),
                r.e(1968),
              ]).then(r.bind(r, 70193));
              return await i.init({
                ...e,
                disableProviderPing: !0,
                optionalChains: t,
                projectId: e.projectId,
                rpcMap: Object.fromEntries(
                  n.chains.map((e) => {
                    let [t] = (function (e) {
                      let { chain: t } = e,
                        r = t.rpcUrls.default.http[0];
                      if (!e.transports) return [r];
                      let n = e.transports?.[t.id]?.({ chain: t });
                      return (n?.value?.transports || [n]).map(
                        ({ value: e }) => e?.url || r
                      );
                    })({ chain: e, transports: n.transports });
                    return [e.id, t];
                  })
                ),
                showQrModal: e.showQrModal ?? !0,
              });
            }
            return (
              t ||
                (u || (u = o()),
                (t = await u),
                t?.events.setMaxListeners(Number.POSITIVE_INFINITY)),
              i && (await this.switchChain?.({ chainId: i })),
              t
            );
          },
          async getChainId() {
            return (await this.getProvider()).chainId;
          },
          async isAuthorized() {
            try {
              let [e, t] = await Promise.all([
                this.getAccounts(),
                this.getProvider(),
              ]);
              if (!e.length) return !1;
              if ((await this.isChainsStale()) && t.session)
                return await t.disconnect().catch(() => {}), !1;
              return !0;
            } catch {
              return !1;
            }
          },
          async switchChain({ addEthereumChainParameter: e, chainId: t }) {
            let r = await this.getProvider();
            if (!r) throw new i.N();
            let s = n.chains.find((e) => e.id === t);
            if (!s) throw new a.ch(new o.nk());
            try {
              await Promise.all([
                new Promise((e) => {
                  let r = ({ chainId: i }) => {
                    i === t && (n.emitter.off("change", r), e());
                  };
                  n.emitter.on("change", r);
                }),
                r.request({
                  method: "wallet_switchEthereumChain",
                  params: [{ chainId: (0, c.cK)(t) }],
                }),
              ]);
              let e = await this.getRequestedChainsIds();
              return this.setRequestedChainsIds([...e, t]), s;
            } catch (n) {
              if (/(user rejected)/i.test(n.message)) throw new a.vx(n);
              try {
                let n, i;
                (n = e?.blockExplorerUrls
                  ? e.blockExplorerUrls
                  : s.blockExplorers?.default.url
                  ? [s.blockExplorers?.default.url]
                  : []),
                  (i = e?.rpcUrls?.length
                    ? e.rpcUrls
                    : [...s.rpcUrls.default.http]);
                let o = {
                  blockExplorerUrls: n,
                  chainId: (0, c.cK)(t),
                  chainName: e?.chainName ?? s.name,
                  iconUrls: e?.iconUrls,
                  nativeCurrency: e?.nativeCurrency ?? s.nativeCurrency,
                  rpcUrls: i,
                };
                await r.request({
                  method: "wallet_addEthereumChain",
                  params: [o],
                });
                let a = await this.getRequestedChainsIds();
                return this.setRequestedChainsIds([...a, t]), s;
              } catch (e) {
                throw new a.vx(e);
              }
            }
          },
          onAccountsChanged(e) {
            0 === e.length
              ? this.onDisconnect()
              : n.emitter.emit("change", {
                  accounts: e.map((e) => (0, s.b)(e)),
                });
          },
          onChainChanged(e) {
            let t = Number(e);
            n.emitter.emit("change", { chainId: t });
          },
          async onConnect(e) {
            let t = Number(e.chainId),
              r = await this.getAccounts();
            n.emitter.emit("connect", { accounts: r, chainId: t });
          },
          async onDisconnect(e) {
            this.setRequestedChainsIds([]), n.emitter.emit("disconnect");
            let t = await this.getProvider();
            d && (t.removeListener("accountsChanged", d), (d = void 0)),
              h && (t.removeListener("chainChanged", h), (h = void 0)),
              g && (t.removeListener("disconnect", g), (g = void 0)),
              m && (t.removeListener("session_delete", m), (m = void 0)),
              f || ((f = this.onConnect.bind(this)), t.on("connect", f));
          },
          onDisplayUri(e) {
            n.emitter.emit("message", { type: "display_uri", data: e });
          },
          onSessionDelete() {
            this.onDisconnect();
          },
          getNamespaceChainsIds: () =>
            t
              ? t.session?.namespaces.eip155?.accounts?.map((e) =>
                  Number.parseInt(e.split(":")[1] || "")
                ) ?? []
              : [],
          async getRequestedChainsIds() {
            return (
              (await n.storage?.getItem(this.requestedChainsStorageKey)) ?? []
            );
          },
          async isChainsStale() {
            if (!y) return !1;
            let e = n.chains.map((e) => e.id),
              t = this.getNamespaceChainsIds();
            if (t.length && !t.some((t) => e.includes(t))) return !1;
            let r = await this.getRequestedChainsIds();
            return !e.every((e) => r.includes(e));
          },
          async setRequestedChainsIds(e) {
            await n.storage?.setItem(this.requestedChainsStorageKey, e);
          },
          get requestedChainsStorageKey() {
            return `${this.id}.requestedChains`;
          },
        }));
      }
      l.type = "walletConnect";
    },
    23454: (e, t, r) => {
      "use strict";
      function n(e) {
        let t = e.state.current,
          r = e.state.connections.get(t),
          n = r?.accounts,
          i = n?.[0],
          o = e.chains.find((e) => e.id === r?.chainId),
          s = e.state.status;
        switch (s) {
          case "connected":
            return {
              address: i,
              addresses: n,
              chain: o,
              chainId: r?.chainId,
              connector: r?.connector,
              isConnected: !0,
              isConnecting: !1,
              isDisconnected: !1,
              isReconnecting: !1,
              status: s,
            };
          case "reconnecting":
            return {
              address: i,
              addresses: n,
              chain: o,
              chainId: r?.chainId,
              connector: r?.connector,
              isConnected: !!i,
              isConnecting: !1,
              isDisconnected: !1,
              isReconnecting: !0,
              status: s,
            };
          case "connecting":
            return {
              address: i,
              addresses: n,
              chain: o,
              chainId: r?.chainId,
              connector: r?.connector,
              isConnected: !1,
              isConnecting: !0,
              isDisconnected: !1,
              isReconnecting: !1,
              status: s,
            };
          case "disconnected":
            return {
              address: void 0,
              addresses: void 0,
              chain: void 0,
              chainId: void 0,
              connector: void 0,
              isConnected: !1,
              isConnecting: !1,
              isDisconnected: !0,
              isReconnecting: !1,
              status: s,
            };
        }
      }
      r.d(t, { s: () => n });
    },
    16942: (e, t, r) => {
      "use strict";
      r.d(t, { r: () => c });
      var n = r(44711),
        i = r(67128),
        o = r(98722),
        s = r(40814),
        a = r(22537);
      async function c(e, t = {}) {
        let r;
        if (t.connector) {
          let { connector: n } = t;
          if (
            "reconnecting" === e.state.status &&
            !n.getAccounts &&
            !n.getChainId
          )
            throw new a.HF({ connector: n });
          let [i, o] = await Promise.all([n.getAccounts(), n.getChainId()]);
          r = { accounts: i, chainId: o, connector: n };
        } else r = e.state.connections.get(e.state.current);
        if (!r) throw new a.gC();
        let l = t.chainId ?? r.chainId,
          u = await r.connector.getChainId();
        if (u !== r.chainId)
          throw new a.xU({ connectionChainId: r.chainId, connectorChainId: u });
        let d = r.connector;
        if (d.getClient) return d.getClient({ chainId: l });
        let h = (0, o.J)(t.account ?? r.accounts[0]);
        if (
          ((h.address = (0, s.b)(h.address)),
          t.account &&
            !r.accounts.some(
              (e) => e.toLowerCase() === h.address.toLowerCase()
            ))
        )
          throw new a.aj({ address: h.address, connector: d });
        let f = e.chains.find((e) => e.id === l),
          p = await r.connector.getProvider({ chainId: l });
        return (0, n.U)({
          account: h,
          chain: f,
          name: "Connector Client",
          transport: (e) =>
            (function (e, t = {}) {
              let {
                key: r = "custom",
                name: n = "Custom Provider",
                retryDelay: o,
              } = t;
              return ({ retryCount: s }) =>
                (0, i.o)({
                  key: r,
                  name: n,
                  request: e.request.bind(e),
                  retryCount: t.retryCount ?? s,
                  retryDelay: o,
                  type: "custom",
                });
            })(p)({ ...e, retryCount: 0 }),
        });
      }
    },
    41047: (e, t, r) => {
      "use strict";
      r.d(t, { J: () => o });
      var n = r(88215),
        i = r(43247);
      function o(e, t) {
        let { chainId: r, ...o } = t,
          s = e.getClient({ chainId: r });
        return (0, i.T)(s, n.J, "readContract")(o);
      }
    },
    12443: (e, t, r) => {
      "use strict";
      r.d(t, { F: () => o });
      var n = r(36919),
        i = r(23454);
      function o(e, t) {
        let { onChange: r } = t;
        return e.subscribe(() => (0, i.s)(e), r, {
          equalityFn(e, t) {
            let { connector: r, ...i } = e,
              { connector: o, ...s } = t;
            return (0, n.b)(i, s) && r?.id === o?.id && r?.uid === o?.uid;
          },
        });
      }
    },
    20289: (e, t, r) => {
      "use strict";
      function n(e) {
        return e;
      }
      r.d(t, { U: () => n });
    },
    83202: (e, t, r) => {
      "use strict";
      r.d(t, { b: () => h });
      var n = r(40814),
        i = r(76790),
        o = r(40772),
        s = r(9869),
        a = r(98979),
        c = r(22537),
        l = r(77434),
        u = r(20289);
      let d = /(rabby|trustwallet)/;
      function h(e = {}) {
        let t, r, m, g;
        let { shimDisconnect: y = !0, unstable_shimAsyncInject: b } = e;
        function w() {
          let t = e.target;
          if ("function" == typeof t) {
            let e = t();
            if (e) return e;
          }
          return "object" == typeof t
            ? t
            : "string" == typeof t
            ? {
                ...(f[t] ?? {
                  id: t,
                  name: `${t[0].toUpperCase()}${t.slice(1)}`,
                  provider: `is${t[0].toUpperCase()}${t.slice(1)}`,
                }),
              }
            : {
                id: "injected",
                name: "Injected",
                provider: (e) => e?.ethereum,
              };
        }
        return (0, u.U)((u) => ({
          get icon() {
            return w().icon;
          },
          get id() {
            return w().id;
          },
          get name() {
            return w().name;
          },
          get supportsSimulation() {
            return d.test(this.id.toLowerCase());
          },
          type: h.type,
          async setup() {
            let r = await this.getProvider();
            r?.on &&
              e.target &&
              (m || ((m = this.onConnect.bind(this)), r.on("connect", m)),
              t ||
                ((t = this.onAccountsChanged.bind(this)),
                r.on("accountsChanged", t)));
          },
          async connect({ chainId: o, isReconnecting: s } = {}) {
            let a = await this.getProvider();
            if (!a) throw new l.N();
            let c = [];
            if (s) c = await this.getAccounts().catch(() => []);
            else if (y)
              try {
                let e = await a.request({
                  method: "wallet_requestPermissions",
                  params: [{ eth_accounts: {} }],
                });
                (c = e[0]?.caveats?.[0]?.value?.map((e) => n.b(e))).length >
                  0 && (c = await this.getAccounts());
              } catch (e) {
                if (e.code === i.vx.code) throw new i.vx(e);
                if (e.code === i.qZ.code) throw e;
              }
            try {
              c?.length ||
                s ||
                (c = (await a.request({ method: "eth_requestAccounts" })).map(
                  (e) => (0, n.b)(e)
                )),
                m && (a.removeListener("connect", m), (m = void 0)),
                t ||
                  ((t = this.onAccountsChanged.bind(this)),
                  a.on("accountsChanged", t)),
                r ||
                  ((r = this.onChainChanged.bind(this)),
                  a.on("chainChanged", r)),
                g ||
                  ((g = this.onDisconnect.bind(this)), a.on("disconnect", g));
              let l = await this.getChainId();
              if (o && l !== o) {
                let e = await this.switchChain({ chainId: o }).catch((e) => {
                  if (e.code === i.vx.code) throw e;
                  return { id: l };
                });
                l = e?.id ?? l;
              }
              return (
                y && (await u.storage?.removeItem(`${this.id}.disconnected`)),
                e.target ||
                  (await u.storage?.setItem("injected.connected", !0)),
                { accounts: c, chainId: l }
              );
            } catch (e) {
              if (e.code === i.vx.code) throw new i.vx(e);
              if (e.code === i.qZ.code) throw new i.qZ(e);
              throw e;
            }
          },
          async disconnect() {
            let t = await this.getProvider();
            if (!t) throw new l.N();
            r && (t.removeListener("chainChanged", r), (r = void 0)),
              g && (t.removeListener("disconnect", g), (g = void 0)),
              m || ((m = this.onConnect.bind(this)), t.on("connect", m));
            try {
              await (0, o.w)(
                () =>
                  t.request({
                    method: "wallet_revokePermissions",
                    params: [{ eth_accounts: {} }],
                  }),
                { timeout: 100 }
              );
            } catch {}
            y && (await u.storage?.setItem(`${this.id}.disconnected`, !0)),
              e.target || (await u.storage?.removeItem("injected.connected"));
          },
          async getAccounts() {
            let e = await this.getProvider();
            if (!e) throw new l.N();
            return (await e.request({ method: "eth_accounts" })).map((e) =>
              (0, n.b)(e)
            );
          },
          async getChainId() {
            let e = await this.getProvider();
            if (!e) throw new l.N();
            return Number(await e.request({ method: "eth_chainId" }));
          },
          async getProvider() {
            let e;
            if ("undefined" == typeof window) return;
            let t = w();
            return (
              (e =
                "function" == typeof t.provider
                  ? t.provider(window)
                  : "string" == typeof t.provider
                  ? p(window, t.provider)
                  : t.provider) &&
                !e.removeListener &&
                ("off" in e && "function" == typeof e.off
                  ? (e.removeListener = e.off)
                  : (e.removeListener = () => {})),
              e
            );
          },
          async isAuthorized() {
            try {
              if (
                (y && (await u.storage?.getItem(`${this.id}.disconnected`))) ||
                (!e.target && !(await u.storage?.getItem("injected.connected")))
              )
                return !1;
              if (!(await this.getProvider())) {
                if (void 0 !== b && !1 !== b) {
                  let e = async () => (
                      "undefined" != typeof window &&
                        window.removeEventListener("ethereum#initialized", e),
                      !!(await this.getProvider())
                    ),
                    t = "number" == typeof b ? b : 1e3;
                  if (
                    await Promise.race([
                      ...("undefined" != typeof window
                        ? [
                            new Promise((t) =>
                              window.addEventListener(
                                "ethereum#initialized",
                                () => t(e()),
                                { once: !0 }
                              )
                            ),
                          ]
                        : []),
                      new Promise((r) => setTimeout(() => r(e()), t)),
                    ])
                  )
                    return !0;
                }
                throw new l.N();
              }
              return !!(await (0, s.b)(() => this.getAccounts())).length;
            } catch {
              return !1;
            }
          },
          async switchChain({ addEthereumChainParameter: e, chainId: t }) {
            let r = await this.getProvider();
            if (!r) throw new l.N();
            let n = u.chains.find((e) => e.id === t);
            if (!n) throw new i.ch(new c.nk());
            let o = new Promise((e) => {
              let r = (n) => {
                "chainId" in n &&
                  n.chainId === t &&
                  (u.emitter.off("change", r), e());
              };
              u.emitter.on("change", r);
            });
            try {
              return (
                await Promise.all([
                  r
                    .request({
                      method: "wallet_switchEthereumChain",
                      params: [{ chainId: (0, a.cK)(t) }],
                    })
                    .then(async () => {
                      (await this.getChainId()) === t &&
                        u.emitter.emit("change", { chainId: t });
                    }),
                  o,
                ]),
                n
              );
            } catch (s) {
              if (4902 === s.code || s?.data?.originalError?.code === 4902)
                try {
                  let s, c;
                  let { default: l, ...d } = n.blockExplorers ?? {};
                  e?.blockExplorerUrls
                    ? (s = e.blockExplorerUrls)
                    : l && (s = [l.url, ...Object.values(d).map((e) => e.url)]),
                    (c = e?.rpcUrls?.length
                      ? e.rpcUrls
                      : [n.rpcUrls.default?.http[0] ?? ""]);
                  let h = {
                    blockExplorerUrls: s,
                    chainId: (0, a.cK)(t),
                    chainName: e?.chainName ?? n.name,
                    iconUrls: e?.iconUrls,
                    nativeCurrency: e?.nativeCurrency ?? n.nativeCurrency,
                    rpcUrls: c,
                  };
                  return (
                    await Promise.all([
                      r
                        .request({
                          method: "wallet_addEthereumChain",
                          params: [h],
                        })
                        .then(async () => {
                          if ((await this.getChainId()) === t)
                            u.emitter.emit("change", { chainId: t });
                          else
                            throw new i.vx(
                              Error(
                                "User rejected switch after adding network."
                              )
                            );
                        }),
                      o,
                    ]),
                    n
                  );
                } catch (e) {
                  throw new i.vx(e);
                }
              if (s.code === i.vx.code) throw new i.vx(s);
              throw new i.ch(s);
            }
          },
          async onAccountsChanged(e) {
            if (0 === e.length) this.onDisconnect();
            else if (u.emitter.listenerCount("connect")) {
              let e = (await this.getChainId()).toString();
              this.onConnect({ chainId: e }),
                y && (await u.storage?.removeItem(`${this.id}.disconnected`));
            } else
              u.emitter.emit("change", { accounts: e.map((e) => (0, n.b)(e)) });
          },
          onChainChanged(e) {
            let t = Number(e);
            u.emitter.emit("change", { chainId: t });
          },
          async onConnect(e) {
            let n = await this.getAccounts();
            if (0 === n.length) return;
            let i = Number(e.chainId);
            u.emitter.emit("connect", { accounts: n, chainId: i });
            let o = await this.getProvider();
            o &&
              (m && (o.removeListener("connect", m), (m = void 0)),
              t ||
                ((t = this.onAccountsChanged.bind(this)),
                o.on("accountsChanged", t)),
              r ||
                ((r = this.onChainChanged.bind(this)), o.on("chainChanged", r)),
              g || ((g = this.onDisconnect.bind(this)), o.on("disconnect", g)));
          },
          async onDisconnect(e) {
            let t = await this.getProvider();
            (e && 1013 === e.code && t && (await this.getAccounts()).length) ||
              (u.emitter.emit("disconnect"),
              t &&
                (r && (t.removeListener("chainChanged", r), (r = void 0)),
                g && (t.removeListener("disconnect", g), (g = void 0)),
                m || ((m = this.onConnect.bind(this)), t.on("connect", m))));
          },
        }));
      }
      h.type = "injected";
      let f = {
        coinbaseWallet: {
          id: "coinbaseWallet",
          name: "Coinbase Wallet",
          provider: (e) =>
            e?.coinbaseWalletExtension
              ? e.coinbaseWalletExtension
              : p(e, "isCoinbaseWallet"),
        },
        metaMask: {
          id: "metaMask",
          name: "MetaMask",
          provider: (e) =>
            p(e, (e) => {
              if (!e.isMetaMask || (e.isBraveWallet && !e._events && !e._state))
                return !1;
              for (let t of [
                "isApexWallet",
                "isAvalanche",
                "isBitKeep",
                "isBlockWallet",
                "isKuCoinWallet",
                "isMathWallet",
                "isOkxWallet",
                "isOKExWallet",
                "isOneInchIOSWallet",
                "isOneInchAndroidWallet",
                "isOpera",
                "isPortal",
                "isRabby",
                "isTokenPocket",
                "isTokenary",
                "isUniswapWallet",
                "isZerion",
              ])
                if (e[t]) return !1;
              return !0;
            }),
        },
        phantom: {
          id: "phantom",
          name: "Phantom",
          provider: (e) =>
            e?.phantom?.ethereum ? e.phantom?.ethereum : p(e, "isPhantom"),
        },
      };
      function p(e, t) {
        function r(e) {
          return "function" == typeof t ? t(e) : "string" != typeof t || e[t];
        }
        let n = e.ethereum;
        return n?.providers
          ? n.providers.find((e) => r(e))
          : n && r(n)
          ? n
          : void 0;
      }
    },
    57024: (e, t, r) => {
      "use strict";
      let n;
      r.d(t, { Z: () => A });
      var i = r(44711);
      let o = (e) => (t, r, n) => {
          let i = n.subscribe;
          return (
            (n.subscribe = (e, t, r) => {
              let o = e;
              if (t) {
                let i = (null == r ? void 0 : r.equalityFn) || Object.is,
                  s = e(n.getState());
                (o = (r) => {
                  let n = e(r);
                  if (!i(s, n)) {
                    let e = s;
                    t((s = n), e);
                  }
                }),
                  (null == r ? void 0 : r.fireImmediately) && t(s, s);
              }
              return i(o);
            }),
            e(t, r, n)
          );
        },
        s = (e) => (t) => {
          try {
            let r = e(t);
            if (r instanceof Promise) return r;
            return {
              then: (e) => s(e)(r),
              catch(e) {
                return this;
              },
            };
          } catch (e) {
            return {
              then(e) {
                return this;
              },
              catch: (t) => s(t)(e),
            };
          }
        },
        a = (e, t) => (r, n, i) => {
          let o,
            a = {
              storage: (function (e, t) {
                let r;
                try {
                  r = e();
                } catch (e) {
                  return;
                }
                return {
                  getItem: (e) => {
                    var t;
                    let n = (e) => (null === e ? null : JSON.parse(e, void 0)),
                      i = null != (t = r.getItem(e)) ? t : null;
                    return i instanceof Promise ? i.then(n) : n(i);
                  },
                  setItem: (e, t) => r.setItem(e, JSON.stringify(t, void 0)),
                  removeItem: (e) => r.removeItem(e),
                };
              })(() => localStorage),
              partialize: (e) => e,
              version: 0,
              merge: (e, t) => ({ ...t, ...e }),
              ...t,
            },
            c = !1,
            l = new Set(),
            u = new Set(),
            d = a.storage;
          if (!d)
            return e(
              (...e) => {
                console.warn(
                  `[zustand persist middleware] Unable to update item '${a.name}', the given storage is currently unavailable.`
                ),
                  r(...e);
              },
              n,
              i
            );
          let h = () => {
              let e = a.partialize({ ...n() });
              return d.setItem(a.name, { state: e, version: a.version });
            },
            f = i.setState;
          i.setState = (e, t) => {
            f(e, t), h();
          };
          let p = e(
            (...e) => {
              r(...e), h();
            },
            n,
            i
          );
          i.getInitialState = () => p;
          let m = () => {
            var e, t;
            if (!d) return;
            (c = !1),
              l.forEach((e) => {
                var t;
                return e(null != (t = n()) ? t : p);
              });
            let i =
              (null == (t = a.onRehydrateStorage)
                ? void 0
                : t.call(a, null != (e = n()) ? e : p)) || void 0;
            return s(d.getItem.bind(d))(a.name)
              .then((e) => {
                if (e) {
                  if ("number" != typeof e.version || e.version === a.version)
                    return [!1, e.state];
                  if (a.migrate) return [!0, a.migrate(e.state, e.version)];
                  console.error(
                    "State loaded from storage couldn't be migrated since no migrate function was provided"
                  );
                }
                return [!1, void 0];
              })
              .then((e) => {
                var t;
                let [i, s] = e;
                if ((r((o = a.merge(s, null != (t = n()) ? t : p)), !0), i))
                  return h();
              })
              .then(() => {
                null == i || i(o, void 0),
                  (o = n()),
                  (c = !0),
                  u.forEach((e) => e(o));
              })
              .catch((e) => {
                null == i || i(void 0, e);
              });
          };
          return (
            (i.persist = {
              setOptions: (e) => {
                (a = { ...a, ...e }), e.storage && (d = e.storage);
              },
              clearStorage: () => {
                null == d || d.removeItem(a.name);
              },
              getOptions: () => a,
              rehydrate: () => m(),
              hasHydrated: () => c,
              onHydrate: (e) => (
                l.add(e),
                () => {
                  l.delete(e);
                }
              ),
              onFinishHydration: (e) => (
                u.add(e),
                () => {
                  u.delete(e);
                }
              ),
            }),
            a.skipHydration || m(),
            o || p
          );
        },
        c = (e) => {
          let t;
          let r = new Set(),
            n = (e, n) => {
              let i = "function" == typeof e ? e(t) : e;
              if (!Object.is(i, t)) {
                let e = t;
                (t = (null != n ? n : "object" != typeof i || null === i)
                  ? i
                  : Object.assign({}, t, i)),
                  r.forEach((r) => r(t, e));
              }
            },
            i = () => t,
            o = {
              setState: n,
              getState: i,
              getInitialState: () => s,
              subscribe: (e) => (r.add(e), () => r.delete(e)),
            },
            s = (t = e(n, i, o));
          return o;
        },
        l = (e) => (e ? c(e) : c);
      var u = r(83202),
        d = r(29761);
      class h {
        constructor(e) {
          Object.defineProperty(this, "uid", {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: e,
          }),
            Object.defineProperty(this, "_emitter", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: new d.b(),
            });
        }
        on(e, t) {
          this._emitter.on(e, t);
        }
        once(e, t) {
          this._emitter.once(e, t);
        }
        off(e, t) {
          this._emitter.off(e, t);
        }
        emit(e, ...t) {
          let r = t[0];
          this._emitter.emit(e, { uid: this.uid, ...r });
        }
        listenerCount(e) {
          return this._emitter.listenerCount(e);
        }
      }
      function f(e, t) {
        return JSON.parse(e, (e, r) => {
          let n = r;
          return (
            n?.__type === "bigint" && (n = BigInt(n.value)),
            n?.__type === "Map" && (n = new Map(n.value)),
            t?.(e, n) ?? n
          );
        });
      }
      function p(e, t) {
        return e.slice(0, t).join(".") || ".";
      }
      function m(e, t) {
        let { length: r } = e;
        for (let n = 0; n < r; ++n) if (e[n] === t) return n + 1;
        return 0;
      }
      function g(e, t, r, n) {
        return JSON.stringify(
          e,
          (function (e, t) {
            let r = "function" == typeof e,
              n = "function" == typeof t,
              i = [],
              o = [];
            return function (s, a) {
              if ("object" == typeof a) {
                if (i.length) {
                  let e = m(i, this);
                  0 === e ? (i[i.length] = this) : (i.splice(e), o.splice(e)),
                    (o[o.length] = s);
                  let r = m(i, a);
                  if (0 !== r)
                    return n ? t.call(this, s, a, p(o, r)) : `[ref=${p(o, r)}]`;
                } else (i[0] = a), (o[0] = s);
              }
              return r ? e.call(this, s, a) : a;
            };
          })((e, r) => {
            let n = r;
            return (
              "bigint" == typeof n &&
                (n = { __type: "bigint", value: r.toString() }),
              n instanceof Map &&
                (n = { __type: "Map", value: Array.from(r.entries()) }),
              t?.(e, n) ?? n
            );
          }, n),
          r ?? void 0
        );
      }
      let y = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
      var b = r(22537);
      let w = 256;
      var v = r(45259);
      function A(e) {
        let t;
        let {
            multiInjectedProviderDiscovery: r = !0,
            storage: s = (function (e) {
              let {
                deserialize: t = f,
                key: r = "wagmi",
                serialize: n = g,
                storage: i = y,
              } = e;
              function o(e) {
                return e instanceof Promise
                  ? e.then((e) => e).catch(() => null)
                  : e;
              }
              return {
                ...i,
                key: r,
                async getItem(e, n) {
                  let s = i.getItem(`${r}.${e}`),
                    a = await o(s);
                  return a ? t(a) ?? null : n ?? null;
                },
                async setItem(e, t) {
                  let s = `${r}.${e}`;
                  null === t
                    ? await o(i.removeItem(s))
                    : await o(i.setItem(s, n(t)));
                },
                async removeItem(e) {
                  await o(i.removeItem(`${r}.${e}`));
                },
              };
            })({
              storage:
                "undefined" != typeof window && window.localStorage
                  ? window.localStorage
                  : y,
            }),
            syncConnectedChain: c = !0,
            ssr: d = !1,
            ...p
          } = e,
          m =
            "undefined" != typeof window && r
              ? (function () {
                  let e = new Set(),
                    t = [],
                    r = () =>
                      (function (e) {
                        if ("undefined" == typeof window) return;
                        let t = (t) => e(t.detail);
                        return (
                          window.addEventListener(
                            "eip6963:announceProvider",
                            t
                          ),
                          window.dispatchEvent(
                            new CustomEvent("eip6963:requestProvider")
                          ),
                          () =>
                            window.removeEventListener(
                              "eip6963:announceProvider",
                              t
                            )
                        );
                      })((r) => {
                        t.some(({ info: e }) => e.uuid === r.info.uuid) ||
                          ((t = [...t, r]),
                          e.forEach((e) => e(t, { added: [r] })));
                      }),
                    n = r();
                  return {
                    _listeners: () => e,
                    clear() {
                      e.forEach((e) => e([], { removed: [...t] })), (t = []);
                    },
                    destroy() {
                      this.clear(), e.clear(), n?.();
                    },
                    findProvider: ({ rdns: e }) =>
                      t.find((t) => t.info.rdns === e),
                    getProviders: () => t,
                    reset() {
                      this.clear(), n?.(), (n = r());
                    },
                    subscribe: (r, { emitImmediately: n } = {}) => (
                      e.add(r), n && r(t, { added: t }), () => e.delete(r)
                    ),
                  };
                })()
              : void 0,
          A = l(() => p.chains),
          x = l(() => {
            let e = [],
              t = new Set();
            for (let r of p.connectors ?? []) {
              let n = C(r);
              if ((e.push(n), !d && n.rdns))
                for (let e of "string" == typeof n.rdns ? [n.rdns] : n.rdns)
                  t.add(e);
            }
            if (!d && m)
              for (let r of m.getProviders())
                t.has(r.info.rdns) || e.push(C(E(r)));
            return e;
          });
        function C(e) {
          let t = new h(
              (function (e = 11) {
                if (!n || w + e > 512) {
                  (n = ""), (w = 0);
                  for (let e = 0; e < 256; e++)
                    n += ((256 + 256 * Math.random()) | 0)
                      .toString(16)
                      .substring(1);
                }
                return n.substring(w, w++ + e);
              })()
            ),
            r = {
              ...e({
                emitter: t,
                chains: A.getState(),
                storage: s,
                transports: p.transports,
              }),
              emitter: t,
              uid: t.uid,
            };
          return t.on("connect", O), r.setup?.(), r;
        }
        function E(e) {
          let { info: t } = e,
            r = e.provider;
          return (0, u.b)({ target: { ...t, id: t.rdns, provider: r } });
        }
        let I = new Map();
        function B() {
          return {
            chainId: A.getState()[0].id,
            connections: new Map(),
            current: null,
            status: "disconnected",
          };
        }
        let P = "0.0.0-canary-";
        t = v.r.startsWith(P)
          ? Number.parseInt(v.r.replace(P, ""))
          : Number.parseInt(v.r.split(".")[0] ?? "0");
        let k = l(
          o(
            s
              ? a(B, {
                  migrate(e, r) {
                    if (r === t) return e;
                    let n = B(),
                      i = S(e, n.chainId);
                    return { ...n, chainId: i };
                  },
                  name: "store",
                  partialize: (e) => ({
                    connections: {
                      __type: "Map",
                      value: Array.from(e.connections.entries()).map(
                        ([e, t]) => {
                          let { id: r, name: n, type: i, uid: o } = t.connector;
                          return [
                            e,
                            {
                              ...t,
                              connector: { id: r, name: n, type: i, uid: o },
                            },
                          ];
                        }
                      ),
                    },
                    chainId: e.chainId,
                    current: e.current,
                  }),
                  merge(e, t) {
                    "object" == typeof e &&
                      e &&
                      "status" in e &&
                      delete e.status;
                    let r = S(e, t.chainId);
                    return { ...t, ...e, chainId: r };
                  },
                  skipHydration: d,
                  storage: s,
                  version: t,
                })
              : B
          )
        );
        function S(e, t) {
          return e &&
            "object" == typeof e &&
            "chainId" in e &&
            "number" == typeof e.chainId &&
            A.getState().some((t) => t.id === e.chainId)
            ? e.chainId
            : t;
        }
        function M(e) {
          k.setState((t) => {
            let r = t.connections.get(e.uid);
            return r
              ? {
                  ...t,
                  connections: new Map(t.connections).set(e.uid, {
                    accounts: e.accounts ?? r.accounts,
                    chainId: e.chainId ?? r.chainId,
                    connector: r.connector,
                  }),
                }
              : t;
          });
        }
        function O(e) {
          "connecting" !== k.getState().status &&
            "reconnecting" !== k.getState().status &&
            k.setState((t) => {
              let r = x.getState().find((t) => t.uid === e.uid);
              return r
                ? (r.emitter.listenerCount("connect") &&
                    r.emitter.off("connect", M),
                  r.emitter.listenerCount("change") ||
                    r.emitter.on("change", M),
                  r.emitter.listenerCount("disconnect") ||
                    r.emitter.on("disconnect", N),
                  {
                    ...t,
                    connections: new Map(t.connections).set(e.uid, {
                      accounts: e.accounts,
                      chainId: e.chainId,
                      connector: r,
                    }),
                    current: e.uid,
                    status: "connected",
                  })
                : t;
            });
        }
        function N(e) {
          k.setState((t) => {
            let r = t.connections.get(e.uid);
            if (r) {
              let e = r.connector;
              e.emitter.listenerCount("change") &&
                r.connector.emitter.off("change", M),
                e.emitter.listenerCount("disconnect") &&
                  r.connector.emitter.off("disconnect", N),
                e.emitter.listenerCount("connect") ||
                  r.connector.emitter.on("connect", O);
            }
            if ((t.connections.delete(e.uid), 0 === t.connections.size))
              return {
                ...t,
                connections: new Map(),
                current: null,
                status: "disconnected",
              };
            let n = t.connections.values().next().value;
            return {
              ...t,
              connections: new Map(t.connections),
              current: n.connector.uid,
            };
          });
        }
        return (
          k.setState(B()),
          c &&
            k.subscribe(
              ({ connections: e, current: t }) =>
                t ? e.get(t)?.chainId : void 0,
              (e) => {
                if (A.getState().some((t) => t.id === e))
                  return k.setState((t) => ({ ...t, chainId: e ?? t.chainId }));
              }
            ),
          m?.subscribe((e) => {
            let t = new Set(),
              r = new Set();
            for (let e of x.getState())
              if ((t.add(e.id), e.rdns))
                for (let t of "string" == typeof e.rdns ? [e.rdns] : e.rdns)
                  r.add(t);
            let n = [];
            for (let i of e) {
              if (r.has(i.info.rdns)) continue;
              let e = C(E(i));
              t.has(e.id) || n.push(e);
            }
            (!s || k.persist.hasHydrated()) &&
              x.setState((e) => [...e, ...n], !0);
          }),
          {
            get chains() {
              return A.getState();
            },
            get connectors() {
              return x.getState();
            },
            storage: s,
            getClient: function (e = {}) {
              let t;
              let r = e.chainId ?? k.getState().chainId,
                n = A.getState().find((e) => e.id === r);
              if (e.chainId && !n) throw new b.nk();
              {
                let e = I.get(k.getState().chainId);
                if (e && !n) return e;
                if (!n) throw new b.nk();
              }
              {
                let e = I.get(r);
                if (e) return e;
              }
              if (p.client) t = p.client({ chain: n });
              else {
                let e = n.id,
                  r = A.getState().map((e) => e.id),
                  o = {};
                for (let [t, n] of Object.entries(p))
                  if (
                    "chains" !== t &&
                    "client" !== t &&
                    "connectors" !== t &&
                    "transports" !== t
                  ) {
                    if ("object" == typeof n) {
                      if (e in n) o[t] = n[e];
                      else {
                        if (r.some((e) => e in n)) continue;
                        o[t] = n;
                      }
                    } else o[t] = n;
                  }
                t = (0, i.U)({
                  ...o,
                  chain: n,
                  batch: o.batch ?? { multicall: !0 },
                  transport: (t) => p.transports[e]({ ...t, connectors: x }),
                });
              }
              return I.set(r, t), t;
            },
            get state() {
              return k.getState();
            },
            setState(e) {
              let t;
              t = "function" == typeof e ? e(k.getState()) : e;
              let r = B();
              "object" != typeof t && (t = r),
                Object.keys(r).some((e) => !(e in t)) && (t = r),
                k.setState(t, !0);
            },
            subscribe: (e, t, r) =>
              k.subscribe(
                e,
                t,
                r ? { ...r, fireImmediately: r.emitImmediately } : void 0
              ),
            _internal: {
              mipd: m,
              store: k,
              ssr: !!d,
              syncConnectedChain: c,
              transports: p.transports,
              chains: {
                setState(e) {
                  let t = "function" == typeof e ? e(A.getState()) : e;
                  if (0 !== t.length) return A.setState(t, !0);
                },
                subscribe: (e) => A.subscribe(e),
              },
              connectors: {
                providerDetailToConnector: E,
                setup: C,
                setState: (e) =>
                  x.setState("function" == typeof e ? e(x.getState()) : e, !0),
                subscribe: (e) => x.subscribe(e),
              },
              events: { change: M, connect: O, disconnect: N },
            },
          }
        );
      }
    },
    36674: (e, t, r) => {
      "use strict";
      r.d(t, { C: () => c });
      var n,
        i,
        o = r(45259);
      let s = () => `@wagmi/core@${o.r}`;
      var a = function (e, t, r, n) {
        if ("a" === r && !n)
          throw TypeError("Private accessor was defined without a getter");
        if ("function" == typeof t ? e !== t || !n : !t.has(e))
          throw TypeError(
            "Cannot read private member from an object whose class did not declare it"
          );
        return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
      };
      class c extends Error {
        get docsBaseUrl() {
          return "https://wagmi.sh/core";
        }
        get version() {
          return s();
        }
        constructor(e, t = {}) {
          super(),
            n.add(this),
            Object.defineProperty(this, "details", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "docsPath", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "metaMessages", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "shortMessage", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "WagmiCoreError",
            });
          let r =
              t.cause instanceof c
                ? t.cause.details
                : t.cause?.message
                ? t.cause.message
                : t.details,
            i = (t.cause instanceof c && t.cause.docsPath) || t.docsPath;
          (this.message = [
            e || "An error occurred.",
            "",
            ...(t.metaMessages ? [...t.metaMessages, ""] : []),
            ...(i
              ? [
                  `Docs: ${this.docsBaseUrl}${i}.html${
                    t.docsSlug ? `#${t.docsSlug}` : ""
                  }`,
                ]
              : []),
            ...(r ? [`Details: ${r}`] : []),
            `Version: ${this.version}`,
          ].join("\n")),
            t.cause && (this.cause = t.cause),
            (this.details = r),
            (this.docsPath = i),
            (this.metaMessages = t.metaMessages),
            (this.shortMessage = e);
        }
        walk(e) {
          return a(this, n, "m", i).call(this, this, e);
        }
      }
      (n = new WeakSet()),
        (i = function e(t, r) {
          return r?.(t)
            ? t
            : t.cause
            ? a(this, n, "m", e).call(this, t.cause, r)
            : t;
        });
    },
    22537: (e, t, r) => {
      "use strict";
      r.d(t, {
        HF: () => l,
        aj: () => a,
        gC: () => s,
        nM: () => o,
        nk: () => i,
        xU: () => c,
      });
      var n = r(36674);
      class i extends n.C {
        constructor() {
          super("Chain not configured."),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ChainNotConfiguredError",
            });
        }
      }
      class o extends n.C {
        constructor() {
          super("Connector already connected."),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorAlreadyConnectedError",
            });
        }
      }
      class s extends n.C {
        constructor() {
          super("Connector not connected."),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorNotConnectedError",
            });
        }
      }
      class a extends n.C {
        constructor({ address: e, connector: t }) {
          super(`Account "${e}" not found for connector "${t.name}".`),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorAccountNotFoundError",
            });
        }
      }
      class c extends n.C {
        constructor({ connectionChainId: e, connectorChainId: t }) {
          super(
            `The current chain of the connector (id: ${t}) does not match the connection's chain (id: ${e}).`,
            {
              metaMessages: [
                `Current Chain ID:  ${t}`,
                `Expected Chain ID: ${e}`,
              ],
            }
          ),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorChainMismatchError",
            });
        }
      }
      class l extends n.C {
        constructor({ connector: e }) {
          super(`Connector "${e.name}" unavailable while reconnecting.`, {
            details:
              "During the reconnection step, the only connector methods guaranteed to be available are: `id`, `name`, `type`, `uuid`. All other methods are not guaranteed to be available until reconnection completes and connectors are fully restored. This error commonly occurs for connectors that asynchronously inject after reconnection has already started.",
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ConnectorUnavailableReconnectingError",
            });
        }
      }
    },
    77434: (e, t, r) => {
      "use strict";
      r.d(t, { N: () => i, V: () => o });
      var n = r(36674);
      class i extends n.C {
        constructor() {
          super("Provider not found."),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ProviderNotFoundError",
            });
        }
      }
      class o extends n.C {
        constructor({ connector: e }) {
          super(`"${e.name}" does not support programmatic chain switching.`),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "SwitchChainNotSupportedError",
            });
        }
      }
    },
    23905: (e, t, r) => {
      "use strict";
      function n(e) {
        return JSON.stringify(e, (e, t) =>
          !(function (e) {
            if (!i(e)) return !1;
            let t = e.constructor;
            if (void 0 === t) return !0;
            let r = t.prototype;
            return !!(i(r) && r.hasOwnProperty("isPrototypeOf"));
          })(t)
            ? "bigint" == typeof t
              ? t.toString()
              : t
            : Object.keys(t)
                .sort()
                .reduce((e, r) => ((e[r] = t[r]), e), {})
        );
      }
      function i(e) {
        return "[object Object]" === Object.prototype.toString.call(e);
      }
      function o(e) {
        let {
          _defaulted: t,
          behavior: r,
          gcTime: n,
          initialData: i,
          initialDataUpdatedAt: o,
          maxPages: s,
          meta: a,
          networkMode: c,
          queryFn: l,
          queryHash: u,
          queryKey: d,
          queryKeyHashFn: h,
          retry: f,
          retryDelay: p,
          structuralSharing: m,
          getPreviousPageParam: g,
          getNextPageParam: y,
          initialPageParam: b,
          _optimisticResults: w,
          enabled: v,
          notifyOnChangeProps: A,
          placeholderData: x,
          refetchInterval: C,
          refetchIntervalInBackground: E,
          refetchOnMount: I,
          refetchOnReconnect: B,
          refetchOnWindowFocus: P,
          retryOnMount: k,
          select: S,
          staleTime: M,
          suspense: O,
          throwOnError: N,
          config: R,
          connector: T,
          query: F,
          ...U
        } = e;
        return U;
      }
      r.d(t, { Zi: () => n, xO: () => o });
    },
    36919: (e, t, r) => {
      "use strict";
      r.d(t, {
        b: () =>
          function e(t, r) {
            if (t === r) return !0;
            if (t && r && "object" == typeof t && "object" == typeof r) {
              let n, i;
              if (t.constructor !== r.constructor) return !1;
              if (Array.isArray(t) && Array.isArray(r)) {
                if ((n = t.length) !== r.length) return !1;
                for (i = n; 0 != i--; ) if (!e(t[i], r[i])) return !1;
                return !0;
              }
              if (t.valueOf !== Object.prototype.valueOf)
                return t.valueOf() === r.valueOf();
              if (t.toString !== Object.prototype.toString)
                return t.toString() === r.toString();
              let o = Object.keys(t);
              if ((n = o.length) !== Object.keys(r).length) return !1;
              for (i = n; 0 != i--; )
                if (!Object.prototype.hasOwnProperty.call(r, o[i])) return !1;
              for (i = n; 0 != i--; ) {
                let n = o[i];
                if (n && !e(t[n], r[n])) return !1;
              }
              return !0;
            }
            return t != t && r != r;
          },
      });
    },
    43247: (e, t, r) => {
      "use strict";
      function n(e, t, r) {
        let n = e[t.name];
        if ("function" == typeof n) return n;
        let i = e[r];
        return "function" == typeof i ? i : (r) => t(e, r);
      }
      r.d(t, { T: () => n });
    },
    45259: (e, t, r) => {
      "use strict";
      r.d(t, { r: () => n });
      let n = "2.14.6";
    },
    6463: (e, t, r) => {
      "use strict";
      function n(e, t) {
        let r = e.exec(t);
        return r?.groups;
      }
      r.d(t, { BD: () => i, Ge: () => o, Yv: () => n, wj: () => s });
      let i = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/,
        o =
          /^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/,
        s = /^\(.+?\).*?$/;
    },
    43463: (e, t, r) => {
      "use strict";
      r.d(t, { A: () => n });
      let n = function () {
        for (var e, t, r = 0, n = "", i = arguments.length; r < i; r++)
          (e = arguments[r]) &&
            (t = (function e(t) {
              var r,
                n,
                i = "";
              if ("string" == typeof t || "number" == typeof t) i += t;
              else if ("object" == typeof t) {
                if (Array.isArray(t)) {
                  var o = t.length;
                  for (r = 0; r < o; r++)
                    t[r] && (n = e(t[r])) && (i && (i += " "), (i += n));
                } else for (n in t) t[n] && (i && (i += " "), (i += n));
              }
              return i;
            })(e)) &&
            (n && (n += " "), (n += t));
        return n;
      };
    },
    23253: (e, t, r) => {
      "use strict";
      r.d(t, { A: () => eF });
      var n,
        i,
        o = "0123456789abcdef",
        s =
          "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058",
        a =
          "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789",
        c = {
          precision: 20,
          rounding: 4,
          modulo: 1,
          toExpNeg: -7,
          toExpPos: 21,
          minE: -9e15,
          maxE: 9e15,
          crypto: !1,
        },
        l = !0,
        u = "[DecimalError] ",
        d = u + "Invalid argument: ",
        h = u + "Precision limit exceeded",
        f = u + "crypto unavailable",
        p = "[object Decimal]",
        m = Math.floor,
        g = Math.pow,
        y = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i,
        b = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i,
        w = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i,
        v = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        A = s.length - 1,
        x = a.length - 1,
        C = { toStringTag: p };
      function E(e) {
        var t,
          r,
          n,
          i = e.length - 1,
          o = "",
          s = e[0];
        if (i > 0) {
          for (o += s, t = 1; t < i; t++)
            (r = 7 - (n = e[t] + "").length) && (o += F(r)), (o += n);
          (r = 7 - (n = (s = e[t]) + "").length) && (o += F(r));
        } else if (0 === s) return "0";
        for (; s % 10 == 0; ) s /= 10;
        return o + s;
      }
      function I(e, t, r) {
        if (e !== ~~e || e < t || e > r) throw Error(d + e);
      }
      function B(e, t, r, n) {
        var i, o, s, a;
        for (o = e[0]; o >= 10; o /= 10) --t;
        return (
          --t < 0
            ? ((t += 7), (i = 0))
            : ((i = Math.ceil((t + 1) / 7)), (t %= 7)),
          (o = g(10, 7 - t)),
          (a = e[i] % o | 0),
          null == n
            ? t < 3
              ? (0 == t ? (a = (a / 100) | 0) : 1 == t && (a = (a / 10) | 0),
                (s =
                  (r < 4 && 99999 == a) ||
                  (r > 3 && 49999 == a) ||
                  5e4 == a ||
                  0 == a))
              : (s =
                  (((r < 4 && a + 1 == o) || (r > 3 && a + 1 == o / 2)) &&
                    ((e[i + 1] / o / 100) | 0) == g(10, t - 2) - 1) ||
                  ((a == o / 2 || 0 == a) && ((e[i + 1] / o / 100) | 0) == 0))
            : t < 4
            ? (0 == t
                ? (a = (a / 1e3) | 0)
                : 1 == t
                ? (a = (a / 100) | 0)
                : 2 == t && (a = (a / 10) | 0),
              (s = ((n || r < 4) && 9999 == a) || (!n && r > 3 && 4999 == a)))
            : (s =
                (((n || r < 4) && a + 1 == o) ||
                  (!n && r > 3 && a + 1 == o / 2)) &&
                ((e[i + 1] / o / 1e3) | 0) == g(10, t - 3) - 1),
          s
        );
      }
      function P(e, t, r) {
        for (var n, i, s = [0], a = 0, c = e.length; a < c; ) {
          for (i = s.length; i--; ) s[i] *= t;
          for (s[0] += o.indexOf(e.charAt(a++)), n = 0; n < s.length; n++)
            s[n] > r - 1 &&
              (void 0 === s[n + 1] && (s[n + 1] = 0),
              (s[n + 1] += (s[n] / r) | 0),
              (s[n] %= r));
        }
        return s.reverse();
      }
      (C.absoluteValue = C.abs =
        function () {
          var e = new this.constructor(this);
          return e.s < 0 && (e.s = 1), S(e);
        }),
        (C.ceil = function () {
          return S(new this.constructor(this), this.e + 1, 2);
        }),
        (C.clampedTo = C.clamp =
          function (e, t) {
            var r = this.constructor;
            if (((e = new r(e)), (t = new r(t)), !e.s || !t.s))
              return new r(NaN);
            if (e.gt(t)) throw Error(d + t);
            return 0 > this.cmp(e) ? e : this.cmp(t) > 0 ? t : new r(this);
          }),
        (C.comparedTo = C.cmp =
          function (e) {
            var t,
              r,
              n,
              i,
              o = this.d,
              s = (e = new this.constructor(e)).d,
              a = this.s,
              c = e.s;
            if (!o || !s)
              return a && c
                ? a !== c
                  ? a
                  : o === s
                  ? 0
                  : !o ^ (a < 0)
                  ? 1
                  : -1
                : NaN;
            if (!o[0] || !s[0]) return o[0] ? a : s[0] ? -c : 0;
            if (a !== c) return a;
            if (this.e !== e.e) return (this.e > e.e) ^ (a < 0) ? 1 : -1;
            for (t = 0, r = (n = o.length) < (i = s.length) ? n : i; t < r; ++t)
              if (o[t] !== s[t]) return (o[t] > s[t]) ^ (a < 0) ? 1 : -1;
            return n === i ? 0 : (n > i) ^ (a < 0) ? 1 : -1;
          }),
        (C.cosine = C.cos =
          function () {
            var e,
              t,
              r = this,
              n = r.constructor;
            return r.d
              ? r.d[0]
                ? ((e = n.precision),
                  (t = n.rounding),
                  (n.precision = e + Math.max(r.e, r.sd()) + 7),
                  (n.rounding = 1),
                  (r = (function (e, t) {
                    var r, n, i;
                    if (t.isZero()) return t;
                    (n = t.d.length) < 32
                      ? (i = (1 / G(4, (r = Math.ceil(n / 3)))).toString())
                      : ((r = 16), (i = "2.3283064365386962890625e-10")),
                      (e.precision += r),
                      (t = W(e, 1, t.times(i), new e(1)));
                    for (var o = r; o--; ) {
                      var s = t.times(t);
                      t = s.times(s).minus(s).times(8).plus(1);
                    }
                    return (e.precision -= r), t;
                  })(n, H(n, r))),
                  (n.precision = e),
                  (n.rounding = t),
                  S(2 == i || 3 == i ? r.neg() : r, e, t, !0))
                : new n(1)
              : new n(NaN);
          }),
        (C.cubeRoot = C.cbrt =
          function () {
            var e,
              t,
              r,
              n,
              i,
              o,
              s,
              a,
              c,
              u,
              d = this.constructor;
            if (!this.isFinite() || this.isZero()) return new d(this);
            for (
              l = !1,
                (o = this.s * g(this.s * this, 1 / 3)) && Math.abs(o) != 1 / 0
                  ? (n = new d(o.toString()))
                  : ((r = E(this.d)),
                    (o = ((e = this.e) - r.length + 1) % 3) &&
                      (r += 1 == o || -2 == o ? "0" : "00"),
                    (o = g(r, 1 / 3)),
                    (e = m((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2))),
                    ((n = new d(
                      (r =
                        o == 1 / 0
                          ? "5e" + e
                          : (r = o.toExponential()).slice(
                              0,
                              r.indexOf("e") + 1
                            ) + e)
                    )).s = this.s)),
                s = (e = d.precision) + 3;
              ;

            )
              if (
                ((n = k(
                  (u = (c = (a = n).times(a).times(a)).plus(this))
                    .plus(this)
                    .times(a),
                  u.plus(c),
                  s + 2,
                  1
                )),
                E(a.d).slice(0, s) === (r = E(n.d)).slice(0, s))
              ) {
                if (
                  "9999" != (r = r.slice(s - 3, s + 1)) &&
                  (i || "4999" != r)
                ) {
                  (+r && (+r.slice(1) || "5" != r.charAt(0))) ||
                    (S(n, e + 1, 1), (t = !n.times(n).times(n).eq(this)));
                  break;
                }
                if (!i && (S(a, e + 1, 0), a.times(a).times(a).eq(this))) {
                  n = a;
                  break;
                }
                (s += 4), (i = 1);
              }
            return (l = !0), S(n, e, d.rounding, t);
          }),
        (C.decimalPlaces = C.dp =
          function () {
            var e,
              t = this.d,
              r = NaN;
            if (t) {
              if (((r = ((e = t.length - 1) - m(this.e / 7)) * 7), (e = t[e])))
                for (; e % 10 == 0; e /= 10) r--;
              r < 0 && (r = 0);
            }
            return r;
          }),
        (C.dividedBy = C.div =
          function (e) {
            return k(this, new this.constructor(e));
          }),
        (C.dividedToIntegerBy = C.divToInt =
          function (e) {
            var t = this.constructor;
            return S(k(this, new t(e), 0, 1, 1), t.precision, t.rounding);
          }),
        (C.equals = C.eq =
          function (e) {
            return 0 === this.cmp(e);
          }),
        (C.floor = function () {
          return S(new this.constructor(this), this.e + 1, 3);
        }),
        (C.greaterThan = C.gt =
          function (e) {
            return this.cmp(e) > 0;
          }),
        (C.greaterThanOrEqualTo = C.gte =
          function (e) {
            var t = this.cmp(e);
            return 1 == t || 0 === t;
          }),
        (C.hyperbolicCosine = C.cosh =
          function () {
            var e,
              t,
              r,
              n,
              i,
              o = this,
              s = o.constructor,
              a = new s(1);
            if (!o.isFinite()) return new s(o.s ? 1 / 0 : NaN);
            if (o.isZero()) return a;
            (r = s.precision),
              (n = s.rounding),
              (s.precision = r + Math.max(o.e, o.sd()) + 4),
              (s.rounding = 1),
              (i = o.d.length) < 32
                ? (t = (1 / G(4, (e = Math.ceil(i / 3)))).toString())
                : ((e = 16), (t = "2.3283064365386962890625e-10")),
              (o = W(s, 1, o.times(t), new s(1), !0));
            for (var c, l = e, u = new s(8); l--; )
              (c = o.times(o)), (o = a.minus(c.times(u.minus(c.times(u)))));
            return S(o, (s.precision = r), (s.rounding = n), !0);
          }),
        (C.hyperbolicSine = C.sinh =
          function () {
            var e,
              t,
              r,
              n,
              i = this,
              o = i.constructor;
            if (!i.isFinite() || i.isZero()) return new o(i);
            if (
              ((t = o.precision),
              (r = o.rounding),
              (o.precision = t + Math.max(i.e, i.sd()) + 4),
              (o.rounding = 1),
              (n = i.d.length) < 3)
            )
              i = W(o, 2, i, i, !0);
            else {
              (e = (e = 1.4 * Math.sqrt(n)) > 16 ? 16 : 0 | e),
                (i = W(o, 2, (i = i.times(1 / G(5, e))), i, !0));
              for (var s, a = new o(5), c = new o(16), l = new o(20); e--; )
                (s = i.times(i)),
                  (i = i.times(a.plus(s.times(c.times(s).plus(l)))));
            }
            return (o.precision = t), (o.rounding = r), S(i, t, r, !0);
          }),
        (C.hyperbolicTangent = C.tanh =
          function () {
            var e,
              t,
              r = this.constructor;
            return this.isFinite()
              ? this.isZero()
                ? new r(this)
                : ((e = r.precision),
                  (t = r.rounding),
                  (r.precision = e + 7),
                  (r.rounding = 1),
                  k(
                    this.sinh(),
                    this.cosh(),
                    (r.precision = e),
                    (r.rounding = t)
                  ))
              : new r(this.s);
          }),
        (C.inverseCosine = C.acos =
          function () {
            var e,
              t = this,
              r = t.constructor,
              n = t.abs().cmp(1),
              i = r.precision,
              o = r.rounding;
            return -1 !== n
              ? 0 === n
                ? t.isNeg()
                  ? R(r, i, o)
                  : new r(0)
                : new r(NaN)
              : t.isZero()
              ? R(r, i + 4, o).times(0.5)
              : ((r.precision = i + 6),
                (r.rounding = 1),
                (t = t.asin()),
                (e = R(r, i + 4, o).times(0.5)),
                (r.precision = i),
                (r.rounding = o),
                e.minus(t));
          }),
        (C.inverseHyperbolicCosine = C.acosh =
          function () {
            var e,
              t,
              r = this,
              n = r.constructor;
            return r.lte(1)
              ? new n(r.eq(1) ? 0 : NaN)
              : r.isFinite()
              ? ((e = n.precision),
                (t = n.rounding),
                (n.precision = e + Math.max(Math.abs(r.e), r.sd()) + 4),
                (n.rounding = 1),
                (l = !1),
                (r = r.times(r).minus(1).sqrt().plus(r)),
                (l = !0),
                (n.precision = e),
                (n.rounding = t),
                r.ln())
              : new n(r);
          }),
        (C.inverseHyperbolicSine = C.asinh =
          function () {
            var e,
              t,
              r = this,
              n = r.constructor;
            return !r.isFinite() || r.isZero()
              ? new n(r)
              : ((e = n.precision),
                (t = n.rounding),
                (n.precision = e + 2 * Math.max(Math.abs(r.e), r.sd()) + 6),
                (n.rounding = 1),
                (l = !1),
                (r = r.times(r).plus(1).sqrt().plus(r)),
                (l = !0),
                (n.precision = e),
                (n.rounding = t),
                r.ln());
          }),
        (C.inverseHyperbolicTangent = C.atanh =
          function () {
            var e,
              t,
              r,
              n,
              i = this,
              o = i.constructor;
            return i.isFinite()
              ? i.e >= 0
                ? new o(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN)
                : ((e = o.precision),
                  (t = o.rounding),
                  Math.max((n = i.sd()), e) < -(2 * i.e) - 1)
                ? S(new o(i), e, t, !0)
                : ((o.precision = r = n - i.e),
                  (i = k(i.plus(1), new o(1).minus(i), r + e, 1)),
                  (o.precision = e + 4),
                  (o.rounding = 1),
                  (i = i.ln()),
                  (o.precision = e),
                  (o.rounding = t),
                  i.times(0.5))
              : new o(NaN);
          }),
        (C.inverseSine = C.asin =
          function () {
            var e,
              t,
              r,
              n,
              i = this,
              o = i.constructor;
            return i.isZero()
              ? new o(i)
              : ((t = i.abs().cmp(1)),
                (r = o.precision),
                (n = o.rounding),
                -1 !== t)
              ? 0 === t
                ? (((e = R(o, r + 4, n).times(0.5)).s = i.s), e)
                : new o(NaN)
              : ((o.precision = r + 6),
                (o.rounding = 1),
                (i = i.div(new o(1).minus(i.times(i)).sqrt().plus(1)).atan()),
                (o.precision = r),
                (o.rounding = n),
                i.times(2));
          }),
        (C.inverseTangent = C.atan =
          function () {
            var e,
              t,
              r,
              n,
              i,
              o,
              s,
              a,
              c,
              u = this,
              d = u.constructor,
              h = d.precision,
              f = d.rounding;
            if (u.isFinite()) {
              if (u.isZero()) return new d(u);
              if (u.abs().eq(1) && h + 4 <= x)
                return ((s = R(d, h + 4, f).times(0.25)).s = u.s), s;
            } else {
              if (!u.s) return new d(NaN);
              if (h + 4 <= x)
                return ((s = R(d, h + 4, f).times(0.5)).s = u.s), s;
            }
            for (
              d.precision = a = h + 10,
                d.rounding = 1,
                e = r = Math.min(28, (a / 7 + 2) | 0);
              e;
              --e
            )
              u = u.div(u.times(u).plus(1).sqrt().plus(1));
            for (
              l = !1,
                t = Math.ceil(a / 7),
                n = 1,
                c = u.times(u),
                s = new d(u),
                i = u;
              -1 !== e;

            )
              if (
                ((i = i.times(c)),
                (o = s.minus(i.div((n += 2)))),
                (i = i.times(c)),
                void 0 !== (s = o.plus(i.div((n += 2)))).d[t])
              )
                for (e = t; s.d[e] === o.d[e] && e--; );
            return (
              r && (s = s.times(2 << (r - 1))),
              (l = !0),
              S(s, (d.precision = h), (d.rounding = f), !0)
            );
          }),
        (C.isFinite = function () {
          return !!this.d;
        }),
        (C.isInteger = C.isInt =
          function () {
            return !!this.d && m(this.e / 7) > this.d.length - 2;
          }),
        (C.isNaN = function () {
          return !this.s;
        }),
        (C.isNegative = C.isNeg =
          function () {
            return this.s < 0;
          }),
        (C.isPositive = C.isPos =
          function () {
            return this.s > 0;
          }),
        (C.isZero = function () {
          return !!this.d && 0 === this.d[0];
        }),
        (C.lessThan = C.lt =
          function (e) {
            return 0 > this.cmp(e);
          }),
        (C.lessThanOrEqualTo = C.lte =
          function (e) {
            return 1 > this.cmp(e);
          }),
        (C.logarithm = C.log =
          function (e) {
            var t,
              r,
              n,
              i,
              o,
              s,
              a,
              c = this.constructor,
              u = c.precision,
              d = c.rounding;
            if (null == e) (e = new c(10)), (t = !0);
            else {
              if (((r = (e = new c(e)).d), e.s < 0 || !r || !r[0] || e.eq(1)))
                return new c(NaN);
              t = e.eq(10);
            }
            if (((r = this.d), this.s < 0 || !r || !r[0] || this.eq(1)))
              return new c(
                r && !r[0] ? -1 / 0 : 1 != this.s ? NaN : r ? 0 : 1 / 0
              );
            if (t) {
              if (r.length > 1) i = !0;
              else {
                for (n = r[0]; n % 10 == 0; ) n /= 10;
                i = 1 !== n;
              }
            }
            if (
              ((l = !1),
              B(
                (a = k(q(this, (s = u + 5)), t ? N(c, s + 10) : q(e, s), s, 1))
                  .d,
                (n = u),
                d
              ))
            )
              do
                if (
                  ((s += 10),
                  (a = k(q(this, s), t ? N(c, s + 10) : q(e, s), s, 1)),
                  !i)
                ) {
                  +E(a.d).slice(n + 1, n + 15) + 1 == 1e14 &&
                    (a = S(a, u + 1, 0));
                  break;
                }
              while (B(a.d, (n += 10), d));
            return (l = !0), S(a, u, d);
          }),
        (C.minus = C.sub =
          function (e) {
            var t,
              r,
              n,
              i,
              o,
              s,
              a,
              c,
              u,
              d,
              h,
              f,
              p = this.constructor;
            if (((e = new p(e)), !this.d || !e.d))
              return (
                this.s && e.s
                  ? this.d
                    ? (e.s = -e.s)
                    : (e = new p(e.d || this.s !== e.s ? this : NaN))
                  : (e = new p(NaN)),
                e
              );
            if (this.s != e.s) return (e.s = -e.s), this.plus(e);
            if (
              ((u = this.d),
              (f = e.d),
              (a = p.precision),
              (c = p.rounding),
              !u[0] || !f[0])
            ) {
              if (f[0]) e.s = -e.s;
              else {
                if (!u[0]) return new p(3 === c ? -0 : 0);
                e = new p(this);
              }
              return l ? S(e, a, c) : e;
            }
            if (
              ((r = m(e.e / 7)),
              (d = m(this.e / 7)),
              (u = u.slice()),
              (o = d - r))
            ) {
              for (
                (h = o < 0)
                  ? ((t = u), (o = -o), (s = f.length))
                  : ((t = f), (r = d), (s = u.length)),
                  o > (n = Math.max(Math.ceil(a / 7), s) + 2) &&
                    ((o = n), (t.length = 1)),
                  t.reverse(),
                  n = o;
                n--;

              )
                t.push(0);
              t.reverse();
            } else {
              for (
                (h = (n = u.length) < (s = f.length)) && (s = n), n = 0;
                n < s;
                n++
              )
                if (u[n] != f[n]) {
                  h = u[n] < f[n];
                  break;
                }
              o = 0;
            }
            for (
              h && ((t = u), (u = f), (f = t), (e.s = -e.s)),
                s = u.length,
                n = f.length - s;
              n > 0;
              --n
            )
              u[s++] = 0;
            for (n = f.length; n > o; ) {
              if (u[--n] < f[n]) {
                for (i = n; i && 0 === u[--i]; ) u[i] = 1e7 - 1;
                --u[i], (u[n] += 1e7);
              }
              u[n] -= f[n];
            }
            for (; 0 === u[--s]; ) u.pop();
            for (; 0 === u[0]; u.shift()) --r;
            return u[0]
              ? ((e.d = u), (e.e = O(u, r)), l ? S(e, a, c) : e)
              : new p(3 === c ? -0 : 0);
          }),
        (C.modulo = C.mod =
          function (e) {
            var t,
              r = this.constructor;
            return ((e = new r(e)), this.d && e.s && (!e.d || e.d[0]))
              ? e.d && (!this.d || this.d[0])
                ? ((l = !1),
                  9 == r.modulo
                    ? ((t = k(this, e.abs(), 0, 3, 1)), (t.s *= e.s))
                    : (t = k(this, e, 0, r.modulo, 1)),
                  (t = t.times(e)),
                  (l = !0),
                  this.minus(t))
                : S(new r(this), r.precision, r.rounding)
              : new r(NaN);
          }),
        (C.naturalExponential = C.exp =
          function () {
            return L(this);
          }),
        (C.naturalLogarithm = C.ln =
          function () {
            return q(this);
          }),
        (C.negated = C.neg =
          function () {
            var e = new this.constructor(this);
            return (e.s = -e.s), S(e);
          }),
        (C.plus = C.add =
          function (e) {
            var t,
              r,
              n,
              i,
              o,
              s,
              a,
              c,
              u,
              d,
              h = this.constructor;
            if (((e = new h(e)), !this.d || !e.d))
              return (
                this.s && e.s
                  ? this.d || (e = new h(e.d || this.s === e.s ? this : NaN))
                  : (e = new h(NaN)),
                e
              );
            if (this.s != e.s) return (e.s = -e.s), this.minus(e);
            if (
              ((u = this.d),
              (d = e.d),
              (a = h.precision),
              (c = h.rounding),
              !u[0] || !d[0])
            )
              return d[0] || (e = new h(this)), l ? S(e, a, c) : e;
            if (
              ((o = m(this.e / 7)),
              (n = m(e.e / 7)),
              (u = u.slice()),
              (i = o - n))
            ) {
              for (
                i < 0
                  ? ((r = u), (i = -i), (s = d.length))
                  : ((r = d), (n = o), (s = u.length)),
                  i > (s = (o = Math.ceil(a / 7)) > s ? o + 1 : s + 1) &&
                    ((i = s), (r.length = 1)),
                  r.reverse();
                i--;

              )
                r.push(0);
              r.reverse();
            }
            for (
              (s = u.length) - (i = d.length) < 0 &&
                ((i = s), (r = d), (d = u), (u = r)),
                t = 0;
              i;

            )
              (t = ((u[--i] = u[i] + d[i] + t) / 1e7) | 0), (u[i] %= 1e7);
            for (t && (u.unshift(t), ++n), s = u.length; 0 == u[--s]; ) u.pop();
            return (e.d = u), (e.e = O(u, n)), l ? S(e, a, c) : e;
          }),
        (C.precision = C.sd =
          function (e) {
            var t;
            if (void 0 !== e && !!e !== e && 1 !== e && 0 !== e)
              throw Error(d + e);
            return (
              this.d
                ? ((t = T(this.d)), e && this.e + 1 > t && (t = this.e + 1))
                : (t = NaN),
              t
            );
          }),
        (C.round = function () {
          var e = this.constructor;
          return S(new e(this), this.e + 1, e.rounding);
        }),
        (C.sine = C.sin =
          function () {
            var e,
              t,
              r = this,
              n = r.constructor;
            return r.isFinite()
              ? r.isZero()
                ? new n(r)
                : ((e = n.precision),
                  (t = n.rounding),
                  (n.precision = e + Math.max(r.e, r.sd()) + 7),
                  (n.rounding = 1),
                  (r = (function (e, t) {
                    var r,
                      n = t.d.length;
                    if (n < 3) return t.isZero() ? t : W(e, 2, t, t);
                    (r = (r = 1.4 * Math.sqrt(n)) > 16 ? 16 : 0 | r),
                      (t = W(e, 2, (t = t.times(1 / G(5, r))), t));
                    for (
                      var i, o = new e(5), s = new e(16), a = new e(20);
                      r--;

                    )
                      (i = t.times(t)),
                        (t = t.times(o.plus(i.times(s.times(i).minus(a)))));
                    return t;
                  })(n, H(n, r))),
                  (n.precision = e),
                  (n.rounding = t),
                  S(i > 2 ? r.neg() : r, e, t, !0))
              : new n(NaN);
          }),
        (C.squareRoot = C.sqrt =
          function () {
            var e,
              t,
              r,
              n,
              i,
              o,
              s = this.d,
              a = this.e,
              c = this.s,
              u = this.constructor;
            if (1 !== c || !s || !s[0])
              return new u(
                !c || (c < 0 && (!s || s[0])) ? NaN : s ? this : 1 / 0
              );
            for (
              l = !1,
                0 == (c = Math.sqrt(+this)) || c == 1 / 0
                  ? (((t = E(s)).length + a) % 2 == 0 && (t += "0"),
                    (c = Math.sqrt(t)),
                    (a = m((a + 1) / 2) - (a < 0 || a % 2)),
                    (n = new u(
                      (t =
                        c == 1 / 0
                          ? "5e" + a
                          : (t = c.toExponential()).slice(
                              0,
                              t.indexOf("e") + 1
                            ) + a)
                    )))
                  : (n = new u(c.toString())),
                r = (a = u.precision) + 3;
              ;

            )
              if (
                ((n = (o = n).plus(k(this, o, r + 2, 1)).times(0.5)),
                E(o.d).slice(0, r) === (t = E(n.d)).slice(0, r))
              ) {
                if (
                  "9999" != (t = t.slice(r - 3, r + 1)) &&
                  (i || "4999" != t)
                ) {
                  (+t && (+t.slice(1) || "5" != t.charAt(0))) ||
                    (S(n, a + 1, 1), (e = !n.times(n).eq(this)));
                  break;
                }
                if (!i && (S(o, a + 1, 0), o.times(o).eq(this))) {
                  n = o;
                  break;
                }
                (r += 4), (i = 1);
              }
            return (l = !0), S(n, a, u.rounding, e);
          }),
        (C.tangent = C.tan =
          function () {
            var e,
              t,
              r = this,
              n = r.constructor;
            return r.isFinite()
              ? r.isZero()
                ? new n(r)
                : ((e = n.precision),
                  (t = n.rounding),
                  (n.precision = e + 10),
                  (n.rounding = 1),
                  ((r = r.sin()).s = 1),
                  (r = k(r, new n(1).minus(r.times(r)).sqrt(), e + 10, 0)),
                  (n.precision = e),
                  (n.rounding = t),
                  S(2 == i || 4 == i ? r.neg() : r, e, t, !0))
              : new n(NaN);
          }),
        (C.times = C.mul =
          function (e) {
            var t,
              r,
              n,
              i,
              o,
              s,
              a,
              c,
              u,
              d = this.constructor,
              h = this.d,
              f = (e = new d(e)).d;
            if (((e.s *= this.s), !h || !h[0] || !f || !f[0]))
              return new d(
                e.s && (!h || h[0] || f) && (!f || f[0] || h)
                  ? h && f
                    ? 0 * e.s
                    : e.s / 0
                  : NaN
              );
            for (
              r = m(this.e / 7) + m(e.e / 7),
                (c = h.length) < (u = f.length) &&
                  ((o = h), (h = f), (f = o), (s = c), (c = u), (u = s)),
                o = [],
                n = s = c + u;
              n--;

            )
              o.push(0);
            for (n = u; --n >= 0; ) {
              for (t = 0, i = c + n; i > n; )
                (a = o[i] + f[n] * h[i - n - 1] + t),
                  (o[i--] = a % 1e7 | 0),
                  (t = (a / 1e7) | 0);
              o[i] = (o[i] + t) % 1e7 | 0;
            }
            for (; !o[--s]; ) o.pop();
            return (
              t ? ++r : o.shift(),
              (e.d = o),
              (e.e = O(o, r)),
              l ? S(e, d.precision, d.rounding) : e
            );
          }),
        (C.toBinary = function (e, t) {
          return K(this, 2, e, t);
        }),
        (C.toDecimalPlaces = C.toDP =
          function (e, t) {
            var r = this,
              n = r.constructor;
            return ((r = new n(r)), void 0 === e)
              ? r
              : (I(e, 0, 1e9),
                void 0 === t ? (t = n.rounding) : I(t, 0, 8),
                S(r, e + r.e + 1, t));
          }),
        (C.toExponential = function (e, t) {
          var r,
            n = this,
            i = n.constructor;
          return (
            void 0 === e
              ? (r = M(n, !0))
              : (I(e, 0, 1e9),
                void 0 === t ? (t = i.rounding) : I(t, 0, 8),
                (r = M((n = S(new i(n), e + 1, t)), !0, e + 1))),
            n.isNeg() && !n.isZero() ? "-" + r : r
          );
        }),
        (C.toFixed = function (e, t) {
          var r,
            n,
            i = this.constructor;
          return (
            void 0 === e
              ? (r = M(this))
              : (I(e, 0, 1e9),
                void 0 === t ? (t = i.rounding) : I(t, 0, 8),
                (r = M(
                  (n = S(new i(this), e + this.e + 1, t)),
                  !1,
                  e + n.e + 1
                ))),
            this.isNeg() && !this.isZero() ? "-" + r : r
          );
        }),
        (C.toFraction = function (e) {
          var t,
            r,
            n,
            i,
            o,
            s,
            a,
            c,
            u,
            h,
            f,
            p,
            m = this.d,
            y = this.constructor;
          if (!m) return new y(this);
          if (
            ((u = r = new y(1)),
            (n = c = new y(0)),
            (s = (o = (t = new y(n)).e = T(m) - this.e - 1) % 7),
            (t.d[0] = g(10, s < 0 ? 7 + s : s)),
            null == e)
          )
            e = o > 0 ? t : u;
          else {
            if (!(a = new y(e)).isInt() || a.lt(u)) throw Error(d + a);
            e = a.gt(t) ? (o > 0 ? t : u) : a;
          }
          for (
            l = !1,
              a = new y(E(m)),
              h = y.precision,
              y.precision = o = 14 * m.length;
            (f = k(a, t, 0, 1, 1)), 1 != (i = r.plus(f.times(n))).cmp(e);

          )
            (r = n),
              (n = i),
              (i = u),
              (u = c.plus(f.times(i))),
              (c = i),
              (i = t),
              (t = a.minus(f.times(i))),
              (a = i);
          return (
            (i = k(e.minus(r), n, 0, 1, 1)),
            (c = c.plus(i.times(u))),
            (r = r.plus(i.times(n))),
            (c.s = u.s = this.s),
            (p =
              1 >
              k(u, n, o, 1)
                .minus(this)
                .abs()
                .cmp(k(c, r, o, 1).minus(this).abs())
                ? [u, n]
                : [c, r]),
            (y.precision = h),
            (l = !0),
            p
          );
        }),
        (C.toHexadecimal = C.toHex =
          function (e, t) {
            return K(this, 16, e, t);
          }),
        (C.toNearest = function (e, t) {
          var r = this,
            n = r.constructor;
          if (((r = new n(r)), null == e)) {
            if (!r.d) return r;
            (e = new n(1)), (t = n.rounding);
          } else {
            if (
              ((e = new n(e)),
              void 0 === t ? (t = n.rounding) : I(t, 0, 8),
              !r.d)
            )
              return e.s ? r : e;
            if (!e.d) return e.s && (e.s = r.s), e;
          }
          return (
            e.d[0]
              ? ((l = !1), (r = k(r, e, 0, t, 1).times(e)), (l = !0), S(r))
              : ((e.s = r.s), (r = e)),
            r
          );
        }),
        (C.toNumber = function () {
          return +this;
        }),
        (C.toOctal = function (e, t) {
          return K(this, 8, e, t);
        }),
        (C.toPower = C.pow =
          function (e) {
            var t,
              r,
              n,
              i,
              o,
              s,
              a = this,
              c = a.constructor,
              u = +(e = new c(e));
            if (!a.d || !e.d || !a.d[0] || !e.d[0]) return new c(g(+a, u));
            if ((a = new c(a)).eq(1)) return a;
            if (((n = c.precision), (o = c.rounding), e.eq(1)))
              return S(a, n, o);
            if (
              (t = m(e.e / 7)) >= e.d.length - 1 &&
              (r = u < 0 ? -u : u) <= 0x1fffffffffffff
            )
              return (
                (i = U(c, a, r, n)), e.s < 0 ? new c(1).div(i) : S(i, n, o)
              );
            if ((s = a.s) < 0) {
              if (t < e.d.length - 1) return new c(NaN);
              if (
                ((1 & e.d[t]) == 0 && (s = 1),
                0 == a.e && 1 == a.d[0] && 1 == a.d.length)
              )
                return (a.s = s), a;
            }
            return (t =
              0 != (r = g(+a, u)) && isFinite(r)
                ? new c(r + "").e
                : m(u * (Math.log("0." + E(a.d)) / Math.LN10 + a.e + 1))) >
              c.maxE + 1 || t < c.minE - 1
              ? new c(t > 0 ? s / 0 : 0)
              : ((l = !1),
                (c.rounding = a.s = 1),
                (r = Math.min(12, (t + "").length)),
                (i = L(e.times(q(a, n + r)), n)).d &&
                  B((i = S(i, n + 5, 1)).d, n, o) &&
                  ((t = n + 10),
                  +E((i = S(L(e.times(q(a, t + r)), t), t + 5, 1)).d).slice(
                    n + 1,
                    n + 15
                  ) +
                    1 ==
                    1e14 && (i = S(i, n + 1, 0))),
                (i.s = s),
                (l = !0),
                (c.rounding = o),
                S(i, n, o));
          }),
        (C.toPrecision = function (e, t) {
          var r,
            n = this,
            i = n.constructor;
          return (
            void 0 === e
              ? (r = M(n, n.e <= i.toExpNeg || n.e >= i.toExpPos))
              : (I(e, 1, 1e9),
                void 0 === t ? (t = i.rounding) : I(t, 0, 8),
                (r = M(
                  (n = S(new i(n), e, t)),
                  e <= n.e || n.e <= i.toExpNeg,
                  e
                ))),
            n.isNeg() && !n.isZero() ? "-" + r : r
          );
        }),
        (C.toSignificantDigits = C.toSD =
          function (e, t) {
            var r = this.constructor;
            return (
              void 0 === e
                ? ((e = r.precision), (t = r.rounding))
                : (I(e, 1, 1e9), void 0 === t ? (t = r.rounding) : I(t, 0, 8)),
              S(new r(this), e, t)
            );
          }),
        (C.toString = function () {
          var e = this.constructor,
            t = M(this, this.e <= e.toExpNeg || this.e >= e.toExpPos);
          return this.isNeg() && !this.isZero() ? "-" + t : t;
        }),
        (C.truncated = C.trunc =
          function () {
            return S(new this.constructor(this), this.e + 1, 1);
          }),
        (C.valueOf = C.toJSON =
          function () {
            var e = this.constructor,
              t = M(this, this.e <= e.toExpNeg || this.e >= e.toExpPos);
            return this.isNeg() ? "-" + t : t;
          });
      var k = (function () {
        function e(e, t, r) {
          var n,
            i = 0,
            o = e.length;
          for (e = e.slice(); o--; )
            (n = e[o] * t + i), (e[o] = n % r | 0), (i = (n / r) | 0);
          return i && e.unshift(i), e;
        }
        function t(e, t, r, n) {
          var i, o;
          if (r != n) o = r > n ? 1 : -1;
          else
            for (i = o = 0; i < r; i++)
              if (e[i] != t[i]) {
                o = e[i] > t[i] ? 1 : -1;
                break;
              }
          return o;
        }
        function r(e, t, r, n) {
          for (var i = 0; r--; )
            (e[r] -= i),
              (i = e[r] < t[r] ? 1 : 0),
              (e[r] = i * n + e[r] - t[r]);
          for (; !e[0] && e.length > 1; ) e.shift();
        }
        return function (i, o, s, a, c, l) {
          var u,
            d,
            h,
            f,
            p,
            g,
            y,
            b,
            w,
            v,
            A,
            x,
            C,
            E,
            I,
            B,
            P,
            k,
            M,
            O,
            N = i.constructor,
            R = i.s == o.s ? 1 : -1,
            T = i.d,
            F = o.d;
          if (!T || !T[0] || !F || !F[0])
            return new N(
              i.s && o.s && (T ? !F || T[0] != F[0] : F)
                ? (T && 0 == T[0]) || !F
                  ? 0 * R
                  : R / 0
                : NaN
            );
          for (
            l
              ? ((p = 1), (d = i.e - o.e))
              : ((l = 1e7), (p = 7), (d = m(i.e / p) - m(o.e / p))),
              M = F.length,
              P = T.length,
              v = (w = new N(R)).d = [],
              h = 0;
            F[h] == (T[h] || 0);
            h++
          );
          if (
            (F[h] > (T[h] || 0) && d--,
            null == s
              ? ((E = s = N.precision), (a = N.rounding))
              : (E = c ? s + (i.e - o.e) + 1 : s),
            E < 0)
          )
            v.push(1), (g = !0);
          else {
            if (((E = (E / p + 2) | 0), (h = 0), 1 == M)) {
              for (f = 0, F = F[0], E++; (h < P || f) && E--; h++)
                (I = f * l + (T[h] || 0)),
                  (v[h] = (I / F) | 0),
                  (f = I % F | 0);
              g = f || h < P;
            } else {
              for (
                (f = (l / (F[0] + 1)) | 0) > 1 &&
                  ((F = e(F, f, l)),
                  (T = e(T, f, l)),
                  (M = F.length),
                  (P = T.length)),
                  B = M,
                  x = (A = T.slice(0, M)).length;
                x < M;

              )
                A[x++] = 0;
              (O = F.slice()).unshift(0), (k = F[0]), F[1] >= l / 2 && ++k;
              do
                (f = 0),
                  (u = t(F, A, M, x)) < 0
                    ? ((C = A[0]),
                      M != x && (C = C * l + (A[1] || 0)),
                      (f = (C / k) | 0) > 1
                        ? (f >= l && (f = l - 1),
                          (b = (y = e(F, f, l)).length),
                          (x = A.length),
                          1 == (u = t(y, A, b, x)) &&
                            (f--, r(y, M < b ? O : F, b, l)))
                        : (0 == f && (u = f = 1), (y = F.slice())),
                      (b = y.length) < x && y.unshift(0),
                      r(A, y, x, l),
                      -1 == u &&
                        ((x = A.length),
                        (u = t(F, A, M, x)) < 1 &&
                          (f++, r(A, M < x ? O : F, x, l))),
                      (x = A.length))
                    : 0 === u && (f++, (A = [0])),
                  (v[h++] = f),
                  u && A[0] ? (A[x++] = T[B] || 0) : ((A = [T[B]]), (x = 1));
              while ((B++ < P || void 0 !== A[0]) && E--);
              g = void 0 !== A[0];
            }
            v[0] || v.shift();
          }
          if (1 == p) (w.e = d), (n = g);
          else {
            for (h = 1, f = v[0]; f >= 10; f /= 10) h++;
            (w.e = h + d * p - 1), S(w, c ? s + w.e + 1 : s, a, g);
          }
          return w;
        };
      })();
      function S(e, t, r, n) {
        var i,
          o,
          s,
          a,
          c,
          u,
          d,
          h,
          f,
          p = e.constructor;
        e: if (null != t) {
          if (!(h = e.d)) return e;
          for (i = 1, a = h[0]; a >= 10; a /= 10) i++;
          if ((o = t - i) < 0)
            (o += 7),
              (s = t),
              (c = ((d = h[(f = 0)]) / g(10, i - s - 1)) % 10 | 0);
          else if ((f = Math.ceil((o + 1) / 7)) >= (a = h.length)) {
            if (n) {
              for (; a++ <= f; ) h.push(0);
              (d = c = 0), (i = 1), (o %= 7), (s = o - 7 + 1);
            } else break e;
          } else {
            for (i = 1, d = a = h[f]; a >= 10; a /= 10) i++;
            (o %= 7),
              (c = (s = o - 7 + i) < 0 ? 0 : (d / g(10, i - s - 1)) % 10 | 0);
          }
          if (
            ((n =
              n ||
              t < 0 ||
              void 0 !== h[f + 1] ||
              (s < 0 ? d : d % g(10, i - s - 1))),
            (u =
              r < 4
                ? (c || n) && (0 == r || r == (e.s < 0 ? 3 : 2))
                : c > 5 ||
                  (5 == c &&
                    (4 == r ||
                      n ||
                      (6 == r &&
                        (o > 0 ? (s > 0 ? d / g(10, i - s) : 0) : h[f - 1]) %
                          10 &
                          1) ||
                      r == (e.s < 0 ? 8 : 7)))),
            t < 1 || !h[0])
          )
            return (
              (h.length = 0),
              u
                ? ((t -= e.e + 1),
                  (h[0] = g(10, (7 - (t % 7)) % 7)),
                  (e.e = -t || 0))
                : (h[0] = e.e = 0),
              e
            );
          if (
            (0 == o
              ? ((h.length = f), (a = 1), f--)
              : ((h.length = f + 1),
                (a = g(10, 7 - o)),
                (h[f] = s > 0 ? ((d / g(10, i - s)) % g(10, s) | 0) * a : 0)),
            u)
          )
            for (;;) {
              if (0 == f) {
                for (o = 1, s = h[0]; s >= 10; s /= 10) o++;
                for (s = h[0] += a, a = 1; s >= 10; s /= 10) a++;
                o != a && (e.e++, 1e7 == h[0] && (h[0] = 1));
                break;
              }
              if (((h[f] += a), 1e7 != h[f])) break;
              (h[f--] = 0), (a = 1);
            }
          for (o = h.length; 0 === h[--o]; ) h.pop();
        }
        return (
          l &&
            (e.e > p.maxE
              ? ((e.d = null), (e.e = NaN))
              : e.e < p.minE && ((e.e = 0), (e.d = [0]))),
          e
        );
      }
      function M(e, t, r) {
        if (!e.isFinite()) return Q(e);
        var n,
          i = e.e,
          o = E(e.d),
          s = o.length;
        return (
          t
            ? (r && (n = r - s) > 0
                ? (o = o.charAt(0) + "." + o.slice(1) + F(n))
                : s > 1 && (o = o.charAt(0) + "." + o.slice(1)),
              (o = o + (e.e < 0 ? "e" : "e+") + e.e))
            : i < 0
            ? ((o = "0." + F(-i - 1) + o), r && (n = r - s) > 0 && (o += F(n)))
            : i >= s
            ? ((o += F(i + 1 - s)),
              r && (n = r - i - 1) > 0 && (o = o + "." + F(n)))
            : ((n = i + 1) < s && (o = o.slice(0, n) + "." + o.slice(n)),
              r && (n = r - s) > 0 && (i + 1 === s && (o += "."), (o += F(n)))),
          o
        );
      }
      function O(e, t) {
        var r = e[0];
        for (t *= 7; r >= 10; r /= 10) t++;
        return t;
      }
      function N(e, t, r) {
        if (t > A) throw ((l = !0), r && (e.precision = r), Error(h));
        return S(new e(s), t, 1, !0);
      }
      function R(e, t, r) {
        if (t > x) throw Error(h);
        return S(new e(a), t, r, !0);
      }
      function T(e) {
        var t = e.length - 1,
          r = 7 * t + 1;
        if ((t = e[t])) {
          for (; t % 10 == 0; t /= 10) r--;
          for (t = e[0]; t >= 10; t /= 10) r++;
        }
        return r;
      }
      function F(e) {
        for (var t = ""; e--; ) t += "0";
        return t;
      }
      function U(e, t, r, n) {
        var i,
          o = new e(1),
          s = Math.ceil(n / 7 + 4);
        for (l = !1; ; ) {
          if (
            (r % 2 && V((o = o.times(t)).d, s) && (i = !0),
            0 === (r = m(r / 2)))
          ) {
            (r = o.d.length - 1), i && 0 === o.d[r] && ++o.d[r];
            break;
          }
          V((t = t.times(t)).d, s);
        }
        return (l = !0), o;
      }
      function D(e) {
        return 1 & e.d[e.d.length - 1];
      }
      function j(e, t, r) {
        for (var n, i = new e(t[0]), o = 0; ++o < t.length; )
          if ((n = new e(t[o])).s) i[r](n) && (i = n);
          else {
            i = n;
            break;
          }
        return i;
      }
      function L(e, t) {
        var r,
          n,
          i,
          o,
          s,
          a,
          c,
          u = 0,
          d = 0,
          h = 0,
          f = e.constructor,
          p = f.rounding,
          m = f.precision;
        if (!e.d || !e.d[0] || e.e > 17)
          return new f(
            e.d
              ? e.d[0]
                ? e.s < 0
                  ? 0
                  : 1 / 0
                : 1
              : e.s
              ? e.s < 0
                ? 0
                : e
              : 0 / 0
          );
        for (
          null == t ? ((l = !1), (c = m)) : (c = t), a = new f(0.03125);
          e.e > -2;

        )
          (e = e.times(a)), (h += 5);
        for (
          c += n = ((Math.log(g(2, h)) / Math.LN10) * 2 + 5) | 0,
            r = o = s = new f(1),
            f.precision = c;
          ;

        ) {
          if (
            ((o = S(o.times(e), c, 1)),
            (r = r.times(++d)),
            E((a = s.plus(k(o, r, c, 1))).d).slice(0, c) === E(s.d).slice(0, c))
          ) {
            for (i = h; i--; ) s = S(s.times(s), c, 1);
            if (null != t) return (f.precision = m), s;
            if (!(u < 3 && B(s.d, c - n, p, u)))
              return S(s, (f.precision = m), p, (l = !0));
            (f.precision = c += 10), (r = o = a = new f(1)), (d = 0), u++;
          }
          s = a;
        }
      }
      function q(e, t) {
        var r,
          n,
          i,
          o,
          s,
          a,
          c,
          u,
          d,
          h,
          f,
          p = 1,
          m = e,
          g = m.d,
          y = m.constructor,
          b = y.rounding,
          w = y.precision;
        if (m.s < 0 || !g || !g[0] || (!m.e && 1 == g[0] && 1 == g.length))
          return new y(g && !g[0] ? -1 / 0 : 1 != m.s ? NaN : g ? 0 : m);
        if (
          (null == t ? ((l = !1), (d = w)) : (d = t),
          (y.precision = d += 10),
          (n = (r = E(g)).charAt(0)),
          !(15e14 > Math.abs((o = m.e))))
        )
          return (
            (u = N(y, d + 2, w).times(o + "")),
            (m = q(new y(n + "." + r.slice(1)), d - 10).plus(u)),
            (y.precision = w),
            null == t ? S(m, w, b, (l = !0)) : m
          );
        for (; (n < 7 && 1 != n) || (1 == n && r.charAt(1) > 3); )
          (n = (r = E((m = m.times(e)).d)).charAt(0)), p++;
        for (
          o = m.e,
            n > 1
              ? ((m = new y("0." + r)), o++)
              : (m = new y(n + "." + r.slice(1))),
            h = m,
            c = s = m = k(m.minus(1), m.plus(1), d, 1),
            f = S(m.times(m), d, 1),
            i = 3;
          ;

        ) {
          if (
            ((s = S(s.times(f), d, 1)),
            E((u = c.plus(k(s, new y(i), d, 1))).d).slice(0, d) ===
              E(c.d).slice(0, d))
          ) {
            if (
              ((c = c.times(2)),
              0 !== o && (c = c.plus(N(y, d + 2, w).times(o + ""))),
              (c = k(c, new y(p), d, 1)),
              null != t)
            )
              return (y.precision = w), c;
            if (!B(c.d, d - 10, b, a))
              return S(c, (y.precision = w), b, (l = !0));
            (y.precision = d += 10),
              (u = s = m = k(h.minus(1), h.plus(1), d, 1)),
              (f = S(m.times(m), d, 1)),
              (i = a = 1);
          }
          (c = u), (i += 2);
        }
      }
      function Q(e) {
        return String((e.s * e.s) / 0);
      }
      function z(e, t) {
        var r, n, i;
        for (
          (r = t.indexOf(".")) > -1 && (t = t.replace(".", "")),
            (n = t.search(/e/i)) > 0
              ? (r < 0 && (r = n),
                (r += +t.slice(n + 1)),
                (t = t.substring(0, n)))
              : r < 0 && (r = t.length),
            n = 0;
          48 === t.charCodeAt(n);
          n++
        );
        for (i = t.length; 48 === t.charCodeAt(i - 1); --i);
        if ((t = t.slice(n, i))) {
          if (
            ((i -= n),
            (e.e = r = r - n - 1),
            (e.d = []),
            (n = (r + 1) % 7),
            r < 0 && (n += 7),
            n < i)
          ) {
            for (n && e.d.push(+t.slice(0, n)), i -= 7; n < i; )
              e.d.push(+t.slice(n, (n += 7)));
            n = 7 - (t = t.slice(n)).length;
          } else n -= i;
          for (; n--; ) t += "0";
          e.d.push(+t),
            l &&
              (e.e > e.constructor.maxE
                ? ((e.d = null), (e.e = NaN))
                : e.e < e.constructor.minE && ((e.e = 0), (e.d = [0])));
        } else (e.e = 0), (e.d = [0]);
        return e;
      }
      function W(e, t, r, n, i) {
        var o,
          s,
          a,
          c,
          u = e.precision,
          d = Math.ceil(u / 7);
        for (l = !1, c = r.times(r), a = new e(n); ; ) {
          if (
            ((s = k(a.times(c), new e(t++ * t++), u, 1)),
            (a = i ? n.plus(s) : n.minus(s)),
            (n = k(s.times(c), new e(t++ * t++), u, 1)),
            void 0 !== (s = a.plus(n)).d[d])
          ) {
            for (o = d; s.d[o] === a.d[o] && o--; );
            if (-1 == o) break;
          }
          (o = a), (a = n), (n = s), (s = o);
        }
        return (l = !0), (s.d.length = d + 1), s;
      }
      function G(e, t) {
        for (var r = e; --t; ) r *= e;
        return r;
      }
      function H(e, t) {
        var r,
          n = t.s < 0,
          o = R(e, e.precision, 1),
          s = o.times(0.5);
        if ((t = t.abs()).lte(s)) return (i = n ? 4 : 1), t;
        if ((r = t.divToInt(o)).isZero()) i = n ? 3 : 2;
        else {
          if ((t = t.minus(r.times(o))).lte(s))
            return (i = D(r) ? (n ? 2 : 3) : n ? 4 : 1), t;
          i = D(r) ? (n ? 1 : 4) : n ? 3 : 2;
        }
        return t.minus(o).abs();
      }
      function K(e, t, r, i) {
        var s,
          a,
          c,
          l,
          u,
          d,
          h,
          f,
          p,
          m = e.constructor,
          g = void 0 !== r;
        if (
          (g
            ? (I(r, 1, 1e9), void 0 === i ? (i = m.rounding) : I(i, 0, 8))
            : ((r = m.precision), (i = m.rounding)),
          e.isFinite())
        ) {
          for (
            c = (h = M(e)).indexOf("."),
              g
                ? ((s = 2),
                  16 == t ? (r = 4 * r - 3) : 8 == t && (r = 3 * r - 2))
                : (s = t),
              c >= 0 &&
                ((h = h.replace(".", "")),
                ((p = new m(1)).e = h.length - c),
                (p.d = P(M(p), 10, s)),
                (p.e = p.d.length)),
              a = u = (f = P(h, 10, s)).length;
            0 == f[--u];

          )
            f.pop();
          if (f[0]) {
            if (
              (c < 0
                ? a--
                : (((e = new m(e)).d = f),
                  (e.e = a),
                  (f = (e = k(e, p, r, i, 0, s)).d),
                  (a = e.e),
                  (d = n)),
              (c = f[r]),
              (l = s / 2),
              (d = d || void 0 !== f[r + 1]),
              (d =
                i < 4
                  ? (void 0 !== c || d) && (0 === i || i === (e.s < 0 ? 3 : 2))
                  : c > l ||
                    (c === l &&
                      (4 === i ||
                        d ||
                        (6 === i && 1 & f[r - 1]) ||
                        i === (e.s < 0 ? 8 : 7)))),
              (f.length = r),
              d)
            )
              for (; ++f[--r] > s - 1; ) (f[r] = 0), r || (++a, f.unshift(1));
            for (u = f.length; !f[u - 1]; --u);
            for (c = 0, h = ""; c < u; c++) h += o.charAt(f[c]);
            if (g) {
              if (u > 1) {
                if (16 == t || 8 == t) {
                  for (c = 16 == t ? 4 : 3, --u; u % c; u++) h += "0";
                  for (u = (f = P(h, s, t)).length; !f[u - 1]; --u);
                  for (c = 1, h = "1."; c < u; c++) h += o.charAt(f[c]);
                } else h = h.charAt(0) + "." + h.slice(1);
              }
              h = h + (a < 0 ? "p" : "p+") + a;
            } else if (a < 0) {
              for (; ++a; ) h = "0" + h;
              h = "0." + h;
            } else if (++a > u) for (a -= u; a--; ) h += "0";
            else a < u && (h = h.slice(0, a) + "." + h.slice(a));
          } else h = g ? "0p+0" : "0";
          h = (16 == t ? "0x" : 2 == t ? "0b" : 8 == t ? "0o" : "") + h;
        } else h = Q(e);
        return e.s < 0 ? "-" + h : h;
      }
      function V(e, t) {
        if (e.length > t) return (e.length = t), !0;
      }
      function $(e) {
        return new this(e).abs();
      }
      function _(e) {
        return new this(e).acos();
      }
      function J(e) {
        return new this(e).acosh();
      }
      function Z(e, t) {
        return new this(e).plus(t);
      }
      function Y(e) {
        return new this(e).asin();
      }
      function X(e) {
        return new this(e).asinh();
      }
      function ee(e) {
        return new this(e).atan();
      }
      function et(e) {
        return new this(e).atanh();
      }
      function er(e, t) {
        (e = new this(e)), (t = new this(t));
        var r,
          n = this.precision,
          i = this.rounding,
          o = n + 4;
        return (
          e.s && t.s
            ? e.d || t.d
              ? !t.d || e.isZero()
                ? ((r = t.s < 0 ? R(this, n, i) : new this(0)).s = e.s)
                : !e.d || t.isZero()
                ? ((r = R(this, o, 1).times(0.5)).s = e.s)
                : t.s < 0
                ? ((this.precision = o),
                  (this.rounding = 1),
                  (r = this.atan(k(e, t, o, 1))),
                  (t = R(this, o, 1)),
                  (this.precision = n),
                  (this.rounding = i),
                  (r = e.s < 0 ? r.minus(t) : r.plus(t)))
                : (r = this.atan(k(e, t, o, 1)))
              : ((r = R(this, o, 1).times(t.s > 0 ? 0.25 : 0.75)).s = e.s)
            : (r = new this(NaN)),
          r
        );
      }
      function en(e) {
        return new this(e).cbrt();
      }
      function ei(e) {
        return S((e = new this(e)), e.e + 1, 2);
      }
      function eo(e, t, r) {
        return new this(e).clamp(t, r);
      }
      function es(e) {
        if (!e || "object" != typeof e) throw Error(u + "Object expected");
        var t,
          r,
          n,
          i = !0 === e.defaults,
          o = [
            "precision",
            1,
            1e9,
            "rounding",
            0,
            8,
            "toExpNeg",
            -9e15,
            0,
            "toExpPos",
            0,
            9e15,
            "maxE",
            0,
            9e15,
            "minE",
            -9e15,
            0,
            "modulo",
            0,
            9,
          ];
        for (t = 0; t < o.length; t += 3)
          if (((r = o[t]), i && (this[r] = c[r]), void 0 !== (n = e[r]))) {
            if (m(n) === n && n >= o[t + 1] && n <= o[t + 2]) this[r] = n;
            else throw Error(d + r + ": " + n);
          }
        if (((r = "crypto"), i && (this[r] = c[r]), void 0 !== (n = e[r]))) {
          if (!0 === n || !1 === n || 0 === n || 1 === n) {
            if (n) {
              if (
                "undefined" != typeof crypto &&
                crypto &&
                (crypto.getRandomValues || crypto.randomBytes)
              )
                this[r] = !0;
              else throw Error(f);
            } else this[r] = !1;
          } else throw Error(d + r + ": " + n);
        }
        return this;
      }
      function ea(e) {
        return new this(e).cos();
      }
      function ec(e) {
        return new this(e).cosh();
      }
      function el(e, t) {
        return new this(e).div(t);
      }
      function eu(e) {
        return new this(e).exp();
      }
      function ed(e) {
        return S((e = new this(e)), e.e + 1, 3);
      }
      function eh() {
        var e,
          t,
          r = new this(0);
        for (e = 0, l = !1; e < arguments.length; )
          if (((t = new this(arguments[e++])), t.d))
            r.d && (r = r.plus(t.times(t)));
          else {
            if (t.s) return (l = !0), new this(1 / 0);
            r = t;
          }
        return (l = !0), r.sqrt();
      }
      function ef(e) {
        return e instanceof eT || (e && e.toStringTag === p) || !1;
      }
      function ep(e) {
        return new this(e).ln();
      }
      function em(e, t) {
        return new this(e).log(t);
      }
      function eg(e) {
        return new this(e).log(2);
      }
      function ey(e) {
        return new this(e).log(10);
      }
      function eb() {
        return j(this, arguments, "lt");
      }
      function ew() {
        return j(this, arguments, "gt");
      }
      function ev(e, t) {
        return new this(e).mod(t);
      }
      function eA(e, t) {
        return new this(e).mul(t);
      }
      function ex(e, t) {
        return new this(e).pow(t);
      }
      function eC(e) {
        var t,
          r,
          n,
          i,
          o = 0,
          s = new this(1),
          a = [];
        if (
          (void 0 === e ? (e = this.precision) : I(e, 1, 1e9),
          (n = Math.ceil(e / 7)),
          this.crypto)
        ) {
          if (crypto.getRandomValues)
            for (t = crypto.getRandomValues(new Uint32Array(n)); o < n; )
              (i = t[o]) >= 429e7
                ? (t[o] = crypto.getRandomValues(new Uint32Array(1))[0])
                : (a[o++] = i % 1e7);
          else if (crypto.randomBytes) {
            for (t = crypto.randomBytes((n *= 4)); o < n; )
              (i =
                t[o] +
                (t[o + 1] << 8) +
                (t[o + 2] << 16) +
                ((127 & t[o + 3]) << 24)) >= 214e7
                ? crypto.randomBytes(4).copy(t, o)
                : (a.push(i % 1e7), (o += 4));
            o = n / 4;
          } else throw Error(f);
        } else for (; o < n; ) a[o++] = (1e7 * Math.random()) | 0;
        for (
          n = a[--o],
            e %= 7,
            n && e && ((i = g(10, 7 - e)), (a[o] = ((n / i) | 0) * i));
          0 === a[o];
          o--
        )
          a.pop();
        if (o < 0) (r = 0), (a = [0]);
        else {
          for (r = -1; 0 === a[0]; r -= 7) a.shift();
          for (n = 1, i = a[0]; i >= 10; i /= 10) n++;
          n < 7 && (r -= 7 - n);
        }
        return (s.e = r), (s.d = a), s;
      }
      function eE(e) {
        return S((e = new this(e)), e.e + 1, this.rounding);
      }
      function eI(e) {
        return (e = new this(e)).d ? (e.d[0] ? e.s : 0 * e.s) : e.s || NaN;
      }
      function eB(e) {
        return new this(e).sin();
      }
      function eP(e) {
        return new this(e).sinh();
      }
      function ek(e) {
        return new this(e).sqrt();
      }
      function eS(e, t) {
        return new this(e).sub(t);
      }
      function eM() {
        var e = 0,
          t = arguments,
          r = new this(t[0]);
        for (l = !1; r.s && ++e < t.length; ) r = r.plus(t[e]);
        return (l = !0), S(r, this.precision, this.rounding);
      }
      function eO(e) {
        return new this(e).tan();
      }
      function eN(e) {
        return new this(e).tanh();
      }
      function eR(e) {
        return S((e = new this(e)), e.e + 1, 1);
      }
      (C[Symbol.for("nodejs.util.inspect.custom")] = C.toString),
        (C[Symbol.toStringTag] = "Decimal");
      var eT = (C.constructor = (function e(t) {
        var r, n, i;
        function o(e) {
          var t, r, n;
          if (!(this instanceof o)) return new o(e);
          if (((this.constructor = o), ef(e))) {
            (this.s = e.s),
              l
                ? !e.d || e.e > o.maxE
                  ? ((this.e = NaN), (this.d = null))
                  : e.e < o.minE
                  ? ((this.e = 0), (this.d = [0]))
                  : ((this.e = e.e), (this.d = e.d.slice()))
                : ((this.e = e.e), (this.d = e.d ? e.d.slice() : e.d));
            return;
          }
          if ("number" == (n = typeof e)) {
            if (0 === e) {
              (this.s = 1 / e < 0 ? -1 : 1), (this.e = 0), (this.d = [0]);
              return;
            }
            if (
              (e < 0 ? ((e = -e), (this.s = -1)) : (this.s = 1),
              e === ~~e && e < 1e7)
            ) {
              for (t = 0, r = e; r >= 10; r /= 10) t++;
              l
                ? t > o.maxE
                  ? ((this.e = NaN), (this.d = null))
                  : t < o.minE
                  ? ((this.e = 0), (this.d = [0]))
                  : ((this.e = t), (this.d = [e]))
                : ((this.e = t), (this.d = [e]));
              return;
            }
            if (0 * e != 0) {
              e || (this.s = NaN), (this.e = NaN), (this.d = null);
              return;
            }
            return z(this, e.toString());
          }
          if ("string" !== n) throw Error(d + e);
          return (
            45 === (r = e.charCodeAt(0))
              ? ((e = e.slice(1)), (this.s = -1))
              : (43 === r && (e = e.slice(1)), (this.s = 1)),
            v.test(e)
              ? z(this, e)
              : (function (e, t) {
                  var r, n, i, o, s, a, c, u, h;
                  if (t.indexOf("_") > -1) {
                    if (((t = t.replace(/(\d)_(?=\d)/g, "$1")), v.test(t)))
                      return z(e, t);
                  } else if ("Infinity" === t || "NaN" === t)
                    return +t || (e.s = NaN), (e.e = NaN), (e.d = null), e;
                  if (b.test(t)) (r = 16), (t = t.toLowerCase());
                  else if (y.test(t)) r = 2;
                  else if (w.test(t)) r = 8;
                  else throw Error(d + t);
                  for (
                    (o = t.search(/p/i)) > 0
                      ? ((c = +t.slice(o + 1)), (t = t.substring(2, o)))
                      : (t = t.slice(2)),
                      s = (o = t.indexOf(".")) >= 0,
                      n = e.constructor,
                      s &&
                        ((o = (a = (t = t.replace(".", "")).length) - o),
                        (i = U(n, new n(r), o, 2 * o))),
                      o = h = (u = P(t, r, 1e7)).length - 1;
                    0 === u[o];
                    --o
                  )
                    u.pop();
                  return o < 0
                    ? new n(0 * e.s)
                    : ((e.e = O(u, h)),
                      (e.d = u),
                      (l = !1),
                      s && (e = k(e, i, 4 * a)),
                      c &&
                        (e = e.times(
                          54 > Math.abs(c) ? g(2, c) : eT.pow(2, c)
                        )),
                      (l = !0),
                      e);
                })(this, e)
          );
        }
        if (
          ((o.prototype = C),
          (o.ROUND_UP = 0),
          (o.ROUND_DOWN = 1),
          (o.ROUND_CEIL = 2),
          (o.ROUND_FLOOR = 3),
          (o.ROUND_HALF_UP = 4),
          (o.ROUND_HALF_DOWN = 5),
          (o.ROUND_HALF_EVEN = 6),
          (o.ROUND_HALF_CEIL = 7),
          (o.ROUND_HALF_FLOOR = 8),
          (o.EUCLID = 9),
          (o.config = o.set = es),
          (o.clone = e),
          (o.isDecimal = ef),
          (o.abs = $),
          (o.acos = _),
          (o.acosh = J),
          (o.add = Z),
          (o.asin = Y),
          (o.asinh = X),
          (o.atan = ee),
          (o.atanh = et),
          (o.atan2 = er),
          (o.cbrt = en),
          (o.ceil = ei),
          (o.clamp = eo),
          (o.cos = ea),
          (o.cosh = ec),
          (o.div = el),
          (o.exp = eu),
          (o.floor = ed),
          (o.hypot = eh),
          (o.ln = ep),
          (o.log = em),
          (o.log10 = ey),
          (o.log2 = eg),
          (o.max = eb),
          (o.min = ew),
          (o.mod = ev),
          (o.mul = eA),
          (o.pow = ex),
          (o.random = eC),
          (o.round = eE),
          (o.sign = eI),
          (o.sin = eB),
          (o.sinh = eP),
          (o.sqrt = ek),
          (o.sub = eS),
          (o.sum = eM),
          (o.tan = eO),
          (o.tanh = eN),
          (o.trunc = eR),
          void 0 === t && (t = {}),
          t && !0 !== t.defaults)
        )
          for (
            r = 0,
              i = [
                "precision",
                "rounding",
                "toExpNeg",
                "toExpPos",
                "maxE",
                "minE",
                "modulo",
                "crypto",
              ];
            r < i.length;

          )
            t.hasOwnProperty((n = i[r++])) || (t[n] = this[n]);
        return o.config(t), o;
      })(c));
      (s = new eT(s)), (a = new eT(a));
      let eF = eT;
    },
    12867: (e, t, r) => {
      "use strict";
      function n(e, t, r) {
        for (let n in t) {
          let i = t[n],
            o = r ? r[n] : null;
          o &&
            (function (e, t, r) {
              let n = t.split("|").map((e) => e.trim());
              for (let r = 0; r < n.length; r++)
                switch (t) {
                  case "any":
                    return;
                  case "bigint":
                  case "boolean":
                  case "number":
                  case "string":
                    if (typeof e === t) return;
                }
              let i = Error(`invalid value for type ${t}`);
              throw (
                ((i.code = "INVALID_ARGUMENT"),
                (i.argument = `value.${r}`),
                (i.value = e),
                i)
              );
            })(i, o, n),
            Object.defineProperty(e, n, {
              enumerable: !0,
              value: i,
              writable: !1,
            });
        }
      }
      function i(e) {
        if (null == e) return "null";
        if (Array.isArray(e)) return "[ " + e.map(i).join(", ") + " ]";
        if (e instanceof Uint8Array) {
          let t = "0123456789abcdef",
            r = "0x";
          for (let n = 0; n < e.length; n++)
            (r += t[e[n] >> 4]), (r += t[15 & e[n]]);
          return r;
        }
        if ("object" == typeof e && "function" == typeof e.toJSON)
          return i(e.toJSON());
        switch (typeof e) {
          case "boolean":
          case "symbol":
          case "number":
            return e.toString();
          case "bigint":
            return BigInt(e).toString();
          case "string":
            return JSON.stringify(e);
          case "object": {
            let t = Object.keys(e);
            return (
              t.sort(),
              "{ " + t.map((t) => `${i(t)}: ${i(e[t])}`).join(", ") + " }"
            );
          }
        }
        return "[ COULD NOT SERIALIZE ]";
      }
      function o(e, t, r, o) {
        if (!e)
          throw (function (e, t, r) {
            let o,
              s = e;
            {
              let n = [];
              if (r) {
                if ("message" in r || "code" in r || "name" in r)
                  throw Error(`value will overwrite populated values: ${i(r)}`);
                for (let e in r) {
                  if ("shortMessage" === e) continue;
                  let t = r[e];
                  n.push(e + "=" + i(t));
                }
              }
              n.push(`code=${t}`),
                n.push("version=6.13.4"),
                n.length && (e += " (" + n.join(", ") + ")");
            }
            switch (t) {
              case "INVALID_ARGUMENT":
                o = TypeError(e);
                break;
              case "NUMERIC_FAULT":
              case "BUFFER_OVERRUN":
                o = RangeError(e);
                break;
              default:
                o = Error(e);
            }
            return (
              n(o, { code: t }),
              r && Object.assign(o, r),
              null == o.shortMessage && n(o, { shortMessage: s }),
              o
            );
          })(t, r, o);
      }
      function s(e, t, r, n) {
        o(e, t, "INVALID_ARGUMENT", { argument: r, value: n });
      }
      r.d(t, { Js: () => B, g5: () => k, XS: () => P }),
        ["NFD", "NFC", "NFKD", "NFKC"].reduce((e, t) => {
          try {
            if ("test" !== "test".normalize(t)) throw Error("bad");
            if ("NFD" === t) {
              let e = String.fromCharCode(233).normalize("NFD"),
                t = String.fromCharCode(101, 769);
              if (e !== t) throw Error("broken");
            }
            e.push(t);
          } catch (e) {}
          return e;
        }, []);
      let a = BigInt(0),
        c = BigInt(1);
      function l(e, t) {
        let r = h(e, "value"),
          n = BigInt(p(t, "width"));
        return (o(r >> n === a, "overflow", "NUMERIC_FAULT", {
          operation: "fromTwos",
          fault: "overflow",
          value: e,
        }),
        r >> (n - c))
          ? -((~r & ((c << n) - c)) + c)
          : r;
      }
      function u(e, t) {
        return h(e, "value") & ((c << BigInt(p(t, "bits"))) - c);
      }
      function d(e, t) {
        switch (typeof e) {
          case "bigint":
            return e;
          case "number":
            return (
              s(Number.isInteger(e), "underflow", t || "value", e),
              s(
                e >= -0x1fffffffffffff && e <= 0x1fffffffffffff,
                "overflow",
                t || "value",
                e
              ),
              BigInt(e)
            );
          case "string":
            try {
              if ("" === e) throw Error("empty string");
              if ("-" === e[0] && "-" !== e[1]) return -BigInt(e.substring(1));
              return BigInt(e);
            } catch (r) {
              s(
                !1,
                `invalid BigNumberish string: ${r.message}`,
                t || "value",
                e
              );
            }
        }
        s(!1, "invalid BigNumberish value", t || "value", e);
      }
      function h(e, t) {
        let r = d(e, t);
        return (
          o(r >= a, "unsigned value cannot be negative", "NUMERIC_FAULT", {
            fault: "overflow",
            operation: "getUint",
            value: e,
          }),
          r
        );
      }
      let f = "0123456789abcdef";
      function p(e, t) {
        switch (typeof e) {
          case "bigint":
            return (
              s(
                e >= -0x1fffffffffffff && e <= 0x1fffffffffffff,
                "overflow",
                t || "value",
                e
              ),
              Number(e)
            );
          case "number":
            return (
              s(Number.isInteger(e), "underflow", t || "value", e),
              s(
                e >= -0x1fffffffffffff && e <= 0x1fffffffffffff,
                "overflow",
                t || "value",
                e
              ),
              e
            );
          case "string":
            try {
              if ("" === e) throw Error("empty string");
              return p(BigInt(e), t);
            } catch (r) {
              s(!1, `invalid numeric string: ${r.message}`, t || "value", e);
            }
        }
        s(!1, "invalid numeric value", t || "value", e);
      }
      let m = BigInt(-1),
        g = BigInt(0),
        y = BigInt(1),
        b = BigInt(5),
        w = {},
        v = "0000";
      for (; v.length < 80; ) v += v;
      function A(e) {
        let t = v;
        for (; t.length < e; ) t += t;
        return BigInt("1" + t.substring(0, e));
      }
      function x(e, t, r) {
        let n = BigInt(t.width);
        if (t.signed) {
          let t = y << (n - y);
          o(null == r || (e >= -t && e < t), "overflow", "NUMERIC_FAULT", {
            operation: r,
            fault: "overflow",
            value: e,
          }),
            (e = e > g ? l(u(e, n), n) : -l(u(-e, n), n));
        } else {
          let t = y << n;
          o(null == r || (e >= 0 && e < t), "overflow", "NUMERIC_FAULT", {
            operation: r,
            fault: "overflow",
            value: e,
          }),
            (e = ((e % t) + t) % t & (t - y));
        }
        return e;
      }
      function C(e) {
        "number" == typeof e && (e = `fixed128x${e}`);
        let t = !0,
          r = 128,
          n = 18;
        if ("string" == typeof e) {
          if ("fixed" === e);
          else if ("ufixed" === e) t = !1;
          else {
            let i = e.match(/^(u?)fixed([0-9]+)x([0-9]+)$/);
            s(i, "invalid fixed format", "format", e),
              (t = "u" !== i[1]),
              (r = parseInt(i[2])),
              (n = parseInt(i[3]));
          }
        } else if (e) {
          let i = e,
            o = (e, t, r) =>
              null == i[e]
                ? r
                : (s(
                    typeof i[e] === t,
                    "invalid fixed format (" + e + " not " + t + ")",
                    "format." + e,
                    i[e]
                  ),
                  i[e]);
          (t = o("signed", "boolean", t)),
            (r = o("width", "number", r)),
            (n = o("decimals", "number", n));
        }
        s(
          r % 8 == 0,
          "invalid FixedNumber width (not byte aligned)",
          "format.width",
          r
        ),
          s(
            n <= 80,
            "invalid FixedNumber decimals (too large)",
            "format.decimals",
            n
          );
        let i = (t ? "" : "u") + "fixed" + String(r) + "x" + String(n);
        return { signed: t, width: r, decimals: n, name: i };
      }
      class E {
        format;
        #Q;
        #z;
        #W;
        _value;
        constructor(e, t, r) {
          !(function (e, t, r) {
            if ((null == r && (r = ""), e !== t)) {
              let e = r,
                t = "new";
              r && ((e += "."), (t += " " + r)),
                o(
                  !1,
                  `private constructor; use ${e}from* methods`,
                  "UNSUPPORTED_OPERATION",
                  { operation: t }
                );
            }
          })(e, w, "FixedNumber"),
            (this.#z = t),
            (this.#Q = r);
          let i = (function (e, t) {
            let r = "";
            e < g && ((r = "-"), (e *= m));
            let n = e.toString();
            if (0 === t) return r + n;
            for (; n.length <= t; ) n = v + n;
            let i = n.length - t;
            for (
              n = n.substring(0, i) + "." + n.substring(i);
              "0" === n[0] && "." !== n[1];

            )
              n = n.substring(1);
            for (; "0" === n[n.length - 1] && "." !== n[n.length - 2]; )
              n = n.substring(0, n.length - 1);
            return r + n;
          })(t, r.decimals);
          n(this, { format: r.name, _value: i }), (this.#W = A(r.decimals));
        }
        get signed() {
          return this.#Q.signed;
        }
        get width() {
          return this.#Q.width;
        }
        get decimals() {
          return this.#Q.decimals;
        }
        get value() {
          return this.#z;
        }
        #G(e) {
          s(
            this.format === e.format,
            "incompatible format; use fixedNumber.toFormat",
            "other",
            e
          );
        }
        #H(e, t) {
          return new E(w, (e = x(e, this.#Q, t)), this.#Q);
        }
        #K(e, t) {
          return this.#G(e), this.#H(this.#z + e.#z, t);
        }
        addUnsafe(e) {
          return this.#K(e);
        }
        add(e) {
          return this.#K(e, "add");
        }
        #V(e, t) {
          return this.#G(e), this.#H(this.#z - e.#z, t);
        }
        subUnsafe(e) {
          return this.#V(e);
        }
        sub(e) {
          return this.#V(e, "sub");
        }
        #$(e, t) {
          return this.#G(e), this.#H((this.#z * e.#z) / this.#W, t);
        }
        mulUnsafe(e) {
          return this.#$(e);
        }
        mul(e) {
          return this.#$(e, "mul");
        }
        mulSignal(e) {
          this.#G(e);
          let t = this.#z * e.#z;
          return (
            o(
              t % this.#W === g,
              "precision lost during signalling mul",
              "NUMERIC_FAULT",
              { operation: "mulSignal", fault: "underflow", value: this }
            ),
            this.#H(t / this.#W, "mulSignal")
          );
        }
        #_(e, t) {
          return (
            o(e.#z !== g, "division by zero", "NUMERIC_FAULT", {
              operation: "div",
              fault: "divide-by-zero",
              value: this,
            }),
            this.#G(e),
            this.#H((this.#z * this.#W) / e.#z, t)
          );
        }
        divUnsafe(e) {
          return this.#_(e);
        }
        div(e) {
          return this.#_(e, "div");
        }
        divSignal(e) {
          o(e.#z !== g, "division by zero", "NUMERIC_FAULT", {
            operation: "div",
            fault: "divide-by-zero",
            value: this,
          }),
            this.#G(e);
          let t = this.#z * this.#W;
          return (
            o(
              t % e.#z === g,
              "precision lost during signalling div",
              "NUMERIC_FAULT",
              { operation: "divSignal", fault: "underflow", value: this }
            ),
            this.#H(t / e.#z, "divSignal")
          );
        }
        cmp(e) {
          let t = this.value,
            r = e.value,
            n = this.decimals - e.decimals;
          return (n > 0 ? (r *= A(n)) : n < 0 && (t *= A(-n)), t < r)
            ? -1
            : t > r
            ? 1
            : 0;
        }
        eq(e) {
          return 0 === this.cmp(e);
        }
        lt(e) {
          return 0 > this.cmp(e);
        }
        lte(e) {
          return 0 >= this.cmp(e);
        }
        gt(e) {
          return this.cmp(e) > 0;
        }
        gte(e) {
          return this.cmp(e) >= 0;
        }
        floor() {
          let e = this.#z;
          return (
            this.#z < g && (e -= this.#W - y),
            (e = (this.#z / this.#W) * this.#W),
            this.#H(e, "floor")
          );
        }
        ceiling() {
          let e = this.#z;
          return (
            this.#z > g && (e += this.#W - y),
            (e = (this.#z / this.#W) * this.#W),
            this.#H(e, "ceiling")
          );
        }
        round(e) {
          if ((null == e && (e = 0), e >= this.decimals)) return this;
          let t = this.decimals - e,
            r = b * A(t - 1),
            n = this.value + r,
            i = A(t);
          return x((n = (n / i) * i), this.#Q, "round"), new E(w, n, this.#Q);
        }
        isZero() {
          return this.#z === g;
        }
        isNegative() {
          return this.#z < g;
        }
        toString() {
          return this._value;
        }
        toUnsafeFloat() {
          return parseFloat(this.toString());
        }
        toFormat(e) {
          return E.fromString(this.toString(), e);
        }
        static fromValue(e, t, r) {
          let n = null == t ? 0 : p(t),
            i = C(r),
            s = d(e, "value"),
            a = n - i.decimals;
          if (a > 0) {
            let t = A(a);
            o(
              s % t === g,
              "value loses precision for format",
              "NUMERIC_FAULT",
              { operation: "fromValue", fault: "underflow", value: e }
            ),
              (s /= t);
          } else a < 0 && (s *= A(-a));
          return x(s, i, "fromValue"), new E(w, s, i);
        }
        static fromString(e, t) {
          let r = e.match(/^(-?)([0-9]*)\.?([0-9]*)$/);
          s(
            r && r[2].length + r[3].length > 0,
            "invalid FixedNumber string value",
            "value",
            e
          );
          let n = C(t),
            i = r[2] || "0",
            a = r[3] || "";
          for (; a.length < n.decimals; ) a += v;
          o(
            a.substring(n.decimals).match(/^0*$/),
            "too many decimals for format",
            "NUMERIC_FAULT",
            { operation: "fromString", fault: "underflow", value: e }
          ),
            (a = a.substring(0, n.decimals));
          let c = BigInt(r[1] + i + a);
          return x(c, n, "fromString"), new E(w, c, n);
        }
        static fromBytes(e, t) {
          let r = (function (e) {
              if (e instanceof Uint8Array) {
                let t = "0x0";
                for (let r of e) (t += f[r >> 4]), (t += f[15 & r]);
                return BigInt(t);
              }
              return d(e);
            })(
              (function (e, t, r) {
                if (e instanceof Uint8Array) return r ? new Uint8Array(e) : e;
                if (
                  "string" == typeof e &&
                  e.match(/^0x(?:[0-9a-f][0-9a-f])*$/i)
                ) {
                  let t = new Uint8Array((e.length - 2) / 2),
                    r = 2;
                  for (let n = 0; n < t.length; n++)
                    (t[n] = parseInt(e.substring(r, r + 2), 16)), (r += 2);
                  return t;
                }
                s(!1, "invalid BytesLike value", t || "value", e);
              })(e, "value", !1)
            ),
            n = C(t);
          return (
            n.signed && (r = l(r, n.width)),
            x(r, n, "fromBytes"),
            new E(w, r, n)
          );
        }
      }
      let I = ["wei", "kwei", "mwei", "gwei", "szabo", "finney", "ether"];
      function B(e, t) {
        let r = 18;
        if ("string" == typeof t) {
          let e = I.indexOf(t);
          s(e >= 0, "invalid unit", "unit", t), (r = 3 * e);
        } else null != t && (r = p(t, "unit"));
        return E.fromValue(e, r, { decimals: r, width: 512 }).toString();
      }
      function P(e, t) {
        s("string" == typeof e, "value must be a string", "value", e);
        let r = 18;
        if ("string" == typeof t) {
          let e = I.indexOf(t);
          s(e >= 0, "invalid unit", "unit", t), (r = 3 * e);
        } else null != t && (r = p(t, "unit"));
        return E.fromString(e, { decimals: r, width: 512 }).value;
      }
      function k(e) {
        return P(e, 18);
      }
    },
    29761: (e, t, r) => {
      "use strict";
      r.d(t, { b: () => n });
      var n = r(25778);
    },
    83391: (e, t, r) => {
      "use strict";
      r.d(t, { Kq: () => R, d4: () => h, wA: () => U });
      var n = r(12115),
        i = r(31356),
        o = Symbol.for("react-redux-context"),
        s = "undefined" != typeof globalThis ? globalThis : {},
        a = (function () {
          if (!n.createContext) return {};
          let e = s[o] ?? (s[o] = new Map()),
            t = e.get(n.createContext);
          return (
            t || ((t = n.createContext(null)), e.set(n.createContext, t)), t
          );
        })();
      function c(e = a) {
        return function () {
          return n.useContext(e);
        };
      }
      var l = c(),
        u = () => {
          throw Error("uSES not initialized!");
        },
        d = (e, t) => e === t,
        h = (function (e = a) {
          let t = e === a ? l : c(e),
            r = (e, r = {}) => {
              let { equalityFn: i = d, devModeChecks: o = {} } =
                  "function" == typeof r ? { equalityFn: r } : r,
                {
                  store: s,
                  subscription: a,
                  getServerState: c,
                  stabilityCheck: l,
                  identityFunctionCheck: h,
                } = t();
              n.useRef(!0);
              let f = n.useCallback({ [e.name]: (t) => e(t) }[e.name], [
                  e,
                  l,
                  o.stabilityCheck,
                ]),
                p = u(a.addNestedSub, s.getState, c || s.getState, f, i);
              return n.useDebugValue(p), p;
            };
          return Object.assign(r, { withTypes: () => r }), r;
        })(),
        f = Symbol.for("react.element"),
        p = Symbol.for("react.portal"),
        m = Symbol.for("react.fragment"),
        g = Symbol.for("react.strict_mode"),
        y = Symbol.for("react.profiler"),
        b = Symbol.for("react.provider"),
        w = Symbol.for("react.context"),
        v = Symbol.for("react.server_context"),
        A = Symbol.for("react.forward_ref"),
        x = Symbol.for("react.suspense"),
        C = Symbol.for("react.suspense_list"),
        E = Symbol.for("react.memo"),
        I = Symbol.for("react.lazy");
      Symbol.for("react.offscreen"), Symbol.for("react.client.reference");
      var B = { notify() {}, get: () => [] },
        P = !!(
          "undefined" != typeof window &&
          void 0 !== window.document &&
          void 0 !== window.document.createElement
        ),
        k =
          "undefined" != typeof navigator &&
          "ReactNative" === navigator.product,
        S = P || k ? n.useLayoutEffect : n.useEffect,
        M = {
          childContextTypes: !0,
          contextType: !0,
          contextTypes: !0,
          defaultProps: !0,
          displayName: !0,
          getDefaultProps: !0,
          getDerivedStateFromError: !0,
          getDerivedStateFromProps: !0,
          mixins: !0,
          propTypes: !0,
          type: !0,
        },
        O = {
          $$typeof: !0,
          compare: !0,
          defaultProps: !0,
          displayName: !0,
          propTypes: !0,
          type: !0,
        },
        N = {
          [A]: {
            $$typeof: !0,
            render: !0,
            defaultProps: !0,
            displayName: !0,
            propTypes: !0,
          },
          [E]: O,
        };
      Object.getOwnPropertyNames,
        Object.getOwnPropertySymbols,
        Object.getOwnPropertyDescriptor,
        Object.getPrototypeOf,
        Object.prototype;
      var R = function ({
        store: e,
        context: t,
        children: r,
        serverState: i,
        stabilityCheck: o = "once",
        identityFunctionCheck: s = "once",
      }) {
        let c = n.useMemo(() => {
            let t = (function (e, t) {
              let r;
              let n = B,
                i = 0,
                o = !1;
              function s() {
                l.onStateChange && l.onStateChange();
              }
              function a() {
                if ((i++, !r)) {
                  let t, i;
                  (r = e.subscribe(s)),
                    (t = null),
                    (i = null),
                    (n = {
                      clear() {
                        (t = null), (i = null);
                      },
                      notify() {
                        (() => {
                          let e = t;
                          for (; e; ) e.callback(), (e = e.next);
                        })();
                      },
                      get() {
                        let e = [],
                          r = t;
                        for (; r; ) e.push(r), (r = r.next);
                        return e;
                      },
                      subscribe(e) {
                        let r = !0,
                          n = (i = { callback: e, next: null, prev: i });
                        return (
                          n.prev ? (n.prev.next = n) : (t = n),
                          function () {
                            r &&
                              null !== t &&
                              ((r = !1),
                              n.next ? (n.next.prev = n.prev) : (i = n.prev),
                              n.prev ? (n.prev.next = n.next) : (t = n.next));
                          }
                        );
                      },
                    });
                }
              }
              function c() {
                i--, r && 0 === i && (r(), (r = void 0), n.clear(), (n = B));
              }
              let l = {
                addNestedSub: function (e) {
                  a();
                  let t = n.subscribe(e),
                    r = !1;
                  return () => {
                    r || ((r = !0), t(), c());
                  };
                },
                notifyNestedSubs: function () {
                  n.notify();
                },
                handleChangeWrapper: s,
                isSubscribed: function () {
                  return o;
                },
                trySubscribe: function () {
                  o || ((o = !0), a());
                },
                tryUnsubscribe: function () {
                  o && ((o = !1), c());
                },
                getListeners: () => n,
              };
              return l;
            })(e);
            return {
              store: e,
              subscription: t,
              getServerState: i ? () => i : void 0,
              stabilityCheck: o,
              identityFunctionCheck: s,
            };
          }, [e, i, o, s]),
          l = n.useMemo(() => e.getState(), [e]);
        return (
          S(() => {
            let { subscription: t } = c;
            return (
              (t.onStateChange = t.notifyNestedSubs),
              t.trySubscribe(),
              l !== e.getState() && t.notifyNestedSubs(),
              () => {
                t.tryUnsubscribe(), (t.onStateChange = void 0);
              }
            );
          }, [c, l]),
          n.createElement((t || a).Provider, { value: c }, r)
        );
      };
      function T(e = a) {
        let t = e === a ? l : c(e),
          r = () => {
            let { store: e } = t();
            return e;
          };
        return Object.assign(r, { withTypes: () => r }), r;
      }
      var F = T(),
        U = (function (e = a) {
          let t = e === a ? F : T(e),
            r = () => t().dispatch;
          return Object.assign(r, { withTypes: () => r }), r;
        })();
      (u = i.useSyncExternalStoreWithSelector), n.useSyncExternalStore;
    },
    6476: (e, t, r) => {
      "use strict";
      r.r(t),
        r.d(t, {
          __addDisposableResource: () => T,
          __assign: () => o,
          __asyncDelegator: () => I,
          __asyncGenerator: () => E,
          __asyncValues: () => B,
          __await: () => C,
          __awaiter: () => p,
          __classPrivateFieldGet: () => O,
          __classPrivateFieldIn: () => R,
          __classPrivateFieldSet: () => N,
          __createBinding: () => g,
          __decorate: () => a,
          __disposeResources: () => U,
          __esDecorate: () => l,
          __exportStar: () => y,
          __extends: () => i,
          __generator: () => m,
          __importDefault: () => M,
          __importStar: () => S,
          __makeTemplateObject: () => P,
          __metadata: () => f,
          __param: () => c,
          __propKey: () => d,
          __read: () => w,
          __rest: () => s,
          __runInitializers: () => u,
          __setFunctionName: () => h,
          __spread: () => v,
          __spreadArray: () => x,
          __spreadArrays: () => A,
          __values: () => b,
          default: () => D,
        });
      var n = function (e, t) {
        return (n =
          Object.setPrototypeOf ||
          ({ __proto__: [] } instanceof Array &&
            function (e, t) {
              e.__proto__ = t;
            }) ||
          function (e, t) {
            for (var r in t)
              Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
          })(e, t);
      };
      function i(e, t) {
        if ("function" != typeof t && null !== t)
          throw TypeError(
            "Class extends value " + String(t) + " is not a constructor or null"
          );
        function r() {
          this.constructor = e;
        }
        n(e, t),
          (e.prototype =
            null === t
              ? Object.create(t)
              : ((r.prototype = t.prototype), new r()));
      }
      var o = function () {
        return (o =
          Object.assign ||
          function (e) {
            for (var t, r = 1, n = arguments.length; r < n; r++)
              for (var i in (t = arguments[r]))
                Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
            return e;
          }).apply(this, arguments);
      };
      function s(e, t) {
        var r = {};
        for (var n in e)
          Object.prototype.hasOwnProperty.call(e, n) &&
            0 > t.indexOf(n) &&
            (r[n] = e[n]);
        if (null != e && "function" == typeof Object.getOwnPropertySymbols)
          for (
            var i = 0, n = Object.getOwnPropertySymbols(e);
            i < n.length;
            i++
          )
            0 > t.indexOf(n[i]) &&
              Object.prototype.propertyIsEnumerable.call(e, n[i]) &&
              (r[n[i]] = e[n[i]]);
        return r;
      }
      function a(e, t, r, n) {
        var i,
          o = arguments.length,
          s =
            o < 3
              ? t
              : null === n
              ? (n = Object.getOwnPropertyDescriptor(t, r))
              : n;
        if ("object" == typeof Reflect && "function" == typeof Reflect.decorate)
          s = Reflect.decorate(e, t, r, n);
        else
          for (var a = e.length - 1; a >= 0; a--)
            (i = e[a]) &&
              (s = (o < 3 ? i(s) : o > 3 ? i(t, r, s) : i(t, r)) || s);
        return o > 3 && s && Object.defineProperty(t, r, s), s;
      }
      function c(e, t) {
        return function (r, n) {
          t(r, n, e);
        };
      }
      function l(e, t, r, n, i, o) {
        function s(e) {
          if (void 0 !== e && "function" != typeof e)
            throw TypeError("Function expected");
          return e;
        }
        for (
          var a,
            c = n.kind,
            l = "getter" === c ? "get" : "setter" === c ? "set" : "value",
            u = !t && e ? (n.static ? e : e.prototype) : null,
            d = t || (u ? Object.getOwnPropertyDescriptor(u, n.name) : {}),
            h = !1,
            f = r.length - 1;
          f >= 0;
          f--
        ) {
          var p = {};
          for (var m in n) p[m] = "access" === m ? {} : n[m];
          for (var m in n.access) p.access[m] = n.access[m];
          p.addInitializer = function (e) {
            if (h)
              throw TypeError(
                "Cannot add initializers after decoration has completed"
              );
            o.push(s(e || null));
          };
          var g = (0, r[f])(
            "accessor" === c ? { get: d.get, set: d.set } : d[l],
            p
          );
          if ("accessor" === c) {
            if (void 0 === g) continue;
            if (null === g || "object" != typeof g)
              throw TypeError("Object expected");
            (a = s(g.get)) && (d.get = a),
              (a = s(g.set)) && (d.set = a),
              (a = s(g.init)) && i.unshift(a);
          } else (a = s(g)) && ("field" === c ? i.unshift(a) : (d[l] = a));
        }
        u && Object.defineProperty(u, n.name, d), (h = !0);
      }
      function u(e, t, r) {
        for (var n = arguments.length > 2, i = 0; i < t.length; i++)
          r = n ? t[i].call(e, r) : t[i].call(e);
        return n ? r : void 0;
      }
      function d(e) {
        return "symbol" == typeof e ? e : "".concat(e);
      }
      function h(e, t, r) {
        return (
          "symbol" == typeof t &&
            (t = t.description ? "[".concat(t.description, "]") : ""),
          Object.defineProperty(e, "name", {
            configurable: !0,
            value: r ? "".concat(r, " ", t) : t,
          })
        );
      }
      function f(e, t) {
        if ("object" == typeof Reflect && "function" == typeof Reflect.metadata)
          return Reflect.metadata(e, t);
      }
      function p(e, t, r, n) {
        return new (r || (r = Promise))(function (i, o) {
          function s(e) {
            try {
              c(n.next(e));
            } catch (e) {
              o(e);
            }
          }
          function a(e) {
            try {
              c(n.throw(e));
            } catch (e) {
              o(e);
            }
          }
          function c(e) {
            var t;
            e.done
              ? i(e.value)
              : ((t = e.value) instanceof r
                  ? t
                  : new r(function (e) {
                      e(t);
                    })
                ).then(s, a);
          }
          c((n = n.apply(e, t || [])).next());
        });
      }
      function m(e, t) {
        var r,
          n,
          i,
          o = {
            label: 0,
            sent: function () {
              if (1 & i[0]) throw i[1];
              return i[1];
            },
            trys: [],
            ops: [],
          },
          s = Object.create(
            ("function" == typeof Iterator ? Iterator : Object).prototype
          );
        return (
          (s.next = a(0)),
          (s.throw = a(1)),
          (s.return = a(2)),
          "function" == typeof Symbol &&
            (s[Symbol.iterator] = function () {
              return this;
            }),
          s
        );
        function a(a) {
          return function (c) {
            return (function (a) {
              if (r) throw TypeError("Generator is already executing.");
              for (; s && ((s = 0), a[0] && (o = 0)), o; )
                try {
                  if (
                    ((r = 1),
                    n &&
                      (i =
                        2 & a[0]
                          ? n.return
                          : a[0]
                          ? n.throw || ((i = n.return) && i.call(n), 0)
                          : n.next) &&
                      !(i = i.call(n, a[1])).done)
                  )
                    return i;
                  switch (((n = 0), i && (a = [2 & a[0], i.value]), a[0])) {
                    case 0:
                    case 1:
                      i = a;
                      break;
                    case 4:
                      return o.label++, { value: a[1], done: !1 };
                    case 5:
                      o.label++, (n = a[1]), (a = [0]);
                      continue;
                    case 7:
                      (a = o.ops.pop()), o.trys.pop();
                      continue;
                    default:
                      if (
                        !(i = (i = o.trys).length > 0 && i[i.length - 1]) &&
                        (6 === a[0] || 2 === a[0])
                      ) {
                        o = 0;
                        continue;
                      }
                      if (3 === a[0] && (!i || (a[1] > i[0] && a[1] < i[3]))) {
                        o.label = a[1];
                        break;
                      }
                      if (6 === a[0] && o.label < i[1]) {
                        (o.label = i[1]), (i = a);
                        break;
                      }
                      if (i && o.label < i[2]) {
                        (o.label = i[2]), o.ops.push(a);
                        break;
                      }
                      i[2] && o.ops.pop(), o.trys.pop();
                      continue;
                  }
                  a = t.call(e, o);
                } catch (e) {
                  (a = [6, e]), (n = 0);
                } finally {
                  r = i = 0;
                }
              if (5 & a[0]) throw a[1];
              return { value: a[0] ? a[1] : void 0, done: !0 };
            })([a, c]);
          };
        }
      }
      var g = Object.create
        ? function (e, t, r, n) {
            void 0 === n && (n = r);
            var i = Object.getOwnPropertyDescriptor(t, r);
            (!i ||
              ("get" in i ? !t.__esModule : i.writable || i.configurable)) &&
              (i = {
                enumerable: !0,
                get: function () {
                  return t[r];
                },
              }),
              Object.defineProperty(e, n, i);
          }
        : function (e, t, r, n) {
            void 0 === n && (n = r), (e[n] = t[r]);
          };
      function y(e, t) {
        for (var r in e)
          "default" === r ||
            Object.prototype.hasOwnProperty.call(t, r) ||
            g(t, e, r);
      }
      function b(e) {
        var t = "function" == typeof Symbol && Symbol.iterator,
          r = t && e[t],
          n = 0;
        if (r) return r.call(e);
        if (e && "number" == typeof e.length)
          return {
            next: function () {
              return (
                e && n >= e.length && (e = void 0),
                { value: e && e[n++], done: !e }
              );
            },
          };
        throw TypeError(
          t ? "Object is not iterable." : "Symbol.iterator is not defined."
        );
      }
      function w(e, t) {
        var r = "function" == typeof Symbol && e[Symbol.iterator];
        if (!r) return e;
        var n,
          i,
          o = r.call(e),
          s = [];
        try {
          for (; (void 0 === t || t-- > 0) && !(n = o.next()).done; )
            s.push(n.value);
        } catch (e) {
          i = { error: e };
        } finally {
          try {
            n && !n.done && (r = o.return) && r.call(o);
          } finally {
            if (i) throw i.error;
          }
        }
        return s;
      }
      function v() {
        for (var e = [], t = 0; t < arguments.length; t++)
          e = e.concat(w(arguments[t]));
        return e;
      }
      function A() {
        for (var e = 0, t = 0, r = arguments.length; t < r; t++)
          e += arguments[t].length;
        for (var n = Array(e), i = 0, t = 0; t < r; t++)
          for (var o = arguments[t], s = 0, a = o.length; s < a; s++, i++)
            n[i] = o[s];
        return n;
      }
      function x(e, t, r) {
        if (r || 2 == arguments.length)
          for (var n, i = 0, o = t.length; i < o; i++)
            (!n && i in t) ||
              (n || (n = Array.prototype.slice.call(t, 0, i)), (n[i] = t[i]));
        return e.concat(n || Array.prototype.slice.call(t));
      }
      function C(e) {
        return this instanceof C ? ((this.v = e), this) : new C(e);
      }
      function E(e, t, r) {
        if (!Symbol.asyncIterator)
          throw TypeError("Symbol.asyncIterator is not defined.");
        var n,
          i = r.apply(e, t || []),
          o = [];
        return (
          (n = Object.create(
            ("function" == typeof AsyncIterator ? AsyncIterator : Object)
              .prototype
          )),
          s("next"),
          s("throw"),
          s("return", function (e) {
            return function (t) {
              return Promise.resolve(t).then(e, l);
            };
          }),
          (n[Symbol.asyncIterator] = function () {
            return this;
          }),
          n
        );
        function s(e, t) {
          i[e] &&
            ((n[e] = function (t) {
              return new Promise(function (r, n) {
                o.push([e, t, r, n]) > 1 || a(e, t);
              });
            }),
            t && (n[e] = t(n[e])));
        }
        function a(e, t) {
          try {
            var r;
            (r = i[e](t)).value instanceof C
              ? Promise.resolve(r.value.v).then(c, l)
              : u(o[0][2], r);
          } catch (e) {
            u(o[0][3], e);
          }
        }
        function c(e) {
          a("next", e);
        }
        function l(e) {
          a("throw", e);
        }
        function u(e, t) {
          e(t), o.shift(), o.length && a(o[0][0], o[0][1]);
        }
      }
      function I(e) {
        var t, r;
        return (
          (t = {}),
          n("next"),
          n("throw", function (e) {
            throw e;
          }),
          n("return"),
          (t[Symbol.iterator] = function () {
            return this;
          }),
          t
        );
        function n(n, i) {
          t[n] = e[n]
            ? function (t) {
                return (r = !r)
                  ? { value: C(e[n](t)), done: !1 }
                  : i
                  ? i(t)
                  : t;
              }
            : i;
        }
      }
      function B(e) {
        if (!Symbol.asyncIterator)
          throw TypeError("Symbol.asyncIterator is not defined.");
        var t,
          r = e[Symbol.asyncIterator];
        return r
          ? r.call(e)
          : ((e = b(e)),
            (t = {}),
            n("next"),
            n("throw"),
            n("return"),
            (t[Symbol.asyncIterator] = function () {
              return this;
            }),
            t);
        function n(r) {
          t[r] =
            e[r] &&
            function (t) {
              return new Promise(function (n, i) {
                !(function (e, t, r, n) {
                  Promise.resolve(n).then(function (t) {
                    e({ value: t, done: r });
                  }, t);
                })(n, i, (t = e[r](t)).done, t.value);
              });
            };
        }
      }
      function P(e, t) {
        return (
          Object.defineProperty
            ? Object.defineProperty(e, "raw", { value: t })
            : (e.raw = t),
          e
        );
      }
      var k = Object.create
        ? function (e, t) {
            Object.defineProperty(e, "default", { enumerable: !0, value: t });
          }
        : function (e, t) {
            e.default = t;
          };
      function S(e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (null != e)
          for (var r in e)
            "default" !== r &&
              Object.prototype.hasOwnProperty.call(e, r) &&
              g(t, e, r);
        return k(t, e), t;
      }
      function M(e) {
        return e && e.__esModule ? e : { default: e };
      }
      function O(e, t, r, n) {
        if ("a" === r && !n)
          throw TypeError("Private accessor was defined without a getter");
        if ("function" == typeof t ? e !== t || !n : !t.has(e))
          throw TypeError(
            "Cannot read private member from an object whose class did not declare it"
          );
        return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
      }
      function N(e, t, r, n, i) {
        if ("m" === n) throw TypeError("Private method is not writable");
        if ("a" === n && !i)
          throw TypeError("Private accessor was defined without a setter");
        if ("function" == typeof t ? e !== t || !i : !t.has(e))
          throw TypeError(
            "Cannot write private member to an object whose class did not declare it"
          );
        return "a" === n ? i.call(e, r) : i ? (i.value = r) : t.set(e, r), r;
      }
      function R(e, t) {
        if (null === t || ("object" != typeof t && "function" != typeof t))
          throw TypeError("Cannot use 'in' operator on non-object");
        return "function" == typeof e ? t === e : e.has(t);
      }
      function T(e, t, r) {
        if (null != t) {
          var n, i;
          if ("object" != typeof t && "function" != typeof t)
            throw TypeError("Object expected.");
          if (r) {
            if (!Symbol.asyncDispose)
              throw TypeError("Symbol.asyncDispose is not defined.");
            n = t[Symbol.asyncDispose];
          }
          if (void 0 === n) {
            if (!Symbol.dispose)
              throw TypeError("Symbol.dispose is not defined.");
            (n = t[Symbol.dispose]), r && (i = n);
          }
          if ("function" != typeof n) throw TypeError("Object not disposable.");
          i &&
            (n = function () {
              try {
                i.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }),
            e.stack.push({ value: t, dispose: n, async: r });
        } else r && e.stack.push({ async: !0 });
        return t;
      }
      var F =
        "function" == typeof SuppressedError
          ? SuppressedError
          : function (e, t, r) {
              var n = Error(r);
              return (
                (n.name = "SuppressedError"),
                (n.error = e),
                (n.suppressed = t),
                n
              );
            };
      function U(e) {
        function t(t) {
          (e.error = e.hasError
            ? new F(t, e.error, "An error was suppressed during disposal.")
            : t),
            (e.hasError = !0);
        }
        var r,
          n = 0;
        return (function i() {
          for (; (r = e.stack.pop()); )
            try {
              if (!r.async && 1 === n)
                return (n = 0), e.stack.push(r), Promise.resolve().then(i);
              if (r.dispose) {
                var o = r.dispose.call(r.value);
                if (r.async)
                  return (
                    (n |= 2),
                    Promise.resolve(o).then(i, function (e) {
                      return t(e), i();
                    })
                  );
              } else n |= 1;
            } catch (e) {
              t(e);
            }
          if (1 === n)
            return e.hasError ? Promise.reject(e.error) : Promise.resolve();
          if (e.hasError) throw e.error;
        })();
      }
      let D = {
        __extends: i,
        __assign: o,
        __rest: s,
        __decorate: a,
        __param: c,
        __metadata: f,
        __awaiter: p,
        __generator: m,
        __createBinding: g,
        __exportStar: y,
        __values: b,
        __read: w,
        __spread: v,
        __spreadArrays: A,
        __spreadArray: x,
        __await: C,
        __asyncGenerator: E,
        __asyncDelegator: I,
        __asyncValues: B,
        __makeTemplateObject: P,
        __importStar: S,
        __importDefault: M,
        __classPrivateFieldGet: O,
        __classPrivateFieldSet: N,
        __classPrivateFieldIn: R,
        __addDisposableResource: T,
        __disposeResources: U,
      };
    },
    98722: (e, t, r) => {
      "use strict";
      function n(e) {
        return "string" == typeof e ? { address: e, type: "json-rpc" } : e;
      }
      r.d(t, { J: () => n });
    },
    16816: (e, t, r) => {
      "use strict";
      r.d(t, { i: () => E });
      var n = r(88215),
        i = r(80477);
      class o extends i.C {
        constructor({ data: e }) {
          super(
            "Unable to extract image from metadata. The metadata may be malformed or invalid.",
            {
              metaMessages: [
                "- Metadata must be a JSON object with at least an `image`, `image_url` or `image_data` property.",
                "",
                `Provided data: ${JSON.stringify(e)}`,
              ],
              name: "EnsAvatarInvalidMetadataError",
            }
          );
        }
      }
      class s extends i.C {
        constructor({ reason: e }) {
          super(`ENS NFT avatar URI is invalid. ${e}`, {
            name: "EnsAvatarInvalidNftUriError",
          });
        }
      }
      class a extends i.C {
        constructor({ uri: e }) {
          super(
            `Unable to resolve ENS avatar URI "${e}". The URI may be malformed, invalid, or does not respond with a valid image.`,
            { name: "EnsAvatarUriResolutionError" }
          );
        }
      }
      class c extends i.C {
        constructor({ namespace: e }) {
          super(
            `ENS NFT avatar namespace "${e}" is not supported. Must be "erc721" or "erc1155".`,
            { name: "EnsAvatarUnsupportedNamespaceError" }
          );
        }
      }
      let l =
          /(?<protocol>https?:\/\/[^\/]*|ipfs:\/|ipns:\/|ar:\/)?(?<root>\/)?(?<subpath>ipfs\/|ipns\/)?(?<target>[\w\-.]+)(?<subtarget>\/.*)?/,
        u =
          /^(Qm[1-9A-HJ-NP-Za-km-z]{44,}|b[A-Za-z2-7]{58,}|B[A-Z2-7]{58,}|z[1-9A-HJ-NP-Za-km-z]{48,}|F[0-9A-F]{50,})(\/(?<target>[\w\-.]+))?(?<subtarget>\/.*)?$/,
        d = /^data:([a-zA-Z\-/+]*);base64,([^"].*)/,
        h = /^data:([a-zA-Z\-/+]*)?(;[a-zA-Z0-9].*?)?(,)/;
      async function f(e) {
        try {
          let t = await fetch(e, { method: "HEAD" });
          if (200 === t.status) {
            let e = t.headers.get("content-type");
            return e?.startsWith("image/");
          }
          return !1;
        } catch (t) {
          if (
            ("object" == typeof t && void 0 !== t.response) ||
            !globalThis.hasOwnProperty("Image")
          )
            return !1;
          return new Promise((t) => {
            let r = new Image();
            (r.onload = () => {
              t(!0);
            }),
              (r.onerror = () => {
                t(!1);
              }),
              (r.src = e);
          });
        }
      }
      function p(e, t) {
        return e ? (e.endsWith("/") ? e.slice(0, -1) : e) : t;
      }
      function m({ uri: e, gatewayUrls: t }) {
        let r = d.test(e);
        if (r) return { uri: e, isOnChain: !0, isEncoded: r };
        let n = p(t?.ipfs, "https://ipfs.io"),
          i = p(t?.arweave, "https://arweave.net"),
          o = e.match(l),
          {
            protocol: s,
            subpath: c,
            target: f,
            subtarget: m = "",
          } = o?.groups || {},
          g = "ipns:/" === s || "ipns/" === c,
          y = "ipfs:/" === s || "ipfs/" === c || u.test(e);
        if (e.startsWith("http") && !g && !y) {
          let r = e;
          return (
            t?.arweave && (r = e.replace(/https:\/\/arweave.net/g, t?.arweave)),
            { uri: r, isOnChain: !1, isEncoded: !1 }
          );
        }
        if ((g || y) && f)
          return {
            uri: `${n}/${g ? "ipns" : "ipfs"}/${f}${m}`,
            isOnChain: !1,
            isEncoded: !1,
          };
        if ("ar:/" === s && f)
          return { uri: `${i}/${f}${m || ""}`, isOnChain: !1, isEncoded: !1 };
        let b = e.replace(h, "");
        if (
          (b.startsWith("<svg") && (b = `data:image/svg+xml;base64,${btoa(b)}`),
          b.startsWith("data:") || b.startsWith("{"))
        )
          return { uri: b, isOnChain: !0, isEncoded: !1 };
        throw new a({ uri: e });
      }
      function g(e) {
        if (
          "object" != typeof e ||
          (!("image" in e) && !("image_url" in e) && !("image_data" in e))
        )
          throw new o({ data: e });
        return e.image || e.image_url || e.image_data;
      }
      async function y({ gatewayUrls: e, uri: t }) {
        try {
          let r = await fetch(t).then((e) => e.json());
          return await b({ gatewayUrls: e, uri: g(r) });
        } catch {
          throw new a({ uri: t });
        }
      }
      async function b({ gatewayUrls: e, uri: t }) {
        let { uri: r, isOnChain: n } = m({ uri: t, gatewayUrls: e });
        if (n || (await f(r))) return r;
        throw new a({ uri: t });
      }
      async function w(e, { nft: t }) {
        if ("erc721" === t.namespace)
          return (0, n.J)(e, {
            address: t.contractAddress,
            abi: [
              {
                name: "tokenURI",
                type: "function",
                stateMutability: "view",
                inputs: [{ name: "tokenId", type: "uint256" }],
                outputs: [{ name: "", type: "string" }],
              },
            ],
            functionName: "tokenURI",
            args: [BigInt(t.tokenID)],
          });
        if ("erc1155" === t.namespace)
          return (0, n.J)(e, {
            address: t.contractAddress,
            abi: [
              {
                name: "uri",
                type: "function",
                stateMutability: "view",
                inputs: [{ name: "_id", type: "uint256" }],
                outputs: [{ name: "", type: "string" }],
              },
            ],
            functionName: "uri",
            args: [BigInt(t.tokenID)],
          });
        throw new c({ namespace: t.namespace });
      }
      async function v(e, { gatewayUrls: t, record: r }) {
        return /eip155:/i.test(r)
          ? A(e, { gatewayUrls: t, record: r })
          : b({ uri: r, gatewayUrls: t });
      }
      async function A(e, { gatewayUrls: t, record: r }) {
        let n = (function (e) {
            let t = e;
            t.startsWith("did:nft:") &&
              (t = t.replace("did:nft:", "").replace(/_/g, "/"));
            let [r, n, i] = t.split("/"),
              [o, a] = r.split(":"),
              [c, l] = n.split(":");
            if (!o || "eip155" !== o.toLowerCase())
              throw new s({ reason: "Only EIP-155 supported" });
            if (!a) throw new s({ reason: "Chain ID not found" });
            if (!l) throw new s({ reason: "Contract address not found" });
            if (!i) throw new s({ reason: "Token ID not found" });
            if (!c) throw new s({ reason: "ERC namespace not found" });
            return {
              chainID: Number.parseInt(a),
              namespace: c.toLowerCase(),
              contractAddress: l,
              tokenID: i,
            };
          })(r),
          {
            uri: i,
            isOnChain: o,
            isEncoded: a,
          } = m({ uri: await w(e, { nft: n }), gatewayUrls: t });
        if (
          o &&
          (i.includes("data:application/json;base64,") || i.startsWith("{"))
        )
          return b({
            uri: g(
              JSON.parse(
                a ? atob(i.replace("data:application/json;base64,", "")) : i
              )
            ),
            gatewayUrls: t,
          });
        let c = n.tokenID;
        return (
          "erc1155" === n.namespace &&
            (c = c.replace("0x", "").padStart(64, "0")),
          y({ gatewayUrls: t, uri: i.replace(/(?:0x)?{id}/, c) })
        );
      }
      var x = r(72447),
        C = r(53107);
      async function E(
        e,
        {
          blockNumber: t,
          blockTag: r,
          assetGatewayUrls: n,
          name: i,
          gatewayUrls: o,
          strict: s,
          universalResolverAddress: a,
        }
      ) {
        let c = await (0, x.T)(
          e,
          C.m,
          "getEnsText"
        )({
          blockNumber: t,
          blockTag: r,
          key: "avatar",
          name: i,
          universalResolverAddress: a,
          gatewayUrls: o,
          strict: s,
        });
        if (!c) return null;
        try {
          return await v(e, { record: c, gatewayUrls: n });
        } catch {
          return null;
        }
      }
    },
    99283: (e, t, r) => {
      "use strict";
      r.d(t, { s: () => u });
      var n = r(38472),
        i = r(40874),
        o = r(98979),
        s = r(7617),
        a = r(35055),
        c = r(72447),
        l = r(88215);
      async function u(
        e,
        {
          address: t,
          blockNumber: r,
          blockTag: u,
          gatewayUrls: d,
          strict: h,
          universalResolverAddress: f,
        }
      ) {
        let p = f;
        if (!p) {
          if (!e.chain)
            throw Error(
              "client chain not configured. universalResolverAddress is required."
            );
          p = (0, i.M)({
            blockNumber: r,
            chain: e.chain,
            contract: "ensUniversalResolver",
          });
        }
        let m = `${t.toLowerCase().substring(2)}.addr.reverse`;
        try {
          let i = {
              address: p,
              abi: n.oX,
              functionName: "reverse",
              args: [(0, o.nj)((0, a.F)(m))],
              blockNumber: r,
              blockTag: u,
            },
            s = (0, c.T)(e, l.J, "readContract"),
            [h, f] = d ? await s({ ...i, args: [...i.args, d] }) : await s(i);
          if (t.toLowerCase() !== f.toLowerCase()) return null;
          return h;
        } catch (e) {
          if (h) throw e;
          if ((0, s.J)(e, "reverse")) return null;
          throw e;
        }
      }
    },
    53107: (e, t, r) => {
      "use strict";
      r.d(t, { m: () => f });
      var n = r(38472),
        i = r(59719),
        o = r(74046),
        s = r(40874),
        a = r(98979),
        c = r(7617),
        l = r(30517),
        u = r(35055),
        d = r(72447),
        h = r(88215);
      async function f(
        e,
        {
          blockNumber: t,
          blockTag: r,
          name: f,
          key: p,
          gatewayUrls: m,
          strict: g,
          universalResolverAddress: y,
        }
      ) {
        let b = y;
        if (!b) {
          if (!e.chain)
            throw Error(
              "client chain not configured. universalResolverAddress is required."
            );
          b = (0, s.M)({
            blockNumber: t,
            chain: e.chain,
            contract: "ensUniversalResolver",
          });
        }
        try {
          let s = {
              address: b,
              abi: n.Ag,
              functionName: "resolve",
              args: [
                (0, a.nj)((0, u.F)(f)),
                (0, o.p)({
                  abi: n.SJ,
                  functionName: "text",
                  args: [(0, l.k)(f), p],
                }),
              ],
              blockNumber: t,
              blockTag: r,
            },
            c = (0, d.T)(e, h.J, "readContract"),
            g = m ? await c({ ...s, args: [...s.args, m] }) : await c(s);
          if ("0x" === g[0]) return null;
          let y = (0, i.e)({ abi: n.SJ, functionName: "text", data: g[0] });
          return "" === y ? null : y;
        } catch (e) {
          if (g) throw e;
          if ((0, c.J)(e, "resolve")) return null;
          throw e;
        }
      }
    },
    30742: (e, t, r) => {
      "use strict";
      r.d(t, { T: () => ee });
      var n = r(6463);
      let i = /^error (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/,
        o = /^event (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)$/,
        s =
          /^function (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*)\((?<parameters>.*?)\)(?: (?<scope>external|public{1}))?(?: (?<stateMutability>pure|view|nonpayable|payable{1}))?(?: returns\s?\((?<returns>.*?)\))?$/,
        a = /^struct (?<name>[a-zA-Z$_][a-zA-Z0-9$_]*) \{(?<properties>.*?)\}$/,
        c =
          /^constructor\((?<parameters>.*?)\)(?:\s(?<stateMutability>payable{1}))?$/,
        l = /^fallback\(\) external(?:\s(?<stateMutability>payable{1}))?$/,
        u = /^receive\(\) external payable$/,
        d = new Set(["indexed"]),
        h = new Set(["calldata", "memory", "storage"]);
      class f extends Error {
        constructor(e, t = {}) {
          let r =
              t.cause instanceof f
                ? t.cause.details
                : t.cause?.message
                ? t.cause.message
                : t.details,
            n = (t.cause instanceof f && t.cause.docsPath) || t.docsPath;
          super(
            [
              e || "An error occurred.",
              "",
              ...(t.metaMessages ? [...t.metaMessages, ""] : []),
              ...(n ? [`Docs: https://abitype.dev${n}`] : []),
              ...(r ? [`Details: ${r}`] : []),
              "Version: abitype@1.0.6",
            ].join("\n")
          ),
            Object.defineProperty(this, "details", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "docsPath", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "metaMessages", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "shortMessage", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "AbiTypeError",
            }),
            t.cause && (this.cause = t.cause),
            (this.details = r),
            (this.docsPath = n),
            (this.metaMessages = t.metaMessages),
            (this.shortMessage = e);
        }
      }
      class p extends f {
        constructor({ type: e }) {
          super("Unknown type.", {
            metaMessages: [
              `Type "${e}" is not a valid ABI type. Perhaps you forgot to include a struct signature?`,
            ],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "UnknownTypeError",
            });
        }
      }
      class m extends f {
        constructor({ type: e }) {
          super("Unknown type.", {
            metaMessages: [`Type "${e}" is not a valid ABI type.`],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "UnknownSolidityTypeError",
            });
        }
      }
      class g extends f {
        constructor({ param: e }) {
          super("Invalid ABI parameter.", { details: e }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidParameterError",
            });
        }
      }
      class y extends f {
        constructor({ param: e, name: t }) {
          super("Invalid ABI parameter.", {
            details: e,
            metaMessages: [
              `"${t}" is a protected Solidity keyword. More info: https://docs.soliditylang.org/en/latest/cheatsheet.html`,
            ],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "SolidityProtectedKeywordError",
            });
        }
      }
      class b extends f {
        constructor({ param: e, type: t, modifier: r }) {
          super("Invalid ABI parameter.", {
            details: e,
            metaMessages: [
              `Modifier "${r}" not allowed${t ? ` in "${t}" type` : ""}.`,
            ],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidModifierError",
            });
        }
      }
      class w extends f {
        constructor({ param: e, type: t, modifier: r }) {
          super("Invalid ABI parameter.", {
            details: e,
            metaMessages: [
              `Modifier "${r}" not allowed${t ? ` in "${t}" type` : ""}.`,
              `Data location can only be specified for array, struct, or mapping types, but "${r}" was given.`,
            ],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidFunctionModifierError",
            });
        }
      }
      class v extends f {
        constructor({ abiParameter: e }) {
          super("Invalid ABI parameter.", {
            details: JSON.stringify(e, null, 2),
            metaMessages: ["ABI parameter type is invalid."],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidAbiTypeParameterError",
            });
        }
      }
      class A extends f {
        constructor({ signature: e, type: t }) {
          super(`Invalid ${t} signature.`, { details: e }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidSignatureError",
            });
        }
      }
      class x extends f {
        constructor({ signature: e }) {
          super("Unknown signature.", { details: e }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "UnknownSignatureError",
            });
        }
      }
      class C extends f {
        constructor({ signature: e }) {
          super("Invalid struct signature.", {
            details: e,
            metaMessages: ["No properties exist."],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidStructSignatureError",
            });
        }
      }
      class E extends f {
        constructor({ type: e }) {
          super("Circular reference detected.", {
            metaMessages: [`Struct "${e}" is a circular reference.`],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "CircularReferenceError",
            });
        }
      }
      class I extends f {
        constructor({ current: e, depth: t }) {
          super("Unbalanced parentheses.", {
            metaMessages: [
              `"${e.trim()}" has too many ${
                t > 0 ? "opening" : "closing"
              } parentheses.`,
            ],
            details: `Depth "${t}"`,
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "InvalidParenthesisError",
            });
        }
      }
      let B = new Map([
          ["address", { type: "address" }],
          ["bool", { type: "bool" }],
          ["bytes", { type: "bytes" }],
          ["bytes32", { type: "bytes32" }],
          ["int", { type: "int256" }],
          ["int256", { type: "int256" }],
          ["string", { type: "string" }],
          ["uint", { type: "uint256" }],
          ["uint8", { type: "uint8" }],
          ["uint16", { type: "uint16" }],
          ["uint24", { type: "uint24" }],
          ["uint32", { type: "uint32" }],
          ["uint64", { type: "uint64" }],
          ["uint96", { type: "uint96" }],
          ["uint112", { type: "uint112" }],
          ["uint160", { type: "uint160" }],
          ["uint192", { type: "uint192" }],
          ["uint256", { type: "uint256" }],
          ["address owner", { type: "address", name: "owner" }],
          ["address to", { type: "address", name: "to" }],
          ["bool approved", { type: "bool", name: "approved" }],
          ["bytes _data", { type: "bytes", name: "_data" }],
          ["bytes data", { type: "bytes", name: "data" }],
          ["bytes signature", { type: "bytes", name: "signature" }],
          ["bytes32 hash", { type: "bytes32", name: "hash" }],
          ["bytes32 r", { type: "bytes32", name: "r" }],
          ["bytes32 root", { type: "bytes32", name: "root" }],
          ["bytes32 s", { type: "bytes32", name: "s" }],
          ["string name", { type: "string", name: "name" }],
          ["string symbol", { type: "string", name: "symbol" }],
          ["string tokenURI", { type: "string", name: "tokenURI" }],
          ["uint tokenId", { type: "uint256", name: "tokenId" }],
          ["uint8 v", { type: "uint8", name: "v" }],
          ["uint256 balance", { type: "uint256", name: "balance" }],
          ["uint256 tokenId", { type: "uint256", name: "tokenId" }],
          ["uint256 value", { type: "uint256", name: "value" }],
          [
            "event:address indexed from",
            { type: "address", name: "from", indexed: !0 },
          ],
          [
            "event:address indexed to",
            { type: "address", name: "to", indexed: !0 },
          ],
          [
            "event:uint indexed tokenId",
            { type: "uint256", name: "tokenId", indexed: !0 },
          ],
          [
            "event:uint256 indexed tokenId",
            { type: "uint256", name: "tokenId", indexed: !0 },
          ],
        ]),
        P =
          /^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/,
        k =
          /^\((?<type>.+?)\)(?<array>(?:\[\d*?\])+?)?(?:\s(?<modifier>calldata|indexed|memory|storage{1}))?(?:\s(?<name>[a-zA-Z$_][a-zA-Z0-9$_]*))?$/,
        S = /^u?int$/;
      function M(e, t) {
        var r, i, o;
        let s;
        let a = (r = t?.type) ? `${r}:${e}` : e;
        if (B.has(a)) return B.get(a);
        let c = n.wj.test(e),
          l = (0, n.Yv)(c ? k : P, e);
        if (!l) throw new g({ param: e });
        if (
          l.name &&
          ("address" === (i = l.name) ||
            "bool" === i ||
            "function" === i ||
            "string" === i ||
            "tuple" === i ||
            n.BD.test(i) ||
            n.Ge.test(i) ||
            R.test(i))
        )
          throw new y({ param: e, name: l.name });
        let u = l.name ? { name: l.name } : {},
          d = "indexed" === l.modifier ? { indexed: !0 } : {},
          f = t?.structs ?? {},
          p = {};
        if (c) {
          s = "tuple";
          let e = O(l.type),
            t = [],
            r = e.length;
          for (let n = 0; n < r; n++) t.push(M(e[n], { structs: f }));
          p = { components: t };
        } else if (l.type in f) (s = "tuple"), (p = { components: f[l.type] });
        else if (S.test(l.type)) s = `${l.type}256`;
        else if (((s = l.type), t?.type !== "struct" && !N(s)))
          throw new m({ type: s });
        if (l.modifier) {
          if (!t?.modifiers?.has?.(l.modifier))
            throw new b({ param: e, type: t?.type, modifier: l.modifier });
          if (
            h.has(l.modifier) &&
            ((o = s),
            !l.array && "bytes" !== o && "string" !== o && "tuple" !== o)
          )
            throw new w({ param: e, type: t?.type, modifier: l.modifier });
        }
        let v = { type: `${s}${l.array ?? ""}`, ...u, ...d, ...p };
        return B.set(a, v), v;
      }
      function O(e, t = [], r = "", n = 0) {
        let i = e.trim().length;
        for (let o = 0; o < i; o++) {
          let i = e[o],
            s = e.slice(o + 1);
          switch (i) {
            case ",":
              return 0 === n ? O(s, [...t, r.trim()]) : O(s, t, `${r}${i}`, n);
            case "(":
              return O(s, t, `${r}${i}`, n + 1);
            case ")":
              return O(s, t, `${r}${i}`, n - 1);
            default:
              return O(s, t, `${r}${i}`, n);
          }
        }
        if ("" === r) return t;
        if (0 !== n) throw new I({ current: r, depth: n });
        return t.push(r.trim()), t;
      }
      function N(e) {
        return (
          "address" === e ||
          "bool" === e ||
          "function" === e ||
          "string" === e ||
          n.BD.test(e) ||
          n.Ge.test(e)
        );
      }
      let R =
          /^(?:after|alias|anonymous|apply|auto|byte|calldata|case|catch|constant|copyof|default|defined|error|event|external|false|final|function|immutable|implements|in|indexed|inline|internal|let|mapping|match|memory|mutable|null|of|override|partial|private|promise|public|pure|reference|relocatable|return|returns|sizeof|static|storage|struct|super|supports|switch|this|true|try|typedef|typeof|var|view|virtual)$/,
        T = /^(?<type>[a-zA-Z$_][a-zA-Z0-9$_]*)(?<array>(?:\[\d*?\])+?)?$/;
      function F(e) {
        let t = (function (e) {
            let t = {},
              r = e.length;
            for (let i = 0; i < r; i++) {
              let r = e[i];
              if (!a.test(r)) continue;
              let o = (0, n.Yv)(a, r);
              if (!o) throw new A({ signature: r, type: "struct" });
              let s = o.properties.split(";"),
                c = [],
                l = s.length;
              for (let e = 0; e < l; e++) {
                let t = s[e].trim();
                if (!t) continue;
                let r = M(t, { type: "struct" });
                c.push(r);
              }
              if (!c.length) throw new C({ signature: r });
              t[o.name] = c;
            }
            let i = {},
              o = Object.entries(t),
              s = o.length;
            for (let e = 0; e < s; e++) {
              let [r, s] = o[e];
              i[r] = (function e(t, r, i = new Set()) {
                let o = [],
                  s = t.length;
                for (let a = 0; a < s; a++) {
                  let s = t[a];
                  if (n.wj.test(s.type)) o.push(s);
                  else {
                    let t = (0, n.Yv)(T, s.type);
                    if (!t?.type) throw new v({ abiParameter: s });
                    let { array: a, type: c } = t;
                    if (c in r) {
                      if (i.has(c)) throw new E({ type: c });
                      o.push({
                        ...s,
                        type: `tuple${a ?? ""}`,
                        components: e(r[c] ?? [], r, new Set([...i, c])),
                      });
                    } else if (N(c)) o.push(s);
                    else throw new p({ type: c });
                  }
                }
                return o;
              })(s, t);
            }
            return i;
          })(e),
          r = [],
          f = e.length;
        for (let p = 0; p < f; p++) {
          let f = e[p];
          a.test(f) ||
            r.push(
              (function (e, t = {}) {
                if (s.test(e)) {
                  let r = (0, n.Yv)(s, e);
                  if (!r) throw new A({ signature: e, type: "function" });
                  let i = O(r.parameters),
                    o = [],
                    a = i.length;
                  for (let e = 0; e < a; e++)
                    o.push(
                      M(i[e], { modifiers: h, structs: t, type: "function" })
                    );
                  let c = [];
                  if (r.returns) {
                    let e = O(r.returns),
                      n = e.length;
                    for (let r = 0; r < n; r++)
                      c.push(
                        M(e[r], { modifiers: h, structs: t, type: "function" })
                      );
                  }
                  return {
                    name: r.name,
                    type: "function",
                    stateMutability: r.stateMutability ?? "nonpayable",
                    inputs: o,
                    outputs: c,
                  };
                }
                if (o.test(e)) {
                  let r = (0, n.Yv)(o, e);
                  if (!r) throw new A({ signature: e, type: "event" });
                  let i = O(r.parameters),
                    s = [],
                    a = i.length;
                  for (let e = 0; e < a; e++)
                    s.push(
                      M(i[e], { modifiers: d, structs: t, type: "event" })
                    );
                  return { name: r.name, type: "event", inputs: s };
                }
                if (i.test(e)) {
                  let r = (0, n.Yv)(i, e);
                  if (!r) throw new A({ signature: e, type: "error" });
                  let o = O(r.parameters),
                    s = [],
                    a = o.length;
                  for (let e = 0; e < a; e++)
                    s.push(M(o[e], { structs: t, type: "error" }));
                  return { name: r.name, type: "error", inputs: s };
                }
                if (c.test(e)) {
                  let r = (0, n.Yv)(c, e);
                  if (!r) throw new A({ signature: e, type: "constructor" });
                  let i = O(r.parameters),
                    o = [],
                    s = i.length;
                  for (let e = 0; e < s; e++)
                    o.push(M(i[e], { structs: t, type: "constructor" }));
                  return {
                    type: "constructor",
                    stateMutability: r.stateMutability ?? "nonpayable",
                    inputs: o,
                  };
                }
                if (l.test(e)) return { type: "fallback" };
                if (u.test(e))
                  return { type: "receive", stateMutability: "payable" };
                throw new x({ signature: e });
              })(f, t)
            );
        }
        return r;
      }
      var U = r(98722),
        D = r(38472),
        j = r(33726),
        L = r(80477),
        q = r(89780),
        Q = r(88085),
        z = r(59719),
        W = r(62937),
        G = r(74046),
        H = r(40874),
        K = r(98979),
        V = r(87939),
        $ = r(90563),
        _ = r(24058),
        J = r(53864),
        Z = r(40304),
        Y = r(52368),
        X = r(41953);
      async function ee(e, t) {
        let {
            account: n = e.account,
            batch: i = !!e.batch?.multicall,
            blockNumber: o,
            blockTag: s = "latest",
            accessList: a,
            blobs: c,
            code: l,
            data: u,
            factory: d,
            factoryData: h,
            gas: f,
            gasPrice: p,
            maxFeePerBlobGas: m,
            maxFeePerGas: g,
            maxPriorityFeePerGas: y,
            nonce: b,
            to: w,
            value: v,
            stateOverride: A,
            ...x
          } = t,
          C = n ? (0, U.J)(n) : void 0;
        if (l && (d || h))
          throw new L.C(
            "Cannot provide both `code` & `factory`/`factoryData` as parameters."
          );
        if (l && w)
          throw new L.C("Cannot provide both `code` & `to` as parameters.");
        let E = l && u,
          I = d && h && w && u,
          B = E || I,
          P = E
            ? (function (e) {
                let { code: t, data: r } = e;
                return (0, W.m)({
                  abi: F(["constructor(bytes, bytes)"]),
                  bytecode: j.LX,
                  args: [t, r],
                });
              })({ code: l, data: u })
            : I
            ? (function (e) {
                let { data: t, factory: r, factoryData: n, to: i } = e;
                return (0, W.m)({
                  abi: F(["constructor(address, bytes, address, bytes)"]),
                  bytecode: j.WN,
                  args: [i, t, r, n],
                });
              })({ data: u, factory: d, factoryData: h, to: w })
            : u;
        try {
          (0, X.c)(t);
          let r = (o ? (0, K.cK)(o) : void 0) || s,
            n = (0, Y.yH)(A),
            l = e.chain?.formatters?.transactionRequest?.format,
            u = (l || J.Bv)({
              ...(0, _.o)(x, { format: l }),
              from: C?.address,
              accessList: a,
              blobs: c,
              data: P,
              gas: f,
              gasPrice: p,
              maxFeePerBlobGas: m,
              maxFeePerGas: g,
              maxPriorityFeePerGas: y,
              nonce: b,
              to: B ? void 0 : w,
              value: v,
            });
          if (
            i &&
            (function ({ request: e }) {
              let { data: t, to: r, ...n } = e;
              return (
                !(!t || t.startsWith("0x82ad56cb")) &&
                !!r &&
                !(Object.values(n).filter((e) => void 0 !== e).length > 0)
              );
            })({ request: u }) &&
            !n
          )
            try {
              return await et(e, { ...u, blockNumber: o, blockTag: s });
            } catch (e) {
              if (!(e instanceof q.YE) && !(e instanceof q.rj)) throw e;
            }
          let d = await e.request({
            method: "eth_call",
            params: n ? [u, r, n] : [u, r],
          });
          if ("0x" === d) return { data: void 0 };
          return { data: d };
        } catch (s) {
          let n = (function (e) {
              if (!(e instanceof L.C)) return;
              let t = e.walk();
              return "object" == typeof t?.data ? t.data?.data : t.data;
            })(s),
            { offchainLookup: i, offchainLookupSignature: o } = await r
              .e(4496)
              .then(r.bind(r, 54496));
          if (!1 !== e.ccipRead && n?.slice(0, 10) === o && w)
            return { data: await i(e, { data: n, to: w }) };
          if (B && n?.slice(0, 10) === "0x101bb98d")
            throw new Q.Po({ factory: d });
          throw (function (e, { docsPath: t, ...r }) {
            let n = (() => {
              let t = (0, $.l)(e, r);
              return t instanceof V.RM ? e : t;
            })();
            return new Q.zX(n, { docsPath: t, ...r });
          })(s, { ...t, account: C, chain: e.chain });
        }
      }
      async function et(e, t) {
        let { batchSize: r = 1024, wait: n = 0 } =
            "object" == typeof e.batch?.multicall ? e.batch.multicall : {},
          {
            blockNumber: i,
            blockTag: o = "latest",
            data: s,
            multicallAddress: a,
            to: c,
          } = t,
          l = a;
        if (!l) {
          if (!e.chain) throw new q.YE();
          l = (0, H.M)({
            blockNumber: i,
            chain: e.chain,
            contract: "multicall3",
          });
        }
        let u = (i ? (0, K.cK)(i) : void 0) || o,
          { schedule: d } = (0, Z.u)({
            id: `${e.uid}.${u}`,
            wait: n,
            shouldSplitBatch: (e) =>
              e.reduce((e, { data: t }) => e + (t.length - 2), 0) > 2 * r,
            fn: async (t) => {
              let r = t.map((e) => ({
                  allowFailure: !0,
                  callData: e.data,
                  target: e.to,
                })),
                n = (0, G.p)({
                  abi: D.v2,
                  args: [r],
                  functionName: "aggregate3",
                }),
                i = await e.request({
                  method: "eth_call",
                  params: [{ data: n, to: l }, u],
                });
              return (0, z.e)({
                abi: D.v2,
                args: [r],
                functionName: "aggregate3",
                data: i || "0x",
              });
            },
          }),
          [{ returnData: h, success: f }] = await d({ data: s, to: c });
        if (!f) throw new Q.$S({ data: h });
        return "0x" === h ? { data: void 0 } : { data: h };
      }
    },
    60710: (e, t, r) => {
      "use strict";
      r.d(t, { O: () => l, _: () => c });
      var n = r(62333),
        i = r(72447),
        o = r(50801),
        s = r(84208),
        a = r(8269);
      async function c(e, t) {
        return l(e, t);
      }
      async function l(e, t) {
        let {
            block: r,
            chain: c = e.chain,
            request: l,
            type: u = "eip1559",
          } = t || {},
          d = await (async () =>
            "function" == typeof c?.fees?.baseFeeMultiplier
              ? c.fees.baseFeeMultiplier({ block: r, client: e, request: l })
              : c?.fees?.baseFeeMultiplier ?? 1.2)();
        if (d < 1) throw new n.sM();
        let h = d.toString().split(".")[1]?.length ?? 0,
          f = 10 ** h,
          p = (e) => (e * BigInt(Math.ceil(d * f))) / BigInt(f),
          m = r || (await (0, i.T)(e, s.g, "getBlock")({}));
        if ("function" == typeof c?.fees?.estimateFeesPerGas) {
          let t = await c.fees.estimateFeesPerGas({
            block: r,
            client: e,
            multiply: p,
            request: l,
            type: u,
          });
          if (null !== t) return t;
        }
        if ("eip1559" === u) {
          if ("bigint" != typeof m.baseFeePerGas) throw new n.pw();
          let t =
              "bigint" == typeof l?.maxPriorityFeePerGas
                ? l.maxPriorityFeePerGas
                : await (0, o.N)(e, { block: m, chain: c, request: l }),
            r = p(m.baseFeePerGas);
          return {
            maxFeePerGas: l?.maxFeePerGas ?? r + t,
            maxPriorityFeePerGas: t,
          };
        }
        return {
          gasPrice: l?.gasPrice ?? p(await (0, i.T)(e, a.L, "getGasPrice")({})),
        };
      }
    },
    35679: (e, t, r) => {
      "use strict";
      r.d(t, { Q: () => w });
      var n = r(98722),
        i = r(80477),
        o = r(31281),
        s = r(98979),
        a = r(69595),
        c = r(18773),
        l = r(45757);
      class u extends i.C {
        constructor(
          e,
          {
            account: t,
            docsPath: r,
            chain: n,
            data: i,
            gas: o,
            gasPrice: s,
            maxFeePerGas: u,
            maxPriorityFeePerGas: d,
            nonce: h,
            to: f,
            value: p,
          }
        ) {
          super(e.shortMessage, {
            cause: e,
            docsPath: r,
            metaMessages: [
              ...(e.metaMessages ? [...e.metaMessages, " "] : []),
              "Estimate Gas Arguments:",
              (0, l.aO)({
                from: t?.address,
                to: f,
                value:
                  void 0 !== p &&
                  `${(0, a.c)(p)} ${n?.nativeCurrency?.symbol || "ETH"}`,
                data: i,
                gas: o,
                gasPrice: void 0 !== s && `${(0, c.Q)(s)} gwei`,
                maxFeePerGas: void 0 !== u && `${(0, c.Q)(u)} gwei`,
                maxPriorityFeePerGas: void 0 !== d && `${(0, c.Q)(d)} gwei`,
                nonce: h,
              }),
            ].filter(Boolean),
            name: "EstimateGasExecutionError",
          }),
            Object.defineProperty(this, "cause", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.cause = e);
        }
      }
      var d = r(87939),
        h = r(90563),
        f = r(24058),
        p = r(53864),
        m = r(52368),
        g = r(41953),
        y = r(23721),
        b = r(53765);
      async function w(e, t) {
        let { account: r = e.account } = t,
          a = r ? (0, n.J)(r) : void 0;
        try {
          let {
              accessList: r,
              authorizationList: n,
              blobs: l,
              blobVersionedHashes: u,
              blockNumber: d,
              blockTag: h,
              data: w,
              gas: v,
              gasPrice: A,
              maxFeePerBlobGas: x,
              maxFeePerGas: C,
              maxPriorityFeePerGas: E,
              nonce: I,
              value: B,
              stateOverride: P,
              ...k
            } = await (0, y.f)(e, {
              ...t,
              parameters:
                a?.type === "local" ? void 0 : ["blobVersionedHashes"],
            }),
            S = (d ? (0, s.cK)(d) : void 0) || h,
            M = (0, m.yH)(P),
            O = await (async () =>
              k.to
                ? k.to
                : n && n.length > 0
                ? await (0, o.g)({ authorization: n[0] }).catch(() => {
                    throw new i.C(
                      "`to` is required. Could not infer from `authorizationList`"
                    );
                  })
                : void 0)();
          (0, g.c)(t);
          let N = e.chain?.formatters?.transactionRequest?.format,
            R = (N || p.Bv)({
              ...(0, f.o)(k, { format: N }),
              from: a?.address,
              accessList: r,
              authorizationList: n,
              blobs: l,
              blobVersionedHashes: u,
              data: w,
              gas: v,
              gasPrice: A,
              maxFeePerBlobGas: x,
              maxFeePerGas: C,
              maxPriorityFeePerGas: E,
              nonce: I,
              to: O,
              value: B,
            });
          function c(t) {
            let { block: r, request: n, rpcStateOverride: i } = t;
            return e.request({
              method: "eth_estimateGas",
              params: i ? [n, r ?? "latest", i] : r ? [n, r] : [n],
            });
          }
          let T = BigInt(
            await c({ block: S, request: R, rpcStateOverride: M })
          );
          if (n) {
            let t = await (0, b.r)(e, { address: R.from }),
              r = await Promise.all(
                n.map(async (e) => {
                  let { contractAddress: r } = e,
                    n = await c({
                      block: S,
                      request: {
                        authorizationList: void 0,
                        data: w,
                        from: a?.address,
                        to: r,
                        value: (0, s.cK)(t),
                      },
                      rpcStateOverride: M,
                    }).catch(() => 100000n);
                  return 2n * BigInt(n);
                })
              );
            T += r.reduce((e, t) => e + t, 0n);
          }
          return T;
        } catch (r) {
          throw (function (e, { docsPath: t, ...r }) {
            return new u(
              (() => {
                let t = (0, h.l)(e, r);
                return t instanceof d.RM ? e : t;
              })(),
              { docsPath: t, ...r }
            );
          })(r, { ...t, account: a, chain: e.chain });
        }
      }
    },
    50801: (e, t, r) => {
      "use strict";
      r.d(t, { N: () => l, b: () => c });
      var n = r(62333),
        i = r(45732),
        o = r(72447),
        s = r(84208),
        a = r(8269);
      async function c(e, t) {
        return l(e, t);
      }
      async function l(e, t) {
        let { block: r, chain: c = e.chain, request: l } = t || {};
        try {
          let t = c?.fees?.maxPriorityFeePerGas ?? c?.fees?.defaultPriorityFee;
          if ("function" == typeof t) {
            let n = r || (await (0, o.T)(e, s.g, "getBlock")({})),
              i = await t({ block: n, client: e, request: l });
            if (null === i) throw Error();
            return i;
          }
          if (void 0 !== t) return t;
          let n = await e.request({ method: "eth_maxPriorityFeePerGas" });
          return (0, i.uU)(n);
        } catch {
          let [t, i] = await Promise.all([
            r ? Promise.resolve(r) : (0, o.T)(e, s.g, "getBlock")({}),
            (0, o.T)(e, a.L, "getGasPrice")({}),
          ]);
          if ("bigint" != typeof t.baseFeePerGas) throw new n.pw();
          let c = i - t.baseFeePerGas;
          if (c < 0n) return 0n;
          return c;
        }
      }
    },
    53765: (e, t, r) => {
      "use strict";
      r.d(t, { r: () => i });
      var n = r(98979);
      async function i(
        e,
        { address: t, blockNumber: r, blockTag: i = "latest" }
      ) {
        let o = r ? (0, n.cK)(r) : void 0;
        return BigInt(
          await e.request({ method: "eth_getBalance", params: [t, o || i] })
        );
      }
    },
    84208: (e, t, r) => {
      "use strict";
      r.d(t, { g: () => s });
      var n = r(62496),
        i = r(98979),
        o = r(55878);
      async function s(
        e,
        {
          blockHash: t,
          blockNumber: r,
          blockTag: a,
          includeTransactions: c,
        } = {}
      ) {
        let l = c ?? !1,
          u = void 0 !== r ? (0, i.cK)(r) : void 0,
          d = null;
        if (
          !(d = t
            ? await e.request(
                { method: "eth_getBlockByHash", params: [t, l] },
                { dedupe: !0 }
              )
            : await e.request(
                {
                  method: "eth_getBlockByNumber",
                  params: [u || (a ?? "latest"), l],
                },
                { dedupe: !!u }
              ))
        )
          throw new n.l({ blockHash: t, blockNumber: r });
        return (e.chain?.formatters?.block?.format || o.$)(d);
      }
    },
    30733: (e, t, r) => {
      "use strict";
      r.d(t, { T: () => i });
      var n = r(45732);
      async function i(e) {
        let t = await e.request({ method: "eth_chainId" }, { dedupe: !0 });
        return (0, n.ME)(t);
      }
    },
    8269: (e, t, r) => {
      "use strict";
      async function n(e) {
        return BigInt(await e.request({ method: "eth_gasPrice" }));
      }
      r.d(t, { L: () => n });
    },
    77184: (e, t, r) => {
      "use strict";
      r.d(t, { y: () => o });
      var n = r(45732),
        i = r(98979);
      async function o(
        e,
        { address: t, blockTag: r = "latest", blockNumber: o }
      ) {
        let s = await e.request(
          {
            method: "eth_getTransactionCount",
            params: [t, o ? (0, i.cK)(o) : r],
          },
          { dedupe: !!o }
        );
        return (0, n.ME)(s);
      }
    },
    49838: (e, t, r) => {
      "use strict";
      r.d(t, { C: () => f });
      var n = r(38472),
        i = r(36991),
        o = r(80477),
        s = r(88085),
        a = r(59719),
        c = r(74046),
        l = r(40874),
        u = r(80305),
        d = r(72447),
        h = r(88215);
      async function f(e, t) {
        let {
            allowFailure: r = !0,
            batchSize: f,
            blockNumber: p,
            blockTag: m,
            multicallAddress: g,
            stateOverride: y,
          } = t,
          b = t.contracts,
          w =
            f ??
            (("object" == typeof e.batch?.multicall &&
              e.batch.multicall.batchSize) ||
              1024),
          v = g;
        if (!v) {
          if (!e.chain)
            throw Error(
              "client chain not configured. multicallAddress is required."
            );
          v = (0, l.M)({
            blockNumber: p,
            chain: e.chain,
            contract: "multicall3",
          });
        }
        let A = [[]],
          x = 0,
          C = 0;
        for (let e = 0; e < b.length; e++) {
          let { abi: t, address: n, args: i, functionName: o } = b[e];
          try {
            let e = (0, c.p)({ abi: t, args: i, functionName: o });
            (C += (e.length - 2) / 2),
              w > 0 &&
                C > w &&
                A[x].length > 0 &&
                (x++, (C = (e.length - 2) / 2), (A[x] = [])),
              (A[x] = [...A[x], { allowFailure: !0, callData: e, target: n }]);
          } catch (s) {
            let e = (0, u.j)(s, {
              abi: t,
              address: n,
              args: i,
              docsPath: "/docs/contract/multicall",
              functionName: o,
            });
            if (!r) throw e;
            A[x] = [...A[x], { allowFailure: !0, callData: "0x", target: n }];
          }
        }
        let E = await Promise.allSettled(
            A.map((t) =>
              (0, d.T)(
                e,
                h.J,
                "readContract"
              )({
                abi: n.v2,
                address: v,
                args: [t],
                blockNumber: p,
                blockTag: m,
                functionName: "aggregate3",
                stateOverride: y,
              })
            )
          ),
          I = [];
        for (let e = 0; e < E.length; e++) {
          let t = E[e];
          if ("rejected" === t.status) {
            if (!r) throw t.reason;
            for (let r = 0; r < A[e].length; r++)
              I.push({ status: "failure", error: t.reason, result: void 0 });
            continue;
          }
          let n = t.value;
          for (let t = 0; t < n.length; t++) {
            let { returnData: o, success: c } = n[t],
              { callData: l } = A[e][t],
              { abi: d, address: h, functionName: f, args: p } = b[I.length];
            try {
              if ("0x" === l) throw new i.O();
              if (!c) throw new s.$S({ data: o });
              let e = (0, a.e)({ abi: d, args: p, data: o, functionName: f });
              I.push(r ? { result: e, status: "success" } : e);
            } catch (t) {
              let e = (0, u.j)(t, {
                abi: d,
                address: h,
                args: p,
                docsPath: "/docs/contract/multicall",
                functionName: f,
              });
              if (!r) throw e;
              I.push({ error: e, result: void 0, status: "failure" });
            }
          }
        }
        if (I.length !== b.length) throw new o.C("multicall results mismatch");
        return I;
      }
    },
    88215: (e, t, r) => {
      "use strict";
      r.d(t, { J: () => c });
      var n = r(59719),
        i = r(74046),
        o = r(80305),
        s = r(72447),
        a = r(30742);
      async function c(e, t) {
        let { abi: r, address: c, args: l, functionName: u, ...d } = t,
          h = (0, i.p)({ abi: r, args: l, functionName: u });
        try {
          let { data: t } = await (0, s.T)(
            e,
            a.T,
            "call"
          )({ ...d, data: h, to: c });
          return (0, n.e)({
            abi: r,
            args: l,
            functionName: u,
            data: t || "0x",
          });
        } catch (e) {
          throw (0, o.j)(e, {
            abi: r,
            address: c,
            args: l,
            docsPath: "/docs/contract/readContract",
            functionName: u,
          });
        }
      }
    },
    23729: (e, t, r) => {
      "use strict";
      r.d(t, { v: () => l });
      var n = r(98722),
        i = r(59719),
        o = r(74046),
        s = r(80305),
        a = r(72447),
        c = r(30742);
      async function l(e, t) {
        let {
            abi: r,
            address: l,
            args: u,
            dataSuffix: d,
            functionName: h,
            ...f
          } = t,
          p = f.account ? (0, n.J)(f.account) : e.account,
          m = (0, o.p)({ abi: r, args: u, functionName: h });
        try {
          let { data: n } = await (0, a.T)(
              e,
              c.T,
              "call"
            )({
              batch: !1,
              data: `${m}${d ? d.replace("0x", "") : ""}`,
              to: l,
              ...f,
              account: p,
            }),
            o = (0, i.e)({ abi: r, args: u, functionName: h, data: n || "0x" }),
            s = r.filter((e) => "name" in e && e.name === t.functionName);
          return {
            result: o,
            request: {
              abi: s,
              address: l,
              args: u,
              dataSuffix: d,
              functionName: h,
              ...f,
              account: p,
            },
          };
        } catch (e) {
          throw (0, s.j)(e, {
            abi: r,
            address: l,
            args: u,
            docsPath: "/docs/contract/simulateContract",
            functionName: h,
            sender: p?.address,
          });
        }
      }
    },
    23721: (e, t, r) => {
      "use strict";
      r.d(t, { M: () => y, f: () => b });
      var n = r(98722),
        i = r(60710),
        o = r(35679),
        s = r(84208),
        a = r(77184),
        c = r(62333),
        l = r(73492),
        u = r(94949),
        d = r(55512),
        h = r(43279),
        f = r(72447),
        p = r(41953),
        m = r(75086),
        g = r(30733);
      let y = [
        "blobVersionedHashes",
        "chainId",
        "fees",
        "gas",
        "nonce",
        "type",
      ];
      async function b(e, t) {
        let r, b;
        let {
            account: w = e.account,
            blobs: v,
            chain: A,
            gas: x,
            kzg: C,
            nonce: E,
            nonceManager: I,
            parameters: B = y,
            type: P,
          } = t,
          k = w ? (0, n.J)(w) : w,
          S = { ...t, ...(k ? { from: k?.address } : {}) };
        async function M() {
          return (
            r ||
            (r = await (0, f.T)(e, s.g, "getBlock")({ blockTag: "latest" }))
          );
        }
        async function O() {
          return (
            b ||
            (A
              ? A.id
              : void 0 !== t.chainId
              ? t.chainId
              : (b = await (0, f.T)(e, g.T, "getChainId")({})))
          );
        }
        if (
          (B.includes("blobVersionedHashes") || B.includes("sidecars")) &&
          v &&
          C
        ) {
          let e = (0, l.S)({ blobs: v, kzg: C });
          if (B.includes("blobVersionedHashes")) {
            let t = (0, d.d)({ commitments: e, to: "hex" });
            S.blobVersionedHashes = t;
          }
          if (B.includes("sidecars")) {
            let t = (0, u.t)({ blobs: v, commitments: e, kzg: C }),
              r = (0, h.T)({ blobs: v, commitments: e, proofs: t, to: "hex" });
            S.sidecars = r;
          }
        }
        if (
          (B.includes("chainId") && (S.chainId = await O()),
          B.includes("nonce") && void 0 === E && k)
        ) {
          if (I) {
            let t = await O();
            S.nonce = await I.consume({
              address: k.address,
              chainId: t,
              client: e,
            });
          } else
            S.nonce = await (0, f.T)(
              e,
              a.y,
              "getTransactionCount"
            )({ address: k.address, blockTag: "pending" });
        }
        if ((B.includes("fees") || B.includes("type")) && void 0 === P)
          try {
            S.type = (0, m.L)(S);
          } catch {
            let e = await M();
            S.type = "bigint" == typeof e?.baseFeePerGas ? "eip1559" : "legacy";
          }
        if (B.includes("fees")) {
          if ("legacy" !== S.type && "eip2930" !== S.type) {
            if (
              void 0 === S.maxFeePerGas ||
              void 0 === S.maxPriorityFeePerGas
            ) {
              let r = await M(),
                { maxFeePerGas: n, maxPriorityFeePerGas: o } = await (0, i.O)(
                  e,
                  { block: r, chain: A, request: S }
                );
              if (
                void 0 === t.maxPriorityFeePerGas &&
                t.maxFeePerGas &&
                t.maxFeePerGas < o
              )
                throw new c.RR({ maxPriorityFeePerGas: o });
              (S.maxPriorityFeePerGas = o), (S.maxFeePerGas = n);
            }
          } else {
            if (void 0 !== t.maxFeePerGas || void 0 !== t.maxPriorityFeePerGas)
              throw new c.pw();
            let r = await M(),
              { gasPrice: n } = await (0, i.O)(e, {
                block: r,
                chain: A,
                request: S,
                type: "legacy",
              });
            S.gasPrice = n;
          }
        }
        return (
          B.includes("gas") &&
            void 0 === x &&
            (S.gas = await (0, f.T)(
              e,
              o.Q,
              "estimateGas"
            )({
              ...S,
              account: k ? { address: k.address, type: "json-rpc" } : k,
            })),
          (0, p.c)(S),
          delete S.parameters,
          S
        );
      }
    },
    29665: (e, t, r) => {
      "use strict";
      async function n(e, { serializedTransaction: t }) {
        return e.request(
          { method: "eth_sendRawTransaction", params: [t] },
          { retryCount: 0 }
        );
      }
      r.d(t, { L: () => n });
    },
    74325: (e, t, r) => {
      "use strict";
      r.d(t, { r: () => n });
      let n = (0, r(68275).x)({
        id: 1,
        name: "Ethereum",
        nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
        rpcUrls: { default: { http: ["https://cloudflare-eth.com"] } },
        blockExplorers: {
          default: {
            name: "Etherscan",
            url: "https://etherscan.io",
            apiUrl: "https://api.etherscan.io/api",
          },
        },
        contracts: {
          ensRegistry: {
            address: "0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e",
          },
          ensUniversalResolver: {
            address: "0xce01f8eee7E479C928F8919abD53E553a36CeF67",
            blockCreated: 0x125db65,
          },
          multicall3: {
            address: "0xca11bde05977b3631167028862be2a173976ca11",
            blockCreated: 0xdb04c1,
          },
        },
      });
    },
    44711: (e, t, r) => {
      "use strict";
      r.d(t, { U: () => o });
      var n = r(98722),
        i = r(43071);
      function o(e) {
        let {
            batch: t,
            cacheTime: r = e.pollingInterval ?? 4e3,
            ccipRead: o,
            key: s = "base",
            name: a = "Base Client",
            pollingInterval: c = 4e3,
            type: l = "base",
          } = e,
          u = e.chain,
          d = e.account ? (0, n.J)(e.account) : void 0,
          {
            config: h,
            request: f,
            value: p,
          } = e.transport({ chain: u, pollingInterval: c }),
          m = {
            account: d,
            batch: t,
            cacheTime: r,
            ccipRead: o,
            chain: u,
            key: s,
            name: a,
            pollingInterval: c,
            request: f,
            transport: { ...h, ...p },
            type: l,
            uid: (0, i.L)(),
          };
        return Object.assign(m, {
          extend: (function e(t) {
            return (r) => {
              let n = r(t);
              for (let e in m) delete n[e];
              let i = { ...t, ...n };
              return Object.assign(i, { extend: e(i) });
            };
          })(m),
        });
      }
    },
    67128: (e, t, r) => {
      "use strict";
      r.d(t, { o: () => h });
      var n = r(80477),
        i = r(40928),
        o = r(76790),
        s = r(98979),
        a = r(65978);
      let c = new (r(46140).A)(8192);
      var l = r(9869),
        u = r(66692),
        d = r(43071);
      function h(
        {
          key: e,
          name: t,
          request: r,
          retryCount: h = 3,
          retryDelay: f = 150,
          timeout: p,
          type: m,
        },
        g
      ) {
        return {
          config: {
            key: e,
            name: t,
            request: r,
            retryCount: h,
            retryDelay: f,
            timeout: p,
            type: m,
          },
          request: (function (e, t = {}) {
            return async (r, d = {}) => {
              let {
                  dedupe: h = !1,
                  retryDelay: f = 150,
                  retryCount: p = 3,
                  uid: m,
                } = { ...t, ...d },
                g = h ? (0, a.S)((0, s.i3)(`${m}.${(0, u.A)(r)}`)) : void 0;
              return (function (e, { enabled: t = !0, id: r }) {
                if (!t || !r) return e();
                if (c.get(r)) return c.get(r);
                let n = e().finally(() => c.delete(r));
                return c.set(r, n), n;
              })(
                () =>
                  (0, l.b)(
                    async () => {
                      try {
                        return await e(r);
                      } catch (e) {
                        switch (e.code) {
                          case o.XU.code:
                            throw new o.XU(e);
                          case o.CL.code:
                            throw new o.CL(e);
                          case o.Gi.code:
                            throw new o.Gi(e, { method: r.method });
                          case o.D5.code:
                            throw new o.D5(e);
                          case o.bq.code:
                            throw new o.bq(e);
                          case o.Di.code:
                            throw new o.Di(e);
                          case o.hA.code:
                            throw new o.hA(e);
                          case o.qZ.code:
                            throw new o.qZ(e);
                          case o.YW.code:
                            throw new o.YW(e);
                          case o.ab.code:
                            throw new o.ab(e, { method: r.method });
                          case o.s0.code:
                            throw new o.s0(e);
                          case o.xQ.code:
                            throw new o.xQ(e);
                          case o.vx.code:
                            throw new o.vx(e);
                          case o.sV.code:
                            throw new o.sV(e);
                          case o.Sf.code:
                            throw new o.Sf(e);
                          case o.RV.code:
                            throw new o.RV(e);
                          case o.xq.code:
                            throw new o.xq(e);
                          case o.ch.code:
                            throw new o.ch(e);
                          case 5e3:
                            throw new o.vx(e);
                          default:
                            if (e instanceof n.C) throw e;
                            throw new o.MI(e);
                        }
                      }
                    },
                    {
                      delay: ({ count: e, error: t }) => {
                        if (t && t instanceof i.Ci) {
                          let e = t?.headers?.get("Retry-After");
                          if (e?.match(/\d/)) return 1e3 * Number.parseInt(e);
                        }
                        return ~~(1 << e) * f;
                      },
                      retryCount: p,
                      shouldRetry: ({ error: e }) =>
                        "code" in e && "number" == typeof e.code
                          ? -1 === e.code ||
                            e.code === o.s0.code ||
                            e.code === o.bq.code
                          : !(e instanceof i.Ci) ||
                            !e.status ||
                            403 === e.status ||
                            408 === e.status ||
                            413 === e.status ||
                            429 === e.status ||
                            500 === e.status ||
                            502 === e.status ||
                            503 === e.status ||
                            504 === e.status,
                    }
                  ),
                { enabled: h, id: g }
              );
            };
          })(r, { retryCount: h, retryDelay: f, uid: (0, d.L)() }),
          value: g,
        };
      }
    },
    84273: (e, t, r) => {
      "use strict";
      r.d(t, { L: () => d });
      var n = r(40928),
        i = r(80477);
      class o extends i.C {
        constructor() {
          super(
            "No URL was provided to the Transport. Please provide a valid RPC URL to the Transport.",
            { docsPath: "/docs/clients/intro", name: "UrlRequiredError" }
          );
        }
      }
      var s = r(40304),
        a = r(40772),
        c = r(66692);
      let l = {
        current: 0,
        take() {
          return this.current++;
        },
        reset() {
          this.current = 0;
        },
      };
      var u = r(67128);
      function d(e, t = {}) {
        let {
          batch: r,
          fetchOptions: i,
          key: h = "http",
          name: f = "HTTP JSON-RPC",
          onFetchRequest: p,
          onFetchResponse: m,
          retryDelay: g,
        } = t;
        return ({ chain: d, retryCount: y, timeout: b }) => {
          let { batchSize: w = 1e3, wait: v = 0 } =
              "object" == typeof r ? r : {},
            A = t.retryCount ?? y,
            x = b ?? t.timeout ?? 1e4,
            C = e || d?.rpcUrls.default.http[0];
          if (!C) throw new o();
          let E = (function (e, t = {}) {
            return {
              async request(r) {
                let {
                    body: i,
                    onRequest: o = t.onRequest,
                    onResponse: s = t.onResponse,
                    timeout: u = t.timeout ?? 1e4,
                  } = r,
                  d = { ...(t.fetchOptions ?? {}), ...(r.fetchOptions ?? {}) },
                  { headers: h, method: f, signal: p } = d;
                try {
                  let t;
                  let r = await (0, a.w)(
                    async ({ signal: t }) => {
                      let r = {
                          ...d,
                          body: Array.isArray(i)
                            ? (0, c.A)(
                                i.map((e) => ({
                                  jsonrpc: "2.0",
                                  id: e.id ?? l.take(),
                                  ...e,
                                }))
                              )
                            : (0, c.A)({
                                jsonrpc: "2.0",
                                id: i.id ?? l.take(),
                                ...i,
                              }),
                          headers: { "Content-Type": "application/json", ...h },
                          method: f || "POST",
                          signal: p || (u > 0 ? t : null),
                        },
                        n = new Request(e, r),
                        s = (await o?.(n, r)) ?? { ...r, url: e };
                      return await fetch(s.url ?? e, s);
                    },
                    {
                      errorInstance: new n.MU({ body: i, url: e }),
                      timeout: u,
                      signal: !0,
                    }
                  );
                  if (
                    (s && (await s(r)),
                    r.headers
                      .get("Content-Type")
                      ?.startsWith("application/json"))
                  )
                    t = await r.json();
                  else {
                    t = await r.text();
                    try {
                      t = JSON.parse(t || "{}");
                    } catch (e) {
                      if (r.ok) throw e;
                      t = { error: t };
                    }
                  }
                  if (!r.ok)
                    throw new n.Ci({
                      body: i,
                      details: (0, c.A)(t.error) || r.statusText,
                      headers: r.headers,
                      status: r.status,
                      url: e,
                    });
                  return t;
                } catch (t) {
                  if (t instanceof n.Ci || t instanceof n.MU) throw t;
                  throw new n.Ci({ body: i, cause: t, url: e });
                }
              },
            };
          })(C, { fetchOptions: i, onRequest: p, onResponse: m, timeout: x });
          return (0, u.o)(
            {
              key: h,
              name: f,
              async request({ method: e, params: t }) {
                let i = { method: e, params: t },
                  { schedule: o } = (0, s.u)({
                    id: C,
                    wait: v,
                    shouldSplitBatch: (e) => e.length > w,
                    fn: (e) => E.request({ body: e }),
                    sort: (e, t) => e.id - t.id,
                  }),
                  a = async (e) => (r ? o(e) : [await E.request({ body: e })]),
                  [{ error: c, result: l }] = await a(i);
                if (c) throw new n.J8({ body: i, error: c, url: C });
                return l;
              },
              retryCount: A,
              retryDelay: g,
              timeout: x,
              type: "http",
            },
            { fetchOptions: i, url: C }
          );
        };
      }
    },
    38472: (e, t, r) => {
      "use strict";
      r.d(t, {
        Ag: () => o,
        Rm: () => c,
        SJ: () => a,
        _: () => l,
        oX: () => s,
        v2: () => n,
      });
      let n = [
          {
            inputs: [
              {
                components: [
                  { name: "target", type: "address" },
                  { name: "allowFailure", type: "bool" },
                  { name: "callData", type: "bytes" },
                ],
                name: "calls",
                type: "tuple[]",
              },
            ],
            name: "aggregate3",
            outputs: [
              {
                components: [
                  { name: "success", type: "bool" },
                  { name: "returnData", type: "bytes" },
                ],
                name: "returnData",
                type: "tuple[]",
              },
            ],
            stateMutability: "view",
            type: "function",
          },
        ],
        i = [
          { inputs: [], name: "ResolverNotFound", type: "error" },
          { inputs: [], name: "ResolverWildcardNotSupported", type: "error" },
          { inputs: [], name: "ResolverNotContract", type: "error" },
          {
            inputs: [{ name: "returnData", type: "bytes" }],
            name: "ResolverError",
            type: "error",
          },
          {
            inputs: [
              {
                components: [
                  { name: "status", type: "uint16" },
                  { name: "message", type: "string" },
                ],
                name: "errors",
                type: "tuple[]",
              },
            ],
            name: "HttpError",
            type: "error",
          },
        ],
        o = [
          ...i,
          {
            name: "resolve",
            type: "function",
            stateMutability: "view",
            inputs: [
              { name: "name", type: "bytes" },
              { name: "data", type: "bytes" },
            ],
            outputs: [
              { name: "", type: "bytes" },
              { name: "address", type: "address" },
            ],
          },
          {
            name: "resolve",
            type: "function",
            stateMutability: "view",
            inputs: [
              { name: "name", type: "bytes" },
              { name: "data", type: "bytes" },
              { name: "gateways", type: "string[]" },
            ],
            outputs: [
              { name: "", type: "bytes" },
              { name: "address", type: "address" },
            ],
          },
        ],
        s = [
          ...i,
          {
            name: "reverse",
            type: "function",
            stateMutability: "view",
            inputs: [{ type: "bytes", name: "reverseName" }],
            outputs: [
              { type: "string", name: "resolvedName" },
              { type: "address", name: "resolvedAddress" },
              { type: "address", name: "reverseResolver" },
              { type: "address", name: "resolver" },
            ],
          },
          {
            name: "reverse",
            type: "function",
            stateMutability: "view",
            inputs: [
              { type: "bytes", name: "reverseName" },
              { type: "string[]", name: "gateways" },
            ],
            outputs: [
              { type: "string", name: "resolvedName" },
              { type: "address", name: "resolvedAddress" },
              { type: "address", name: "reverseResolver" },
              { type: "address", name: "resolver" },
            ],
          },
        ],
        a = [
          {
            name: "text",
            type: "function",
            stateMutability: "view",
            inputs: [
              { name: "name", type: "bytes32" },
              { name: "key", type: "string" },
            ],
            outputs: [{ name: "", type: "string" }],
          },
        ],
        c = [
          {
            name: "addr",
            type: "function",
            stateMutability: "view",
            inputs: [{ name: "name", type: "bytes32" }],
            outputs: [{ name: "", type: "address" }],
          },
          {
            name: "addr",
            type: "function",
            stateMutability: "view",
            inputs: [
              { name: "name", type: "bytes32" },
              { name: "coinType", type: "uint256" },
            ],
            outputs: [{ name: "", type: "bytes" }],
          },
        ],
        l = [
          {
            inputs: [
              { name: "_signer", type: "address" },
              { name: "_hash", type: "bytes32" },
              { name: "_signature", type: "bytes" },
            ],
            stateMutability: "nonpayable",
            type: "constructor",
          },
          {
            inputs: [
              { name: "_signer", type: "address" },
              { name: "_hash", type: "bytes32" },
              { name: "_signature", type: "bytes" },
            ],
            outputs: [{ type: "bool" }],
            stateMutability: "nonpayable",
            type: "function",
            name: "isValidSig",
          },
        ];
    },
    40297: (e, t, r) => {
      "use strict";
      r.d(t, { Xd: () => n });
      let n = "0x0000000000000000000000000000000000000000";
    },
    33726: (e, t, r) => {
      "use strict";
      r.d(t, { LX: () => n, WN: () => i, nP: () => o });
      let n =
          "0x608060405234801561001057600080fd5b5060405161018e38038061018e83398101604081905261002f91610124565b6000808351602085016000f59050803b61004857600080fd5b6000808351602085016000855af16040513d6000823e81610067573d81fd5b3d81f35b634e487b7160e01b600052604160045260246000fd5b600082601f83011261009257600080fd5b81516001600160401b038111156100ab576100ab61006b565b604051601f8201601f19908116603f011681016001600160401b03811182821017156100d9576100d961006b565b6040528181528382016020018510156100f157600080fd5b60005b82811015610110576020818601810151838301820152016100f4565b506000918101602001919091529392505050565b6000806040838503121561013757600080fd5b82516001600160401b0381111561014d57600080fd5b61015985828601610081565b602085015190935090506001600160401b0381111561017757600080fd5b61018385828601610081565b915050925092905056fe",
        i =
          "0x608060405234801561001057600080fd5b506040516102c03803806102c083398101604081905261002f916101e6565b836001600160a01b03163b6000036100e457600080836001600160a01b03168360405161005c9190610270565b6000604051808303816000865af19150503d8060008114610099576040519150601f19603f3d011682016040523d82523d6000602084013e61009e565b606091505b50915091508115806100b857506001600160a01b0386163b155b156100e1578060405163101bb98d60e01b81526004016100d8919061028c565b60405180910390fd5b50505b6000808451602086016000885af16040513d6000823e81610103573d81fd5b3d81f35b80516001600160a01b038116811461011e57600080fd5b919050565b634e487b7160e01b600052604160045260246000fd5b60005b8381101561015457818101518382015260200161013c565b50506000910152565b600082601f83011261016e57600080fd5b81516001600160401b0381111561018757610187610123565b604051601f8201601f19908116603f011681016001600160401b03811182821017156101b5576101b5610123565b6040528181528382016020018510156101cd57600080fd5b6101de826020830160208701610139565b949350505050565b600080600080608085870312156101fc57600080fd5b61020585610107565b60208601519094506001600160401b0381111561022157600080fd5b61022d8782880161015d565b93505061023c60408601610107565b60608601519092506001600160401b0381111561025857600080fd5b6102648782880161015d565b91505092959194509250565b60008251610282818460208701610139565b9190910192915050565b60208152600082518060208401526102ab816040850160208701610139565b601f01601f1916919091016040019291505056fe",
        o =
          "0x608060405234801561001057600080fd5b5060405161069438038061069483398101604081905261002f9161051e565b600061003c848484610048565b9050806000526001601ff35b60007f64926492649264926492649264926492649264926492649264926492649264926100748361040c565b036101e7576000606080848060200190518101906100929190610577565b60405192955090935091506000906001600160a01b038516906100b69085906105dd565b6000604051808303816000865af19150503d80600081146100f3576040519150601f19603f3d011682016040523d82523d6000602084013e6100f8565b606091505b50509050876001600160a01b03163b60000361016057806101605760405162461bcd60e51b815260206004820152601e60248201527f5369676e617475726556616c696461746f723a206465706c6f796d656e74000060448201526064015b60405180910390fd5b604051630b135d3f60e11b808252906001600160a01b038a1690631626ba7e90610190908b9087906004016105f9565b602060405180830381865afa1580156101ad573d6000803e3d6000fd5b505050506040513d601f19601f820116820180604052508101906101d19190610633565b6001600160e01b03191614945050505050610405565b6001600160a01b0384163b1561027a57604051630b135d3f60e11b808252906001600160a01b03861690631626ba7e9061022790879087906004016105f9565b602060405180830381865afa158015610244573d6000803e3d6000fd5b505050506040513d601f19601f820116820180604052508101906102689190610633565b6001600160e01b031916149050610405565b81516041146102df5760405162461bcd60e51b815260206004820152603a602482015260008051602061067483398151915260448201527f3a20696e76616c6964207369676e6174757265206c656e6774680000000000006064820152608401610157565b6102e7610425565b5060208201516040808401518451859392600091859190811061030c5761030c61065d565b016020015160f81c9050601b811480159061032b57508060ff16601c14155b1561038c5760405162461bcd60e51b815260206004820152603b602482015260008051602061067483398151915260448201527f3a20696e76616c6964207369676e617475726520762076616c756500000000006064820152608401610157565b60408051600081526020810180835289905260ff83169181019190915260608101849052608081018390526001600160a01b0389169060019060a0016020604051602081039080840390855afa1580156103ea573d6000803e3d6000fd5b505050602060405103516001600160a01b0316149450505050505b9392505050565b600060208251101561041d57600080fd5b508051015190565b60405180606001604052806003906020820280368337509192915050565b6001600160a01b038116811461045857600080fd5b50565b634e487b7160e01b600052604160045260246000fd5b60005b8381101561048c578181015183820152602001610474565b50506000910152565b600082601f8301126104a657600080fd5b81516001600160401b038111156104bf576104bf61045b565b604051601f8201601f19908116603f011681016001600160401b03811182821017156104ed576104ed61045b565b60405281815283820160200185101561050557600080fd5b610516826020830160208701610471565b949350505050565b60008060006060848603121561053357600080fd5b835161053e81610443565b6020850151604086015191945092506001600160401b0381111561056157600080fd5b61056d86828701610495565b9150509250925092565b60008060006060848603121561058c57600080fd5b835161059781610443565b60208501519093506001600160401b038111156105b357600080fd5b6105bf86828701610495565b604086015190935090506001600160401b0381111561056157600080fd5b600082516105ef818460208701610471565b9190910192915050565b828152604060208201526000825180604084015261061e816060850160208701610471565b601f01601f1916919091016060019392505050565b60006020828403121561064557600080fd5b81516001600160e01b03198116811461040557600080fd5b634e487b7160e01b600052603260045260246000fdfe5369676e617475726556616c696461746f72237265636f7665725369676e6572";
    },
    6999: (e, t, r) => {
      "use strict";
      r.d(t, { E: () => n });
      let n = 1;
    },
    26542: (e, t, r) => {
      "use strict";
      r.d(t, { Ao: () => n });
      let n = 2n ** 256n - 1n;
    },
    4382: (e, t, r) => {
      "use strict";
      r.d(t, { J9: () => o, Mc: () => i, fD: () => n });
      let n = {
          1: "An `assert` condition failed.",
          17: "Arithmetic operation resulted in underflow or overflow.",
          18: "Division or modulo by zero (e.g. `5 / 0` or `23 % 0`).",
          33: "Attempted to convert to an invalid type.",
          34: "Attempted to access a storage byte array that is incorrectly encoded.",
          49: "Performed `.pop()` on an empty array",
          50: "Array index is out of bounds.",
          65: "Allocated too much memory or created an array which is too large.",
          81: "Attempted to call a zero-initialized variable of internal function type.",
        },
        i = {
          inputs: [{ name: "message", type: "string" }],
          name: "Error",
          type: "error",
        },
        o = {
          inputs: [{ name: "reason", type: "uint256" }],
          name: "Panic",
          type: "error",
        };
    },
    57317: (e, t, r) => {
      "use strict";
      r.d(t, { eL: () => n, pj: () => o, sz: () => i });
      let n = { gwei: 9, wei: 18 },
        i = { ether: -9, wei: 9 },
        o = { ether: -18, gwei: -9 };
    },
    36991: (e, t, r) => {
      "use strict";
      r.d(t, {
        BI: () => v,
        Iy: () => c,
        Iz: () => y,
        MR: () => b,
        M_: () => g,
        Nc: () => u,
        O: () => l,
        Wq: () => f,
        YE: () => h,
        YF: () => a,
        YW: () => s,
        _z: () => p,
        d_: () => B,
        dm: () => I,
        fo: () => A,
        gH: () => d,
        j: () => E,
        kE: () => m,
        l3: () => x,
        nK: () => C,
        nM: () => w,
      });
      var n = r(57880),
        i = r(91149),
        o = r(80477);
      class s extends o.C {
        constructor({ docsPath: e }) {
          super(
            "A constructor was not found on the ABI.\nMake sure you are using the correct ABI and that the constructor exists on it.",
            { docsPath: e, name: "AbiConstructorNotFoundError" }
          );
        }
      }
      class a extends o.C {
        constructor({ docsPath: e }) {
          super(
            "Constructor arguments were provided (`args`), but a constructor parameters (`inputs`) were not found on the ABI.\nMake sure you are using the correct ABI, and that the `inputs` attribute on the constructor exists.",
            { docsPath: e, name: "AbiConstructorParamsNotFoundError" }
          );
        }
      }
      class c extends o.C {
        constructor({ data: e, params: t, size: r }) {
          super(`Data size of ${r} bytes is too small for given parameters.`, {
            metaMessages: [
              `Params: (${(0, n.A)(t, { includeName: !0 })})`,
              `Data:   ${e} (${r} bytes)`,
            ],
            name: "AbiDecodingDataSizeTooSmallError",
          }),
            Object.defineProperty(this, "data", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "params", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "size", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.data = e),
            (this.params = t),
            (this.size = r);
        }
      }
      class l extends o.C {
        constructor() {
          super('Cannot decode zero data ("0x") with ABI parameters.', {
            name: "AbiDecodingZeroDataError",
          });
        }
      }
      class u extends o.C {
        constructor({ expectedLength: e, givenLength: t, type: r }) {
          super(
            `ABI encoding array length mismatch for type ${r}.
Expected length: ${e}
Given length: ${t}`,
            { name: "AbiEncodingArrayLengthMismatchError" }
          );
        }
      }
      class d extends o.C {
        constructor({ expectedSize: e, value: t }) {
          super(
            `Size of bytes "${t}" (bytes${(0, i.E)(
              t
            )}) does not match expected size (bytes${e}).`,
            { name: "AbiEncodingBytesSizeMismatchError" }
          );
        }
      }
      class h extends o.C {
        constructor({ expectedLength: e, givenLength: t }) {
          super(
            `ABI encoding params/values length mismatch.
Expected length (params): ${e}
Given length (values): ${t}`,
            { name: "AbiEncodingLengthMismatchError" }
          );
        }
      }
      class f extends o.C {
        constructor(e, { docsPath: t }) {
          super(
            `Encoded error signature "${e}" not found on ABI.
Make sure you are using the correct ABI and that the error exists on it.
You can look up the decoded signature here: https://openchain.xyz/signatures?query=${e}.`,
            { docsPath: t, name: "AbiErrorSignatureNotFoundError" }
          ),
            Object.defineProperty(this, "signature", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.signature = e);
        }
      }
      class p extends o.C {
        constructor({ docsPath: e }) {
          super("Cannot extract event signature from empty topics.", {
            docsPath: e,
            name: "AbiEventSignatureEmptyTopicsError",
          });
        }
      }
      class m extends o.C {
        constructor(e, { docsPath: t }) {
          super(
            `Encoded event signature "${e}" not found on ABI.
Make sure you are using the correct ABI and that the event exists on it.
You can look up the signature here: https://openchain.xyz/signatures?query=${e}.`,
            { docsPath: t, name: "AbiEventSignatureNotFoundError" }
          );
        }
      }
      class g extends o.C {
        constructor(e, { docsPath: t } = {}) {
          super(
            `Event ${e ? `"${e}" ` : ""}not found on ABI.
Make sure you are using the correct ABI and that the event exists on it.`,
            { docsPath: t, name: "AbiEventNotFoundError" }
          );
        }
      }
      class y extends o.C {
        constructor(e, { docsPath: t } = {}) {
          super(
            `Function ${e ? `"${e}" ` : ""}not found on ABI.
Make sure you are using the correct ABI and that the function exists on it.`,
            { docsPath: t, name: "AbiFunctionNotFoundError" }
          );
        }
      }
      class b extends o.C {
        constructor(e, { docsPath: t }) {
          super(
            `Function "${e}" does not contain any \`outputs\` on ABI.
Cannot decode function result without knowing what the parameter types are.
Make sure you are using the correct ABI and that the function exists on it.`,
            { docsPath: t, name: "AbiFunctionOutputsNotFoundError" }
          );
        }
      }
      class w extends o.C {
        constructor(e, t) {
          super("Found ambiguous types in overloaded ABI items.", {
            metaMessages: [
              `\`${e.type}\` in \`${(0, n.B)(e.abiItem)}\`, and`,
              `\`${t.type}\` in \`${(0, n.B)(t.abiItem)}\``,
              "",
              "These types encode differently and cannot be distinguished at runtime.",
              "Remove one of the ambiguous items in the ABI.",
            ],
            name: "AbiItemAmbiguityError",
          });
        }
      }
      class v extends o.C {
        constructor({ expectedSize: e, givenSize: t }) {
          super(`Expected bytes${e}, got bytes${t}.`, {
            name: "BytesSizeMismatchError",
          });
        }
      }
      class A extends o.C {
        constructor({ abiItem: e, data: t, params: r, size: i }) {
          super(
            `Data size of ${i} bytes is too small for non-indexed event parameters.`,
            {
              metaMessages: [
                `Params: (${(0, n.A)(r, { includeName: !0 })})`,
                `Data:   ${t} (${i} bytes)`,
              ],
              name: "DecodeLogDataMismatch",
            }
          ),
            Object.defineProperty(this, "abiItem", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "data", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "params", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "size", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.abiItem = e),
            (this.data = t),
            (this.params = r),
            (this.size = i);
        }
      }
      class x extends o.C {
        constructor({ abiItem: e, param: t }) {
          super(
            `Expected a topic for indexed event parameter${
              t.name ? ` "${t.name}"` : ""
            } on event "${(0, n.B)(e, { includeName: !0 })}".`,
            { name: "DecodeLogTopicsMismatch" }
          ),
            Object.defineProperty(this, "abiItem", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.abiItem = e);
        }
      }
      class C extends o.C {
        constructor(e, { docsPath: t }) {
          super(
            `Type "${e}" is not a valid encoding type.
Please provide a valid ABI type.`,
            { docsPath: t, name: "InvalidAbiEncodingType" }
          );
        }
      }
      class E extends o.C {
        constructor(e, { docsPath: t }) {
          super(
            `Type "${e}" is not a valid decoding type.
Please provide a valid ABI type.`,
            { docsPath: t, name: "InvalidAbiDecodingType" }
          );
        }
      }
      class I extends o.C {
        constructor(e) {
          super(`Value "${e}" is not a valid array.`, {
            name: "InvalidArrayError",
          });
        }
      }
      class B extends o.C {
        constructor(e) {
          super(
            `"${e}" is not a valid definition type.
Valid types: "function", "event", "error"`,
            { name: "InvalidDefinitionTypeError" }
          );
        }
      }
    },
    66734: (e, t, r) => {
      "use strict";
      r.d(t, { T: () => i, Z: () => o });
      var n = r(80477);
      class i extends n.C {
        constructor({ docsPath: e } = {}) {
          super(
            "Could not find an Account to execute with this Action.\nPlease provide an Account with the `account` argument on the Action, or by supplying an `account` to the Client.",
            { docsPath: e, docsSlug: "account", name: "AccountNotFoundError" }
          );
        }
      }
      class o extends n.C {
        constructor({ docsPath: e, metaMessages: t, type: r }) {
          super(`Account type "${r}" is not supported.`, {
            docsPath: e,
            metaMessages: t,
            name: "AccountTypeNotSupportedError",
          });
        }
      }
    },
    61117: (e, t, r) => {
      "use strict";
      r.d(t, { M: () => i });
      var n = r(80477);
      class i extends n.C {
        constructor({ address: e }) {
          super(`Address "${e}" is invalid.`, {
            metaMessages: [
              "- Address must be a hex value of 20 bytes (40 hex characters).",
              "- Address must match its checksum counterpart.",
            ],
            name: "InvalidAddressError",
          });
        }
      }
    },
    80477: (e, t, r) => {
      "use strict";
      r.d(t, { C: () => o });
      let n = "2.21.47",
        i = {
          getDocsUrl: ({ docsBaseUrl: e, docsPath: t = "", docsSlug: r }) =>
            t ? `${e ?? "https://viem.sh"}${t}${r ? `#${r}` : ""}` : void 0,
          version: `viem@${n}`,
        };
      class o extends Error {
        constructor(e, t = {}) {
          let r =
              t.cause instanceof o
                ? t.cause.details
                : t.cause?.message
                ? t.cause.message
                : t.details,
            s = (t.cause instanceof o && t.cause.docsPath) || t.docsPath,
            a = i.getDocsUrl?.({ ...t, docsPath: s });
          super(
            [
              e || "An error occurred.",
              "",
              ...(t.metaMessages ? [...t.metaMessages, ""] : []),
              ...(a ? [`Docs: ${a}`] : []),
              ...(r ? [`Details: ${r}`] : []),
              ...(i.version ? [`Version: ${i.version}`] : []),
            ].join("\n"),
            t.cause ? { cause: t.cause } : void 0
          ),
            Object.defineProperty(this, "details", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "docsPath", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "metaMessages", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "shortMessage", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "version", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "BaseError",
            }),
            (this.details = r),
            (this.docsPath = s),
            (this.metaMessages = t.metaMessages),
            (this.name = t.name ?? this.name),
            (this.shortMessage = e),
            (this.version = n);
        }
        walk(e) {
          return (function e(t, r) {
            return r?.(t)
              ? t
              : t && "object" == typeof t && "cause" in t && void 0 !== t.cause
              ? e(t.cause, r)
              : r
              ? null
              : t;
          })(this, e);
        }
      }
    },
    20624: (e, t, r) => {
      "use strict";
      r.d(t, { PK: () => c, iq: () => o, uP: () => a, zF: () => s });
      var n = r(6999),
        i = r(80477);
      class o extends i.C {
        constructor({ maxSize: e, size: t }) {
          super("Blob size is too large.", {
            metaMessages: [`Max: ${e} bytes`, `Given: ${t} bytes`],
            name: "BlobSizeTooLargeError",
          });
        }
      }
      class s extends i.C {
        constructor() {
          super("Blob data must not be empty.", { name: "EmptyBlobError" });
        }
      }
      class a extends i.C {
        constructor({ hash: e, size: t }) {
          super(`Versioned hash "${e}" size is invalid.`, {
            metaMessages: ["Expected: 32", `Received: ${t}`],
            name: "InvalidVersionedHashSizeError",
          });
        }
      }
      class c extends i.C {
        constructor({ hash: e, version: t }) {
          super(`Versioned hash "${e}" version is invalid.`, {
            metaMessages: [`Expected: ${n.E}`, `Received: ${t}`],
            name: "InvalidVersionedHashVersionError",
          });
        }
      }
    },
    62496: (e, t, r) => {
      "use strict";
      r.d(t, { l: () => i });
      var n = r(80477);
      class i extends n.C {
        constructor({ blockHash: e, blockNumber: t }) {
          let r = "Block";
          e && (r = `Block at hash "${e}"`),
            t && (r = `Block at number "${t}"`),
            super(`${r} could not be found.`, { name: "BlockNotFoundError" });
        }
      }
    },
    89780: (e, t, r) => {
      "use strict";
      r.d(t, {
        EH: () => o,
        YE: () => a,
        jF: () => s,
        qD: () => c,
        rj: () => i,
      });
      var n = r(80477);
      class i extends n.C {
        constructor({ blockNumber: e, chain: t, contract: r }) {
          super(`Chain "${t.name}" does not support contract "${r.name}".`, {
            metaMessages: [
              "This could be due to any of the following:",
              ...(e && r.blockCreated && r.blockCreated > e
                ? [
                    `- The contract "${r.name}" was not deployed until block ${r.blockCreated} (current block ${e}).`,
                  ]
                : [
                    `- The chain does not have the contract "${r.name}" configured.`,
                  ]),
            ],
            name: "ChainDoesNotSupportContract",
          });
        }
      }
      class o extends n.C {
        constructor({ chain: e, currentChainId: t }) {
          super(
            `The current chain of the wallet (id: ${t}) does not match the target chain for the transaction (id: ${e.id} – ${e.name}).`,
            {
              metaMessages: [
                `Current Chain ID:  ${t}`,
                `Expected Chain ID: ${e.id} – ${e.name}`,
              ],
              name: "ChainMismatchError",
            }
          );
        }
      }
      class s extends n.C {
        constructor() {
          super(
            "No chain was provided to the request.\nPlease provide a chain with the `chain` argument on the Action, or by supplying a `chain` to WalletClient.",
            { name: "ChainNotFoundError" }
          );
        }
      }
      class a extends n.C {
        constructor() {
          super("No chain was provided to the Client.", {
            name: "ClientChainNotConfiguredError",
          });
        }
      }
      class c extends n.C {
        constructor({ chainId: e }) {
          super(
            "number" == typeof e
              ? `Chain ID "${e}" is invalid.`
              : "Chain ID is invalid.",
            { name: "InvalidChainIdError" }
          );
        }
      }
    },
    88085: (e, t, r) => {
      "use strict";
      r.d(t, {
        zX: () => y,
        bG: () => b,
        M: () => w,
        rR: () => v,
        Po: () => A,
        $S: () => x,
      });
      var n = r(98722),
        i = r(4382),
        o = r(17169),
        s = r(57880),
        a = r(66692);
      function c({
        abiItem: e,
        args: t,
        includeFunctionName: r = !0,
        includeName: n = !1,
      }) {
        if ("name" in e && "inputs" in e && e.inputs)
          return `${r ? e.name : ""}(${e.inputs
            .map(
              (e, r) =>
                `${n && e.name ? `${e.name}: ` : ""}${
                  "object" == typeof t[r] ? (0, a.A)(t[r]) : t[r]
                }`
            )
            .join(", ")})`;
      }
      var l = r(4617),
        u = r(69595),
        d = r(18773),
        h = r(36991),
        f = r(80477),
        p = r(56044),
        m = r(45757),
        g = r(9740);
      class y extends f.C {
        constructor(
          e,
          {
            account: t,
            docsPath: r,
            chain: i,
            data: o,
            gas: s,
            gasPrice: a,
            maxFeePerGas: c,
            maxPriorityFeePerGas: l,
            nonce: h,
            to: f,
            value: g,
            stateOverride: y,
          }
        ) {
          let b = t ? (0, n.J)(t) : void 0,
            w = (0, m.aO)({
              from: b?.address,
              to: f,
              value:
                void 0 !== g &&
                `${(0, u.c)(g)} ${i?.nativeCurrency?.symbol || "ETH"}`,
              data: o,
              gas: s,
              gasPrice: void 0 !== a && `${(0, d.Q)(a)} gwei`,
              maxFeePerGas: void 0 !== c && `${(0, d.Q)(c)} gwei`,
              maxPriorityFeePerGas: void 0 !== l && `${(0, d.Q)(l)} gwei`,
              nonce: h,
            });
          y &&
            (w += `
${(0, p.uj)(y)}`),
            super(e.shortMessage, {
              cause: e,
              docsPath: r,
              metaMessages: [
                ...(e.metaMessages ? [...e.metaMessages, " "] : []),
                "Raw Call Arguments:",
                w,
              ].filter(Boolean),
              name: "CallExecutionError",
            }),
            Object.defineProperty(this, "cause", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.cause = e);
        }
      }
      class b extends f.C {
        constructor(
          e,
          {
            abi: t,
            args: r,
            contractAddress: n,
            docsPath: i,
            functionName: o,
            sender: a,
          }
        ) {
          let u = (0, l.iY)({ abi: t, args: r, name: o }),
            d = u
              ? c({
                  abiItem: u,
                  args: r,
                  includeFunctionName: !1,
                  includeName: !1,
                })
              : void 0,
            h = u ? (0, s.B)(u, { includeName: !0 }) : void 0,
            f = (0, m.aO)({
              address: n && (0, g.R)(n),
              function: h,
              args:
                d &&
                "()" !== d &&
                `${[...Array(o?.length ?? 0).keys()]
                  .map(() => " ")
                  .join("")}${d}`,
              sender: a,
            });
          super(
            e.shortMessage ||
              `An unknown error occurred while executing the contract function "${o}".`,
            {
              cause: e,
              docsPath: i,
              metaMessages: [
                ...(e.metaMessages ? [...e.metaMessages, " "] : []),
                f && "Contract Call:",
                f,
              ].filter(Boolean),
              name: "ContractFunctionExecutionError",
            }
          ),
            Object.defineProperty(this, "abi", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "args", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "cause", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "contractAddress", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "formattedArgs", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "functionName", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "sender", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.abi = t),
            (this.args = r),
            (this.cause = e),
            (this.contractAddress = n),
            (this.functionName = o),
            (this.sender = a);
        }
      }
      class w extends f.C {
        constructor({ abi: e, data: t, functionName: r, message: n }) {
          let a, l, u, d, f;
          if (t && "0x" !== t)
            try {
              let {
                abiItem: r,
                errorName: n,
                args: a,
              } = (f = (0, o.W)({ abi: e, data: t }));
              if ("Error" === n) u = a[0];
              else if ("Panic" === n) {
                let [e] = a;
                u = i.fD[e];
              } else {
                let e = r ? (0, s.B)(r, { includeName: !0 }) : void 0,
                  t =
                    r && a
                      ? c({
                          abiItem: r,
                          args: a,
                          includeFunctionName: !1,
                          includeName: !1,
                        })
                      : void 0;
                l = [
                  e ? `Error: ${e}` : "",
                  t && "()" !== t
                    ? `       ${[...Array(n?.length ?? 0).keys()]
                        .map(() => " ")
                        .join("")}${t}`
                    : "",
                ];
              }
            } catch (e) {
              a = e;
            }
          else n && (u = n);
          a instanceof h.Wq &&
            ((d = a.signature),
            (l = [
              `Unable to decode signature "${d}" as it was not found on the provided ABI.`,
              "Make sure you are using the correct ABI and that the error exists on it.",
              `You can look up the decoded signature here: https://openchain.xyz/signatures?query=${d}.`,
            ])),
            super(
              (u && "execution reverted" !== u) || d
                ? [
                    `The contract function "${r}" reverted with the following ${
                      d ? "signature" : "reason"
                    }:`,
                    u || d,
                  ].join("\n")
                : `The contract function "${r}" reverted.`,
              {
                cause: a,
                metaMessages: l,
                name: "ContractFunctionRevertedError",
              }
            ),
            Object.defineProperty(this, "data", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "reason", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "signature", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.data = f),
            (this.reason = u),
            (this.signature = d);
        }
      }
      class v extends f.C {
        constructor({ functionName: e }) {
          super(`The contract function "${e}" returned no data ("0x").`, {
            metaMessages: [
              "This could be due to any of the following:",
              `  - The contract does not have the function "${e}",`,
              "  - The parameters passed to the contract function may be invalid, or",
              "  - The address is not a contract.",
            ],
            name: "ContractFunctionZeroDataError",
          });
        }
      }
      class A extends f.C {
        constructor({ factory: e }) {
          super(
            `Deployment for counterfactual contract call failed${
              e ? ` for factory "${e}".` : ""
            }`,
            {
              metaMessages: [
                "Please ensure:",
                "- The `factory` is a valid contract deployment factory (ie. Create2 Factory, ERC-4337 Factory, etc).",
                "- The `factoryData` is a valid encoded function call for contract deployment function on the factory.",
              ],
              name: "CounterfactualDeploymentFailedError",
            }
          );
        }
      }
      class x extends f.C {
        constructor({ data: e, message: t }) {
          super(t || "", { name: "RawContractError" }),
            Object.defineProperty(this, "code", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: 3,
            }),
            Object.defineProperty(this, "data", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.data = e);
        }
      }
    },
    90305: (e, t, r) => {
      "use strict";
      r.d(t, { B4: () => i, SK: () => o, hX: () => s });
      var n = r(80477);
      class i extends n.C {
        constructor({ offset: e }) {
          super(`Offset \`${e}\` cannot be negative.`, {
            name: "NegativeOffsetError",
          });
        }
      }
      class o extends n.C {
        constructor({ length: e, position: t }) {
          super(
            `Position \`${t}\` is out of bounds (\`0 < position < ${e}\`).`,
            { name: "PositionOutOfBoundsError" }
          );
        }
      }
      class s extends n.C {
        constructor({ count: e, limit: t }) {
          super(
            `Recursive read limit of \`${t}\` exceeded (recursive read count: \`${e}\`).`,
            { name: "RecursiveReadLimitExceededError" }
          );
        }
      }
    },
    57643: (e, t, r) => {
      "use strict";
      r.d(t, { Fl: () => o, NV: () => s, ii: () => i });
      var n = r(80477);
      class i extends n.C {
        constructor({ offset: e, position: t, size: r }) {
          super(
            `Slice ${
              "start" === t ? "starting" : "ending"
            } at offset "${e}" is out-of-bounds (size: ${r}).`,
            { name: "SliceOffsetOutOfBoundsError" }
          );
        }
      }
      class o extends n.C {
        constructor({ size: e, targetSize: t, type: r }) {
          super(
            `${r.charAt(0).toUpperCase()}${r
              .slice(1)
              .toLowerCase()} size (${e}) exceeds padding size (${t}).`,
            { name: "SizeExceedsPaddingSizeError" }
          );
        }
      }
      class s extends n.C {
        constructor({ size: e, targetSize: t, type: r }) {
          super(
            `${r.charAt(0).toUpperCase()}${r
              .slice(1)
              .toLowerCase()} is expected to be ${t} ${r} long, but is ${e} ${r} long.`,
            { name: "InvalidBytesLengthError" }
          );
        }
      }
    },
    93970: (e, t, r) => {
      "use strict";
      r.d(t, { H2: () => s, Ty: () => i, u: () => a, xO: () => o });
      var n = r(80477);
      class i extends n.C {
        constructor({ max: e, min: t, signed: r, size: n, value: i }) {
          super(
            `Number "${i}" is not in safe ${
              n ? `${8 * n}-bit ${r ? "signed" : "unsigned"} ` : ""
            }integer range ${e ? `(${t} to ${e})` : `(above ${t})`}`,
            { name: "IntegerOutOfRangeError" }
          );
        }
      }
      class o extends n.C {
        constructor(e) {
          super(
            `Bytes value "${e}" is not a valid boolean. The bytes array must contain a single byte of either a 0 or 1 value.`,
            { name: "InvalidBytesBooleanError" }
          );
        }
      }
      class s extends n.C {
        constructor(e) {
          super(
            `Hex value "${e}" is not a valid boolean. The hex value must be "0x0" (false) or "0x1" (true).`,
            { name: "InvalidHexBooleanError" }
          );
        }
      }
      class a extends n.C {
        constructor({ givenSize: e, maxSize: t }) {
          super(`Size cannot exceed ${t} bytes. Given size: ${e} bytes.`, {
            name: "SizeOverflowError",
          });
        }
      }
    },
    62333: (e, t, r) => {
      "use strict";
      r.d(t, { RR: () => a, pw: () => s, sM: () => o });
      var n = r(18773),
        i = r(80477);
      class o extends i.C {
        constructor() {
          super("`baseFeeMultiplier` must be greater than 1.", {
            name: "BaseFeeScalarError",
          });
        }
      }
      class s extends i.C {
        constructor() {
          super("Chain does not support EIP-1559 fees.", {
            name: "Eip1559FeesNotSupportedError",
          });
        }
      }
      class a extends i.C {
        constructor({ maxPriorityFeePerGas: e }) {
          super(
            `\`maxFeePerGas\` cannot be less than the \`maxPriorityFeePerGas\` (${(0,
            n.Q)(e)} gwei).`,
            { name: "MaxFeePerGasTooLowError" }
          );
        }
      }
    },
    87939: (e, t, r) => {
      "use strict";
      r.d(t, {
        A7: () => o,
        BG: () => s,
        Fo: () => f,
        K0: () => c,
        Oh: () => l,
        RM: () => g,
        jj: () => a,
        k5: () => d,
        lN: () => m,
        lY: () => h,
        uC: () => p,
        vW: () => u,
      });
      var n = r(18773),
        i = r(80477);
      class o extends i.C {
        constructor({ cause: e, message: t } = {}) {
          let r = t
            ?.replace("execution reverted: ", "")
            ?.replace("execution reverted", "");
          super(
            `Execution reverted ${
              r ? `with reason: ${r}` : "for an unknown reason"
            }.`,
            { cause: e, name: "ExecutionRevertedError" }
          );
        }
      }
      Object.defineProperty(o, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 3,
      }),
        Object.defineProperty(o, "nodeMessage", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: /execution reverted/,
        });
      class s extends i.C {
        constructor({ cause: e, maxFeePerGas: t } = {}) {
          super(
            `The fee cap (\`maxFeePerGas\`${
              t ? ` = ${(0, n.Q)(t)} gwei` : ""
            }) cannot be higher than the maximum allowed value (2^256-1).`,
            { cause: e, name: "FeeCapTooHighError" }
          );
        }
      }
      Object.defineProperty(s, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value:
          /max fee per gas higher than 2\^256-1|fee cap higher than 2\^256-1/,
      });
      class a extends i.C {
        constructor({ cause: e, maxFeePerGas: t } = {}) {
          super(
            `The fee cap (\`maxFeePerGas\`${
              t ? ` = ${(0, n.Q)(t)}` : ""
            } gwei) cannot be lower than the block base fee.`,
            { cause: e, name: "FeeCapTooLowError" }
          );
        }
      }
      Object.defineProperty(a, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value:
          /max fee per gas less than block base fee|fee cap less than block base fee|transaction is outdated/,
      });
      class c extends i.C {
        constructor({ cause: e, nonce: t } = {}) {
          super(
            `Nonce provided for the transaction ${
              t ? `(${t}) ` : ""
            }is higher than the next one expected.`,
            { cause: e, name: "NonceTooHighError" }
          );
        }
      }
      Object.defineProperty(c, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /nonce too high/,
      });
      class l extends i.C {
        constructor({ cause: e, nonce: t } = {}) {
          super(
            `Nonce provided for the transaction ${
              t ? `(${t}) ` : ""
            }is lower than the current nonce of the account.
Try increasing the nonce or find the latest nonce with \`getTransactionCount\`.`,
            { cause: e, name: "NonceTooLowError" }
          );
        }
      }
      Object.defineProperty(l, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /nonce too low|transaction already imported|already known/,
      });
      class u extends i.C {
        constructor({ cause: e, nonce: t } = {}) {
          super(
            `Nonce provided for the transaction ${
              t ? `(${t}) ` : ""
            }exceeds the maximum allowed nonce.`,
            { cause: e, name: "NonceMaxValueError" }
          );
        }
      }
      Object.defineProperty(u, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /nonce has max value/,
      });
      class d extends i.C {
        constructor({ cause: e } = {}) {
          super(
            "The total cost (gas * gas fee + value) of executing this transaction exceeds the balance of the account.",
            {
              cause: e,
              metaMessages: [
                "This error could arise when the account does not have enough funds to:",
                " - pay for the total gas fee,",
                " - pay for the value to send.",
                " ",
                "The cost of the transaction is calculated as `gas * gas fee + value`, where:",
                " - `gas` is the amount of gas needed for transaction to execute,",
                " - `gas fee` is the gas fee,",
                " - `value` is the amount of ether to send to the recipient.",
              ],
              name: "InsufficientFundsError",
            }
          );
        }
      }
      Object.defineProperty(d, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /insufficient funds|exceeds transaction sender account balance/,
      });
      class h extends i.C {
        constructor({ cause: e, gas: t } = {}) {
          super(
            `The amount of gas ${
              t ? `(${t}) ` : ""
            }provided for the transaction exceeds the limit allowed for the block.`,
            { cause: e, name: "IntrinsicGasTooHighError" }
          );
        }
      }
      Object.defineProperty(h, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /intrinsic gas too high|gas limit reached/,
      });
      class f extends i.C {
        constructor({ cause: e, gas: t } = {}) {
          super(
            `The amount of gas ${
              t ? `(${t}) ` : ""
            }provided for the transaction is too low.`,
            { cause: e, name: "IntrinsicGasTooLowError" }
          );
        }
      }
      Object.defineProperty(f, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /intrinsic gas too low/,
      });
      class p extends i.C {
        constructor({ cause: e }) {
          super("The transaction type is not supported for this chain.", {
            cause: e,
            name: "TransactionTypeNotSupportedError",
          });
        }
      }
      Object.defineProperty(p, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: /transaction type not valid/,
      });
      class m extends i.C {
        constructor({
          cause: e,
          maxPriorityFeePerGas: t,
          maxFeePerGas: r,
        } = {}) {
          super(
            `The provided tip (\`maxPriorityFeePerGas\`${
              t ? ` = ${(0, n.Q)(t)} gwei` : ""
            }) cannot be higher than the fee cap (\`maxFeePerGas\`${
              r ? ` = ${(0, n.Q)(r)} gwei` : ""
            }).`,
            { cause: e, name: "TipAboveFeeCapError" }
          );
        }
      }
      Object.defineProperty(m, "nodeMessage", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value:
          /max priority fee per gas higher than max fee per gas|tip higher than fee cap/,
      });
      class g extends i.C {
        constructor({ cause: e }) {
          super(`An error occurred while executing: ${e?.shortMessage}`, {
            cause: e,
            name: "UnknownNodeError",
          });
        }
      }
    },
    40928: (e, t, r) => {
      "use strict";
      r.d(t, { Ci: () => s, J8: () => a, MU: () => c });
      var n = r(66692),
        i = r(80477),
        o = r(9740);
      class s extends i.C {
        constructor({
          body: e,
          cause: t,
          details: r,
          headers: i,
          status: s,
          url: a,
        }) {
          super("HTTP request failed.", {
            cause: t,
            details: r,
            metaMessages: [
              s && `Status: ${s}`,
              `URL: ${(0, o.I)(a)}`,
              e && `Request body: ${(0, n.A)(e)}`,
            ].filter(Boolean),
            name: "HttpRequestError",
          }),
            Object.defineProperty(this, "body", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "headers", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "status", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "url", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.body = e),
            (this.headers = i),
            (this.status = s),
            (this.url = a);
        }
      }
      class a extends i.C {
        constructor({ body: e, error: t, url: r }) {
          super("RPC Request failed.", {
            cause: t,
            details: t.message,
            metaMessages: [
              `URL: ${(0, o.I)(r)}`,
              `Request body: ${(0, n.A)(e)}`,
            ],
            name: "RpcRequestError",
          }),
            Object.defineProperty(this, "code", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.code = t.code);
        }
      }
      class c extends i.C {
        constructor({ body: e, url: t }) {
          super("The request took too long to respond.", {
            details: "The request timed out.",
            metaMessages: [
              `URL: ${(0, o.I)(t)}`,
              `Request body: ${(0, n.A)(e)}`,
            ],
            name: "TimeoutError",
          });
        }
      }
    },
    76790: (e, t, r) => {
      "use strict";
      r.d(t, {
        CL: () => c,
        D5: () => u,
        Di: () => h,
        Gi: () => l,
        MI: () => I,
        RV: () => x,
        Sf: () => A,
        XU: () => a,
        YW: () => m,
        ab: () => g,
        bq: () => d,
        ch: () => E,
        hA: () => f,
        qZ: () => p,
        s0: () => y,
        sV: () => v,
        vx: () => w,
        xQ: () => b,
        xq: () => C,
      });
      var n = r(80477),
        i = r(40928);
      class o extends n.C {
        constructor(
          e,
          { code: t, docsPath: r, metaMessages: n, name: o, shortMessage: s }
        ) {
          super(s, {
            cause: e,
            docsPath: r,
            metaMessages: n || e?.metaMessages,
            name: o || "RpcError",
          }),
            Object.defineProperty(this, "code", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.name = o || e.name),
            (this.code = e instanceof i.J8 ? e.code : t ?? -1);
        }
      }
      class s extends o {
        constructor(e, t) {
          super(e, t),
            Object.defineProperty(this, "data", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.data = t.data);
        }
      }
      class a extends o {
        constructor(e) {
          super(e, {
            code: a.code,
            name: "ParseRpcError",
            shortMessage:
              "Invalid JSON was received by the server. An error occurred on the server while parsing the JSON text.",
          });
        }
      }
      Object.defineProperty(a, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32700,
      });
      class c extends o {
        constructor(e) {
          super(e, {
            code: c.code,
            name: "InvalidRequestRpcError",
            shortMessage: "JSON is not a valid request object.",
          });
        }
      }
      Object.defineProperty(c, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32600,
      });
      class l extends o {
        constructor(e, { method: t } = {}) {
          super(e, {
            code: l.code,
            name: "MethodNotFoundRpcError",
            shortMessage: `The method${
              t ? ` "${t}"` : ""
            } does not exist / is not available.`,
          });
        }
      }
      Object.defineProperty(l, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32601,
      });
      class u extends o {
        constructor(e) {
          super(e, {
            code: u.code,
            name: "InvalidParamsRpcError",
            shortMessage:
              "Invalid parameters were provided to the RPC method.\nDouble check you have provided the correct parameters.",
          });
        }
      }
      Object.defineProperty(u, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32602,
      });
      class d extends o {
        constructor(e) {
          super(e, {
            code: d.code,
            name: "InternalRpcError",
            shortMessage: "An internal error was received.",
          });
        }
      }
      Object.defineProperty(d, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32603,
      });
      class h extends o {
        constructor(e) {
          super(e, {
            code: h.code,
            name: "InvalidInputRpcError",
            shortMessage:
              "Missing or invalid parameters.\nDouble check you have provided the correct parameters.",
          });
        }
      }
      Object.defineProperty(h, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32e3,
      });
      class f extends o {
        constructor(e) {
          super(e, {
            code: f.code,
            name: "ResourceNotFoundRpcError",
            shortMessage: "Requested resource not found.",
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ResourceNotFoundRpcError",
            });
        }
      }
      Object.defineProperty(f, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32001,
      });
      class p extends o {
        constructor(e) {
          super(e, {
            code: p.code,
            name: "ResourceUnavailableRpcError",
            shortMessage: "Requested resource not available.",
          });
        }
      }
      Object.defineProperty(p, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32002,
      });
      class m extends o {
        constructor(e) {
          super(e, {
            code: m.code,
            name: "TransactionRejectedRpcError",
            shortMessage: "Transaction creation failed.",
          });
        }
      }
      Object.defineProperty(m, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32003,
      });
      class g extends o {
        constructor(e, { method: t } = {}) {
          super(e, {
            code: g.code,
            name: "MethodNotSupportedRpcError",
            shortMessage: `Method${t ? ` "${t}"` : ""} is not implemented.`,
          });
        }
      }
      Object.defineProperty(g, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32004,
      });
      class y extends o {
        constructor(e) {
          super(e, {
            code: y.code,
            name: "LimitExceededRpcError",
            shortMessage: "Request exceeds defined limit.",
          });
        }
      }
      Object.defineProperty(y, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32005,
      });
      class b extends o {
        constructor(e) {
          super(e, {
            code: b.code,
            name: "JsonRpcVersionUnsupportedError",
            shortMessage: "Version of JSON-RPC protocol is not supported.",
          });
        }
      }
      Object.defineProperty(b, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: -32006,
      });
      class w extends s {
        constructor(e) {
          super(e, {
            code: w.code,
            name: "UserRejectedRequestError",
            shortMessage: "User rejected the request.",
          });
        }
      }
      Object.defineProperty(w, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 4001,
      });
      class v extends s {
        constructor(e) {
          super(e, {
            code: v.code,
            name: "UnauthorizedProviderError",
            shortMessage:
              "The requested method and/or account has not been authorized by the user.",
          });
        }
      }
      Object.defineProperty(v, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 4100,
      });
      class A extends s {
        constructor(e, { method: t } = {}) {
          super(e, {
            code: A.code,
            name: "UnsupportedProviderMethodError",
            shortMessage: `The Provider does not support the requested method${
              t ? ` " ${t}"` : ""
            }.`,
          });
        }
      }
      Object.defineProperty(A, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 4200,
      });
      class x extends s {
        constructor(e) {
          super(e, {
            code: x.code,
            name: "ProviderDisconnectedError",
            shortMessage: "The Provider is disconnected from all chains.",
          });
        }
      }
      Object.defineProperty(x, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 4900,
      });
      class C extends s {
        constructor(e) {
          super(e, {
            code: C.code,
            name: "ChainDisconnectedError",
            shortMessage:
              "The Provider is not connected to the requested chain.",
          });
        }
      }
      Object.defineProperty(C, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 4901,
      });
      class E extends s {
        constructor(e) {
          super(e, {
            code: E.code,
            name: "SwitchChainError",
            shortMessage: "An error occurred when attempting to switch chain.",
          });
        }
      }
      Object.defineProperty(E, "code", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: 4902,
      });
      class I extends o {
        constructor(e) {
          super(e, {
            name: "UnknownRpcError",
            shortMessage: "An unknown RPC error occurred.",
          });
        }
      }
    },
    56044: (e, t, r) => {
      "use strict";
      r.d(t, { Hi: () => i, ft: () => o, uj: () => a });
      var n = r(80477);
      class i extends n.C {
        constructor({ address: e }) {
          super(`State for account "${e}" is set multiple times.`, {
            name: "AccountStateConflictError",
          });
        }
      }
      class o extends n.C {
        constructor() {
          super("state and stateDiff are set on the same account.", {
            name: "StateAssignmentConflictError",
          });
        }
      }
      function s(e) {
        return e.reduce(
          (e, { slot: t, value: r }) => `${e}        ${t}: ${r}
`,
          ""
        );
      }
      function a(e) {
        return e
          .reduce((e, { address: t, ...r }) => {
            let n = `${e}    ${t}:
`;
            return (
              r.nonce &&
                (n += `      nonce: ${r.nonce}
`),
              r.balance &&
                (n += `      balance: ${r.balance}
`),
              r.code &&
                (n += `      code: ${r.code}
`),
              r.state && ((n += "      state:\n"), (n += s(r.state))),
              r.stateDiff &&
                ((n += "      stateDiff:\n"), (n += s(r.stateDiff))),
              n
            );
          }, "  State Override:\n")
          .slice(0, -1);
      }
    },
    45757: (e, t, r) => {
      "use strict";
      r.d(t, {
        $s: () => d,
        Kc: () => f,
        Kz: () => h,
        Vg: () => l,
        WA: () => p,
        aO: () => s,
        fZ: () => u,
        n3: () => a,
        zW: () => c,
      });
      var n = r(69595),
        i = r(18773),
        o = r(80477);
      function s(e) {
        let t = Object.entries(e)
            .map(([e, t]) => (void 0 === t || !1 === t ? null : [e, t]))
            .filter(Boolean),
          r = t.reduce((e, [t]) => Math.max(e, t.length), 0);
        return t.map(([e, t]) => `  ${`${e}:`.padEnd(r + 1)}  ${t}`).join("\n");
      }
      class a extends o.C {
        constructor() {
          super(
            "Cannot specify both a `gasPrice` and a `maxFeePerGas`/`maxPriorityFeePerGas`.\nUse `maxFeePerGas`/`maxPriorityFeePerGas` for EIP-1559 compatible networks, and `gasPrice` for others.",
            { name: "FeeConflictError" }
          );
        }
      }
      class c extends o.C {
        constructor({ v: e }) {
          super(`Invalid \`v\` value "${e}". Expected 27 or 28.`, {
            name: "InvalidLegacyVError",
          });
        }
      }
      class l extends o.C {
        constructor({ transaction: e }) {
          super("Cannot infer a transaction type from provided transaction.", {
            metaMessages: [
              "Provided Transaction:",
              "{",
              s(e),
              "}",
              "",
              "To infer the type, either provide:",
              "- a `type` to the Transaction, or",
              "- an EIP-1559 Transaction with `maxFeePerGas`, or",
              "- an EIP-2930 Transaction with `gasPrice` & `accessList`, or",
              "- an EIP-4844 Transaction with `blobs`, `blobVersionedHashes`, `sidecars`, or",
              "- an EIP-7702 Transaction with `authorizationList`, or",
              "- a Legacy Transaction with `gasPrice`",
            ],
            name: "InvalidSerializableTransactionError",
          });
        }
      }
      class u extends o.C {
        constructor({ storageKey: e }) {
          super(
            `Size for storage key "${e}" is invalid. Expected 32 bytes. Got ${Math.floor(
              (e.length - 2) / 2
            )} bytes.`,
            { name: "InvalidStorageKeySizeError" }
          );
        }
      }
      class d extends o.C {
        constructor(
          e,
          {
            account: t,
            docsPath: r,
            chain: o,
            data: a,
            gas: c,
            gasPrice: l,
            maxFeePerGas: u,
            maxPriorityFeePerGas: d,
            nonce: h,
            to: f,
            value: p,
          }
        ) {
          super(e.shortMessage, {
            cause: e,
            docsPath: r,
            metaMessages: [
              ...(e.metaMessages ? [...e.metaMessages, " "] : []),
              "Request Arguments:",
              s({
                chain: o && `${o?.name} (id: ${o?.id})`,
                from: t?.address,
                to: f,
                value:
                  void 0 !== p &&
                  `${(0, n.c)(p)} ${o?.nativeCurrency?.symbol || "ETH"}`,
                data: a,
                gas: c,
                gasPrice: void 0 !== l && `${(0, i.Q)(l)} gwei`,
                maxFeePerGas: void 0 !== u && `${(0, i.Q)(u)} gwei`,
                maxPriorityFeePerGas: void 0 !== d && `${(0, i.Q)(d)} gwei`,
                nonce: h,
              }),
            ].filter(Boolean),
            name: "TransactionExecutionError",
          }),
            Object.defineProperty(this, "cause", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.cause = e);
        }
      }
      class h extends o.C {
        constructor({
          blockHash: e,
          blockNumber: t,
          blockTag: r,
          hash: n,
          index: i,
        }) {
          let o = "Transaction";
          r &&
            void 0 !== i &&
            (o = `Transaction at block time "${r}" at index "${i}"`),
            e &&
              void 0 !== i &&
              (o = `Transaction at block hash "${e}" at index "${i}"`),
            t &&
              void 0 !== i &&
              (o = `Transaction at block number "${t}" at index "${i}"`),
            n && (o = `Transaction with hash "${n}"`),
            super(`${o} could not be found.`, {
              name: "TransactionNotFoundError",
            });
        }
      }
      class f extends o.C {
        constructor({ hash: e }) {
          super(
            `Transaction receipt with hash "${e}" could not be found. The Transaction may not be processed on a block yet.`,
            { name: "TransactionReceiptNotFoundError" }
          );
        }
      }
      class p extends o.C {
        constructor({ hash: e }) {
          super(
            `Timed out while waiting for transaction with hash "${e}" to be confirmed.`,
            { name: "WaitForTransactionReceiptTimeoutError" }
          );
        }
      }
    },
    9740: (e, t, r) => {
      "use strict";
      r.d(t, { I: () => i, R: () => n });
      let n = (e) => e,
        i = (e) => e;
    },
    31281: (e, t, r) => {
      "use strict";
      r.d(t, { g: () => l });
      var n = r(29157),
        i = r(16704),
        o = r(76397),
        s = r(98979),
        a = r(15456),
        c = r(65978);
      async function l(e) {
        let { authorization: t, signature: r } = e;
        return (0, n.x)({
          hash: (function (e) {
            let { chainId: t, contractAddress: r, nonce: n, to: l } = e,
              u = (0, c.S)(
                (0, i.aP)([
                  "0x05",
                  (0, a.EQ)([
                    t ? (0, s.cK)(t) : "0x",
                    r,
                    n ? (0, s.cK)(n) : "0x",
                  ]),
                ])
              );
            return "bytes" === l ? (0, o.aT)(u) : u;
          })(t),
          signature: r ?? t,
        });
      }
    },
    68424: (e, t, r) => {
      "use strict";
      r.d(t, { n: () => m });
      var n = r(36991),
        i = r(40814),
        o = r(95389),
        s = r(91149),
        a = r(22162),
        c = r(67368),
        l = r(93970),
        u = r(45732),
        d = r(98979);
      function h(e, t = {}) {
        void 0 !== t.size && (0, u.Sl)(e, { size: t.size });
        let r = (0, d.My)(e, t);
        return (0, u.ME)(r, t);
      }
      var f = r(76397),
        p = r(46304);
      function m(e, t) {
        let r = "string" == typeof t ? (0, f.aT)(t) : t,
          m = (0, o.l)(r);
        if (0 === (0, s.E)(r) && e.length > 0) throw new n.O();
        if ((0, s.E)(t) && 32 > (0, s.E)(t))
          throw new n.Iy({
            data: "string" == typeof t ? t : (0, d.My)(t),
            params: e,
            size: (0, s.E)(t),
          });
        let y = 0,
          b = [];
        for (let t = 0; t < e.length; ++t) {
          let r = e[t];
          m.setPosition(y);
          let [o, s] = (function e(t, r, { staticPosition: o }) {
            let s = (0, p.k)(r.type);
            if (s) {
              let [n, i] = s;
              return (function (t, r, { length: n, staticPosition: i }) {
                if (!n) {
                  let n = i + h(t.readBytes(32)),
                    o = n + 32;
                  t.setPosition(n);
                  let s = h(t.readBytes(32)),
                    a = g(r),
                    c = 0,
                    l = [];
                  for (let n = 0; n < s; ++n) {
                    t.setPosition(o + (a ? 32 * n : c));
                    let [i, s] = e(t, r, { staticPosition: o });
                    (c += s), l.push(i);
                  }
                  return t.setPosition(i + 32), [l, 32];
                }
                if (g(r)) {
                  let o = i + h(t.readBytes(32)),
                    s = [];
                  for (let i = 0; i < n; ++i) {
                    t.setPosition(o + 32 * i);
                    let [n] = e(t, r, { staticPosition: o });
                    s.push(n);
                  }
                  return t.setPosition(i + 32), [s, 32];
                }
                let o = 0,
                  s = [];
                for (let a = 0; a < n; ++a) {
                  let [n, a] = e(t, r, { staticPosition: i + o });
                  (o += a), s.push(n);
                }
                return [s, o];
              })(t, { ...r, type: i }, { length: n, staticPosition: o });
            }
            if ("tuple" === r.type)
              return (function (t, r, { staticPosition: n }) {
                let i =
                    0 === r.components.length ||
                    r.components.some(({ name: e }) => !e),
                  o = i ? [] : {},
                  s = 0;
                if (g(r)) {
                  let a = n + h(t.readBytes(32));
                  for (let n = 0; n < r.components.length; ++n) {
                    let c = r.components[n];
                    t.setPosition(a + s);
                    let [l, u] = e(t, c, { staticPosition: a });
                    (s += u), (o[i ? n : c?.name] = l);
                  }
                  return t.setPosition(n + 32), [o, 32];
                }
                for (let a = 0; a < r.components.length; ++a) {
                  let c = r.components[a],
                    [l, u] = e(t, c, { staticPosition: n });
                  (o[i ? a : c?.name] = l), (s += u);
                }
                return [o, s];
              })(t, r, { staticPosition: o });
            if ("address" === r.type)
              return (function (e) {
                let t = e.readBytes(32);
                return [(0, i.o)((0, d.My)((0, a.A1)(t, -20))), 32];
              })(t);
            if ("bool" === r.type)
              return [
                (function (e, t = {}) {
                  let r = e;
                  if (
                    (void 0 !== t.size &&
                      ((0, u.Sl)(r, { size: t.size }), (r = (0, c.B)(r))),
                    r.length > 1 || r[0] > 1)
                  )
                    throw new l.xO(r);
                  return !!r[0];
                })(t.readBytes(32), { size: 32 }),
                32,
              ];
            if (r.type.startsWith("bytes"))
              return (function (e, t, { staticPosition: r }) {
                let [n, i] = t.type.split("bytes");
                if (!i) {
                  let t = h(e.readBytes(32));
                  e.setPosition(r + t);
                  let n = h(e.readBytes(32));
                  if (0 === n) return e.setPosition(r + 32), ["0x", 32];
                  let i = e.readBytes(n);
                  return e.setPosition(r + 32), [(0, d.My)(i), 32];
                }
                return [(0, d.My)(e.readBytes(Number.parseInt(i), 32)), 32];
              })(t, r, { staticPosition: o });
            if (r.type.startsWith("uint") || r.type.startsWith("int"))
              return (function (e, t) {
                let r = t.type.startsWith("int"),
                  n = Number.parseInt(t.type.split("int")[1] || "256"),
                  i = e.readBytes(32);
                return [
                  n > 48
                    ? (function (e, t = {}) {
                        void 0 !== t.size && (0, u.Sl)(e, { size: t.size });
                        let r = (0, d.My)(e, t);
                        return (0, u.uU)(r, t);
                      })(i, { signed: r })
                    : h(i, { signed: r }),
                  32,
                ];
              })(t, r);
            if ("string" === r.type)
              return (function (e, { staticPosition: t }) {
                let r = h(e.readBytes(32));
                e.setPosition(t + r);
                let n = h(e.readBytes(32));
                if (0 === n) return e.setPosition(t + 32), ["", 32];
                let i = e.readBytes(n, 32),
                  o = (function (e, t = {}) {
                    let r = e;
                    return (
                      void 0 !== t.size &&
                        ((0, u.Sl)(r, { size: t.size }),
                        (r = (0, c.B)(r, { dir: "right" }))),
                      new TextDecoder().decode(r)
                    );
                  })((0, c.B)(i));
                return e.setPosition(t + 32), [o, 32];
              })(t, { staticPosition: o });
            throw new n.j(r.type, {
              docsPath: "/docs/contract/decodeAbiParameters",
            });
          })(m, r, { staticPosition: 0 });
          (y += s), b.push(o);
        }
        return b;
      }
      function g(e) {
        let { type: t } = e;
        if ("string" === t || "bytes" === t || t.endsWith("[]")) return !0;
        if ("tuple" === t) return e.components?.some(g);
        let r = (0, p.k)(e.type);
        return !!(r && g({ ...e, type: r[1] }));
      }
    },
    17169: (e, t, r) => {
      "use strict";
      r.d(t, { W: () => l });
      var n = r(4382),
        i = r(36991),
        o = r(22162),
        s = r(44720),
        a = r(68424),
        c = r(57880);
      function l(e) {
        let { abi: t, data: r } = e,
          l = (0, o.di)(r, 0, 4);
        if ("0x" === l) throw new i.O();
        let u = [...(t || []), n.Mc, n.J9].find(
          (e) => "error" === e.type && l === (0, s.V)((0, c.B)(e))
        );
        if (!u)
          throw new i.Wq(l, { docsPath: "/docs/contract/decodeErrorResult" });
        return {
          abiItem: u,
          args:
            "inputs" in u && u.inputs && u.inputs.length > 0
              ? (0, a.n)(u.inputs, (0, o.di)(r, 4))
              : void 0,
          errorName: u.name,
        };
      }
    },
    59719: (e, t, r) => {
      "use strict";
      r.d(t, { e: () => a });
      var n = r(36991),
        i = r(68424),
        o = r(4617);
      let s = "/docs/contract/decodeFunctionResult";
      function a(e) {
        let { abi: t, args: r, functionName: a, data: c } = e,
          l = t[0];
        if (a) {
          let e = (0, o.iY)({ abi: t, args: r, name: a });
          if (!e) throw new n.Iz(a, { docsPath: s });
          l = e;
        }
        if ("function" !== l.type) throw new n.Iz(void 0, { docsPath: s });
        if (!l.outputs) throw new n.MR(l.name, { docsPath: s });
        let u = (0, i.n)(l.outputs, c);
        return u && u.length > 1 ? u : u && 1 === u.length ? u[0] : void 0;
      }
    },
    46304: (e, t, r) => {
      "use strict";
      r.d(t, { h: () => h, k: () => p });
      var n = r(36991),
        i = r(61117),
        o = r(80477),
        s = r(34354),
        a = r(16704),
        c = r(33085),
        l = r(91149),
        u = r(22162),
        d = r(98979);
      function h(e, t) {
        if (e.length !== t.length)
          throw new n.YE({ expectedLength: e.length, givenLength: t.length });
        let r = f(
          (function ({ params: e, values: t }) {
            let r = [];
            for (let h = 0; h < e.length; h++)
              r.push(
                (function e({ param: t, value: r }) {
                  let h = p(t.type);
                  if (h) {
                    let [i, o] = h;
                    return (function (t, { length: r, param: i }) {
                      let o = null === r;
                      if (!Array.isArray(t)) throw new n.dm(t);
                      if (!o && t.length !== r)
                        throw new n.Nc({
                          expectedLength: r,
                          givenLength: t.length,
                          type: `${i.type}[${r}]`,
                        });
                      let s = !1,
                        c = [];
                      for (let r = 0; r < t.length; r++) {
                        let n = e({ param: i, value: t[r] });
                        n.dynamic && (s = !0), c.push(n);
                      }
                      if (o || s) {
                        let e = f(c);
                        if (o) {
                          let t = (0, d.cK)(c.length, { size: 32 });
                          return {
                            dynamic: !0,
                            encoded: c.length > 0 ? (0, a.xW)([t, e]) : t,
                          };
                        }
                        if (s) return { dynamic: !0, encoded: e };
                      }
                      return {
                        dynamic: !1,
                        encoded: (0, a.xW)(c.map(({ encoded: e }) => e)),
                      };
                    })(r, { length: i, param: { ...t, type: o } });
                  }
                  if ("tuple" === t.type)
                    return (function (t, { param: r }) {
                      let n = !1,
                        i = [];
                      for (let o = 0; o < r.components.length; o++) {
                        let s = r.components[o],
                          a = Array.isArray(t) ? o : s.name,
                          c = e({ param: s, value: t[a] });
                        i.push(c), c.dynamic && (n = !0);
                      }
                      return {
                        dynamic: n,
                        encoded: n
                          ? f(i)
                          : (0, a.xW)(i.map(({ encoded: e }) => e)),
                      };
                    })(r, { param: t });
                  if ("address" === t.type)
                    return (function (e) {
                      if (!(0, s.P)(e)) throw new i.M({ address: e });
                      return {
                        dynamic: !1,
                        encoded: (0, c.db)(e.toLowerCase()),
                      };
                    })(r);
                  if ("bool" === t.type)
                    return (function (e) {
                      if ("boolean" != typeof e)
                        throw new o.C(
                          `Invalid boolean value: "${e}" (type: ${typeof e}). Expected: \`true\` or \`false\`.`
                        );
                      return { dynamic: !1, encoded: (0, c.db)((0, d.$P)(e)) };
                    })(r);
                  if (t.type.startsWith("uint") || t.type.startsWith("int"))
                    return (function (e, { signed: t }) {
                      return {
                        dynamic: !1,
                        encoded: (0, d.cK)(e, { size: 32, signed: t }),
                      };
                    })(r, { signed: t.type.startsWith("int") });
                  if (t.type.startsWith("bytes"))
                    return (function (e, { param: t }) {
                      let [, r] = t.type.split("bytes"),
                        i = (0, l.E)(e);
                      if (!r) {
                        let t = e;
                        return (
                          i % 32 != 0 &&
                            (t = (0, c.db)(t, {
                              dir: "right",
                              size: 32 * Math.ceil((e.length - 2) / 2 / 32),
                            })),
                          {
                            dynamic: !0,
                            encoded: (0, a.xW)([
                              (0, c.db)((0, d.cK)(i, { size: 32 })),
                              t,
                            ]),
                          }
                        );
                      }
                      if (i !== Number.parseInt(r))
                        throw new n.gH({
                          expectedSize: Number.parseInt(r),
                          value: e,
                        });
                      return {
                        dynamic: !1,
                        encoded: (0, c.db)(e, { dir: "right" }),
                      };
                    })(r, { param: t });
                  if ("string" === t.type)
                    return (function (e) {
                      let t = (0, d.i3)(e),
                        r = Math.ceil((0, l.E)(t) / 32),
                        n = [];
                      for (let e = 0; e < r; e++)
                        n.push(
                          (0, c.db)((0, u.di)(t, 32 * e, (e + 1) * 32), {
                            dir: "right",
                          })
                        );
                      return {
                        dynamic: !0,
                        encoded: (0, a.xW)([
                          (0, c.db)((0, d.cK)((0, l.E)(t), { size: 32 })),
                          ...n,
                        ]),
                      };
                    })(r);
                  throw new n.nK(t.type, {
                    docsPath: "/docs/contract/encodeAbiParameters",
                  });
                })({ param: e[h], value: t[h] })
              );
            return r;
          })({ params: e, values: t })
        );
        return 0 === r.length ? "0x" : r;
      }
      function f(e) {
        let t = 0;
        for (let r = 0; r < e.length; r++) {
          let { dynamic: n, encoded: i } = e[r];
          n ? (t += 32) : (t += (0, l.E)(i));
        }
        let r = [],
          n = [],
          i = 0;
        for (let o = 0; o < e.length; o++) {
          let { dynamic: s, encoded: a } = e[o];
          s
            ? (r.push((0, d.cK)(t + i, { size: 32 })),
              n.push(a),
              (i += (0, l.E)(a)))
            : r.push(a);
        }
        return (0, a.xW)([...r, ...n]);
      }
      function p(e) {
        let t = e.match(/^(.*)\[(\d+)?\]$/);
        return t ? [t[2] ? Number(t[2]) : null, t[1]] : void 0;
      }
    },
    62937: (e, t, r) => {
      "use strict";
      r.d(t, { m: () => a });
      var n = r(36991),
        i = r(16704),
        o = r(46304);
      let s = "/docs/contract/encodeDeployData";
      function a(e) {
        let { abi: t, args: r, bytecode: a } = e;
        if (!r || 0 === r.length) return a;
        let c = t.find((e) => "type" in e && "constructor" === e.type);
        if (!c) throw new n.YW({ docsPath: s });
        if (!("inputs" in c) || !c.inputs || 0 === c.inputs.length)
          throw new n.YF({ docsPath: s });
        let l = (0, o.h)(c.inputs, r);
        return (0, i.aP)([a, l]);
      }
    },
    74046: (e, t, r) => {
      "use strict";
      r.d(t, { p: () => u });
      var n = r(16704),
        i = r(46304),
        o = r(36991),
        s = r(44720),
        a = r(57880),
        c = r(4617);
      let l = "/docs/contract/encodeFunctionData";
      function u(e) {
        let { args: t } = e,
          { abi: r, functionName: u } =
            1 === e.abi.length && e.functionName?.startsWith("0x")
              ? e
              : (function (e) {
                  let { abi: t, args: r, functionName: n } = e,
                    i = t[0];
                  if (n) {
                    let e = (0, c.iY)({ abi: t, args: r, name: n });
                    if (!e) throw new o.Iz(n, { docsPath: l });
                    i = e;
                  }
                  if ("function" !== i.type)
                    throw new o.Iz(void 0, { docsPath: l });
                  return { abi: [i], functionName: (0, s.V)((0, a.B)(i)) };
                })(e),
          d = r[0],
          h = "inputs" in d && d.inputs ? (0, i.h)(d.inputs, t ?? []) : void 0;
        return (0, n.aP)([u, h ?? "0x"]);
      }
    },
    57880: (e, t, r) => {
      "use strict";
      r.d(t, { A: () => o, B: () => i });
      var n = r(36991);
      function i(e, { includeName: t = !1 } = {}) {
        if ("function" !== e.type && "event" !== e.type && "error" !== e.type)
          throw new n.d_(e.type);
        return `${e.name}(${o(e.inputs, { includeName: t })})`;
      }
      function o(e, { includeName: t = !1 } = {}) {
        return e
          ? e
              .map((e) =>
                (function (e, { includeName: t }) {
                  return e.type.startsWith("tuple")
                    ? `(${o(e.components, { includeName: t })})${e.type.slice(
                        5
                      )}`
                    : e.type + (t && e.name ? ` ${e.name}` : "");
                })(e, { includeName: t })
              )
              .join(t ? ", " : ",")
          : "";
      }
    },
    4617: (e, t, r) => {
      "use strict";
      r.d(t, { iY: () => c });
      var n = r(36991),
        i = r(11601),
        o = r(34354),
        s = r(94490),
        a = r(44720);
      function c(e) {
        let t;
        let { abi: r, args: c = [], name: l } = e,
          u = (0, i.q)(l, { strict: !1 }),
          d = r.filter((e) =>
            u
              ? "function" === e.type
                ? (0, a.V)(e) === l
                : "event" === e.type && (0, s.h)(e) === l
              : "name" in e && e.name === l
          );
        if (0 !== d.length) {
          if (1 === d.length) return d[0];
          for (let e of d)
            if ("inputs" in e) {
              if (!c || 0 === c.length) {
                if (!e.inputs || 0 === e.inputs.length) return e;
                continue;
              }
              if (
                e.inputs &&
                0 !== e.inputs.length &&
                e.inputs.length === c.length &&
                c.every((t, r) => {
                  let n = "inputs" in e && e.inputs[r];
                  return (
                    !!n &&
                    (function e(t, r) {
                      let n = typeof t,
                        i = r.type;
                      switch (i) {
                        case "address":
                          return (0, o.P)(t, { strict: !1 });
                        case "bool":
                          return "boolean" === n;
                        case "function":
                        case "string":
                          return "string" === n;
                        default:
                          if ("tuple" === i && "components" in r)
                            return Object.values(r.components).every((r, n) =>
                              e(Object.values(t)[n], r)
                            );
                          if (
                            /^u?int(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/.test(
                              i
                            )
                          )
                            return "number" === n || "bigint" === n;
                          if (/^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/.test(i))
                            return "string" === n || t instanceof Uint8Array;
                          if (/[a-z]+[1-9]{0,3}(\[[0-9]{0,}\])+$/.test(i))
                            return (
                              Array.isArray(t) &&
                              t.every((t) =>
                                e(t, {
                                  ...r,
                                  type: i.replace(/(\[[0-9]{0,}\])$/, ""),
                                })
                              )
                            );
                          return !1;
                      }
                    })(t, n)
                  );
                })
              ) {
                if (t && "inputs" in t && t.inputs) {
                  let r = (function e(t, r, n) {
                    for (let i in t) {
                      let s = t[i],
                        a = r[i];
                      if (
                        "tuple" === s.type &&
                        "tuple" === a.type &&
                        "components" in s &&
                        "components" in a
                      )
                        return e(s.components, a.components, n[i]);
                      let c = [s.type, a.type];
                      if (
                        (c.includes("address") && c.includes("bytes20")) ||
                        (((c.includes("address") && c.includes("string")) ||
                          (c.includes("address") && c.includes("bytes"))) &&
                          (0, o.P)(n[i], { strict: !1 }))
                      )
                        return c;
                    }
                  })(e.inputs, t.inputs, c);
                  if (r)
                    throw new n.nM(
                      { abiItem: e, type: r[0] },
                      { abiItem: t, type: r[1] }
                    );
                }
                t = e;
              }
            }
          return t || d[0];
        }
      }
    },
    40814: (e, t, r) => {
      "use strict";
      r.d(t, { b: () => u, o: () => l });
      var n = r(61117),
        i = r(76397),
        o = r(65978),
        s = r(46140),
        a = r(34354);
      let c = new s.A(8192);
      function l(e, t) {
        if (c.has(`${e}.${t}`)) return c.get(`${e}.${t}`);
        let r = t ? `${t}${e.toLowerCase()}` : e.substring(2).toLowerCase(),
          n = (0, o.S)((0, i.Af)(r), "bytes"),
          s = (t ? r.substring(`${t}0x`.length) : r).split("");
        for (let e = 0; e < 40; e += 2)
          n[e >> 1] >> 4 >= 8 && s[e] && (s[e] = s[e].toUpperCase()),
            (15 & n[e >> 1]) >= 8 &&
              s[e + 1] &&
              (s[e + 1] = s[e + 1].toUpperCase());
        let a = `0x${s.join("")}`;
        return c.set(`${e}.${t}`, a), a;
      }
      function u(e, t) {
        if (!(0, a.P)(e, { strict: !1 })) throw new n.M({ address: e });
        return l(e, t);
      }
    },
    34354: (e, t, r) => {
      "use strict";
      r.d(t, { P: () => a });
      var n = r(46140),
        i = r(40814);
      let o = /^0x[a-fA-F0-9]{40}$/,
        s = new n.A(8192);
      function a(e, t) {
        let { strict: r = !0 } = t ?? {},
          n = `${e}.${r}`;
        if (s.has(n)) return s.get(n);
        let a =
          !!o.test(e) && (e.toLowerCase() === e || !r || (0, i.o)(e) === e);
        return s.set(n, a), a;
      }
    },
    81770: (e, t, r) => {
      "use strict";
      r.d(t, { h: () => o });
      var n = r(61117),
        i = r(34354);
      function o(e, t) {
        if (!(0, i.P)(e, { strict: !1 })) throw new n.M({ address: e });
        if (!(0, i.P)(t, { strict: !1 })) throw new n.M({ address: t });
        return e.toLowerCase() === t.toLowerCase();
      }
    },
    73492: (e, t, r) => {
      "use strict";
      r.d(t, { S: () => o });
      var n = r(76397),
        i = r(98979);
      function o(e) {
        let { kzg: t } = e,
          r = e.to ?? ("string" == typeof e.blobs[0] ? "hex" : "bytes"),
          o =
            "string" == typeof e.blobs[0]
              ? e.blobs.map((e) => (0, n.aT)(e))
              : e.blobs,
          s = [];
        for (let e of o) s.push(Uint8Array.from(t.blobToKzgCommitment(e)));
        return "bytes" === r ? s : s.map((e) => (0, i.My)(e));
      }
    },
    94949: (e, t, r) => {
      "use strict";
      r.d(t, { t: () => o });
      var n = r(76397),
        i = r(98979);
      function o(e) {
        let { kzg: t } = e,
          r = e.to ?? ("string" == typeof e.blobs[0] ? "hex" : "bytes"),
          o =
            "string" == typeof e.blobs[0]
              ? e.blobs.map((e) => (0, n.aT)(e))
              : e.blobs,
          s =
            "string" == typeof e.commitments[0]
              ? e.commitments.map((e) => (0, n.aT)(e))
              : e.commitments,
          a = [];
        for (let e = 0; e < o.length; e++) {
          let r = o[e],
            n = s[e];
          a.push(Uint8Array.from(t.computeBlobKzgProof(r, n)));
        }
        return "bytes" === r ? a : a.map((e) => (0, i.My)(e));
      }
    },
    55512: (e, t, r) => {
      "use strict";
      r.d(t, { d: () => a });
      var n = r(98979),
        i = r(40762),
        o = r(11601),
        s = r(76397);
      function a(e) {
        let { commitments: t, version: r } = e,
          a = e.to ?? ("string" == typeof t[0] ? "hex" : "bytes"),
          c = [];
        for (let e of t)
          c.push(
            (function (e) {
              let { commitment: t, version: r = 1 } = e,
                a = e.to ?? ("string" == typeof t ? "hex" : "bytes"),
                c = (function (e, t) {
                  let r = (0, i.sc)(
                    (0, o.q)(e, { strict: !1 }) ? (0, s.ZJ)(e) : e
                  );
                  return "bytes" === (t || "hex") ? r : (0, n.nj)(r);
                })(t, "bytes");
              return c.set([r], 0), "bytes" === a ? c : (0, n.My)(c);
            })({ commitment: e, to: a, version: r })
          );
        return c;
      }
    },
    43279: (e, t, r) => {
      "use strict";
      r.d(t, { T: () => u });
      var n = r(73492),
        i = r(94949),
        o = r(20624),
        s = r(95389),
        a = r(91149),
        c = r(76397),
        l = r(98979);
      function u(e) {
        let { data: t, kzg: r, to: u } = e,
          d =
            e.blobs ??
            (function (e) {
              let t = e.to ?? ("string" == typeof e.data ? "hex" : "bytes"),
                r = "string" == typeof e.data ? (0, c.aT)(e.data) : e.data,
                n = (0, a.E)(r);
              if (!n) throw new o.zF();
              if (n > 761855) throw new o.iq({ maxSize: 761855, size: n });
              let i = [],
                u = !0,
                d = 0;
              for (; u; ) {
                let e = (0, s.l)(new Uint8Array(131072)),
                  t = 0;
                for (; t < 4096; ) {
                  let n = r.slice(d, d + 31);
                  if ((e.pushByte(0), e.pushBytes(n), n.length < 31)) {
                    e.pushByte(128), (u = !1);
                    break;
                  }
                  t++, (d += 31);
                }
                i.push(e);
              }
              return "bytes" === t
                ? i.map((e) => e.bytes)
                : i.map((e) => (0, l.My)(e.bytes));
            })({ data: t, to: u }),
          h = e.commitments ?? (0, n.S)({ blobs: d, kzg: r, to: u }),
          f = e.proofs ?? (0, i.t)({ blobs: d, commitments: h, kzg: r, to: u }),
          p = [];
        for (let e = 0; e < d.length; e++)
          p.push({ blob: d[e], commitment: h[e], proof: f[e] });
        return p;
      }
    },
    68275: (e, t, r) => {
      "use strict";
      function n(e) {
        return { formatters: void 0, fees: void 0, serializers: void 0, ...e };
      }
      r.d(t, { x: () => n });
    },
    40874: (e, t, r) => {
      "use strict";
      r.d(t, { M: () => i });
      var n = r(89780);
      function i({ blockNumber: e, chain: t, contract: r }) {
        let i = t?.contracts?.[r];
        if (!i) throw new n.rj({ chain: t, contract: { name: r } });
        if (e && i.blockCreated && i.blockCreated > e)
          throw new n.rj({
            blockNumber: e,
            chain: t,
            contract: { name: r, blockCreated: i.blockCreated },
          });
        return i.address;
      }
    },
    95389: (e, t, r) => {
      "use strict";
      r.d(t, { l: () => o });
      var n = r(90305);
      let i = {
        bytes: new Uint8Array(),
        dataView: new DataView(new ArrayBuffer(0)),
        position: 0,
        positionReadCount: new Map(),
        recursiveReadCount: 0,
        recursiveReadLimit: Number.POSITIVE_INFINITY,
        assertReadLimit() {
          if (this.recursiveReadCount >= this.recursiveReadLimit)
            throw new n.hX({
              count: this.recursiveReadCount + 1,
              limit: this.recursiveReadLimit,
            });
        },
        assertPosition(e) {
          if (e < 0 || e > this.bytes.length - 1)
            throw new n.SK({ length: this.bytes.length, position: e });
        },
        decrementPosition(e) {
          if (e < 0) throw new n.B4({ offset: e });
          let t = this.position - e;
          this.assertPosition(t), (this.position = t);
        },
        getReadCount(e) {
          return this.positionReadCount.get(e || this.position) || 0;
        },
        incrementPosition(e) {
          if (e < 0) throw new n.B4({ offset: e });
          let t = this.position + e;
          this.assertPosition(t), (this.position = t);
        },
        inspectByte(e) {
          let t = e ?? this.position;
          return this.assertPosition(t), this.bytes[t];
        },
        inspectBytes(e, t) {
          let r = t ?? this.position;
          return this.assertPosition(r + e - 1), this.bytes.subarray(r, r + e);
        },
        inspectUint8(e) {
          let t = e ?? this.position;
          return this.assertPosition(t), this.bytes[t];
        },
        inspectUint16(e) {
          let t = e ?? this.position;
          return this.assertPosition(t + 1), this.dataView.getUint16(t);
        },
        inspectUint24(e) {
          let t = e ?? this.position;
          return (
            this.assertPosition(t + 2),
            (this.dataView.getUint16(t) << 8) + this.dataView.getUint8(t + 2)
          );
        },
        inspectUint32(e) {
          let t = e ?? this.position;
          return this.assertPosition(t + 3), this.dataView.getUint32(t);
        },
        pushByte(e) {
          this.assertPosition(this.position),
            (this.bytes[this.position] = e),
            this.position++;
        },
        pushBytes(e) {
          this.assertPosition(this.position + e.length - 1),
            this.bytes.set(e, this.position),
            (this.position += e.length);
        },
        pushUint8(e) {
          this.assertPosition(this.position),
            (this.bytes[this.position] = e),
            this.position++;
        },
        pushUint16(e) {
          this.assertPosition(this.position + 1),
            this.dataView.setUint16(this.position, e),
            (this.position += 2);
        },
        pushUint24(e) {
          this.assertPosition(this.position + 2),
            this.dataView.setUint16(this.position, e >> 8),
            this.dataView.setUint8(this.position + 2, 255 & e),
            (this.position += 3);
        },
        pushUint32(e) {
          this.assertPosition(this.position + 3),
            this.dataView.setUint32(this.position, e),
            (this.position += 4);
        },
        readByte() {
          this.assertReadLimit(), this._touch();
          let e = this.inspectByte();
          return this.position++, e;
        },
        readBytes(e, t) {
          this.assertReadLimit(), this._touch();
          let r = this.inspectBytes(e);
          return (this.position += t ?? e), r;
        },
        readUint8() {
          this.assertReadLimit(), this._touch();
          let e = this.inspectUint8();
          return (this.position += 1), e;
        },
        readUint16() {
          this.assertReadLimit(), this._touch();
          let e = this.inspectUint16();
          return (this.position += 2), e;
        },
        readUint24() {
          this.assertReadLimit(), this._touch();
          let e = this.inspectUint24();
          return (this.position += 3), e;
        },
        readUint32() {
          this.assertReadLimit(), this._touch();
          let e = this.inspectUint32();
          return (this.position += 4), e;
        },
        get remaining() {
          return this.bytes.length - this.position;
        },
        setPosition(e) {
          let t = this.position;
          return (
            this.assertPosition(e),
            (this.position = e),
            () => (this.position = t)
          );
        },
        _touch() {
          if (this.recursiveReadLimit === Number.POSITIVE_INFINITY) return;
          let e = this.getReadCount();
          this.positionReadCount.set(this.position, e + 1),
            e > 0 && this.recursiveReadCount++;
        },
      };
      function o(e, { recursiveReadLimit: t = 8192 } = {}) {
        let r = Object.create(i);
        return (
          (r.bytes = e),
          (r.dataView = new DataView(e.buffer, e.byteOffset, e.byteLength)),
          (r.positionReadCount = new Map()),
          (r.recursiveReadLimit = t),
          r
        );
      }
    },
    16704: (e, t, r) => {
      "use strict";
      function n(e) {
        return "string" == typeof e[0]
          ? i(e)
          : (function (e) {
              let t = 0;
              for (let r of e) t += r.length;
              let r = new Uint8Array(t),
                n = 0;
              for (let t of e) r.set(t, n), (n += t.length);
              return r;
            })(e);
      }
      function i(e) {
        return `0x${e.reduce((e, t) => e + t.replace("0x", ""), "")}`;
      }
      r.d(t, { aP: () => i, xW: () => n });
    },
    11601: (e, t, r) => {
      "use strict";
      function n(e, { strict: t = !0 } = {}) {
        return (
          !!e &&
          "string" == typeof e &&
          (t ? /^0x[0-9a-fA-F]*$/.test(e) : e.startsWith("0x"))
        );
      }
      r.d(t, { q: () => n });
    },
    33085: (e, t, r) => {
      "use strict";
      r.d(t, { db: () => o, eV: () => i });
      var n = r(57643);
      function i(e, { dir: t, size: r = 32 } = {}) {
        return "string" == typeof e
          ? o(e, { dir: t, size: r })
          : (function (e, { dir: t, size: r = 32 } = {}) {
              if (null === r) return e;
              if (e.length > r)
                throw new n.Fl({
                  size: e.length,
                  targetSize: r,
                  type: "bytes",
                });
              let i = new Uint8Array(r);
              for (let n = 0; n < r; n++) {
                let o = "right" === t;
                i[o ? n : r - n - 1] = e[o ? n : e.length - n - 1];
              }
              return i;
            })(e, { dir: t, size: r });
      }
      function o(e, { dir: t, size: r = 32 } = {}) {
        if (null === r) return e;
        let i = e.replace("0x", "");
        if (i.length > 2 * r)
          throw new n.Fl({
            size: Math.ceil(i.length / 2),
            targetSize: r,
            type: "hex",
          });
        return `0x${i["right" === t ? "padEnd" : "padStart"](2 * r, "0")}`;
      }
    },
    91149: (e, t, r) => {
      "use strict";
      r.d(t, { E: () => i });
      var n = r(11601);
      function i(e) {
        return (0, n.q)(e, { strict: !1 })
          ? Math.ceil((e.length - 2) / 2)
          : e.length;
      }
    },
    22162: (e, t, r) => {
      "use strict";
      r.d(t, { A1: () => l, di: () => s, iN: () => u });
      var n = r(57643),
        i = r(11601),
        o = r(91149);
      function s(e, t, r, { strict: n } = {}) {
        return (0, i.q)(e, { strict: !1 })
          ? u(e, t, r, { strict: n })
          : l(e, t, r, { strict: n });
      }
      function a(e, t) {
        if ("number" == typeof t && t > 0 && t > (0, o.E)(e) - 1)
          throw new n.ii({ offset: t, position: "start", size: (0, o.E)(e) });
      }
      function c(e, t, r) {
        if (
          "number" == typeof t &&
          "number" == typeof r &&
          (0, o.E)(e) !== r - t
        )
          throw new n.ii({ offset: r, position: "end", size: (0, o.E)(e) });
      }
      function l(e, t, r, { strict: n } = {}) {
        a(e, t);
        let i = e.slice(t, r);
        return n && c(i, t, r), i;
      }
      function u(e, t, r, { strict: n } = {}) {
        a(e, t);
        let i = `0x${e
          .replace("0x", "")
          .slice((t ?? 0) * 2, (r ?? e.length) * 2)}`;
        return n && c(i, t, r), i;
      }
    },
    67368: (e, t, r) => {
      "use strict";
      function n(e, { dir: t = "left" } = {}) {
        let r = "string" == typeof e ? e.replace("0x", "") : e,
          i = 0;
        for (
          let e = 0;
          e < r.length - 1 &&
          "0" === r["left" === t ? e : r.length - e - 1].toString();
          e++
        )
          i++;
        return ((r = "left" === t ? r.slice(i) : r.slice(0, r.length - i)),
        "string" == typeof e)
          ? (1 === r.length && "right" === t && (r = `${r}0`),
            `0x${r.length % 2 == 1 ? `0${r}` : r}`)
          : r;
      }
      r.d(t, { B: () => n });
    },
    45732: (e, t, r) => {
      "use strict";
      r.d(t, {
        IQ: () => d,
        ME: () => u,
        Nx: () => l,
        Sl: () => a,
        uU: () => c,
      });
      var n = r(93970),
        i = r(91149),
        o = r(67368),
        s = r(76397);
      function a(e, { size: t }) {
        if ((0, i.E)(e) > t)
          throw new n.u({ givenSize: (0, i.E)(e), maxSize: t });
      }
      function c(e, t = {}) {
        let { signed: r } = t;
        t.size && a(e, { size: t.size });
        let n = BigInt(e);
        if (!r) return n;
        let i = (e.length - 2) / 2;
        return n <= (1n << (8n * BigInt(i) - 1n)) - 1n
          ? n
          : n - BigInt(`0x${"f".padStart(2 * i, "f")}`) - 1n;
      }
      function l(e, t = {}) {
        let r = e;
        if (
          (t.size && (a(r, { size: t.size }), (r = (0, o.B)(r))),
          "0x00" === (0, o.B)(r))
        )
          return !1;
        if ("0x01" === (0, o.B)(r)) return !0;
        throw new n.H2(r);
      }
      function u(e, t = {}) {
        return Number(c(e, t));
      }
      function d(e, t = {}) {
        let r = (0, s.aT)(e);
        return (
          t.size &&
            (a(r, { size: t.size }), (r = (0, o.B)(r, { dir: "right" }))),
          new TextDecoder().decode(r)
        );
      }
    },
    76397: (e, t, r) => {
      "use strict";
      r.d(t, { Af: () => f, ZJ: () => l, aT: () => h });
      var n = r(80477),
        i = r(11601),
        o = r(33085),
        s = r(45732),
        a = r(98979);
      let c = new TextEncoder();
      function l(e, t = {}) {
        return "number" == typeof e || "bigint" == typeof e
          ? h((0, a.cK)(e, t))
          : "boolean" == typeof e
          ? (function (e, t = {}) {
              let r = new Uint8Array(1);
              return ((r[0] = Number(e)), "number" == typeof t.size)
                ? ((0, s.Sl)(r, { size: t.size }),
                  (0, o.eV)(r, { size: t.size }))
                : r;
            })(e, t)
          : (0, i.q)(e)
          ? h(e, t)
          : f(e, t);
      }
      let u = { zero: 48, nine: 57, A: 65, F: 70, a: 97, f: 102 };
      function d(e) {
        return e >= u.zero && e <= u.nine
          ? e - u.zero
          : e >= u.A && e <= u.F
          ? e - (u.A - 10)
          : e >= u.a && e <= u.f
          ? e - (u.a - 10)
          : void 0;
      }
      function h(e, t = {}) {
        let r = e;
        t.size &&
          ((0, s.Sl)(r, { size: t.size }),
          (r = (0, o.eV)(r, { dir: "right", size: t.size })));
        let i = r.slice(2);
        i.length % 2 && (i = `0${i}`);
        let a = i.length / 2,
          c = new Uint8Array(a);
        for (let e = 0, t = 0; e < a; e++) {
          let r = d(i.charCodeAt(t++)),
            o = d(i.charCodeAt(t++));
          if (void 0 === r || void 0 === o)
            throw new n.C(
              `Invalid byte sequence ("${i[t - 2]}${i[t - 1]}" in "${i}").`
            );
          c[e] = 16 * r + o;
        }
        return c;
      }
      function f(e, t = {}) {
        let r = c.encode(e);
        return "number" == typeof t.size
          ? ((0, s.Sl)(r, { size: t.size }),
            (0, o.eV)(r, { dir: "right", size: t.size }))
          : r;
      }
    },
    98979: (e, t, r) => {
      "use strict";
      r.d(t, {
        $P: () => c,
        My: () => l,
        cK: () => u,
        i3: () => h,
        nj: () => a,
      });
      var n = r(93970),
        i = r(33085),
        o = r(45732);
      let s = Array.from({ length: 256 }, (e, t) =>
        t.toString(16).padStart(2, "0")
      );
      function a(e, t = {}) {
        return "number" == typeof e || "bigint" == typeof e
          ? u(e, t)
          : "string" == typeof e
          ? h(e, t)
          : "boolean" == typeof e
          ? c(e, t)
          : l(e, t);
      }
      function c(e, t = {}) {
        let r = `0x${Number(e)}`;
        return "number" == typeof t.size
          ? ((0, o.Sl)(r, { size: t.size }), (0, i.eV)(r, { size: t.size }))
          : r;
      }
      function l(e, t = {}) {
        let r = "";
        for (let t = 0; t < e.length; t++) r += s[e[t]];
        let n = `0x${r}`;
        return "number" == typeof t.size
          ? ((0, o.Sl)(n, { size: t.size }),
            (0, i.eV)(n, { dir: "right", size: t.size }))
          : n;
      }
      function u(e, t = {}) {
        let r;
        let { signed: o, size: s } = t,
          a = BigInt(e);
        s
          ? (r = o
              ? (1n << (8n * BigInt(s) - 1n)) - 1n
              : 2n ** (8n * BigInt(s)) - 1n)
          : "number" == typeof e && (r = BigInt(Number.MAX_SAFE_INTEGER));
        let c = "bigint" == typeof r && o ? -r - 1n : 0;
        if ((r && a > r) || a < c) {
          let t = "bigint" == typeof e ? "n" : "";
          throw new n.Ty({
            max: r ? `${r}${t}` : void 0,
            min: `${c}${t}`,
            signed: o,
            size: s,
            value: `${e}${t}`,
          });
        }
        let l = `0x${(o && a < 0
          ? (1n << BigInt(8 * s)) + BigInt(a)
          : a
        ).toString(16)}`;
        return s ? (0, i.eV)(l, { size: s }) : l;
      }
      let d = new TextEncoder();
      function h(e, t = {}) {
        return l(d.encode(e), t);
      }
    },
    15456: (e, t, r) => {
      "use strict";
      r.d(t, { EQ: () => a });
      var n = r(80477),
        i = r(95389),
        o = r(76397),
        s = r(98979);
      function a(e, t = "hex") {
        let r = (function e(t) {
            return Array.isArray(t)
              ? (function (e) {
                  let t = e.reduce((e, t) => e + t.length, 0),
                    r = c(t);
                  return {
                    length: t <= 55 ? 1 + t : 1 + r + t,
                    encode(n) {
                      for (let { encode: i } of (t <= 55
                        ? n.pushByte(192 + t)
                        : (n.pushByte(247 + r),
                          1 === r
                            ? n.pushUint8(t)
                            : 2 === r
                            ? n.pushUint16(t)
                            : 3 === r
                            ? n.pushUint24(t)
                            : n.pushUint32(t)),
                      e))
                        i(n);
                    },
                  };
                })(t.map((t) => e(t)))
              : (function (e) {
                  let t = "string" == typeof e ? (0, o.aT)(e) : e,
                    r = c(t.length);
                  return {
                    length:
                      1 === t.length && t[0] < 128
                        ? 1
                        : t.length <= 55
                        ? 1 + t.length
                        : 1 + r + t.length,
                    encode(e) {
                      (1 === t.length && t[0] < 128) ||
                        (t.length <= 55
                          ? e.pushByte(128 + t.length)
                          : (e.pushByte(183 + r),
                            1 === r
                              ? e.pushUint8(t.length)
                              : 2 === r
                              ? e.pushUint16(t.length)
                              : 3 === r
                              ? e.pushUint24(t.length)
                              : e.pushUint32(t.length))),
                        e.pushBytes(t);
                    },
                  };
                })(t);
          })(e),
          n = (0, i.l)(new Uint8Array(r.length));
        return (r.encode(n), "hex" === t) ? (0, s.My)(n.bytes) : n.bytes;
      }
      function c(e) {
        if (e < 256) return 1;
        if (e < 65536) return 2;
        if (e < 0x1000000) return 3;
        if (e < 0x100000000) return 4;
        throw new n.C("Length is too large.");
      }
    },
    68843: (e, t, r) => {
      "use strict";
      r.d(t, { q: () => i });
      var n = r(11601);
      function i(e) {
        if (66 !== e.length || 0 !== e.indexOf("[") || 65 !== e.indexOf("]"))
          return null;
        let t = `0x${e.slice(1, 65)}`;
        return (0, n.q)(t) ? t : null;
      }
    },
    7617: (e, t, r) => {
      "use strict";
      r.d(t, { J: () => s });
      var n = r(4382),
        i = r(80477),
        o = r(88085);
      function s(e, t) {
        if (!(e instanceof i.C)) return !1;
        let r = e.walk((e) => e instanceof o.M);
        return (
          r instanceof o.M &&
          (!!(
            r.data?.errorName === "ResolverNotFound" ||
            r.data?.errorName === "ResolverWildcardNotSupported" ||
            r.data?.errorName === "ResolverNotContract" ||
            r.data?.errorName === "ResolverError" ||
            r.data?.errorName === "HttpError" ||
            r.reason?.includes(
              "Wildcard on non-extended resolvers is not supported"
            )
          ) ||
            ("reverse" === t && r.reason === n.fD[50]))
        );
      }
    },
    30517: (e, t, r) => {
      "use strict";
      r.d(t, { k: () => c });
      var n = r(16704),
        i = r(76397),
        o = r(98979),
        s = r(65978),
        a = r(68843);
      function c(e) {
        let t = new Uint8Array(32).fill(0);
        if (!e) return (0, o.My)(t);
        let r = e.split(".");
        for (let e = r.length - 1; e >= 0; e -= 1) {
          let o = (0, a.q)(r[e]),
            c = o ? (0, i.ZJ)(o) : (0, s.S)((0, i.Af)(r[e]), "bytes");
          t = (0, s.S)((0, n.xW)([t, c]), "bytes");
        }
        return (0, o.My)(t);
      }
    },
    97079: (e, t, r) => {
      "use strict";
      let n, i, o, s, a, c, l, u, d, h, f, p, m, g, y, b;
      r.d(t, { S: () => tt });
      let w = new Map([
        [8217, "apostrophe"],
        [8260, "fraction slash"],
        [12539, "middle dot"],
      ]);
      function v(e) {
        var t;
        let r;
        return (
          (t = (function (e) {
            let t = 0;
            function r() {
              return (e[t++] << 8) | e[t++];
            }
            let n = r(),
              i = 1,
              o = [0, 1];
            for (let e = 1; e < n; e++) o.push((i += r()));
            let s = r(),
              a = t;
            t += s;
            let c = 0,
              l = 0;
            function u() {
              return (
                0 == c && ((l = (l << 8) | e[t++]), (c = 8)), (l >> --c) & 1
              );
            }
            let d = 0x80000000 - 1,
              h = 0;
            for (let e = 0; e < 31; e++) h = (h << 1) | u();
            let f = [],
              p = 0,
              m = 0x80000000;
            for (;;) {
              let e = Math.floor(((h - p + 1) * i - 1) / m),
                t = 0,
                r = n;
              for (; r - t > 1; ) {
                let n = (t + r) >>> 1;
                e < o[n] ? (r = n) : (t = n);
              }
              if (0 == t) break;
              f.push(t);
              let s = p + Math.floor((m * o[t]) / i),
                a = p + Math.floor((m * o[t + 1]) / i) - 1;
              for (; ((s ^ a) & 0x40000000) == 0; )
                (h = ((h << 1) & d) | u()),
                  (s = (s << 1) & d),
                  (a = ((a << 1) & d) | 1);
              for (; s & ~a & 0x20000000; )
                (h = (0x40000000 & h) | ((h << 1) & (d >>> 1)) | u()),
                  (s = (s << 1) ^ 0x40000000),
                  (a = ((0x40000000 ^ a) << 1) | 0x40000001);
              (p = s), (m = 1 + a - s);
            }
            let g = n - 4;
            return f.map((t) => {
              switch (t - g) {
                case 3:
                  return g + 65792 + ((e[a++] << 16) | (e[a++] << 8) | e[a++]);
                case 2:
                  return g + 256 + ((e[a++] << 8) | e[a++]);
                case 1:
                  return g + e[a++];
                default:
                  return t - 1;
              }
            });
          })(
            (function (e) {
              let t = [];
              [
                ..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
              ].forEach((e, r) => (t[e.charCodeAt(0)] = r));
              let r = e.length,
                n = new Uint8Array((6 * r) >> 3);
              for (let i = 0, o = 0, s = 0, a = 0; i < r; i++)
                (a = (a << 6) | t[e.charCodeAt(i)]),
                  (s += 6) >= 8 && (n[o++] = a >> (s -= 8));
              return n;
            })(e)
          )),
          (r = 0),
          () => t[r++]
        );
      }
      function A(e, t = 0) {
        let r = [];
        for (;;) {
          let n = e(),
            i = e();
          if (!i) break;
          t += n;
          for (let e = 0; e < i; e++) r.push(t + e);
          t += i + 1;
        }
        return r;
      }
      function x(e) {
        return E(() => {
          let t = A(e);
          if (t.length) return t;
        });
      }
      function C(e) {
        let t = [];
        for (;;) {
          let r = e();
          if (0 == r) break;
          t.push(
            (function (e, t) {
              let r = 1 + t(),
                n = t(),
                i = E(t);
              return I(i.length, 1 + e, t).flatMap((e, t) => {
                let [o, ...s] = e;
                return Array(i[t])
                  .fill()
                  .map((e, t) => {
                    let i = t * n;
                    return [o + t * r, s.map((e) => e + i)];
                  });
              });
            })(r, e)
          );
        }
        for (;;) {
          let r = e() - 1;
          if (r < 0) break;
          t.push(I(1 + e(), 1 + r, e).map((e) => [e[0], e.slice(1)]));
        }
        return t.flat();
      }
      function E(e) {
        let t = [];
        for (;;) {
          let r = e(t.length);
          if (!r) break;
          t.push(r);
        }
        return t;
      }
      function I(e, t, r) {
        let n = Array(e)
          .fill()
          .map(() => []);
        for (let i = 0; i < t; i++)
          (function (e, t) {
            let r = Array(e);
            for (let i = 0, o = 0; i < e; i++) {
              var n;
              r[i] = o += 1 & (n = t()) ? ~n >> 1 : n >> 1;
            }
            return r;
          })(e, r).forEach((e, t) => n[t].push(e));
        return n;
      }
      function B(e) {
        return `{${e.toString(16).toUpperCase().padStart(2, "0")}}`;
      }
      function P(e) {
        let t = e.length;
        if (t < 4096) return String.fromCodePoint(...e);
        let r = [];
        for (let n = 0; n < t; )
          r.push(String.fromCodePoint(...e.slice(n, (n += 4096))));
        return r.join("");
      }
      function k(e, t) {
        let r = e.length,
          n = r - t.length;
        for (let i = 0; 0 == n && i < r; i++) n = e[i] - t[i];
        return n;
      }
      function S(e) {
        return (e >> 24) & 255;
      }
      function M(e) {
        return 0xffffff & e;
      }
      function O(e) {
        return e >= 44032 && e < 55204;
      }
      function N(e) {
        n ||
          (function () {
            let e = v(
              "AEUDTAHBCFQATQDRADAAcgAgADQAFAAsABQAHwAOACQADQARAAoAFwAHABIACAAPAAUACwAFAAwABAAQAAMABwAEAAoABQAIAAIACgABAAQAFAALAAIACwABAAIAAQAHAAMAAwAEAAsADAAMAAwACgANAA0AAwAKAAkABAAdAAYAZwDSAdsDJgC0CkMB8xhZAqfoC190UGcThgBurwf7PT09Pb09AjgJum8OjDllxHYUKXAPxzq6tABAxgK8ysUvWAgMPT09PT09PSs6LT2HcgWXWwFLoSMEEEl5RFVMKvO0XQ8ExDdJMnIgsj26PTQyy8FfEQ8AY8IPAGcEbwRwBHEEcgRzBHQEdQR2BHcEeAR6BHsEfAR+BIAEgfndBQoBYgULAWIFDAFiBNcE2ATZBRAFEQUvBdALFAsVDPcNBw13DYcOMA4xDjMB4BllHI0B2grbAMDpHLkQ7QHVAPRNQQFnGRUEg0yEB2uaJF8AJpIBpob5AERSMAKNoAXqaQLUBMCzEiACnwRZEkkVsS7tANAsBG0RuAQLEPABv9HICTUBXigPZwRBApMDOwAamhtaABqEAY8KvKx3LQ4ArAB8UhwEBAVSagD8AEFZADkBIadVj2UMUgx5Il4ANQC9AxIB1BlbEPMAs30CGxlXAhwZKQIECBc6EbsCoxngzv7UzRQA8M0BawL6ZwkN7wABAD33OQRcsgLJCjMCjqUChtw/km+NAsXPAoP2BT84PwURAK0RAvptb6cApQS/OMMey5HJS84UdxpxTPkCogVFITaTOwERAK5pAvkNBOVyA7q3BKlOJSALAgUIBRcEdASpBXqzABXFSWZOawLCOqw//AolCZdvv3dSBkEQGyelEPcMMwG1ATsN7UvYBPEGOwTJH30ZGQ/NlZwIpS3dDO0m4y6hgFoj9SqDBe1L9DzdC01RaA9ZC2UJ4zpjgU4DIQENIosK3Q05CG0Q8wrJaw3lEUUHOQPVSZoApQcBCxEdNRW1JhBirAsJOXcG+xr2C48mrxMpevwF0xohBk0BKRr/AM8u54WwWjFcHE9fBgMLJSPHFKhQIA0lQLd4SBobBxUlqQKRQ3BKh1E2HpMh9jw9DWYuE1F8B/U8BRlPC4E8nkarRQ4R0j6NPUgiSUwsBDV/LC8niwnPD4UMuXxyAVkJIQmxDHETMREXN8UIOQcZLZckJxUIIUaVYJoE958D8xPRAwsFPwlBBxMDtRwtEy4VKQUNgSTXAvM21S6zAo9WgAEXBcsPJR/fEFBH4A7pCJsCZQODJesALRUhABcimwhDYwBfj9hTBS7LCMdqbCN0A2cU52ERcweRDlcHpxwzFb8c4XDIXguGCCijrwlbAXUJmQFfBOMICTVbjKAgQWdTi1gYmyBhQT9d/AIxDGUVn0S9h3gCiw9rEhsBNQFzBzkNAQJ3Ee0RaxCVCOuGBDW1M/g6JQRPIYMgEQonA09szgsnJvkM+GkBoxJiAww0PXfuZ6tgtiQX/QcZMsVBYCHxC5JPzQycGsEYQlQuGeQHvwPzGvMn6kFXBf8DowMTOk0z7gS9C2kIiwk/AEkOoxcH1xhqCnGM0AExiwG3mQNXkYMCb48GNwcLAGcLhwV55QAdAqcIowAFAM8DVwA5Aq0HnQAZAIVBAT0DJy8BIeUCjwOTCDHLAZUvAfMpBBvDDBUA9zduSgLDsQKAamaiBd1YAo4CSTUBTSUEBU5HUQOvceEA2wBLBhPfRwEVq0rLGuNDAd9vKwDHAPsABTUHBUEBzQHzbQC3AV8LMQmis7UBTekpAIMAFWsB1wKJAN0ANQB/8QFTAE0FWfkF0wJPSQERMRgrV2EBuwMfATMBDQB5BsuNpckHHwRtB9MCEBsV4QLvLge1AQMi3xPNQsUCvd5VoWACZIECYkJbTa9bNyACofcCaJgCZgkCn4Q4GwsCZjsCZiYEbgR/A38TA36SOQY5dxc5gjojIwJsHQIyNjgKAm3HAm2u74ozZ0UrAWcA3gDhAEoFB5gMjQD+C8IADbUCdy8CdqI/AnlLQwJ4uh1c20WuRtcCfD8CesgCfQkCfPAFWQUgSABIfWMkAoFtAoAAAoAFAn+uSVhKWxUXSswC0QEC0MxLJwOITwOH5kTFkTIC8qFdAwMDrkvOTC0lA89NTE2vAos/AorYwRsHHUNnBbcCjjcCjlxAl4ECjtkCjlx4UbRTNQpS1FSFApP7ApMMAOkAHFUeVa9V0AYsGymVhjLheGZFOzkCl58C77JYIagAWSUClo8ClnycAKlZrFoJgU0AOwKWtQKWTlxEXNECmcsCmWRcyl0HGQKcmznCOp0CnBYCn5sCnriKAB0PMSoPAp3xAp6SALU9YTRh7wKe0wKgbgGpAp6fHwKeTqVjyGQnJSsCJ68CJn4CoPsCoEwCot0CocQCpi8Cpc4Cp/8AfQKn8mh8aLEAA0lqHGrRAqzjAqyuAq1nAq0CAlcdAlXcArHh1wMfTmyXArK9DQKy6Bds4G1jbUhfAyXNArZcOz9ukAMpRQK4XgK5RxUCuSp3cDZw4QK9GQK72nCWAzIRAr6IcgIDM3ECvhpzInNPAsPLAsMEc4J0SzVFdOADPKcDPJoDPb8CxXwCxkcCxhCJAshpUQLIRALJTwLJLgJknQLd0nh5YXiueSVL0AMYo2cCAmH0GfOVJHsLXpJeuxECz2sCz2wvS1PS8xOfAMatAs9zASnqA04SfksFAtwnAtuKAtJPA1JcA1NfAQEDVYyAiT8AyxbtYEWCHILTgs6DjQLaxwLZ3oQQhEmnPAOGpQAvA2QOhnFZ+QBVAt9lAt64c3cC4i/tFAHzMCcB9JsB8tKHAuvzAulweQLq+QLq5AD5RwG5Au6JAuuclqqXAwLuPwOF4Jh5cOBxoQLzAwBpA44WmZMC9xMDkW4DkocC95gC+dkC+GaaHJqruzebHgOdgwL++gEbADmfHJ+zAwWNA6ZqA6bZANHFAwZqoYiiBQkDDEkCwAA/AwDhQRdTARHzA2sHl2cFAJMtK7evvdsBiZkUfxEEOQH7KQUhDp0JnwCS/SlXxQL3AZ0AtwW5AG8LbUEuFCaNLgFDAYD8AbUmAHUDDgRtACwCFgyhAAAKAj0CagPdA34EkQEgRQUhfAoABQBEABMANhICdwEABdUDa+8KxQIA9wqfJ7+xt+UBkSFBQgHpFH8RNMCJAAQAGwBaAkUChIsABjpTOpSNbQC4Oo860ACNOME63AClAOgAywE6gTo7Ofw5+Tt2iTpbO56JOm85GAFWATMBbAUvNV01njWtNWY1dTW2NcU1gjWRNdI14TWeNa017jX9NbI1wTYCNhE1xjXVNhY2JzXeNe02LjY9Ni41LSE2OjY9Njw2yTcIBJA8VzY4Nt03IDcPNsogN4k3MAoEsDxnNiQ3GTdsOo03IULUQwdC4EMLHA8PCZsobShRVQYA6X8A6bABFCnXAukBowC9BbcAbwNzBL8MDAMMAQgDAAkKCwsLCQoGBAVVBI/DvwDz9b29kaUCb0QtsRTNLt4eGBcSHAMZFhYZEhYEARAEBUEcQRxBHEEcQRxBHEEaQRxBHEFCSTxBPElISUhBNkM2QTYbNklISVmBVIgBFLWZAu0BhQCjBcEAbykBvwGJAaQcEZ0ePCklMAAhMvAIMAL54gC7Bm8EescjzQMpARQpKgDUABavAj626xQAJP0A3etzuf4NNRA7efy2Z9NQrCnC0OSyANz5BBIbJ5IFDR6miIavYS6tprjjmuKebxm5C74Q225X1pkaYYPb6f1DK4k3xMEBb9S2WMjEibTNWhsRJIA+vwNVEiXTE5iXs/wezV66oFLfp9NZGYW+Gk19J2+bCT6Ye2w6LDYdgzKMUabk595eLBCXANz9HUpWbATq9vqXVx9XDg+Pc9Xp4+bsS005SVM/BJBM4687WUuf+Uj9dEi8aDNaPxtpbDxcG1THTImUMZq4UCaaNYpsVqraNyKLJXDYsFZ/5jl7bLRtO88t7P3xZaAxhb5OdPMXqsSkp1WCieG8jXm1U99+blvLlXzPCS+M93VnJCiK+09LfaSaBAVBomyDgJua8dfUzR7ga34IvR2Nvj+A9heJ6lsl1KG4NkI1032Cnff1m1wof2B9oHJK4bi6JkEdSqeNeiuo6QoZZincoc73/TH9SXF8sCE7XyuYyW8WSgbGFCjPV0ihLKhdPs08Tx82fYAkLLc4I2wdl4apY7GU5lHRFzRWJep7Ww3wbeA3qmd59/86P4xuNaqDpygXt6M85glSBHOCGgJDnt+pN9bK7HApMguX6+06RZNjzVmcZJ+wcUrJ9//bpRNxNuKpNl9uFds+S9tdx7LaM5ZkIrPj6nIU9mnbFtVbs9s/uLgl8MVczAwet+iOEzzBlYW7RCMgE6gyNLeq6+1tIx4dpgZnd0DksJS5f+JNDpwwcPNXaaVspq1fbQajOrJgK0ofKtJ1Ne90L6VO4MOl5S886p7u6xo7OLjG8TGL+HU1JXGJgppg4nNbNJ5nlzSpuPYy21JUEcUA94PoFiZfjZue+QnyQ80ekOuZVkxx4g+cvhJfHgNl4hy1/a6+RKcKlar/J29y//EztlbVPHVUeQ1zX86eQVAjR/M3dA9w4W8LfaXp4EgM85wOWasli837PzVMOnsLzR+k3o75/lRPAJSE1xAKQzEi5v10ke+VBvRt1cwQRMd+U5mLCTGVd6XiZtgBG5cDi0w22GKcVNvHiu5LQbZEDVtz0onn7k5+heuKXVsZtSzilkLRAUmjMXEMB3J9YC50XBxPiz53SC+EhnPl9WsKCv92SM/OFFIMJZYfl0WW8tIO3UxYcwdMAj7FSmgrsZ2aAZO03BOhP1bNNZItyXYQFTpC3SG1VuPDqH9GkiCDmE+JwxyIVSO5siDErAOpEXFgjy6PQtOVDj+s6e1r8heWVvmZnTciuf4EiNZzCAd7SOMhXERIOlsHIMG399i9aLTy3m2hRLZjJVDNLS53iGIK11dPqQt0zBDyg6qc7YqkDm2M5Ve6dCWCaCbTXX2rToaIgz6+zh4lYUi/+6nqcFMAkQJKHYLK0wYk5N9szV6xihDbDDFr45lN1K4aCXBq/FitPSud9gLt5ZVn+ZqGX7cwm2z5EGMgfFpIFyhGGuDPmso6TItTMwny+7uPnLCf4W6goFQFV0oQSsc9VfMmVLcLr6ZetDZbaSFTLqnSO/bIPjA3/zAUoqgGFAEQS4IhuMzEp2I3jJzbzkk/IEmyax+rhZTwd6f+CGtwPixu8IvzACquPWPREu9ZvGkUzpRwvRRuaNN6cr0W1wWits9ICdYJ7ltbgMiSL3sTPeufgNcVqMVWFkCPDH4jG2jA0XcVgQj62Cb29v9f/z/+2KbYvIv/zzjpQAPkliaVDzNrW57TZ/ZOyZD0nlfMmAIBIAGAI0D3k/mdN4xr9v85ZbZbbqfH2jGd5hUqNZWwl5SPfoGmfElmazUIeNL1j/mkF7VNAzTq4jNt8JoQ11NQOcmhprXoxSxfRGJ9LDEOAQ+dmxAQH90iti9e2u/MoeuaGcDTHoC+xsmEeWmxEKefQuIzHbpw5Tc5cEocboAD09oipWQhtTO1wivf/O+DRe2rpl/E9wlrzBorjJsOeG1B/XPW4EaJEFdNlECEZga5ZoGRHXgYouGRuVkm8tDESiEyFNo+3s5M5puSdTyUL2llnINVHEt91XUNW4ewdMgJ4boJfEyt/iY5WXqbA+A2Fkt5Z0lutiWhe9nZIyIUjyXDC3UsaG1t+eNx6z4W/OYoTB7A6x+dNSTOi9AInctbESqm5gvOLww7OWXPrmHwVZasrl4eD113pm+JtT7JVOvnCXqdzzdTRHgJ0PiGTFYW5Gvt9R9LD6Lzfs0v/TZZHSmyVNq7viIHE6DBK7Qp07Iz55EM8SYtQvZf/obBniTWi5C2/ovHfw4VndkE5XYdjOhCMRjDeOEfXeN/CwfGduiUIfsoFeUxXeQXba7c7972XNv8w+dTjjUM0QeNAReW+J014dKAD/McQYXT7c0GQPIkn3Ll6R7gGjuiQoZD0TEeEqQpKoZ15g/0OPQI17QiSv9AUROa/V/TQN3dvLArec3RrsYlvBm1b8LWzltdugsC50lNKYLEp2a+ZZYqPejULRlOJh5zj/LVMyTDvwKhMxxwuDkxJ1QpoNI0OTWLom4Z71SNzI9TV1iXJrIu9Wcnd+MCaAw8o1jSXd94YU/1gnkrC9BUEOtQvEIQ7g0i6h+KL2JKk8Ydl7HruvgWMSAmNe+LshGhV4qnWHhO9/RIPQzY1tHRj2VqOyNsDpK0cww+56AdDC4gsWwY0XxoucIWIqs/GcwnWqlaT0KPr8mbK5U94/301i1WLt4YINTVvCFBrFZbIbY8eycOdeJ2teD5IfPLCRg7jjcFTwlMFNl9zdh/o3E/hHPwj7BWg0MU09pPrBLbrCgm54A6H+I6v27+jL5gkjWg/iYdks9jbfVP5y/n0dlgWEMlKasl7JvFZd56LfybW1eeaVO0gxTfXZwD8G4SI116yx7UKVRgui6Ya1YpixqXeNLc8IxtAwCU5IhwQgn+NqHnRaDv61CxKhOq4pOX7M6pkA+Pmpd4j1vn6ACUALoLLc4vpXci8VidLxzm7qFBe7s+quuJs6ETYmnpgS3LwSZxPIltgBDXz8M1k/W2ySNv2f9/NPhxLGK2D21dkHeSGmenRT3Yqcdl0m/h3OYr8V+lXNYGf8aCCpd4bWjE4QIPj7vUKN4Nrfs7ML6Y2OyS830JCnofg/k7lpFpt4SqZc5HGg1HCOrHvOdC8bP6FGDbE/VV0mX4IakzbdS/op+Kt3G24/8QbBV7y86sGSQ/vZzU8FXs7u6jIvwchsEP2BpIhW3G8uWNwa3HmjfH/ZjhhCWvluAcF+nMf14ClKg5hGgtPLJ98ueNAkc5Hs2WZlk2QHvfreCK1CCGO6nMZVSb99VM/ajr8WHTte9JSmkXq/i/U943HEbdzW6Re/S88dKgg8pGOLlAeNiqrcLkUR3/aClFpMXcOUP3rmETcWSfMXZE3TUOi8i+fqRnTYLflVx/Vb/6GJ7eIRZUA6k3RYR3iFSK9c4iDdNwJuZL2FKz/IK5VimcNWEqdXjSoxSgmF0UPlDoUlNrPcM7ftmA8Y9gKiqKEHuWN+AZRIwtVSxye2Kf8rM3lhJ5XcBXU9n4v0Oy1RU2M+4qM8AQPVwse8ErNSob5oFPWxuqZnVzo1qB/IBxkM3EVUKFUUlO3e51259GgNcJbCmlvrdjtoTW7rChm1wyCKzpCTwozUUEOIcWLneRLgMXh+SjGSFkAllzbGS5HK7LlfCMRNRDSvbQPjcXaenNYxCvu2Qyznz6StuxVj66SgI0T8B6/sfHAJYZaZ78thjOSIFumNWLQbeZixDCCC+v0YBtkxiBB3jefHqZ/dFHU+crbj6OvS1x/JDD7vlm7zOVPwpUC01nhxZuY/63E7g"
            );
            for (let [t, r] of ((n = new Map(
              x(e).flatMap((e, t) => e.map((e) => [e, (t + 1) << 24]))
            )),
            (i = new Set(A(e))),
            (o = new Map()),
            (s = new Map()),
            C(e))) {
              if (!i.has(t) && 2 == r.length) {
                let [e, n] = r,
                  i = s.get(e);
                i || ((i = new Map()), s.set(e, i)), i.set(n, t);
              }
              o.set(t, r.reverse());
            }
          })();
        let t = [],
          r = [],
          a = !1;
        function c(e) {
          let r = n.get(e);
          r && ((a = !0), (e |= r)), t.push(e);
        }
        for (let n of e)
          for (;;) {
            if (n < 128) t.push(n);
            else if (O(n)) {
              let e = n - 44032,
                t = (e / 588) | 0,
                r = ((e % 588) / 28) | 0,
                i = e % 28;
              c(4352 + t), c(4449 + r), i > 0 && c(4519 + i);
            } else {
              let e = o.get(n);
              e ? r.push(...e) : c(n);
            }
            if (!r.length) break;
            n = r.pop();
          }
        if (a && t.length > 1) {
          let e = S(t[0]);
          for (let r = 1; r < t.length; r++) {
            let n = S(t[r]);
            if (0 == n || e <= n) {
              e = n;
              continue;
            }
            let i = r - 1;
            for (;;) {
              let r = t[i + 1];
              if (((t[i + 1] = t[i]), (t[i] = r), !i || (e = S(t[--i])) <= n))
                break;
            }
            e = S(t[r]);
          }
        }
        return t;
      }
      function R(e) {
        return (function (e) {
          let t = [],
            r = [],
            n = -1,
            i = 0;
          for (let o of e) {
            let e = S(o),
              a = M(o);
            if (-1 == n) 0 == e ? (n = a) : t.push(a);
            else if (i > 0 && i >= e)
              0 == e ? (t.push(n, ...r), (r.length = 0), (n = a)) : r.push(a),
                (i = e);
            else {
              let o = (function (e, t) {
                if (e >= 4352 && e < 4371 && t >= 4449 && t < 4470)
                  return 44032 + (e - 4352) * 588 + (t - 4449) * 28;
                if (O(e) && t > 4519 && t < 4547 && (e - 44032) % 28 == 0)
                  return e + (t - 4519);
                {
                  let r = s.get(e);
                  return r && (r = r.get(t)) ? r : -1;
                }
              })(n, a);
              o >= 0
                ? (n = o)
                : 0 == i && 0 == e
                ? (t.push(n), (n = a))
                : (r.push(a), (i = e));
            }
          }
          return n >= 0 && t.push(n, ...r), t;
        })(N(e));
      }
      let T = (e) => Array.from(e);
      function F(e, t) {
        return e.P.has(t) || e.Q.has(t);
      }
      class U extends Array {
        get is_emoji() {
          return !0;
        }
      }
      function D() {
        let e, t;
        if (a) return;
        let r = v(
            "AEEUdwmgDS8BxQKKAP4BOgDjATAAngDUAIMAoABoAOAAagCOAEQAhABMAHIAOwA9ACsANgAmAGIAHgAuACgAJwAXAC0AGgAjAB8ALwAUACkAEgAeAAkAGwARABkAFgA5ACgALQArADcAFQApABAAHgAiABAAGgAeABMAGAUhBe8BFxREN8sF2wC5AK5HAW8ArQkDzQCuhzc3NzcBP68NEfMABQdHBuw5BV8FYAA9MzkI9r4ZBg7QyQAWA9CeOwLNCjcCjqkChuA/lm+RAsXTAoP6ASfnEQDytQFJAjWVCkeXAOsA6godAB/cwdAUE0WlBCN/AQUCQRjFD/MRBjHxDQSJbw0jBzUAswBxme+tnIcAYwabAysG8QAjAEMMmxcDqgPKQyDXCMMxA7kUQwD3NXOrAKmFIAAfBC0D3x4BJQDBGdUFAhEgVD8JnwmQJiNWYUzrg0oAGwAUAB0AFnNcACkAFgBP9h3gPfsDOWDKneY2ChglX1UDYD30ABsAFAAdABZzIGRAnwDD8wAjAEEMzRbDqgMB2sAFYwXqAtCnAsS4AwpUJKRtFHsadUz9AMMVbwLpABM1NJEX0ZkCgYMBEyMAxRVvAukAEzUBUFAtmUwSAy4DBTER33EftQHfSwB5MxJ/AjkWKQLzL8E/cwBB6QH9LQDPDtO9ASNriQC5DQANAwCK21EFI91zHwCoL9kBqQcHBwcHKzUDowBvAQohPvU3fAQgHwCyAc8CKQMA5zMSezr7ULgFmDp/LzVQBgEGAi8FYQVgt8AFcTtlQhpCWEmfe5tmZ6IAExsDzQ8t+X8rBKtTAltbAn0jsy8Bl6utPWMDTR8Ei2kRANkDBrNHNysDBzECQWUAcwFpJ3kAiyUhAJ0BUb8AL3EfAbfNAz81KUsFWwF3YQZtAm0A+VEfAzEJDQBRSQCzAQBlAHsAM70GD/v3IZWHBwARKQAxALsjTwHZAeMPEzmXgIHwABIAGQA8AEUAQDt3gdvIEGcQZAkGTRFMdEIVEwK0D64L7REdDNkq09PgADSxB/MDWwfzA1sDWwfzB/MDWwfzA1sDWwNbA1scEvAi28gQZw9QBHUFlgWTBN4IiyZREYkHMAjaVBV0JhxPA00BBCMtSSQ7mzMTJUpMFE0LCAQ2SmyvfUADTzGzVP2QqgPTMlc5dAkGHnkSqAAyD3skNb1OhnpPcagKU0+2tYdJak5vAsY6sEAACikJm2/Dd1YGRRAfJ6kQ+ww3AbkBPw3xS9wE9QY/BM0fgRkdD9GVoAipLeEM8SbnLqWAXiP5KocF8Uv4POELUVFsD10LaQnnOmeBUgMlAREijwrhDT0IcRD3Cs1vDekRSQc9A9lJngCpBwULFR05FbkmFGKwCw05ewb/GvoLkyazEy17AAXXGiUGUQEtGwMA0y7rhbRaNVwgT2MGBwspI8sUrFAkDSlAu3hMGh8HGSWtApVDdEqLUToelyH6PEENai4XUYAH+TwJGVMLhTyiRq9FEhHWPpE9TCJNTDAEOYMsMyePCdMPiQy9fHYBXQklCbUMdRM1ERs3yQg9Bx0xlygnGQglRplgngT7owP3E9UDDwVDCUUHFwO5HDETMhUtBRGBKNsC9zbZLrcCk1aEARsFzw8pH+MQVEfkDu0InwJpA4cl7wAxFSUAGyKfCEdnAGOP3FMJLs8Iy2pwI3gDaxTrZRF3B5UOWwerHDcVwxzlcMxeD4YMKKezCV8BeQmdAWME5wgNNV+MpCBFZ1eLXBifIGVBQ14AAjUMaRWjRMGHfAKPD28SHwE5AXcHPQ0FAnsR8RFvEJkI74YINbkz/DopBFMhhyAVCisDU2zSCysm/Qz8bQGnEmYDEDRBd/Jnr2C6KBgBBx0yyUFkIfULlk/RDKAaxRhGVDIZ6AfDA/ca9yfuQVsGAwOnBxc6UTPyBMELbQiPCUMATQ6nGwfbGG4KdYzUATWPAbudA1uVhwJzkwY7Bw8Aaw+LBX3pACECqwinAAkA0wNbAD0CsQehAB0AiUUBQQMrMwEl6QKTA5cINc8BmTMB9y0EH8cMGQD7O25OAsO1AoBuZqYF4VwCkgJNOQFRKQQJUktVA7N15QDfAE8GF+NLARmvTs8e50cB43MvAMsA/wAJOQcJRQHRAfdxALsBYws1Caa3uQFR7S0AhwAZbwHbAo0A4QA5AIP1AVcAUQVd/QXXAlNNARU1HC9bZQG/AyMBNwERAH0Gz5GpzQsjBHEH1wIQHxXlAu8yB7kFAyLjE9FCyQK94lkAMhoKPAqrCqpgX2Q3CjV2PVQAEh+sPss/UgVVO1c7XDtXO1w7VztcO1c7XDtXO1wDm8Pmw+YKcF9JYe8Mqg3YRMw6TRPfYFVgNhPMLbsUxRXSJVoZQRrAJwkl6FUNDwgt12Y0CDA0eRfAAEMpbINFY4oeNApPHOtTlVT8LR8AtUumM7MNsBsZREQFS3XxYi4WEgomAmSFAmJGX1GzAV83JAKh+wJonAJmDQKfiDgfDwJmPwJmKgRyBIMDfxcDfpY5Cjl7GzmGOicnAmwhAjI6OA4CbcsCbbLzjgM3a0kvAWsA4gDlAE4JB5wMkQECD8YAEbkCdzMCdqZDAnlPRwJ4viFg30WyRvcCfEMCeswCfQ0CfPRIBEiBZygALxlJXEpfGRtK0ALRBQLQ0EsrA4hTA4fqRMmRNgLypV0HAwOyS9JMMSkH001QTbMCi0MCitzFHwshR2sJuwKOOwKOYESbhQKO3QKOYHxRuFM5AQ5S2FSJApP/ApMQAO0AIFUiVbNV1AosHymZijLleGpFPz0Cl6MC77ZYJawAXSkClpMCloCgAK1ZsFoNhVEAPwKWuQKWUlxIXNUCmc8CmWhczl0LHQKcnznGOqECnBoCn58CnryOACETNS4TAp31Ap6WALlBYThh8wKe1wKgcgGtAp6jIwKeUqljzGQrKS8CJ7MCJoICoP8CoFDbAqYzAqXSAqgDAIECp/ZogGi1AAdNaiBq1QKs5wKssgKtawKtBgJXIQJV4AKx5dsDH1JsmwKywRECsuwbbORtZ21MYwMl0QK2YD9DbpQDKUkCuGICuUsZArkue3A6cOUCvR0DLbYDMhUCvoxyBgMzdQK+HnMmc1MCw88CwwhzhnRPOUl05AM8qwEDPJ4DPcMCxYACxksCxhSNAshtVQLISALJUwLJMgJkoQLd1nh9ZXiyeSlL1AMYp2cGAmH4GfeVKHsPXpZevxUCz28Cz3AzT1fW9xejAMqxAs93AS3uA04Wfk8JAtwrAtuOAtJTA1JgA1NjAQUDVZCAjUMEzxrxZEl5A4LSg5EC2ssC2eKEFIRNp0ADhqkAMwNkEoZ1Xf0AWQLfaQLevHd7AuIz7RgB8zQrAfSfAfLWiwLr9wLpdH0DAur9AuroAP1LAb0C7o0C66CWrpcHAu5DA4XkmH1w5HGlAvMHAG0DjhqZlwL3FwORcgOSiwL3nAL53QL4apogmq+/O5siA52HAv7+AR8APZ8gAZ+3AwWRA6ZuA6bdANXJAwZuoYyiCQ0DDE0BEwEjB3EGZb1rCQC/BG/DFY8etxEAG3k9ACcDNxJRA42DAWcrJQCM8wAlAOanC6OVCLsGI6fJBgCvBRnDBvElRUYFFoAFcD9GSDNCKUK8X3kZX8QAls0FOgCQVCGbwTsuYDoZutcONxjOGJHJ/gVfBWAFXwVgBWsFYAVfBWAFXwVgBV8FYAVfBWBOHQjfjW8KCgoKbF7xMwTRA7kGN8PDAMMEr8MA70gxFroFTj5xPnhCR0K+X30/X/AAWBkzswCNBsxzzASm70aCRS4rDDMeLz49fnXfcsH5GcoscQFz13Y4HwVnBXLJycnACNdRYwgICAqEXoWTxgA7P4kACxbZBu21Kw0AjMsTAwkVAOVtJUUsJ1JCuULESUArXy9gPi9AKwnJRQYKTD9LPoA+iT54PnkCkULEUUpDX9NWV3JVEjQAc1w3A3IBE3YnX+g7QiMJb6MKaiszRCUuQrNCxDPMCcwEX9EWJzYREBEEBwIHKn6l33JCNVIfybPJtAltydPUCmhBZw/tEKsZAJOVJU1CLRuxbUHOQAo7P0s+eEJHHA8SJVRPdGM0NVrpvBoKhfUlM0JHHGUQUhEWO1xLSj8MO0ucNAqJIzVCRxv9EFsqKyA4OQgNj2nwZgp5ZNFgE2A1K3YHS2AhQQojJmC7DgpzGG1WYFUZCQYHZO9gHWCdYIVgu2BTYJlwFh8GvRbcXbG8YgtDHrMBwzPVyQonHQgkCyYBgQJ0Ajc4nVqIAwGSCsBPIgDsK3SWEtIVBa5N8gGjAo+kVwVIZwD/AEUSCDweX4ITrRQsJ8K3TwBXFDwEAB0TvzVcAtoTS20RIwDgVgZ9BBImYgA5AL4Coi8LFnezOkCnIQFjAY4KBAPh9RcGsgZSBsEAJctdsWIRu2kTkQstRw7DAcMBKgpPBGIGMDAwKCYnKTQaLg4AKRSVAFwCdl+YUZ0JdicFD3lPAdt1F9ZZKCGxuE3yBxkFVGcA/wBFEgiCBwAOLHQSjxOtQDg1z7deFRMAZ8QTAGtKb1ApIiPHADkAvgKiLy1DFtYCmBiDAlDDWNB0eo7fpaMO/aEVRRv0ATEQZBIODyMEAc8JQhCbDRgzFD4TAEMAu9YBCgCsAOkAm5I3ABwAYxvONnR+MhXJAxgKQyxL2+kkJhMbhQKDBMkSsvF0AD9BNQ6uQC7WqSQHwxEAEEIu1hkhAH2z4iQPwyJPHNWpdyYBRSpnJALzoBAEVPPsH20MxA0CCEQKRgAFyAtFAlMNwwjEDUQJRArELtapMg7DDZgJIw+TGukEIwvDFkMAqAtDEMMMBhioe+QAO3MMRAACrgnEBSPY9Q0FDnbSBoMAB8MSYxkSxAEJAPIJAAB8FWMOFtMc/HcXwxhDAC7DAvOowwAewwJdKDKHAAHDAALrFUQVwwAbwyvzpWMWv8wA/ABpAy++bcYDUKPD0KhDCwKmJ1MAAmMA5+UZwxAagwipBRL/eADfw6fDGOMCGsOjk3l6BwOpo4sAEsMOGxMAA5sAbcMOAAvDp0MJGkMDwgipnNIPAwfIqUMGAOGDAAPzABXDAAcDAAnDAGmTABrDAA7DChjDjnEWAwABYwAOcwAuUyYABsMAF8MIKQANUgC6wy4AA8MADqMq8wCyYgAcIwAB8wqpAAXOCx0V4wAHowBCwwEKAGnDAAuDAB3DAAjDCakABdIAbqcZ3QCZCCkABdIAAAFDAAfjAB2jCCkABqIACYMAGzMAbSMA5sOIAAhjAAhDABTDBAkpAAbSAOOTAAlDC6kOzPtnAAdDAG6kQFAATwAKwwwAA0MACbUDPwAHIwAZgwACE6cDAAojAApDAAoDp/MGwwAJIwADEwAQQwgAFEMAEXMAD5MADfMADcMAGRMOFiMAFUMAbqMWuwHDAMIAE0MLAGkzEgDhUwACQwAEWgAXgwUjAAbYABjDBSYBgzBaAEFNALcQBxUMegAwMngBrA0IZgJ0KxQHBREPd1N0ZzKRJwaIHAZqNT4DqQq8BwngAB4DAwt2AX56T1ocKQNXAh1GATQGC3tOxYNagkgAMQA5CQADAQEAWxLjAIOYNAEzAH7tFRk6TglSAF8NAAlYAQ+S1ACAQwQorQBiAN4dAJ1wPyeTANVzuQDX3AIeEMp9eyMgXiUAEdkBkJizKltbVVAaRMqRAAEAhyQ/SDEz6BmfVwB6ATEsOClKIRcDOF0E/832AFNt5AByAnkCRxGCOs94NjXdAwINGBonDBwPALW2AwICAgAAAAAAAAYDBQMDARrUAwAtAAAAAgEGBgYGBgYFBQUFBQUEBQYHCAkEBQUFBQQAAAICAAAAIgCNAJAAlT0A6gC7ANwApEQAwgCyAK0AqADuAKYA2gCjAOcBCAEDAMcAgQBiANIA1AEDAN4A8gCQAKkBMQDqAN8A3AsBCQ8yO9ra2tq8xuLT1tRJOB0BUgFcNU0BWgFpAWgBWwFMUUlLbhMBUxsNEAs6PhMOACcUKy0vMj5AQENDQ0RFFEYGJFdXV1dZWVhZL1pbXVxcI2NnZ2ZoZypsbnZ1eHh4eHh4enp6enp6enp6enp8fH18e2IARPIASQCaAHgAMgBm+ACOAFcAVwA3AnbvAIsABfj4AGQAk/IAnwBPAGIAZP//sACFAIUAaQBWALEAJAC2AIMCQAJDAPwA5wD+AP4A6AD/AOkA6QDoAOYALwJ7AVEBQAE+AVQBPgE+AT4BOQE4ATgBOAEcAVgXADEQCAEAUx8SHgsdHhYAjgCWAKYAUQBqIAIxAHYAbwCXAxUDJzIDIUlGTzEAkQJPAMcCVwKkAMAClgKWApYClgKWApYCiwKWApYClgKWApYClgKVApUCmAKgApcClgKWApQClAKUApQCkgKVAnUB1AKXAp8ClgKWApUeAIETBQD+DQOfAmECOh8BVBg9AuIZEjMbAU4/G1WZAXusRAFpYQEFA0FPAQYAmTEeIJdyADFoAHEANgCRA5zMk/C2jGINwjMWygIZCaXdfDILBCs5dAE7YnQBugDlhoiHhoiGiYqKhouOjIaNkI6Ij4qQipGGkoaThpSSlYaWhpeKmIaZhpqGm4aci52QnoqfhuIC4XTpAt90AIp0LHSoAIsAdHQEQwRABEIERQRDBEkERgRBBEcESQRIBEQERgRJAJ5udACrA490ALxuAQ10ANFZdHQA13QCFHQA/mJ0AP4BIQD+APwA/AD9APwDhGZ03ASMK23HAP4A/AD8AP0A/CR0dACRYnQA/gCRASEA/gCRAvQA/gCRA4RmdNwEjCttxyR0AP9idAEhAP4A/gD8APwA/QD8AP8A/AD8AP0A/AOEZnTcBIwrbcckdHQAkWJ0ASEA/gCRAP4AkQL0AP4AkQOEZnTcBIwrbcckdAJLAT50AlIBQXQCU8l0dAJfdHQDpgL0A6YDpgOnA6cDpwOnA4RmdNwEjCttxyR0dACRYnQBIQOmAJEDpgCRAvQDpgCRA4RmdNwEjCttxyR0BDh0AJEEOQCRDpU5dSgCADR03gV2CwArdAEFAM5iCnR0AF1iAAYcOgp0dACRCnQAXAEIwWZ0CnRmdHQAkWZ0CnRmdEXgAFF03gp0dEY0tlT2u3SOAQTwscwhjZZKrhYcBSfFp9XNbKiVDOD2b+cpe4/Z17mQnbtzzhaeQtE2GGj0IDNTjRUSyTxxw/RPHW/+vS7d1NfRt9z9QPZg4X7QFfhCnkvgNPIItOsC2eV6hPannZNHlZ9xrwZXIMOlu3jSoQSq78WEjwLjw1ELSlF1aBvfzwk5ZX7AUvQzjPQKbDuQ+sm4wNOp4A6AdVuRS0t1y/DZpg4R6m7FNjM9HgvW7Bi88zaMjOo6lM8wtBBdj8LP4ylv3zCXPhebMKJc066o9sF71oFW/8JXu86HJbwDID5lzw5GWLR/LhT0Qqnp2JQxNZNfcbLIzPy+YypqRm/lBmGmex+82+PisxUumSeJkALIT6rJezxMH+CTJmQtt5uwTVbL3ptmjDUQzlSIvWi8Tl7ng1NpuRn1Ng4n14Qc+3Iil7OwkvNWogLSPkn3pihIFytyIGmMhOe3n1tWsuMy9BdKyqF4Z3v2SgggTL9KVvMXPnCbRe+oOuFFP3HejBG/w9gvmfNYvg6JuWia2lcSSN1uIjBktzoIazOHPJZ7kKHPz8mRWVdW3lA8WGF9dQF6Bm673boov3BUWDU2JNcahR23GtfHKLOz/viZ+rYnZFaIznXO67CYEJ1fXuTRpZhYZkKe54xeoagkNGLs+NTZHE0rX45/XvQ2RGADX6vcAvdxIUBV27wxGm2zjZo4X3ILgAlrOFheuZ6wtsvaIj4yLY7qqawlliaIcrz2G+c3vscAnCkCuMzMmZvMfu9lLwTvfX+3cVSyPdN9ZwgDZhfjRgNJcLiJ67b9xx8JHswprbiE3v9UphotAPIgnXVIN5KmMc0piXhc6cChPnN+MRhG9adtdttQTTwSIpl8I4/j//d3sz1326qTBTpPRM/Hgh3kzqEXs8ZAk4ErQhNO8hzrQ0DLkWMA/N+91tn2MdOJnWC2FCZehkQrwzwbKOjhvZsbM95QoeL9skYyMf4srVPVJSgg7pOLUtr/n9eT99oe9nLtFRpjA9okV2Kj8h9k5HaC0oivRD8VyXkJ81tcd4fHNXPCfloIQasxsuO18/46dR2jgul/UIet2G0kRvnyONMKhHs6J26FEoqSqd+rfYjeEGwHWVDpX1fh1jBBcKGMqRepju9Y00mDVHC+Xdij/j44rKfvfjGinNs1jO/0F3jB83XCDINN/HB84axlP+3E/klktRo+vl3U/aiyMJbIodE1XSsDn6UAzIoMtUObY2+k/4gY/l+AkZJ5Sj2vQrkyLm3FoxjhDX+31UXBFf9XrAH31fFqoBmDEZvhvvpnZ87N+oZEu7U9O/nnk+QWj3x8uyoRbEnf+O5UMr9i0nHP38IF5AvzrBW8YWBUR0mIAzIvndQq9N3v/Jto3aPjPXUPl8ASdPPyAp7jENf8bk7VMM9ol9XGmlBmeDMuGqt+WzuL6CXAxXjIhCPM5vACchgMJ/8XBGLO/D1isVvGhwwHHr1DLaI5mn2Jr/b1pUD90uciDaS8cXNDzCWvNmT/PhQe5e8nTnnnkt8Ds/SIjibcum/fqDhKopxAY8AkSrPn+IGDEKOO+U3XOP6djFs2H5N9+orhOahiQk5KnEUWa+CzkVzhp8bMHRbg81qhjjXuIKbHjSLSIBKWqockGtKinY+z4/RdBUF6pcc3JmnlxVcNgrI4SEzKUZSwcD2QCyxzKve+gAmg6ZuSRkpPFa6mfThu7LJNu3H5K42uCpNvPAsoedolKV/LHe/eJ+BbaG5MG0NaSGVPRUmNFMFFSSpXEcXwbVh7UETOZZtoVNRGOIbbkig3McEtR68cG0RZAoJevWYo7Dg/lZ1CQzblWeUvVHmr8fY4Nqd9JJiH/zEX24mJviH60fAyFr0A3c4bC1j3yZU60VgJxXn8JgJXLUIsiBnmKmMYz+7yBQFBvqb2eYnuW59joZBf56/wXvWIR4R8wTmV80i1mZy+S4+BUES+hzjk0uXpC///z/IlqHZ1monzlXp8aCfhGKMti73FI1KbL1q6IKO4fuBuZ59gagjn5xU79muMpHXg6S+e+gDM/U9BKLHbl9l6o8czQKl4RUkJJiqftQG2i3BMg/TQlUYFkJDYBOOvAugYuzYSDnZbDDd/aSd9x0Oe6F+bJcHfl9+gp6L5/TgA+BdFFovbfCrQ40s5vMPw8866pNX8zyFGeFWdxIpPVp9Rg1UPOVFbFZrvaFq/YAzHQgqMWpahMYfqHpmwXfHL1/kpYmGuHFwT55mQu0dylfNuq2Oq0hTMCPwqfxnuBIPLXfci4Y1ANy+1CUipQxld/izVh16WyG2Q0CQQ9NqtAnx1HCHwDj7sYxOSB0wopZSnOzxQOcExmxrVTF2BkOthVpGfuhaGECfCJpJKpjnihY+xOT2QJxN61+9K6QSqtv2Shr82I3jgJrqBg0wELFZPjvHpvzTtaJnLK6Vb97Yn933koO/saN7fsjwNKzp4l2lJVx2orjCGzC/4ZL4zCver6aQYtC5sdoychuFE6ufOiog+VWi5UDkbmvmtah/3aArEBIi39s5ILUnlFLgilcGuz9CQshEY7fw2ouoILAYPVT/gyAIq3TFAIwVsl+ktkRz/qGfnCDGrm5gsl/l9QdvCWGsjPz3dU7XuqKfdUrr/6XIgjp4rey6AJBmCmUJMjITHVdFb5m1p+dLMCL8t55zD42cmftmLEJC0Da04YiRCVUBLLa8D071/N5UBNBXDh0LFsmhV/5B5ExOB4j3WVG/S3lfK5o+V6ELHvy6RR9n4ac+VsK4VE4yphPvV+kG9FegTBH4ZRXL2HytUHCduJazB/KykjfetYxOXTLws267aGOd+I+JhKP//+VnXmS90OD/jvLcVu0asyqcuYN1mSb6XTlCkqv1vigZPIYwNF/zpWcT1GR/6aEIRjkh0yhg4LXJfaGobYJTY4JI58KiAKgmmgAKWdl5nYCeLqavRJGQNuYuZtZFGx+IkI4w4NS2xwbetNMunOjBu/hmKCI/w7tfiiyUd//4rbTeWt4izBY8YvGIN6vyKYmP/8X8wHKCeN+WRcKM70+tXKNGyevU9H2Dg5BsljnTf8YbsJ1TmMs74Ce2XlHisleguhyeg44rQOHZuw/6HTkhnnurK2d62q6yS7210SsAIaR+jXMQA+svkrLpsUY+F30Uw89uOdGAR6vo4FIME0EfVVeHTu6eKicfhSqOeXJhbftcd08sWEnNUL1C9fnprTgd83IMut8onVUF0hvqzZfHduPjbjwEXIcoYmy+P6tcJZHmeOv6VrvEdkHDJecjHuHeWANe79VG662qTjA/HCvumVv3qL+LrOcpqGps2ZGwQdFJ7PU4iuyRlBrwfO+xnPyr47s2cXVbWzAyznDiBGjCM3ksxjjqM62GE9C8f5U38kB3VjtabKp/nRdvMESPGDG90bWRLAt1Qk5DyLuazRR1YzdC1c+hZXvAWV8xA72S4A8B67vjVhbba3MMop293FeEXpe7zItMWrJG/LOH9ByOXmYnNJfjmfuX9KbrpgLOba4nZ+fl8Gbdv/ihv+6wFGKHCYrVwmhFC0J3V2bn2tIB1wCc1CST3d3X2OyxhguXcs4sm679UngzofuSeBewMFJboIQHbUh/m2JhW2hG9DIvG2t7yZIzKBTz9wBtnNC+2pCRYhSIuQ1j8xsz5VvqnyUIthvuoyyu7fNIrg/KQUVmGQaqkqZk/Vx5b33/gsEs8yX7SC1J+NV4icz6bvIE7C5G6McBaI8rVg56q5QBJWxn/87Q1sPK4+sQa8fLU5gXo4paaq4cOcQ4wR0VBHPGjKh+UlPCbA1nLXyEUX45qZ8J7/Ln4FPJE2TdzD0Z8MLSNQiykMMmSyOCiFfy84Rq60emYB2vD09KjYwsoIpeDcBDTElBbXxND72yhd9pC/1CMid/5HUMvAL27OtcIJDzNKpRPNqPOpyt2aPGz9QWIs9hQ9LiX5s8m9hjTUu/f7MyIatjjd+tSfQ3ufZxPpmJhTaBtZtKLUcfOCUqADuO+QoH8B9v6U+P0HV1GLQmtoNFTb3s74ivZgjES0qfK+8RdGgBbcCMSy8eBvh98+et1KIFqSe1KQPyXULBMTsIYnysIwiZBJYdI20vseV+wuJkcqGemehKjaAb9L57xZm3g2zX0bZ2xk/fU+bCo7TlnbW7JuF1YdURo/2Gw7VclDG1W7LOtas2LX4upifZ/23rzpsnY/ALfRgrcWP5hYmV9VxVOQA1fZvp9F2UNU+7d7xRyVm5wiLp3/0dlV7vdw1PMiZrbDAYzIVqEjRY2YU03sJhPnlwIPcZUG5ltL6S8XCxU1eYS5cjr34veBmXAvy7yN4ZjArIG0dfD/5UpBNlX1ZPoxJOwyqRi3wQWtOzd4oNKh0LkoTm8cwqgIfKhqqGOhwo71I+zXnMemTv2B2AUzABWyFztGgGULjDDzWYwJUVBTjKCn5K2QGMK1CQT7SzziOjo+BhAmqBjzuc3xYym2eedGeOIRJVyTwDw37iCMe4g5Vbnsb5ZBdxOAnMT7HU4DHpxWGuQ7GeiY30Cpbvzss55+5Km1YsbD5ea3NI9QNYIXol5apgSu9dZ8f8xS5dtHpido5BclDuLWY4lhik0tbJa07yJhH0BOyEut/GRbYTS6RfiTYWGMCkNpfSHi7HvdiTglEVHKZXaVhezH4kkXiIvKopYAlPusftpE4a5IZwvw1x/eLvoDIh/zpo9FiQInsTb2SAkKHV42XYBjpJDg4374XiVb3ws4qM0s9eSQ5HzsMU4OZJKuopFjBM+dAZEl8RUMx5uU2N486Kr141tVsGQfGjORYMCJAMsxELeNT4RmWjRcpdTGBwcx6XN9drWqPmJzcrGrH4+DRc7+n1w3kPZwu0BkNr6hQrqgo7JTB9A5kdJ/H7P4cWBMwsmuixAzJB3yrQpnGIq90lxAXLzDCdn1LPibsRt7rHNjgQBklRgPZ8vTbjXdgXrTWQsK5MdrXXQVPp0Rinq3frzZKJ0qD6Qhc40VzAraUXlob1gvkhK3vpmHgI6FRlQZNx6eRqkp0zy4AQlX813fAPtL3jMRaitGFFjo0zmErloC+h+YYdVQ6k4F/epxAoF0BmqEoKNTt6j4vQZNQ2BoqF9Vj53TOIoNmDiu9Xp15RkIgQIGcoLpfoIbenzpGUAtqFJp5W+LLnx38jHeECTJ/navKY1NWfN0sY1T8/pB8kIH3DU3DX+u6W3YwpypBMYOhbSxGjq84RZ84fWJow8pyHqn4S/9J15EcCMsXqrfwyd9mhiu3+rEo9pPpoJkdZqHjra4NvzFwuThNKy6hao/SlLw3ZADUcUp3w3SRVfW2rhl80zOgTYnKE0Hs2qp1J6H3xqPqIkvUDRMFDYyRbsFI3M9MEyovPk8rlw7/0a81cDVLmBsR2ze2pBuKb23fbeZC0uXoIvDppfTwIDxk1Oq2dGesGc+oJXWJLGkOha3CX+DUnzgAp9HGH9RsPZN63Hn4RMA5eSVhPHO+9RcRb/IOgtW31V1Q5IPGtoxPjC+MEJbVlIMYADd9aHYWUIQKopuPOHmoqSkubnAKnzgKHqgIOfW5RdAgotN6BN+O2ZYHkuemLnvQ8U9THVrS1RtLmKbcC7PeeDsYznvqzeg6VCNwmr0Yyx1wnLjyT84BZz3EJyCptD3yeueAyDWIs0L2qs/VQ3HUyqfrja0V1LdDzqAikeWuV4sc7RLIB69jEIBjCkyZedoUHqCrOvShVzyd73OdrJW0hPOuQv2qOoHDc9xVb6Yu6uq3Xqp2ZaH46A7lzevbxQEmfrzvAYSJuZ4WDk1Hz3QX1LVdiUK0EvlAGAYlG3Md30r7dcPN63yqBCIj25prpvZP0nI4+EgWoFG95V596CurXpKRBGRjQlHCvy5Ib/iW8nZJWwrET3mgd6mEhfP4KCuaLjopWs7h+MdXFdIv8dHQJgg1xi1eYqB0uDYjxwVmri0Sv5XKut/onqapC+FQiC2C1lvYJ9MVco6yDYsS3AANUfMtvtbYI2hfwZatiSsnoUeMZd34GVjkMMKA+XnjJpXgRW2SHTZplVowPmJsvXy6w3cfO1AK2dvtZEKTkC/TY9LFiKHCG0DnrMQdGm2lzlBHM9iEYynH2UcVMhUEjsc0oDBTgo2ZSQ1gzkAHeWeBXYFjYLuuf8yzTCy7/RFR81WDjXMbq2BOH5dURnxo6oivmxL3cKzKInlZkD31nvpHB9Kk7GfcfE1t+1V64b9LtgeJGlpRFxQCAqWJ5DoY77ski8gsOEOr2uywZaoO/NGa0X0y1pNQHBi3b2SUGNpcZxDT7rLbBf1FSnQ8guxGW3W+36BW0gBje4DOz6Ba6SVk0xiKgt+q2JOFyr4SYfnu+Ic1QZYIuwHBrgzr6UvOcSCzPTOo7D6IC4ISeS7zkl4h+2VoeHpnG/uWR3+ysNgPcOIXQbv0n4mr3BwQcdKJxgPSeyuP/z1Jjg4e9nUvoXegqQVIE30EHx5GHv+FAVUNTowYDJgyFhf5IvlYmEqRif6+WN1MkEJmDcQITx9FX23a4mxy1AQRsOHO/+eImX9l8EMJI3oPWzVXxSOeHU1dUWYr2uAA7AMb+vAEZSbU3qob9ibCyXeypEMpZ6863o6QPqlqGHZkuWABSTVNd4cOh9hv3qEpSx2Zy/DJMP6cItEmiBJ5PFqQnDEIt3NrA3COlOSgz43D7gpNFNJ5MBh4oFzhDPiglC2ypsNU4ISywY2erkyb1NC3Qh/IfWj0eDgZI4/ln8WPfBsT3meTjq1Uqt1E7Zl/qftqkx6aM9KueMCekSnMrcHj1CqTWWzEzPsZGcDe3Ue4Ws+XFYVxNbOFF8ezkvQGR6ZOtOLU2lQEnMBStx47vE6Pb7AYMBRj2OOfZXfisjJnpTfSNjo6sZ6qSvNxZNmDeS7Gk3yYyCk1HtKN2UnhMIjOXUzAqDv90lx9O/q/AT1ZMnit5XQe9wmQxnE/WSH0CqZ9/2Hy+Sfmpeg8RwsHI5Z8kC8H293m/LHVVM/BA7HaTJYg5Enk7M/xWpq0192ACfBai2LA/qrCjCr6Dh1BIMzMXINBmX96MJ5Hn2nxln/RXPFhwHxUmSV0EV2V0jm86/dxxuYSU1W7sVkEbN9EzkG0QFwPhyHKyb3t+Fj5WoUUTErcazE/N6EW6Lvp0d//SDPj7EV9UdJN+Amnf3Wwk3A0SlJ9Z00yvXZ7n3z70G47Hfsow8Wq1JXcfwnA+Yxa5mFsgV464KKP4T31wqIgzFPd3eCe3j5ory5fBF2hgCFyVFrLzI9eetNXvM7oQqyFgDo4CTp/hDV9NMX9JDHQ/nyHTLvZLNLF6ftn2OxjGm8+PqOwhxnPHWipkE/8wbtyri80Sr7pMNkQGMfo4ZYK9OcCC4ESVFFbLMIvlxSoRqWie0wxqnLfcLSXMSpMMQEJYDVObYsXIQNv4TGNwjq1kvT1UOkicTrG3IaBZ3XdScS3u8sgeZPVpOLkbiF940FjbCeNRINNvDbd01EPBrTCPpm12m43ze1bBB59Ia6Ovhnur/Nvx3IxwSWol+3H2qfCJR8df6aQf4v6WiONxkK+IqT4pKQrZK/LplgDI/PJZbOep8dtbV7oCr6CgfpWa8NczOkPx81iSHbsNhVSJBOtrLIMrL31LK9TqHqAbAHe0RLmmV806kRLDLNEhUEJfm9u0sxpkL93Zgd6rw+tqBfTMi59xqXHLXSHwSbSBl0EK0+loECOPtrl+/nsaFe197di4yUgoe4jKoAJDXc6DGDjrQOoFDWZJ9HXwt8xDrQP+7aRwWKWI1GF8s8O4KzxWBBcwnl3vnl1Oez3oh6Ea1vjR7/z7DDTrFtqU2W/KAEzAuXDNZ7MY73MF216dzdSbWmUp4lcm7keJfWaMHgut9x5C9mj66Z0lJ+yhsjVvyiWrfk1lzPOTdhG15Y7gQlXtacvI7qv/XNSscDwqkgwHT/gUsD5yB7LdRRvJxQGYINn9hTpodKFVSTPrtGvyQw+HlRFXIkodErAGu9Iy1YpfSPc3jkFh5CX3lPxv7aqjE/JAfTIpEjGb/H7MO0e2vsViSW1qa/Lmi4/n4DEI3g7lYrcanspDfEpKkdV1OjSLOy0BCUqVoECaB55vs06rXl4jqmLsPsFM/7vYJ0vrBhDCm/00A/H81l1uekJ/6Lml3Hb9+NKiLqATJmDpyzfYZFHumEjC662L0Bwkxi7E9U4cQA0XMVDuMYAIeLMPgQaMVOd8fmt5SflFIfuBoszeAw7ow5gXPE2Y/yBc/7jExARUf/BxIHQBF5Sn3i61w4z5xJdCyO1F1X3+3ax+JSvMeZ7S6QSKp1Fp/sjYz6Z+VgCZzibGeEoujryfMulH7Rai5kAft9ebcW50DyJr2uo2z97mTWIu45YsSnNSMrrNUuG1XsYBtD9TDYzQffKB87vWbkM4EbPAFgoBV4GQS+vtFDUqOFAoi1nTtmIOvg38N4hT2Sn8r8clmBCXspBlMBYTnrqFJGBT3wZOzAyJDre9dHH7+x7qaaKDOB4UQALD5ecS0DE4obubQEiuJZ0EpBVpLuYcce8Aa4PYd/V4DLDAJBYKQPCWTcrEaZ5HYbJi11Gd6hjGom1ii18VHYnG28NKpkz2UKVPxlhYSp8uZr367iOmoy7zsxehW9wzcy2zG0a80PBMCRQMb32hnaHeOR8fnNDzZhaNYhkOdDsBUZ3loDMa1YP0uS0cjUP3b/6DBlqmZOeNABDsLl5BI5QJups8uxAuWJdkUB/pO6Zax6tsg7fN5mjjDgMGngO+DPcKqiHIDbFIGudxtPTIyDi9SFMKBDcfdGQRv41q1AqmxgkVfJMnP8w/Bc7N9/TR6C7mGObFqFkIEom8sKi2xYqJLTCHK7cxzaZvqODo22c3wisBCP4HeAgcRbNPAsBkNRhSmD48dHupdBRw4mIvtS5oeF6zeT1KMCyhMnmhpkFAGWnGscoNkwvQ8ZM5lE/vgTHFYL99OuNxdFBxTEDd5v2qLR8y9WkXsWgG6kZNndFG+pO/UAkOCipqIhL3hq7cRSdrCq7YhUsTocEcnaFa6nVkhnSeRYUA1YO0z5itF9Sly3VlxYDw239TJJH6f3EUfYO5lb7bcFcz8Bp7Oo8QmnsUHOz/fagVUBtKEw1iT88j+aKkv8cscKNkMxjYr8344D1kFoZ7/td1W6LCNYN594301tUGRmFjAzeRg5vyoM1F6+bJZ/Q54jN/k8SFd3DxPTYaAUsivsBfgTn7Mx8H2SpPt4GOdYRnEJOH6jHM2p6SgB0gzIRq6fHxGMmSmqaPCmlfwxiuloaVIitLGN8wie2CDWhkzLoCJcODh7KIOAqbHEvXdUxaS4TTTs07Clzj/6GmVs9kiZDerMxEnhUB6QQPlcfqkG9882RqHoLiHGBoHfQuXIsAG8GTAtao2KVwRnvvam8jo1e312GQAKWEa4sUVEAMG4G6ckcONDwRcg1e2D3+ohXgY4UAWF8wHKQMrSnzCgfFpsxh+aHXMGtPQroQasRY4U6UdG0rz1Vjbka0MekOGRZQEvqQFlxseFor8zWFgHek3v29+WqN6gaK5gZOTOMZzpQIC1201LkMCXild3vWXSc5UX9xcFYfbRPzGFa1FDcPfPB/jUEq/FeGt419CI3YmBlVoHsa4KdcwQP5ZSwHHhFJ7/Ph/Rap/4vmG91eDwPP0lDfCDRCLszTqfzM71xpmiKi2HwS4WlqvGNwtvwF5Dqpn6KTq8ax00UMPkxDcZrEEEsIvHiUXXEphdb4GB4FymlPwBz4Gperqq5pW7TQ6/yNRhW8VT5NhuP0udlxo4gILq5ZxAZk8ZGh3g4CqxJlPKY7AQxupfUcVpWT5VItp1+30UqoyP4wWsRo3olRRgkWZZ2ZN6VC3OZFeXB8NbnUrSdikNptD1QiGuKkr8EmSR/AK9Rw+FF3s5uwuPbvHGiPeFOViltMK7AUaOsq9+x9cndk3iJEE5LKZRlWJbKOZweROzmPNVPkjE3K/TyA57Rs68TkZ3MR8akKpm7cFjnjPd/DdkWjgYoKHSr5Wu5ssoBYU4acRs5g2DHxUmdq8VXOXRbunD8QN0LhgkssgahcdoYsNvuXGUK/KXD/7oFb+VGdhqIn02veuM5bLudJOc2Ky0GMaG4W/xWBxIJcL7yliJOXOpx0AkBqUgzlDczmLT4iILXDxxtRR1oZa2JWFgiAb43obrJnG/TZC2KSK2wqOzRZTXavZZFMb1f3bXvVaNaK828w9TO610gk8JNf3gMfETzXXsbcvRGCG9JWQZ6+cDPqc4466Yo2RcKH+PILeKOqtnlbInR3MmBeGG3FH10yzkybuqEC2HSQwpA0An7d9+73BkDUTm30bZmoP/RGbgFN+GrCOfADgqr0WbI1a1okpFms8iHYw9hm0zUvlEMivBRxModrbJJ+9/p3jUdQQ9BCtQdxnOGrT5dzRUmw0593/mbRSdBg0nRvRZM5/E16m7ZHmDEtWhwvfdZCZ8J8M12W0yRMszXamWfQTwIZ4ayYktrnscQuWr8idp3PjT2eF/jmtdhIfcpMnb+IfZY2FebW6UY/AK3jP4u3Tu4zE4qlnQgLFbM19EBIsNf7KhjdbqQ/D6yiDb+NlEi2SKD+ivXVUK8ib0oBo366gXkR8ZxGjpJIDcEgZPa9TcYe0TIbiPl/rPUQDu3XBJ9X/GNq3FAUsKsll57DzaGMrjcT+gctp+9MLYXCq+sqP81eVQ0r9lt+gcQfZbACRbEjvlMskztZG8gbC8Qn9tt26Q7y7nDrbZq/LEz7kR6Jc6pg3N9rVX8Y5MJrGlML9p9lU4jbTkKqCveeZUJjHB03m2KRKR2TytoFkTXOLg7keU1s1lrPMQJpoOKLuAAC+y1HlJucU6ysB5hsXhvSPPLq5J7JtnqHKZ4vYjC4Vy8153QY+6780xDuGARsGbOs1WqzH0QS765rnSKEbbKlkO8oI/VDwUd0is13tKpqILu1mDJFNy/iJAWcvDgjxvusIT+PGz3ST/J9r9Mtfd0jpaGeiLYIqXc7DiHSS8TcjFVksi66PEkxW1z6ujbLLUGNNYnzOWpH8BZGK4bCK7iR+MbIv8ncDAz1u4StN3vTTzewr9IQjk9wxFxn+6N1ddKs0vffJiS08N3a4G1SVrlZ97Q/M+8G9fe5AP6d9/Qq4WRnORVhofPIKEdCr3llspUfE0oKIIYoByBRPh+bX1HLS3JWGJRhIvE1aW4NTd8ePi4Z+kXb+Z8snYfSNcqijhAgVsx4RCM54cXUiYkjeBmmC4ajOHrChoELscJJC7+9jjMjw5BagZKlgRMiSNYz7h7vvZIoQqbtQmspc0cUk1G/73iXtSpROl5wtLgQi0mW2Ex8i3WULhcggx6E1LMVHUsdc9GHI1PH3U2Ko0PyGdn9KdVOLm7FPBui0i9a0HpA60MsewVE4z8CAt5d401Gv6zXlIT5Ybit1VIA0FCs7wtvYreru1fUyW3oLAZ/+aTnZrOcYRNVA8spoRtlRoWflsRClFcgzkqiHOrf0/SVw+EpVaFlJ0g4Kxq1MMOmiQdpMNpte8lMMQqm6cIFXlnGbfJllysKDi+0JJMotkqgIxOSQgU9dn/lWkeVf8nUm3iwX2Nl3WDw9i6AUK3vBAbZZrcJpDQ/N64AVwjT07Jef30GSSmtNu2WlW7YoyW2FlWfZFQUwk867EdLYKk9VG6JgEnBiBxkY7LMo4YLQJJlAo9l/oTvJkSARDF/XtyAzM8O2t3eT/iXa6wDN3WewNmQHdPfsxChU/KtLG2Mn8i4ZqKdSlIaBZadxJmRzVS/o4yA65RTSViq60oa395Lqw0pzY4SipwE0SXXsKV+GZraGSkr/RW08wPRvqvSUkYBMA9lPx4m24az+IHmCbXA+0faxTRE9wuGeO06DIXa6QlKJ3puIyiuAVfPr736vzo2pBirS+Vxel3TMm3JKhz9o2ZoRvaFVpIkykb0Hcm4oHFBMcNSNj7/4GJt43ogonY2Vg4nsDQIWxAcorpXACzgBqQPjYsE/VUpXpwNManEru4NwMCFPkXvMoqvoeLN3qyu/N1eWEHttMD65v19l/0kH2mR35iv/FI+yjoHJ9gPMz67af3Mq/BoWXqu3rphiWMXVkmnPSEkpGpUI2h1MThideGFEOK6YZHPwYzMBvpNC7+ZHxPb7epfefGyIB4JzO9DTNEYnDLVVHdQyvOEVefrk6Uv5kTQYVYWWdqrdcIl7yljwwIWdfQ/y+2QB3eR/qxYObuYyB4gTbo2in4PzarU1sO9nETkmj9/AoxDA+JM3GMqQtJR4jtduHtnoCLxd1gQUscHRB/MoRYIEsP2pDZ9KvHgtlk1iTbWWbHhohwFEYX7y51fUV2nuUmnoUcqnWIQAAgl9LTVX+Bc0QGNEhChxHR4YjfE51PUdGfsSFE6ck7BL3/hTf9jLq4G1IafINxOLKeAtO7quulYvH5YOBc+zX7CrMgWnW47/jfRsWnJjYYoE7xMfWV2HN2iyIqLI"
          ),
          n = () => A(r),
          i = () => new Set(n()),
          o = (e, t) => t.forEach((t) => e.add(t));
        (a = new Map(C(r))),
          (c = i()),
          (l = n()),
          (u = new Set(n().map((e) => l[e]))),
          (l = new Set(l)),
          (d = i()),
          i();
        let s = x(r),
          h = r(),
          w = () => {
            let e = new Set();
            return n().forEach((t) => o(e, s[t])), o(e, n()), e;
          };
        (f = E((e) => {
          let t = E(r).map((e) => e + 96);
          if (t.length) {
            let n = e >= h;
            return (
              (t[0] -= 32),
              (t = P(t)),
              n && (t = `Restricted[${t}]`),
              { N: t, P: w(), Q: w(), M: !r(), R: n }
            );
          }
        })),
          (p = i()),
          (m = new Map());
        let I = n()
          .concat(T(p))
          .sort((e, t) => e - t);
        for (let { V: e, M: t } of (I.forEach((e, t) => {
          let n = r(),
            i = (I[t] = n ? I[t - n] : { V: [], M: new Map() });
          i.V.push(e), p.has(e) || m.set(e, i);
        }),
        new Set(m.values()))) {
          let r = [];
          for (let t of e) {
            let e = f.filter((e) => F(e, t)),
              n = r.find(({ G: t }) => e.some((e) => t.has(e)));
            n || ((n = { G: new Set(), V: [] }), r.push(n)),
              n.V.push(t),
              o(n.G, e);
          }
          let n = r.flatMap((e) => T(e.G));
          for (let { G: e, V: i } of r) {
            let r = new Set(n.filter((t) => !e.has(t)));
            for (let e of i) t.set(e, r);
          }
        }
        g = new Set();
        let B = new Set(),
          S = (e) => (g.has(e) ? B.add(e) : g.add(e));
        for (let e of f) {
          for (let t of e.P) S(t);
          for (let t of e.Q) S(t);
        }
        for (let e of g) m.has(e) || B.has(e) || m.set(e, 1);
        for (let n of (o(g, N(g).map(M)),
        (y = ((e = []),
        (t = A(r)),
        (function t({ S: r, B: n }, i, o) {
          if (!(4 & r) || o !== i[i.length - 1])
            for (let s of (2 & r && (o = i[i.length - 1]),
            1 & r && e.push(i),
            n))
              for (let e of s.Q) t(s, [...i, e], o);
        })(
          (function e(n) {
            return {
              S: r(),
              B: E(() => {
                let n = A(r).map((e) => t[e]);
                if (n.length) return e(n);
              }),
              Q: n,
            };
          })([]),
          []
        ),
        e)
          .map((e) => U.from(e))
          .sort(k)),
        (b = new Map()),
        y)) {
          let e = [b];
          for (let t of n) {
            let r = e.map((e) => {
              let r = e.get(t);
              return r || ((r = new Map()), e.set(t, r)), r;
            });
            65039 === t ? e.push(...r) : (e = r);
          }
          for (let t of e) t.V = n;
        }
      }
      function j(e) {
        return (Q(e) ? "" : `${L(q([e]))} `) + B(e);
      }
      function L(e) {
        return `"${e}"\u200E`;
      }
      function q(e, t = 1 / 0, r = B) {
        var n;
        let i = [];
        (n = e[0]),
          D(),
          l.has(n) && i.push("◌"),
          e.length > t &&
            ((t >>= 1), (e = [...e.slice(0, t), 8230, ...e.slice(-t)]));
        let o = 0,
          s = e.length;
        for (let t = 0; t < s; t++) {
          let n = e[t];
          Q(n) && (i.push(P(e.slice(o, t))), i.push(r(n)), (o = t + 1));
        }
        return i.push(P(e.slice(o, s))), i.join("");
      }
      function Q(e) {
        return D(), d.has(e);
      }
      function z(e) {
        return Error(`disallowed character: ${j(e)}`);
      }
      function W(e, t) {
        let r = j(t),
          n = f.find((e) => e.P.has(t));
        return (
          n && (r = `${n.N} ${r}`), Error(`illegal mixture: ${e.N} + ${r}`)
        );
      }
      function G(e) {
        return Error(`illegal placement: ${e}`);
      }
      function H(e) {
        return e.filter((e) => 65039 != e);
      }
      (e, t) => t.toString(16).padStart(2, "0");
      let K = { _0: 48, _9: 57, _A: 65, _F: 70, _a: 97, _f: 102 };
      class V extends Error {
        constructor(e, t = {}) {
          let r = (() => {
              if (t.cause instanceof V) {
                if (t.cause.details) return t.cause.details;
                if (t.cause.shortMessage) return t.cause.shortMessage;
              }
              return t.cause?.message ? t.cause.message : t.details;
            })(),
            n = (t.cause instanceof V && t.cause.docsPath) || t.docsPath,
            i = `https://oxlib.sh${n ?? ""}`;
          super(
            [
              e || "An error occurred.",
              ...(t.metaMessages ? ["", ...t.metaMessages] : []),
              ...(r || n
                ? ["", r ? `Details: ${r}` : void 0, n ? `See: ${i}` : void 0]
                : []),
            ]
              .filter((e) => "string" == typeof e)
              .join("\n"),
            t.cause ? { cause: t.cause } : void 0
          ),
            Object.defineProperty(this, "details", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "docs", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "docsPath", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "shortMessage", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "cause", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "BaseError",
            }),
            Object.defineProperty(this, "version", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "ox@0.1.1",
            }),
            (this.cause = t.cause),
            (this.details = r),
            (this.docs = i),
            (this.docsPath = n),
            (this.shortMessage = e);
        }
        walk(e) {
          return (function e(t, r) {
            return r?.(t)
              ? t
              : t && "object" == typeof t && "cause" in t && t.cause
              ? e(t.cause, r)
              : r
              ? null
              : t;
          })(this, e);
        }
      }
      function $(e, t, r) {
        return JSON.stringify(
          e,
          (e, r) =>
            "function" == typeof t
              ? t(e, r)
              : "bigint" == typeof r
              ? r.toString() + "#__bigint"
              : r,
          r
        );
      }
      $.parseError = (e) => e;
      let _ = { zero: 48, nine: 57, A: 65, F: 70, a: 97, f: 102 };
      function J(e) {
        return e >= _.zero && e <= _.nine
          ? e - _.zero
          : e >= _.A && e <= _.F
          ? e - (_.A - 10)
          : e >= _.a && e <= _.f
          ? e - (_.a - 10)
          : void 0;
      }
      function Z(e, t) {
        if (er(e) > t) throw new es({ givenSize: er(e), maxSize: t });
      }
      function Y(e, t = {}) {
        let { dir: r, size: n = 32 } = t;
        if (0 === n) return e;
        let i = e.replace("0x", "");
        if (i.length > 2 * n)
          throw new ea({
            size: Math.ceil(i.length / 2),
            targetSize: n,
            type: "Hex",
          });
        return `0x${i["right" === r ? "padEnd" : "padStart"](2 * n, "0")}`;
      }
      let X = Array.from({ length: 256 }, (e, t) =>
        t.toString(16).padStart(2, "0")
      );
      function ee(e, t = {}) {
        let { strict: r = !1 } = t;
        if (!e || "string" != typeof e) throw new en(e);
        if ((r && !/^0x[0-9a-fA-F]*$/.test(e)) || !e.startsWith("0x"))
          throw new ei(e);
      }
      ee.parseError = (e) => e;
      function et(e, t) {
        return Y(e, { dir: "right", size: t });
      }
      function er(e) {
        return Math.ceil((e.length - 2) / 2);
      }
      (e) => e, (et.parseError = (e) => e);
      (er.parseError = (e) => e), (e) => e;
      class en extends V {
        constructor(e) {
          super(
            `Value \`${
              "object" == typeof e ? $(e) : e
            }\` of type \`${typeof e}\` is an invalid hex type.`,
            {
              metaMessages: [
                'Hex types must be represented as `"0x${string}"`.',
              ],
            }
          ),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "Hex.InvalidHexTypeError",
            });
        }
      }
      class ei extends V {
        constructor(e) {
          super(`Value \`${e}\` is an invalid hex value.`, {
            metaMessages: [
              'Hex values must start with `"0x"` and contain only hexadecimal characters (0-9, a-f, A-F).',
            ],
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "Hex.InvalidHexValueError",
            });
        }
      }
      class eo extends V {
        constructor(e) {
          super(
            `Hex value \`"${e}"\` is an odd length (${e.length - 2} nibbles).`,
            { metaMessages: ["It must be an even length."] }
          ),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "Hex.InvalidLengthError",
            });
        }
      }
      class es extends V {
        constructor({ givenSize: e, maxSize: t }) {
          super(
            `Size cannot exceed \`${t}\` bytes. Given size: \`${e}\` bytes.`
          ),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "Hex.SizeOverflowError",
            });
        }
      }
      class ea extends V {
        constructor({ size: e, targetSize: t, type: r }) {
          super(
            `${r.charAt(0).toUpperCase()}${r
              .slice(1)
              .toLowerCase()} size (\`${e}\`) exceeds padding size (\`${t}\`).`
          ),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "Hex.SizeExceedsPaddingSizeError",
            });
        }
      }
      function ec(e) {
        return e instanceof Uint8Array ? e : new Uint8Array(e);
      }
      function el(e, t = {}) {
        let { size: r } = t;
        if (e.length % 2) throw new eo(e);
        let n = e;
        r && (Z(e, r), (n = et(e, r)));
        let i = n.slice(2),
          o = i.length / 2,
          s = new Uint8Array(o);
        for (let e = 0, t = 0; e < o; e++) {
          let r = J(i.charCodeAt(t++)),
            n = J(i.charCodeAt(t++));
          if (void 0 === r || void 0 === n)
            throw new V(
              `Invalid byte sequence ("${i[t - 2]}${i[t - 1]}" in "${i}").`
            );
          s[e] = 16 * r + n;
        }
        return s;
      }
      (ec.parseError = (e) => e), (el.parseError = (e) => e);
      class eu extends V {
        constructor({ size: e, targetSize: t, type: r }) {
          super(
            `${r.charAt(0).toUpperCase()}${r
              .slice(1)
              .toLowerCase()} size (\`${e}\`) exceeds padding size (\`${t}\`).`
          ),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "Bytes.SizeExceedsPaddingSizeError",
            });
        }
      }
      function ed(e) {
        if (!Number.isSafeInteger(e) || e < 0)
          throw Error(`positive integer expected, not ${e}`);
      }
      function eh(e, ...t) {
        if (
          !(
            e instanceof Uint8Array ||
            (null != e &&
              "object" == typeof e &&
              "Uint8Array" === e.constructor.name)
          )
        )
          throw Error("Uint8Array expected");
        if (t.length > 0 && !t.includes(e.length))
          throw Error(
            `Uint8Array expected of length ${t}, not of length=${e.length}`
          );
      }
      function ef(e, t = !0) {
        if (e.destroyed) throw Error("Hash instance has been destroyed");
        if (t && e.finished)
          throw Error("Hash#digest() has already been called");
      }
      function ep(e, t) {
        eh(e);
        let r = t.outputLen;
        if (e.length < r)
          throw Error(
            `digestInto() expects output buffer of length at least ${r}`
          );
      }
      let em = (e) =>
          new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4)),
        eg = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength),
        ey = (e, t) => (e << (32 - t)) | (e >>> t),
        eb = (e, t) => (e << t) | ((e >>> (32 - t)) >>> 0),
        ew = 68 === new Uint8Array(new Uint32Array([0x11223344]).buffer)[0],
        ev = (e) =>
          ((e << 24) & 0xff000000) |
          ((e << 8) & 0xff0000) |
          ((e >>> 8) & 65280) |
          ((e >>> 24) & 255);
      function eA(e) {
        for (let t = 0; t < e.length; t++) e[t] = ev(e[t]);
      }
      function ex(e) {
        return (
          "string" == typeof e &&
            (e = (function (e) {
              if ("string" != typeof e)
                throw Error(`utf8ToBytes expected string, got ${typeof e}`);
              return new Uint8Array(new TextEncoder().encode(e));
            })(e)),
          eh(e),
          e
        );
      }
      class eC {
        clone() {
          return this._cloneInto();
        }
      }
      let eE = (e, t, r) => (e & t) ^ (~e & r),
        eI = (e, t, r) => (e & t) ^ (e & r) ^ (t & r);
      class eB extends eC {
        constructor(e, t, r, n) {
          super(),
            (this.blockLen = e),
            (this.outputLen = t),
            (this.padOffset = r),
            (this.isLE = n),
            (this.finished = !1),
            (this.length = 0),
            (this.pos = 0),
            (this.destroyed = !1),
            (this.buffer = new Uint8Array(e)),
            (this.view = eg(this.buffer));
        }
        update(e) {
          ef(this);
          let { view: t, buffer: r, blockLen: n } = this,
            i = (e = ex(e)).length;
          for (let o = 0; o < i; ) {
            let s = Math.min(n - this.pos, i - o);
            if (s === n) {
              let t = eg(e);
              for (; n <= i - o; o += n) this.process(t, o);
              continue;
            }
            r.set(e.subarray(o, o + s), this.pos),
              (this.pos += s),
              (o += s),
              this.pos === n && (this.process(t, 0), (this.pos = 0));
          }
          return (this.length += e.length), this.roundClean(), this;
        }
        digestInto(e) {
          ef(this), ep(e, this), (this.finished = !0);
          let { buffer: t, view: r, blockLen: n, isLE: i } = this,
            { pos: o } = this;
          (t[o++] = 128),
            this.buffer.subarray(o).fill(0),
            this.padOffset > n - o && (this.process(r, 0), (o = 0));
          for (let e = o; e < n; e++) t[e] = 0;
          !(function (e, t, r, n) {
            if ("function" == typeof e.setBigUint64)
              return e.setBigUint64(t, r, n);
            let i = BigInt(32),
              o = BigInt(0xffffffff),
              s = Number((r >> i) & o),
              a = Number(r & o),
              c = n ? 4 : 0,
              l = n ? 0 : 4;
            e.setUint32(t + c, s, n), e.setUint32(t + l, a, n);
          })(r, n - 8, BigInt(8 * this.length), i),
            this.process(r, 0);
          let s = eg(e),
            a = this.outputLen;
          if (a % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
          let c = a / 4,
            l = this.get();
          if (c > l.length) throw Error("_sha2: outputLen bigger than state");
          for (let e = 0; e < c; e++) s.setUint32(4 * e, l[e], i);
        }
        digest() {
          let { buffer: e, outputLen: t } = this;
          this.digestInto(e);
          let r = e.slice(0, t);
          return this.destroy(), r;
        }
        _cloneInto(e) {
          e || (e = new this.constructor()), e.set(...this.get());
          let {
            blockLen: t,
            buffer: r,
            length: n,
            finished: i,
            destroyed: o,
            pos: s,
          } = this;
          return (
            (e.length = n),
            (e.pos = s),
            (e.finished = i),
            (e.destroyed = o),
            n % t && e.buffer.set(r),
            e
          );
        }
      }
      let eP = new Uint8Array([
          7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8,
        ]),
        ek = new Uint8Array(
          Array(16)
            .fill(0)
            .map((e, t) => t)
        ),
        eS = ek.map((e) => (9 * e + 5) % 16),
        eM = [ek],
        eO = [eS];
      for (let e = 0; e < 4; e++)
        for (let t of [eM, eO]) t.push(t[e].map((e) => eP[e]));
      let eN = [
          [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
          [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
          [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
          [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
          [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5],
        ].map((e) => new Uint8Array(e)),
        eR = eM.map((e, t) => e.map((e) => eN[t][e])),
        eT = eO.map((e, t) => e.map((e) => eN[t][e])),
        eF = new Uint32Array([
          0, 0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xa953fd4e,
        ]),
        eU = new Uint32Array([
          0x50a28be6, 0x5c4dd124, 0x6d703ef3, 0x7a6d76e9, 0,
        ]);
      function eD(e, t, r, n) {
        return 0 === e
          ? t ^ r ^ n
          : 1 === e
          ? (t & r) | (~t & n)
          : 2 === e
          ? (t | ~r) ^ n
          : 3 === e
          ? (t & n) | (r & ~n)
          : t ^ (r | ~n);
      }
      let ej = new Uint32Array(16);
      class eL extends eB {
        constructor() {
          super(64, 20, 8, !0),
            (this.h0 = 0x67452301),
            (this.h1 = -0x10325477),
            (this.h2 = -0x67452302),
            (this.h3 = 0x10325476),
            (this.h4 = -0x3c2d1e10);
        }
        get() {
          let { h0: e, h1: t, h2: r, h3: n, h4: i } = this;
          return [e, t, r, n, i];
        }
        set(e, t, r, n, i) {
          (this.h0 = 0 | e),
            (this.h1 = 0 | t),
            (this.h2 = 0 | r),
            (this.h3 = 0 | n),
            (this.h4 = 0 | i);
        }
        process(e, t) {
          for (let r = 0; r < 16; r++, t += 4) ej[r] = e.getUint32(t, !0);
          let r = 0 | this.h0,
            n = r,
            i = 0 | this.h1,
            o = i,
            s = 0 | this.h2,
            a = s,
            c = 0 | this.h3,
            l = c,
            u = 0 | this.h4,
            d = u;
          for (let e = 0; e < 5; e++) {
            let t = 4 - e,
              h = eF[e],
              f = eU[e],
              p = eM[e],
              m = eO[e],
              g = eR[e],
              y = eT[e];
            for (let t = 0; t < 16; t++) {
              let n = (eb(r + eD(e, i, s, c) + ej[p[t]] + h, g[t]) + u) | 0;
              (r = u), (u = c), (c = 0 | eb(s, 10)), (s = i), (i = n);
            }
            for (let e = 0; e < 16; e++) {
              let r = (eb(n + eD(t, o, a, l) + ej[m[e]] + f, y[e]) + d) | 0;
              (n = d), (d = l), (l = 0 | eb(a, 10)), (a = o), (o = r);
            }
          }
          this.set(
            (this.h1 + s + l) | 0,
            (this.h2 + c + d) | 0,
            (this.h3 + u + n) | 0,
            (this.h4 + r + o) | 0,
            (this.h0 + i + a) | 0
          );
        }
        roundClean() {
          ej.fill(0);
        }
        destroy() {
          (this.destroyed = !0), this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
        }
      }
      let eq = BigInt(0x100000000 - 1),
        eQ = BigInt(32),
        ez = (e, t, r) => (e << r) | (t >>> (32 - r)),
        eW = (e, t, r) => (t << r) | (e >>> (32 - r)),
        eG = (e, t, r) => (t << (r - 32)) | (e >>> (64 - r)),
        eH = (e, t, r) => (e << (r - 32)) | (t >>> (64 - r)),
        eK = [],
        eV = [],
        e$ = [],
        e_ = BigInt(0),
        eJ = BigInt(1),
        eZ = BigInt(2),
        eY = BigInt(7),
        eX = BigInt(256),
        e0 = BigInt(113);
      for (let e = 0, t = eJ, r = 1, n = 0; e < 24; e++) {
        ([r, n] = [n, (2 * r + 3 * n) % 5]),
          eK.push(2 * (5 * n + r)),
          eV.push((((e + 1) * (e + 2)) / 2) % 64);
        let i = e_;
        for (let e = 0; e < 7; e++)
          (t = ((t << eJ) ^ ((t >> eY) * e0)) % eX) & eZ &&
            (i ^= eJ << ((eJ << BigInt(e)) - eJ));
        e$.push(i);
      }
      let [e1, e2] = (function (e, t = !1) {
          let r = new Uint32Array(e.length),
            n = new Uint32Array(e.length);
          for (let i = 0; i < e.length; i++) {
            let { h: o, l: s } = (function (e, t = !1) {
              return t
                ? { h: Number(e & eq), l: Number((e >> eQ) & eq) }
                : { h: 0 | Number((e >> eQ) & eq), l: 0 | Number(e & eq) };
            })(e[i], t);
            [r[i], n[i]] = [o, s];
          }
          return [r, n];
        })(e$, !0),
        e6 = (e, t, r) => (r > 32 ? eG(e, t, r) : ez(e, t, r)),
        e5 = (e, t, r) => (r > 32 ? eH(e, t, r) : eW(e, t, r));
      class e8 extends eC {
        constructor(e, t, r, n = !1, i = 24) {
          if (
            (super(),
            (this.blockLen = e),
            (this.suffix = t),
            (this.outputLen = r),
            (this.enableXOF = n),
            (this.rounds = i),
            (this.pos = 0),
            (this.posOut = 0),
            (this.finished = !1),
            (this.destroyed = !1),
            ed(r),
            0 >= this.blockLen || this.blockLen >= 200)
          )
            throw Error("Sha3 supports only keccak-f1600 function");
          (this.state = new Uint8Array(200)), (this.state32 = em(this.state));
        }
        keccak() {
          ew || eA(this.state32),
            (function (e, t = 24) {
              let r = new Uint32Array(10);
              for (let n = 24 - t; n < 24; n++) {
                for (let t = 0; t < 10; t++)
                  r[t] = e[t] ^ e[t + 10] ^ e[t + 20] ^ e[t + 30] ^ e[t + 40];
                for (let t = 0; t < 10; t += 2) {
                  let n = (t + 8) % 10,
                    i = (t + 2) % 10,
                    o = r[i],
                    s = r[i + 1],
                    a = e6(o, s, 1) ^ r[n],
                    c = e5(o, s, 1) ^ r[n + 1];
                  for (let r = 0; r < 50; r += 10)
                    (e[t + r] ^= a), (e[t + r + 1] ^= c);
                }
                let t = e[2],
                  i = e[3];
                for (let r = 0; r < 24; r++) {
                  let n = eV[r],
                    o = e6(t, i, n),
                    s = e5(t, i, n),
                    a = eK[r];
                  (t = e[a]), (i = e[a + 1]), (e[a] = o), (e[a + 1] = s);
                }
                for (let t = 0; t < 50; t += 10) {
                  for (let n = 0; n < 10; n++) r[n] = e[t + n];
                  for (let n = 0; n < 10; n++)
                    e[t + n] ^= ~r[(n + 2) % 10] & r[(n + 4) % 10];
                }
                (e[0] ^= e1[n]), (e[1] ^= e2[n]);
              }
              r.fill(0);
            })(this.state32, this.rounds),
            ew || eA(this.state32),
            (this.posOut = 0),
            (this.pos = 0);
        }
        update(e) {
          ef(this);
          let { blockLen: t, state: r } = this,
            n = (e = ex(e)).length;
          for (let i = 0; i < n; ) {
            let o = Math.min(t - this.pos, n - i);
            for (let t = 0; t < o; t++) r[this.pos++] ^= e[i++];
            this.pos === t && this.keccak();
          }
          return this;
        }
        finish() {
          if (this.finished) return;
          this.finished = !0;
          let { state: e, suffix: t, pos: r, blockLen: n } = this;
          (e[r] ^= t),
            (128 & t) != 0 && r === n - 1 && this.keccak(),
            (e[n - 1] ^= 128),
            this.keccak();
        }
        writeInto(e) {
          ef(this, !1), eh(e), this.finish();
          let t = this.state,
            { blockLen: r } = this;
          for (let n = 0, i = e.length; n < i; ) {
            this.posOut >= r && this.keccak();
            let o = Math.min(r - this.posOut, i - n);
            e.set(t.subarray(this.posOut, this.posOut + o), n),
              (this.posOut += o),
              (n += o);
          }
          return e;
        }
        xofInto(e) {
          if (!this.enableXOF)
            throw Error("XOF is not possible for this instance");
          return this.writeInto(e);
        }
        xof(e) {
          return ed(e), this.xofInto(new Uint8Array(e));
        }
        digestInto(e) {
          if ((ep(e, this), this.finished))
            throw Error("digest() was already called");
          return this.writeInto(e), this.destroy(), e;
        }
        digest() {
          return this.digestInto(new Uint8Array(this.outputLen));
        }
        destroy() {
          (this.destroyed = !0), this.state.fill(0);
        }
        _cloneInto(e) {
          let {
            blockLen: t,
            suffix: r,
            outputLen: n,
            rounds: i,
            enableXOF: o,
          } = this;
          return (
            e || (e = new e8(t, r, n, o, i)),
            e.state32.set(this.state32),
            (e.pos = this.pos),
            (e.posOut = this.posOut),
            (e.finished = this.finished),
            (e.rounds = i),
            (e.suffix = r),
            (e.outputLen = n),
            (e.enableXOF = o),
            (e.destroyed = this.destroyed),
            e
          );
        }
      }
      (function (e) {
        let t = (t) => e().update(ex(t)).digest(),
          r = e();
        (t.outputLen = r.outputLen),
          (t.blockLen = r.blockLen),
          (t.create = () => e());
      })(() => new e8(136, 1, 32));
      let e4 = new Uint32Array([
          0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b,
          0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01,
          0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7,
          0xc19bf174, 0xe49b69c1, 0xefbe4786, 0xfc19dc6, 0x240ca1cc, 0x2de92c6f,
          0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d,
          0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x6ca6351, 0x14292967,
          0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354,
          0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
          0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585,
          0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5,
          0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee,
          0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb,
          0xbef9a3f7, 0xc67178f2,
        ]),
        e3 = new Uint32Array([
          0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f,
          0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
        ]),
        e9 = new Uint32Array(64);
      class e7 extends eB {
        constructor() {
          super(64, 32, 8, !1),
            (this.A = 0 | e3[0]),
            (this.B = 0 | e3[1]),
            (this.C = 0 | e3[2]),
            (this.D = 0 | e3[3]),
            (this.E = 0 | e3[4]),
            (this.F = 0 | e3[5]),
            (this.G = 0 | e3[6]),
            (this.H = 0 | e3[7]);
        }
        get() {
          let { A: e, B: t, C: r, D: n, E: i, F: o, G: s, H: a } = this;
          return [e, t, r, n, i, o, s, a];
        }
        set(e, t, r, n, i, o, s, a) {
          (this.A = 0 | e),
            (this.B = 0 | t),
            (this.C = 0 | r),
            (this.D = 0 | n),
            (this.E = 0 | i),
            (this.F = 0 | o),
            (this.G = 0 | s),
            (this.H = 0 | a);
        }
        process(e, t) {
          for (let r = 0; r < 16; r++, t += 4) e9[r] = e.getUint32(t, !1);
          for (let e = 16; e < 64; e++) {
            let t = e9[e - 15],
              r = e9[e - 2],
              n = ey(t, 7) ^ ey(t, 18) ^ (t >>> 3),
              i = ey(r, 17) ^ ey(r, 19) ^ (r >>> 10);
            e9[e] = (i + e9[e - 7] + n + e9[e - 16]) | 0;
          }
          let { A: r, B: n, C: i, D: o, E: s, F: a, G: c, H: l } = this;
          for (let e = 0; e < 64; e++) {
            let t =
                (l +
                  (ey(s, 6) ^ ey(s, 11) ^ ey(s, 25)) +
                  eE(s, a, c) +
                  e4[e] +
                  e9[e]) |
                0,
              u = ((ey(r, 2) ^ ey(r, 13) ^ ey(r, 22)) + eI(r, n, i)) | 0;
            (l = c),
              (c = a),
              (a = s),
              (s = (o + t) | 0),
              (o = i),
              (i = n),
              (n = r),
              (r = (t + u) | 0);
          }
          (r = (r + this.A) | 0),
            (n = (n + this.B) | 0),
            (i = (i + this.C) | 0),
            (o = (o + this.D) | 0),
            (s = (s + this.E) | 0),
            (a = (a + this.F) | 0),
            (c = (c + this.G) | 0),
            (l = (l + this.H) | 0),
            this.set(r, n, i, o, s, a, c, l);
        }
        roundClean() {
          e9.fill(0);
        }
        destroy() {
          this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
        }
      }
      function te(e) {
        var t;
        return (t = (function (e, t, r) {
          if (!e) return [];
          D();
          let n = 0;
          return e.split(".").map((e) => {
            let i = (function (e) {
                let t = [];
                for (let r = 0, n = e.length; r < n; ) {
                  let n = e.codePointAt(r);
                  (r += n < 65536 ? 1 : 2), t.push(n);
                }
                return t;
              })(e),
              o = { input: i, offset: n };
            n += i.length + 1;
            try {
              let e,
                n = (o.tokens = (function (e, t, r) {
                  let n = [],
                    i = [];
                  for (e = e.slice().reverse(); e.length; ) {
                    let o = (function (e, t) {
                      let r,
                        n = b,
                        i = e.length;
                      for (; i && (n = n.get(e[--i])); ) {
                        let { V: t } = n;
                        t && ((r = t), (e.length = i));
                      }
                      return r;
                    })(e);
                    if (o) i.length && (n.push(t(i)), (i = [])), n.push(r(o));
                    else {
                      let t = e.pop();
                      if (g.has(t)) i.push(t);
                      else {
                        let e = a.get(t);
                        if (e) i.push(...e);
                        else if (!c.has(t)) throw z(t);
                      }
                    }
                  }
                  return i.length && n.push(t(i)), n;
                })(i, t, r)),
                s = n.length;
              if (!s) throw Error("empty label");
              let d = (o.output = n.flat());
              if (
                (!(function (e) {
                  for (let t = e.lastIndexOf(95); t > 0; )
                    if (95 !== e[--t])
                      throw Error("underscore allowed only at start");
                })(d),
                !(o.emoji = s > 1 || n[0].is_emoji) && d.every((e) => e < 128))
              )
                !(function (e) {
                  if (e.length >= 4 && 45 == e[2] && 45 == e[3])
                    throw Error(
                      `invalid label extension: "${P(e.slice(0, 4))}"`
                    );
                })(d),
                  (e = "ASCII");
              else {
                let t = n.flatMap((e) => (e.is_emoji ? [] : e));
                if (t.length) {
                  if (l.has(d[0])) throw G("leading combining mark");
                  for (let e = 1; e < s; e++) {
                    let t = n[e];
                    if (!t.is_emoji && l.has(t[0]))
                      throw G(
                        `emoji + combining mark: "${P(n[e - 1])} + ${q([
                          t[0],
                        ])}"`
                      );
                  }
                  !(function (e) {
                    let t = e[0],
                      r = w.get(t);
                    if (r) throw G(`leading ${r}`);
                    let n = e.length,
                      i = -1;
                    for (let o = 1; o < n; o++) {
                      t = e[o];
                      let n = w.get(t);
                      if (n) {
                        if (i == o) throw G(`${r} + ${n}`);
                        (i = o + 1), (r = n);
                      }
                    }
                    if (i == n) throw G(`trailing ${r}`);
                  })(d);
                  let r = T(new Set(t)),
                    [i] = (function (e) {
                      let t = f;
                      for (let r of e) {
                        let e = t.filter((e) => F(e, r));
                        if (!e.length) {
                          if (f.some((e) => F(e, r))) throw W(t[0], r);
                          throw z(r);
                        }
                        if (((t = e), 1 == e.length)) break;
                      }
                      return t;
                    })(r);
                  (function (e, t) {
                    for (let r of t) if (!F(e, r)) throw W(e, r);
                    if (e.M) {
                      let e = N(t).map(M);
                      for (let t = 1, r = e.length; t < r; t++)
                        if (u.has(e[t])) {
                          let n = t + 1;
                          for (let i; n < r && u.has((i = e[n])); n++)
                            for (let r = t; r < n; r++)
                              if (e[r] == i)
                                throw Error(
                                  `duplicate non-spacing marks: ${j(i)}`
                                );
                          if (n - t > 4)
                            throw Error(
                              `excessive non-spacing marks: ${L(
                                q(e.slice(t - 1, n))
                              )} (${n - t}/4)`
                            );
                          t = n;
                        }
                    }
                  })(i, t),
                    (function (e, t) {
                      let r;
                      let n = [];
                      for (let e of t) {
                        let t = m.get(e);
                        if (1 === t) return;
                        if (t) {
                          let n = t.M.get(e);
                          if (
                            !(r = r ? r.filter((e) => n.has(e)) : T(n)).length
                          )
                            return;
                        } else n.push(e);
                      }
                      if (r) {
                        for (let t of r)
                          if (n.every((e) => F(t, e)))
                            throw Error(
                              `whole-script confusable: ${e.N}/${t.N}`
                            );
                      }
                    })(i, r),
                    (e = i.N);
                } else e = "Emoji";
              }
              o.type = e;
            } catch (e) {
              o.error = e;
            }
            return o;
          });
        })(e, R, H))
          .map(({ input: e, error: r, output: n }) => {
            if (r) {
              let n = r.message;
              throw Error(
                1 == t.length ? n : `Invalid label ${L(q(e, 63))}: ${n}`
              );
            }
            return P(n);
          })
          .join(".");
      }
      function tt(e) {
        return te(e);
      }
      te.parseError = (e) => e;
    },
    35055: (e, t, r) => {
      "use strict";
      r.d(t, { F: () => a });
      var n = r(76397),
        i = r(98979),
        o = r(65978),
        s = r(68843);
      function a(e) {
        let t = e.replace(/^\.|\.$/gm, "");
        if (0 === t.length) return new Uint8Array(1);
        let r = new Uint8Array((0, n.Af)(t).byteLength + 2),
          a = 0,
          c = t.split(".");
        for (let e = 0; e < c.length; e++) {
          let t = (0, n.Af)(c[e]);
          if (t.byteLength > 255) {
            var l;
            t = (0, n.Af)(
              ((l = (function (e) {
                let t = new Uint8Array(32).fill(0);
                return e ? (0, s.q)(e) || (0, o.S)((0, n.Af)(e)) : (0, i.My)(t);
              })(c[e])),
              `[${l.slice(2)}]`)
            );
          }
          (r[a] = t.length), r.set(t, a + 1), (a += t.length + 1);
        }
        return r.byteLength !== a + 1 ? r.slice(0, a + 1) : r;
      }
    },
    80305: (e, t, r) => {
      "use strict";
      r.d(t, { j: () => a });
      var n = r(36991),
        i = r(80477),
        o = r(88085),
        s = r(76790);
      function a(
        e,
        { abi: t, address: r, args: a, docsPath: c, functionName: l, sender: u }
      ) {
        let {
            code: d,
            data: h,
            message: f,
            shortMessage: p,
          } = e instanceof o.$S
            ? e
            : e instanceof i.C
            ? e.walk((e) => "data" in e) || e.walk()
            : {},
          m =
            e instanceof n.O
              ? new o.rR({ functionName: l })
              : [3, s.bq.code].includes(d) && (h || f || p)
              ? new o.M({
                  abi: t,
                  data: "object" == typeof h ? h.data : h,
                  functionName: l,
                  message: p ?? f,
                })
              : e;
        return new o.bG(m, {
          abi: t,
          args: a,
          contractAddress: r,
          docsPath: c,
          functionName: l,
          sender: u,
        });
      }
    },
    90563: (e, t, r) => {
      "use strict";
      r.d(t, { l: () => o });
      var n = r(80477),
        i = r(87939);
      function o(e, t) {
        let r = (e.details || "").toLowerCase(),
          o = e instanceof n.C ? e.walk((e) => e?.code === i.A7.code) : e;
        return o instanceof n.C
          ? new i.A7({ cause: e, message: o.details })
          : i.A7.nodeMessage.test(r)
          ? new i.A7({ cause: e, message: e.details })
          : i.BG.nodeMessage.test(r)
          ? new i.BG({ cause: e, maxFeePerGas: t?.maxFeePerGas })
          : i.jj.nodeMessage.test(r)
          ? new i.jj({ cause: e, maxFeePerGas: t?.maxFeePerGas })
          : i.K0.nodeMessage.test(r)
          ? new i.K0({ cause: e, nonce: t?.nonce })
          : i.Oh.nodeMessage.test(r)
          ? new i.Oh({ cause: e, nonce: t?.nonce })
          : i.vW.nodeMessage.test(r)
          ? new i.vW({ cause: e, nonce: t?.nonce })
          : i.k5.nodeMessage.test(r)
          ? new i.k5({ cause: e })
          : i.lY.nodeMessage.test(r)
          ? new i.lY({ cause: e, gas: t?.gas })
          : i.Fo.nodeMessage.test(r)
          ? new i.Fo({ cause: e, gas: t?.gas })
          : i.uC.nodeMessage.test(r)
          ? new i.uC({ cause: e })
          : i.lN.nodeMessage.test(r)
          ? new i.lN({
              cause: e,
              maxFeePerGas: t?.maxFeePerGas,
              maxPriorityFeePerGas: t?.maxPriorityFeePerGas,
            })
          : new i.RM({ cause: e });
      }
    },
    55878: (e, t, r) => {
      "use strict";
      r.d(t, { $: () => o, R: () => s });
      var n = r(34897),
        i = r(6035);
      function o(e) {
        let t = (e.transactions ?? []).map((e) =>
          "string" == typeof e ? e : (0, i.uP)(e)
        );
        return {
          ...e,
          baseFeePerGas: e.baseFeePerGas ? BigInt(e.baseFeePerGas) : null,
          blobGasUsed: e.blobGasUsed ? BigInt(e.blobGasUsed) : void 0,
          difficulty: e.difficulty ? BigInt(e.difficulty) : void 0,
          excessBlobGas: e.excessBlobGas ? BigInt(e.excessBlobGas) : void 0,
          gasLimit: e.gasLimit ? BigInt(e.gasLimit) : void 0,
          gasUsed: e.gasUsed ? BigInt(e.gasUsed) : void 0,
          hash: e.hash ? e.hash : null,
          logsBloom: e.logsBloom ? e.logsBloom : null,
          nonce: e.nonce ? e.nonce : null,
          number: e.number ? BigInt(e.number) : null,
          size: e.size ? BigInt(e.size) : void 0,
          timestamp: e.timestamp ? BigInt(e.timestamp) : void 0,
          transactions: t,
          totalDifficulty: e.totalDifficulty ? BigInt(e.totalDifficulty) : null,
        };
      }
      let s = (0, n.q)("block", o);
    },
    24058: (e, t, r) => {
      "use strict";
      function n(e, { format: t }) {
        if (!t) return {};
        let r = {};
        return (
          !(function t(n) {
            for (let i of Object.keys(n))
              i in e && (r[i] = e[i]),
                n[i] &&
                  "object" == typeof n[i] &&
                  !Array.isArray(n[i]) &&
                  t(n[i]);
          })(t(e || {})),
          r
        );
      }
      r.d(t, { o: () => n });
    },
    34897: (e, t, r) => {
      "use strict";
      function n(e, t) {
        return ({ exclude: r, format: n }) => ({
          exclude: r,
          format: (e) => {
            let i = t(e);
            if (r) for (let e of r) delete i[e];
            return { ...i, ...n(e) };
          },
          type: e,
        });
      }
      r.d(t, { q: () => n });
    },
    58981: (e, t, r) => {
      "use strict";
      function n(e, { args: t, eventName: r } = {}) {
        return {
          ...e,
          blockHash: e.blockHash ? e.blockHash : null,
          blockNumber: e.blockNumber ? BigInt(e.blockNumber) : null,
          logIndex: e.logIndex ? Number(e.logIndex) : null,
          transactionHash: e.transactionHash ? e.transactionHash : null,
          transactionIndex: e.transactionIndex
            ? Number(e.transactionIndex)
            : null,
          ...(r ? { args: t, eventName: r } : {}),
        };
      }
      r.d(t, { e: () => n });
    },
    6035: (e, t, r) => {
      "use strict";
      r.d(t, { b4: () => o, gU: () => a, uP: () => s });
      var n = r(45732),
        i = r(34897);
      let o = {
        "0x0": "legacy",
        "0x1": "eip2930",
        "0x2": "eip1559",
        "0x3": "eip4844",
        "0x4": "eip7702",
      };
      function s(e) {
        let t = {
          ...e,
          blockHash: e.blockHash ? e.blockHash : null,
          blockNumber: e.blockNumber ? BigInt(e.blockNumber) : null,
          chainId: e.chainId ? (0, n.ME)(e.chainId) : void 0,
          gas: e.gas ? BigInt(e.gas) : void 0,
          gasPrice: e.gasPrice ? BigInt(e.gasPrice) : void 0,
          maxFeePerBlobGas: e.maxFeePerBlobGas
            ? BigInt(e.maxFeePerBlobGas)
            : void 0,
          maxFeePerGas: e.maxFeePerGas ? BigInt(e.maxFeePerGas) : void 0,
          maxPriorityFeePerGas: e.maxPriorityFeePerGas
            ? BigInt(e.maxPriorityFeePerGas)
            : void 0,
          nonce: e.nonce ? (0, n.ME)(e.nonce) : void 0,
          to: e.to ? e.to : null,
          transactionIndex: e.transactionIndex
            ? Number(e.transactionIndex)
            : null,
          type: e.type ? o[e.type] : void 0,
          typeHex: e.type ? e.type : void 0,
          value: e.value ? BigInt(e.value) : void 0,
          v: e.v ? BigInt(e.v) : void 0,
        };
        return (
          e.authorizationList &&
            (t.authorizationList = e.authorizationList.map((e) => ({
              contractAddress: e.address,
              chainId: Number(e.chainId),
              nonce: Number(e.nonce),
              r: e.r,
              s: e.s,
              yParity: Number(e.yParity),
            }))),
          (t.yParity = (() => {
            if (e.yParity) return Number(e.yParity);
            if ("bigint" == typeof t.v) {
              if (0n === t.v || 27n === t.v) return 0;
              if (1n === t.v || 28n === t.v) return 1;
              if (t.v >= 35n) return t.v % 2n === 0n ? 1 : 0;
            }
          })()),
          "legacy" === t.type &&
            (delete t.accessList,
            delete t.maxFeePerBlobGas,
            delete t.maxFeePerGas,
            delete t.maxPriorityFeePerGas,
            delete t.yParity),
          "eip2930" === t.type &&
            (delete t.maxFeePerBlobGas,
            delete t.maxFeePerGas,
            delete t.maxPriorityFeePerGas),
          "eip1559" === t.type && delete t.maxFeePerBlobGas,
          t
        );
      }
      let a = (0, i.q)("transaction", s);
    },
    68613: (e, t, r) => {
      "use strict";
      r.d(t, { WB: () => l, uL: () => c });
      var n = r(45732),
        i = r(34897),
        o = r(58981),
        s = r(6035);
      let a = { "0x0": "reverted", "0x1": "success" };
      function c(e) {
        let t = {
          ...e,
          blockNumber: e.blockNumber ? BigInt(e.blockNumber) : null,
          contractAddress: e.contractAddress ? e.contractAddress : null,
          cumulativeGasUsed: e.cumulativeGasUsed
            ? BigInt(e.cumulativeGasUsed)
            : null,
          effectiveGasPrice: e.effectiveGasPrice
            ? BigInt(e.effectiveGasPrice)
            : null,
          gasUsed: e.gasUsed ? BigInt(e.gasUsed) : null,
          logs: e.logs ? e.logs.map((e) => (0, o.e)(e)) : null,
          to: e.to ? e.to : null,
          transactionIndex: e.transactionIndex
            ? (0, n.ME)(e.transactionIndex)
            : null,
          status: e.status ? a[e.status] : null,
          type: e.type ? s.b4[e.type] || e.type : null,
        };
        return (
          e.blobGasPrice && (t.blobGasPrice = BigInt(e.blobGasPrice)),
          e.blobGasUsed && (t.blobGasUsed = BigInt(e.blobGasUsed)),
          t
        );
      }
      let l = (0, i.q)("transactionReceipt", c);
    },
    53864: (e, t, r) => {
      "use strict";
      r.d(t, { Bv: () => o });
      var n = r(98979);
      let i = {
        legacy: "0x0",
        eip2930: "0x1",
        eip1559: "0x2",
        eip4844: "0x3",
        eip7702: "0x4",
      };
      function o(e) {
        let t = {};
        return (
          void 0 !== e.authorizationList &&
            (t.authorizationList = e.authorizationList.map((e) => ({
              address: e.contractAddress,
              r: e.r,
              s: e.s,
              chainId: (0, n.cK)(e.chainId),
              nonce: (0, n.cK)(e.nonce),
              ...(void 0 !== e.yParity
                ? { yParity: (0, n.cK)(e.yParity) }
                : {}),
              ...(void 0 !== e.v && void 0 === e.yParity
                ? { v: (0, n.cK)(e.v) }
                : {}),
            }))),
          void 0 !== e.accessList && (t.accessList = e.accessList),
          void 0 !== e.blobVersionedHashes &&
            (t.blobVersionedHashes = e.blobVersionedHashes),
          void 0 !== e.blobs &&
            ("string" != typeof e.blobs[0]
              ? (t.blobs = e.blobs.map((e) => (0, n.My)(e)))
              : (t.blobs = e.blobs)),
          void 0 !== e.data && (t.data = e.data),
          void 0 !== e.from && (t.from = e.from),
          void 0 !== e.gas && (t.gas = (0, n.cK)(e.gas)),
          void 0 !== e.gasPrice && (t.gasPrice = (0, n.cK)(e.gasPrice)),
          void 0 !== e.maxFeePerBlobGas &&
            (t.maxFeePerBlobGas = (0, n.cK)(e.maxFeePerBlobGas)),
          void 0 !== e.maxFeePerGas &&
            (t.maxFeePerGas = (0, n.cK)(e.maxFeePerGas)),
          void 0 !== e.maxPriorityFeePerGas &&
            (t.maxPriorityFeePerGas = (0, n.cK)(e.maxPriorityFeePerGas)),
          void 0 !== e.nonce && (t.nonce = (0, n.cK)(e.nonce)),
          void 0 !== e.to && (t.to = e.to),
          void 0 !== e.type && (t.type = i[e.type]),
          void 0 !== e.value && (t.value = (0, n.cK)(e.value)),
          t
        );
      }
    },
    72447: (e, t, r) => {
      "use strict";
      function n(e, t, r) {
        let n = e[t.name];
        if ("function" == typeof n) return n;
        let i = e[r];
        return "function" == typeof i ? i : (r) => t(e, r);
      }
      r.d(t, { T: () => n });
    },
    65978: (e, t, r) => {
      "use strict";
      r.d(t, { S: () => S });
      var n = r(50048);
      let i = BigInt(0x100000000 - 1),
        o = BigInt(32),
        s = (e, t, r) => (e << r) | (t >>> (32 - r)),
        a = (e, t, r) => (t << r) | (e >>> (32 - r)),
        c = (e, t, r) => (t << (r - 32)) | (e >>> (64 - r)),
        l = (e, t, r) => (e << (r - 32)) | (t >>> (64 - r));
      var u = r(22868);
      let d = [],
        h = [],
        f = [],
        p = BigInt(0),
        m = BigInt(1),
        g = BigInt(2),
        y = BigInt(7),
        b = BigInt(256),
        w = BigInt(113);
      for (let e = 0, t = m, r = 1, n = 0; e < 24; e++) {
        ([r, n] = [n, (2 * r + 3 * n) % 5]),
          d.push(2 * (5 * n + r)),
          h.push((((e + 1) * (e + 2)) / 2) % 64);
        let i = p;
        for (let e = 0; e < 7; e++)
          (t = ((t << m) ^ ((t >> y) * w)) % b) & g &&
            (i ^= m << ((m << BigInt(e)) - m));
        f.push(i);
      }
      let [v, A] = (function (e, t = !1) {
          let r = new Uint32Array(e.length),
            n = new Uint32Array(e.length);
          for (let s = 0; s < e.length; s++) {
            let { h: a, l: c } = (function (e, t = !1) {
              return t
                ? { h: Number(e & i), l: Number((e >> o) & i) }
                : { h: 0 | Number((e >> o) & i), l: 0 | Number(e & i) };
            })(e[s], t);
            [r[s], n[s]] = [a, c];
          }
          return [r, n];
        })(f, !0),
        x = (e, t, r) => (r > 32 ? c(e, t, r) : s(e, t, r)),
        C = (e, t, r) => (r > 32 ? l(e, t, r) : a(e, t, r));
      class E extends u.Vw {
        constructor(e, t, r, i = !1, o = 24) {
          if (
            (super(),
            (this.blockLen = e),
            (this.suffix = t),
            (this.outputLen = r),
            (this.enableXOF = i),
            (this.rounds = o),
            (this.pos = 0),
            (this.posOut = 0),
            (this.finished = !1),
            (this.destroyed = !1),
            (0, n.ai)(r),
            0 >= this.blockLen || this.blockLen >= 200)
          )
            throw Error("Sha3 supports only keccak-f1600 function");
          (this.state = new Uint8Array(200)),
            (this.state32 = (0, u.DH)(this.state));
        }
        keccak() {
          u.qv || (0, u.Fc)(this.state32),
            (function (e, t = 24) {
              let r = new Uint32Array(10);
              for (let n = 24 - t; n < 24; n++) {
                for (let t = 0; t < 10; t++)
                  r[t] = e[t] ^ e[t + 10] ^ e[t + 20] ^ e[t + 30] ^ e[t + 40];
                for (let t = 0; t < 10; t += 2) {
                  let n = (t + 8) % 10,
                    i = (t + 2) % 10,
                    o = r[i],
                    s = r[i + 1],
                    a = x(o, s, 1) ^ r[n],
                    c = C(o, s, 1) ^ r[n + 1];
                  for (let r = 0; r < 50; r += 10)
                    (e[t + r] ^= a), (e[t + r + 1] ^= c);
                }
                let t = e[2],
                  i = e[3];
                for (let r = 0; r < 24; r++) {
                  let n = h[r],
                    o = x(t, i, n),
                    s = C(t, i, n),
                    a = d[r];
                  (t = e[a]), (i = e[a + 1]), (e[a] = o), (e[a + 1] = s);
                }
                for (let t = 0; t < 50; t += 10) {
                  for (let n = 0; n < 10; n++) r[n] = e[t + n];
                  for (let n = 0; n < 10; n++)
                    e[t + n] ^= ~r[(n + 2) % 10] & r[(n + 4) % 10];
                }
                (e[0] ^= v[n]), (e[1] ^= A[n]);
              }
              r.fill(0);
            })(this.state32, this.rounds),
            u.qv || (0, u.Fc)(this.state32),
            (this.posOut = 0),
            (this.pos = 0);
        }
        update(e) {
          (0, n.t2)(this);
          let { blockLen: t, state: r } = this,
            i = (e = (0, u.ZJ)(e)).length;
          for (let n = 0; n < i; ) {
            let o = Math.min(t - this.pos, i - n);
            for (let t = 0; t < o; t++) r[this.pos++] ^= e[n++];
            this.pos === t && this.keccak();
          }
          return this;
        }
        finish() {
          if (this.finished) return;
          this.finished = !0;
          let { state: e, suffix: t, pos: r, blockLen: n } = this;
          (e[r] ^= t),
            (128 & t) != 0 && r === n - 1 && this.keccak(),
            (e[n - 1] ^= 128),
            this.keccak();
        }
        writeInto(e) {
          (0, n.t2)(this, !1), (0, n.ee)(e), this.finish();
          let t = this.state,
            { blockLen: r } = this;
          for (let n = 0, i = e.length; n < i; ) {
            this.posOut >= r && this.keccak();
            let o = Math.min(r - this.posOut, i - n);
            e.set(t.subarray(this.posOut, this.posOut + o), n),
              (this.posOut += o),
              (n += o);
          }
          return e;
        }
        xofInto(e) {
          if (!this.enableXOF)
            throw Error("XOF is not possible for this instance");
          return this.writeInto(e);
        }
        xof(e) {
          return (0, n.ai)(e), this.xofInto(new Uint8Array(e));
        }
        digestInto(e) {
          if (((0, n.CG)(e, this), this.finished))
            throw Error("digest() was already called");
          return this.writeInto(e), this.destroy(), e;
        }
        digest() {
          return this.digestInto(new Uint8Array(this.outputLen));
        }
        destroy() {
          (this.destroyed = !0), this.state.fill(0);
        }
        _cloneInto(e) {
          let {
            blockLen: t,
            suffix: r,
            outputLen: n,
            rounds: i,
            enableXOF: o,
          } = this;
          return (
            e || (e = new E(t, r, n, o, i)),
            e.state32.set(this.state32),
            (e.pos = this.pos),
            (e.posOut = this.posOut),
            (e.finished = this.finished),
            (e.rounds = i),
            (e.suffix = r),
            (e.outputLen = n),
            (e.enableXOF = o),
            (e.destroyed = this.destroyed),
            e
          );
        }
      }
      let I = (0, u.ld)(() => new E(136, 1, 32));
      var B = r(11601),
        P = r(76397),
        k = r(98979);
      function S(e, t) {
        let r = I((0, B.q)(e, { strict: !1 }) ? (0, P.ZJ)(e) : e);
        return "bytes" === (t || "hex") ? r : (0, k.nj)(r);
      }
    },
    94490: (e, t, r) => {
      "use strict";
      r.d(t, { h: () => n });
      let n = r(82018).k;
    },
    44720: (e, t, r) => {
      "use strict";
      r.d(t, { V: () => o });
      var n = r(22162),
        i = r(82018);
      let o = (e) => (0, n.di)((0, i.k)(e), 0, 4);
    },
    82018: (e, t, r) => {
      "use strict";
      r.d(t, { k: () => d });
      var n = r(76397),
        i = r(65978);
      let o = (e) => (0, i.S)((0, n.ZJ)(e));
      var s = r(6463);
      let a = /^tuple(?<array>(\[(\d*)\])*)$/;
      function c(e) {
        let t = "",
          r = e.length;
        for (let n = 0; n < r; n++)
          (t += (function e(t) {
            let r = t.type;
            if (a.test(t.type) && "components" in t) {
              r = "(";
              let n = t.components.length;
              for (let i = 0; i < n; i++)
                (r += e(t.components[i])), i < n - 1 && (r += ", ");
              let i = (0, s.Yv)(a, t.type);
              return (r += `)${i?.array ?? ""}`), e({ ...t, type: r });
            }
            return ("indexed" in t && t.indexed && (r = `${r} indexed`), t.name)
              ? `${r} ${t.name}`
              : r;
          })(e[n])),
            n !== r - 1 && (t += ", ");
        return t;
      }
      var l = r(80477);
      let u = (e) =>
        (function (e) {
          let t = !0,
            r = "",
            n = 0,
            i = "",
            o = !1;
          for (let s = 0; s < e.length; s++) {
            let a = e[s];
            if (
              (["(", ")", ","].includes(a) && (t = !0),
              "(" === a && n++,
              ")" === a && n--,
              t)
            ) {
              if (0 === n) {
                if (" " === a && ["event", "function", ""].includes(i)) i = "";
                else if (((i += a), ")" === a)) {
                  o = !0;
                  break;
                }
                continue;
              }
              if (" " === a) {
                "," !== e[s - 1] &&
                  "," !== r &&
                  ",(" !== r &&
                  ((r = ""), (t = !1));
                continue;
              }
              (i += a), (r += a);
            }
          }
          if (!o) throw new l.C("Unable to normalize signature.");
          return i;
        })(
          "string" == typeof e
            ? e
            : (function (e) {
                return "function" === e.type
                  ? `function ${e.name}(${c(e.inputs)})${
                      e.stateMutability && "nonpayable" !== e.stateMutability
                        ? ` ${e.stateMutability}`
                        : ""
                    }${e.outputs.length ? ` returns (${c(e.outputs)})` : ""}`
                  : "event" === e.type
                  ? `event ${e.name}(${c(e.inputs)})`
                  : "error" === e.type
                  ? `error ${e.name}(${c(e.inputs)})`
                  : "constructor" === e.type
                  ? `constructor(${c(e.inputs)})${
                      "payable" === e.stateMutability ? " payable" : ""
                    }`
                  : "fallback" === e.type
                  ? "fallback()"
                  : "receive() external payable";
              })(e)
        );
      function d(e) {
        return o(u(e));
      }
    },
    46140: (e, t, r) => {
      "use strict";
      r.d(t, { A: () => n });
      class n extends Map {
        constructor(e) {
          super(),
            Object.defineProperty(this, "maxSize", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: void 0,
            }),
            (this.maxSize = e);
        }
        get(e) {
          let t = super.get(e);
          return (
            super.has(e) && void 0 !== t && (this.delete(e), super.set(e, t)), t
          );
        }
        set(e, t) {
          if ((super.set(e, t), this.maxSize && this.size > this.maxSize)) {
            let e = this.keys().next().value;
            e && this.delete(e);
          }
          return this;
        }
      }
    },
    40304: (e, t, r) => {
      "use strict";
      r.d(t, { u: () => o });
      var n = r(30400);
      let i = new Map();
      function o({ fn: e, id: t, shouldSplitBatch: r, wait: o = 0, sort: s }) {
        let a = async () => {
            let t = u();
            c();
            let r = t.map(({ args: e }) => e);
            0 !== r.length &&
              e(r)
                .then((e) => {
                  s && Array.isArray(e) && e.sort(s);
                  for (let r = 0; r < t.length; r++) {
                    let { resolve: n } = t[r];
                    n?.([e[r], e]);
                  }
                })
                .catch((e) => {
                  for (let r = 0; r < t.length; r++) {
                    let { reject: n } = t[r];
                    n?.(e);
                  }
                });
          },
          c = () => i.delete(t),
          l = () => u().map(({ args: e }) => e),
          u = () => i.get(t) || [],
          d = (e) => i.set(t, [...u(), e]);
        return {
          flush: c,
          async schedule(e) {
            let { promise: t, resolve: i, reject: s } = (0, n.Y)();
            return (
              (r?.([...l(), e]) && a(), u().length > 0)
                ? d({ args: e, resolve: i, reject: s })
                : (d({ args: e, resolve: i, reject: s }), setTimeout(a, o)),
              t
            );
          },
        };
      }
    },
    30400: (e, t, r) => {
      "use strict";
      function n() {
        let e = () => void 0,
          t = () => void 0;
        return {
          promise: new Promise((r, n) => {
            (e = r), (t = n);
          }),
          resolve: e,
          reject: t,
        };
      }
      r.d(t, { Y: () => n });
    },
    9869: (e, t, r) => {
      "use strict";
      r.d(t, { b: () => i });
      var n = r(23646);
      function i(
        e,
        { delay: t = 100, retryCount: r = 2, shouldRetry: o = () => !0 } = {}
      ) {
        return new Promise((i, s) => {
          let a = async ({ count: c = 0 } = {}) => {
            let l = async ({ error: e }) => {
              let r = "function" == typeof t ? t({ count: c, error: e }) : t;
              r && (await (0, n.u)(r)), a({ count: c + 1 });
            };
            try {
              let t = await e();
              i(t);
            } catch (e) {
              if (c < r && (await o({ count: c, error: e })))
                return l({ error: e });
              s(e);
            }
          };
          a();
        });
      }
    },
    40772: (e, t, r) => {
      "use strict";
      function n(
        e,
        { errorInstance: t = Error("timed out"), timeout: r, signal: n }
      ) {
        return new Promise((i, o) => {
          (async () => {
            let s;
            try {
              let a = new AbortController();
              r > 0 &&
                (s = setTimeout(() => {
                  n ? a.abort() : o(t);
                }, r)),
                i(await e({ signal: a?.signal || null }));
            } catch (e) {
              e?.name === "AbortError" && o(t), o(e);
            } finally {
              clearTimeout(s);
            }
          })();
        });
      }
      r.d(t, { w: () => n });
    },
    34540: (e, t, r) => {
      "use strict";
      r.d(t, { A: () => a });
      var n = r(65978),
        i = r(16704),
        o = r(91149),
        s = r(98979);
      function a(e, t) {
        return (0, n.S)(
          (function (e) {
            let t =
                "string" == typeof e
                  ? (0, s.i3)(e)
                  : "string" == typeof e.raw
                  ? e.raw
                  : (0, s.My)(e.raw),
              r = (0, s.i3)(`\x19Ethereum Signed Message:
${(0, o.E)(t)}`);
            return (0, i.xW)([r, t]);
          })(e),
          t
        );
      }
    },
    4515: (e, t, r) => {
      "use strict";
      r.d(t, { Zh: () => b });
      var n = r(46304),
        i = r(16704),
        o = r(98979),
        s = r(65978),
        a = r(36991),
        c = r(61117),
        l = r(66692),
        u = r(80477);
      class d extends u.C {
        constructor({ domain: e }) {
          super(`Invalid domain "${(0, l.A)(e)}".`, {
            metaMessages: ["Must be a valid EIP-712 domain."],
          });
        }
      }
      class h extends u.C {
        constructor({ primaryType: e, types: t }) {
          super(
            `Invalid primary type \`${e}\` must be one of \`${JSON.stringify(
              Object.keys(t)
            )}\`.`,
            {
              docsPath: "/api/glossary/Errors#typeddatainvalidprimarytypeerror",
              metaMessages: [
                "Check that the primary type is a key in `types`.",
              ],
            }
          );
        }
      }
      class f extends u.C {
        constructor({ type: e }) {
          super(`Struct type "${e}" is invalid.`, {
            metaMessages: ["Struct type must not be a Solidity type."],
            name: "InvalidStructTypeError",
          });
        }
      }
      var p = r(34354),
        m = r(91149);
      let g = /^bytes([1-9]|1[0-9]|2[0-9]|3[0-2])?$/,
        y =
          /^(u?int)(8|16|24|32|40|48|56|64|72|80|88|96|104|112|120|128|136|144|152|160|168|176|184|192|200|208|216|224|232|240|248|256)?$/;
      function b(e) {
        let { domain: t = {}, message: r, primaryType: n } = e,
          l = {
            EIP712Domain: (function ({ domain: e }) {
              return [
                "string" == typeof e?.name && { name: "name", type: "string" },
                e?.version && { name: "version", type: "string" },
                "number" == typeof e?.chainId && {
                  name: "chainId",
                  type: "uint256",
                },
                e?.verifyingContract && {
                  name: "verifyingContract",
                  type: "address",
                },
                e?.salt && { name: "salt", type: "bytes32" },
              ].filter(Boolean);
            })({ domain: t }),
            ...e.types,
          };
        !(function (e) {
          let { domain: t, message: r, primaryType: n, types: i } = e,
            s = (e, t) => {
              for (let r of e) {
                let { name: e, type: n } = r,
                  l = t[e],
                  u = n.match(y);
                if (u && ("number" == typeof l || "bigint" == typeof l)) {
                  let [e, t, r] = u;
                  (0, o.cK)(l, {
                    signed: "int" === t,
                    size: Number.parseInt(r) / 8,
                  });
                }
                if ("address" === n && "string" == typeof l && !(0, p.P)(l))
                  throw new c.M({ address: l });
                let d = n.match(g);
                if (d) {
                  let [e, t] = d;
                  if (t && (0, m.E)(l) !== Number.parseInt(t))
                    throw new a.BI({
                      expectedSize: Number.parseInt(t),
                      givenSize: (0, m.E)(l),
                    });
                }
                let h = i[n];
                h &&
                  ((function (e) {
                    if (
                      "address" === e ||
                      "bool" === e ||
                      "string" === e ||
                      e.startsWith("bytes") ||
                      e.startsWith("uint") ||
                      e.startsWith("int")
                    )
                      throw new f({ type: e });
                  })(n),
                  s(h, l));
              }
            };
          if (i.EIP712Domain && t) {
            if ("object" != typeof t) throw new d({ domain: t });
            s(i.EIP712Domain, t);
          }
          if ("EIP712Domain" !== n) {
            if (i[n]) s(i[n], r);
            else throw new h({ primaryType: n, types: i });
          }
        })({ domain: t, message: r, primaryType: n, types: l });
        let u = ["0x1901"];
        return (
          t &&
            u.push(
              (function ({ domain: e, types: t }) {
                return w({ data: e, primaryType: "EIP712Domain", types: t });
              })({ domain: t, types: l })
            ),
          "EIP712Domain" !== n &&
            u.push(w({ data: r, primaryType: n, types: l })),
          (0, s.S)((0, i.xW)(u))
        );
      }
      function w({ data: e, primaryType: t, types: r }) {
        let i = (function e({ data: t, primaryType: r, types: i }) {
          let a = [{ type: "bytes32" }],
            c = [
              (function ({ primaryType: e, types: t }) {
                let r = (0, o.nj)(
                  (function ({ primaryType: e, types: t }) {
                    let r = "",
                      n = (function e(
                        { primaryType: t, types: r },
                        n = new Set()
                      ) {
                        let i = t.match(/^\w*/u),
                          o = i?.[0];
                        if (n.has(o) || void 0 === r[o]) return n;
                        for (let t of (n.add(o), r[o]))
                          e({ primaryType: t.type, types: r }, n);
                        return n;
                      })({ primaryType: e, types: t });
                    for (let i of (n.delete(e), [e, ...Array.from(n).sort()]))
                      r += `${i}(${t[i]
                        .map(({ name: e, type: t }) => `${t} ${e}`)
                        .join(",")})`;
                    return r;
                  })({ primaryType: e, types: t })
                );
                return (0, s.S)(r);
              })({ primaryType: r, types: i }),
            ];
          for (let l of i[r]) {
            let [r, u] = (function t({ types: r, name: i, type: a, value: c }) {
              if (void 0 !== r[a])
                return [
                  { type: "bytes32" },
                  (0, s.S)(e({ data: c, primaryType: a, types: r })),
                ];
              if ("bytes" === a) {
                let e = c.length % 2 ? "0" : "";
                return (
                  (c = `0x${e + c.slice(2)}`),
                  [{ type: "bytes32" }, (0, s.S)(c)]
                );
              }
              if ("string" === a)
                return [{ type: "bytes32" }, (0, s.S)((0, o.nj)(c))];
              if (a.lastIndexOf("]") === a.length - 1) {
                let e = a.slice(0, a.lastIndexOf("[")),
                  o = c.map((n) => t({ name: i, type: e, types: r, value: n }));
                return [
                  { type: "bytes32" },
                  (0, s.S)(
                    (0, n.h)(
                      o.map(([e]) => e),
                      o.map(([, e]) => e)
                    )
                  ),
                ];
              }
              return [{ type: a }, c];
            })({ types: i, name: l.name, type: l.type, value: t[l.name] });
            a.push(r), c.push(u);
          }
          return (0, n.h)(a, c);
        })({ data: e, primaryType: t, types: r });
        return (0, s.S)(i);
      }
    },
    29157: (e, t, r) => {
      "use strict";
      r.d(t, { x: () => u });
      var n = r(40814),
        i = r(65978),
        o = r(11601),
        s = r(45732),
        a = r(98979);
      async function c({ hash: e, signature: t }) {
        let n = (0, o.q)(e) ? e : (0, a.nj)(e),
          { secp256k1: i } = await Promise.resolve().then(r.bind(r, 60102)),
          c = (() => {
            if ("object" == typeof t && "r" in t && "s" in t) {
              let { r: e, s: r, v: n, yParity: o } = t,
                a = l(Number(o ?? n));
              return new i.Signature((0, s.uU)(e), (0, s.uU)(r)).addRecoveryBit(
                a
              );
            }
            let e = (0, o.q)(t) ? t : (0, a.nj)(t),
              r = l((0, s.ME)(`0x${e.slice(130)}`));
            return i.Signature.fromCompact(e.substring(2, 130)).addRecoveryBit(
              r
            );
          })()
            .recoverPublicKey(n.substring(2))
            .toHex(!1);
        return `0x${c}`;
      }
      function l(e) {
        if (0 === e || 1 === e) return e;
        if (27 === e) return 0;
        if (28 === e) return 1;
        throw Error("Invalid yParityOrV value");
      }
      async function u({ hash: e, signature: t }) {
        return (function (e) {
          let t = (0, i.S)(`0x${e.substring(4)}`).substring(26);
          return (0, n.o)(`0x${t}`);
        })(await c({ hash: e, signature: t }));
      }
    },
    52368: (e, t, r) => {
      "use strict";
      r.d(t, { yH: () => l });
      var n = r(61117),
        i = r(57643),
        o = r(56044),
        s = r(34354),
        a = r(98979);
      function c(e) {
        if (e && 0 !== e.length)
          return e.reduce((e, { slot: t, value: r }) => {
            if (66 !== t.length)
              throw new i.NV({ size: t.length, targetSize: 66, type: "hex" });
            if (66 !== r.length)
              throw new i.NV({ size: r.length, targetSize: 66, type: "hex" });
            return (e[t] = r), e;
          }, {});
      }
      function l(e) {
        if (!e) return;
        let t = {};
        for (let { address: r, ...i } of e) {
          if (!(0, s.P)(r, { strict: !1 })) throw new n.M({ address: r });
          if (t[r]) throw new o.Hi({ address: r });
          t[r] = (function (e) {
            let { balance: t, nonce: r, state: n, stateDiff: i, code: s } = e,
              l = {};
            if (
              (void 0 !== s && (l.code = s),
              void 0 !== t && (l.balance = (0, a.cK)(t)),
              void 0 !== r && (l.nonce = (0, a.cK)(r)),
              void 0 !== n && (l.state = c(n)),
              void 0 !== i)
            ) {
              if (l.state) throw new o.ft();
              l.stateDiff = c(i);
            }
            return l;
          })(i);
        }
        return t;
      }
    },
    66692: (e, t, r) => {
      "use strict";
      r.d(t, { A: () => n });
      let n = (e, t, r) =>
        JSON.stringify(
          e,
          (e, r) => {
            let n = "bigint" == typeof r ? r.toString() : r;
            return "function" == typeof t ? t(e, n) : n;
          },
          r
        );
    },
    41953: (e, t, r) => {
      "use strict";
      r.d(t, { c: () => l });
      var n = r(98722),
        i = r(26542),
        o = r(61117),
        s = r(87939),
        a = r(45757),
        c = r(34354);
      function l(e) {
        let {
            account: t,
            gasPrice: r,
            maxFeePerGas: l,
            maxPriorityFeePerGas: u,
            to: d,
          } = e,
          h = t ? (0, n.J)(t) : void 0;
        if (h && !(0, c.P)(h.address)) throw new o.M({ address: h.address });
        if (d && !(0, c.P)(d)) throw new o.M({ address: d });
        if (void 0 !== r && (void 0 !== l || void 0 !== u)) throw new a.n3();
        if (l && l > i.Ao) throw new s.BG({ maxFeePerGas: l });
        if (u && l && u > l)
          throw new s.lN({ maxFeePerGas: l, maxPriorityFeePerGas: u });
      }
    },
    75086: (e, t, r) => {
      "use strict";
      r.d(t, { L: () => i });
      var n = r(45757);
      function i(e) {
        if (e.type) return e.type;
        if (void 0 !== e.authorizationList) return "eip7702";
        if (
          void 0 !== e.blobs ||
          void 0 !== e.blobVersionedHashes ||
          void 0 !== e.maxFeePerBlobGas ||
          void 0 !== e.sidecars
        )
          return "eip4844";
        if (void 0 !== e.maxFeePerGas || void 0 !== e.maxPriorityFeePerGas)
          return "eip1559";
        if (void 0 !== e.gasPrice)
          return void 0 !== e.accessList ? "eip2930" : "legacy";
        throw new n.Vg({ transaction: e });
      }
    },
    43071: (e, t, r) => {
      "use strict";
      let n;
      r.d(t, { L: () => o });
      let i = 256;
      function o(e = 11) {
        if (!n || i + e > 512) {
          (n = ""), (i = 0);
          for (let e = 0; e < 256; e++)
            n += ((256 + 256 * Math.random()) | 0).toString(16).substring(1);
        }
        return n.substring(i, i++ + e);
      }
    },
    69595: (e, t, r) => {
      "use strict";
      r.d(t, { c: () => o });
      var n = r(57317),
        i = r(89888);
      function o(e, t = "wei") {
        return (0, i.J)(e, n.eL[t]);
      }
    },
    18773: (e, t, r) => {
      "use strict";
      r.d(t, { Q: () => o });
      var n = r(57317),
        i = r(89888);
      function o(e, t = "wei") {
        return (0, i.J)(e, n.sz[t]);
      }
    },
    89888: (e, t, r) => {
      "use strict";
      function n(e, t) {
        let r = e.toString(),
          n = r.startsWith("-");
        n && (r = r.slice(1));
        let [i, o] = [
          (r = r.padStart(t, "0")).slice(0, r.length - t),
          r.slice(r.length - t),
        ];
        return (
          (o = o.replace(/(0+)$/, "")),
          `${n ? "-" : ""}${i || "0"}${o ? `.${o}` : ""}`
        );
      }
      r.d(t, { J: () => n });
    },
    23646: (e, t, r) => {
      "use strict";
      async function n(e) {
        return new Promise((t) => setTimeout(t, e));
      }
      r.d(t, { u: () => n });
    },
    60102: (e, t, r) => {
      "use strict";
      r.d(t, { secp256k1: () => eb });
      var n = {};
      r.r(n),
        r.d(n, {
          aK: () => M,
          e8: () => p,
          DO: () => f,
          dJ: () => O,
          OG: () => N,
          My: () => g,
          Ph: () => x,
          lX: () => C,
          Id: () => P,
          fg: () => F,
          qj: () => B,
          aT: () => A,
          r4: () => S,
          aY: () => h,
          x: () => j,
          lq: () => E,
          z: () => I,
          zW: () => y,
          Q5: () => D,
        });
      var i = r(40762),
        o = r(50048),
        s = r(22868);
      class a extends s.Vw {
        constructor(e, t) {
          super(), (this.finished = !1), (this.destroyed = !1), (0, o.tW)(e);
          let r = (0, s.ZJ)(t);
          if (
            ((this.iHash = e.create()), "function" != typeof this.iHash.update)
          )
            throw Error("Expected instance of class which extends utils.Hash");
          (this.blockLen = this.iHash.blockLen),
            (this.outputLen = this.iHash.outputLen);
          let n = this.blockLen,
            i = new Uint8Array(n);
          i.set(r.length > n ? e.create().update(r).digest() : r);
          for (let e = 0; e < i.length; e++) i[e] ^= 54;
          this.iHash.update(i), (this.oHash = e.create());
          for (let e = 0; e < i.length; e++) i[e] ^= 106;
          this.oHash.update(i), i.fill(0);
        }
        update(e) {
          return (0, o.t2)(this), this.iHash.update(e), this;
        }
        digestInto(e) {
          (0, o.t2)(this),
            (0, o.ee)(e, this.outputLen),
            (this.finished = !0),
            this.iHash.digestInto(e),
            this.oHash.update(e),
            this.oHash.digestInto(e),
            this.destroy();
        }
        digest() {
          let e = new Uint8Array(this.oHash.outputLen);
          return this.digestInto(e), e;
        }
        _cloneInto(e) {
          e || (e = Object.create(Object.getPrototypeOf(this), {}));
          let {
            oHash: t,
            iHash: r,
            finished: n,
            destroyed: i,
            blockLen: o,
            outputLen: s,
          } = this;
          return (
            (e.finished = n),
            (e.destroyed = i),
            (e.blockLen = o),
            (e.outputLen = s),
            (e.oHash = t._cloneInto(e.oHash)),
            (e.iHash = r._cloneInto(e.iHash)),
            e
          );
        }
        destroy() {
          (this.destroyed = !0), this.oHash.destroy(), this.iHash.destroy();
        }
      }
      let c = (e, t, r) => new a(e, t).update(r).digest();
      c.create = (e, t) => new a(e, t);
      let l = BigInt(0),
        u = BigInt(1),
        d = BigInt(2);
      function h(e) {
        return (
          e instanceof Uint8Array ||
          (null != e &&
            "object" == typeof e &&
            "Uint8Array" === e.constructor.name)
        );
      }
      function f(e) {
        if (!h(e)) throw Error("Uint8Array expected");
      }
      function p(e, t) {
        if ("boolean" != typeof t)
          throw Error(`${e} must be valid boolean, got "${t}".`);
      }
      let m = Array.from({ length: 256 }, (e, t) =>
        t.toString(16).padStart(2, "0")
      );
      function g(e) {
        f(e);
        let t = "";
        for (let r = 0; r < e.length; r++) t += m[e[r]];
        return t;
      }
      function y(e) {
        let t = e.toString(16);
        return 1 & t.length ? `0${t}` : t;
      }
      function b(e) {
        if ("string" != typeof e)
          throw Error("hex string expected, got " + typeof e);
        return BigInt("" === e ? "0" : `0x${e}`);
      }
      let w = { _0: 48, _9: 57, _A: 65, _F: 70, _a: 97, _f: 102 };
      function v(e) {
        return e >= w._0 && e <= w._9
          ? e - w._0
          : e >= w._A && e <= w._F
          ? e - (w._A - 10)
          : e >= w._a && e <= w._f
          ? e - (w._a - 10)
          : void 0;
      }
      function A(e) {
        if ("string" != typeof e)
          throw Error("hex string expected, got " + typeof e);
        let t = e.length,
          r = t / 2;
        if (t % 2)
          throw Error(
            "padded hex string expected, got unpadded hex of length " + t
          );
        let n = new Uint8Array(r);
        for (let t = 0, i = 0; t < r; t++, i += 2) {
          let r = v(e.charCodeAt(i)),
            o = v(e.charCodeAt(i + 1));
          if (void 0 === r || void 0 === o)
            throw Error(
              'hex string expected, got non-hex character "' +
                (e[i] + e[i + 1]) +
                '" at index ' +
                i
            );
          n[t] = 16 * r + o;
        }
        return n;
      }
      function x(e) {
        return b(g(e));
      }
      function C(e) {
        return f(e), b(g(Uint8Array.from(e).reverse()));
      }
      function E(e, t) {
        return A(e.toString(16).padStart(2 * t, "0"));
      }
      function I(e, t) {
        return E(e, t).reverse();
      }
      function B(e, t, r) {
        let n;
        if ("string" == typeof t)
          try {
            n = A(t);
          } catch (r) {
            throw Error(
              `${e} must be valid hex string, got "${t}". Cause: ${r}`
            );
          }
        else if (h(t)) n = Uint8Array.from(t);
        else throw Error(`${e} must be hex string or Uint8Array`);
        let i = n.length;
        if ("number" == typeof r && i !== r)
          throw Error(`${e} expected ${r} bytes, got ${i}`);
        return n;
      }
      function P(...e) {
        let t = 0;
        for (let r = 0; r < e.length; r++) {
          let n = e[r];
          f(n), (t += n.length);
        }
        let r = new Uint8Array(t);
        for (let t = 0, n = 0; t < e.length; t++) {
          let i = e[t];
          r.set(i, n), (n += i.length);
        }
        return r;
      }
      let k = (e) => "bigint" == typeof e && l <= e;
      function S(e, t, r) {
        return k(e) && k(t) && k(r) && t <= e && e < r;
      }
      function M(e, t, r, n) {
        if (!S(t, r, n))
          throw Error(
            `expected valid ${e}: ${r} <= n < ${n}, got ${typeof t} ${t}`
          );
      }
      function O(e) {
        let t;
        for (t = 0; e > l; e >>= u, t += 1);
        return t;
      }
      let N = (e) => (d << BigInt(e - 1)) - u,
        R = (e) => new Uint8Array(e),
        T = (e) => Uint8Array.from(e);
      function F(e, t, r) {
        if ("number" != typeof e || e < 2)
          throw Error("hashLen must be a number");
        if ("number" != typeof t || t < 2)
          throw Error("qByteLen must be a number");
        if ("function" != typeof r) throw Error("hmacFn must be a function");
        let n = R(e),
          i = R(e),
          o = 0,
          s = () => {
            n.fill(1), i.fill(0), (o = 0);
          },
          a = (...e) => r(i, n, ...e),
          c = (e = R()) => {
            (i = a(T([0]), e)),
              (n = a()),
              0 !== e.length && ((i = a(T([1]), e)), (n = a()));
          },
          l = () => {
            if (o++ >= 1e3) throw Error("drbg: tried 1000 values");
            let e = 0,
              r = [];
            for (; e < t; ) {
              let t = (n = a()).slice();
              r.push(t), (e += n.length);
            }
            return P(...r);
          };
        return (e, t) => {
          let r;
          for (s(), c(e); !(r = t(l())); ) c();
          return s(), r;
        };
      }
      let U = {
        bigint: (e) => "bigint" == typeof e,
        function: (e) => "function" == typeof e,
        boolean: (e) => "boolean" == typeof e,
        string: (e) => "string" == typeof e,
        stringOrUint8Array: (e) => "string" == typeof e || h(e),
        isSafeInteger: (e) => Number.isSafeInteger(e),
        array: (e) => Array.isArray(e),
        field: (e, t) => t.Fp.isValid(e),
        hash: (e) =>
          "function" == typeof e && Number.isSafeInteger(e.outputLen),
      };
      function D(e, t, r = {}) {
        let n = (t, r, n) => {
          let i = U[r];
          if ("function" != typeof i)
            throw Error(`Invalid validator "${r}", expected function`);
          let o = e[t];
          if ((!n || void 0 !== o) && !i(o, e))
            throw Error(
              `Invalid param ${String(t)}=${o} (${typeof o}), expected ${r}`
            );
        };
        for (let [e, r] of Object.entries(t)) n(e, r, !1);
        for (let [e, t] of Object.entries(r)) n(e, t, !0);
        return e;
      }
      function j(e) {
        let t = new WeakMap();
        return (r, ...n) => {
          let i = t.get(r);
          if (void 0 !== i) return i;
          let o = e(r, ...n);
          return t.set(r, o), o;
        };
      }
      let L = BigInt(0),
        q = BigInt(1),
        Q = BigInt(2),
        z = BigInt(3),
        W = BigInt(4),
        G = BigInt(5),
        H = BigInt(8);
      function K(e, t) {
        let r = e % t;
        return r >= L ? r : t + r;
      }
      function V(e, t, r) {
        let n = e;
        for (; t-- > L; ) (n *= n), (n %= r);
        return n;
      }
      function $(e, t) {
        if (e === L || t <= L)
          throw Error(
            `invert: expected positive integers, got n=${e} mod=${t}`
          );
        let r = K(e, t),
          n = t,
          i = L,
          o = q,
          s = q,
          a = L;
        for (; r !== L; ) {
          let e = n / r,
            t = n % r,
            c = i - s * e,
            l = o - a * e;
          (n = r), (r = t), (i = s), (o = a), (s = c), (a = l);
        }
        if (n !== q) throw Error("invert: does not exist");
        return K(i, t);
      }
      BigInt(9), BigInt(16);
      let _ = [
        "create",
        "isValid",
        "is0",
        "neg",
        "inv",
        "sqrt",
        "sqr",
        "eql",
        "add",
        "sub",
        "mul",
        "pow",
        "div",
        "addN",
        "subN",
        "mulN",
        "sqrN",
      ];
      function J(e, t) {
        let r = void 0 !== t ? t : e.toString(2).length,
          n = Math.ceil(r / 8);
        return { nBitLength: r, nByteLength: n };
      }
      function Z(e, t, r = !1, n = {}) {
        if (e <= L) throw Error(`Expected Field ORDER > 0, got ${e}`);
        let { nBitLength: i, nByteLength: o } = J(e, t);
        if (o > 2048)
          throw Error("Field lengths over 2048 bytes are not supported");
        let s = (function (e) {
            if (e % W === z) {
              let t = (e + q) / W;
              return function (e, r) {
                let n = e.pow(r, t);
                if (!e.eql(e.sqr(n), r)) throw Error("Cannot find square root");
                return n;
              };
            }
            if (e % H === G) {
              let t = (e - G) / H;
              return function (e, r) {
                let n = e.mul(r, Q),
                  i = e.pow(n, t),
                  o = e.mul(r, i),
                  s = e.mul(e.mul(o, Q), i),
                  a = e.mul(o, e.sub(s, e.ONE));
                if (!e.eql(e.sqr(a), r)) throw Error("Cannot find square root");
                return a;
              };
            }
            return (function (e) {
              let t, r, n;
              let i = (e - q) / Q;
              for (t = e - q, r = 0; t % Q === L; t /= Q, r++);
              for (
                n = Q;
                n < e &&
                (function (e, t, r) {
                  if (r <= L || t < L) throw Error("Expected power/modulo > 0");
                  if (r === q) return L;
                  let n = q;
                  for (; t > L; )
                    t & q && (n = (n * e) % r), (e = (e * e) % r), (t >>= q);
                  return n;
                })(n, i, e) !==
                  e - q;
                n++
              );
              if (1 === r) {
                let t = (e + q) / W;
                return function (e, r) {
                  let n = e.pow(r, t);
                  if (!e.eql(e.sqr(n), r))
                    throw Error("Cannot find square root");
                  return n;
                };
              }
              let o = (t + q) / Q;
              return function (e, s) {
                if (e.pow(s, i) === e.neg(e.ONE))
                  throw Error("Cannot find square root");
                let a = r,
                  c = e.pow(e.mul(e.ONE, n), t),
                  l = e.pow(s, o),
                  u = e.pow(s, t);
                for (; !e.eql(u, e.ONE); ) {
                  if (e.eql(u, e.ZERO)) return e.ZERO;
                  let t = 1;
                  for (let r = e.sqr(u); t < a && !e.eql(r, e.ONE); t++)
                    r = e.sqr(r);
                  let r = e.pow(c, q << BigInt(a - t - 1));
                  (c = e.sqr(r)), (l = e.mul(l, r)), (u = e.mul(u, c)), (a = t);
                }
                return l;
              };
            })(e);
          })(e),
          a = Object.freeze({
            ORDER: e,
            BITS: i,
            BYTES: o,
            MASK: N(i),
            ZERO: L,
            ONE: q,
            create: (t) => K(t, e),
            isValid: (t) => {
              if ("bigint" != typeof t)
                throw Error(
                  `Invalid field element: expected bigint, got ${typeof t}`
                );
              return L <= t && t < e;
            },
            is0: (e) => e === L,
            isOdd: (e) => (e & q) === q,
            neg: (t) => K(-t, e),
            eql: (e, t) => e === t,
            sqr: (t) => K(t * t, e),
            add: (t, r) => K(t + r, e),
            sub: (t, r) => K(t - r, e),
            mul: (t, r) => K(t * r, e),
            pow: (e, t) =>
              (function (e, t, r) {
                if (r < L) throw Error("Expected power > 0");
                if (r === L) return e.ONE;
                if (r === q) return t;
                let n = e.ONE,
                  i = t;
                for (; r > L; )
                  r & q && (n = e.mul(n, i)), (i = e.sqr(i)), (r >>= q);
                return n;
              })(a, e, t),
            div: (t, r) => K(t * $(r, e), e),
            sqrN: (e) => e * e,
            addN: (e, t) => e + t,
            subN: (e, t) => e - t,
            mulN: (e, t) => e * t,
            inv: (t) => $(t, e),
            sqrt: n.sqrt || ((e) => s(a, e)),
            invertBatch: (e) =>
              (function (e, t) {
                let r = Array(t.length),
                  n = t.reduce(
                    (t, n, i) => (e.is0(n) ? t : ((r[i] = t), e.mul(t, n))),
                    e.ONE
                  ),
                  i = e.inv(n);
                return (
                  t.reduceRight(
                    (t, n, i) =>
                      e.is0(n) ? t : ((r[i] = e.mul(t, r[i])), e.mul(t, n)),
                    i
                  ),
                  r
                );
              })(a, e),
            cmov: (e, t, r) => (r ? t : e),
            toBytes: (e) => (r ? I(e, o) : E(e, o)),
            fromBytes: (e) => {
              if (e.length !== o)
                throw Error(`Fp.fromBytes: expected ${o}, got ${e.length}`);
              return r ? C(e) : x(e);
            },
          });
        return Object.freeze(a);
      }
      function Y(e) {
        if ("bigint" != typeof e) throw Error("field order must be bigint");
        return Math.ceil(e.toString(2).length / 8);
      }
      function X(e) {
        let t = Y(e);
        return t + Math.ceil(t / 2);
      }
      let ee = BigInt(0),
        et = BigInt(1),
        er = new WeakMap(),
        en = new WeakMap();
      function ei(e) {
        return (
          D(
            e.Fp,
            _.reduce((e, t) => ((e[t] = "function"), e), {
              ORDER: "bigint",
              MASK: "bigint",
              BYTES: "isSafeInteger",
              BITS: "isSafeInteger",
            })
          ),
          D(
            e,
            { n: "bigint", h: "bigint", Gx: "field", Gy: "field" },
            { nBitLength: "isSafeInteger", nByteLength: "isSafeInteger" }
          ),
          Object.freeze({ ...J(e.n, e.nBitLength), ...e, p: e.Fp.ORDER })
        );
      }
      function eo(e) {
        void 0 !== e.lowS && p("lowS", e.lowS),
          void 0 !== e.prehash && p("prehash", e.prehash);
      }
      let { Ph: es, aT: ea } = n,
        ec = {
          Err: class extends Error {
            constructor(e = "") {
              super(e);
            }
          },
          _tlv: {
            encode: (e, t) => {
              let { Err: r } = ec;
              if (e < 0 || e > 256) throw new r("tlv.encode: wrong tag");
              if (1 & t.length) throw new r("tlv.encode: unpadded data");
              let n = t.length / 2,
                i = y(n);
              if ((i.length / 2) & 128)
                throw new r("tlv.encode: long form length too big");
              let o = n > 127 ? y((i.length / 2) | 128) : "";
              return `${y(e)}${o}${i}${t}`;
            },
            decode(e, t) {
              let { Err: r } = ec,
                n = 0;
              if (e < 0 || e > 256) throw new r("tlv.encode: wrong tag");
              if (t.length < 2 || t[n++] !== e)
                throw new r("tlv.decode: wrong tlv");
              let i = t[n++],
                o = 0;
              if (128 & i) {
                let e = 127 & i;
                if (!e)
                  throw new r(
                    "tlv.decode(long): indefinite length not supported"
                  );
                if (e > 4)
                  throw new r("tlv.decode(long): byte length is too big");
                let s = t.subarray(n, n + e);
                if (s.length !== e)
                  throw new r("tlv.decode: length bytes not complete");
                if (0 === s[0])
                  throw new r("tlv.decode(long): zero leftmost byte");
                for (let e of s) o = (o << 8) | e;
                if (((n += e), o < 128))
                  throw new r("tlv.decode(long): not minimal encoding");
              } else o = i;
              let s = t.subarray(n, n + o);
              if (s.length !== o) throw new r("tlv.decode: wrong value length");
              return { v: s, l: t.subarray(n + o) };
            },
          },
          _int: {
            encode(e) {
              let { Err: t } = ec;
              if (e < el)
                throw new t("integer: negative integers are not allowed");
              let r = y(e);
              if (
                (8 & Number.parseInt(r[0], 16) && (r = "00" + r), 1 & r.length)
              )
                throw new t("unexpected assertion");
              return r;
            },
            decode(e) {
              let { Err: t } = ec;
              if (128 & e[0])
                throw new t("Invalid signature integer: negative");
              if (0 === e[0] && !(128 & e[1]))
                throw new t(
                  "Invalid signature integer: unnecessary leading zero"
                );
              return es(e);
            },
          },
          toSig(e) {
            let { Err: t, _int: r, _tlv: n } = ec,
              i = "string" == typeof e ? ea(e) : e;
            f(i);
            let { v: o, l: s } = n.decode(48, i);
            if (s.length)
              throw new t("Invalid signature: left bytes after parsing");
            let { v: a, l: c } = n.decode(2, o),
              { v: l, l: u } = n.decode(2, c);
            if (u.length)
              throw new t("Invalid signature: left bytes after parsing");
            return { r: r.decode(a), s: r.decode(l) };
          },
          hexFromSig(e) {
            let { _tlv: t, _int: r } = ec,
              n = `${t.encode(2, r.encode(e.r))}${t.encode(2, r.encode(e.s))}`;
            return t.encode(48, n);
          },
        },
        el = BigInt(0),
        eu = BigInt(1),
        ed = (BigInt(2), BigInt(3)),
        eh =
          (BigInt(4),
          BigInt(
            "0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"
          )),
        ef = BigInt(
          "0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"
        ),
        ep = BigInt(1),
        em = BigInt(2),
        eg = (e, t) => (e + t / em) / t,
        ey = Z(eh, void 0, void 0, {
          sqrt: function (e) {
            let t = BigInt(3),
              r = BigInt(6),
              n = BigInt(11),
              i = BigInt(22),
              o = BigInt(23),
              s = BigInt(44),
              a = BigInt(88),
              c = (e * e * e) % eh,
              l = (c * c * e) % eh,
              u = (V(l, t, eh) * l) % eh,
              d = (V(u, t, eh) * l) % eh,
              h = (V(d, em, eh) * c) % eh,
              f = (V(h, n, eh) * h) % eh,
              p = (V(f, i, eh) * f) % eh,
              m = (V(p, s, eh) * p) % eh,
              g = (V(m, a, eh) * m) % eh,
              y = (V(g, s, eh) * p) % eh,
              b = (V(y, t, eh) * l) % eh,
              w = (V(b, o, eh) * f) % eh,
              v = (V(w, r, eh) * c) % eh,
              A = V(v, em, eh);
            if (!ey.eql(ey.sqr(A), e)) throw Error("Cannot find square root");
            return A;
          },
        }),
        eb = (function (e, t) {
          let r = (t) =>
            (function (e) {
              let t = (function (e) {
                  let t = ei(e);
                  return (
                    D(
                      t,
                      {
                        hash: "hash",
                        hmac: "function",
                        randomBytes: "function",
                      },
                      {
                        bits2int: "function",
                        bits2int_modN: "function",
                        lowS: "boolean",
                      }
                    ),
                    Object.freeze({ lowS: !0, ...t })
                  );
                })(e),
                { Fp: r, n: n } = t,
                i = r.BYTES + 1,
                o = 2 * r.BYTES + 1;
              function s(e) {
                return K(e, n);
              }
              let {
                  ProjectivePoint: a,
                  normPrivateKeyToScalar: c,
                  weierstrassEquation: l,
                  isWithinCurveOrder: u,
                } = (function (e) {
                  let t = (function (e) {
                      let t = ei(e);
                      D(
                        t,
                        { a: "field", b: "field" },
                        {
                          allowedPrivateKeyLengths: "array",
                          wrapPrivateKey: "boolean",
                          isTorsionFree: "function",
                          clearCofactor: "function",
                          allowInfinityPoint: "boolean",
                          fromBytes: "function",
                          toBytes: "function",
                        }
                      );
                      let { endo: r, Fp: n, a: i } = t;
                      if (r) {
                        if (!n.eql(i, n.ZERO))
                          throw Error(
                            "Endomorphism can only be defined for Koblitz curves that have a=0"
                          );
                        if (
                          "object" != typeof r ||
                          "bigint" != typeof r.beta ||
                          "function" != typeof r.splitScalar
                        )
                          throw Error(
                            "Expected endomorphism with beta: bigint and splitScalar: function"
                          );
                      }
                      return Object.freeze({ ...t });
                    })(e),
                    { Fp: r } = t,
                    n = Z(t.n, t.nBitLength),
                    i =
                      t.toBytes ||
                      ((e, t, n) => {
                        let i = t.toAffine();
                        return P(
                          Uint8Array.from([4]),
                          r.toBytes(i.x),
                          r.toBytes(i.y)
                        );
                      }),
                    o =
                      t.fromBytes ||
                      ((e) => {
                        let t = e.subarray(1);
                        return {
                          x: r.fromBytes(t.subarray(0, r.BYTES)),
                          y: r.fromBytes(t.subarray(r.BYTES, 2 * r.BYTES)),
                        };
                      });
                  function s(e) {
                    let { a: n, b: i } = t,
                      o = r.sqr(e),
                      s = r.mul(o, e);
                    return r.add(r.add(s, r.mul(e, n)), i);
                  }
                  if (!r.eql(r.sqr(t.Gy), s(t.Gx)))
                    throw Error("bad generator point: equation left != right");
                  function a(e) {
                    let r;
                    let {
                      allowedPrivateKeyLengths: n,
                      nByteLength: i,
                      wrapPrivateKey: o,
                      n: s,
                    } = t;
                    if (n && "bigint" != typeof e) {
                      if (
                        (h(e) && (e = g(e)),
                        "string" != typeof e || !n.includes(e.length))
                      )
                        throw Error("Invalid key");
                      e = e.padStart(2 * i, "0");
                    }
                    try {
                      r = "bigint" == typeof e ? e : x(B("private key", e, i));
                    } catch (t) {
                      throw Error(
                        `private key must be ${i} bytes, hex or bigint, not ${typeof e}`
                      );
                    }
                    return o && (r = K(r, s)), M("private key", r, eu, s), r;
                  }
                  function c(e) {
                    if (!(e instanceof d))
                      throw Error("ProjectivePoint expected");
                  }
                  let l = j((e, t) => {
                      let { px: n, py: i, pz: o } = e;
                      if (r.eql(o, r.ONE)) return { x: n, y: i };
                      let s = e.is0();
                      null == t && (t = s ? r.ONE : r.inv(o));
                      let a = r.mul(n, t),
                        c = r.mul(i, t),
                        l = r.mul(o, t);
                      if (s) return { x: r.ZERO, y: r.ZERO };
                      if (!r.eql(l, r.ONE)) throw Error("invZ was invalid");
                      return { x: a, y: c };
                    }),
                    u = j((e) => {
                      if (e.is0()) {
                        if (t.allowInfinityPoint && !r.is0(e.py)) return;
                        throw Error("bad point: ZERO");
                      }
                      let { x: n, y: i } = e.toAffine();
                      if (!r.isValid(n) || !r.isValid(i))
                        throw Error("bad point: x or y not FE");
                      let o = r.sqr(i),
                        a = s(n);
                      if (!r.eql(o, a))
                        throw Error("bad point: equation left != right");
                      if (!e.isTorsionFree())
                        throw Error("bad point: not in prime-order subgroup");
                      return !0;
                    });
                  class d {
                    constructor(e, t, n) {
                      if (
                        ((this.px = e),
                        (this.py = t),
                        (this.pz = n),
                        null == e || !r.isValid(e))
                      )
                        throw Error("x required");
                      if (null == t || !r.isValid(t)) throw Error("y required");
                      if (null == n || !r.isValid(n)) throw Error("z required");
                      Object.freeze(this);
                    }
                    static fromAffine(e) {
                      let { x: t, y: n } = e || {};
                      if (!e || !r.isValid(t) || !r.isValid(n))
                        throw Error("invalid affine point");
                      if (e instanceof d)
                        throw Error("projective point not allowed");
                      let i = (e) => r.eql(e, r.ZERO);
                      return i(t) && i(n) ? d.ZERO : new d(t, n, r.ONE);
                    }
                    get x() {
                      return this.toAffine().x;
                    }
                    get y() {
                      return this.toAffine().y;
                    }
                    static normalizeZ(e) {
                      let t = r.invertBatch(e.map((e) => e.pz));
                      return e
                        .map((e, r) => e.toAffine(t[r]))
                        .map(d.fromAffine);
                    }
                    static fromHex(e) {
                      let t = d.fromAffine(o(B("pointHex", e)));
                      return t.assertValidity(), t;
                    }
                    static fromPrivateKey(e) {
                      return d.BASE.multiply(a(e));
                    }
                    static msm(e, t) {
                      return (function (e, t, r, n) {
                        if (
                          !Array.isArray(r) ||
                          !Array.isArray(n) ||
                          n.length !== r.length
                        )
                          throw Error(
                            "arrays of points and scalars must have equal length"
                          );
                        n.forEach((e, r) => {
                          if (!t.isValid(e))
                            throw Error(`wrong scalar at index ${r}`);
                        }),
                          r.forEach((t, r) => {
                            if (!(t instanceof e))
                              throw Error(`wrong point at index ${r}`);
                          });
                        let i = O(BigInt(r.length)),
                          o = i > 12 ? i - 3 : i > 4 ? i - 2 : i ? 2 : 1,
                          s = (1 << o) - 1,
                          a = Array(s + 1).fill(e.ZERO),
                          c = Math.floor((t.BITS - 1) / o) * o,
                          l = e.ZERO;
                        for (let t = c; t >= 0; t -= o) {
                          a.fill(e.ZERO);
                          for (let e = 0; e < n.length; e++) {
                            let i = Number((n[e] >> BigInt(t)) & BigInt(s));
                            a[i] = a[i].add(r[e]);
                          }
                          let i = e.ZERO;
                          for (let t = a.length - 1, r = e.ZERO; t > 0; t--)
                            (r = r.add(a[t])), (i = i.add(r));
                          if (((l = l.add(i)), 0 !== t))
                            for (let e = 0; e < o; e++) l = l.double();
                        }
                        return l;
                      })(d, n, e, t);
                    }
                    _setWindowSize(e) {
                      m.setWindowSize(this, e);
                    }
                    assertValidity() {
                      u(this);
                    }
                    hasEvenY() {
                      let { y: e } = this.toAffine();
                      if (r.isOdd) return !r.isOdd(e);
                      throw Error("Field doesn't support isOdd");
                    }
                    equals(e) {
                      c(e);
                      let { px: t, py: n, pz: i } = this,
                        { px: o, py: s, pz: a } = e,
                        l = r.eql(r.mul(t, a), r.mul(o, i)),
                        u = r.eql(r.mul(n, a), r.mul(s, i));
                      return l && u;
                    }
                    negate() {
                      return new d(this.px, r.neg(this.py), this.pz);
                    }
                    double() {
                      let { a: e, b: n } = t,
                        i = r.mul(n, ed),
                        { px: o, py: s, pz: a } = this,
                        c = r.ZERO,
                        l = r.ZERO,
                        u = r.ZERO,
                        h = r.mul(o, o),
                        f = r.mul(s, s),
                        p = r.mul(a, a),
                        m = r.mul(o, s);
                      return (
                        (m = r.add(m, m)),
                        (u = r.mul(o, a)),
                        (u = r.add(u, u)),
                        (c = r.mul(e, u)),
                        (l = r.mul(i, p)),
                        (l = r.add(c, l)),
                        (c = r.sub(f, l)),
                        (l = r.add(f, l)),
                        (l = r.mul(c, l)),
                        (c = r.mul(m, c)),
                        (u = r.mul(i, u)),
                        (p = r.mul(e, p)),
                        (m = r.sub(h, p)),
                        (m = r.mul(e, m)),
                        (m = r.add(m, u)),
                        (u = r.add(h, h)),
                        (h = r.add(u, h)),
                        (h = r.add(h, p)),
                        (h = r.mul(h, m)),
                        (l = r.add(l, h)),
                        (p = r.mul(s, a)),
                        (p = r.add(p, p)),
                        (h = r.mul(p, m)),
                        (c = r.sub(c, h)),
                        (u = r.mul(p, f)),
                        (u = r.add(u, u)),
                        new d(c, l, (u = r.add(u, u)))
                      );
                    }
                    add(e) {
                      c(e);
                      let { px: n, py: i, pz: o } = this,
                        { px: s, py: a, pz: l } = e,
                        u = r.ZERO,
                        h = r.ZERO,
                        f = r.ZERO,
                        p = t.a,
                        m = r.mul(t.b, ed),
                        g = r.mul(n, s),
                        y = r.mul(i, a),
                        b = r.mul(o, l),
                        w = r.add(n, i),
                        v = r.add(s, a);
                      (w = r.mul(w, v)),
                        (v = r.add(g, y)),
                        (w = r.sub(w, v)),
                        (v = r.add(n, o));
                      let A = r.add(s, l);
                      return (
                        (v = r.mul(v, A)),
                        (A = r.add(g, b)),
                        (v = r.sub(v, A)),
                        (A = r.add(i, o)),
                        (u = r.add(a, l)),
                        (A = r.mul(A, u)),
                        (u = r.add(y, b)),
                        (A = r.sub(A, u)),
                        (f = r.mul(p, v)),
                        (u = r.mul(m, b)),
                        (f = r.add(u, f)),
                        (u = r.sub(y, f)),
                        (f = r.add(y, f)),
                        (h = r.mul(u, f)),
                        (y = r.add(g, g)),
                        (y = r.add(y, g)),
                        (b = r.mul(p, b)),
                        (v = r.mul(m, v)),
                        (y = r.add(y, b)),
                        (b = r.sub(g, b)),
                        (b = r.mul(p, b)),
                        (v = r.add(v, b)),
                        (g = r.mul(y, v)),
                        (h = r.add(h, g)),
                        (g = r.mul(A, v)),
                        (u = r.mul(w, u)),
                        (u = r.sub(u, g)),
                        (g = r.mul(w, y)),
                        (f = r.mul(A, f)),
                        new d(u, h, (f = r.add(f, g)))
                      );
                    }
                    subtract(e) {
                      return this.add(e.negate());
                    }
                    is0() {
                      return this.equals(d.ZERO);
                    }
                    wNAF(e) {
                      return m.wNAFCached(this, e, d.normalizeZ);
                    }
                    multiplyUnsafe(e) {
                      M("scalar", e, el, t.n);
                      let n = d.ZERO;
                      if (e === el) return n;
                      if (e === eu) return this;
                      let { endo: i } = t;
                      if (!i) return m.unsafeLadder(this, e);
                      let {
                          k1neg: o,
                          k1: s,
                          k2neg: a,
                          k2: c,
                        } = i.splitScalar(e),
                        l = n,
                        u = n,
                        h = this;
                      for (; s > el || c > el; )
                        s & eu && (l = l.add(h)),
                          c & eu && (u = u.add(h)),
                          (h = h.double()),
                          (s >>= eu),
                          (c >>= eu);
                      return (
                        o && (l = l.negate()),
                        a && (u = u.negate()),
                        (u = new d(r.mul(u.px, i.beta), u.py, u.pz)),
                        l.add(u)
                      );
                    }
                    multiply(e) {
                      let n, i;
                      let { endo: o, n: s } = t;
                      if ((M("scalar", e, eu, s), o)) {
                        let {
                            k1neg: t,
                            k1: s,
                            k2neg: a,
                            k2: c,
                          } = o.splitScalar(e),
                          { p: l, f: u } = this.wNAF(s),
                          { p: h, f: f } = this.wNAF(c);
                        (l = m.constTimeNegate(t, l)),
                          (h = m.constTimeNegate(a, h)),
                          (h = new d(r.mul(h.px, o.beta), h.py, h.pz)),
                          (n = l.add(h)),
                          (i = u.add(f));
                      } else {
                        let { p: t, f: r } = this.wNAF(e);
                        (n = t), (i = r);
                      }
                      return d.normalizeZ([n, i])[0];
                    }
                    multiplyAndAddUnsafe(e, t, r) {
                      let n = d.BASE,
                        i = (e, t) =>
                          t !== el && t !== eu && e.equals(n)
                            ? e.multiply(t)
                            : e.multiplyUnsafe(t),
                        o = i(this, t).add(i(e, r));
                      return o.is0() ? void 0 : o;
                    }
                    toAffine(e) {
                      return l(this, e);
                    }
                    isTorsionFree() {
                      let { h: e, isTorsionFree: r } = t;
                      if (e === eu) return !0;
                      if (r) return r(d, this);
                      throw Error(
                        "isTorsionFree() has not been declared for the elliptic curve"
                      );
                    }
                    clearCofactor() {
                      let { h: e, clearCofactor: r } = t;
                      return e === eu
                        ? this
                        : r
                        ? r(d, this)
                        : this.multiplyUnsafe(t.h);
                    }
                    toRawBytes(e = !0) {
                      return (
                        p("isCompressed", e),
                        this.assertValidity(),
                        i(d, this, e)
                      );
                    }
                    toHex(e = !0) {
                      return p("isCompressed", e), g(this.toRawBytes(e));
                    }
                  }
                  (d.BASE = new d(t.Gx, t.Gy, r.ONE)),
                    (d.ZERO = new d(r.ZERO, r.ONE, r.ZERO));
                  let f = t.nBitLength,
                    m = (function (e, t) {
                      let r = (e, t) => {
                          let r = t.negate();
                          return e ? r : t;
                        },
                        n = (e) => {
                          if (!Number.isSafeInteger(e) || e <= 0 || e > t)
                            throw Error(
                              `Wrong window size=${e}, should be [1..${t}]`
                            );
                        },
                        i = (e) => (
                          n(e),
                          {
                            windows: Math.ceil(t / e) + 1,
                            windowSize: 2 ** (e - 1),
                          }
                        );
                      return {
                        constTimeNegate: r,
                        unsafeLadder(t, r) {
                          let n = e.ZERO,
                            i = t;
                          for (; r > ee; )
                            r & et && (n = n.add(i)),
                              (i = i.double()),
                              (r >>= et);
                          return n;
                        },
                        precomputeWindow(e, t) {
                          let { windows: r, windowSize: n } = i(t),
                            o = [],
                            s = e,
                            a = s;
                          for (let e = 0; e < r; e++) {
                            (a = s), o.push(a);
                            for (let e = 1; e < n; e++)
                              (a = a.add(s)), o.push(a);
                            s = a.double();
                          }
                          return o;
                        },
                        wNAF(t, n, o) {
                          let { windows: s, windowSize: a } = i(t),
                            c = e.ZERO,
                            l = e.BASE,
                            u = BigInt(2 ** t - 1),
                            d = 2 ** t,
                            h = BigInt(t);
                          for (let e = 0; e < s; e++) {
                            let t = e * a,
                              i = Number(o & u);
                            (o >>= h), i > a && ((i -= d), (o += et));
                            let s = t + Math.abs(i) - 1,
                              f = e % 2 != 0,
                              p = i < 0;
                            0 === i
                              ? (l = l.add(r(f, n[t])))
                              : (c = c.add(r(p, n[s])));
                          }
                          return { p: c, f: l };
                        },
                        wNAFCached(e, t, r) {
                          let n = en.get(e) || 1,
                            i = er.get(e);
                          return (
                            i ||
                              ((i = this.precomputeWindow(e, n)),
                              1 !== n && er.set(e, r(i))),
                            this.wNAF(n, i, t)
                          );
                        },
                        setWindowSize(e, t) {
                          n(t), en.set(e, t), er.delete(e);
                        },
                      };
                    })(d, t.endo ? Math.ceil(f / 2) : f);
                  return {
                    CURVE: t,
                    ProjectivePoint: d,
                    normPrivateKeyToScalar: a,
                    weierstrassEquation: s,
                    isWithinCurveOrder: function (e) {
                      return S(e, eu, t.n);
                    },
                  };
                })({
                  ...t,
                  toBytes(e, t, n) {
                    let i = t.toAffine(),
                      o = r.toBytes(i.x),
                      s = P;
                    return (p("isCompressed", n), n)
                      ? s(Uint8Array.from([t.hasEvenY() ? 2 : 3]), o)
                      : s(Uint8Array.from([4]), o, r.toBytes(i.y));
                  },
                  fromBytes(e) {
                    let t = e.length,
                      n = e[0],
                      s = e.subarray(1);
                    if (t === i && (2 === n || 3 === n)) {
                      let e;
                      let t = x(s);
                      if (!S(t, eu, r.ORDER))
                        throw Error("Point is not on curve");
                      let i = l(t);
                      try {
                        e = r.sqrt(i);
                      } catch (e) {
                        throw Error(
                          "Point is not on curve" +
                            (e instanceof Error ? ": " + e.message : "")
                        );
                      }
                      return (
                        ((1 & n) == 1) != ((e & eu) === eu) && (e = r.neg(e)),
                        { x: t, y: e }
                      );
                    }
                    if (t === o && 4 === n)
                      return {
                        x: r.fromBytes(s.subarray(0, r.BYTES)),
                        y: r.fromBytes(s.subarray(r.BYTES, 2 * r.BYTES)),
                      };
                    throw Error(
                      `Point of length ${t} was invalid. Expected ${i} compressed bytes or ${o} uncompressed bytes`
                    );
                  },
                }),
                d = (e) => g(E(e, t.nByteLength)),
                f = (e, t, r) => x(e.slice(t, r));
              class m {
                constructor(e, t, r) {
                  (this.r = e),
                    (this.s = t),
                    (this.recovery = r),
                    this.assertValidity();
                }
                static fromCompact(e) {
                  let r = t.nByteLength;
                  return new m(
                    f((e = B("compactSignature", e, 2 * r)), 0, r),
                    f(e, r, 2 * r)
                  );
                }
                static fromDER(e) {
                  let { r: t, s: r } = ec.toSig(B("DER", e));
                  return new m(t, r);
                }
                assertValidity() {
                  M("r", this.r, eu, n), M("s", this.s, eu, n);
                }
                addRecoveryBit(e) {
                  return new m(this.r, this.s, e);
                }
                recoverPublicKey(e) {
                  let { r: i, s: o, recovery: c } = this,
                    l = w(B("msgHash", e));
                  if (null == c || ![0, 1, 2, 3].includes(c))
                    throw Error("recovery id invalid");
                  let u = 2 === c || 3 === c ? i + t.n : i;
                  if (u >= r.ORDER) throw Error("recovery id 2 or 3 invalid");
                  let h = (1 & c) == 0 ? "02" : "03",
                    f = a.fromHex(h + d(u)),
                    p = $(u, n),
                    m = s(-l * p),
                    g = s(o * p),
                    y = a.BASE.multiplyAndAddUnsafe(f, m, g);
                  if (!y) throw Error("point at infinify");
                  return y.assertValidity(), y;
                }
                hasHighS() {
                  return this.s > n >> eu;
                }
                normalizeS() {
                  return this.hasHighS()
                    ? new m(this.r, s(-this.s), this.recovery)
                    : this;
                }
                toDERRawBytes() {
                  return A(this.toDERHex());
                }
                toDERHex() {
                  return ec.hexFromSig({ r: this.r, s: this.s });
                }
                toCompactRawBytes() {
                  return A(this.toCompactHex());
                }
                toCompactHex() {
                  return d(this.r) + d(this.s);
                }
              }
              function y(e) {
                let t = h(e),
                  r = "string" == typeof e,
                  n = (t || r) && e.length;
                return t
                  ? n === i || n === o
                  : r
                  ? n === 2 * i || n === 2 * o
                  : e instanceof a;
              }
              let b =
                  t.bits2int ||
                  function (e) {
                    let r = x(e),
                      n = 8 * e.length - t.nBitLength;
                    return n > 0 ? r >> BigInt(n) : r;
                  },
                w =
                  t.bits2int_modN ||
                  function (e) {
                    return s(b(e));
                  },
                v = N(t.nBitLength);
              function k(e) {
                return (
                  M(`num < 2^${t.nBitLength}`, e, el, v), E(e, t.nByteLength)
                );
              }
              let R = { lowS: t.lowS, prehash: !1 },
                T = { lowS: t.lowS, prehash: !1 };
              return (
                a.BASE._setWindowSize(8),
                {
                  CURVE: t,
                  getPublicKey: function (e, t = !0) {
                    return a.fromPrivateKey(e).toRawBytes(t);
                  },
                  getSharedSecret: function (e, t, r = !0) {
                    if (y(e)) throw Error("first arg must be private key");
                    if (!y(t)) throw Error("second arg must be public key");
                    return a.fromHex(t).multiply(c(e)).toRawBytes(r);
                  },
                  sign: function (e, i, o = R) {
                    let { seed: l, k2sig: d } = (function (e, i, o = R) {
                      if (["recovered", "canonical"].some((e) => e in o))
                        throw Error("sign() legacy options not supported");
                      let { hash: l, randomBytes: d } = t,
                        { lowS: h, prehash: f, extraEntropy: p } = o;
                      null == h && (h = !0),
                        (e = B("msgHash", e)),
                        eo(o),
                        f && (e = B("prehashed msgHash", l(e)));
                      let g = w(e),
                        y = c(i),
                        v = [k(y), k(g)];
                      if (null != p && !1 !== p) {
                        let e = !0 === p ? d(r.BYTES) : p;
                        v.push(B("extraEntropy", e));
                      }
                      return {
                        seed: P(...v),
                        k2sig: function (e) {
                          let t = b(e);
                          if (!u(t)) return;
                          let r = $(t, n),
                            i = a.BASE.multiply(t).toAffine(),
                            o = s(i.x);
                          if (o === el) return;
                          let c = s(r * s(g + o * y));
                          if (c === el) return;
                          let l = (i.x === o ? 0 : 2) | Number(i.y & eu),
                            d = c;
                          if (h && c > n >> eu)
                            (d = c > n >> eu ? s(-c) : c), (l ^= 1);
                          return new m(o, d, l);
                        },
                      };
                    })(e, i, o);
                    return F(t.hash.outputLen, t.nByteLength, t.hmac)(l, d);
                  },
                  verify: function (e, r, i, o = T) {
                    let c, l;
                    if (
                      ((r = B("msgHash", r)),
                      (i = B("publicKey", i)),
                      "strict" in o)
                    )
                      throw Error("options.strict was renamed to lowS");
                    eo(o);
                    let { lowS: u, prehash: d } = o;
                    try {
                      if ("string" == typeof e || h(e))
                        try {
                          l = m.fromDER(e);
                        } catch (t) {
                          if (!(t instanceof ec.Err)) throw t;
                          l = m.fromCompact(e);
                        }
                      else if (
                        "object" == typeof e &&
                        "bigint" == typeof e.r &&
                        "bigint" == typeof e.s
                      ) {
                        let { r: t, s: r } = e;
                        l = new m(t, r);
                      } else throw Error("PARSE");
                      c = a.fromHex(i);
                    } catch (e) {
                      if ("PARSE" === e.message)
                        throw Error(
                          "signature must be Signature instance, Uint8Array or hex string"
                        );
                      return !1;
                    }
                    if (u && l.hasHighS()) return !1;
                    d && (r = t.hash(r));
                    let { r: f, s: p } = l,
                      g = w(r),
                      y = $(p, n),
                      b = s(g * y),
                      v = s(f * y),
                      A = a.BASE.multiplyAndAddUnsafe(c, b, v)?.toAffine();
                    return !!A && s(A.x) === f;
                  },
                  ProjectivePoint: a,
                  Signature: m,
                  utils: {
                    isValidPrivateKey(e) {
                      try {
                        return c(e), !0;
                      } catch (e) {
                        return !1;
                      }
                    },
                    normPrivateKeyToScalar: c,
                    randomPrivateKey: () => {
                      let e = X(t.n);
                      return (function (e, t, r = !1) {
                        let n = e.length,
                          i = Y(t),
                          o = X(t);
                        if (n < 16 || n < o || n > 1024)
                          throw Error(
                            `expected ${o}-1024 bytes of input, got ${n}`
                          );
                        let s = K(r ? x(e) : C(e), t - q) + q;
                        return r ? I(s, i) : E(s, i);
                      })(t.randomBytes(e), t.n);
                    },
                    precompute: (e = 8, t = a.BASE) => (
                      t._setWindowSize(e), t.multiply(BigInt(3)), t
                    ),
                  },
                }
              );
            })({
              ...e,
              hash: t,
              hmac: (e, ...r) => c(t, e, (0, s.Id)(...r)),
              randomBytes: s.po,
            });
          return Object.freeze({ ...r(t), create: r });
        })(
          {
            a: BigInt(0),
            b: BigInt(7),
            Fp: ey,
            n: ef,
            Gx: BigInt(
              "55066263022277343669578718895168534326250603453777594175500187360389116729240"
            ),
            Gy: BigInt(
              "32670510020758816978083085130507043184471273380659243275938904335757337482424"
            ),
            h: BigInt(1),
            lowS: !0,
            endo: {
              beta: BigInt(
                "0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"
              ),
              splitScalar: (e) => {
                let t = BigInt("0x3086d221a7d46bcde86c90e49284eb15"),
                  r = -ep * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"),
                  n = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),
                  i = BigInt("0x100000000000000000000000000000000"),
                  o = eg(t * e, ef),
                  s = eg(-r * e, ef),
                  a = K(e - o * t - s * n, ef),
                  c = K(-o * r - s * t, ef),
                  l = a > i,
                  u = c > i;
                if ((l && (a = ef - a), u && (c = ef - c), a > i || c > i))
                  throw Error("splitScalar: Endomorphism failed, k=" + e);
                return { k1neg: l, k1: a, k2neg: u, k2: c };
              },
            },
          },
          i.sc
        );
      BigInt(0), eb.ProjectivePoint;
    },
    50048: (e, t, r) => {
      "use strict";
      function n(e) {
        if (!Number.isSafeInteger(e) || e < 0)
          throw Error(`positive integer expected, not ${e}`);
      }
      function i(e, ...t) {
        if (
          !(
            e instanceof Uint8Array ||
            (null != e &&
              "object" == typeof e &&
              "Uint8Array" === e.constructor.name)
          )
        )
          throw Error("Uint8Array expected");
        if (t.length > 0 && !t.includes(e.length))
          throw Error(
            `Uint8Array expected of length ${t}, not of length=${e.length}`
          );
      }
      function o(e) {
        if ("function" != typeof e || "function" != typeof e.create)
          throw Error("Hash should be wrapped by utils.wrapConstructor");
        n(e.outputLen), n(e.blockLen);
      }
      function s(e, t = !0) {
        if (e.destroyed) throw Error("Hash instance has been destroyed");
        if (t && e.finished)
          throw Error("Hash#digest() has already been called");
      }
      function a(e, t) {
        i(e);
        let r = t.outputLen;
        if (e.length < r)
          throw Error(
            `digestInto() expects output buffer of length at least ${r}`
          );
      }
      r.d(t, {
        CG: () => a,
        ai: () => n,
        ee: () => i,
        t2: () => s,
        tW: () => o,
      });
    },
    40762: (e, t, r) => {
      "use strict";
      r.d(t, { sc: () => h });
      var n = r(50048),
        i = r(22868);
      let o = (e, t, r) => (e & t) ^ (~e & r),
        s = (e, t, r) => (e & t) ^ (e & r) ^ (t & r);
      class a extends i.Vw {
        constructor(e, t, r, n) {
          super(),
            (this.blockLen = e),
            (this.outputLen = t),
            (this.padOffset = r),
            (this.isLE = n),
            (this.finished = !1),
            (this.length = 0),
            (this.pos = 0),
            (this.destroyed = !1),
            (this.buffer = new Uint8Array(e)),
            (this.view = (0, i.O8)(this.buffer));
        }
        update(e) {
          (0, n.t2)(this);
          let { view: t, buffer: r, blockLen: o } = this,
            s = (e = (0, i.ZJ)(e)).length;
          for (let n = 0; n < s; ) {
            let a = Math.min(o - this.pos, s - n);
            if (a === o) {
              let t = (0, i.O8)(e);
              for (; o <= s - n; n += o) this.process(t, n);
              continue;
            }
            r.set(e.subarray(n, n + a), this.pos),
              (this.pos += a),
              (n += a),
              this.pos === o && (this.process(t, 0), (this.pos = 0));
          }
          return (this.length += e.length), this.roundClean(), this;
        }
        digestInto(e) {
          (0, n.t2)(this), (0, n.CG)(e, this), (this.finished = !0);
          let { buffer: t, view: r, blockLen: o, isLE: s } = this,
            { pos: a } = this;
          (t[a++] = 128),
            this.buffer.subarray(a).fill(0),
            this.padOffset > o - a && (this.process(r, 0), (a = 0));
          for (let e = a; e < o; e++) t[e] = 0;
          !(function (e, t, r, n) {
            if ("function" == typeof e.setBigUint64)
              return e.setBigUint64(t, r, n);
            let i = BigInt(32),
              o = BigInt(0xffffffff),
              s = Number((r >> i) & o),
              a = Number(r & o),
              c = n ? 4 : 0,
              l = n ? 0 : 4;
            e.setUint32(t + c, s, n), e.setUint32(t + l, a, n);
          })(r, o - 8, BigInt(8 * this.length), s),
            this.process(r, 0);
          let c = (0, i.O8)(e),
            l = this.outputLen;
          if (l % 4) throw Error("_sha2: outputLen should be aligned to 32bit");
          let u = l / 4,
            d = this.get();
          if (u > d.length) throw Error("_sha2: outputLen bigger than state");
          for (let e = 0; e < u; e++) c.setUint32(4 * e, d[e], s);
        }
        digest() {
          let { buffer: e, outputLen: t } = this;
          this.digestInto(e);
          let r = e.slice(0, t);
          return this.destroy(), r;
        }
        _cloneInto(e) {
          e || (e = new this.constructor()), e.set(...this.get());
          let {
            blockLen: t,
            buffer: r,
            length: n,
            finished: i,
            destroyed: o,
            pos: s,
          } = this;
          return (
            (e.length = n),
            (e.pos = s),
            (e.finished = i),
            (e.destroyed = o),
            n % t && e.buffer.set(r),
            e
          );
        }
      }
      let c = new Uint32Array([
          0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b,
          0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01,
          0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7,
          0xc19bf174, 0xe49b69c1, 0xefbe4786, 0xfc19dc6, 0x240ca1cc, 0x2de92c6f,
          0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d,
          0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x6ca6351, 0x14292967,
          0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354,
          0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
          0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585,
          0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5,
          0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee,
          0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb,
          0xbef9a3f7, 0xc67178f2,
        ]),
        l = new Uint32Array([
          0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f,
          0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
        ]),
        u = new Uint32Array(64);
      class d extends a {
        constructor() {
          super(64, 32, 8, !1),
            (this.A = 0 | l[0]),
            (this.B = 0 | l[1]),
            (this.C = 0 | l[2]),
            (this.D = 0 | l[3]),
            (this.E = 0 | l[4]),
            (this.F = 0 | l[5]),
            (this.G = 0 | l[6]),
            (this.H = 0 | l[7]);
        }
        get() {
          let { A: e, B: t, C: r, D: n, E: i, F: o, G: s, H: a } = this;
          return [e, t, r, n, i, o, s, a];
        }
        set(e, t, r, n, i, o, s, a) {
          (this.A = 0 | e),
            (this.B = 0 | t),
            (this.C = 0 | r),
            (this.D = 0 | n),
            (this.E = 0 | i),
            (this.F = 0 | o),
            (this.G = 0 | s),
            (this.H = 0 | a);
        }
        process(e, t) {
          for (let r = 0; r < 16; r++, t += 4) u[r] = e.getUint32(t, !1);
          for (let e = 16; e < 64; e++) {
            let t = u[e - 15],
              r = u[e - 2],
              n = (0, i.Ow)(t, 7) ^ (0, i.Ow)(t, 18) ^ (t >>> 3),
              o = (0, i.Ow)(r, 17) ^ (0, i.Ow)(r, 19) ^ (r >>> 10);
            u[e] = (o + u[e - 7] + n + u[e - 16]) | 0;
          }
          let { A: r, B: n, C: a, D: l, E: d, F: h, G: f, H: p } = this;
          for (let e = 0; e < 64; e++) {
            let t =
                (p +
                  ((0, i.Ow)(d, 6) ^ (0, i.Ow)(d, 11) ^ (0, i.Ow)(d, 25)) +
                  o(d, h, f) +
                  c[e] +
                  u[e]) |
                0,
              m =
                (((0, i.Ow)(r, 2) ^ (0, i.Ow)(r, 13) ^ (0, i.Ow)(r, 22)) +
                  s(r, n, a)) |
                0;
            (p = f),
              (f = h),
              (h = d),
              (d = (l + t) | 0),
              (l = a),
              (a = n),
              (n = r),
              (r = (t + m) | 0);
          }
          (r = (r + this.A) | 0),
            (n = (n + this.B) | 0),
            (a = (a + this.C) | 0),
            (l = (l + this.D) | 0),
            (d = (d + this.E) | 0),
            (h = (h + this.F) | 0),
            (f = (f + this.G) | 0),
            (p = (p + this.H) | 0),
            this.set(r, n, a, l, d, h, f, p);
        }
        roundClean() {
          u.fill(0);
        }
        destroy() {
          this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
        }
      }
      let h = (0, i.ld)(() => new d());
    },
    22868: (e, t, r) => {
      "use strict";
      r.d(t, {
        Vw: () => f,
        Fc: () => u,
        Id: () => h,
        O8: () => s,
        qv: () => c,
        po: () => m,
        Ow: () => a,
        ZJ: () => d,
        DH: () => o,
        ld: () => p,
      });
      let n =
        "object" == typeof globalThis && "crypto" in globalThis
          ? globalThis.crypto
          : void 0;
      var i = r(50048);
      let o = (e) =>
          new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4)),
        s = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength),
        a = (e, t) => (e << (32 - t)) | (e >>> t),
        c = 68 === new Uint8Array(new Uint32Array([0x11223344]).buffer)[0],
        l = (e) =>
          ((e << 24) & 0xff000000) |
          ((e << 8) & 0xff0000) |
          ((e >>> 8) & 65280) |
          ((e >>> 24) & 255);
      function u(e) {
        for (let t = 0; t < e.length; t++) e[t] = l(e[t]);
      }
      function d(e) {
        return (
          "string" == typeof e &&
            (e = (function (e) {
              if ("string" != typeof e)
                throw Error(`utf8ToBytes expected string, got ${typeof e}`);
              return new Uint8Array(new TextEncoder().encode(e));
            })(e)),
          (0, i.ee)(e),
          e
        );
      }
      function h(...e) {
        let t = 0;
        for (let r = 0; r < e.length; r++) {
          let n = e[r];
          (0, i.ee)(n), (t += n.length);
        }
        let r = new Uint8Array(t);
        for (let t = 0, n = 0; t < e.length; t++) {
          let i = e[t];
          r.set(i, n), (n += i.length);
        }
        return r;
      }
      class f {
        clone() {
          return this._cloneInto();
        }
      }
      function p(e) {
        let t = (t) => e().update(d(t)).digest(),
          r = e();
        return (
          (t.outputLen = r.outputLen),
          (t.blockLen = r.blockLen),
          (t.create = () => e()),
          t
        );
      }
      function m(e = 32) {
        if (n && "function" == typeof n.getRandomValues)
          return n.getRandomValues(new Uint8Array(e));
        if (n && "function" == typeof n.randomBytes) return n.randomBytes(e);
        throw Error("crypto.getRandomValues must be defined");
      }
    },
    24185: (e, t, r) => {
      "use strict";
      r.d(t, { R: () => a, x: () => c });
      var n = r(12115);
      let i = !1;
      async function o(e, t = {}) {
        let r;
        if (i) return [];
        (i = !0),
          e.setState((e) => ({
            ...e,
            status: e.current ? "reconnecting" : "connecting",
          }));
        let n = [];
        if (t.connectors?.length)
          for (let r of t.connectors) {
            let t;
            (t = "function" == typeof r ? e._internal.connectors.setup(r) : r),
              n.push(t);
          }
        else n.push(...e.connectors);
        try {
          r = await e.storage?.getItem("recentConnectorId");
        } catch {}
        let s = {};
        for (let [, t] of e.state.connections) s[t.connector.id] = 1;
        r && (s[r] = 0);
        let a =
            Object.keys(s).length > 0
              ? [...n].sort((e, t) => (s[e.id] ?? 10) - (s[t.id] ?? 10))
              : n,
          c = !1,
          l = [],
          u = [];
        for (let t of a) {
          let r = await t.getProvider().catch(() => void 0);
          if (!r || u.some((e) => e === r) || !(await t.isAuthorized()))
            continue;
          let n = await t.connect({ isReconnecting: !0 }).catch(() => null);
          n &&
            (t.emitter.off("connect", e._internal.events.connect),
            t.emitter.on("change", e._internal.events.change),
            t.emitter.on("disconnect", e._internal.events.disconnect),
            e.setState((e) => {
              let r = new Map(c ? e.connections : new Map()).set(t.uid, {
                accounts: n.accounts,
                chainId: n.chainId,
                connector: t,
              });
              return { ...e, current: c ? e.current : t.uid, connections: r };
            }),
            l.push({ accounts: n.accounts, chainId: n.chainId, connector: t }),
            u.push(r),
            (c = !0));
        }
        return (
          ("reconnecting" === e.state.status ||
            "connecting" === e.state.status) &&
            (c
              ? e.setState((e) => ({ ...e, status: "connected" }))
              : e.setState((e) => ({
                  ...e,
                  connections: new Map(),
                  current: null,
                  status: "disconnected",
                }))),
          (i = !1),
          l
        );
      }
      function s(e) {
        let {
            children: t,
            config: r,
            initialState: i,
            reconnectOnMount: s = !0,
          } = e,
          { onMount: a } = (function (e, t) {
            let { initialState: r, reconnectOnMount: n } = t;
            return (
              r &&
                !e._internal.store.persist.hasHydrated() &&
                e.setState({
                  ...r,
                  chainId: e.chains.some((e) => e.id === r.chainId)
                    ? r.chainId
                    : e.chains[0].id,
                  connections: n ? r.connections : new Map(),
                  status: n ? "reconnecting" : "disconnected",
                }),
              {
                async onMount() {
                  e._internal.ssr &&
                    (await e._internal.store.persist.rehydrate(),
                    e._internal.mipd &&
                      e._internal.connectors.setState((t) => {
                        let r = new Set();
                        for (let e of t ?? [])
                          if (e.rdns)
                            for (let t of Array.isArray(e.rdns)
                              ? e.rdns
                              : [e.rdns])
                              r.add(t);
                        let n = [];
                        for (let t of e._internal.mipd?.getProviders() ?? []) {
                          if (r.has(t.info.rdns)) continue;
                          let i =
                              e._internal.connectors.providerDetailToConnector(
                                t
                              ),
                            o = e._internal.connectors.setup(i);
                          n.push(o);
                        }
                        return [...t, ...n];
                      })),
                    n
                      ? o(e)
                      : e.storage &&
                        e.setState((e) => ({ ...e, connections: new Map() }));
                },
              }
            );
          })(r, { initialState: i, reconnectOnMount: s });
        r._internal.ssr || a();
        let c = (0, n.useRef)(!0);
        return (
          (0, n.useEffect)(() => {
            if (c.current && r._internal.ssr)
              return (
                a(),
                () => {
                  c.current = !1;
                }
              );
          }, []),
          t
        );
      }
      let a = (0, n.createContext)(void 0);
      function c(e) {
        let { children: t, config: r } = e;
        return (0, n.createElement)(
          s,
          e,
          (0, n.createElement)(a.Provider, { value: r }, t)
        );
      }
    },
    35965: (e, t, r) => {
      "use strict";
      r.d(t, { F: () => u });
      var n = r(12443),
        i = r(23454),
        o = r(57342),
        s = r(36919),
        a = r(12115),
        c = r(83961);
      let l = (e) => "object" == typeof e && !Array.isArray(e);
      function u() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = (0, o.U)(e);
        return (function (e, t) {
          let r =
              arguments.length > 2 && void 0 !== arguments[2]
                ? arguments[2]
                : t,
            n =
              arguments.length > 3 && void 0 !== arguments[3]
                ? arguments[3]
                : s.b,
            i = (0, a.useRef)([]),
            o = (0, c.useSyncExternalStoreWithSelector)(
              e,
              t,
              r,
              (e) => e,
              (e, t) => {
                if (l(e) && l(t) && i.current.length) {
                  for (let r of i.current) if (!n(e[r], t[r])) return !1;
                  return !0;
                }
                return n(e, t);
              }
            );
          return (0, a.useMemo)(() => {
            if (l(o)) {
              let e = { ...o },
                t = {};
              for (let [r, n] of Object.entries(e))
                t = {
                  ...t,
                  [r]: {
                    configurable: !1,
                    enumerable: !0,
                    get: () => (i.current.includes(r) || i.current.push(r), n),
                  },
                };
              return Object.defineProperties(e, t), e;
            }
            return o;
          }, [o]);
        })(
          (e) => (0, n.F)(t, { onChange: e }),
          () => (0, i.s)(t)
        );
      }
    },
    38759: (e, t, r) => {
      "use strict";
      r.d(t, { U: () => s });
      var n = r(12443),
        i = r(12115),
        o = r(57342);
      function s() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { onConnect: t, onDisconnect: r } = e,
          s = (0, o.U)(e);
        (0, i.useEffect)(
          () =>
            (0, n.F)(s, {
              onChange(e, n) {
                if (
                  ("reconnecting" === n.status ||
                    ("connecting" === n.status && void 0 === n.address)) &&
                  "connected" === e.status
                ) {
                  let {
                      address: r,
                      addresses: i,
                      chain: o,
                      chainId: s,
                      connector: a,
                    } = e,
                    c = "reconnecting" === n.status || void 0 === n.status;
                  t?.({
                    address: r,
                    addresses: i,
                    chain: o,
                    chainId: s,
                    connector: a,
                    isReconnected: c,
                  });
                } else
                  "connected" === n.status &&
                    "disconnected" === e.status &&
                    r?.();
              },
            }),
          [s, t, r]
        );
      }
    },
    92089: (e, t, r) => {
      "use strict";
      r.d(t, { A: () => A });
      var n = r(45732),
        i = r(67368),
        o = r(89888),
        s = r(53765),
        a = r(43247),
        c = r(57317);
      function l(e) {
        return "number" == typeof e ? e : "wei" === e ? 0 : Math.abs(c.pj[e]);
      }
      var u = r(88085),
        d = r(49838);
      async function h(e, t) {
        let { allowFailure: r = !0, chainId: n, contracts: i, ...o } = t,
          s = e.getClient({ chainId: n });
        return (0, a.T)(
          s,
          d.C,
          "multicall"
        )({ allowFailure: r, contracts: i, ...o });
      }
      var f = r(41047);
      async function p(e, t) {
        let { allowFailure: r = !0, blockNumber: n, blockTag: i, ...o } = t,
          s = t.contracts;
        try {
          let t = {};
          for (let [r, n] of s.entries()) {
            let i = n.chainId ?? e.state.chainId;
            t[i] || (t[i] = []), t[i]?.push({ contract: n, index: r });
          }
          let a = (
              await Promise.all(
                Object.entries(t).map(([t, s]) =>
                  h(e, {
                    ...o,
                    allowFailure: r,
                    blockNumber: n,
                    blockTag: i,
                    chainId: Number.parseInt(t),
                    contracts: s.map(({ contract: e }) => e),
                  })
                )
              )
            ).flat(),
            c = Object.values(t).flatMap((e) => e.map(({ index: e }) => e));
          return a.reduce((e, t, r) => (e && (e[c[r]] = t), e), []);
        } catch (o) {
          if (o instanceof u.bG) throw o;
          let t = () =>
            s.map((t) => (0, f.J)(e, { ...t, blockNumber: n, blockTag: i }));
          if (r)
            return (await Promise.allSettled(t())).map((e) =>
              "fulfilled" === e.status
                ? { result: e.value, status: "success" }
                : { error: e.reason, result: void 0, status: "failure" }
            );
          return await Promise.all(t());
        }
      }
      async function m(e, t) {
        let {
          address: r,
          blockNumber: c,
          blockTag: u,
          chainId: d,
          token: h,
          unit: f = "ether",
        } = t;
        if (h)
          try {
            return await g(e, {
              balanceAddress: r,
              chainId: d,
              symbolType: "string",
              tokenAddress: h,
            });
          } catch (t) {
            if ("ContractFunctionExecutionError" === t.name) {
              let t = await g(e, {
                  balanceAddress: r,
                  chainId: d,
                  symbolType: "bytes32",
                  tokenAddress: h,
                }),
                o = (0, n.IQ)((0, i.B)(t.symbol, { dir: "right" }));
              return { ...t, symbol: o };
            }
            throw t;
          }
        let p = e.getClient({ chainId: d }),
          m = (0, a.T)(p, s.r, "getBalance"),
          y = await m(
            c ? { address: r, blockNumber: c } : { address: r, blockTag: u }
          ),
          b = e.chains.find((e) => e.id === d) ?? p.chain;
        return {
          decimals: b.nativeCurrency.decimals,
          formatted: (0, o.J)(y, l(f)),
          symbol: b.nativeCurrency.symbol,
          value: y,
        };
      }
      async function g(e, t) {
        let {
            balanceAddress: r,
            chainId: n,
            symbolType: i,
            tokenAddress: s,
            unit: a,
          } = t,
          c = {
            abi: [
              {
                type: "function",
                name: "balanceOf",
                stateMutability: "view",
                inputs: [{ type: "address" }],
                outputs: [{ type: "uint256" }],
              },
              {
                type: "function",
                name: "decimals",
                stateMutability: "view",
                inputs: [],
                outputs: [{ type: "uint8" }],
              },
              {
                type: "function",
                name: "symbol",
                stateMutability: "view",
                inputs: [],
                outputs: [{ type: i }],
              },
            ],
            address: s,
          },
          [u, d, h] = await p(e, {
            allowFailure: !1,
            contracts: [
              { ...c, functionName: "balanceOf", args: [r], chainId: n },
              { ...c, functionName: "decimals", chainId: n },
              { ...c, functionName: "symbol", chainId: n },
            ],
          }),
          f = (0, o.J)(u ?? "0", l(a ?? d));
        return { decimals: d, formatted: f, symbol: h, value: u };
      }
      var y = r(23905),
        b = r(97489),
        w = r(48517),
        v = r(57342);
      function A() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { address: t, query: r = {} } = e,
          n = (0, v.U)(e),
          i = (0, w.i)({ config: n }),
          o = (function (e, t = {}) {
            return {
              async queryFn({ queryKey: t }) {
                let { address: r, scopeKey: n, ...i } = t[1];
                if (!r) throw Error("address is required");
                return (await m(e, { ...i, address: r })) ?? null;
              },
              queryKey: (function (e = {}) {
                return ["balance", (0, y.xO)(e)];
              })(t),
            };
          })(n, { ...e, chainId: e.chainId ?? i }),
          s = !!(t && (r.enabled ?? !0));
        return (0, b.IT)({ ...r, ...o, enabled: s });
      }
    },
    48517: (e, t, r) => {
      "use strict";
      function n(e) {
        return e.state.chainId;
      }
      r.d(t, { i: () => s });
      var i = r(12115),
        o = r(57342);
      function s() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = (0, o.U)(e);
        return (0, i.useSyncExternalStore)(
          (e) =>
            (function (e, t) {
              let { onChange: r } = t;
              return e.subscribe((e) => e.chainId, r);
            })(t, { onChange: e }),
          () => n(t),
          () => n(t)
        );
      }
    },
    57342: (e, t, r) => {
      "use strict";
      r.d(t, { U: () => l });
      var n = r(12115),
        i = r(24185),
        o = r(36674);
      let s = () => "wagmi@2.12.33";
      class a extends o.C {
        constructor() {
          super(...arguments),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "WagmiError",
            });
        }
        get docsBaseUrl() {
          return "https://wagmi.sh/react";
        }
        get version() {
          return s();
        }
      }
      class c extends a {
        constructor() {
          super("`useConfig` must be used within `WagmiProvider`.", {
            docsPath: "/api/WagmiProvider",
          }),
            Object.defineProperty(this, "name", {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: "WagmiProviderNotFoundError",
            });
        }
      }
      function l() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = e.config ?? (0, n.useContext)(i.R);
        if (!t) throw new c();
        return t;
      }
    },
    7441: (e, t, r) => {
      "use strict";
      r.d(t, { e: () => d });
      var n = r(25848),
        i = r(22537);
      async function o(e, t) {
        let r;
        if (
          (r =
            "function" == typeof t.connector
              ? e._internal.connectors.setup(t.connector)
              : t.connector).uid === e.state.current
        )
          throw new i.nM();
        try {
          e.setState((e) => ({ ...e, status: "connecting" })),
            r.emitter.emit("message", { type: "connecting" });
          let n = await r.connect({ chainId: t.chainId }),
            i = n.accounts;
          return (
            r.emitter.off("connect", e._internal.events.connect),
            r.emitter.on("change", e._internal.events.change),
            r.emitter.on("disconnect", e._internal.events.disconnect),
            await e.storage?.setItem("recentConnectorId", r.id),
            e.setState((e) => ({
              ...e,
              connections: new Map(e.connections).set(r.uid, {
                accounts: i,
                chainId: n.chainId,
                connector: r,
              }),
              current: r.uid,
              status: "connected",
            })),
            { accounts: i, chainId: n.chainId }
          );
        } catch (t) {
          throw (
            (e.setState((e) => ({
              ...e,
              status: e.current ? "connected" : "disconnected",
            })),
            t)
          );
        }
      }
      var s = r(12115),
        a = r(57342),
        c = r(36919);
      let l = [];
      function u(e) {
        let t = e.connectors;
        return (0, c.b)(l, t) ? l : ((l = t), t);
      }
      function d() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { mutation: t } = e,
          r = (0, a.U)(e),
          {
            mutate: i,
            mutateAsync: c,
            ...l
          } = (0, n.n)({
            ...t,
            mutationFn: (e) => o(r, e),
            mutationKey: ["connect"],
          });
        return (
          (0, s.useEffect)(
            () =>
              r.subscribe(
                (e) => {
                  let { status: t } = e;
                  return t;
                },
                (e, t) => {
                  "connected" === t && "disconnected" === e && l.reset();
                }
              ),
            [r, l.reset]
          ),
          {
            ...l,
            connect: i,
            connectAsync: c,
            connectors: (function () {
              let e =
                  arguments.length > 0 && void 0 !== arguments[0]
                    ? arguments[0]
                    : {},
                t = (0, a.U)(e);
              return (0, s.useSyncExternalStore)(
                (e) =>
                  (function (e, t) {
                    let { onChange: r } = t;
                    return e._internal.connectors.subscribe((e, t) => {
                      r(Object.values(e), t);
                    });
                  })(t, { onChange: e }),
                () => u(t),
                () => u(t)
              );
            })({ config: r }),
          }
        );
      }
    },
    35096: (e, t, r) => {
      "use strict";
      r.d(t, { u: () => u });
      var n = r(25848);
      async function i(e, t = {}) {
        let r;
        if (t.connector) r = t.connector;
        else {
          let { connections: t, current: n } = e.state,
            i = t.get(n);
          r = i?.connector;
        }
        let n = e.state.connections;
        r &&
          (await r.disconnect(),
          r.emitter.off("change", e._internal.events.change),
          r.emitter.off("disconnect", e._internal.events.disconnect),
          r.emitter.on("connect", e._internal.events.connect),
          n.delete(r.uid)),
          e.setState((e) => {
            if (0 === n.size)
              return {
                ...e,
                connections: new Map(),
                current: null,
                status: "disconnected",
              };
            let t = n.values().next().value;
            return { ...e, connections: new Map(n), current: t.connector.uid };
          });
        {
          let t = e.state.current;
          if (!t) return;
          let r = e.state.connections.get(t)?.connector;
          if (!r) return;
          await e.storage?.setItem("recentConnectorId", r.id);
        }
      }
      var o = r(57342),
        s = r(36919);
      let a = [];
      function c(e) {
        let t = [...e.state.connections.values()];
        return "reconnecting" === e.state.status || (0, s.b)(a, t)
          ? a
          : ((a = t), t);
      }
      var l = r(12115);
      function u() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { mutation: t } = e,
          r = (0, o.U)(e),
          {
            mutate: a,
            mutateAsync: u,
            ...d
          } = (0, n.n)({
            ...t,
            mutationFn: (e) => i(r, e),
            mutationKey: ["disconnect"],
          });
        return {
          ...d,
          connectors: (function () {
            let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : {},
              t = (0, o.U)(e);
            return (0, l.useSyncExternalStore)(
              (e) =>
                (function (e, t) {
                  let { onChange: r } = t;
                  return e.subscribe(() => c(e), r, { equalityFn: s.b });
                })(t, { onChange: e }),
              () => c(t),
              () => c(t)
            );
          })({ config: r }).map((e) => e.connector),
          disconnect: a,
          disconnectAsync: u,
        };
      }
    },
    33571: (e, t, r) => {
      "use strict";
      r.d(t, { $: () => l });
      var n = r(16816),
        i = r(43247),
        o = r(23905),
        s = r(97489),
        a = r(48517),
        c = r(57342);
      function l() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { name: t, query: r = {} } = e,
          l = (0, c.U)(e),
          u = (0, a.i)({ config: l }),
          d = (function (e, t = {}) {
            return {
              async queryFn({ queryKey: t }) {
                let { name: r, scopeKey: o, ...s } = t[1];
                if (!r) throw Error("name is required");
                return (function (e, t) {
                  let { chainId: r, ...o } = t,
                    s = e.getClient({ chainId: r });
                  return (0, i.T)(s, n.i, "getEnsAvatar")(o);
                })(e, { ...s, name: r });
              },
              queryKey: (function (e = {}) {
                return ["ensAvatar", (0, o.xO)(e)];
              })(t),
            };
          })(l, { ...e, chainId: e.chainId ?? u }),
          h = !!(t && (r.enabled ?? !0));
        return (0, s.IT)({ ...r, ...d, enabled: h });
      }
    },
    98231: (e, t, r) => {
      "use strict";
      r.d(t, { v: () => l });
      var n = r(99283),
        i = r(43247),
        o = r(23905),
        s = r(97489),
        a = r(48517),
        c = r(57342);
      function l() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { address: t, query: r = {} } = e,
          l = (0, c.U)(e),
          u = (0, a.i)({ config: l }),
          d = (function (e, t = {}) {
            return {
              async queryFn({ queryKey: t }) {
                let { address: r, scopeKey: o, ...s } = t[1];
                if (!r) throw Error("address is required");
                return (function (e, t) {
                  let { chainId: r, ...o } = t,
                    s = e.getClient({ chainId: r });
                  return (0, i.T)(s, n.s, "getEnsName")(o);
                })(e, { ...s, address: r });
              },
              queryKey: (function (e = {}) {
                return ["ensName", (0, o.xO)(e)];
              })(t),
            };
          })(l, { ...e, chainId: e.chainId ?? u }),
          h = !!(t && (r.enabled ?? !0));
        return (0, s.IT)({ ...r, ...d, enabled: h });
      }
    },
    30329: (e, t, r) => {
      "use strict";
      r.d(t, { e: () => tn });
      var n = r(38472),
        i = r(59719),
        o = r(74046),
        s = r(40874),
        a = r(67368),
        c = r(98979),
        l = r(7617),
        u = r(30517),
        d = r(35055),
        h = r(72447),
        f = r(88215);
      async function p(
        e,
        {
          blockNumber: t,
          blockTag: r,
          coinType: p,
          name: m,
          gatewayUrls: g,
          strict: y,
          universalResolverAddress: b,
        }
      ) {
        let w = b;
        if (!w) {
          if (!e.chain)
            throw Error(
              "client chain not configured. universalResolverAddress is required."
            );
          w = (0, s.M)({
            blockNumber: t,
            chain: e.chain,
            contract: "ensUniversalResolver",
          });
        }
        try {
          let s = (0, o.p)({
              abi: n.Rm,
              functionName: "addr",
              ...(null != p
                ? { args: [(0, u.k)(m), BigInt(p)] }
                : { args: [(0, u.k)(m)] }),
            }),
            l = {
              address: w,
              abi: n.Ag,
              functionName: "resolve",
              args: [(0, c.nj)((0, d.F)(m)), s],
              blockNumber: t,
              blockTag: r,
            },
            y = (0, h.T)(e, f.J, "readContract"),
            b = g ? await y({ ...l, args: [...l.args, g] }) : await y(l);
          if ("0x" === b[0]) return null;
          let v = (0, i.e)({
            abi: n.Rm,
            args: null != p ? [(0, u.k)(m), BigInt(p)] : void 0,
            functionName: "addr",
            data: b[0],
          });
          if ("0x" === v || "0x00" === (0, a.B)(v)) return null;
          return v;
        } catch (e) {
          if (y) throw e;
          if ((0, l.J)(e, "resolve")) return null;
          throw e;
        }
      }
      var m = r(16816),
        g = r(99283);
      async function y(
        e,
        { blockNumber: t, blockTag: r, name: n, universalResolverAddress: i }
      ) {
        let o = i;
        if (!o) {
          if (!e.chain)
            throw Error(
              "client chain not configured. universalResolverAddress is required."
            );
          o = (0, s.M)({
            blockNumber: t,
            chain: e.chain,
            contract: "ensUniversalResolver",
          });
        }
        let [a] = await (0, h.T)(
          e,
          f.J,
          "readContract"
        )({
          address: o,
          abi: [
            {
              inputs: [{ type: "bytes" }],
              name: "findResolver",
              outputs: [{ type: "address" }, { type: "bytes32" }],
              stateMutability: "view",
              type: "function",
            },
          ],
          functionName: "findResolver",
          args: [(0, c.nj)((0, d.F)(n))],
          blockNumber: t,
          blockTag: r,
        });
        return a;
      }
      var b = r(53107),
        w = r(30742);
      function v(e, { method: t }) {
        let r = {};
        return (
          "fallback" === e.transport.type &&
            e.transport.onResponse?.(
              ({ method: e, response: n, status: i, transport: o }) => {
                "success" === i && t === e && (r[n] = o.request);
              }
            ),
          (t) => r[t] || e.request
        );
      }
      async function A(e) {
        let t = v(e, { method: "eth_newBlockFilter" }),
          r = await e.request({ method: "eth_newBlockFilter" });
        return { id: r, request: t(r), type: "block" };
      }
      var x = r(36991),
        C = r(80477);
      class E extends C.C {
        constructor(e) {
          super(`Filter type "${e}" is not supported.`, {
            name: "FilterTypeNotSupportedError",
          });
        }
      }
      var I = r(76397),
        B = r(65978),
        P = r(94490),
        k = r(46304),
        S = r(57880),
        M = r(4617);
      let O = "/docs/contract/encodeEventTopics";
      function N(e) {
        let { abi: t, eventName: r, args: n } = e,
          i = t[0];
        if (r) {
          let e = (0, M.iY)({ abi: t, name: r });
          if (!e) throw new x.M_(r, { docsPath: O });
          i = e;
        }
        if ("event" !== i.type) throw new x.M_(void 0, { docsPath: O });
        let o = (0, S.B)(i),
          s = (0, P.h)(o),
          a = [];
        if (n && "inputs" in i) {
          let e = i.inputs?.filter((e) => "indexed" in e && e.indexed),
            t = Array.isArray(n)
              ? n
              : Object.values(n).length > 0
              ? e?.map((e) => n[e.name]) ?? []
              : [];
          t.length > 0 &&
            (a =
              e?.map((e, r) =>
                Array.isArray(t[r])
                  ? t[r].map((n, i) => R({ param: e, value: t[r][i] }))
                  : t[r]
                  ? R({ param: e, value: t[r] })
                  : null
              ) ?? []);
        }
        return [s, ...a];
      }
      function R({ param: e, value: t }) {
        if ("string" === e.type || "bytes" === e.type)
          return (0, B.S)((0, I.ZJ)(t));
        if ("tuple" === e.type || e.type.match(/^(.*)\[(\d+)?\]$/))
          throw new E(e.type);
        return (0, k.h)([e], [t]);
      }
      async function T(e, t) {
        let {
            address: r,
            abi: n,
            args: i,
            eventName: o,
            fromBlock: s,
            strict: a,
            toBlock: l,
          } = t,
          u = v(e, { method: "eth_newFilter" }),
          d = o ? N({ abi: n, args: i, eventName: o }) : void 0,
          h = await e.request({
            method: "eth_newFilter",
            params: [
              {
                address: r,
                fromBlock: "bigint" == typeof s ? (0, c.cK)(s) : s,
                toBlock: "bigint" == typeof l ? (0, c.cK)(l) : l,
                topics: d,
              },
            ],
          });
        return {
          abi: n,
          args: i,
          eventName: o,
          id: h,
          request: u(h),
          strict: !!a,
          type: "event",
        };
      }
      async function F(
        e,
        {
          address: t,
          args: r,
          event: n,
          events: i,
          fromBlock: o,
          strict: s,
          toBlock: a,
        } = {}
      ) {
        let l = i ?? (n ? [n] : void 0),
          u = v(e, { method: "eth_newFilter" }),
          d = [];
        l &&
          ((d = [
            l.flatMap((e) => N({ abi: [e], eventName: e.name, args: r })),
          ]),
          n && (d = d[0]));
        let h = await e.request({
          method: "eth_newFilter",
          params: [
            {
              address: t,
              fromBlock: "bigint" == typeof o ? (0, c.cK)(o) : o,
              toBlock: "bigint" == typeof a ? (0, c.cK)(a) : a,
              ...(d.length ? { topics: d } : {}),
            },
          ],
        });
        return {
          abi: l,
          args: r,
          eventName: n ? n.name : void 0,
          fromBlock: o,
          id: h,
          request: u(h),
          strict: !!s,
          toBlock: a,
          type: "event",
        };
      }
      async function U(e) {
        let t = v(e, { method: "eth_newPendingTransactionFilter" }),
          r = await e.request({ method: "eth_newPendingTransactionFilter" });
        return { id: r, request: t(r), type: "transaction" };
      }
      var D = r(98722),
        j = r(80305),
        L = r(35679);
      async function q(e, t) {
        let { abi: r, address: n, args: i, functionName: s, ...a } = t,
          c = (0, o.p)({ abi: r, args: i, functionName: s });
        try {
          return await (0, h.T)(
            e,
            L.Q,
            "estimateGas"
          )({ data: c, to: n, ...a });
        } catch (t) {
          let e = a.account ? (0, D.J)(a.account) : void 0;
          throw (0, j.j)(t, {
            abi: r,
            address: n,
            args: i,
            docsPath: "/docs/contract/estimateContractGas",
            functionName: s,
            sender: e?.address,
          });
        }
      }
      var Q = r(60710),
        z = r(50801),
        W = r(53765);
      async function G(e) {
        return BigInt(await e.request({ method: "eth_blobBaseFee" }));
      }
      var H = r(84208);
      let K = new Map(),
        V = new Map();
      async function $(
        e,
        { cacheKey: t, cacheTime: r = Number.POSITIVE_INFINITY }
      ) {
        let n = (function (e) {
            let t = (e, t) => ({
                clear: () => t.delete(e),
                get: () => t.get(e),
                set: (r) => t.set(e, r),
              }),
              r = t(e, K),
              n = t(e, V);
            return {
              clear: () => {
                r.clear(), n.clear();
              },
              promise: r,
              response: n,
            };
          })(t),
          i = n.response.get();
        if (i && r > 0 && new Date().getTime() - i.created.getTime() < r)
          return i.data;
        let o = n.promise.get();
        o || ((o = e()), n.promise.set(o));
        try {
          let e = await o;
          return n.response.set({ created: new Date(), data: e }), e;
        } finally {
          n.promise.clear();
        }
      }
      let _ = (e) => `blockNumber.${e}`;
      async function J(e, { cacheTime: t = e.cacheTime } = {}) {
        return BigInt(
          await $(() => e.request({ method: "eth_blockNumber" }), {
            cacheKey: _(e.uid),
            cacheTime: t,
          })
        );
      }
      var Z = r(45732);
      async function Y(
        e,
        { blockHash: t, blockNumber: r, blockTag: n = "latest" } = {}
      ) {
        let i;
        let o = void 0 !== r ? (0, c.cK)(r) : void 0;
        return (
          (i = t
            ? await e.request(
                { method: "eth_getBlockTransactionCountByHash", params: [t] },
                { dedupe: !0 }
              )
            : await e.request(
                {
                  method: "eth_getBlockTransactionCountByNumber",
                  params: [o || n],
                },
                { dedupe: !!o }
              )),
          (0, Z.ME)(i)
        );
      }
      var X = r(30733);
      async function ee(
        e,
        { address: t, blockNumber: r, blockTag: n = "latest" }
      ) {
        let i = void 0 !== r ? (0, c.cK)(r) : void 0,
          o = await e.request(
            { method: "eth_getCode", params: [t, i || n] },
            { dedupe: !!i }
          );
        if ("0x" !== o) return o;
      }
      var et = r(81770),
        er = r(91149),
        en = r(90305),
        ei = r(68424);
      let eo = "/docs/contract/decodeEventLog";
      function es(e) {
        let { abi: t, data: r, strict: n, topics: i } = e,
          o = n ?? !0,
          [s, ...a] = i;
        if (!s) throw new x._z({ docsPath: eo });
        let c =
          1 === t.length
            ? t[0]
            : t.find((e) => "event" === e.type && s === (0, P.h)((0, S.B)(e)));
        if (!(c && "name" in c) || "event" !== c.type)
          throw new x.kE(s, { docsPath: eo });
        let { name: l, inputs: u } = c,
          d = u?.some((e) => !("name" in e && e.name)),
          h = d ? [] : {},
          f = u.filter((e) => "indexed" in e && e.indexed);
        for (let e = 0; e < f.length; e++) {
          let t = f[e],
            r = a[e];
          if (!r) throw new x.l3({ abiItem: c, param: t });
          h[d ? e : t.name || e] = (function ({ param: e, value: t }) {
            return "string" === e.type ||
              "bytes" === e.type ||
              "tuple" === e.type ||
              e.type.match(/^(.*)\[(\d+)?\]$/)
              ? t
              : ((0, ei.n)([e], t) || [])[0];
          })({ param: t, value: r });
        }
        let p = u.filter((e) => !("indexed" in e && e.indexed));
        if (p.length > 0) {
          if (r && "0x" !== r)
            try {
              let e = (0, ei.n)(p, r);
              if (e) {
                if (d) h = [...h, ...e];
                else for (let t = 0; t < p.length; t++) h[p[t].name] = e[t];
              }
            } catch (e) {
              if (o) {
                if (e instanceof x.Iy || e instanceof en.SK)
                  throw new x.fo({
                    abiItem: c,
                    data: r,
                    params: p,
                    size: (0, er.E)(r),
                  });
                throw e;
              }
            }
          else if (o)
            throw new x.fo({ abiItem: c, data: "0x", params: p, size: 0 });
        }
        return { eventName: l, args: Object.values(h).length > 0 ? h : void 0 };
      }
      function ea(e) {
        let { abi: t, args: r, logs: n, strict: i = !0 } = e,
          o = (() => {
            if (e.eventName)
              return Array.isArray(e.eventName) ? e.eventName : [e.eventName];
          })();
        return n
          .map((e) => {
            try {
              let n = t.find(
                (t) => "event" === t.type && e.topics[0] === (0, P.h)(t)
              );
              if (!n) return null;
              let s = es({ ...e, abi: [n], strict: i });
              if (
                (o && !o.includes(s.eventName)) ||
                !(function (e) {
                  let { args: t, inputs: r, matchArgs: n } = e;
                  if (!n) return !0;
                  if (!t) return !1;
                  function i(e, t, r) {
                    try {
                      if ("address" === e.type) return (0, et.h)(t, r);
                      if ("string" === e.type || "bytes" === e.type)
                        return (0, B.S)((0, I.ZJ)(t)) === r;
                      return t === r;
                    } catch {
                      return !1;
                    }
                  }
                  return Array.isArray(t) && Array.isArray(n)
                    ? n.every((e, n) => {
                        if (null == e) return !0;
                        let o = r[n];
                        return (
                          !!o &&
                          (Array.isArray(e) ? e : [e]).some((e) =>
                            i(o, e, t[n])
                          )
                        );
                      })
                    : !(
                        "object" != typeof t ||
                        Array.isArray(t) ||
                        "object" != typeof n ||
                        Array.isArray(n)
                      ) &&
                        Object.entries(n).every(([e, n]) => {
                          if (null == n) return !0;
                          let o = r.find((t) => t.name === e);
                          return (
                            !!o &&
                            (Array.isArray(n) ? n : [n]).some((r) =>
                              i(o, r, t[e])
                            )
                          );
                        });
                })({ args: s.args, inputs: n.inputs, matchArgs: r })
              )
                return null;
              return { ...s, ...e };
            } catch (n) {
              let t, r;
              if (n instanceof x.kE) return null;
              if (n instanceof x.fo || n instanceof x.l3) {
                if (i) return null;
                (t = n.abiItem.name),
                  (r = n.abiItem.inputs?.some((e) => !("name" in e && e.name)));
              }
              return { ...e, args: r ? [] : {}, eventName: t };
            }
          })
          .filter(Boolean);
      }
      var ec = r(58981);
      async function el(
        e,
        {
          address: t,
          blockHash: r,
          fromBlock: n,
          toBlock: i,
          event: o,
          events: s,
          args: a,
          strict: l,
        } = {}
      ) {
        let u = s ?? (o ? [o] : void 0),
          d = [];
        u &&
          ((d = [
            u.flatMap((e) =>
              N({ abi: [e], eventName: e.name, args: s ? void 0 : a })
            ),
          ]),
          o && (d = d[0]));
        let h = (
          r
            ? await e.request({
                method: "eth_getLogs",
                params: [{ address: t, topics: d, blockHash: r }],
              })
            : await e.request({
                method: "eth_getLogs",
                params: [
                  {
                    address: t,
                    topics: d,
                    fromBlock: "bigint" == typeof n ? (0, c.cK)(n) : n,
                    toBlock: "bigint" == typeof i ? (0, c.cK)(i) : i,
                  },
                ],
              })
        ).map((e) => (0, ec.e)(e));
        return u ? ea({ abi: u, args: a, logs: h, strict: l ?? !1 }) : h;
      }
      async function eu(e, t) {
        let {
            abi: r,
            address: n,
            args: i,
            blockHash: o,
            eventName: s,
            fromBlock: a,
            toBlock: c,
            strict: l,
          } = t,
          u = s ? (0, M.iY)({ abi: r, name: s }) : void 0,
          d = u ? void 0 : r.filter((e) => "event" === e.type);
        return (0, h.T)(
          e,
          el,
          "getLogs"
        )({
          address: n,
          args: i,
          blockHash: o,
          event: u,
          events: d,
          fromBlock: a,
          toBlock: c,
          strict: l,
        });
      }
      class ed extends C.C {
        constructor({ address: e }) {
          super(`No EIP-712 domain found on contract "${e}".`, {
            metaMessages: [
              "Ensure that:",
              `- The contract is deployed at the address "${e}".`,
              "- `eip712Domain()` function exists on the contract.",
              "- `eip712Domain()` function matches signature to ERC-5267 specification.",
            ],
            name: "Eip712DomainNotFoundError",
          });
        }
      }
      async function eh(e, t) {
        let { address: r, factory: n, factoryData: i } = t;
        try {
          let [t, o, s, a, c, l, u] = await (0, h.T)(
            e,
            f.J,
            "readContract"
          )({
            abi: ef,
            address: r,
            functionName: "eip712Domain",
            factory: n,
            factoryData: i,
          });
          return {
            domain: {
              name: o,
              version: s,
              chainId: Number(a),
              verifyingContract: c,
              salt: l,
            },
            extensions: u,
            fields: t,
          };
        } catch (e) {
          if (
            "ContractFunctionExecutionError" === e.name &&
            "ContractFunctionZeroDataError" === e.cause.name
          )
            throw new ed({ address: r });
          throw e;
        }
      }
      let ef = [
        {
          inputs: [],
          name: "eip712Domain",
          outputs: [
            { name: "fields", type: "bytes1" },
            { name: "name", type: "string" },
            { name: "version", type: "string" },
            { name: "chainId", type: "uint256" },
            { name: "verifyingContract", type: "address" },
            { name: "salt", type: "bytes32" },
            { name: "extensions", type: "uint256[]" },
          ],
          stateMutability: "view",
          type: "function",
        },
      ];
      async function ep(
        e,
        {
          blockCount: t,
          blockNumber: r,
          blockTag: n = "latest",
          rewardPercentiles: i,
        }
      ) {
        var o;
        let s = r ? (0, c.cK)(r) : void 0;
        return {
          baseFeePerGas: (o = await e.request(
            { method: "eth_feeHistory", params: [(0, c.cK)(t), s || n, i] },
            { dedupe: !!s }
          )).baseFeePerGas.map((e) => BigInt(e)),
          gasUsedRatio: o.gasUsedRatio,
          oldestBlock: BigInt(o.oldestBlock),
          reward: o.reward?.map((e) => e.map((e) => BigInt(e))),
        };
      }
      async function em(e, { filter: t }) {
        let r = "strict" in t && t.strict,
          n = await t.request({
            method: "eth_getFilterChanges",
            params: [t.id],
          });
        if ("string" == typeof n[0]) return n;
        let i = n.map((e) => (0, ec.e)(e));
        return "abi" in t && t.abi ? ea({ abi: t.abi, logs: i, strict: r }) : i;
      }
      async function eg(e, { filter: t }) {
        let r = t.strict ?? !1,
          n = (
            await t.request({ method: "eth_getFilterLogs", params: [t.id] })
          ).map((e) => (0, ec.e)(e));
        return t.abi ? ea({ abi: t.abi, logs: n, strict: r }) : n;
      }
      var ey = r(8269);
      async function eb(
        e,
        { address: t, blockNumber: r, blockTag: n, storageKeys: i }
      ) {
        var o;
        let s = void 0 !== r ? (0, c.cK)(r) : void 0;
        return {
          ...(o = await e.request({
            method: "eth_getProof",
            params: [t, i, s || (n ?? "latest")],
          })),
          balance: o.balance ? BigInt(o.balance) : void 0,
          nonce: o.nonce ? (0, Z.ME)(o.nonce) : void 0,
          storageProof: o.storageProof
            ? o.storageProof.map((e) => ({ ...e, value: BigInt(e.value) }))
            : void 0,
        };
      }
      async function ew(
        e,
        { address: t, blockNumber: r, blockTag: n = "latest", slot: i }
      ) {
        let o = void 0 !== r ? (0, c.cK)(r) : void 0;
        return await e.request({
          method: "eth_getStorageAt",
          params: [t, i, o || n],
        });
      }
      var ev = r(45757),
        eA = r(6035);
      async function ex(
        e,
        { blockHash: t, blockNumber: r, blockTag: n, hash: i, index: o }
      ) {
        let s = n || "latest",
          a = void 0 !== r ? (0, c.cK)(r) : void 0,
          l = null;
        if (
          (i
            ? (l = await e.request(
                { method: "eth_getTransactionByHash", params: [i] },
                { dedupe: !0 }
              ))
            : t
            ? (l = await e.request(
                {
                  method: "eth_getTransactionByBlockHashAndIndex",
                  params: [t, (0, c.cK)(o)],
                },
                { dedupe: !0 }
              ))
            : (a || s) &&
              (l = await e.request(
                {
                  method: "eth_getTransactionByBlockNumberAndIndex",
                  params: [a || s, (0, c.cK)(o)],
                },
                { dedupe: !!a }
              )),
          !l)
        )
          throw new ev.Kz({
            blockHash: t,
            blockNumber: r,
            blockTag: s,
            hash: i,
            index: o,
          });
        return (e.chain?.formatters?.transaction?.format || eA.uP)(l);
      }
      async function eC(e, { hash: t, transactionReceipt: r }) {
        let [n, i] = await Promise.all([
            (0, h.T)(e, J, "getBlockNumber")({}),
            t ? (0, h.T)(e, ex, "getTransaction")({ hash: t }) : void 0,
          ]),
          o = r?.blockNumber || i?.blockNumber;
        return o ? n - o + 1n : 0n;
      }
      var eE = r(77184),
        eI = r(68613);
      async function eB(e, { hash: t }) {
        let r = await e.request(
          { method: "eth_getTransactionReceipt", params: [t] },
          { dedupe: !0 }
        );
        if (!r) throw new ev.Kc({ hash: t });
        return (e.chain?.formatters?.transactionReceipt?.format || eI.uL)(r);
      }
      var eP = r(49838),
        ek = r(23729);
      async function eS(e, { filter: t }) {
        return t.request({ method: "eth_uninstallFilter", params: [t.id] });
      }
      var eM = r(34540),
        eO = r(33726),
        eN = r(88085),
        eR = r(62937),
        eT = r(40814),
        eF = r(11601);
      let eU =
        "0x6492649264926492649264926492649264926492649264926492649264926492";
      var eD = r(22162),
        ej = r(29157),
        eL = r(16704),
        eq = r(60102);
      async function eQ(e, t) {
        let {
            address: r,
            factory: i,
            factoryData: s,
            hash: a,
            signature: l,
            universalSignatureVerifierAddress: u = e.chain?.contracts
              ?.universalSignatureVerifier?.address,
            ...d
          } = t,
          f = (0, eF.q)(l)
            ? l
            : "object" == typeof l && "r" in l && "s" in l
            ? (function ({ r: e, s: t, to: r = "hex", v: n, yParity: i }) {
                let o = (() => {
                    if (0 === i || 1 === i) return i;
                    if (n && (27n === n || 28n === n || n >= 35n))
                      return n % 2n === 0n ? 1 : 0;
                    throw Error("Invalid `v` or `yParity` value");
                  })(),
                  s = `0x${new eq.secp256k1.Signature(
                    (0, Z.uU)(e),
                    (0, Z.uU)(t)
                  ).toCompactHex()}${0 === o ? "1b" : "1c"}`;
                return "hex" === r ? s : (0, I.aT)(s);
              })(l)
            : (0, c.My)(l),
          p = await (async () =>
            i || s
              ? (0, eD.iN)(f, -32) === eU
                ? f
                : (function (e) {
                    let {
                        address: t,
                        data: r,
                        signature: n,
                        to: i = "hex",
                      } = e,
                      o = (0, eL.aP)([
                        (0, k.h)(
                          [
                            { type: "address" },
                            { type: "bytes" },
                            { type: "bytes" },
                          ],
                          [t, r, n]
                        ),
                        eU,
                      ]);
                    return "hex" === i ? o : (0, I.aT)(o);
                  })({ address: i, data: s, signature: f })
              : f)();
        try {
          let t = u
              ? {
                  to: u,
                  data: (0, o.p)({
                    abi: n._,
                    functionName: "isValidSig",
                    args: [r, a, p],
                  }),
                  ...d,
                }
              : {
                  data: (0, eR.m)({
                    abi: n._,
                    args: [r, a, p],
                    bytecode: eO.nP,
                  }),
                  ...d,
                },
            { data: i } = await (0, h.T)(e, w.T, "call")(t);
          return (0, Z.Nx)(i ?? "0x0");
        } catch (e) {
          try {
            if (
              (0, et.h)(
                (0, eT.b)(r),
                await (0, ej.x)({ hash: a, signature: l })
              )
            )
              return !0;
          } catch {}
          if (e instanceof eN.zX) return !1;
          throw e;
        }
      }
      async function ez(
        e,
        {
          address: t,
          message: r,
          factory: n,
          factoryData: i,
          signature: o,
          ...s
        }
      ) {
        return eQ(e, {
          address: t,
          factory: n,
          factoryData: i,
          hash: (0, eM.A)(r),
          signature: o,
          ...s,
        });
      }
      var eW = r(4515);
      async function eG(e, t) {
        let {
          address: r,
          factory: n,
          factoryData: i,
          signature: o,
          message: s,
          primaryType: a,
          types: c,
          domain: l,
          ...u
        } = t;
        return eQ(e, {
          address: r,
          factory: n,
          factoryData: i,
          hash: (0, eW.Zh)({ message: s, primaryType: a, types: c, domain: l }),
          signature: o,
          ...u,
        });
      }
      var eH = r(62496);
      let eK = new Map(),
        eV = new Map(),
        e$ = 0;
      function e_(e, t, r) {
        let n = ++e$,
          i = () => eK.get(e) || [],
          o = () => {
            let t = i();
            eK.set(
              e,
              t.filter((e) => e.id !== n)
            );
          },
          s = () => {
            let t = eV.get(e);
            1 === i().length && t && t(), o();
          },
          a = i();
        if ((eK.set(e, [...a, { id: n, fns: t }]), a && a.length > 0)) return s;
        let c = {};
        for (let e in t)
          c[e] = (...t) => {
            let r = i();
            if (0 !== r.length) for (let n of r) n.fns[e]?.(...t);
          };
        let l = r(c);
        return "function" == typeof l && eV.set(e, l), s;
      }
      var eJ = r(30400),
        eZ = r(9869),
        eY = r(66692),
        eX = r(23646);
      function e0(e, { emitOnBegin: t, initialWaitTime: r, interval: n }) {
        let i = !0,
          o = () => (i = !1);
        return (
          (async () => {
            let s;
            t && (s = await e({ unpoll: o }));
            let a = (await r?.(s)) ?? n;
            await (0, eX.u)(a);
            let c = async () => {
              i && (await e({ unpoll: o }), await (0, eX.u)(n), c());
            };
            c();
          })(),
          o
        );
      }
      function e1(
        e,
        {
          emitOnBegin: t = !1,
          emitMissed: r = !1,
          onBlockNumber: n,
          onError: i,
          poll: o,
          pollingInterval: s = e.pollingInterval,
        }
      ) {
        let a;
        return (
          void 0 !== o
            ? o
            : "webSocket" !== e.transport.type &&
              ("fallback" !== e.transport.type ||
                "webSocket" !== e.transport.transports[0].config.type)
        )
          ? e_(
              (0, eY.A)(["watchBlockNumber", e.uid, t, r, s]),
              { onBlockNumber: n, onError: i },
              (n) =>
                e0(
                  async () => {
                    try {
                      let t = await (0, h.T)(
                        e,
                        J,
                        "getBlockNumber"
                      )({ cacheTime: 0 });
                      if (a) {
                        if (t === a) return;
                        if (t - a > 1 && r)
                          for (let e = a + 1n; e < t; e++)
                            n.onBlockNumber(e, a), (a = e);
                      }
                      (!a || t > a) && (n.onBlockNumber(t, a), (a = t));
                    } catch (e) {
                      n.onError?.(e);
                    }
                  },
                  { emitOnBegin: t, interval: s }
                )
            )
          : e_(
              (0, eY.A)(["watchBlockNumber", e.uid, t, r]),
              { onBlockNumber: n, onError: i },
              (t) => {
                let r = !0,
                  n = () => (r = !1);
                return (
                  (async () => {
                    try {
                      let i = (() => {
                          if ("fallback" === e.transport.type) {
                            let t = e.transport.transports.find(
                              (e) => "webSocket" === e.config.type
                            );
                            return t ? t.value : e.transport;
                          }
                          return e.transport;
                        })(),
                        { unsubscribe: o } = await i.subscribe({
                          params: ["newHeads"],
                          onData(e) {
                            if (!r) return;
                            let n = (0, Z.uU)(e.result?.number);
                            t.onBlockNumber(n, a), (a = n);
                          },
                          onError(e) {
                            t.onError?.(e);
                          },
                        });
                      (n = o), r || n();
                    } catch (e) {
                      i?.(e);
                    }
                  })(),
                  () => n()
                );
              }
            );
      }
      async function e2(
        e,
        {
          confirmations: t = 1,
          hash: r,
          onReplaced: n,
          pollingInterval: i = e.pollingInterval,
          retryCount: o = 6,
          retryDelay: s = ({ count: e }) => 200 * ~~(1 << e),
          timeout: a = 18e4,
        }
      ) {
        let c, l, u;
        let d = (0, eY.A)(["waitForTransactionReceipt", e.uid, r]),
          f = !1,
          { promise: p, resolve: m, reject: g } = (0, eJ.Y)(),
          y = a ? setTimeout(() => g(new ev.WA({ hash: r })), a) : void 0,
          b = e_(d, { onReplaced: n, resolve: m, reject: g }, (n) => {
            let a = (0, h.T)(
              e,
              e1,
              "watchBlockNumber"
            )({
              emitMissed: !0,
              emitOnBegin: !0,
              poll: !0,
              pollingInterval: i,
              async onBlockNumber(i) {
                let d = (e) => {
                    clearTimeout(y), a(), e(), b();
                  },
                  p = i;
                if (!f)
                  try {
                    if (u) {
                      if (
                        t > 1 &&
                        (!u.blockNumber || p - u.blockNumber + 1n < t)
                      )
                        return;
                      d(() => n.resolve(u));
                      return;
                    }
                    if (
                      (c ||
                        ((f = !0),
                        await (0, eZ.b)(
                          async () => {
                            (c = await (0, h.T)(
                              e,
                              ex,
                              "getTransaction"
                            )({ hash: r })).blockNumber && (p = c.blockNumber);
                          },
                          { delay: s, retryCount: o }
                        ),
                        (f = !1)),
                      (u = await (0, h.T)(
                        e,
                        eB,
                        "getTransactionReceipt"
                      )({ hash: r })),
                      t > 1 && (!u.blockNumber || p - u.blockNumber + 1n < t))
                    )
                      return;
                    d(() => n.resolve(u));
                  } catch (r) {
                    if (r instanceof ev.Kz || r instanceof ev.Kc) {
                      if (!c) {
                        f = !1;
                        return;
                      }
                      try {
                        (l = c), (f = !0);
                        let r = await (0, eZ.b)(
                          () =>
                            (0, h.T)(
                              e,
                              H.g,
                              "getBlock"
                            )({ blockNumber: p, includeTransactions: !0 }),
                          {
                            delay: s,
                            retryCount: o,
                            shouldRetry: ({ error: e }) => e instanceof eH.l,
                          }
                        );
                        f = !1;
                        let i = r.transactions.find(
                          ({ from: e, nonce: t }) =>
                            e === l.from && t === l.nonce
                        );
                        if (
                          !i ||
                          ((u = await (0, h.T)(
                            e,
                            eB,
                            "getTransactionReceipt"
                          )({ hash: i.hash })),
                          t > 1 &&
                            (!u.blockNumber || p - u.blockNumber + 1n < t))
                        )
                          return;
                        let a = "replaced";
                        i.to === l.to && i.value === l.value
                          ? (a = "repriced")
                          : i.from === i.to &&
                            0n === i.value &&
                            (a = "cancelled"),
                          d(() => {
                            n.onReplaced?.({
                              reason: a,
                              replacedTransaction: l,
                              transaction: i,
                              transactionReceipt: u,
                            }),
                              n.resolve(u);
                          });
                      } catch (e) {
                        d(() => n.reject(e));
                      }
                    } else d(() => n.reject(r));
                  }
              },
            });
          });
        return p;
      }
      var e6 = r(76790);
      let e5 =
          /^(?:(?<scheme>[a-zA-Z][a-zA-Z0-9+-.]*):\/\/)?(?<domain>[a-zA-Z0-9+-.]*(?::[0-9]{1,5})?) (?:wants you to sign in with your Ethereum account:\n)(?<address>0x[a-fA-F0-9]{40})\n\n(?:(?<statement>.*)\n\n)?/,
        e8 =
          /(?:URI: (?<uri>.+))\n(?:Version: (?<version>.+))\n(?:Chain ID: (?<chainId>\d+))\n(?:Nonce: (?<nonce>[a-zA-Z0-9]+))\n(?:Issued At: (?<issuedAt>.+))(?:\nExpiration Time: (?<expirationTime>.+))?(?:\nNot Before: (?<notBefore>.+))?(?:\nRequest ID: (?<requestId>.+))?/;
      async function e4(e, t) {
        let {
            address: r,
            domain: n,
            message: i,
            nonce: o,
            scheme: s,
            signature: a,
            time: c = new Date(),
            ...l
          } = t,
          u = (function (e) {
            let { scheme: t, statement: r, ...n } = e.match(e5)?.groups ?? {},
              {
                chainId: i,
                expirationTime: o,
                issuedAt: s,
                notBefore: a,
                requestId: c,
                ...l
              } = e.match(e8)?.groups ?? {},
              u = e.split("Resources:")[1]?.split("\n- ").slice(1);
            return {
              ...n,
              ...l,
              ...(i ? { chainId: Number(i) } : {}),
              ...(o ? { expirationTime: new Date(o) } : {}),
              ...(s ? { issuedAt: new Date(s) } : {}),
              ...(a ? { notBefore: new Date(a) } : {}),
              ...(c ? { requestId: c } : {}),
              ...(u ? { resources: u } : {}),
              ...(t ? { scheme: t } : {}),
              ...(r ? { statement: r } : {}),
            };
          })(i);
        if (
          !u.address ||
          !(function (e) {
            let {
              address: t,
              domain: r,
              message: n,
              nonce: i,
              scheme: o,
              time: s = new Date(),
            } = e;
            if (
              (r && n.domain !== r) ||
              (i && n.nonce !== i) ||
              (o && n.scheme !== o) ||
              (n.expirationTime && s >= n.expirationTime) ||
              (n.notBefore && s < n.notBefore)
            )
              return !1;
            try {
              if (!n.address || (t && !(0, et.h)(n.address, t))) return !1;
            } catch {
              return !1;
            }
            return !0;
          })({
            address: r,
            domain: n,
            message: u,
            nonce: o,
            scheme: s,
            time: c,
          })
        )
          return !1;
        let d = (0, eM.A)(i);
        return eQ(e, { address: u.address, hash: d, signature: a, ...l });
      }
      var e3 = r(23721),
        e9 = r(29665);
      function e7(e) {
        return {
          call: (t) => (0, w.T)(e, t),
          createBlockFilter: () => A(e),
          createContractEventFilter: (t) => T(e, t),
          createEventFilter: (t) => F(e, t),
          createPendingTransactionFilter: () => U(e),
          estimateContractGas: (t) => q(e, t),
          estimateGas: (t) => (0, L.Q)(e, t),
          getBalance: (t) => (0, W.r)(e, t),
          getBlobBaseFee: () => G(e),
          getBlock: (t) => (0, H.g)(e, t),
          getBlockNumber: (t) => J(e, t),
          getBlockTransactionCount: (t) => Y(e, t),
          getBytecode: (t) => ee(e, t),
          getChainId: () => (0, X.T)(e),
          getCode: (t) => ee(e, t),
          getContractEvents: (t) => eu(e, t),
          getEip712Domain: (t) => eh(e, t),
          getEnsAddress: (t) => p(e, t),
          getEnsAvatar: (t) => (0, m.i)(e, t),
          getEnsName: (t) => (0, g.s)(e, t),
          getEnsResolver: (t) => y(e, t),
          getEnsText: (t) => (0, b.m)(e, t),
          getFeeHistory: (t) => ep(e, t),
          estimateFeesPerGas: (t) => (0, Q._)(e, t),
          getFilterChanges: (t) => em(e, t),
          getFilterLogs: (t) => eg(e, t),
          getGasPrice: () => (0, ey.L)(e),
          getLogs: (t) => el(e, t),
          getProof: (t) => eb(e, t),
          estimateMaxPriorityFeePerGas: (t) => (0, z.b)(e, t),
          getStorageAt: (t) => ew(e, t),
          getTransaction: (t) => ex(e, t),
          getTransactionConfirmations: (t) => eC(e, t),
          getTransactionCount: (t) => (0, eE.y)(e, t),
          getTransactionReceipt: (t) => eB(e, t),
          multicall: (t) => (0, eP.C)(e, t),
          prepareTransactionRequest: (t) => (0, e3.f)(e, t),
          readContract: (t) => (0, f.J)(e, t),
          sendRawTransaction: (t) => (0, e9.L)(e, t),
          simulateContract: (t) => (0, ek.v)(e, t),
          verifyMessage: (t) => ez(e, t),
          verifySiweMessage: (t) => e4(e, t),
          verifyTypedData: (t) => eG(e, t),
          uninstallFilter: (t) => eS(e, t),
          waitForTransactionReceipt: (t) => e2(e, t),
          watchBlocks: (t) =>
            (function (
              e,
              {
                blockTag: t = "latest",
                emitMissed: r = !1,
                emitOnBegin: n = !1,
                onBlock: i,
                onError: o,
                includeTransactions: s,
                poll: a,
                pollingInterval: c = e.pollingInterval,
              }
            ) {
              let l, u, d, f;
              let p =
                  void 0 !== a
                    ? a
                    : "webSocket" !== e.transport.type &&
                      ("fallback" !== e.transport.type ||
                        "webSocket" !== e.transport.transports[0].config.type),
                m = s ?? !1;
              return p
                ? e_(
                    (0, eY.A)(["watchBlocks", e.uid, t, r, n, m, c]),
                    { onBlock: i, onError: o },
                    (i) =>
                      e0(
                        async () => {
                          try {
                            let n = await (0, h.T)(
                              e,
                              H.g,
                              "getBlock"
                            )({ blockTag: t, includeTransactions: m });
                            if (n.number && l?.number) {
                              if (n.number === l.number) return;
                              if (n.number - l.number > 1 && r)
                                for (
                                  let t = l?.number + 1n;
                                  t < n.number;
                                  t++
                                ) {
                                  let r = await (0, h.T)(
                                    e,
                                    H.g,
                                    "getBlock"
                                  )({ blockNumber: t, includeTransactions: m });
                                  i.onBlock(r, l), (l = r);
                                }
                            }
                            (!l?.number ||
                              ("pending" === t && !n?.number) ||
                              (n.number && n.number > l.number)) &&
                              (i.onBlock(n, l), (l = n));
                          } catch (e) {
                            i.onError?.(e);
                          }
                        },
                        { emitOnBegin: n, interval: c }
                      )
                  )
                : ((u = !0),
                  (d = !0),
                  (f = () => (u = !1)),
                  (async () => {
                    try {
                      n &&
                        (0, h.T)(
                          e,
                          H.g,
                          "getBlock"
                        )({ blockTag: t, includeTransactions: m }).then((e) => {
                          u && d && (i(e, void 0), (d = !1));
                        });
                      let r = (() => {
                          if ("fallback" === e.transport.type) {
                            let t = e.transport.transports.find(
                              (e) => "webSocket" === e.config.type
                            );
                            return t ? t.value : e.transport;
                          }
                          return e.transport;
                        })(),
                        { unsubscribe: s } = await r.subscribe({
                          params: ["newHeads"],
                          async onData(t) {
                            if (!u) return;
                            let r = await (0, h.T)(
                              e,
                              H.g,
                              "getBlock"
                            )({
                              blockNumber: t.blockNumber,
                              includeTransactions: m,
                            }).catch(() => {});
                            u && (i(r, l), (d = !1), (l = r));
                          },
                          onError(e) {
                            o?.(e);
                          },
                        });
                      (f = s), u || f();
                    } catch (e) {
                      o?.(e);
                    }
                  })(),
                  () => f());
            })(e, t),
          watchBlockNumber: (t) => e1(e, t),
          watchContractEvent: (t) =>
            (function (e, t) {
              let {
                abi: r,
                address: n,
                args: i,
                batch: o = !0,
                eventName: s,
                fromBlock: a,
                onError: c,
                onLogs: l,
                poll: u,
                pollingInterval: d = e.pollingInterval,
                strict: f,
              } = t;
              return (
                void 0 !== u
                  ? u
                  : "bigint" == typeof a ||
                    ("webSocket" !== e.transport.type &&
                      ("fallback" !== e.transport.type ||
                        "webSocket" !== e.transport.transports[0].config.type))
              )
                ? (() => {
                    let t = f ?? !1;
                    return e_(
                      (0, eY.A)([
                        "watchContractEvent",
                        n,
                        i,
                        o,
                        e.uid,
                        s,
                        d,
                        t,
                        a,
                      ]),
                      { onLogs: l, onError: c },
                      (c) => {
                        let l, u;
                        void 0 !== a && (l = a - 1n);
                        let f = !1,
                          p = e0(
                            async () => {
                              if (!f) {
                                try {
                                  u = await (0, h.T)(
                                    e,
                                    T,
                                    "createContractEventFilter"
                                  )({
                                    abi: r,
                                    address: n,
                                    args: i,
                                    eventName: s,
                                    strict: t,
                                    fromBlock: a,
                                  });
                                } catch {}
                                f = !0;
                                return;
                              }
                              try {
                                let a;
                                if (u)
                                  a = await (0, h.T)(
                                    e,
                                    em,
                                    "getFilterChanges"
                                  )({ filter: u });
                                else {
                                  let o = await (0, h.T)(
                                    e,
                                    J,
                                    "getBlockNumber"
                                  )({});
                                  (a =
                                    l && l < o
                                      ? await (0, h.T)(
                                          e,
                                          eu,
                                          "getContractEvents"
                                        )({
                                          abi: r,
                                          address: n,
                                          args: i,
                                          eventName: s,
                                          fromBlock: l + 1n,
                                          toBlock: o,
                                          strict: t,
                                        })
                                      : []),
                                    (l = o);
                                }
                                if (0 === a.length) return;
                                if (o) c.onLogs(a);
                                else for (let e of a) c.onLogs([e]);
                              } catch (e) {
                                u && e instanceof e6.Di && (f = !1),
                                  c.onError?.(e);
                              }
                            },
                            { emitOnBegin: !0, interval: d }
                          );
                        return async () => {
                          u &&
                            (await (0, h.T)(
                              e,
                              eS,
                              "uninstallFilter"
                            )({ filter: u })),
                            p();
                        };
                      }
                    );
                  })()
                : (() => {
                    let t = (0, eY.A)([
                        "watchContractEvent",
                        n,
                        i,
                        o,
                        e.uid,
                        s,
                        d,
                        f ?? !1,
                      ]),
                      a = !0,
                      u = () => (a = !1);
                    return e_(
                      t,
                      { onLogs: l, onError: c },
                      (t) => (
                        (async () => {
                          try {
                            let o = (() => {
                                if ("fallback" === e.transport.type) {
                                  let t = e.transport.transports.find(
                                    (e) => "webSocket" === e.config.type
                                  );
                                  return t ? t.value : e.transport;
                                }
                                return e.transport;
                              })(),
                              c = s ? N({ abi: r, eventName: s, args: i }) : [],
                              { unsubscribe: l } = await o.subscribe({
                                params: ["logs", { address: n, topics: c }],
                                onData(e) {
                                  if (!a) return;
                                  let n = e.result;
                                  try {
                                    let { eventName: e, args: i } = es({
                                        abi: r,
                                        data: n.data,
                                        topics: n.topics,
                                        strict: f,
                                      }),
                                      o = (0, ec.e)(n, {
                                        args: i,
                                        eventName: e,
                                      });
                                    t.onLogs([o]);
                                  } catch (o) {
                                    let e, r;
                                    if (
                                      o instanceof x.fo ||
                                      o instanceof x.l3
                                    ) {
                                      if (f) return;
                                      (e = o.abiItem.name),
                                        (r = o.abiItem.inputs?.some(
                                          (e) => !("name" in e && e.name)
                                        ));
                                    }
                                    let i = (0, ec.e)(n, {
                                      args: r ? [] : {},
                                      eventName: e,
                                    });
                                    t.onLogs([i]);
                                  }
                                },
                                onError(e) {
                                  t.onError?.(e);
                                },
                              });
                            (u = l), a || u();
                          } catch (e) {
                            c?.(e);
                          }
                        })(),
                        () => u()
                      )
                    );
                  })();
            })(e, t),
          watchEvent: (t) =>
            (function (
              e,
              {
                address: t,
                args: r,
                batch: n = !0,
                event: i,
                events: o,
                fromBlock: s,
                onError: a,
                onLogs: c,
                poll: l,
                pollingInterval: u = e.pollingInterval,
                strict: d,
              }
            ) {
              let f, p;
              let m =
                  void 0 !== l
                    ? l
                    : "bigint" == typeof s ||
                      ("webSocket" !== e.transport.type &&
                        ("fallback" !== e.transport.type ||
                          "webSocket" !==
                            e.transport.transports[0].config.type)),
                g = d ?? !1;
              return m
                ? e_(
                    (0, eY.A)(["watchEvent", t, r, n, e.uid, i, u, s]),
                    { onLogs: c, onError: a },
                    (a) => {
                      let c, l;
                      void 0 !== s && (c = s - 1n);
                      let d = !1,
                        f = e0(
                          async () => {
                            if (!d) {
                              try {
                                l = await (0, h.T)(
                                  e,
                                  F,
                                  "createEventFilter"
                                )({
                                  address: t,
                                  args: r,
                                  event: i,
                                  events: o,
                                  strict: g,
                                  fromBlock: s,
                                });
                              } catch {}
                              d = !0;
                              return;
                            }
                            try {
                              let s;
                              if (l)
                                s = await (0, h.T)(
                                  e,
                                  em,
                                  "getFilterChanges"
                                )({ filter: l });
                              else {
                                let n = await (0, h.T)(
                                  e,
                                  J,
                                  "getBlockNumber"
                                )({});
                                (s =
                                  c && c !== n
                                    ? await (0, h.T)(
                                        e,
                                        el,
                                        "getLogs"
                                      )({
                                        address: t,
                                        args: r,
                                        event: i,
                                        events: o,
                                        fromBlock: c + 1n,
                                        toBlock: n,
                                      })
                                    : []),
                                  (c = n);
                              }
                              if (0 === s.length) return;
                              if (n) a.onLogs(s);
                              else for (let e of s) a.onLogs([e]);
                            } catch (e) {
                              l && e instanceof e6.Di && (d = !1),
                                a.onError?.(e);
                            }
                          },
                          { emitOnBegin: !0, interval: u }
                        );
                      return async () => {
                        l &&
                          (await (0, h.T)(
                            e,
                            eS,
                            "uninstallFilter"
                          )({ filter: l })),
                          f();
                      };
                    }
                  )
                : ((f = !0),
                  (p = () => (f = !1)),
                  (async () => {
                    try {
                      let n = (() => {
                          if ("fallback" === e.transport.type) {
                            let t = e.transport.transports.find(
                              (e) => "webSocket" === e.config.type
                            );
                            return t ? t.value : e.transport;
                          }
                          return e.transport;
                        })(),
                        s = o ?? (i ? [i] : void 0),
                        l = [];
                      s &&
                        ((l = [
                          s.flatMap((e) =>
                            N({ abi: [e], eventName: e.name, args: r })
                          ),
                        ]),
                        i && (l = l[0]));
                      let { unsubscribe: u } = await n.subscribe({
                        params: ["logs", { address: t, topics: l }],
                        onData(e) {
                          if (!f) return;
                          let t = e.result;
                          try {
                            let { eventName: e, args: r } = es({
                                abi: s ?? [],
                                data: t.data,
                                topics: t.topics,
                                strict: g,
                              }),
                              n = (0, ec.e)(t, { args: r, eventName: e });
                            c([n]);
                          } catch (i) {
                            let e, r;
                            if (i instanceof x.fo || i instanceof x.l3) {
                              if (d) return;
                              (e = i.abiItem.name),
                                (r = i.abiItem.inputs?.some(
                                  (e) => !("name" in e && e.name)
                                ));
                            }
                            let n = (0, ec.e)(t, {
                              args: r ? [] : {},
                              eventName: e,
                            });
                            c([n]);
                          }
                        },
                        onError(e) {
                          a?.(e);
                        },
                      });
                      (p = u), f || p();
                    } catch (e) {
                      a?.(e);
                    }
                  })(),
                  () => p());
            })(e, t),
          watchPendingTransactions: (t) =>
            (function (
              e,
              {
                batch: t = !0,
                onError: r,
                onTransactions: n,
                poll: i,
                pollingInterval: o = e.pollingInterval,
              }
            ) {
              let s, a;
              return (void 0 !== i ? i : "webSocket" !== e.transport.type)
                ? e_(
                    (0, eY.A)(["watchPendingTransactions", e.uid, t, o]),
                    { onTransactions: n, onError: r },
                    (r) => {
                      let n;
                      let i = e0(
                        async () => {
                          try {
                            if (!n)
                              try {
                                n = await (0, h.T)(
                                  e,
                                  U,
                                  "createPendingTransactionFilter"
                                )({});
                                return;
                              } catch (e) {
                                throw (i(), e);
                              }
                            let o = await (0, h.T)(
                              e,
                              em,
                              "getFilterChanges"
                            )({ filter: n });
                            if (0 === o.length) return;
                            if (t) r.onTransactions(o);
                            else for (let e of o) r.onTransactions([e]);
                          } catch (e) {
                            r.onError?.(e);
                          }
                        },
                        { emitOnBegin: !0, interval: o }
                      );
                      return async () => {
                        n &&
                          (await (0, h.T)(
                            e,
                            eS,
                            "uninstallFilter"
                          )({ filter: n })),
                          i();
                      };
                    }
                  )
                : ((s = !0),
                  (a = () => (s = !1)),
                  (async () => {
                    try {
                      let { unsubscribe: t } = await e.transport.subscribe({
                        params: ["newPendingTransactions"],
                        onData(e) {
                          if (!s) return;
                          let t = e.result;
                          n([t]);
                        },
                        onError(e) {
                          r?.(e);
                        },
                      });
                      (a = t), s || a();
                    } catch (e) {
                      r?.(e);
                    }
                  })(),
                  () => a());
            })(e, t),
        };
      }
      function te(e, t = {}) {
        let r = (function (e, t = {}) {
          let r;
          try {
            r = e.getClient(t);
          } catch {}
          return r;
        })(e, t);
        return r?.extend(e7);
      }
      var tt = r(83961),
        tr = r(57342);
      function tn() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          t = (0, tr.U)(e);
        return (0, tt.useSyncExternalStoreWithSelector)(
          (e) =>
            (function (e, t) {
              let { onChange: r } = t;
              return e.subscribe(() => te(e), r, {
                equalityFn: (e, t) => e?.uid === t?.uid,
              });
            })(t, { onChange: e }),
          () => te(t, e),
          () => te(t, e),
          (e) => e,
          (e, t) => e?.uid === t?.uid
        );
      }
    },
    16592: (e, t, r) => {
      "use strict";
      r.d(t, { Y: () => h });
      var n = r(25848),
        i = r(98722),
        o = r(66734),
        s = r(98979);
      async function a(e, { account: t = e.account, message: r }) {
        if (!t) throw new o.T({ docsPath: "/docs/actions/wallet/signMessage" });
        let n = (0, i.J)(t);
        if (n.signMessage) return n.signMessage({ message: r });
        let a =
          "string" == typeof r
            ? (0, s.i3)(r)
            : r.raw instanceof Uint8Array
            ? (0, s.nj)(r.raw)
            : r.raw;
        return e.request(
          { method: "personal_sign", params: [a, n.address] },
          { retryCount: 0 }
        );
      }
      var c = r(43247),
        l = r(16942);
      async function u(e, t) {
        let r;
        let { account: n, connector: i, ...o } = t;
        return (
          (r =
            "object" == typeof n && "local" === n.type
              ? e.getClient()
              : await (0, l.r)(e, { account: n, connector: i })),
          (0, c.T)(r, a, "signMessage")({ ...o, ...(n ? { account: n } : {}) })
        );
      }
      var d = r(57342);
      function h() {
        var e;
        let t =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { mutation: r } = t,
          i =
            ((e = (0, d.U)(t)),
            { mutationFn: (t) => u(e, t), mutationKey: ["signMessage"] }),
          { mutate: o, mutateAsync: s, ...a } = (0, n.n)({ ...r, ...i });
        return { ...a, signMessage: o, signMessageAsync: s };
      }
    },
    96047: (e, t, r) => {
      "use strict";
      r.d(t, { R: () => h });
      var n = r(25848),
        i = r(22537),
        o = r(77434);
      async function s(e, t) {
        let { addEthereumChainParameter: r, chainId: n } = t,
          s = e.state.connections.get(t.connector?.uid ?? e.state.current);
        if (s) {
          let e = s.connector;
          if (!e.switchChain) throw new o.V({ connector: e });
          return await e.switchChain({
            addEthereumChainParameter: r,
            chainId: n,
          });
        }
        let a = e.chains.find((e) => e.id === n);
        if (!a) throw new i.nk();
        return e.setState((e) => ({ ...e, chainId: n })), a;
      }
      var a = r(36919);
      let c = [];
      function l(e) {
        let t = e.chains;
        return (0, a.b)(c, t) ? c : ((c = t), t);
      }
      var u = r(12115),
        d = r(57342);
      function h() {
        let e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { mutation: t } = e,
          r = (0, d.U)(e),
          {
            mutate: i,
            mutateAsync: o,
            ...a
          } = (0, n.n)({
            ...t,
            mutationFn: (e) => s(r, e),
            mutationKey: ["switchChain"],
          });
        return {
          ...a,
          chains: (function () {
            let e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : {},
              t = (0, d.U)(e);
            return (0, u.useSyncExternalStore)(
              (e) =>
                (function (e, t) {
                  let { onChange: r } = t;
                  return e._internal.chains.subscribe((e, t) => {
                    r(e, t);
                  });
                })(t, { onChange: e }),
              () => l(t),
              () => l(t)
            );
          })({ config: r }),
          switchChain: i,
          switchChainAsync: o,
        };
      }
    },
    95117: (e, t, r) => {
      "use strict";
      r.d(t, { x: () => N });
      var n = r(25848),
        i = r(98722),
        o = r(66734),
        s = r(74046),
        a = r(80305),
        c = r(72447),
        l = r(80477),
        u = r(31281),
        d = r(89780),
        h = r(87939),
        f = r(45757),
        p = r(90563),
        m = r(24058),
        g = r(53864),
        y = r(46140),
        b = r(41953),
        w = r(30733),
        v = r(23721),
        A = r(29665);
      let x = new y.A(128);
      async function C(e, t) {
        let {
          account: r = e.account,
          chain: n = e.chain,
          accessList: s,
          authorizationList: a,
          blobs: y,
          data: C,
          gas: E,
          gasPrice: I,
          maxFeePerBlobGas: B,
          maxFeePerGas: P,
          maxPriorityFeePerGas: k,
          nonce: S,
          value: M,
          ...O
        } = t;
        if (void 0 === r)
          throw new o.T({ docsPath: "/docs/actions/wallet/sendTransaction" });
        let N = r ? (0, i.J)(r) : null;
        try {
          (0, b.c)(t);
          let r = await (async () =>
            t.to
              ? t.to
              : a && a.length > 0
              ? await (0, u.g)({ authorization: a[0] }).catch(() => {
                  throw new l.C(
                    "`to` is required. Could not infer from `authorizationList`."
                  );
                })
              : void 0)();
          if (N?.type === "json-rpc" || null === N) {
            let t;
            null !== n &&
              ((t = await (0, c.T)(e, w.T, "getChainId")({})),
              (function ({ chain: e, currentChainId: t }) {
                if (!e) throw new d.jF();
                if (t !== e.id) throw new d.EH({ chain: e, currentChainId: t });
              })({ currentChainId: t, chain: n }));
            let i = e.chain?.formatters?.transactionRequest?.format,
              o = (i || g.Bv)({
                ...(0, m.o)(O, { format: i }),
                accessList: s,
                authorizationList: a,
                blobs: y,
                chainId: t,
                data: C,
                from: N?.address,
                gas: E,
                gasPrice: I,
                maxFeePerBlobGas: B,
                maxFeePerGas: P,
                maxPriorityFeePerGas: k,
                nonce: S,
                to: r,
                value: M,
              }),
              l = x.get(e.uid);
            try {
              return await e.request(
                {
                  method: l ? "wallet_sendTransaction" : "eth_sendTransaction",
                  params: [o],
                },
                { retryCount: 0 }
              );
            } catch (t) {
              if (!1 === l) throw t;
              if (
                "InvalidInputRpcError" === t.name ||
                "InvalidParamsRpcError" === t.name ||
                "MethodNotFoundRpcError" === t.name ||
                "MethodNotSupportedRpcError" === t.name
              )
                return await e
                  .request(
                    { method: "wallet_sendTransaction", params: [o] },
                    { retryCount: 0 }
                  )
                  .then((t) => (x.set(e.uid, !0), t))
                  .catch((r) => {
                    if (
                      "MethodNotFoundRpcError" === r.name ||
                      "MethodNotSupportedRpcError" === r.name
                    )
                      throw (x.set(e.uid, !1), t);
                    throw r;
                  });
              throw t;
            }
          }
          if (N?.type === "local") {
            let t = await (0, c.T)(
                e,
                v.f,
                "prepareTransactionRequest"
              )({
                account: N,
                accessList: s,
                authorizationList: a,
                blobs: y,
                chain: n,
                data: C,
                gas: E,
                gasPrice: I,
                maxFeePerBlobGas: B,
                maxFeePerGas: P,
                maxPriorityFeePerGas: k,
                nonce: S,
                nonceManager: N.nonceManager,
                parameters: [...v.M, "sidecars"],
                value: M,
                ...O,
                to: r,
              }),
              i = n?.serializers?.transaction,
              o = await N.signTransaction(t, { serializer: i });
            return await (0, c.T)(
              e,
              A.L,
              "sendRawTransaction"
            )({ serializedTransaction: o });
          }
          if (N?.type === "smart")
            throw new o.Z({
              metaMessages: [
                "Consider using the `sendUserOperation` Action instead.",
              ],
              docsPath: "/docs/actions/bundler/sendUserOperation",
              type: "smart",
            });
          throw new o.Z({
            docsPath: "/docs/actions/wallet/sendTransaction",
            type: N?.type,
          });
        } catch (e) {
          if (e instanceof o.Z) throw e;
          throw (function (e, { docsPath: t, ...r }) {
            let n = (() => {
              let t = (0, p.l)(e, r);
              return t instanceof h.RM ? e : t;
            })();
            return new f.$s(n, { docsPath: t, ...r });
          })(e, { ...t, account: N, chain: t.chain || void 0 });
        }
      }
      async function E(e, t) {
        let {
          abi: r,
          account: n = e.account,
          address: l,
          args: u,
          dataSuffix: d,
          functionName: h,
          ...f
        } = t;
        if (void 0 === n)
          throw new o.T({ docsPath: "/docs/contract/writeContract" });
        let p = n ? (0, i.J)(n) : null,
          m = (0, s.p)({ abi: r, args: u, functionName: h });
        try {
          return await (0, c.T)(
            e,
            C,
            "sendTransaction"
          )({
            data: `${m}${d ? d.replace("0x", "") : ""}`,
            to: l,
            account: p,
            ...f,
          });
        } catch (e) {
          throw (0, a.j)(e, {
            abi: r,
            address: l,
            args: u,
            docsPath: "/docs/contract/writeContract",
            functionName: h,
            sender: p?.address,
          });
        }
      }
      var I = r(43247),
        B = r(23454),
        P = r(16942),
        k = r(23729);
      async function S(e, t) {
        let r;
        let { abi: n, chainId: i, connector: o, ...s } = t;
        r = t.account
          ? t.account
          : (await (0, P.r)(e, { chainId: i, connector: o })).account;
        let a = e.getClient({ chainId: i }),
          c = (0, I.T)(a, k.v, "simulateContract"),
          { result: l, request: u } = await c({ ...s, abi: n, account: r });
        return {
          chainId: a.chain.id,
          result: l,
          request: { __mode: "prepared", ...u, chainId: i },
        };
      }
      async function M(e, t) {
        let r, n;
        let { account: i, chainId: o, connector: s, __mode: a, ...c } = t;
        r =
          "object" == typeof i && i?.type === "local"
            ? e.getClient({ chainId: o })
            : await (0, P.r)(e, {
                account: i ?? void 0,
                chainId: o,
                connector: s,
              });
        let { connector: l } = (0, B.s)(e);
        if ("prepared" === a || l?.supportsSimulation) n = c;
        else {
          let { request: t } = await S(e, { ...c, account: i, chainId: o });
          n = t;
        }
        let u = (0, I.T)(r, E, "writeContract");
        return await u({
          ...n,
          ...(i ? { account: i } : {}),
          chain: o ? { id: o } : null,
        });
      }
      var O = r(57342);
      function N() {
        var e;
        let t =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          { mutation: r } = t,
          i =
            ((e = (0, O.U)(t)),
            { mutationFn: (t) => M(e, t), mutationKey: ["writeContract"] }),
          { mutate: o, mutateAsync: s, ...a } = (0, n.n)({ ...r, ...i });
        return { ...a, writeContract: o, writeContractAsync: s };
      }
    },
    97489: (e, t, r) => {
      "use strict";
      r.d(t, { IT: () => o });
      var n = r(547),
        i = r(23905);
      function o(e) {
        let t = (0, n.I)({ ...e, queryKeyHashFn: i.Zi });
        return (t.queryKey = e.queryKey), t;
      }
    },
  },
]);
