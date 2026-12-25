(() => {
  var rp = Object.create;
  var rc = Object.defineProperty;
  var np = Object.getOwnPropertyDescriptor;
  var sp = Object.getOwnPropertyNames;
  var ip = Object.getPrototypeOf,
    ap = Object.prototype.hasOwnProperty;
  var uu = (r) => {
    throw TypeError(r);
  };
  var op = (r, e, t) =>
    e in r
      ? rc(r, e, { enumerable: !0, configurable: !0, writable: !0, value: t })
      : (r[e] = t);
  var cp = (r, e) => () => (
      e || r((e = { exports: {} }).exports, e),
      e.exports
    ),
    fp = (r, e) => {
      for (var t in e) rc(r, t, { get: e[t], enumerable: !0 });
    },
    lp = (r, e, t, n) => {
      if ((e && typeof e == "object") || typeof e == "function")
        for (let s of sp(e))
          !ap.call(r, s) &&
            s !== t &&
            rc(r, s, {
              get: () => e[s],
              enumerable: !(n = np(e, s)) || n.enumerable,
            });
      return r;
    };
  var up = (r, e, t) => (
    (t = r != null ? rp(ip(r)) : {}),
    lp(
      e || !r || !r.__esModule
        ? rc(t, "default", { value: r, enumerable: !0 })
        : t,
      r,
    )
  );
  var g = (r, e, t) => op(r, typeof e != "symbol" ? e + "" : e, t),
    tf = (r, e, t) => e.has(r) || uu("Cannot " + t);
  var l = (r, e, t) => (
      tf(r, e, "read from private field"),
      t ? t.call(r) : e.get(r)
    ),
    v = (r, e, t) =>
      e.has(r)
        ? uu("Cannot add the same private member more than once")
        : e instanceof WeakSet
          ? e.add(r)
          : e.set(r, t),
    h = (r, e, t, n) => (
      tf(r, e, "write to private field"),
      n ? n.call(r, t) : e.set(r, t),
      t
    ),
    L = (r, e, t) => (tf(r, e, "access private method"), t);
  var as = (r, e, t, n) => ({
    set _(s) {
      h(r, e, s, t);
    },
    get _() {
      return l(r, e, n);
    },
  });
  var zx = cp((Kx, Jx) => {
    var Qx = (function () {
      var r = function (B, C) {
        var S = 236,
          k = 17,
          A = B,
          I = t[C],
          y = null,
          m = 0,
          U = null,
          P = [],
          F = {},
          Y = function (M, H) {
            ((m = A * 4 + 17),
              (y = (function (O) {
                for (var _ = new Array(O), V = 0; V < O; V += 1) {
                  _[V] = new Array(O);
                  for (var $ = 0; $ < O; $ += 1) _[V][$] = null;
                }
                return _;
              })(m)),
              X(0, 0),
              X(m - 7, 0),
              X(0, m - 7),
              Z(),
              K(),
              se(M, H),
              A >= 7 && ie(M),
              U == null && (U = Qe(A, I, P)),
              le(U, H));
          },
          X = function (M, H) {
            for (var O = -1; O <= 7; O += 1)
              if (!(M + O <= -1 || m <= M + O))
                for (var _ = -1; _ <= 7; _ += 1)
                  H + _ <= -1 ||
                    m <= H + _ ||
                    ((0 <= O && O <= 6 && (_ == 0 || _ == 6)) ||
                    (0 <= _ && _ <= 6 && (O == 0 || O == 6)) ||
                    (2 <= O && O <= 4 && 2 <= _ && _ <= 4)
                      ? (y[M + O][H + _] = !0)
                      : (y[M + O][H + _] = !1));
          },
          G = function () {
            for (var M = 0, H = 0, O = 0; O < 8; O += 1) {
              Y(!0, O);
              var _ = s.getLostPoint(F);
              (O == 0 || M > _) && ((M = _), (H = O));
            }
            return H;
          },
          K = function () {
            for (var M = 8; M < m - 8; M += 1)
              y[M][6] == null && (y[M][6] = M % 2 == 0);
            for (var H = 8; H < m - 8; H += 1)
              y[6][H] == null && (y[6][H] = H % 2 == 0);
          },
          Z = function () {
            for (var M = s.getPatternPosition(A), H = 0; H < M.length; H += 1)
              for (var O = 0; O < M.length; O += 1) {
                var _ = M[H],
                  V = M[O];
                if (y[_][V] == null)
                  for (var $ = -2; $ <= 2; $ += 1)
                    for (var re = -2; re <= 2; re += 1)
                      $ == -2 ||
                      $ == 2 ||
                      re == -2 ||
                      re == 2 ||
                      ($ == 0 && re == 0)
                        ? (y[_ + $][V + re] = !0)
                        : (y[_ + $][V + re] = !1);
              }
          },
          ie = function (M) {
            for (var H = s.getBCHTypeNumber(A), O = 0; O < 18; O += 1) {
              var _ = !M && ((H >> O) & 1) == 1;
              y[Math.floor(O / 3)][(O % 3) + m - 8 - 3] = _;
            }
            for (var O = 0; O < 18; O += 1) {
              var _ = !M && ((H >> O) & 1) == 1;
              y[(O % 3) + m - 8 - 3][Math.floor(O / 3)] = _;
            }
          },
          se = function (M, H) {
            for (
              var O = (I << 3) | H, _ = s.getBCHTypeInfo(O), V = 0;
              V < 15;
              V += 1
            ) {
              var $ = !M && ((_ >> V) & 1) == 1;
              V < 6
                ? (y[V][8] = $)
                : V < 8
                  ? (y[V + 1][8] = $)
                  : (y[m - 15 + V][8] = $);
            }
            for (var V = 0; V < 15; V += 1) {
              var $ = !M && ((_ >> V) & 1) == 1;
              V < 8
                ? (y[8][m - V - 1] = $)
                : V < 9
                  ? (y[8][15 - V - 1 + 1] = $)
                  : (y[8][15 - V - 1] = $);
            }
            y[m - 8][8] = !M;
          },
          le = function (M, H) {
            for (
              var O = -1,
                _ = m - 1,
                V = 7,
                $ = 0,
                re = s.getMaskFunction(H),
                q = m - 1;
              q > 0;
              q -= 2
            )
              for (q == 6 && (q -= 1); ;) {
                for (var he = 0; he < 2; he += 1)
                  if (y[_][q - he] == null) {
                    var Ne = !1;
                    $ < M.length && (Ne = ((M[$] >>> V) & 1) == 1);
                    var ne = re(_, q - he);
                    (ne && (Ne = !Ne),
                      (y[_][q - he] = Ne),
                      (V -= 1),
                      V == -1 && (($ += 1), (V = 7)));
                  }
                if (((_ += O), _ < 0 || m <= _)) {
                  ((_ -= O), (O = -O));
                  break;
                }
              }
          },
          we = function (M, H) {
            for (
              var O = 0,
                _ = 0,
                V = 0,
                $ = new Array(H.length),
                re = new Array(H.length),
                q = 0;
              q < H.length;
              q += 1
            ) {
              var he = H[q].dataCount,
                Ne = H[q].totalCount - he;
              ((_ = Math.max(_, he)),
                (V = Math.max(V, Ne)),
                ($[q] = new Array(he)));
              for (var ne = 0; ne < $[q].length; ne += 1)
                $[q][ne] = 255 & M.getBuffer()[ne + O];
              O += he;
              var at = s.getErrorCorrectPolynomial(Ne),
                Ot = a($[q], at.getLength() - 1),
                cu = Ot.mod(at);
              re[q] = new Array(at.getLength() - 1);
              for (var ne = 0; ne < re[q].length; ne += 1) {
                var fu = ne + cu.getLength() - re[q].length;
                re[q][ne] = fu >= 0 ? cu.getAt(fu) : 0;
              }
            }
            for (var lu = 0, ne = 0; ne < H.length; ne += 1)
              lu += H[ne].totalCount;
            for (var ef = new Array(lu), tc = 0, ne = 0; ne < _; ne += 1)
              for (var q = 0; q < H.length; q += 1)
                ne < $[q].length && ((ef[tc] = $[q][ne]), (tc += 1));
            for (var ne = 0; ne < V; ne += 1)
              for (var q = 0; q < H.length; q += 1)
                ne < re[q].length && ((ef[tc] = re[q][ne]), (tc += 1));
            return ef;
          },
          Qe = function (M, H, O) {
            for (
              var _ = o.getRSBlocks(M, H), V = c(), $ = 0;
              $ < O.length;
              $ += 1
            ) {
              var re = O[$];
              (V.put(re.getMode(), 4),
                V.put(re.getLength(), s.getLengthInBits(re.getMode(), M)),
                re.write(V));
            }
            for (var q = 0, $ = 0; $ < _.length; $ += 1) q += _[$].dataCount;
            if (V.getLengthInBits() > q * 8)
              throw (
                "code length overflow. (" +
                V.getLengthInBits() +
                ">" +
                q * 8 +
                ")"
              );
            for (
              V.getLengthInBits() + 4 <= q * 8 && V.put(0, 4);
              V.getLengthInBits() % 8 != 0;
            )
              V.putBit(!1);
            for (
              ;
              !(
                V.getLengthInBits() >= q * 8 ||
                (V.put(S, 8), V.getLengthInBits() >= q * 8)
              );
            )
              V.put(k, 8);
            return we(V, _);
          };
        ((F.addData = function (M, H) {
          H = H || "Byte";
          var O = null;
          switch (H) {
            case "Numeric":
              O = f(M);
              break;
            case "Alphanumeric":
              O = u(M);
              break;
            case "Byte":
              O = d(M);
              break;
            case "Kanji":
              O = p(M);
              break;
            default:
              throw "mode:" + H;
          }
          (P.push(O), (U = null));
        }),
          (F.isDark = function (M, H) {
            if (M < 0 || m <= M || H < 0 || m <= H) throw M + "," + H;
            return y[M][H];
          }),
          (F.getModuleCount = function () {
            return m;
          }),
          (F.make = function () {
            if (A < 1) {
              for (var M = 1; M < 40; M++) {
                for (
                  var H = o.getRSBlocks(M, I), O = c(), _ = 0;
                  _ < P.length;
                  _++
                ) {
                  var V = P[_];
                  (O.put(V.getMode(), 4),
                    O.put(V.getLength(), s.getLengthInBits(V.getMode(), M)),
                    V.write(O));
                }
                for (var $ = 0, _ = 0; _ < H.length; _++) $ += H[_].dataCount;
                if (O.getLengthInBits() <= $ * 8) break;
              }
              A = M;
            }
            Y(!1, G());
          }),
          (F.createTableTag = function (M, H) {
            ((M = M || 2), (H = typeof H > "u" ? M * 4 : H));
            var O = "";
            ((O += '<table style="'),
              (O += " border-width: 0px; border-style: none;"),
              (O += " border-collapse: collapse;"),
              (O += " padding: 0px; margin: " + H + "px;"),
              (O += '">'),
              (O += "<tbody>"));
            for (var _ = 0; _ < F.getModuleCount(); _ += 1) {
              O += "<tr>";
              for (var V = 0; V < F.getModuleCount(); V += 1)
                ((O += '<td style="'),
                  (O += " border-width: 0px; border-style: none;"),
                  (O += " border-collapse: collapse;"),
                  (O += " padding: 0px; margin: 0px;"),
                  (O += " width: " + M + "px;"),
                  (O += " height: " + M + "px;"),
                  (O += " background-color: "),
                  (O += F.isDark(_, V) ? "#000000" : "#ffffff"),
                  (O += ";"),
                  (O += '"/>'));
              O += "</tr>";
            }
            return ((O += "</tbody>"), (O += "</table>"), O);
          }),
          (F.createSvgTag = function (M, H, O, _) {
            var V = {};
            (typeof arguments[0] == "object" &&
              ((V = arguments[0]),
              (M = V.cellSize),
              (H = V.margin),
              (O = V.alt),
              (_ = V.title)),
              (M = M || 2),
              (H = typeof H > "u" ? M * 4 : H),
              (O = typeof O == "string" ? { text: O } : O || {}),
              (O.text = O.text || null),
              (O.id = O.text ? O.id || "qrcode-description" : null),
              (_ = typeof _ == "string" ? { text: _ } : _ || {}),
              (_.text = _.text || null),
              (_.id = _.text ? _.id || "qrcode-title" : null));
            var $ = F.getModuleCount() * M + H * 2,
              re,
              q,
              he,
              Ne,
              ne = "",
              at;
            for (
              at = "l" + M + ",0 0," + M + " -" + M + ",0 0,-" + M + "z ",
                ne += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',
                ne += V.scalable
                  ? ""
                  : ' width="' + $ + 'px" height="' + $ + 'px"',
                ne += ' viewBox="0 0 ' + $ + " " + $ + '" ',
                ne += ' preserveAspectRatio="xMinYMin meet"',
                ne +=
                  _.text || O.text
                    ? ' role="img" aria-labelledby="' +
                      it([_.id, O.id].join(" ").trim()) +
                      '"'
                    : "",
                ne += ">",
                ne += _.text
                  ? '<title id="' + it(_.id) + '">' + it(_.text) + "</title>"
                  : "",
                ne += O.text
                  ? '<description id="' +
                    it(O.id) +
                    '">' +
                    it(O.text) +
                    "</description>"
                  : "",
                ne +=
                  '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',
                ne += '<path d="',
                he = 0;
              he < F.getModuleCount();
              he += 1
            )
              for (Ne = he * M + H, re = 0; re < F.getModuleCount(); re += 1)
                F.isDark(he, re) &&
                  ((q = re * M + H), (ne += "M" + q + "," + Ne + at));
            return (
              (ne += '" stroke="transparent" fill="black"/>'),
              (ne += "</svg>"),
              ne
            );
          }),
          (F.createDataURL = function (M, H) {
            ((M = M || 2), (H = typeof H > "u" ? M * 4 : H));
            var O = F.getModuleCount() * M + H * 2,
              _ = H,
              V = O - H;
            return R(O, O, function ($, re) {
              if (_ <= $ && $ < V && _ <= re && re < V) {
                var q = Math.floor(($ - _) / M),
                  he = Math.floor((re - _) / M);
                return F.isDark(he, q) ? 0 : 1;
              } else return 1;
            });
          }),
          (F.createImgTag = function (M, H, O) {
            ((M = M || 2), (H = typeof H > "u" ? M * 4 : H));
            var _ = F.getModuleCount() * M + H * 2,
              V = "";
            return (
              (V += "<img"),
              (V += ' src="'),
              (V += F.createDataURL(M, H)),
              (V += '"'),
              (V += ' width="'),
              (V += _),
              (V += '"'),
              (V += ' height="'),
              (V += _),
              (V += '"'),
              O && ((V += ' alt="'), (V += it(O)), (V += '"')),
              (V += "/>"),
              V
            );
          }));
        var it = function (M) {
            for (var H = "", O = 0; O < M.length; O += 1) {
              var _ = M.charAt(O);
              switch (_) {
                case "<":
                  H += "&lt;";
                  break;
                case ">":
                  H += "&gt;";
                  break;
                case "&":
                  H += "&amp;";
                  break;
                case '"':
                  H += "&quot;";
                  break;
                default:
                  H += _;
                  break;
              }
            }
            return H;
          },
          mr = function (M) {
            var H = 1;
            M = typeof M > "u" ? H * 2 : M;
            var O = F.getModuleCount() * H + M * 2,
              _ = M,
              V = O - M,
              $,
              re,
              q,
              he,
              Ne,
              ne = {
                "\u2588\u2588": "\u2588",
                "\u2588 ": "\u2580",
                " \u2588": "\u2584",
                "  ": " ",
              },
              at = {
                "\u2588\u2588": "\u2580",
                "\u2588 ": "\u2580",
                " \u2588": " ",
                "  ": " ",
              },
              Ot = "";
            for ($ = 0; $ < O; $ += 2) {
              for (
                q = Math.floor(($ - _) / H),
                  he = Math.floor(($ + 1 - _) / H),
                  re = 0;
                re < O;
                re += 1
              )
                ((Ne = "\u2588"),
                  _ <= re &&
                    re < V &&
                    _ <= $ &&
                    $ < V &&
                    F.isDark(q, Math.floor((re - _) / H)) &&
                    (Ne = " "),
                  _ <= re &&
                  re < V &&
                  _ <= $ + 1 &&
                  $ + 1 < V &&
                  F.isDark(he, Math.floor((re - _) / H))
                    ? (Ne += " ")
                    : (Ne += "\u2588"),
                  (Ot += M < 1 && $ + 1 >= V ? at[Ne] : ne[Ne]));
              Ot += `
`;
            }
            return O % 2 && M > 0
              ? Ot.substring(0, Ot.length - O - 1) + Array(O + 1).join("\u2580")
              : Ot.substring(0, Ot.length - 1);
          };
        return (
          (F.createASCII = function (M, H) {
            if (((M = M || 1), M < 2)) return mr(H);
            ((M -= 1), (H = typeof H > "u" ? M * 2 : H));
            var O = F.getModuleCount() * M + H * 2,
              _ = H,
              V = O - H,
              $,
              re,
              q,
              he,
              Ne = Array(M + 1).join("\u2588\u2588"),
              ne = Array(M + 1).join("  "),
              at = "",
              Ot = "";
            for ($ = 0; $ < O; $ += 1) {
              for (
                q = Math.floor(($ - _) / M), Ot = "", re = 0;
                re < O;
                re += 1
              )
                ((he = 1),
                  _ <= re &&
                    re < V &&
                    _ <= $ &&
                    $ < V &&
                    F.isDark(q, Math.floor((re - _) / M)) &&
                    (he = 0),
                  (Ot += he ? Ne : ne));
              for (q = 0; q < M; q += 1)
                at +=
                  Ot +
                  `
`;
            }
            return at.substring(0, at.length - 1);
          }),
          (F.renderTo2dContext = function (M, H) {
            H = H || 2;
            for (var O = F.getModuleCount(), _ = 0; _ < O; _++)
              for (var V = 0; V < O; V++)
                ((M.fillStyle = F.isDark(_, V) ? "black" : "white"),
                  M.fillRect(_ * H, V * H, H, H));
          }),
          F
        );
      };
      ((r.stringToBytesFuncs = {
        default: function (B) {
          for (var C = [], S = 0; S < B.length; S += 1) {
            var k = B.charCodeAt(S);
            C.push(k & 255);
          }
          return C;
        },
      }),
        (r.stringToBytes = r.stringToBytesFuncs.default),
        (r.createStringToBytes = function (B, C) {
          var S = (function () {
              for (
                var A = w(B),
                  I = function () {
                    var K = A.read();
                    if (K == -1) throw "eof";
                    return K;
                  },
                  y = 0,
                  m = {};
                ;
              ) {
                var U = A.read();
                if (U == -1) break;
                var P = I(),
                  F = I(),
                  Y = I(),
                  X = String.fromCharCode((U << 8) | P),
                  G = (F << 8) | Y;
                ((m[X] = G), (y += 1));
              }
              if (y != C) throw y + " != " + C;
              return m;
            })(),
            k = 63;
          return function (A) {
            for (var I = [], y = 0; y < A.length; y += 1) {
              var m = A.charCodeAt(y);
              if (m < 128) I.push(m);
              else {
                var U = S[A.charAt(y)];
                typeof U == "number"
                  ? (U & 255) == U
                    ? I.push(U)
                    : (I.push(U >>> 8), I.push(U & 255))
                  : I.push(k);
              }
            }
            return I;
          };
        }));
      var e = {
          MODE_NUMBER: 1,
          MODE_ALPHA_NUM: 2,
          MODE_8BIT_BYTE: 4,
          MODE_KANJI: 8,
        },
        t = { L: 1, M: 0, Q: 3, H: 2 },
        n = {
          PATTERN000: 0,
          PATTERN001: 1,
          PATTERN010: 2,
          PATTERN011: 3,
          PATTERN100: 4,
          PATTERN101: 5,
          PATTERN110: 6,
          PATTERN111: 7,
        },
        s = (function () {
          var B = [
              [],
              [6, 18],
              [6, 22],
              [6, 26],
              [6, 30],
              [6, 34],
              [6, 22, 38],
              [6, 24, 42],
              [6, 26, 46],
              [6, 28, 50],
              [6, 30, 54],
              [6, 32, 58],
              [6, 34, 62],
              [6, 26, 46, 66],
              [6, 26, 48, 70],
              [6, 26, 50, 74],
              [6, 30, 54, 78],
              [6, 30, 56, 82],
              [6, 30, 58, 86],
              [6, 34, 62, 90],
              [6, 28, 50, 72, 94],
              [6, 26, 50, 74, 98],
              [6, 30, 54, 78, 102],
              [6, 28, 54, 80, 106],
              [6, 32, 58, 84, 110],
              [6, 30, 58, 86, 114],
              [6, 34, 62, 90, 118],
              [6, 26, 50, 74, 98, 122],
              [6, 30, 54, 78, 102, 126],
              [6, 26, 52, 78, 104, 130],
              [6, 30, 56, 82, 108, 134],
              [6, 34, 60, 86, 112, 138],
              [6, 30, 58, 86, 114, 142],
              [6, 34, 62, 90, 118, 146],
              [6, 30, 54, 78, 102, 126, 150],
              [6, 24, 50, 76, 102, 128, 154],
              [6, 28, 54, 80, 106, 132, 158],
              [6, 32, 58, 84, 110, 136, 162],
              [6, 26, 54, 82, 110, 138, 166],
              [6, 30, 58, 86, 114, 142, 170],
            ],
            C = 1335,
            S = 7973,
            k = 21522,
            A = {},
            I = function (y) {
              for (var m = 0; y != 0;) ((m += 1), (y >>>= 1));
              return m;
            };
          return (
            (A.getBCHTypeInfo = function (y) {
              for (var m = y << 10; I(m) - I(C) >= 0;) m ^= C << (I(m) - I(C));
              return ((y << 10) | m) ^ k;
            }),
            (A.getBCHTypeNumber = function (y) {
              for (var m = y << 12; I(m) - I(S) >= 0;) m ^= S << (I(m) - I(S));
              return (y << 12) | m;
            }),
            (A.getPatternPosition = function (y) {
              return B[y - 1];
            }),
            (A.getMaskFunction = function (y) {
              switch (y) {
                case n.PATTERN000:
                  return function (m, U) {
                    return (m + U) % 2 == 0;
                  };
                case n.PATTERN001:
                  return function (m, U) {
                    return m % 2 == 0;
                  };
                case n.PATTERN010:
                  return function (m, U) {
                    return U % 3 == 0;
                  };
                case n.PATTERN011:
                  return function (m, U) {
                    return (m + U) % 3 == 0;
                  };
                case n.PATTERN100:
                  return function (m, U) {
                    return (Math.floor(m / 2) + Math.floor(U / 3)) % 2 == 0;
                  };
                case n.PATTERN101:
                  return function (m, U) {
                    return ((m * U) % 2) + ((m * U) % 3) == 0;
                  };
                case n.PATTERN110:
                  return function (m, U) {
                    return (((m * U) % 2) + ((m * U) % 3)) % 2 == 0;
                  };
                case n.PATTERN111:
                  return function (m, U) {
                    return (((m * U) % 3) + ((m + U) % 2)) % 2 == 0;
                  };
                default:
                  throw "bad maskPattern:" + y;
              }
            }),
            (A.getErrorCorrectPolynomial = function (y) {
              for (var m = a([1], 0), U = 0; U < y; U += 1)
                m = m.multiply(a([1, i.gexp(U)], 0));
              return m;
            }),
            (A.getLengthInBits = function (y, m) {
              if (1 <= m && m < 10)
                switch (y) {
                  case e.MODE_NUMBER:
                    return 10;
                  case e.MODE_ALPHA_NUM:
                    return 9;
                  case e.MODE_8BIT_BYTE:
                    return 8;
                  case e.MODE_KANJI:
                    return 8;
                  default:
                    throw "mode:" + y;
                }
              else if (m < 27)
                switch (y) {
                  case e.MODE_NUMBER:
                    return 12;
                  case e.MODE_ALPHA_NUM:
                    return 11;
                  case e.MODE_8BIT_BYTE:
                    return 16;
                  case e.MODE_KANJI:
                    return 10;
                  default:
                    throw "mode:" + y;
                }
              else if (m < 41)
                switch (y) {
                  case e.MODE_NUMBER:
                    return 14;
                  case e.MODE_ALPHA_NUM:
                    return 13;
                  case e.MODE_8BIT_BYTE:
                    return 16;
                  case e.MODE_KANJI:
                    return 12;
                  default:
                    throw "mode:" + y;
                }
              else throw "type:" + m;
            }),
            (A.getLostPoint = function (y) {
              for (var m = y.getModuleCount(), U = 0, P = 0; P < m; P += 1)
                for (var F = 0; F < m; F += 1) {
                  for (var Y = 0, X = y.isDark(P, F), G = -1; G <= 1; G += 1)
                    if (!(P + G < 0 || m <= P + G))
                      for (var K = -1; K <= 1; K += 1)
                        F + K < 0 ||
                          m <= F + K ||
                          (G == 0 && K == 0) ||
                          (X == y.isDark(P + G, F + K) && (Y += 1));
                  Y > 5 && (U += 3 + Y - 5);
                }
              for (var P = 0; P < m - 1; P += 1)
                for (var F = 0; F < m - 1; F += 1) {
                  var Z = 0;
                  (y.isDark(P, F) && (Z += 1),
                    y.isDark(P + 1, F) && (Z += 1),
                    y.isDark(P, F + 1) && (Z += 1),
                    y.isDark(P + 1, F + 1) && (Z += 1),
                    (Z == 0 || Z == 4) && (U += 3));
                }
              for (var P = 0; P < m; P += 1)
                for (var F = 0; F < m - 6; F += 1)
                  y.isDark(P, F) &&
                    !y.isDark(P, F + 1) &&
                    y.isDark(P, F + 2) &&
                    y.isDark(P, F + 3) &&
                    y.isDark(P, F + 4) &&
                    !y.isDark(P, F + 5) &&
                    y.isDark(P, F + 6) &&
                    (U += 40);
              for (var F = 0; F < m; F += 1)
                for (var P = 0; P < m - 6; P += 1)
                  y.isDark(P, F) &&
                    !y.isDark(P + 1, F) &&
                    y.isDark(P + 2, F) &&
                    y.isDark(P + 3, F) &&
                    y.isDark(P + 4, F) &&
                    !y.isDark(P + 5, F) &&
                    y.isDark(P + 6, F) &&
                    (U += 40);
              for (var ie = 0, F = 0; F < m; F += 1)
                for (var P = 0; P < m; P += 1) y.isDark(P, F) && (ie += 1);
              var se = Math.abs((100 * ie) / m / m - 50) / 5;
              return ((U += se * 10), U);
            }),
            A
          );
        })(),
        i = (function () {
          for (var B = new Array(256), C = new Array(256), S = 0; S < 8; S += 1)
            B[S] = 1 << S;
          for (var S = 8; S < 256; S += 1)
            B[S] = B[S - 4] ^ B[S - 5] ^ B[S - 6] ^ B[S - 8];
          for (var S = 0; S < 255; S += 1) C[B[S]] = S;
          var k = {};
          return (
            (k.glog = function (A) {
              if (A < 1) throw "glog(" + A + ")";
              return C[A];
            }),
            (k.gexp = function (A) {
              for (; A < 0;) A += 255;
              for (; A >= 256;) A -= 255;
              return B[A];
            }),
            k
          );
        })();
      function a(B, C) {
        if (typeof B.length > "u") throw B.length + "/" + C;
        var S = (function () {
            for (var A = 0; A < B.length && B[A] == 0;) A += 1;
            for (
              var I = new Array(B.length - A + C), y = 0;
              y < B.length - A;
              y += 1
            )
              I[y] = B[y + A];
            return I;
          })(),
          k = {};
        return (
          (k.getAt = function (A) {
            return S[A];
          }),
          (k.getLength = function () {
            return S.length;
          }),
          (k.multiply = function (A) {
            for (
              var I = new Array(k.getLength() + A.getLength() - 1), y = 0;
              y < k.getLength();
              y += 1
            )
              for (var m = 0; m < A.getLength(); m += 1)
                I[y + m] ^= i.gexp(i.glog(k.getAt(y)) + i.glog(A.getAt(m)));
            return a(I, 0);
          }),
          (k.mod = function (A) {
            if (k.getLength() - A.getLength() < 0) return k;
            for (
              var I = i.glog(k.getAt(0)) - i.glog(A.getAt(0)),
                y = new Array(k.getLength()),
                m = 0;
              m < k.getLength();
              m += 1
            )
              y[m] = k.getAt(m);
            for (var m = 0; m < A.getLength(); m += 1)
              y[m] ^= i.gexp(i.glog(A.getAt(m)) + I);
            return a(y, 0).mod(A);
          }),
          k
        );
      }
      var o = (function () {
          var B = [
              [1, 26, 19],
              [1, 26, 16],
              [1, 26, 13],
              [1, 26, 9],
              [1, 44, 34],
              [1, 44, 28],
              [1, 44, 22],
              [1, 44, 16],
              [1, 70, 55],
              [1, 70, 44],
              [2, 35, 17],
              [2, 35, 13],
              [1, 100, 80],
              [2, 50, 32],
              [2, 50, 24],
              [4, 25, 9],
              [1, 134, 108],
              [2, 67, 43],
              [2, 33, 15, 2, 34, 16],
              [2, 33, 11, 2, 34, 12],
              [2, 86, 68],
              [4, 43, 27],
              [4, 43, 19],
              [4, 43, 15],
              [2, 98, 78],
              [4, 49, 31],
              [2, 32, 14, 4, 33, 15],
              [4, 39, 13, 1, 40, 14],
              [2, 121, 97],
              [2, 60, 38, 2, 61, 39],
              [4, 40, 18, 2, 41, 19],
              [4, 40, 14, 2, 41, 15],
              [2, 146, 116],
              [3, 58, 36, 2, 59, 37],
              [4, 36, 16, 4, 37, 17],
              [4, 36, 12, 4, 37, 13],
              [2, 86, 68, 2, 87, 69],
              [4, 69, 43, 1, 70, 44],
              [6, 43, 19, 2, 44, 20],
              [6, 43, 15, 2, 44, 16],
              [4, 101, 81],
              [1, 80, 50, 4, 81, 51],
              [4, 50, 22, 4, 51, 23],
              [3, 36, 12, 8, 37, 13],
              [2, 116, 92, 2, 117, 93],
              [6, 58, 36, 2, 59, 37],
              [4, 46, 20, 6, 47, 21],
              [7, 42, 14, 4, 43, 15],
              [4, 133, 107],
              [8, 59, 37, 1, 60, 38],
              [8, 44, 20, 4, 45, 21],
              [12, 33, 11, 4, 34, 12],
              [3, 145, 115, 1, 146, 116],
              [4, 64, 40, 5, 65, 41],
              [11, 36, 16, 5, 37, 17],
              [11, 36, 12, 5, 37, 13],
              [5, 109, 87, 1, 110, 88],
              [5, 65, 41, 5, 66, 42],
              [5, 54, 24, 7, 55, 25],
              [11, 36, 12, 7, 37, 13],
              [5, 122, 98, 1, 123, 99],
              [7, 73, 45, 3, 74, 46],
              [15, 43, 19, 2, 44, 20],
              [3, 45, 15, 13, 46, 16],
              [1, 135, 107, 5, 136, 108],
              [10, 74, 46, 1, 75, 47],
              [1, 50, 22, 15, 51, 23],
              [2, 42, 14, 17, 43, 15],
              [5, 150, 120, 1, 151, 121],
              [9, 69, 43, 4, 70, 44],
              [17, 50, 22, 1, 51, 23],
              [2, 42, 14, 19, 43, 15],
              [3, 141, 113, 4, 142, 114],
              [3, 70, 44, 11, 71, 45],
              [17, 47, 21, 4, 48, 22],
              [9, 39, 13, 16, 40, 14],
              [3, 135, 107, 5, 136, 108],
              [3, 67, 41, 13, 68, 42],
              [15, 54, 24, 5, 55, 25],
              [15, 43, 15, 10, 44, 16],
              [4, 144, 116, 4, 145, 117],
              [17, 68, 42],
              [17, 50, 22, 6, 51, 23],
              [19, 46, 16, 6, 47, 17],
              [2, 139, 111, 7, 140, 112],
              [17, 74, 46],
              [7, 54, 24, 16, 55, 25],
              [34, 37, 13],
              [4, 151, 121, 5, 152, 122],
              [4, 75, 47, 14, 76, 48],
              [11, 54, 24, 14, 55, 25],
              [16, 45, 15, 14, 46, 16],
              [6, 147, 117, 4, 148, 118],
              [6, 73, 45, 14, 74, 46],
              [11, 54, 24, 16, 55, 25],
              [30, 46, 16, 2, 47, 17],
              [8, 132, 106, 4, 133, 107],
              [8, 75, 47, 13, 76, 48],
              [7, 54, 24, 22, 55, 25],
              [22, 45, 15, 13, 46, 16],
              [10, 142, 114, 2, 143, 115],
              [19, 74, 46, 4, 75, 47],
              [28, 50, 22, 6, 51, 23],
              [33, 46, 16, 4, 47, 17],
              [8, 152, 122, 4, 153, 123],
              [22, 73, 45, 3, 74, 46],
              [8, 53, 23, 26, 54, 24],
              [12, 45, 15, 28, 46, 16],
              [3, 147, 117, 10, 148, 118],
              [3, 73, 45, 23, 74, 46],
              [4, 54, 24, 31, 55, 25],
              [11, 45, 15, 31, 46, 16],
              [7, 146, 116, 7, 147, 117],
              [21, 73, 45, 7, 74, 46],
              [1, 53, 23, 37, 54, 24],
              [19, 45, 15, 26, 46, 16],
              [5, 145, 115, 10, 146, 116],
              [19, 75, 47, 10, 76, 48],
              [15, 54, 24, 25, 55, 25],
              [23, 45, 15, 25, 46, 16],
              [13, 145, 115, 3, 146, 116],
              [2, 74, 46, 29, 75, 47],
              [42, 54, 24, 1, 55, 25],
              [23, 45, 15, 28, 46, 16],
              [17, 145, 115],
              [10, 74, 46, 23, 75, 47],
              [10, 54, 24, 35, 55, 25],
              [19, 45, 15, 35, 46, 16],
              [17, 145, 115, 1, 146, 116],
              [14, 74, 46, 21, 75, 47],
              [29, 54, 24, 19, 55, 25],
              [11, 45, 15, 46, 46, 16],
              [13, 145, 115, 6, 146, 116],
              [14, 74, 46, 23, 75, 47],
              [44, 54, 24, 7, 55, 25],
              [59, 46, 16, 1, 47, 17],
              [12, 151, 121, 7, 152, 122],
              [12, 75, 47, 26, 76, 48],
              [39, 54, 24, 14, 55, 25],
              [22, 45, 15, 41, 46, 16],
              [6, 151, 121, 14, 152, 122],
              [6, 75, 47, 34, 76, 48],
              [46, 54, 24, 10, 55, 25],
              [2, 45, 15, 64, 46, 16],
              [17, 152, 122, 4, 153, 123],
              [29, 74, 46, 14, 75, 47],
              [49, 54, 24, 10, 55, 25],
              [24, 45, 15, 46, 46, 16],
              [4, 152, 122, 18, 153, 123],
              [13, 74, 46, 32, 75, 47],
              [48, 54, 24, 14, 55, 25],
              [42, 45, 15, 32, 46, 16],
              [20, 147, 117, 4, 148, 118],
              [40, 75, 47, 7, 76, 48],
              [43, 54, 24, 22, 55, 25],
              [10, 45, 15, 67, 46, 16],
              [19, 148, 118, 6, 149, 119],
              [18, 75, 47, 31, 76, 48],
              [34, 54, 24, 34, 55, 25],
              [20, 45, 15, 61, 46, 16],
            ],
            C = function (A, I) {
              var y = {};
              return ((y.totalCount = A), (y.dataCount = I), y);
            },
            S = {},
            k = function (A, I) {
              switch (I) {
                case t.L:
                  return B[(A - 1) * 4 + 0];
                case t.M:
                  return B[(A - 1) * 4 + 1];
                case t.Q:
                  return B[(A - 1) * 4 + 2];
                case t.H:
                  return B[(A - 1) * 4 + 3];
                default:
                  return;
              }
            };
          return (
            (S.getRSBlocks = function (A, I) {
              var y = k(A, I);
              if (typeof y > "u")
                throw (
                  "bad rs block @ typeNumber:" +
                  A +
                  "/errorCorrectionLevel:" +
                  I
                );
              for (var m = y.length / 3, U = [], P = 0; P < m; P += 1)
                for (
                  var F = y[P * 3 + 0],
                    Y = y[P * 3 + 1],
                    X = y[P * 3 + 2],
                    G = 0;
                  G < F;
                  G += 1
                )
                  U.push(C(Y, X));
              return U;
            }),
            S
          );
        })(),
        c = function () {
          var B = [],
            C = 0,
            S = {};
          return (
            (S.getBuffer = function () {
              return B;
            }),
            (S.getAt = function (k) {
              var A = Math.floor(k / 8);
              return ((B[A] >>> (7 - (k % 8))) & 1) == 1;
            }),
            (S.put = function (k, A) {
              for (var I = 0; I < A; I += 1)
                S.putBit(((k >>> (A - I - 1)) & 1) == 1);
            }),
            (S.getLengthInBits = function () {
              return C;
            }),
            (S.putBit = function (k) {
              var A = Math.floor(C / 8);
              (B.length <= A && B.push(0),
                k && (B[A] |= 128 >>> (C % 8)),
                (C += 1));
            }),
            S
          );
        },
        f = function (B) {
          var C = e.MODE_NUMBER,
            S = B,
            k = {};
          ((k.getMode = function () {
            return C;
          }),
            (k.getLength = function (y) {
              return S.length;
            }),
            (k.write = function (y) {
              for (var m = S, U = 0; U + 2 < m.length;)
                (y.put(A(m.substring(U, U + 3)), 10), (U += 3));
              U < m.length &&
                (m.length - U == 1
                  ? y.put(A(m.substring(U, U + 1)), 4)
                  : m.length - U == 2 && y.put(A(m.substring(U, U + 2)), 7));
            }));
          var A = function (y) {
              for (var m = 0, U = 0; U < y.length; U += 1)
                m = m * 10 + I(y.charAt(U));
              return m;
            },
            I = function (y) {
              if ("0" <= y && y <= "9") return y.charCodeAt(0) - 48;
              throw "illegal char :" + y;
            };
          return k;
        },
        u = function (B) {
          var C = e.MODE_ALPHA_NUM,
            S = B,
            k = {};
          ((k.getMode = function () {
            return C;
          }),
            (k.getLength = function (I) {
              return S.length;
            }),
            (k.write = function (I) {
              for (var y = S, m = 0; m + 1 < y.length;)
                (I.put(A(y.charAt(m)) * 45 + A(y.charAt(m + 1)), 11), (m += 2));
              m < y.length && I.put(A(y.charAt(m)), 6);
            }));
          var A = function (I) {
            if ("0" <= I && I <= "9") return I.charCodeAt(0) - 48;
            if ("A" <= I && I <= "Z") return I.charCodeAt(0) - 65 + 10;
            switch (I) {
              case " ":
                return 36;
              case "$":
                return 37;
              case "%":
                return 38;
              case "*":
                return 39;
              case "+":
                return 40;
              case "-":
                return 41;
              case ".":
                return 42;
              case "/":
                return 43;
              case ":":
                return 44;
              default:
                throw "illegal char :" + I;
            }
          };
          return k;
        },
        d = function (B) {
          var C = e.MODE_8BIT_BYTE,
            S = B,
            k = r.stringToBytes(B),
            A = {};
          return (
            (A.getMode = function () {
              return C;
            }),
            (A.getLength = function (I) {
              return k.length;
            }),
            (A.write = function (I) {
              for (var y = 0; y < k.length; y += 1) I.put(k[y], 8);
            }),
            A
          );
        },
        p = function (B) {
          var C = e.MODE_KANJI,
            S = B,
            k = r.stringToBytesFuncs.SJIS;
          if (!k) throw "sjis not supported.";
          (function (y, m) {
            var U = k(y);
            if (U.length != 2 || ((U[0] << 8) | U[1]) != m)
              throw "sjis not supported.";
          })("\u53CB", 38726);
          var A = k(B),
            I = {};
          return (
            (I.getMode = function () {
              return C;
            }),
            (I.getLength = function (y) {
              return ~~(A.length / 2);
            }),
            (I.write = function (y) {
              for (var m = A, U = 0; U + 1 < m.length;) {
                var P = ((255 & m[U]) << 8) | (255 & m[U + 1]);
                if (33088 <= P && P <= 40956) P -= 33088;
                else if (57408 <= P && P <= 60351) P -= 49472;
                else throw "illegal char at " + (U + 1) + "/" + P;
                ((P = ((P >>> 8) & 255) * 192 + (P & 255)),
                  y.put(P, 13),
                  (U += 2));
              }
              if (U < m.length) throw "illegal char at " + (U + 1);
            }),
            I
          );
        },
        b = function () {
          var B = [],
            C = {};
          return (
            (C.writeByte = function (S) {
              B.push(S & 255);
            }),
            (C.writeShort = function (S) {
              (C.writeByte(S), C.writeByte(S >>> 8));
            }),
            (C.writeBytes = function (S, k, A) {
              ((k = k || 0), (A = A || S.length));
              for (var I = 0; I < A; I += 1) C.writeByte(S[I + k]);
            }),
            (C.writeString = function (S) {
              for (var k = 0; k < S.length; k += 1)
                C.writeByte(S.charCodeAt(k));
            }),
            (C.toByteArray = function () {
              return B;
            }),
            (C.toString = function () {
              var S = "";
              S += "[";
              for (var k = 0; k < B.length; k += 1)
                (k > 0 && (S += ","), (S += B[k]));
              return ((S += "]"), S);
            }),
            C
          );
        },
        E = function () {
          var B = 0,
            C = 0,
            S = 0,
            k = "",
            A = {},
            I = function (m) {
              k += String.fromCharCode(y(m & 63));
            },
            y = function (m) {
              if (!(m < 0)) {
                if (m < 26) return 65 + m;
                if (m < 52) return 97 + (m - 26);
                if (m < 62) return 48 + (m - 52);
                if (m == 62) return 43;
                if (m == 63) return 47;
              }
              throw "n:" + m;
            };
          return (
            (A.writeByte = function (m) {
              for (B = (B << 8) | (m & 255), C += 8, S += 1; C >= 6;)
                (I(B >>> (C - 6)), (C -= 6));
            }),
            (A.flush = function () {
              if ((C > 0 && (I(B << (6 - C)), (B = 0), (C = 0)), S % 3 != 0))
                for (var m = 3 - (S % 3), U = 0; U < m; U += 1) k += "=";
            }),
            (A.toString = function () {
              return k;
            }),
            A
          );
        },
        w = function (B) {
          var C = B,
            S = 0,
            k = 0,
            A = 0,
            I = {};
          I.read = function () {
            for (; A < 8;) {
              if (S >= C.length) {
                if (A == 0) return -1;
                throw "unexpected end of file./" + A;
              }
              var m = C.charAt(S);
              if (((S += 1), m == "=")) return ((A = 0), -1);
              if (m.match(/^\s$/)) continue;
              ((k = (k << 6) | y(m.charCodeAt(0))), (A += 6));
            }
            var U = (k >>> (A - 8)) & 255;
            return ((A -= 8), U);
          };
          var y = function (m) {
            if (65 <= m && m <= 90) return m - 65;
            if (97 <= m && m <= 122) return m - 97 + 26;
            if (48 <= m && m <= 57) return m - 48 + 52;
            if (m == 43) return 62;
            if (m == 47) return 63;
            throw "c:" + m;
          };
          return I;
        },
        N = function (B, C) {
          var S = B,
            k = C,
            A = new Array(B * C),
            I = {};
          ((I.setPixel = function (P, F, Y) {
            A[F * S + P] = Y;
          }),
            (I.write = function (P) {
              (P.writeString("GIF87a"),
                P.writeShort(S),
                P.writeShort(k),
                P.writeByte(128),
                P.writeByte(0),
                P.writeByte(0),
                P.writeByte(0),
                P.writeByte(0),
                P.writeByte(0),
                P.writeByte(255),
                P.writeByte(255),
                P.writeByte(255),
                P.writeString(","),
                P.writeShort(0),
                P.writeShort(0),
                P.writeShort(S),
                P.writeShort(k),
                P.writeByte(0));
              var F = 2,
                Y = m(F);
              P.writeByte(F);
              for (var X = 0; Y.length - X > 255;)
                (P.writeByte(255), P.writeBytes(Y, X, 255), (X += 255));
              (P.writeByte(Y.length - X),
                P.writeBytes(Y, X, Y.length - X),
                P.writeByte(0),
                P.writeString(";"));
            }));
          var y = function (P) {
              var F = P,
                Y = 0,
                X = 0,
                G = {};
              return (
                (G.write = function (K, Z) {
                  if (K >>> Z) throw "length over";
                  for (; Y + Z >= 8;)
                    (F.writeByte(255 & ((K << Y) | X)),
                      (Z -= 8 - Y),
                      (K >>>= 8 - Y),
                      (X = 0),
                      (Y = 0));
                  ((X = (K << Y) | X), (Y = Y + Z));
                }),
                (G.flush = function () {
                  Y > 0 && F.writeByte(X);
                }),
                G
              );
            },
            m = function (P) {
              for (
                var F = 1 << P, Y = (1 << P) + 1, X = P + 1, G = U(), K = 0;
                K < F;
                K += 1
              )
                G.add(String.fromCharCode(K));
              (G.add(String.fromCharCode(F)), G.add(String.fromCharCode(Y)));
              var Z = b(),
                ie = y(Z);
              ie.write(F, X);
              var se = 0,
                le = String.fromCharCode(A[se]);
              for (se += 1; se < A.length;) {
                var we = String.fromCharCode(A[se]);
                ((se += 1),
                  G.contains(le + we)
                    ? (le = le + we)
                    : (ie.write(G.indexOf(le), X),
                      G.size() < 4095 &&
                        (G.size() == 1 << X && (X += 1), G.add(le + we)),
                      (le = we)));
              }
              return (
                ie.write(G.indexOf(le), X),
                ie.write(Y, X),
                ie.flush(),
                Z.toByteArray()
              );
            },
            U = function () {
              var P = {},
                F = 0,
                Y = {};
              return (
                (Y.add = function (X) {
                  if (Y.contains(X)) throw "dup key:" + X;
                  ((P[X] = F), (F += 1));
                }),
                (Y.size = function () {
                  return F;
                }),
                (Y.indexOf = function (X) {
                  return P[X];
                }),
                (Y.contains = function (X) {
                  return typeof P[X] < "u";
                }),
                Y
              );
            };
          return I;
        },
        R = function (B, C, S) {
          for (var k = N(B, C), A = 0; A < C; A += 1)
            for (var I = 0; I < B; I += 1) k.setPixel(I, A, S(I, A));
          var y = b();
          k.write(y);
          for (var m = E(), U = y.toByteArray(), P = 0; P < U.length; P += 1)
            m.writeByte(U[P]);
          return (m.flush(), "data:image/gif;base64," + m);
        };
      return r;
    })();
    (function () {
      Qx.stringToBytesFuncs["UTF-8"] = function (r) {
        function e(t) {
          for (var n = [], s = 0; s < t.length; s++) {
            var i = t.charCodeAt(s);
            i < 128
              ? n.push(i)
              : i < 2048
                ? n.push(192 | (i >> 6), 128 | (i & 63))
                : i < 55296 || i >= 57344
                  ? n.push(
                      224 | (i >> 12),
                      128 | ((i >> 6) & 63),
                      128 | (i & 63),
                    )
                  : (s++,
                    (i =
                      65536 + (((i & 1023) << 10) | (t.charCodeAt(s) & 1023))),
                    n.push(
                      240 | (i >> 18),
                      128 | ((i >> 12) & 63),
                      128 | ((i >> 6) & 63),
                      128 | (i & 63),
                    ));
          }
          return n;
        }
        return e(r);
      };
    })();
    (function (r) {
      typeof define == "function" && define.amd
        ? define([], r)
        : typeof Kx == "object" && (Jx.exports = r());
    })(function () {
      return Qx;
    });
  });
  var nc = "6.13.4";
  function dp(r, e, t) {
    let n = e.split("|").map((i) => i.trim());
    for (let i = 0; i < n.length; i++)
      switch (e) {
        case "any":
          return;
        case "bigint":
        case "boolean":
        case "number":
        case "string":
          if (typeof r === e) return;
      }
    let s = new Error(`invalid value for type ${e}`);
    throw (
      (s.code = "INVALID_ARGUMENT"),
      (s.argument = `value.${t}`),
      (s.value = r),
      s
    );
  }
  async function Pe(r) {
    let e = Object.keys(r);
    return (await Promise.all(e.map((n) => Promise.resolve(r[n])))).reduce(
      (n, s, i) => ((n[e[i]] = s), n),
      {},
    );
  }
  function J(r, e, t) {
    for (let n in e) {
      let s = e[n],
        i = t ? t[n] : null;
      (i && dp(s, i, n),
        Object.defineProperty(r, n, {
          enumerable: !0,
          value: s,
          writable: !1,
        }));
    }
  }
  function fi(r) {
    if (r == null) return "null";
    if (Array.isArray(r)) return "[ " + r.map(fi).join(", ") + " ]";
    if (r instanceof Uint8Array) {
      let e = "0123456789abcdef",
        t = "0x";
      for (let n = 0; n < r.length; n++)
        ((t += e[r[n] >> 4]), (t += e[r[n] & 15]));
      return t;
    }
    if (typeof r == "object" && typeof r.toJSON == "function")
      return fi(r.toJSON());
    switch (typeof r) {
      case "boolean":
      case "symbol":
        return r.toString();
      case "bigint":
        return BigInt(r).toString();
      case "number":
        return r.toString();
      case "string":
        return JSON.stringify(r);
      case "object": {
        let e = Object.keys(r);
        return (
          e.sort(),
          "{ " + e.map((t) => `${fi(t)}: ${fi(r[t])}`).join(", ") + " }"
        );
      }
    }
    return "[ COULD NOT SERIALIZE ]";
  }
  function ve(r, e) {
    return r && r.code === e;
  }
  function os(r) {
    return ve(r, "CALL_EXCEPTION");
  }
  function me(r, e, t) {
    let n = r;
    {
      let i = [];
      if (t) {
        if ("message" in t || "code" in t || "name" in t)
          throw new Error(`value will overwrite populated values: ${fi(t)}`);
        for (let a in t) {
          if (a === "shortMessage") continue;
          let o = t[a];
          i.push(a + "=" + fi(o));
        }
      }
      (i.push(`code=${e}`),
        i.push(`version=${nc}`),
        i.length && (r += " (" + i.join(", ") + ")"));
    }
    let s;
    switch (e) {
      case "INVALID_ARGUMENT":
        s = new TypeError(r);
        break;
      case "NUMERIC_FAULT":
      case "BUFFER_OVERRUN":
        s = new RangeError(r);
        break;
      default:
        s = new Error(r);
    }
    return (
      J(s, { code: e }),
      t && Object.assign(s, t),
      s.shortMessage == null && J(s, { shortMessage: n }),
      s
    );
  }
  function T(r, e, t, n) {
    if (!r) throw me(e, t, n);
  }
  function x(r, e, t, n) {
    T(r, e, "INVALID_ARGUMENT", { argument: t, value: n });
  }
  function li(r, e, t) {
    (t == null && (t = ""),
      t && (t = ": " + t),
      T(r >= e, "missing arguemnt" + t, "MISSING_ARGUMENT", {
        count: r,
        expectedCount: e,
      }),
      T(r <= e, "too many arguments" + t, "UNEXPECTED_ARGUMENT", {
        count: r,
        expectedCount: e,
      }));
  }
  var hp = ["NFD", "NFC", "NFKD", "NFKC"].reduce((r, e) => {
    try {
      if ("test".normalize(e) !== "test") throw new Error("bad");
      if (e === "NFD" && "\xE9".normalize("NFD") !== "e\u0301")
        throw new Error("broken");
      r.push(e);
    } catch {}
    return r;
  }, []);
  function ui(r) {
    T(
      hp.indexOf(r) >= 0,
      "platform missing String.prototype.normalize",
      "UNSUPPORTED_OPERATION",
      { operation: "String.prototype.normalize", info: { form: r } },
    );
  }
  function Ze(r, e, t) {
    if ((t == null && (t = ""), r !== e)) {
      let n = t,
        s = "new";
      (t && ((n += "."), (s += " " + t)),
        T(
          !1,
          `private constructor; use ${n}from* methods`,
          "UNSUPPORTED_OPERATION",
          { operation: s },
        ));
    }
  }
  function hu(r, e, t) {
    if (r instanceof Uint8Array) return t ? new Uint8Array(r) : r;
    if (typeof r == "string" && r.match(/^0x(?:[0-9a-f][0-9a-f])*$/i)) {
      let n = new Uint8Array((r.length - 2) / 2),
        s = 2;
      for (let i = 0; i < n.length; i++)
        ((n[i] = parseInt(r.substring(s, s + 2), 16)), (s += 2));
      return n;
    }
    x(!1, "invalid BytesLike value", e || "value", r);
  }
  function Q(r, e) {
    return hu(r, e, !1);
  }
  function ke(r, e) {
    return hu(r, e, !0);
  }
  function ce(r, e) {
    return !(
      typeof r != "string" ||
      !r.match(/^0x[0-9A-Fa-f]*$/) ||
      (typeof e == "number" && r.length !== 2 + 2 * e) ||
      (e === !0 && r.length % 2 !== 0)
    );
  }
  function yr(r) {
    return ce(r, !0) || r instanceof Uint8Array;
  }
  var du = "0123456789abcdef";
  function D(r) {
    let e = Q(r),
      t = "0x";
    for (let n = 0; n < e.length; n++) {
      let s = e[n];
      t += du[(s & 240) >> 4] + du[s & 15];
    }
    return t;
  }
  function ae(r) {
    return "0x" + r.map((e) => D(e).substring(2)).join("");
  }
  function Zt(r) {
    return ce(r, !0) ? (r.length - 2) / 2 : Q(r).length;
  }
  function be(r, e, t) {
    let n = Q(r);
    return (
      t != null &&
        t > n.length &&
        T(!1, "cannot slice beyond data bounds", "BUFFER_OVERRUN", {
          buffer: n,
          length: n.length,
          offset: t,
        }),
      D(n.slice(e ?? 0, t ?? n.length))
    );
  }
  function xu(r, e, t) {
    let n = Q(r);
    T(e >= n.length, "padding exceeds data length", "BUFFER_OVERRUN", {
      buffer: new Uint8Array(n),
      length: e,
      offset: e + 1,
    });
    let s = new Uint8Array(e);
    return (s.fill(0), t ? s.set(n, e - n.length) : s.set(n, 0), D(s));
  }
  function gt(r, e) {
    return xu(r, e, !0);
  }
  function sc(r, e) {
    return xu(r, e, !1);
  }
  var ic = BigInt(0),
    qt = BigInt(1),
    di = 9007199254740991;
  function bn(r, e) {
    let t = xi(r, "value"),
      n = BigInt(ee(e, "width"));
    if (
      (T(t >> n === ic, "overflow", "NUMERIC_FAULT", {
        operation: "fromTwos",
        fault: "overflow",
        value: r,
      }),
      t >> (n - qt))
    ) {
      let s = (qt << n) - qt;
      return -((~t & s) + qt);
    }
    return t;
  }
  function hi(r, e) {
    let t = W(r, "value"),
      n = BigInt(ee(e, "width")),
      s = qt << (n - qt);
    if (t < ic) {
      ((t = -t),
        T(t <= s, "too low", "NUMERIC_FAULT", {
          operation: "toTwos",
          fault: "overflow",
          value: r,
        }));
      let i = (qt << n) - qt;
      return (~t & i) + qt;
    } else
      T(t < s, "too high", "NUMERIC_FAULT", {
        operation: "toTwos",
        fault: "overflow",
        value: r,
      });
    return t;
  }
  function Lt(r, e) {
    let t = xi(r, "value"),
      n = BigInt(ee(e, "bits"));
    return t & ((qt << n) - qt);
  }
  function W(r, e) {
    switch (typeof r) {
      case "bigint":
        return r;
      case "number":
        return (
          x(Number.isInteger(r), "underflow", e || "value", r),
          x(r >= -di && r <= di, "overflow", e || "value", r),
          BigInt(r)
        );
      case "string":
        try {
          if (r === "") throw new Error("empty string");
          return r[0] === "-" && r[1] !== "-"
            ? -BigInt(r.substring(1))
            : BigInt(r);
        } catch (t) {
          x(!1, `invalid BigNumberish string: ${t.message}`, e || "value", r);
        }
    }
    x(!1, "invalid BigNumberish value", e || "value", r);
  }
  function xi(r, e) {
    let t = W(r, e);
    return (
      T(t >= ic, "unsigned value cannot be negative", "NUMERIC_FAULT", {
        fault: "overflow",
        operation: "getUint",
        value: r,
      }),
      t
    );
  }
  var pu = "0123456789abcdef";
  function Xt(r) {
    if (r instanceof Uint8Array) {
      let e = "0x0";
      for (let t of r) ((e += pu[t >> 4]), (e += pu[t & 15]));
      return BigInt(e);
    }
    return W(r);
  }
  function ee(r, e) {
    switch (typeof r) {
      case "bigint":
        return (x(r >= -di && r <= di, "overflow", e || "value", r), Number(r));
      case "number":
        return (
          x(Number.isInteger(r), "underflow", e || "value", r),
          x(r >= -di && r <= di, "overflow", e || "value", r),
          r
        );
      case "string":
        try {
          if (r === "") throw new Error("empty string");
          return ee(BigInt(r), e);
        } catch (t) {
          x(!1, `invalid numeric string: ${t.message}`, e || "value", r);
        }
    }
    x(!1, "invalid numeric value", e || "value", r);
  }
  function ac(r) {
    return ee(Xt(r));
  }
  function ze(r, e) {
    let n = xi(r, "value").toString(16);
    if (e == null) n.length % 2 && (n = "0" + n);
    else {
      let s = ee(e, "width");
      for (
        T(
          s * 2 >= n.length,
          `value exceeds width (${s} bytes)`,
          "NUMERIC_FAULT",
          { operation: "toBeHex", fault: "overflow", value: r },
        );
        n.length < s * 2;
      )
        n = "0" + n;
    }
    return "0x" + n;
  }
  function Ie(r) {
    let e = xi(r, "value");
    if (e === ic) return new Uint8Array([]);
    let t = e.toString(16);
    t.length % 2 && (t = "0" + t);
    let n = new Uint8Array(t.length / 2);
    for (let s = 0; s < n.length; s++) {
      let i = s * 2;
      n[s] = parseInt(t.substring(i, i + 2), 16);
    }
    return n;
  }
  function er(r) {
    let e = D(yr(r) ? r : Ie(r)).substring(2);
    for (; e.startsWith("0");) e = e.substring(1);
    return (e === "" && (e = "0"), "0x" + e);
  }
  var cc = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
    oc = null;
  function xp(r) {
    if (oc == null) {
      oc = {};
      for (let t = 0; t < cc.length; t++) oc[cc[t]] = BigInt(t);
    }
    let e = oc[r];
    return (x(e != null, "invalid base58 value", "letter", r), e);
  }
  var pp = BigInt(0),
    rf = BigInt(58);
  function pi(r) {
    let e = Q(r),
      t = Xt(e),
      n = "";
    for (; t;) ((n = cc[Number(t % rf)] + n), (t /= rf));
    for (let s = 0; s < e.length && !e[s]; s++) n = cc[0] + n;
    return n;
  }
  function fc(r) {
    let e = pp;
    for (let t = 0; t < r.length; t++) ((e *= rf), (e += xp(r[t])));
    return e;
  }
  function nf(r) {
    r = atob(r);
    let e = new Uint8Array(r.length);
    for (let t = 0; t < r.length; t++) e[t] = r.charCodeAt(t);
    return Q(e);
  }
  function sf(r) {
    let e = Q(r),
      t = "";
    for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
    return btoa(t);
  }
  var bi,
    gn = class {
      constructor(e, t, n) {
        g(this, "filter");
        g(this, "emitter");
        v(this, bi);
        (h(this, bi, t), J(this, { emitter: e, filter: n }));
      }
      async removeListener() {
        l(this, bi) != null &&
          (await this.emitter.off(this.filter, l(this, bi)));
      }
    };
  bi = new WeakMap();
  function bp(r, e, t, n, s) {
    x(!1, `invalid codepoint at offset ${e}; ${r}`, "bytes", t);
  }
  function bu(r, e, t, n, s) {
    if (r === "BAD_PREFIX" || r === "UNEXPECTED_CONTINUE") {
      let i = 0;
      for (let a = e + 1; a < t.length && t[a] >> 6 === 2; a++) i++;
      return i;
    }
    return r === "OVERRUN" ? t.length - e - 1 : 0;
  }
  function gp(r, e, t, n, s) {
    return r === "OVERLONG"
      ? (x(
          typeof s == "number",
          "invalid bad code point for replacement",
          "badCodepoint",
          s,
        ),
        n.push(s),
        0)
      : (n.push(65533), bu(r, e, t, n, s));
  }
  var af = Object.freeze({ error: bp, ignore: bu, replace: gp });
  function mp(r, e) {
    e == null && (e = af.error);
    let t = Q(r, "bytes"),
      n = [],
      s = 0;
    for (; s < t.length;) {
      let i = t[s++];
      if (!(i >> 7)) {
        n.push(i);
        continue;
      }
      let a = null,
        o = null;
      if ((i & 224) === 192) ((a = 1), (o = 127));
      else if ((i & 240) === 224) ((a = 2), (o = 2047));
      else if ((i & 248) === 240) ((a = 3), (o = 65535));
      else {
        (i & 192) === 128
          ? (s += e("UNEXPECTED_CONTINUE", s - 1, t, n))
          : (s += e("BAD_PREFIX", s - 1, t, n));
        continue;
      }
      if (s - 1 + a >= t.length) {
        s += e("OVERRUN", s - 1, t, n);
        continue;
      }
      let c = i & ((1 << (8 - a - 1)) - 1);
      for (let f = 0; f < a; f++) {
        let u = t[s];
        if ((u & 192) != 128) {
          ((s += e("MISSING_CONTINUE", s, t, n)), (c = null));
          break;
        }
        ((c = (c << 6) | (u & 63)), s++);
      }
      if (c !== null) {
        if (c > 1114111) {
          s += e("OUT_OF_RANGE", s - 1 - a, t, n, c);
          continue;
        }
        if (c >= 55296 && c <= 57343) {
          s += e("UTF16_SURROGATE", s - 1 - a, t, n, c);
          continue;
        }
        if (c <= o) {
          s += e("OVERLONG", s - 1 - a, t, n, c);
          continue;
        }
        n.push(c);
      }
    }
    return n;
  }
  function Be(r, e) {
    (x(typeof r == "string", "invalid string value", "str", r),
      e != null && (ui(e), (r = r.normalize(e))));
    let t = [];
    for (let n = 0; n < r.length; n++) {
      let s = r.charCodeAt(n);
      if (s < 128) t.push(s);
      else if (s < 2048) (t.push((s >> 6) | 192), t.push((s & 63) | 128));
      else if ((s & 64512) == 55296) {
        n++;
        let i = r.charCodeAt(n);
        x(
          n < r.length && (i & 64512) === 56320,
          "invalid surrogate pair",
          "str",
          r,
        );
        let a = 65536 + ((s & 1023) << 10) + (i & 1023);
        (t.push((a >> 18) | 240),
          t.push(((a >> 12) & 63) | 128),
          t.push(((a >> 6) & 63) | 128),
          t.push((a & 63) | 128));
      } else
        (t.push((s >> 12) | 224),
          t.push(((s >> 6) & 63) | 128),
          t.push((s & 63) | 128));
    }
    return new Uint8Array(t);
  }
  function yp(r) {
    return r
      .map((e) =>
        e <= 65535
          ? String.fromCharCode(e)
          : ((e -= 65536),
            String.fromCharCode(
              ((e >> 10) & 1023) + 55296,
              (e & 1023) + 56320,
            )),
      )
      .join("");
  }
  function Lr(r, e) {
    return yp(mp(r, e));
  }
  function lc(r) {
    async function e(t, n) {
      T(
        n == null || !n.cancelled,
        "request cancelled before sending",
        "CANCELLED",
      );
      let s = t.url.split(":")[0].toLowerCase();
      (T(
        s === "http" || s === "https",
        `unsupported protocol ${s}`,
        "UNSUPPORTED_OPERATION",
        { info: { protocol: s }, operation: "request" },
      ),
        T(
          s === "https" || !t.credentials || t.allowInsecureAuthentication,
          "insecure authorized connections unsupported",
          "UNSUPPORTED_OPERATION",
          { operation: "request" },
        ));
      let i = null,
        a = new AbortController(),
        o = setTimeout(() => {
          ((i = me("request timeout", "TIMEOUT")), a.abort());
        }, t.timeout);
      n &&
        n.addListener(() => {
          ((i = me("request cancelled", "CANCELLED")), a.abort());
        });
      let c = {
          method: t.method,
          headers: new Headers(Array.from(t)),
          body: t.body || void 0,
          signal: a.signal,
        },
        f;
      try {
        f = await fetch(t.url, c);
      } catch (b) {
        throw (clearTimeout(o), i || b);
      }
      clearTimeout(o);
      let u = {};
      f.headers.forEach((b, E) => {
        u[E.toLowerCase()] = b;
      });
      let d = await f.arrayBuffer(),
        p = d == null ? null : new Uint8Array(d);
      return {
        statusCode: f.status,
        statusMessage: f.statusText,
        headers: u,
        body: p,
      };
    }
    return e;
  }
  var R2 = lc({});
  var wp = 12,
    Ap = 250,
    gu = lc(),
    vp = new RegExp("^data:([^;:]*)?(;base64)?,(.*)$", "i"),
    Ep = new RegExp("^ipfs://(ipfs/)?(.*)$", "i"),
    of = !1;
  async function yu(r, e) {
    try {
      let t = r.match(vp);
      if (!t) throw new Error("invalid data");
      return new Ar(
        200,
        "OK",
        { "content-type": t[1] || "text/plain" },
        t[2] ? nf(t[3]) : kp(t[3]),
      );
    } catch {
      return new Ar(
        599,
        "BAD REQUEST (invalid data: URI)",
        {},
        null,
        new mt(r),
      );
    }
  }
  function wu(r) {
    async function e(t, n) {
      try {
        let s = t.match(Ep);
        if (!s) throw new Error("invalid link");
        return new mt(`${r}${s[2]}`);
      } catch {
        return new Ar(
          599,
          "BAD REQUEST (invalid IPFS URI)",
          {},
          null,
          new mt(t),
        );
      }
    }
    return e;
  }
  var uc = { data: yu, ipfs: wu("https://gateway.ipfs.io/ipfs/") },
    Au = new WeakMap(),
    cs,
    mn,
    za = class {
      constructor(e) {
        v(this, cs);
        v(this, mn);
        (h(this, cs, []),
          h(this, mn, !1),
          Au.set(e, () => {
            if (!l(this, mn)) {
              h(this, mn, !0);
              for (let t of l(this, cs))
                setTimeout(() => {
                  t();
                }, 0);
              h(this, cs, []);
            }
          }));
      }
      addListener(e) {
        (T(!l(this, mn), "singal already cancelled", "UNSUPPORTED_OPERATION", {
          operation: "fetchCancelSignal.addCancelListener",
        }),
          l(this, cs).push(e));
      }
      get cancelled() {
        return l(this, mn);
      }
      checkSignal() {
        T(!this.cancelled, "cancelled", "CANCELLED", {});
      }
    };
  ((cs = new WeakMap()), (mn = new WeakMap()));
  function dc(r) {
    if (r == null) throw new Error("missing signal; should not happen");
    return (r.checkSignal(), r);
  }
  var gi,
    mi,
    tr,
    Ur,
    yi,
    wi,
    Ke,
    vt,
    Dr,
    fs,
    ls,
    us,
    wr,
    rr,
    yn,
    ds,
    Ja,
    hc = class hc {
      constructor(e) {
        v(this, ds);
        v(this, gi);
        v(this, mi);
        v(this, tr);
        v(this, Ur);
        v(this, yi);
        v(this, wi);
        v(this, Ke);
        v(this, vt);
        v(this, Dr);
        v(this, fs);
        v(this, ls);
        v(this, us);
        v(this, wr);
        v(this, rr);
        v(this, yn);
        (h(this, wi, String(e)),
          h(this, gi, !1),
          h(this, mi, !0),
          h(this, tr, {}),
          h(this, Ur, ""),
          h(this, yi, 3e5),
          h(this, rr, { slotInterval: Ap, maxAttempts: wp }),
          h(this, yn, null));
      }
      get url() {
        return l(this, wi);
      }
      set url(e) {
        h(this, wi, String(e));
      }
      get body() {
        return l(this, Ke) == null ? null : new Uint8Array(l(this, Ke));
      }
      set body(e) {
        if (e == null) (h(this, Ke, void 0), h(this, vt, void 0));
        else if (typeof e == "string")
          (h(this, Ke, Be(e)), h(this, vt, "text/plain"));
        else if (e instanceof Uint8Array)
          (h(this, Ke, e), h(this, vt, "application/octet-stream"));
        else if (typeof e == "object")
          (h(this, Ke, Be(JSON.stringify(e))), h(this, vt, "application/json"));
        else throw new Error("invalid body");
      }
      hasBody() {
        return l(this, Ke) != null;
      }
      get method() {
        return l(this, Ur) ? l(this, Ur) : this.hasBody() ? "POST" : "GET";
      }
      set method(e) {
        (e == null && (e = ""), h(this, Ur, String(e).toUpperCase()));
      }
      get headers() {
        let e = Object.assign({}, l(this, tr));
        return (
          l(this, Dr) && (e.authorization = `Basic ${sf(Be(l(this, Dr)))}`),
          this.allowGzip && (e["accept-encoding"] = "gzip"),
          e["content-type"] == null &&
            l(this, vt) &&
            (e["content-type"] = l(this, vt)),
          this.body && (e["content-length"] = String(this.body.length)),
          e
        );
      }
      getHeader(e) {
        return this.headers[e.toLowerCase()];
      }
      setHeader(e, t) {
        l(this, tr)[String(e).toLowerCase()] = String(t);
      }
      clearHeaders() {
        h(this, tr, {});
      }
      [Symbol.iterator]() {
        let e = this.headers,
          t = Object.keys(e),
          n = 0;
        return {
          next: () => {
            if (n < t.length) {
              let s = t[n++];
              return { value: [s, e[s]], done: !1 };
            }
            return { value: void 0, done: !0 };
          },
        };
      }
      get credentials() {
        return l(this, Dr) || null;
      }
      setCredentials(e, t) {
        (x(
          !e.match(/:/),
          "invalid basic authentication username",
          "username",
          "[REDACTED]",
        ),
          h(this, Dr, `${e}:${t}`));
      }
      get allowGzip() {
        return l(this, mi);
      }
      set allowGzip(e) {
        h(this, mi, !!e);
      }
      get allowInsecureAuthentication() {
        return !!l(this, gi);
      }
      set allowInsecureAuthentication(e) {
        h(this, gi, !!e);
      }
      get timeout() {
        return l(this, yi);
      }
      set timeout(e) {
        (x(e >= 0, "timeout must be non-zero", "timeout", e), h(this, yi, e));
      }
      get preflightFunc() {
        return l(this, fs) || null;
      }
      set preflightFunc(e) {
        h(this, fs, e);
      }
      get processFunc() {
        return l(this, ls) || null;
      }
      set processFunc(e) {
        h(this, ls, e);
      }
      get retryFunc() {
        return l(this, us) || null;
      }
      set retryFunc(e) {
        h(this, us, e);
      }
      get getUrlFunc() {
        return l(this, yn) || gu;
      }
      set getUrlFunc(e) {
        h(this, yn, e);
      }
      toString() {
        return `<FetchRequest method=${JSON.stringify(this.method)} url=${JSON.stringify(this.url)} headers=${JSON.stringify(this.headers)} body=${l(this, Ke) ? D(l(this, Ke)) : "null"}>`;
      }
      setThrottleParams(e) {
        (e.slotInterval != null && (l(this, rr).slotInterval = e.slotInterval),
          e.maxAttempts != null && (l(this, rr).maxAttempts = e.maxAttempts));
      }
      send() {
        return (
          T(
            l(this, wr) == null,
            "request already sent",
            "UNSUPPORTED_OPERATION",
            { operation: "fetchRequest.send" },
          ),
          h(this, wr, new za(this)),
          L(this, ds, Ja).call(
            this,
            0,
            mu() + this.timeout,
            0,
            this,
            new Ar(0, "", {}, null, this),
          )
        );
      }
      cancel() {
        T(
          l(this, wr) != null,
          "request has not been sent",
          "UNSUPPORTED_OPERATION",
          { operation: "fetchRequest.cancel" },
        );
        let e = Au.get(this);
        if (!e) throw new Error("missing signal; should not happen");
        e();
      }
      redirect(e) {
        let t = this.url.split(":")[0].toLowerCase(),
          n = e.split(":")[0].toLowerCase();
        T(
          this.method === "GET" &&
            (t !== "https" || n !== "http") &&
            e.match(/^https?:/),
          "unsupported redirect",
          "UNSUPPORTED_OPERATION",
          {
            operation: `redirect(${this.method} ${JSON.stringify(this.url)} => ${JSON.stringify(e)})`,
          },
        );
        let s = new hc(e);
        return (
          (s.method = "GET"),
          (s.allowGzip = this.allowGzip),
          (s.timeout = this.timeout),
          h(s, tr, Object.assign({}, l(this, tr))),
          l(this, Ke) && h(s, Ke, new Uint8Array(l(this, Ke))),
          h(s, vt, l(this, vt)),
          s
        );
      }
      clone() {
        let e = new hc(this.url);
        return (
          h(e, Ur, l(this, Ur)),
          l(this, Ke) && h(e, Ke, l(this, Ke)),
          h(e, vt, l(this, vt)),
          h(e, tr, Object.assign({}, l(this, tr))),
          h(e, Dr, l(this, Dr)),
          this.allowGzip && (e.allowGzip = !0),
          (e.timeout = this.timeout),
          this.allowInsecureAuthentication &&
            (e.allowInsecureAuthentication = !0),
          h(e, fs, l(this, fs)),
          h(e, ls, l(this, ls)),
          h(e, us, l(this, us)),
          h(e, rr, Object.assign({}, l(this, rr))),
          h(e, yn, l(this, yn)),
          e
        );
      }
      static lockConfig() {
        of = !0;
      }
      static getGateway(e) {
        return uc[e.toLowerCase()] || null;
      }
      static registerGateway(e, t) {
        if (((e = e.toLowerCase()), e === "http" || e === "https"))
          throw new Error(`cannot intercept ${e}; use registerGetUrl`);
        if (of) throw new Error("gateways locked");
        uc[e] = t;
      }
      static registerGetUrl(e) {
        if (of) throw new Error("gateways locked");
        gu = e;
      }
      static createGetUrlFunc(e) {
        return lc(e);
      }
      static createDataGateway() {
        return yu;
      }
      static createIpfsGatewayFunc(e) {
        return wu(e);
      }
    };
  ((gi = new WeakMap()),
    (mi = new WeakMap()),
    (tr = new WeakMap()),
    (Ur = new WeakMap()),
    (yi = new WeakMap()),
    (wi = new WeakMap()),
    (Ke = new WeakMap()),
    (vt = new WeakMap()),
    (Dr = new WeakMap()),
    (fs = new WeakMap()),
    (ls = new WeakMap()),
    (us = new WeakMap()),
    (wr = new WeakMap()),
    (rr = new WeakMap()),
    (yn = new WeakMap()),
    (ds = new WeakSet()),
    (Ja = async function (e, t, n, s, i) {
      var u, d, p;
      if (e >= l(this, rr).maxAttempts)
        return i.makeServerError("exceeded maximum retry limit");
      (T(mu() <= t, "timeout", "TIMEOUT", {
        operation: "request.send",
        reason: "timeout",
        request: s,
      }),
        n > 0 && (await Bp(n)));
      let a = this.clone(),
        o = (a.url.split(":")[0] || "").toLowerCase();
      if (o in uc) {
        let b = await uc[o](a.url, dc(l(s, wr)));
        if (b instanceof Ar) {
          let E = b;
          if (this.processFunc) {
            dc(l(s, wr));
            try {
              E = await this.processFunc(a, E);
            } catch (w) {
              (w.throttle == null || typeof w.stall != "number") &&
                E.makeServerError(
                  "error in post-processing function",
                  w,
                ).assertOk();
            }
          }
          return E;
        }
        a = b;
      }
      this.preflightFunc && (a = await this.preflightFunc(a));
      let c = await this.getUrlFunc(a, dc(l(s, wr))),
        f = new Ar(c.statusCode, c.statusMessage, c.headers, c.body, s);
      if (f.statusCode === 301 || f.statusCode === 302) {
        try {
          let b = f.headers.location || "";
          return L((u = a.redirect(b)), ds, Ja).call(u, e + 1, t, 0, s, f);
        } catch {}
        return f;
      } else if (
        f.statusCode === 429 &&
        (this.retryFunc == null || (await this.retryFunc(a, f, e)))
      ) {
        let b = f.headers["retry-after"],
          E =
            l(this, rr).slotInterval *
            Math.trunc(Math.random() * Math.pow(2, e));
        return (
          typeof b == "string" && b.match(/^[1-9][0-9]*$/) && (E = parseInt(b)),
          L((d = a.clone()), ds, Ja).call(d, e + 1, t, E, s, f)
        );
      }
      if (this.processFunc) {
        dc(l(s, wr));
        try {
          f = await this.processFunc(a, f);
        } catch (b) {
          (b.throttle == null || typeof b.stall != "number") &&
            f
              .makeServerError("error in post-processing function", b)
              .assertOk();
          let E =
            l(this, rr).slotInterval *
            Math.trunc(Math.random() * Math.pow(2, e));
          return (
            b.stall >= 0 && (E = b.stall),
            L((p = a.clone()), ds, Ja).call(p, e + 1, t, E, s, f)
          );
        }
      }
      return f;
    }));
  var mt = hc,
    Wa,
    $a,
    ja,
    Et,
    Ai,
    hs,
    cf = class cf {
      constructor(e, t, n, s, i) {
        v(this, Wa);
        v(this, $a);
        v(this, ja);
        v(this, Et);
        v(this, Ai);
        v(this, hs);
        (h(this, Wa, e),
          h(this, $a, t),
          h(
            this,
            ja,
            Object.keys(n).reduce(
              (a, o) => ((a[o.toLowerCase()] = String(n[o])), a),
              {},
            ),
          ),
          h(this, Et, s == null ? null : new Uint8Array(s)),
          h(this, Ai, i || null),
          h(this, hs, { message: "" }));
      }
      toString() {
        return `<FetchResponse status=${this.statusCode} body=${l(this, Et) ? D(l(this, Et)) : "null"}>`;
      }
      get statusCode() {
        return l(this, Wa);
      }
      get statusMessage() {
        return l(this, $a);
      }
      get headers() {
        return Object.assign({}, l(this, ja));
      }
      get body() {
        return l(this, Et) == null ? null : new Uint8Array(l(this, Et));
      }
      get bodyText() {
        try {
          return l(this, Et) == null ? "" : Lr(l(this, Et));
        } catch {
          T(
            !1,
            "response body is not valid UTF-8 data",
            "UNSUPPORTED_OPERATION",
            { operation: "bodyText", info: { response: this } },
          );
        }
      }
      get bodyJson() {
        try {
          return JSON.parse(this.bodyText);
        } catch {
          T(!1, "response body is not valid JSON", "UNSUPPORTED_OPERATION", {
            operation: "bodyJson",
            info: { response: this },
          });
        }
      }
      [Symbol.iterator]() {
        let e = this.headers,
          t = Object.keys(e),
          n = 0;
        return {
          next: () => {
            if (n < t.length) {
              let s = t[n++];
              return { value: [s, e[s]], done: !1 };
            }
            return { value: void 0, done: !0 };
          },
        };
      }
      makeServerError(e, t) {
        let n;
        e
          ? (n = `CLIENT ESCALATED SERVER ERROR (${this.statusCode} ${this.statusMessage}; ${e})`)
          : ((e = `${this.statusCode} ${this.statusMessage}`),
            (n = `CLIENT ESCALATED SERVER ERROR (${e})`));
        let s = new cf(599, n, this.headers, this.body, l(this, Ai) || void 0);
        return (h(s, hs, { message: e, error: t }), s);
      }
      throwThrottleError(e, t) {
        t == null
          ? (t = -1)
          : x(
              Number.isInteger(t) && t >= 0,
              "invalid stall timeout",
              "stall",
              t,
            );
        let n = new Error(e || "throttling requests");
        throw (J(n, { stall: t, throttle: !0 }), n);
      }
      getHeader(e) {
        return this.headers[e.toLowerCase()];
      }
      hasBody() {
        return l(this, Et) != null;
      }
      get request() {
        return l(this, Ai);
      }
      ok() {
        return (
          l(this, hs).message === "" &&
          this.statusCode >= 200 &&
          this.statusCode < 300
        );
      }
      assertOk() {
        if (this.ok()) return;
        let { message: e, error: t } = l(this, hs);
        e === "" &&
          (e = `server response ${this.statusCode} ${this.statusMessage}`);
        let n = null;
        this.request && (n = this.request.url);
        let s = null;
        try {
          l(this, Et) && (s = Lr(l(this, Et)));
        } catch {}
        T(!1, e, "SERVER_ERROR", {
          request: this.request || "unknown request",
          response: this,
          error: t,
          info: {
            requestUrl: n,
            responseBody: s,
            responseStatus: `${this.statusCode} ${this.statusMessage}`,
          },
        });
      }
    };
  ((Wa = new WeakMap()),
    ($a = new WeakMap()),
    (ja = new WeakMap()),
    (Et = new WeakMap()),
    (Ai = new WeakMap()),
    (hs = new WeakMap()));
  var Ar = cf;
  function mu() {
    return new Date().getTime();
  }
  function kp(r) {
    return Be(
      r.replace(/%([0-9a-f][0-9a-f])/gi, (e, t) =>
        String.fromCharCode(parseInt(t, 16)),
      ),
    );
  }
  function Bp(r) {
    return new Promise((e) => setTimeout(e, r));
  }
  var Cp = BigInt(-1),
    nr = BigInt(0),
    Ei = BigInt(1),
    Np = BigInt(5),
    vi = {},
    ki = "0000";
  for (; ki.length < 80;) ki += ki;
  function xs(r) {
    let e = ki;
    for (; e.length < r;) e += e;
    return BigInt("1" + e.substring(0, r));
  }
  function Ya(r, e, t) {
    let n = BigInt(e.width);
    if (e.signed) {
      let s = Ei << (n - Ei);
      (T(t == null || (r >= -s && r < s), "overflow", "NUMERIC_FAULT", {
        operation: t,
        fault: "overflow",
        value: r,
      }),
        r > nr ? (r = bn(Lt(r, n), n)) : (r = -bn(Lt(-r, n), n)));
    } else {
      let s = Ei << n;
      (T(t == null || (r >= 0 && r < s), "overflow", "NUMERIC_FAULT", {
        operation: t,
        fault: "overflow",
        value: r,
      }),
        (r = (((r % s) + s) % s) & (s - Ei)));
    }
    return r;
  }
  function ff(r) {
    typeof r == "number" && (r = `fixed128x${r}`);
    let e = !0,
      t = 128,
      n = 18;
    if (typeof r == "string") {
      if (r !== "fixed")
        if (r === "ufixed") e = !1;
        else {
          let i = r.match(/^(u?)fixed([0-9]+)x([0-9]+)$/);
          (x(i, "invalid fixed format", "format", r),
            (e = i[1] !== "u"),
            (t = parseInt(i[2])),
            (n = parseInt(i[3])));
        }
    } else if (r) {
      let i = r,
        a = (o, c, f) =>
          i[o] == null
            ? f
            : (x(
                typeof i[o] === c,
                "invalid fixed format (" + o + " not " + c + ")",
                "format." + o,
                i[o],
              ),
              i[o]);
      ((e = a("signed", "boolean", e)),
        (t = a("width", "number", t)),
        (n = a("decimals", "number", n)));
    }
    (x(
      t % 8 === 0,
      "invalid FixedNumber width (not byte aligned)",
      "format.width",
      t,
    ),
      x(
        n <= 80,
        "invalid FixedNumber decimals (too large)",
        "format.decimals",
        n,
      ));
    let s = (e ? "" : "u") + "fixed" + String(t) + "x" + String(n);
    return { signed: e, width: t, decimals: n, name: s };
  }
  function Pp(r, e) {
    let t = "";
    r < nr && ((t = "-"), (r *= Cp));
    let n = r.toString();
    if (e === 0) return t + n;
    for (; n.length <= e;) n = ki + n;
    let s = n.length - e;
    for (
      n = n.substring(0, s) + "." + n.substring(s);
      n[0] === "0" && n[1] !== ".";
    )
      n = n.substring(1);
    for (; n[n.length - 1] === "0" && n[n.length - 2] !== ".";)
      n = n.substring(0, n.length - 1);
    return t + n;
  }
  var sr,
    Ae,
    ot,
    ye,
    ps,
    Mr,
    lf,
    uf,
    df,
    hf,
    wn = class wn {
      constructor(e, t, n) {
        v(this, ye);
        g(this, "format");
        v(this, sr);
        v(this, Ae);
        v(this, ot);
        g(this, "_value");
        (Ze(e, vi, "FixedNumber"), h(this, Ae, t), h(this, sr, n));
        let s = Pp(t, n.decimals);
        (J(this, { format: n.name, _value: s }), h(this, ot, xs(n.decimals)));
      }
      get signed() {
        return l(this, sr).signed;
      }
      get width() {
        return l(this, sr).width;
      }
      get decimals() {
        return l(this, sr).decimals;
      }
      get value() {
        return l(this, Ae);
      }
      addUnsafe(e) {
        return L(this, ye, lf).call(this, e);
      }
      add(e) {
        return L(this, ye, lf).call(this, e, "add");
      }
      subUnsafe(e) {
        return L(this, ye, uf).call(this, e);
      }
      sub(e) {
        return L(this, ye, uf).call(this, e, "sub");
      }
      mulUnsafe(e) {
        return L(this, ye, df).call(this, e);
      }
      mul(e) {
        return L(this, ye, df).call(this, e, "mul");
      }
      mulSignal(e) {
        L(this, ye, ps).call(this, e);
        let t = l(this, Ae) * l(e, Ae);
        return (
          T(
            t % l(this, ot) === nr,
            "precision lost during signalling mul",
            "NUMERIC_FAULT",
            { operation: "mulSignal", fault: "underflow", value: this },
          ),
          L(this, ye, Mr).call(this, t / l(this, ot), "mulSignal")
        );
      }
      divUnsafe(e) {
        return L(this, ye, hf).call(this, e);
      }
      div(e) {
        return L(this, ye, hf).call(this, e, "div");
      }
      divSignal(e) {
        (T(l(e, Ae) !== nr, "division by zero", "NUMERIC_FAULT", {
          operation: "div",
          fault: "divide-by-zero",
          value: this,
        }),
          L(this, ye, ps).call(this, e));
        let t = l(this, Ae) * l(this, ot);
        return (
          T(
            t % l(e, Ae) === nr,
            "precision lost during signalling div",
            "NUMERIC_FAULT",
            { operation: "divSignal", fault: "underflow", value: this },
          ),
          L(this, ye, Mr).call(this, t / l(e, Ae), "divSignal")
        );
      }
      cmp(e) {
        let t = this.value,
          n = e.value,
          s = this.decimals - e.decimals;
        return (
          s > 0 ? (n *= xs(s)) : s < 0 && (t *= xs(-s)),
          t < n ? -1 : t > n ? 1 : 0
        );
      }
      eq(e) {
        return this.cmp(e) === 0;
      }
      lt(e) {
        return this.cmp(e) < 0;
      }
      lte(e) {
        return this.cmp(e) <= 0;
      }
      gt(e) {
        return this.cmp(e) > 0;
      }
      gte(e) {
        return this.cmp(e) >= 0;
      }
      floor() {
        let e = l(this, Ae);
        return (
          l(this, Ae) < nr && (e -= l(this, ot) - Ei),
          (e = (l(this, Ae) / l(this, ot)) * l(this, ot)),
          L(this, ye, Mr).call(this, e, "floor")
        );
      }
      ceiling() {
        let e = l(this, Ae);
        return (
          l(this, Ae) > nr && (e += l(this, ot) - Ei),
          (e = (l(this, Ae) / l(this, ot)) * l(this, ot)),
          L(this, ye, Mr).call(this, e, "ceiling")
        );
      }
      round(e) {
        if ((e == null && (e = 0), e >= this.decimals)) return this;
        let t = this.decimals - e,
          n = Np * xs(t - 1),
          s = this.value + n,
          i = xs(t);
        return (
          (s = (s / i) * i),
          Ya(s, l(this, sr), "round"),
          new wn(vi, s, l(this, sr))
        );
      }
      isZero() {
        return l(this, Ae) === nr;
      }
      isNegative() {
        return l(this, Ae) < nr;
      }
      toString() {
        return this._value;
      }
      toUnsafeFloat() {
        return parseFloat(this.toString());
      }
      toFormat(e) {
        return wn.fromString(this.toString(), e);
      }
      static fromValue(e, t, n) {
        let s = t == null ? 0 : ee(t),
          i = ff(n),
          a = W(e, "value"),
          o = s - i.decimals;
        if (o > 0) {
          let c = xs(o);
          (T(
            a % c === nr,
            "value loses precision for format",
            "NUMERIC_FAULT",
            { operation: "fromValue", fault: "underflow", value: e },
          ),
            (a /= c));
        } else o < 0 && (a *= xs(-o));
        return (Ya(a, i, "fromValue"), new wn(vi, a, i));
      }
      static fromString(e, t) {
        let n = e.match(/^(-?)([0-9]*)\.?([0-9]*)$/);
        x(
          n && n[2].length + n[3].length > 0,
          "invalid FixedNumber string value",
          "value",
          e,
        );
        let s = ff(t),
          i = n[2] || "0",
          a = n[3] || "";
        for (; a.length < s.decimals;) a += ki;
        (T(
          a.substring(s.decimals).match(/^0*$/),
          "too many decimals for format",
          "NUMERIC_FAULT",
          { operation: "fromString", fault: "underflow", value: e },
        ),
          (a = a.substring(0, s.decimals)));
        let o = BigInt(n[1] + i + a);
        return (Ya(o, s, "fromString"), new wn(vi, o, s));
      }
      static fromBytes(e, t) {
        let n = Xt(Q(e, "value")),
          s = ff(t);
        return (
          s.signed && (n = bn(n, s.width)),
          Ya(n, s, "fromBytes"),
          new wn(vi, n, s)
        );
      }
    };
  ((sr = new WeakMap()),
    (Ae = new WeakMap()),
    (ot = new WeakMap()),
    (ye = new WeakSet()),
    (ps = function (e) {
      x(
        this.format === e.format,
        "incompatible format; use fixedNumber.toFormat",
        "other",
        e,
      );
    }),
    (Mr = function (e, t) {
      return ((e = Ya(e, l(this, sr), t)), new wn(vi, e, l(this, sr)));
    }),
    (lf = function (e, t) {
      return (
        L(this, ye, ps).call(this, e),
        L(this, ye, Mr).call(this, l(this, Ae) + l(e, Ae), t)
      );
    }),
    (uf = function (e, t) {
      return (
        L(this, ye, ps).call(this, e),
        L(this, ye, Mr).call(this, l(this, Ae) - l(e, Ae), t)
      );
    }),
    (df = function (e, t) {
      return (
        L(this, ye, ps).call(this, e),
        L(this, ye, Mr).call(this, (l(this, Ae) * l(e, Ae)) / l(this, ot), t)
      );
    }),
    (hf = function (e, t) {
      return (
        T(l(e, Ae) !== nr, "division by zero", "NUMERIC_FAULT", {
          operation: "div",
          fault: "divide-by-zero",
          value: this,
        }),
        L(this, ye, ps).call(this, e),
        L(this, ye, Mr).call(this, (l(this, Ae) * l(this, ot)) / l(e, Ae), t)
      );
    }));
  var Za = wn;
  function Tp(r) {
    let e = r.toString(16);
    for (; e.length < 2;) e = "0" + e;
    return "0x" + e;
  }
  function vu(r, e, t) {
    let n = 0;
    for (let s = 0; s < t; s++) n = n * 256 + r[e + s];
    return n;
  }
  function Eu(r, e, t, n) {
    let s = [];
    for (; t < e + 1 + n;) {
      let i = ku(r, t);
      (s.push(i.result),
        (t += i.consumed),
        T(t <= e + 1 + n, "child data too short", "BUFFER_OVERRUN", {
          buffer: r,
          length: n,
          offset: e,
        }));
    }
    return { consumed: 1 + n, result: s };
  }
  function ku(r, e) {
    T(r.length !== 0, "data too short", "BUFFER_OVERRUN", {
      buffer: r,
      length: 0,
      offset: 1,
    });
    let t = (n) => {
      T(n <= r.length, "data short segment too short", "BUFFER_OVERRUN", {
        buffer: r,
        length: r.length,
        offset: n,
      });
    };
    if (r[e] >= 248) {
      let n = r[e] - 247;
      t(e + 1 + n);
      let s = vu(r, e + 1, n);
      return (t(e + 1 + n + s), Eu(r, e, e + 1 + n, n + s));
    } else if (r[e] >= 192) {
      let n = r[e] - 192;
      return (t(e + 1 + n), Eu(r, e, e + 1, n));
    } else if (r[e] >= 184) {
      let n = r[e] - 183;
      t(e + 1 + n);
      let s = vu(r, e + 1, n);
      t(e + 1 + n + s);
      let i = D(r.slice(e + 1 + n, e + 1 + n + s));
      return { consumed: 1 + n + s, result: i };
    } else if (r[e] >= 128) {
      let n = r[e] - 128;
      t(e + 1 + n);
      let s = D(r.slice(e + 1, e + 1 + n));
      return { consumed: 1 + n, result: s };
    }
    return { consumed: 1, result: Tp(r[e]) };
  }
  function bs(r) {
    let e = Q(r, "data"),
      t = ku(e, 0);
    return (
      x(
        t.consumed === e.length,
        "unexpected junk after rlp payload",
        "data",
        r,
      ),
      t.result
    );
  }
  function Bu(r) {
    let e = [];
    for (; r;) (e.unshift(r & 255), (r >>= 8));
    return e;
  }
  function Nu(r) {
    if (Array.isArray(r)) {
      let n = [];
      if (
        (r.forEach(function (i) {
          n = n.concat(Nu(i));
        }),
        n.length <= 55)
      )
        return (n.unshift(192 + n.length), n);
      let s = Bu(n.length);
      return (s.unshift(247 + s.length), s.concat(n));
    }
    let e = Array.prototype.slice.call(Q(r, "object"));
    if (e.length === 1 && e[0] <= 127) return e;
    if (e.length <= 55) return (e.unshift(128 + e.length), e);
    let t = Bu(e.length);
    return (t.unshift(183 + t.length), t.concat(e));
  }
  var Cu = "0123456789abcdef";
  function ir(r) {
    let e = "0x";
    for (let t of Nu(r)) ((e += Cu[t >> 4]), (e += Cu[t & 15]));
    return e;
  }
  var Ip = ["wei", "kwei", "mwei", "gwei", "szabo", "finney", "ether"];
  function xf(r, e) {
    x(typeof r == "string", "value must be a string", "value", r);
    let t = 18;
    if (typeof e == "string") {
      let n = Ip.indexOf(e);
      (x(n >= 0, "invalid unit", "unit", e), (t = 3 * n));
    } else e != null && (t = ee(e, "unit"));
    return Za.fromString(r, { decimals: t, width: 512 }).value;
  }
  function Bi(r) {
    return xf(r, 18);
  }
  function xc(r) {
    let e = Q(r, "randomBytes");
    ((e[6] = (e[6] & 15) | 64), (e[8] = (e[8] & 63) | 128));
    let t = D(e);
    return [
      t.substring(2, 10),
      t.substring(10, 14),
      t.substring(14, 18),
      t.substring(18, 22),
      t.substring(22, 34),
    ].join("-");
  }
  var We = 32,
    pf = new Uint8Array(We),
    Up = ["then"],
    pc = {},
    Iu = new WeakMap();
  function gs(r) {
    return Iu.get(r);
  }
  function Pu(r, e) {
    Iu.set(r, e);
  }
  function qa(r, e) {
    let t = new Error(
      `deferred error during ABI decoding triggered accessing ${r}`,
    );
    throw ((t.error = e), t);
  }
  function bf(r, e, t) {
    return r.indexOf(null) >= 0
      ? e.map((n, s) => (n instanceof Hr ? bf(gs(n), n, t) : n))
      : r.reduce((n, s, i) => {
          let a = e.getValue(s);
          return (
            s in n ||
              (t && a instanceof Hr && (a = bf(gs(a), a, t)), (n[s] = a)),
            n
          );
        }, {});
  }
  var Ni,
    Ci = class Ci extends Array {
      constructor(...t) {
        let n = t[0],
          s = t[1],
          i = (t[2] || []).slice(),
          a = !0;
        n !== pc && ((s = t), (i = []), (a = !1));
        super(s.length);
        v(this, Ni);
        s.forEach((f, u) => {
          this[u] = f;
        });
        let o = i.reduce(
          (f, u) => (typeof u == "string" && f.set(u, (f.get(u) || 0) + 1), f),
          new Map(),
        );
        if (
          (Pu(
            this,
            Object.freeze(
              s.map((f, u) => {
                let d = i[u];
                return d != null && o.get(d) === 1 ? d : null;
              }),
            ),
          ),
          h(this, Ni, []),
          l(this, Ni) == null && l(this, Ni),
          !a)
        )
          return;
        Object.freeze(this);
        let c = new Proxy(this, {
          get: (f, u, d) => {
            if (typeof u == "string") {
              if (u.match(/^[0-9]+$/)) {
                let b = ee(u, "%index");
                if (b < 0 || b >= this.length)
                  throw new RangeError("out of result range");
                let E = f[b];
                return (E instanceof Error && qa(`index ${b}`, E), E);
              }
              if (Up.indexOf(u) >= 0) return Reflect.get(f, u, d);
              let p = f[u];
              if (p instanceof Function)
                return function (...b) {
                  return p.apply(this === d ? f : this, b);
                };
              if (!(u in f))
                return f.getValue.apply(this === d ? f : this, [u]);
            }
            return Reflect.get(f, u, d);
          },
        });
        return (Pu(c, gs(this)), c);
      }
      toArray(t) {
        let n = [];
        return (
          this.forEach((s, i) => {
            (s instanceof Error && qa(`index ${i}`, s),
              t && s instanceof Ci && (s = s.toArray(t)),
              n.push(s));
          }),
          n
        );
      }
      toObject(t) {
        let n = gs(this);
        return n.reduce(
          (s, i, a) => (
            T(
              i != null,
              `value at index ${a} unnamed`,
              "UNSUPPORTED_OPERATION",
              { operation: "toObject()" },
            ),
            bf(n, this, t)
          ),
          {},
        );
      }
      slice(t, n) {
        (t == null && (t = 0),
          t < 0 && ((t += this.length), t < 0 && (t = 0)),
          n == null && (n = this.length),
          n < 0 && ((n += this.length), n < 0 && (n = 0)),
          n > this.length && (n = this.length));
        let s = gs(this),
          i = [],
          a = [];
        for (let o = t; o < n; o++) (i.push(this[o]), a.push(s[o]));
        return new Ci(pc, i, a);
      }
      filter(t, n) {
        let s = gs(this),
          i = [],
          a = [];
        for (let o = 0; o < this.length; o++) {
          let c = this[o];
          (c instanceof Error && qa(`index ${o}`, c),
            t.call(n, c, o, this) && (i.push(c), a.push(s[o])));
        }
        return new Ci(pc, i, a);
      }
      map(t, n) {
        let s = [];
        for (let i = 0; i < this.length; i++) {
          let a = this[i];
          (a instanceof Error && qa(`index ${i}`, a),
            s.push(t.call(n, a, i, this)));
        }
        return s;
      }
      getValue(t) {
        let n = gs(this).indexOf(t);
        if (n === -1) return;
        let s = this[n];
        return (
          s instanceof Error && qa(`property ${JSON.stringify(t)}`, s.error),
          s
        );
      }
      static fromItems(t, n) {
        return new Ci(pc, t, n);
      }
    };
  Ni = new WeakMap();
  var Hr = Ci;
  function Tu(r) {
    let e = Ie(r);
    return (
      T(e.length <= We, "value out-of-bounds", "BUFFER_OVERRUN", {
        buffer: e,
        length: We,
        offset: e.length,
      }),
      e.length !== We && (e = ke(ae([pf.slice(e.length % We), e]))),
      e
    );
  }
  var He = class {
      constructor(e, t, n, s) {
        g(this, "name");
        g(this, "type");
        g(this, "localName");
        g(this, "dynamic");
        J(
          this,
          { name: e, type: t, localName: n, dynamic: s },
          {
            name: "string",
            type: "string",
            localName: "string",
            dynamic: "boolean",
          },
        );
      }
      _throwError(e, t) {
        x(!1, e, this.localName, t);
      }
    },
    Fr,
    ms,
    Pi,
    bc,
    As = class {
      constructor() {
        v(this, Pi);
        v(this, Fr);
        v(this, ms);
        (h(this, Fr, []), h(this, ms, 0));
      }
      get data() {
        return ae(l(this, Fr));
      }
      get length() {
        return l(this, ms);
      }
      appendWriter(e) {
        return L(this, Pi, bc).call(this, ke(e.data));
      }
      writeBytes(e) {
        let t = ke(e),
          n = t.length % We;
        return (
          n && (t = ke(ae([t, pf.slice(n)]))),
          L(this, Pi, bc).call(this, t)
        );
      }
      writeValue(e) {
        return L(this, Pi, bc).call(this, Tu(e));
      }
      writeUpdatableValue() {
        let e = l(this, Fr).length;
        return (
          l(this, Fr).push(pf),
          h(this, ms, l(this, ms) + We),
          (t) => {
            l(this, Fr)[e] = Tu(t);
          }
        );
      }
    };
  ((Fr = new WeakMap()),
    (ms = new WeakMap()),
    (Pi = new WeakSet()),
    (bc = function (e) {
      return (
        l(this, Fr).push(e),
        h(this, ms, l(this, ms) + e.length),
        e.length
      );
    }));
  var yt,
    kt,
    ys,
    ws,
    An,
    vs,
    gf,
    Ru,
    mf = class mf {
      constructor(e, t, n) {
        v(this, vs);
        g(this, "allowLoose");
        v(this, yt);
        v(this, kt);
        v(this, ys);
        v(this, ws);
        v(this, An);
        (J(this, { allowLoose: !!t }),
          h(this, yt, ke(e)),
          h(this, ys, 0),
          h(this, ws, null),
          h(this, An, n ?? 1024),
          h(this, kt, 0));
      }
      get data() {
        return D(l(this, yt));
      }
      get dataLength() {
        return l(this, yt).length;
      }
      get consumed() {
        return l(this, kt);
      }
      get bytes() {
        return new Uint8Array(l(this, yt));
      }
      subReader(e) {
        let t = new mf(
          l(this, yt).slice(l(this, kt) + e),
          this.allowLoose,
          l(this, An),
        );
        return (h(t, ws, this), t);
      }
      readBytes(e, t) {
        let n = L(this, vs, Ru).call(this, 0, e, !!t);
        return (
          L(this, vs, gf).call(this, e),
          h(this, kt, l(this, kt) + n.length),
          n.slice(0, e)
        );
      }
      readValue() {
        return Xt(this.readBytes(We));
      }
      readIndex() {
        return ac(this.readBytes(We));
      }
    };
  ((yt = new WeakMap()),
    (kt = new WeakMap()),
    (ys = new WeakMap()),
    (ws = new WeakMap()),
    (An = new WeakMap()),
    (vs = new WeakSet()),
    (gf = function (e) {
      var t;
      if (l(this, ws)) return L((t = l(this, ws)), vs, gf).call(t, e);
      (h(this, ys, l(this, ys) + e),
        T(
          l(this, An) < 1 || l(this, ys) <= l(this, An) * this.dataLength,
          `compressed ABI data exceeds inflation ratio of ${l(this, An)} ( see: https://github.com/ethers-io/ethers.js/issues/4537 )`,
          "BUFFER_OVERRUN",
          {
            buffer: ke(l(this, yt)),
            offset: l(this, kt),
            length: e,
            info: { bytesRead: l(this, ys), dataLength: this.dataLength },
          },
        ));
    }),
    (Ru = function (e, t, n) {
      let s = Math.ceil(t / We) * We;
      return (
        l(this, kt) + s > l(this, yt).length &&
          (this.allowLoose && n && l(this, kt) + t <= l(this, yt).length
            ? (s = t)
            : T(!1, "data out-of-bounds", "BUFFER_OVERRUN", {
                buffer: ke(l(this, yt)),
                length: l(this, yt).length,
                offset: l(this, kt) + s,
              })),
        l(this, yt).slice(l(this, kt), l(this, kt) + s)
      );
    }));
  var gc = mf;
  function qe(r) {
    if (!Number.isSafeInteger(r) || r < 0)
      throw new Error(`Wrong positive integer: ${r}`);
  }
  function Xa(r, ...e) {
    if (!(r instanceof Uint8Array)) throw new Error("Expected Uint8Array");
    if (e.length > 0 && !e.includes(r.length))
      throw new Error(
        `Expected Uint8Array of length ${e}, not of length=${r.length}`,
      );
  }
  function mc(r) {
    if (typeof r != "function" || typeof r.create != "function")
      throw new Error("Hash should be wrapped by utils.wrapConstructor");
    (qe(r.outputLen), qe(r.blockLen));
  }
  function Gr(r, e = !0) {
    if (r.destroyed) throw new Error("Hash instance has been destroyed");
    if (e && r.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function yc(r, e) {
    Xa(r);
    let t = e.outputLen;
    if (r.length < t)
      throw new Error(
        `digestInto() expects output buffer of length at least ${t}`,
      );
  }
  var wc =
    typeof globalThis == "object" && "crypto" in globalThis
      ? globalThis.crypto
      : void 0;
  var Su = (r) => r instanceof Uint8Array;
  var Ti = (r) =>
      new Uint32Array(r.buffer, r.byteOffset, Math.floor(r.byteLength / 4)),
    Ii = (r) => new DataView(r.buffer, r.byteOffset, r.byteLength),
    ar = (r, e) => (r << (32 - e)) | (r >>> e),
    Dp = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  if (!Dp) throw new Error("Non little-endian hardware is not supported");
  var Mp = async () => {};
  async function Ac(r, e, t) {
    let n = Date.now();
    for (let s = 0; s < r; s++) {
      t(s);
      let i = Date.now() - n;
      (i >= 0 && i < e) || (await Mp(), (n += i));
    }
  }
  function Fp(r) {
    if (typeof r != "string")
      throw new Error(`utf8ToBytes expected string, got ${typeof r}`);
    return new Uint8Array(new TextEncoder().encode(r));
  }
  function or(r) {
    if ((typeof r == "string" && (r = Fp(r)), !Su(r)))
      throw new Error(`expected Uint8Array, got ${typeof r}`);
    return r;
  }
  function Ou(...r) {
    let e = new Uint8Array(r.reduce((n, s) => n + s.length, 0)),
      t = 0;
    return (
      r.forEach((n) => {
        if (!Su(n)) throw new Error("Uint8Array expected");
        (e.set(n, t), (t += n.length));
      }),
      e
    );
  }
  var vn = class {
      clone() {
        return this._cloneInto();
      }
    },
    Hp = {}.toString;
  function vc(r, e) {
    if (e !== void 0 && Hp.call(e) !== "[object Object]")
      throw new Error("Options should be object or undefined");
    return Object.assign(r, e);
  }
  function En(r) {
    let e = (n) => r().update(or(n)).digest(),
      t = r();
    return (
      (e.outputLen = t.outputLen),
      (e.blockLen = t.blockLen),
      (e.create = () => r()),
      e
    );
  }
  function Lu(r) {
    let e = (n, s) => r(s).update(or(n)).digest(),
      t = r({});
    return (
      (e.outputLen = t.outputLen),
      (e.blockLen = t.blockLen),
      (e.create = (n) => r(n)),
      e
    );
  }
  function Uu(r = 32) {
    if (wc && typeof wc.getRandomValues == "function")
      return wc.getRandomValues(new Uint8Array(r));
    throw new Error("crypto.getRandomValues must be defined");
  }
  var Ec = class extends vn {
      constructor(e, t) {
        (super(), (this.finished = !1), (this.destroyed = !1), mc(e));
        let n = or(t);
        if (((this.iHash = e.create()), typeof this.iHash.update != "function"))
          throw new Error(
            "Expected instance of class which extends utils.Hash",
          );
        ((this.blockLen = this.iHash.blockLen),
          (this.outputLen = this.iHash.outputLen));
        let s = this.blockLen,
          i = new Uint8Array(s);
        i.set(n.length > s ? e.create().update(n).digest() : n);
        for (let a = 0; a < i.length; a++) i[a] ^= 54;
        (this.iHash.update(i), (this.oHash = e.create()));
        for (let a = 0; a < i.length; a++) i[a] ^= 106;
        (this.oHash.update(i), i.fill(0));
      }
      update(e) {
        return (Gr(this), this.iHash.update(e), this);
      }
      digestInto(e) {
        (Gr(this),
          Xa(e, this.outputLen),
          (this.finished = !0),
          this.iHash.digestInto(e),
          this.oHash.update(e),
          this.oHash.digestInto(e),
          this.destroy());
      }
      digest() {
        let e = new Uint8Array(this.oHash.outputLen);
        return (this.digestInto(e), e);
      }
      _cloneInto(e) {
        e || (e = Object.create(Object.getPrototypeOf(this), {}));
        let {
          oHash: t,
          iHash: n,
          finished: s,
          destroyed: i,
          blockLen: a,
          outputLen: o,
        } = this;
        return (
          (e = e),
          (e.finished = s),
          (e.destroyed = i),
          (e.blockLen = a),
          (e.outputLen = o),
          (e.oHash = t._cloneInto(e.oHash)),
          (e.iHash = n._cloneInto(e.iHash)),
          e
        );
      }
      destroy() {
        ((this.destroyed = !0), this.oHash.destroy(), this.iHash.destroy());
      }
    },
    Es = (r, e, t) => new Ec(r, e).update(t).digest();
  Es.create = (r, e) => new Ec(r, e);
  function Gp(r, e, t, n) {
    mc(r);
    let s = vc({ dkLen: 32, asyncTick: 10 }, n),
      { c: i, dkLen: a, asyncTick: o } = s;
    if ((qe(i), qe(a), qe(o), i < 1))
      throw new Error("PBKDF2: iterations (c) should be >= 1");
    let c = or(e),
      f = or(t),
      u = new Uint8Array(a),
      d = Es.create(r, c),
      p = d._cloneInto().update(f);
    return { c: i, dkLen: a, asyncTick: o, DK: u, PRF: d, PRFSalt: p };
  }
  function _p(r, e, t, n, s) {
    return (r.destroy(), e.destroy(), n && n.destroy(), s.fill(0), t);
  }
  function eo(r, e, t, n) {
    let { c: s, dkLen: i, DK: a, PRF: o, PRFSalt: c } = Gp(r, e, t, n),
      f,
      u = new Uint8Array(4),
      d = Ii(u),
      p = new Uint8Array(o.outputLen);
    for (let b = 1, E = 0; E < i; b++, E += o.outputLen) {
      let w = a.subarray(E, E + o.outputLen);
      (d.setInt32(0, b, !1),
        (f = c._cloneInto(f)).update(u).digestInto(p),
        w.set(p.subarray(0, w.length)));
      for (let N = 1; N < s; N++) {
        o._cloneInto(f).update(p).digestInto(p);
        for (let R = 0; R < w.length; R++) w[R] ^= p[R];
      }
    }
    return _p(o, c, a, f, p);
  }
  function Vp(r, e, t, n) {
    if (typeof r.setBigUint64 == "function") return r.setBigUint64(e, t, n);
    let s = BigInt(32),
      i = BigInt(4294967295),
      a = Number((t >> s) & i),
      o = Number(t & i),
      c = n ? 4 : 0,
      f = n ? 0 : 4;
    (r.setUint32(e + c, a, n), r.setUint32(e + f, o, n));
  }
  var kn = class extends vn {
    constructor(e, t, n, s) {
      (super(),
        (this.blockLen = e),
        (this.outputLen = t),
        (this.padOffset = n),
        (this.isLE = s),
        (this.finished = !1),
        (this.length = 0),
        (this.pos = 0),
        (this.destroyed = !1),
        (this.buffer = new Uint8Array(e)),
        (this.view = Ii(this.buffer)));
    }
    update(e) {
      Gr(this);
      let { view: t, buffer: n, blockLen: s } = this;
      e = or(e);
      let i = e.length;
      for (let a = 0; a < i;) {
        let o = Math.min(s - this.pos, i - a);
        if (o === s) {
          let c = Ii(e);
          for (; s <= i - a; a += s) this.process(c, a);
          continue;
        }
        (n.set(e.subarray(a, a + o), this.pos),
          (this.pos += o),
          (a += o),
          this.pos === s && (this.process(t, 0), (this.pos = 0)));
      }
      return ((this.length += e.length), this.roundClean(), this);
    }
    digestInto(e) {
      (Gr(this), yc(e, this), (this.finished = !0));
      let { buffer: t, view: n, blockLen: s, isLE: i } = this,
        { pos: a } = this;
      ((t[a++] = 128),
        this.buffer.subarray(a).fill(0),
        this.padOffset > s - a && (this.process(n, 0), (a = 0)));
      for (let d = a; d < s; d++) t[d] = 0;
      (Vp(n, s - 8, BigInt(this.length * 8), i), this.process(n, 0));
      let o = Ii(e),
        c = this.outputLen;
      if (c % 4) throw new Error("_sha2: outputLen should be aligned to 32bit");
      let f = c / 4,
        u = this.get();
      if (f > u.length) throw new Error("_sha2: outputLen bigger than state");
      for (let d = 0; d < f; d++) o.setUint32(4 * d, u[d], i);
    }
    digest() {
      let { buffer: e, outputLen: t } = this;
      this.digestInto(e);
      let n = e.slice(0, t);
      return (this.destroy(), n);
    }
    _cloneInto(e) {
      (e || (e = new this.constructor()), e.set(...this.get()));
      let {
        blockLen: t,
        buffer: n,
        length: s,
        finished: i,
        destroyed: a,
        pos: o,
      } = this;
      return (
        (e.length = s),
        (e.pos = o),
        (e.finished = i),
        (e.destroyed = a),
        s % t && e.buffer.set(n),
        e
      );
    }
  };
  var Qp = (r, e, t) => (r & e) ^ (~r & t),
    Kp = (r, e, t) => (r & e) ^ (r & t) ^ (e & t),
    Jp = new Uint32Array([
      1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993,
      2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987,
      1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774,
      264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
      2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711,
      113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291,
      1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411,
      3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344,
      430227734, 506948616, 659060556, 883997877, 958139571, 1322822218,
      1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424,
      2428436474, 2756734187, 3204031479, 3329325298,
    ]),
    Bn = new Uint32Array([
      1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924,
      528734635, 1541459225,
    ]),
    Cn = new Uint32Array(64),
    yf = class extends kn {
      constructor() {
        (super(64, 32, 8, !1),
          (this.A = Bn[0] | 0),
          (this.B = Bn[1] | 0),
          (this.C = Bn[2] | 0),
          (this.D = Bn[3] | 0),
          (this.E = Bn[4] | 0),
          (this.F = Bn[5] | 0),
          (this.G = Bn[6] | 0),
          (this.H = Bn[7] | 0));
      }
      get() {
        let { A: e, B: t, C: n, D: s, E: i, F: a, G: o, H: c } = this;
        return [e, t, n, s, i, a, o, c];
      }
      set(e, t, n, s, i, a, o, c) {
        ((this.A = e | 0),
          (this.B = t | 0),
          (this.C = n | 0),
          (this.D = s | 0),
          (this.E = i | 0),
          (this.F = a | 0),
          (this.G = o | 0),
          (this.H = c | 0));
      }
      process(e, t) {
        for (let d = 0; d < 16; d++, t += 4) Cn[d] = e.getUint32(t, !1);
        for (let d = 16; d < 64; d++) {
          let p = Cn[d - 15],
            b = Cn[d - 2],
            E = ar(p, 7) ^ ar(p, 18) ^ (p >>> 3),
            w = ar(b, 17) ^ ar(b, 19) ^ (b >>> 10);
          Cn[d] = (w + Cn[d - 7] + E + Cn[d - 16]) | 0;
        }
        let { A: n, B: s, C: i, D: a, E: o, F: c, G: f, H: u } = this;
        for (let d = 0; d < 64; d++) {
          let p = ar(o, 6) ^ ar(o, 11) ^ ar(o, 25),
            b = (u + p + Qp(o, c, f) + Jp[d] + Cn[d]) | 0,
            w = ((ar(n, 2) ^ ar(n, 13) ^ ar(n, 22)) + Kp(n, s, i)) | 0;
          ((u = f),
            (f = c),
            (c = o),
            (o = (a + b) | 0),
            (a = i),
            (i = s),
            (s = n),
            (n = (b + w) | 0));
        }
        ((n = (n + this.A) | 0),
          (s = (s + this.B) | 0),
          (i = (i + this.C) | 0),
          (a = (a + this.D) | 0),
          (o = (o + this.E) | 0),
          (c = (c + this.F) | 0),
          (f = (f + this.G) | 0),
          (u = (u + this.H) | 0),
          this.set(n, s, i, a, o, c, f, u));
      }
      roundClean() {
        Cn.fill(0);
      }
      destroy() {
        (this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0));
      }
    };
  var _r = En(() => new yf());
  var kc = BigInt(4294967295),
    wf = BigInt(32);
  function Du(r, e = !1) {
    return e
      ? { h: Number(r & kc), l: Number((r >> wf) & kc) }
      : { h: Number((r >> wf) & kc) | 0, l: Number(r & kc) | 0 };
  }
  function Af(r, e = !1) {
    let t = new Uint32Array(r.length),
      n = new Uint32Array(r.length);
    for (let s = 0; s < r.length; s++) {
      let { h: i, l: a } = Du(r[s], e);
      [t[s], n[s]] = [i, a];
    }
    return [t, n];
  }
  var zp = (r, e) => (BigInt(r >>> 0) << wf) | BigInt(e >>> 0),
    Wp = (r, e, t) => r >>> t,
    $p = (r, e, t) => (r << (32 - t)) | (e >>> t),
    jp = (r, e, t) => (r >>> t) | (e << (32 - t)),
    Yp = (r, e, t) => (r << (32 - t)) | (e >>> t),
    Zp = (r, e, t) => (r << (64 - t)) | (e >>> (t - 32)),
    qp = (r, e, t) => (r >>> (t - 32)) | (e << (64 - t)),
    Xp = (r, e) => e,
    e1 = (r, e) => r,
    vf = (r, e, t) => (r << t) | (e >>> (32 - t)),
    Ef = (r, e, t) => (e << t) | (r >>> (32 - t)),
    kf = (r, e, t) => (e << (t - 32)) | (r >>> (64 - t)),
    Bf = (r, e, t) => (r << (t - 32)) | (e >>> (64 - t));
  function t1(r, e, t, n) {
    let s = (e >>> 0) + (n >>> 0);
    return { h: (r + t + ((s / 2 ** 32) | 0)) | 0, l: s | 0 };
  }
  var r1 = (r, e, t) => (r >>> 0) + (e >>> 0) + (t >>> 0),
    n1 = (r, e, t, n) => (e + t + n + ((r / 2 ** 32) | 0)) | 0,
    s1 = (r, e, t, n) => (r >>> 0) + (e >>> 0) + (t >>> 0) + (n >>> 0),
    i1 = (r, e, t, n, s) => (e + t + n + s + ((r / 2 ** 32) | 0)) | 0,
    a1 = (r, e, t, n, s) =>
      (r >>> 0) + (e >>> 0) + (t >>> 0) + (n >>> 0) + (s >>> 0),
    o1 = (r, e, t, n, s, i) => (e + t + n + s + i + ((r / 2 ** 32) | 0)) | 0;
  var c1 = {
      fromBig: Du,
      split: Af,
      toBig: zp,
      shrSH: Wp,
      shrSL: $p,
      rotrSH: jp,
      rotrSL: Yp,
      rotrBH: Zp,
      rotrBL: qp,
      rotr32H: Xp,
      rotr32L: e1,
      rotlSH: vf,
      rotlSL: Ef,
      rotlBH: kf,
      rotlBL: Bf,
      add: t1,
      add3L: r1,
      add3H: n1,
      add4L: s1,
      add4H: i1,
      add5H: o1,
      add5L: a1,
    },
    oe = c1;
  var [f1, l1] = oe.split(
      [
        "0x428a2f98d728ae22",
        "0x7137449123ef65cd",
        "0xb5c0fbcfec4d3b2f",
        "0xe9b5dba58189dbbc",
        "0x3956c25bf348b538",
        "0x59f111f1b605d019",
        "0x923f82a4af194f9b",
        "0xab1c5ed5da6d8118",
        "0xd807aa98a3030242",
        "0x12835b0145706fbe",
        "0x243185be4ee4b28c",
        "0x550c7dc3d5ffb4e2",
        "0x72be5d74f27b896f",
        "0x80deb1fe3b1696b1",
        "0x9bdc06a725c71235",
        "0xc19bf174cf692694",
        "0xe49b69c19ef14ad2",
        "0xefbe4786384f25e3",
        "0x0fc19dc68b8cd5b5",
        "0x240ca1cc77ac9c65",
        "0x2de92c6f592b0275",
        "0x4a7484aa6ea6e483",
        "0x5cb0a9dcbd41fbd4",
        "0x76f988da831153b5",
        "0x983e5152ee66dfab",
        "0xa831c66d2db43210",
        "0xb00327c898fb213f",
        "0xbf597fc7beef0ee4",
        "0xc6e00bf33da88fc2",
        "0xd5a79147930aa725",
        "0x06ca6351e003826f",
        "0x142929670a0e6e70",
        "0x27b70a8546d22ffc",
        "0x2e1b21385c26c926",
        "0x4d2c6dfc5ac42aed",
        "0x53380d139d95b3df",
        "0x650a73548baf63de",
        "0x766a0abb3c77b2a8",
        "0x81c2c92e47edaee6",
        "0x92722c851482353b",
        "0xa2bfe8a14cf10364",
        "0xa81a664bbc423001",
        "0xc24b8b70d0f89791",
        "0xc76c51a30654be30",
        "0xd192e819d6ef5218",
        "0xd69906245565a910",
        "0xf40e35855771202a",
        "0x106aa07032bbd1b8",
        "0x19a4c116b8d2d0c8",
        "0x1e376c085141ab53",
        "0x2748774cdf8eeb99",
        "0x34b0bcb5e19b48a8",
        "0x391c0cb3c5c95a63",
        "0x4ed8aa4ae3418acb",
        "0x5b9cca4f7763e373",
        "0x682e6ff3d6b2b8a3",
        "0x748f82ee5defb2fc",
        "0x78a5636f43172f60",
        "0x84c87814a1f0ab72",
        "0x8cc702081a6439ec",
        "0x90befffa23631e28",
        "0xa4506cebde82bde9",
        "0xbef9a3f7b2c67915",
        "0xc67178f2e372532b",
        "0xca273eceea26619c",
        "0xd186b8c721c0c207",
        "0xeada7dd6cde0eb1e",
        "0xf57d4f7fee6ed178",
        "0x06f067aa72176fba",
        "0x0a637dc5a2c898a6",
        "0x113f9804bef90dae",
        "0x1b710b35131c471b",
        "0x28db77f523047d84",
        "0x32caab7b40c72493",
        "0x3c9ebe0a15c9bebc",
        "0x431d67c49c100d4c",
        "0x4cc5d4becb3e42b6",
        "0x597f299cfc657e2a",
        "0x5fcb6fab3ad6faec",
        "0x6c44198c4a475817",
      ].map((r) => BigInt(r)),
    ),
    Nn = new Uint32Array(80),
    Pn = new Uint32Array(80),
    Cf = class extends kn {
      constructor() {
        (super(128, 64, 16, !1),
          (this.Ah = 1779033703),
          (this.Al = -205731576),
          (this.Bh = -1150833019),
          (this.Bl = -2067093701),
          (this.Ch = 1013904242),
          (this.Cl = -23791573),
          (this.Dh = -1521486534),
          (this.Dl = 1595750129),
          (this.Eh = 1359893119),
          (this.El = -1377402159),
          (this.Fh = -1694144372),
          (this.Fl = 725511199),
          (this.Gh = 528734635),
          (this.Gl = -79577749),
          (this.Hh = 1541459225),
          (this.Hl = 327033209));
      }
      get() {
        let {
          Ah: e,
          Al: t,
          Bh: n,
          Bl: s,
          Ch: i,
          Cl: a,
          Dh: o,
          Dl: c,
          Eh: f,
          El: u,
          Fh: d,
          Fl: p,
          Gh: b,
          Gl: E,
          Hh: w,
          Hl: N,
        } = this;
        return [e, t, n, s, i, a, o, c, f, u, d, p, b, E, w, N];
      }
      set(e, t, n, s, i, a, o, c, f, u, d, p, b, E, w, N) {
        ((this.Ah = e | 0),
          (this.Al = t | 0),
          (this.Bh = n | 0),
          (this.Bl = s | 0),
          (this.Ch = i | 0),
          (this.Cl = a | 0),
          (this.Dh = o | 0),
          (this.Dl = c | 0),
          (this.Eh = f | 0),
          (this.El = u | 0),
          (this.Fh = d | 0),
          (this.Fl = p | 0),
          (this.Gh = b | 0),
          (this.Gl = E | 0),
          (this.Hh = w | 0),
          (this.Hl = N | 0));
      }
      process(e, t) {
        for (let C = 0; C < 16; C++, t += 4)
          ((Nn[C] = e.getUint32(t)), (Pn[C] = e.getUint32((t += 4))));
        for (let C = 16; C < 80; C++) {
          let S = Nn[C - 15] | 0,
            k = Pn[C - 15] | 0,
            A = oe.rotrSH(S, k, 1) ^ oe.rotrSH(S, k, 8) ^ oe.shrSH(S, k, 7),
            I = oe.rotrSL(S, k, 1) ^ oe.rotrSL(S, k, 8) ^ oe.shrSL(S, k, 7),
            y = Nn[C - 2] | 0,
            m = Pn[C - 2] | 0,
            U = oe.rotrSH(y, m, 19) ^ oe.rotrBH(y, m, 61) ^ oe.shrSH(y, m, 6),
            P = oe.rotrSL(y, m, 19) ^ oe.rotrBL(y, m, 61) ^ oe.shrSL(y, m, 6),
            F = oe.add4L(I, P, Pn[C - 7], Pn[C - 16]),
            Y = oe.add4H(F, A, U, Nn[C - 7], Nn[C - 16]);
          ((Nn[C] = Y | 0), (Pn[C] = F | 0));
        }
        let {
          Ah: n,
          Al: s,
          Bh: i,
          Bl: a,
          Ch: o,
          Cl: c,
          Dh: f,
          Dl: u,
          Eh: d,
          El: p,
          Fh: b,
          Fl: E,
          Gh: w,
          Gl: N,
          Hh: R,
          Hl: B,
        } = this;
        for (let C = 0; C < 80; C++) {
          let S =
              oe.rotrSH(d, p, 14) ^ oe.rotrSH(d, p, 18) ^ oe.rotrBH(d, p, 41),
            k = oe.rotrSL(d, p, 14) ^ oe.rotrSL(d, p, 18) ^ oe.rotrBL(d, p, 41),
            A = (d & b) ^ (~d & w),
            I = (p & E) ^ (~p & N),
            y = oe.add5L(B, k, I, l1[C], Pn[C]),
            m = oe.add5H(y, R, S, A, f1[C], Nn[C]),
            U = y | 0,
            P = oe.rotrSH(n, s, 28) ^ oe.rotrBH(n, s, 34) ^ oe.rotrBH(n, s, 39),
            F = oe.rotrSL(n, s, 28) ^ oe.rotrBL(n, s, 34) ^ oe.rotrBL(n, s, 39),
            Y = (n & i) ^ (n & o) ^ (i & o),
            X = (s & a) ^ (s & c) ^ (a & c);
          ((R = w | 0),
            (B = N | 0),
            (w = b | 0),
            (N = E | 0),
            (b = d | 0),
            (E = p | 0),
            ({ h: d, l: p } = oe.add(f | 0, u | 0, m | 0, U | 0)),
            (f = o | 0),
            (u = c | 0),
            (o = i | 0),
            (c = a | 0),
            (i = n | 0),
            (a = s | 0));
          let G = oe.add3L(U, F, X);
          ((n = oe.add3H(G, m, P, Y)), (s = G | 0));
        }
        (({ h: n, l: s } = oe.add(this.Ah | 0, this.Al | 0, n | 0, s | 0)),
          ({ h: i, l: a } = oe.add(this.Bh | 0, this.Bl | 0, i | 0, a | 0)),
          ({ h: o, l: c } = oe.add(this.Ch | 0, this.Cl | 0, o | 0, c | 0)),
          ({ h: f, l: u } = oe.add(this.Dh | 0, this.Dl | 0, f | 0, u | 0)),
          ({ h: d, l: p } = oe.add(this.Eh | 0, this.El | 0, d | 0, p | 0)),
          ({ h: b, l: E } = oe.add(this.Fh | 0, this.Fl | 0, b | 0, E | 0)),
          ({ h: w, l: N } = oe.add(this.Gh | 0, this.Gl | 0, w | 0, N | 0)),
          ({ h: R, l: B } = oe.add(this.Hh | 0, this.Hl | 0, R | 0, B | 0)),
          this.set(n, s, i, a, o, c, f, u, d, p, b, E, w, N, R, B));
      }
      roundClean() {
        (Nn.fill(0), Pn.fill(0));
      }
      destroy() {
        (this.buffer.fill(0),
          this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0));
      }
    };
  var Bc = En(() => new Cf());
  function u1() {
    if (typeof self < "u") return self;
    if (typeof window < "u") return window;
    if (typeof global < "u") return global;
    throw new Error("unable to locate global object");
  }
  var Mu = u1(),
    Fu = Mu.crypto || Mu.msCrypto;
  function Nf(r) {
    switch (r) {
      case "sha256":
        return _r.create();
      case "sha512":
        return Bc.create();
    }
    x(!1, "invalid hashing algorithm name", "algorithm", r);
  }
  function Hu(r, e) {
    let t = { sha256: _r, sha512: Bc }[r];
    return (
      x(t != null, "invalid hmac algorithm", "algorithm", r),
      Es.create(t, e)
    );
  }
  function Gu(r, e, t, n, s) {
    let i = { sha256: _r, sha512: Bc }[s];
    return (
      x(i != null, "invalid pbkdf2 algorithm", "algorithm", s),
      eo(i, r, e, { c: t, dkLen: n })
    );
  }
  function _u(r) {
    (T(
      Fu != null,
      "platform does not support secure random numbers",
      "UNSUPPORTED_OPERATION",
      { operation: "randomBytes" },
    ),
      x(
        Number.isInteger(r) && r > 0 && r <= 1024,
        "invalid length",
        "length",
        r,
      ));
    let e = new Uint8Array(r);
    return (Fu.getRandomValues(e), e);
  }
  var Vu = !1,
    Qu = function (r, e, t) {
      return Hu(r, e).update(t).digest();
    },
    Ku = Qu;
  function Tn(r, e, t) {
    let n = Q(e, "key"),
      s = Q(t, "data");
    return D(Ku(r, n, s));
  }
  Tn._ = Qu;
  Tn.lock = function () {
    Vu = !0;
  };
  Tn.register = function (r) {
    if (Vu) throw new Error("computeHmac is locked");
    Ku = r;
  };
  Object.freeze(Tn);
  var [Wu, $u, ju] = [[], [], []],
    d1 = BigInt(0),
    to = BigInt(1),
    h1 = BigInt(2),
    x1 = BigInt(7),
    p1 = BigInt(256),
    b1 = BigInt(113);
  for (let r = 0, e = to, t = 1, n = 0; r < 24; r++) {
    (([t, n] = [n, (2 * t + 3 * n) % 5]),
      Wu.push(2 * (5 * n + t)),
      $u.push((((r + 1) * (r + 2)) / 2) % 64));
    let s = d1;
    for (let i = 0; i < 7; i++)
      ((e = ((e << to) ^ ((e >> x1) * b1)) % p1),
        e & h1 && (s ^= to << ((to << BigInt(i)) - to)));
    ju.push(s);
  }
  var [g1, m1] = Af(ju, !0),
    Ju = (r, e, t) => (t > 32 ? kf(r, e, t) : vf(r, e, t)),
    zu = (r, e, t) => (t > 32 ? Bf(r, e, t) : Ef(r, e, t));
  function y1(r, e = 24) {
    let t = new Uint32Array(10);
    for (let n = 24 - e; n < 24; n++) {
      for (let a = 0; a < 10; a++)
        t[a] = r[a] ^ r[a + 10] ^ r[a + 20] ^ r[a + 30] ^ r[a + 40];
      for (let a = 0; a < 10; a += 2) {
        let o = (a + 8) % 10,
          c = (a + 2) % 10,
          f = t[c],
          u = t[c + 1],
          d = Ju(f, u, 1) ^ t[o],
          p = zu(f, u, 1) ^ t[o + 1];
        for (let b = 0; b < 50; b += 10) ((r[a + b] ^= d), (r[a + b + 1] ^= p));
      }
      let s = r[2],
        i = r[3];
      for (let a = 0; a < 24; a++) {
        let o = $u[a],
          c = Ju(s, i, o),
          f = zu(s, i, o),
          u = Wu[a];
        ((s = r[u]), (i = r[u + 1]), (r[u] = c), (r[u + 1] = f));
      }
      for (let a = 0; a < 50; a += 10) {
        for (let o = 0; o < 10; o++) t[o] = r[a + o];
        for (let o = 0; o < 10; o++)
          r[a + o] ^= ~t[(o + 2) % 10] & t[(o + 4) % 10];
      }
      ((r[0] ^= g1[n]), (r[1] ^= m1[n]));
    }
    t.fill(0);
  }
  var Cc = class r extends vn {
      constructor(e, t, n, s = !1, i = 24) {
        if (
          (super(),
          (this.blockLen = e),
          (this.suffix = t),
          (this.outputLen = n),
          (this.enableXOF = s),
          (this.rounds = i),
          (this.pos = 0),
          (this.posOut = 0),
          (this.finished = !1),
          (this.destroyed = !1),
          qe(n),
          0 >= this.blockLen || this.blockLen >= 200)
        )
          throw new Error("Sha3 supports only keccak-f1600 function");
        ((this.state = new Uint8Array(200)), (this.state32 = Ti(this.state)));
      }
      keccak() {
        (y1(this.state32, this.rounds), (this.posOut = 0), (this.pos = 0));
      }
      update(e) {
        Gr(this);
        let { blockLen: t, state: n } = this;
        e = or(e);
        let s = e.length;
        for (let i = 0; i < s;) {
          let a = Math.min(t - this.pos, s - i);
          for (let o = 0; o < a; o++) n[this.pos++] ^= e[i++];
          this.pos === t && this.keccak();
        }
        return this;
      }
      finish() {
        if (this.finished) return;
        this.finished = !0;
        let { state: e, suffix: t, pos: n, blockLen: s } = this;
        ((e[n] ^= t),
          t & 128 && n === s - 1 && this.keccak(),
          (e[s - 1] ^= 128),
          this.keccak());
      }
      writeInto(e) {
        (Gr(this, !1), Xa(e), this.finish());
        let t = this.state,
          { blockLen: n } = this;
        for (let s = 0, i = e.length; s < i;) {
          this.posOut >= n && this.keccak();
          let a = Math.min(n - this.posOut, i - s);
          (e.set(t.subarray(this.posOut, this.posOut + a), s),
            (this.posOut += a),
            (s += a));
        }
        return e;
      }
      xofInto(e) {
        if (!this.enableXOF)
          throw new Error("XOF is not possible for this instance");
        return this.writeInto(e);
      }
      xof(e) {
        return (qe(e), this.xofInto(new Uint8Array(e)));
      }
      digestInto(e) {
        if ((yc(e, this), this.finished))
          throw new Error("digest() was already called");
        return (this.writeInto(e), this.destroy(), e);
      }
      digest() {
        return this.digestInto(new Uint8Array(this.outputLen));
      }
      destroy() {
        ((this.destroyed = !0), this.state.fill(0));
      }
      _cloneInto(e) {
        let {
          blockLen: t,
          suffix: n,
          outputLen: s,
          rounds: i,
          enableXOF: a,
        } = this;
        return (
          e || (e = new r(t, n, s, a, i)),
          e.state32.set(this.state32),
          (e.pos = this.pos),
          (e.posOut = this.posOut),
          (e.finished = this.finished),
          (e.rounds = i),
          (e.suffix = n),
          (e.outputLen = s),
          (e.enableXOF = a),
          (e.destroyed = this.destroyed),
          e
        );
      }
    },
    In = (r, e, t) => En(() => new Cc(e, r, t)),
    t4 = In(6, 144, 224 / 8),
    r4 = In(6, 136, 256 / 8),
    n4 = In(6, 104, 384 / 8),
    s4 = In(6, 72, 512 / 8),
    i4 = In(1, 144, 224 / 8),
    Yu = In(1, 136, 256 / 8),
    a4 = In(1, 104, 384 / 8),
    o4 = In(1, 72, 512 / 8),
    Zu = (r, e, t) =>
      Lu((n = {}) => new Cc(e, r, n.dkLen === void 0 ? t : n.dkLen, !0)),
    c4 = Zu(31, 168, 128 / 8),
    f4 = Zu(31, 136, 256 / 8);
  var qu = !1,
    Xu = function (r) {
      return Yu(r);
    },
    ed = Xu;
  function ue(r) {
    let e = Q(r, "data");
    return D(ed(e));
  }
  ue._ = Xu;
  ue.lock = function () {
    qu = !0;
  };
  ue.register = function (r) {
    if (qu) throw new TypeError("keccak256 is locked");
    ed = r;
  };
  Object.freeze(ue);
  var w1 = new Uint8Array([
      7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8,
    ]),
    rd = Uint8Array.from({ length: 16 }, (r, e) => e),
    A1 = rd.map((r) => (9 * r + 5) % 16),
    Tf = [rd],
    If = [A1];
  for (let r = 0; r < 4; r++)
    for (let e of [Tf, If]) e.push(e[r].map((t) => w1[t]));
  var nd = [
      [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
      [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
      [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
      [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
      [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5],
    ].map((r) => new Uint8Array(r)),
    v1 = Tf.map((r, e) => r.map((t) => nd[e][t])),
    E1 = If.map((r, e) => r.map((t) => nd[e][t])),
    k1 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]),
    B1 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]),
    Nc = (r, e) => (r << e) | (r >>> (32 - e));
  function td(r, e, t, n) {
    return r === 0
      ? e ^ t ^ n
      : r === 1
        ? (e & t) | (~e & n)
        : r === 2
          ? (e | ~t) ^ n
          : r === 3
            ? (e & n) | (t & ~n)
            : e ^ (t | ~n);
  }
  var Pc = new Uint32Array(16),
    Pf = class extends kn {
      constructor() {
        (super(64, 20, 8, !0),
          (this.h0 = 1732584193),
          (this.h1 = -271733879),
          (this.h2 = -1732584194),
          (this.h3 = 271733878),
          (this.h4 = -1009589776));
      }
      get() {
        let { h0: e, h1: t, h2: n, h3: s, h4: i } = this;
        return [e, t, n, s, i];
      }
      set(e, t, n, s, i) {
        ((this.h0 = e | 0),
          (this.h1 = t | 0),
          (this.h2 = n | 0),
          (this.h3 = s | 0),
          (this.h4 = i | 0));
      }
      process(e, t) {
        for (let b = 0; b < 16; b++, t += 4) Pc[b] = e.getUint32(t, !0);
        let n = this.h0 | 0,
          s = n,
          i = this.h1 | 0,
          a = i,
          o = this.h2 | 0,
          c = o,
          f = this.h3 | 0,
          u = f,
          d = this.h4 | 0,
          p = d;
        for (let b = 0; b < 5; b++) {
          let E = 4 - b,
            w = k1[b],
            N = B1[b],
            R = Tf[b],
            B = If[b],
            C = v1[b],
            S = E1[b];
          for (let k = 0; k < 16; k++) {
            let A = (Nc(n + td(b, i, o, f) + Pc[R[k]] + w, C[k]) + d) | 0;
            ((n = d), (d = f), (f = Nc(o, 10) | 0), (o = i), (i = A));
          }
          for (let k = 0; k < 16; k++) {
            let A = (Nc(s + td(E, a, c, u) + Pc[B[k]] + N, S[k]) + p) | 0;
            ((s = p), (p = u), (u = Nc(c, 10) | 0), (c = a), (a = A));
          }
        }
        this.set(
          (this.h1 + o + u) | 0,
          (this.h2 + f + p) | 0,
          (this.h3 + d + s) | 0,
          (this.h4 + n + a) | 0,
          (this.h0 + i + c) | 0,
        );
      }
      roundClean() {
        Pc.fill(0);
      }
      destroy() {
        ((this.destroyed = !0), this.buffer.fill(0), this.set(0, 0, 0, 0, 0));
      }
    },
    sd = En(() => new Pf());
  var id = !1,
    ad = function (r) {
      return sd(r);
    },
    od = ad;
  function Rn(r) {
    let e = Q(r, "data");
    return D(od(e));
  }
  Rn._ = ad;
  Rn.lock = function () {
    id = !0;
  };
  Rn.register = function (r) {
    if (id) throw new TypeError("ripemd160 is locked");
    od = r;
  };
  Object.freeze(Rn);
  var cd = !1,
    fd = function (r, e, t, n, s) {
      return Gu(r, e, t, n, s);
    },
    ld = fd;
  function Ut(r, e, t, n, s) {
    let i = Q(r, "password"),
      a = Q(e, "salt");
    return D(ld(i, a, t, n, s));
  }
  Ut._ = fd;
  Ut.lock = function () {
    cd = !0;
  };
  Ut.register = function (r) {
    if (cd) throw new Error("pbkdf2 is locked");
    ld = r;
  };
  Object.freeze(Ut);
  var ud = !1,
    dd = function (r) {
      return new Uint8Array(_u(r));
    },
    hd = dd;
  function Dt(r) {
    return hd(r);
  }
  Dt._ = dd;
  Dt.lock = function () {
    ud = !0;
  };
  Dt.register = function (r) {
    if (ud) throw new Error("randomBytes is locked");
    hd = r;
  };
  Object.freeze(Dt);
  var xe = (r, e) => (r << e) | (r >>> (32 - e));
  function xd(r, e, t, n, s, i) {
    let a = r[e++] ^ t[n++],
      o = r[e++] ^ t[n++],
      c = r[e++] ^ t[n++],
      f = r[e++] ^ t[n++],
      u = r[e++] ^ t[n++],
      d = r[e++] ^ t[n++],
      p = r[e++] ^ t[n++],
      b = r[e++] ^ t[n++],
      E = r[e++] ^ t[n++],
      w = r[e++] ^ t[n++],
      N = r[e++] ^ t[n++],
      R = r[e++] ^ t[n++],
      B = r[e++] ^ t[n++],
      C = r[e++] ^ t[n++],
      S = r[e++] ^ t[n++],
      k = r[e++] ^ t[n++],
      A = a,
      I = o,
      y = c,
      m = f,
      U = u,
      P = d,
      F = p,
      Y = b,
      X = E,
      G = w,
      K = N,
      Z = R,
      ie = B,
      se = C,
      le = S,
      we = k;
    for (let Qe = 0; Qe < 8; Qe += 2)
      ((U ^= xe((A + ie) | 0, 7)),
        (X ^= xe((U + A) | 0, 9)),
        (ie ^= xe((X + U) | 0, 13)),
        (A ^= xe((ie + X) | 0, 18)),
        (G ^= xe((P + I) | 0, 7)),
        (se ^= xe((G + P) | 0, 9)),
        (I ^= xe((se + G) | 0, 13)),
        (P ^= xe((I + se) | 0, 18)),
        (le ^= xe((K + F) | 0, 7)),
        (y ^= xe((le + K) | 0, 9)),
        (F ^= xe((y + le) | 0, 13)),
        (K ^= xe((F + y) | 0, 18)),
        (m ^= xe((we + Z) | 0, 7)),
        (Y ^= xe((m + we) | 0, 9)),
        (Z ^= xe((Y + m) | 0, 13)),
        (we ^= xe((Z + Y) | 0, 18)),
        (I ^= xe((A + m) | 0, 7)),
        (y ^= xe((I + A) | 0, 9)),
        (m ^= xe((y + I) | 0, 13)),
        (A ^= xe((m + y) | 0, 18)),
        (F ^= xe((P + U) | 0, 7)),
        (Y ^= xe((F + P) | 0, 9)),
        (U ^= xe((Y + F) | 0, 13)),
        (P ^= xe((U + Y) | 0, 18)),
        (Z ^= xe((K + G) | 0, 7)),
        (X ^= xe((Z + K) | 0, 9)),
        (G ^= xe((X + Z) | 0, 13)),
        (K ^= xe((G + X) | 0, 18)),
        (ie ^= xe((we + le) | 0, 7)),
        (se ^= xe((ie + we) | 0, 9)),
        (le ^= xe((se + ie) | 0, 13)),
        (we ^= xe((le + se) | 0, 18)));
    ((s[i++] = (a + A) | 0),
      (s[i++] = (o + I) | 0),
      (s[i++] = (c + y) | 0),
      (s[i++] = (f + m) | 0),
      (s[i++] = (u + U) | 0),
      (s[i++] = (d + P) | 0),
      (s[i++] = (p + F) | 0),
      (s[i++] = (b + Y) | 0),
      (s[i++] = (E + X) | 0),
      (s[i++] = (w + G) | 0),
      (s[i++] = (N + K) | 0),
      (s[i++] = (R + Z) | 0),
      (s[i++] = (B + ie) | 0),
      (s[i++] = (C + se) | 0),
      (s[i++] = (S + le) | 0),
      (s[i++] = (k + we) | 0));
  }
  function Ri(r, e, t, n, s) {
    let i = n + 0,
      a = n + 16 * s;
    for (let o = 0; o < 16; o++) t[a + o] = r[e + (2 * s - 1) * 16 + o];
    for (let o = 0; o < s; o++, i += 16, e += 16)
      (xd(t, a, r, e, t, i), o > 0 && (a += 16), xd(t, i, r, (e += 16), t, a));
  }
  function pd(r, e, t) {
    let n = vc({ dkLen: 32, asyncTick: 10, maxmem: 1073742848 }, t),
      {
        N: s,
        r: i,
        p: a,
        dkLen: o,
        asyncTick: c,
        maxmem: f,
        onProgress: u,
      } = n;
    if (
      (qe(s),
      qe(i),
      qe(a),
      qe(o),
      qe(c),
      qe(f),
      u !== void 0 && typeof u != "function")
    )
      throw new Error("progressCb should be function");
    let d = 128 * i,
      p = d / 4;
    if (s <= 1 || s & (s - 1) || s >= 2 ** (d / 8) || s > 2 ** 32)
      throw new Error(
        "Scrypt: N must be larger than 1, a power of 2, less than 2^(128 * r / 8) and less than 2^32",
      );
    if (a < 0 || a > ((2 ** 32 - 1) * 32) / d)
      throw new Error(
        "Scrypt: p must be a positive integer less than or equal to ((2^32 - 1) * 32) / (128 * r)",
      );
    if (o < 0 || o > (2 ** 32 - 1) * 32)
      throw new Error(
        "Scrypt: dkLen should be positive integer less than or equal to (2^32 - 1) * 32",
      );
    let b = d * (s + a);
    if (b > f)
      throw new Error(
        `Scrypt: parameters too large, ${b} (128 * r * (N + p)) > ${f} (maxmem)`,
      );
    let E = eo(_r, r, e, { c: 1, dkLen: d * a }),
      w = Ti(E),
      N = Ti(new Uint8Array(d * s)),
      R = Ti(new Uint8Array(d)),
      B = () => {};
    if (u) {
      let C = 2 * s * a,
        S = Math.max(Math.floor(C / 1e4), 1),
        k = 0;
      B = () => {
        (k++, u && (!(k % S) || k === C) && u(k / C));
      };
    }
    return {
      N: s,
      r: i,
      p: a,
      dkLen: o,
      blockSize32: p,
      V: N,
      B32: w,
      B: E,
      tmp: R,
      blockMixCb: B,
      asyncTick: c,
    };
  }
  function bd(r, e, t, n, s) {
    let i = eo(_r, r, t, { c: 1, dkLen: e });
    return (t.fill(0), n.fill(0), s.fill(0), i);
  }
  function gd(r, e, t) {
    let {
      N: n,
      r: s,
      p: i,
      dkLen: a,
      blockSize32: o,
      V: c,
      B32: f,
      B: u,
      tmp: d,
      blockMixCb: p,
    } = pd(r, e, t);
    for (let b = 0; b < i; b++) {
      let E = o * b;
      for (let w = 0; w < o; w++) c[w] = f[E + w];
      for (let w = 0, N = 0; w < n - 1; w++) (Ri(c, N, c, (N += o), s), p());
      (Ri(c, (n - 1) * o, f, E, s), p());
      for (let w = 0; w < n; w++) {
        let N = f[E + o - 16] % n;
        for (let R = 0; R < o; R++) d[R] = f[E + R] ^ c[N * o + R];
        (Ri(d, 0, f, E, s), p());
      }
    }
    return bd(r, a, u, c, d);
  }
  async function md(r, e, t) {
    let {
      N: n,
      r: s,
      p: i,
      dkLen: a,
      blockSize32: o,
      V: c,
      B32: f,
      B: u,
      tmp: d,
      blockMixCb: p,
      asyncTick: b,
    } = pd(r, e, t);
    for (let E = 0; E < i; E++) {
      let w = o * E;
      for (let R = 0; R < o; R++) c[R] = f[w + R];
      let N = 0;
      (await Ac(n - 1, b, () => {
        (Ri(c, N, c, (N += o), s), p());
      }),
        Ri(c, (n - 1) * o, f, w, s),
        p(),
        await Ac(n, b, () => {
          let R = f[w + o - 16] % n;
          for (let B = 0; B < o; B++) d[B] = f[w + B] ^ c[R * o + B];
          (Ri(d, 0, f, w, s), p());
        }));
    }
    return bd(r, a, u, c, d);
  }
  var yd = !1,
    wd = !1,
    Ad = async function (r, e, t, n, s, i, a) {
      return await md(r, e, { N: t, r: n, p: s, dkLen: i, onProgress: a });
    },
    vd = function (r, e, t, n, s, i) {
      return gd(r, e, { N: t, r: n, p: s, dkLen: i });
    },
    Ed = Ad,
    kd = vd;
  async function Sn(r, e, t, n, s, i, a) {
    let o = Q(r, "passwd"),
      c = Q(e, "salt");
    return D(await Ed(o, c, t, n, s, i, a));
  }
  Sn._ = Ad;
  Sn.lock = function () {
    wd = !0;
  };
  Sn.register = function (r) {
    if (wd) throw new Error("scrypt is locked");
    Ed = r;
  };
  Object.freeze(Sn);
  function On(r, e, t, n, s, i) {
    let a = Q(r, "passwd"),
      o = Q(e, "salt");
    return D(kd(a, o, t, n, s, i));
  }
  On._ = vd;
  On.lock = function () {
    yd = !0;
  };
  On.register = function (r) {
    if (yd) throw new Error("scryptSync is locked");
    kd = r;
  };
  Object.freeze(On);
  var Bd = function (r) {
      return Nf("sha256").update(r).digest();
    },
    Cd = function (r) {
      return Nf("sha512").update(r).digest();
    },
    Nd = Bd,
    Pd = Cd,
    Td = !1,
    Id = !1;
  function Xe(r) {
    let e = Q(r, "data");
    return D(Nd(e));
  }
  Xe._ = Bd;
  Xe.lock = function () {
    Td = !0;
  };
  Xe.register = function (r) {
    if (Td) throw new Error("sha256 is locked");
    Nd = r;
  };
  Object.freeze(Xe);
  function Tc(r) {
    let e = Q(r, "data");
    return D(Pd(e));
  }
  Tc._ = Cd;
  Tc.lock = function () {
    Id = !0;
  };
  Tc.register = function (r) {
    if (Id) throw new Error("sha512 is locked");
    Pd = r;
  };
  Object.freeze(Xe);
  var Lf = {};
  fp(Lf, {
    bitGet: () => S1,
    bitLen: () => R1,
    bitMask: () => ro,
    bitSet: () => O1,
    bytesToHex: () => ks,
    bytesToNumberBE: () => Vr,
    bytesToNumberLE: () => Sc,
    concatBytes: () => Si,
    createHmacDrbg: () => Of,
    ensureBytes: () => Bt,
    equalBytes: () => T1,
    hexToBytes: () => Bs,
    hexToNumber: () => Sf,
    numberToBytesBE: () => Ln,
    numberToBytesLE: () => Oc,
    numberToHexUnpadded: () => Od,
    numberToVarBytesBE: () => P1,
    utf8ToBytes: () => I1,
    validateObject: () => Un,
  });
  var Sd = BigInt(0),
    Ic = BigInt(1),
    C1 = BigInt(2),
    Rc = (r) => r instanceof Uint8Array,
    N1 = Array.from({ length: 256 }, (r, e) => e.toString(16).padStart(2, "0"));
  function ks(r) {
    if (!Rc(r)) throw new Error("Uint8Array expected");
    let e = "";
    for (let t = 0; t < r.length; t++) e += N1[r[t]];
    return e;
  }
  function Od(r) {
    let e = r.toString(16);
    return e.length & 1 ? `0${e}` : e;
  }
  function Sf(r) {
    if (typeof r != "string")
      throw new Error("hex string expected, got " + typeof r);
    return BigInt(r === "" ? "0" : `0x${r}`);
  }
  function Bs(r) {
    if (typeof r != "string")
      throw new Error("hex string expected, got " + typeof r);
    let e = r.length;
    if (e % 2)
      throw new Error(
        "padded hex string expected, got unpadded hex of length " + e,
      );
    let t = new Uint8Array(e / 2);
    for (let n = 0; n < t.length; n++) {
      let s = n * 2,
        i = r.slice(s, s + 2),
        a = Number.parseInt(i, 16);
      if (Number.isNaN(a) || a < 0) throw new Error("Invalid byte sequence");
      t[n] = a;
    }
    return t;
  }
  function Vr(r) {
    return Sf(ks(r));
  }
  function Sc(r) {
    if (!Rc(r)) throw new Error("Uint8Array expected");
    return Sf(ks(Uint8Array.from(r).reverse()));
  }
  function Ln(r, e) {
    return Bs(r.toString(16).padStart(e * 2, "0"));
  }
  function Oc(r, e) {
    return Ln(r, e).reverse();
  }
  function P1(r) {
    return Bs(Od(r));
  }
  function Bt(r, e, t) {
    let n;
    if (typeof e == "string")
      try {
        n = Bs(e);
      } catch (i) {
        throw new Error(
          `${r} must be valid hex string, got "${e}". Cause: ${i}`,
        );
      }
    else if (Rc(e)) n = Uint8Array.from(e);
    else throw new Error(`${r} must be hex string or Uint8Array`);
    let s = n.length;
    if (typeof t == "number" && s !== t)
      throw new Error(`${r} expected ${t} bytes, got ${s}`);
    return n;
  }
  function Si(...r) {
    let e = new Uint8Array(r.reduce((n, s) => n + s.length, 0)),
      t = 0;
    return (
      r.forEach((n) => {
        if (!Rc(n)) throw new Error("Uint8Array expected");
        (e.set(n, t), (t += n.length));
      }),
      e
    );
  }
  function T1(r, e) {
    if (r.length !== e.length) return !1;
    for (let t = 0; t < r.length; t++) if (r[t] !== e[t]) return !1;
    return !0;
  }
  function I1(r) {
    if (typeof r != "string")
      throw new Error(`utf8ToBytes expected string, got ${typeof r}`);
    return new Uint8Array(new TextEncoder().encode(r));
  }
  function R1(r) {
    let e;
    for (e = 0; r > Sd; r >>= Ic, e += 1);
    return e;
  }
  function S1(r, e) {
    return (r >> BigInt(e)) & Ic;
  }
  var O1 = (r, e, t) => r | ((t ? Ic : Sd) << BigInt(e)),
    ro = (r) => (C1 << BigInt(r - 1)) - Ic,
    Rf = (r) => new Uint8Array(r),
    Rd = (r) => Uint8Array.from(r);
  function Of(r, e, t) {
    if (typeof r != "number" || r < 2)
      throw new Error("hashLen must be a number");
    if (typeof e != "number" || e < 2)
      throw new Error("qByteLen must be a number");
    if (typeof t != "function") throw new Error("hmacFn must be a function");
    let n = Rf(r),
      s = Rf(r),
      i = 0,
      a = () => {
        (n.fill(1), s.fill(0), (i = 0));
      },
      o = (...d) => t(s, n, ...d),
      c = (d = Rf()) => {
        ((s = o(Rd([0]), d)),
          (n = o()),
          d.length !== 0 && ((s = o(Rd([1]), d)), (n = o())));
      },
      f = () => {
        if (i++ >= 1e3) throw new Error("drbg: tried 1000 values");
        let d = 0,
          p = [];
        for (; d < e;) {
          n = o();
          let b = n.slice();
          (p.push(b), (d += n.length));
        }
        return Si(...p);
      };
    return (d, p) => {
      (a(), c(d));
      let b;
      for (; !(b = p(f()));) c();
      return (a(), b);
    };
  }
  var L1 = {
    bigint: (r) => typeof r == "bigint",
    function: (r) => typeof r == "function",
    boolean: (r) => typeof r == "boolean",
    string: (r) => typeof r == "string",
    stringOrUint8Array: (r) => typeof r == "string" || r instanceof Uint8Array,
    isSafeInteger: (r) => Number.isSafeInteger(r),
    array: (r) => Array.isArray(r),
    field: (r, e) => e.Fp.isValid(r),
    hash: (r) => typeof r == "function" && Number.isSafeInteger(r.outputLen),
  };
  function Un(r, e, t = {}) {
    let n = (s, i, a) => {
      let o = L1[i];
      if (typeof o != "function")
        throw new Error(`Invalid validator "${i}", expected function`);
      let c = r[s];
      if (!(a && c === void 0) && !o(c, r))
        throw new Error(
          `Invalid param ${String(s)}=${c} (${typeof c}), expected ${i}`,
        );
    };
    for (let [s, i] of Object.entries(e)) n(s, i, !1);
    for (let [s, i] of Object.entries(t)) n(s, i, !0);
    return r;
  }
  var Ge = BigInt(0),
    Le = BigInt(1),
    Cs = BigInt(2),
    U1 = BigInt(3),
    Uf = BigInt(4),
    Ld = BigInt(5),
    Ud = BigInt(8),
    D1 = BigInt(9),
    M1 = BigInt(16);
  function et(r, e) {
    let t = r % e;
    return t >= Ge ? t : e + t;
  }
  function F1(r, e, t) {
    if (t <= Ge || e < Ge) throw new Error("Expected power/modulo > 0");
    if (t === Le) return Ge;
    let n = Le;
    for (; e > Ge;)
      (e & Le && (n = (n * r) % t), (r = (r * r) % t), (e >>= Le));
    return n;
  }
  function Ct(r, e, t) {
    let n = r;
    for (; e-- > Ge;) ((n *= n), (n %= t));
    return n;
  }
  function Lc(r, e) {
    if (r === Ge || e <= Ge)
      throw new Error(
        `invert: expected positive integers, got n=${r} mod=${e}`,
      );
    let t = et(r, e),
      n = e,
      s = Ge,
      i = Le,
      a = Le,
      o = Ge;
    for (; t !== Ge;) {
      let f = n / t,
        u = n % t,
        d = s - a * f,
        p = i - o * f;
      ((n = t), (t = u), (s = a), (i = o), (a = d), (o = p));
    }
    if (n !== Le) throw new Error("invert: does not exist");
    return et(s, e);
  }
  function H1(r) {
    let e = (r - Le) / Cs,
      t,
      n,
      s;
    for (t = r - Le, n = 0; t % Cs === Ge; t /= Cs, n++);
    for (s = Cs; s < r && F1(s, e, r) !== r - Le; s++);
    if (n === 1) {
      let a = (r + Le) / Uf;
      return function (c, f) {
        let u = c.pow(f, a);
        if (!c.eql(c.sqr(u), f)) throw new Error("Cannot find square root");
        return u;
      };
    }
    let i = (t + Le) / Cs;
    return function (o, c) {
      if (o.pow(c, e) === o.neg(o.ONE))
        throw new Error("Cannot find square root");
      let f = n,
        u = o.pow(o.mul(o.ONE, s), t),
        d = o.pow(c, i),
        p = o.pow(c, t);
      for (; !o.eql(p, o.ONE);) {
        if (o.eql(p, o.ZERO)) return o.ZERO;
        let b = 1;
        for (let w = o.sqr(p); b < f && !o.eql(w, o.ONE); b++) w = o.sqr(w);
        let E = o.pow(u, Le << BigInt(f - b - 1));
        ((u = o.sqr(E)), (d = o.mul(d, E)), (p = o.mul(p, u)), (f = b));
      }
      return d;
    };
  }
  function G1(r) {
    if (r % Uf === U1) {
      let e = (r + Le) / Uf;
      return function (n, s) {
        let i = n.pow(s, e);
        if (!n.eql(n.sqr(i), s)) throw new Error("Cannot find square root");
        return i;
      };
    }
    if (r % Ud === Ld) {
      let e = (r - Ld) / Ud;
      return function (n, s) {
        let i = n.mul(s, Cs),
          a = n.pow(i, e),
          o = n.mul(s, a),
          c = n.mul(n.mul(o, Cs), a),
          f = n.mul(o, n.sub(c, n.ONE));
        if (!n.eql(n.sqr(f), s)) throw new Error("Cannot find square root");
        return f;
      };
    }
    return (r % M1, H1(r));
  }
  var _1 = [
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
  function Df(r) {
    let e = {
        ORDER: "bigint",
        MASK: "bigint",
        BYTES: "isSafeInteger",
        BITS: "isSafeInteger",
      },
      t = _1.reduce((n, s) => ((n[s] = "function"), n), e);
    return Un(r, t);
  }
  function V1(r, e, t) {
    if (t < Ge) throw new Error("Expected power > 0");
    if (t === Ge) return r.ONE;
    if (t === Le) return e;
    let n = r.ONE,
      s = e;
    for (; t > Ge;) (t & Le && (n = r.mul(n, s)), (s = r.sqr(s)), (t >>= Le));
    return n;
  }
  function Q1(r, e) {
    let t = new Array(e.length),
      n = e.reduce(
        (i, a, o) => (r.is0(a) ? i : ((t[o] = i), r.mul(i, a))),
        r.ONE,
      ),
      s = r.inv(n);
    return (
      e.reduceRight(
        (i, a, o) => (r.is0(a) ? i : ((t[o] = r.mul(i, t[o])), r.mul(i, a))),
        s,
      ),
      t
    );
  }
  function Mf(r, e) {
    let t = e !== void 0 ? e : r.toString(2).length,
      n = Math.ceil(t / 8);
    return { nBitLength: t, nByteLength: n };
  }
  function Dd(r, e, t = !1, n = {}) {
    if (r <= Ge) throw new Error(`Expected Field ORDER > 0, got ${r}`);
    let { nBitLength: s, nByteLength: i } = Mf(r, e);
    if (i > 2048)
      throw new Error("Field lengths over 2048 bytes are not supported");
    let a = G1(r),
      o = Object.freeze({
        ORDER: r,
        BITS: s,
        BYTES: i,
        MASK: ro(s),
        ZERO: Ge,
        ONE: Le,
        create: (c) => et(c, r),
        isValid: (c) => {
          if (typeof c != "bigint")
            throw new Error(
              `Invalid field element: expected bigint, got ${typeof c}`,
            );
          return Ge <= c && c < r;
        },
        is0: (c) => c === Ge,
        isOdd: (c) => (c & Le) === Le,
        neg: (c) => et(-c, r),
        eql: (c, f) => c === f,
        sqr: (c) => et(c * c, r),
        add: (c, f) => et(c + f, r),
        sub: (c, f) => et(c - f, r),
        mul: (c, f) => et(c * f, r),
        pow: (c, f) => V1(o, c, f),
        div: (c, f) => et(c * Lc(f, r), r),
        sqrN: (c) => c * c,
        addN: (c, f) => c + f,
        subN: (c, f) => c - f,
        mulN: (c, f) => c * f,
        inv: (c) => Lc(c, r),
        sqrt: n.sqrt || ((c) => a(o, c)),
        invertBatch: (c) => Q1(o, c),
        cmov: (c, f, u) => (u ? f : c),
        toBytes: (c) => (t ? Oc(c, i) : Ln(c, i)),
        fromBytes: (c) => {
          if (c.length !== i)
            throw new Error(`Fp.fromBytes: expected ${i}, got ${c.length}`);
          return t ? Sc(c) : Vr(c);
        },
      });
    return Object.freeze(o);
  }
  function Md(r) {
    if (typeof r != "bigint") throw new Error("field order must be bigint");
    let e = r.toString(2).length;
    return Math.ceil(e / 8);
  }
  function Ff(r) {
    let e = Md(r);
    return e + Math.ceil(e / 2);
  }
  function Fd(r, e, t = !1) {
    let n = r.length,
      s = Md(e),
      i = Ff(e);
    if (n < 16 || n < i || n > 1024)
      throw new Error(`expected ${i}-1024 bytes of input, got ${n}`);
    let a = t ? Vr(r) : Sc(r),
      o = et(a, e - Le) + Le;
    return t ? Oc(o, s) : Ln(o, s);
  }
  var J1 = BigInt(0),
    Hf = BigInt(1);
  function Hd(r, e) {
    let t = (s, i) => {
        let a = i.negate();
        return s ? a : i;
      },
      n = (s) => {
        let i = Math.ceil(e / s) + 1,
          a = 2 ** (s - 1);
        return { windows: i, windowSize: a };
      };
    return {
      constTimeNegate: t,
      unsafeLadder(s, i) {
        let a = r.ZERO,
          o = s;
        for (; i > J1;)
          (i & Hf && (a = a.add(o)), (o = o.double()), (i >>= Hf));
        return a;
      },
      precomputeWindow(s, i) {
        let { windows: a, windowSize: o } = n(i),
          c = [],
          f = s,
          u = f;
        for (let d = 0; d < a; d++) {
          ((u = f), c.push(u));
          for (let p = 1; p < o; p++) ((u = u.add(f)), c.push(u));
          f = u.double();
        }
        return c;
      },
      wNAF(s, i, a) {
        let { windows: o, windowSize: c } = n(s),
          f = r.ZERO,
          u = r.BASE,
          d = BigInt(2 ** s - 1),
          p = 2 ** s,
          b = BigInt(s);
        for (let E = 0; E < o; E++) {
          let w = E * c,
            N = Number(a & d);
          ((a >>= b), N > c && ((N -= p), (a += Hf)));
          let R = w,
            B = w + Math.abs(N) - 1,
            C = E % 2 !== 0,
            S = N < 0;
          N === 0 ? (u = u.add(t(C, i[R]))) : (f = f.add(t(S, i[B])));
        }
        return { p: f, f: u };
      },
      wNAFCached(s, i, a, o) {
        let c = s._WINDOW_SIZE || 1,
          f = i.get(s);
        return (
          f || ((f = this.precomputeWindow(s, c)), c !== 1 && i.set(s, o(f))),
          this.wNAF(c, f, a)
        );
      },
    };
  }
  function Gf(r) {
    return (
      Df(r.Fp),
      Un(
        r,
        { n: "bigint", h: "bigint", Gx: "field", Gy: "field" },
        { nBitLength: "isSafeInteger", nByteLength: "isSafeInteger" },
      ),
      Object.freeze({ ...Mf(r.n, r.nBitLength), ...r, p: r.Fp.ORDER })
    );
  }
  function z1(r) {
    let e = Gf(r);
    Un(
      e,
      { a: "field", b: "field" },
      {
        allowedPrivateKeyLengths: "array",
        wrapPrivateKey: "boolean",
        isTorsionFree: "function",
        clearCofactor: "function",
        allowInfinityPoint: "boolean",
        fromBytes: "function",
        toBytes: "function",
      },
    );
    let { endo: t, Fp: n, a: s } = e;
    if (t) {
      if (!n.eql(s, n.ZERO))
        throw new Error(
          "Endomorphism can only be defined for Koblitz curves that have a=0",
        );
      if (
        typeof t != "object" ||
        typeof t.beta != "bigint" ||
        typeof t.splitScalar != "function"
      )
        throw new Error(
          "Expected endomorphism with beta: bigint and splitScalar: function",
        );
    }
    return Object.freeze({ ...e });
  }
  var { bytesToNumberBE: W1, hexToBytes: $1 } = Lf,
    Ns = {
      Err: class extends Error {
        constructor(e = "") {
          super(e);
        }
      },
      _parseInt(r) {
        let { Err: e } = Ns;
        if (r.length < 2 || r[0] !== 2)
          throw new e("Invalid signature integer tag");
        let t = r[1],
          n = r.subarray(2, t + 2);
        if (!t || n.length !== t)
          throw new e("Invalid signature integer: wrong length");
        if (n[0] & 128) throw new e("Invalid signature integer: negative");
        if (n[0] === 0 && !(n[1] & 128))
          throw new e("Invalid signature integer: unnecessary leading zero");
        return { d: W1(n), l: r.subarray(t + 2) };
      },
      toSig(r) {
        let { Err: e } = Ns,
          t = typeof r == "string" ? $1(r) : r;
        if (!(t instanceof Uint8Array)) throw new Error("ui8a expected");
        let n = t.length;
        if (n < 2 || t[0] != 48) throw new e("Invalid signature tag");
        if (t[1] !== n - 2) throw new e("Invalid signature: incorrect length");
        let { d: s, l: i } = Ns._parseInt(t.subarray(2)),
          { d: a, l: o } = Ns._parseInt(i);
        if (o.length)
          throw new e("Invalid signature: left bytes after parsing");
        return { r: s, s: a };
      },
      hexFromSig(r) {
        let e = (f) => (Number.parseInt(f[0], 16) & 8 ? "00" + f : f),
          t = (f) => {
            let u = f.toString(16);
            return u.length & 1 ? `0${u}` : u;
          },
          n = e(t(r.s)),
          s = e(t(r.r)),
          i = n.length / 2,
          a = s.length / 2,
          o = t(i),
          c = t(a);
        return `30${t(a + i + 4)}02${c}${s}02${o}${n}`;
      },
    },
    Qr = BigInt(0),
    Mt = BigInt(1),
    Q4 = BigInt(2),
    Gd = BigInt(3),
    K4 = BigInt(4);
  function j1(r) {
    let e = z1(r),
      { Fp: t } = e,
      n =
        e.toBytes ||
        ((E, w, N) => {
          let R = w.toAffine();
          return Si(Uint8Array.from([4]), t.toBytes(R.x), t.toBytes(R.y));
        }),
      s =
        e.fromBytes ||
        ((E) => {
          let w = E.subarray(1),
            N = t.fromBytes(w.subarray(0, t.BYTES)),
            R = t.fromBytes(w.subarray(t.BYTES, 2 * t.BYTES));
          return { x: N, y: R };
        });
    function i(E) {
      let { a: w, b: N } = e,
        R = t.sqr(E),
        B = t.mul(R, E);
      return t.add(t.add(B, t.mul(E, w)), N);
    }
    if (!t.eql(t.sqr(e.Gy), i(e.Gx)))
      throw new Error("bad generator point: equation left != right");
    function a(E) {
      return typeof E == "bigint" && Qr < E && E < e.n;
    }
    function o(E) {
      if (!a(E)) throw new Error("Expected valid bigint: 0 < bigint < curve.n");
    }
    function c(E) {
      let {
        allowedPrivateKeyLengths: w,
        nByteLength: N,
        wrapPrivateKey: R,
        n: B,
      } = e;
      if (w && typeof E != "bigint") {
        if (
          (E instanceof Uint8Array && (E = ks(E)),
          typeof E != "string" || !w.includes(E.length))
        )
          throw new Error("Invalid key");
        E = E.padStart(N * 2, "0");
      }
      let C;
      try {
        C = typeof E == "bigint" ? E : Vr(Bt("private key", E, N));
      } catch {
        throw new Error(
          `private key must be ${N} bytes, hex or bigint, not ${typeof E}`,
        );
      }
      return (R && (C = et(C, B)), o(C), C);
    }
    let f = new Map();
    function u(E) {
      if (!(E instanceof d)) throw new Error("ProjectivePoint expected");
    }
    class d {
      constructor(w, N, R) {
        if (
          ((this.px = w),
          (this.py = N),
          (this.pz = R),
          w == null || !t.isValid(w))
        )
          throw new Error("x required");
        if (N == null || !t.isValid(N)) throw new Error("y required");
        if (R == null || !t.isValid(R)) throw new Error("z required");
      }
      static fromAffine(w) {
        let { x: N, y: R } = w || {};
        if (!w || !t.isValid(N) || !t.isValid(R))
          throw new Error("invalid affine point");
        if (w instanceof d) throw new Error("projective point not allowed");
        let B = (C) => t.eql(C, t.ZERO);
        return B(N) && B(R) ? d.ZERO : new d(N, R, t.ONE);
      }
      get x() {
        return this.toAffine().x;
      }
      get y() {
        return this.toAffine().y;
      }
      static normalizeZ(w) {
        let N = t.invertBatch(w.map((R) => R.pz));
        return w.map((R, B) => R.toAffine(N[B])).map(d.fromAffine);
      }
      static fromHex(w) {
        let N = d.fromAffine(s(Bt("pointHex", w)));
        return (N.assertValidity(), N);
      }
      static fromPrivateKey(w) {
        return d.BASE.multiply(c(w));
      }
      _setWindowSize(w) {
        ((this._WINDOW_SIZE = w), f.delete(this));
      }
      assertValidity() {
        if (this.is0()) {
          if (e.allowInfinityPoint && !t.is0(this.py)) return;
          throw new Error("bad point: ZERO");
        }
        let { x: w, y: N } = this.toAffine();
        if (!t.isValid(w) || !t.isValid(N))
          throw new Error("bad point: x or y not FE");
        let R = t.sqr(N),
          B = i(w);
        if (!t.eql(R, B)) throw new Error("bad point: equation left != right");
        if (!this.isTorsionFree())
          throw new Error("bad point: not in prime-order subgroup");
      }
      hasEvenY() {
        let { y: w } = this.toAffine();
        if (t.isOdd) return !t.isOdd(w);
        throw new Error("Field doesn't support isOdd");
      }
      equals(w) {
        u(w);
        let { px: N, py: R, pz: B } = this,
          { px: C, py: S, pz: k } = w,
          A = t.eql(t.mul(N, k), t.mul(C, B)),
          I = t.eql(t.mul(R, k), t.mul(S, B));
        return A && I;
      }
      negate() {
        return new d(this.px, t.neg(this.py), this.pz);
      }
      double() {
        let { a: w, b: N } = e,
          R = t.mul(N, Gd),
          { px: B, py: C, pz: S } = this,
          k = t.ZERO,
          A = t.ZERO,
          I = t.ZERO,
          y = t.mul(B, B),
          m = t.mul(C, C),
          U = t.mul(S, S),
          P = t.mul(B, C);
        return (
          (P = t.add(P, P)),
          (I = t.mul(B, S)),
          (I = t.add(I, I)),
          (k = t.mul(w, I)),
          (A = t.mul(R, U)),
          (A = t.add(k, A)),
          (k = t.sub(m, A)),
          (A = t.add(m, A)),
          (A = t.mul(k, A)),
          (k = t.mul(P, k)),
          (I = t.mul(R, I)),
          (U = t.mul(w, U)),
          (P = t.sub(y, U)),
          (P = t.mul(w, P)),
          (P = t.add(P, I)),
          (I = t.add(y, y)),
          (y = t.add(I, y)),
          (y = t.add(y, U)),
          (y = t.mul(y, P)),
          (A = t.add(A, y)),
          (U = t.mul(C, S)),
          (U = t.add(U, U)),
          (y = t.mul(U, P)),
          (k = t.sub(k, y)),
          (I = t.mul(U, m)),
          (I = t.add(I, I)),
          (I = t.add(I, I)),
          new d(k, A, I)
        );
      }
      add(w) {
        u(w);
        let { px: N, py: R, pz: B } = this,
          { px: C, py: S, pz: k } = w,
          A = t.ZERO,
          I = t.ZERO,
          y = t.ZERO,
          m = e.a,
          U = t.mul(e.b, Gd),
          P = t.mul(N, C),
          F = t.mul(R, S),
          Y = t.mul(B, k),
          X = t.add(N, R),
          G = t.add(C, S);
        ((X = t.mul(X, G)),
          (G = t.add(P, F)),
          (X = t.sub(X, G)),
          (G = t.add(N, B)));
        let K = t.add(C, k);
        return (
          (G = t.mul(G, K)),
          (K = t.add(P, Y)),
          (G = t.sub(G, K)),
          (K = t.add(R, B)),
          (A = t.add(S, k)),
          (K = t.mul(K, A)),
          (A = t.add(F, Y)),
          (K = t.sub(K, A)),
          (y = t.mul(m, G)),
          (A = t.mul(U, Y)),
          (y = t.add(A, y)),
          (A = t.sub(F, y)),
          (y = t.add(F, y)),
          (I = t.mul(A, y)),
          (F = t.add(P, P)),
          (F = t.add(F, P)),
          (Y = t.mul(m, Y)),
          (G = t.mul(U, G)),
          (F = t.add(F, Y)),
          (Y = t.sub(P, Y)),
          (Y = t.mul(m, Y)),
          (G = t.add(G, Y)),
          (P = t.mul(F, G)),
          (I = t.add(I, P)),
          (P = t.mul(K, G)),
          (A = t.mul(X, A)),
          (A = t.sub(A, P)),
          (P = t.mul(X, F)),
          (y = t.mul(K, y)),
          (y = t.add(y, P)),
          new d(A, I, y)
        );
      }
      subtract(w) {
        return this.add(w.negate());
      }
      is0() {
        return this.equals(d.ZERO);
      }
      wNAF(w) {
        return b.wNAFCached(this, f, w, (N) => {
          let R = t.invertBatch(N.map((B) => B.pz));
          return N.map((B, C) => B.toAffine(R[C])).map(d.fromAffine);
        });
      }
      multiplyUnsafe(w) {
        let N = d.ZERO;
        if (w === Qr) return N;
        if ((o(w), w === Mt)) return this;
        let { endo: R } = e;
        if (!R) return b.unsafeLadder(this, w);
        let { k1neg: B, k1: C, k2neg: S, k2: k } = R.splitScalar(w),
          A = N,
          I = N,
          y = this;
        for (; C > Qr || k > Qr;)
          (C & Mt && (A = A.add(y)),
            k & Mt && (I = I.add(y)),
            (y = y.double()),
            (C >>= Mt),
            (k >>= Mt));
        return (
          B && (A = A.negate()),
          S && (I = I.negate()),
          (I = new d(t.mul(I.px, R.beta), I.py, I.pz)),
          A.add(I)
        );
      }
      multiply(w) {
        o(w);
        let N = w,
          R,
          B,
          { endo: C } = e;
        if (C) {
          let { k1neg: S, k1: k, k2neg: A, k2: I } = C.splitScalar(N),
            { p: y, f: m } = this.wNAF(k),
            { p: U, f: P } = this.wNAF(I);
          ((y = b.constTimeNegate(S, y)),
            (U = b.constTimeNegate(A, U)),
            (U = new d(t.mul(U.px, C.beta), U.py, U.pz)),
            (R = y.add(U)),
            (B = m.add(P)));
        } else {
          let { p: S, f: k } = this.wNAF(N);
          ((R = S), (B = k));
        }
        return d.normalizeZ([R, B])[0];
      }
      multiplyAndAddUnsafe(w, N, R) {
        let B = d.BASE,
          C = (k, A) =>
            A === Qr || A === Mt || !k.equals(B)
              ? k.multiplyUnsafe(A)
              : k.multiply(A),
          S = C(this, N).add(C(w, R));
        return S.is0() ? void 0 : S;
      }
      toAffine(w) {
        let { px: N, py: R, pz: B } = this,
          C = this.is0();
        w == null && (w = C ? t.ONE : t.inv(B));
        let S = t.mul(N, w),
          k = t.mul(R, w),
          A = t.mul(B, w);
        if (C) return { x: t.ZERO, y: t.ZERO };
        if (!t.eql(A, t.ONE)) throw new Error("invZ was invalid");
        return { x: S, y: k };
      }
      isTorsionFree() {
        let { h: w, isTorsionFree: N } = e;
        if (w === Mt) return !0;
        if (N) return N(d, this);
        throw new Error(
          "isTorsionFree() has not been declared for the elliptic curve",
        );
      }
      clearCofactor() {
        let { h: w, clearCofactor: N } = e;
        return w === Mt ? this : N ? N(d, this) : this.multiplyUnsafe(e.h);
      }
      toRawBytes(w = !0) {
        return (this.assertValidity(), n(d, this, w));
      }
      toHex(w = !0) {
        return ks(this.toRawBytes(w));
      }
    }
    ((d.BASE = new d(e.Gx, e.Gy, t.ONE)),
      (d.ZERO = new d(t.ZERO, t.ONE, t.ZERO)));
    let p = e.nBitLength,
      b = Hd(d, e.endo ? Math.ceil(p / 2) : p);
    return {
      CURVE: e,
      ProjectivePoint: d,
      normPrivateKeyToScalar: c,
      weierstrassEquation: i,
      isWithinCurveOrder: a,
    };
  }
  function Y1(r) {
    let e = Gf(r);
    return (
      Un(
        e,
        { hash: "hash", hmac: "function", randomBytes: "function" },
        { bits2int: "function", bits2int_modN: "function", lowS: "boolean" },
      ),
      Object.freeze({ lowS: !0, ...e })
    );
  }
  function _d(r) {
    let e = Y1(r),
      { Fp: t, n } = e,
      s = t.BYTES + 1,
      i = 2 * t.BYTES + 1;
    function a(G) {
      return Qr < G && G < t.ORDER;
    }
    function o(G) {
      return et(G, n);
    }
    function c(G) {
      return Lc(G, n);
    }
    let {
        ProjectivePoint: f,
        normPrivateKeyToScalar: u,
        weierstrassEquation: d,
        isWithinCurveOrder: p,
      } = j1({
        ...e,
        toBytes(G, K, Z) {
          let ie = K.toAffine(),
            se = t.toBytes(ie.x),
            le = Si;
          return Z
            ? le(Uint8Array.from([K.hasEvenY() ? 2 : 3]), se)
            : le(Uint8Array.from([4]), se, t.toBytes(ie.y));
        },
        fromBytes(G) {
          let K = G.length,
            Z = G[0],
            ie = G.subarray(1);
          if (K === s && (Z === 2 || Z === 3)) {
            let se = Vr(ie);
            if (!a(se)) throw new Error("Point is not on curve");
            let le = d(se),
              we = t.sqrt(le),
              Qe = (we & Mt) === Mt;
            return (
              ((Z & 1) === 1) !== Qe && (we = t.neg(we)),
              { x: se, y: we }
            );
          } else if (K === i && Z === 4) {
            let se = t.fromBytes(ie.subarray(0, t.BYTES)),
              le = t.fromBytes(ie.subarray(t.BYTES, 2 * t.BYTES));
            return { x: se, y: le };
          } else
            throw new Error(
              `Point of length ${K} was invalid. Expected ${s} compressed bytes or ${i} uncompressed bytes`,
            );
        },
      }),
      b = (G) => ks(Ln(G, e.nByteLength));
    function E(G) {
      let K = n >> Mt;
      return G > K;
    }
    function w(G) {
      return E(G) ? o(-G) : G;
    }
    let N = (G, K, Z) => Vr(G.slice(K, Z));
    class R {
      constructor(K, Z, ie) {
        ((this.r = K),
          (this.s = Z),
          (this.recovery = ie),
          this.assertValidity());
      }
      static fromCompact(K) {
        let Z = e.nByteLength;
        return (
          (K = Bt("compactSignature", K, Z * 2)),
          new R(N(K, 0, Z), N(K, Z, 2 * Z))
        );
      }
      static fromDER(K) {
        let { r: Z, s: ie } = Ns.toSig(Bt("DER", K));
        return new R(Z, ie);
      }
      assertValidity() {
        if (!p(this.r)) throw new Error("r must be 0 < r < CURVE.n");
        if (!p(this.s)) throw new Error("s must be 0 < s < CURVE.n");
      }
      addRecoveryBit(K) {
        return new R(this.r, this.s, K);
      }
      recoverPublicKey(K) {
        let { r: Z, s: ie, recovery: se } = this,
          le = I(Bt("msgHash", K));
        if (se == null || ![0, 1, 2, 3].includes(se))
          throw new Error("recovery id invalid");
        let we = se === 2 || se === 3 ? Z + e.n : Z;
        if (we >= t.ORDER) throw new Error("recovery id 2 or 3 invalid");
        let Qe = se & 1 ? "03" : "02",
          it = f.fromHex(Qe + b(we)),
          mr = c(we),
          M = o(-le * mr),
          H = o(ie * mr),
          O = f.BASE.multiplyAndAddUnsafe(it, M, H);
        if (!O) throw new Error("point at infinify");
        return (O.assertValidity(), O);
      }
      hasHighS() {
        return E(this.s);
      }
      normalizeS() {
        return this.hasHighS()
          ? new R(this.r, o(-this.s), this.recovery)
          : this;
      }
      toDERRawBytes() {
        return Bs(this.toDERHex());
      }
      toDERHex() {
        return Ns.hexFromSig({ r: this.r, s: this.s });
      }
      toCompactRawBytes() {
        return Bs(this.toCompactHex());
      }
      toCompactHex() {
        return b(this.r) + b(this.s);
      }
    }
    let B = {
      isValidPrivateKey(G) {
        try {
          return (u(G), !0);
        } catch {
          return !1;
        }
      },
      normPrivateKeyToScalar: u,
      randomPrivateKey: () => {
        let G = Ff(e.n);
        return Fd(e.randomBytes(G), e.n);
      },
      precompute(G = 8, K = f.BASE) {
        return (K._setWindowSize(G), K.multiply(BigInt(3)), K);
      },
    };
    function C(G, K = !0) {
      return f.fromPrivateKey(G).toRawBytes(K);
    }
    function S(G) {
      let K = G instanceof Uint8Array,
        Z = typeof G == "string",
        ie = (K || Z) && G.length;
      return K
        ? ie === s || ie === i
        : Z
          ? ie === 2 * s || ie === 2 * i
          : G instanceof f;
    }
    function k(G, K, Z = !0) {
      if (S(G)) throw new Error("first arg must be private key");
      if (!S(K)) throw new Error("second arg must be public key");
      return f.fromHex(K).multiply(u(G)).toRawBytes(Z);
    }
    let A =
        e.bits2int ||
        function (G) {
          let K = Vr(G),
            Z = G.length * 8 - e.nBitLength;
          return Z > 0 ? K >> BigInt(Z) : K;
        },
      I =
        e.bits2int_modN ||
        function (G) {
          return o(A(G));
        },
      y = ro(e.nBitLength);
    function m(G) {
      if (typeof G != "bigint") throw new Error("bigint expected");
      if (!(Qr <= G && G < y))
        throw new Error(`bigint expected < 2^${e.nBitLength}`);
      return Ln(G, e.nByteLength);
    }
    function U(G, K, Z = P) {
      if (["recovered", "canonical"].some((V) => V in Z))
        throw new Error("sign() legacy options not supported");
      let { hash: ie, randomBytes: se } = e,
        { lowS: le, prehash: we, extraEntropy: Qe } = Z;
      (le == null && (le = !0),
        (G = Bt("msgHash", G)),
        we && (G = Bt("prehashed msgHash", ie(G))));
      let it = I(G),
        mr = u(K),
        M = [m(mr), m(it)];
      if (Qe != null) {
        let V = Qe === !0 ? se(t.BYTES) : Qe;
        M.push(Bt("extraEntropy", V));
      }
      let H = Si(...M),
        O = it;
      function _(V) {
        let $ = A(V);
        if (!p($)) return;
        let re = c($),
          q = f.BASE.multiply($).toAffine(),
          he = o(q.x);
        if (he === Qr) return;
        let Ne = o(re * o(O + he * mr));
        if (Ne === Qr) return;
        let ne = (q.x === he ? 0 : 2) | Number(q.y & Mt),
          at = Ne;
        return (le && E(Ne) && ((at = w(Ne)), (ne ^= 1)), new R(he, at, ne));
      }
      return { seed: H, k2sig: _ };
    }
    let P = { lowS: e.lowS, prehash: !1 },
      F = { lowS: e.lowS, prehash: !1 };
    function Y(G, K, Z = P) {
      let { seed: ie, k2sig: se } = U(G, K, Z),
        le = e;
      return Of(le.hash.outputLen, le.nByteLength, le.hmac)(ie, se);
    }
    f.BASE._setWindowSize(8);
    function X(G, K, Z, ie = F) {
      let se = G;
      if (((K = Bt("msgHash", K)), (Z = Bt("publicKey", Z)), "strict" in ie))
        throw new Error("options.strict was renamed to lowS");
      let { lowS: le, prehash: we } = ie,
        Qe,
        it;
      try {
        if (typeof se == "string" || se instanceof Uint8Array)
          try {
            Qe = R.fromDER(se);
          } catch (q) {
            if (!(q instanceof Ns.Err)) throw q;
            Qe = R.fromCompact(se);
          }
        else if (
          typeof se == "object" &&
          typeof se.r == "bigint" &&
          typeof se.s == "bigint"
        ) {
          let { r: q, s: he } = se;
          Qe = new R(q, he);
        } else throw new Error("PARSE");
        it = f.fromHex(Z);
      } catch (q) {
        if (q.message === "PARSE")
          throw new Error(
            "signature must be Signature instance, Uint8Array or hex string",
          );
        return !1;
      }
      if (le && Qe.hasHighS()) return !1;
      we && (K = e.hash(K));
      let { r: mr, s: M } = Qe,
        H = I(K),
        O = c(M),
        _ = o(H * O),
        V = o(mr * O),
        $ = f.BASE.multiplyAndAddUnsafe(it, _, V)?.toAffine();
      return $ ? o($.x) === mr : !1;
    }
    return {
      CURVE: e,
      getPublicKey: C,
      getSharedSecret: k,
      sign: Y,
      verify: X,
      ProjectivePoint: f,
      Signature: R,
      utils: B,
    };
  }
  function Z1(r) {
    return { hash: r, hmac: (e, ...t) => Es(r, e, Ou(...t)), randomBytes: Uu };
  }
  function Vd(r, e) {
    let t = (n) => _d({ ...r, ...Z1(n) });
    return Object.freeze({ ...t(e), create: t });
  }
  var Jd = BigInt(
      "0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f",
    ),
    Qd = BigInt(
      "0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141",
    ),
    q1 = BigInt(1),
    _f = BigInt(2),
    Kd = (r, e) => (r + e / _f) / e;
  function X1(r) {
    let e = Jd,
      t = BigInt(3),
      n = BigInt(6),
      s = BigInt(11),
      i = BigInt(22),
      a = BigInt(23),
      o = BigInt(44),
      c = BigInt(88),
      f = (r * r * r) % e,
      u = (f * f * r) % e,
      d = (Ct(u, t, e) * u) % e,
      p = (Ct(d, t, e) * u) % e,
      b = (Ct(p, _f, e) * f) % e,
      E = (Ct(b, s, e) * b) % e,
      w = (Ct(E, i, e) * E) % e,
      N = (Ct(w, o, e) * w) % e,
      R = (Ct(N, c, e) * N) % e,
      B = (Ct(R, o, e) * w) % e,
      C = (Ct(B, t, e) * u) % e,
      S = (Ct(C, a, e) * E) % e,
      k = (Ct(S, n, e) * f) % e,
      A = Ct(k, _f, e);
    if (!Vf.eql(Vf.sqr(A), r)) throw new Error("Cannot find square root");
    return A;
  }
  var Vf = Dd(Jd, void 0, void 0, { sqrt: X1 }),
    Kr = Vd(
      {
        a: BigInt(0),
        b: BigInt(7),
        Fp: Vf,
        n: Qd,
        Gx: BigInt(
          "55066263022277343669578718895168534326250603453777594175500187360389116729240",
        ),
        Gy: BigInt(
          "32670510020758816978083085130507043184471273380659243275938904335757337482424",
        ),
        h: BigInt(1),
        lowS: !0,
        endo: {
          beta: BigInt(
            "0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee",
          ),
          splitScalar: (r) => {
            let e = Qd,
              t = BigInt("0x3086d221a7d46bcde86c90e49284eb15"),
              n = -q1 * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"),
              s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),
              i = t,
              a = BigInt("0x100000000000000000000000000000000"),
              o = Kd(i * r, e),
              c = Kd(-n * r, e),
              f = et(r - o * t - c * s, e),
              u = et(-o * n - c * i, e),
              d = f > a,
              p = u > a;
            if ((d && (f = e - f), p && (u = e - u), f > a || u > a))
              throw new Error("splitScalar: Endomorphism failed, k=" + r);
            return { k1neg: d, k1: f, k2neg: p, k2: u };
          },
        },
      },
      _r,
    ),
    X4 = BigInt(0);
  var e3 = Kr.ProjectivePoint;
  var Jr = "0x0000000000000000000000000000000000000000";
  var Uc = "0x0000000000000000000000000000000000000000000000000000000000000000";
  var Qf = `Ethereum Signed Message:
`;
  var zd = BigInt(0),
    Wd = BigInt(1),
    $d = BigInt(2),
    jd = BigInt(27),
    Yd = BigInt(28),
    Dc = BigInt(35),
    Oi = {};
  function Zd(r) {
    return gt(Ie(r), 32);
  }
  var Li,
    Ui,
    Di,
    Ps,
    cr = class cr {
      constructor(e, t, n, s) {
        v(this, Li);
        v(this, Ui);
        v(this, Di);
        v(this, Ps);
        (Ze(e, Oi, "Signature"),
          h(this, Li, t),
          h(this, Ui, n),
          h(this, Di, s),
          h(this, Ps, null));
      }
      get r() {
        return l(this, Li);
      }
      set r(e) {
        (x(Zt(e) === 32, "invalid r", "value", e), h(this, Li, D(e)));
      }
      get s() {
        return l(this, Ui);
      }
      set s(e) {
        x(Zt(e) === 32, "invalid s", "value", e);
        let t = D(e);
        (x(parseInt(t.substring(0, 3)) < 8, "non-canonical s", "value", t),
          h(this, Ui, t));
      }
      get v() {
        return l(this, Di);
      }
      set v(e) {
        let t = ee(e, "value");
        (x(t === 27 || t === 28, "invalid v", "v", e), h(this, Di, t));
      }
      get networkV() {
        return l(this, Ps);
      }
      get legacyChainId() {
        let e = this.networkV;
        return e == null ? null : cr.getChainId(e);
      }
      get yParity() {
        return this.v === 27 ? 0 : 1;
      }
      get yParityAndS() {
        let e = Q(this.s);
        return (this.yParity && (e[0] |= 128), D(e));
      }
      get compactSerialized() {
        return ae([this.r, this.yParityAndS]);
      }
      get serialized() {
        return ae([this.r, this.s, this.yParity ? "0x1c" : "0x1b"]);
      }
      [Symbol.for("nodejs.util.inspect.custom")]() {
        return `Signature { r: "${this.r}", s: "${this.s}", yParity: ${this.yParity}, networkV: ${this.networkV} }`;
      }
      clone() {
        let e = new cr(Oi, this.r, this.s, this.v);
        return (this.networkV && h(e, Ps, this.networkV), e);
      }
      toJSON() {
        let e = this.networkV;
        return {
          _type: "signature",
          networkV: e != null ? e.toString() : null,
          r: this.r,
          s: this.s,
          v: this.v,
        };
      }
      static getChainId(e) {
        let t = W(e, "v");
        return t == jd || t == Yd
          ? zd
          : (x(t >= Dc, "invalid EIP-155 v", "v", e), (t - Dc) / $d);
      }
      static getChainIdV(e, t) {
        return W(e) * $d + BigInt(35 + t - 27);
      }
      static getNormalizedV(e) {
        let t = W(e);
        return t === zd || t === jd
          ? 27
          : t === Wd || t === Yd
            ? 28
            : (x(t >= Dc, "invalid v", "v", e), t & Wd ? 27 : 28);
      }
      static from(e) {
        function t(f, u) {
          x(f, u, "signature", e);
        }
        if (e == null) return new cr(Oi, Uc, Uc, 27);
        if (typeof e == "string") {
          let f = Q(e, "signature");
          if (f.length === 64) {
            let u = D(f.slice(0, 32)),
              d = f.slice(32, 64),
              p = d[0] & 128 ? 28 : 27;
            return ((d[0] &= 127), new cr(Oi, u, D(d), p));
          }
          if (f.length === 65) {
            let u = D(f.slice(0, 32)),
              d = f.slice(32, 64);
            t((d[0] & 128) === 0, "non-canonical s");
            let p = cr.getNormalizedV(f[64]);
            return new cr(Oi, u, D(d), p);
          }
          t(!1, "invalid raw signature length");
        }
        if (e instanceof cr) return e.clone();
        let n = e.r;
        t(n != null, "missing r");
        let s = Zd(n),
          i = (function (f, u) {
            if (f != null) return Zd(f);
            if (u != null) {
              t(ce(u, 32), "invalid yParityAndS");
              let d = Q(u);
              return ((d[0] &= 127), D(d));
            }
            t(!1, "missing s");
          })(e.s, e.yParityAndS);
        t((Q(i)[0] & 128) == 0, "non-canonical s");
        let { networkV: a, v: o } = (function (f, u, d) {
            if (f != null) {
              let p = W(f);
              return {
                networkV: p >= Dc ? p : void 0,
                v: cr.getNormalizedV(p),
              };
            }
            if (u != null)
              return (
                t(ce(u, 32), "invalid yParityAndS"),
                { v: Q(u)[0] & 128 ? 28 : 27 }
              );
            if (d != null) {
              switch (ee(d, "sig.yParity")) {
                case 0:
                  return { v: 27 };
                case 1:
                  return { v: 28 };
              }
              t(!1, "invalid yParity");
            }
            t(!1, "missing v");
          })(e.v, e.yParityAndS, e.yParity),
          c = new cr(Oi, s, i, o);
        return (
          a && h(c, Ps, a),
          t(
            e.yParity == null || ee(e.yParity, "sig.yParity") === c.yParity,
            "yParity mismatch",
          ),
          t(
            e.yParityAndS == null || e.yParityAndS === c.yParityAndS,
            "yParityAndS mismatch",
          ),
          c
        );
      }
    };
  ((Li = new WeakMap()),
    (Ui = new WeakMap()),
    (Di = new WeakMap()),
    (Ps = new WeakMap()));
  var ct = cr;
  var zr,
    Ts = class Ts {
      constructor(e) {
        v(this, zr);
        (x(Zt(e) === 32, "invalid private key", "privateKey", "[REDACTED]"),
          h(this, zr, D(e)));
      }
      get privateKey() {
        return l(this, zr);
      }
      get publicKey() {
        return Ts.computePublicKey(l(this, zr));
      }
      get compressedPublicKey() {
        return Ts.computePublicKey(l(this, zr), !0);
      }
      sign(e) {
        x(Zt(e) === 32, "invalid digest length", "digest", e);
        let t = Kr.sign(ke(e), ke(l(this, zr)), { lowS: !0 });
        return ct.from({
          r: ze(t.r, 32),
          s: ze(t.s, 32),
          v: t.recovery ? 28 : 27,
        });
      }
      computeSharedSecret(e) {
        let t = Ts.computePublicKey(e);
        return D(Kr.getSharedSecret(ke(l(this, zr)), Q(t), !1));
      }
      static computePublicKey(e, t) {
        let n = Q(e, "key");
        if (n.length === 32) {
          let i = Kr.getPublicKey(n, !!t);
          return D(i);
        }
        if (n.length === 64) {
          let i = new Uint8Array(65);
          ((i[0] = 4), i.set(n, 1), (n = i));
        }
        let s = Kr.ProjectivePoint.fromHex(n);
        return D(s.toRawBytes(t));
      }
      static recoverPublicKey(e, t) {
        x(Zt(e) === 32, "invalid digest length", "digest", e);
        let n = ct.from(t),
          s = Kr.Signature.fromCompact(ke(ae([n.r, n.s])));
        s = s.addRecoveryBit(n.yParity);
        let i = s.recoverPublicKey(ke(e));
        return (
          x(i != null, "invalid signautre for digest", "signature", t),
          "0x" + i.toHex(!1)
        );
      }
      static addPoints(e, t, n) {
        let s = Kr.ProjectivePoint.fromHex(Ts.computePublicKey(e).substring(2)),
          i = Kr.ProjectivePoint.fromHex(Ts.computePublicKey(t).substring(2));
        return "0x" + s.add(i).toHex(!!n);
      }
    };
  zr = new WeakMap();
  var ft = Ts;
  var eb = BigInt(0),
    tb = BigInt(36);
  function qd(r) {
    r = r.toLowerCase();
    let e = r.substring(2).split(""),
      t = new Uint8Array(40);
    for (let s = 0; s < 40; s++) t[s] = e[s].charCodeAt(0);
    let n = Q(ue(t));
    for (let s = 0; s < 40; s += 2)
      (n[s >> 1] >> 4 >= 8 && (e[s] = e[s].toUpperCase()),
        (n[s >> 1] & 15) >= 8 && (e[s + 1] = e[s + 1].toUpperCase()));
    return "0x" + e.join("");
  }
  var Kf = {};
  for (let r = 0; r < 10; r++) Kf[String(r)] = String(r);
  for (let r = 0; r < 26; r++) Kf[String.fromCharCode(65 + r)] = String(10 + r);
  var Xd = 15;
  function rb(r) {
    ((r = r.toUpperCase()), (r = r.substring(4) + r.substring(0, 2) + "00"));
    let e = r
      .split("")
      .map((n) => Kf[n])
      .join("");
    for (; e.length >= Xd;) {
      let n = e.substring(0, Xd);
      e = (parseInt(n, 10) % 97) + e.substring(n.length);
    }
    let t = String(98 - (parseInt(e, 10) % 97));
    for (; t.length < 2;) t = "0" + t;
    return t;
  }
  var nb = (function () {
    let r = {};
    for (let e = 0; e < 36; e++) {
      let t = "0123456789abcdefghijklmnopqrstuvwxyz"[e];
      r[t] = BigInt(e);
    }
    return r;
  })();
  function sb(r) {
    r = r.toLowerCase();
    let e = eb;
    for (let t = 0; t < r.length; t++) e = e * tb + nb[r[t]];
    return e;
  }
  function te(r) {
    if (
      (x(typeof r == "string", "invalid address", "address", r),
      r.match(/^(0x)?[0-9a-fA-F]{40}$/))
    ) {
      r.startsWith("0x") || (r = "0x" + r);
      let e = qd(r);
      return (
        x(
          !r.match(/([A-F].*[a-f])|([a-f].*[A-F])/) || e === r,
          "bad address checksum",
          "address",
          r,
        ),
        e
      );
    }
    if (r.match(/^XE[0-9]{2}[0-9A-Za-z]{30,31}$/)) {
      x(r.substring(2, 4) === rb(r), "bad icap checksum", "address", r);
      let e = sb(r.substring(4)).toString(16);
      for (; e.length < 40;) e = "0" + e;
      return qd("0x" + e);
    }
    x(!1, "invalid address", "address", r);
  }
  function Mc(r) {
    let e = te(r.from),
      n = W(r.nonce, "tx.nonce").toString(16);
    return (
      n === "0" ? (n = "0x") : n.length % 2 ? (n = "0x0" + n) : (n = "0x" + n),
      te(be(ue(ir([e, n])), 12))
    );
  }
  function no(r) {
    return r && typeof r.getAddress == "function";
  }
  function so(r) {
    try {
      return (te(r), !0);
    } catch {}
    return !1;
  }
  async function Jf(r, e) {
    let t = await e;
    return (
      (t == null || t === "0x0000000000000000000000000000000000000000") &&
        (T(typeof r != "string", "unconfigured name", "UNCONFIGURED_NAME", {
          value: r,
        }),
        x(
          !1,
          "invalid AddressLike value; did not resolve to a value address",
          "target",
          r,
        )),
      te(t)
    );
  }
  function Te(r, e) {
    if (typeof r == "string")
      return r.match(/^0x[0-9a-f]{40}$/i)
        ? te(r)
        : (T(
            e != null,
            "ENS resolution requires a provider",
            "UNSUPPORTED_OPERATION",
            { operation: "resolveName" },
          ),
          Jf(r, e.resolveName(r)));
    if (no(r)) return Jf(r, r.getAddress());
    if (r && typeof r.then == "function") return Jf(r, r);
    x(!1, "unsupported addressable value", "target", r);
  }
  var fr = {};
  function j(r, e) {
    let t = !1;
    return (
      e < 0 && ((t = !0), (e *= -1)),
      new Ee(fr, `${t ? "" : "u"}int${e}`, r, { signed: t, width: e })
    );
  }
  function pe(r, e) {
    return new Ee(fr, `bytes${e || ""}`, r, { size: e });
  }
  var eh = Symbol.for("_ethers_typed"),
    Is,
    lr = class lr {
      constructor(e, t, n, s) {
        g(this, "type");
        g(this, "value");
        v(this, Is);
        g(this, "_typedSymbol");
        (s == null && (s = null),
          Ze(fr, e, "Typed"),
          J(this, { _typedSymbol: eh, type: t, value: n }),
          h(this, Is, s),
          this.format());
      }
      format() {
        if (this.type === "array") throw new Error("");
        if (this.type === "dynamicArray") throw new Error("");
        return this.type === "tuple"
          ? `tuple(${this.value.map((e) => e.format()).join(",")})`
          : this.type;
      }
      defaultValue() {
        return 0;
      }
      minValue() {
        return 0;
      }
      maxValue() {
        return 0;
      }
      isBigInt() {
        return !!this.type.match(/^u?int[0-9]+$/);
      }
      isData() {
        return this.type.startsWith("bytes");
      }
      isString() {
        return this.type === "string";
      }
      get tupleName() {
        if (this.type !== "tuple") throw TypeError("not a tuple");
        return l(this, Is);
      }
      get arrayLength() {
        if (this.type !== "array") throw TypeError("not an array");
        return l(this, Is) === !0
          ? -1
          : l(this, Is) === !1
            ? this.value.length
            : null;
      }
      static from(e, t) {
        return new lr(fr, e, t);
      }
      static uint8(e) {
        return j(e, 8);
      }
      static uint16(e) {
        return j(e, 16);
      }
      static uint24(e) {
        return j(e, 24);
      }
      static uint32(e) {
        return j(e, 32);
      }
      static uint40(e) {
        return j(e, 40);
      }
      static uint48(e) {
        return j(e, 48);
      }
      static uint56(e) {
        return j(e, 56);
      }
      static uint64(e) {
        return j(e, 64);
      }
      static uint72(e) {
        return j(e, 72);
      }
      static uint80(e) {
        return j(e, 80);
      }
      static uint88(e) {
        return j(e, 88);
      }
      static uint96(e) {
        return j(e, 96);
      }
      static uint104(e) {
        return j(e, 104);
      }
      static uint112(e) {
        return j(e, 112);
      }
      static uint120(e) {
        return j(e, 120);
      }
      static uint128(e) {
        return j(e, 128);
      }
      static uint136(e) {
        return j(e, 136);
      }
      static uint144(e) {
        return j(e, 144);
      }
      static uint152(e) {
        return j(e, 152);
      }
      static uint160(e) {
        return j(e, 160);
      }
      static uint168(e) {
        return j(e, 168);
      }
      static uint176(e) {
        return j(e, 176);
      }
      static uint184(e) {
        return j(e, 184);
      }
      static uint192(e) {
        return j(e, 192);
      }
      static uint200(e) {
        return j(e, 200);
      }
      static uint208(e) {
        return j(e, 208);
      }
      static uint216(e) {
        return j(e, 216);
      }
      static uint224(e) {
        return j(e, 224);
      }
      static uint232(e) {
        return j(e, 232);
      }
      static uint240(e) {
        return j(e, 240);
      }
      static uint248(e) {
        return j(e, 248);
      }
      static uint256(e) {
        return j(e, 256);
      }
      static uint(e) {
        return j(e, 256);
      }
      static int8(e) {
        return j(e, -8);
      }
      static int16(e) {
        return j(e, -16);
      }
      static int24(e) {
        return j(e, -24);
      }
      static int32(e) {
        return j(e, -32);
      }
      static int40(e) {
        return j(e, -40);
      }
      static int48(e) {
        return j(e, -48);
      }
      static int56(e) {
        return j(e, -56);
      }
      static int64(e) {
        return j(e, -64);
      }
      static int72(e) {
        return j(e, -72);
      }
      static int80(e) {
        return j(e, -80);
      }
      static int88(e) {
        return j(e, -88);
      }
      static int96(e) {
        return j(e, -96);
      }
      static int104(e) {
        return j(e, -104);
      }
      static int112(e) {
        return j(e, -112);
      }
      static int120(e) {
        return j(e, -120);
      }
      static int128(e) {
        return j(e, -128);
      }
      static int136(e) {
        return j(e, -136);
      }
      static int144(e) {
        return j(e, -144);
      }
      static int152(e) {
        return j(e, -152);
      }
      static int160(e) {
        return j(e, -160);
      }
      static int168(e) {
        return j(e, -168);
      }
      static int176(e) {
        return j(e, -176);
      }
      static int184(e) {
        return j(e, -184);
      }
      static int192(e) {
        return j(e, -192);
      }
      static int200(e) {
        return j(e, -200);
      }
      static int208(e) {
        return j(e, -208);
      }
      static int216(e) {
        return j(e, -216);
      }
      static int224(e) {
        return j(e, -224);
      }
      static int232(e) {
        return j(e, -232);
      }
      static int240(e) {
        return j(e, -240);
      }
      static int248(e) {
        return j(e, -248);
      }
      static int256(e) {
        return j(e, -256);
      }
      static int(e) {
        return j(e, -256);
      }
      static bytes1(e) {
        return pe(e, 1);
      }
      static bytes2(e) {
        return pe(e, 2);
      }
      static bytes3(e) {
        return pe(e, 3);
      }
      static bytes4(e) {
        return pe(e, 4);
      }
      static bytes5(e) {
        return pe(e, 5);
      }
      static bytes6(e) {
        return pe(e, 6);
      }
      static bytes7(e) {
        return pe(e, 7);
      }
      static bytes8(e) {
        return pe(e, 8);
      }
      static bytes9(e) {
        return pe(e, 9);
      }
      static bytes10(e) {
        return pe(e, 10);
      }
      static bytes11(e) {
        return pe(e, 11);
      }
      static bytes12(e) {
        return pe(e, 12);
      }
      static bytes13(e) {
        return pe(e, 13);
      }
      static bytes14(e) {
        return pe(e, 14);
      }
      static bytes15(e) {
        return pe(e, 15);
      }
      static bytes16(e) {
        return pe(e, 16);
      }
      static bytes17(e) {
        return pe(e, 17);
      }
      static bytes18(e) {
        return pe(e, 18);
      }
      static bytes19(e) {
        return pe(e, 19);
      }
      static bytes20(e) {
        return pe(e, 20);
      }
      static bytes21(e) {
        return pe(e, 21);
      }
      static bytes22(e) {
        return pe(e, 22);
      }
      static bytes23(e) {
        return pe(e, 23);
      }
      static bytes24(e) {
        return pe(e, 24);
      }
      static bytes25(e) {
        return pe(e, 25);
      }
      static bytes26(e) {
        return pe(e, 26);
      }
      static bytes27(e) {
        return pe(e, 27);
      }
      static bytes28(e) {
        return pe(e, 28);
      }
      static bytes29(e) {
        return pe(e, 29);
      }
      static bytes30(e) {
        return pe(e, 30);
      }
      static bytes31(e) {
        return pe(e, 31);
      }
      static bytes32(e) {
        return pe(e, 32);
      }
      static address(e) {
        return new lr(fr, "address", e);
      }
      static bool(e) {
        return new lr(fr, "bool", !!e);
      }
      static bytes(e) {
        return new lr(fr, "bytes", e);
      }
      static string(e) {
        return new lr(fr, "string", e);
      }
      static array(e, t) {
        throw new Error("not implemented yet");
      }
      static tuple(e, t) {
        throw new Error("not implemented yet");
      }
      static overrides(e) {
        return new lr(fr, "overrides", Object.assign({}, e));
      }
      static isTyped(e) {
        return (
          e &&
          typeof e == "object" &&
          "_typedSymbol" in e &&
          e._typedSymbol === eh
        );
      }
      static dereference(e, t) {
        if (lr.isTyped(e)) {
          if (e.type !== t)
            throw new Error(`invalid type: expecetd ${t}, got ${e.type}`);
          return e.value;
        }
        return e;
      }
    };
  Is = new WeakMap();
  var Ee = lr;
  var Fc = class extends He {
    constructor(e) {
      super("address", "address", e, !1);
    }
    defaultValue() {
      return "0x0000000000000000000000000000000000000000";
    }
    encode(e, t) {
      let n = Ee.dereference(t, "string");
      try {
        n = te(n);
      } catch (s) {
        return this._throwError(s.message, t);
      }
      return e.writeValue(n);
    }
    decode(e) {
      return te(ze(e.readValue(), 20));
    }
  };
  var Hc = class extends He {
    constructor(t) {
      super(t.name, t.type, "_", t.dynamic);
      g(this, "coder");
      this.coder = t;
    }
    defaultValue() {
      return this.coder.defaultValue();
    }
    encode(t, n) {
      return this.coder.encode(t, n);
    }
    decode(t) {
      return this.coder.decode(t);
    }
  };
  function zf(r, e, t) {
    let n = [];
    if (Array.isArray(t)) n = t;
    else if (t && typeof t == "object") {
      let c = {};
      n = e.map((f) => {
        let u = f.localName;
        return (
          T(
            u,
            "cannot encode object for signature with missing names",
            "INVALID_ARGUMENT",
            { argument: "values", info: { coder: f }, value: t },
          ),
          T(
            !c[u],
            "cannot encode object for signature with duplicate names",
            "INVALID_ARGUMENT",
            { argument: "values", info: { coder: f }, value: t },
          ),
          (c[u] = !0),
          t[u]
        );
      });
    } else x(!1, "invalid tuple value", "tuple", t);
    x(e.length === n.length, "types/value length mismatch", "tuple", t);
    let s = new As(),
      i = new As(),
      a = [];
    (e.forEach((c, f) => {
      let u = n[f];
      if (c.dynamic) {
        let d = i.length;
        c.encode(i, u);
        let p = s.writeUpdatableValue();
        a.push((b) => {
          p(b + d);
        });
      } else c.encode(s, u);
    }),
      a.forEach((c) => {
        c(s.length);
      }));
    let o = r.appendWriter(s);
    return ((o += r.appendWriter(i)), o);
  }
  function Wf(r, e) {
    let t = [],
      n = [],
      s = r.subReader(0);
    return (
      e.forEach((i) => {
        let a = null;
        if (i.dynamic) {
          let o = r.readIndex(),
            c = s.subReader(o);
          try {
            a = i.decode(c);
          } catch (f) {
            if (ve(f, "BUFFER_OVERRUN")) throw f;
            ((a = f),
              (a.baseType = i.name),
              (a.name = i.localName),
              (a.type = i.type));
          }
        } else
          try {
            a = i.decode(r);
          } catch (o) {
            if (ve(o, "BUFFER_OVERRUN")) throw o;
            ((a = o),
              (a.baseType = i.name),
              (a.name = i.localName),
              (a.type = i.type));
          }
        if (a == null) throw new Error("investigate");
        (t.push(a), n.push(i.localName || null));
      }),
      Hr.fromItems(t, n)
    );
  }
  var Gc = class extends He {
    constructor(t, n, s) {
      let i = t.type + "[" + (n >= 0 ? n : "") + "]",
        a = n === -1 || t.dynamic;
      super("array", i, s, a);
      g(this, "coder");
      g(this, "length");
      J(this, { coder: t, length: n });
    }
    defaultValue() {
      let t = this.coder.defaultValue(),
        n = [];
      for (let s = 0; s < this.length; s++) n.push(t);
      return n;
    }
    encode(t, n) {
      let s = Ee.dereference(n, "array");
      Array.isArray(s) || this._throwError("expected array value", s);
      let i = this.length;
      (i === -1 && ((i = s.length), t.writeValue(s.length)),
        li(
          s.length,
          i,
          "coder array" + (this.localName ? " " + this.localName : ""),
        ));
      let a = [];
      for (let o = 0; o < s.length; o++) a.push(this.coder);
      return zf(t, a, s);
    }
    decode(t) {
      let n = this.length;
      n === -1 &&
        ((n = t.readIndex()),
        T(
          n * We <= t.dataLength,
          "insufficient data length",
          "BUFFER_OVERRUN",
          { buffer: t.bytes, offset: n * We, length: t.dataLength },
        ));
      let s = [];
      for (let i = 0; i < n; i++) s.push(new Hc(this.coder));
      return Wf(t, s);
    }
  };
  var _c = class extends He {
    constructor(e) {
      super("bool", "bool", e, !1);
    }
    defaultValue() {
      return !1;
    }
    encode(e, t) {
      let n = Ee.dereference(t, "bool");
      return e.writeValue(n ? 1 : 0);
    }
    decode(e) {
      return !!e.readValue();
    }
  };
  var io = class extends He {
      constructor(e, t) {
        super(e, e, t, !0);
      }
      defaultValue() {
        return "0x";
      }
      encode(e, t) {
        t = ke(t);
        let n = e.writeValue(t.length);
        return ((n += e.writeBytes(t)), n);
      }
      decode(e) {
        return e.readBytes(e.readIndex(), !0);
      }
    },
    Vc = class extends io {
      constructor(e) {
        super("bytes", e);
      }
      decode(e) {
        return D(super.decode(e));
      }
    };
  var Qc = class extends He {
    constructor(t, n) {
      let s = "bytes" + String(t);
      super(s, s, n, !1);
      g(this, "size");
      J(this, { size: t }, { size: "number" });
    }
    defaultValue() {
      return "0x0000000000000000000000000000000000000000000000000000000000000000".substring(
        0,
        2 + this.size * 2,
      );
    }
    encode(t, n) {
      let s = ke(Ee.dereference(n, this.type));
      return (
        s.length !== this.size && this._throwError("incorrect data length", n),
        t.writeBytes(s)
      );
    }
    decode(t) {
      return D(t.readBytes(this.size));
    }
  };
  var ob = new Uint8Array([]),
    Kc = class extends He {
      constructor(e) {
        super("null", "", e, !1);
      }
      defaultValue() {
        return null;
      }
      encode(e, t) {
        return (t != null && this._throwError("not null", t), e.writeBytes(ob));
      }
      decode(e) {
        return (e.readBytes(0), null);
      }
    };
  var cb = BigInt(0),
    fb = BigInt(1),
    lb = BigInt(
      "0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    ),
    Jc = class extends He {
      constructor(t, n, s) {
        let i = (n ? "int" : "uint") + t * 8;
        super(i, i, s, !1);
        g(this, "size");
        g(this, "signed");
        J(this, { size: t, signed: n }, { size: "number", signed: "boolean" });
      }
      defaultValue() {
        return 0;
      }
      encode(t, n) {
        let s = W(Ee.dereference(n, this.type)),
          i = Lt(lb, We * 8);
        if (this.signed) {
          let a = Lt(i, this.size * 8 - 1);
          ((s > a || s < -(a + fb)) &&
            this._throwError("value out-of-bounds", n),
            (s = hi(s, 8 * We)));
        } else
          (s < cb || s > Lt(i, this.size * 8)) &&
            this._throwError("value out-of-bounds", n);
        return t.writeValue(s);
      }
      decode(t) {
        let n = Lt(t.readValue(), this.size * 8);
        return (this.signed && (n = bn(n, this.size * 8)), n);
      }
    };
  var zc = class extends io {
    constructor(e) {
      super("string", e);
    }
    defaultValue() {
      return "";
    }
    encode(e, t) {
      return super.encode(e, Be(Ee.dereference(t, "string")));
    }
    decode(e) {
      return Lr(super.decode(e));
    }
  };
  var Rs = class extends He {
    constructor(t, n) {
      let s = !1,
        i = [];
      t.forEach((o) => {
        (o.dynamic && (s = !0), i.push(o.type));
      });
      let a = "tuple(" + i.join(",") + ")";
      super("tuple", a, n, s);
      g(this, "coders");
      J(this, { coders: Object.freeze(t.slice()) });
    }
    defaultValue() {
      let t = [];
      this.coders.forEach((s) => {
        t.push(s.defaultValue());
      });
      let n = this.coders.reduce((s, i) => {
        let a = i.localName;
        return (a && (s[a] || (s[a] = 0), s[a]++), s);
      }, {});
      return (
        this.coders.forEach((s, i) => {
          let a = s.localName;
          !a ||
            n[a] !== 1 ||
            (a === "length" && (a = "_length"), t[a] == null && (t[a] = t[i]));
        }),
        Object.freeze(t)
      );
    }
    encode(t, n) {
      let s = Ee.dereference(n, "tuple");
      return zf(t, this.coders, s);
    }
    decode(t) {
      return Wf(t, this.coders);
    }
  };
  function lt(r) {
    return ue(Be(r));
  }
  var ub =
      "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",
    th = new Map([
      [8217, "apostrophe"],
      [8260, "fraction slash"],
      [12539, "middle dot"],
    ]),
    rh = 4;
  function db(r) {
    let e = 0;
    function t() {
      return (r[e++] << 8) | r[e++];
    }
    let n = t(),
      s = 1,
      i = [0, 1];
    for (let k = 1; k < n; k++) i.push((s += t()));
    let a = t(),
      o = e;
    e += a;
    let c = 0,
      f = 0;
    function u() {
      return (c == 0 && ((f = (f << 8) | r[e++]), (c = 8)), (f >> --c) & 1);
    }
    let d = 31,
      p = 2 ** d,
      b = p >>> 1,
      E = b >> 1,
      w = p - 1,
      N = 0;
    for (let k = 0; k < d; k++) N = (N << 1) | u();
    let R = [],
      B = 0,
      C = p;
    for (;;) {
      let k = Math.floor(((N - B + 1) * s - 1) / C),
        A = 0,
        I = n;
      for (; I - A > 1;) {
        let U = (A + I) >>> 1;
        k < i[U] ? (I = U) : (A = U);
      }
      if (A == 0) break;
      R.push(A);
      let y = B + Math.floor((C * i[A]) / s),
        m = B + Math.floor((C * i[A + 1]) / s) - 1;
      for (; !((y ^ m) & b);)
        ((N = ((N << 1) & w) | u()),
          (y = (y << 1) & w),
          (m = ((m << 1) & w) | 1));
      for (; y & ~m & E;)
        ((N = (N & b) | ((N << 1) & (w >>> 1)) | u()),
          (y = (y << 1) ^ b),
          (m = ((m ^ b) << 1) | b | 1));
      ((B = y), (C = 1 + m - y));
    }
    let S = n - 4;
    return R.map((k) => {
      switch (k - S) {
        case 3:
          return S + 65792 + ((r[o++] << 16) | (r[o++] << 8) | r[o++]);
        case 2:
          return S + 256 + ((r[o++] << 8) | r[o++]);
        case 1:
          return S + r[o++];
        default:
          return k - 1;
      }
    });
  }
  function hb(r) {
    let e = 0;
    return () => r[e++];
  }
  function ah(r) {
    return hb(db(xb(r)));
  }
  function xb(r) {
    let e = [];
    [
      ..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
    ].forEach((s, i) => (e[s.charCodeAt(0)] = i));
    let t = r.length,
      n = new Uint8Array((6 * t) >> 3);
    for (let s = 0, i = 0, a = 0, o = 0; s < t; s++)
      ((o = (o << 6) | e[r.charCodeAt(s)]),
        (a += 6),
        a >= 8 && (n[i++] = o >> (a -= 8)));
    return n;
  }
  function pb(r) {
    return r & 1 ? ~r >> 1 : r >> 1;
  }
  function bb(r, e) {
    let t = Array(r);
    for (let n = 0, s = 0; n < r; n++) t[n] = s += pb(e());
    return t;
  }
  function co(r, e = 0) {
    let t = [];
    for (;;) {
      let n = r(),
        s = r();
      if (!s) break;
      e += n;
      for (let i = 0; i < s; i++) t.push(e + i);
      e += s + 1;
    }
    return t;
  }
  function oh(r) {
    return fo(() => {
      let e = co(r);
      if (e.length) return e;
    });
  }
  function ch(r) {
    let e = [];
    for (;;) {
      let t = r();
      if (t == 0) break;
      e.push(gb(t, r));
    }
    for (;;) {
      let t = r() - 1;
      if (t < 0) break;
      e.push(mb(t, r));
    }
    return e.flat();
  }
  function fo(r) {
    let e = [];
    for (;;) {
      let t = r(e.length);
      if (!t) break;
      e.push(t);
    }
    return e;
  }
  function fh(r, e, t) {
    let n = Array(r)
      .fill()
      .map(() => []);
    for (let s = 0; s < e; s++) bb(r, t).forEach((i, a) => n[a].push(i));
    return n;
  }
  function gb(r, e) {
    let t = 1 + e(),
      n = e(),
      s = fo(e);
    return fh(s.length, 1 + r, e).flatMap((a, o) => {
      let [c, ...f] = a;
      return Array(s[o])
        .fill()
        .map((u, d) => {
          let p = d * n;
          return [c + d * t, f.map((b) => b + p)];
        });
    });
  }
  function mb(r, e) {
    let t = 1 + e();
    return fh(t, 1 + r, e).map((s) => [s[0], s.slice(1)]);
  }
  function yb(r) {
    let e = [],
      t = co(r);
    return (s(n([]), []), e);
    function n(i) {
      let a = r(),
        o = fo(() => {
          let c = co(r).map((f) => t[f]);
          if (c.length) return n(c);
        });
      return { S: a, B: o, Q: i };
    }
    function s({ S: i, B: a }, o, c) {
      if (!(i & 4 && c === o[o.length - 1])) {
        (i & 2 && (c = o[o.length - 1]), i & 1 && e.push(o));
        for (let f of a) for (let u of f.Q) s(f, [...o, u], c);
      }
    }
  }
  function wb(r) {
    return r.toString(16).toUpperCase().padStart(2, "0");
  }
  function lh(r) {
    return `{${wb(r)}}`;
  }
  function Ab(r) {
    let e = [];
    for (let t = 0, n = r.length; t < n;) {
      let s = r.codePointAt(t);
      ((t += s < 65536 ? 1 : 2), e.push(s));
    }
    return e;
  }
  function Hi(r) {
    let t = r.length;
    if (t < 4096) return String.fromCodePoint(...r);
    let n = [];
    for (let s = 0; s < t;)
      n.push(String.fromCodePoint(...r.slice(s, (s += 4096))));
    return n.join("");
  }
  function vb(r, e) {
    let t = r.length,
      n = t - e.length;
    for (let s = 0; n == 0 && s < t; s++) n = r[s] - e[s];
    return n;
  }
  var Eb =
      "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",
    lo = 44032,
    $c = 4352,
    jc = 4449,
    Yc = 4519,
    uh = 19,
    dh = 21,
    Gi = 28,
    Zc = dh * Gi,
    kb = uh * Zc,
    Bb = lo + kb,
    Cb = $c + uh,
    Nb = jc + dh,
    Pb = Yc + Gi;
  function ao(r) {
    return (r >> 24) & 255;
  }
  function hh(r) {
    return r & 16777215;
  }
  var jf, nh, Yf, Wc;
  function Tb() {
    let r = ah(Eb);
    ((jf = new Map(oh(r).flatMap((e, t) => e.map((n) => [n, (t + 1) << 24])))),
      (nh = new Set(co(r))),
      (Yf = new Map()),
      (Wc = new Map()));
    for (let [e, t] of ch(r)) {
      if (!nh.has(e) && t.length == 2) {
        let [n, s] = t,
          i = Wc.get(n);
        (i || ((i = new Map()), Wc.set(n, i)), i.set(s, e));
      }
      Yf.set(e, t.reverse());
    }
  }
  function xh(r) {
    return r >= lo && r < Bb;
  }
  function Ib(r, e) {
    if (r >= $c && r < Cb && e >= jc && e < Nb)
      return lo + (r - $c) * Zc + (e - jc) * Gi;
    if (xh(r) && e > Yc && e < Pb && (r - lo) % Gi == 0) return r + (e - Yc);
    {
      let t = Wc.get(r);
      return t && ((t = t.get(e)), t) ? t : -1;
    }
  }
  function ph(r) {
    jf || Tb();
    let e = [],
      t = [],
      n = !1;
    function s(i) {
      let a = jf.get(i);
      (a && ((n = !0), (i |= a)), e.push(i));
    }
    for (let i of r)
      for (;;) {
        if (i < 128) e.push(i);
        else if (xh(i)) {
          let a = i - lo,
            o = (a / Zc) | 0,
            c = ((a % Zc) / Gi) | 0,
            f = a % Gi;
          (s($c + o), s(jc + c), f > 0 && s(Yc + f));
        } else {
          let a = Yf.get(i);
          a ? t.push(...a) : s(i);
        }
        if (!t.length) break;
        i = t.pop();
      }
    if (n && e.length > 1) {
      let i = ao(e[0]);
      for (let a = 1; a < e.length; a++) {
        let o = ao(e[a]);
        if (o == 0 || i <= o) {
          i = o;
          continue;
        }
        let c = a - 1;
        for (;;) {
          let f = e[c + 1];
          if (((e[c + 1] = e[c]), (e[c] = f), !c || ((i = ao(e[--c])), i <= o)))
            break;
        }
        i = ao(e[a]);
      }
    }
    return e;
  }
  function Rb(r) {
    let e = [],
      t = [],
      n = -1,
      s = 0;
    for (let i of r) {
      let a = ao(i),
        o = hh(i);
      if (n == -1) a == 0 ? (n = o) : e.push(o);
      else if (s > 0 && s >= a)
        (a == 0 ? (e.push(n, ...t), (t.length = 0), (n = o)) : t.push(o),
          (s = a));
      else {
        let c = Ib(n, o);
        c >= 0
          ? (n = c)
          : s == 0 && a == 0
            ? (e.push(n), (n = o))
            : (t.push(o), (s = a));
      }
    }
    return (n >= 0 && e.push(n, ...t), e);
  }
  function bh(r) {
    return ph(r).map(hh);
  }
  function Sb(r) {
    return Rb(ph(r));
  }
  var sh = 45;
  var gh = ".",
    mh = 65039,
    yh = 1,
    qc = (r) => Array.from(r);
  function uo(r, e) {
    return r.P.has(e) || r.Q.has(e);
  }
  var Zf = class extends Array {
      get is_emoji() {
        return !0;
      }
    },
    qf,
    wh,
    Os,
    Xf,
    Ah,
    Ob,
    Fi,
    $f,
    Mi,
    Ss,
    ih,
    el;
  function tl() {
    if (qf) return;
    let r = ah(ub),
      e = () => co(r),
      t = () => new Set(e()),
      n = (u, d) => d.forEach((p) => u.add(p));
    ((qf = new Map(ch(r))),
      (wh = t()),
      (Os = e()),
      (Xf = new Set(e().map((u) => Os[u]))),
      (Os = new Set(Os)),
      (Ah = t()),
      (Ob = t()));
    let s = oh(r),
      i = r(),
      a = () => {
        let u = new Set();
        return (e().forEach((d) => n(u, s[d])), n(u, e()), u);
      };
    ((Fi = fo((u) => {
      let d = fo(r).map((p) => p + 96);
      if (d.length) {
        let p = u >= i;
        ((d[0] -= 32), (d = Hi(d)), p && (d = `Restricted[${d}]`));
        let b = a(),
          E = a(),
          w = !r();
        return { N: d, P: b, Q: E, M: w, R: p };
      }
    })),
      ($f = t()),
      (Mi = new Map()));
    let o = e()
      .concat(qc($f))
      .sort((u, d) => u - d);
    o.forEach((u, d) => {
      let p = r(),
        b = (o[d] = p ? o[d - p] : { V: [], M: new Map() });
      (b.V.push(u), $f.has(u) || Mi.set(u, b));
    });
    for (let { V: u, M: d } of new Set(Mi.values())) {
      let p = [];
      for (let E of u) {
        let w = Fi.filter((R) => uo(R, E)),
          N = p.find(({ G: R }) => w.some((B) => R.has(B)));
        (N || ((N = { G: new Set(), V: [] }), p.push(N)),
          N.V.push(E),
          n(N.G, w));
      }
      let b = p.flatMap((E) => qc(E.G));
      for (let { G: E, V: w } of p) {
        let N = new Set(b.filter((R) => !E.has(R)));
        for (let R of w) d.set(R, N);
      }
    }
    Ss = new Set();
    let c = new Set(),
      f = (u) => (Ss.has(u) ? c.add(u) : Ss.add(u));
    for (let u of Fi) {
      for (let d of u.P) f(d);
      for (let d of u.Q) f(d);
    }
    for (let u of Ss) !Mi.has(u) && !c.has(u) && Mi.set(u, yh);
    (n(Ss, bh(Ss)),
      (ih = yb(r)
        .map((u) => Zf.from(u))
        .sort(vb)),
      (el = new Map()));
    for (let u of ih) {
      let d = [el];
      for (let p of u) {
        let b = d.map((E) => {
          let w = E.get(p);
          return (w || ((w = new Map()), E.set(p, w)), w);
        });
        p === mh ? d.push(...b) : (d = b);
      }
      for (let p of d) p.V = u;
    }
  }
  function rl(r) {
    return (vh(r) ? "" : `${nl(Xc([r]))} `) + lh(r);
  }
  function nl(r) {
    return `"${r}"\u200E`;
  }
  function Lb(r) {
    if (r.length >= 4 && r[2] == sh && r[3] == sh)
      throw new Error(`invalid label extension: "${Hi(r.slice(0, 4))}"`);
  }
  function Ub(r) {
    for (let t = r.lastIndexOf(95); t > 0;)
      if (r[--t] !== 95) throw new Error("underscore allowed only at start");
  }
  function Db(r) {
    let e = r[0],
      t = th.get(e);
    if (t) throw oo(`leading ${t}`);
    let n = r.length,
      s = -1;
    for (let i = 1; i < n; i++) {
      e = r[i];
      let a = th.get(e);
      if (a) {
        if (s == i) throw oo(`${t} + ${a}`);
        ((s = i + 1), (t = a));
      }
    }
    if (s == n) throw oo(`trailing ${t}`);
  }
  function Xc(r, e = 1 / 0, t = lh) {
    let n = [];
    (Mb(r[0]) && n.push("\u25CC"),
      r.length > e &&
        ((e >>= 1), (r = [...r.slice(0, e), 8230, ...r.slice(-e)])));
    let s = 0,
      i = r.length;
    for (let a = 0; a < i; a++) {
      let o = r[a];
      vh(o) && (n.push(Hi(r.slice(s, a))), n.push(t(o)), (s = a + 1));
    }
    return (n.push(Hi(r.slice(s, i))), n.join(""));
  }
  function Mb(r) {
    return (tl(), Os.has(r));
  }
  function vh(r) {
    return (tl(), Ah.has(r));
  }
  function Eh(r) {
    return _b(Fb(r, Sb, Kb));
  }
  function Fb(r, e, t) {
    if (!r) return [];
    tl();
    let n = 0;
    return r.split(gh).map((s) => {
      let i = Ab(s),
        a = { input: i, offset: n };
      n += i.length + 1;
      try {
        let o = (a.tokens = Qb(i, e, t)),
          c = o.length,
          f;
        if (!c) throw new Error("empty label");
        let u = (a.output = o.flat());
        if (
          (Ub(u),
          !(a.emoji = c > 1 || o[0].is_emoji) && u.every((p) => p < 128))
        )
          (Lb(u), (f = "ASCII"));
        else {
          let p = o.flatMap((b) => (b.is_emoji ? [] : b));
          if (!p.length) f = "Emoji";
          else {
            if (Os.has(u[0])) throw oo("leading combining mark");
            for (let w = 1; w < c; w++) {
              let N = o[w];
              if (!N.is_emoji && Os.has(N[0]))
                throw oo(
                  `emoji + combining mark: "${Hi(o[w - 1])} + ${Xc([N[0]])}"`,
                );
            }
            Db(u);
            let b = qc(new Set(p)),
              [E] = Gb(b);
            (Vb(E, p), Hb(E, b), (f = E.N));
          }
        }
        a.type = f;
      } catch (o) {
        a.error = o;
      }
      return a;
    });
  }
  function Hb(r, e) {
    let t,
      n = [];
    for (let s of e) {
      let i = Mi.get(s);
      if (i === yh) return;
      if (i) {
        let a = i.M.get(s);
        if (((t = t ? t.filter((o) => a.has(o)) : qc(a)), !t.length)) return;
      } else n.push(s);
    }
    if (t) {
      for (let s of t)
        if (n.every((i) => uo(s, i)))
          throw new Error(`whole-script confusable: ${r.N}/${s.N}`);
    }
  }
  function Gb(r) {
    let e = Fi;
    for (let t of r) {
      let n = e.filter((s) => uo(s, t));
      if (!n.length) throw Fi.some((s) => uo(s, t)) ? Bh(e[0], t) : kh(t);
      if (((e = n), n.length == 1)) break;
    }
    return e;
  }
  function _b(r) {
    return r
      .map(({ input: e, error: t, output: n }) => {
        if (t) {
          let s = t.message;
          throw new Error(
            r.length == 1 ? s : `Invalid label ${nl(Xc(e, 63))}: ${s}`,
          );
        }
        return Hi(n);
      })
      .join(gh);
  }
  function kh(r) {
    return new Error(`disallowed character: ${rl(r)}`);
  }
  function Bh(r, e) {
    let t = rl(e),
      n = Fi.find((s) => s.P.has(e));
    return (
      n && (t = `${n.N} ${t}`),
      new Error(`illegal mixture: ${r.N} + ${t}`)
    );
  }
  function oo(r) {
    return new Error(`illegal placement: ${r}`);
  }
  function Vb(r, e) {
    for (let t of e) if (!uo(r, t)) throw Bh(r, t);
    if (r.M) {
      let t = bh(e);
      for (let n = 1, s = t.length; n < s; n++)
        if (Xf.has(t[n])) {
          let i = n + 1;
          for (let a; i < s && Xf.has((a = t[i])); i++)
            for (let o = n; o < i; o++)
              if (t[o] == a)
                throw new Error(`duplicate non-spacing marks: ${rl(a)}`);
          if (i - n > rh)
            throw new Error(
              `excessive non-spacing marks: ${nl(Xc(t.slice(n - 1, i)))} (${i - n}/${rh})`,
            );
          n = i;
        }
    }
  }
  function Qb(r, e, t) {
    let n = [],
      s = [];
    for (r = r.slice().reverse(); r.length;) {
      let i = Jb(r);
      if (i) (s.length && (n.push(e(s)), (s = [])), n.push(t(i)));
      else {
        let a = r.pop();
        if (Ss.has(a)) s.push(a);
        else {
          let o = qf.get(a);
          if (o) s.push(...o);
          else if (!wh.has(a)) throw kh(a);
        }
      }
    }
    return (s.length && n.push(e(s)), n);
  }
  function Kb(r) {
    return r.filter((e) => e != mh);
  }
  function Jb(r, e) {
    let t = el,
      n,
      s = r.length;
    for (; s && ((t = t.get(r[--s])), !!t);) {
      let { V: i } = t;
      i && ((n = i), e && e.push(...r.slice(s).reverse()), (r.length = s));
    }
    return n;
  }
  var Nh = new Uint8Array(32);
  Nh.fill(0);
  function Ch(r) {
    return (
      x(r.length !== 0, "invalid ENS name; empty component", "comp", r),
      r
    );
  }
  function Ph(r) {
    let e = Be(Th(r)),
      t = [];
    if (r.length === 0) return t;
    let n = 0;
    for (let s = 0; s < e.length; s++)
      e[s] === 46 && (t.push(Ch(e.slice(n, s))), (n = s + 1));
    return (
      x(n < e.length, "invalid ENS name; empty component", "name", r),
      t.push(Ch(e.slice(n))),
      t
    );
  }
  function Th(r) {
    try {
      if (r.length === 0) throw new Error("empty label");
      return Eh(r);
    } catch (e) {
      x(!1, `invalid ENS name (${e.message})`, "name", r);
    }
  }
  function _i(r) {
    (x(typeof r == "string", "invalid ENS name; not a string", "name", r),
      x(r.length, "invalid ENS name (empty label)", "name", r));
    let e = Nh,
      t = Ph(r);
    for (; t.length;) e = ue(ae([e, ue(t.pop())]));
    return D(e);
  }
  function sl(r, e) {
    let t = e ?? 63;
    return (
      x(t <= 255, "DNS encoded label cannot exceed 255", "length", t),
      D(
        ae(
          Ph(r).map((n) => {
            x(
              n.length <= t,
              `label ${JSON.stringify(r)} exceeds ${t} bytes`,
              "name",
              r,
            );
            let s = new Uint8Array(n.length + 1);
            return (s.set(n, 1), (s[0] = s.length - 1), s);
          }),
        ),
      ) + "00"
    );
  }
  function il(r, e) {
    return {
      address: te(r),
      storageKeys: e.map(
        (t, n) => (
          x(ce(t, 32), "invalid slot", `storageKeys[${n}]`, t),
          t.toLowerCase()
        ),
      ),
    };
  }
  function Nt(r) {
    if (Array.isArray(r))
      return r.map((t, n) =>
        Array.isArray(t)
          ? (x(t.length === 2, "invalid slot set", `value[${n}]`, t),
            il(t[0], t[1]))
          : (x(
              t != null && typeof t == "object",
              "invalid address-slot set",
              "value",
              r,
            ),
            il(t.address, t.storageKeys)),
      );
    x(r != null && typeof r == "object", "invalid access list", "value", r);
    let e = Object.keys(r).map((t) => {
      let n = r[t].reduce((s, i) => ((s[i] = !0), s), {});
      return il(t, Object.keys(n).sort());
    });
    return (e.sort((t, n) => t.address.localeCompare(n.address)), e);
  }
  function Wr(r) {
    let e;
    return (
      typeof r == "string"
        ? (e = ft.computePublicKey(r, !1))
        : (e = r.publicKey),
      te(ue("0x" + e.substring(4)).substring(26))
    );
  }
  function al(r, e) {
    return Wr(ft.recoverPublicKey(r, e));
  }
  var Je = BigInt(0),
    zb = BigInt(2),
    Wb = BigInt(27),
    $b = BigInt(28),
    jb = BigInt(35),
    Yb = BigInt(
      "0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    ),
    ol = 4096 * 32;
  function Ih(r, e) {
    let t = r.toString(16);
    for (; t.length < 2;) t = "0" + t;
    return ((t += Xe(e).substring(4)), "0x" + t);
  }
  function t0(r) {
    return r === "0x" ? null : te(r);
  }
  function cl(r, e) {
    try {
      return Nt(r);
    } catch (t) {
      x(!1, t.message, e, r);
    }
  }
  function ho(r, e) {
    return r === "0x" ? 0 : ee(r, e);
  }
  function De(r, e) {
    if (r === "0x") return Je;
    let t = W(r, e);
    return (x(t <= Yb, "value exceeds uint size", e, t), t);
  }
  function Ce(r, e) {
    let t = W(r, "value"),
      n = Ie(t);
    return (x(n.length <= 32, "value too large", `tx.${e}`, t), n);
  }
  function fl(r) {
    return Nt(r).map((e) => [e.address, e.storageKeys]);
  }
  function Zb(r, e) {
    x(Array.isArray(r), `invalid ${e}`, "value", r);
    for (let t = 0; t < r.length; t++)
      x(ce(r[t], 32), "invalid ${ param } hash", `value[${t}]`, r[t]);
    return r;
  }
  function qb(r) {
    let e = bs(r);
    x(
      Array.isArray(e) && (e.length === 9 || e.length === 6),
      "invalid field count for legacy transaction",
      "data",
      r,
    );
    let t = {
      type: 0,
      nonce: ho(e[0], "nonce"),
      gasPrice: De(e[1], "gasPrice"),
      gasLimit: De(e[2], "gasLimit"),
      to: t0(e[3]),
      value: De(e[4], "value"),
      data: D(e[5]),
      chainId: Je,
    };
    if (e.length === 6) return t;
    let n = De(e[6], "v"),
      s = De(e[7], "r"),
      i = De(e[8], "s");
    if (s === Je && i === Je) t.chainId = n;
    else {
      let a = (n - jb) / zb;
      (a < Je && (a = Je),
        (t.chainId = a),
        x(
          a !== Je || n === Wb || n === $b,
          "non-canonical legacy v",
          "v",
          e[6],
        ),
        (t.signature = ct.from({ r: gt(e[7], 32), s: gt(e[8], 32), v: n })));
    }
    return t;
  }
  function Xb(r, e) {
    let t = [
        Ce(r.nonce, "nonce"),
        Ce(r.gasPrice || 0, "gasPrice"),
        Ce(r.gasLimit, "gasLimit"),
        r.to || "0x",
        Ce(r.value, "value"),
        r.data,
      ],
      n = Je;
    if (r.chainId != Je)
      ((n = W(r.chainId, "tx.chainId")),
        x(
          !e || e.networkV == null || e.legacyChainId === n,
          "tx.chainId/sig.v mismatch",
          "sig",
          e,
        ));
    else if (r.signature) {
      let i = r.signature.legacyChainId;
      i != null && (n = i);
    }
    if (!e)
      return (n !== Je && (t.push(Ie(n)), t.push("0x"), t.push("0x")), ir(t));
    let s = BigInt(27 + e.yParity);
    return (
      n !== Je
        ? (s = ct.getChainIdV(n, e.v))
        : BigInt(e.v) !== s && x(!1, "tx.chainId/sig.v mismatch", "sig", e),
      t.push(Ie(s)),
      t.push(Ie(e.r)),
      t.push(Ie(e.s)),
      ir(t)
    );
  }
  function ll(r, e) {
    let t;
    try {
      if (((t = ho(e[0], "yParity")), t !== 0 && t !== 1))
        throw new Error("bad yParity");
    } catch {
      x(!1, "invalid yParity", "yParity", e[0]);
    }
    let n = gt(e[1], 32),
      s = gt(e[2], 32),
      i = ct.from({ r: n, s, yParity: t });
    r.signature = i;
  }
  function eg(r) {
    let e = bs(Q(r).slice(1));
    x(
      Array.isArray(e) && (e.length === 9 || e.length === 12),
      "invalid field count for transaction type: 2",
      "data",
      D(r),
    );
    let t = {
      type: 2,
      chainId: De(e[0], "chainId"),
      nonce: ho(e[1], "nonce"),
      maxPriorityFeePerGas: De(e[2], "maxPriorityFeePerGas"),
      maxFeePerGas: De(e[3], "maxFeePerGas"),
      gasPrice: null,
      gasLimit: De(e[4], "gasLimit"),
      to: t0(e[5]),
      value: De(e[6], "value"),
      data: D(e[7]),
      accessList: cl(e[8], "accessList"),
    };
    return (e.length === 9 || ll(t, e.slice(9)), t);
  }
  function tg(r, e) {
    let t = [
      Ce(r.chainId, "chainId"),
      Ce(r.nonce, "nonce"),
      Ce(r.maxPriorityFeePerGas || 0, "maxPriorityFeePerGas"),
      Ce(r.maxFeePerGas || 0, "maxFeePerGas"),
      Ce(r.gasLimit, "gasLimit"),
      r.to || "0x",
      Ce(r.value, "value"),
      r.data,
      fl(r.accessList || []),
    ];
    return (
      e && (t.push(Ce(e.yParity, "yParity")), t.push(Ie(e.r)), t.push(Ie(e.s))),
      ae(["0x02", ir(t)])
    );
  }
  function rg(r) {
    let e = bs(Q(r).slice(1));
    x(
      Array.isArray(e) && (e.length === 8 || e.length === 11),
      "invalid field count for transaction type: 1",
      "data",
      D(r),
    );
    let t = {
      type: 1,
      chainId: De(e[0], "chainId"),
      nonce: ho(e[1], "nonce"),
      gasPrice: De(e[2], "gasPrice"),
      gasLimit: De(e[3], "gasLimit"),
      to: t0(e[4]),
      value: De(e[5], "value"),
      data: D(e[6]),
      accessList: cl(e[7], "accessList"),
    };
    return (e.length === 8 || ll(t, e.slice(8)), t);
  }
  function ng(r, e) {
    let t = [
      Ce(r.chainId, "chainId"),
      Ce(r.nonce, "nonce"),
      Ce(r.gasPrice || 0, "gasPrice"),
      Ce(r.gasLimit, "gasLimit"),
      r.to || "0x",
      Ce(r.value, "value"),
      r.data,
      fl(r.accessList || []),
    ];
    return (
      e &&
        (t.push(Ce(e.yParity, "recoveryParam")),
        t.push(Ie(e.r)),
        t.push(Ie(e.s))),
      ae(["0x01", ir(t)])
    );
  }
  function sg(r) {
    let e = bs(Q(r).slice(1)),
      t = "3",
      n = null;
    if (e.length === 4 && Array.isArray(e[0])) {
      t = "3 (network format)";
      let i = e[1],
        a = e[2],
        o = e[3];
      (x(
        Array.isArray(i),
        "invalid network format: blobs not an array",
        "fields[1]",
        i,
      ),
        x(
          Array.isArray(a),
          "invalid network format: commitments not an array",
          "fields[2]",
          a,
        ),
        x(
          Array.isArray(o),
          "invalid network format: proofs not an array",
          "fields[3]",
          o,
        ),
        x(
          i.length === a.length,
          "invalid network format: blobs/commitments length mismatch",
          "fields",
          e,
        ),
        x(
          i.length === o.length,
          "invalid network format: blobs/proofs length mismatch",
          "fields",
          e,
        ),
        (n = []));
      for (let c = 0; c < e[1].length; c++)
        n.push({ data: i[c], commitment: a[c], proof: o[c] });
      e = e[0];
    }
    x(
      Array.isArray(e) && (e.length === 11 || e.length === 14),
      `invalid field count for transaction type: ${t}`,
      "data",
      D(r),
    );
    let s = {
      type: 3,
      chainId: De(e[0], "chainId"),
      nonce: ho(e[1], "nonce"),
      maxPriorityFeePerGas: De(e[2], "maxPriorityFeePerGas"),
      maxFeePerGas: De(e[3], "maxFeePerGas"),
      gasPrice: null,
      gasLimit: De(e[4], "gasLimit"),
      to: t0(e[5]),
      value: De(e[6], "value"),
      data: D(e[7]),
      accessList: cl(e[8], "accessList"),
      maxFeePerBlobGas: De(e[9], "maxFeePerBlobGas"),
      blobVersionedHashes: e[10],
    };
    (n && (s.blobs = n),
      x(s.to != null, `invalid address for transaction type: ${t}`, "data", r),
      x(
        Array.isArray(s.blobVersionedHashes),
        "invalid blobVersionedHashes: must be an array",
        "data",
        r,
      ));
    for (let i = 0; i < s.blobVersionedHashes.length; i++)
      x(
        ce(s.blobVersionedHashes[i], 32),
        `invalid blobVersionedHash at index ${i}: must be length 32`,
        "data",
        r,
      );
    return (e.length === 11 || ll(s, e.slice(11)), s);
  }
  function ig(r, e, t) {
    let n = [
      Ce(r.chainId, "chainId"),
      Ce(r.nonce, "nonce"),
      Ce(r.maxPriorityFeePerGas || 0, "maxPriorityFeePerGas"),
      Ce(r.maxFeePerGas || 0, "maxFeePerGas"),
      Ce(r.gasLimit, "gasLimit"),
      r.to || Jr,
      Ce(r.value, "value"),
      r.data,
      fl(r.accessList || []),
      Ce(r.maxFeePerBlobGas || 0, "maxFeePerBlobGas"),
      Zb(r.blobVersionedHashes || [], "blobVersionedHashes"),
    ];
    return e &&
      (n.push(Ce(e.yParity, "yParity")), n.push(Ie(e.r)), n.push(Ie(e.s)), t)
      ? ae([
          "0x03",
          ir([
            n,
            t.map((s) => s.data),
            t.map((s) => s.commitment),
            t.map((s) => s.proof),
          ]),
        ])
      : ae(["0x03", ir(n)]);
  }
  var vr,
    Vi,
    Qi,
    Ki,
    Ji,
    zi,
    Wi,
    $i,
    ji,
    Yi,
    Zi,
    qi,
    Ls,
    Dn,
    jr,
    Mn,
    Xi,
    e0,
    $r = class $r {
      constructor() {
        v(this, Xi);
        v(this, vr);
        v(this, Vi);
        v(this, Qi);
        v(this, Ki);
        v(this, Ji);
        v(this, zi);
        v(this, Wi);
        v(this, $i);
        v(this, ji);
        v(this, Yi);
        v(this, Zi);
        v(this, qi);
        v(this, Ls);
        v(this, Dn);
        v(this, jr);
        v(this, Mn);
        (h(this, vr, null),
          h(this, Vi, null),
          h(this, Ki, 0),
          h(this, Ji, Je),
          h(this, zi, null),
          h(this, Wi, null),
          h(this, $i, null),
          h(this, Qi, "0x"),
          h(this, ji, Je),
          h(this, Yi, Je),
          h(this, Zi, null),
          h(this, qi, null),
          h(this, Ls, null),
          h(this, Dn, null),
          h(this, Mn, null),
          h(this, jr, null));
      }
      get type() {
        return l(this, vr);
      }
      set type(e) {
        switch (e) {
          case null:
            h(this, vr, null);
            break;
          case 0:
          case "legacy":
            h(this, vr, 0);
            break;
          case 1:
          case "berlin":
          case "eip-2930":
            h(this, vr, 1);
            break;
          case 2:
          case "london":
          case "eip-1559":
            h(this, vr, 2);
            break;
          case 3:
          case "cancun":
          case "eip-4844":
            h(this, vr, 3);
            break;
          default:
            x(!1, "unsupported transaction type", "type", e);
        }
      }
      get typeName() {
        switch (this.type) {
          case 0:
            return "legacy";
          case 1:
            return "eip-2930";
          case 2:
            return "eip-1559";
          case 3:
            return "eip-4844";
        }
        return null;
      }
      get to() {
        let e = l(this, Vi);
        return e == null && this.type === 3 ? Jr : e;
      }
      set to(e) {
        h(this, Vi, e == null ? null : te(e));
      }
      get nonce() {
        return l(this, Ki);
      }
      set nonce(e) {
        h(this, Ki, ee(e, "value"));
      }
      get gasLimit() {
        return l(this, Ji);
      }
      set gasLimit(e) {
        h(this, Ji, W(e));
      }
      get gasPrice() {
        let e = l(this, zi);
        return e == null && (this.type === 0 || this.type === 1) ? Je : e;
      }
      set gasPrice(e) {
        h(this, zi, e == null ? null : W(e, "gasPrice"));
      }
      get maxPriorityFeePerGas() {
        let e = l(this, Wi);
        return e ?? (this.type === 2 || this.type === 3 ? Je : null);
      }
      set maxPriorityFeePerGas(e) {
        h(this, Wi, e == null ? null : W(e, "maxPriorityFeePerGas"));
      }
      get maxFeePerGas() {
        let e = l(this, $i);
        return e ?? (this.type === 2 || this.type === 3 ? Je : null);
      }
      set maxFeePerGas(e) {
        h(this, $i, e == null ? null : W(e, "maxFeePerGas"));
      }
      get data() {
        return l(this, Qi);
      }
      set data(e) {
        h(this, Qi, D(e));
      }
      get value() {
        return l(this, ji);
      }
      set value(e) {
        h(this, ji, W(e, "value"));
      }
      get chainId() {
        return l(this, Yi);
      }
      set chainId(e) {
        h(this, Yi, W(e));
      }
      get signature() {
        return l(this, Zi) || null;
      }
      set signature(e) {
        h(this, Zi, e == null ? null : ct.from(e));
      }
      get accessList() {
        let e = l(this, qi) || null;
        return (
          e ??
          (this.type === 1 || this.type === 2 || this.type === 3 ? [] : null)
        );
      }
      set accessList(e) {
        h(this, qi, e == null ? null : Nt(e));
      }
      get maxFeePerBlobGas() {
        let e = l(this, Ls);
        return e == null && this.type === 3 ? Je : e;
      }
      set maxFeePerBlobGas(e) {
        h(this, Ls, e == null ? null : W(e, "maxFeePerBlobGas"));
      }
      get blobVersionedHashes() {
        let e = l(this, Dn);
        return e == null && this.type === 3 ? [] : e;
      }
      set blobVersionedHashes(e) {
        if (e != null) {
          (x(
            Array.isArray(e),
            "blobVersionedHashes must be an Array",
            "value",
            e,
          ),
            (e = e.slice()));
          for (let t = 0; t < e.length; t++)
            x(ce(e[t], 32), "invalid blobVersionedHash", `value[${t}]`, e[t]);
        }
        h(this, Dn, e);
      }
      get blobs() {
        return l(this, Mn) == null
          ? null
          : l(this, Mn).map((e) => Object.assign({}, e));
      }
      set blobs(e) {
        if (e == null) {
          h(this, Mn, null);
          return;
        }
        let t = [],
          n = [];
        for (let s = 0; s < e.length; s++) {
          let i = e[s];
          if (yr(i)) {
            T(
              l(this, jr),
              "adding a raw blob requires a KZG library",
              "UNSUPPORTED_OPERATION",
              { operation: "set blobs()" },
            );
            let a = Q(i);
            if (
              (x(a.length <= ol, "blob is too large", `blobs[${s}]`, i),
              a.length !== ol)
            ) {
              let f = new Uint8Array(ol);
              (f.set(a), (a = f));
            }
            let o = l(this, jr).blobToKzgCommitment(a),
              c = D(l(this, jr).computeBlobKzgProof(a, o));
            (t.push({ data: D(a), commitment: D(o), proof: c }),
              n.push(Ih(1, o)));
          } else {
            let a = D(i.commitment);
            (t.push({ data: D(i.data), commitment: a, proof: D(i.proof) }),
              n.push(Ih(1, a)));
          }
        }
        (h(this, Mn, t), h(this, Dn, n));
      }
      get kzg() {
        return l(this, jr);
      }
      set kzg(e) {
        h(this, jr, e);
      }
      get hash() {
        return this.signature == null
          ? null
          : ue(L(this, Xi, e0).call(this, !0, !1));
      }
      get unsignedHash() {
        return ue(this.unsignedSerialized);
      }
      get from() {
        return this.signature == null
          ? null
          : al(this.unsignedHash, this.signature);
      }
      get fromPublicKey() {
        return this.signature == null
          ? null
          : ft.recoverPublicKey(this.unsignedHash, this.signature);
      }
      isSigned() {
        return this.signature != null;
      }
      get serialized() {
        return L(this, Xi, e0).call(this, !0, !0);
      }
      get unsignedSerialized() {
        return L(this, Xi, e0).call(this, !1, !1);
      }
      inferType() {
        let e = this.inferTypes();
        return e.indexOf(2) >= 0 ? 2 : e.pop();
      }
      inferTypes() {
        let e = this.gasPrice != null,
          t = this.maxFeePerGas != null || this.maxPriorityFeePerGas != null,
          n = this.accessList != null,
          s = l(this, Ls) != null || l(this, Dn);
        (this.maxFeePerGas != null &&
          this.maxPriorityFeePerGas != null &&
          T(
            this.maxFeePerGas >= this.maxPriorityFeePerGas,
            "priorityFee cannot be more than maxFee",
            "BAD_DATA",
            { value: this },
          ),
          T(
            !t || (this.type !== 0 && this.type !== 1),
            "transaction type cannot have maxFeePerGas or maxPriorityFeePerGas",
            "BAD_DATA",
            { value: this },
          ),
          T(
            this.type !== 0 || !n,
            "legacy transaction cannot have accessList",
            "BAD_DATA",
            { value: this },
          ));
        let i = [];
        return (
          this.type != null
            ? i.push(this.type)
            : t
              ? i.push(2)
              : e
                ? (i.push(1), n || i.push(0))
                : n
                  ? (i.push(1), i.push(2))
                  : ((s && this.to) || (i.push(0), i.push(1), i.push(2)),
                    i.push(3)),
          i.sort(),
          i
        );
      }
      isLegacy() {
        return this.type === 0;
      }
      isBerlin() {
        return this.type === 1;
      }
      isLondon() {
        return this.type === 2;
      }
      isCancun() {
        return this.type === 3;
      }
      clone() {
        return $r.from(this);
      }
      toJSON() {
        let e = (t) => (t == null ? null : t.toString());
        return {
          type: this.type,
          to: this.to,
          data: this.data,
          nonce: this.nonce,
          gasLimit: e(this.gasLimit),
          gasPrice: e(this.gasPrice),
          maxPriorityFeePerGas: e(this.maxPriorityFeePerGas),
          maxFeePerGas: e(this.maxFeePerGas),
          value: e(this.value),
          chainId: e(this.chainId),
          sig: this.signature ? this.signature.toJSON() : null,
          accessList: this.accessList,
        };
      }
      static from(e) {
        if (e == null) return new $r();
        if (typeof e == "string") {
          let n = Q(e);
          if (n[0] >= 127) return $r.from(qb(n));
          switch (n[0]) {
            case 1:
              return $r.from(rg(n));
            case 2:
              return $r.from(eg(n));
            case 3:
              return $r.from(sg(n));
          }
          T(!1, "unsupported transaction type", "UNSUPPORTED_OPERATION", {
            operation: "from",
          });
        }
        let t = new $r();
        return (
          e.type != null && (t.type = e.type),
          e.to != null && (t.to = e.to),
          e.nonce != null && (t.nonce = e.nonce),
          e.gasLimit != null && (t.gasLimit = e.gasLimit),
          e.gasPrice != null && (t.gasPrice = e.gasPrice),
          e.maxPriorityFeePerGas != null &&
            (t.maxPriorityFeePerGas = e.maxPriorityFeePerGas),
          e.maxFeePerGas != null && (t.maxFeePerGas = e.maxFeePerGas),
          e.maxFeePerBlobGas != null &&
            (t.maxFeePerBlobGas = e.maxFeePerBlobGas),
          e.data != null && (t.data = e.data),
          e.value != null && (t.value = e.value),
          e.chainId != null && (t.chainId = e.chainId),
          e.signature != null && (t.signature = ct.from(e.signature)),
          e.accessList != null && (t.accessList = e.accessList),
          e.blobVersionedHashes != null &&
            (t.blobVersionedHashes = e.blobVersionedHashes),
          e.kzg != null && (t.kzg = e.kzg),
          e.blobs != null && (t.blobs = e.blobs),
          e.hash != null &&
            (x(
              t.isSigned(),
              "unsigned transaction cannot define '.hash'",
              "tx",
              e,
            ),
            x(t.hash === e.hash, "hash mismatch", "tx", e)),
          e.from != null &&
            (x(
              t.isSigned(),
              "unsigned transaction cannot define '.from'",
              "tx",
              e,
            ),
            x(
              t.from.toLowerCase() === (e.from || "").toLowerCase(),
              "from mismatch",
              "tx",
              e,
            )),
          t
        );
      }
    };
  ((vr = new WeakMap()),
    (Vi = new WeakMap()),
    (Qi = new WeakMap()),
    (Ki = new WeakMap()),
    (Ji = new WeakMap()),
    (zi = new WeakMap()),
    (Wi = new WeakMap()),
    ($i = new WeakMap()),
    (ji = new WeakMap()),
    (Yi = new WeakMap()),
    (Zi = new WeakMap()),
    (qi = new WeakMap()),
    (Ls = new WeakMap()),
    (Dn = new WeakMap()),
    (jr = new WeakMap()),
    (Mn = new WeakMap()),
    (Xi = new WeakSet()),
    (e0 = function (e, t) {
      T(
        !e || this.signature != null,
        "cannot serialize unsigned transaction; maybe you meant .unsignedSerialized",
        "UNSUPPORTED_OPERATION",
        { operation: ".serialized" },
      );
      let n = e ? this.signature : null;
      switch (this.inferType()) {
        case 0:
          return Xb(this, n);
        case 1:
          return ng(this, n);
        case 2:
          return tg(this, n);
        case 3:
          return ig(this, n, t ? this.blobs : null);
      }
      T(!1, "unsupported transaction type", "UNSUPPORTED_OPERATION", {
        operation: ".serialized",
      });
    }));
  var Yr = $r;
  function ul(r) {
    return (
      typeof r == "string" && (r = Be(r)),
      ue(ae([Be(Qf), Be(String(r.length)), r]))
    );
  }
  var Lh = new Uint8Array(32);
  Lh.fill(0);
  var ag = BigInt(-1),
    Uh = BigInt(0),
    Dh = BigInt(1),
    og = BigInt(
      "0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    );
  function cg(r) {
    let e = Q(r),
      t = e.length % 32;
    return t ? ae([e, Lh.slice(t)]) : D(e);
  }
  var fg = ze(Dh, 32),
    lg = ze(Uh, 32),
    Rh = {
      name: "string",
      version: "string",
      chainId: "uint256",
      verifyingContract: "address",
      salt: "bytes32",
    },
    dl = ["name", "version", "chainId", "verifyingContract", "salt"];
  function Sh(r) {
    return function (e) {
      return (
        x(
          typeof e == "string",
          `invalid domain value for ${JSON.stringify(r)}`,
          `domain.${r}`,
          e,
        ),
        e
      );
    };
  }
  var ug = {
    name: Sh("name"),
    version: Sh("version"),
    chainId: function (r) {
      let e = W(r, "domain.chainId");
      return (
        x(e >= 0, "invalid chain ID", "domain.chainId", r),
        Number.isSafeInteger(e) ? Number(e) : er(e)
      );
    },
    verifyingContract: function (r) {
      try {
        return te(r).toLowerCase();
      } catch {}
      x(
        !1,
        'invalid domain value "verifyingContract"',
        "domain.verifyingContract",
        r,
      );
    },
    salt: function (r) {
      let e = Q(r, "domain.salt");
      return (
        x(e.length === 32, 'invalid domain value "salt"', "domain.salt", r),
        D(e)
      );
    },
  };
  function hl(r) {
    {
      let e = r.match(/^(u?)int(\d+)$/);
      if (e) {
        let t = e[1] === "",
          n = parseInt(e[2]);
        x(
          n % 8 === 0 && n !== 0 && n <= 256 && e[2] === String(n),
          "invalid numeric width",
          "type",
          r,
        );
        let s = Lt(og, t ? n - 1 : n),
          i = t ? (s + Dh) * ag : Uh;
        return function (a) {
          let o = W(a, "value");
          return (
            x(o >= i && o <= s, `value out-of-bounds for ${r}`, "value", o),
            ze(t ? hi(o, 256) : o, 32)
          );
        };
      }
    }
    {
      let e = r.match(/^bytes(\d+)$/);
      if (e) {
        let t = parseInt(e[1]);
        return (
          x(
            t !== 0 && t <= 32 && e[1] === String(t),
            "invalid bytes width",
            "type",
            r,
          ),
          function (n) {
            let s = Q(n);
            return (
              x(s.length === t, `invalid length for ${r}`, "value", n),
              cg(n)
            );
          }
        );
      }
    }
    switch (r) {
      case "address":
        return function (e) {
          return gt(te(e), 32);
        };
      case "bool":
        return function (e) {
          return e ? fg : lg;
        };
      case "bytes":
        return function (e) {
          return ue(e);
        };
      case "string":
        return function (e) {
          return lt(e);
        };
    }
    return null;
  }
  function Oh(r, e) {
    return `${r}(${e.map(({ name: t, type: n }) => n + " " + t).join(",")})`;
  }
  function r0(r) {
    let e = r.match(/^([^\x5b]*)((\x5b\d*\x5d)*)(\x5b(\d*)\x5d)$/);
    return e
      ? {
          base: e[1],
          index: e[2] + e[4],
          array: {
            base: e[1],
            prefix: e[1] + e[2],
            count: e[5] ? parseInt(e[5]) : -1,
          },
        }
      : { base: r };
  }
  var xo,
    Zr,
    ea,
    n0,
    Mh,
    Ft = class Ft {
      constructor(e) {
        v(this, n0);
        g(this, "primaryType");
        v(this, xo);
        v(this, Zr);
        v(this, ea);
        (h(this, Zr, new Map()), h(this, ea, new Map()));
        let t = new Map(),
          n = new Map(),
          s = new Map(),
          i = {};
        (Object.keys(e).forEach((c) => {
          ((i[c] = e[c].map(({ name: f, type: u }) => {
            let { base: d, index: p } = r0(u);
            return (
              d === "int" && !e.int && (d = "int256"),
              d === "uint" && !e.uint && (d = "uint256"),
              { name: f, type: d + (p || "") }
            );
          })),
            t.set(c, new Set()),
            n.set(c, []),
            s.set(c, new Set()));
        }),
          h(this, xo, JSON.stringify(i)));
        for (let c in i) {
          let f = new Set();
          for (let u of i[c]) {
            (x(
              !f.has(u.name),
              `duplicate variable name ${JSON.stringify(u.name)} in ${JSON.stringify(c)}`,
              "types",
              e,
            ),
              f.add(u.name));
            let d = r0(u.type).base;
            (x(
              d !== c,
              `circular type reference to ${JSON.stringify(d)}`,
              "types",
              e,
            ),
              !hl(d) &&
                (x(n.has(d), `unknown type ${JSON.stringify(d)}`, "types", e),
                n.get(d).push(c),
                t.get(c).add(d)));
          }
        }
        let a = Array.from(n.keys()).filter((c) => n.get(c).length === 0);
        (x(a.length !== 0, "missing primary type", "types", e),
          x(
            a.length === 1,
            `ambiguous primary types or unused types: ${a.map((c) => JSON.stringify(c)).join(", ")}`,
            "types",
            e,
          ),
          J(this, { primaryType: a[0] }));
        function o(c, f) {
          (x(
            !f.has(c),
            `circular type reference to ${JSON.stringify(c)}`,
            "types",
            e,
          ),
            f.add(c));
          for (let u of t.get(c))
            if (n.has(u)) {
              o(u, f);
              for (let d of f) s.get(d).add(u);
            }
          f.delete(c);
        }
        o(this.primaryType, new Set());
        for (let [c, f] of s) {
          let u = Array.from(f);
          (u.sort(),
            l(this, Zr).set(
              c,
              Oh(c, i[c]) + u.map((d) => Oh(d, i[d])).join(""),
            ));
        }
      }
      get types() {
        return JSON.parse(l(this, xo));
      }
      getEncoder(e) {
        let t = l(this, ea).get(e);
        return (
          t || ((t = L(this, n0, Mh).call(this, e)), l(this, ea).set(e, t)),
          t
        );
      }
      encodeType(e) {
        let t = l(this, Zr).get(e);
        return (x(t, `unknown type: ${JSON.stringify(e)}`, "name", e), t);
      }
      encodeData(e, t) {
        return this.getEncoder(e)(t);
      }
      hashStruct(e, t) {
        return ue(this.encodeData(e, t));
      }
      encode(e) {
        return this.encodeData(this.primaryType, e);
      }
      hash(e) {
        return this.hashStruct(this.primaryType, e);
      }
      _visit(e, t, n) {
        if (hl(e)) return n(e, t);
        let s = r0(e).array;
        if (s)
          return (
            x(
              s.count === -1 || s.count === t.length,
              `array length mismatch; expected length ${s.count}`,
              "value",
              t,
            ),
            t.map((a) => this._visit(s.prefix, a, n))
          );
        let i = this.types[e];
        if (i)
          return i.reduce(
            (a, { name: o, type: c }) => ((a[o] = this._visit(c, t[o], n)), a),
            {},
          );
        x(!1, `unknown type: ${e}`, "type", e);
      }
      visit(e, t) {
        return this._visit(this.primaryType, e, t);
      }
      static from(e) {
        return new Ft(e);
      }
      static getPrimaryType(e) {
        return Ft.from(e).primaryType;
      }
      static hashStruct(e, t, n) {
        return Ft.from(t).hashStruct(e, n);
      }
      static hashDomain(e) {
        let t = [];
        for (let n in e) {
          if (e[n] == null) continue;
          let s = Rh[n];
          (x(
            s,
            `invalid typed-data domain key: ${JSON.stringify(n)}`,
            "domain",
            e,
          ),
            t.push({ name: n, type: s }));
        }
        return (
          t.sort((n, s) => dl.indexOf(n.name) - dl.indexOf(s.name)),
          Ft.hashStruct("EIP712Domain", { EIP712Domain: t }, e)
        );
      }
      static encode(e, t, n) {
        return ae(["0x1901", Ft.hashDomain(e), Ft.from(t).hash(n)]);
      }
      static hash(e, t, n) {
        return ue(Ft.encode(e, t, n));
      }
      static async resolveNames(e, t, n, s) {
        e = Object.assign({}, e);
        for (let o in e) e[o] == null && delete e[o];
        let i = {};
        e.verifyingContract &&
          !ce(e.verifyingContract, 20) &&
          (i[e.verifyingContract] = "0x");
        let a = Ft.from(t);
        a.visit(
          n,
          (o, c) => (o === "address" && !ce(c, 20) && (i[c] = "0x"), c),
        );
        for (let o in i) i[o] = await s(o);
        return (
          e.verifyingContract &&
            i[e.verifyingContract] &&
            (e.verifyingContract = i[e.verifyingContract]),
          (n = a.visit(n, (o, c) => (o === "address" && i[c] ? i[c] : c))),
          { domain: e, value: n }
        );
      }
      static getPayload(e, t, n) {
        Ft.hashDomain(e);
        let s = {},
          i = [];
        dl.forEach((c) => {
          let f = e[c];
          f != null && ((s[c] = ug[c](f)), i.push({ name: c, type: Rh[c] }));
        });
        let a = Ft.from(t);
        t = a.types;
        let o = Object.assign({}, t);
        return (
          x(
            o.EIP712Domain == null,
            "types must not contain EIP712Domain type",
            "types.EIP712Domain",
            t,
          ),
          (o.EIP712Domain = i),
          a.encode(n),
          {
            types: o,
            domain: s,
            primaryType: a.primaryType,
            message: a.visit(n, (c, f) => {
              if (c.match(/^bytes(\d*)/)) return D(Q(f));
              if (c.match(/^u?int/)) return W(f).toString();
              switch (c) {
                case "address":
                  return f.toLowerCase();
                case "bool":
                  return !!f;
                case "string":
                  return (
                    x(typeof f == "string", "invalid string", "value", f),
                    f
                  );
              }
              x(!1, "unsupported type", "type", c);
            }),
          }
        );
      }
    };
  ((xo = new WeakMap()),
    (Zr = new WeakMap()),
    (ea = new WeakMap()),
    (n0 = new WeakSet()),
    (Mh = function (e) {
      {
        let s = hl(e);
        if (s) return s;
      }
      let t = r0(e).array;
      if (t) {
        let s = t.prefix,
          i = this.getEncoder(s);
        return (a) => {
          x(
            t.count === -1 || t.count === a.length,
            `array length mismatch; expected length ${t.count}`,
            "value",
            a,
          );
          let o = a.map(i);
          return (l(this, Zr).has(s) && (o = o.map(ue)), ue(ae(o)));
        };
      }
      let n = this.types[e];
      if (n) {
        let s = lt(l(this, Zr).get(e));
        return (i) => {
          let a = n.map(({ name: o, type: c }) => {
            let f = this.getEncoder(c)(i[o]);
            return l(this, Zr).has(c) ? ue(f) : f;
          });
          return (a.unshift(s), ae(a));
        };
      }
      x(!1, `unknown type: ${e}`, "type", e);
    }));
  var qr = Ft;
  function ut(r) {
    let e = new Set();
    return (r.forEach((t) => e.add(t)), Object.freeze(e));
  }
  var dg = "external public payable override",
    hg = ut(dg.split(" ")),
    Wh = "constant external internal payable private public pure view override",
    xg = ut(Wh.split(" ")),
    $h = "constructor error event fallback function receive struct",
    jh = ut($h.split(" ")),
    Yh = "calldata memory storage payable indexed",
    pg = ut(Yh.split(" ")),
    bg = "tuple returns",
    gg = [$h, Yh, bg, Wh].join(" "),
    mg = ut(gg.split(" ")),
    yg = {
      "(": "OPEN_PAREN",
      ")": "CLOSE_PAREN",
      "[": "OPEN_BRACKET",
      "]": "CLOSE_BRACKET",
      ",": "COMMA",
      "@": "AT",
    },
    wg = new RegExp("^(\\s*)"),
    Ag = new RegExp("^([0-9]+)"),
    vg = new RegExp("^([a-zA-Z$_][a-zA-Z0-9$_]*)"),
    Zh = new RegExp("^([a-zA-Z$_][a-zA-Z0-9$_]*)$"),
    qh = new RegExp("^(address|bool|bytes([0-9]*)|string|u?int([0-9]*))$"),
    $e,
    ur,
    go,
    xl,
    a0 = class a0 {
      constructor(e) {
        v(this, go);
        v(this, $e);
        v(this, ur);
        (h(this, $e, 0), h(this, ur, e.slice()));
      }
      get offset() {
        return l(this, $e);
      }
      get length() {
        return l(this, ur).length - l(this, $e);
      }
      clone() {
        return new a0(l(this, ur));
      }
      reset() {
        h(this, $e, 0);
      }
      popKeyword(e) {
        let t = this.peek();
        if (t.type !== "KEYWORD" || !e.has(t.text))
          throw new Error(`expected keyword ${t.text}`);
        return this.pop().text;
      }
      popType(e) {
        if (this.peek().type !== e) {
          let t = this.peek();
          throw new Error(
            `expected ${e}; got ${t.type} ${JSON.stringify(t.text)}`,
          );
        }
        return this.pop().text;
      }
      popParen() {
        let e = this.peek();
        if (e.type !== "OPEN_PAREN") throw new Error("bad start");
        let t = L(this, go, xl).call(this, l(this, $e) + 1, e.match + 1);
        return (h(this, $e, e.match + 1), t);
      }
      popParams() {
        let e = this.peek();
        if (e.type !== "OPEN_PAREN") throw new Error("bad start");
        let t = [];
        for (; l(this, $e) < e.match - 1;) {
          let n = this.peek().linkNext;
          (t.push(L(this, go, xl).call(this, l(this, $e) + 1, n)),
            h(this, $e, n));
        }
        return (h(this, $e, e.match + 1), t);
      }
      peek() {
        if (l(this, $e) >= l(this, ur).length) throw new Error("out-of-bounds");
        return l(this, ur)[l(this, $e)];
      }
      peekKeyword(e) {
        let t = this.peekType("KEYWORD");
        return t != null && e.has(t) ? t : null;
      }
      peekType(e) {
        if (this.length === 0) return null;
        let t = this.peek();
        return t.type === e ? t.text : null;
      }
      pop() {
        let e = this.peek();
        return (as(this, $e)._++, e);
      }
      toString() {
        let e = [];
        for (let t = l(this, $e); t < l(this, ur).length; t++) {
          let n = l(this, ur)[t];
          e.push(`${n.type}:${n.text}`);
        }
        return `<TokenString ${e.join(" ")}>`;
      }
    };
  (($e = new WeakMap()),
    (ur = new WeakMap()),
    (go = new WeakSet()),
    (xl = function (e = 0, t = 0) {
      return new a0(
        l(this, ur)
          .slice(e, t)
          .map((n) =>
            Object.freeze(
              Object.assign({}, n, {
                match: n.match - e,
                linkBack: n.linkBack - e,
                linkNext: n.linkNext - e,
              }),
            ),
          ),
      );
    }));
  var dr = a0;
  function Fn(r) {
    let e = [],
      t = (a) => {
        let o = i < r.length ? JSON.stringify(r[i]) : "$EOI";
        throw new Error(`invalid token ${o} at ${i}: ${a}`);
      },
      n = [],
      s = [],
      i = 0;
    for (; i < r.length;) {
      let a = r.substring(i),
        o = a.match(wg);
      o && ((i += o[1].length), (a = r.substring(i)));
      let c = {
        depth: n.length,
        linkBack: -1,
        linkNext: -1,
        match: -1,
        type: "",
        text: "",
        offset: i,
        value: -1,
      };
      e.push(c);
      let f = yg[a[0]] || "";
      if (f) {
        if (((c.type = f), (c.text = a[0]), i++, f === "OPEN_PAREN"))
          (n.push(e.length - 1), s.push(e.length - 1));
        else if (f == "CLOSE_PAREN")
          (n.length === 0 && t("no matching open bracket"),
            (c.match = n.pop()),
            (e[c.match].match = e.length - 1),
            c.depth--,
            (c.linkBack = s.pop()),
            (e[c.linkBack].linkNext = e.length - 1));
        else if (f === "COMMA")
          ((c.linkBack = s.pop()),
            (e[c.linkBack].linkNext = e.length - 1),
            s.push(e.length - 1));
        else if (f === "OPEN_BRACKET") c.type = "BRACKET";
        else if (f === "CLOSE_BRACKET") {
          let u = e.pop().text;
          if (e.length > 0 && e[e.length - 1].type === "NUMBER") {
            let d = e.pop().text;
            ((u = d + u), (e[e.length - 1].value = ee(d)));
          }
          if (e.length === 0 || e[e.length - 1].type !== "BRACKET")
            throw new Error("missing opening bracket");
          e[e.length - 1].text += u;
        }
        continue;
      }
      if (((o = a.match(vg)), o)) {
        if (((c.text = o[1]), (i += c.text.length), mg.has(c.text))) {
          c.type = "KEYWORD";
          continue;
        }
        if (c.text.match(qh)) {
          c.type = "TYPE";
          continue;
        }
        c.type = "ID";
        continue;
      }
      if (((o = a.match(Ag)), o)) {
        ((c.text = o[1]), (c.type = "NUMBER"), (i += c.text.length));
        continue;
      }
      throw new Error(
        `unexpected token ${JSON.stringify(a[0])} at position ${i}`,
      );
    }
    return new dr(e.map((a) => Object.freeze(a)));
  }
  function Fh(r, e) {
    let t = [];
    for (let n in e.keys()) r.has(n) && t.push(n);
    if (t.length > 1) throw new Error(`conflicting types: ${t.join(", ")}`);
  }
  function o0(r, e) {
    if (e.peekKeyword(jh)) {
      let t = e.pop().text;
      if (t !== r) throw new Error(`expected ${r}, got ${t}`);
    }
    return e.popType("ID");
  }
  function en(r, e) {
    let t = new Set();
    for (;;) {
      let n = r.peekType("KEYWORD");
      if (n == null || (e && !e.has(n))) break;
      if ((r.pop(), t.has(n)))
        throw new Error(`duplicate keywords: ${JSON.stringify(n)}`);
      t.add(n);
    }
    return Object.freeze(t);
  }
  function Xh(r) {
    let e = en(r, xg);
    return (
      Fh(e, ut("constant payable nonpayable".split(" "))),
      Fh(e, ut("pure view payable nonpayable".split(" "))),
      e.has("view")
        ? "view"
        : e.has("pure")
          ? "pure"
          : e.has("payable")
            ? "payable"
            : e.has("nonpayable")
              ? "nonpayable"
              : e.has("constant")
                ? "view"
                : "nonpayable"
    );
  }
  function Xr(r, e) {
    return r.popParams().map((t) => _e.from(t, e));
  }
  function ex(r) {
    if (r.peekType("AT")) {
      if ((r.pop(), r.peekType("NUMBER"))) return W(r.pop().text);
      throw new Error("invalid gas");
    }
    return null;
  }
  function Fs(r) {
    if (r.length)
      throw new Error(
        `unexpected tokens at offset ${r.offset}: ${r.toString()}`,
      );
  }
  var Eg = new RegExp(/^(.*)\[([0-9]*)\]$/);
  function Hh(r) {
    let e = r.match(qh);
    if ((x(e, "invalid type", "type", r), r === "uint")) return "uint256";
    if (r === "int") return "int256";
    if (e[2]) {
      let t = parseInt(e[2]);
      x(t !== 0 && t <= 32, "invalid bytes length", "type", r);
    } else if (e[3]) {
      let t = parseInt(e[3]);
      x(t !== 0 && t <= 256 && t % 8 === 0, "invalid numeric width", "type", r);
    }
    return r;
  }
  var Re = {},
    wt = Symbol.for("_ethers_internal"),
    Gh = "_ParamTypeInternal",
    _h = "_ErrorInternal",
    Vh = "_EventInternal",
    Qh = "_ConstructorInternal",
    Kh = "_FallbackInternal",
    Jh = "_FunctionInternal",
    zh = "_StructInternal",
    ta,
    s0,
    Ht = class Ht {
      constructor(e, t, n, s, i, a, o, c) {
        v(this, ta);
        g(this, "name");
        g(this, "type");
        g(this, "baseType");
        g(this, "indexed");
        g(this, "components");
        g(this, "arrayLength");
        g(this, "arrayChildren");
        if (
          (Ze(e, Re, "ParamType"),
          Object.defineProperty(this, wt, { value: Gh }),
          a && (a = Object.freeze(a.slice())),
          s === "array")
        ) {
          if (o == null || c == null) throw new Error("");
        } else if (o != null || c != null) throw new Error("");
        if (s === "tuple") {
          if (a == null) throw new Error("");
        } else if (a != null) throw new Error("");
        J(this, {
          name: t,
          type: n,
          baseType: s,
          indexed: i,
          components: a,
          arrayLength: o,
          arrayChildren: c,
        });
      }
      format(e) {
        if ((e == null && (e = "sighash"), e === "json")) {
          let n = this.name || "";
          if (this.isArray()) {
            let i = JSON.parse(this.arrayChildren.format("json"));
            return (
              (i.name = n),
              (i.type += `[${this.arrayLength < 0 ? "" : String(this.arrayLength)}]`),
              JSON.stringify(i)
            );
          }
          let s = {
            type: this.baseType === "tuple" ? "tuple" : this.type,
            name: n,
          };
          return (
            typeof this.indexed == "boolean" && (s.indexed = this.indexed),
            this.isTuple() &&
              (s.components = this.components.map((i) =>
                JSON.parse(i.format(e)),
              )),
            JSON.stringify(s)
          );
        }
        let t = "";
        return (
          this.isArray()
            ? ((t += this.arrayChildren.format(e)),
              (t += `[${this.arrayLength < 0 ? "" : String(this.arrayLength)}]`))
            : this.isTuple()
              ? (t +=
                  "(" +
                  this.components
                    .map((n) => n.format(e))
                    .join(e === "full" ? ", " : ",") +
                  ")")
              : (t += this.type),
          e !== "sighash" &&
            (this.indexed === !0 && (t += " indexed"),
            e === "full" && this.name && (t += " " + this.name)),
          t
        );
      }
      isArray() {
        return this.baseType === "array";
      }
      isTuple() {
        return this.baseType === "tuple";
      }
      isIndexable() {
        return this.indexed != null;
      }
      walk(e, t) {
        if (this.isArray()) {
          if (!Array.isArray(e)) throw new Error("invalid array value");
          if (this.arrayLength !== -1 && e.length !== this.arrayLength)
            throw new Error("array is wrong length");
          let n = this;
          return e.map((s) => n.arrayChildren.walk(s, t));
        }
        if (this.isTuple()) {
          if (!Array.isArray(e)) throw new Error("invalid tuple value");
          if (e.length !== this.components.length)
            throw new Error("array is wrong length");
          let n = this;
          return e.map((s, i) => n.components[i].walk(s, t));
        }
        return t(this.type, e);
      }
      async walkAsync(e, t) {
        let n = [],
          s = [e];
        return (
          L(this, ta, s0).call(this, n, e, t, (i) => {
            s[0] = i;
          }),
          n.length && (await Promise.all(n)),
          s[0]
        );
      }
      static from(e, t) {
        if (Ht.isParamType(e)) return e;
        if (typeof e == "string")
          try {
            return Ht.from(Fn(e), t);
          } catch {
            x(!1, "invalid param type", "obj", e);
          }
        else if (e instanceof dr) {
          let o = "",
            c = "",
            f = null;
          en(e, ut(["tuple"])).has("tuple") || e.peekType("OPEN_PAREN")
            ? ((c = "tuple"),
              (f = e.popParams().map((w) => Ht.from(w))),
              (o = `tuple(${f.map((w) => w.format()).join(",")})`))
            : ((o = Hh(e.popType("TYPE"))), (c = o));
          let u = null,
            d = null;
          for (; e.length && e.peekType("BRACKET");) {
            let w = e.pop();
            ((u = new Ht(Re, "", o, c, null, f, d, u)),
              (d = w.value),
              (o += w.text),
              (c = "array"),
              (f = null));
          }
          let p = null;
          if (en(e, pg).has("indexed")) {
            if (!t) throw new Error("");
            p = !0;
          }
          let E = e.peekType("ID") ? e.pop().text : "";
          if (e.length) throw new Error("leftover tokens");
          return new Ht(Re, E, o, c, p, f, d, u);
        }
        let n = e.name;
        x(
          !n || (typeof n == "string" && n.match(Zh)),
          "invalid name",
          "obj.name",
          n,
        );
        let s = e.indexed;
        s != null &&
          (x(t, "parameter cannot be indexed", "obj.indexed", e.indexed),
          (s = !!s));
        let i = e.type,
          a = i.match(Eg);
        if (a) {
          let o = parseInt(a[2] || "-1"),
            c = Ht.from({ type: a[1], components: e.components });
          return new Ht(Re, n || "", i, "array", s, null, o, c);
        }
        if (i === "tuple" || i.startsWith("tuple(") || i.startsWith("(")) {
          let o =
            e.components != null ? e.components.map((f) => Ht.from(f)) : null;
          return new Ht(Re, n || "", i, "tuple", s, o, null, null);
        }
        return (
          (i = Hh(e.type)),
          new Ht(Re, n || "", i, i, s, null, null, null)
        );
      }
      static isParamType(e) {
        return e && e[wt] === Gh;
      }
    };
  ((ta = new WeakSet()),
    (s0 = function (e, t, n, s) {
      if (this.isArray()) {
        if (!Array.isArray(t)) throw new Error("invalid array value");
        if (this.arrayLength !== -1 && t.length !== this.arrayLength)
          throw new Error("array is wrong length");
        let a = this.arrayChildren,
          o = t.slice();
        (o.forEach((c, f) => {
          var u;
          L((u = a), ta, s0).call(u, e, c, n, (d) => {
            o[f] = d;
          });
        }),
          s(o));
        return;
      }
      if (this.isTuple()) {
        let a = this.components,
          o;
        if (Array.isArray(t)) o = t.slice();
        else {
          if (t == null || typeof t != "object")
            throw new Error("invalid tuple value");
          o = a.map((c) => {
            if (!c.name)
              throw new Error(
                "cannot use object value with unnamed components",
              );
            if (!(c.name in t))
              throw new Error(`missing value for component ${c.name}`);
            return t[c.name];
          });
        }
        if (o.length !== this.components.length)
          throw new Error("array is wrong length");
        (o.forEach((c, f) => {
          var u;
          L((u = a[f]), ta, s0).call(u, e, c, n, (d) => {
            o[f] = d;
          });
        }),
          s(o));
        return;
      }
      let i = n(this.type, t);
      i.then
        ? e.push(
            (async function () {
              s(await i);
            })(),
          )
        : s(i);
    }));
  var _e = Ht,
    Hs = class r {
      constructor(e, t, n) {
        g(this, "type");
        g(this, "inputs");
        (Ze(e, Re, "Fragment"),
          (n = Object.freeze(n.slice())),
          J(this, { type: t, inputs: n }));
      }
      static from(e) {
        if (typeof e == "string") {
          try {
            r.from(JSON.parse(e));
          } catch {}
          return r.from(Fn(e));
        }
        if (e instanceof dr)
          switch (e.peekKeyword(jh)) {
            case "constructor":
              return Ds.from(e);
            case "error":
              return Gt.from(e);
            case "event":
              return Us.from(e);
            case "fallback":
            case "receive":
              return i0.from(e);
            case "function":
              return Ms.from(e);
            case "struct":
              return po.from(e);
          }
        else if (typeof e == "object") {
          switch (e.type) {
            case "constructor":
              return Ds.from(e);
            case "error":
              return Gt.from(e);
            case "event":
              return Us.from(e);
            case "fallback":
            case "receive":
              return i0.from(e);
            case "function":
              return Ms.from(e);
            case "struct":
              return po.from(e);
          }
          T(!1, `unsupported type: ${e.type}`, "UNSUPPORTED_OPERATION", {
            operation: "Fragment.from",
          });
        }
        x(!1, "unsupported frgament object", "obj", e);
      }
      static isConstructor(e) {
        return Ds.isFragment(e);
      }
      static isError(e) {
        return Gt.isFragment(e);
      }
      static isEvent(e) {
        return Us.isFragment(e);
      }
      static isFunction(e) {
        return Ms.isFragment(e);
      }
      static isStruct(e) {
        return po.isFragment(e);
      }
    },
    ra = class extends Hs {
      constructor(t, n, s, i) {
        super(t, n, i);
        g(this, "name");
        (x(
          typeof s == "string" && s.match(Zh),
          "invalid identifier",
          "name",
          s,
        ),
          (i = Object.freeze(i.slice())),
          J(this, { name: s }));
      }
    };
  function bo(r, e) {
    return (
      "(" + e.map((t) => t.format(r)).join(r === "full" ? ", " : ",") + ")"
    );
  }
  var Gt = class r extends ra {
      constructor(e, t, n) {
        (super(e, "error", t, n),
          Object.defineProperty(this, wt, { value: _h }));
      }
      get selector() {
        return lt(this.format("sighash")).substring(0, 10);
      }
      format(e) {
        if ((e == null && (e = "sighash"), e === "json"))
          return JSON.stringify({
            type: "error",
            name: this.name,
            inputs: this.inputs.map((n) => JSON.parse(n.format(e))),
          });
        let t = [];
        return (
          e !== "sighash" && t.push("error"),
          t.push(this.name + bo(e, this.inputs)),
          t.join(" ")
        );
      }
      static from(e) {
        if (r.isFragment(e)) return e;
        if (typeof e == "string") return r.from(Fn(e));
        if (e instanceof dr) {
          let t = o0("error", e),
            n = Xr(e);
          return (Fs(e), new r(Re, t, n));
        }
        return new r(Re, e.name, e.inputs ? e.inputs.map(_e.from) : []);
      }
      static isFragment(e) {
        return e && e[wt] === _h;
      }
    },
    Us = class r extends ra {
      constructor(t, n, s, i) {
        super(t, "event", n, s);
        g(this, "anonymous");
        (Object.defineProperty(this, wt, { value: Vh }),
          J(this, { anonymous: i }));
      }
      get topicHash() {
        return lt(this.format("sighash"));
      }
      format(t) {
        if ((t == null && (t = "sighash"), t === "json"))
          return JSON.stringify({
            type: "event",
            anonymous: this.anonymous,
            name: this.name,
            inputs: this.inputs.map((s) => JSON.parse(s.format(t))),
          });
        let n = [];
        return (
          t !== "sighash" && n.push("event"),
          n.push(this.name + bo(t, this.inputs)),
          t !== "sighash" && this.anonymous && n.push("anonymous"),
          n.join(" ")
        );
      }
      static getTopicHash(t, n) {
        return (
          (n = (n || []).map((i) => _e.from(i))),
          new r(Re, t, n, !1).topicHash
        );
      }
      static from(t) {
        if (r.isFragment(t)) return t;
        if (typeof t == "string")
          try {
            return r.from(Fn(t));
          } catch {
            x(!1, "invalid event fragment", "obj", t);
          }
        else if (t instanceof dr) {
          let n = o0("event", t),
            s = Xr(t, !0),
            i = !!en(t, ut(["anonymous"])).has("anonymous");
          return (Fs(t), new r(Re, n, s, i));
        }
        return new r(
          Re,
          t.name,
          t.inputs ? t.inputs.map((n) => _e.from(n, !0)) : [],
          !!t.anonymous,
        );
      }
      static isFragment(t) {
        return t && t[wt] === Vh;
      }
    },
    Ds = class r extends Hs {
      constructor(t, n, s, i, a) {
        super(t, n, s);
        g(this, "payable");
        g(this, "gas");
        (Object.defineProperty(this, wt, { value: Qh }),
          J(this, { payable: i, gas: a }));
      }
      format(t) {
        if (
          (T(
            t != null && t !== "sighash",
            "cannot format a constructor for sighash",
            "UNSUPPORTED_OPERATION",
            { operation: "format(sighash)" },
          ),
          t === "json")
        )
          return JSON.stringify({
            type: "constructor",
            stateMutability: this.payable ? "payable" : "undefined",
            payable: this.payable,
            gas: this.gas != null ? this.gas : void 0,
            inputs: this.inputs.map((s) => JSON.parse(s.format(t))),
          });
        let n = [`constructor${bo(t, this.inputs)}`];
        return (
          this.payable && n.push("payable"),
          this.gas != null && n.push(`@${this.gas.toString()}`),
          n.join(" ")
        );
      }
      static from(t) {
        if (r.isFragment(t)) return t;
        if (typeof t == "string")
          try {
            return r.from(Fn(t));
          } catch {
            x(!1, "invalid constuctor fragment", "obj", t);
          }
        else if (t instanceof dr) {
          en(t, ut(["constructor"]));
          let n = Xr(t),
            s = !!en(t, hg).has("payable"),
            i = ex(t);
          return (Fs(t), new r(Re, "constructor", n, s, i));
        }
        return new r(
          Re,
          "constructor",
          t.inputs ? t.inputs.map(_e.from) : [],
          !!t.payable,
          t.gas != null ? t.gas : null,
        );
      }
      static isFragment(t) {
        return t && t[wt] === Qh;
      }
    },
    i0 = class r extends Hs {
      constructor(t, n, s) {
        super(t, "fallback", n);
        g(this, "payable");
        (Object.defineProperty(this, wt, { value: Kh }),
          J(this, { payable: s }));
      }
      format(t) {
        let n = this.inputs.length === 0 ? "receive" : "fallback";
        if (t === "json") {
          let s = this.payable ? "payable" : "nonpayable";
          return JSON.stringify({ type: n, stateMutability: s });
        }
        return `${n}()${this.payable ? " payable" : ""}`;
      }
      static from(t) {
        if (r.isFragment(t)) return t;
        if (typeof t == "string")
          try {
            return r.from(Fn(t));
          } catch {
            x(!1, "invalid fallback fragment", "obj", t);
          }
        else if (t instanceof dr) {
          let n = t.toString(),
            s = t.peekKeyword(ut(["fallback", "receive"]));
          if (
            (x(s, "type must be fallback or receive", "obj", n),
            t.popKeyword(ut(["fallback", "receive"])) === "receive")
          ) {
            let c = Xr(t);
            return (
              x(
                c.length === 0,
                "receive cannot have arguments",
                "obj.inputs",
                c,
              ),
              en(t, ut(["payable"])),
              Fs(t),
              new r(Re, [], !0)
            );
          }
          let a = Xr(t);
          a.length
            ? x(
                a.length === 1 && a[0].type === "bytes",
                "invalid fallback inputs",
                "obj.inputs",
                a.map((c) => c.format("minimal")).join(", "),
              )
            : (a = [_e.from("bytes")]);
          let o = Xh(t);
          if (
            (x(
              o === "nonpayable" || o === "payable",
              "fallback cannot be constants",
              "obj.stateMutability",
              o,
            ),
            en(t, ut(["returns"])).has("returns"))
          ) {
            let c = Xr(t);
            x(
              c.length === 1 && c[0].type === "bytes",
              "invalid fallback outputs",
              "obj.outputs",
              c.map((f) => f.format("minimal")).join(", "),
            );
          }
          return (Fs(t), new r(Re, a, o === "payable"));
        }
        if (t.type === "receive") return new r(Re, [], !0);
        if (t.type === "fallback") {
          let n = [_e.from("bytes")],
            s = t.stateMutability === "payable";
          return new r(Re, n, s);
        }
        x(!1, "invalid fallback description", "obj", t);
      }
      static isFragment(t) {
        return t && t[wt] === Kh;
      }
    },
    Ms = class r extends ra {
      constructor(t, n, s, i, a, o) {
        super(t, "function", n, i);
        g(this, "constant");
        g(this, "outputs");
        g(this, "stateMutability");
        g(this, "payable");
        g(this, "gas");
        (Object.defineProperty(this, wt, { value: Jh }),
          (a = Object.freeze(a.slice())),
          J(this, {
            constant: s === "view" || s === "pure",
            gas: o,
            outputs: a,
            payable: s === "payable",
            stateMutability: s,
          }));
      }
      get selector() {
        return lt(this.format("sighash")).substring(0, 10);
      }
      format(t) {
        if ((t == null && (t = "sighash"), t === "json"))
          return JSON.stringify({
            type: "function",
            name: this.name,
            constant: this.constant,
            stateMutability:
              this.stateMutability !== "nonpayable"
                ? this.stateMutability
                : void 0,
            payable: this.payable,
            gas: this.gas != null ? this.gas : void 0,
            inputs: this.inputs.map((s) => JSON.parse(s.format(t))),
            outputs: this.outputs.map((s) => JSON.parse(s.format(t))),
          });
        let n = [];
        return (
          t !== "sighash" && n.push("function"),
          n.push(this.name + bo(t, this.inputs)),
          t !== "sighash" &&
            (this.stateMutability !== "nonpayable" &&
              n.push(this.stateMutability),
            this.outputs &&
              this.outputs.length &&
              (n.push("returns"), n.push(bo(t, this.outputs))),
            this.gas != null && n.push(`@${this.gas.toString()}`)),
          n.join(" ")
        );
      }
      static getSelector(t, n) {
        return (
          (n = (n || []).map((i) => _e.from(i))),
          new r(Re, t, "view", n, [], null).selector
        );
      }
      static from(t) {
        if (r.isFragment(t)) return t;
        if (typeof t == "string")
          try {
            return r.from(Fn(t));
          } catch {
            x(!1, "invalid function fragment", "obj", t);
          }
        else if (t instanceof dr) {
          let s = o0("function", t),
            i = Xr(t),
            a = Xh(t),
            o = [];
          en(t, ut(["returns"])).has("returns") && (o = Xr(t));
          let c = ex(t);
          return (Fs(t), new r(Re, s, a, i, o, c));
        }
        let n = t.stateMutability;
        return (
          n == null &&
            ((n = "payable"),
            typeof t.constant == "boolean"
              ? ((n = "view"),
                t.constant ||
                  ((n = "payable"),
                  typeof t.payable == "boolean" &&
                    !t.payable &&
                    (n = "nonpayable")))
              : typeof t.payable == "boolean" &&
                !t.payable &&
                (n = "nonpayable")),
          new r(
            Re,
            t.name,
            n,
            t.inputs ? t.inputs.map(_e.from) : [],
            t.outputs ? t.outputs.map(_e.from) : [],
            t.gas != null ? t.gas : null,
          )
        );
      }
      static isFragment(t) {
        return t && t[wt] === Jh;
      }
    },
    po = class r extends ra {
      constructor(e, t, n) {
        (super(e, "struct", t, n),
          Object.defineProperty(this, wt, { value: zh }));
      }
      format() {
        throw new Error("@TODO");
      }
      static from(e) {
        if (typeof e == "string")
          try {
            return r.from(Fn(e));
          } catch {
            x(!1, "invalid struct fragment", "obj", e);
          }
        else if (e instanceof dr) {
          let t = o0("struct", e),
            n = Xr(e);
          return (Fs(e), new r(Re, t, n));
        }
        return new r(Re, e.name, e.inputs ? e.inputs.map(_e.from) : []);
      }
      static isFragment(e) {
        return e && e[wt] === zh;
      }
    };
  var hr = new Map();
  hr.set(0, "GENERIC_PANIC");
  hr.set(1, "ASSERT_FALSE");
  hr.set(17, "OVERFLOW");
  hr.set(18, "DIVIDE_BY_ZERO");
  hr.set(33, "ENUM_RANGE_ERROR");
  hr.set(34, "BAD_STORAGE_DATA");
  hr.set(49, "STACK_UNDERFLOW");
  hr.set(50, "ARRAY_RANGE_ERROR");
  hr.set(65, "OUT_OF_MEMORY");
  hr.set(81, "UNINITIALIZED_FUNCTION_CALL");
  var kg = new RegExp(/^bytes([0-9]*)$/),
    Bg = new RegExp(/^(u?int)([0-9]*)$/),
    pl = null,
    tx = 1024;
  function Cg(r, e, t, n) {
    let s = "missing revert data",
      i = null,
      a = null,
      o = null;
    if (t) {
      s = "execution reverted";
      let f = Q(t);
      if (((t = D(t)), f.length === 0))
        ((s += " (no data present; likely require(false) occurred"),
          (i = "require(false)"));
      else if (f.length % 32 !== 4)
        s += " (could not decode reason; invalid data length)";
      else if (D(f.slice(0, 4)) === "0x08c379a0")
        try {
          ((i = n.decode(["string"], f.slice(4))[0]),
            (o = { signature: "Error(string)", name: "Error", args: [i] }),
            (s += `: ${JSON.stringify(i)}`));
        } catch {
          s += " (could not decode reason; invalid string data)";
        }
      else if (D(f.slice(0, 4)) === "0x4e487b71")
        try {
          let u = Number(n.decode(["uint256"], f.slice(4))[0]);
          ((o = { signature: "Panic(uint256)", name: "Panic", args: [u] }),
            (i = `Panic due to ${hr.get(u) || "UNKNOWN"}(${u})`),
            (s += `: ${i}`));
        } catch {
          s += " (could not decode panic code)";
        }
      else s += " (unknown custom error)";
    }
    let c = { to: e.to ? te(e.to) : null, data: e.data || "0x" };
    return (
      e.from && (c.from = te(e.from)),
      me(s, "CALL_EXCEPTION", {
        action: r,
        data: t,
        reason: i,
        transaction: c,
        invocation: a,
        revert: o,
      })
    );
  }
  var Hn,
    na,
    c0 = class c0 {
      constructor() {
        v(this, Hn);
      }
      getDefaultValue(e) {
        let t = e.map((s) => L(this, Hn, na).call(this, _e.from(s)));
        return new Rs(t, "_").defaultValue();
      }
      encode(e, t) {
        li(t.length, e.length, "types/values length mismatch");
        let n = e.map((a) => L(this, Hn, na).call(this, _e.from(a))),
          s = new Rs(n, "_"),
          i = new As();
        return (s.encode(i, t), i.data);
      }
      decode(e, t, n) {
        let s = e.map((a) => L(this, Hn, na).call(this, _e.from(a)));
        return new Rs(s, "_").decode(new gc(t, n, tx));
      }
      static _setDefaultMaxInflation(e) {
        (x(
          typeof e == "number" && Number.isInteger(e),
          "invalid defaultMaxInflation factor",
          "value",
          e,
        ),
          (tx = e));
      }
      static defaultAbiCoder() {
        return (pl == null && (pl = new c0()), pl);
      }
      static getBuiltinCallException(e, t, n) {
        return Cg(e, t, n, c0.defaultAbiCoder());
      }
    };
  ((Hn = new WeakSet()),
    (na = function (e) {
      if (e.isArray())
        return new Gc(
          L(this, Hn, na).call(this, e.arrayChildren),
          e.arrayLength,
          e.name,
        );
      if (e.isTuple())
        return new Rs(
          e.components.map((n) => L(this, Hn, na).call(this, n)),
          e.name,
        );
      switch (e.baseType) {
        case "address":
          return new Fc(e.name);
        case "bool":
          return new _c(e.name);
        case "string":
          return new zc(e.name);
        case "bytes":
          return new Vc(e.name);
        case "":
          return new Kc(e.name);
      }
      let t = e.type.match(Bg);
      if (t) {
        let n = parseInt(t[2] || "256");
        return (
          x(
            n !== 0 && n <= 256 && n % 8 === 0,
            "invalid " + t[1] + " bit length",
            "param",
            e,
          ),
          new Jc(n / 8, t[1] === "int", e.name)
        );
      }
      if (((t = e.type.match(kg)), t)) {
        let n = parseInt(t[1]);
        return (
          x(n !== 0 && n <= 32, "invalid bytes length", "param", e),
          new Qc(n, e.name)
        );
      }
      x(!1, "invalid type", "type", e.type);
    }));
  var Gn = c0;
  var u0 = class {
      constructor(e, t, n) {
        g(this, "fragment");
        g(this, "name");
        g(this, "signature");
        g(this, "topic");
        g(this, "args");
        let s = e.name,
          i = e.format();
        J(this, { fragment: e, name: s, signature: i, topic: t, args: n });
      }
    },
    d0 = class {
      constructor(e, t, n, s) {
        g(this, "fragment");
        g(this, "name");
        g(this, "args");
        g(this, "signature");
        g(this, "selector");
        g(this, "value");
        let i = e.name,
          a = e.format();
        J(this, {
          fragment: e,
          name: i,
          args: n,
          signature: a,
          selector: t,
          value: s,
        });
      }
    },
    h0 = class {
      constructor(e, t, n) {
        g(this, "fragment");
        g(this, "name");
        g(this, "args");
        g(this, "signature");
        g(this, "selector");
        let s = e.name,
          i = e.format();
        J(this, { fragment: e, name: s, args: n, signature: i, selector: t });
      }
    },
    mo = class {
      constructor(e) {
        g(this, "hash");
        g(this, "_isIndexed");
        J(this, { hash: e, _isIndexed: !0 });
      }
      static isIndexed(e) {
        return !!(e && e._isIndexed);
      }
    },
    rx = {
      0: "generic panic",
      1: "assert(false)",
      17: "arithmetic overflow",
      18: "division or modulo by zero",
      33: "enum overflow",
      34: "invalid encoded storage byte array accessed",
      49: "out-of-bounds array access; popping on an empty array",
      50: "out-of-bounds access of an array or bytesN",
      65: "out of memory",
      81: "uninitialized function",
    },
    nx = {
      "0x08c379a0": {
        signature: "Error(string)",
        name: "Error",
        inputs: ["string"],
        reason: (r) => `reverted with reason string ${JSON.stringify(r)}`,
      },
      "0x4e487b71": {
        signature: "Panic(uint256)",
        name: "Panic",
        inputs: ["uint256"],
        reason: (r) => {
          let e = "unknown panic code";
          return (
            r >= 0 && r <= 255 && rx[r.toString()] && (e = rx[r.toString()]),
            `reverted with panic code 0x${r.toString(16)} (${e})`
          );
        },
      },
    },
    Er,
    kr,
    Br,
    tt,
    Cr,
    f0,
    l0,
    Gs = class Gs {
      constructor(e) {
        v(this, Cr);
        g(this, "fragments");
        g(this, "deploy");
        g(this, "fallback");
        g(this, "receive");
        v(this, Er);
        v(this, kr);
        v(this, Br);
        v(this, tt);
        let t = [];
        (typeof e == "string" ? (t = JSON.parse(e)) : (t = e),
          h(this, Br, new Map()),
          h(this, Er, new Map()),
          h(this, kr, new Map()));
        let n = [];
        for (let a of t)
          try {
            n.push(Hs.from(a));
          } catch (o) {
            console.log(
              `[Warning] Invalid Fragment ${JSON.stringify(a)}:`,
              o.message,
            );
          }
        J(this, { fragments: Object.freeze(n) });
        let s = null,
          i = !1;
        (h(this, tt, this.getAbiCoder()),
          this.fragments.forEach((a, o) => {
            let c;
            switch (a.type) {
              case "constructor":
                if (this.deploy) {
                  console.log("duplicate definition - constructor");
                  return;
                }
                J(this, { deploy: a });
                return;
              case "fallback":
                a.inputs.length === 0
                  ? (i = !0)
                  : (x(
                      !s || a.payable !== s.payable,
                      "conflicting fallback fragments",
                      `fragments[${o}]`,
                      a,
                    ),
                    (s = a),
                    (i = s.payable));
                return;
              case "function":
                c = l(this, Br);
                break;
              case "event":
                c = l(this, kr);
                break;
              case "error":
                c = l(this, Er);
                break;
              default:
                return;
            }
            let f = a.format();
            c.has(f) || c.set(f, a);
          }),
          this.deploy || J(this, { deploy: Ds.from("constructor()") }),
          J(this, { fallback: s, receive: i }));
      }
      format(e) {
        let t = e ? "minimal" : "full";
        return this.fragments.map((s) => s.format(t));
      }
      formatJson() {
        let e = this.fragments.map((t) => t.format("json"));
        return JSON.stringify(e.map((t) => JSON.parse(t)));
      }
      getAbiCoder() {
        return Gn.defaultAbiCoder();
      }
      getFunctionName(e) {
        let t = L(this, Cr, f0).call(this, e, null, !1);
        return (x(t, "no matching function", "key", e), t.name);
      }
      hasFunction(e) {
        return !!L(this, Cr, f0).call(this, e, null, !1);
      }
      getFunction(e, t) {
        return L(this, Cr, f0).call(this, e, t || null, !0);
      }
      forEachFunction(e) {
        let t = Array.from(l(this, Br).keys());
        t.sort((n, s) => n.localeCompare(s));
        for (let n = 0; n < t.length; n++) {
          let s = t[n];
          e(l(this, Br).get(s), n);
        }
      }
      getEventName(e) {
        let t = L(this, Cr, l0).call(this, e, null, !1);
        return (x(t, "no matching event", "key", e), t.name);
      }
      hasEvent(e) {
        return !!L(this, Cr, l0).call(this, e, null, !1);
      }
      getEvent(e, t) {
        return L(this, Cr, l0).call(this, e, t || null, !0);
      }
      forEachEvent(e) {
        let t = Array.from(l(this, kr).keys());
        t.sort((n, s) => n.localeCompare(s));
        for (let n = 0; n < t.length; n++) {
          let s = t[n];
          e(l(this, kr).get(s), n);
        }
      }
      getError(e, t) {
        if (ce(e)) {
          let s = e.toLowerCase();
          if (nx[s]) return Gt.from(nx[s].signature);
          for (let i of l(this, Er).values()) if (s === i.selector) return i;
          return null;
        }
        if (e.indexOf("(") === -1) {
          let s = [];
          for (let [i, a] of l(this, Er)) i.split("(")[0] === e && s.push(a);
          if (s.length === 0)
            return e === "Error"
              ? Gt.from("error Error(string)")
              : e === "Panic"
                ? Gt.from("error Panic(uint256)")
                : null;
          if (s.length > 1) {
            let i = s.map((a) => JSON.stringify(a.format())).join(", ");
            x(!1, `ambiguous error description (i.e. ${i})`, "name", e);
          }
          return s[0];
        }
        if (((e = Gt.from(e).format()), e === "Error(string)"))
          return Gt.from("error Error(string)");
        if (e === "Panic(uint256)") return Gt.from("error Panic(uint256)");
        let n = l(this, Er).get(e);
        return n || null;
      }
      forEachError(e) {
        let t = Array.from(l(this, Er).keys());
        t.sort((n, s) => n.localeCompare(s));
        for (let n = 0; n < t.length; n++) {
          let s = t[n];
          e(l(this, Er).get(s), n);
        }
      }
      _decodeParams(e, t) {
        return l(this, tt).decode(e, t);
      }
      _encodeParams(e, t) {
        return l(this, tt).encode(e, t);
      }
      encodeDeploy(e) {
        return this._encodeParams(this.deploy.inputs, e || []);
      }
      decodeErrorResult(e, t) {
        if (typeof e == "string") {
          let n = this.getError(e);
          (x(n, "unknown error", "fragment", e), (e = n));
        }
        return (
          x(
            be(t, 0, 4) === e.selector,
            `data signature does not match error ${e.name}.`,
            "data",
            t,
          ),
          this._decodeParams(e.inputs, be(t, 4))
        );
      }
      encodeErrorResult(e, t) {
        if (typeof e == "string") {
          let n = this.getError(e);
          (x(n, "unknown error", "fragment", e), (e = n));
        }
        return ae([e.selector, this._encodeParams(e.inputs, t || [])]);
      }
      decodeFunctionData(e, t) {
        if (typeof e == "string") {
          let n = this.getFunction(e);
          (x(n, "unknown function", "fragment", e), (e = n));
        }
        return (
          x(
            be(t, 0, 4) === e.selector,
            `data signature does not match function ${e.name}.`,
            "data",
            t,
          ),
          this._decodeParams(e.inputs, be(t, 4))
        );
      }
      encodeFunctionData(e, t) {
        if (typeof e == "string") {
          let n = this.getFunction(e);
          (x(n, "unknown function", "fragment", e), (e = n));
        }
        return ae([e.selector, this._encodeParams(e.inputs, t || [])]);
      }
      decodeFunctionResult(e, t) {
        if (typeof e == "string") {
          let i = this.getFunction(e);
          (x(i, "unknown function", "fragment", e), (e = i));
        }
        let n = "invalid length for result data",
          s = ke(t);
        if (s.length % 32 === 0)
          try {
            return l(this, tt).decode(e.outputs, s);
          } catch {
            n = "could not decode result data";
          }
        T(!1, n, "BAD_DATA", {
          value: D(s),
          info: { method: e.name, signature: e.format() },
        });
      }
      makeError(e, t) {
        let n = Q(e, "data"),
          s = Gn.getBuiltinCallException("call", t, n);
        if (s.message.startsWith("execution reverted (unknown custom error)")) {
          let o = D(n.slice(0, 4)),
            c = this.getError(o);
          if (c)
            try {
              let f = l(this, tt).decode(c.inputs, n.slice(4));
              ((s.revert = { name: c.name, signature: c.format(), args: f }),
                (s.reason = s.revert.signature),
                (s.message = `execution reverted: ${s.reason}`));
            } catch {
              s.message = "execution reverted (coult not decode custom error)";
            }
        }
        let a = this.parseTransaction(t);
        return (
          a &&
            (s.invocation = {
              method: a.name,
              signature: a.signature,
              args: a.args,
            }),
          s
        );
      }
      encodeFunctionResult(e, t) {
        if (typeof e == "string") {
          let n = this.getFunction(e);
          (x(n, "unknown function", "fragment", e), (e = n));
        }
        return D(l(this, tt).encode(e.outputs, t || []));
      }
      encodeFilterTopics(e, t) {
        if (typeof e == "string") {
          let i = this.getEvent(e);
          (x(i, "unknown event", "eventFragment", e), (e = i));
        }
        T(
          t.length <= e.inputs.length,
          `too many arguments for ${e.format()}`,
          "UNEXPECTED_ARGUMENT",
          { count: t.length, expectedCount: e.inputs.length },
        );
        let n = [];
        e.anonymous || n.push(e.topicHash);
        let s = (i, a) =>
          i.type === "string"
            ? lt(a)
            : i.type === "bytes"
              ? ue(D(a))
              : (i.type === "bool" && typeof a == "boolean"
                  ? (a = a ? "0x01" : "0x00")
                  : i.type.match(/^u?int/)
                    ? (a = ze(a))
                    : i.type.match(/^bytes/)
                      ? (a = sc(a, 32))
                      : i.type === "address" &&
                        l(this, tt).encode(["address"], [a]),
                gt(D(a), 32));
        for (
          t.forEach((i, a) => {
            let o = e.inputs[a];
            if (!o.indexed) {
              x(
                i == null,
                "cannot filter non-indexed parameters; must be null",
                "contract." + o.name,
                i,
              );
              return;
            }
            i == null
              ? n.push(null)
              : o.baseType === "array" || o.baseType === "tuple"
                ? x(
                    !1,
                    "filtering with tuples or arrays not supported",
                    "contract." + o.name,
                    i,
                  )
                : Array.isArray(i)
                  ? n.push(i.map((c) => s(o, c)))
                  : n.push(s(o, i));
          });
          n.length && n[n.length - 1] === null;
        )
          n.pop();
        return n;
      }
      encodeEventLog(e, t) {
        if (typeof e == "string") {
          let a = this.getEvent(e);
          (x(a, "unknown event", "eventFragment", e), (e = a));
        }
        let n = [],
          s = [],
          i = [];
        return (
          e.anonymous || n.push(e.topicHash),
          x(
            t.length === e.inputs.length,
            "event arguments/values mismatch",
            "values",
            t,
          ),
          e.inputs.forEach((a, o) => {
            let c = t[o];
            if (a.indexed)
              if (a.type === "string") n.push(lt(c));
              else if (a.type === "bytes") n.push(ue(c));
              else {
                if (a.baseType === "tuple" || a.baseType === "array")
                  throw new Error("not implemented");
                n.push(l(this, tt).encode([a.type], [c]));
              }
            else (s.push(a), i.push(c));
          }),
          { data: l(this, tt).encode(s, i), topics: n }
        );
      }
      decodeEventLog(e, t, n) {
        if (typeof e == "string") {
          let b = this.getEvent(e);
          (x(b, "unknown event", "eventFragment", e), (e = b));
        }
        if (n != null && !e.anonymous) {
          let b = e.topicHash;
          (x(
            ce(n[0], 32) && n[0].toLowerCase() === b,
            "fragment/topic mismatch",
            "topics[0]",
            n[0],
          ),
            (n = n.slice(1)));
        }
        let s = [],
          i = [],
          a = [];
        e.inputs.forEach((b, E) => {
          b.indexed
            ? b.type === "string" ||
              b.type === "bytes" ||
              b.baseType === "tuple" ||
              b.baseType === "array"
              ? (s.push(_e.from({ type: "bytes32", name: b.name })), a.push(!0))
              : (s.push(b), a.push(!1))
            : (i.push(b), a.push(!1));
        });
        let o = n != null ? l(this, tt).decode(s, ae(n)) : null,
          c = l(this, tt).decode(i, t, !0),
          f = [],
          u = [],
          d = 0,
          p = 0;
        return (
          e.inputs.forEach((b, E) => {
            let w = null;
            if (b.indexed)
              if (o == null) w = new mo(null);
              else if (a[E]) w = new mo(o[p++]);
              else
                try {
                  w = o[p++];
                } catch (N) {
                  w = N;
                }
            else
              try {
                w = c[d++];
              } catch (N) {
                w = N;
              }
            (f.push(w), u.push(b.name || null));
          }),
          Hr.fromItems(f, u)
        );
      }
      parseTransaction(e) {
        let t = Q(e.data, "tx.data"),
          n = W(e.value != null ? e.value : 0, "tx.value"),
          s = this.getFunction(D(t.slice(0, 4)));
        if (!s) return null;
        let i = l(this, tt).decode(s.inputs, t.slice(4));
        return new d0(s, s.selector, i, n);
      }
      parseCallResult(e) {
        throw new Error("@TODO");
      }
      parseLog(e) {
        let t = this.getEvent(e.topics[0]);
        return !t || t.anonymous
          ? null
          : new u0(t, t.topicHash, this.decodeEventLog(t, e.data, e.topics));
      }
      parseError(e) {
        let t = D(e),
          n = this.getError(be(t, 0, 4));
        if (!n) return null;
        let s = l(this, tt).decode(n.inputs, be(t, 4));
        return new h0(n, n.selector, s);
      }
      static from(e) {
        return e instanceof Gs
          ? e
          : typeof e == "string"
            ? new Gs(JSON.parse(e))
            : typeof e.formatJson == "function"
              ? new Gs(e.formatJson())
              : typeof e.format == "function"
                ? new Gs(e.format("json"))
                : new Gs(e);
      }
    };
  ((Er = new WeakMap()),
    (kr = new WeakMap()),
    (Br = new WeakMap()),
    (tt = new WeakMap()),
    (Cr = new WeakSet()),
    (f0 = function (e, t, n) {
      if (ce(e)) {
        let i = e.toLowerCase();
        for (let a of l(this, Br).values()) if (i === a.selector) return a;
        return null;
      }
      if (e.indexOf("(") === -1) {
        let i = [];
        for (let [a, o] of l(this, Br)) a.split("(")[0] === e && i.push(o);
        if (t) {
          let a = t.length > 0 ? t[t.length - 1] : null,
            o = t.length,
            c = !0;
          Ee.isTyped(a) && a.type === "overrides" && ((c = !1), o--);
          for (let f = i.length - 1; f >= 0; f--) {
            let u = i[f].inputs.length;
            u !== o && (!c || u !== o - 1) && i.splice(f, 1);
          }
          for (let f = i.length - 1; f >= 0; f--) {
            let u = i[f].inputs;
            for (let d = 0; d < t.length; d++)
              if (Ee.isTyped(t[d])) {
                if (d >= u.length) {
                  if (t[d].type === "overrides") continue;
                  i.splice(f, 1);
                  break;
                }
                if (t[d].type !== u[d].baseType) {
                  i.splice(f, 1);
                  break;
                }
              }
          }
        }
        if (i.length === 1 && t && t.length !== i[0].inputs.length) {
          let a = t[t.length - 1];
          (a == null || Array.isArray(a) || typeof a != "object") &&
            i.splice(0, 1);
        }
        if (i.length === 0) return null;
        if (i.length > 1 && n) {
          let a = i.map((o) => JSON.stringify(o.format())).join(", ");
          x(!1, `ambiguous function description (i.e. matches ${a})`, "key", e);
        }
        return i[0];
      }
      let s = l(this, Br).get(Ms.from(e).format());
      return s || null;
    }),
    (l0 = function (e, t, n) {
      if (ce(e)) {
        let i = e.toLowerCase();
        for (let a of l(this, kr).values()) if (i === a.topicHash) return a;
        return null;
      }
      if (e.indexOf("(") === -1) {
        let i = [];
        for (let [a, o] of l(this, kr)) a.split("(")[0] === e && i.push(o);
        if (t) {
          for (let a = i.length - 1; a >= 0; a--)
            i[a].inputs.length < t.length && i.splice(a, 1);
          for (let a = i.length - 1; a >= 0; a--) {
            let o = i[a].inputs;
            for (let c = 0; c < t.length; c++)
              if (Ee.isTyped(t[c]) && t[c].type !== o[c].baseType) {
                i.splice(a, 1);
                break;
              }
          }
        }
        if (i.length === 0) return null;
        if (i.length > 1 && n) {
          let a = i.map((o) => JSON.stringify(o.format())).join(", ");
          x(!1, `ambiguous event description (i.e. matches ${a})`, "key", e);
        }
        return i[0];
      }
      let s = l(this, kr).get(Us.from(e).format());
      return s || null;
    }));
  var yo = Gs;
  var sx = BigInt(0);
  function sa(r) {
    return r ?? null;
  }
  function Me(r) {
    return r == null ? null : r.toString();
  }
  var _s = class {
    constructor(e, t, n) {
      g(this, "gasPrice");
      g(this, "maxFeePerGas");
      g(this, "maxPriorityFeePerGas");
      J(this, {
        gasPrice: sa(e),
        maxFeePerGas: sa(t),
        maxPriorityFeePerGas: sa(n),
      });
    }
    toJSON() {
      let { gasPrice: e, maxFeePerGas: t, maxPriorityFeePerGas: n } = this;
      return {
        _type: "FeeData",
        gasPrice: Me(e),
        maxFeePerGas: Me(t),
        maxPriorityFeePerGas: Me(n),
      };
    }
  };
  function xr(r) {
    let e = {};
    (r.to && (e.to = r.to),
      r.from && (e.from = r.from),
      r.data && (e.data = D(r.data)));
    let t =
      "chainId,gasLimit,gasPrice,maxFeePerBlobGas,maxFeePerGas,maxPriorityFeePerGas,value".split(
        /,/,
      );
    for (let s of t)
      !(s in r) || r[s] == null || (e[s] = W(r[s], `request.${s}`));
    let n = "type,nonce".split(/,/);
    for (let s of n)
      !(s in r) || r[s] == null || (e[s] = ee(r[s], `request.${s}`));
    return (
      r.accessList && (e.accessList = Nt(r.accessList)),
      "blockTag" in r && (e.blockTag = r.blockTag),
      "enableCcipRead" in r && (e.enableCcipRead = !!r.enableCcipRead),
      "customData" in r && (e.customData = r.customData),
      "blobVersionedHashes" in r &&
        r.blobVersionedHashes &&
        (e.blobVersionedHashes = r.blobVersionedHashes.slice()),
      "kzg" in r && (e.kzg = r.kzg),
      "blobs" in r &&
        r.blobs &&
        (e.blobs = r.blobs.map((s) => (yr(s) ? D(s) : Object.assign({}, s)))),
      e
    );
  }
  var tn,
    ia = class {
      constructor(e, t) {
        g(this, "provider");
        g(this, "number");
        g(this, "hash");
        g(this, "timestamp");
        g(this, "parentHash");
        g(this, "parentBeaconBlockRoot");
        g(this, "nonce");
        g(this, "difficulty");
        g(this, "gasLimit");
        g(this, "gasUsed");
        g(this, "stateRoot");
        g(this, "receiptsRoot");
        g(this, "blobGasUsed");
        g(this, "excessBlobGas");
        g(this, "miner");
        g(this, "prevRandao");
        g(this, "extraData");
        g(this, "baseFeePerGas");
        v(this, tn);
        (h(
          this,
          tn,
          e.transactions.map((n) => (typeof n != "string" ? new rn(n, t) : n)),
        ),
          J(this, {
            provider: t,
            hash: sa(e.hash),
            number: e.number,
            timestamp: e.timestamp,
            parentHash: e.parentHash,
            parentBeaconBlockRoot: e.parentBeaconBlockRoot,
            nonce: e.nonce,
            difficulty: e.difficulty,
            gasLimit: e.gasLimit,
            gasUsed: e.gasUsed,
            blobGasUsed: e.blobGasUsed,
            excessBlobGas: e.excessBlobGas,
            miner: e.miner,
            prevRandao: sa(e.prevRandao),
            extraData: e.extraData,
            baseFeePerGas: sa(e.baseFeePerGas),
            stateRoot: e.stateRoot,
            receiptsRoot: e.receiptsRoot,
          }));
      }
      get transactions() {
        return l(this, tn).map((e) => (typeof e == "string" ? e : e.hash));
      }
      get prefetchedTransactions() {
        let e = l(this, tn).slice();
        return e.length === 0
          ? []
          : (T(
              typeof e[0] == "object",
              "transactions were not prefetched with block request",
              "UNSUPPORTED_OPERATION",
              { operation: "transactionResponses()" },
            ),
            e);
      }
      toJSON() {
        let {
          baseFeePerGas: e,
          difficulty: t,
          extraData: n,
          gasLimit: s,
          gasUsed: i,
          hash: a,
          miner: o,
          prevRandao: c,
          nonce: f,
          number: u,
          parentHash: d,
          parentBeaconBlockRoot: p,
          stateRoot: b,
          receiptsRoot: E,
          timestamp: w,
          transactions: N,
        } = this;
        return {
          _type: "Block",
          baseFeePerGas: Me(e),
          difficulty: Me(t),
          extraData: n,
          gasLimit: Me(s),
          gasUsed: Me(i),
          blobGasUsed: Me(this.blobGasUsed),
          excessBlobGas: Me(this.excessBlobGas),
          hash: a,
          miner: o,
          prevRandao: c,
          nonce: f,
          number: u,
          parentHash: d,
          timestamp: w,
          parentBeaconBlockRoot: p,
          stateRoot: b,
          receiptsRoot: E,
          transactions: N,
        };
      }
      [Symbol.iterator]() {
        let e = 0,
          t = this.transactions;
        return {
          next: () =>
            e < this.length
              ? { value: t[e++], done: !1 }
              : { value: void 0, done: !0 },
        };
      }
      get length() {
        return l(this, tn).length;
      }
      get date() {
        return this.timestamp == null ? null : new Date(this.timestamp * 1e3);
      }
      async getTransaction(e) {
        let t;
        if (typeof e == "number") t = l(this, tn)[e];
        else {
          let n = e.toLowerCase();
          for (let s of l(this, tn))
            if (typeof s == "string") {
              if (s !== n) continue;
              t = s;
              break;
            } else {
              if (s.hash === n) continue;
              t = s;
              break;
            }
        }
        if (t == null) throw new Error("no such tx");
        return typeof t == "string" ? await this.provider.getTransaction(t) : t;
      }
      getPrefetchedTransaction(e) {
        let t = this.prefetchedTransactions;
        if (typeof e == "number") return t[e];
        e = e.toLowerCase();
        for (let n of t) if (n.hash === e) return n;
        x(!1, "no matching transaction", "indexOrHash", e);
      }
      isMined() {
        return !!this.hash;
      }
      isLondon() {
        return !!this.baseFeePerGas;
      }
      orphanedEvent() {
        if (!this.isMined()) throw new Error("");
        return Pg(this);
      }
    };
  tn = new WeakMap();
  var _t = class {
      constructor(e, t) {
        g(this, "provider");
        g(this, "transactionHash");
        g(this, "blockHash");
        g(this, "blockNumber");
        g(this, "removed");
        g(this, "address");
        g(this, "data");
        g(this, "topics");
        g(this, "index");
        g(this, "transactionIndex");
        this.provider = t;
        let n = Object.freeze(e.topics.slice());
        J(this, {
          transactionHash: e.transactionHash,
          blockHash: e.blockHash,
          blockNumber: e.blockNumber,
          removed: e.removed,
          address: e.address,
          data: e.data,
          topics: n,
          index: e.index,
          transactionIndex: e.transactionIndex,
        });
      }
      toJSON() {
        let {
          address: e,
          blockHash: t,
          blockNumber: n,
          data: s,
          index: i,
          removed: a,
          topics: o,
          transactionHash: c,
          transactionIndex: f,
        } = this;
        return {
          _type: "log",
          address: e,
          blockHash: t,
          blockNumber: n,
          data: s,
          index: i,
          removed: a,
          topics: o,
          transactionHash: c,
          transactionIndex: f,
        };
      }
      async getBlock() {
        let e = await this.provider.getBlock(this.blockHash);
        return (T(!!e, "failed to find transaction", "UNKNOWN_ERROR", {}), e);
      }
      async getTransaction() {
        let e = await this.provider.getTransaction(this.transactionHash);
        return (T(!!e, "failed to find transaction", "UNKNOWN_ERROR", {}), e);
      }
      async getTransactionReceipt() {
        let e = await this.provider.getTransactionReceipt(this.transactionHash);
        return (
          T(!!e, "failed to find transaction receipt", "UNKNOWN_ERROR", {}),
          e
        );
      }
      removedEvent() {
        return Tg(this);
      }
    },
    wo,
    Vn = class {
      constructor(e, t) {
        g(this, "provider");
        g(this, "to");
        g(this, "from");
        g(this, "contractAddress");
        g(this, "hash");
        g(this, "index");
        g(this, "blockHash");
        g(this, "blockNumber");
        g(this, "logsBloom");
        g(this, "gasUsed");
        g(this, "blobGasUsed");
        g(this, "cumulativeGasUsed");
        g(this, "gasPrice");
        g(this, "blobGasPrice");
        g(this, "type");
        g(this, "status");
        g(this, "root");
        v(this, wo);
        h(this, wo, Object.freeze(e.logs.map((s) => new _t(s, t))));
        let n = sx;
        (e.effectiveGasPrice != null
          ? (n = e.effectiveGasPrice)
          : e.gasPrice != null && (n = e.gasPrice),
          J(this, {
            provider: t,
            to: e.to,
            from: e.from,
            contractAddress: e.contractAddress,
            hash: e.hash,
            index: e.index,
            blockHash: e.blockHash,
            blockNumber: e.blockNumber,
            logsBloom: e.logsBloom,
            gasUsed: e.gasUsed,
            cumulativeGasUsed: e.cumulativeGasUsed,
            blobGasUsed: e.blobGasUsed,
            gasPrice: n,
            blobGasPrice: e.blobGasPrice,
            type: e.type,
            status: e.status,
            root: e.root,
          }));
      }
      get logs() {
        return l(this, wo);
      }
      toJSON() {
        let {
          to: e,
          from: t,
          contractAddress: n,
          hash: s,
          index: i,
          blockHash: a,
          blockNumber: o,
          logsBloom: c,
          logs: f,
          status: u,
          root: d,
        } = this;
        return {
          _type: "TransactionReceipt",
          blockHash: a,
          blockNumber: o,
          contractAddress: n,
          cumulativeGasUsed: Me(this.cumulativeGasUsed),
          from: t,
          gasPrice: Me(this.gasPrice),
          blobGasUsed: Me(this.blobGasUsed),
          blobGasPrice: Me(this.blobGasPrice),
          gasUsed: Me(this.gasUsed),
          hash: s,
          index: i,
          logs: f,
          logsBloom: c,
          root: d,
          status: u,
          to: e,
        };
      }
      get length() {
        return this.logs.length;
      }
      [Symbol.iterator]() {
        let e = 0;
        return {
          next: () =>
            e < this.length
              ? { value: this.logs[e++], done: !1 }
              : { value: void 0, done: !0 },
        };
      }
      get fee() {
        return this.gasUsed * this.gasPrice;
      }
      async getBlock() {
        let e = await this.provider.getBlock(this.blockHash);
        if (e == null) throw new Error("TODO");
        return e;
      }
      async getTransaction() {
        let e = await this.provider.getTransaction(this.hash);
        if (e == null) throw new Error("TODO");
        return e;
      }
      async getResult() {
        return await this.provider.getTransactionResult(this.hash);
      }
      async confirmations() {
        return (await this.provider.getBlockNumber()) - this.blockNumber + 1;
      }
      removedEvent() {
        return ax(this);
      }
      reorderedEvent(e) {
        return (
          T(
            !e || e.isMined(),
            "unmined 'other' transction cannot be orphaned",
            "UNSUPPORTED_OPERATION",
            { operation: "reorderedEvent(other)" },
          ),
          ix(this, e)
        );
      }
    };
  wo = new WeakMap();
  var _n,
    bl = class bl {
      constructor(e, t) {
        g(this, "provider");
        g(this, "blockNumber");
        g(this, "blockHash");
        g(this, "index");
        g(this, "hash");
        g(this, "type");
        g(this, "to");
        g(this, "from");
        g(this, "nonce");
        g(this, "gasLimit");
        g(this, "gasPrice");
        g(this, "maxPriorityFeePerGas");
        g(this, "maxFeePerGas");
        g(this, "maxFeePerBlobGas");
        g(this, "data");
        g(this, "value");
        g(this, "chainId");
        g(this, "signature");
        g(this, "accessList");
        g(this, "blobVersionedHashes");
        v(this, _n);
        ((this.provider = t),
          (this.blockNumber = e.blockNumber != null ? e.blockNumber : null),
          (this.blockHash = e.blockHash != null ? e.blockHash : null),
          (this.hash = e.hash),
          (this.index = e.index),
          (this.type = e.type),
          (this.from = e.from),
          (this.to = e.to || null),
          (this.gasLimit = e.gasLimit),
          (this.nonce = e.nonce),
          (this.data = e.data),
          (this.value = e.value),
          (this.gasPrice = e.gasPrice),
          (this.maxPriorityFeePerGas =
            e.maxPriorityFeePerGas != null ? e.maxPriorityFeePerGas : null),
          (this.maxFeePerGas = e.maxFeePerGas != null ? e.maxFeePerGas : null),
          (this.maxFeePerBlobGas =
            e.maxFeePerBlobGas != null ? e.maxFeePerBlobGas : null),
          (this.chainId = e.chainId),
          (this.signature = e.signature),
          (this.accessList = e.accessList != null ? e.accessList : null),
          (this.blobVersionedHashes =
            e.blobVersionedHashes != null ? e.blobVersionedHashes : null),
          h(this, _n, -1));
      }
      toJSON() {
        let {
          blockNumber: e,
          blockHash: t,
          index: n,
          hash: s,
          type: i,
          to: a,
          from: o,
          nonce: c,
          data: f,
          signature: u,
          accessList: d,
          blobVersionedHashes: p,
        } = this;
        return {
          _type: "TransactionResponse",
          accessList: d,
          blockNumber: e,
          blockHash: t,
          blobVersionedHashes: p,
          chainId: Me(this.chainId),
          data: f,
          from: o,
          gasLimit: Me(this.gasLimit),
          gasPrice: Me(this.gasPrice),
          hash: s,
          maxFeePerGas: Me(this.maxFeePerGas),
          maxPriorityFeePerGas: Me(this.maxPriorityFeePerGas),
          maxFeePerBlobGas: Me(this.maxFeePerBlobGas),
          nonce: c,
          signature: u,
          to: a,
          index: n,
          type: i,
          value: Me(this.value),
        };
      }
      async getBlock() {
        let e = this.blockNumber;
        if (e == null) {
          let n = await this.getTransaction();
          n && (e = n.blockNumber);
        }
        if (e == null) return null;
        let t = this.provider.getBlock(e);
        if (t == null) throw new Error("TODO");
        return t;
      }
      async getTransaction() {
        return this.provider.getTransaction(this.hash);
      }
      async confirmations() {
        if (this.blockNumber == null) {
          let { tx: t, blockNumber: n } = await Pe({
            tx: this.getTransaction(),
            blockNumber: this.provider.getBlockNumber(),
          });
          return t == null || t.blockNumber == null ? 0 : n - t.blockNumber + 1;
        }
        return (await this.provider.getBlockNumber()) - this.blockNumber + 1;
      }
      async wait(e, t) {
        let n = e ?? 1,
          s = t ?? 0,
          i = l(this, _n),
          a = -1,
          o = i === -1,
          c = async () => {
            if (o) return null;
            let { blockNumber: p, nonce: b } = await Pe({
              blockNumber: this.provider.getBlockNumber(),
              nonce: this.provider.getTransactionCount(this.from),
            });
            if (b < this.nonce) {
              i = p;
              return;
            }
            if (o) return null;
            let E = await this.getTransaction();
            if (!(E && E.blockNumber != null))
              for (
                a === -1 && ((a = i - 3), a < l(this, _n) && (a = l(this, _n)));
                a <= p;
              ) {
                if (o) return null;
                let w = await this.provider.getBlock(a, !0);
                if (w == null) return;
                for (let N of w) if (N === this.hash) return;
                for (let N = 0; N < w.length; N++) {
                  let R = await w.getTransaction(N);
                  if (R.from === this.from && R.nonce === this.nonce) {
                    if (o) return null;
                    let B = await this.provider.getTransactionReceipt(R.hash);
                    if (B == null || p - B.blockNumber + 1 < n) return;
                    let C = "replaced";
                    (R.data === this.data &&
                    R.to === this.to &&
                    R.value === this.value
                      ? (C = "repriced")
                      : R.data === "0x" &&
                        R.from === R.to &&
                        R.value === sx &&
                        (C = "cancelled"),
                      T(
                        !1,
                        "transaction was replaced",
                        "TRANSACTION_REPLACED",
                        {
                          cancelled: C === "replaced" || C === "cancelled",
                          reason: C,
                          replacement: R.replaceableTransaction(i),
                          hash: R.hash,
                          receipt: B,
                        },
                      ));
                  }
                }
                a++;
              }
          },
          f = (p) => {
            if (p == null || p.status !== 0) return p;
            T(!1, "transaction execution reverted", "CALL_EXCEPTION", {
              action: "sendTransaction",
              data: null,
              reason: null,
              invocation: null,
              revert: null,
              transaction: { to: p.to, from: p.from, data: "" },
              receipt: p,
            });
          },
          u = await this.provider.getTransactionReceipt(this.hash);
        if (n === 0) return f(u);
        if (u) {
          if ((await u.confirmations()) >= n) return f(u);
        } else if ((await c(), n === 0)) return null;
        return await new Promise((p, b) => {
          let E = [],
            w = () => {
              E.forEach((R) => R());
            };
          if (
            (E.push(() => {
              o = !0;
            }),
            s > 0)
          ) {
            let R = setTimeout(() => {
              (w(), b(me("wait for transaction timeout", "TIMEOUT")));
            }, s);
            E.push(() => {
              clearTimeout(R);
            });
          }
          let N = async (R) => {
            if ((await R.confirmations()) >= n) {
              w();
              try {
                p(f(R));
              } catch (B) {
                b(B);
              }
            }
          };
          if (
            (E.push(() => {
              this.provider.off(this.hash, N);
            }),
            this.provider.on(this.hash, N),
            i >= 0)
          ) {
            let R = async () => {
              try {
                await c();
              } catch (B) {
                if (ve(B, "TRANSACTION_REPLACED")) {
                  (w(), b(B));
                  return;
                }
              }
              o || this.provider.once("block", R);
            };
            (E.push(() => {
              this.provider.off("block", R);
            }),
              this.provider.once("block", R));
          }
        });
      }
      isMined() {
        return this.blockHash != null;
      }
      isLegacy() {
        return this.type === 0;
      }
      isBerlin() {
        return this.type === 1;
      }
      isLondon() {
        return this.type === 2;
      }
      isCancun() {
        return this.type === 3;
      }
      removedEvent() {
        return (
          T(
            this.isMined(),
            "unmined transaction canot be orphaned",
            "UNSUPPORTED_OPERATION",
            { operation: "removeEvent()" },
          ),
          ax(this)
        );
      }
      reorderedEvent(e) {
        return (
          T(
            this.isMined(),
            "unmined transaction canot be orphaned",
            "UNSUPPORTED_OPERATION",
            { operation: "removeEvent()" },
          ),
          T(
            !e || e.isMined(),
            "unmined 'other' transaction canot be orphaned",
            "UNSUPPORTED_OPERATION",
            { operation: "removeEvent()" },
          ),
          ix(this, e)
        );
      }
      replaceableTransaction(e) {
        x(Number.isInteger(e) && e >= 0, "invalid startBlock", "startBlock", e);
        let t = new bl(this, this.provider);
        return (h(t, _n, e), t);
      }
    };
  _n = new WeakMap();
  var rn = bl;
  function Pg(r) {
    return { orphan: "drop-block", hash: r.hash, number: r.number };
  }
  function ix(r, e) {
    return { orphan: "reorder-transaction", tx: r, other: e };
  }
  function ax(r) {
    return { orphan: "drop-transaction", tx: r };
  }
  function Tg(r) {
    return {
      orphan: "drop-log",
      log: {
        transactionHash: r.transactionHash,
        blockHash: r.blockHash,
        blockNumber: r.blockNumber,
        address: r.address,
        data: r.data,
        topics: Object.freeze(r.topics.slice()),
        index: r.index,
      },
    };
  }
  var Vs = class extends _t {
      constructor(t, n, s) {
        super(t, t.provider);
        g(this, "interface");
        g(this, "fragment");
        g(this, "args");
        let i = n.decodeEventLog(s, t.data, t.topics);
        J(this, { args: i, fragment: s, interface: n });
      }
      get eventName() {
        return this.fragment.name;
      }
      get eventSignature() {
        return this.fragment.format();
      }
    },
    oa = class extends _t {
      constructor(t, n) {
        super(t, t.provider);
        g(this, "error");
        J(this, { error: n });
      }
    },
    aa,
    x0 = class extends Vn {
      constructor(t, n, s) {
        super(s, n);
        v(this, aa);
        h(this, aa, t);
      }
      get logs() {
        return super.logs.map((t) => {
          let n = t.topics.length ? l(this, aa).getEvent(t.topics[0]) : null;
          if (n)
            try {
              return new Vs(t, l(this, aa), n);
            } catch (s) {
              return new oa(t, s);
            }
          return t;
        });
      }
    };
  aa = new WeakMap();
  var vo,
    Qs = class extends rn {
      constructor(t, n, s) {
        super(s, n);
        v(this, vo);
        h(this, vo, t);
      }
      async wait(t, n) {
        let s = await super.wait(t, n);
        return s == null ? null : new x0(l(this, vo), this.provider, s);
      }
    };
  vo = new WeakMap();
  var ca = class extends gn {
      constructor(t, n, s, i) {
        super(t, n, s);
        g(this, "log");
        J(this, { log: i });
      }
      async getBlock() {
        return await this.log.getBlock();
      }
      async getTransaction() {
        return await this.log.getTransaction();
      }
      async getTransactionReceipt() {
        return await this.log.getTransactionReceipt();
      }
    },
    Ao = class extends ca {
      constructor(e, t, n, s, i) {
        super(e, t, n, new Vs(i, e.interface, s));
        let a = e.interface.decodeEventLog(s, this.log.data, this.log.topics);
        J(this, { args: a, fragment: s });
      }
      get eventName() {
        return this.fragment.name;
      }
      get eventSignature() {
        return this.fragment.format();
      }
    };
  var ox = BigInt(0);
  function lx(r) {
    return r && typeof r.call == "function";
  }
  function ux(r) {
    return r && typeof r.estimateGas == "function";
  }
  function g0(r) {
    return r && typeof r.resolveName == "function";
  }
  function dx(r) {
    return r && typeof r.sendTransaction == "function";
  }
  function hx(r) {
    if (r != null) {
      if (g0(r)) return r;
      if (r.provider) return r.provider;
    }
  }
  var Co,
    gl = class {
      constructor(e, t, n) {
        v(this, Co);
        g(this, "fragment");
        if ((J(this, { fragment: t }), t.inputs.length < n.length))
          throw new Error("too many arguments");
        let s = Js(e.runner, "resolveName"),
          i = g0(s) ? s : null;
        h(
          this,
          Co,
          (async function () {
            let a = await Promise.all(
              t.inputs.map((o, c) =>
                n[c] == null
                  ? null
                  : o.walkAsync(n[c], (u, d) =>
                      u === "address"
                        ? Array.isArray(d)
                          ? Promise.all(d.map((p) => Te(p, i)))
                          : Te(d, i)
                        : d,
                    ),
              ),
            );
            return e.interface.encodeFilterTopics(t, a);
          })(),
        );
      }
      getTopicFilter() {
        return l(this, Co);
      }
    };
  Co = new WeakMap();
  function Js(r, e) {
    return r == null
      ? null
      : typeof r[e] == "function"
        ? r
        : r.provider && typeof r.provider[e] == "function"
          ? r.provider
          : null;
  }
  function Ks(r) {
    return r == null ? null : r.provider || null;
  }
  async function xx(r, e) {
    let t = Ee.dereference(r, "overrides");
    x(typeof t == "object", "invalid overrides parameter", "overrides", r);
    let n = xr(t);
    return (
      x(
        n.to == null || (e || []).indexOf("to") >= 0,
        "cannot override to",
        "overrides.to",
        n.to,
      ),
      x(
        n.data == null || (e || []).indexOf("data") >= 0,
        "cannot override data",
        "overrides.data",
        n.data,
      ),
      n.from && (n.from = n.from),
      n
    );
  }
  async function Ig(r, e, t) {
    let n = Js(r, "resolveName"),
      s = g0(n) ? n : null;
    return await Promise.all(
      e.map((i, a) =>
        i.walkAsync(
          t[a],
          (o, c) => (
            (c = Ee.dereference(c, o)),
            o === "address" ? Te(c, s) : c
          ),
        ),
      ),
    );
  }
  function Rg(r) {
    let e = async function (a) {
        let o = await xx(a, ["data"]);
        ((o.to = await r.getAddress()),
          o.from && (o.from = await Te(o.from, hx(r.runner))));
        let c = r.interface,
          f = W(o.value || ox, "overrides.value") === ox,
          u = (o.data || "0x") === "0x";
        (c.fallback &&
          !c.fallback.payable &&
          c.receive &&
          !u &&
          !f &&
          x(
            !1,
            "cannot send data to receive or send value to non-payable fallback",
            "overrides",
            a,
          ),
          x(
            c.fallback || u,
            "cannot send data to receive-only contract",
            "overrides.data",
            o.data,
          ));
        let d = c.receive || (c.fallback && c.fallback.payable);
        return (
          x(
            d || f,
            "cannot send value to non-payable fallback",
            "overrides.value",
            o.value,
          ),
          x(
            c.fallback || u,
            "cannot send data to receive-only contract",
            "overrides.data",
            o.data,
          ),
          o
        );
      },
      t = async function (a) {
        let o = Js(r.runner, "call");
        T(
          lx(o),
          "contract runner does not support calling",
          "UNSUPPORTED_OPERATION",
          { operation: "call" },
        );
        let c = await e(a);
        try {
          return await o.call(c);
        } catch (f) {
          throw os(f) && f.data ? r.interface.makeError(f.data, c) : f;
        }
      },
      n = async function (a) {
        let o = r.runner;
        T(
          dx(o),
          "contract runner does not support sending transactions",
          "UNSUPPORTED_OPERATION",
          { operation: "sendTransaction" },
        );
        let c = await o.sendTransaction(await e(a)),
          f = Ks(r.runner);
        return new Qs(r.interface, f, c);
      },
      s = async function (a) {
        let o = Js(r.runner, "estimateGas");
        return (
          T(
            ux(o),
            "contract runner does not support gas estimation",
            "UNSUPPORTED_OPERATION",
            { operation: "estimateGas" },
          ),
          await o.estimateGas(await e(a))
        );
      },
      i = async (a) => await n(a);
    return (
      J(i, {
        _contract: r,
        estimateGas: s,
        populateTransaction: e,
        send: n,
        staticCall: t,
      }),
      i
    );
  }
  function Sg(r, e) {
    let t = function (...f) {
        let u = r.interface.getFunction(e, f);
        return (
          T(u, "no matching fragment", "UNSUPPORTED_OPERATION", {
            operation: "fragment",
            info: { key: e, args: f },
          }),
          u
        );
      },
      n = async function (...f) {
        let u = t(...f),
          d = {};
        if (
          (u.inputs.length + 1 === f.length &&
            ((d = await xx(f.pop())),
            d.from && (d.from = await Te(d.from, hx(r.runner)))),
          u.inputs.length !== f.length)
        )
          throw new Error(
            "internal error: fragment inputs doesn't match arguments; should not happen",
          );
        let p = await Ig(r.runner, u.inputs, f);
        return Object.assign(
          {},
          d,
          await Pe({
            to: r.getAddress(),
            data: r.interface.encodeFunctionData(u, p),
          }),
        );
      },
      s = async function (...f) {
        let u = await o(...f);
        return u.length === 1 ? u[0] : u;
      },
      i = async function (...f) {
        let u = r.runner;
        T(
          dx(u),
          "contract runner does not support sending transactions",
          "UNSUPPORTED_OPERATION",
          { operation: "sendTransaction" },
        );
        let d = await u.sendTransaction(await n(...f)),
          p = Ks(r.runner);
        return new Qs(r.interface, p, d);
      },
      a = async function (...f) {
        let u = Js(r.runner, "estimateGas");
        return (
          T(
            ux(u),
            "contract runner does not support gas estimation",
            "UNSUPPORTED_OPERATION",
            { operation: "estimateGas" },
          ),
          await u.estimateGas(await n(...f))
        );
      },
      o = async function (...f) {
        let u = Js(r.runner, "call");
        T(
          lx(u),
          "contract runner does not support calling",
          "UNSUPPORTED_OPERATION",
          { operation: "call" },
        );
        let d = await n(...f),
          p = "0x";
        try {
          p = await u.call(d);
        } catch (E) {
          throw os(E) && E.data ? r.interface.makeError(E.data, d) : E;
        }
        let b = t(...f);
        return r.interface.decodeFunctionResult(b, p);
      },
      c = async (...f) => (t(...f).constant ? await s(...f) : await i(...f));
    return (
      J(c, {
        name: r.interface.getFunctionName(e),
        _contract: r,
        _key: e,
        getFragment: t,
        estimateGas: a,
        populateTransaction: n,
        send: i,
        staticCall: s,
        staticCallResult: o,
      }),
      Object.defineProperty(c, "fragment", {
        configurable: !1,
        enumerable: !0,
        get: () => {
          let f = r.interface.getFunction(e);
          return (
            T(f, "no matching fragment", "UNSUPPORTED_OPERATION", {
              operation: "fragment",
              info: { key: e },
            }),
            f
          );
        },
      }),
      c
    );
  }
  function Og(r, e) {
    let t = function (...s) {
        let i = r.interface.getEvent(e, s);
        return (
          T(i, "no matching fragment", "UNSUPPORTED_OPERATION", {
            operation: "fragment",
            info: { key: e, args: s },
          }),
          i
        );
      },
      n = function (...s) {
        return new gl(r, t(...s), s);
      };
    return (
      J(n, {
        name: r.interface.getEventName(e),
        _contract: r,
        _key: e,
        getFragment: t,
      }),
      Object.defineProperty(n, "fragment", {
        configurable: !1,
        enumerable: !0,
        get: () => {
          let s = r.interface.getEvent(e);
          return (
            T(s, "no matching fragment", "UNSUPPORTED_OPERATION", {
              operation: "fragment",
              info: { key: e },
            }),
            s
          );
        },
      }),
      n
    );
  }
  var b0 = Symbol.for("_ethersInternal_contract"),
    px = new WeakMap();
  function Lg(r, e) {
    px.set(r[b0], e);
  }
  function Pt(r) {
    return px.get(r[b0]);
  }
  function Ug(r) {
    return (
      r &&
      typeof r == "object" &&
      "getTopicFilter" in r &&
      typeof r.getTopicFilter == "function" &&
      r.fragment
    );
  }
  async function wl(r, e) {
    let t,
      n = null;
    if (Array.isArray(e)) {
      let i = function (a) {
        if (ce(a, 32)) return a;
        let o = r.interface.getEvent(a);
        return (x(o, "unknown fragment", "name", a), o.topicHash);
      };
      t = e.map((a) => (a == null ? null : Array.isArray(a) ? a.map(i) : i(a)));
    } else
      e === "*"
        ? (t = [null])
        : typeof e == "string"
          ? ce(e, 32)
            ? (t = [e])
            : ((n = r.interface.getEvent(e)),
              x(n, "unknown fragment", "event", e),
              (t = [n.topicHash]))
          : Ug(e)
            ? (t = await e.getTopicFilter())
            : "fragment" in e
              ? ((n = e.fragment), (t = [n.topicHash]))
              : x(!1, "unknown event name", "event", e);
    t = t.map((i) => {
      if (i == null) return null;
      if (Array.isArray(i)) {
        let a = Array.from(new Set(i.map((o) => o.toLowerCase())).values());
        return a.length === 1 ? a[0] : (a.sort(), a);
      }
      return i.toLowerCase();
    });
    let s = t
      .map((i) => (i == null ? "null" : Array.isArray(i) ? i.join("|") : i))
      .join("&");
    return { fragment: n, tag: s, topics: t };
  }
  async function Eo(r, e) {
    let { subs: t } = Pt(r);
    return t.get((await wl(r, e)).tag) || null;
  }
  async function cx(r, e, t) {
    let n = Ks(r.runner);
    T(
      n,
      "contract runner does not support subscribing",
      "UNSUPPORTED_OPERATION",
      { operation: e },
    );
    let { fragment: s, tag: i, topics: a } = await wl(r, t),
      { addr: o, subs: c } = Pt(r),
      f = c.get(i);
    if (!f) {
      let d = { address: o || r, topics: a },
        p = (N) => {
          let R = s;
          if (R == null)
            try {
              R = r.interface.getEvent(N.topics[0]);
            } catch {}
          if (R) {
            let B = R,
              C = s ? r.interface.decodeEventLog(s, N.data, N.topics) : [];
            yl(r, t, C, (S) => new Ao(r, S, t, B, N));
          } else yl(r, t, [], (B) => new ca(r, B, t, N));
        },
        b = [];
      ((f = {
        tag: i,
        listeners: [],
        start: () => {
          b.length || b.push(n.on(d, p));
        },
        stop: async () => {
          if (b.length == 0) return;
          let N = b;
          ((b = []), await Promise.all(N), n.off(d, p));
        },
      }),
        c.set(i, f));
    }
    return f;
  }
  var ml = Promise.resolve();
  async function Dg(r, e, t, n) {
    await ml;
    let s = await Eo(r, e);
    if (!s) return !1;
    let i = s.listeners.length;
    return (
      (s.listeners = s.listeners.filter(({ listener: a, once: o }) => {
        let c = Array.from(t);
        n && c.push(n(o ? null : a));
        try {
          a.call(r, ...c);
        } catch {}
        return !o;
      })),
      s.listeners.length === 0 && (s.stop(), Pt(r).subs.delete(s.tag)),
      i > 0
    );
  }
  async function yl(r, e, t, n) {
    try {
      await ml;
    } catch {}
    let s = Dg(r, e, t, n);
    return ((ml = s), await s);
  }
  var p0 = ["then"],
    fx;
  fx = b0;
  var ko = class ko {
      constructor(e, t, n, s) {
        g(this, "target");
        g(this, "interface");
        g(this, "runner");
        g(this, "filters");
        g(this, fx);
        g(this, "fallback");
        (x(
          typeof e == "string" || no(e),
          "invalid value for Contract target",
          "target",
          e,
        ),
          n == null && (n = null));
        let i = yo.from(t);
        (J(this, { target: e, runner: n, interface: i }),
          Object.defineProperty(this, b0, { value: {} }));
        let a,
          o = null,
          c = null;
        if (s) {
          let d = Ks(n);
          c = new Qs(this.interface, d, s);
        }
        let f = new Map();
        if (typeof e == "string")
          if (ce(e)) ((o = e), (a = Promise.resolve(e)));
          else {
            let d = Js(n, "resolveName");
            if (!g0(d))
              throw me(
                "contract runner does not support name resolution",
                "UNSUPPORTED_OPERATION",
                { operation: "resolveName" },
              );
            a = d.resolveName(e).then((p) => {
              if (p == null)
                throw me(
                  "an ENS name used for a contract target must be correctly configured",
                  "UNCONFIGURED_NAME",
                  { value: e },
                );
              return ((Pt(this).addr = p), p);
            });
          }
        else
          a = e.getAddress().then((d) => {
            if (d == null) throw new Error("TODO");
            return ((Pt(this).addr = d), d);
          });
        Lg(this, { addrPromise: a, addr: o, deployTx: c, subs: f });
        let u = new Proxy(
          {},
          {
            get: (d, p, b) => {
              if (typeof p == "symbol" || p0.indexOf(p) >= 0)
                return Reflect.get(d, p, b);
              try {
                return this.getEvent(p);
              } catch (E) {
                if (!ve(E, "INVALID_ARGUMENT") || E.argument !== "key") throw E;
              }
            },
            has: (d, p) =>
              p0.indexOf(p) >= 0
                ? Reflect.has(d, p)
                : Reflect.has(d, p) || this.interface.hasEvent(String(p)),
          },
        );
        return (
          J(this, { filters: u }),
          J(this, { fallback: i.receive || i.fallback ? Rg(this) : null }),
          new Proxy(this, {
            get: (d, p, b) => {
              if (typeof p == "symbol" || p in d || p0.indexOf(p) >= 0)
                return Reflect.get(d, p, b);
              try {
                return d.getFunction(p);
              } catch (E) {
                if (!ve(E, "INVALID_ARGUMENT") || E.argument !== "key") throw E;
              }
            },
            has: (d, p) =>
              typeof p == "symbol" || p in d || p0.indexOf(p) >= 0
                ? Reflect.has(d, p)
                : d.interface.hasFunction(p),
          })
        );
      }
      connect(e) {
        return new ko(this.target, this.interface, e);
      }
      attach(e) {
        return new ko(e, this.interface, this.runner);
      }
      async getAddress() {
        return await Pt(this).addrPromise;
      }
      async getDeployedCode() {
        let e = Ks(this.runner);
        T(e, "runner does not support .provider", "UNSUPPORTED_OPERATION", {
          operation: "getDeployedCode",
        });
        let t = await e.getCode(await this.getAddress());
        return t === "0x" ? null : t;
      }
      async waitForDeployment() {
        let e = this.deploymentTransaction();
        if (e) return (await e.wait(), this);
        if ((await this.getDeployedCode()) != null) return this;
        let n = Ks(this.runner);
        return (
          T(
            n != null,
            "contract runner does not support .provider",
            "UNSUPPORTED_OPERATION",
            { operation: "waitForDeployment" },
          ),
          new Promise((s, i) => {
            let a = async () => {
              try {
                if ((await this.getDeployedCode()) != null) return s(this);
                n.once("block", a);
              } catch (o) {
                i(o);
              }
            };
            a();
          })
        );
      }
      deploymentTransaction() {
        return Pt(this).deployTx;
      }
      getFunction(e) {
        return (typeof e != "string" && (e = e.format()), Sg(this, e));
      }
      getEvent(e) {
        return (typeof e != "string" && (e = e.format()), Og(this, e));
      }
      async queryTransaction(e) {
        throw new Error("@TODO");
      }
      async queryFilter(e, t, n) {
        (t == null && (t = 0), n == null && (n = "latest"));
        let { addr: s, addrPromise: i } = Pt(this),
          a = s || (await i),
          { fragment: o, topics: c } = await wl(this, e),
          f = { address: a, topics: c, fromBlock: t, toBlock: n },
          u = Ks(this.runner);
        return (
          T(
            u,
            "contract runner does not have a provider",
            "UNSUPPORTED_OPERATION",
            { operation: "queryFilter" },
          ),
          (await u.getLogs(f)).map((d) => {
            let p = o;
            if (p == null)
              try {
                p = this.interface.getEvent(d.topics[0]);
              } catch {}
            if (p)
              try {
                return new Vs(d, this.interface, p);
              } catch (b) {
                return new oa(d, b);
              }
            return new _t(d, u);
          })
        );
      }
      async on(e, t) {
        let n = await cx(this, "on", e);
        return (n.listeners.push({ listener: t, once: !1 }), n.start(), this);
      }
      async once(e, t) {
        let n = await cx(this, "once", e);
        return (n.listeners.push({ listener: t, once: !0 }), n.start(), this);
      }
      async emit(e, ...t) {
        return await yl(this, e, t, null);
      }
      async listenerCount(e) {
        if (e) {
          let s = await Eo(this, e);
          return s ? s.listeners.length : 0;
        }
        let { subs: t } = Pt(this),
          n = 0;
        for (let { listeners: s } of t.values()) n += s.length;
        return n;
      }
      async listeners(e) {
        if (e) {
          let s = await Eo(this, e);
          return s ? s.listeners.map(({ listener: i }) => i) : [];
        }
        let { subs: t } = Pt(this),
          n = [];
        for (let { listeners: s } of t.values())
          n = n.concat(s.map(({ listener: i }) => i));
        return n;
      }
      async off(e, t) {
        let n = await Eo(this, e);
        if (!n) return this;
        if (t) {
          let s = n.listeners.map(({ listener: i }) => i).indexOf(t);
          s >= 0 && n.listeners.splice(s, 1);
        }
        return (
          (t == null || n.listeners.length === 0) &&
            (n.stop(), Pt(this).subs.delete(n.tag)),
          this
        );
      }
      async removeAllListeners(e) {
        if (e) {
          let t = await Eo(this, e);
          if (!t) return this;
          (t.stop(), Pt(this).subs.delete(t.tag));
        } else {
          let { subs: t } = Pt(this);
          for (let { tag: n, stop: s } of t.values()) (s(), t.delete(n));
        }
        return this;
      }
      async addListener(e, t) {
        return await this.on(e, t);
      }
      async removeListener(e, t) {
        return await this.off(e, t);
      }
      static buildClass(e) {
        class t extends ko {
          constructor(s, i = null) {
            super(s, e, i);
          }
        }
        return t;
      }
      static from(e, t, n) {
        return (n == null && (n = null), new this(e, t, n));
      }
    },
    Bo = ko;
  function Mg() {
    return Bo;
  }
  var Fe = class extends Mg() {};
  function Al(r) {
    return (
      r.match(/^ipfs:\/\/ipfs\//i)
        ? (r = r.substring(12))
        : r.match(/^ipfs:\/\//i)
          ? (r = r.substring(7))
          : x(!1, "unsupported IPFS format", "link", r),
      `https://gateway.ipfs.io/ipfs/${r}`
    );
  }
  var m0 = class {
    constructor(e) {
      g(this, "name");
      J(this, { name: e });
    }
    connect(e) {
      return this;
    }
    supportsCoinType(e) {
      return !1;
    }
    async encodeAddress(e, t) {
      throw new Error("unsupported coin");
    }
    async decodeAddress(e, t) {
      throw new Error("unsupported coin");
    }
  };
  var gx = new RegExp("^(ipfs)://(.*)$", "i"),
    bx = [
      new RegExp("^(https)://(.*)$", "i"),
      new RegExp("^(data):(.*)$", "i"),
      gx,
      new RegExp("^eip155:[0-9]+/(erc[0-9]+):(.*)$", "i"),
    ],
    Qn,
    zs,
    Kn,
    fa,
    y0,
    mx,
    la = class la {
      constructor(e, t, n) {
        v(this, Kn);
        g(this, "provider");
        g(this, "address");
        g(this, "name");
        v(this, Qn);
        v(this, zs);
        (J(this, { provider: e, address: t, name: n }),
          h(this, Qn, null),
          h(
            this,
            zs,
            new Fe(
              t,
              [
                "function supportsInterface(bytes4) view returns (bool)",
                "function resolve(bytes, bytes) view returns (bytes)",
                "function addr(bytes32) view returns (address)",
                "function addr(bytes32, uint) view returns (bytes)",
                "function text(bytes32, string) view returns (string)",
                "function contenthash(bytes32) view returns (bytes)",
              ],
              e,
            ),
          ));
      }
      async supportsWildcard() {
        return (
          l(this, Qn) == null &&
            h(
              this,
              Qn,
              (async () => {
                try {
                  return await l(this, zs).supportsInterface("0x9061b923");
                } catch (e) {
                  if (ve(e, "CALL_EXCEPTION")) return !1;
                  throw (h(this, Qn, null), e);
                }
              })(),
            ),
          await l(this, Qn)
        );
      }
      async getAddress(e) {
        if ((e == null && (e = 60), e === 60))
          try {
            let i = await L(this, Kn, fa).call(this, "addr(bytes32)");
            return i == null || i === Jr ? null : i;
          } catch (i) {
            if (ve(i, "CALL_EXCEPTION")) return null;
            throw i;
          }
        if (e >= 0 && e < 2147483648) {
          let i = e + 2147483648,
            a = await L(this, Kn, fa).call(this, "addr(bytes32,uint)", [i]);
          if (ce(a, 20)) return te(a);
        }
        let t = null;
        for (let i of this.provider.plugins)
          if (i instanceof m0 && i.supportsCoinType(e)) {
            t = i;
            break;
          }
        if (t == null) return null;
        let n = await L(this, Kn, fa).call(this, "addr(bytes32,uint)", [e]);
        if (n == null || n === "0x") return null;
        let s = await t.decodeAddress(e, n);
        if (s != null) return s;
        T(!1, "invalid coin data", "UNSUPPORTED_OPERATION", {
          operation: `getAddress(${e})`,
          info: { coinType: e, data: n },
        });
      }
      async getText(e) {
        let t = await L(this, Kn, fa).call(this, "text(bytes32,string)", [e]);
        return t == null || t === "0x" ? null : t;
      }
      async getContentHash() {
        let e = await L(this, Kn, fa).call(this, "contenthash(bytes32)");
        if (e == null || e === "0x") return null;
        let t = e.match(
          /^0x(e3010170|e5010172)(([0-9a-f][0-9a-f])([0-9a-f][0-9a-f])([0-9a-f]*))$/,
        );
        if (t) {
          let s = t[1] === "e3010170" ? "ipfs" : "ipns",
            i = parseInt(t[4], 16);
          if (t[5].length === i * 2) return `${s}://${pi("0x" + t[2])}`;
        }
        let n = e.match(/^0xe40101fa011b20([0-9a-f]*)$/);
        if (n && n[1].length === 64) return `bzz://${n[1]}`;
        T(
          !1,
          "invalid or unsupported content hash data",
          "UNSUPPORTED_OPERATION",
          { operation: "getContentHash()", info: { data: e } },
        );
      }
      async getAvatar() {
        return (await this._getAvatar()).url;
      }
      async _getAvatar() {
        let e = [{ type: "name", value: this.name }];
        try {
          let t = await this.getText("avatar");
          if (t == null)
            return (
              e.push({ type: "!avatar", value: "" }),
              { url: null, linkage: e }
            );
          e.push({ type: "avatar", value: t });
          for (let n = 0; n < bx.length; n++) {
            let s = t.match(bx[n]);
            if (s == null) continue;
            let i = s[1].toLowerCase();
            switch (i) {
              case "https":
              case "data":
                return (
                  e.push({ type: "url", value: t }),
                  { linkage: e, url: t }
                );
              case "ipfs": {
                let a = Al(t);
                return (
                  e.push({ type: "ipfs", value: t }),
                  e.push({ type: "url", value: a }),
                  { linkage: e, url: a }
                );
              }
              case "erc721":
              case "erc1155": {
                let a = i === "erc721" ? "tokenURI(uint256)" : "uri(uint256)";
                e.push({ type: i, value: t });
                let o = await this.getAddress();
                if (o == null)
                  return (
                    e.push({ type: "!owner", value: "" }),
                    { url: null, linkage: e }
                  );
                let c = (s[2] || "").split("/");
                if (c.length !== 2)
                  return (
                    e.push({ type: `!${i}caip`, value: s[2] || "" }),
                    { url: null, linkage: e }
                  );
                let f = c[1],
                  u = new Fe(
                    c[0],
                    [
                      "function tokenURI(uint) view returns (string)",
                      "function ownerOf(uint) view returns (address)",
                      "function uri(uint) view returns (string)",
                      "function balanceOf(address, uint256) view returns (uint)",
                    ],
                    this.provider,
                  );
                if (i === "erc721") {
                  let w = await u.ownerOf(f);
                  if (o !== w)
                    return (
                      e.push({ type: "!owner", value: w }),
                      { url: null, linkage: e }
                    );
                  e.push({ type: "owner", value: w });
                } else if (i === "erc1155") {
                  let w = await u.balanceOf(o, f);
                  if (!w)
                    return (
                      e.push({ type: "!balance", value: "0" }),
                      { url: null, linkage: e }
                    );
                  e.push({ type: "balance", value: w.toString() });
                }
                let d = await u[a](f);
                if (d == null || d === "0x")
                  return (
                    e.push({ type: "!metadata-url", value: "" }),
                    { url: null, linkage: e }
                  );
                (e.push({ type: "metadata-url-base", value: d }),
                  i === "erc1155" &&
                    ((d = d.replace("{id}", ze(f, 32).substring(2))),
                    e.push({ type: "metadata-url-expanded", value: d })),
                  d.match(/^ipfs:/i) && (d = Al(d)),
                  e.push({ type: "metadata-url", value: d }));
                let p = {},
                  b = await new mt(d).send();
                b.assertOk();
                try {
                  p = b.bodyJson;
                } catch {
                  try {
                    e.push({ type: "!metadata", value: b.bodyText });
                  } catch {
                    let R = b.body;
                    return (
                      R && e.push({ type: "!metadata", value: D(R) }),
                      { url: null, linkage: e }
                    );
                  }
                  return { url: null, linkage: e };
                }
                if (!p)
                  return (
                    e.push({ type: "!metadata", value: "" }),
                    { url: null, linkage: e }
                  );
                e.push({ type: "metadata", value: JSON.stringify(p) });
                let E = p.image;
                if (typeof E != "string")
                  return (
                    e.push({ type: "!imageUrl", value: "" }),
                    { url: null, linkage: e }
                  );
                if (!E.match(/^(https:\/\/|data:)/i)) {
                  if (E.match(gx) == null)
                    return (
                      e.push({ type: "!imageUrl-ipfs", value: E }),
                      { url: null, linkage: e }
                    );
                  (e.push({ type: "imageUrl-ipfs", value: E }), (E = Al(E)));
                }
                return (
                  e.push({ type: "url", value: E }),
                  { linkage: e, url: E }
                );
              }
            }
          }
        } catch {}
        return { linkage: e, url: null };
      }
      static async getEnsAddress(e) {
        let t = await e.getNetwork(),
          n = t.getPlugin("org.ethers.plugins.network.Ens");
        return (
          T(n, "network does not support ENS", "UNSUPPORTED_OPERATION", {
            operation: "getEnsAddress",
            info: { network: t },
          }),
          n.address
        );
      }
      static async fromName(e, t) {
        var s;
        let n = t;
        for (;;) {
          if (n === "" || n === "." || (t !== "eth" && n === "eth"))
            return null;
          let i = await L((s = la), y0, mx).call(s, e, n);
          if (i != null) {
            let a = new la(e, i, t);
            return n !== t && !(await a.supportsWildcard()) ? null : a;
          }
          n = n.split(".").slice(1).join(".");
        }
      }
    };
  ((Qn = new WeakMap()),
    (zs = new WeakMap()),
    (Kn = new WeakSet()),
    (fa = async function (e, t) {
      t = (t || []).slice();
      let n = l(this, zs).interface;
      t.unshift(_i(this.name));
      let s = null;
      ((await this.supportsWildcard()) &&
        ((s = n.getFunction(e)),
        T(s, "missing fragment", "UNKNOWN_ERROR", { info: { funcName: e } }),
        (t = [sl(this.name, 255), n.encodeFunctionData(s, t)]),
        (e = "resolve(bytes,bytes)")),
        t.push({ enableCcipRead: !0 }));
      try {
        let i = await l(this, zs)[e](...t);
        return s ? n.decodeFunctionResult(s, i)[0] : i;
      } catch (i) {
        if (!ve(i, "CALL_EXCEPTION")) throw i;
      }
      return null;
    }),
    (y0 = new WeakSet()),
    (mx = async function (e, t) {
      let n = await la.getEnsAddress(e);
      try {
        let i = await new Fe(
          n,
          ["function resolver(bytes32) view returns (address)"],
          e,
        ).resolver(_i(t), { enableCcipRead: !0 });
        return i === Jr ? null : i;
      } catch (s) {
        throw s;
      }
      return null;
    }),
    v(la, y0));
  var ua = la;
  var yx = BigInt(0);
  function de(r, e) {
    return function (t) {
      return t == null ? e : r(t);
    };
  }
  function w0(r, e) {
    return (t) => {
      if (e && t == null) return null;
      if (!Array.isArray(t)) throw new Error("not an array");
      return t.map((n) => r(n));
    };
  }
  function No(r, e) {
    return (t) => {
      let n = {};
      for (let s in r) {
        let i = s;
        if (e && s in e && !(i in t)) {
          for (let a of e[s])
            if (a in t) {
              i = a;
              break;
            }
        }
        try {
          let a = r[s](t[i]);
          a !== void 0 && (n[s] = a);
        } catch (a) {
          let o = a instanceof Error ? a.message : "not-an-error";
          T(!1, `invalid value for value.${s} (${o})`, "BAD_DATA", {
            value: t,
          });
        }
      }
      return n;
    };
  }
  function Fg(r) {
    switch (r) {
      case !0:
      case "true":
        return !0;
      case !1:
      case "false":
        return !1;
    }
    x(!1, `invalid boolean; ${JSON.stringify(r)}`, "value", r);
  }
  function da(r) {
    return (x(ce(r, !0), "invalid data", "value", r), r);
  }
  function je(r) {
    return (x(ce(r, 32), "invalid hash", "value", r), r);
  }
  var Hg = No(
    {
      address: te,
      blockHash: je,
      blockNumber: ee,
      data: da,
      index: ee,
      removed: de(Fg, !1),
      topics: w0(je),
      transactionHash: je,
      transactionIndex: ee,
    },
    { index: ["logIndex"] },
  );
  function wx(r) {
    return Hg(r);
  }
  var Gg = No(
    {
      hash: de(je),
      parentHash: je,
      parentBeaconBlockRoot: de(je, null),
      number: ee,
      timestamp: ee,
      nonce: de(da),
      difficulty: W,
      gasLimit: W,
      gasUsed: W,
      stateRoot: de(je, null),
      receiptsRoot: de(je, null),
      blobGasUsed: de(W, null),
      excessBlobGas: de(W, null),
      miner: de(te),
      prevRandao: de(je, null),
      extraData: da,
      baseFeePerGas: de(W),
    },
    { prevRandao: ["mixHash"] },
  );
  function Ax(r) {
    let e = Gg(r);
    return (
      (e.transactions = r.transactions.map((t) =>
        typeof t == "string" ? t : vl(t),
      )),
      e
    );
  }
  var _g = No(
    {
      transactionIndex: ee,
      blockNumber: ee,
      transactionHash: je,
      address: te,
      topics: w0(je),
      data: da,
      index: ee,
      blockHash: je,
    },
    { index: ["logIndex"] },
  );
  function Vg(r) {
    return _g(r);
  }
  var Qg = No(
    {
      to: de(te, null),
      from: de(te, null),
      contractAddress: de(te, null),
      index: ee,
      root: de(D),
      gasUsed: W,
      blobGasUsed: de(W, null),
      logsBloom: de(da),
      blockHash: je,
      hash: je,
      logs: w0(Vg),
      blockNumber: ee,
      cumulativeGasUsed: W,
      effectiveGasPrice: de(W),
      blobGasPrice: de(W, null),
      status: de(ee),
      type: de(ee, 0),
    },
    {
      effectiveGasPrice: ["gasPrice"],
      hash: ["transactionHash"],
      index: ["transactionIndex"],
    },
  );
  function vx(r) {
    return Qg(r);
  }
  function vl(r) {
    r.to &&
      W(r.to) === yx &&
      (r.to = "0x0000000000000000000000000000000000000000");
    let e = No(
      {
        hash: je,
        index: de(ee, void 0),
        type: (t) => (t === "0x" || t == null ? 0 : ee(t)),
        accessList: de(Nt, null),
        blobVersionedHashes: de(w0(je, !0), null),
        blockHash: de(je, null),
        blockNumber: de(ee, null),
        transactionIndex: de(ee, null),
        from: te,
        gasPrice: de(W),
        maxPriorityFeePerGas: de(W),
        maxFeePerGas: de(W),
        maxFeePerBlobGas: de(W, null),
        gasLimit: W,
        to: de(te, null),
        value: W,
        nonce: ee,
        data: da,
        creates: de(te, null),
        chainId: de(W, null),
      },
      { data: ["input"], gasLimit: ["gas"], index: ["transactionIndex"] },
    )(r);
    if (
      (e.to == null && e.creates == null && (e.creates = Mc(e)),
      (r.type === 1 || r.type === 2) &&
        r.accessList == null &&
        (e.accessList = []),
      r.signature
        ? (e.signature = ct.from(r.signature))
        : (e.signature = ct.from(r)),
      e.chainId == null)
    ) {
      let t = e.signature.legacyChainId;
      t != null && (e.chainId = t);
    }
    return (e.blockHash && W(e.blockHash) === yx && (e.blockHash = null), e);
  }
  var Kg = "0x00000000000C2E074eC69A0dFb2997BA6C7d2e1e",
    ha = class r {
      constructor(e) {
        g(this, "name");
        J(this, { name: e });
      }
      clone() {
        return new r(this.name);
      }
    },
    xa = class r extends ha {
      constructor(t, n) {
        t == null && (t = 0);
        super(`org.ethers.network.plugins.GasCost#${t || 0}`);
        g(this, "effectiveBlock");
        g(this, "txBase");
        g(this, "txCreate");
        g(this, "txDataZero");
        g(this, "txDataNonzero");
        g(this, "txAccessListStorageKey");
        g(this, "txAccessListAddress");
        let s = { effectiveBlock: t };
        function i(a, o) {
          let c = (n || {})[a];
          (c == null && (c = o),
            x(typeof c == "number", `invalud value for ${a}`, "costs", n),
            (s[a] = c));
        }
        (i("txBase", 21e3),
          i("txCreate", 32e3),
          i("txDataZero", 4),
          i("txDataNonzero", 16),
          i("txAccessListStorageKey", 1900),
          i("txAccessListAddress", 2400),
          J(this, s));
      }
      clone() {
        return new r(this.effectiveBlock, this);
      }
    },
    pa = class r extends ha {
      constructor(t, n) {
        super("org.ethers.plugins.network.Ens");
        g(this, "address");
        g(this, "targetNetwork");
        J(this, { address: t || Kg, targetNetwork: n ?? 1 });
      }
      clone() {
        return new r(this.address, this.targetNetwork);
      }
    };
  var To,
    Io,
    Po = class extends ha {
      constructor(t, n) {
        super("org.ethers.plugins.network.FetchUrlFeeDataPlugin");
        v(this, To);
        v(this, Io);
        (h(this, To, t), h(this, Io, n));
      }
      get url() {
        return l(this, To);
      }
      get processFunc() {
        return l(this, Io);
      }
      clone() {
        return this;
      }
    };
  ((To = new WeakMap()), (Io = new WeakMap()));
  var El = new Map(),
    ga,
    ma,
    Jn,
    ba = class ba {
      constructor(e, t) {
        v(this, ga);
        v(this, ma);
        v(this, Jn);
        (h(this, ga, e), h(this, ma, W(t)), h(this, Jn, new Map()));
      }
      toJSON() {
        return { name: this.name, chainId: String(this.chainId) };
      }
      get name() {
        return l(this, ga);
      }
      set name(e) {
        h(this, ga, e);
      }
      get chainId() {
        return l(this, ma);
      }
      set chainId(e) {
        h(this, ma, W(e, "chainId"));
      }
      matches(e) {
        if (e == null) return !1;
        if (typeof e == "string") {
          try {
            return this.chainId === W(e);
          } catch {}
          return this.name === e;
        }
        if (typeof e == "number" || typeof e == "bigint") {
          try {
            return this.chainId === W(e);
          } catch {}
          return !1;
        }
        if (typeof e == "object") {
          if (e.chainId != null) {
            try {
              return this.chainId === W(e.chainId);
            } catch {}
            return !1;
          }
          return e.name != null ? this.name === e.name : !1;
        }
        return !1;
      }
      get plugins() {
        return Array.from(l(this, Jn).values());
      }
      attachPlugin(e) {
        if (l(this, Jn).get(e.name))
          throw new Error(`cannot replace existing plugin: ${e.name} `);
        return (l(this, Jn).set(e.name, e.clone()), this);
      }
      getPlugin(e) {
        return l(this, Jn).get(e) || null;
      }
      getPlugins(e) {
        return this.plugins.filter((t) => t.name.split("#")[0] === e);
      }
      clone() {
        let e = new ba(this.name, this.chainId);
        return (
          this.plugins.forEach((t) => {
            e.attachPlugin(t.clone());
          }),
          e
        );
      }
      computeIntrinsicGas(e) {
        let t =
            this.getPlugin("org.ethers.plugins.network.GasCost") || new xa(),
          n = t.txBase;
        if ((e.to == null && (n += t.txCreate), e.data))
          for (let s = 2; s < e.data.length; s += 2)
            e.data.substring(s, s + 2) === "00"
              ? (n += t.txDataZero)
              : (n += t.txDataNonzero);
        if (e.accessList) {
          let s = Nt(e.accessList);
          for (let i in s)
            n +=
              t.txAccessListAddress +
              t.txAccessListStorageKey * s[i].storageKeys.length;
        }
        return n;
      }
      static from(e) {
        if ((Jg(), e == null)) return ba.from("mainnet");
        if (
          (typeof e == "number" && (e = BigInt(e)),
          typeof e == "string" || typeof e == "bigint")
        ) {
          let t = El.get(e);
          if (t) return t();
          if (typeof e == "bigint") return new ba("unknown", e);
          x(!1, "unknown network", "network", e);
        }
        if (typeof e.clone == "function") return e.clone();
        if (typeof e == "object") {
          x(
            typeof e.name == "string" && typeof e.chainId == "number",
            "invalid network object name or chainId",
            "network",
            e,
          );
          let t = new ba(e.name, e.chainId);
          return (
            (e.ensAddress || e.ensNetwork != null) &&
              t.attachPlugin(new pa(e.ensAddress, e.ensNetwork)),
            t
          );
        }
        x(!1, "invalid network", "network", e);
      }
      static register(e, t) {
        typeof e == "number" && (e = BigInt(e));
        let n = El.get(e);
        (n &&
          x(
            !1,
            `conflicting network for ${JSON.stringify(n.name)}`,
            "nameOrChainId",
            e,
          ),
          El.set(e, t));
      }
    };
  ((ga = new WeakMap()), (ma = new WeakMap()), (Jn = new WeakMap()));
  var Tt = ba;
  function Ex(r, e) {
    let t = String(r);
    if (!t.match(/^[0-9.]+$/)) throw new Error(`invalid gwei value: ${r}`);
    let n = t.split(".");
    if ((n.length === 1 && n.push(""), n.length !== 2))
      throw new Error(`invalid gwei value: ${r}`);
    for (; n[1].length < e;) n[1] += "0";
    if (n[1].length > 9) {
      let s = BigInt(n[1].substring(0, 9));
      (n[1].substring(9).match(/^0+$/) || s++, (n[1] = s.toString()));
    }
    return BigInt(n[0] + n[1]);
  }
  function kx(r) {
    return new Po(r, async (e, t, n) => {
      n.setHeader("User-Agent", "ethers");
      let s;
      try {
        let [i, a] = await Promise.all([n.send(), e()]);
        s = i;
        let o = s.bodyJson.standard;
        return {
          gasPrice: a.gasPrice,
          maxFeePerGas: Ex(o.maxFee, 9),
          maxPriorityFeePerGas: Ex(o.maxPriorityFee, 9),
        };
      } catch (i) {
        T(
          !1,
          `error encountered with polygon gas station (${JSON.stringify(n.url)})`,
          "SERVER_ERROR",
          { request: n, response: s, error: i },
        );
      }
    });
  }
  var Bx = !1;
  function Jg() {
    if (Bx) return;
    Bx = !0;
    function r(e, t, n) {
      let s = function () {
        let i = new Tt(e, t);
        return (
          n.ensNetwork != null && i.attachPlugin(new pa(null, n.ensNetwork)),
          i.attachPlugin(new xa()),
          (n.plugins || []).forEach((a) => {
            i.attachPlugin(a);
          }),
          i
        );
      };
      (Tt.register(e, s),
        Tt.register(t, s),
        n.altNames &&
          n.altNames.forEach((i) => {
            Tt.register(i, s);
          }));
    }
    (r("mainnet", 1, { ensNetwork: 1, altNames: ["homestead"] }),
      r("ropsten", 3, { ensNetwork: 3 }),
      r("rinkeby", 4, { ensNetwork: 4 }),
      r("goerli", 5, { ensNetwork: 5 }),
      r("kovan", 42, { ensNetwork: 42 }),
      r("sepolia", 11155111, { ensNetwork: 11155111 }),
      r("holesky", 17e3, { ensNetwork: 17e3 }),
      r("classic", 61, {}),
      r("classicKotti", 6, {}),
      r("arbitrum", 42161, { ensNetwork: 1 }),
      r("arbitrum-goerli", 421613, {}),
      r("arbitrum-sepolia", 421614, {}),
      r("base", 8453, { ensNetwork: 1 }),
      r("base-goerli", 84531, {}),
      r("base-sepolia", 84532, {}),
      r("bnb", 56, { ensNetwork: 1 }),
      r("bnbt", 97, {}),
      r("linea", 59144, { ensNetwork: 1 }),
      r("linea-goerli", 59140, {}),
      r("linea-sepolia", 59141, {}),
      r("matic", 137, {
        ensNetwork: 1,
        plugins: [kx("https://gasstation.polygon.technology/v2")],
      }),
      r("matic-amoy", 80002, {}),
      r("matic-mumbai", 80001, {
        altNames: ["maticMumbai", "maticmum"],
        plugins: [kx("https://gasstation-testnet.polygon.technology/v2")],
      }),
      r("optimism", 10, { ensNetwork: 1, plugins: [] }),
      r("optimism-goerli", 420, {}),
      r("optimism-sepolia", 11155420, {}),
      r("xdai", 100, { ensNetwork: 1 }));
  }
  function kl(r) {
    return JSON.parse(JSON.stringify(r));
  }
  var nn,
    Vt,
    zn,
    Nr,
    ya,
    A0,
    v0 = class {
      constructor(e) {
        v(this, ya);
        v(this, nn);
        v(this, Vt);
        v(this, zn);
        v(this, Nr);
        (h(this, nn, e), h(this, Vt, null), h(this, zn, 4e3), h(this, Nr, -2));
      }
      get pollingInterval() {
        return l(this, zn);
      }
      set pollingInterval(e) {
        h(this, zn, e);
      }
      start() {
        l(this, Vt) ||
          (h(
            this,
            Vt,
            l(this, nn)._setTimeout(L(this, ya, A0).bind(this), l(this, zn)),
          ),
          L(this, ya, A0).call(this));
      }
      stop() {
        l(this, Vt) &&
          (l(this, nn)._clearTimeout(l(this, Vt)), h(this, Vt, null));
      }
      pause(e) {
        (this.stop(), e && h(this, Nr, -2));
      }
      resume() {
        this.start();
      }
    };
  ((nn = new WeakMap()),
    (Vt = new WeakMap()),
    (zn = new WeakMap()),
    (Nr = new WeakMap()),
    (ya = new WeakSet()),
    (A0 = async function () {
      try {
        let e = await l(this, nn).getBlockNumber();
        if (l(this, Nr) === -2) {
          h(this, Nr, e);
          return;
        }
        if (e !== l(this, Nr)) {
          for (let t = l(this, Nr) + 1; t <= e; t++) {
            if (l(this, Vt) == null) return;
            await l(this, nn).emit("block", t);
          }
          h(this, Nr, e);
        }
      } catch {}
      l(this, Vt) != null &&
        h(
          this,
          Vt,
          l(this, nn)._setTimeout(L(this, ya, A0).bind(this), l(this, zn)),
        );
    }));
  var Ws,
    $s,
    Wn,
    Ro = class {
      constructor(e) {
        v(this, Ws);
        v(this, $s);
        v(this, Wn);
        (h(this, Ws, e),
          h(this, Wn, !1),
          h(this, $s, (t) => {
            this._poll(t, l(this, Ws));
          }));
      }
      async _poll(e, t) {
        throw new Error("sub-classes must override this");
      }
      start() {
        l(this, Wn) ||
          (h(this, Wn, !0),
          l(this, $s).call(this, -2),
          l(this, Ws).on("block", l(this, $s)));
      }
      stop() {
        l(this, Wn) && (h(this, Wn, !1), l(this, Ws).off("block", l(this, $s)));
      }
      pause(e) {
        this.stop();
      }
      resume() {
        this.start();
      }
    };
  ((Ws = new WeakMap()), ($s = new WeakMap()), (Wn = new WeakMap()));
  var wa,
    sn,
    E0 = class extends Ro {
      constructor(t, n) {
        super(t);
        v(this, wa);
        v(this, sn);
        (h(this, wa, n), h(this, sn, -2));
      }
      pause(t) {
        (t && h(this, sn, -2), super.pause(t));
      }
      async _poll(t, n) {
        let s = await n.getBlock(l(this, wa));
        s != null &&
          (l(this, sn) === -2
            ? h(this, sn, s.number)
            : s.number > l(this, sn) &&
              (n.emit(l(this, wa), s.number), h(this, sn, s.number)));
      }
    };
  ((wa = new WeakMap()), (sn = new WeakMap()));
  var So,
    k0 = class extends Ro {
      constructor(t, n) {
        super(t);
        v(this, So);
        h(this, So, kl(n));
      }
      async _poll(t, n) {
        throw new Error("@TODO");
      }
    };
  So = new WeakMap();
  var Aa,
    B0 = class extends Ro {
      constructor(t, n) {
        super(t);
        v(this, Aa);
        h(this, Aa, n);
      }
      async _poll(t, n) {
        let s = await n.getTransactionReceipt(l(this, Aa));
        s && n.emit(l(this, Aa), s);
      }
    };
  Aa = new WeakMap();
  var an,
    va,
    Ea,
    $n,
    Qt,
    C0,
    Cx,
    jn = class {
      constructor(e, t) {
        v(this, C0);
        v(this, an);
        v(this, va);
        v(this, Ea);
        v(this, $n);
        v(this, Qt);
        (h(this, an, e),
          h(this, va, kl(t)),
          h(this, Ea, L(this, C0, Cx).bind(this)),
          h(this, $n, !1),
          h(this, Qt, -2));
      }
      start() {
        l(this, $n) ||
          (h(this, $n, !0),
          l(this, Qt) === -2 &&
            l(this, an)
              .getBlockNumber()
              .then((e) => {
                h(this, Qt, e);
              }),
          l(this, an).on("block", l(this, Ea)));
      }
      stop() {
        l(this, $n) && (h(this, $n, !1), l(this, an).off("block", l(this, Ea)));
      }
      pause(e) {
        (this.stop(), e && h(this, Qt, -2));
      }
      resume() {
        this.start();
      }
    };
  ((an = new WeakMap()),
    (va = new WeakMap()),
    (Ea = new WeakMap()),
    ($n = new WeakMap()),
    (Qt = new WeakMap()),
    (C0 = new WeakSet()),
    (Cx = async function (e) {
      if (l(this, Qt) === -2) return;
      let t = kl(l(this, va));
      ((t.fromBlock = l(this, Qt) + 1), (t.toBlock = e));
      let n = await l(this, an).getLogs(t);
      if (n.length === 0) {
        l(this, Qt) < e - 60 && h(this, Qt, e - 60);
        return;
      }
      for (let s of n)
        (l(this, an).emit(l(this, va), s), h(this, Qt, s.blockNumber));
    }));
  var zg = BigInt(2),
    Wg = 10;
  function N0(r) {
    return r && typeof r.then == "function";
  }
  function P0(r, e) {
    return (
      r +
      ":" +
      JSON.stringify(e, (t, n) => {
        if (n == null) return "null";
        if (typeof n == "bigint") return `bigint:${n.toString()}`;
        if (typeof n == "string") return n.toLowerCase();
        if (typeof n == "object" && !Array.isArray(n)) {
          let s = Object.keys(n);
          return (s.sort(), s.reduce((i, a) => ((i[a] = n[a]), i), {}));
        }
        return n;
      })
    );
  }
  var Na = class {
    constructor(e) {
      g(this, "name");
      J(this, { name: e });
    }
    start() {}
    stop() {}
    pause(e) {}
    resume() {}
  };
  function $g(r) {
    return JSON.parse(JSON.stringify(r));
  }
  function Nl(r) {
    return ((r = Array.from(new Set(r).values())), r.sort(), r);
  }
  async function Bl(r, e) {
    if (r == null) throw new Error("invalid event");
    if ((Array.isArray(r) && (r = { topics: r }), typeof r == "string"))
      switch (r) {
        case "block":
        case "debug":
        case "error":
        case "finalized":
        case "network":
        case "pending":
        case "safe":
          return { type: r, tag: r };
      }
    if (ce(r, 32)) {
      let t = r.toLowerCase();
      return { type: "transaction", tag: P0("tx", { hash: t }), hash: t };
    }
    if (r.orphan) {
      let t = r;
      return { type: "orphan", tag: P0("orphan", t), filter: $g(t) };
    }
    if (r.address || r.topics) {
      let t = r,
        n = {
          topics: (t.topics || []).map((s) =>
            s == null
              ? null
              : Array.isArray(s)
                ? Nl(s.map((i) => i.toLowerCase()))
                : s.toLowerCase(),
          ),
        };
      if (t.address) {
        let s = [],
          i = [],
          a = (o) => {
            ce(o)
              ? s.push(o)
              : i.push(
                  (async () => {
                    s.push(await Te(o, e));
                  })(),
                );
          };
        (Array.isArray(t.address) ? t.address.forEach(a) : a(t.address),
          i.length && (await Promise.all(i)),
          (n.address = Nl(s.map((o) => o.toLowerCase()))));
      }
      return { filter: n, tag: P0("event", n), type: "event" };
    }
    x(!1, "unknown ProviderEvent", "event", r);
  }
  function Cl() {
    return new Date().getTime();
  }
  var jg = { cacheTimeout: 250, pollingInterval: 4e3 },
    rt,
    Yn,
    nt,
    ka,
    Rt,
    js,
    Zn,
    on,
    Do,
    Kt,
    Ba,
    Ca,
    fe,
    It,
    Pl,
    Tl,
    Oo,
    Il,
    Lo,
    T0,
    Uo = class {
      constructor(e, t) {
        v(this, fe);
        v(this, rt);
        v(this, Yn);
        v(this, nt);
        v(this, ka);
        v(this, Rt);
        v(this, js);
        v(this, Zn);
        v(this, on);
        v(this, Do);
        v(this, Kt);
        v(this, Ba);
        v(this, Ca);
        if ((h(this, Ca, Object.assign({}, jg, t || {})), e === "any"))
          (h(this, js, !0), h(this, Rt, null));
        else if (e) {
          let n = Tt.from(e);
          (h(this, js, !1),
            h(this, Rt, Promise.resolve(n)),
            setTimeout(() => {
              this.emit("network", n, null);
            }, 0));
        } else (h(this, js, !1), h(this, Rt, null));
        (h(this, on, -1),
          h(this, Zn, new Map()),
          h(this, rt, new Map()),
          h(this, Yn, new Map()),
          h(this, nt, null),
          h(this, ka, !1),
          h(this, Do, 1),
          h(this, Kt, new Map()),
          h(this, Ba, !1));
      }
      get pollingInterval() {
        return l(this, Ca).pollingInterval;
      }
      get provider() {
        return this;
      }
      get plugins() {
        return Array.from(l(this, Yn).values());
      }
      attachPlugin(e) {
        if (l(this, Yn).get(e.name))
          throw new Error(`cannot replace existing plugin: ${e.name} `);
        return (l(this, Yn).set(e.name, e.connect(this)), this);
      }
      getPlugin(e) {
        return l(this, Yn).get(e) || null;
      }
      get disableCcipRead() {
        return l(this, Ba);
      }
      set disableCcipRead(e) {
        h(this, Ba, !!e);
      }
      async ccipReadFetch(e, t, n) {
        if (this.disableCcipRead || n.length === 0 || e.to == null) return null;
        let s = e.to.toLowerCase(),
          i = t.toLowerCase(),
          a = [];
        for (let o = 0; o < n.length; o++) {
          let c = n[o],
            f = c.replace("{sender}", s).replace("{data}", i),
            u = new mt(f);
          (c.indexOf("{data}") === -1 && (u.body = { data: i, sender: s }),
            this.emit("debug", {
              action: "sendCcipReadFetchRequest",
              request: u,
              index: o,
              urls: n,
            }));
          let d = "unknown error",
            p;
          try {
            p = await u.send();
          } catch (b) {
            (a.push(b.message),
              this.emit("debug", {
                action: "receiveCcipReadFetchError",
                request: u,
                result: { error: b },
              }));
            continue;
          }
          try {
            let b = p.bodyJson;
            if (b.data)
              return (
                this.emit("debug", {
                  action: "receiveCcipReadFetchResult",
                  request: u,
                  result: b,
                }),
                b.data
              );
            (b.message && (d = b.message),
              this.emit("debug", {
                action: "receiveCcipReadFetchError",
                request: u,
                result: b,
              }));
          } catch {}
          (T(
            p.statusCode < 400 || p.statusCode >= 500,
            `response not found during CCIP fetch: ${d}`,
            "OFFCHAIN_FAULT",
            {
              reason: "404_MISSING_RESOURCE",
              transaction: e,
              info: { url: c, errorMessage: d },
            },
          ),
            a.push(d));
        }
        T(
          !1,
          `error encountered during CCIP fetch: ${a.map((o) => JSON.stringify(o)).join(", ")}`,
          "OFFCHAIN_FAULT",
          {
            reason: "500_SERVER_ERROR",
            transaction: e,
            info: { urls: n, errorMessages: a },
          },
        );
      }
      _wrapBlock(e, t) {
        return new ia(Ax(e), this);
      }
      _wrapLog(e, t) {
        return new _t(wx(e), this);
      }
      _wrapTransactionReceipt(e, t) {
        return new Vn(vx(e), this);
      }
      _wrapTransactionResponse(e, t) {
        return new rn(vl(e), this);
      }
      _detectNetwork() {
        T(!1, "sub-classes must implement this", "UNSUPPORTED_OPERATION", {
          operation: "_detectNetwork",
        });
      }
      async _perform(e) {
        T(!1, `unsupported method: ${e.method}`, "UNSUPPORTED_OPERATION", {
          operation: e.method,
          info: e,
        });
      }
      async getBlockNumber() {
        let e = ee(
          await L(this, fe, It).call(this, { method: "getBlockNumber" }),
          "%response",
        );
        return (l(this, on) >= 0 && h(this, on, e), e);
      }
      _getAddress(e) {
        return Te(e, this);
      }
      _getBlockTag(e) {
        if (e == null) return "latest";
        switch (e) {
          case "earliest":
            return "0x0";
          case "finalized":
          case "latest":
          case "pending":
          case "safe":
            return e;
        }
        if (ce(e)) return ce(e, 32) ? e : er(e);
        if (
          (typeof e == "bigint" && (e = ee(e, "blockTag")),
          typeof e == "number")
        )
          return e >= 0
            ? er(e)
            : l(this, on) >= 0
              ? er(l(this, on) + e)
              : this.getBlockNumber().then((t) => er(t + e));
        x(!1, "invalid blockTag", "blockTag", e);
      }
      _getFilter(e) {
        let t = (e.topics || []).map((c) =>
            c == null
              ? null
              : Array.isArray(c)
                ? Nl(c.map((f) => f.toLowerCase()))
                : c.toLowerCase(),
          ),
          n = "blockHash" in e ? e.blockHash : void 0,
          s = (c, f, u) => {
            let d;
            switch (c.length) {
              case 0:
                break;
              case 1:
                d = c[0];
                break;
              default:
                (c.sort(), (d = c));
            }
            if (n && (f != null || u != null))
              throw new Error("invalid filter");
            let p = {};
            return (
              d && (p.address = d),
              t.length && (p.topics = t),
              f && (p.fromBlock = f),
              u && (p.toBlock = u),
              n && (p.blockHash = n),
              p
            );
          },
          i = [];
        if (e.address)
          if (Array.isArray(e.address))
            for (let c of e.address) i.push(this._getAddress(c));
          else i.push(this._getAddress(e.address));
        let a;
        "fromBlock" in e && (a = this._getBlockTag(e.fromBlock));
        let o;
        return (
          "toBlock" in e && (o = this._getBlockTag(e.toBlock)),
          i.filter((c) => typeof c != "string").length ||
          (a != null && typeof a != "string") ||
          (o != null && typeof o != "string")
            ? Promise.all([Promise.all(i), a, o]).then((c) =>
                s(c[0], c[1], c[2]),
              )
            : s(i, a, o)
        );
      }
      _getTransactionRequest(e) {
        let t = xr(e),
          n = [];
        if (
          (["to", "from"].forEach((s) => {
            if (t[s] == null) return;
            let i = Te(t[s], this);
            N0(i)
              ? n.push(
                  (async function () {
                    t[s] = await i;
                  })(),
                )
              : (t[s] = i);
          }),
          t.blockTag != null)
        ) {
          let s = this._getBlockTag(t.blockTag);
          N0(s)
            ? n.push(
                (async function () {
                  t.blockTag = await s;
                })(),
              )
            : (t.blockTag = s);
        }
        return n.length
          ? (async function () {
              return (await Promise.all(n), t);
            })()
          : t;
      }
      async getNetwork() {
        if (l(this, Rt) == null) {
          let s = (async () => {
            try {
              let i = await this._detectNetwork();
              return (this.emit("network", i, null), i);
            } catch (i) {
              throw (l(this, Rt) === s && h(this, Rt, null), i);
            }
          })();
          return (h(this, Rt, s), (await s).clone());
        }
        let e = l(this, Rt),
          [t, n] = await Promise.all([e, this._detectNetwork()]);
        return (
          t.chainId !== n.chainId &&
            (l(this, js)
              ? (this.emit("network", n, t),
                l(this, Rt) === e && h(this, Rt, Promise.resolve(n)))
              : T(
                  !1,
                  `network changed: ${t.chainId} => ${n.chainId} `,
                  "NETWORK_ERROR",
                  { event: "changed" },
                )),
          t.clone()
        );
      }
      async getFeeData() {
        let e = await this.getNetwork(),
          t = async () => {
            let {
                _block: s,
                gasPrice: i,
                priorityFee: a,
              } = await Pe({
                _block: L(this, fe, Il).call(this, "latest", !1),
                gasPrice: (async () => {
                  try {
                    let u = await L(this, fe, It).call(this, {
                      method: "getGasPrice",
                    });
                    return W(u, "%response");
                  } catch {}
                  return null;
                })(),
                priorityFee: (async () => {
                  try {
                    let u = await L(this, fe, It).call(this, {
                      method: "getPriorityFee",
                    });
                    return W(u, "%response");
                  } catch {}
                  return null;
                })(),
              }),
              o = null,
              c = null,
              f = this._wrapBlock(s, e);
            return (
              f &&
                f.baseFeePerGas &&
                ((c = a ?? BigInt("1000000000")),
                (o = f.baseFeePerGas * zg + c)),
              new _s(i, o, c)
            );
          },
          n = e.getPlugin("org.ethers.plugins.network.FetchUrlFeeDataPlugin");
        if (n) {
          let s = new mt(n.url),
            i = await n.processFunc(t, this, s);
          return new _s(i.gasPrice, i.maxFeePerGas, i.maxPriorityFeePerGas);
        }
        return await t();
      }
      async estimateGas(e) {
        let t = this._getTransactionRequest(e);
        return (
          N0(t) && (t = await t),
          W(
            await L(this, fe, It).call(this, {
              method: "estimateGas",
              transaction: t,
            }),
            "%response",
          )
        );
      }
      async call(e) {
        let { tx: t, blockTag: n } = await Pe({
          tx: this._getTransactionRequest(e),
          blockTag: this._getBlockTag(e.blockTag),
        });
        return await L(this, fe, Tl).call(
          this,
          L(this, fe, Pl).call(this, t, n, e.enableCcipRead ? 0 : -1),
        );
      }
      async getBalance(e, t) {
        return W(
          await L(this, fe, Oo).call(this, { method: "getBalance" }, e, t),
          "%response",
        );
      }
      async getTransactionCount(e, t) {
        return ee(
          await L(this, fe, Oo).call(
            this,
            { method: "getTransactionCount" },
            e,
            t,
          ),
          "%response",
        );
      }
      async getCode(e, t) {
        return D(await L(this, fe, Oo).call(this, { method: "getCode" }, e, t));
      }
      async getStorage(e, t, n) {
        let s = W(t, "position");
        return D(
          await L(this, fe, Oo).call(
            this,
            { method: "getStorage", position: s },
            e,
            n,
          ),
        );
      }
      async broadcastTransaction(e) {
        let {
            blockNumber: t,
            hash: n,
            network: s,
          } = await Pe({
            blockNumber: this.getBlockNumber(),
            hash: this._perform({
              method: "broadcastTransaction",
              signedTransaction: e,
            }),
            network: this.getNetwork(),
          }),
          i = Yr.from(e);
        if (i.hash !== n)
          throw new Error("@TODO: the returned hash did not match");
        return this._wrapTransactionResponse(i, s).replaceableTransaction(t);
      }
      async getBlock(e, t) {
        let { network: n, params: s } = await Pe({
          network: this.getNetwork(),
          params: L(this, fe, Il).call(this, e, !!t),
        });
        return s == null ? null : this._wrapBlock(s, n);
      }
      async getTransaction(e) {
        let { network: t, params: n } = await Pe({
          network: this.getNetwork(),
          params: L(this, fe, It).call(this, {
            method: "getTransaction",
            hash: e,
          }),
        });
        return n == null ? null : this._wrapTransactionResponse(n, t);
      }
      async getTransactionReceipt(e) {
        let { network: t, params: n } = await Pe({
          network: this.getNetwork(),
          params: L(this, fe, It).call(this, {
            method: "getTransactionReceipt",
            hash: e,
          }),
        });
        if (n == null) return null;
        if (n.gasPrice == null && n.effectiveGasPrice == null) {
          let s = await L(this, fe, It).call(this, {
            method: "getTransaction",
            hash: e,
          });
          if (s == null)
            throw new Error(
              "report this; could not find tx or effectiveGasPrice",
            );
          n.effectiveGasPrice = s.gasPrice;
        }
        return this._wrapTransactionReceipt(n, t);
      }
      async getTransactionResult(e) {
        let { result: t } = await Pe({
          network: this.getNetwork(),
          result: L(this, fe, It).call(this, {
            method: "getTransactionResult",
            hash: e,
          }),
        });
        return t == null ? null : D(t);
      }
      async getLogs(e) {
        let t = this._getFilter(e);
        N0(t) && (t = await t);
        let { network: n, params: s } = await Pe({
          network: this.getNetwork(),
          params: L(this, fe, It).call(this, { method: "getLogs", filter: t }),
        });
        return s.map((i) => this._wrapLog(i, n));
      }
      _getProvider(e) {
        T(
          !1,
          "provider cannot connect to target network",
          "UNSUPPORTED_OPERATION",
          { operation: "_getProvider()" },
        );
      }
      async getResolver(e) {
        return await ua.fromName(this, e);
      }
      async getAvatar(e) {
        let t = await this.getResolver(e);
        return t ? await t.getAvatar() : null;
      }
      async resolveName(e) {
        let t = await this.getResolver(e);
        return t ? await t.getAddress() : null;
      }
      async lookupAddress(e) {
        e = te(e);
        let t = _i(e.substring(2).toLowerCase() + ".addr.reverse");
        try {
          let n = await ua.getEnsAddress(this),
            i = await new Fe(
              n,
              ["function resolver(bytes32) view returns (address)"],
              this,
            ).resolver(t);
          if (i == null || i === Jr) return null;
          let o = await new Fe(
            i,
            ["function name(bytes32) view returns (string)"],
            this,
          ).name(t);
          return (await this.resolveName(o)) !== e ? null : o;
        } catch (n) {
          if (
            (ve(n, "BAD_DATA") && n.value === "0x") ||
            ve(n, "CALL_EXCEPTION")
          )
            return null;
          throw n;
        }
        return null;
      }
      async waitForTransaction(e, t, n) {
        let s = t ?? 1;
        return s === 0
          ? this.getTransactionReceipt(e)
          : new Promise(async (i, a) => {
              let o = null,
                c = async (f) => {
                  try {
                    let u = await this.getTransactionReceipt(e);
                    if (u != null && f - u.blockNumber + 1 >= s) {
                      (i(u), o && (clearTimeout(o), (o = null)));
                      return;
                    }
                  } catch (u) {
                    console.log("EEE", u);
                  }
                  this.once("block", c);
                };
              (n != null &&
                (o = setTimeout(() => {
                  o != null &&
                    ((o = null),
                    this.off("block", c),
                    a(me("timeout", "TIMEOUT", { reason: "timeout" })));
                }, n)),
                c(await this.getBlockNumber()));
            });
      }
      async waitForBlock(e) {
        T(!1, "not implemented yet", "NOT_IMPLEMENTED", {
          operation: "waitForBlock",
        });
      }
      _clearTimeout(e) {
        let t = l(this, Kt).get(e);
        t && (t.timer && clearTimeout(t.timer), l(this, Kt).delete(e));
      }
      _setTimeout(e, t) {
        t == null && (t = 0);
        let n = as(this, Do)._++,
          s = () => {
            (l(this, Kt).delete(n), e());
          };
        if (this.paused) l(this, Kt).set(n, { timer: null, func: s, time: t });
        else {
          let i = setTimeout(s, t);
          l(this, Kt).set(n, { timer: i, func: s, time: Cl() });
        }
        return n;
      }
      _forEachSubscriber(e) {
        for (let t of l(this, rt).values()) e(t.subscriber);
      }
      _getSubscriber(e) {
        switch (e.type) {
          case "debug":
          case "error":
          case "network":
            return new Na(e.type);
          case "block": {
            let t = new v0(this);
            return ((t.pollingInterval = this.pollingInterval), t);
          }
          case "safe":
          case "finalized":
            return new E0(this, e.type);
          case "event":
            return new jn(this, e.filter);
          case "transaction":
            return new B0(this, e.hash);
          case "orphan":
            return new k0(this, e.filter);
        }
        throw new Error(`unsupported event: ${e.type}`);
      }
      _recoverSubscriber(e, t) {
        for (let n of l(this, rt).values())
          if (n.subscriber === e) {
            (n.started && n.subscriber.stop(),
              (n.subscriber = t),
              n.started && t.start(),
              l(this, nt) != null && t.pause(l(this, nt)));
            break;
          }
      }
      async on(e, t) {
        let n = await L(this, fe, T0).call(this, e);
        return (
          n.listeners.push({ listener: t, once: !1 }),
          n.started ||
            (n.subscriber.start(),
            (n.started = !0),
            l(this, nt) != null && n.subscriber.pause(l(this, nt))),
          this
        );
      }
      async once(e, t) {
        let n = await L(this, fe, T0).call(this, e);
        return (
          n.listeners.push({ listener: t, once: !0 }),
          n.started ||
            (n.subscriber.start(),
            (n.started = !0),
            l(this, nt) != null && n.subscriber.pause(l(this, nt))),
          this
        );
      }
      async emit(e, ...t) {
        let n = await L(this, fe, Lo).call(this, e, t);
        if (!n || n.listeners.length === 0) return !1;
        let s = n.listeners.length;
        return (
          (n.listeners = n.listeners.filter(({ listener: i, once: a }) => {
            let o = new gn(this, a ? null : i, e);
            try {
              i.call(this, ...t, o);
            } catch {}
            return !a;
          })),
          n.listeners.length === 0 &&
            (n.started && n.subscriber.stop(), l(this, rt).delete(n.tag)),
          s > 0
        );
      }
      async listenerCount(e) {
        if (e) {
          let n = await L(this, fe, Lo).call(this, e);
          return n ? n.listeners.length : 0;
        }
        let t = 0;
        for (let { listeners: n } of l(this, rt).values()) t += n.length;
        return t;
      }
      async listeners(e) {
        if (e) {
          let n = await L(this, fe, Lo).call(this, e);
          return n ? n.listeners.map(({ listener: s }) => s) : [];
        }
        let t = [];
        for (let { listeners: n } of l(this, rt).values())
          t = t.concat(n.map(({ listener: s }) => s));
        return t;
      }
      async off(e, t) {
        let n = await L(this, fe, Lo).call(this, e);
        if (!n) return this;
        if (t) {
          let s = n.listeners.map(({ listener: i }) => i).indexOf(t);
          s >= 0 && n.listeners.splice(s, 1);
        }
        return (
          (!t || n.listeners.length === 0) &&
            (n.started && n.subscriber.stop(), l(this, rt).delete(n.tag)),
          this
        );
      }
      async removeAllListeners(e) {
        if (e) {
          let {
            tag: t,
            started: n,
            subscriber: s,
          } = await L(this, fe, T0).call(this, e);
          (n && s.stop(), l(this, rt).delete(t));
        } else
          for (let [t, { started: n, subscriber: s }] of l(this, rt))
            (n && s.stop(), l(this, rt).delete(t));
        return this;
      }
      async addListener(e, t) {
        return await this.on(e, t);
      }
      async removeListener(e, t) {
        return this.off(e, t);
      }
      get destroyed() {
        return l(this, ka);
      }
      destroy() {
        this.removeAllListeners();
        for (let e of l(this, Kt).keys()) this._clearTimeout(e);
        h(this, ka, !0);
      }
      get paused() {
        return l(this, nt) != null;
      }
      set paused(e) {
        !!e !== this.paused && (this.paused ? this.resume() : this.pause(!1));
      }
      pause(e) {
        if ((h(this, on, -1), l(this, nt) != null)) {
          if (l(this, nt) == !!e) return;
          T(
            !1,
            "cannot change pause type; resume first",
            "UNSUPPORTED_OPERATION",
            { operation: "pause" },
          );
        }
        (this._forEachSubscriber((t) => t.pause(e)), h(this, nt, !!e));
        for (let t of l(this, Kt).values())
          (t.timer && clearTimeout(t.timer), (t.time = Cl() - t.time));
      }
      resume() {
        if (l(this, nt) != null) {
          (this._forEachSubscriber((e) => e.resume()), h(this, nt, null));
          for (let e of l(this, Kt).values()) {
            let t = e.time;
            (t < 0 && (t = 0), (e.time = Cl()), setTimeout(e.func, t));
          }
        }
      }
    };
  ((rt = new WeakMap()),
    (Yn = new WeakMap()),
    (nt = new WeakMap()),
    (ka = new WeakMap()),
    (Rt = new WeakMap()),
    (js = new WeakMap()),
    (Zn = new WeakMap()),
    (on = new WeakMap()),
    (Do = new WeakMap()),
    (Kt = new WeakMap()),
    (Ba = new WeakMap()),
    (Ca = new WeakMap()),
    (fe = new WeakSet()),
    (It = async function (e) {
      let t = l(this, Ca).cacheTimeout;
      if (t < 0) return await this._perform(e);
      let n = P0(e.method, e),
        s = l(this, Zn).get(n);
      return (
        s ||
          ((s = this._perform(e)),
          l(this, Zn).set(n, s),
          setTimeout(() => {
            l(this, Zn).get(n) === s && l(this, Zn).delete(n);
          }, t)),
        await s
      );
    }),
    (Pl = async function (e, t, n) {
      T(n < Wg, "CCIP read exceeded maximum redirections", "OFFCHAIN_FAULT", {
        reason: "TOO_MANY_REDIRECTS",
        transaction: Object.assign({}, e, { blockTag: t, enableCcipRead: !0 }),
      });
      let s = xr(e);
      try {
        return D(
          await this._perform({ method: "call", transaction: s, blockTag: t }),
        );
      } catch (i) {
        if (
          !this.disableCcipRead &&
          os(i) &&
          i.data &&
          n >= 0 &&
          t === "latest" &&
          s.to != null &&
          be(i.data, 0, 4) === "0x556f1830"
        ) {
          let a = i.data,
            o = await Te(s.to, this),
            c;
          try {
            c = em(be(i.data, 4));
          } catch (d) {
            T(!1, d.message, "OFFCHAIN_FAULT", {
              reason: "BAD_DATA",
              transaction: s,
              info: { data: a },
            });
          }
          T(
            c.sender.toLowerCase() === o.toLowerCase(),
            "CCIP Read sender mismatch",
            "CALL_EXCEPTION",
            {
              action: "call",
              data: a,
              reason: "OffchainLookup",
              transaction: s,
              invocation: null,
              revert: {
                signature:
                  "OffchainLookup(address,string[],bytes,bytes4,bytes)",
                name: "OffchainLookup",
                args: c.errorArgs,
              },
            },
          );
          let f = await this.ccipReadFetch(s, c.calldata, c.urls);
          T(f != null, "CCIP Read failed to fetch data", "OFFCHAIN_FAULT", {
            reason: "FETCH_FAILED",
            transaction: s,
            info: { data: i.data, errorArgs: c.errorArgs },
          });
          let u = { to: o, data: ae([c.selector, Xg([f, c.extraData])]) };
          this.emit("debug", { action: "sendCcipReadCall", transaction: u });
          try {
            let d = await L(this, fe, Pl).call(this, u, t, n + 1);
            return (
              this.emit("debug", {
                action: "receiveCcipReadCallResult",
                transaction: Object.assign({}, u),
                result: d,
              }),
              d
            );
          } catch (d) {
            throw (
              this.emit("debug", {
                action: "receiveCcipReadCallError",
                transaction: Object.assign({}, u),
                error: d,
              }),
              d
            );
          }
        }
        throw i;
      }
    }),
    (Tl = async function (e) {
      let { value: t } = await Pe({ network: this.getNetwork(), value: e });
      return t;
    }),
    (Oo = async function (e, t, n) {
      let s = this._getAddress(t),
        i = this._getBlockTag(n);
      return (
        (typeof s != "string" || typeof i != "string") &&
          ([s, i] = await Promise.all([s, i])),
        await L(this, fe, Tl).call(
          this,
          L(this, fe, It).call(
            this,
            Object.assign(e, { address: s, blockTag: i }),
          ),
        )
      );
    }),
    (Il = async function (e, t) {
      if (ce(e, 32))
        return await L(this, fe, It).call(this, {
          method: "getBlock",
          blockHash: e,
          includeTransactions: t,
        });
      let n = this._getBlockTag(e);
      return (
        typeof n != "string" && (n = await n),
        await L(this, fe, It).call(this, {
          method: "getBlock",
          blockTag: n,
          includeTransactions: t,
        })
      );
    }),
    (Lo = async function (e, t) {
      let n = await Bl(e, this);
      return (
        n.type === "event" &&
          t &&
          t.length > 0 &&
          t[0].removed === !0 &&
          (n = await Bl({ orphan: "drop-log", log: t[0] }, this)),
        l(this, rt).get(n.tag) || null
      );
    }),
    (T0 = async function (e) {
      let t = await Bl(e, this),
        n = t.tag,
        s = l(this, rt).get(n);
      return (
        s ||
          ((s = {
            subscriber: this._getSubscriber(t),
            tag: n,
            addressableMap: new WeakMap(),
            nameMap: new Map(),
            started: !1,
            listeners: [],
          }),
          l(this, rt).set(n, s)),
        s
      );
    }));
  function Yg(r, e) {
    try {
      let t = Rl(r, e);
      if (t) return Lr(t);
    } catch {}
    return null;
  }
  function Rl(r, e) {
    if (r === "0x") return null;
    try {
      let t = ee(be(r, e, e + 32)),
        n = ee(be(r, t, t + 32));
      return be(r, t + 32, t + 32 + n);
    } catch {}
    return null;
  }
  function Nx(r) {
    let e = Ie(r);
    if (e.length > 32) throw new Error("internal; should not happen");
    let t = new Uint8Array(32);
    return (t.set(e, 32 - e.length), t);
  }
  function Zg(r) {
    if (r.length % 32 === 0) return r;
    let e = new Uint8Array(Math.ceil(r.length / 32) * 32);
    return (e.set(r), e);
  }
  var qg = new Uint8Array([]);
  function Xg(r) {
    let e = [],
      t = 0;
    for (let n = 0; n < r.length; n++) (e.push(qg), (t += 32));
    for (let n = 0; n < r.length; n++) {
      let s = Q(r[n]);
      ((e[n] = Nx(t)),
        e.push(Nx(s.length)),
        e.push(Zg(s)),
        (t += 32 + Math.ceil(s.length / 32) * 32));
    }
    return ae(e);
  }
  var Px = "0x0000000000000000000000000000000000000000000000000000000000000000";
  function em(r) {
    let e = {
      sender: "",
      urls: [],
      calldata: "",
      selector: "",
      extraData: "",
      errorArgs: [],
    };
    T(Zt(r) >= 5 * 32, "insufficient OffchainLookup data", "OFFCHAIN_FAULT", {
      reason: "insufficient OffchainLookup data",
    });
    let t = be(r, 0, 32);
    (T(
      be(t, 0, 12) === be(Px, 0, 12),
      "corrupt OffchainLookup sender",
      "OFFCHAIN_FAULT",
      { reason: "corrupt OffchainLookup sender" },
    ),
      (e.sender = be(t, 12)));
    try {
      let n = [],
        s = ee(be(r, 32, 64)),
        i = ee(be(r, s, s + 32)),
        a = be(r, s + 32);
      for (let o = 0; o < i; o++) {
        let c = Yg(a, o * 32);
        if (c == null) throw new Error("abort");
        n.push(c);
      }
      e.urls = n;
    } catch {
      T(!1, "corrupt OffchainLookup urls", "OFFCHAIN_FAULT", {
        reason: "corrupt OffchainLookup urls",
      });
    }
    try {
      let n = Rl(r, 64);
      if (n == null) throw new Error("abort");
      e.calldata = n;
    } catch {
      T(!1, "corrupt OffchainLookup calldata", "OFFCHAIN_FAULT", {
        reason: "corrupt OffchainLookup calldata",
      });
    }
    (T(
      be(r, 100, 128) === be(Px, 0, 28),
      "corrupt OffchainLookup callbaackSelector",
      "OFFCHAIN_FAULT",
      { reason: "corrupt OffchainLookup callbaackSelector" },
    ),
      (e.selector = be(r, 96, 100)));
    try {
      let n = Rl(r, 128);
      if (n == null) throw new Error("abort");
      e.extraData = n;
    } catch {
      T(!1, "corrupt OffchainLookup extraData", "OFFCHAIN_FAULT", {
        reason: "corrupt OffchainLookup extraData",
      });
    }
    return (
      (e.errorArgs = "sender,urls,calldata,selector,extraData"
        .split(/,/)
        .map((n) => e[n])),
      e
    );
  }
  function Pa(r, e) {
    if (r.provider) return r.provider;
    T(!1, "missing provider", "UNSUPPORTED_OPERATION", { operation: e });
  }
  async function Tx(r, e) {
    let t = xr(e);
    if ((t.to != null && (t.to = Te(t.to, r)), t.from != null)) {
      let n = t.from;
      t.from = Promise.all([r.getAddress(), Te(n, r)]).then(
        ([s, i]) => (
          x(
            s.toLowerCase() === i.toLowerCase(),
            "transaction from mismatch",
            "tx.from",
            i,
          ),
          s
        ),
      );
    } else t.from = r.getAddress();
    return await Pe(t);
  }
  var cn = class {
      constructor(e) {
        g(this, "provider");
        J(this, { provider: e || null });
      }
      async getNonce(e) {
        return Pa(this, "getTransactionCount").getTransactionCount(
          await this.getAddress(),
          e,
        );
      }
      async populateCall(e) {
        return await Tx(this, e);
      }
      async populateTransaction(e) {
        let t = Pa(this, "populateTransaction"),
          n = await Tx(this, e);
        (n.nonce == null && (n.nonce = await this.getNonce("pending")),
          n.gasLimit == null && (n.gasLimit = await this.estimateGas(n)));
        let s = await this.provider.getNetwork();
        if (n.chainId != null) {
          let a = W(n.chainId);
          x(
            a === s.chainId,
            "transaction chainId mismatch",
            "tx.chainId",
            e.chainId,
          );
        } else n.chainId = s.chainId;
        let i = n.maxFeePerGas != null || n.maxPriorityFeePerGas != null;
        if (
          (n.gasPrice != null && (n.type === 2 || i)
            ? x(!1, "eip-1559 transaction do not support gasPrice", "tx", e)
            : (n.type === 0 || n.type === 1) &&
              i &&
              x(
                !1,
                "pre-eip-1559 transaction do not support maxFeePerGas/maxPriorityFeePerGas",
                "tx",
                e,
              ),
          (n.type === 2 || n.type == null) &&
            n.maxFeePerGas != null &&
            n.maxPriorityFeePerGas != null)
        )
          n.type = 2;
        else if (n.type === 0 || n.type === 1) {
          let a = await t.getFeeData();
          (T(
            a.gasPrice != null,
            "network does not support gasPrice",
            "UNSUPPORTED_OPERATION",
            { operation: "getGasPrice" },
          ),
            n.gasPrice == null && (n.gasPrice = a.gasPrice));
        } else {
          let a = await t.getFeeData();
          if (n.type == null)
            if (a.maxFeePerGas != null && a.maxPriorityFeePerGas != null)
              if (((n.type = 2), n.gasPrice != null)) {
                let o = n.gasPrice;
                (delete n.gasPrice,
                  (n.maxFeePerGas = o),
                  (n.maxPriorityFeePerGas = o));
              } else
                (n.maxFeePerGas == null && (n.maxFeePerGas = a.maxFeePerGas),
                  n.maxPriorityFeePerGas == null &&
                    (n.maxPriorityFeePerGas = a.maxPriorityFeePerGas));
            else
              a.gasPrice != null
                ? (T(
                    !i,
                    "network does not support EIP-1559",
                    "UNSUPPORTED_OPERATION",
                    { operation: "populateTransaction" },
                  ),
                  n.gasPrice == null && (n.gasPrice = a.gasPrice),
                  (n.type = 0))
                : T(
                    !1,
                    "failed to get consistent fee data",
                    "UNSUPPORTED_OPERATION",
                    { operation: "signer.getFeeData" },
                  );
          else
            (n.type === 2 || n.type === 3) &&
              (n.maxFeePerGas == null && (n.maxFeePerGas = a.maxFeePerGas),
              n.maxPriorityFeePerGas == null &&
                (n.maxPriorityFeePerGas = a.maxPriorityFeePerGas));
        }
        return await Pe(n);
      }
      async estimateGas(e) {
        return Pa(this, "estimateGas").estimateGas(await this.populateCall(e));
      }
      async call(e) {
        return Pa(this, "call").call(await this.populateCall(e));
      }
      async resolveName(e) {
        return await Pa(this, "resolveName").resolveName(e);
      }
      async sendTransaction(e) {
        let t = Pa(this, "sendTransaction"),
          n = await this.populateTransaction(e);
        delete n.from;
        let s = Yr.from(n);
        return await t.broadcastTransaction(await this.signTransaction(s));
      }
    },
    Ta,
    I0,
    Sl = class Sl extends cn {
      constructor(t, n) {
        super(n);
        v(this, Ta);
        g(this, "address");
        J(this, { address: t });
      }
      async getAddress() {
        return this.address;
      }
      connect(t) {
        return new Sl(this.address, t);
      }
      async signTransaction(t) {
        L(this, Ta, I0).call(this, "transactions", "signTransaction");
      }
      async signMessage(t) {
        L(this, Ta, I0).call(this, "messages", "signMessage");
      }
      async signTypedData(t, n, s) {
        L(this, Ta, I0).call(this, "typed-data", "signTypedData");
      }
    };
  ((Ta = new WeakSet()),
    (I0 = function (t, n) {
      T(!1, `VoidSigner cannot sign ${t}`, "UNSUPPORTED_OPERATION", {
        operation: n,
      });
    }));
  var Ia = Sl;
  function tm(r) {
    return JSON.parse(JSON.stringify(r));
  }
  var dt,
    Pr,
    Ys,
    qn,
    Zs,
    Ra,
    Xn,
    Ol,
    Ll,
    R0 = class {
      constructor(e) {
        v(this, Xn);
        v(this, dt);
        v(this, Pr);
        v(this, Ys);
        v(this, qn);
        v(this, Zs);
        v(this, Ra);
        (h(this, dt, e),
          h(this, Pr, null),
          h(this, Ys, L(this, Xn, Ol).bind(this)),
          h(this, qn, !1),
          h(this, Zs, null),
          h(this, Ra, !1));
      }
      _subscribe(e) {
        throw new Error("subclasses must override this");
      }
      _emitResults(e, t) {
        throw new Error("subclasses must override this");
      }
      _recover(e) {
        throw new Error("subclasses must override this");
      }
      start() {
        l(this, qn) || (h(this, qn, !0), L(this, Xn, Ol).call(this, -2));
      }
      stop() {
        l(this, qn) &&
          (h(this, qn, !1),
          h(this, Ra, !0),
          L(this, Xn, Ll).call(this),
          l(this, dt).off("block", l(this, Ys)));
      }
      pause(e) {
        (e && L(this, Xn, Ll).call(this),
          l(this, dt).off("block", l(this, Ys)));
      }
      resume() {
        this.start();
      }
    };
  ((dt = new WeakMap()),
    (Pr = new WeakMap()),
    (Ys = new WeakMap()),
    (qn = new WeakMap()),
    (Zs = new WeakMap()),
    (Ra = new WeakMap()),
    (Xn = new WeakSet()),
    (Ol = async function (e) {
      try {
        l(this, Pr) == null && h(this, Pr, this._subscribe(l(this, dt)));
        let t = null;
        try {
          t = await l(this, Pr);
        } catch (i) {
          if (
            !ve(i, "UNSUPPORTED_OPERATION") ||
            i.operation !== "eth_newFilter"
          )
            throw i;
        }
        if (t == null) {
          (h(this, Pr, null),
            l(this, dt)._recoverSubscriber(this, this._recover(l(this, dt))));
          return;
        }
        let n = await l(this, dt).getNetwork();
        if ((l(this, Zs) || h(this, Zs, n), l(this, Zs).chainId !== n.chainId))
          throw new Error("chaid changed");
        if (l(this, Ra)) return;
        let s = await l(this, dt).send("eth_getFilterChanges", [t]);
        await this._emitResults(l(this, dt), s);
      } catch (t) {
        console.log("@TODO", t);
      }
      l(this, dt).once("block", l(this, Ys));
    }),
    (Ll = function () {
      let e = l(this, Pr);
      e &&
        (h(this, Pr, null),
        e.then((t) => {
          l(this, dt).destroyed || l(this, dt).send("eth_uninstallFilter", [t]);
        }));
    }));
  var qs,
    S0 = class extends R0 {
      constructor(t, n) {
        super(t);
        v(this, qs);
        h(this, qs, tm(n));
      }
      _recover(t) {
        return new jn(t, l(this, qs));
      }
      async _subscribe(t) {
        return await t.send("eth_newFilter", [l(this, qs)]);
      }
      async _emitResults(t, n) {
        for (let s of n) t.emit(l(this, qs), t._wrapLog(s, t._network));
      }
    };
  qs = new WeakMap();
  var O0 = class extends R0 {
    async _subscribe(e) {
      return await e.send("eth_newPendingTransactionFilter", []);
    }
    async _emitResults(e, t) {
      for (let n of t) e.emit("pending", n);
    }
  };
  var rm = "bigint,boolean,function,number,string,symbol".split(/,/g);
  function L0(r) {
    if (
      r == null ||
      rm.indexOf(typeof r) >= 0 ||
      typeof r.getAddress == "function"
    )
      return r;
    if (Array.isArray(r)) return r.map(L0);
    if (typeof r == "object")
      return Object.keys(r).reduce((e, t) => ((e[t] = r[t]), e), {});
    throw new Error(`should not happen: ${r} (${typeof r})`);
  }
  function nm(r) {
    return new Promise((e) => {
      setTimeout(e, r);
    });
  }
  function Sa(r) {
    return r && r.toLowerCase();
  }
  function Ix(r) {
    return r && typeof r.pollingInterval == "number";
  }
  var Rx = {
      polling: !1,
      staticNetwork: null,
      batchStallTime: 10,
      batchMaxSize: 1 << 20,
      batchMaxCount: 100,
      cacheTimeout: 250,
      pollingInterval: 4e3,
    },
    ei = class extends cn {
      constructor(t, n) {
        super(t);
        g(this, "address");
        ((n = te(n)), J(this, { address: n }));
      }
      connect(t) {
        T(!1, "cannot reconnect JsonRpcSigner", "UNSUPPORTED_OPERATION", {
          operation: "signer.connect",
        });
      }
      async getAddress() {
        return this.address;
      }
      async populateTransaction(t) {
        return await this.populateCall(t);
      }
      async sendUncheckedTransaction(t) {
        let n = L0(t),
          s = [];
        if (n.from) {
          let a = n.from;
          s.push(
            (async () => {
              let o = await Te(a, this.provider);
              (x(
                o != null && o.toLowerCase() === this.address.toLowerCase(),
                "from address mismatch",
                "transaction",
                t,
              ),
                (n.from = o));
            })(),
          );
        } else n.from = this.address;
        if (
          (n.gasLimit == null &&
            s.push(
              (async () => {
                n.gasLimit = await this.provider.estimateGas({
                  ...n,
                  from: this.address,
                });
              })(),
            ),
          n.to != null)
        ) {
          let a = n.to;
          s.push(
            (async () => {
              n.to = await Te(a, this.provider);
            })(),
          );
        }
        s.length && (await Promise.all(s));
        let i = this.provider.getRpcTransaction(n);
        return this.provider.send("eth_sendTransaction", [i]);
      }
      async sendTransaction(t) {
        let n = await this.provider.getBlockNumber(),
          s = await this.sendUncheckedTransaction(t);
        return await new Promise((i, a) => {
          let o = [1e3, 100],
            c = 0,
            f = async () => {
              try {
                let u = await this.provider.getTransaction(s);
                if (u != null) {
                  i(u.replaceableTransaction(n));
                  return;
                }
              } catch (u) {
                if (
                  ve(u, "CANCELLED") ||
                  ve(u, "BAD_DATA") ||
                  ve(u, "NETWORK_ERROR") ||
                  ve(u, "UNSUPPORTED_OPERATION")
                ) {
                  (u.info == null && (u.info = {}),
                    (u.info.sendTransactionHash = s),
                    a(u));
                  return;
                }
                if (
                  ve(u, "INVALID_ARGUMENT") &&
                  (c++,
                  u.info == null && (u.info = {}),
                  (u.info.sendTransactionHash = s),
                  c > 10)
                ) {
                  a(u);
                  return;
                }
                this.provider.emit(
                  "error",
                  me(
                    "failed to fetch transation after sending (will try again)",
                    "UNKNOWN_ERROR",
                    { error: u },
                  ),
                );
              }
              this.provider._setTimeout(() => {
                f();
              }, o.pop() || 4e3);
            };
          f();
        });
      }
      async signTransaction(t) {
        let n = L0(t);
        if (n.from) {
          let i = await Te(n.from, this.provider);
          (x(
            i != null && i.toLowerCase() === this.address.toLowerCase(),
            "from address mismatch",
            "transaction",
            t,
          ),
            (n.from = i));
        } else n.from = this.address;
        let s = this.provider.getRpcTransaction(n);
        return await this.provider.send("eth_signTransaction", [s]);
      }
      async signMessage(t) {
        let n = typeof t == "string" ? Be(t) : t;
        return await this.provider.send("personal_sign", [
          D(n),
          this.address.toLowerCase(),
        ]);
      }
      async signTypedData(t, n, s) {
        let i = L0(s),
          a = await qr.resolveNames(t, n, i, async (o) => {
            let c = await Te(o);
            return (
              x(
                c != null,
                "TypedData does not support null address",
                "value",
                o,
              ),
              c
            );
          });
        return await this.provider.send("eth_signTypedData_v4", [
          this.address.toLowerCase(),
          JSON.stringify(qr.getPayload(a.domain, n, a.value)),
        ]);
      }
      async unlock(t) {
        return this.provider.send("personal_unlockAccount", [
          this.address.toLowerCase(),
          t,
          null,
        ]);
      }
      async _legacySignMessage(t) {
        let n = typeof t == "string" ? Be(t) : t;
        return await this.provider.send("eth_sign", [
          this.address.toLowerCase(),
          D(n),
        ]);
      }
    },
    Xs,
    Oa,
    fn,
    Tr,
    pr,
    Jt,
    At,
    Ho,
    Ul,
    Mo = class extends Uo {
      constructor(t, n) {
        super(t, n);
        v(this, Ho);
        v(this, Xs);
        v(this, Oa);
        v(this, fn);
        v(this, Tr);
        v(this, pr);
        v(this, Jt);
        v(this, At);
        (h(this, Oa, 1),
          h(this, Xs, Object.assign({}, Rx, n || {})),
          h(this, fn, []),
          h(this, Tr, null),
          h(this, Jt, null),
          h(this, At, null));
        {
          let i = null,
            a = new Promise((o) => {
              i = o;
            });
          h(this, pr, { promise: a, resolve: i });
        }
        let s = this._getOption("staticNetwork");
        typeof s == "boolean"
          ? (x(
              !s || t !== "any",
              "staticNetwork cannot be used on special network 'any'",
              "options",
              n,
            ),
            s && t != null && h(this, Jt, Tt.from(t)))
          : s &&
            (x(
              t == null || s.matches(t),
              "staticNetwork MUST match network object",
              "options",
              n,
            ),
            h(this, Jt, s));
      }
      _getOption(t) {
        return l(this, Xs)[t];
      }
      get _network() {
        return (
          T(l(this, Jt), "network is not available yet", "NETWORK_ERROR"),
          l(this, Jt)
        );
      }
      async _perform(t) {
        if (t.method === "call" || t.method === "estimateGas") {
          let s = t.transaction;
          if (
            s &&
            s.type != null &&
            W(s.type) &&
            s.maxFeePerGas == null &&
            s.maxPriorityFeePerGas == null
          ) {
            let i = await this.getFeeData();
            i.maxFeePerGas == null &&
              i.maxPriorityFeePerGas == null &&
              (t = Object.assign({}, t, {
                transaction: Object.assign({}, s, { type: void 0 }),
              }));
          }
        }
        let n = this.getRpcRequest(t);
        return n != null
          ? await this.send(n.method, n.args)
          : super._perform(t);
      }
      async _detectNetwork() {
        let t = this._getOption("staticNetwork");
        if (t)
          if (t === !0) {
            if (l(this, Jt)) return l(this, Jt);
          } else return t;
        return l(this, At)
          ? await l(this, At)
          : this.ready
            ? (h(
                this,
                At,
                (async () => {
                  try {
                    let n = Tt.from(W(await this.send("eth_chainId", [])));
                    return (h(this, At, null), n);
                  } catch (n) {
                    throw (h(this, At, null), n);
                  }
                })(),
              ),
              await l(this, At))
            : (h(
                this,
                At,
                (async () => {
                  let n = {
                    id: as(this, Oa)._++,
                    method: "eth_chainId",
                    params: [],
                    jsonrpc: "2.0",
                  };
                  this.emit("debug", { action: "sendRpcPayload", payload: n });
                  let s;
                  try {
                    ((s = (await this._send(n))[0]), h(this, At, null));
                  } catch (i) {
                    throw (
                      h(this, At, null),
                      this.emit("debug", {
                        action: "receiveRpcError",
                        error: i,
                      }),
                      i
                    );
                  }
                  if (
                    (this.emit("debug", {
                      action: "receiveRpcResult",
                      result: s,
                    }),
                    "result" in s)
                  )
                    return Tt.from(W(s.result));
                  throw this.getRpcError(n, s);
                })(),
              ),
              await l(this, At));
      }
      _start() {
        l(this, pr) == null ||
          l(this, pr).resolve == null ||
          (l(this, pr).resolve(),
          h(this, pr, null),
          (async () => {
            for (; l(this, Jt) == null && !this.destroyed;)
              try {
                h(this, Jt, await this._detectNetwork());
              } catch (t) {
                if (this.destroyed) break;
                (console.log(
                  "JsonRpcProvider failed to detect network and cannot start up; retry in 1s (perhaps the URL is wrong or the node is not started)",
                ),
                  this.emit(
                    "error",
                    me(
                      "failed to bootstrap network detection",
                      "NETWORK_ERROR",
                      {
                        event: "initial-network-discovery",
                        info: { error: t },
                      },
                    ),
                  ),
                  await nm(1e3));
              }
            L(this, Ho, Ul).call(this);
          })());
      }
      async _waitUntilReady() {
        if (l(this, pr) != null) return await l(this, pr).promise;
      }
      _getSubscriber(t) {
        return t.type === "pending"
          ? new O0(this)
          : t.type === "event"
            ? this._getOption("polling")
              ? new jn(this, t.filter)
              : new S0(this, t.filter)
            : t.type === "orphan" && t.filter.orphan === "drop-log"
              ? new Na("orphan")
              : super._getSubscriber(t);
      }
      get ready() {
        return l(this, pr) == null;
      }
      getRpcTransaction(t) {
        let n = {};
        return (
          [
            "chainId",
            "gasLimit",
            "gasPrice",
            "type",
            "maxFeePerGas",
            "maxPriorityFeePerGas",
            "nonce",
            "value",
          ].forEach((s) => {
            if (t[s] == null) return;
            let i = s;
            (s === "gasLimit" && (i = "gas"), (n[i] = er(W(t[s], `tx.${s}`))));
          }),
          ["from", "to", "data"].forEach((s) => {
            t[s] != null && (n[s] = D(t[s]));
          }),
          t.accessList && (n.accessList = Nt(t.accessList)),
          t.blobVersionedHashes &&
            (n.blobVersionedHashes = t.blobVersionedHashes.map((s) =>
              s.toLowerCase(),
            )),
          n
        );
      }
      getRpcRequest(t) {
        switch (t.method) {
          case "chainId":
            return { method: "eth_chainId", args: [] };
          case "getBlockNumber":
            return { method: "eth_blockNumber", args: [] };
          case "getGasPrice":
            return { method: "eth_gasPrice", args: [] };
          case "getPriorityFee":
            return { method: "eth_maxPriorityFeePerGas", args: [] };
          case "getBalance":
            return {
              method: "eth_getBalance",
              args: [Sa(t.address), t.blockTag],
            };
          case "getTransactionCount":
            return {
              method: "eth_getTransactionCount",
              args: [Sa(t.address), t.blockTag],
            };
          case "getCode":
            return { method: "eth_getCode", args: [Sa(t.address), t.blockTag] };
          case "getStorage":
            return {
              method: "eth_getStorageAt",
              args: [Sa(t.address), "0x" + t.position.toString(16), t.blockTag],
            };
          case "broadcastTransaction":
            return {
              method: "eth_sendRawTransaction",
              args: [t.signedTransaction],
            };
          case "getBlock":
            if ("blockTag" in t)
              return {
                method: "eth_getBlockByNumber",
                args: [t.blockTag, !!t.includeTransactions],
              };
            if ("blockHash" in t)
              return {
                method: "eth_getBlockByHash",
                args: [t.blockHash, !!t.includeTransactions],
              };
            break;
          case "getTransaction":
            return { method: "eth_getTransactionByHash", args: [t.hash] };
          case "getTransactionReceipt":
            return { method: "eth_getTransactionReceipt", args: [t.hash] };
          case "call":
            return {
              method: "eth_call",
              args: [this.getRpcTransaction(t.transaction), t.blockTag],
            };
          case "estimateGas":
            return {
              method: "eth_estimateGas",
              args: [this.getRpcTransaction(t.transaction)],
            };
          case "getLogs":
            return (
              t.filter &&
                t.filter.address != null &&
                (Array.isArray(t.filter.address)
                  ? (t.filter.address = t.filter.address.map(Sa))
                  : (t.filter.address = Sa(t.filter.address))),
              { method: "eth_getLogs", args: [t.filter] }
            );
        }
        return null;
      }
      getRpcError(t, n) {
        let { method: s } = t,
          { error: i } = n;
        if (s === "eth_estimateGas" && i.message) {
          let c = i.message;
          if (!c.match(/revert/i) && c.match(/insufficient funds/i))
            return me("insufficient funds", "INSUFFICIENT_FUNDS", {
              transaction: t.params[0],
              info: { payload: t, error: i },
            });
        }
        if (s === "eth_call" || s === "eth_estimateGas") {
          let c = Dl(i),
            f = Gn.getBuiltinCallException(
              s === "eth_call" ? "call" : "estimateGas",
              t.params[0],
              c ? c.data : null,
            );
          return ((f.info = { error: i, payload: t }), f);
        }
        let a = JSON.stringify(sm(i));
        if (
          typeof i.message == "string" &&
          i.message.match(/user denied|ethers-user-denied/i)
        )
          return me("user rejected action", "ACTION_REJECTED", {
            action:
              {
                eth_sign: "signMessage",
                personal_sign: "signMessage",
                eth_signTypedData_v4: "signTypedData",
                eth_signTransaction: "signTransaction",
                eth_sendTransaction: "sendTransaction",
                eth_requestAccounts: "requestAccess",
                wallet_requestAccounts: "requestAccess",
              }[s] || "unknown",
            reason: "rejected",
            info: { payload: t, error: i },
          });
        if (s === "eth_sendRawTransaction" || s === "eth_sendTransaction") {
          let c = t.params[0];
          if (a.match(/insufficient funds|base fee exceeds gas limit/i))
            return me(
              "insufficient funds for intrinsic transaction cost",
              "INSUFFICIENT_FUNDS",
              { transaction: c, info: { error: i } },
            );
          if (a.match(/nonce/i) && a.match(/too low/i))
            return me("nonce has already been used", "NONCE_EXPIRED", {
              transaction: c,
              info: { error: i },
            });
          if (a.match(/replacement transaction/i) && a.match(/underpriced/i))
            return me("replacement fee too low", "REPLACEMENT_UNDERPRICED", {
              transaction: c,
              info: { error: i },
            });
          if (a.match(/only replay-protected/i))
            return me(
              "legacy pre-eip-155 transactions not supported",
              "UNSUPPORTED_OPERATION",
              { operation: s, info: { transaction: c, info: { error: i } } },
            );
        }
        let o = !!a.match(/the method .* does not exist/i);
        return (
          o ||
            (i &&
              i.details &&
              i.details.startsWith("Unauthorized method:") &&
              (o = !0)),
          o
            ? me("unsupported operation", "UNSUPPORTED_OPERATION", {
                operation: t.method,
                info: { error: i, payload: t },
              })
            : me("could not coalesce error", "UNKNOWN_ERROR", {
                error: i,
                payload: t,
              })
        );
      }
      send(t, n) {
        if (this.destroyed)
          return Promise.reject(
            me(
              "provider destroyed; cancelled request",
              "UNSUPPORTED_OPERATION",
              { operation: t },
            ),
          );
        let s = as(this, Oa)._++,
          i = new Promise((a, o) => {
            l(this, fn).push({
              resolve: a,
              reject: o,
              payload: { method: t, params: n, id: s, jsonrpc: "2.0" },
            });
          });
        return (L(this, Ho, Ul).call(this), i);
      }
      async getSigner(t) {
        t == null && (t = 0);
        let n = this.send("eth_accounts", []);
        if (typeof t == "number") {
          let i = await n;
          if (t >= i.length) throw new Error("no such account");
          return new ei(this, i[t]);
        }
        let { accounts: s } = await Pe({
          network: this.getNetwork(),
          accounts: n,
        });
        t = te(t);
        for (let i of s) if (te(i) === t) return new ei(this, t);
        throw new Error("invalid account");
      }
      async listAccounts() {
        return (await this.send("eth_accounts", [])).map(
          (n) => new ei(this, n),
        );
      }
      destroy() {
        l(this, Tr) && (clearTimeout(l(this, Tr)), h(this, Tr, null));
        for (let { payload: t, reject: n } of l(this, fn))
          n(
            me(
              "provider destroyed; cancelled request",
              "UNSUPPORTED_OPERATION",
              { operation: t.method },
            ),
          );
        (h(this, fn, []), super.destroy());
      }
    };
  ((Xs = new WeakMap()),
    (Oa = new WeakMap()),
    (fn = new WeakMap()),
    (Tr = new WeakMap()),
    (pr = new WeakMap()),
    (Jt = new WeakMap()),
    (At = new WeakMap()),
    (Ho = new WeakSet()),
    (Ul = function () {
      if (l(this, Tr)) return;
      let t =
        this._getOption("batchMaxCount") === 1
          ? 0
          : this._getOption("batchStallTime");
      h(
        this,
        Tr,
        setTimeout(() => {
          h(this, Tr, null);
          let n = l(this, fn);
          for (h(this, fn, []); n.length;) {
            let s = [n.shift()];
            for (; n.length && s.length !== l(this, Xs).batchMaxCount;)
              if (
                (s.push(n.shift()),
                JSON.stringify(s.map((a) => a.payload)).length >
                  l(this, Xs).batchMaxSize)
              ) {
                n.unshift(s.pop());
                break;
              }
            (async () => {
              let i = s.length === 1 ? s[0].payload : s.map((a) => a.payload);
              this.emit("debug", { action: "sendRpcPayload", payload: i });
              try {
                let a = await this._send(i);
                this.emit("debug", { action: "receiveRpcResult", result: a });
                for (let { resolve: o, reject: c, payload: f } of s) {
                  if (this.destroyed) {
                    c(
                      me(
                        "provider destroyed; cancelled request",
                        "UNSUPPORTED_OPERATION",
                        { operation: f.method },
                      ),
                    );
                    continue;
                  }
                  let u = a.filter((d) => d.id === f.id)[0];
                  if (u == null) {
                    let d = me("missing response for request", "BAD_DATA", {
                      value: a,
                      info: { payload: f },
                    });
                    (this.emit("error", d), c(d));
                    continue;
                  }
                  if ("error" in u) {
                    c(this.getRpcError(f, u));
                    continue;
                  }
                  o(u.result);
                }
              } catch (a) {
                this.emit("debug", { action: "receiveRpcError", error: a });
                for (let { reject: o } of s) o(a);
              }
            })();
          }
        }, t),
      );
    }));
  var es,
    Fo = class extends Mo {
      constructor(t, n) {
        super(t, n);
        v(this, es);
        let s = this._getOption("pollingInterval");
        (s == null && (s = Rx.pollingInterval), h(this, es, s));
      }
      _getSubscriber(t) {
        let n = super._getSubscriber(t);
        return (Ix(n) && (n.pollingInterval = l(this, es)), n);
      }
      get pollingInterval() {
        return l(this, es);
      }
      set pollingInterval(t) {
        if (!Number.isInteger(t) || t < 0) throw new Error("invalid interval");
        (h(this, es, t),
          this._forEachSubscriber((n) => {
            Ix(n) && (n.pollingInterval = l(this, es));
          }));
      }
    };
  es = new WeakMap();
  var La,
    Ua = class extends Fo {
      constructor(t, n, s) {
        t == null && (t = "http://localhost:8545");
        super(n, s);
        v(this, La);
        typeof t == "string" ? h(this, La, new mt(t)) : h(this, La, t.clone());
      }
      _getConnection() {
        return l(this, La).clone();
      }
      async send(t, n) {
        return (await this._start(), await super.send(t, n));
      }
      async _send(t) {
        let n = this._getConnection();
        ((n.body = JSON.stringify(t)),
          n.setHeader("content-type", "application/json"));
        let s = await n.send();
        s.assertOk();
        let i = s.bodyJson;
        return (Array.isArray(i) || (i = [i]), i);
      }
    };
  La = new WeakMap();
  function Dl(r) {
    if (r == null) return null;
    if (
      typeof r.message == "string" &&
      r.message.match(/revert/i) &&
      ce(r.data)
    )
      return { message: r.message, data: r.data };
    if (typeof r == "object") {
      for (let e in r) {
        let t = Dl(r[e]);
        if (t) return t;
      }
      return null;
    }
    if (typeof r == "string")
      try {
        return Dl(JSON.parse(r));
      } catch {}
    return null;
  }
  function Ml(r, e) {
    if (r != null) {
      if (
        (typeof r.message == "string" && e.push(r.message),
        typeof r == "object")
      )
        for (let t in r) Ml(r[t], e);
      if (typeof r == "string")
        try {
          return Ml(JSON.parse(r), e);
        } catch {}
    }
  }
  function sm(r) {
    let e = [];
    return (Ml(r, e), e);
  }
  var Da,
    Ma = class extends Fo {
      constructor(t, n, s) {
        let i = Object.assign({}, s ?? {}, { batchMaxCount: 1 });
        x(t && t.request, "invalid EIP-1193 provider", "ethereum", t);
        super(n, i);
        v(this, Da);
        h(this, Da, async (a, o) => {
          let c = { method: a, params: o };
          this.emit("debug", { action: "sendEip1193Request", payload: c });
          try {
            let f = await t.request(c);
            return (
              this.emit("debug", { action: "receiveEip1193Result", result: f }),
              f
            );
          } catch (f) {
            let u = new Error(f.message);
            throw (
              (u.code = f.code),
              (u.data = f.data),
              (u.payload = c),
              this.emit("debug", { action: "receiveEip1193Error", error: u }),
              u
            );
          }
        });
      }
      async send(t, n) {
        return (await this._start(), await super.send(t, n));
      }
      async _send(t) {
        x(
          !Array.isArray(t),
          "EIP-1193 does not support batch request",
          "payload",
          t,
        );
        try {
          let n = await l(this, Da).call(this, t.method, t.params || []);
          return [{ id: t.id, result: n }];
        } catch (n) {
          return [
            {
              id: t.id,
              error: { code: n.code, data: n.data, message: n.message },
            },
          ];
        }
      }
      getRpcError(t, n) {
        switch (((n = JSON.parse(JSON.stringify(n))), n.error.code || -1)) {
          case 4001:
            n.error.message = `ethers-user-denied: ${n.error.message}`;
            break;
          case 4200:
            n.error.message = `ethers-unsupported: ${n.error.message}`;
            break;
        }
        return super.getRpcError(t, n);
      }
      async hasSigner(t) {
        t == null && (t = 0);
        let n = await this.send("eth_accounts", []);
        return typeof t == "number"
          ? n.length > t
          : ((t = t.toLowerCase()),
            n.filter((s) => s.toLowerCase() === t).length !== 0);
      }
      async getSigner(t) {
        if ((t == null && (t = 0), !(await this.hasSigner(t))))
          try {
            await l(this, Da).call(this, "eth_requestAccounts", []);
          } catch (n) {
            let s = n.payload;
            throw this.getRpcError(s, { id: s.id, error: n });
          }
        return await super.getSigner(t);
      }
    };
  Da = new WeakMap();
  var Fa,
    Fl = class Fl extends cn {
      constructor(t, n) {
        super(n);
        g(this, "address");
        v(this, Fa);
        (x(
          t && typeof t.sign == "function",
          "invalid private key",
          "privateKey",
          "[ REDACTED ]",
        ),
          h(this, Fa, t));
        let s = Wr(this.signingKey.publicKey);
        J(this, { address: s });
      }
      get signingKey() {
        return l(this, Fa);
      }
      get privateKey() {
        return this.signingKey.privateKey;
      }
      async getAddress() {
        return this.address;
      }
      connect(t) {
        return new Fl(l(this, Fa), t);
      }
      async signTransaction(t) {
        t = xr(t);
        let { to: n, from: s } = await Pe({
          to: t.to ? Te(t.to, this.provider) : void 0,
          from: t.from ? Te(t.from, this.provider) : void 0,
        });
        (n != null && (t.to = n),
          s != null && (t.from = s),
          t.from != null &&
            (x(
              te(t.from) === this.address,
              "transaction from address mismatch",
              "tx.from",
              t.from,
            ),
            delete t.from));
        let i = Yr.from(t);
        return (
          (i.signature = this.signingKey.sign(i.unsignedHash)),
          i.serialized
        );
      }
      async signMessage(t) {
        return this.signMessageSync(t);
      }
      signMessageSync(t) {
        return this.signingKey.sign(ul(t)).serialized;
      }
      async signTypedData(t, n, s) {
        let i = await qr.resolveNames(t, n, s, async (a) => {
          T(
            this.provider != null,
            "cannot resolve ENS names without a provider",
            "UNSUPPORTED_OPERATION",
            { operation: "resolveName", info: { name: a } },
          );
          let o = await this.provider.resolveName(a);
          return (
            T(o != null, "unconfigured ENS name", "UNCONFIGURED_NAME", {
              value: a,
            }),
            o
          );
        });
        return this.signingKey.sign(qr.hash(i.domain, n, i.value)).serialized;
      }
    };
  Fa = new WeakMap();
  var ti = Fl;
  var U0 = " !#$%&'()*+,-./<=>?@[]^_`{|}~",
    im = /^[a-z]*$/i;
  function Sx(r, e) {
    let t = 97;
    return r.reduce(
      (n, s) => (
        s === e
          ? t++
          : s.match(im)
            ? n.push(String.fromCharCode(t) + s)
            : ((t = 97), n.push(s)),
        n
      ),
      [],
    );
  }
  function am(r, e) {
    for (let s = U0.length - 1; s >= 0; s--)
      r = r.split(U0[s]).join(e.substring(2 * s, 2 * s + 2));
    let t = [],
      n = r.replace(/(:|([0-9])|([A-Z][a-z]*))/g, (s, i, a, o) => {
        if (a) for (let c = parseInt(a); c >= 0; c--) t.push(";");
        else t.push(i.toLowerCase());
        return "";
      });
    if (n) throw new Error(`leftovers: ${JSON.stringify(n)}`);
    return Sx(Sx(t, ";"), ":");
  }
  function Ox(r) {
    return (
      x(r[0] === "0", "unsupported auwl data", "data", r),
      am(r.substring(1 + 2 * U0.length), r.substring(1, 1 + 2 * U0.length))
    );
  }
  var D0 = class {
    constructor(e) {
      g(this, "locale");
      J(this, { locale: e });
    }
    split(e) {
      return e.toLowerCase().split(/\s+/g);
    }
    join(e) {
      return e.join(" ");
    }
  };
  var Ha,
    Go,
    ri,
    _o,
    Hl,
    M0 = class extends D0 {
      constructor(t, n, s) {
        super(t);
        v(this, _o);
        v(this, Ha);
        v(this, Go);
        v(this, ri);
        (h(this, Ha, n), h(this, Go, s), h(this, ri, null));
      }
      get _data() {
        return l(this, Ha);
      }
      _decodeWords() {
        return Ox(l(this, Ha));
      }
      getWord(t) {
        let n = L(this, _o, Hl).call(this);
        return (
          x(t >= 0 && t < n.length, `invalid word index: ${t}`, "index", t),
          n[t]
        );
      }
      getWordIndex(t) {
        return L(this, _o, Hl).call(this).indexOf(t);
      }
    };
  ((Ha = new WeakMap()),
    (Go = new WeakMap()),
    (ri = new WeakMap()),
    (_o = new WeakSet()),
    (Hl = function () {
      if (l(this, ri) == null) {
        let t = this._decodeWords();
        if (
          lt(
            t.join(`
`) +
              `
`,
          ) !== l(this, Go)
        )
          throw new Error(`BIP39 Wordlist for ${this.locale} FAILED`);
        h(this, ri, t);
      }
      return l(this, ri);
    }));
  var om =
      "0erleonalorenseinceregesticitStanvetearctssi#ch2Athck&tneLl0And#Il.yLeOutO=S|S%b/ra@SurdU'0Ce[Cid|CountCu'Hie=IdOu,-Qui*Ro[TT]T%T*[Tu$0AptDD-tD*[Ju,M.UltV<)Vi)0Rob-0FairF%dRaid0A(EEntRee0Ead0MRRp%tS!_rmBumCoholErtI&LLeyLowMo,O}PhaReadySoT Ways0A>urAz(gOngOuntU'd0Aly,Ch%Ci|G G!GryIm$K!Noun)Nu$O` Sw T&naTiqueXietyY1ArtOlogyPe?P!Pro=Ril1ChCt-EaEnaGueMMedM%MyOundR<+Re,Ri=RowTTefa@Ti,Tw%k0KPe@SaultSetSi,SumeThma0H!>OmTa{T&dT.udeTra@0Ct]D.Gu,NtTh%ToTumn0Era+OcadoOid0AkeA*AyEsomeFulKw?d0Is:ByChel%C#D+GL<)Lc#y~MbooN<aNn RRelyRga(R*lSeS-SketTt!3A^AnAutyCau'ComeEfF%eG(Ha=H(dLie=LowLtN^Nef./TrayTt Twe&Y#d3Cyc!DKeNdOlogyRdR`Tt _{AdeAmeAnketA,EakE[IndOodO[omOu'UeUrUsh_rdAtDyIlMbNeNusOkO,Rd R(gRrowSsTtomUn)XY_{etA(AndA[A=EadEezeI{Id+IefIghtIngIskOccoliOk&OnzeOomO` OwnUsh2Bb!DdyD+tFf$oIldLbLkL!tNd!Nk Rd&Rg R,SS(e[SyTt Y Zz:Bba+B(B!CtusGeKe~LmM aMpNN$N)lNdyNn#NoeNvasNy#Pab!P.$Pta(RRb#RdRgoRpetRryRtSeShS(o/!Su$TT$ogT^Teg%yTt!UghtU'Ut]Ve3Il(gL yM|NsusNturyRe$Rta(_irAlkAmp]An+AosApt Ar+A'AtEapE{Ee'EfErryE,I{&IefIldIm}yOi)Oo'R#-U{!UnkUrn0G?Nnam#Rc!Tiz&TyVil_imApArifyAwAyE<ErkEv I{I|IffImbIn-IpO{OgO'O`OudOwnUbUmpU, Ut^_^A,C#utDeFfeeIlInL!@L%LumnMb(eMeMf%tM-Mm#Mp<yNc tNdu@NfirmNg*[N}@Nsid NtrolNv()OkOlPp PyR$ReRnR*@/Tt#U^UntryUp!Ur'Us(V Yo>_{Ad!AftAmA}AshAt AwlAzyEamEd.EekEwI{etImeIspIt-OpO[Ou^OwdUci$UelUi'Umb!Un^UshYY,$2BeLtu*PPbo?dRiousRr|Rta(R=Sh]/omTe3C!:DMa+MpN)Ng R(gShUght WnY3AlBa>BrisCadeCemb CideCl(eC%a>C*a'ErF&'F(eFyG*eLayLiv M<dMi'Ni$Nti,NyP?tP&dPos.P`PutyRi=ScribeS tSignSkSpair/royTailTe@VelopVi)Vo>3AgramAlAm#dAryCeE'lEtFf G.$Gn.yLemmaNn NosaurRe@RtSag*eScov Sea'ShSmi[S%d Splay/<)V tVideV%)Zzy5Ct%Cum|G~Lph(Ma(Na>NkeyN%OrSeUb!Ve_ftAg#AmaA,-AwEamE[IftIllInkIpI=OpUmY2CkMbNeR(g/T^Ty1Arf1Nam-:G G!RlyRnR`Sily/Sy1HoOlogyOnomy0GeItUca>1F%t0G1GhtTh 2BowD E@r-Eg<tEm|Eph<tEvat%I>Se0B?kBodyBra)Er+Ot]PloyPow Pty0Ab!A@DD![D%'EmyErgyF%)Ga+G(eH<)JoyLi,OughR-hRollSu*T Ti*TryVelope1Isode0U$Uip0AA'OdeOs]R%Upt0CapeSayS&)Ta>0Ern$H-s1Id&)IlOkeOl=1A@Amp!Ce[Ch<+C.eCludeCu'Ecu>Erci'Hau,Hib.I!I,ItOt-P<dPe@Pi*Pla(Po'P*[T&dTra0EEbrow:Br-CeCultyDeIntI`~L'MeMilyMousNNcyNtasyRmSh]TT$Th TigueUltV%.e3Atu*Bru?yD $EEdElMa!N)/iv$T^V W3B Ct]EldGu*LeLmLt N$NdNeNg NishReRmR,Sc$ShTT}[X_gAmeAshAtAv%EeIghtIpOatO{O%Ow UidUshY_mCusGIlLd~owOdOtR)Re,R+tRkRtu}RumRw?dSsil/ UndX_gi!AmeEqu|EshI&dIn+OgOntO,OwnOz&U.2ElNNnyRna)RyTu*:D+tInLaxy~ yMePRa+Rba+Rd&Rl-Rm|SSpTeTh U+Ze3N $NiusN*Nt!Nu(e/u*2O,0AntFtGg!Ng RaffeRlVe_dAn)A*A[IdeImp'ObeOomOryO=OwUe_tDde[LdOdO'RillaSpelSsipV nWn_bA)A(AntApeA[Av.yEatE&IdIefItOc yOupOwUnt_rdE[IdeIltIt?N3M:B.IrLfMm M, NdPpyRb%RdRshR=,TVeWkZ?d3AdAl`ArtAvyD+hogIght~oLmetLpNRo3Dd&Gh~NtPRe/%y5BbyCkeyLdLeLiday~owMeNeyOdPeRnRr%R'Sp.$/TelUrV 5BGeM<Mb!M%Nd*dNgryNtRd!RryRtSb<d3Brid:1EOn0EaEntifyLe2N%e4LLeg$L}[0A+Ita>M&'Mu}Pa@Po'Pro=Pul'0ChCludeComeC*a'DexD-a>Do%Du,ryF<tFl-tF%mHa!H .Iti$Je@JuryMa>N Noc|PutQuiryS<eSe@SideSpi*/$lTa@T e,ToVe,V.eVol=3On0L<dOla>Sue0Em1Ory:CketGu?RZz3AlousAns~yWel9BInKeUr}yY5D+I)MpNg!Ni%Nk/:Ng?oo3EnEpT^upY3CkDD}yNdNgdomSsTT^&TeTt&Wi4EeIfeO{Ow:BBelB%Dd DyKeMpNgua+PtopR+T T(UghUndryVaWWnWsu.Y Zy3Ad AfArnA=Ctu*FtGG$G&dIsu*M#NdNg`NsOp?dSs#Tt Vel3ArB tyBr?yC&'FeFtGhtKeMbM.NkOnQuid/Tt!VeZ?d5AdAnB, C$CkG-NelyNgOpTt yUdUn+VeY$5CkyGga+Mb N?N^Xury3R-s:Ch(eDG-G}tIdIlInJ%KeMm$NNa+Nda>NgoNs]Nu$P!Rb!R^Rg(R(eRketRria+SkSs/ T^T i$ThTrixTt XimumZe3AdowAnAsu*AtCh<-D$DiaLodyLtMb M%yNt]NuRcyR+R.RryShSsa+T$Thod3Dd!DnightLk~]M-NdNimumN%Nu>Rac!Rr%S ySs/akeXXedXtu*5Bi!DelDifyMM|N.%NkeyN, N`OnR$ReRn(gSqu.oTh T]T%Unta(U'VeVie5ChFf(LeLtiplySc!SeumShroomS-/Tu$3Self/ yTh:I=MePk(Rrow/yT]Tu*3ArCkEdGati=G!@I` PhewR=/TTw%kUtr$V WsXt3CeGht5B!I'M(eeOd!Rm$R`SeTab!TeTh(gTi)VelW5C!?Mb R'T:K0EyJe@Li+Scu*S =Ta(Vious0CurE<Tob 0Or1FF Fi)T&2L1Ay0DI=Ymp-0It0CeEI#L(eLy1EnEraIn]Po'T]1An+B.Ch?dD D(?yG<I|Ig($Ph<0Tr-h0H 0Tdo%T TputTside0AlEnEr0NN 0Yg&0/ 0O}:CtDd!GeIrLa)LmNdaNelN-N` P RadeR|RkRrotRtySsT^ThTi|TrolTt nU'VeYm|3A)AnutArAs<tL-<NN$tyNcilOp!Pp Rfe@Rm.Rs#T2O}OtoRa'Ys-$0AnoCn-Ctu*E)GGe#~LotNkO} Pe/olT^Zza_)A}tA,-A>AyEa'Ed+U{UgUn+2EmEtIntL?LeLi)NdNyOlPul?Rt]S.]Ssib!/TatoTt yV tyWd W _@i)Ai'Ed-tEf Epa*Es|EttyEv|I)IdeIm?yIntI%.yIs#Iva>IzeOb!mO)[Odu)Of.OgramOje@Omo>OofOp tyOsp O>@OudOvide2Bl-Dd(g~LpL'Mpk(N^PilPpyR^a'R.yRpo'R'ShTZz!3Ramid:99Al.yAntumArt E,]I{ItIzO>:Bb.Cco#CeCkD?DioIlInI'~yMpN^NdomN+PidReTeTh V&WZ%3AdyAlAs#BelBuildC$lCei=CipeC%dCyc!Du)F!@F%mFu'G]G*tGul?Je@LaxLea'LiefLyMa(Memb M(dMo=Nd NewNtOp&PairPeatPla)P%tQui*ScueSemb!Si,Sour)Sp#'SultTi*T*atTurnUn]Ve$ViewW?d2Y`m0BBb#CeChDeD+F!GhtGidNgOtPp!SkTu$V$V 5AdA,BotBu,CketM<)OfOkieOmSeTa>UghUndU>Y$5Bb DeGLeNNwayR$:DDd!D}[FeIlLadLm#L#LtLu>MeMp!NdTisfyToshiU)Usa+VeY1A!AnA*Att E}HemeHoolI&)I[%sOrp]OutRapRe&RiptRub1AAr^As#AtC#dC*tCt]Cur.yEdEkGm|Le@~M(?Ni%N'Nt&)RiesRvi)Ss]Tt!TupV&_dowAftAllowA*EdEllEriffIeldIftI}IpIv O{OeOotOpOrtOuld O=RimpRugUff!Y0Bl(gCkDeE+GhtGnL|Lk~yLv Mil?Mp!N)NgR&/ Tua>XZe1A>Et^IIllInIrtUll0AbAmEepEnd I)IdeIghtImOg<OtOwUsh0AllArtI!OkeOo`0A{AkeApIffOw0ApCc Ci$CkDaFtL?Ldi LidLut]L=Me#eNgOnRryRtUlUndUpUr)U`0A)A*Ati$AwnEakEci$EedEllEndH eI)Id IkeInIr.L.OilOns%O#OrtOtRayReadR(gY0Ua*UeezeUir*l_b!AdiumAffA+AirsAmpAndArtA>AyEakEelEmEpE*oI{IllIngO{Oma^O}OolOryO=Ra>gyReetRikeR#gRugg!Ud|UffUmb!Y!0Bje@Bm.BwayC)[ChDd&Ff G?G+,ItMm NNnyN'tP PplyP*meReRfa)R+Rpri'RroundR=ySpe@/a(1AllowAmpApArmE?EetIftImIngIt^Ord1MbolMptomRup/em:B!Ck!GIlL|LkNkPeR+tSk/eTtooXi3A^Am~NN<tNnisNtRm/Xt_nkAtEmeEnE%yE*EyIngIsOughtReeRi=RowUmbUnd 0CketDeG LtMb MeNyPRedSsueT!5A,BaccoDayDdl EGe` I!tK&MatoM%rowNeNgueNightOlO`PP-Pp!R^RnadoRtoi'SsT$Uri,W?dW WnY_{AdeAff-Ag-A(Ansf ApAshA=lAyEatEeEndI$IbeI{Igg ImIpOphyOub!U{UeUlyUmpetU,U`Y2BeIt]Mb!NaN}lRkeyRnRt!1El=EntyI)InI,O1PeP-$:5Ly5B*lla0Ab!Awa*C!Cov D DoFairFoldHappyIf%mIqueItIv 'KnownLo{TilUsu$Veil1Da>GradeHoldOnP Set1B<Ge0A+EEdEfulE![U$0Il.y:C<tCuumGueLidL!yL=NNishP%Rious/Ult3H-!L=tNd%Ntu*NueRbRifyRs]RyS'lT <3Ab!Br<tCiousCt%yDeoEw~a+Nta+Ol(Rtu$RusSaS.Su$T$Vid5C$I)IdLc<oLumeTeYa+:GeG#ItLk~LnutNtRfa*RmRri%ShSp/eT VeY3Al`Ap#ArA'lA` BDd(gEk&dIrdLcome/T_!AtEatEelEnE*IpIsp 0DeD`FeLd~NNdowNeNgNkNn Nt ReSdomSeShT}[5LfM<Nd OdOlRdRkRldRryR`_pE{E,!I,I>Ong::Rd3Ar~ow9UUngU`:3BraRo9NeO",
    cm = "0x3c8acc1e7b08d8e76f9fda015ef48dc8c710a73cb7e0f77b2c18a9b5a7adde60",
    Gl = null,
    ln = class r extends M0 {
      constructor() {
        super("en", om, cm);
      }
      static wordlist() {
        return (Gl == null && (Gl = new r()), Gl);
      }
    };
  function Lx(r) {
    return (((1 << r) - 1) << (8 - r)) & 255;
  }
  function fm(r) {
    return ((1 << r) - 1) & 255;
  }
  function _l(r, e) {
    (ui("NFKD"), e == null && (e = ln.wordlist()));
    let t = e.split(r);
    x(
      t.length % 3 === 0 && t.length >= 12 && t.length <= 24,
      "invalid mnemonic length",
      "mnemonic",
      "[ REDACTED ]",
    );
    let n = new Uint8Array(Math.ceil((11 * t.length) / 8)),
      s = 0;
    for (let f = 0; f < t.length; f++) {
      let u = e.getWordIndex(t[f].normalize("NFKD"));
      x(
        u >= 0,
        `invalid mnemonic word at index ${f}`,
        "mnemonic",
        "[ REDACTED ]",
      );
      for (let d = 0; d < 11; d++)
        (u & (1 << (10 - d)) && (n[s >> 3] |= 1 << (7 - (s % 8))), s++);
    }
    let i = (32 * t.length) / 3,
      a = t.length / 3,
      o = Lx(a),
      c = Q(Xe(n.slice(0, i / 8)))[0] & o;
    return (
      x(
        c === (n[n.length - 1] & o),
        "invalid mnemonic checksum",
        "mnemonic",
        "[ REDACTED ]",
      ),
      D(n.slice(0, i / 8))
    );
  }
  function Vl(r, e) {
    (x(
      r.length % 4 === 0 && r.length >= 16 && r.length <= 32,
      "invalid entropy size",
      "entropy",
      "[ REDACTED ]",
    ),
      e == null && (e = ln.wordlist()));
    let t = [0],
      n = 11;
    for (let a = 0; a < r.length; a++)
      n > 8
        ? ((t[t.length - 1] <<= 8), (t[t.length - 1] |= r[a]), (n -= 8))
        : ((t[t.length - 1] <<= n),
          (t[t.length - 1] |= r[a] >> (8 - n)),
          t.push(r[a] & fm(8 - n)),
          (n += 3));
    let s = r.length / 4,
      i = parseInt(Xe(r).substring(2, 4), 16) & Lx(s);
    return (
      (t[t.length - 1] <<= s),
      (t[t.length - 1] |= i >> (8 - s)),
      e.join(t.map((a) => e.getWord(a)))
    );
  }
  var Ql = {},
    ts = class r {
      constructor(e, t, n, s, i) {
        g(this, "phrase");
        g(this, "password");
        g(this, "wordlist");
        g(this, "entropy");
        (s == null && (s = ""),
          i == null && (i = ln.wordlist()),
          Ze(e, Ql, "Mnemonic"),
          J(this, { phrase: n, password: s, wordlist: i, entropy: t }));
      }
      computeSeed() {
        let e = Be("mnemonic" + this.password, "NFKD");
        return Ut(Be(this.phrase, "NFKD"), e, 2048, 64, "sha512");
      }
      static fromPhrase(e, t, n) {
        let s = _l(e, n);
        return ((e = Vl(Q(s), n)), new r(Ql, s, e, t, n));
      }
      static fromEntropy(e, t, n) {
        let s = Q(e, "entropy"),
          i = Vl(s, n);
        return new r(Ql, D(s), i, t, n);
      }
      static entropyToPhrase(e, t) {
        let n = Q(e, "entropy");
        return Vl(n, t);
      }
      static phraseToEntropy(e, t) {
        return _l(e, t);
      }
      static isValidMnemonic(e, t) {
        try {
          return (_l(e, t), !0);
        } catch {}
        return !1;
      }
    };
  var Ye = function (r, e, t, n) {
      if (t === "a" && !n)
        throw new TypeError("Private accessor was defined without a getter");
      if (typeof e == "function" ? r !== e || !n : !e.has(r))
        throw new TypeError(
          "Cannot read private member from an object whose class did not declare it",
        );
      return t === "m" ? n : t === "a" ? n.call(r) : n ? n.value : e.get(r);
    },
    Kl = function (r, e, t, n, s) {
      if (n === "m") throw new TypeError("Private method is not writable");
      if (n === "a" && !s)
        throw new TypeError("Private accessor was defined without a setter");
      if (typeof e == "function" ? r !== e || !s : !e.has(r))
        throw new TypeError(
          "Cannot write private member to an object whose class did not declare it",
        );
      return (n === "a" ? s.call(r, t) : s ? (s.value = t) : e.set(r, t), t);
    },
    H0,
    Wt,
    Ir,
    lm = { 16: 10, 24: 12, 32: 14 },
    um = [
      1, 2, 4, 8, 16, 32, 64, 128, 27, 54, 108, 216, 171, 77, 154, 47, 94, 188,
      99, 198, 151, 53, 106, 212, 179, 125, 250, 239, 197, 145,
    ],
    zt = [
      99, 124, 119, 123, 242, 107, 111, 197, 48, 1, 103, 43, 254, 215, 171, 118,
      202, 130, 201, 125, 250, 89, 71, 240, 173, 212, 162, 175, 156, 164, 114,
      192, 183, 253, 147, 38, 54, 63, 247, 204, 52, 165, 229, 241, 113, 216, 49,
      21, 4, 199, 35, 195, 24, 150, 5, 154, 7, 18, 128, 226, 235, 39, 178, 117,
      9, 131, 44, 26, 27, 110, 90, 160, 82, 59, 214, 179, 41, 227, 47, 132, 83,
      209, 0, 237, 32, 252, 177, 91, 106, 203, 190, 57, 74, 76, 88, 207, 208,
      239, 170, 251, 67, 77, 51, 133, 69, 249, 2, 127, 80, 60, 159, 168, 81,
      163, 64, 143, 146, 157, 56, 245, 188, 182, 218, 33, 16, 255, 243, 210,
      205, 12, 19, 236, 95, 151, 68, 23, 196, 167, 126, 61, 100, 93, 25, 115,
      96, 129, 79, 220, 34, 42, 144, 136, 70, 238, 184, 20, 222, 94, 11, 219,
      224, 50, 58, 10, 73, 6, 36, 92, 194, 211, 172, 98, 145, 149, 228, 121,
      231, 200, 55, 109, 141, 213, 78, 169, 108, 86, 244, 234, 101, 122, 174, 8,
      186, 120, 37, 46, 28, 166, 180, 198, 232, 221, 116, 31, 75, 189, 139, 138,
      112, 62, 181, 102, 72, 3, 246, 14, 97, 53, 87, 185, 134, 193, 29, 158,
      225, 248, 152, 17, 105, 217, 142, 148, 155, 30, 135, 233, 206, 85, 40,
      223, 140, 161, 137, 13, 191, 230, 66, 104, 65, 153, 45, 15, 176, 84, 187,
      22,
    ],
    F0 = [
      82, 9, 106, 213, 48, 54, 165, 56, 191, 64, 163, 158, 129, 243, 215, 251,
      124, 227, 57, 130, 155, 47, 255, 135, 52, 142, 67, 68, 196, 222, 233, 203,
      84, 123, 148, 50, 166, 194, 35, 61, 238, 76, 149, 11, 66, 250, 195, 78, 8,
      46, 161, 102, 40, 217, 36, 178, 118, 91, 162, 73, 109, 139, 209, 37, 114,
      248, 246, 100, 134, 104, 152, 22, 212, 164, 92, 204, 93, 101, 182, 146,
      108, 112, 72, 80, 253, 237, 185, 218, 94, 21, 70, 87, 167, 141, 157, 132,
      144, 216, 171, 0, 140, 188, 211, 10, 247, 228, 88, 5, 184, 179, 69, 6,
      208, 44, 30, 143, 202, 63, 15, 2, 193, 175, 189, 3, 1, 19, 138, 107, 58,
      145, 17, 65, 79, 103, 220, 234, 151, 242, 207, 206, 240, 180, 230, 115,
      150, 172, 116, 34, 231, 173, 53, 133, 226, 249, 55, 232, 28, 117, 223,
      110, 71, 241, 26, 113, 29, 41, 197, 137, 111, 183, 98, 14, 170, 24, 190,
      27, 252, 86, 62, 75, 198, 210, 121, 32, 154, 219, 192, 254, 120, 205, 90,
      244, 31, 221, 168, 51, 136, 7, 199, 49, 177, 18, 16, 89, 39, 128, 236, 95,
      96, 81, 127, 169, 25, 181, 74, 13, 45, 229, 122, 159, 147, 201, 156, 239,
      160, 224, 59, 77, 174, 42, 245, 176, 200, 235, 187, 60, 131, 83, 153, 97,
      23, 43, 4, 126, 186, 119, 214, 38, 225, 105, 20, 99, 85, 33, 12, 125,
    ],
    dm = [
      3328402341, 4168907908, 4000806809, 4135287693, 4294111757, 3597364157,
      3731845041, 2445657428, 1613770832, 33620227, 3462883241, 1445669757,
      3892248089, 3050821474, 1303096294, 3967186586, 2412431941, 528646813,
      2311702848, 4202528135, 4026202645, 2992200171, 2387036105, 4226871307,
      1101901292, 3017069671, 1604494077, 1169141738, 597466303, 1403299063,
      3832705686, 2613100635, 1974974402, 3791519004, 1033081774, 1277568618,
      1815492186, 2118074177, 4126668546, 2211236943, 1748251740, 1369810420,
      3521504564, 4193382664, 3799085459, 2883115123, 1647391059, 706024767,
      134480908, 2512897874, 1176707941, 2646852446, 806885416, 932615841,
      168101135, 798661301, 235341577, 605164086, 461406363, 3756188221,
      3454790438, 1311188841, 2142417613, 3933566367, 302582043, 495158174,
      1479289972, 874125870, 907746093, 3698224818, 3025820398, 1537253627,
      2756858614, 1983593293, 3084310113, 2108928974, 1378429307, 3722699582,
      1580150641, 327451799, 2790478837, 3117535592, 0, 3253595436, 1075847264,
      3825007647, 2041688520, 3059440621, 3563743934, 2378943302, 1740553945,
      1916352843, 2487896798, 2555137236, 2958579944, 2244988746, 3151024235,
      3320835882, 1336584933, 3992714006, 2252555205, 2588757463, 1714631509,
      293963156, 2319795663, 3925473552, 67240454, 4269768577, 2689618160,
      2017213508, 631218106, 1269344483, 2723238387, 1571005438, 2151694528,
      93294474, 1066570413, 563977660, 1882732616, 4059428100, 1673313503,
      2008463041, 2950355573, 1109467491, 537923632, 3858759450, 4260623118,
      3218264685, 2177748300, 403442708, 638784309, 3287084079, 3193921505,
      899127202, 2286175436, 773265209, 2479146071, 1437050866, 4236148354,
      2050833735, 3362022572, 3126681063, 840505643, 3866325909, 3227541664,
      427917720, 2655997905, 2749160575, 1143087718, 1412049534, 999329963,
      193497219, 2353415882, 3354324521, 1807268051, 672404540, 2816401017,
      3160301282, 369822493, 2916866934, 3688947771, 1681011286, 1949973070,
      336202270, 2454276571, 201721354, 1210328172, 3093060836, 2680341085,
      3184776046, 1135389935, 3294782118, 965841320, 831886756, 3554993207,
      4068047243, 3588745010, 2345191491, 1849112409, 3664604599, 26054028,
      2983581028, 2622377682, 1235855840, 3630984372, 2891339514, 4092916743,
      3488279077, 3395642799, 4101667470, 1202630377, 268961816, 1874508501,
      4034427016, 1243948399, 1546530418, 941366308, 1470539505, 1941222599,
      2546386513, 3421038627, 2715671932, 3899946140, 1042226977, 2521517021,
      1639824860, 227249030, 260737669, 3765465232, 2084453954, 1907733956,
      3429263018, 2420656344, 100860677, 4160157185, 470683154, 3261161891,
      1781871967, 2924959737, 1773779408, 394692241, 2579611992, 974986535,
      664706745, 3655459128, 3958962195, 731420851, 571543859, 3530123707,
      2849626480, 126783113, 865375399, 765172662, 1008606754, 361203602,
      3387549984, 2278477385, 2857719295, 1344809080, 2782912378, 59542671,
      1503764984, 160008576, 437062935, 1707065306, 3622233649, 2218934982,
      3496503480, 2185314755, 697932208, 1512910199, 504303377, 2075177163,
      2824099068, 1841019862, 739644986,
    ],
    hm = [
      2781242211, 2230877308, 2582542199, 2381740923, 234877682, 3184946027,
      2984144751, 1418839493, 1348481072, 50462977, 2848876391, 2102799147,
      434634494, 1656084439, 3863849899, 2599188086, 1167051466, 2636087938,
      1082771913, 2281340285, 368048890, 3954334041, 3381544775, 201060592,
      3963727277, 1739838676, 4250903202, 3930435503, 3206782108, 4149453988,
      2531553906, 1536934080, 3262494647, 484572669, 2923271059, 1783375398,
      1517041206, 1098792767, 49674231, 1334037708, 1550332980, 4098991525,
      886171109, 150598129, 2481090929, 1940642008, 1398944049, 1059722517,
      201851908, 1385547719, 1699095331, 1587397571, 674240536, 2704774806,
      252314885, 3039795866, 151914247, 908333586, 2602270848, 1038082786,
      651029483, 1766729511, 3447698098, 2682942837, 454166793, 2652734339,
      1951935532, 775166490, 758520603, 3000790638, 4004797018, 4217086112,
      4137964114, 1299594043, 1639438038, 3464344499, 2068982057, 1054729187,
      1901997871, 2534638724, 4121318227, 1757008337, 0, 750906861, 1614815264,
      535035132, 3363418545, 3988151131, 3201591914, 1183697867, 3647454910,
      1265776953, 3734260298, 3566750796, 3903871064, 1250283471, 1807470800,
      717615087, 3847203498, 384695291, 3313910595, 3617213773, 1432761139,
      2484176261, 3481945413, 283769337, 100925954, 2180939647, 4037038160,
      1148730428, 3123027871, 3813386408, 4087501137, 4267549603, 3229630528,
      2315620239, 2906624658, 3156319645, 1215313976, 82966005, 3747855548,
      3245848246, 1974459098, 1665278241, 807407632, 451280895, 251524083,
      1841287890, 1283575245, 337120268, 891687699, 801369324, 3787349855,
      2721421207, 3431482436, 959321879, 1469301956, 4065699751, 2197585534,
      1199193405, 2898814052, 3887750493, 724703513, 2514908019, 2696962144,
      2551808385, 3516813135, 2141445340, 1715741218, 2119445034, 2872807568,
      2198571144, 3398190662, 700968686, 3547052216, 1009259540, 2041044702,
      3803995742, 487983883, 1991105499, 1004265696, 1449407026, 1316239930,
      504629770, 3683797321, 168560134, 1816667172, 3837287516, 1570751170,
      1857934291, 4014189740, 2797888098, 2822345105, 2754712981, 936633572,
      2347923833, 852879335, 1133234376, 1500395319, 3084545389, 2348912013,
      1689376213, 3533459022, 3762923945, 3034082412, 4205598294, 133428468,
      634383082, 2949277029, 2398386810, 3913789102, 403703816, 3580869306,
      2297460856, 1867130149, 1918643758, 607656988, 4049053350, 3346248884,
      1368901318, 600565992, 2090982877, 2632479860, 557719327, 3717614411,
      3697393085, 2249034635, 2232388234, 2430627952, 1115438654, 3295786421,
      2865522278, 3633334344, 84280067, 33027830, 303828494, 2747425121,
      1600795957, 4188952407, 3496589753, 2434238086, 1486471617, 658119965,
      3106381470, 953803233, 334231800, 3005978776, 857870609, 3151128937,
      1890179545, 2298973838, 2805175444, 3056442267, 574365214, 2450884487,
      550103529, 1233637070, 4289353045, 2018519080, 2057691103, 2399374476,
      4166623649, 2148108681, 387583245, 3664101311, 836232934, 3330556482,
      3100665960, 3280093505, 2955516313, 2002398509, 287182607, 3413881008,
      4238890068, 3597515707, 975967766,
    ],
    xm = [
      1671808611, 2089089148, 2006576759, 2072901243, 4061003762, 1807603307,
      1873927791, 3310653893, 810573872, 16974337, 1739181671, 729634347,
      4263110654, 3613570519, 2883997099, 1989864566, 3393556426, 2191335298,
      3376449993, 2106063485, 4195741690, 1508618841, 1204391495, 4027317232,
      2917941677, 3563566036, 2734514082, 2951366063, 2629772188, 2767672228,
      1922491506, 3227229120, 3082974647, 4246528509, 2477669779, 644500518,
      911895606, 1061256767, 4144166391, 3427763148, 878471220, 2784252325,
      3845444069, 4043897329, 1905517169, 3631459288, 827548209, 356461077,
      67897348, 3344078279, 593839651, 3277757891, 405286936, 2527147926,
      84871685, 2595565466, 118033927, 305538066, 2157648768, 3795705826,
      3945188843, 661212711, 2999812018, 1973414517, 152769033, 2208177539,
      745822252, 439235610, 455947803, 1857215598, 1525593178, 2700827552,
      1391895634, 994932283, 3596728278, 3016654259, 695947817, 3812548067,
      795958831, 2224493444, 1408607827, 3513301457, 0, 3979133421, 543178784,
      4229948412, 2982705585, 1542305371, 1790891114, 3410398667, 3201918910,
      961245753, 1256100938, 1289001036, 1491644504, 3477767631, 3496721360,
      4012557807, 2867154858, 4212583931, 1137018435, 1305975373, 861234739,
      2241073541, 1171229253, 4178635257, 33948674, 2139225727, 1357946960,
      1011120188, 2679776671, 2833468328, 1374921297, 2751356323, 1086357568,
      2408187279, 2460827538, 2646352285, 944271416, 4110742005, 3168756668,
      3066132406, 3665145818, 560153121, 271589392, 4279952895, 4077846003,
      3530407890, 3444343245, 202643468, 322250259, 3962553324, 1608629855,
      2543990167, 1154254916, 389623319, 3294073796, 2817676711, 2122513534,
      1028094525, 1689045092, 1575467613, 422261273, 1939203699, 1621147744,
      2174228865, 1339137615, 3699352540, 577127458, 712922154, 2427141008,
      2290289544, 1187679302, 3995715566, 3100863416, 339486740, 3732514782,
      1591917662, 186455563, 3681988059, 3762019296, 844522546, 978220090,
      169743370, 1239126601, 101321734, 611076132, 1558493276, 3260915650,
      3547250131, 2901361580, 1655096418, 2443721105, 2510565781, 3828863972,
      2039214713, 3878868455, 3359869896, 928607799, 1840765549, 2374762893,
      3580146133, 1322425422, 2850048425, 1823791212, 1459268694, 4094161908,
      3928346602, 1706019429, 2056189050, 2934523822, 135794696, 3134549946,
      2022240376, 628050469, 779246638, 472135708, 2800834470, 3032970164,
      3327236038, 3894660072, 3715932637, 1956440180, 522272287, 1272813131,
      3185336765, 2340818315, 2323976074, 1888542832, 1044544574, 3049550261,
      1722469478, 1222152264, 50660867, 4127324150, 236067854, 1638122081,
      895445557, 1475980887, 3117443513, 2257655686, 3243809217, 489110045,
      2662934430, 3778599393, 4162055160, 2561878936, 288563729, 1773916777,
      3648039385, 2391345038, 2493985684, 2612407707, 505560094, 2274497927,
      3911240169, 3460925390, 1442818645, 678973480, 3749357023, 2358182796,
      2717407649, 2306869641, 219617805, 3218761151, 3862026214, 1120306242,
      1756942440, 1103331905, 2578459033, 762796589, 252780047, 2966125488,
      1425844308, 3151392187, 372911126,
    ],
    pm = [
      1667474886, 2088535288, 2004326894, 2071694838, 4075949567, 1802223062,
      1869591006, 3318043793, 808472672, 16843522, 1734846926, 724270422,
      4278065639, 3621216949, 2880169549, 1987484396, 3402253711, 2189597983,
      3385409673, 2105378810, 4210693615, 1499065266, 1195886990, 4042263547,
      2913856577, 3570689971, 2728590687, 2947541573, 2627518243, 2762274643,
      1920112356, 3233831835, 3082273397, 4261223649, 2475929149, 640051788,
      909531756, 1061110142, 4160160501, 3435941763, 875846760, 2779116625,
      3857003729, 4059105529, 1903268834, 3638064043, 825316194, 353713962,
      67374088, 3351728789, 589522246, 3284360861, 404236336, 2526454071,
      84217610, 2593830191, 117901582, 303183396, 2155911963, 3806477791,
      3958056653, 656894286, 2998062463, 1970642922, 151591698, 2206440989,
      741110872, 437923380, 454765878, 1852748508, 1515908788, 2694904667,
      1381168804, 993742198, 3604373943, 3014905469, 690584402, 3823320797,
      791638366, 2223281939, 1398011302, 3520161977, 0, 3991743681, 538992704,
      4244381667, 2981218425, 1532751286, 1785380564, 3419096717, 3200178535,
      960056178, 1246420628, 1280103576, 1482221744, 3486468741, 3503319995,
      4025428677, 2863326543, 4227536621, 1128514950, 1296947098, 859002214,
      2240123921, 1162203018, 4193849577, 33687044, 2139062782, 1347481760,
      1010582648, 2678045221, 2829640523, 1364325282, 2745433693, 1077985408,
      2408548869, 2459086143, 2644360225, 943212656, 4126475505, 3166494563,
      3065430391, 3671750063, 555836226, 269496352, 4294908645, 4092792573,
      3537006015, 3452783745, 202118168, 320025894, 3974901699, 1600119230,
      2543297077, 1145359496, 387397934, 3301201811, 2812801621, 2122220284,
      1027426170, 1684319432, 1566435258, 421079858, 1936954854, 1616945344,
      2172753945, 1330631070, 3705438115, 572679748, 707427924, 2425400123,
      2290647819, 1179044492, 4008585671, 3099120491, 336870440, 3739122087,
      1583276732, 185277718, 3688593069, 3772791771, 842159716, 976899700,
      168435220, 1229577106, 101059084, 606366792, 1549591736, 3267517855,
      3553849021, 2897014595, 1650632388, 2442242105, 2509612081, 3840161747,
      2038008818, 3890688725, 3368567691, 926374254, 1835907034, 2374863873,
      3587531953, 1313788572, 2846482505, 1819063512, 1448540844, 4109633523,
      3941213647, 1701162954, 2054852340, 2930698567, 134748176, 3132806511,
      2021165296, 623210314, 774795868, 471606328, 2795958615, 3031746419,
      3334885783, 3907527627, 3722280097, 1953799400, 522133822, 1263263126,
      3183336545, 2341176845, 2324333839, 1886425312, 1044267644, 3048588401,
      1718004428, 1212733584, 50529542, 4143317495, 235803164, 1633788866,
      892690282, 1465383342, 3115962473, 2256965911, 3250673817, 488449850,
      2661202215, 3789633753, 4177007595, 2560144171, 286339874, 1768537042,
      3654906025, 2391705863, 2492770099, 2610673197, 505291324, 2273808917,
      3924369609, 3469625735, 1431699370, 673740880, 3755965093, 2358021891,
      2711746649, 2307489801, 218961690, 3217021541, 3873845719, 1111672452,
      1751693520, 1094828930, 2576986153, 757954394, 252645662, 2964376443,
      1414855848, 3149649517, 370555436,
    ],
    bm = [
      1374988112, 2118214995, 437757123, 975658646, 1001089995, 530400753,
      2902087851, 1273168787, 540080725, 2910219766, 2295101073, 4110568485,
      1340463100, 3307916247, 641025152, 3043140495, 3736164937, 632953703,
      1172967064, 1576976609, 3274667266, 2169303058, 2370213795, 1809054150,
      59727847, 361929877, 3211623147, 2505202138, 3569255213, 1484005843,
      1239443753, 2395588676, 1975683434, 4102977912, 2572697195, 666464733,
      3202437046, 4035489047, 3374361702, 2110667444, 1675577880, 3843699074,
      2538681184, 1649639237, 2976151520, 3144396420, 4269907996, 4178062228,
      1883793496, 2403728665, 2497604743, 1383856311, 2876494627, 1917518562,
      3810496343, 1716890410, 3001755655, 800440835, 2261089178, 3543599269,
      807962610, 599762354, 33778362, 3977675356, 2328828971, 2809771154,
      4077384432, 1315562145, 1708848333, 101039829, 3509871135, 3299278474,
      875451293, 2733856160, 92987698, 2767645557, 193195065, 1080094634,
      1584504582, 3178106961, 1042385657, 2531067453, 3711829422, 1306967366,
      2438237621, 1908694277, 67556463, 1615861247, 429456164, 3602770327,
      2302690252, 1742315127, 2968011453, 126454664, 3877198648, 2043211483,
      2709260871, 2084704233, 4169408201, 0, 159417987, 841739592, 504459436,
      1817866830, 4245618683, 260388950, 1034867998, 908933415, 168810852,
      1750902305, 2606453969, 607530554, 202008497, 2472011535, 3035535058,
      463180190, 2160117071, 1641816226, 1517767529, 470948374, 3801332234,
      3231722213, 1008918595, 303765277, 235474187, 4069246893, 766945465,
      337553864, 1475418501, 2943682380, 4003061179, 2743034109, 4144047775,
      1551037884, 1147550661, 1543208500, 2336434550, 3408119516, 3069049960,
      3102011747, 3610369226, 1113818384, 328671808, 2227573024, 2236228733,
      3535486456, 2935566865, 3341394285, 496906059, 3702665459, 226906860,
      2009195472, 733156972, 2842737049, 294930682, 1206477858, 2835123396,
      2700099354, 1451044056, 573804783, 2269728455, 3644379585, 2362090238,
      2564033334, 2801107407, 2776292904, 3669462566, 1068351396, 742039012,
      1350078989, 1784663195, 1417561698, 4136440770, 2430122216, 775550814,
      2193862645, 2673705150, 1775276924, 1876241833, 3475313331, 3366754619,
      270040487, 3902563182, 3678124923, 3441850377, 1851332852, 3969562369,
      2203032232, 3868552805, 2868897406, 566021896, 4011190502, 3135740889,
      1248802510, 3936291284, 699432150, 832877231, 708780849, 3332740144,
      899835584, 1951317047, 4236429990, 3767586992, 866637845, 4043610186,
      1106041591, 2144161806, 395441711, 1984812685, 1139781709, 3433712980,
      3835036895, 2664543715, 1282050075, 3240894392, 1181045119, 2640243204,
      25965917, 4203181171, 4211818798, 3009879386, 2463879762, 3910161971,
      1842759443, 2597806476, 933301370, 1509430414, 3943906441, 3467192302,
      3076639029, 3776767469, 2051518780, 2631065433, 1441952575, 404016761,
      1942435775, 1408749034, 1610459739, 3745345300, 2017778566, 3400528769,
      3110650942, 941896748, 3265478751, 371049330, 3168937228, 675039627,
      4279080257, 967311729, 135050206, 3635733660, 1683407248, 2076935265,
      3576870512, 1215061108, 3501741890,
    ],
    gm = [
      1347548327, 1400783205, 3273267108, 2520393566, 3409685355, 4045380933,
      2880240216, 2471224067, 1428173050, 4138563181, 2441661558, 636813900,
      4233094615, 3620022987, 2149987652, 2411029155, 1239331162, 1730525723,
      2554718734, 3781033664, 46346101, 310463728, 2743944855, 3328955385,
      3875770207, 2501218972, 3955191162, 3667219033, 768917123, 3545789473,
      692707433, 1150208456, 1786102409, 2029293177, 1805211710, 3710368113,
      3065962831, 401639597, 1724457132, 3028143674, 409198410, 2196052529,
      1620529459, 1164071807, 3769721975, 2226875310, 486441376, 2499348523,
      1483753576, 428819965, 2274680428, 3075636216, 598438867, 3799141122,
      1474502543, 711349675, 129166120, 53458370, 2592523643, 2782082824,
      4063242375, 2988687269, 3120694122, 1559041666, 730517276, 2460449204,
      4042459122, 2706270690, 3446004468, 3573941694, 533804130, 2328143614,
      2637442643, 2695033685, 839224033, 1973745387, 957055980, 2856345839,
      106852767, 1371368976, 4181598602, 1033297158, 2933734917, 1179510461,
      3046200461, 91341917, 1862534868, 4284502037, 605657339, 2547432937,
      3431546947, 2003294622, 3182487618, 2282195339, 954669403, 3682191598,
      1201765386, 3917234703, 3388507166, 0, 2198438022, 1211247597, 2887651696,
      1315723890, 4227665663, 1443857720, 507358933, 657861945, 1678381017,
      560487590, 3516619604, 975451694, 2970356327, 261314535, 3535072918,
      2652609425, 1333838021, 2724322336, 1767536459, 370938394, 182621114,
      3854606378, 1128014560, 487725847, 185469197, 2918353863, 3106780840,
      3356761769, 2237133081, 1286567175, 3152976349, 4255350624, 2683765030,
      3160175349, 3309594171, 878443390, 1988838185, 3704300486, 1756818940,
      1673061617, 3403100636, 272786309, 1075025698, 545572369, 2105887268,
      4174560061, 296679730, 1841768865, 1260232239, 4091327024, 3960309330,
      3497509347, 1814803222, 2578018489, 4195456072, 575138148, 3299409036,
      446754879, 3629546796, 4011996048, 3347532110, 3252238545, 4270639778,
      915985419, 3483825537, 681933534, 651868046, 2755636671, 3828103837,
      223377554, 2607439820, 1649704518, 3270937875, 3901806776, 1580087799,
      4118987695, 3198115200, 2087309459, 2842678573, 3016697106, 1003007129,
      2802849917, 1860738147, 2077965243, 164439672, 4100872472, 32283319,
      2827177882, 1709610350, 2125135846, 136428751, 3874428392, 3652904859,
      3460984630, 3572145929, 3593056380, 2939266226, 824852259, 818324884,
      3224740454, 930369212, 2801566410, 2967507152, 355706840, 1257309336,
      4148292826, 243256656, 790073846, 2373340630, 1296297904, 1422699085,
      3756299780, 3818836405, 457992840, 3099667487, 2135319889, 77422314,
      1560382517, 1945798516, 788204353, 1521706781, 1385356242, 870912086,
      325965383, 2358957921, 2050466060, 2388260884, 2313884476, 4006521127,
      901210569, 3990953189, 1014646705, 1503449823, 1062597235, 2031621326,
      3212035895, 3931371469, 1533017514, 350174575, 2256028891, 2177544179,
      1052338372, 741876788, 1606591296, 1914052035, 213705253, 2334669897,
      1107234197, 1899603969, 3725069491, 2631447780, 2422494913, 1635502980,
      1893020342, 1950903388, 1120974935,
    ],
    mm = [
      2807058932, 1699970625, 2764249623, 1586903591, 1808481195, 1173430173,
      1487645946, 59984867, 4199882800, 1844882806, 1989249228, 1277555970,
      3623636965, 3419915562, 1149249077, 2744104290, 1514790577, 459744698,
      244860394, 3235995134, 1963115311, 4027744588, 2544078150, 4190530515,
      1608975247, 2627016082, 2062270317, 1507497298, 2200818878, 567498868,
      1764313568, 3359936201, 2305455554, 2037970062, 1047239e3, 1910319033,
      1337376481, 2904027272, 2892417312, 984907214, 1243112415, 830661914,
      861968209, 2135253587, 2011214180, 2927934315, 2686254721, 731183368,
      1750626376, 4246310725, 1820824798, 4172763771, 3542330227, 48394827,
      2404901663, 2871682645, 671593195, 3254988725, 2073724613, 145085239,
      2280796200, 2779915199, 1790575107, 2187128086, 472615631, 3029510009,
      4075877127, 3802222185, 4107101658, 3201631749, 1646252340, 4270507174,
      1402811438, 1436590835, 3778151818, 3950355702, 3963161475, 4020912224,
      2667994737, 273792366, 2331590177, 104699613, 95345982, 3175501286,
      2377486676, 1560637892, 3564045318, 369057872, 4213447064, 3919042237,
      1137477952, 2658625497, 1119727848, 2340947849, 1530455833, 4007360968,
      172466556, 266959938, 516552836, 0, 2256734592, 3980931627, 1890328081,
      1917742170, 4294704398, 945164165, 3575528878, 958871085, 3647212047,
      2787207260, 1423022939, 775562294, 1739656202, 3876557655, 2530391278,
      2443058075, 3310321856, 547512796, 1265195639, 437656594, 3121275539,
      719700128, 3762502690, 387781147, 218828297, 3350065803, 2830708150,
      2848461854, 428169201, 122466165, 3720081049, 1627235199, 648017665,
      4122762354, 1002783846, 2117360635, 695634755, 3336358691, 4234721005,
      4049844452, 3704280881, 2232435299, 574624663, 287343814, 612205898,
      1039717051, 840019705, 2708326185, 793451934, 821288114, 1391201670,
      3822090177, 376187827, 3113855344, 1224348052, 1679968233, 2361698556,
      1058709744, 752375421, 2431590963, 1321699145, 3519142200, 2734591178,
      188127444, 2177869557, 3727205754, 2384911031, 3215212461, 2648976442,
      2450346104, 3432737375, 1180849278, 331544205, 3102249176, 4150144569,
      2952102595, 2159976285, 2474404304, 766078933, 313773861, 2570832044,
      2108100632, 1668212892, 3145456443, 2013908262, 418672217, 3070356634,
      2594734927, 1852171925, 3867060991, 3473416636, 3907448597, 2614737639,
      919489135, 164948639, 2094410160, 2997825956, 590424639, 2486224549,
      1723872674, 3157750862, 3399941250, 3501252752, 3625268135, 2555048196,
      3673637356, 1343127501, 4130281361, 3599595085, 2957853679, 1297403050,
      81781910, 3051593425, 2283490410, 532201772, 1367295589, 3926170974,
      895287692, 1953757831, 1093597963, 492483431, 3528626907, 1446242576,
      1192455638, 1636604631, 209336225, 344873464, 1015671571, 669961897,
      3375740769, 3857572124, 2973530695, 3747192018, 1933530610, 3464042516,
      935293895, 3454686199, 2858115069, 1863638845, 3683022916, 4085369519,
      3292445032, 875313188, 1080017571, 3279033885, 621591778, 1233856572,
      2504130317, 24197544, 3017672716, 3835484340, 3247465558, 2220981195,
      3060847922, 1551124588, 1463996600,
    ],
    ym = [
      4104605777, 1097159550, 396673818, 660510266, 2875968315, 2638606623,
      4200115116, 3808662347, 821712160, 1986918061, 3430322568, 38544885,
      3856137295, 718002117, 893681702, 1654886325, 2975484382, 3122358053,
      3926825029, 4274053469, 796197571, 1290801793, 1184342925, 3556361835,
      2405426947, 2459735317, 1836772287, 1381620373, 3196267988, 1948373848,
      3764988233, 3385345166, 3263785589, 2390325492, 1480485785, 3111247143,
      3780097726, 2293045232, 548169417, 3459953789, 3746175075, 439452389,
      1362321559, 1400849762, 1685577905, 1806599355, 2174754046, 137073913,
      1214797936, 1174215055, 3731654548, 2079897426, 1943217067, 1258480242,
      529487843, 1437280870, 3945269170, 3049390895, 3313212038, 923313619,
      679998e3, 3215307299, 57326082, 377642221, 3474729866, 2041877159,
      133361907, 1776460110, 3673476453, 96392454, 878845905, 2801699524,
      777231668, 4082475170, 2330014213, 4142626212, 2213296395, 1626319424,
      1906247262, 1846563261, 562755902, 3708173718, 1040559837, 3871163981,
      1418573201, 3294430577, 114585348, 1343618912, 2566595609, 3186202582,
      1078185097, 3651041127, 3896688048, 2307622919, 425408743, 3371096953,
      2081048481, 1108339068, 2216610296, 0, 2156299017, 736970802, 292596766,
      1517440620, 251657213, 2235061775, 2933202493, 758720310, 265905162,
      1554391400, 1532285339, 908999204, 174567692, 1474760595, 4002861748,
      2610011675, 3234156416, 3693126241, 2001430874, 303699484, 2478443234,
      2687165888, 585122620, 454499602, 151849742, 2345119218, 3064510765,
      514443284, 4044981591, 1963412655, 2581445614, 2137062819, 19308535,
      1928707164, 1715193156, 4219352155, 1126790795, 600235211, 3992742070,
      3841024952, 836553431, 1669664834, 2535604243, 3323011204, 1243905413,
      3141400786, 4180808110, 698445255, 2653899549, 2989552604, 2253581325,
      3252932727, 3004591147, 1891211689, 2487810577, 3915653703, 4237083816,
      4030667424, 2100090966, 865136418, 1229899655, 953270745, 3399679628,
      3557504664, 4118925222, 2061379749, 3079546586, 2915017791, 983426092,
      2022837584, 1607244650, 2118541908, 2366882550, 3635996816, 972512814,
      3283088770, 1568718495, 3499326569, 3576539503, 621982671, 2895723464,
      410887952, 2623762152, 1002142683, 645401037, 1494807662, 2595684844,
      1335535747, 2507040230, 4293295786, 3167684641, 367585007, 3885750714,
      1865862730, 2668221674, 2960971305, 2763173681, 1059270954, 2777952454,
      2724642869, 1320957812, 2194319100, 2429595872, 2815956275, 77089521,
      3973773121, 3444575871, 2448830231, 1305906550, 4021308739, 2857194700,
      2516901860, 3518358430, 1787304780, 740276417, 1699839814, 1592394909,
      2352307457, 2272556026, 188821243, 1729977011, 3687994002, 274084841,
      3594982253, 3613494426, 2701949495, 4162096729, 322734571, 2837966542,
      1640576439, 484830689, 1202797690, 3537852828, 4067639125, 349075736,
      3342319475, 4157467219, 4255800159, 1030690015, 1155237496, 2951971274,
      1757691577, 607398968, 2738905026, 499347990, 3794078908, 1011452712,
      227885567, 2818666809, 213114376, 3034881240, 1455525988, 3414450555,
      850817237, 1817998408, 3092726480,
    ],
    wm = [
      0, 235474187, 470948374, 303765277, 941896748, 908933415, 607530554,
      708780849, 1883793496, 2118214995, 1817866830, 1649639237, 1215061108,
      1181045119, 1417561698, 1517767529, 3767586992, 4003061179, 4236429990,
      4069246893, 3635733660, 3602770327, 3299278474, 3400528769, 2430122216,
      2664543715, 2362090238, 2193862645, 2835123396, 2801107407, 3035535058,
      3135740889, 3678124923, 3576870512, 3341394285, 3374361702, 3810496343,
      3977675356, 4279080257, 4043610186, 2876494627, 2776292904, 3076639029,
      3110650942, 2472011535, 2640243204, 2403728665, 2169303058, 1001089995,
      899835584, 666464733, 699432150, 59727847, 226906860, 530400753,
      294930682, 1273168787, 1172967064, 1475418501, 1509430414, 1942435775,
      2110667444, 1876241833, 1641816226, 2910219766, 2743034109, 2976151520,
      3211623147, 2505202138, 2606453969, 2302690252, 2269728455, 3711829422,
      3543599269, 3240894392, 3475313331, 3843699074, 3943906441, 4178062228,
      4144047775, 1306967366, 1139781709, 1374988112, 1610459739, 1975683434,
      2076935265, 1775276924, 1742315127, 1034867998, 866637845, 566021896,
      800440835, 92987698, 193195065, 429456164, 395441711, 1984812685,
      2017778566, 1784663195, 1683407248, 1315562145, 1080094634, 1383856311,
      1551037884, 101039829, 135050206, 437757123, 337553864, 1042385657,
      807962610, 573804783, 742039012, 2531067453, 2564033334, 2328828971,
      2227573024, 2935566865, 2700099354, 3001755655, 3168937228, 3868552805,
      3902563182, 4203181171, 4102977912, 3736164937, 3501741890, 3265478751,
      3433712980, 1106041591, 1340463100, 1576976609, 1408749034, 2043211483,
      2009195472, 1708848333, 1809054150, 832877231, 1068351396, 766945465,
      599762354, 159417987, 126454664, 361929877, 463180190, 2709260871,
      2943682380, 3178106961, 3009879386, 2572697195, 2538681184, 2236228733,
      2336434550, 3509871135, 3745345300, 3441850377, 3274667266, 3910161971,
      3877198648, 4110568485, 4211818798, 2597806476, 2497604743, 2261089178,
      2295101073, 2733856160, 2902087851, 3202437046, 2968011453, 3936291284,
      3835036895, 4136440770, 4169408201, 3535486456, 3702665459, 3467192302,
      3231722213, 2051518780, 1951317047, 1716890410, 1750902305, 1113818384,
      1282050075, 1584504582, 1350078989, 168810852, 67556463, 371049330,
      404016761, 841739592, 1008918595, 775550814, 540080725, 3969562369,
      3801332234, 4035489047, 4269907996, 3569255213, 3669462566, 3366754619,
      3332740144, 2631065433, 2463879762, 2160117071, 2395588676, 2767645557,
      2868897406, 3102011747, 3069049960, 202008497, 33778362, 270040487,
      504459436, 875451293, 975658646, 675039627, 641025152, 2084704233,
      1917518562, 1615861247, 1851332852, 1147550661, 1248802510, 1484005843,
      1451044056, 933301370, 967311729, 733156972, 632953703, 260388950,
      25965917, 328671808, 496906059, 1206477858, 1239443753, 1543208500,
      1441952575, 2144161806, 1908694277, 1675577880, 1842759443, 3610369226,
      3644379585, 3408119516, 3307916247, 4011190502, 3776767469, 4077384432,
      4245618683, 2809771154, 2842737049, 3144396420, 3043140495, 2673705150,
      2438237621, 2203032232, 2370213795,
    ],
    Am = [
      0, 185469197, 370938394, 487725847, 741876788, 657861945, 975451694,
      824852259, 1483753576, 1400783205, 1315723890, 1164071807, 1950903388,
      2135319889, 1649704518, 1767536459, 2967507152, 3152976349, 2801566410,
      2918353863, 2631447780, 2547432937, 2328143614, 2177544179, 3901806776,
      3818836405, 4270639778, 4118987695, 3299409036, 3483825537, 3535072918,
      3652904859, 2077965243, 1893020342, 1841768865, 1724457132, 1474502543,
      1559041666, 1107234197, 1257309336, 598438867, 681933534, 901210569,
      1052338372, 261314535, 77422314, 428819965, 310463728, 3409685355,
      3224740454, 3710368113, 3593056380, 3875770207, 3960309330, 4045380933,
      4195456072, 2471224067, 2554718734, 2237133081, 2388260884, 3212035895,
      3028143674, 2842678573, 2724322336, 4138563181, 4255350624, 3769721975,
      3955191162, 3667219033, 3516619604, 3431546947, 3347532110, 2933734917,
      2782082824, 3099667487, 3016697106, 2196052529, 2313884476, 2499348523,
      2683765030, 1179510461, 1296297904, 1347548327, 1533017514, 1786102409,
      1635502980, 2087309459, 2003294622, 507358933, 355706840, 136428751,
      53458370, 839224033, 957055980, 605657339, 790073846, 2373340630,
      2256028891, 2607439820, 2422494913, 2706270690, 2856345839, 3075636216,
      3160175349, 3573941694, 3725069491, 3273267108, 3356761769, 4181598602,
      4063242375, 4011996048, 3828103837, 1033297158, 915985419, 730517276,
      545572369, 296679730, 446754879, 129166120, 213705253, 1709610350,
      1860738147, 1945798516, 2029293177, 1239331162, 1120974935, 1606591296,
      1422699085, 4148292826, 4233094615, 3781033664, 3931371469, 3682191598,
      3497509347, 3446004468, 3328955385, 2939266226, 2755636671, 3106780840,
      2988687269, 2198438022, 2282195339, 2501218972, 2652609425, 1201765386,
      1286567175, 1371368976, 1521706781, 1805211710, 1620529459, 2105887268,
      1988838185, 533804130, 350174575, 164439672, 46346101, 870912086,
      954669403, 636813900, 788204353, 2358957921, 2274680428, 2592523643,
      2441661558, 2695033685, 2880240216, 3065962831, 3182487618, 3572145929,
      3756299780, 3270937875, 3388507166, 4174560061, 4091327024, 4006521127,
      3854606378, 1014646705, 930369212, 711349675, 560487590, 272786309,
      457992840, 106852767, 223377554, 1678381017, 1862534868, 1914052035,
      2031621326, 1211247597, 1128014560, 1580087799, 1428173050, 32283319,
      182621114, 401639597, 486441376, 768917123, 651868046, 1003007129,
      818324884, 1503449823, 1385356242, 1333838021, 1150208456, 1973745387,
      2125135846, 1673061617, 1756818940, 2970356327, 3120694122, 2802849917,
      2887651696, 2637442643, 2520393566, 2334669897, 2149987652, 3917234703,
      3799141122, 4284502037, 4100872472, 3309594171, 3460984630, 3545789473,
      3629546796, 2050466060, 1899603969, 1814803222, 1730525723, 1443857720,
      1560382517, 1075025698, 1260232239, 575138148, 692707433, 878443390,
      1062597235, 243256656, 91341917, 409198410, 325965383, 3403100636,
      3252238545, 3704300486, 3620022987, 3874428392, 3990953189, 4042459122,
      4227665663, 2460449204, 2578018489, 2226875310, 2411029155, 3198115200,
      3046200461, 2827177882, 2743944855,
    ],
    vm = [
      0, 218828297, 437656594, 387781147, 875313188, 958871085, 775562294,
      590424639, 1750626376, 1699970625, 1917742170, 2135253587, 1551124588,
      1367295589, 1180849278, 1265195639, 3501252752, 3720081049, 3399941250,
      3350065803, 3835484340, 3919042237, 4270507174, 4085369519, 3102249176,
      3051593425, 2734591178, 2952102595, 2361698556, 2177869557, 2530391278,
      2614737639, 3145456443, 3060847922, 2708326185, 2892417312, 2404901663,
      2187128086, 2504130317, 2555048196, 3542330227, 3727205754, 3375740769,
      3292445032, 3876557655, 3926170974, 4246310725, 4027744588, 1808481195,
      1723872674, 1910319033, 2094410160, 1608975247, 1391201670, 1173430173,
      1224348052, 59984867, 244860394, 428169201, 344873464, 935293895,
      984907214, 766078933, 547512796, 1844882806, 1627235199, 2011214180,
      2062270317, 1507497298, 1423022939, 1137477952, 1321699145, 95345982,
      145085239, 532201772, 313773861, 830661914, 1015671571, 731183368,
      648017665, 3175501286, 2957853679, 2807058932, 2858115069, 2305455554,
      2220981195, 2474404304, 2658625497, 3575528878, 3625268135, 3473416636,
      3254988725, 3778151818, 3963161475, 4213447064, 4130281361, 3599595085,
      3683022916, 3432737375, 3247465558, 3802222185, 4020912224, 4172763771,
      4122762354, 3201631749, 3017672716, 2764249623, 2848461854, 2331590177,
      2280796200, 2431590963, 2648976442, 104699613, 188127444, 472615631,
      287343814, 840019705, 1058709744, 671593195, 621591778, 1852171925,
      1668212892, 1953757831, 2037970062, 1514790577, 1463996600, 1080017571,
      1297403050, 3673637356, 3623636965, 3235995134, 3454686199, 4007360968,
      3822090177, 4107101658, 4190530515, 2997825956, 3215212461, 2830708150,
      2779915199, 2256734592, 2340947849, 2627016082, 2443058075, 172466556,
      122466165, 273792366, 492483431, 1047239e3, 861968209, 612205898,
      695634755, 1646252340, 1863638845, 2013908262, 1963115311, 1446242576,
      1530455833, 1277555970, 1093597963, 1636604631, 1820824798, 2073724613,
      1989249228, 1436590835, 1487645946, 1337376481, 1119727848, 164948639,
      81781910, 331544205, 516552836, 1039717051, 821288114, 669961897,
      719700128, 2973530695, 3157750862, 2871682645, 2787207260, 2232435299,
      2283490410, 2667994737, 2450346104, 3647212047, 3564045318, 3279033885,
      3464042516, 3980931627, 3762502690, 4150144569, 4199882800, 3070356634,
      3121275539, 2904027272, 2686254721, 2200818878, 2384911031, 2570832044,
      2486224549, 3747192018, 3528626907, 3310321856, 3359936201, 3950355702,
      3867060991, 4049844452, 4234721005, 1739656202, 1790575107, 2108100632,
      1890328081, 1402811438, 1586903591, 1233856572, 1149249077, 266959938,
      48394827, 369057872, 418672217, 1002783846, 919489135, 567498868,
      752375421, 209336225, 24197544, 376187827, 459744698, 945164165,
      895287692, 574624663, 793451934, 1679968233, 1764313568, 2117360635,
      1933530610, 1343127501, 1560637892, 1243112415, 1192455638, 3704280881,
      3519142200, 3336358691, 3419915562, 3907448597, 3857572124, 4075877127,
      4294704398, 3029510009, 3113855344, 2927934315, 2744104290, 2159976285,
      2377486676, 2594734927, 2544078150,
    ],
    Em = [
      0, 151849742, 303699484, 454499602, 607398968, 758720310, 908999204,
      1059270954, 1214797936, 1097159550, 1517440620, 1400849762, 1817998408,
      1699839814, 2118541908, 2001430874, 2429595872, 2581445614, 2194319100,
      2345119218, 3034881240, 3186202582, 2801699524, 2951971274, 3635996816,
      3518358430, 3399679628, 3283088770, 4237083816, 4118925222, 4002861748,
      3885750714, 1002142683, 850817237, 698445255, 548169417, 529487843,
      377642221, 227885567, 77089521, 1943217067, 2061379749, 1640576439,
      1757691577, 1474760595, 1592394909, 1174215055, 1290801793, 2875968315,
      2724642869, 3111247143, 2960971305, 2405426947, 2253581325, 2638606623,
      2487810577, 3808662347, 3926825029, 4044981591, 4162096729, 3342319475,
      3459953789, 3576539503, 3693126241, 1986918061, 2137062819, 1685577905,
      1836772287, 1381620373, 1532285339, 1078185097, 1229899655, 1040559837,
      923313619, 740276417, 621982671, 439452389, 322734571, 137073913,
      19308535, 3871163981, 4021308739, 4104605777, 4255800159, 3263785589,
      3414450555, 3499326569, 3651041127, 2933202493, 2815956275, 3167684641,
      3049390895, 2330014213, 2213296395, 2566595609, 2448830231, 1305906550,
      1155237496, 1607244650, 1455525988, 1776460110, 1626319424, 2079897426,
      1928707164, 96392454, 213114376, 396673818, 514443284, 562755902,
      679998e3, 865136418, 983426092, 3708173718, 3557504664, 3474729866,
      3323011204, 4180808110, 4030667424, 3945269170, 3794078908, 2507040230,
      2623762152, 2272556026, 2390325492, 2975484382, 3092726480, 2738905026,
      2857194700, 3973773121, 3856137295, 4274053469, 4157467219, 3371096953,
      3252932727, 3673476453, 3556361835, 2763173681, 2915017791, 3064510765,
      3215307299, 2156299017, 2307622919, 2459735317, 2610011675, 2081048481,
      1963412655, 1846563261, 1729977011, 1480485785, 1362321559, 1243905413,
      1126790795, 878845905, 1030690015, 645401037, 796197571, 274084841,
      425408743, 38544885, 188821243, 3613494426, 3731654548, 3313212038,
      3430322568, 4082475170, 4200115116, 3780097726, 3896688048, 2668221674,
      2516901860, 2366882550, 2216610296, 3141400786, 2989552604, 2837966542,
      2687165888, 1202797690, 1320957812, 1437280870, 1554391400, 1669664834,
      1787304780, 1906247262, 2022837584, 265905162, 114585348, 499347990,
      349075736, 736970802, 585122620, 972512814, 821712160, 2595684844,
      2478443234, 2293045232, 2174754046, 3196267988, 3079546586, 2895723464,
      2777952454, 3537852828, 3687994002, 3234156416, 3385345166, 4142626212,
      4293295786, 3841024952, 3992742070, 174567692, 57326082, 410887952,
      292596766, 777231668, 660510266, 1011452712, 893681702, 1108339068,
      1258480242, 1343618912, 1494807662, 1715193156, 1865862730, 1948373848,
      2100090966, 2701949495, 2818666809, 3004591147, 3122358053, 2235061775,
      2352307457, 2535604243, 2653899549, 3915653703, 3764988233, 4219352155,
      4067639125, 3444575871, 3294430577, 3746175075, 3594982253, 836553431,
      953270745, 600235211, 718002117, 367585007, 484830689, 133361907,
      251657213, 2041877159, 1891211689, 1806599355, 1654886325, 1568718495,
      1418573201, 1335535747, 1184342925,
    ];
  function Jl(r) {
    let e = [];
    for (let t = 0; t < r.length; t += 4)
      e.push((r[t] << 24) | (r[t + 1] << 16) | (r[t + 2] << 8) | r[t + 3]);
    return e;
  }
  var Vo = class r {
    get key() {
      return Ye(this, H0, "f").slice();
    }
    constructor(e) {
      if (
        (H0.set(this, void 0),
        Wt.set(this, void 0),
        Ir.set(this, void 0),
        !(this instanceof r))
      )
        throw Error("AES must be instanitated with `new`");
      Kl(this, H0, new Uint8Array(e), "f");
      let t = lm[this.key.length];
      if (t == null)
        throw new TypeError("invalid key size (must be 16, 24 or 32 bytes)");
      (Kl(this, Ir, [], "f"), Kl(this, Wt, [], "f"));
      for (let u = 0; u <= t; u++)
        (Ye(this, Ir, "f").push([0, 0, 0, 0]),
          Ye(this, Wt, "f").push([0, 0, 0, 0]));
      let n = (t + 1) * 4,
        s = this.key.length / 4,
        i = Jl(this.key),
        a;
      for (let u = 0; u < s; u++)
        ((a = u >> 2),
          (Ye(this, Ir, "f")[a][u % 4] = i[u]),
          (Ye(this, Wt, "f")[t - a][u % 4] = i[u]));
      let o = 0,
        c = s,
        f;
      for (; c < n;) {
        if (
          ((f = i[s - 1]),
          (i[0] ^=
            (zt[(f >> 16) & 255] << 24) ^
            (zt[(f >> 8) & 255] << 16) ^
            (zt[f & 255] << 8) ^
            zt[(f >> 24) & 255] ^
            (um[o] << 24)),
          (o += 1),
          s != 8)
        )
          for (let b = 1; b < s; b++) i[b] ^= i[b - 1];
        else {
          for (let b = 1; b < s / 2; b++) i[b] ^= i[b - 1];
          ((f = i[s / 2 - 1]),
            (i[s / 2] ^=
              zt[f & 255] ^
              (zt[(f >> 8) & 255] << 8) ^
              (zt[(f >> 16) & 255] << 16) ^
              (zt[(f >> 24) & 255] << 24)));
          for (let b = s / 2 + 1; b < s; b++) i[b] ^= i[b - 1];
        }
        let u = 0,
          d,
          p;
        for (; u < s && c < n;)
          ((d = c >> 2),
            (p = c % 4),
            (Ye(this, Ir, "f")[d][p] = i[u]),
            (Ye(this, Wt, "f")[t - d][p] = i[u++]),
            c++);
      }
      for (let u = 1; u < t; u++)
        for (let d = 0; d < 4; d++)
          ((f = Ye(this, Wt, "f")[u][d]),
            (Ye(this, Wt, "f")[u][d] =
              wm[(f >> 24) & 255] ^
              Am[(f >> 16) & 255] ^
              vm[(f >> 8) & 255] ^
              Em[f & 255]));
    }
    encrypt(e) {
      if (e.length != 16)
        throw new TypeError("invalid plaintext size (must be 16 bytes)");
      let t = Ye(this, Ir, "f").length - 1,
        n = [0, 0, 0, 0],
        s = Jl(e);
      for (let o = 0; o < 4; o++) s[o] ^= Ye(this, Ir, "f")[0][o];
      for (let o = 1; o < t; o++) {
        for (let c = 0; c < 4; c++)
          n[c] =
            dm[(s[c] >> 24) & 255] ^
            hm[(s[(c + 1) % 4] >> 16) & 255] ^
            xm[(s[(c + 2) % 4] >> 8) & 255] ^
            pm[s[(c + 3) % 4] & 255] ^
            Ye(this, Ir, "f")[o][c];
        s = n.slice();
      }
      let i = new Uint8Array(16),
        a = 0;
      for (let o = 0; o < 4; o++)
        ((a = Ye(this, Ir, "f")[t][o]),
          (i[4 * o] = (zt[(s[o] >> 24) & 255] ^ (a >> 24)) & 255),
          (i[4 * o + 1] = (zt[(s[(o + 1) % 4] >> 16) & 255] ^ (a >> 16)) & 255),
          (i[4 * o + 2] = (zt[(s[(o + 2) % 4] >> 8) & 255] ^ (a >> 8)) & 255),
          (i[4 * o + 3] = (zt[s[(o + 3) % 4] & 255] ^ a) & 255));
      return i;
    }
    decrypt(e) {
      if (e.length != 16)
        throw new TypeError("invalid ciphertext size (must be 16 bytes)");
      let t = Ye(this, Wt, "f").length - 1,
        n = [0, 0, 0, 0],
        s = Jl(e);
      for (let o = 0; o < 4; o++) s[o] ^= Ye(this, Wt, "f")[0][o];
      for (let o = 1; o < t; o++) {
        for (let c = 0; c < 4; c++)
          n[c] =
            bm[(s[c] >> 24) & 255] ^
            gm[(s[(c + 3) % 4] >> 16) & 255] ^
            mm[(s[(c + 2) % 4] >> 8) & 255] ^
            ym[s[(c + 1) % 4] & 255] ^
            Ye(this, Wt, "f")[o][c];
        s = n.slice();
      }
      let i = new Uint8Array(16),
        a = 0;
      for (let o = 0; o < 4; o++)
        ((a = Ye(this, Wt, "f")[t][o]),
          (i[4 * o] = (F0[(s[o] >> 24) & 255] ^ (a >> 24)) & 255),
          (i[4 * o + 1] = (F0[(s[(o + 3) % 4] >> 16) & 255] ^ (a >> 16)) & 255),
          (i[4 * o + 2] = (F0[(s[(o + 2) % 4] >> 8) & 255] ^ (a >> 8)) & 255),
          (i[4 * o + 3] = (F0[s[(o + 1) % 4] & 255] ^ a) & 255));
      return i;
    }
  };
  ((H0 = new WeakMap()), (Wt = new WeakMap()), (Ir = new WeakMap()));
  var Rr = class {
    constructor(e, t, n) {
      if (n && !(this instanceof n))
        throw new Error(`${e} must be instantiated with "new"`);
      Object.defineProperties(this, {
        aes: { enumerable: !0, value: new Vo(t) },
        name: { enumerable: !0, value: e },
      });
    }
  };
  var G0 = function (r, e, t, n, s) {
      if (n === "m") throw new TypeError("Private method is not writable");
      if (n === "a" && !s)
        throw new TypeError("Private accessor was defined without a setter");
      if (typeof e == "function" ? r !== e || !s : !e.has(r))
        throw new TypeError(
          "Cannot write private member to an object whose class did not declare it",
        );
      return (n === "a" ? s.call(r, t) : s ? (s.value = t) : e.set(r, t), t);
    },
    Ga = function (r, e, t, n) {
      if (t === "a" && !n)
        throw new TypeError("Private accessor was defined without a getter");
      if (typeof e == "function" ? r !== e || !n : !e.has(r))
        throw new TypeError(
          "Cannot read private member from an object whose class did not declare it",
        );
      return t === "m" ? n : t === "a" ? n.call(r) : n ? n.value : e.get(r);
    },
    Qo,
    un,
    Ko = class r extends Rr {
      constructor(e, t) {
        if (
          (super("ECC", e, r), Qo.set(this, void 0), un.set(this, void 0), t)
        ) {
          if (t.length % 16)
            throw new TypeError("invalid iv size (must be 16 bytes)");
          G0(this, Qo, new Uint8Array(t), "f");
        } else G0(this, Qo, new Uint8Array(16), "f");
        G0(this, un, this.iv, "f");
      }
      get iv() {
        return new Uint8Array(Ga(this, Qo, "f"));
      }
      encrypt(e) {
        if (e.length % 16)
          throw new TypeError(
            "invalid plaintext size (must be multiple of 16 bytes)",
          );
        let t = new Uint8Array(e.length);
        for (let n = 0; n < e.length; n += 16) {
          for (let s = 0; s < 16; s++) Ga(this, un, "f")[s] ^= e[n + s];
          (G0(this, un, this.aes.encrypt(Ga(this, un, "f")), "f"),
            t.set(Ga(this, un, "f"), n));
        }
        return t;
      }
      decrypt(e) {
        if (e.length % 16)
          throw new TypeError(
            "invalid ciphertext size (must be multiple of 16 bytes)",
          );
        let t = new Uint8Array(e.length);
        for (let n = 0; n < e.length; n += 16) {
          let s = this.aes.decrypt(e.subarray(n, n + 16));
          for (let i = 0; i < 16; i++)
            ((t[n + i] = s[i] ^ Ga(this, un, "f")[i]),
              (Ga(this, un, "f")[i] = e[n + i]));
        }
        return t;
      }
    };
  ((Qo = new WeakMap()), (un = new WeakMap()));
  var zl = function (r, e, t, n) {
      if (t === "a" && !n)
        throw new TypeError("Private accessor was defined without a getter");
      if (typeof e == "function" ? r !== e || !n : !e.has(r))
        throw new TypeError(
          "Cannot read private member from an object whose class did not declare it",
        );
      return t === "m" ? n : t === "a" ? n.call(r) : n ? n.value : e.get(r);
    },
    km,
    Bm,
    _0,
    Cm;
  ((Bm = new WeakMap()),
    (_0 = new WeakMap()),
    (km = new WeakSet()),
    (Cm = function (e) {
      let t = this.segmentSize / 8;
      (zl(this, _0, "f").set(zl(this, _0, "f").subarray(t)),
        zl(this, _0, "f").set(e.subarray(0, t), 16 - t));
    }));
  var _a = function (r, e, t, n, s) {
      if (n === "m") throw new TypeError("Private method is not writable");
      if (n === "a" && !s)
        throw new TypeError("Private accessor was defined without a setter");
      if (typeof e == "function" ? r !== e || !s : !e.has(r))
        throw new TypeError(
          "Cannot write private member to an object whose class did not declare it",
        );
      return (n === "a" ? s.call(r, t) : s ? (s.value = t) : e.set(r, t), t);
    },
    $t = function (r, e, t, n) {
      if (t === "a" && !n)
        throw new TypeError("Private accessor was defined without a getter");
      if (typeof e == "function" ? r !== e || !n : !e.has(r))
        throw new TypeError(
          "Cannot read private member from an object whose class did not declare it",
        );
      return t === "m" ? n : t === "a" ? n.call(r) : n ? n.value : e.get(r);
    },
    Jo,
    ni,
    jt,
    rs = class r extends Rr {
      constructor(e, t) {
        (super("CTR", e, r),
          Jo.set(this, void 0),
          ni.set(this, void 0),
          jt.set(this, void 0),
          _a(this, jt, new Uint8Array(16), "f"),
          $t(this, jt, "f").fill(0),
          _a(this, Jo, $t(this, jt, "f"), "f"),
          _a(this, ni, 16, "f"),
          t == null && (t = 1),
          typeof t == "number"
            ? this.setCounterValue(t)
            : this.setCounterBytes(t));
      }
      get counter() {
        return new Uint8Array($t(this, jt, "f"));
      }
      setCounterValue(e) {
        if (!Number.isInteger(e) || e < 0 || e > Number.MAX_SAFE_INTEGER)
          throw new TypeError("invalid counter initial integer value");
        for (let t = 15; t >= 0; --t)
          (($t(this, jt, "f")[t] = e % 256), (e = Math.floor(e / 256)));
      }
      setCounterBytes(e) {
        if (e.length !== 16)
          throw new TypeError(
            "invalid counter initial Uint8Array value length",
          );
        $t(this, jt, "f").set(e);
      }
      increment() {
        for (let e = 15; e >= 0; e--)
          if ($t(this, jt, "f")[e] === 255) $t(this, jt, "f")[e] = 0;
          else {
            $t(this, jt, "f")[e]++;
            break;
          }
      }
      encrypt(e) {
        var t, n;
        let s = new Uint8Array(e);
        for (let i = 0; i < s.length; i++)
          ($t(this, ni, "f") === 16 &&
            (_a(this, Jo, this.aes.encrypt($t(this, jt, "f")), "f"),
            _a(this, ni, 0, "f"),
            this.increment()),
            (s[i] ^= $t(this, Jo, "f")[
              (_a(this, ni, ((n = $t(this, ni, "f")), (t = n++), n), "f"), t)
            ]));
        return s;
      }
      decrypt(e) {
        return this.encrypt(e);
      }
    };
  ((Jo = new WeakMap()), (ni = new WeakMap()), (jt = new WeakMap()));
  var Nm, Pm, Tm;
  ((Nm = new WeakMap()), (Pm = new WeakMap()), (Tm = new WeakMap()));
  function Wl(r) {
    if (r.length < 16) throw new TypeError("PKCS#7 invalid length");
    let e = r[r.length - 1];
    if (e > 16) throw new TypeError("PKCS#7 padding byte out of range");
    let t = r.length - e;
    for (let n = 0; n < e; n++)
      if (r[t + n] !== e) throw new TypeError("PKCS#7 invalid padding byte");
    return new Uint8Array(r.subarray(0, t));
  }
  function $l(r) {
    return (
      typeof r == "string" && !r.startsWith("0x") && (r = "0x" + r),
      ke(r)
    );
  }
  function Va(r, e) {
    for (r = String(r); r.length < e;) r = "0" + r;
    return r;
  }
  function si(r) {
    return typeof r == "string" ? Be(r, "NFKC") : ke(r);
  }
  function Se(r, e) {
    let t = e.match(/^([a-z0-9$_.-]*)(:([a-z]+))?(!)?$/i);
    x(t != null, "invalid path", "path", e);
    let n = t[1],
      s = t[3],
      i = t[4] === "!",
      a = r;
    for (let o of n.toLowerCase().split(".")) {
      if (Array.isArray(a)) {
        if (!o.match(/^[0-9]+$/)) break;
        a = a[parseInt(o)];
      } else if (typeof a == "object") {
        let c = null;
        for (let f in a)
          if (f.toLowerCase() === o) {
            c = a[f];
            break;
          }
        a = c;
      } else a = null;
      if (a == null) break;
    }
    if (
      (x(!i || a != null, "missing required value", "path", n), s && a != null)
    ) {
      if (s === "int") {
        if (typeof a == "string" && a.match(/^-?[0-9]+$/)) return parseInt(a);
        if (Number.isSafeInteger(a)) return a;
      }
      if (s === "number" && typeof a == "string" && a.match(/^-?[0-9.]*$/))
        return parseFloat(a);
      if (s === "data" && typeof a == "string") return $l(a);
      if ((s === "array" && Array.isArray(a)) || s === typeof a) return a;
      x(!1, `wrong type found for ${s} `, "path", n);
    }
    return a;
  }
  var Dx = "m/44'/60'/0'/0/0";
  function Q0(r) {
    try {
      let e = JSON.parse(r);
      if ((e.version != null ? parseInt(e.version) : 0) === 3) return !0;
    } catch {}
    return !1;
  }
  function Im(r, e, t) {
    if (Se(r, "crypto.cipher:string") === "aes-128-ctr") {
      let s = Se(r, "crypto.cipherparams.iv:data!"),
        i = new rs(e, s);
      return D(i.decrypt(t));
    }
    T(!1, "unsupported cipher", "UNSUPPORTED_OPERATION", {
      operation: "decrypt",
    });
  }
  function V0(r, e) {
    let t = Q(e),
      n = Se(r, "crypto.ciphertext:data!"),
      s = D(ue(ae([t.slice(16, 32), n]))).substring(2);
    x(
      s === Se(r, "crypto.mac:string!").toLowerCase(),
      "incorrect password",
      "password",
      "[ REDACTED ]",
    );
    let i = Im(r, t.slice(0, 16), n),
      a = Wr(i);
    if (r.address) {
      let f = r.address.toLowerCase();
      (f.startsWith("0x") || (f = "0x" + f),
        x(
          te(f) === a,
          "keystore address/privateKey mismatch",
          "address",
          r.address,
        ));
    }
    let o = { address: a, privateKey: i };
    if (Se(r, "x-ethers.version:string") === "0.1") {
      let f = t.slice(32, 64),
        u = Se(r, "x-ethers.mnemonicCiphertext:data!"),
        d = Se(r, "x-ethers.mnemonicCounter:data!"),
        p = new rs(f, d);
      o.mnemonic = {
        path: Se(r, "x-ethers.path:string") || Dx,
        locale: Se(r, "x-ethers.locale:string") || "en",
        entropy: D(Q(p.decrypt(u))),
      };
    }
    return o;
  }
  function Mx(r) {
    let e = Se(r, "crypto.kdf:string");
    if (e && typeof e == "string") {
      if (e.toLowerCase() === "scrypt") {
        let t = Se(r, "crypto.kdfparams.salt:data!"),
          n = Se(r, "crypto.kdfparams.n:int!"),
          s = Se(r, "crypto.kdfparams.r:int!"),
          i = Se(r, "crypto.kdfparams.p:int!");
        (x(n > 0 && (n & (n - 1)) === 0, "invalid kdf.N", "kdf.N", n),
          x(s > 0 && i > 0, "invalid kdf", "kdf", e));
        let a = Se(r, "crypto.kdfparams.dklen:int!");
        return (
          x(a === 32, "invalid kdf.dklen", "kdf.dflen", a),
          { name: "scrypt", salt: t, N: n, r: s, p: i, dkLen: 64 }
        );
      } else if (e.toLowerCase() === "pbkdf2") {
        let t = Se(r, "crypto.kdfparams.salt:data!"),
          n = Se(r, "crypto.kdfparams.prf:string!"),
          s = n.split("-").pop();
        x(s === "sha256" || s === "sha512", "invalid kdf.pdf", "kdf.pdf", n);
        let i = Se(r, "crypto.kdfparams.c:int!"),
          a = Se(r, "crypto.kdfparams.dklen:int!");
        return (
          x(a === 32, "invalid kdf.dklen", "kdf.dklen", a),
          { name: "pbkdf2", salt: t, count: i, dkLen: a, algorithm: s }
        );
      }
    }
    x(!1, "unsupported key-derivation function", "kdf", e);
  }
  function jl(r, e) {
    let t = JSON.parse(r),
      n = si(e),
      s = Mx(t);
    if (s.name === "pbkdf2") {
      let { salt: d, count: p, dkLen: b, algorithm: E } = s,
        w = Ut(n, d, p, b, E);
      return V0(t, w);
    }
    T(s.name === "scrypt", "cannot be reached", "UNKNOWN_ERROR", { params: s });
    let { salt: i, N: a, r: o, p: c, dkLen: f } = s,
      u = On(n, i, a, o, c, f);
    return V0(t, u);
  }
  function Ux(r) {
    return new Promise((e) => {
      setTimeout(() => {
        e();
      }, r);
    });
  }
  async function Yl(r, e, t) {
    let n = JSON.parse(r),
      s = si(e),
      i = Mx(n);
    if (i.name === "pbkdf2") {
      t && (t(0), await Ux(0));
      let { salt: p, count: b, dkLen: E, algorithm: w } = i,
        N = Ut(s, p, b, E, w);
      return (t && (t(1), await Ux(0)), V0(n, N));
    }
    T(i.name === "scrypt", "cannot be reached", "UNKNOWN_ERROR", { params: i });
    let { salt: a, N: o, r: c, p: f, dkLen: u } = i,
      d = await Sn(s, a, o, c, f, u, t);
    return V0(n, d);
  }
  function Fx(r) {
    let e = r.salt != null ? Q(r.salt, "options.salt") : Dt(32),
      t = 1 << 17,
      n = 8,
      s = 1;
    return (
      r.scrypt &&
        (r.scrypt.N && (t = r.scrypt.N),
        r.scrypt.r && (n = r.scrypt.r),
        r.scrypt.p && (s = r.scrypt.p)),
      x(
        typeof t == "number" &&
          t > 0 &&
          Number.isSafeInteger(t) &&
          (BigInt(t) & BigInt(t - 1)) === BigInt(0),
        "invalid scrypt N parameter",
        "options.N",
        t,
      ),
      x(
        typeof n == "number" && n > 0 && Number.isSafeInteger(n),
        "invalid scrypt r parameter",
        "options.r",
        n,
      ),
      x(
        typeof s == "number" && s > 0 && Number.isSafeInteger(s),
        "invalid scrypt p parameter",
        "options.p",
        s,
      ),
      { name: "scrypt", dkLen: 32, salt: e, N: t, r: n, p: s }
    );
  }
  function Hx(r, e, t, n) {
    let s = Q(t.privateKey, "privateKey"),
      i = n.iv != null ? Q(n.iv, "options.iv") : Dt(16);
    x(i.length === 16, "invalid options.iv length", "options.iv", n.iv);
    let a = n.uuid != null ? Q(n.uuid, "options.uuid") : Dt(16);
    x(a.length === 16, "invalid options.uuid length", "options.uuid", n.iv);
    let o = r.slice(0, 16),
      c = r.slice(16, 32),
      f = new rs(o, i),
      u = Q(f.encrypt(s)),
      d = ue(ae([c, u])),
      p = {
        address: t.address.substring(2).toLowerCase(),
        id: xc(a),
        version: 3,
        Crypto: {
          cipher: "aes-128-ctr",
          cipherparams: { iv: D(i).substring(2) },
          ciphertext: D(u).substring(2),
          kdf: "scrypt",
          kdfparams: {
            salt: D(e.salt).substring(2),
            n: e.N,
            dklen: 32,
            p: e.p,
            r: e.r,
          },
          mac: d.substring(2),
        },
      };
    if (t.mnemonic) {
      let b = n.client != null ? n.client : `ethers/${nc}`,
        E = t.mnemonic.path || Dx,
        w = t.mnemonic.locale || "en",
        N = r.slice(32, 64),
        R = Q(t.mnemonic.entropy, "account.mnemonic.entropy"),
        B = Dt(16),
        C = new rs(N, B),
        S = Q(C.encrypt(R)),
        k = new Date(),
        I =
          "UTC--" +
          (k.getUTCFullYear() +
            "-" +
            Va(k.getUTCMonth() + 1, 2) +
            "-" +
            Va(k.getUTCDate(), 2) +
            "T" +
            Va(k.getUTCHours(), 2) +
            "-" +
            Va(k.getUTCMinutes(), 2) +
            "-" +
            Va(k.getUTCSeconds(), 2) +
            ".0Z") +
          "--" +
          p.address;
      p["x-ethers"] = {
        client: b,
        gethFilename: I,
        path: E,
        locale: w,
        mnemonicCounter: D(B).substring(2),
        mnemonicCiphertext: D(S).substring(2),
        version: "0.1",
      };
    }
    return JSON.stringify(p);
  }
  function zo(r, e, t) {
    t == null && (t = {});
    let n = si(e),
      s = Fx(t),
      i = On(n, s.salt, s.N, s.r, s.p, 64);
    return Hx(Q(i), s, r, t);
  }
  async function Wo(r, e, t) {
    t == null && (t = {});
    let n = si(e),
      s = Fx(t),
      i = await Sn(n, s.salt, s.N, s.r, s.p, 64, t.progressCallback);
    return Hx(Q(i), s, r, t);
  }
  var K0 = "m/44'/60'/0'/0/0",
    Rm = new Uint8Array([
      66, 105, 116, 99, 111, 105, 110, 32, 115, 101, 101, 100,
    ]),
    ns = 2147483648,
    Sm = BigInt(
      "0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141",
    ),
    Om = "0123456789abcdef";
  function J0(r, e) {
    let t = "";
    for (; r;) ((t = Om[r % 16] + t), (r = Math.trunc(r / 16)));
    for (; t.length < e * 2;) t = "0" + t;
    return "0x" + t;
  }
  function Zl(r) {
    let e = Q(r),
      t = be(Xe(Xe(e)), 0, 4),
      n = ae([e, t]);
    return pi(n);
  }
  var Sr = {};
  function Gx(r, e, t, n) {
    let s = new Uint8Array(37);
    r & ns
      ? (T(
          n != null,
          "cannot derive child of neutered node",
          "UNSUPPORTED_OPERATION",
          { operation: "deriveChild" },
        ),
        s.set(Q(n), 1))
      : s.set(Q(t));
    for (let a = 24; a >= 0; a -= 8) s[33 + (a >> 3)] = (r >> (24 - a)) & 255;
    let i = Q(Tn("sha512", e, s));
    return { IL: i.slice(0, 32), IR: i.slice(32) };
  }
  function _x(r, e) {
    let t = e.split("/");
    (x(t.length > 0, "invalid path", "path", e),
      t[0] === "m" &&
        (x(
          r.depth === 0,
          `cannot derive root path (i.e. path starting with "m/") for a node at non-zero depth ${r.depth}`,
          "path",
          e,
        ),
        t.shift()));
    let n = r;
    for (let s = 0; s < t.length; s++) {
      let i = t[s];
      if (i.match(/^[0-9]+'$/)) {
        let a = parseInt(i.substring(0, i.length - 1));
        (x(a < ns, "invalid path index", `path[${s}]`, i),
          (n = n.deriveChild(ns + a)));
      } else if (i.match(/^[0-9]+$/)) {
        let a = parseInt(i);
        (x(a < ns, "invalid path index", `path[${s}]`, i),
          (n = n.deriveChild(a)));
      } else x(!1, "invalid path component", `path[${s}]`, i);
    }
    return n;
  }
  var Yo,
    ql,
    ii,
    $o,
    br = class br extends ti {
      constructor(t, n, s, i, a, o, c, f, u) {
        super(n, u);
        v(this, Yo);
        g(this, "publicKey");
        g(this, "fingerprint");
        g(this, "parentFingerprint");
        g(this, "mnemonic");
        g(this, "chainCode");
        g(this, "path");
        g(this, "index");
        g(this, "depth");
        (Ze(t, Sr, "HDNodeWallet"),
          J(this, { publicKey: n.compressedPublicKey }));
        let d = be(Rn(Xe(this.publicKey)), 0, 4);
        (J(this, {
          parentFingerprint: s,
          fingerprint: d,
          chainCode: i,
          path: a,
          index: o,
          depth: c,
        }),
          J(this, { mnemonic: f }));
      }
      connect(t) {
        return new br(
          Sr,
          this.signingKey,
          this.parentFingerprint,
          this.chainCode,
          this.path,
          this.index,
          this.depth,
          this.mnemonic,
          t,
        );
      }
      async encrypt(t, n) {
        return await Wo(L(this, Yo, ql).call(this), t, { progressCallback: n });
      }
      encryptSync(t) {
        return zo(L(this, Yo, ql).call(this), t);
      }
      get extendedKey() {
        return (
          T(this.depth < 256, "Depth too deep", "UNSUPPORTED_OPERATION", {
            operation: "extendedKey",
          }),
          Zl(
            ae([
              "0x0488ADE4",
              J0(this.depth, 1),
              this.parentFingerprint,
              J0(this.index, 4),
              this.chainCode,
              ae(["0x00", this.privateKey]),
            ]),
          )
        );
      }
      hasPath() {
        return this.path != null;
      }
      neuter() {
        return new jo(
          Sr,
          this.address,
          this.publicKey,
          this.parentFingerprint,
          this.chainCode,
          this.path,
          this.index,
          this.depth,
          this.provider,
        );
      }
      deriveChild(t) {
        let n = ee(t, "index");
        x(n <= 4294967295, "invalid index", "index", n);
        let s = this.path;
        s && ((s += "/" + (n & ~ns)), n & ns && (s += "'"));
        let { IR: i, IL: a } = Gx(
            n,
            this.chainCode,
            this.publicKey,
            this.privateKey,
          ),
          o = new ft(ze((Xt(a) + BigInt(this.privateKey)) % Sm, 32));
        return new br(
          Sr,
          o,
          this.fingerprint,
          D(i),
          s,
          n,
          this.depth + 1,
          this.mnemonic,
          this.provider,
        );
      }
      derivePath(t) {
        return _x(this, t);
      }
      static fromExtendedKey(t) {
        let n = Ie(fc(t));
        x(
          n.length === 82 || Zl(n.slice(0, 78)) === t,
          "invalid extended key",
          "extendedKey",
          "[ REDACTED ]",
        );
        let s = n[4],
          i = D(n.slice(5, 9)),
          a = parseInt(D(n.slice(9, 13)).substring(2), 16),
          o = D(n.slice(13, 45)),
          c = n.slice(45, 78);
        switch (D(n.slice(0, 4))) {
          case "0x0488b21e":
          case "0x043587cf": {
            let f = D(c);
            return new jo(Sr, Wr(f), f, i, o, null, a, s, null);
          }
          case "0x0488ade4":
          case "0x04358394 ":
            if (c[0] !== 0) break;
            return new br(Sr, new ft(c.slice(1)), i, o, null, a, s, null, null);
        }
        x(!1, "invalid extended key prefix", "extendedKey", "[ REDACTED ]");
      }
      static createRandom(t, n, s) {
        var a;
        (t == null && (t = ""),
          n == null && (n = K0),
          s == null && (s = ln.wordlist()));
        let i = ts.fromEntropy(Dt(16), t, s);
        return L((a = br), ii, $o)
          .call(a, i.computeSeed(), i)
          .derivePath(n);
      }
      static fromMnemonic(t, n) {
        var s;
        return (
          n || (n = K0),
          L((s = br), ii, $o)
            .call(s, t.computeSeed(), t)
            .derivePath(n)
        );
      }
      static fromPhrase(t, n, s, i) {
        var o;
        (n == null && (n = ""),
          s == null && (s = K0),
          i == null && (i = ln.wordlist()));
        let a = ts.fromPhrase(t, n, i);
        return L((o = br), ii, $o)
          .call(o, a.computeSeed(), a)
          .derivePath(s);
      }
      static fromSeed(t) {
        var n;
        return L((n = br), ii, $o).call(n, t, null);
      }
    };
  ((Yo = new WeakSet()),
    (ql = function () {
      let t = { address: this.address, privateKey: this.privateKey },
        n = this.mnemonic;
      return (
        this.path &&
          n &&
          n.wordlist.locale === "en" &&
          n.password === "" &&
          (t.mnemonic = { path: this.path, locale: "en", entropy: n.entropy }),
        t
      );
    }),
    (ii = new WeakSet()),
    ($o = function (t, n) {
      x(yr(t), "invalid seed", "seed", "[REDACTED]");
      let s = Q(t, "seed");
      x(s.length >= 16 && s.length <= 64, "invalid seed", "seed", "[REDACTED]");
      let i = Q(Tn("sha512", Rm, s)),
        a = new ft(D(i.slice(0, 32)));
      return new br(Sr, a, "0x00000000", D(i.slice(32)), "m", 0, 0, n, null);
    }),
    v(br, ii));
  var ai = br,
    jo = class r extends Ia {
      constructor(t, n, s, i, a, o, c, f, u) {
        super(n, u);
        g(this, "publicKey");
        g(this, "fingerprint");
        g(this, "parentFingerprint");
        g(this, "chainCode");
        g(this, "path");
        g(this, "index");
        g(this, "depth");
        (Ze(t, Sr, "HDNodeVoidWallet"), J(this, { publicKey: s }));
        let d = be(Rn(Xe(s)), 0, 4);
        J(this, {
          publicKey: s,
          fingerprint: d,
          parentFingerprint: i,
          chainCode: a,
          path: o,
          index: c,
          depth: f,
        });
      }
      connect(t) {
        return new r(
          Sr,
          this.address,
          this.publicKey,
          this.parentFingerprint,
          this.chainCode,
          this.path,
          this.index,
          this.depth,
          t,
        );
      }
      get extendedKey() {
        return (
          T(this.depth < 256, "Depth too deep", "UNSUPPORTED_OPERATION", {
            operation: "extendedKey",
          }),
          Zl(
            ae([
              "0x0488B21E",
              J0(this.depth, 1),
              this.parentFingerprint,
              J0(this.index, 4),
              this.chainCode,
              this.publicKey,
            ]),
          )
        );
      }
      hasPath() {
        return this.path != null;
      }
      deriveChild(t) {
        let n = ee(t, "index");
        x(n <= 4294967295, "invalid index", "index", n);
        let s = this.path;
        s && ((s += "/" + (n & ~ns)), n & ns && (s += "'"));
        let { IR: i, IL: a } = Gx(n, this.chainCode, this.publicKey, null),
          o = ft.addPoints(a, this.publicKey, !0),
          c = Wr(o);
        return new r(
          Sr,
          c,
          o,
          this.fingerprint,
          D(i),
          s,
          n,
          this.depth + 1,
          this.provider,
        );
      }
      derivePath(t) {
        return _x(this, t);
      }
    };
  function z0(r) {
    try {
      if (JSON.parse(r).encseed) return !0;
    } catch {}
    return !1;
  }
  function W0(r, e) {
    let t = JSON.parse(r),
      n = si(e),
      s = te(Se(t, "ethaddr:string!")),
      i = $l(Se(t, "encseed:string!"));
    x(i && i.length % 16 === 0, "invalid encseed", "json", r);
    let a = Q(Ut(n, n, 2e3, 32, "sha256")).slice(0, 16),
      o = i.slice(0, 16),
      c = i.slice(16),
      f = new Ko(a, o),
      u = Wl(Q(f.decrypt(c))),
      d = "";
    for (let p = 0; p < u.length; p++) d += String.fromCharCode(u[p]);
    return { address: s, privateKey: lt(d) };
  }
  function Vx(r) {
    return new Promise((e) => {
      setTimeout(() => {
        e();
      }, r);
    });
  }
  var Zo,
    Xl,
    oi = class oi extends ti {
      constructor(e, t) {
        typeof e == "string" && !e.startsWith("0x") && (e = "0x" + e);
        let n = typeof e == "string" ? new ft(e) : e;
        super(n, t);
      }
      connect(e) {
        return new oi(this.signingKey, e);
      }
      async encrypt(e, t) {
        let n = { address: this.address, privateKey: this.privateKey };
        return await Wo(n, e, { progressCallback: t });
      }
      encryptSync(e) {
        let t = { address: this.address, privateKey: this.privateKey };
        return zo(t, e);
      }
      static async fromEncryptedJson(e, t, n) {
        var i;
        let s = null;
        return (
          Q0(e)
            ? (s = await Yl(e, t, n))
            : z0(e) &&
              (n && (n(0), await Vx(0)),
              (s = W0(e, t)),
              n && (n(1), await Vx(0))),
          L((i = oi), Zo, Xl).call(i, s)
        );
      }
      static fromEncryptedJsonSync(e, t) {
        var s;
        let n = null;
        return (
          Q0(e)
            ? (n = jl(e, t))
            : z0(e)
              ? (n = W0(e, t))
              : x(!1, "invalid JSON wallet", "json", "[ REDACTED ]"),
          L((s = oi), Zo, Xl).call(s, n)
        );
      }
      static createRandom(e) {
        let t = ai.createRandom();
        return e ? t.connect(e) : t;
      }
      static fromPhrase(e, t) {
        let n = ai.fromPhrase(e);
        return t ? n.connect(t) : n;
      }
    };
  ((Zo = new WeakSet()),
    (Xl = function (e) {
      if (
        (x(e, "invalid JSON wallet", "json", "[ REDACTED ]"),
        "mnemonic" in e && e.mnemonic && e.mnemonic.locale === "en")
      ) {
        let n = ts.fromEntropy(e.mnemonic.entropy),
          s = ai.fromMnemonic(n, e.mnemonic.path);
        if (s.address === e.address && s.privateKey === e.privateKey) return s;
        console.log(
          "WARNING: JSON mismatch address/privateKey != mnemonic; fallback onto private key",
        );
      }
      let t = new oi(e.privateKey);
      return (
        x(
          t.address === e.address,
          "address/privateKey mismatch",
          "json",
          "[ REDACTED ]",
        ),
        t
      );
    }),
    v(oi, Zo));
  var Or = oi;
  var Zx = up(zx(), 1);
  var St = [
    {
      s: "NVDA",
      n: "NVIDIA",
      a: "0xd0601CE157Db5bdC3162BbaC2a2C8aF5320D9EEC",
      f: "0x379EC4f7C378F34a1B47E4F3cbeBCbAC3E8E9F15",
      c: "#76B900",
    },
    {
      s: "TSLA",
      n: "Tesla",
      a: "0x322F0929c4625eD5bAd873c95208D54E1c003b2d",
      f: "0x4A1166a659A55625345e9515b32adECea5547C38",
      c: "#E31937",
    },
    {
      s: "AAPL",
      n: "Apple",
      a: "0xaF3D76f1834A1d425780943C99Ea8A608f8a93f9",
      f: "0x6B22A786bAa607d76728168703a39Ea9C99f2cD0",
      c: "#A2AAAD",
    },
    {
      s: "SPY",
      n: "S&P 500 ETF",
      a: "0x117cc2133c37B721F49dE2A7a74833232B3B4C0C",
      f: "0x319724394D3A0e3669269846abE664Cd621f9f6A",
      c: "#4F7BFF",
    },
    {
      s: "QQQ",
      n: "Nasdaq 100 ETF",
      a: "0xD5f3879160bc7c32ebb4dC785F8a4F505888de68",
      f: "0x80901d846d5D7B030F26B480776EE3b29374C2ae",
      c: "#8B5CF6",
    },
    {
      s: "MSFT",
      n: "Microsoft",
      a: "0xe93237C50D904957Cf27E7B1133b510C669c2e74",
      f: "0x45C3C877C15E6BA2EBB19eA114Ea508d14C1Af2E",
      c: "#00A4EF",
    },
    {
      s: "GOOGL",
      n: "Alphabet",
      a: "0x2e0847E8910a9732eB3fb1bb4b70a580ADAD4FE3",
      f: "0xF6f373a037c30F0e5010d854385cA89185AE638b",
      c: "#FBBC05",
    },
    {
      s: "AMZN",
      n: "Amazon",
      a: "0x12f190a9F9d7D37a250758b26824B97CE941bF54",
      f: "0xD5a1508ceD74c084eBf3cBe853e2C968fB2a651C",
      c: "#FF9900",
    },
    {
      s: "META",
      n: "Meta",
      a: "0xc0D6457C16Cc70d6790Dd43521C899C87ce02f35",
      f: "0x7C38C00C30BEe9378381E7B6135d7283356D71b1",
      c: "#0866FF",
    },
    {
      s: "COIN",
      n: "Coinbase",
      a: "0x6330D8C3178a418788dF01a47479c0ce7CCF450b",
      f: "0xA3a468A452940B7D6b69991207B508c609a98Ef2",
      c: "#1652F0",
    },
    {
      s: "MSTR",
      n: "Strategy",
      a: "0xec262a75e413fAfD0dF80480274532C79D42da09",
      f: "0x396118bdFB181e6240E74D243F266B061c0edc3D",
      c: "#F7931A",
    },
    {
      s: "PLTR",
      n: "Palantir",
      a: "0x894E1EC2D74FFE5AEF8Dc8A9e84686acCB964F2A",
      f: "0x820ABedFF239034956B7A9d2F0a331f9F075eB4c",
      c: "#C9D1D9",
    },
    {
      s: "AMD",
      n: "AMD",
      a: "0x86923f96303D656E4aa86D9d42D1e57ad2023fdC",
      f: "0x943A29E7ae51A4798823ca9eEd2ed533B2A22C72",
      c: "#ED1C24",
    },
  ];
  var Um = location.origin + "/api/rpc",
    Z0 = "https://robin.etherscan.io",
    ru = Bi("0.00002"),
    Ue = new Ua(Um, 4663, { staticNetwork: !0, batchMaxCount: 20 }),
    ci = [
      "function balanceOf(address) view returns (uint256)",
      "function transfer(address,uint256) returns (bool)",
    ],
    qx = [
      "function latestRoundData() view returns (uint80,int256,uint256,uint256,uint80)",
      "function getRoundData(uint80) view returns (uint80,int256,uint256,uint256,uint80)",
    ],
    z = (r, e = document) => e.querySelector(r),
    gr = (r, e = document) => [...e.querySelectorAll(r)],
    Qa = z("#app"),
    ge = (r) =>
      String(r ?? "").replace(
        /[&<>"']/g,
        (e) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[e],
      ),
    q0 = (r) => (r ? r.slice(0, 6) + "..." + r.slice(-4) : ""),
    Yt = (r) => "$" + (r >= 100 ? r.toFixed(0) : r.toFixed(2)),
    bt = (r) =>
      r >= 1 ? r.toFixed(3).replace(/\.?0+$/, "") : r.toPrecision(3),
    pn = (r) => St.find((e) => e.s === r),
    iu = (r) => new Promise((e) => setTimeout(e, r)),
    Ve = (r, e = "") => {
      let t = document.createElement("div");
      ((t.className = "toast " + e),
        (t.innerHTML = r),
        z("#toasts").appendChild(t),
        setTimeout(() => t.classList.add("out"), 5200),
        setTimeout(() => t.remove(), 5800));
    },
    Dm = (r) =>
      btoa(unescape(encodeURIComponent(JSON.stringify(r))))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, ""),
    Wx = (r) => {
      try {
        return JSON.parse(
          decodeURIComponent(
            escape(atob(r.replace(/-/g, "+").replace(/_/g, "/"))),
          ),
        );
      } catch {
        return {};
      }
    },
    qo = {
      get() {
        try {
          return JSON.parse(localStorage.getItem("stocking_gifts") || "[]");
        } catch {
          return [];
        }
      },
      set(r) {
        try {
          localStorage.setItem("stocking_gifts", JSON.stringify(r));
        } catch {}
      },
    },
    Oe = {
      gift: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-1.5-3.5-6-4-6-1.2C6 8 9 8 12 8zm0 0c1.5-3.5 6-4 6-1.2C18 8 15 8 12 8z"/></svg>',
      link: '<svg class="ico" viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
      spark:
        '<svg class="ico" viewBox="0 0 24 24"><path d="M12 3c.6 4.8 2.4 6.6 7.2 7.2v.6C14.4 11.4 12.6 13.2 12 18h-.6c-.6-4.8-2.4-6.6-7.2-7.2v-.6c4.8-.6 6.6-2.4 7.2-7.2z"/><path d="M19 17v4M17 19h4"/></svg>',
      bolt: '<svg class="ico" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
      check:
        '<svg class="ico" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
      x: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
      crown:
        '<svg class="ico" viewBox="0 0 24 24"><path d="M4 17h16l1-10-5 4-4-6-4 6-5-4z"/><path d="M5 20h14"/></svg>',
      users:
        '<svg class="ico" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14c2.5.2 4 1.8 4.5 4.5"/></svg>',
      user: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/></svg>',
      minus: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 12h12"/></svg>',
      plus: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 12h12M12 6v12"/></svg>',
    },
    is = {
      xmas: {
        n: "Christmas",
        occ: "Merry Christmas",
        sw: "linear-gradient(135deg,#FFFDF5,#E7E1CF)",
        r: "#E02424",
        ph: "Merry Christmas. Hold this till 2030.",
      },
      bday: {
        n: "Birthday",
        occ: "Happy Birthday",
        sw: "linear-gradient(135deg,#FFF0F6,#FFA8CB)",
        r: "#7C3AED",
        ph: "Happy birthday. Watch it grow.",
      },
      gg: {
        n: "Congrats",
        occ: "Congrats",
        sw: "linear-gradient(135deg,#2A2416,#0A0905)",
        r: "#FFD36A",
        ph: "You earned this.",
      },
      hey: {
        n: "Just because",
        occ: "Just because",
        sw: "linear-gradient(135deg,#F1FFC4,#B8F02A)",
        r: "#0B3D1A",
        ph: "Saw this and thought of you",
      },
    };
  (() => {
    let r = z("#intro");
    if (!r) return;
    let e = () => {
      (document.documentElement.classList.add("nointro"), r.remove());
    };
    if (document.documentElement.classList.contains("nointro"))
      return r.remove();
    (r.addEventListener(
      "click",
      () => {
        (r.classList.add("skip"), setTimeout(e, 520));
      },
      { once: !0 },
    ),
      setTimeout(e, 3600));
  })();
  var pt = {},
    Xx = {},
    eu = {};
  async function Mm() {
    (await Promise.all(
      St.map(async (r) => {
        try {
          let e = await new Fe(r.f, qx, Ue).latestRoundData();
          ((pt[r.s] = Number(e[1]) / 1e8), (Xx[r.s] = e[0]));
        } catch {}
      }),
    ),
      Hm());
  }
  async function Fm(r) {
    if (eu[r]) return eu[r];
    let e = pn(r),
      t = Xx[r];
    if (!t) return null;
    let n = new Fe(e.f, qx, Ue),
      s = 24,
      a = (
        await Promise.all(
          Array.from({ length: s }, (o, c) =>
            n
              .getRoundData(t - BigInt(s - 1 - c))
              .then((f) => ({ p: Number(f[1]) / 1e8, ts: Number(f[3]) }))
              .catch(() => null),
          ),
        )
      ).filter((o) => o && o.p > 0 && o.ts > 0);
    return (eu[r] = a.length > 2 ? a : null);
  }
  function Hm() {
    let r = St.filter((e) => pt[e.s])
      .map((e) => `<span><b>${e.s}</b>${Yt(pt[e.s])}</span>`)
      .join("");
    r && (z("#tick").innerHTML = `<div class="tr">${r}${r}</div>`);
  }
  function Gm(r, e) {
    let s = r.map((u) => u.p),
      i = Math.min(...s),
      a = Math.max(...s),
      o = a - i || 1,
      c = s.map((u, d) => [
        (d / (s.length - 1)) * 300,
        42 - ((u - i) / o) * 38,
      ]),
      f = c
        .map(
          (u, d) => (d ? "L" : "M") + u[0].toFixed(1) + " " + u[1].toFixed(1),
        )
        .join("");
    return `<svg viewBox="0 0 300 46" preserveAspectRatio="none"><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${e}" stop-opacity=".35"/><stop offset="1" stop-color="${e}" stop-opacity="0"/></linearGradient></defs><path d="${f}L300 46L0 46Z" fill="url(#sg)"/><path d="${f}" fill="none" stroke="${e}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/><circle cx="${c.at(-1)[0]}" cy="${c.at(-1)[1]}" r="3.5" fill="${e}"/></svg>`;
  }
  function Xo(r, e, t, n = 1200) {
    if (!r) return;
    let s = performance.now(),
      i = (a) => {
        let o = Math.min(1, (a - s) / n),
          c = 1 - Math.pow(1 - o, 3);
        ((r.textContent = t(e * c)), o < 1 && requestAnimationFrame(i));
      };
    requestAnimationFrame(i);
  }
  var st = { bp: null, signer: null, addr: null };
  async function X0() {
    let r = window.ethereum;
    if (!r)
      throw (
        Ve(
          "No wallet found. Open this page in <b>Robinhood Wallet</b>, MetaMask or Rabby.",
          "bad",
        ),
        new Error("no wallet")
      );
    await r.request({ method: "eth_requestAccounts" });
    try {
      await r.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: "0x1237" }],
      });
    } catch (e) {
      if (
        e.code === 4902 ||
        /Unrecognized|not added|4902/i.test(e.message || "")
      )
        await r.request({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId: "0x1237",
              chainName: "Robinhood Chain",
              nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
              rpcUrls: ["https://rpc.mainnet.chain.robinhood.com"],
              blockExplorerUrls: [Z0],
            },
          ],
        });
      else throw e;
    }
    return (
      (st.bp = new Ma(r)),
      (st.signer = await st.bp.getSigner()),
      (st.addr = await st.signer.getAddress()),
      (z("#wbtn").textContent = q0(st.addr)),
      z("#wbtn").classList.add("on"),
      st.addr
    );
  }
  async function Ka(r, e) {
    Ve(
      `${ge(e)} sent. <a href="${Z0}/tx/${r.hash}" target="_blank">View on explorer</a>`,
    );
    for (let t = 0; t < 90; t++) {
      let n = await Ue.getTransactionReceipt(r.hash).catch(() => null);
      if (n) {
        if (n.status !== 1) throw new Error(e + " failed on chain");
        return n;
      }
      await iu(1e3);
    }
    throw new Error(e + " is taking long, check the explorer");
  }
  var $0;
  function _m() {
    ($0?.disconnect(),
      ($0 = new IntersectionObserver(
        (r) =>
          r.forEach((e) => {
            e.isIntersecting &&
              (e.target.classList.add("in"),
              $0.unobserve(e.target),
              e.target.dataset.count && Vm(e.target));
          }),
        { threshold: 0.15 },
      )),
      gr(".rv").forEach((r) => $0.observe(r)));
  }
  function Vm(r) {
    gr("[data-to]", r).forEach((e) => {
      let t = +e.dataset.to,
        n = e.dataset.pre || "",
        s = e.dataset.suf || "";
      Xo(e, t, (i) => n + (t % 1 ? i.toFixed(1) : Math.round(i)) + s, 1400);
    });
  }
  addEventListener("pointermove", (r) => {
    let e = r.target.closest?.(".spot");
    if (!e) return;
    let t = e.getBoundingClientRect();
    (e.style.setProperty("--mx", r.clientX - t.left + "px"),
      e.style.setProperty("--my", r.clientY - t.top + "px"));
  });
  function ep() {
    let r = location.hash.slice(1),
      e = r.match(/^\/g\/([0-9a-fA-F]{64})(?:\/([\w-]*))?/);
    if (r === "make" || r === "how")
      return (
        z("#make") || $x(),
        z("#" + r)?.scrollIntoView({ behavior: "smooth" })
      );
    if ((window.scrollTo(0, 0), e)) return qm(e[1], Wx(e[2] || ""));
    let t = r.match(/^\/d\/([0-9a-fA-F]{64})(?:\/([\w-]*))?/);
    if (t) return t2(t[1], Wx(t[2] || ""));
    if (r.startsWith("/mine")) return au();
    $x();
  }
  addEventListener("hashchange", ep);
  function ss(r, e, t, n, s, i = "xmas", a = "") {
    let o = pn(r) || St[0],
      c = pt[r],
      f = c ? e / c : 0,
      u = is[i] || is.xmas;
    return `<div class="gcard t-${i} ${s ? "big" : ""} ${a}" style="--c:${o.c}">
    <div class="gtop"><span class="glogo">${ge(o.s.slice(0, 1))}</span><span class="gsym">${ge(o.s)}</span><span class="gocc">${ge(u.occ)}</span></div>
    <div class="gamt"><span class="gsh">${c ? bt(f) : "0.00"}</span> <small>shares of ${ge(o.n)}</small></div>
    <div class="gusd">\u2248 <span class="gv">${Yt(e)}</span> today</div>
    ${n ? `<div class="gmsg">\u201C${ge(n)}\u201D</div>` : ""}
    <div class="gfrom">${t ? "From " + ge(t) : "A gift for you"}</div>
    <div class="ribbon"></div></div>`;
  }
  var ht = "NVDA",
    xt = 25,
    dn = "xmas",
    nu = null,
    hn = "one",
    xn = 10,
    Y0 = "lucky",
    Qm = [
      ["$10", "NVDA", "for your little brother"],
      ["$25", "TSLA", "for the friend who won\u2019t stop talking about Elon"],
      ["$50", "SPY", "for your niece\u2019s first portfolio"],
      ["$5", "COIN", "for the group chat degen"],
      ["$100", "AAPL", "for mum, instead of another candle"],
      ["$20", "MSTR", "for the Bitcoin maxi"],
      ["$15", "META", "for the one always on Instagram"],
      ["$30", "QQQ", "for your future self"],
    ],
    Km = (r) => Math.max(1, Math.round(Math.pow(1e3, r / 100))),
    Jm = (r) => Math.round((Math.log(Math.max(1, r)) / Math.log(1e3)) * 100);
  function $x() {
    let r = Qm.map(
      (i) =>
        `<span>${i[0]} of <b>${i[1]}</b> ${ge(i[2])}</span><i class="dia"></i>`,
    ).join("");
    ((Qa.innerHTML = `
  <section class="hero wrap">
    <div class="hl">
      <div class="pill rv"><i></i>Live on Robinhood Chain</div>
      <h1 class="rv d1">Give someone a piece of <span class="it" id="rot">NVIDIA.</span></h1>
      <p class="lede rv d2">Wrap a real stock token in a link and send it to someone you love. They tap, and <b>it's theirs.</b> No app, no sign up.</p>
      <div class="cta rv d3"><a class="btn p" href="#make">${Oe.gift}Wrap a stock</a><a class="btn g" href="#how">How it works</a></div>
      <div class="trust rv d3"><span>Real Robinhood Stock Tokens</span><span>Priced by Chainlink</span><span>Nobody holds it but the link</span></div>
    </div>
    <div class="stack" id="stack">
      <div class="orb"></div>
      ${ss("TSLA", 50, "Emily", "Happy birthday, legend", !0, "bday", "c1")}
      ${ss("AAPL", 100, "Dad", "Proud of you", !0, "gg", "c2")}
      ${ss("NVDA", 25, "Santa", "Merry Christmas. Hold this till 2030.", !0, "xmas", "c3")}
      <div class="chip3 a">${Oe.gift}Gift claimed <b>+0.2 NVDA</b></div>
      
    </div>
  </section>
  <div class="wrap"><div class="stats rv" data-count="1">
    <div><b data-to="13">0</b><span class="sl">Real stocks to gift</span></div>
    <div><b>$0</b><span class="sl">For them to claim</span></div>
    <div><b>1</b><span class="sl">Link is all they need</span></div>
    <div><b class="it">Zero</b><span class="sl">Custody. The link holds it</span></div>
  </div></div>
  <section><div class="ideas"><div class="tr">${r}${r}</div></div></section>
  <section class="wrap" id="make" style="padding-top:20px"><div class="kick rv">Wrap a stock</div><h2 class="rv">Pick a stock. <span class="it">Pick a price.</span></h2>
    <div class="mk">
      <div class="panel form spot rv">
        <div class="step"><b>1</b>Stock</div>
        <div class="chips" id="chips"></div>
        <div class="spark" id="spark"><div style="flex:1;font:12px var(--m);color:var(--dim2)"><span class="ldots">Loading chart</span></div></div>
        <div class="step"><b>2</b>Gift value</div>
        <div class="amtrow"><div class="amtbig"><small>$</small><span id="amt">25</span></div><div class="amtsh" id="conv"></div></div>
        <input type="range" id="slider" min="0" max="100" step="1">
        <div class="presets" id="pre">${[5, 10, 25, 50, 100, 250].map((i) => `<button data-v="${i}">$${i}</button>`).join("")}</div>
        <div class="step"><b>3</b>Who is it for</div>
        <div class="seg" id="gm"><button data-g="one">${Oe.user}<b>One person</b><span>A gift link they unwrap</span></button><!--drops-paused--></div>
        <div class="grpopts" id="grp"><div class="grabrow"><button class="stepper" data-d="-1">${Oe.minus}</button><div class="gnum"><b id="gn">10</b><span>people can grab</span></div><button class="stepper" data-d="1">${Oe.plus}</button></div>
        <div class="seg sm" id="spl"><button data-s="lucky"><b>Lucky split</b><span>Random amounts, one big winner</span></button><button data-s="even"><b>Even split</b><span>Everyone gets the same</span></button></div></div>
        <div class="step"><b>4</b>Occasion</div>
        <div class="themes" id="themes">${Object.entries(is)
          .map(
            ([i, a]) =>
              `<button data-k="${i}"><i style="background:${a.sw};--r:${a.r}"></i>${a.n}</button>`,
          )
          .join("")}</div>
        <div class="step"><b>5</b>Make it personal</div>
        <div class="row2"><label class="lbl">From<input id="from" maxlength="24" placeholder="Your name"></label><label class="lbl">Message<input id="msg" maxlength="90" placeholder=""></label></div>
        <button class="btn p wide" id="wrap">${Oe.gift}Wrap it</button>
        <div class="fine">You send stock tokens you already hold on Robinhood Chain, plus a few cents of ETH so your friends can claim for free.</div>
      </div>
      <div class="prev rv d1"><div class="lbl">Live preview</div><div class="prevcard" id="prev"></div><div class="note">This is exactly what they'll unwrap</div></div>
    </div>
  </section>
  <section class="wrap" id="how"><div class="kick rv">How it works</div><h2 class="rv">Three taps. <span class="it">One very good gift.</span></h2>
    <div class="steps">
      <div class="panel spot rv"><span>01</span><div class="ic">${Oe.gift}</div><h3>Wrap</h3><p>Pick NVIDIA, Tesla, the S&amp;P 500 or 10 more. Choose $5 or $500. Your wallet moves the stock into a fresh gift link.</p></div>
      <div class="panel spot rv d1"><span>02</span><div class="ic">${Oe.link}</div><h3>Send</h3><p>Send the link privately to one person. Whoever opens it can claim it, so treat it like cash.</p></div>
      <div class="panel spot rv d2"><span>03</span><div class="ic">${Oe.spark}</div><h3>Unwrap</h3><p>They tap and claim it straight into any wallet. Unclaimed? Take it back from My gifts.</p></div>
    </div></section>
  <section class="wrap faq"><div class="kick rv">Good to know</div>
    <details class="rv"><summary>Is it a real stock?</summary><p>It's a Robinhood Stock Token on Robinhood Chain: a token that tracks the share price, issued by Robinhood Assets (Jersey) Limited. It's not a share with voting rights, and it isn't available to US persons or in restricted countries.</p></details>
    <details class="rv"><summary>How does a group drop work?</summary><p>New group drops are paused while we move them to a smart contract. Drops already sent can still be grabbed, and senders can take back what is left from My gifts.</p></details>
    <details class="rv"><summary>Who holds the gift before it's claimed?</summary><p>The link does. Each gift gets its own fresh wallet whose key lives only inside the link (after the #, which never reaches any server). We never hold anything.</p></details>
    <details class="rv"><summary>What if they never claim it?</summary><p>Open My gifts on the device you wrapped it on and tap Take back. Or just open your own link and claim it to yourself.</p></details>
    <details class="rv"><summary>What does it cost?</summary><p>Network fees on Robinhood Chain are tiny. Wrapping adds a few cents of ETH into the gift so claiming is free for your friends.</p></details>
  </section>
  <section class="wrap"><div class="big-cta rv"><div class="kick" style="justify-content:center">This Christmas</div><h2>Skip the socks.<br><span class="it">Gift the stock.</span></h2><a class="btn p" href="#make">${Oe.gift}Wrap a stock</a></div></section>`),
      (z("#chips").innerHTML = St.map(
        (i) =>
          `<button data-s="${i.s}" style="--c:${i.c}"><b>${i.s}</b><small>${pt[i.s] ? Yt(pt[i.s]) : ""}</small></button>`,
      ).join("")));
    let e = z("#slider"),
      t = () => {
        (gr("#chips button").forEach((a) =>
          a.classList.toggle("on", a.dataset.s === ht),
        ),
          gr("#pre button").forEach((a) =>
            a.classList.toggle("on", +a.dataset.v === xt),
          ),
          gr("#themes button").forEach((a) =>
            a.classList.toggle("on", a.dataset.k === dn),
          ),
          gr("#gm button").forEach((a) =>
            a.classList.toggle("on", a.dataset.g === hn),
          ),
          gr("#spl button").forEach((a) =>
            a.classList.toggle("on", a.dataset.s === Y0),
          ),
          z("#grp").classList.toggle("open", hn === "group"),
          (z("#gn").textContent = xn),
          (z("#wrap").innerHTML =
            hn === "group"
              ? Oe.users + "Seal the group drop"
              : Oe.gift + "Wrap it"),
          (z("#msg").placeholder = is[dn].ph),
          (e.value = Jm(xt)),
          e.style.setProperty("--p", e.value + "%"),
          (z("#amt").textContent = xt));
        let i = pt[ht];
        ((z("#conv").innerHTML = i
          ? `= <b>${bt(xt / i)} ${ht}</b><br>${hn === "group" ? "about " + Yt(xt / xn) + " a grab" : "at " + Yt(i) + " a share"}`
          : '<span class="ldots">Loading price</span>'),
          (z("#prev").innerHTML = ss(
            ht,
            xt,
            z("#from").value,
            z("#msg").value || is[dn].ph,
            !0,
            dn,
          )));
      },
      n = async () => {
        let i = ht,
          a = z("#spark");
        if (!a) return;
        let o = pn(i),
          c = pt[i];
        if (!c) return;
        let f = await Fm(i).catch(() => null);
        if (i !== ht || !z("#spark")) return;
        if (!f) {
          a.innerHTML = `<div style="flex:1"><b style="font:500 15px var(--b)">${ge(o.n)}</b><div class="fine">${ge(o.s)}<i class="sep"></i>Robinhood Stock Token</div></div><div class="sp-info"><b>${Yt(c)}</b>live</div>`;
          return;
        }
        let u = ((c - f[0].p) / f[0].p) * 100,
          d = u >= 0,
          p = new Date(f[0].ts * 1e3).toLocaleDateString(void 0, {
            month: "short",
            day: "numeric",
          });
        a.innerHTML = `${Gm(f.concat([{ p: c }]), d ? "#C6FF3A" : "#FF6B6B")}<div class="sp-info"><b>${Yt(c)}</b><span class="${d ? "up" : "dn"}"><i class="tri ${d ? "u" : "d"}"></i>${Math.abs(u).toFixed(2)}%</span> since ${p}</div>`;
      };
    ((z("#chips").onclick = (i) => {
      let a = i.target.closest("button");
      a && ((ht = a.dataset.s), t(), n());
    }),
      (z("#pre").onclick = (i) => {
        let a = i.target.closest("button");
        a && ((xt = +a.dataset.v), t());
      }),
      (z("#themes").onclick = (i) => {
        let a = i.target.closest("button");
        a && ((dn = a.dataset.k), t());
      }),
      (z("#gm").onclick = (i) => {
        let a = i.target.closest("button");
        a && ((hn = a.dataset.g), t());
      }),
      (z("#spl").onclick = (i) => {
        let a = i.target.closest("button");
        a && ((Y0 = a.dataset.s), t());
      }),
      gr("#grp .stepper").forEach(
        (i) =>
          (i.onclick = () => {
            ((xn = Math.max(2, Math.min(50, xn + +i.dataset.d))), t());
          }),
      ),
      (e.oninput = () => {
        ((xt = Km(+e.value)), t());
      }),
      (z("#from").oninput = t),
      (z("#msg").oninput = t),
      (z("#wrap").onclick = jm));
    let s = z(".prev");
    (s.addEventListener("pointermove", (i) => {
      if (i.pointerType === "touch") return;
      let a = s.getBoundingClientRect(),
        o = (i.clientX - a.left) / a.width - 0.5,
        c = (i.clientY - a.top) / a.height - 0.5;
      z("#prev").style.transform =
        `rotateY(${o * 18}deg) rotateX(${-c * 18}deg)`;
    }),
      s.addEventListener("pointerleave", () => {
        z("#prev").style.transform = "";
      }),
      (nu = () => {
        (gr("#chips button").forEach((i) => {
          let a = i.querySelector("small");
          a && (a.textContent = pt[i.dataset.s] ? Yt(pt[i.dataset.s]) : "");
        }),
          zm(),
          t(),
          n());
      }),
      t(),
      n(),
      Wm(),
      _m(),
      $m());
  }
  function zm() {
    let r = z("#stack");
    r &&
      gr(".gcard", r).forEach((e) => {
        let t = e.querySelector(".gsym").textContent,
          n = parseFloat(e.querySelector(".gv").textContent.slice(1)),
          s = pt[t];
        s && (e.querySelector(".gsh").textContent = bt(n / s));
      });
  }
  var tu;
  function Wm() {
    clearInterval(tu);
    let r = [
        ["NVIDIA.", "NVDA"],
        ["Tesla.", "TSLA"],
        ["Apple.", "AAPL"],
        ["the S&P 500.", "SPY"],
        ["Microsoft.", "MSFT"],
        ["Amazon.", "AMZN"],
        ["Coinbase.", "COIN"],
      ],
      e = 0;
    tu = setInterval(() => {
      let t = z("#rot");
      if (!t) return clearInterval(tu);
      (t.classList.add("out"),
        setTimeout(() => {
          ((e = (e + 1) % r.length),
            (t.textContent = r[e][0]),
            t.classList.remove("out"));
          let n = z("#stack .c3");
          if (n) {
            let s = document.createElement("div");
            ((s.innerHTML = ss(
              r[e][1],
              25,
              "Santa",
              "Merry Christmas. Hold this till 2030.",
              !0,
              "xmas",
              "c3 flip",
            )),
              n.replaceWith(s.firstElementChild));
          }
        }, 350));
    }, 2600);
  }
  var jx = !1;
  function $m() {
    jx ||
      ((jx = !0),
      addEventListener("pointermove", (r) => {
        let e = z("#stack");
        if (!e || r.pointerType === "touch") return;
        let t = r.clientX / innerWidth - 0.5,
          n = r.clientY / innerHeight - 0.5;
        e.style.transform = `rotateY(${t * 10}deg) rotateX(${-n * 8}deg)`;
      }));
  }
  async function jm() {
    let r = z("#wrap");
    try {
      let e = pn(ht),
        t = pt[ht];
      if (!t) throw new Error("Price not loaded yet, try again in a second");
      if (!(xt >= 1)) throw new Error("Minimum gift is $1");
      (await X0(),
        (r.disabled = !0),
        (r.innerHTML = '<span class="ldots">Checking balance</span>'));
      let n = new Fe(e.a, ci, st.signer),
        s = BigInt(Math.floor((xt / t) * 1e12)) * 1000000n,
        i = await new Fe(e.a, ci, Ue).balanceOf(st.addr);
      if (i < s)
        throw new Error(
          `You need ${bt(xt / t)} ${ht} but your wallet has ${bt(Number(i) / 1e18)}. Get ${ht} in Robinhood Wallet or on Uniswap first.`,
        );
      let a = await Ue.getBalance(st.addr),
        o = hn === "group" ? Bi("0.00001") + Bi("0.000006") * BigInt(xn) : ru;
      if (hn === "group" && xt / xn < 0.5)
        throw new Error("Keep it at least $0.50 a grab");
      if (a < o * 3n)
        throw new Error(
          "You need a little ETH on Robinhood Chain for gas (about $0.20 is plenty)",
        );
      let c = Or.createRandom(),
        f = c.privateKey.slice(2),
        u = z("#from").value.trim(),
        d = z("#msg").value.trim() || is[dn].ph,
        p = hn === "group",
        b = new URLSearchParams({ t: ht, u: String(xt), k: dn });
      (u && b.set("f", u), p && b.set("n", String(xn)));
      let E = { t: ht, u: xt, f: u, m: d, k: dn };
      p &&
        Object.assign(E, {
          n: xn,
          sp: Y0,
          b: await Ue.getBlockNumber(),
          s: st.addr,
        });
      let N = {
          link: `${location.origin}/g?${b}#/${p ? "d" : "g"}/${f}/${Dm(E)}`,
          addr: c.address,
          t: ht,
          u: xt,
          sh: Number(s) / 1e18,
          f: u,
          m: d,
          k: dn,
          sender: st.addr,
          at: Date.now(),
          funded: !1,
          ...(p ? { n: xn, sp: Y0, b: E.b, s: st.addr } : {}),
        },
        R = qo.get();
      (R.unshift(N),
        qo.set(R),
        (r.innerHTML =
          '<span class="ldots">Confirm 1 of 2 in your wallet</span>'),
        await Ka(await n.transfer(c.address, s), `Wrapping ${ht}`),
        (r.innerHTML =
          '<span class="ldots">Confirm 2 of 2 in your wallet</span>'),
        await Ka(
          await st.signer.sendTransaction({ to: c.address, value: o }),
          p ? "Adding grab gas" : "Adding claim gas",
        ));
      let B = qo.get(),
        C = B.find((S) => S.addr === c.address);
      (C && ((C.funded = !0), qo.set(B)), Zm(N));
    } catch (e) {
      e.message !== "no wallet" && Ve(ge(e.shortMessage || e.message), "bad");
    } finally {
      ((r.disabled = !1),
        (r.innerHTML =
          hn === "group"
            ? Oe.users + "Seal the group drop"
            : Oe.gift + "Wrap it"));
    }
  }
  function Ym(r) {
    let e = (0, Zx.default)(0, "M");
    return (
      e.addData(r),
      e.make(),
      e.createSvgTag({ cellSize: 4, margin: 2, scalable: !0 })
    );
  }
  function Zm(r) {
    let e = r.n
        ? `I just dropped $${r.u} of ${r.t} for ${r.n} of you. Fastest fingers win:`
        : `I just gave you ${bt(r.sh)} ${r.t}. Unwrap it here:`,
      t = document.createElement("div");
    ((t.className = "modal"),
      (t.innerHTML = `<div class="sheet"><button class="x" aria-label="Close">${Oe.x}</button>
    <div class="kick">${r.n ? "Group drop sealed" : "Wrapped"}</div><h2 style="margin-bottom:6px">${r.n ? 'Drop it in the <span class="it">group.</span>' : 'Your gift is <span class="it">ready.</span>'}</h2>
    <p class="dim">${r.n ? r.n + " people can grab a piece. Anyone with the link can grab, so share it like cash." : "Anyone with this link can claim it, so send it like cash."}</p>
    <div class="share">${ss(r.t, r.u, r.f, r.m, !1, r.k)}<div class="qr">${Ym(r.link)}</div></div>
    <div class="linkbox"><input readonly value="${ge(r.link)}"><button class="btn p s" id="cp">Copy link</button></div>
    <div class="sharebtns">
      <a class="btn g s" target="_blank" href="https://wa.me/?text=${encodeURIComponent(e + " " + r.link)}">WhatsApp</a>
      <a class="btn g s" target="_blank" href="https://t.me/share/url?url=${encodeURIComponent(r.link)}&text=${encodeURIComponent(e)}">Telegram</a>
      <a class="btn g s" target="_blank" href="https://x.com/intent/post?text=${encodeURIComponent((r.n ? "Just dropped $" + r.u + " of $" + r.t + " for " + r.n + " people." : "Just wrapped " + bt(r.sh) + " $" + r.t + " as a gift.") + " Skip the socks, gift the stock: " + location.origin)}">Brag on X</a>
      <a class="btn g s" href="#/mine">My gifts</a></div></div>`),
      document.body.appendChild(t),
      (t.querySelector(".x").onclick = () => t.remove()),
      t
        .querySelector('[href="#/mine"]')
        .addEventListener("click", () => t.remove()),
      (t.querySelector("#cp").onclick = async () => {
        try {
          (await navigator.clipboard.writeText(r.link),
            Ve("Link copied", "ok"));
        } catch {
          t.querySelector("input").select();
        }
      }),
      ec());
  }
  async function tp(r) {
    let e = await Promise.all(
        St.map((n) => new Fe(n.a, ci, Ue).balanceOf(r).catch(() => 0n)),
      ),
      t = await Ue.getBalance(r).catch(() => 0n);
    return {
      items: St.map((n, s) => ({ t: n, raw: e[s] })).filter((n) => n.raw > 0n),
      eth: t,
    };
  }
  async function qm(r, e) {
    let t;
    try {
      t = new Or("0x" + r, Ue);
    } catch {
      Qa.innerHTML =
        '<section class="wrap center" style="padding-top:120px"><h2>This link looks broken.</h2><a class="btn p" href="#/">Go home</a></section>';
      return;
    }
    let n = pn(e.t) || St[0],
      s = is[e.k] || is.xmas;
    Qa.innerHTML = `<section class="wrap claim" style="--c:${n.c}">
    <div class="rays" id="rays"></div>
    <div class="kick" style="justify-content:center">${e.f ? ge(s.occ) + " from " + ge(e.f) : "Someone sent you a gift"}</div>
    <h1 class="ch">You got <span class="it">a stock.</span></h1>
    ${e.m ? `<p class="cmsg">\u201C${ge(e.m)}\u201D</p>` : ""}
    <div class="boxw" id="boxw"><div class="box" id="box"><div class="lid"></div><div class="base"></div><div class="bow"></div></div><div class="tap">Tap to unwrap</div></div>
    <div id="reveal" class="reveal"></div></section>`;
    let i = null,
      a = () =>
        tp(t.address)
          .then((o) => {
            i = o;
          })
          .catch(() => setTimeout(a, 1500));
    (a(),
      (z("#boxw").onclick = async () => {
        let o = z("#box");
        if (!o.classList.contains("open")) {
          if (navigator.vibrate)
            try {
              navigator.vibrate([30, 40, 60]);
            } catch {}
          for (
            o.classList.add("open"),
              z(".tap")?.remove(),
              ec(),
              z("#rays").classList.add("on");
            !i;
          )
            await iu(200);
          setTimeout(() => {
            ((z("#boxw").style.display = "none"), Xm(t, i, e));
          }, 650);
        }
      }));
  }
  function Xm(r, e, t) {
    let n = z("#reveal");
    if (!e.items.length) {
      ((n.innerHTML = `<div class="panel center"><h3>Already unwrapped</h3><p class="dim">This gift has been claimed. Want to send one?</p><a class="btn p" href="#/">${Oe.gift}Wrap a stock</a></div>`),
        n.classList.add("in"));
      return;
    }
    let s = e.items[0],
      i = pt[s.t.s],
      a = Number(s.raw) / 1e18,
      o = i ? a * i : t.u || 0;
    ((n.innerHTML = `${ss(s.t.s, o, t.f, "", !0, t.k)}
    ${
      e.items.length > 1
        ? `<p class="dim center">+ ${e.items
            .slice(1)
            .map((c) => bt(Number(c.raw) / 1e18) + " " + c.t.s)
            .join(", ")}</p>`
        : ""
    }
    <div class="panel claimbox">
      <div class="lbl">Send it to your wallet</div>
      <button class="btn p wide" id="cw">Connect wallet & claim</button>
      <div class="or">or paste any Robinhood Chain / Ethereum address</div>
      <div class="linkbox"><input id="to" placeholder="0x" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn g s" id="ct">Claim</button></div>
      <p class="fine">No wallet yet? Get <a href="https://robinhood.com/wallet" target="_blank">Robinhood Wallet</a> or <a href="https://metamask.io" target="_blank">MetaMask</a>, copy your address, come back to this link.</p>
    </div>`),
      n.classList.add("in"),
      Xo(z(".gsh", n), a, (c) => bt(Math.max(c, 1e-9)), 1300),
      Xo(z(".gv", n), o, (c) => Yt(c), 1300),
      (z("#cw").onclick = async () => {
        try {
          let c = await X0();
          await su(r, e, c);
        } catch (c) {
          c.message !== "no wallet" &&
            Ve(ge(c.shortMessage || c.message), "bad");
        }
      }),
      (z("#ct").onclick = async () => {
        let c = z("#to").value.trim();
        if (!so(c)) return Ve("That is not a valid 0x address", "bad");
        try {
          await su(r, e, te(c));
        } catch (f) {
          Ve(ge(f.shortMessage || f.message), "bad");
        }
      }));
  }
  async function su(r, e, t, n) {
    let s = gr("#cw,#ct,[data-back]");
    s.forEach((a) => (a.disabled = !0));
    let i = z("#cw");
    i && (i.innerHTML = '<span class="ldots">Claiming</span>');
    try {
      let a = ru / 4n;
      if ((await Ue.getBalance(r.address)) < a) {
        if (!st.signer)
          throw new Error(
            "This gift is missing its claim gas. Connect a wallet with a little ETH to claim.",
          );
        await Ka(
          await st.signer.sendTransaction({ to: r.address, value: ru }),
          "Adding gas",
        );
      }
      for (let o of e.items)
        await Ka(
          await new Fe(o.t.a, ci, r).transfer(t, o.raw),
          (n ? "Returning " : "Claiming ") + o.t.s,
        );
      try {
        let o = await Ue.getFeeData(),
          c = (o.gasPrice || 20000000n) * 2n,
          f = await Ue.estimateGas({ from: r.address, to: t, value: 1n }),
          u = await Ue.getBalance(r.address),
          d = u - f * c;
        d > 0n &&
          (await r.sendTransaction({
            to: t,
            value: d,
            gasLimit: f,
            gasPrice: c,
          }));
      } catch {}
      if (n) return (Ve("Gift returned to your wallet", "ok"), au());
      ((z("#reveal").innerHTML =
        `<div class="panel center done"><div class="big">${Oe.check}</div><h2>It's <span class="it">yours.</span></h2>
      <p class="dim">${e.items.map((o) => bt(Number(o.raw) / 1e18) + " " + o.t.s).join(" + ")} is now in <b>${q0(t)}</b> on Robinhood Chain.</p>
      <div class="cta" style="justify-content:center"><a class="btn g" target="_blank" href="${Z0}/address/${t}">View wallet</a><a class="btn p" href="#/">${Oe.gift}Send one back</a></div></div>`),
        ec(),
        setTimeout(ec, 500));
    } finally {
      (s.forEach((a) => (a.disabled = !1)),
        i &&
          document.contains(i) &&
          (i.textContent = "Connect wallet & claim"));
    }
  }
  async function au() {
    let r = qo.get();
    Qa.innerHTML = `<section class="wrap"><div class="kick">My gifts</div><h2>Gifts you <span class="it">wrapped.</span></h2>
    <p class="dim" style="margin:-14px 0 22px">Saved on this device only. Keep your links safe.</p><div id="list" class="list">${r.length ? "" : '<div class="panel center"><p class="dim">No gifts yet on this device.</p><a class="btn p" href="#/">' + Oe.gift + "Wrap a stock</a></div>"}</div></section>`;
    let e = z("#list");
    for (let t of r) {
      let n = pn(t.t) || St[0],
        s = document.createElement("div");
      if (
        ((s.className = "panel grow spot"),
        (s.innerHTML = `<div class="mono" style="--c:${n.c}">${ge(n.s[0])}</div><div><b>${t.n ? ge(t.t) + " group drop" : bt(t.sh) + " " + ge(t.t)}</b> <span class="dim"><i class="sep"></i>${Yt(t.u)}<i class="sep"></i>${new Date(t.at).toLocaleDateString()}${t.f ? '<i class="sep"></i>from ' + ge(t.f) : ""}</span></div><div class="st dim ldots">Checking</div><div class="acts"></div>`),
        e.appendChild(s),
        t.n)
      ) {
        i2(t, s);
        continue;
      }
      tp(t.addr).then((i) => {
        let a = s.querySelector(".st"),
          o = s.querySelector(".acts");
        if (!i.items.length) {
          a.innerHTML = '<span class="okc">' + Oe.check + " Claimed</span>";
          return;
        }
        (a.classList.remove("ldots"),
          (a.textContent = "Waiting to be claimed"),
          (o.innerHTML =
            '<button class="btn g s" data-copy>Copy link</button><button class="btn g s" data-back>Take back</button>'),
          (o.querySelector("[data-copy]").onclick = () =>
            navigator.clipboard
              .writeText(t.link)
              .then(() => Ve("Link copied", "ok"))),
          (o.querySelector("[data-back]").onclick = async () => {
            try {
              let c = new Or(
                "0x" + t.link.match(/\/g\/([0-9a-fA-F]{64})/)[1],
                Ue,
              );
              await su(c, i, t.sender, !0);
            } catch (c) {
              Ve(ge(c.shortMessage || c.message), "bad");
            }
          }));
      });
    }
  }
  async function ou(r, e) {
    let t = pn(e.t) || St[0],
      [n, s] = await Promise.all([
        new Fe(t.a, ci, Ue).balanceOf(r.address),
        fetch(`/api/claims?tk=${t.a}&from=${r.address}&b=${e.b || ""}`).then(
          (o) => o.json(),
        ),
      ]);
    if (s.error) throw new Error(s.error);
    let i = e.s ? te(e.s) : null,
      a = (s.claims || []).filter((o) => !i || o.to !== i);
    return {
      t,
      bal: n,
      claims: a,
      refunded: (s.claims || []).some((o) => i && o.to === i),
      left: Math.max(0, (e.n || 1) - a.length),
    };
  }
  function e2(r, e, t) {
    if (e <= 1) return r;
    if (t === "even") return r / BigInt(e);
    let n = (r * 2n) / BigInt(e),
      s = crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296,
      i = (n * BigInt(Math.floor((0.06 + 0.94 * s) * 1e6))) / 1000000n,
      a = r / BigInt(e * 20);
    i < a && (i = a);
    let o = r - BigInt(e - 1);
    return (i > o && (i = o), i > 0n ? i : 1n);
  }
  var j0 = {
    get() {
      try {
        return JSON.parse(localStorage.getItem("stocking_grabbed") || "{}");
      } catch {
        return {};
      }
    },
    set(r) {
      try {
        localStorage.setItem("stocking_grabbed", JSON.stringify(r));
      } catch {}
    },
  };
  async function t2(r, e) {
    let t;
    try {
      t = new Or("0x" + r, Ue);
    } catch {
      Qa.innerHTML =
        '<section class="wrap center" style="padding-top:120px"><h2>This link looks broken.</h2><a class="btn p" href="#/">Go home</a></section>';
      return;
    }
    let n = pn(e.t) || St[0];
    Qa.innerHTML = `<section class="wrap claim drop" style="--c:${n.c}">
    <div class="rays" id="rays"></div>
    <div class="kick" style="justify-content:center">${e.f ? ge(e.f) + " dropped a group gift" : "A group gift just dropped"}</div>
    <h1 class="ch">$${ge(e.u)} of ${ge(n.n)}.<br><span class="it">${ge(e.n)} grabs. Go.</span></h1>
    ${e.m ? `<p class="cmsg">\u201C${ge(e.m)}\u201D</p>` : ""}
    <div class="boxw" id="boxw"><div class="box" id="box"><div class="lid"></div><div class="base"></div><div class="bow"></div></div><div class="tap" id="taphint">Tap to grab your piece</div></div>
    <div id="reveal" class="reveal"></div>
    <div class="sheetin" id="where"></div>
    <div class="panel board" id="board"><div class="bhead"><b><span class="ldots">Loading grabs</span></b></div></div>
  </section>`;
    let s = null,
      i = async () => {
        try {
          ((s = await ou(t, e)), s2(s, e));
        } catch {
          let f = z("#board");
          f &&
            (f.innerHTML =
              '<div class="bhead"><b>Could not load grabs</b></div>');
        }
      };
    await i();
    let a = j0.get()[t.address];
    (a && Yx(a, s, e, !0),
      (z("#boxw").onclick = () => {
        if (!(
          !s ||
          z("#box").classList.contains("open") ||
          z("#box").classList.contains("busy")
        )) {
          if (j0.get()[t.address])
            return Ve("You already grabbed this one", "bad");
          if (s.left <= 0 || s.bal === 0n)
            return Ve("Too slow. This drop is empty.", "bad");
          r2(async (c) => {
            let f = z("#box");
            (f.classList.add("busy"),
              (z("#taphint").innerHTML =
                '<span class="ldots">Grabbing</span>'));
            try {
              let u = await n2(t, e, c),
                d = { amount: u.amount.toString(), to: c, tx: u.tx },
                p = j0.get();
              ((p[t.address] = d), j0.set(p), await i(), Yx(d, s, e, !1));
            } catch (u) {
              (f.classList.remove("busy"),
                (z("#taphint").textContent = "Tap to grab your piece"),
                Ve(ge(u.shortMessage || u.message), "bad"));
            }
          });
        }
      }));
    let o = setInterval(() => {
      if (!document.contains(z("#board"))) return clearInterval(o);
      i();
    }, 12e3);
  }
  function r2(r) {
    let e = z("#where");
    ((e.innerHTML = `<div class="panel claimbox"><div class="lbl">Where should your piece land?</div>
    <button class="btn p wide" id="cw">Connect wallet & grab</button>
    <div class="or">or paste any Robinhood Chain / Ethereum address</div>
    <div class="linkbox"><input id="to" placeholder="0x" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn g s" id="ct">Grab</button></div>
    <p class="fine">No wallet yet? Get <a href="https://robinhood.com/wallet" target="_blank">Robinhood Wallet</a> or <a href="https://metamask.io" target="_blank">MetaMask</a>, copy your address, then come back fast.</p></div>`),
      e.classList.add("in"),
      e.scrollIntoView({ behavior: "smooth", block: "center" }));
    let t = (n) => {
      (e.classList.remove("in"),
        (e.innerHTML = ""),
        z("#boxw").scrollIntoView({ behavior: "smooth", block: "center" }),
        r(n));
    };
    ((z("#cw").onclick = async () => {
      try {
        t(await X0());
      } catch (n) {
        n.message !== "no wallet" && Ve(ge(n.shortMessage || n.message), "bad");
      }
    }),
      (z("#ct").onclick = () => {
        let n = z("#to").value.trim();
        if (!so(n)) return Ve("That is not a valid 0x address", "bad");
        t(te(n));
      }));
  }
  async function n2(r, e, t) {
    for (let n = 0; n < 4; n++) {
      let s = await ou(r, e);
      if (s.claims.some((a) => a.to === te(t)))
        throw new Error("That wallet already grabbed from this drop");
      if (s.left <= 0 || s.bal === 0n)
        throw new Error("Too slow. This drop is empty.");
      let i = e2(s.bal, s.left, e.sp);
      try {
        let a = await Ue.getTransactionCount(r.address, "pending"),
          o = await Ue.getFeeData(),
          c = (o.gasPrice || 20000000n) * 2n,
          f = await new Fe(s.t.a, ci, r).transfer(t, i, {
            nonce: a,
            gasPrice: c,
          });
        if ((await Ka(f, `Grabbing ${s.t.s}`), s.left === 1 && e.s))
          try {
            let u = await Ue.getBalance(r.address),
              d = 21000n * c * 2n;
            u > d &&
              (await r.sendTransaction({
                to: e.s,
                value: u - d,
                gasLimit: 21000n,
                gasPrice: c * 2n,
              }));
          } catch {}
        return { amount: i, tx: f.hash };
      } catch (a) {
        if (
          /nonce|replacement|already known|underpriced|exceeds balance|insufficient/i.test(
            String(a.shortMessage || a.message),
          ) &&
          n < 3
        ) {
          await iu(700 + Math.random() * 900);
          continue;
        }
        throw a;
      }
    }
    throw new Error("The drop is busy, try again");
  }
  function Yx(r, e, t, n) {
    let s = pn(t.t) || St[0],
      i = Number(BigInt(r.amount)) / 1e18,
      a = pt[s.s],
      o = a ? i * a : 0,
      c =
        e &&
        e.claims.length > 1 &&
        e.claims.every((d) => BigInt(d.amount) <= BigInt(r.amount)),
      f = z("#box");
    (f.classList.remove("busy"),
      f.classList.add("open"),
      z("#rays").classList.add("on"),
      (z("#taphint").textContent = n
        ? "You already grabbed this drop"
        : "You got a piece"),
      n
        ? (z("#boxw").style.display = "none")
        : (ec(),
          setTimeout(() => {
            z("#boxw").style.display = "none";
          }, 650)));
    let u = z("#reveal");
    if (
      ((u.innerHTML = `${c ? `<div class="luck">${Oe.crown}Luckiest so far</div>` : ""}${ss(s.s, o, t.f, "", !0, t.k)}
    <div class="dim center" style="gap:4px">Sent to ${q0(r.to)}</div>
    <div class="cta" style="justify-content:center"><a class="btn g s" target="_blank" href="${Z0}/tx/${r.tx}">View transaction</a><a class="btn p s" href="#/">${Oe.gift}Drop your own</a></div>`),
      u.classList.add("in"),
      !n)
    )
      (Xo(z(".gsh", u), i, (d) => bt(Math.max(d, 1e-9)), 1300),
        Xo(z(".gv", u), o, (d) => Yt(d), 1300));
    else {
      let d = z(".gsh", u);
      d && (d.textContent = bt(i));
    }
  }
  function s2(r, e) {
    let t = z("#board");
    if (!t) return;
    let n = r.t,
      s = e.n || 1,
      i = s - r.left,
      a = pt[n.s],
      o = [...r.claims].sort((c, f) =>
        BigInt(f.amount) > BigInt(c.amount) ? 1 : -1,
      )[0]?.to;
    ((t.innerHTML = `<div class="bhead"><b>${i} of ${s} grabbed</b><span class="dim">${r.bal > 0n ? bt(Number(r.bal) / 1e18) + " " + n.s + " left" : r.refunded ? "Returned to sender" : "All gone"}</span></div>
    <div class="bar"><i style="width:${Math.min(100, (i / s) * 100)}%"></i></div>
    <div class="rows">${
      r.claims.length
        ? r.claims
            .slice()
            .reverse()
            .map((c) => {
              let f = Number(BigInt(c.amount)) / 1e18;
              return `<div class="row ${c.to === o && r.claims.length > 1 ? "top" : ""}"><span class="who">${c.to === o && r.claims.length > 1 ? Oe.crown : '<i class="dot"></i>'}${q0(c.to)}</span><span class="amt">${bt(f)} ${n.s}${a ? `<small>${Yt(f * a)}</small>` : ""}</span></div>`;
            })
            .join("")
        : '<div class="empty dim">No grabs yet. Be first.</div>'
    }</div>`),
      (r.left <= 0 || r.bal === 0n) &&
        !z("#box")?.classList.contains("open") &&
        (z("#taphint").textContent = r.refunded
          ? "This drop was closed by the sender"
          : "Every piece is taken"));
  }
  function i2(r, e) {
    let t = new Or("0x" + r.link.match(/\/d\/([0-9a-fA-F]{64})/)[1], Ue);
    ou(t, r)
      .then((n) => {
        let s = e.querySelector(".st"),
          i = e.querySelector(".acts");
        (s.classList.remove("ldots"),
          (s.textContent =
            n.bal > 0n
              ? `${r.n - n.left} of ${r.n} grabbed`
              : n.refunded
                ? "Taken back"
                : "All grabbed"),
          (i.innerHTML = `<button class="btn g s" data-copy>Copy link</button>${n.bal > 0n ? '<button class="btn g s" data-back>Take back the rest</button>' : ""}`),
          (i.querySelector("[data-copy]").onclick = () =>
            navigator.clipboard
              .writeText(r.link)
              .then(() => Ve("Link copied", "ok"))));
        let a = i.querySelector("[data-back]");
        a &&
          (a.onclick = async () => {
            ((a.disabled = !0),
              (a.innerHTML = '<span class="ldots">Taking back</span>'));
            try {
              let o = await Ue.getFeeData(),
                c = (o.gasPrice || 20000000n) * 2n;
              await Ka(
                await new Fe(n.t.a, ci, t).transfer(r.s, n.bal, {
                  gasPrice: c,
                }),
                "Returning " + n.t.s,
              );
              try {
                let f = await Ue.getBalance(t.address),
                  u = 21000n * c * 2n;
                f > u &&
                  (await t.sendTransaction({
                    to: r.s,
                    value: f - u,
                    gasLimit: 21000n,
                    gasPrice: c * 2n,
                  }));
              } catch {}
              (Ve("The rest is back in your wallet", "ok"), au());
            } catch (o) {
              (Ve(ge(o.shortMessage || o.message), "bad"),
                (a.disabled = !1),
                (a.textContent = "Take back the rest"));
            }
          });
      })
      .catch(() => {
        e.querySelector(".st").textContent = "Could not load";
      });
  }
  function ec() {
    let r = document.createElement("canvas");
    ((r.className = "confetti"), document.body.appendChild(r));
    let e = Math.min(2, devicePixelRatio || 1),
      t = r.getContext("2d"),
      n = innerWidth,
      s = innerHeight;
    ((r.width = n * e),
      (r.height = s * e),
      (r.style.width = n + "px"),
      (r.style.height = s + "px"),
      t.scale(e, e));
    let i = ["#C6FF3A", "#FF3B3B", "#FFD36A", "#F4F1E8", "#5EE7A0"],
      a = Array.from({ length: 180 }, () => ({
        x: n / 2,
        y: s * 0.45,
        vx: (Math.random() - 0.5) * 18,
        vy: -Math.random() * 18 - 4,
        r: Math.random() * 6.28,
        s: 4 + Math.random() * 7,
        c: i[(Math.random() * 5) | 0],
      })),
      o = 0,
      c = () => {
        t.clearRect(0, 0, n, s);
        for (let f of a)
          ((f.vy += 0.42),
            (f.vx *= 0.99),
            (f.x += f.vx),
            (f.y += f.vy),
            (f.r += 0.2),
            t.save(),
            t.translate(f.x, f.y),
            t.rotate(f.r),
            (t.fillStyle = f.c),
            t.fillRect(-f.s / 2, -f.s / 4, f.s, f.s / 2),
            t.restore());
        ++o < 160 ? requestAnimationFrame(c) : r.remove();
      };
    c();
  }
  function a2() {
    let r = z("#snow"),
      e = r.getContext("2d"),
      t,
      n,
      s = () => {
        ((t = r.width = innerWidth), (n = r.height = innerHeight));
      };
    (s(), addEventListener("resize", s));
    let i = Array.from({ length: 70 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.6 + Math.random() * 1.8,
        v: 0.2 + Math.random() * 0.6,
        p: Math.random() * 6,
      })),
      a = (o) => {
        e.clearRect(0, 0, t, n);
        for (let c of i)
          ((c.y += (c.v / n) * 2),
            c.y > 1 && (c.y = 0),
            (e.globalAlpha = 0.5),
            (e.fillStyle = "#F4F1E8"),
            e.beginPath(),
            e.arc(
              (c.x + Math.sin(o / 2e3 + c.p) * 0.01) * t,
              c.y * n,
              c.r,
              0,
              6.28,
            ),
            e.fill());
        requestAnimationFrame(a);
      };
    requestAnimationFrame(a);
  }
  z("#wbtn").onclick = () =>
    X0().catch((r) => {
      r.message !== "no wallet" && Ve(ge(r.shortMessage || r.message), "bad");
    });
  a2();
  ep();
  Mm().then(() => {
    z("#chips") && nu && nu();
  });
})();
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/abstract/utils.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/abstract/modular.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/abstract/curve.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/abstract/weierstrass.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/_shortw_utils.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/esm/secp256k1.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

aes-js/lib.esm/aes.js:
  (*! MIT License. Copyright 2015-2022 Richard Moore <me@ricmoo.com>. See LICENSE.txt. *)
*/
