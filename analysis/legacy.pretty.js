(function () {
  const a = document.createElement("link").relList;
  if (a && a.supports && a.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) u(s);
  new MutationObserver((s) => {
    for (const f of s)
      if (f.type === "childList")
        for (const h of f.addedNodes)
          h.tagName === "LINK" && h.rel === "modulepreload" && u(h);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(s) {
    const f = {};
    return (
      s.integrity && (f.integrity = s.integrity),
      s.referrerPolicy && (f.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (f.credentials = "include")
        : s.crossOrigin === "anonymous"
          ? (f.credentials = "omit")
          : (f.credentials = "same-origin"),
      f
    );
  }
  function u(s) {
    if (s.ep) return;
    s.ep = !0;
    const f = r(s);
    fetch(s.href, f);
  }
})();
var Js = { exports: {} },
  ji = {};
var Z0;
function w_() {
  if (Z0) return ji;
  Z0 = 1;
  var _ = Symbol.for("react.transitional.element"),
    a = Symbol.for("react.fragment");
  function r(u, s, f) {
    var h = null;
    if (
      (f !== void 0 && (h = "" + f),
      s.key !== void 0 && (h = "" + s.key),
      "key" in s)
    ) {
      f = {};
      for (var m in s) m !== "key" && (f[m] = s[m]);
    } else f = s;
    return (
      (s = f.ref),
      { $$typeof: _, type: u, key: h, ref: s !== void 0 ? s : null, props: f }
    );
  }
  return ((ji.Fragment = a), (ji.jsx = r), (ji.jsxs = r), ji);
}
var K0;
function G_() {
  return (K0 || ((K0 = 1), (Js.exports = w_())), Js.exports);
}
var j = G_(),
  Fs = { exports: {} },
  it = {};
var k0;
function L_() {
  if (k0) return it;
  k0 = 1;
  var _ = Symbol.for("react.transitional.element"),
    a = Symbol.for("react.portal"),
    r = Symbol.for("react.fragment"),
    u = Symbol.for("react.strict_mode"),
    s = Symbol.for("react.profiler"),
    f = Symbol.for("react.consumer"),
    h = Symbol.for("react.context"),
    m = Symbol.for("react.forward_ref"),
    g = Symbol.for("react.suspense"),
    d = Symbol.for("react.memo"),
    p = Symbol.for("react.lazy"),
    v = Symbol.for("react.activity"),
    x = Symbol.iterator;
  function z(E) {
    return E === null || typeof E != "object"
      ? null
      : ((E = (x && E[x]) || E["@@iterator"]),
        typeof E == "function" ? E : null);
  }
  var C = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    S = Object.assign,
    H = {};
  function w(E, q, F) {
    ((this.props = E),
      (this.context = q),
      (this.refs = H),
      (this.updater = F || C));
  }
  ((w.prototype.isReactComponent = {}),
    (w.prototype.setState = function (E, q) {
      if (typeof E != "object" && typeof E != "function" && E != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, E, q, "setState");
    }),
    (w.prototype.forceUpdate = function (E) {
      this.updater.enqueueForceUpdate(this, E, "forceUpdate");
    }));
  function L() {}
  L.prototype = w.prototype;
  function Q(E, q, F) {
    ((this.props = E),
      (this.context = q),
      (this.refs = H),
      (this.updater = F || C));
  }
  var Z = (Q.prototype = new L());
  ((Z.constructor = Q), S(Z, w.prototype), (Z.isPureReactComponent = !0));
  var X = Array.isArray;
  function V() {}
  var N = { H: null, A: null, T: null, S: null },
    K = Object.prototype.hasOwnProperty;
  function J(E, q, F) {
    var W = F.ref;
    return {
      $$typeof: _,
      type: E,
      key: q,
      ref: W !== void 0 ? W : null,
      props: F,
    };
  }
  function tt(E, q) {
    return J(E.type, q, E.props);
  }
  function mt(E) {
    return typeof E == "object" && E !== null && E.$$typeof === _;
  }
  function ut(E) {
    var q = { "=": "=0", ":": "=2" };
    return (
      "$" +
      E.replace(/[=:]/g, function (F) {
        return q[F];
      })
    );
  }
  var yt = /\/+/g;
  function St(E, q) {
    return typeof E == "object" && E !== null && E.key != null
      ? ut("" + E.key)
      : q.toString(36);
  }
  function Et(E) {
    switch (E.status) {
      case "fulfilled":
        return E.value;
      case "rejected":
        throw E.reason;
      default:
        switch (
          (typeof E.status == "string"
            ? E.then(V, V)
            : ((E.status = "pending"),
              E.then(
                function (q) {
                  E.status === "pending" &&
                    ((E.status = "fulfilled"), (E.value = q));
                },
                function (q) {
                  E.status === "pending" &&
                    ((E.status = "rejected"), (E.reason = q));
                },
              )),
          E.status)
        ) {
          case "fulfilled":
            return E.value;
          case "rejected":
            throw E.reason;
        }
    }
    throw E;
  }
  function R(E, q, F, W, at) {
    var st = typeof E;
    (st === "undefined" || st === "boolean") && (E = null);
    var zt = !1;
    if (E === null) zt = !0;
    else
      switch (st) {
        case "bigint":
        case "string":
        case "number":
          zt = !0;
          break;
        case "object":
          switch (E.$$typeof) {
            case _:
            case a:
              zt = !0;
              break;
            case p:
              return ((zt = E._init), R(zt(E._payload), q, F, W, at));
          }
      }
    if (zt)
      return (
        (at = at(E)),
        (zt = W === "" ? "." + St(E, 0) : W),
        X(at)
          ? ((F = ""),
            zt != null && (F = zt.replace(yt, "$&/") + "/"),
            R(at, q, F, "", function (Xa) {
              return Xa;
            }))
          : at != null &&
            (mt(at) &&
              (at = tt(
                at,
                F +
                  (at.key == null || (E && E.key === at.key)
                    ? ""
                    : ("" + at.key).replace(yt, "$&/") + "/") +
                  zt,
              )),
            q.push(at)),
        1
      );
    zt = 0;
    var he = W === "" ? "." : W + ":";
    if (X(E))
      for (var Vt = 0; Vt < E.length; Vt++)
        ((W = E[Vt]), (st = he + St(W, Vt)), (zt += R(W, q, F, st, at)));
    else if (((Vt = z(E)), typeof Vt == "function"))
      for (E = Vt.call(E), Vt = 0; !(W = E.next()).done;)
        ((W = W.value), (st = he + St(W, Vt++)), (zt += R(W, q, F, st, at)));
    else if (st === "object") {
      if (typeof E.then == "function") return R(Et(E), q, F, W, at);
      throw (
        (q = String(E)),
        Error(
          "Objects are not valid as a React child (found: " +
            (q === "[object Object]"
              ? "object with keys {" + Object.keys(E).join(", ") + "}"
              : q) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return zt;
  }
  function k(E, q, F) {
    if (E == null) return E;
    var W = [],
      at = 0;
    return (
      R(E, W, "", "", function (st) {
        return q.call(F, st, at++);
      }),
      W
    );
  }
  function P(E) {
    if (E._status === -1) {
      var q = E._result;
      ((q = q()),
        q.then(
          function (F) {
            (E._status === 0 || E._status === -1) &&
              ((E._status = 1), (E._result = F));
          },
          function (F) {
            (E._status === 0 || E._status === -1) &&
              ((E._status = 2), (E._result = F));
          },
        ),
        E._status === -1 && ((E._status = 0), (E._result = q)));
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var gt =
      typeof reportError == "function"
        ? reportError
        : function (E) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var q = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof E == "object" &&
                  E !== null &&
                  typeof E.message == "string"
                    ? String(E.message)
                    : String(E),
                error: E,
              });
              if (!window.dispatchEvent(q)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", E);
              return;
            }
            console.error(E);
          },
    vt = {
      map: k,
      forEach: function (E, q, F) {
        k(
          E,
          function () {
            q.apply(this, arguments);
          },
          F,
        );
      },
      count: function (E) {
        var q = 0;
        return (
          k(E, function () {
            q++;
          }),
          q
        );
      },
      toArray: function (E) {
        return (
          k(E, function (q) {
            return q;
          }) || []
        );
      },
      only: function (E) {
        if (!mt(E))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return E;
      },
    };
  return (
    (it.Activity = v),
    (it.Children = vt),
    (it.Component = w),
    (it.Fragment = r),
    (it.Profiler = s),
    (it.PureComponent = Q),
    (it.StrictMode = u),
    (it.Suspense = g),
    (it.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = N),
    (it.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (E) {
        return N.H.useMemoCache(E);
      },
    }),
    (it.cache = function (E) {
      return function () {
        return E.apply(null, arguments);
      };
    }),
    (it.cacheSignal = function () {
      return null;
    }),
    (it.cloneElement = function (E, q, F) {
      if (E == null)
        throw Error(
          "The argument must be a React element, but you passed " + E + ".",
        );
      var W = S({}, E.props),
        at = E.key;
      if (q != null)
        for (st in (q.key !== void 0 && (at = "" + q.key), q))
          !K.call(q, st) ||
            st === "key" ||
            st === "__self" ||
            st === "__source" ||
            (st === "ref" && q.ref === void 0) ||
            (W[st] = q[st]);
      var st = arguments.length - 2;
      if (st === 1) W.children = F;
      else if (1 < st) {
        for (var zt = Array(st), he = 0; he < st; he++)
          zt[he] = arguments[he + 2];
        W.children = zt;
      }
      return J(E.type, at, W);
    }),
    (it.createContext = function (E) {
      return (
        (E = {
          $$typeof: h,
          _currentValue: E,
          _currentValue2: E,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (E.Provider = E),
        (E.Consumer = { $$typeof: f, _context: E }),
        E
      );
    }),
    (it.createElement = function (E, q, F) {
      var W,
        at = {},
        st = null;
      if (q != null)
        for (W in (q.key !== void 0 && (st = "" + q.key), q))
          K.call(q, W) &&
            W !== "key" &&
            W !== "__self" &&
            W !== "__source" &&
            (at[W] = q[W]);
      var zt = arguments.length - 2;
      if (zt === 1) at.children = F;
      else if (1 < zt) {
        for (var he = Array(zt), Vt = 0; Vt < zt; Vt++)
          he[Vt] = arguments[Vt + 2];
        at.children = he;
      }
      if (E && E.defaultProps)
        for (W in ((zt = E.defaultProps), zt))
          at[W] === void 0 && (at[W] = zt[W]);
      return J(E, st, at);
    }),
    (it.createRef = function () {
      return { current: null };
    }),
    (it.forwardRef = function (E) {
      return { $$typeof: m, render: E };
    }),
    (it.isValidElement = mt),
    (it.lazy = function (E) {
      return { $$typeof: p, _payload: { _status: -1, _result: E }, _init: P };
    }),
    (it.memo = function (E, q) {
      return { $$typeof: d, type: E, compare: q === void 0 ? null : q };
    }),
    (it.startTransition = function (E) {
      var q = N.T,
        F = {};
      N.T = F;
      try {
        var W = E(),
          at = N.S;
        (at !== null && at(F, W),
          typeof W == "object" &&
            W !== null &&
            typeof W.then == "function" &&
            W.then(V, gt));
      } catch (st) {
        gt(st);
      } finally {
        (q !== null && F.types !== null && (q.types = F.types), (N.T = q));
      }
    }),
    (it.unstable_useCacheRefresh = function () {
      return N.H.useCacheRefresh();
    }),
    (it.use = function (E) {
      return N.H.use(E);
    }),
    (it.useActionState = function (E, q, F) {
      return N.H.useActionState(E, q, F);
    }),
    (it.useCallback = function (E, q) {
      return N.H.useCallback(E, q);
    }),
    (it.useContext = function (E) {
      return N.H.useContext(E);
    }),
    (it.useDebugValue = function () {}),
    (it.useDeferredValue = function (E, q) {
      return N.H.useDeferredValue(E, q);
    }),
    (it.useEffect = function (E, q) {
      return N.H.useEffect(E, q);
    }),
    (it.useEffectEvent = function (E) {
      return N.H.useEffectEvent(E);
    }),
    (it.useId = function () {
      return N.H.useId();
    }),
    (it.useImperativeHandle = function (E, q, F) {
      return N.H.useImperativeHandle(E, q, F);
    }),
    (it.useInsertionEffect = function (E, q) {
      return N.H.useInsertionEffect(E, q);
    }),
    (it.useLayoutEffect = function (E, q) {
      return N.H.useLayoutEffect(E, q);
    }),
    (it.useMemo = function (E, q) {
      return N.H.useMemo(E, q);
    }),
    (it.useOptimistic = function (E, q) {
      return N.H.useOptimistic(E, q);
    }),
    (it.useReducer = function (E, q, F) {
      return N.H.useReducer(E, q, F);
    }),
    (it.useRef = function (E) {
      return N.H.useRef(E);
    }),
    (it.useState = function (E) {
      return N.H.useState(E);
    }),
    (it.useSyncExternalStore = function (E, q, F) {
      return N.H.useSyncExternalStore(E, q, F);
    }),
    (it.useTransition = function () {
      return N.H.useTransition();
    }),
    (it.version = "19.2.3"),
    it
  );
}
var J0;
function Ef() {
  return (J0 || ((J0 = 1), (Fs.exports = L_())), Fs.exports);
}
var lt = Ef(),
  Ws = { exports: {} },
  Bi = {},
  $s = { exports: {} },
  Ps = {};
var F0;
function X_() {
  return (
    F0 ||
      ((F0 = 1),
      (function (_) {
        function a(R, k) {
          var P = R.length;
          R.push(k);
          t: for (; 0 < P;) {
            var gt = (P - 1) >>> 1,
              vt = R[gt];
            if (0 < s(vt, k)) ((R[gt] = k), (R[P] = vt), (P = gt));
            else break t;
          }
        }
        function r(R) {
          return R.length === 0 ? null : R[0];
        }
        function u(R) {
          if (R.length === 0) return null;
          var k = R[0],
            P = R.pop();
          if (P !== k) {
            R[0] = P;
            t: for (var gt = 0, vt = R.length, E = vt >>> 1; gt < E;) {
              var q = 2 * (gt + 1) - 1,
                F = R[q],
                W = q + 1,
                at = R[W];
              if (0 > s(F, P))
                W < vt && 0 > s(at, F)
                  ? ((R[gt] = at), (R[W] = P), (gt = W))
                  : ((R[gt] = F), (R[q] = P), (gt = q));
              else if (W < vt && 0 > s(at, P))
                ((R[gt] = at), (R[W] = P), (gt = W));
              else break t;
            }
          }
          return k;
        }
        function s(R, k) {
          var P = R.sortIndex - k.sortIndex;
          return P !== 0 ? P : R.id - k.id;
        }
        if (
          ((_.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var f = performance;
          _.unstable_now = function () {
            return f.now();
          };
        } else {
          var h = Date,
            m = h.now();
          _.unstable_now = function () {
            return h.now() - m;
          };
        }
        var g = [],
          d = [],
          p = 1,
          v = null,
          x = 3,
          z = !1,
          C = !1,
          S = !1,
          H = !1,
          w = typeof setTimeout == "function" ? setTimeout : null,
          L = typeof clearTimeout == "function" ? clearTimeout : null,
          Q = typeof setImmediate < "u" ? setImmediate : null;
        function Z(R) {
          for (var k = r(d); k !== null;) {
            if (k.callback === null) u(d);
            else if (k.startTime <= R)
              (u(d), (k.sortIndex = k.expirationTime), a(g, k));
            else break;
            k = r(d);
          }
        }
        function X(R) {
          if (((S = !1), Z(R), !C))
            if (r(g) !== null) ((C = !0), V || ((V = !0), ut()));
            else {
              var k = r(d);
              k !== null && Et(X, k.startTime - R);
            }
        }
        var V = !1,
          N = -1,
          K = 5,
          J = -1;
        function tt() {
          return H ? !0 : !(_.unstable_now() - J < K);
        }
        function mt() {
          if (((H = !1), V)) {
            var R = _.unstable_now();
            J = R;
            var k = !0;
            try {
              t: {
                ((C = !1), S && ((S = !1), L(N), (N = -1)), (z = !0));
                var P = x;
                try {
                  e: {
                    for (
                      Z(R), v = r(g);
                      v !== null && !(v.expirationTime > R && tt());
                    ) {
                      var gt = v.callback;
                      if (typeof gt == "function") {
                        ((v.callback = null), (x = v.priorityLevel));
                        var vt = gt(v.expirationTime <= R);
                        if (((R = _.unstable_now()), typeof vt == "function")) {
                          ((v.callback = vt), Z(R), (k = !0));
                          break e;
                        }
                        (v === r(g) && u(g), Z(R));
                      } else u(g);
                      v = r(g);
                    }
                    if (v !== null) k = !0;
                    else {
                      var E = r(d);
                      (E !== null && Et(X, E.startTime - R), (k = !1));
                    }
                  }
                  break t;
                } finally {
                  ((v = null), (x = P), (z = !1));
                }
                k = void 0;
              }
            } finally {
              k ? ut() : (V = !1);
            }
          }
        }
        var ut;
        if (typeof Q == "function")
          ut = function () {
            Q(mt);
          };
        else if (typeof MessageChannel < "u") {
          var yt = new MessageChannel(),
            St = yt.port2;
          ((yt.port1.onmessage = mt),
            (ut = function () {
              St.postMessage(null);
            }));
        } else
          ut = function () {
            w(mt, 0);
          };
        function Et(R, k) {
          N = w(function () {
            R(_.unstable_now());
          }, k);
        }
        ((_.unstable_IdlePriority = 5),
          (_.unstable_ImmediatePriority = 1),
          (_.unstable_LowPriority = 4),
          (_.unstable_NormalPriority = 3),
          (_.unstable_Profiling = null),
          (_.unstable_UserBlockingPriority = 2),
          (_.unstable_cancelCallback = function (R) {
            R.callback = null;
          }),
          (_.unstable_forceFrameRate = function (R) {
            0 > R || 125 < R
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (K = 0 < R ? Math.floor(1e3 / R) : 5);
          }),
          (_.unstable_getCurrentPriorityLevel = function () {
            return x;
          }),
          (_.unstable_next = function (R) {
            switch (x) {
              case 1:
              case 2:
              case 3:
                var k = 3;
                break;
              default:
                k = x;
            }
            var P = x;
            x = k;
            try {
              return R();
            } finally {
              x = P;
            }
          }),
          (_.unstable_requestPaint = function () {
            H = !0;
          }),
          (_.unstable_runWithPriority = function (R, k) {
            switch (R) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                R = 3;
            }
            var P = x;
            x = R;
            try {
              return k();
            } finally {
              x = P;
            }
          }),
          (_.unstable_scheduleCallback = function (R, k, P) {
            var gt = _.unstable_now();
            switch (
              (typeof P == "object" && P !== null
                ? ((P = P.delay),
                  (P = typeof P == "number" && 0 < P ? gt + P : gt))
                : (P = gt),
              R)
            ) {
              case 1:
                var vt = -1;
                break;
              case 2:
                vt = 250;
                break;
              case 5:
                vt = 1073741823;
                break;
              case 4:
                vt = 1e4;
                break;
              default:
                vt = 5e3;
            }
            return (
              (vt = P + vt),
              (R = {
                id: p++,
                callback: k,
                priorityLevel: R,
                startTime: P,
                expirationTime: vt,
                sortIndex: -1,
              }),
              P > gt
                ? ((R.sortIndex = P),
                  a(d, R),
                  r(g) === null &&
                    R === r(d) &&
                    (S ? (L(N), (N = -1)) : (S = !0), Et(X, P - gt)))
                : ((R.sortIndex = vt),
                  a(g, R),
                  C || z || ((C = !0), V || ((V = !0), ut()))),
              R
            );
          }),
          (_.unstable_shouldYield = tt),
          (_.unstable_wrapCallback = function (R) {
            var k = x;
            return function () {
              var P = x;
              x = k;
              try {
                return R.apply(this, arguments);
              } finally {
                x = P;
              }
            };
          }));
      })(Ps)),
    Ps
  );
}
var W0;
function Q_() {
  return (W0 || ((W0 = 1), ($s.exports = X_())), $s.exports);
}
var Is = { exports: {} },
  se = {};
var $0;
function V_() {
  if ($0) return se;
  $0 = 1;
  var _ = Ef();
  function a(g) {
    var d = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      d += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var p = 2; p < arguments.length; p++)
        d += "&args[]=" + encodeURIComponent(arguments[p]);
    }
    return (
      "Minified React error #" +
      g +
      "; visit " +
      d +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function r() {}
  var u = {
      d: {
        f: r,
        r: function () {
          throw Error(a(522));
        },
        D: r,
        C: r,
        L: r,
        m: r,
        X: r,
        S: r,
        M: r,
      },
      p: 0,
      findDOMNode: null,
    },
    s = Symbol.for("react.portal");
  function f(g, d, p) {
    var v =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: v == null ? null : "" + v,
      children: g,
      containerInfo: d,
      implementation: p,
    };
  }
  var h = _.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function m(g, d) {
    if (g === "font") return "";
    if (typeof d == "string") return d === "use-credentials" ? d : "";
  }
  return (
    (se.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u),
    (se.createPortal = function (g, d) {
      var p =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!d || (d.nodeType !== 1 && d.nodeType !== 9 && d.nodeType !== 11))
        throw Error(a(299));
      return f(g, d, null, p);
    }),
    (se.flushSync = function (g) {
      var d = h.T,
        p = u.p;
      try {
        if (((h.T = null), (u.p = 2), g)) return g();
      } finally {
        ((h.T = d), (u.p = p), u.d.f());
      }
    }),
    (se.preconnect = function (g, d) {
      typeof g == "string" &&
        (d
          ? ((d = d.crossOrigin),
            (d =
              typeof d == "string"
                ? d === "use-credentials"
                  ? d
                  : ""
                : void 0))
          : (d = null),
        u.d.C(g, d));
    }),
    (se.prefetchDNS = function (g) {
      typeof g == "string" && u.d.D(g);
    }),
    (se.preinit = function (g, d) {
      if (typeof g == "string" && d && typeof d.as == "string") {
        var p = d.as,
          v = m(p, d.crossOrigin),
          x = typeof d.integrity == "string" ? d.integrity : void 0,
          z = typeof d.fetchPriority == "string" ? d.fetchPriority : void 0;
        p === "style"
          ? u.d.S(g, typeof d.precedence == "string" ? d.precedence : void 0, {
              crossOrigin: v,
              integrity: x,
              fetchPriority: z,
            })
          : p === "script" &&
            u.d.X(g, {
              crossOrigin: v,
              integrity: x,
              fetchPriority: z,
              nonce: typeof d.nonce == "string" ? d.nonce : void 0,
            });
      }
    }),
    (se.preinitModule = function (g, d) {
      if (typeof g == "string")
        if (typeof d == "object" && d !== null) {
          if (d.as == null || d.as === "script") {
            var p = m(d.as, d.crossOrigin);
            u.d.M(g, {
              crossOrigin: p,
              integrity: typeof d.integrity == "string" ? d.integrity : void 0,
              nonce: typeof d.nonce == "string" ? d.nonce : void 0,
            });
          }
        } else d == null && u.d.M(g);
    }),
    (se.preload = function (g, d) {
      if (
        typeof g == "string" &&
        typeof d == "object" &&
        d !== null &&
        typeof d.as == "string"
      ) {
        var p = d.as,
          v = m(p, d.crossOrigin);
        u.d.L(g, p, {
          crossOrigin: v,
          integrity: typeof d.integrity == "string" ? d.integrity : void 0,
          nonce: typeof d.nonce == "string" ? d.nonce : void 0,
          type: typeof d.type == "string" ? d.type : void 0,
          fetchPriority:
            typeof d.fetchPriority == "string" ? d.fetchPriority : void 0,
          referrerPolicy:
            typeof d.referrerPolicy == "string" ? d.referrerPolicy : void 0,
          imageSrcSet:
            typeof d.imageSrcSet == "string" ? d.imageSrcSet : void 0,
          imageSizes: typeof d.imageSizes == "string" ? d.imageSizes : void 0,
          media: typeof d.media == "string" ? d.media : void 0,
        });
      }
    }),
    (se.preloadModule = function (g, d) {
      if (typeof g == "string")
        if (d) {
          var p = m(d.as, d.crossOrigin);
          u.d.m(g, {
            as: typeof d.as == "string" && d.as !== "script" ? d.as : void 0,
            crossOrigin: p,
            integrity: typeof d.integrity == "string" ? d.integrity : void 0,
          });
        } else u.d.m(g);
    }),
    (se.requestFormReset = function (g) {
      u.d.r(g);
    }),
    (se.unstable_batchedUpdates = function (g, d) {
      return g(d);
    }),
    (se.useFormState = function (g, d, p) {
      return h.H.useFormState(g, d, p);
    }),
    (se.useFormStatus = function () {
      return h.H.useHostTransitionStatus();
    }),
    (se.version = "19.2.3"),
    se
  );
}
var P0;
function Z_() {
  if (P0) return Is.exports;
  P0 = 1;
  function _() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (a) {
        console.error(a);
      }
  }
  return (_(), (Is.exports = V_()), Is.exports);
}
var I0;
function K_() {
  if (I0) return Bi;
  I0 = 1;
  var _ = Q_(),
    a = Ef(),
    r = Z_();
  function u(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function s(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function f(t) {
    var e = t,
      l = t;
    if (t.alternate) for (; e.return;) e = e.return;
    else {
      t = e;
      do ((e = t), (e.flags & 4098) !== 0 && (l = e.return), (t = e.return));
      while (t);
    }
    return e.tag === 3 ? l : null;
  }
  function h(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function m(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function g(t) {
    if (f(t) !== t) throw Error(u(188));
  }
  function d(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = f(t)), e === null)) throw Error(u(188));
      return e !== t ? null : t;
    }
    for (var l = t, n = e; ;) {
      var i = l.return;
      if (i === null) break;
      var c = i.alternate;
      if (c === null) {
        if (((n = i.return), n !== null)) {
          l = n;
          continue;
        }
        break;
      }
      if (i.child === c.child) {
        for (c = i.child; c;) {
          if (c === l) return (g(i), t);
          if (c === n) return (g(i), e);
          c = c.sibling;
        }
        throw Error(u(188));
      }
      if (l.return !== n.return) ((l = i), (n = c));
      else {
        for (var o = !1, y = i.child; y;) {
          if (y === l) {
            ((o = !0), (l = i), (n = c));
            break;
          }
          if (y === n) {
            ((o = !0), (n = i), (l = c));
            break;
          }
          y = y.sibling;
        }
        if (!o) {
          for (y = c.child; y;) {
            if (y === l) {
              ((o = !0), (l = c), (n = i));
              break;
            }
            if (y === n) {
              ((o = !0), (n = c), (l = i));
              break;
            }
            y = y.sibling;
          }
          if (!o) throw Error(u(189));
        }
      }
      if (l.alternate !== n) throw Error(u(190));
    }
    if (l.tag !== 3) throw Error(u(188));
    return l.stateNode.current === l ? t : e;
  }
  function p(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null;) {
      if (((e = p(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  var v = Object.assign,
    x = Symbol.for("react.element"),
    z = Symbol.for("react.transitional.element"),
    C = Symbol.for("react.portal"),
    S = Symbol.for("react.fragment"),
    H = Symbol.for("react.strict_mode"),
    w = Symbol.for("react.profiler"),
    L = Symbol.for("react.consumer"),
    Q = Symbol.for("react.context"),
    Z = Symbol.for("react.forward_ref"),
    X = Symbol.for("react.suspense"),
    V = Symbol.for("react.suspense_list"),
    N = Symbol.for("react.memo"),
    K = Symbol.for("react.lazy"),
    J = Symbol.for("react.activity"),
    tt = Symbol.for("react.memo_cache_sentinel"),
    mt = Symbol.iterator;
  function ut(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (mt && t[mt]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var yt = Symbol.for("react.client.reference");
  function St(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === yt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case S:
        return "Fragment";
      case w:
        return "Profiler";
      case H:
        return "StrictMode";
      case X:
        return "Suspense";
      case V:
        return "SuspenseList";
      case J:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case C:
          return "Portal";
        case Q:
          return t.displayName || "Context";
        case L:
          return (t._context.displayName || "Context") + ".Consumer";
        case Z:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case N:
          return (
            (e = t.displayName || null),
            e !== null ? e : St(t.type) || "Memo"
          );
        case K:
          ((e = t._payload), (t = t._init));
          try {
            return St(t(e));
          } catch {}
      }
    return null;
  }
  var Et = Array.isArray,
    R = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    k = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    P = { pending: !1, data: null, method: null, action: null },
    gt = [],
    vt = -1;
  function E(t) {
    return { current: t };
  }
  function q(t) {
    0 > vt || ((t.current = gt[vt]), (gt[vt] = null), vt--);
  }
  function F(t, e) {
    (vt++, (gt[vt] = t.current), (t.current = e));
  }
  var W = E(null),
    at = E(null),
    st = E(null),
    zt = E(null);
  function he(t, e) {
    switch ((F(st, e), F(at, t), F(W, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? m0(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          ((e = m0(e)), (t = g0(e, t)));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    (q(W), F(W, t));
  }
  function Vt() {
    (q(W), q(at), q(st));
  }
  function Xa(t) {
    t.memoizedState !== null && F(zt, t);
    var e = W.current,
      l = g0(e, t.type);
    e !== l && (F(at, t), F(W, l));
  }
  function Pi(t) {
    (at.current === t && (q(W), q(at)),
      zt.current === t && (q(zt), (Ri._currentValue = P)));
  }
  var Cr, Qf;
  function yn(t) {
    if (Cr === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ((Cr = (e && e[1]) || ""),
          (Qf =
            -1 <
            l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Cr +
      t +
      Qf
    );
  }
  var Rr = !1;
  function Ur(t, e) {
    if (!t || Rr) return "";
    Rr = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var G = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(G.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(G, []);
                } catch (U) {
                  var D = U;
                }
                Reflect.construct(t, [], G);
              } else {
                try {
                  G.call();
                } catch (U) {
                  D = U;
                }
                t.call(G.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (U) {
                D = U;
              }
              (G = t()) &&
                typeof G.catch == "function" &&
                G.catch(function () {});
            }
          } catch (U) {
            if (U && D && typeof U.stack == "string") return [U.stack, D.stack];
          }
          return [null, null];
        },
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name",
      );
      i &&
        i.configurable &&
        Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var c = n.DetermineComponentFrameRoot(),
        o = c[0],
        y = c[1];
      if (o && y) {
        var b = o.split(`
`),
          M = y.split(`
`);
        for (
          i = n = 0;
          n < b.length && !b[n].includes("DetermineComponentFrameRoot");
        )
          n++;
        for (; i < M.length && !M[i].includes("DetermineComponentFrameRoot");)
          i++;
        if (n === b.length || i === M.length)
          for (
            n = b.length - 1, i = M.length - 1;
            1 <= n && 0 <= i && b[n] !== M[i];
          )
            i--;
        for (; 1 <= n && 0 <= i; n--, i--)
          if (b[n] !== M[i]) {
            if (n !== 1 || i !== 1)
              do
                if ((n--, i--, 0 > i || b[n] !== M[i])) {
                  var B =
                    `
` + b[n].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      B.includes("<anonymous>") &&
                      (B = B.replace("<anonymous>", t.displayName)),
                    B
                  );
                }
              while (1 <= n && 0 <= i);
            break;
          }
      }
    } finally {
      ((Rr = !1), (Error.prepareStackTrace = l));
    }
    return (l = t ? t.displayName || t.name : "") ? yn(l) : "";
  }
  function _g(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return yn(t.type);
      case 16:
        return yn("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? yn("Suspense Fallback")
          : yn("Suspense");
      case 19:
        return yn("SuspenseList");
      case 0:
      case 15:
        return Ur(t.type, !1);
      case 11:
        return Ur(t.type.render, !1);
      case 1:
        return Ur(t.type, !0);
      case 31:
        return yn("Activity");
      default:
        return "";
    }
  }
  function Vf(t) {
    try {
      var e = "",
        l = null;
      do ((e += _g(t, l)), (l = t), (t = t.return));
      while (t);
      return e;
    } catch (n) {
      return (
        `
Error generating stack: ` +
        n.message +
        `
` +
        n.stack
      );
    }
  }
  var Hr = Object.prototype.hasOwnProperty,
    Nr = _.unstable_scheduleCallback,
    jr = _.unstable_cancelCallback,
    pg = _.unstable_shouldYield,
    yg = _.unstable_requestPaint,
    Oe = _.unstable_now,
    vg = _.unstable_getCurrentPriorityLevel,
    Zf = _.unstable_ImmediatePriority,
    Kf = _.unstable_UserBlockingPriority,
    Ii = _.unstable_NormalPriority,
    Sg = _.unstable_LowPriority,
    kf = _.unstable_IdlePriority,
    bg = _.log,
    xg = _.unstable_setDisableYieldValue,
    Qa = null,
    Me = null;
  function ql(t) {
    if (
      (typeof bg == "function" && xg(t),
      Me && typeof Me.setStrictMode == "function")
    )
      try {
        Me.setStrictMode(Qa, t);
      } catch {}
  }
  var De = Math.clz32 ? Math.clz32 : zg,
    Tg = Math.log,
    Eg = Math.LN2;
  function zg(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((Tg(t) / Eg) | 0)) | 0);
  }
  var tu = 256,
    eu = 262144,
    lu = 4194304;
  function vn(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function nu(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var i = 0,
      c = t.suspendedLanes,
      o = t.pingedLanes;
    t = t.warmLanes;
    var y = n & 134217727;
    return (
      y !== 0
        ? ((n = y & ~c),
          n !== 0
            ? (i = vn(n))
            : ((o &= y),
              o !== 0
                ? (i = vn(o))
                : l || ((l = y & ~t), l !== 0 && (i = vn(l)))))
        : ((y = n & ~c),
          y !== 0
            ? (i = vn(y))
            : o !== 0
              ? (i = vn(o))
              : l || ((l = n & ~t), l !== 0 && (i = vn(l)))),
      i === 0
        ? 0
        : e !== 0 &&
            e !== i &&
            (e & c) === 0 &&
            ((c = i & -i),
            (l = e & -e),
            c >= l || (c === 32 && (l & 4194048) !== 0))
          ? e
          : i
    );
  }
  function Va(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Ag(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Jf() {
    var t = lu;
    return ((lu <<= 1), (lu & 62914560) === 0 && (lu = 4194304), t);
  }
  function Br(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Za(t, e) {
    ((t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function Og(t, e, l, n, i, c) {
    var o = t.pendingLanes;
    ((t.pendingLanes = l),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= l),
      (t.entangledLanes &= l),
      (t.errorRecoveryDisabledLanes &= l),
      (t.shellSuspendCounter = 0));
    var y = t.entanglements,
      b = t.expirationTimes,
      M = t.hiddenUpdates;
    for (l = o & ~l; 0 < l;) {
      var B = 31 - De(l),
        G = 1 << B;
      ((y[B] = 0), (b[B] = -1));
      var D = M[B];
      if (D !== null)
        for (M[B] = null, B = 0; B < D.length; B++) {
          var U = D[B];
          U !== null && (U.lane &= -536870913);
        }
      l &= ~G;
    }
    (n !== 0 && Ff(t, n, 0),
      c !== 0 && i === 0 && t.tag !== 0 && (t.suspendedLanes |= c & ~(o & ~e)));
  }
  function Ff(t, e, l) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var n = 31 - De(e);
    ((t.entangledLanes |= e),
      (t.entanglements[n] = t.entanglements[n] | 1073741824 | (l & 261930)));
  }
  function Wf(t, e) {
    var l = (t.entangledLanes |= e);
    for (t = t.entanglements; l;) {
      var n = 31 - De(l),
        i = 1 << n;
      ((i & e) | (t[n] & e) && (t[n] |= e), (l &= ~i));
    }
  }
  function $f(t, e) {
    var l = e & -e;
    return (
      (l = (l & 42) !== 0 ? 1 : qr(l)),
      (l & (t.suspendedLanes | e)) !== 0 ? 0 : l
    );
  }
  function qr(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Yr(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Pf() {
    var t = k.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : Y0(t.type));
  }
  function If(t, e) {
    var l = k.p;
    try {
      return ((k.p = t), e());
    } finally {
      k.p = l;
    }
  }
  var Yl = Math.random().toString(36).slice(2),
    ne = "__reactFiber$" + Yl,
    me = "__reactProps$" + Yl,
    Kn = "__reactContainer$" + Yl,
    wr = "__reactEvents$" + Yl,
    Mg = "__reactListeners$" + Yl,
    Dg = "__reactHandles$" + Yl,
    to = "__reactResources$" + Yl,
    Ka = "__reactMarker$" + Yl;
  function Gr(t) {
    (delete t[ne], delete t[me], delete t[wr], delete t[Mg], delete t[Dg]);
  }
  function kn(t) {
    var e = t[ne];
    if (e) return e;
    for (var l = t.parentNode; l;) {
      if ((e = l[Kn] || l[ne])) {
        if (
          ((l = e.alternate),
          e.child !== null || (l !== null && l.child !== null))
        )
          for (t = x0(t); t !== null;) {
            if ((l = t[ne])) return l;
            t = x0(t);
          }
        return e;
      }
      ((t = l), (l = t.parentNode));
    }
    return null;
  }
  function Jn(t) {
    if ((t = t[ne] || t[Kn])) {
      var e = t.tag;
      if (
        e === 5 ||
        e === 6 ||
        e === 13 ||
        e === 31 ||
        e === 26 ||
        e === 27 ||
        e === 3
      )
        return t;
    }
    return null;
  }
  function ka(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(u(33));
  }
  function Fn(t) {
    var e = t[to];
    return (
      e ||
        (e = t[to] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function te(t) {
    t[Ka] = !0;
  }
  var eo = new Set(),
    lo = {};
  function Sn(t, e) {
    (Wn(t, e), Wn(t + "Capture", e));
  }
  function Wn(t, e) {
    for (lo[t] = e, t = 0; t < e.length; t++) eo.add(e[t]);
  }
  var Cg = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    no = {},
    ao = {};
  function Rg(t) {
    return Hr.call(ao, t)
      ? !0
      : Hr.call(no, t)
        ? !1
        : Cg.test(t)
          ? (ao[t] = !0)
          : ((no[t] = !0), !1);
  }
  function au(t, e, l) {
    if (Rg(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var n = e.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + l);
      }
  }
  function iu(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + l);
    }
  }
  function gl(t, e, l, n) {
    if (n === null) t.removeAttribute(l);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, "" + n);
    }
  }
  function Ve(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function io(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function Ug(t, e, l) {
    var n = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
    if (
      !t.hasOwnProperty(e) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var i = n.get,
        c = n.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return i.call(this);
          },
          set: function (o) {
            ((l = "" + o), c.call(this, o));
          },
        }),
        Object.defineProperty(t, e, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (o) {
            l = "" + o;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[e]);
          },
        }
      );
    }
  }
  function Lr(t) {
    if (!t._valueTracker) {
      var e = io(t) ? "checked" : "value";
      t._valueTracker = Ug(t, e, "" + t[e]);
    }
  }
  function uo(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(),
      n = "";
    return (
      t && (n = io(t) ? (t.checked ? "true" : "false") : t.value),
      (t = n),
      t !== l ? (e.setValue(t), !0) : !1
    );
  }
  function uu(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var Hg = /[\n"\\]/g;
  function Ze(t) {
    return t.replace(Hg, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function Xr(t, e, l, n, i, c, o, y) {
    ((t.name = ""),
      o != null &&
      typeof o != "function" &&
      typeof o != "symbol" &&
      typeof o != "boolean"
        ? (t.type = o)
        : t.removeAttribute("type"),
      e != null
        ? o === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + Ve(e))
          : t.value !== "" + Ve(e) && (t.value = "" + Ve(e))
        : (o !== "submit" && o !== "reset") || t.removeAttribute("value"),
      e != null
        ? Qr(t, o, Ve(e))
        : l != null
          ? Qr(t, o, Ve(l))
          : n != null && t.removeAttribute("value"),
      i == null && c != null && (t.defaultChecked = !!c),
      i != null &&
        (t.checked = i && typeof i != "function" && typeof i != "symbol"),
      y != null &&
      typeof y != "function" &&
      typeof y != "symbol" &&
      typeof y != "boolean"
        ? (t.name = "" + Ve(y))
        : t.removeAttribute("name"));
  }
  function ro(t, e, l, n, i, c, o, y) {
    if (
      (c != null &&
        typeof c != "function" &&
        typeof c != "symbol" &&
        typeof c != "boolean" &&
        (t.type = c),
      e != null || l != null)
    ) {
      if (!((c !== "submit" && c !== "reset") || e != null)) {
        Lr(t);
        return;
      }
      ((l = l != null ? "" + Ve(l) : ""),
        (e = e != null ? "" + Ve(e) : l),
        y || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((n = n ?? i),
      (n = typeof n != "function" && typeof n != "symbol" && !!n),
      (t.checked = y ? t.checked : !!n),
      (t.defaultChecked = !!n),
      o != null &&
        typeof o != "function" &&
        typeof o != "symbol" &&
        typeof o != "boolean" &&
        (t.name = o),
      Lr(t));
  }
  function Qr(t, e, l) {
    (e === "number" && uu(t.ownerDocument) === t) ||
      t.defaultValue === "" + l ||
      (t.defaultValue = "" + l);
  }
  function $n(t, e, l, n) {
    if (((t = t.options), e)) {
      e = {};
      for (var i = 0; i < l.length; i++) e["$" + l[i]] = !0;
      for (l = 0; l < t.length; l++)
        ((i = e.hasOwnProperty("$" + t[l].value)),
          t[l].selected !== i && (t[l].selected = i),
          i && n && (t[l].defaultSelected = !0));
    } else {
      for (l = "" + Ve(l), e = null, i = 0; i < t.length; i++) {
        if (t[i].value === l) {
          ((t[i].selected = !0), n && (t[i].defaultSelected = !0));
          return;
        }
        e !== null || t[i].disabled || (e = t[i]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function co(t, e, l) {
    if (
      e != null &&
      ((e = "" + Ve(e)), e !== t.value && (t.value = e), l == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ve(l) : "";
  }
  function so(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(u(92));
        if (Et(n)) {
          if (1 < n.length) throw Error(u(93));
          n = n[0];
        }
        l = n;
      }
      (l == null && (l = ""), (e = l));
    }
    ((l = Ve(e)),
      (t.defaultValue = l),
      (n = t.textContent),
      n === l && n !== "" && n !== null && (t.value = n),
      Lr(t));
  }
  function Pn(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Ng = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function fo(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? n
        ? t.setProperty(e, "")
        : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
      : n
        ? t.setProperty(e, l)
        : typeof l != "number" || l === 0 || Ng.has(e)
          ? e === "float"
            ? (t.cssFloat = l)
            : (t[e] = ("" + l).trim())
          : (t[e] = l + "px");
  }
  function oo(t, e, l) {
    if (e != null && typeof e != "object") throw Error(u(62));
    if (((t = t.style), l != null)) {
      for (var n in l)
        !l.hasOwnProperty(n) ||
          (e != null && e.hasOwnProperty(n)) ||
          (n.indexOf("--") === 0
            ? t.setProperty(n, "")
            : n === "float"
              ? (t.cssFloat = "")
              : (t[n] = ""));
      for (var i in e)
        ((n = e[i]), e.hasOwnProperty(i) && l[i] !== n && fo(t, i, n));
    } else for (var c in e) e.hasOwnProperty(c) && fo(t, c, e[c]);
  }
  function Vr(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var jg = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    Bg =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ru(t) {
    return Bg.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function _l() {}
  var Zr = null;
  function Kr(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var In = null,
    ta = null;
  function ho(t) {
    var e = Jn(t);
    if (e && (t = e.stateNode)) {
      var l = t[me] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (Xr(
              t,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
            ),
            (e = l.name),
            l.type === "radio" && e != null)
          ) {
            for (l = t; l.parentNode;) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + Ze("" + e) + '"][type="radio"]',
              ),
                e = 0;
              e < l.length;
              e++
            ) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var i = n[me] || null;
                if (!i) throw Error(u(90));
                Xr(
                  n,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name,
                );
              }
            }
            for (e = 0; e < l.length; e++)
              ((n = l[e]), n.form === t.form && uo(n));
          }
          break t;
        case "textarea":
          co(t, l.value, l.defaultValue);
          break t;
        case "select":
          ((e = l.value), e != null && $n(t, !!l.multiple, e, !1));
      }
    }
  }
  var kr = !1;
  function mo(t, e, l) {
    if (kr) return t(e, l);
    kr = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (
        ((kr = !1),
        (In !== null || ta !== null) &&
          (Ju(), In && ((e = In), (t = ta), (ta = In = null), ho(e), t)))
      )
        for (e = 0; e < t.length; e++) ho(t[e]);
    }
  }
  function Ja(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[me] || null;
    if (n === null) return null;
    l = n[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((n = !n.disabled) ||
          ((t = t.type),
          (n = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !n));
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function") throw Error(u(231, e, typeof l));
    return l;
  }
  var pl = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Jr = !1;
  if (pl)
    try {
      var Fa = {};
      (Object.defineProperty(Fa, "passive", {
        get: function () {
          Jr = !0;
        },
      }),
        window.addEventListener("test", Fa, Fa),
        window.removeEventListener("test", Fa, Fa));
    } catch {
      Jr = !1;
    }
  var wl = null,
    Fr = null,
    cu = null;
  function go() {
    if (cu) return cu;
    var t,
      e = Fr,
      l = e.length,
      n,
      i = "value" in wl ? wl.value : wl.textContent,
      c = i.length;
    for (t = 0; t < l && e[t] === i[t]; t++);
    var o = l - t;
    for (n = 1; n <= o && e[l - n] === i[c - n]; n++);
    return (cu = i.slice(t, 1 < n ? 1 - n : void 0));
  }
  function su(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function fu() {
    return !0;
  }
  function _o() {
    return !1;
  }
  function ge(t) {
    function e(l, n, i, c, o) {
      ((this._reactName = l),
        (this._targetInst = i),
        (this.type = n),
        (this.nativeEvent = c),
        (this.target = o),
        (this.currentTarget = null));
      for (var y in t)
        t.hasOwnProperty(y) && ((l = t[y]), (this[y] = l ? l(c) : c[y]));
      return (
        (this.isDefaultPrevented = (
          c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1
        )
          ? fu
          : _o),
        (this.isPropagationStopped = _o),
        this
      );
    }
    return (
      v(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = fu));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = fu));
        },
        persist: function () {},
        isPersistent: fu,
      }),
      e
    );
  }
  var bn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    ou = ge(bn),
    Wa = v({}, bn, { view: 0, detail: 0 }),
    qg = ge(Wa),
    Wr,
    $r,
    $a,
    hu = v({}, Wa, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Ir,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== $a &&
              ($a && t.type === "mousemove"
                ? ((Wr = t.screenX - $a.screenX), ($r = t.screenY - $a.screenY))
                : ($r = Wr = 0),
              ($a = t)),
            Wr);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : $r;
      },
    }),
    po = ge(hu),
    Yg = v({}, hu, { dataTransfer: 0 }),
    wg = ge(Yg),
    Gg = v({}, Wa, { relatedTarget: 0 }),
    Pr = ge(Gg),
    Lg = v({}, bn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Xg = ge(Lg),
    Qg = v({}, bn, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    Vg = ge(Qg),
    Zg = v({}, bn, { data: 0 }),
    yo = ge(Zg),
    Kg = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    kg = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    Jg = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Fg(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = Jg[t])
        ? !!e[t]
        : !1;
  }
  function Ir() {
    return Fg;
  }
  var Wg = v({}, Wa, {
      key: function (t) {
        if (t.key) {
          var e = Kg[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = su(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? kg[t.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Ir,
      charCode: function (t) {
        return t.type === "keypress" ? su(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? su(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    $g = ge(Wg),
    Pg = v({}, hu, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    vo = ge(Pg),
    Ig = v({}, Wa, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Ir,
    }),
    t1 = ge(Ig),
    e1 = v({}, bn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    l1 = ge(e1),
    n1 = v({}, hu, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    a1 = ge(n1),
    i1 = v({}, bn, { newState: 0, oldState: 0 }),
    u1 = ge(i1),
    r1 = [9, 13, 27, 32],
    tc = pl && "CompositionEvent" in window,
    Pa = null;
  pl && "documentMode" in document && (Pa = document.documentMode);
  var c1 = pl && "TextEvent" in window && !Pa,
    So = pl && (!tc || (Pa && 8 < Pa && 11 >= Pa)),
    bo = " ",
    xo = !1;
  function To(t, e) {
    switch (t) {
      case "keyup":
        return r1.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Eo(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var ea = !1;
  function s1(t, e) {
    switch (t) {
      case "compositionend":
        return Eo(e);
      case "keypress":
        return e.which !== 32 ? null : ((xo = !0), bo);
      case "textInput":
        return ((t = e.data), t === bo && xo ? null : t);
      default:
        return null;
    }
  }
  function f1(t, e) {
    if (ea)
      return t === "compositionend" || (!tc && To(t, e))
        ? ((t = go()), (cu = Fr = wl = null), (ea = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return So && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var o1 = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function zo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!o1[t.type] : e === "textarea";
  }
  function Ao(t, e, l, n) {
    (In ? (ta ? ta.push(n) : (ta = [n])) : (In = n),
      (e = er(e, "onChange")),
      0 < e.length &&
        ((l = new ou("onChange", "change", null, l, n)),
        t.push({ event: l, listeners: e })));
  }
  var Ia = null,
    ti = null;
  function h1(t) {
    c0(t, 0);
  }
  function du(t) {
    var e = ka(t);
    if (uo(e)) return t;
  }
  function Oo(t, e) {
    if (t === "change") return e;
  }
  var Mo = !1;
  if (pl) {
    var ec;
    if (pl) {
      var lc = "oninput" in document;
      if (!lc) {
        var Do = document.createElement("div");
        (Do.setAttribute("oninput", "return;"),
          (lc = typeof Do.oninput == "function"));
      }
      ec = lc;
    } else ec = !1;
    Mo = ec && (!document.documentMode || 9 < document.documentMode);
  }
  function Co() {
    Ia && (Ia.detachEvent("onpropertychange", Ro), (ti = Ia = null));
  }
  function Ro(t) {
    if (t.propertyName === "value" && du(ti)) {
      var e = [];
      (Ao(e, ti, t, Kr(t)), mo(h1, e));
    }
  }
  function d1(t, e, l) {
    t === "focusin"
      ? (Co(), (Ia = e), (ti = l), Ia.attachEvent("onpropertychange", Ro))
      : t === "focusout" && Co();
  }
  function m1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return du(ti);
  }
  function g1(t, e) {
    if (t === "click") return du(e);
  }
  function _1(t, e) {
    if (t === "input" || t === "change") return du(e);
  }
  function p1(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var Ce = typeof Object.is == "function" ? Object.is : p1;
  function ei(t, e) {
    if (Ce(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var l = Object.keys(t),
      n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var i = l[n];
      if (!Hr.call(e, i) || !Ce(t[i], e[i])) return !1;
    }
    return !0;
  }
  function Uo(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function Ho(t, e) {
    var l = Uo(t);
    t = 0;
    for (var n; l;) {
      if (l.nodeType === 3) {
        if (((n = t + l.textContent.length), t <= e && n >= e))
          return { node: l, offset: e - t };
        t = n;
      }
      t: {
        for (; l;) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Uo(l);
    }
  }
  function No(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? No(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function jo(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = uu(t.document); e instanceof t.HTMLIFrameElement;) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = uu(t.document);
    }
    return e;
  }
  function nc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var y1 = pl && "documentMode" in document && 11 >= document.documentMode,
    la = null,
    ac = null,
    li = null,
    ic = !1;
  function Bo(t, e, l) {
    var n =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    ic ||
      la == null ||
      la !== uu(n) ||
      ((n = la),
      "selectionStart" in n && nc(n)
        ? (n = { start: n.selectionStart, end: n.selectionEnd })
        : ((n = (
            (n.ownerDocument && n.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (n = {
            anchorNode: n.anchorNode,
            anchorOffset: n.anchorOffset,
            focusNode: n.focusNode,
            focusOffset: n.focusOffset,
          })),
      (li && ei(li, n)) ||
        ((li = n),
        (n = er(ac, "onSelect")),
        0 < n.length &&
          ((e = new ou("onSelect", "select", null, e, l)),
          t.push({ event: e, listeners: n }),
          (e.target = la))));
  }
  function xn(t, e) {
    var l = {};
    return (
      (l[t.toLowerCase()] = e.toLowerCase()),
      (l["Webkit" + t] = "webkit" + e),
      (l["Moz" + t] = "moz" + e),
      l
    );
  }
  var na = {
      animationend: xn("Animation", "AnimationEnd"),
      animationiteration: xn("Animation", "AnimationIteration"),
      animationstart: xn("Animation", "AnimationStart"),
      transitionrun: xn("Transition", "TransitionRun"),
      transitionstart: xn("Transition", "TransitionStart"),
      transitioncancel: xn("Transition", "TransitionCancel"),
      transitionend: xn("Transition", "TransitionEnd"),
    },
    uc = {},
    qo = {};
  pl &&
    ((qo = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete na.animationend.animation,
      delete na.animationiteration.animation,
      delete na.animationstart.animation),
    "TransitionEvent" in window || delete na.transitionend.transition);
  function Tn(t) {
    if (uc[t]) return uc[t];
    if (!na[t]) return t;
    var e = na[t],
      l;
    for (l in e) if (e.hasOwnProperty(l) && l in qo) return (uc[t] = e[l]);
    return t;
  }
  var Yo = Tn("animationend"),
    wo = Tn("animationiteration"),
    Go = Tn("animationstart"),
    v1 = Tn("transitionrun"),
    S1 = Tn("transitionstart"),
    b1 = Tn("transitioncancel"),
    Lo = Tn("transitionend"),
    Xo = new Map(),
    rc =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  rc.push("scrollEnd");
  function al(t, e) {
    (Xo.set(t, e), Sn(e, [t]));
  }
  var mu =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(e)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          },
    Ke = [],
    aa = 0,
    cc = 0;
  function gu() {
    for (var t = aa, e = (cc = aa = 0); e < t;) {
      var l = Ke[e];
      Ke[e++] = null;
      var n = Ke[e];
      Ke[e++] = null;
      var i = Ke[e];
      Ke[e++] = null;
      var c = Ke[e];
      if (((Ke[e++] = null), n !== null && i !== null)) {
        var o = n.pending;
        (o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
          (n.pending = i));
      }
      c !== 0 && Qo(l, i, c);
    }
  }
  function _u(t, e, l, n) {
    ((Ke[aa++] = t),
      (Ke[aa++] = e),
      (Ke[aa++] = l),
      (Ke[aa++] = n),
      (cc |= n),
      (t.lanes |= n),
      (t = t.alternate),
      t !== null && (t.lanes |= n));
  }
  function sc(t, e, l, n) {
    return (_u(t, e, l, n), pu(t));
  }
  function En(t, e) {
    return (_u(t, null, null, e), pu(t));
  }
  function Qo(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var i = !1, c = t.return; c !== null;)
      ((c.childLanes |= l),
        (n = c.alternate),
        n !== null && (n.childLanes |= l),
        c.tag === 22 &&
          ((t = c.stateNode), t === null || t._visibility & 1 || (i = !0)),
        (t = c),
        (c = c.return));
    return t.tag === 3
      ? ((c = t.stateNode),
        i &&
          e !== null &&
          ((i = 31 - De(l)),
          (t = c.hiddenUpdates),
          (n = t[i]),
          n === null ? (t[i] = [e]) : n.push(e),
          (e.lane = l | 536870912)),
        c)
      : null;
  }
  function pu(t) {
    if (50 < Ei) throw ((Ei = 0), (ys = null), Error(u(185)));
    for (var e = t.return; e !== null;) ((t = e), (e = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var ia = {};
  function x1(t, e, l, n) {
    ((this.tag = t),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = n),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Re(t, e, l, n) {
    return new x1(t, e, l, n);
  }
  function fc(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function yl(t, e) {
    var l = t.alternate;
    return (
      l === null
        ? ((l = Re(t.tag, e, t.key, t.mode)),
          (l.elementType = t.elementType),
          (l.type = t.type),
          (l.stateNode = t.stateNode),
          (l.alternate = t),
          (t.alternate = l))
        : ((l.pendingProps = e),
          (l.type = t.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = t.flags & 65011712),
      (l.childLanes = t.childLanes),
      (l.lanes = t.lanes),
      (l.child = t.child),
      (l.memoizedProps = t.memoizedProps),
      (l.memoizedState = t.memoizedState),
      (l.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (l.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (l.sibling = t.sibling),
      (l.index = t.index),
      (l.ref = t.ref),
      (l.refCleanup = t.refCleanup),
      l
    );
  }
  function Vo(t, e) {
    t.flags &= 65011714;
    var l = t.alternate;
    return (
      l === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = l.childLanes),
          (t.lanes = l.lanes),
          (t.child = l.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = l.memoizedProps),
          (t.memoizedState = l.memoizedState),
          (t.updateQueue = l.updateQueue),
          (t.type = l.type),
          (e = l.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function yu(t, e, l, n, i, c) {
    var o = 0;
    if (((n = t), typeof t == "function")) fc(t) && (o = 1);
    else if (typeof t == "string")
      o = O_(t, l, W.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (t) {
        case J:
          return ((t = Re(31, l, e, i)), (t.elementType = J), (t.lanes = c), t);
        case S:
          return zn(l.children, i, c, e);
        case H:
          ((o = 8), (i |= 24));
          break;
        case w:
          return (
            (t = Re(12, l, e, i | 2)),
            (t.elementType = w),
            (t.lanes = c),
            t
          );
        case X:
          return ((t = Re(13, l, e, i)), (t.elementType = X), (t.lanes = c), t);
        case V:
          return ((t = Re(19, l, e, i)), (t.elementType = V), (t.lanes = c), t);
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case Q:
                o = 10;
                break t;
              case L:
                o = 9;
                break t;
              case Z:
                o = 11;
                break t;
              case N:
                o = 14;
                break t;
              case K:
                ((o = 16), (n = null));
                break t;
            }
          ((o = 29),
            (l = Error(u(130, t === null ? "null" : typeof t, ""))),
            (n = null));
      }
    return (
      (e = Re(o, l, e, i)),
      (e.elementType = t),
      (e.type = n),
      (e.lanes = c),
      e
    );
  }
  function zn(t, e, l, n) {
    return ((t = Re(7, t, n, e)), (t.lanes = l), t);
  }
  function oc(t, e, l) {
    return ((t = Re(6, t, null, e)), (t.lanes = l), t);
  }
  function Zo(t) {
    var e = Re(18, null, null, 0);
    return ((e.stateNode = t), e);
  }
  function hc(t, e, l) {
    return (
      (e = Re(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = l),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var Ko = new WeakMap();
  function ke(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Ko.get(t);
      return l !== void 0
        ? l
        : ((e = { value: t, source: e, stack: Vf(e) }), Ko.set(t, e), e);
    }
    return { value: t, source: e, stack: Vf(e) };
  }
  var ua = [],
    ra = 0,
    vu = null,
    ni = 0,
    Je = [],
    Fe = 0,
    Gl = null,
    rl = 1,
    cl = "";
  function vl(t, e) {
    ((ua[ra++] = ni), (ua[ra++] = vu), (vu = t), (ni = e));
  }
  function ko(t, e, l) {
    ((Je[Fe++] = rl), (Je[Fe++] = cl), (Je[Fe++] = Gl), (Gl = t));
    var n = rl;
    t = cl;
    var i = 32 - De(n) - 1;
    ((n &= ~(1 << i)), (l += 1));
    var c = 32 - De(e) + i;
    if (30 < c) {
      var o = i - (i % 5);
      ((c = (n & ((1 << o) - 1)).toString(32)),
        (n >>= o),
        (i -= o),
        (rl = (1 << (32 - De(e) + i)) | (l << i) | n),
        (cl = c + t));
    } else ((rl = (1 << c) | (l << i) | n), (cl = t));
  }
  function dc(t) {
    t.return !== null && (vl(t, 1), ko(t, 1, 0));
  }
  function mc(t) {
    for (; t === vu;)
      ((vu = ua[--ra]), (ua[ra] = null), (ni = ua[--ra]), (ua[ra] = null));
    for (; t === Gl;)
      ((Gl = Je[--Fe]),
        (Je[Fe] = null),
        (cl = Je[--Fe]),
        (Je[Fe] = null),
        (rl = Je[--Fe]),
        (Je[Fe] = null));
  }
  function Jo(t, e) {
    ((Je[Fe++] = rl),
      (Je[Fe++] = cl),
      (Je[Fe++] = Gl),
      (rl = e.id),
      (cl = e.overflow),
      (Gl = t));
  }
  var ae = null,
    Nt = null,
    _t = !1,
    Ll = null,
    We = !1,
    gc = Error(u(519));
  function Xl(t) {
    var e = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (ai(ke(e, t)), gc);
  }
  function Fo(t) {
    var e = t.stateNode,
      l = t.type,
      n = t.memoizedProps;
    switch (((e[ne] = t), (e[me] = n), l)) {
      case "dialog":
        (ot("cancel", e), ot("close", e));
        break;
      case "iframe":
      case "object":
      case "embed":
        ot("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Ai.length; l++) ot(Ai[l], e);
        break;
      case "source":
        ot("error", e);
        break;
      case "img":
      case "image":
      case "link":
        (ot("error", e), ot("load", e));
        break;
      case "details":
        ot("toggle", e);
        break;
      case "input":
        (ot("invalid", e),
          ro(
            e,
            n.value,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name,
            !0,
          ));
        break;
      case "select":
        ot("invalid", e);
        break;
      case "textarea":
        (ot("invalid", e), so(e, n.value, n.defaultValue, n.children));
    }
    ((l = n.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      e.textContent === "" + l ||
      n.suppressHydrationWarning === !0 ||
      h0(e.textContent, l)
        ? (n.popover != null && (ot("beforetoggle", e), ot("toggle", e)),
          n.onScroll != null && ot("scroll", e),
          n.onScrollEnd != null && ot("scrollend", e),
          n.onClick != null && (e.onclick = _l),
          (e = !0))
        : (e = !1),
      e || Xl(t, !0));
  }
  function Wo(t) {
    for (ae = t.return; ae;)
      switch (ae.tag) {
        case 5:
        case 31:
        case 13:
          We = !1;
          return;
        case 27:
        case 3:
          We = !0;
          return;
        default:
          ae = ae.return;
      }
  }
  function ca(t) {
    if (t !== ae) return !1;
    if (!_t) return (Wo(t), (_t = !0), !1);
    var e = t.tag,
      l;
    if (
      ((l = e !== 3 && e !== 27) &&
        ((l = e === 5) &&
          ((l = t.type),
          (l =
            !(l !== "form" && l !== "button") || Hs(t.type, t.memoizedProps))),
        (l = !l)),
      l && Nt && Xl(t),
      Wo(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(u(317));
      Nt = b0(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(u(317));
      Nt = b0(t);
    } else
      e === 27
        ? ((e = Nt), ln(t.type) ? ((t = Ys), (Ys = null), (Nt = t)) : (Nt = e))
        : (Nt = ae ? Pe(t.stateNode.nextSibling) : null);
    return !0;
  }
  function An() {
    ((Nt = ae = null), (_t = !1));
  }
  function _c() {
    var t = Ll;
    return (
      t !== null &&
        (ve === null ? (ve = t) : ve.push.apply(ve, t), (Ll = null)),
      t
    );
  }
  function ai(t) {
    Ll === null ? (Ll = [t]) : Ll.push(t);
  }
  var pc = E(null),
    On = null,
    Sl = null;
  function Ql(t, e, l) {
    (F(pc, e._currentValue), (e._currentValue = l));
  }
  function bl(t) {
    ((t._currentValue = pc.current), q(pc));
  }
  function yc(t, e, l) {
    for (; t !== null;) {
      var n = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), n !== null && (n.childLanes |= e))
          : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e),
        t === l)
      )
        break;
      t = t.return;
    }
  }
  function vc(t, e, l, n) {
    var i = t.child;
    for (i !== null && (i.return = t); i !== null;) {
      var c = i.dependencies;
      if (c !== null) {
        var o = i.child;
        c = c.firstContext;
        t: for (; c !== null;) {
          var y = c;
          c = i;
          for (var b = 0; b < e.length; b++)
            if (y.context === e[b]) {
              ((c.lanes |= l),
                (y = c.alternate),
                y !== null && (y.lanes |= l),
                yc(c.return, l, t),
                n || (o = null));
              break t;
            }
          c = y.next;
        }
      } else if (i.tag === 18) {
        if (((o = i.return), o === null)) throw Error(u(341));
        ((o.lanes |= l),
          (c = o.alternate),
          c !== null && (c.lanes |= l),
          yc(o, l, t),
          (o = null));
      } else o = i.child;
      if (o !== null) o.return = i;
      else
        for (o = i; o !== null;) {
          if (o === t) {
            o = null;
            break;
          }
          if (((i = o.sibling), i !== null)) {
            ((i.return = o.return), (o = i));
            break;
          }
          o = o.return;
        }
      i = o;
    }
  }
  function sa(t, e, l, n) {
    t = null;
    for (var i = e, c = !1; i !== null;) {
      if (!c) {
        if ((i.flags & 524288) !== 0) c = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var o = i.alternate;
        if (o === null) throw Error(u(387));
        if (((o = o.memoizedProps), o !== null)) {
          var y = i.type;
          Ce(i.pendingProps.value, o.value) ||
            (t !== null ? t.push(y) : (t = [y]));
        }
      } else if (i === zt.current) {
        if (((o = i.alternate), o === null)) throw Error(u(387));
        o.memoizedState.memoizedState !== i.memoizedState.memoizedState &&
          (t !== null ? t.push(Ri) : (t = [Ri]));
      }
      i = i.return;
    }
    (t !== null && vc(e, t, l, n), (e.flags |= 262144));
  }
  function Su(t) {
    for (t = t.firstContext; t !== null;) {
      if (!Ce(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function Mn(t) {
    ((On = t),
      (Sl = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function ie(t) {
    return $o(On, t);
  }
  function bu(t, e) {
    return (On === null && Mn(t), $o(t, e));
  }
  function $o(t, e) {
    var l = e._currentValue;
    if (((e = { context: e, memoizedValue: l, next: null }), Sl === null)) {
      if (t === null) throw Error(u(308));
      ((Sl = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288));
    } else Sl = Sl.next = e;
    return l;
  }
  var T1 =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (l, n) {
                  t.push(n);
                },
              });
            this.abort = function () {
              ((e.aborted = !0),
                t.forEach(function (l) {
                  return l();
                }));
            };
          },
    E1 = _.unstable_scheduleCallback,
    z1 = _.unstable_NormalPriority,
    Jt = {
      $$typeof: Q,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Sc() {
    return { controller: new T1(), data: new Map(), refCount: 0 };
  }
  function ii(t) {
    (t.refCount--,
      t.refCount === 0 &&
        E1(z1, function () {
          t.controller.abort();
        }));
  }
  var ui = null,
    bc = 0,
    fa = 0,
    oa = null;
  function A1(t, e) {
    if (ui === null) {
      var l = (ui = []);
      ((bc = 0),
        (fa = Es()),
        (oa = {
          status: "pending",
          value: void 0,
          then: function (n) {
            l.push(n);
          },
        }));
    }
    return (bc++, e.then(Po, Po), e);
  }
  function Po() {
    if (--bc === 0 && ui !== null) {
      oa !== null && (oa.status = "fulfilled");
      var t = ui;
      ((ui = null), (fa = 0), (oa = null));
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function O1(t, e) {
    var l = [],
      n = {
        status: "pending",
        value: null,
        reason: null,
        then: function (i) {
          l.push(i);
        },
      };
    return (
      t.then(
        function () {
          ((n.status = "fulfilled"), (n.value = e));
          for (var i = 0; i < l.length; i++) (0, l[i])(e);
        },
        function (i) {
          for (n.status = "rejected", n.reason = i, i = 0; i < l.length; i++)
            (0, l[i])(void 0);
        },
      ),
      n
    );
  }
  var Io = R.S;
  R.S = function (t, e) {
    ((Bd = Oe()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        A1(t, e),
      Io !== null && Io(t, e));
  };
  var Dn = E(null);
  function xc() {
    var t = Dn.current;
    return t !== null ? t : Rt.pooledCache;
  }
  function xu(t, e) {
    e === null ? F(Dn, Dn.current) : F(Dn, e.pool);
  }
  function th() {
    var t = xc();
    return t === null ? null : { parent: Jt._currentValue, pool: t };
  }
  var ha = Error(u(460)),
    Tc = Error(u(474)),
    Tu = Error(u(542)),
    Eu = { then: function () {} };
  function eh(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function lh(t, e, l) {
    switch (
      ((l = t[l]),
      l === void 0 ? t.push(e) : l !== e && (e.then(_l, _l), (e = l)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw ((t = e.reason), ah(t), t);
      default:
        if (typeof e.status == "string") e.then(_l, _l);
        else {
          if (((t = Rt), t !== null && 100 < t.shellSuspendCounter))
            throw Error(u(482));
          ((t = e),
            (t.status = "pending"),
            t.then(
              function (n) {
                if (e.status === "pending") {
                  var i = e;
                  ((i.status = "fulfilled"), (i.value = n));
                }
              },
              function (n) {
                if (e.status === "pending") {
                  var i = e;
                  ((i.status = "rejected"), (i.reason = n));
                }
              },
            ));
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), ah(t), t);
        }
        throw ((Rn = e), ha);
    }
  }
  function Cn(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? ((Rn = l), ha)
        : l;
    }
  }
  var Rn = null;
  function nh() {
    if (Rn === null) throw Error(u(459));
    var t = Rn;
    return ((Rn = null), t);
  }
  function ah(t) {
    if (t === ha || t === Tu) throw Error(u(483));
  }
  var da = null,
    ri = 0;
  function zu(t) {
    var e = ri;
    return ((ri += 1), da === null && (da = []), lh(da, t, e));
  }
  function ci(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function Au(t, e) {
    throw e.$$typeof === x
      ? Error(u(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          u(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t,
          ),
        ));
  }
  function ih(t) {
    function e(A, T) {
      if (t) {
        var O = A.deletions;
        O === null ? ((A.deletions = [T]), (A.flags |= 16)) : O.push(T);
      }
    }
    function l(A, T) {
      if (!t) return null;
      for (; T !== null;) (e(A, T), (T = T.sibling));
      return null;
    }
    function n(A) {
      for (var T = new Map(); A !== null;)
        (A.key !== null ? T.set(A.key, A) : T.set(A.index, A), (A = A.sibling));
      return T;
    }
    function i(A, T) {
      return ((A = yl(A, T)), (A.index = 0), (A.sibling = null), A);
    }
    function c(A, T, O) {
      return (
        (A.index = O),
        t
          ? ((O = A.alternate),
            O !== null
              ? ((O = O.index), O < T ? ((A.flags |= 67108866), T) : O)
              : ((A.flags |= 67108866), T))
          : ((A.flags |= 1048576), T)
      );
    }
    function o(A) {
      return (t && A.alternate === null && (A.flags |= 67108866), A);
    }
    function y(A, T, O, Y) {
      return T === null || T.tag !== 6
        ? ((T = oc(O, A.mode, Y)), (T.return = A), T)
        : ((T = i(T, O)), (T.return = A), T);
    }
    function b(A, T, O, Y) {
      var et = O.type;
      return et === S
        ? B(A, T, O.props.children, Y, O.key)
        : T !== null &&
            (T.elementType === et ||
              (typeof et == "object" &&
                et !== null &&
                et.$$typeof === K &&
                Cn(et) === T.type))
          ? ((T = i(T, O.props)), ci(T, O), (T.return = A), T)
          : ((T = yu(O.type, O.key, O.props, null, A.mode, Y)),
            ci(T, O),
            (T.return = A),
            T);
    }
    function M(A, T, O, Y) {
      return T === null ||
        T.tag !== 4 ||
        T.stateNode.containerInfo !== O.containerInfo ||
        T.stateNode.implementation !== O.implementation
        ? ((T = hc(O, A.mode, Y)), (T.return = A), T)
        : ((T = i(T, O.children || [])), (T.return = A), T);
    }
    function B(A, T, O, Y, et) {
      return T === null || T.tag !== 7
        ? ((T = zn(O, A.mode, Y, et)), (T.return = A), T)
        : ((T = i(T, O)), (T.return = A), T);
    }
    function G(A, T, O) {
      if (
        (typeof T == "string" && T !== "") ||
        typeof T == "number" ||
        typeof T == "bigint"
      )
        return ((T = oc("" + T, A.mode, O)), (T.return = A), T);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case z:
            return (
              (O = yu(T.type, T.key, T.props, null, A.mode, O)),
              ci(O, T),
              (O.return = A),
              O
            );
          case C:
            return ((T = hc(T, A.mode, O)), (T.return = A), T);
          case K:
            return ((T = Cn(T)), G(A, T, O));
        }
        if (Et(T) || ut(T))
          return ((T = zn(T, A.mode, O, null)), (T.return = A), T);
        if (typeof T.then == "function") return G(A, zu(T), O);
        if (T.$$typeof === Q) return G(A, bu(A, T), O);
        Au(A, T);
      }
      return null;
    }
    function D(A, T, O, Y) {
      var et = T !== null ? T.key : null;
      if (
        (typeof O == "string" && O !== "") ||
        typeof O == "number" ||
        typeof O == "bigint"
      )
        return et !== null ? null : y(A, T, "" + O, Y);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case z:
            return O.key === et ? b(A, T, O, Y) : null;
          case C:
            return O.key === et ? M(A, T, O, Y) : null;
          case K:
            return ((O = Cn(O)), D(A, T, O, Y));
        }
        if (Et(O) || ut(O)) return et !== null ? null : B(A, T, O, Y, null);
        if (typeof O.then == "function") return D(A, T, zu(O), Y);
        if (O.$$typeof === Q) return D(A, T, bu(A, O), Y);
        Au(A, O);
      }
      return null;
    }
    function U(A, T, O, Y, et) {
      if (
        (typeof Y == "string" && Y !== "") ||
        typeof Y == "number" ||
        typeof Y == "bigint"
      )
        return ((A = A.get(O) || null), y(T, A, "" + Y, et));
      if (typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case z:
            return (
              (A = A.get(Y.key === null ? O : Y.key) || null),
              b(T, A, Y, et)
            );
          case C:
            return (
              (A = A.get(Y.key === null ? O : Y.key) || null),
              M(T, A, Y, et)
            );
          case K:
            return ((Y = Cn(Y)), U(A, T, O, Y, et));
        }
        if (Et(Y) || ut(Y))
          return ((A = A.get(O) || null), B(T, A, Y, et, null));
        if (typeof Y.then == "function") return U(A, T, O, zu(Y), et);
        if (Y.$$typeof === Q) return U(A, T, O, bu(T, Y), et);
        Au(T, Y);
      }
      return null;
    }
    function $(A, T, O, Y) {
      for (
        var et = null, bt = null, I = T, ct = (T = 0), dt = null;
        I !== null && ct < O.length;
        ct++
      ) {
        I.index > ct ? ((dt = I), (I = null)) : (dt = I.sibling);
        var xt = D(A, I, O[ct], Y);
        if (xt === null) {
          I === null && (I = dt);
          break;
        }
        (t && I && xt.alternate === null && e(A, I),
          (T = c(xt, T, ct)),
          bt === null ? (et = xt) : (bt.sibling = xt),
          (bt = xt),
          (I = dt));
      }
      if (ct === O.length) return (l(A, I), _t && vl(A, ct), et);
      if (I === null) {
        for (; ct < O.length; ct++)
          ((I = G(A, O[ct], Y)),
            I !== null &&
              ((T = c(I, T, ct)),
              bt === null ? (et = I) : (bt.sibling = I),
              (bt = I)));
        return (_t && vl(A, ct), et);
      }
      for (I = n(I); ct < O.length; ct++)
        ((dt = U(I, A, ct, O[ct], Y)),
          dt !== null &&
            (t &&
              dt.alternate !== null &&
              I.delete(dt.key === null ? ct : dt.key),
            (T = c(dt, T, ct)),
            bt === null ? (et = dt) : (bt.sibling = dt),
            (bt = dt)));
      return (
        t &&
          I.forEach(function (cn) {
            return e(A, cn);
          }),
        _t && vl(A, ct),
        et
      );
    }
    function nt(A, T, O, Y) {
      if (O == null) throw Error(u(151));
      for (
        var et = null, bt = null, I = T, ct = (T = 0), dt = null, xt = O.next();
        I !== null && !xt.done;
        ct++, xt = O.next()
      ) {
        I.index > ct ? ((dt = I), (I = null)) : (dt = I.sibling);
        var cn = D(A, I, xt.value, Y);
        if (cn === null) {
          I === null && (I = dt);
          break;
        }
        (t && I && cn.alternate === null && e(A, I),
          (T = c(cn, T, ct)),
          bt === null ? (et = cn) : (bt.sibling = cn),
          (bt = cn),
          (I = dt));
      }
      if (xt.done) return (l(A, I), _t && vl(A, ct), et);
      if (I === null) {
        for (; !xt.done; ct++, xt = O.next())
          ((xt = G(A, xt.value, Y)),
            xt !== null &&
              ((T = c(xt, T, ct)),
              bt === null ? (et = xt) : (bt.sibling = xt),
              (bt = xt)));
        return (_t && vl(A, ct), et);
      }
      for (I = n(I); !xt.done; ct++, xt = O.next())
        ((xt = U(I, A, ct, xt.value, Y)),
          xt !== null &&
            (t &&
              xt.alternate !== null &&
              I.delete(xt.key === null ? ct : xt.key),
            (T = c(xt, T, ct)),
            bt === null ? (et = xt) : (bt.sibling = xt),
            (bt = xt)));
      return (
        t &&
          I.forEach(function (Y_) {
            return e(A, Y_);
          }),
        _t && vl(A, ct),
        et
      );
    }
    function Ct(A, T, O, Y) {
      if (
        (typeof O == "object" &&
          O !== null &&
          O.type === S &&
          O.key === null &&
          (O = O.props.children),
        typeof O == "object" && O !== null)
      ) {
        switch (O.$$typeof) {
          case z:
            t: {
              for (var et = O.key; T !== null;) {
                if (T.key === et) {
                  if (((et = O.type), et === S)) {
                    if (T.tag === 7) {
                      (l(A, T.sibling),
                        (Y = i(T, O.props.children)),
                        (Y.return = A),
                        (A = Y));
                      break t;
                    }
                  } else if (
                    T.elementType === et ||
                    (typeof et == "object" &&
                      et !== null &&
                      et.$$typeof === K &&
                      Cn(et) === T.type)
                  ) {
                    (l(A, T.sibling),
                      (Y = i(T, O.props)),
                      ci(Y, O),
                      (Y.return = A),
                      (A = Y));
                    break t;
                  }
                  l(A, T);
                  break;
                } else e(A, T);
                T = T.sibling;
              }
              O.type === S
                ? ((Y = zn(O.props.children, A.mode, Y, O.key)),
                  (Y.return = A),
                  (A = Y))
                : ((Y = yu(O.type, O.key, O.props, null, A.mode, Y)),
                  ci(Y, O),
                  (Y.return = A),
                  (A = Y));
            }
            return o(A);
          case C:
            t: {
              for (et = O.key; T !== null;) {
                if (T.key === et)
                  if (
                    T.tag === 4 &&
                    T.stateNode.containerInfo === O.containerInfo &&
                    T.stateNode.implementation === O.implementation
                  ) {
                    (l(A, T.sibling),
                      (Y = i(T, O.children || [])),
                      (Y.return = A),
                      (A = Y));
                    break t;
                  } else {
                    l(A, T);
                    break;
                  }
                else e(A, T);
                T = T.sibling;
              }
              ((Y = hc(O, A.mode, Y)), (Y.return = A), (A = Y));
            }
            return o(A);
          case K:
            return ((O = Cn(O)), Ct(A, T, O, Y));
        }
        if (Et(O)) return $(A, T, O, Y);
        if (ut(O)) {
          if (((et = ut(O)), typeof et != "function")) throw Error(u(150));
          return ((O = et.call(O)), nt(A, T, O, Y));
        }
        if (typeof O.then == "function") return Ct(A, T, zu(O), Y);
        if (O.$$typeof === Q) return Ct(A, T, bu(A, O), Y);
        Au(A, O);
      }
      return (typeof O == "string" && O !== "") ||
        typeof O == "number" ||
        typeof O == "bigint"
        ? ((O = "" + O),
          T !== null && T.tag === 6
            ? (l(A, T.sibling), (Y = i(T, O)), (Y.return = A), (A = Y))
            : (l(A, T), (Y = oc(O, A.mode, Y)), (Y.return = A), (A = Y)),
          o(A))
        : l(A, T);
    }
    return function (A, T, O, Y) {
      try {
        ri = 0;
        var et = Ct(A, T, O, Y);
        return ((da = null), et);
      } catch (I) {
        if (I === ha || I === Tu) throw I;
        var bt = Re(29, I, null, A.mode);
        return ((bt.lanes = Y), (bt.return = A), bt);
      }
    };
  }
  var Un = ih(!0),
    uh = ih(!1),
    Vl = !1;
  function Ec(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function zc(t, e) {
    ((t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        }));
  }
  function Zl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Kl(t, e, l) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (((n = n.shared), (Tt & 2) !== 0)) {
      var i = n.pending;
      return (
        i === null ? (e.next = e) : ((e.next = i.next), (i.next = e)),
        (n.pending = e),
        (e = pu(t)),
        Qo(t, null, l),
        e
      );
    }
    return (_u(t, n, e, l), pu(t));
  }
  function si(t, e, l) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (l & 4194048) !== 0))
    ) {
      var n = e.lanes;
      ((n &= t.pendingLanes), (l |= n), (e.lanes = l), Wf(t, l));
    }
  }
  function Ac(t, e) {
    var l = t.updateQueue,
      n = t.alternate;
    if (n !== null && ((n = n.updateQueue), l === n)) {
      var i = null,
        c = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var o = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (c === null ? (i = c = o) : (c = c.next = o), (l = l.next));
        } while (l !== null);
        c === null ? (i = c = e) : (c = c.next = e);
      } else i = c = e;
      ((l = {
        baseState: n.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: c,
        shared: n.shared,
        callbacks: n.callbacks,
      }),
        (t.updateQueue = l));
      return;
    }
    ((t = l.lastBaseUpdate),
      t === null ? (l.firstBaseUpdate = e) : (t.next = e),
      (l.lastBaseUpdate = e));
  }
  var Oc = !1;
  function fi() {
    if (Oc) {
      var t = oa;
      if (t !== null) throw t;
    }
  }
  function oi(t, e, l, n) {
    Oc = !1;
    var i = t.updateQueue;
    Vl = !1;
    var c = i.firstBaseUpdate,
      o = i.lastBaseUpdate,
      y = i.shared.pending;
    if (y !== null) {
      i.shared.pending = null;
      var b = y,
        M = b.next;
      ((b.next = null), o === null ? (c = M) : (o.next = M), (o = b));
      var B = t.alternate;
      B !== null &&
        ((B = B.updateQueue),
        (y = B.lastBaseUpdate),
        y !== o &&
          (y === null ? (B.firstBaseUpdate = M) : (y.next = M),
          (B.lastBaseUpdate = b)));
    }
    if (c !== null) {
      var G = i.baseState;
      ((o = 0), (B = M = b = null), (y = c));
      do {
        var D = y.lane & -536870913,
          U = D !== y.lane;
        if (U ? (ht & D) === D : (n & D) === D) {
          (D !== 0 && D === fa && (Oc = !0),
            B !== null &&
              (B = B.next =
                {
                  lane: 0,
                  tag: y.tag,
                  payload: y.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var $ = t,
              nt = y;
            D = e;
            var Ct = l;
            switch (nt.tag) {
              case 1:
                if ((($ = nt.payload), typeof $ == "function")) {
                  G = $.call(Ct, G, D);
                  break t;
                }
                G = $;
                break t;
              case 3:
                $.flags = ($.flags & -65537) | 128;
              case 0:
                if (
                  (($ = nt.payload),
                  (D = typeof $ == "function" ? $.call(Ct, G, D) : $),
                  D == null)
                )
                  break t;
                G = v({}, G, D);
                break t;
              case 2:
                Vl = !0;
            }
          }
          ((D = y.callback),
            D !== null &&
              ((t.flags |= 64),
              U && (t.flags |= 8192),
              (U = i.callbacks),
              U === null ? (i.callbacks = [D]) : U.push(D)));
        } else
          ((U = {
            lane: D,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null,
          }),
            B === null ? ((M = B = U), (b = G)) : (B = B.next = U),
            (o |= D));
        if (((y = y.next), y === null)) {
          if (((y = i.shared.pending), y === null)) break;
          ((U = y),
            (y = U.next),
            (U.next = null),
            (i.lastBaseUpdate = U),
            (i.shared.pending = null));
        }
      } while (!0);
      (B === null && (b = G),
        (i.baseState = b),
        (i.firstBaseUpdate = M),
        (i.lastBaseUpdate = B),
        c === null && (i.shared.lanes = 0),
        ($l |= o),
        (t.lanes = o),
        (t.memoizedState = G));
    }
  }
  function rh(t, e) {
    if (typeof t != "function") throw Error(u(191, t));
    t.call(e);
  }
  function ch(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++) rh(l[t], e);
  }
  var ma = E(null),
    Ou = E(0);
  function sh(t, e) {
    ((t = Cl), F(Ou, t), F(ma, e), (Cl = t | e.baseLanes));
  }
  function Mc() {
    (F(Ou, Cl), F(ma, ma.current));
  }
  function Dc() {
    ((Cl = Ou.current), q(ma), q(Ou));
  }
  var Ue = E(null),
    $e = null;
  function kl(t) {
    var e = t.alternate;
    (F(Zt, Zt.current & 1),
      F(Ue, t),
      $e === null &&
        (e === null || ma.current !== null || e.memoizedState !== null) &&
        ($e = t));
  }
  function Cc(t) {
    (F(Zt, Zt.current), F(Ue, t), $e === null && ($e = t));
  }
  function fh(t) {
    t.tag === 22
      ? (F(Zt, Zt.current), F(Ue, t), $e === null && ($e = t))
      : Jl();
  }
  function Jl() {
    (F(Zt, Zt.current), F(Ue, Ue.current));
  }
  function He(t) {
    (q(Ue), $e === t && ($e = null), q(Zt));
  }
  var Zt = E(0);
  function Mu(t) {
    for (var e = t; e !== null;) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || Bs(l) || qs(l)))
          return e;
      } else if (
        e.tag === 19 &&
        (e.memoizedProps.revealOrder === "forwards" ||
          e.memoizedProps.revealOrder === "backwards" ||
          e.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          e.memoizedProps.revealOrder === "together")
      ) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        ((e.child.return = e), (e = e.child));
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null;) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
    return null;
  }
  var xl = 0,
    rt = null,
    Mt = null,
    Ft = null,
    Du = !1,
    ga = !1,
    Hn = !1,
    Cu = 0,
    hi = 0,
    _a = null,
    M1 = 0;
  function Lt() {
    throw Error(u(321));
  }
  function Rc(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Ce(t[l], e[l])) return !1;
    return !0;
  }
  function Uc(t, e, l, n, i, c) {
    return (
      (xl = c),
      (rt = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (R.H = t === null || t.memoizedState === null ? kh : kc),
      (Hn = !1),
      (c = l(n, i)),
      (Hn = !1),
      ga && (c = hh(e, l, n, i)),
      oh(t),
      c
    );
  }
  function oh(t) {
    R.H = gi;
    var e = Mt !== null && Mt.next !== null;
    if (((xl = 0), (Ft = Mt = rt = null), (Du = !1), (hi = 0), (_a = null), e))
      throw Error(u(300));
    t === null ||
      Wt ||
      ((t = t.dependencies), t !== null && Su(t) && (Wt = !0));
  }
  function hh(t, e, l, n) {
    rt = t;
    var i = 0;
    do {
      if ((ga && (_a = null), (hi = 0), (ga = !1), 25 <= i))
        throw Error(u(301));
      if (((i += 1), (Ft = Mt = null), t.updateQueue != null)) {
        var c = t.updateQueue;
        ((c.lastEffect = null),
          (c.events = null),
          (c.stores = null),
          c.memoCache != null && (c.memoCache.index = 0));
      }
      ((R.H = Jh), (c = e(l, n)));
    } while (ga);
    return c;
  }
  function D1() {
    var t = R.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? di(e) : e),
      (t = t.useState()[0]),
      (Mt !== null ? Mt.memoizedState : null) !== t && (rt.flags |= 1024),
      e
    );
  }
  function Hc() {
    var t = Cu !== 0;
    return ((Cu = 0), t);
  }
  function Nc(t, e, l) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~l));
  }
  function jc(t) {
    if (Du) {
      for (t = t.memoizedState; t !== null;) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      Du = !1;
    }
    ((xl = 0), (Ft = Mt = rt = null), (ga = !1), (hi = Cu = 0), (_a = null));
  }
  function de() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Ft === null ? (rt.memoizedState = Ft = t) : (Ft = Ft.next = t), Ft);
  }
  function Kt() {
    if (Mt === null) {
      var t = rt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Mt.next;
    var e = Ft === null ? rt.memoizedState : Ft.next;
    if (e !== null) ((Ft = e), (Mt = t));
    else {
      if (t === null)
        throw rt.alternate === null ? Error(u(467)) : Error(u(310));
      ((Mt = t),
        (t = {
          memoizedState: Mt.memoizedState,
          baseState: Mt.baseState,
          baseQueue: Mt.baseQueue,
          queue: Mt.queue,
          next: null,
        }),
        Ft === null ? (rt.memoizedState = Ft = t) : (Ft = Ft.next = t));
    }
    return Ft;
  }
  function Ru() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function di(t) {
    var e = hi;
    return (
      (hi += 1),
      _a === null && (_a = []),
      (t = lh(_a, t, e)),
      (e = rt),
      (Ft === null ? e.memoizedState : Ft.next) === null &&
        ((e = e.alternate),
        (R.H = e === null || e.memoizedState === null ? kh : kc)),
      t
    );
  }
  function Uu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return di(t);
      if (t.$$typeof === Q) return ie(t);
    }
    throw Error(u(438, String(t)));
  }
  function Bc(t) {
    var e = null,
      l = rt.updateQueue;
    if ((l !== null && (e = l.memoCache), e == null)) {
      var n = rt.alternate;
      n !== null &&
        ((n = n.updateQueue),
        n !== null &&
          ((n = n.memoCache),
          n != null &&
            (e = {
              data: n.data.map(function (i) {
                return i.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      l === null && ((l = Ru()), (rt.updateQueue = l)),
      (l.memoCache = e),
      (l = e.data[e.index]),
      l === void 0)
    )
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++) l[n] = tt;
    return (e.index++, l);
  }
  function Tl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Hu(t) {
    var e = Kt();
    return qc(e, Mt, t);
  }
  function qc(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = l;
    var i = t.baseQueue,
      c = n.pending;
    if (c !== null) {
      if (i !== null) {
        var o = i.next;
        ((i.next = c.next), (c.next = o));
      }
      ((e.baseQueue = i = c), (n.pending = null));
    }
    if (((c = t.baseState), i === null)) t.memoizedState = c;
    else {
      e = i.next;
      var y = (o = null),
        b = null,
        M = e,
        B = !1;
      do {
        var G = M.lane & -536870913;
        if (G !== M.lane ? (ht & G) === G : (xl & G) === G) {
          var D = M.revertLane;
          if (D === 0)
            (b !== null &&
              (b = b.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: M.action,
                  hasEagerState: M.hasEagerState,
                  eagerState: M.eagerState,
                  next: null,
                }),
              G === fa && (B = !0));
          else if ((xl & D) === D) {
            ((M = M.next), D === fa && (B = !0));
            continue;
          } else
            ((G = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null,
            }),
              b === null ? ((y = b = G), (o = c)) : (b = b.next = G),
              (rt.lanes |= D),
              ($l |= D));
          ((G = M.action),
            Hn && l(c, G),
            (c = M.hasEagerState ? M.eagerState : l(c, G)));
        } else
          ((D = {
            lane: G,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null,
          }),
            b === null ? ((y = b = D), (o = c)) : (b = b.next = D),
            (rt.lanes |= G),
            ($l |= G));
        M = M.next;
      } while (M !== null && M !== e);
      if (
        (b === null ? (o = c) : (b.next = y),
        !Ce(c, t.memoizedState) && ((Wt = !0), B && ((l = oa), l !== null)))
      )
        throw l;
      ((t.memoizedState = c),
        (t.baseState = o),
        (t.baseQueue = b),
        (n.lastRenderedState = c));
    }
    return (i === null && (n.lanes = 0), [t.memoizedState, n.dispatch]);
  }
  function Yc(t) {
    var e = Kt(),
      l = e.queue;
    if (l === null) throw Error(u(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch,
      i = l.pending,
      c = e.memoizedState;
    if (i !== null) {
      l.pending = null;
      var o = (i = i.next);
      do ((c = t(c, o.action)), (o = o.next));
      while (o !== i);
      (Ce(c, e.memoizedState) || (Wt = !0),
        (e.memoizedState = c),
        e.baseQueue === null && (e.baseState = c),
        (l.lastRenderedState = c));
    }
    return [c, n];
  }
  function dh(t, e, l) {
    var n = rt,
      i = Kt(),
      c = _t;
    if (c) {
      if (l === void 0) throw Error(u(407));
      l = l();
    } else l = e();
    var o = !Ce((Mt || i).memoizedState, l);
    if (
      (o && ((i.memoizedState = l), (Wt = !0)),
      (i = i.queue),
      Lc(_h.bind(null, n, i, t), [t]),
      i.getSnapshot !== e || o || (Ft !== null && Ft.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        pa(9, { destroy: void 0 }, gh.bind(null, n, i, l, e), null),
        Rt === null)
      )
        throw Error(u(349));
      c || (xl & 127) !== 0 || mh(n, e, l);
    }
    return l;
  }
  function mh(t, e, l) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: l }),
      (e = rt.updateQueue),
      e === null
        ? ((e = Ru()), (rt.updateQueue = e), (e.stores = [t]))
        : ((l = e.stores), l === null ? (e.stores = [t]) : l.push(t)));
  }
  function gh(t, e, l, n) {
    ((e.value = l), (e.getSnapshot = n), ph(e) && yh(t));
  }
  function _h(t, e, l) {
    return l(function () {
      ph(e) && yh(t);
    });
  }
  function ph(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Ce(t, l);
    } catch {
      return !0;
    }
  }
  function yh(t) {
    var e = En(t, 2);
    e !== null && Se(e, t, 2);
  }
  function wc(t) {
    var e = de();
    if (typeof t == "function") {
      var l = t;
      if (((t = l()), Hn)) {
        ql(!0);
        try {
          l();
        } finally {
          ql(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Tl,
        lastRenderedState: t,
      }),
      e
    );
  }
  function vh(t, e, l, n) {
    return ((t.baseState = l), qc(t, Mt, typeof n == "function" ? n : Tl));
  }
  function C1(t, e, l, n, i) {
    if (Bu(t)) throw Error(u(485));
    if (((t = e.action), t !== null)) {
      var c = {
        payload: i,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (o) {
          c.listeners.push(o);
        },
      };
      (R.T !== null ? l(!0) : (c.isTransition = !1),
        n(c),
        (l = e.pending),
        l === null
          ? ((c.next = e.pending = c), Sh(e, c))
          : ((c.next = l.next), (e.pending = l.next = c)));
    }
  }
  function Sh(t, e) {
    var l = e.action,
      n = e.payload,
      i = t.state;
    if (e.isTransition) {
      var c = R.T,
        o = {};
      R.T = o;
      try {
        var y = l(i, n),
          b = R.S;
        (b !== null && b(o, y), bh(t, e, y));
      } catch (M) {
        Gc(t, e, M);
      } finally {
        (c !== null && o.types !== null && (c.types = o.types), (R.T = c));
      }
    } else
      try {
        ((c = l(i, n)), bh(t, e, c));
      } catch (M) {
        Gc(t, e, M);
      }
  }
  function bh(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (n) {
            xh(t, e, n);
          },
          function (n) {
            return Gc(t, e, n);
          },
        )
      : xh(t, e, l);
  }
  function xh(t, e, l) {
    ((e.status = "fulfilled"),
      (e.value = l),
      Th(e),
      (t.state = l),
      (e = t.pending),
      e !== null &&
        ((l = e.next),
        l === e ? (t.pending = null) : ((l = l.next), (e.next = l), Sh(t, l))));
  }
  function Gc(t, e, l) {
    var n = t.pending;
    if (((t.pending = null), n !== null)) {
      n = n.next;
      do ((e.status = "rejected"), (e.reason = l), Th(e), (e = e.next));
      while (e !== n);
    }
    t.action = null;
  }
  function Th(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Eh(t, e) {
    return e;
  }
  function zh(t, e) {
    if (_t) {
      var l = Rt.formState;
      if (l !== null) {
        t: {
          var n = rt;
          if (_t) {
            if (Nt) {
              e: {
                for (var i = Nt, c = We; i.nodeType !== 8;) {
                  if (!c) {
                    i = null;
                    break e;
                  }
                  if (((i = Pe(i.nextSibling)), i === null)) {
                    i = null;
                    break e;
                  }
                }
                ((c = i.data), (i = c === "F!" || c === "F" ? i : null));
              }
              if (i) {
                ((Nt = Pe(i.nextSibling)), (n = i.data === "F!"));
                break t;
              }
            }
            Xl(n);
          }
          n = !1;
        }
        n && (e = l[0]);
      }
    }
    return (
      (l = de()),
      (l.memoizedState = l.baseState = e),
      (n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Eh,
        lastRenderedState: e,
      }),
      (l.queue = n),
      (l = Vh.bind(null, rt, n)),
      (n.dispatch = l),
      (n = wc(!1)),
      (c = Kc.bind(null, rt, !1, n.queue)),
      (n = de()),
      (i = { state: e, dispatch: null, action: t, pending: null }),
      (n.queue = i),
      (l = C1.bind(null, rt, i, c, l)),
      (i.dispatch = l),
      (n.memoizedState = t),
      [e, l, !1]
    );
  }
  function Ah(t) {
    var e = Kt();
    return Oh(e, Mt, t);
  }
  function Oh(t, e, l) {
    if (
      ((e = qc(t, e, Eh)[0]),
      (t = Hu(Tl)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var n = di(e);
      } catch (o) {
        throw o === ha ? Tu : o;
      }
    else n = e;
    e = Kt();
    var i = e.queue,
      c = i.dispatch;
    return (
      l !== e.memoizedState &&
        ((rt.flags |= 2048),
        pa(9, { destroy: void 0 }, R1.bind(null, i, l), null)),
      [n, c, t]
    );
  }
  function R1(t, e) {
    t.action = e;
  }
  function Mh(t) {
    var e = Kt(),
      l = Mt;
    if (l !== null) return Oh(e, l, t);
    (Kt(), (e = e.memoizedState), (l = Kt()));
    var n = l.queue.dispatch;
    return ((l.memoizedState = t), [e, n, !1]);
  }
  function pa(t, e, l, n) {
    return (
      (t = { tag: t, create: l, deps: n, inst: e, next: null }),
      (e = rt.updateQueue),
      e === null && ((e = Ru()), (rt.updateQueue = e)),
      (l = e.lastEffect),
      l === null
        ? (e.lastEffect = t.next = t)
        : ((n = l.next), (l.next = t), (t.next = n), (e.lastEffect = t)),
      t
    );
  }
  function Dh() {
    return Kt().memoizedState;
  }
  function Nu(t, e, l, n) {
    var i = de();
    ((rt.flags |= t),
      (i.memoizedState = pa(
        1 | e,
        { destroy: void 0 },
        l,
        n === void 0 ? null : n,
      )));
  }
  function ju(t, e, l, n) {
    var i = Kt();
    n = n === void 0 ? null : n;
    var c = i.memoizedState.inst;
    Mt !== null && n !== null && Rc(n, Mt.memoizedState.deps)
      ? (i.memoizedState = pa(e, c, l, n))
      : ((rt.flags |= t), (i.memoizedState = pa(1 | e, c, l, n)));
  }
  function Ch(t, e) {
    Nu(8390656, 8, t, e);
  }
  function Lc(t, e) {
    ju(2048, 8, t, e);
  }
  function U1(t) {
    rt.flags |= 4;
    var e = rt.updateQueue;
    if (e === null) ((e = Ru()), (rt.updateQueue = e), (e.events = [t]));
    else {
      var l = e.events;
      l === null ? (e.events = [t]) : l.push(t);
    }
  }
  function Rh(t) {
    var e = Kt().memoizedState;
    return (
      U1({ ref: e, nextImpl: t }),
      function () {
        if ((Tt & 2) !== 0) throw Error(u(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function Uh(t, e) {
    return ju(4, 2, t, e);
  }
  function Hh(t, e) {
    return ju(4, 4, t, e);
  }
  function Nh(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function () {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function jh(t, e, l) {
    ((l = l != null ? l.concat([t]) : null), ju(4, 4, Nh.bind(null, e, t), l));
  }
  function Xc() {}
  function Bh(t, e) {
    var l = Kt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && Rc(e, n[1]) ? n[0] : ((l.memoizedState = [t, e]), t);
  }
  function qh(t, e) {
    var l = Kt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && Rc(e, n[1])) return n[0];
    if (((n = t()), Hn)) {
      ql(!0);
      try {
        t();
      } finally {
        ql(!1);
      }
    }
    return ((l.memoizedState = [n, e]), n);
  }
  function Qc(t, e, l) {
    return l === void 0 || ((xl & 1073741824) !== 0 && (ht & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = l), (t = Yd()), (rt.lanes |= t), ($l |= t), l);
  }
  function Yh(t, e, l, n) {
    return Ce(l, e)
      ? l
      : ma.current !== null
        ? ((t = Qc(t, l, n)), Ce(t, e) || (Wt = !0), t)
        : (xl & 42) === 0 || ((xl & 1073741824) !== 0 && (ht & 261930) === 0)
          ? ((Wt = !0), (t.memoizedState = l))
          : ((t = Yd()), (rt.lanes |= t), ($l |= t), e);
  }
  function wh(t, e, l, n, i) {
    var c = k.p;
    k.p = c !== 0 && 8 > c ? c : 8;
    var o = R.T,
      y = {};
    ((R.T = y), Kc(t, !1, e, l));
    try {
      var b = i(),
        M = R.S;
      if (
        (M !== null && M(y, b),
        b !== null && typeof b == "object" && typeof b.then == "function")
      ) {
        var B = O1(b, n);
        mi(t, e, B, Be(t));
      } else mi(t, e, n, Be(t));
    } catch (G) {
      mi(t, e, { then: function () {}, status: "rejected", reason: G }, Be());
    } finally {
      ((k.p = c),
        o !== null && y.types !== null && (o.types = y.types),
        (R.T = o));
    }
  }
  function H1() {}
  function Vc(t, e, l, n) {
    if (t.tag !== 5) throw Error(u(476));
    var i = Gh(t).queue;
    wh(
      t,
      i,
      e,
      P,
      l === null
        ? H1
        : function () {
            return (Lh(t), l(n));
          },
    );
  }
  function Gh(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: P,
      baseState: P,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Tl,
        lastRenderedState: P,
      },
      next: null,
    };
    var l = {};
    return (
      (e.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Tl,
          lastRenderedState: l,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function Lh(t) {
    var e = Gh(t);
    (e.next === null && (e = t.alternate.memoizedState),
      mi(t, e.next.queue, {}, Be()));
  }
  function Zc() {
    return ie(Ri);
  }
  function Xh() {
    return Kt().memoizedState;
  }
  function Qh() {
    return Kt().memoizedState;
  }
  function N1(t) {
    for (var e = t.return; e !== null;) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Be();
          t = Zl(l);
          var n = Kl(e, t, l);
          (n !== null && (Se(n, e, l), si(n, e, l)),
            (e = { cache: Sc() }),
            (t.payload = e));
          return;
      }
      e = e.return;
    }
  }
  function j1(t, e, l) {
    var n = Be();
    ((l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Bu(t)
        ? Zh(e, l)
        : ((l = sc(t, e, l, n)), l !== null && (Se(l, t, n), Kh(l, e, n))));
  }
  function Vh(t, e, l) {
    var n = Be();
    mi(t, e, l, n);
  }
  function mi(t, e, l, n) {
    var i = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Bu(t)) Zh(e, i);
    else {
      var c = t.alternate;
      if (
        t.lanes === 0 &&
        (c === null || c.lanes === 0) &&
        ((c = e.lastRenderedReducer), c !== null)
      )
        try {
          var o = e.lastRenderedState,
            y = c(o, l);
          if (((i.hasEagerState = !0), (i.eagerState = y), Ce(y, o)))
            return (_u(t, e, i, 0), Rt === null && gu(), !1);
        } catch {}
      if (((l = sc(t, e, i, n)), l !== null))
        return (Se(l, t, n), Kh(l, e, n), !0);
    }
    return !1;
  }
  function Kc(t, e, l, n) {
    if (
      ((n = {
        lane: 2,
        revertLane: Es(),
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Bu(t))
    ) {
      if (e) throw Error(u(479));
    } else ((e = sc(t, l, n, 2)), e !== null && Se(e, t, 2));
  }
  function Bu(t) {
    var e = t.alternate;
    return t === rt || (e !== null && e === rt);
  }
  function Zh(t, e) {
    ga = Du = !0;
    var l = t.pending;
    (l === null ? (e.next = e) : ((e.next = l.next), (l.next = e)),
      (t.pending = e));
  }
  function Kh(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      ((n &= t.pendingLanes), (l |= n), (e.lanes = l), Wf(t, l));
    }
  }
  var gi = {
    readContext: ie,
    use: Uu,
    useCallback: Lt,
    useContext: Lt,
    useEffect: Lt,
    useImperativeHandle: Lt,
    useLayoutEffect: Lt,
    useInsertionEffect: Lt,
    useMemo: Lt,
    useReducer: Lt,
    useRef: Lt,
    useState: Lt,
    useDebugValue: Lt,
    useDeferredValue: Lt,
    useTransition: Lt,
    useSyncExternalStore: Lt,
    useId: Lt,
    useHostTransitionStatus: Lt,
    useFormState: Lt,
    useActionState: Lt,
    useOptimistic: Lt,
    useMemoCache: Lt,
    useCacheRefresh: Lt,
  };
  gi.useEffectEvent = Lt;
  var kh = {
      readContext: ie,
      use: Uu,
      useCallback: function (t, e) {
        return ((de().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: ie,
      useEffect: Ch,
      useImperativeHandle: function (t, e, l) {
        ((l = l != null ? l.concat([t]) : null),
          Nu(4194308, 4, Nh.bind(null, e, t), l));
      },
      useLayoutEffect: function (t, e) {
        return Nu(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        Nu(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var l = de();
        e = e === void 0 ? null : e;
        var n = t();
        if (Hn) {
          ql(!0);
          try {
            t();
          } finally {
            ql(!1);
          }
        }
        return ((l.memoizedState = [n, e]), n);
      },
      useReducer: function (t, e, l) {
        var n = de();
        if (l !== void 0) {
          var i = l(e);
          if (Hn) {
            ql(!0);
            try {
              l(e);
            } finally {
              ql(!1);
            }
          }
        } else i = e;
        return (
          (n.memoizedState = n.baseState = i),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: i,
          }),
          (n.queue = t),
          (t = t.dispatch = j1.bind(null, rt, t)),
          [n.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = de();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: function (t) {
        t = wc(t);
        var e = t.queue,
          l = Vh.bind(null, rt, e);
        return ((e.dispatch = l), [t.memoizedState, l]);
      },
      useDebugValue: Xc,
      useDeferredValue: function (t, e) {
        var l = de();
        return Qc(l, t, e);
      },
      useTransition: function () {
        var t = wc(!1);
        return (
          (t = wh.bind(null, rt, t.queue, !0, !1)),
          (de().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, l) {
        var n = rt,
          i = de();
        if (_t) {
          if (l === void 0) throw Error(u(407));
          l = l();
        } else {
          if (((l = e()), Rt === null)) throw Error(u(349));
          (ht & 127) !== 0 || mh(n, e, l);
        }
        i.memoizedState = l;
        var c = { value: l, getSnapshot: e };
        return (
          (i.queue = c),
          Ch(_h.bind(null, n, c, t), [t]),
          (n.flags |= 2048),
          pa(9, { destroy: void 0 }, gh.bind(null, n, c, l, e), null),
          l
        );
      },
      useId: function () {
        var t = de(),
          e = Rt.identifierPrefix;
        if (_t) {
          var l = cl,
            n = rl;
          ((l = (n & ~(1 << (32 - De(n) - 1))).toString(32) + l),
            (e = "_" + e + "R_" + l),
            (l = Cu++),
            0 < l && (e += "H" + l.toString(32)),
            (e += "_"));
        } else ((l = M1++), (e = "_" + e + "r_" + l.toString(32) + "_"));
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: Zc,
      useFormState: zh,
      useActionState: zh,
      useOptimistic: function (t) {
        var e = de();
        e.memoizedState = e.baseState = t;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = l),
          (e = Kc.bind(null, rt, !0, l)),
          (l.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: Bc,
      useCacheRefresh: function () {
        return (de().memoizedState = N1.bind(null, rt));
      },
      useEffectEvent: function (t) {
        var e = de(),
          l = { impl: t };
        return (
          (e.memoizedState = l),
          function () {
            if ((Tt & 2) !== 0) throw Error(u(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    kc = {
      readContext: ie,
      use: Uu,
      useCallback: Bh,
      useContext: ie,
      useEffect: Lc,
      useImperativeHandle: jh,
      useInsertionEffect: Uh,
      useLayoutEffect: Hh,
      useMemo: qh,
      useReducer: Hu,
      useRef: Dh,
      useState: function () {
        return Hu(Tl);
      },
      useDebugValue: Xc,
      useDeferredValue: function (t, e) {
        var l = Kt();
        return Yh(l, Mt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = Hu(Tl)[0],
          e = Kt().memoizedState;
        return [typeof t == "boolean" ? t : di(t), e];
      },
      useSyncExternalStore: dh,
      useId: Xh,
      useHostTransitionStatus: Zc,
      useFormState: Ah,
      useActionState: Ah,
      useOptimistic: function (t, e) {
        var l = Kt();
        return vh(l, Mt, t, e);
      },
      useMemoCache: Bc,
      useCacheRefresh: Qh,
    };
  kc.useEffectEvent = Rh;
  var Jh = {
    readContext: ie,
    use: Uu,
    useCallback: Bh,
    useContext: ie,
    useEffect: Lc,
    useImperativeHandle: jh,
    useInsertionEffect: Uh,
    useLayoutEffect: Hh,
    useMemo: qh,
    useReducer: Yc,
    useRef: Dh,
    useState: function () {
      return Yc(Tl);
    },
    useDebugValue: Xc,
    useDeferredValue: function (t, e) {
      var l = Kt();
      return Mt === null ? Qc(l, t, e) : Yh(l, Mt.memoizedState, t, e);
    },
    useTransition: function () {
      var t = Yc(Tl)[0],
        e = Kt().memoizedState;
      return [typeof t == "boolean" ? t : di(t), e];
    },
    useSyncExternalStore: dh,
    useId: Xh,
    useHostTransitionStatus: Zc,
    useFormState: Mh,
    useActionState: Mh,
    useOptimistic: function (t, e) {
      var l = Kt();
      return Mt !== null
        ? vh(l, Mt, t, e)
        : ((l.baseState = t), [t, l.queue.dispatch]);
    },
    useMemoCache: Bc,
    useCacheRefresh: Qh,
  };
  Jh.useEffectEvent = Rh;
  function Jc(t, e, l, n) {
    ((e = t.memoizedState),
      (l = l(n, e)),
      (l = l == null ? e : v({}, e, l)),
      (t.memoizedState = l),
      t.lanes === 0 && (t.updateQueue.baseState = l));
  }
  var Fc = {
    enqueueSetState: function (t, e, l) {
      t = t._reactInternals;
      var n = Be(),
        i = Zl(n);
      ((i.payload = e),
        l != null && (i.callback = l),
        (e = Kl(t, i, n)),
        e !== null && (Se(e, t, n), si(e, t, n)));
    },
    enqueueReplaceState: function (t, e, l) {
      t = t._reactInternals;
      var n = Be(),
        i = Zl(n);
      ((i.tag = 1),
        (i.payload = e),
        l != null && (i.callback = l),
        (e = Kl(t, i, n)),
        e !== null && (Se(e, t, n), si(e, t, n)));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var l = Be(),
        n = Zl(l);
      ((n.tag = 2),
        e != null && (n.callback = e),
        (e = Kl(t, n, l)),
        e !== null && (Se(e, t, l), si(e, t, l)));
    },
  };
  function Fh(t, e, l, n, i, c, o) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(n, c, o)
        : e.prototype && e.prototype.isPureReactComponent
          ? !ei(l, n) || !ei(i, c)
          : !0
    );
  }
  function Wh(t, e, l, n) {
    ((t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(l, n),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(l, n),
      e.state !== t && Fc.enqueueReplaceState(e, e.state, null));
  }
  function Nn(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e) n !== "ref" && (l[n] = e[n]);
    }
    if ((t = t.defaultProps)) {
      l === e && (l = v({}, l));
      for (var i in t) l[i] === void 0 && (l[i] = t[i]);
    }
    return l;
  }
  function $h(t) {
    mu(t);
  }
  function Ph(t) {
    console.error(t);
  }
  function Ih(t) {
    mu(t);
  }
  function qu(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function td(t, e, l) {
    try {
      var n = t.onCaughtError;
      n(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (i) {
      setTimeout(function () {
        throw i;
      });
    }
  }
  function Wc(t, e, l) {
    return (
      (l = Zl(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        qu(t, e);
      }),
      l
    );
  }
  function ed(t) {
    return ((t = Zl(t)), (t.tag = 3), t);
  }
  function ld(t, e, l, n) {
    var i = l.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var c = n.value;
      ((t.payload = function () {
        return i(c);
      }),
        (t.callback = function () {
          td(e, l, n);
        }));
    }
    var o = l.stateNode;
    o !== null &&
      typeof o.componentDidCatch == "function" &&
      (t.callback = function () {
        (td(e, l, n),
          typeof i != "function" &&
            (Pl === null ? (Pl = new Set([this])) : Pl.add(this)));
        var y = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: y !== null ? y : "",
        });
      });
  }
  function B1(t, e, l, n, i) {
    if (
      ((l.flags |= 32768),
      n !== null && typeof n == "object" && typeof n.then == "function")
    ) {
      if (
        ((e = l.alternate),
        e !== null && sa(e, l, i, !0),
        (l = Ue.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
            return (
              $e === null ? Fu() : l.alternate === null && Xt === 0 && (Xt = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = i),
              n === Eu
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null ? (l.updateQueue = new Set([n])) : e.add(n),
                  bs(t, n, i)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              n === Eu
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([n]),
                      }),
                      (l.updateQueue = e))
                    : ((l = e.retryQueue),
                      l === null ? (e.retryQueue = new Set([n])) : l.add(n)),
                  bs(t, n, i)),
              !1
            );
        }
        throw Error(u(435, l.tag));
      }
      return (bs(t, n, i), Fu(), !1);
    }
    if (_t)
      return (
        (e = Ue.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = i),
            n !== gc && ((t = Error(u(422), { cause: n })), ai(ke(t, l))))
          : (n !== gc && ((e = Error(u(423), { cause: n })), ai(ke(e, l))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (i &= -i),
            (t.lanes |= i),
            (n = ke(n, l)),
            (i = Wc(t.stateNode, n, i)),
            Ac(t, i),
            Xt !== 4 && (Xt = 2)),
        !1
      );
    var c = Error(u(520), { cause: n });
    if (
      ((c = ke(c, l)),
      Ti === null ? (Ti = [c]) : Ti.push(c),
      Xt !== 4 && (Xt = 2),
      e === null)
    )
      return !0;
    ((n = ke(n, l)), (l = e));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (t = i & -i),
            (l.lanes |= t),
            (t = Wc(l.stateNode, n, t)),
            Ac(l, t),
            !1
          );
        case 1:
          if (
            ((e = l.type),
            (c = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (c !== null &&
                  typeof c.componentDidCatch == "function" &&
                  (Pl === null || !Pl.has(c)))))
          )
            return (
              (l.flags |= 65536),
              (i &= -i),
              (l.lanes |= i),
              (i = ed(i)),
              ld(i, t, l, n),
              Ac(l, i),
              !1
            );
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var $c = Error(u(461)),
    Wt = !1;
  function ue(t, e, l, n) {
    e.child = t === null ? uh(e, null, l, n) : Un(e, t.child, l, n);
  }
  function nd(t, e, l, n, i) {
    l = l.render;
    var c = e.ref;
    if ("ref" in n) {
      var o = {};
      for (var y in n) y !== "ref" && (o[y] = n[y]);
    } else o = n;
    return (
      Mn(e),
      (n = Uc(t, e, l, o, c, i)),
      (y = Hc()),
      t !== null && !Wt
        ? (Nc(t, e, i), El(t, e, i))
        : (_t && y && dc(e), (e.flags |= 1), ue(t, e, n, i), e.child)
    );
  }
  function ad(t, e, l, n, i) {
    if (t === null) {
      var c = l.type;
      return typeof c == "function" &&
        !fc(c) &&
        c.defaultProps === void 0 &&
        l.compare === null
        ? ((e.tag = 15), (e.type = c), id(t, e, c, n, i))
        : ((t = yu(l.type, null, n, e, e.mode, i)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((c = t.child), !is(t, i))) {
      var o = c.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : ei), l(o, n) && t.ref === e.ref)
      )
        return El(t, e, i);
    }
    return (
      (e.flags |= 1),
      (t = yl(c, n)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function id(t, e, l, n, i) {
    if (t !== null) {
      var c = t.memoizedProps;
      if (ei(c, n) && t.ref === e.ref)
        if (((Wt = !1), (e.pendingProps = n = c), is(t, i)))
          (t.flags & 131072) !== 0 && (Wt = !0);
        else return ((e.lanes = t.lanes), El(t, e, i));
    }
    return Pc(t, e, l, n, i);
  }
  function ud(t, e, l, n) {
    var i = n.children,
      c = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        e.stateNode === null &&
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      n.mode === "hidden")
    ) {
      if ((e.flags & 128) !== 0) {
        if (((c = c !== null ? c.baseLanes | l : l), t !== null)) {
          for (n = e.child = t.child, i = 0; n !== null;)
            ((i = i | n.lanes | n.childLanes), (n = n.sibling));
          n = i & ~c;
        } else ((n = 0), (e.child = null));
        return rd(t, e, c, l, n);
      }
      if ((l & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && xu(e, c !== null ? c.cachePool : null),
          c !== null ? sh(e, c) : Mc(),
          fh(e));
      else
        return (
          (n = e.lanes = 536870912),
          rd(t, e, c !== null ? c.baseLanes | l : l, l, n)
        );
    } else
      c !== null
        ? (xu(e, c.cachePool), sh(e, c), Jl(), (e.memoizedState = null))
        : (t !== null && xu(e, null), Mc(), Jl());
    return (ue(t, e, i, l), e.child);
  }
  function _i(t, e) {
    return (
      (t !== null && t.tag === 22) ||
        e.stateNode !== null ||
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      e.sibling
    );
  }
  function rd(t, e, l, n, i) {
    var c = xc();
    return (
      (c = c === null ? null : { parent: Jt._currentValue, pool: c }),
      (e.memoizedState = { baseLanes: l, cachePool: c }),
      t !== null && xu(e, null),
      Mc(),
      fh(e),
      t !== null && sa(t, e, n, !0),
      (e.childLanes = i),
      null
    );
  }
  function Yu(t, e) {
    return (
      (e = Gu({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function cd(t, e, l) {
    return (
      Un(e, t.child, null, l),
      (t = Yu(e, e.pendingProps)),
      (t.flags |= 2),
      He(e),
      (e.memoizedState = null),
      t
    );
  }
  function q1(t, e, l) {
    var n = e.pendingProps,
      i = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (_t) {
        if (n.mode === "hidden")
          return ((t = Yu(e, n)), (e.lanes = 536870912), _i(null, t));
        if (
          (Cc(e),
          (t = Nt)
            ? ((t = S0(t, We)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: Gl !== null ? { id: rl, overflow: cl } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Zo(t)),
                (l.return = e),
                (e.child = l),
                (ae = e),
                (Nt = null)))
            : (t = null),
          t === null)
        )
          throw Xl(e);
        return ((e.lanes = 536870912), null);
      }
      return Yu(e, n);
    }
    var c = t.memoizedState;
    if (c !== null) {
      var o = c.dehydrated;
      if ((Cc(e), i))
        if (e.flags & 256) ((e.flags &= -257), (e = cd(t, e, l)));
        else if (e.memoizedState !== null)
          ((e.child = t.child), (e.flags |= 128), (e = null));
        else throw Error(u(558));
      else if (
        (Wt || sa(t, e, l, !1), (i = (l & t.childLanes) !== 0), Wt || i)
      ) {
        if (
          ((n = Rt),
          n !== null && ((o = $f(n, l)), o !== 0 && o !== c.retryLane))
        )
          throw ((c.retryLane = o), En(t, o), Se(n, t, o), $c);
        (Fu(), (e = cd(t, e, l)));
      } else
        ((t = c.treeContext),
          (Nt = Pe(o.nextSibling)),
          (ae = e),
          (_t = !0),
          (Ll = null),
          (We = !1),
          t !== null && Jo(e, t),
          (e = Yu(e, n)),
          (e.flags |= 4096));
      return e;
    }
    return (
      (t = yl(t.child, { mode: n.mode, children: n.children })),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function wu(t, e) {
    var l = e.ref;
    if (l === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(u(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Pc(t, e, l, n, i) {
    return (
      Mn(e),
      (l = Uc(t, e, l, n, void 0, i)),
      (n = Hc()),
      t !== null && !Wt
        ? (Nc(t, e, i), El(t, e, i))
        : (_t && n && dc(e), (e.flags |= 1), ue(t, e, l, i), e.child)
    );
  }
  function sd(t, e, l, n, i, c) {
    return (
      Mn(e),
      (e.updateQueue = null),
      (l = hh(e, n, l, i)),
      oh(t),
      (n = Hc()),
      t !== null && !Wt
        ? (Nc(t, e, c), El(t, e, c))
        : (_t && n && dc(e), (e.flags |= 1), ue(t, e, l, c), e.child)
    );
  }
  function fd(t, e, l, n, i) {
    if ((Mn(e), e.stateNode === null)) {
      var c = ia,
        o = l.contextType;
      (typeof o == "object" && o !== null && (c = ie(o)),
        (c = new l(n, c)),
        (e.memoizedState =
          c.state !== null && c.state !== void 0 ? c.state : null),
        (c.updater = Fc),
        (e.stateNode = c),
        (c._reactInternals = e),
        (c = e.stateNode),
        (c.props = n),
        (c.state = e.memoizedState),
        (c.refs = {}),
        Ec(e),
        (o = l.contextType),
        (c.context = typeof o == "object" && o !== null ? ie(o) : ia),
        (c.state = e.memoizedState),
        (o = l.getDerivedStateFromProps),
        typeof o == "function" && (Jc(e, l, o, n), (c.state = e.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof c.getSnapshotBeforeUpdate == "function" ||
          (typeof c.UNSAFE_componentWillMount != "function" &&
            typeof c.componentWillMount != "function") ||
          ((o = c.state),
          typeof c.componentWillMount == "function" && c.componentWillMount(),
          typeof c.UNSAFE_componentWillMount == "function" &&
            c.UNSAFE_componentWillMount(),
          o !== c.state && Fc.enqueueReplaceState(c, c.state, null),
          oi(e, n, c, i),
          fi(),
          (c.state = e.memoizedState)),
        typeof c.componentDidMount == "function" && (e.flags |= 4194308),
        (n = !0));
    } else if (t === null) {
      c = e.stateNode;
      var y = e.memoizedProps,
        b = Nn(l, y);
      c.props = b;
      var M = c.context,
        B = l.contextType;
      ((o = ia), typeof B == "object" && B !== null && (o = ie(B)));
      var G = l.getDerivedStateFromProps;
      ((B =
        typeof G == "function" ||
        typeof c.getSnapshotBeforeUpdate == "function"),
        (y = e.pendingProps !== y),
        B ||
          (typeof c.UNSAFE_componentWillReceiveProps != "function" &&
            typeof c.componentWillReceiveProps != "function") ||
          ((y || M !== o) && Wh(e, c, n, o)),
        (Vl = !1));
      var D = e.memoizedState;
      ((c.state = D),
        oi(e, n, c, i),
        fi(),
        (M = e.memoizedState),
        y || D !== M || Vl
          ? (typeof G == "function" && (Jc(e, l, G, n), (M = e.memoizedState)),
            (b = Vl || Fh(e, l, b, n, D, M, o))
              ? (B ||
                  (typeof c.UNSAFE_componentWillMount != "function" &&
                    typeof c.componentWillMount != "function") ||
                  (typeof c.componentWillMount == "function" &&
                    c.componentWillMount(),
                  typeof c.UNSAFE_componentWillMount == "function" &&
                    c.UNSAFE_componentWillMount()),
                typeof c.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof c.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = n),
                (e.memoizedState = M)),
            (c.props = n),
            (c.state = M),
            (c.context = o),
            (n = b))
          : (typeof c.componentDidMount == "function" && (e.flags |= 4194308),
            (n = !1)));
    } else {
      ((c = e.stateNode),
        zc(t, e),
        (o = e.memoizedProps),
        (B = Nn(l, o)),
        (c.props = B),
        (G = e.pendingProps),
        (D = c.context),
        (M = l.contextType),
        (b = ia),
        typeof M == "object" && M !== null && (b = ie(M)),
        (y = l.getDerivedStateFromProps),
        (M =
          typeof y == "function" ||
          typeof c.getSnapshotBeforeUpdate == "function") ||
          (typeof c.UNSAFE_componentWillReceiveProps != "function" &&
            typeof c.componentWillReceiveProps != "function") ||
          ((o !== G || D !== b) && Wh(e, c, n, b)),
        (Vl = !1),
        (D = e.memoizedState),
        (c.state = D),
        oi(e, n, c, i),
        fi());
      var U = e.memoizedState;
      o !== G ||
      D !== U ||
      Vl ||
      (t !== null && t.dependencies !== null && Su(t.dependencies))
        ? (typeof y == "function" && (Jc(e, l, y, n), (U = e.memoizedState)),
          (B =
            Vl ||
            Fh(e, l, B, n, D, U, b) ||
            (t !== null && t.dependencies !== null && Su(t.dependencies)))
            ? (M ||
                (typeof c.UNSAFE_componentWillUpdate != "function" &&
                  typeof c.componentWillUpdate != "function") ||
                (typeof c.componentWillUpdate == "function" &&
                  c.componentWillUpdate(n, U, b),
                typeof c.UNSAFE_componentWillUpdate == "function" &&
                  c.UNSAFE_componentWillUpdate(n, U, b)),
              typeof c.componentDidUpdate == "function" && (e.flags |= 4),
              typeof c.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof c.componentDidUpdate != "function" ||
                (o === t.memoizedProps && D === t.memoizedState) ||
                (e.flags |= 4),
              typeof c.getSnapshotBeforeUpdate != "function" ||
                (o === t.memoizedProps && D === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = n),
              (e.memoizedState = U)),
          (c.props = n),
          (c.state = U),
          (c.context = b),
          (n = B))
        : (typeof c.componentDidUpdate != "function" ||
            (o === t.memoizedProps && D === t.memoizedState) ||
            (e.flags |= 4),
          typeof c.getSnapshotBeforeUpdate != "function" ||
            (o === t.memoizedProps && D === t.memoizedState) ||
            (e.flags |= 1024),
          (n = !1));
    }
    return (
      (c = n),
      wu(t, e),
      (n = (e.flags & 128) !== 0),
      c || n
        ? ((c = e.stateNode),
          (l =
            n && typeof l.getDerivedStateFromError != "function"
              ? null
              : c.render()),
          (e.flags |= 1),
          t !== null && n
            ? ((e.child = Un(e, t.child, null, i)),
              (e.child = Un(e, null, l, i)))
            : ue(t, e, l, i),
          (e.memoizedState = c.state),
          (t = e.child))
        : (t = El(t, e, i)),
      t
    );
  }
  function od(t, e, l, n) {
    return (An(), (e.flags |= 256), ue(t, e, l, n), e.child);
  }
  var Ic = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function ts(t) {
    return { baseLanes: t, cachePool: th() };
  }
  function es(t, e, l) {
    return ((t = t !== null ? t.childLanes & ~l : 0), e && (t |= je), t);
  }
  function hd(t, e, l) {
    var n = e.pendingProps,
      i = !1,
      c = (e.flags & 128) !== 0,
      o;
    if (
      ((o = c) ||
        (o =
          t !== null && t.memoizedState === null ? !1 : (Zt.current & 2) !== 0),
      o && ((i = !0), (e.flags &= -129)),
      (o = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (_t) {
        if (
          (i ? kl(e) : Jl(),
          (t = Nt)
            ? ((t = S0(t, We)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: Gl !== null ? { id: rl, overflow: cl } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Zo(t)),
                (l.return = e),
                (e.child = l),
                (ae = e),
                (Nt = null)))
            : (t = null),
          t === null)
        )
          throw Xl(e);
        return (qs(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
      }
      var y = n.children;
      return (
        (n = n.fallback),
        i
          ? (Jl(),
            (i = e.mode),
            (y = Gu({ mode: "hidden", children: y }, i)),
            (n = zn(n, i, l, null)),
            (y.return = e),
            (n.return = e),
            (y.sibling = n),
            (e.child = y),
            (n = e.child),
            (n.memoizedState = ts(l)),
            (n.childLanes = es(t, o, l)),
            (e.memoizedState = Ic),
            _i(null, n))
          : (kl(e), ls(e, y))
      );
    }
    var b = t.memoizedState;
    if (b !== null && ((y = b.dehydrated), y !== null)) {
      if (c)
        e.flags & 256
          ? (kl(e), (e.flags &= -257), (e = ns(t, e, l)))
          : e.memoizedState !== null
            ? (Jl(), (e.child = t.child), (e.flags |= 128), (e = null))
            : (Jl(),
              (y = n.fallback),
              (i = e.mode),
              (n = Gu({ mode: "visible", children: n.children }, i)),
              (y = zn(y, i, l, null)),
              (y.flags |= 2),
              (n.return = e),
              (y.return = e),
              (n.sibling = y),
              (e.child = n),
              Un(e, t.child, null, l),
              (n = e.child),
              (n.memoizedState = ts(l)),
              (n.childLanes = es(t, o, l)),
              (e.memoizedState = Ic),
              (e = _i(null, n)));
      else if ((kl(e), qs(y))) {
        if (((o = y.nextSibling && y.nextSibling.dataset), o)) var M = o.dgst;
        ((o = M),
          (n = Error(u(419))),
          (n.stack = ""),
          (n.digest = o),
          ai({ value: n, source: null, stack: null }),
          (e = ns(t, e, l)));
      } else if (
        (Wt || sa(t, e, l, !1), (o = (l & t.childLanes) !== 0), Wt || o)
      ) {
        if (
          ((o = Rt),
          o !== null && ((n = $f(o, l)), n !== 0 && n !== b.retryLane))
        )
          throw ((b.retryLane = n), En(t, n), Se(o, t, n), $c);
        (Bs(y) || Fu(), (e = ns(t, e, l)));
      } else
        Bs(y)
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = b.treeContext),
            (Nt = Pe(y.nextSibling)),
            (ae = e),
            (_t = !0),
            (Ll = null),
            (We = !1),
            t !== null && Jo(e, t),
            (e = ls(e, n.children)),
            (e.flags |= 4096));
      return e;
    }
    return i
      ? (Jl(),
        (y = n.fallback),
        (i = e.mode),
        (b = t.child),
        (M = b.sibling),
        (n = yl(b, { mode: "hidden", children: n.children })),
        (n.subtreeFlags = b.subtreeFlags & 65011712),
        M !== null ? (y = yl(M, y)) : ((y = zn(y, i, l, null)), (y.flags |= 2)),
        (y.return = e),
        (n.return = e),
        (n.sibling = y),
        (e.child = n),
        _i(null, n),
        (n = e.child),
        (y = t.child.memoizedState),
        y === null
          ? (y = ts(l))
          : ((i = y.cachePool),
            i !== null
              ? ((b = Jt._currentValue),
                (i = i.parent !== b ? { parent: b, pool: b } : i))
              : (i = th()),
            (y = { baseLanes: y.baseLanes | l, cachePool: i })),
        (n.memoizedState = y),
        (n.childLanes = es(t, o, l)),
        (e.memoizedState = Ic),
        _i(t.child, n))
      : (kl(e),
        (l = t.child),
        (t = l.sibling),
        (l = yl(l, { mode: "visible", children: n.children })),
        (l.return = e),
        (l.sibling = null),
        t !== null &&
          ((o = e.deletions),
          o === null ? ((e.deletions = [t]), (e.flags |= 16)) : o.push(t)),
        (e.child = l),
        (e.memoizedState = null),
        l);
  }
  function ls(t, e) {
    return (
      (e = Gu({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function Gu(t, e) {
    return ((t = Re(22, t, null, e)), (t.lanes = 0), t);
  }
  function ns(t, e, l) {
    return (
      Un(e, t.child, null, l),
      (t = ls(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function dd(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    (n !== null && (n.lanes |= e), yc(t.return, e, l));
  }
  function as(t, e, l, n, i, c) {
    var o = t.memoizedState;
    o === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: n,
          tail: l,
          tailMode: i,
          treeForkCount: c,
        })
      : ((o.isBackwards = e),
        (o.rendering = null),
        (o.renderingStartTime = 0),
        (o.last = n),
        (o.tail = l),
        (o.tailMode = i),
        (o.treeForkCount = c));
  }
  function md(t, e, l) {
    var n = e.pendingProps,
      i = n.revealOrder,
      c = n.tail;
    n = n.children;
    var o = Zt.current,
      y = (o & 2) !== 0;
    if (
      (y ? ((o = (o & 1) | 2), (e.flags |= 128)) : (o &= 1),
      F(Zt, o),
      ue(t, e, n, l),
      (n = _t ? ni : 0),
      !y && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = e.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && dd(t, l, e);
        else if (t.tag === 19) dd(t, l, e);
        else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) break t;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    switch (i) {
      case "forwards":
        for (l = e.child, i = null; l !== null;)
          ((t = l.alternate),
            t !== null && Mu(t) === null && (i = l),
            (l = l.sibling));
        ((l = i),
          l === null
            ? ((i = e.child), (e.child = null))
            : ((i = l.sibling), (l.sibling = null)),
          as(e, !1, i, l, c, n));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, i = e.child, e.child = null; i !== null;) {
          if (((t = i.alternate), t !== null && Mu(t) === null)) {
            e.child = i;
            break;
          }
          ((t = i.sibling), (i.sibling = l), (l = i), (i = t));
        }
        as(e, !0, l, null, c, n);
        break;
      case "together":
        as(e, !1, null, null, void 0, n);
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function El(t, e, l) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      ($l |= e.lanes),
      (l & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((sa(t, e, l, !1), (l & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(u(153));
    if (e.child !== null) {
      for (
        t = e.child, l = yl(t, t.pendingProps), e.child = l, l.return = e;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (l = l.sibling = yl(t, t.pendingProps)),
          (l.return = e));
      l.sibling = null;
    }
    return e.child;
  }
  function is(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && Su(t)));
  }
  function Y1(t, e, l) {
    switch (e.tag) {
      case 3:
        (he(e, e.stateNode.containerInfo),
          Ql(e, Jt, t.memoizedState.cache),
          An());
        break;
      case 27:
      case 5:
        Xa(e);
        break;
      case 4:
        he(e, e.stateNode.containerInfo);
        break;
      case 10:
        Ql(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return ((e.flags |= 128), Cc(e), null);
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null)
          return n.dehydrated !== null
            ? (kl(e), (e.flags |= 128), null)
            : (l & e.child.childLanes) !== 0
              ? hd(t, e, l)
              : (kl(e), (t = El(t, e, l)), t !== null ? t.sibling : null);
        kl(e);
        break;
      case 19:
        var i = (t.flags & 128) !== 0;
        if (
          ((n = (l & e.childLanes) !== 0),
          n || (sa(t, e, l, !1), (n = (l & e.childLanes) !== 0)),
          i)
        ) {
          if (n) return md(t, e, l);
          e.flags |= 128;
        }
        if (
          ((i = e.memoizedState),
          i !== null &&
            ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
          F(Zt, Zt.current),
          n)
        )
          break;
        return null;
      case 22:
        return ((e.lanes = 0), ud(t, e, l, e.pendingProps));
      case 24:
        Ql(e, Jt, t.memoizedState.cache);
    }
    return El(t, e, l);
  }
  function gd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Wt = !0;
      else {
        if (!is(t, l) && (e.flags & 128) === 0) return ((Wt = !1), Y1(t, e, l));
        Wt = (t.flags & 131072) !== 0;
      }
    else ((Wt = !1), _t && (e.flags & 1048576) !== 0 && ko(e, ni, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (((t = Cn(e.elementType)), (e.type = t), typeof t == "function"))
            fc(t)
              ? ((n = Nn(t, n)), (e.tag = 1), (e = fd(null, e, t, n, l)))
              : ((e.tag = 0), (e = Pc(null, e, t, n, l)));
          else {
            if (t != null) {
              var i = t.$$typeof;
              if (i === Z) {
                ((e.tag = 11), (e = nd(null, e, t, n, l)));
                break t;
              } else if (i === N) {
                ((e.tag = 14), (e = ad(null, e, t, n, l)));
                break t;
              }
            }
            throw ((e = St(t) || t), Error(u(306, e, "")));
          }
        }
        return e;
      case 0:
        return Pc(t, e, e.type, e.pendingProps, l);
      case 1:
        return ((n = e.type), (i = Nn(n, e.pendingProps)), fd(t, e, n, i, l));
      case 3:
        t: {
          if ((he(e, e.stateNode.containerInfo), t === null))
            throw Error(u(387));
          n = e.pendingProps;
          var c = e.memoizedState;
          ((i = c.element), zc(t, e), oi(e, n, null, l));
          var o = e.memoizedState;
          if (
            ((n = o.cache),
            Ql(e, Jt, n),
            n !== c.cache && vc(e, [Jt], l, !0),
            fi(),
            (n = o.element),
            c.isDehydrated)
          )
            if (
              ((c = { element: n, isDehydrated: !1, cache: o.cache }),
              (e.updateQueue.baseState = c),
              (e.memoizedState = c),
              e.flags & 256)
            ) {
              e = od(t, e, n, l);
              break t;
            } else if (n !== i) {
              ((i = ke(Error(u(424)), e)), ai(i), (e = od(t, e, n, l)));
              break t;
            } else
              for (
                t = e.stateNode.containerInfo,
                  t.nodeType === 9
                    ? (t = t.body)
                    : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                  Nt = Pe(t.firstChild),
                  ae = e,
                  _t = !0,
                  Ll = null,
                  We = !0,
                  l = uh(e, null, n, l),
                  e.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 4096), (l = l.sibling));
          else {
            if ((An(), n === i)) {
              e = El(t, e, l);
              break t;
            }
            ue(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          wu(t, e),
          t === null
            ? (l = A0(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = l)
              : _t ||
                ((l = e.type),
                (t = e.pendingProps),
                (n = lr(st.current).createElement(l)),
                (n[ne] = e),
                (n[me] = t),
                re(n, l, t),
                te(n),
                (e.stateNode = n))
            : (e.memoizedState = A0(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          Xa(e),
          t === null &&
            _t &&
            ((n = e.stateNode = T0(e.type, e.pendingProps, st.current)),
            (ae = e),
            (We = !0),
            (i = Nt),
            ln(e.type) ? ((Ys = i), (Nt = Pe(n.firstChild))) : (Nt = i)),
          ue(t, e, e.pendingProps.children, l),
          wu(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            _t &&
            ((i = n = Nt) &&
              ((n = m_(n, e.type, e.pendingProps, We)),
              n !== null
                ? ((e.stateNode = n),
                  (ae = e),
                  (Nt = Pe(n.firstChild)),
                  (We = !1),
                  (i = !0))
                : (i = !1)),
            i || Xl(e)),
          Xa(e),
          (i = e.type),
          (c = e.pendingProps),
          (o = t !== null ? t.memoizedProps : null),
          (n = c.children),
          Hs(i, c) ? (n = null) : o !== null && Hs(i, o) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((i = Uc(t, e, D1, null, null, l)), (Ri._currentValue = i)),
          wu(t, e),
          ue(t, e, n, l),
          e.child
        );
      case 6:
        return (
          t === null &&
            _t &&
            ((t = l = Nt) &&
              ((l = g_(l, e.pendingProps, We)),
              l !== null
                ? ((e.stateNode = l), (ae = e), (Nt = null), (t = !0))
                : (t = !1)),
            t || Xl(e)),
          null
        );
      case 13:
        return hd(t, e, l);
      case 4:
        return (
          he(e, e.stateNode.containerInfo),
          (n = e.pendingProps),
          t === null ? (e.child = Un(e, null, n, l)) : ue(t, e, n, l),
          e.child
        );
      case 11:
        return nd(t, e, e.type, e.pendingProps, l);
      case 7:
        return (ue(t, e, e.pendingProps, l), e.child);
      case 8:
        return (ue(t, e, e.pendingProps.children, l), e.child);
      case 12:
        return (ue(t, e, e.pendingProps.children, l), e.child);
      case 10:
        return (
          (n = e.pendingProps),
          Ql(e, e.type, n.value),
          ue(t, e, n.children, l),
          e.child
        );
      case 9:
        return (
          (i = e.type._context),
          (n = e.pendingProps.children),
          Mn(e),
          (i = ie(i)),
          (n = n(i)),
          (e.flags |= 1),
          ue(t, e, n, l),
          e.child
        );
      case 14:
        return ad(t, e, e.type, e.pendingProps, l);
      case 15:
        return id(t, e, e.type, e.pendingProps, l);
      case 19:
        return md(t, e, l);
      case 31:
        return q1(t, e, l);
      case 22:
        return ud(t, e, l, e.pendingProps);
      case 24:
        return (
          Mn(e),
          (n = ie(Jt)),
          t === null
            ? ((i = xc()),
              i === null &&
                ((i = Rt),
                (c = Sc()),
                (i.pooledCache = c),
                c.refCount++,
                c !== null && (i.pooledCacheLanes |= l),
                (i = c)),
              (e.memoizedState = { parent: n, cache: i }),
              Ec(e),
              Ql(e, Jt, i))
            : ((t.lanes & l) !== 0 && (zc(t, e), oi(e, null, null, l), fi()),
              (i = t.memoizedState),
              (c = e.memoizedState),
              i.parent !== n
                ? ((i = { parent: n, cache: n }),
                  (e.memoizedState = i),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = i),
                  Ql(e, Jt, n))
                : ((n = c.cache),
                  Ql(e, Jt, n),
                  n !== i.cache && vc(e, [Jt], l, !0))),
          ue(t, e, e.pendingProps.children, l),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(u(156, e.tag));
  }
  function zl(t) {
    t.flags |= 4;
  }
  function us(t, e, l, n, i) {
    if (((e = (t.mode & 32) !== 0) && (e = !1), e)) {
      if (((t.flags |= 16777216), (i & 335544128) === i))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Xd()) t.flags |= 8192;
        else throw ((Rn = Eu), Tc);
    } else t.flags &= -16777217;
  }
  function _d(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !R0(e)))
      if (Xd()) t.flags |= 8192;
      else throw ((Rn = Eu), Tc);
  }
  function Lu(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? Jf() : 536870912), (t.lanes |= e), (ba |= e)));
  }
  function pi(t, e) {
    if (!_t)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var l = null; e !== null;)
            (e.alternate !== null && (l = e), (e = e.sibling));
          l === null ? (t.tail = null) : (l.sibling = null);
          break;
        case "collapsed":
          l = t.tail;
          for (var n = null; l !== null;)
            (l.alternate !== null && (n = l), (l = l.sibling));
          n === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (n.sibling = null);
      }
  }
  function jt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      l = 0,
      n = 0;
    if (e)
      for (var i = t.child; i !== null;)
        ((l |= i.lanes | i.childLanes),
          (n |= i.subtreeFlags & 65011712),
          (n |= i.flags & 65011712),
          (i.return = t),
          (i = i.sibling));
    else
      for (i = t.child; i !== null;)
        ((l |= i.lanes | i.childLanes),
          (n |= i.subtreeFlags),
          (n |= i.flags),
          (i.return = t),
          (i = i.sibling));
    return ((t.subtreeFlags |= n), (t.childLanes = l), e);
  }
  function w1(t, e, l) {
    var n = e.pendingProps;
    switch ((mc(e), e.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (jt(e), null);
      case 1:
        return (jt(e), null);
      case 3:
        return (
          (l = e.stateNode),
          (n = null),
          t !== null && (n = t.memoizedState.cache),
          e.memoizedState.cache !== n && (e.flags |= 2048),
          bl(Jt),
          Vt(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (t === null || t.child === null) &&
            (ca(e)
              ? zl(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), _c())),
          jt(e),
          null
        );
      case 26:
        var i = e.type,
          c = e.memoizedState;
        return (
          t === null
            ? (zl(e),
              c !== null ? (jt(e), _d(e, c)) : (jt(e), us(e, i, null, n, l)))
            : c
              ? c !== t.memoizedState
                ? (zl(e), jt(e), _d(e, c))
                : (jt(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== n && zl(e),
                jt(e),
                us(e, i, t, n, l)),
          null
        );
      case 27:
        if (
          (Pi(e),
          (l = st.current),
          (i = e.type),
          t !== null && e.stateNode != null)
        )
          t.memoizedProps !== n && zl(e);
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(u(166));
            return (jt(e), null);
          }
          ((t = W.current),
            ca(e) ? Fo(e) : ((t = T0(i, n, l)), (e.stateNode = t), zl(e)));
        }
        return (jt(e), null);
      case 5:
        if ((Pi(e), (i = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== n && zl(e);
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(u(166));
            return (jt(e), null);
          }
          if (((c = W.current), ca(e))) Fo(e);
          else {
            var o = lr(st.current);
            switch (c) {
              case 1:
                c = o.createElementNS("http://www.w3.org/2000/svg", i);
                break;
              case 2:
                c = o.createElementNS("http://www.w3.org/1998/Math/MathML", i);
                break;
              default:
                switch (i) {
                  case "svg":
                    c = o.createElementNS("http://www.w3.org/2000/svg", i);
                    break;
                  case "math":
                    c = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i,
                    );
                    break;
                  case "script":
                    ((c = o.createElement("div")),
                      (c.innerHTML = "<script><\/script>"),
                      (c = c.removeChild(c.firstChild)));
                    break;
                  case "select":
                    ((c =
                      typeof n.is == "string"
                        ? o.createElement("select", { is: n.is })
                        : o.createElement("select")),
                      n.multiple
                        ? (c.multiple = !0)
                        : n.size && (c.size = n.size));
                    break;
                  default:
                    c =
                      typeof n.is == "string"
                        ? o.createElement(i, { is: n.is })
                        : o.createElement(i);
                }
            }
            ((c[ne] = e), (c[me] = n));
            t: for (o = e.child; o !== null;) {
              if (o.tag === 5 || o.tag === 6) c.appendChild(o.stateNode);
              else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                ((o.child.return = o), (o = o.child));
                continue;
              }
              if (o === e) break t;
              for (; o.sibling === null;) {
                if (o.return === null || o.return === e) break t;
                o = o.return;
              }
              ((o.sibling.return = o.return), (o = o.sibling));
            }
            e.stateNode = c;
            t: switch ((re(c, i, n), i)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break t;
              case "img":
                n = !0;
                break t;
              default:
                n = !1;
            }
            n && zl(e);
          }
        }
        return (
          jt(e),
          us(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, l),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== n && zl(e);
        else {
          if (typeof n != "string" && e.stateNode === null) throw Error(u(166));
          if (((t = st.current), ca(e))) {
            if (
              ((t = e.stateNode),
              (l = e.memoizedProps),
              (n = null),
              (i = ae),
              i !== null)
            )
              switch (i.tag) {
                case 27:
                case 5:
                  n = i.memoizedProps;
              }
            ((t[ne] = e),
              (t = !!(
                t.nodeValue === l ||
                (n !== null && n.suppressHydrationWarning === !0) ||
                h0(t.nodeValue, l)
              )),
              t || Xl(e, !0));
          } else
            ((t = lr(t).createTextNode(n)), (t[ne] = e), (e.stateNode = t));
        }
        return (jt(e), null);
      case 31:
        if (((l = e.memoizedState), t === null || t.memoizedState !== null)) {
          if (((n = ca(e)), l !== null)) {
            if (t === null) {
              if (!n) throw Error(u(318));
              if (
                ((t = e.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(u(557));
              t[ne] = e;
            } else
              (An(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (jt(e), (t = !1));
          } else
            ((l = _c()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = l),
              (t = !0));
          if (!t) return e.flags & 256 ? (He(e), e) : (He(e), null);
          if ((e.flags & 128) !== 0) throw Error(u(558));
        }
        return (jt(e), null);
      case 13:
        if (
          ((n = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((i = ca(e)), n !== null && n.dehydrated !== null)) {
            if (t === null) {
              if (!i) throw Error(u(318));
              if (
                ((i = e.memoizedState),
                (i = i !== null ? i.dehydrated : null),
                !i)
              )
                throw Error(u(317));
              i[ne] = e;
            } else
              (An(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (jt(e), (i = !1));
          } else
            ((i = _c()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = i),
              (i = !0));
          if (!i) return e.flags & 256 ? (He(e), e) : (He(e), null);
        }
        return (
          He(e),
          (e.flags & 128) !== 0
            ? ((e.lanes = l), e)
            : ((l = n !== null),
              (t = t !== null && t.memoizedState !== null),
              l &&
                ((n = e.child),
                (i = null),
                n.alternate !== null &&
                  n.alternate.memoizedState !== null &&
                  n.alternate.memoizedState.cachePool !== null &&
                  (i = n.alternate.memoizedState.cachePool.pool),
                (c = null),
                n.memoizedState !== null &&
                  n.memoizedState.cachePool !== null &&
                  (c = n.memoizedState.cachePool.pool),
                c !== i && (n.flags |= 2048)),
              l !== t && l && (e.child.flags |= 8192),
              Lu(e, e.updateQueue),
              jt(e),
              null)
        );
      case 4:
        return (Vt(), t === null && Ms(e.stateNode.containerInfo), jt(e), null);
      case 10:
        return (bl(e.type), jt(e), null);
      case 19:
        if ((q(Zt), (n = e.memoizedState), n === null)) return (jt(e), null);
        if (((i = (e.flags & 128) !== 0), (c = n.rendering), c === null))
          if (i) pi(n, !1);
          else {
            if (Xt !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null;) {
                if (((c = Mu(t)), c !== null)) {
                  for (
                    e.flags |= 128,
                      pi(n, !1),
                      t = c.updateQueue,
                      e.updateQueue = t,
                      Lu(e, t),
                      e.subtreeFlags = 0,
                      t = l,
                      l = e.child;
                    l !== null;
                  )
                    (Vo(l, t), (l = l.sibling));
                  return (
                    F(Zt, (Zt.current & 1) | 2),
                    _t && vl(e, n.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            n.tail !== null &&
              Oe() > Ku &&
              ((e.flags |= 128), (i = !0), pi(n, !1), (e.lanes = 4194304));
          }
        else {
          if (!i)
            if (((t = Mu(c)), t !== null)) {
              if (
                ((e.flags |= 128),
                (i = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                Lu(e, t),
                pi(n, !0),
                n.tail === null &&
                  n.tailMode === "hidden" &&
                  !c.alternate &&
                  !_t)
              )
                return (jt(e), null);
            } else
              2 * Oe() - n.renderingStartTime > Ku &&
                l !== 536870912 &&
                ((e.flags |= 128), (i = !0), pi(n, !1), (e.lanes = 4194304));
          n.isBackwards
            ? ((c.sibling = e.child), (e.child = c))
            : ((t = n.last),
              t !== null ? (t.sibling = c) : (e.child = c),
              (n.last = c));
        }
        return n.tail !== null
          ? ((t = n.tail),
            (n.rendering = t),
            (n.tail = t.sibling),
            (n.renderingStartTime = Oe()),
            (t.sibling = null),
            (l = Zt.current),
            F(Zt, i ? (l & 1) | 2 : l & 1),
            _t && vl(e, n.treeForkCount),
            t)
          : (jt(e), null);
      case 22:
      case 23:
        return (
          He(e),
          Dc(),
          (n = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== n && (e.flags |= 8192)
            : n && (e.flags |= 8192),
          n
            ? (l & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (jt(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : jt(e),
          (l = e.updateQueue),
          l !== null && Lu(e, l.retryQueue),
          (l = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (l = t.memoizedState.cachePool.pool),
          (n = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (n = e.memoizedState.cachePool.pool),
          n !== l && (e.flags |= 2048),
          t !== null && q(Dn),
          null
        );
      case 24:
        return (
          (l = null),
          t !== null && (l = t.memoizedState.cache),
          e.memoizedState.cache !== l && (e.flags |= 2048),
          bl(Jt),
          jt(e),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(u(156, e.tag));
  }
  function G1(t, e) {
    switch ((mc(e), e.tag)) {
      case 1:
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          bl(Jt),
          Vt(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (Pi(e), null);
      case 31:
        if (e.memoizedState !== null) {
          if ((He(e), e.alternate === null)) throw Error(u(340));
          An();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 13:
        if (
          (He(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(u(340));
          An();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return (q(Zt), null);
      case 4:
        return (Vt(), null);
      case 10:
        return (bl(e.type), null);
      case 22:
      case 23:
        return (
          He(e),
          Dc(),
          t !== null && q(Dn),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return (bl(Jt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function pd(t, e) {
    switch ((mc(e), e.tag)) {
      case 3:
        (bl(Jt), Vt());
        break;
      case 26:
      case 27:
      case 5:
        Pi(e);
        break;
      case 4:
        Vt();
        break;
      case 31:
        e.memoizedState !== null && He(e);
        break;
      case 13:
        He(e);
        break;
      case 19:
        q(Zt);
        break;
      case 10:
        bl(e.type);
        break;
      case 22:
      case 23:
        (He(e), Dc(), t !== null && q(Dn));
        break;
      case 24:
        bl(Jt);
    }
  }
  function yi(t, e) {
    try {
      var l = e.updateQueue,
        n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        l = i;
        do {
          if ((l.tag & t) === t) {
            n = void 0;
            var c = l.create,
              o = l.inst;
            ((n = c()), (o.destroy = n));
          }
          l = l.next;
        } while (l !== i);
      }
    } catch (y) {
      Ot(e, e.return, y);
    }
  }
  function Fl(t, e, l) {
    try {
      var n = e.updateQueue,
        i = n !== null ? n.lastEffect : null;
      if (i !== null) {
        var c = i.next;
        n = c;
        do {
          if ((n.tag & t) === t) {
            var o = n.inst,
              y = o.destroy;
            if (y !== void 0) {
              ((o.destroy = void 0), (i = e));
              var b = l,
                M = y;
              try {
                M();
              } catch (B) {
                Ot(i, b, B);
              }
            }
          }
          n = n.next;
        } while (n !== c);
      }
    } catch (B) {
      Ot(e, e.return, B);
    }
  }
  function yd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        ch(e, l);
      } catch (n) {
        Ot(t, t.return, n);
      }
    }
  }
  function vd(t, e, l) {
    ((l.props = Nn(t.type, t.memoizedProps)), (l.state = t.memoizedState));
    try {
      l.componentWillUnmount();
    } catch (n) {
      Ot(t, e, n);
    }
  }
  function vi(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var n = t.stateNode;
            break;
          case 30:
            n = t.stateNode;
            break;
          default:
            n = t.stateNode;
        }
        typeof l == "function" ? (t.refCleanup = l(n)) : (l.current = n);
      }
    } catch (i) {
      Ot(t, e, i);
    }
  }
  function sl(t, e) {
    var l = t.ref,
      n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (i) {
          Ot(t, e, i);
        } finally {
          ((t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null));
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (i) {
          Ot(t, e, i);
        }
      else l.current = null;
  }
  function Sd(t) {
    var e = t.type,
      l = t.memoizedProps,
      n = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && n.focus();
          break t;
        case "img":
          l.src ? (n.src = l.src) : l.srcSet && (n.srcset = l.srcSet);
      }
    } catch (i) {
      Ot(t, t.return, i);
    }
  }
  function rs(t, e, l) {
    try {
      var n = t.stateNode;
      (c_(n, t.type, l, e), (n[me] = e));
    } catch (i) {
      Ot(t, t.return, i);
    }
  }
  function bd(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && ln(t.type)) ||
      t.tag === 4
    );
  }
  function cs(t) {
    t: for (;;) {
      for (; t.sibling === null;) {
        if (t.return === null || bd(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (
          (t.tag === 27 && ln(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function ss(t, e, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      ((t = t.stateNode),
        e
          ? (l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l
            ).insertBefore(t, e)
          : ((e =
              l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                  ? l.ownerDocument.body
                  : l),
            e.appendChild(t),
            (l = l._reactRootContainer),
            l != null || e.onclick !== null || (e.onclick = _l)));
    else if (
      n !== 4 &&
      (n === 27 && ln(t.type) && ((l = t.stateNode), (e = null)),
      (t = t.child),
      t !== null)
    )
      for (ss(t, e, l), t = t.sibling; t !== null;)
        (ss(t, e, l), (t = t.sibling));
  }
  function Xu(t, e, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      ((t = t.stateNode), e ? l.insertBefore(t, e) : l.appendChild(t));
    else if (
      n !== 4 &&
      (n === 27 && ln(t.type) && (l = t.stateNode), (t = t.child), t !== null)
    )
      for (Xu(t, e, l), t = t.sibling; t !== null;)
        (Xu(t, e, l), (t = t.sibling));
  }
  function xd(t) {
    var e = t.stateNode,
      l = t.memoizedProps;
    try {
      for (var n = t.type, i = e.attributes; i.length;)
        e.removeAttributeNode(i[0]);
      (re(e, n, l), (e[ne] = t), (e[me] = l));
    } catch (c) {
      Ot(t, t.return, c);
    }
  }
  var Al = !1,
    $t = !1,
    fs = !1,
    Td = typeof WeakSet == "function" ? WeakSet : Set,
    ee = null;
  function L1(t, e) {
    if (((t = t.containerInfo), (Rs = sr), (t = jo(t)), nc(t))) {
      if ("selectionStart" in t)
        var l = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          l = ((l = t.ownerDocument) && l.defaultView) || window;
          var n = l.getSelection && l.getSelection();
          if (n && n.rangeCount !== 0) {
            l = n.anchorNode;
            var i = n.anchorOffset,
              c = n.focusNode;
            n = n.focusOffset;
            try {
              (l.nodeType, c.nodeType);
            } catch {
              l = null;
              break t;
            }
            var o = 0,
              y = -1,
              b = -1,
              M = 0,
              B = 0,
              G = t,
              D = null;
            e: for (;;) {
              for (
                var U;
                G !== l || (i !== 0 && G.nodeType !== 3) || (y = o + i),
                  G !== c || (n !== 0 && G.nodeType !== 3) || (b = o + n),
                  G.nodeType === 3 && (o += G.nodeValue.length),
                  (U = G.firstChild) !== null;
              )
                ((D = G), (G = U));
              for (;;) {
                if (G === t) break e;
                if (
                  (D === l && ++M === i && (y = o),
                  D === c && ++B === n && (b = o),
                  (U = G.nextSibling) !== null)
                )
                  break;
                ((G = D), (D = G.parentNode));
              }
              G = U;
            }
            l = y === -1 || b === -1 ? null : { start: y, end: b };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (
      Us = { focusedElem: t, selectionRange: l }, sr = !1, ee = e;
      ee !== null;
    )
      if (
        ((e = ee), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null)
      )
        ((t.return = e), (ee = t));
      else
        for (; ee !== null;) {
          switch (((e = ee), (c = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              if (
                (t & 4) !== 0 &&
                ((t = e.updateQueue),
                (t = t !== null ? t.events : null),
                t !== null)
              )
                for (l = 0; l < t.length; l++)
                  ((i = t[l]), (i.ref.impl = i.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && c !== null) {
                ((t = void 0),
                  (l = e),
                  (i = c.memoizedProps),
                  (c = c.memoizedState),
                  (n = l.stateNode));
                try {
                  var $ = Nn(l.type, i);
                  ((t = n.getSnapshotBeforeUpdate($, c)),
                    (n.__reactInternalSnapshotBeforeUpdate = t));
                } catch (nt) {
                  Ot(l, l.return, nt);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = e.stateNode.containerInfo), (l = t.nodeType), l === 9)
                )
                  js(t);
                else if (l === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      js(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(u(163));
          }
          if (((t = e.sibling), t !== null)) {
            ((t.return = e.return), (ee = t));
            break;
          }
          ee = e.return;
        }
  }
  function Ed(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (Ml(t, l), n & 4 && yi(5, l));
        break;
      case 1:
        if ((Ml(t, l), n & 4))
          if (((t = l.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (o) {
              Ot(l, l.return, o);
            }
          else {
            var i = Nn(l.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(i, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (o) {
              Ot(l, l.return, o);
            }
          }
        (n & 64 && yd(l), n & 512 && vi(l, l.return));
        break;
      case 3:
        if ((Ml(t, l), n & 64 && ((t = l.updateQueue), t !== null))) {
          if (((e = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            ch(t, e);
          } catch (o) {
            Ot(l, l.return, o);
          }
        }
        break;
      case 27:
        e === null && n & 4 && xd(l);
      case 26:
      case 5:
        (Ml(t, l), e === null && n & 4 && Sd(l), n & 512 && vi(l, l.return));
        break;
      case 12:
        Ml(t, l);
        break;
      case 31:
        (Ml(t, l), n & 4 && Od(t, l));
        break;
      case 13:
        (Ml(t, l),
          n & 4 && Md(t, l),
          n & 64 &&
            ((t = l.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((l = W1.bind(null, l)), __(t, l)))));
        break;
      case 22:
        if (((n = l.memoizedState !== null || Al), !n)) {
          ((e = (e !== null && e.memoizedState !== null) || $t), (i = Al));
          var c = $t;
          ((Al = n),
            ($t = e) && !c ? Dl(t, l, (l.subtreeFlags & 8772) !== 0) : Ml(t, l),
            (Al = i),
            ($t = c));
        }
        break;
      case 30:
        break;
      default:
        Ml(t, l);
    }
  }
  function zd(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), zd(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && Gr(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var Bt = null,
    _e = !1;
  function Ol(t, e, l) {
    for (l = l.child; l !== null;) (Ad(t, e, l), (l = l.sibling));
  }
  function Ad(t, e, l) {
    if (Me && typeof Me.onCommitFiberUnmount == "function")
      try {
        Me.onCommitFiberUnmount(Qa, l);
      } catch {}
    switch (l.tag) {
      case 26:
        ($t || sl(l, e),
          Ol(t, e, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode && ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        $t || sl(l, e);
        var n = Bt,
          i = _e;
        (ln(l.type) && ((Bt = l.stateNode), (_e = !1)),
          Ol(t, e, l),
          Mi(l.stateNode),
          (Bt = n),
          (_e = i));
        break;
      case 5:
        $t || sl(l, e);
      case 6:
        if (
          ((n = Bt),
          (i = _e),
          (Bt = null),
          Ol(t, e, l),
          (Bt = n),
          (_e = i),
          Bt !== null)
        )
          if (_e)
            try {
              (Bt.nodeType === 9
                ? Bt.body
                : Bt.nodeName === "HTML"
                  ? Bt.ownerDocument.body
                  : Bt
              ).removeChild(l.stateNode);
            } catch (c) {
              Ot(l, e, c);
            }
          else
            try {
              Bt.removeChild(l.stateNode);
            } catch (c) {
              Ot(l, e, c);
            }
        break;
      case 18:
        Bt !== null &&
          (_e
            ? ((t = Bt),
              y0(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                l.stateNode,
              ),
              Da(t))
            : y0(Bt, l.stateNode));
        break;
      case 4:
        ((n = Bt),
          (i = _e),
          (Bt = l.stateNode.containerInfo),
          (_e = !0),
          Ol(t, e, l),
          (Bt = n),
          (_e = i));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (Fl(2, l, e), $t || Fl(4, l, e), Ol(t, e, l));
        break;
      case 1:
        ($t ||
          (sl(l, e),
          (n = l.stateNode),
          typeof n.componentWillUnmount == "function" && vd(l, e, n)),
          Ol(t, e, l));
        break;
      case 21:
        Ol(t, e, l);
        break;
      case 22:
        (($t = (n = $t) || l.memoizedState !== null), Ol(t, e, l), ($t = n));
        break;
      default:
        Ol(t, e, l);
    }
  }
  function Od(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        Da(t);
      } catch (l) {
        Ot(e, e.return, l);
      }
    }
  }
  function Md(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        Da(t);
      } catch (l) {
        Ot(e, e.return, l);
      }
  }
  function X1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return (e === null && (e = t.stateNode = new Td()), e);
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new Td()),
          e
        );
      default:
        throw Error(u(435, t.tag));
    }
  }
  function Qu(t, e) {
    var l = X1(t);
    e.forEach(function (n) {
      if (!l.has(n)) {
        l.add(n);
        var i = $1.bind(null, t, n);
        n.then(i, i);
      }
    });
  }
  function pe(t, e) {
    var l = e.deletions;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var i = l[n],
          c = t,
          o = e,
          y = o;
        t: for (; y !== null;) {
          switch (y.tag) {
            case 27:
              if (ln(y.type)) {
                ((Bt = y.stateNode), (_e = !1));
                break t;
              }
              break;
            case 5:
              ((Bt = y.stateNode), (_e = !1));
              break t;
            case 3:
            case 4:
              ((Bt = y.stateNode.containerInfo), (_e = !0));
              break t;
          }
          y = y.return;
        }
        if (Bt === null) throw Error(u(160));
        (Ad(c, o, i),
          (Bt = null),
          (_e = !1),
          (c = i.alternate),
          c !== null && (c.return = null),
          (i.return = null));
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null;) (Dd(e, t), (e = e.sibling));
  }
  var il = null;
  function Dd(t, e) {
    var l = t.alternate,
      n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (pe(e, t),
          ye(t),
          n & 4 && (Fl(3, t, t.return), yi(3, t), Fl(5, t, t.return)));
        break;
      case 1:
        (pe(e, t),
          ye(t),
          n & 512 && ($t || l === null || sl(l, l.return)),
          n & 64 &&
            Al &&
            ((t = t.updateQueue),
            t !== null &&
              ((n = t.callbacks),
              n !== null &&
                ((l = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = l === null ? n : l.concat(n))))));
        break;
      case 26:
        var i = il;
        if (
          (pe(e, t),
          ye(t),
          n & 512 && ($t || l === null || sl(l, l.return)),
          n & 4)
        ) {
          var c = l !== null ? l.memoizedState : null;
          if (((n = t.memoizedState), l === null))
            if (n === null)
              if (t.stateNode === null) {
                t: {
                  ((n = t.type),
                    (l = t.memoizedProps),
                    (i = i.ownerDocument || i));
                  e: switch (n) {
                    case "title":
                      ((c = i.getElementsByTagName("title")[0]),
                        (!c ||
                          c[Ka] ||
                          c[ne] ||
                          c.namespaceURI === "http://www.w3.org/2000/svg" ||
                          c.hasAttribute("itemprop")) &&
                          ((c = i.createElement(n)),
                          i.head.insertBefore(
                            c,
                            i.querySelector("head > title"),
                          )),
                        re(c, n, l),
                        (c[ne] = t),
                        te(c),
                        (n = c));
                      break t;
                    case "link":
                      var o = D0("link", "href", i).get(n + (l.href || ""));
                      if (o) {
                        for (var y = 0; y < o.length; y++)
                          if (
                            ((c = o[y]),
                            c.getAttribute("href") ===
                              (l.href == null || l.href === ""
                                ? null
                                : l.href) &&
                              c.getAttribute("rel") ===
                                (l.rel == null ? null : l.rel) &&
                              c.getAttribute("title") ===
                                (l.title == null ? null : l.title) &&
                              c.getAttribute("crossorigin") ===
                                (l.crossOrigin == null ? null : l.crossOrigin))
                          ) {
                            o.splice(y, 1);
                            break e;
                          }
                      }
                      ((c = i.createElement(n)),
                        re(c, n, l),
                        i.head.appendChild(c));
                      break;
                    case "meta":
                      if (
                        (o = D0("meta", "content", i).get(
                          n + (l.content || ""),
                        ))
                      ) {
                        for (y = 0; y < o.length; y++)
                          if (
                            ((c = o[y]),
                            c.getAttribute("content") ===
                              (l.content == null ? null : "" + l.content) &&
                              c.getAttribute("name") ===
                                (l.name == null ? null : l.name) &&
                              c.getAttribute("property") ===
                                (l.property == null ? null : l.property) &&
                              c.getAttribute("http-equiv") ===
                                (l.httpEquiv == null ? null : l.httpEquiv) &&
                              c.getAttribute("charset") ===
                                (l.charSet == null ? null : l.charSet))
                          ) {
                            o.splice(y, 1);
                            break e;
                          }
                      }
                      ((c = i.createElement(n)),
                        re(c, n, l),
                        i.head.appendChild(c));
                      break;
                    default:
                      throw Error(u(468, n));
                  }
                  ((c[ne] = t), te(c), (n = c));
                }
                t.stateNode = n;
              } else C0(i, t.type, t.stateNode);
            else t.stateNode = M0(i, n, t.memoizedProps);
          else
            c !== n
              ? (c === null
                  ? l.stateNode !== null &&
                    ((l = l.stateNode), l.parentNode.removeChild(l))
                  : c.count--,
                n === null
                  ? C0(i, t.type, t.stateNode)
                  : M0(i, n, t.memoizedProps))
              : n === null &&
                t.stateNode !== null &&
                rs(t, t.memoizedProps, l.memoizedProps);
        }
        break;
      case 27:
        (pe(e, t),
          ye(t),
          n & 512 && ($t || l === null || sl(l, l.return)),
          l !== null && n & 4 && rs(t, t.memoizedProps, l.memoizedProps));
        break;
      case 5:
        if (
          (pe(e, t),
          ye(t),
          n & 512 && ($t || l === null || sl(l, l.return)),
          t.flags & 32)
        ) {
          i = t.stateNode;
          try {
            Pn(i, "");
          } catch ($) {
            Ot(t, t.return, $);
          }
        }
        (n & 4 &&
          t.stateNode != null &&
          ((i = t.memoizedProps), rs(t, i, l !== null ? l.memoizedProps : i)),
          n & 1024 && (fs = !0));
        break;
      case 6:
        if ((pe(e, t), ye(t), n & 4)) {
          if (t.stateNode === null) throw Error(u(162));
          ((n = t.memoizedProps), (l = t.stateNode));
          try {
            l.nodeValue = n;
          } catch ($) {
            Ot(t, t.return, $);
          }
        }
        break;
      case 3:
        if (
          ((ir = null),
          (i = il),
          (il = nr(e.containerInfo)),
          pe(e, t),
          (il = i),
          ye(t),
          n & 4 && l !== null && l.memoizedState.isDehydrated)
        )
          try {
            Da(e.containerInfo);
          } catch ($) {
            Ot(t, t.return, $);
          }
        fs && ((fs = !1), Cd(t));
        break;
      case 4:
        ((n = il),
          (il = nr(t.stateNode.containerInfo)),
          pe(e, t),
          ye(t),
          (il = n));
        break;
      case 12:
        (pe(e, t), ye(t));
        break;
      case 31:
        (pe(e, t),
          ye(t),
          n & 4 &&
            ((n = t.updateQueue),
            n !== null && ((t.updateQueue = null), Qu(t, n))));
        break;
      case 13:
        (pe(e, t),
          ye(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (l !== null && l.memoizedState !== null) &&
            (Zu = Oe()),
          n & 4 &&
            ((n = t.updateQueue),
            n !== null && ((t.updateQueue = null), Qu(t, n))));
        break;
      case 22:
        i = t.memoizedState !== null;
        var b = l !== null && l.memoizedState !== null,
          M = Al,
          B = $t;
        if (
          ((Al = M || i),
          ($t = B || b),
          pe(e, t),
          ($t = B),
          (Al = M),
          ye(t),
          n & 8192)
        )
          t: for (
            e = t.stateNode,
              e._visibility = i ? e._visibility & -2 : e._visibility | 1,
              i && (l === null || b || Al || $t || jn(t)),
              l = null,
              e = t;
            ;
          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (l === null) {
                b = l = e;
                try {
                  if (((c = b.stateNode), i))
                    ((o = c.style),
                      typeof o.setProperty == "function"
                        ? o.setProperty("display", "none", "important")
                        : (o.display = "none"));
                  else {
                    y = b.stateNode;
                    var G = b.memoizedProps.style,
                      D =
                        G != null && G.hasOwnProperty("display")
                          ? G.display
                          : null;
                    y.style.display =
                      D == null || typeof D == "boolean" ? "" : ("" + D).trim();
                  }
                } catch ($) {
                  Ot(b, b.return, $);
                }
              }
            } else if (e.tag === 6) {
              if (l === null) {
                b = e;
                try {
                  b.stateNode.nodeValue = i ? "" : b.memoizedProps;
                } catch ($) {
                  Ot(b, b.return, $);
                }
              }
            } else if (e.tag === 18) {
              if (l === null) {
                b = e;
                try {
                  var U = b.stateNode;
                  i ? v0(U, !0) : v0(b.stateNode, !1);
                } catch ($) {
                  Ot(b, b.return, $);
                }
              }
            } else if (
              ((e.tag !== 22 && e.tag !== 23) ||
                e.memoizedState === null ||
                e === t) &&
              e.child !== null
            ) {
              ((e.child.return = e), (e = e.child));
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null;) {
              if (e.return === null || e.return === t) break t;
              (l === e && (l = null), (e = e.return));
            }
            (l === e && (l = null),
              (e.sibling.return = e.return),
              (e = e.sibling));
          }
        n & 4 &&
          ((n = t.updateQueue),
          n !== null &&
            ((l = n.retryQueue),
            l !== null && ((n.retryQueue = null), Qu(t, l))));
        break;
      case 19:
        (pe(e, t),
          ye(t),
          n & 4 &&
            ((n = t.updateQueue),
            n !== null && ((t.updateQueue = null), Qu(t, n))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (pe(e, t), ye(t));
    }
  }
  function ye(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, n = t.return; n !== null;) {
          if (bd(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        if (l == null) throw Error(u(160));
        switch (l.tag) {
          case 27:
            var i = l.stateNode,
              c = cs(t);
            Xu(t, c, i);
            break;
          case 5:
            var o = l.stateNode;
            l.flags & 32 && (Pn(o, ""), (l.flags &= -33));
            var y = cs(t);
            Xu(t, y, o);
            break;
          case 3:
          case 4:
            var b = l.stateNode.containerInfo,
              M = cs(t);
            ss(t, M, b);
            break;
          default:
            throw Error(u(161));
        }
      } catch (B) {
        Ot(t, t.return, B);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Cd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var e = t;
        (Cd(e),
          e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
          (t = t.sibling));
      }
  }
  function Ml(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null;) (Ed(t, e.alternate, e), (e = e.sibling));
  }
  function jn(t) {
    for (t = t.child; t !== null;) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Fl(4, e, e.return), jn(e));
          break;
        case 1:
          sl(e, e.return);
          var l = e.stateNode;
          (typeof l.componentWillUnmount == "function" && vd(e, e.return, l),
            jn(e));
          break;
        case 27:
          Mi(e.stateNode);
        case 26:
        case 5:
          (sl(e, e.return), jn(e));
          break;
        case 22:
          e.memoizedState === null && jn(e);
          break;
        case 30:
          jn(e);
          break;
        default:
          jn(e);
      }
      t = t.sibling;
    }
  }
  function Dl(t, e, l) {
    for (l = l && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null;) {
      var n = e.alternate,
        i = t,
        c = e,
        o = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          (Dl(i, c, l), yi(4, c));
          break;
        case 1:
          if (
            (Dl(i, c, l),
            (n = c),
            (i = n.stateNode),
            typeof i.componentDidMount == "function")
          )
            try {
              i.componentDidMount();
            } catch (M) {
              Ot(n, n.return, M);
            }
          if (((n = c), (i = n.updateQueue), i !== null)) {
            var y = n.stateNode;
            try {
              var b = i.shared.hiddenCallbacks;
              if (b !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < b.length; i++)
                  rh(b[i], y);
            } catch (M) {
              Ot(n, n.return, M);
            }
          }
          (l && o & 64 && yd(c), vi(c, c.return));
          break;
        case 27:
          xd(c);
        case 26:
        case 5:
          (Dl(i, c, l), l && n === null && o & 4 && Sd(c), vi(c, c.return));
          break;
        case 12:
          Dl(i, c, l);
          break;
        case 31:
          (Dl(i, c, l), l && o & 4 && Od(i, c));
          break;
        case 13:
          (Dl(i, c, l), l && o & 4 && Md(i, c));
          break;
        case 22:
          (c.memoizedState === null && Dl(i, c, l), vi(c, c.return));
          break;
        case 30:
          break;
        default:
          Dl(i, c, l);
      }
      e = e.sibling;
    }
  }
  function os(t, e) {
    var l = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (l = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== l && (t != null && t.refCount++, l != null && ii(l)));
  }
  function hs(t, e) {
    ((t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && ii(t)));
  }
  function ul(t, e, l, n) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) (Rd(t, e, l, n), (e = e.sibling));
  }
  function Rd(t, e, l, n) {
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (ul(t, e, l, n), i & 2048 && yi(9, e));
        break;
      case 1:
        ul(t, e, l, n);
        break;
      case 3:
        (ul(t, e, l, n),
          i & 2048 &&
            ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && ii(t))));
        break;
      case 12:
        if (i & 2048) {
          (ul(t, e, l, n), (t = e.stateNode));
          try {
            var c = e.memoizedProps,
              o = c.id,
              y = c.onPostCommit;
            typeof y == "function" &&
              y(
                o,
                e.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0,
              );
          } catch (b) {
            Ot(e, e.return, b);
          }
        } else ul(t, e, l, n);
        break;
      case 31:
        ul(t, e, l, n);
        break;
      case 13:
        ul(t, e, l, n);
        break;
      case 23:
        break;
      case 22:
        ((c = e.stateNode),
          (o = e.alternate),
          e.memoizedState !== null
            ? c._visibility & 2
              ? ul(t, e, l, n)
              : Si(t, e)
            : c._visibility & 2
              ? ul(t, e, l, n)
              : ((c._visibility |= 2),
                ya(t, e, l, n, (e.subtreeFlags & 10256) !== 0 || !1)),
          i & 2048 && os(o, e));
        break;
      case 24:
        (ul(t, e, l, n), i & 2048 && hs(e.alternate, e));
        break;
      default:
        ul(t, e, l, n);
    }
  }
  function ya(t, e, l, n, i) {
    for (
      i = i && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;
    ) {
      var c = t,
        o = e,
        y = l,
        b = n,
        M = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          (ya(c, o, y, b, i), yi(8, o));
          break;
        case 23:
          break;
        case 22:
          var B = o.stateNode;
          (o.memoizedState !== null
            ? B._visibility & 2
              ? ya(c, o, y, b, i)
              : Si(c, o)
            : ((B._visibility |= 2), ya(c, o, y, b, i)),
            i && M & 2048 && os(o.alternate, o));
          break;
        case 24:
          (ya(c, o, y, b, i), i && M & 2048 && hs(o.alternate, o));
          break;
        default:
          ya(c, o, y, b, i);
      }
      e = e.sibling;
    }
  }
  function Si(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) {
        var l = t,
          n = e,
          i = n.flags;
        switch (n.tag) {
          case 22:
            (Si(l, n), i & 2048 && os(n.alternate, n));
            break;
          case 24:
            (Si(l, n), i & 2048 && hs(n.alternate, n));
            break;
          default:
            Si(l, n);
        }
        e = e.sibling;
      }
  }
  var bi = 8192;
  function va(t, e, l) {
    if (t.subtreeFlags & bi)
      for (t = t.child; t !== null;) (Ud(t, e, l), (t = t.sibling));
  }
  function Ud(t, e, l) {
    switch (t.tag) {
      case 26:
        (va(t, e, l),
          t.flags & bi &&
            t.memoizedState !== null &&
            M_(l, il, t.memoizedState, t.memoizedProps));
        break;
      case 5:
        va(t, e, l);
        break;
      case 3:
      case 4:
        var n = il;
        ((il = nr(t.stateNode.containerInfo)), va(t, e, l), (il = n));
        break;
      case 22:
        t.memoizedState === null &&
          ((n = t.alternate),
          n !== null && n.memoizedState !== null
            ? ((n = bi), (bi = 16777216), va(t, e, l), (bi = n))
            : va(t, e, l));
        break;
      default:
        va(t, e, l);
    }
  }
  function Hd(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do ((e = t.sibling), (t.sibling = null), (t = e));
      while (t !== null);
    }
  }
  function xi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ((ee = n), jd(n, t));
        }
      Hd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) (Nd(t), (t = t.sibling));
  }
  function Nd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (xi(t), t.flags & 2048 && Fl(9, t, t.return));
        break;
      case 3:
        xi(t);
        break;
      case 12:
        xi(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), Vu(t))
          : xi(t);
        break;
      default:
        xi(t);
    }
  }
  function Vu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ((ee = n), jd(n, t));
        }
      Hd(t);
    }
    for (t = t.child; t !== null;) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          (Fl(8, e, e.return), Vu(e));
          break;
        case 22:
          ((l = e.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), Vu(e)));
          break;
        default:
          Vu(e);
      }
      t = t.sibling;
    }
  }
  function jd(t, e) {
    for (; ee !== null;) {
      var l = ee;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Fl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          ii(l.memoizedState.cache);
      }
      if (((n = l.child), n !== null)) ((n.return = l), (ee = n));
      else
        t: for (l = t; ee !== null;) {
          n = ee;
          var i = n.sibling,
            c = n.return;
          if ((zd(n), n === l)) {
            ee = null;
            break t;
          }
          if (i !== null) {
            ((i.return = c), (ee = i));
            break t;
          }
          ee = c;
        }
    }
  }
  var Q1 = {
      getCacheForType: function (t) {
        var e = ie(Jt),
          l = e.data.get(t);
        return (l === void 0 && ((l = t()), e.data.set(t, l)), l);
      },
      cacheSignal: function () {
        return ie(Jt).controller.signal;
      },
    },
    V1 = typeof WeakMap == "function" ? WeakMap : Map,
    Tt = 0,
    Rt = null,
    ft = null,
    ht = 0,
    At = 0,
    Ne = null,
    Wl = !1,
    Sa = !1,
    ds = !1,
    Cl = 0,
    Xt = 0,
    $l = 0,
    Bn = 0,
    ms = 0,
    je = 0,
    ba = 0,
    Ti = null,
    ve = null,
    gs = !1,
    Zu = 0,
    Bd = 0,
    Ku = 1 / 0,
    ku = null,
    Pl = null,
    It = 0,
    Il = null,
    xa = null,
    Rl = 0,
    _s = 0,
    ps = null,
    qd = null,
    Ei = 0,
    ys = null;
  function Be() {
    return (Tt & 2) !== 0 && ht !== 0 ? ht & -ht : R.T !== null ? Es() : Pf();
  }
  function Yd() {
    if (je === 0)
      if ((ht & 536870912) === 0 || _t) {
        var t = eu;
        ((eu <<= 1), (eu & 3932160) === 0 && (eu = 262144), (je = t));
      } else je = 536870912;
    return ((t = Ue.current), t !== null && (t.flags |= 32), je);
  }
  function Se(t, e, l) {
    (((t === Rt && (At === 2 || At === 9)) || t.cancelPendingCommit !== null) &&
      (Ta(t, 0), tn(t, ht, je, !1)),
      Za(t, l),
      ((Tt & 2) === 0 || t !== Rt) &&
        (t === Rt &&
          ((Tt & 2) === 0 && (Bn |= l), Xt === 4 && tn(t, ht, je, !1)),
        fl(t)));
  }
  function wd(t, e, l) {
    if ((Tt & 6) !== 0) throw Error(u(327));
    var n = (!l && (e & 127) === 0 && (e & t.expiredLanes) === 0) || Va(t, e),
      i = n ? k1(t, e) : Ss(t, e, !0),
      c = n;
    do {
      if (i === 0) {
        Sa && !n && tn(t, e, 0, !1);
        break;
      } else {
        if (((l = t.current.alternate), c && !Z1(l))) {
          ((i = Ss(t, e, !1)), (c = !1));
          continue;
        }
        if (i === 2) {
          if (((c = e), t.errorRecoveryDisabledLanes & c)) var o = 0;
          else
            ((o = t.pendingLanes & -536870913),
              (o = o !== 0 ? o : o & 536870912 ? 536870912 : 0));
          if (o !== 0) {
            e = o;
            t: {
              var y = t;
              i = Ti;
              var b = y.current.memoizedState.isDehydrated;
              if ((b && (Ta(y, o).flags |= 256), (o = Ss(y, o, !1)), o !== 2)) {
                if (ds && !b) {
                  ((y.errorRecoveryDisabledLanes |= c), (Bn |= c), (i = 4));
                  break t;
                }
                ((c = ve),
                  (ve = i),
                  c !== null &&
                    (ve === null ? (ve = c) : ve.push.apply(ve, c)));
              }
              i = o;
            }
            if (((c = !1), i !== 2)) continue;
          }
        }
        if (i === 1) {
          (Ta(t, 0), tn(t, e, 0, !0));
          break;
        }
        t: {
          switch (((n = t), (c = i), c)) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              tn(n, e, je, !Wl);
              break t;
            case 2:
              ve = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((e & 62914560) === e && ((i = Zu + 300 - Oe()), 10 < i)) {
            if ((tn(n, e, je, !Wl), nu(n, 0, !0) !== 0)) break t;
            ((Rl = e),
              (n.timeoutHandle = _0(
                Gd.bind(
                  null,
                  n,
                  l,
                  ve,
                  ku,
                  gs,
                  e,
                  je,
                  Bn,
                  ba,
                  Wl,
                  c,
                  "Throttled",
                  -0,
                  0,
                ),
                i,
              )));
            break t;
          }
          Gd(n, l, ve, ku, gs, e, je, Bn, ba, Wl, c, null, -0, 0);
        }
      }
      break;
    } while (!0);
    fl(t);
  }
  function Gd(t, e, l, n, i, c, o, y, b, M, B, G, D, U) {
    if (
      ((t.timeoutHandle = -1),
      (G = e.subtreeFlags),
      G & 8192 || (G & 16785408) === 16785408)
    ) {
      ((G = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: _l,
      }),
        Ud(e, c, G));
      var $ =
        (c & 62914560) === c ? Zu - Oe() : (c & 4194048) === c ? Bd - Oe() : 0;
      if ((($ = D_(G, $)), $ !== null)) {
        ((Rl = c),
          (t.cancelPendingCommit = $(
            Jd.bind(null, t, e, c, l, n, i, o, y, b, B, G, null, D, U),
          )),
          tn(t, c, o, !M));
        return;
      }
    }
    Jd(t, e, c, l, n, i, o, y, b);
  }
  function Z1(t) {
    for (var e = t; ;) {
      var l = e.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        e.flags & 16384 &&
        ((l = e.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var n = 0; n < l.length; n++) {
          var i = l[n],
            c = i.getSnapshot;
          i = i.value;
          try {
            if (!Ce(c(), i)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = e.child), e.subtreeFlags & 16384 && l !== null))
        ((l.return = e), (e = l));
      else {
        if (e === t) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    }
    return !0;
  }
  function tn(t, e, l, n) {
    ((e &= ~ms),
      (e &= ~Bn),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      n && (t.warmLanes |= e),
      (n = t.expirationTimes));
    for (var i = e; 0 < i;) {
      var c = 31 - De(i),
        o = 1 << c;
      ((n[c] = -1), (i &= ~o));
    }
    l !== 0 && Ff(t, l, e);
  }
  function Ju() {
    return (Tt & 6) === 0 ? (zi(0), !1) : !0;
  }
  function vs() {
    if (ft !== null) {
      if (At === 0) var t = ft.return;
      else ((t = ft), (Sl = On = null), jc(t), (da = null), (ri = 0), (t = ft));
      for (; t !== null;) (pd(t.alternate, t), (t = t.return));
      ft = null;
    }
  }
  function Ta(t, e) {
    var l = t.timeoutHandle;
    (l !== -1 && ((t.timeoutHandle = -1), o_(l)),
      (l = t.cancelPendingCommit),
      l !== null && ((t.cancelPendingCommit = null), l()),
      (Rl = 0),
      vs(),
      (Rt = t),
      (ft = l = yl(t.current, null)),
      (ht = e),
      (At = 0),
      (Ne = null),
      (Wl = !1),
      (Sa = Va(t, e)),
      (ds = !1),
      (ba = je = ms = Bn = $l = Xt = 0),
      (ve = Ti = null),
      (gs = !1),
      (e & 8) !== 0 && (e |= e & 32));
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n;) {
        var i = 31 - De(n),
          c = 1 << i;
        ((e |= t[i]), (n &= ~c));
      }
    return ((Cl = e), gu(), l);
  }
  function Ld(t, e) {
    ((rt = null),
      (R.H = gi),
      e === ha || e === Tu
        ? ((e = nh()), (At = 3))
        : e === Tc
          ? ((e = nh()), (At = 4))
          : (At =
              e === $c
                ? 8
                : e !== null &&
                    typeof e == "object" &&
                    typeof e.then == "function"
                  ? 6
                  : 1),
      (Ne = e),
      ft === null && ((Xt = 1), qu(t, ke(e, t.current))));
  }
  function Xd() {
    var t = Ue.current;
    return t === null
      ? !0
      : (ht & 4194048) === ht
        ? $e === null
        : (ht & 62914560) === ht || (ht & 536870912) !== 0
          ? t === $e
          : !1;
  }
  function Qd() {
    var t = R.H;
    return ((R.H = gi), t === null ? gi : t);
  }
  function Vd() {
    var t = R.A;
    return ((R.A = Q1), t);
  }
  function Fu() {
    ((Xt = 4),
      Wl || ((ht & 4194048) !== ht && Ue.current !== null) || (Sa = !0),
      (($l & 134217727) === 0 && (Bn & 134217727) === 0) ||
        Rt === null ||
        tn(Rt, ht, je, !1));
  }
  function Ss(t, e, l) {
    var n = Tt;
    Tt |= 2;
    var i = Qd(),
      c = Vd();
    ((Rt !== t || ht !== e) && ((ku = null), Ta(t, e)), (e = !1));
    var o = Xt;
    t: do
      try {
        if (At !== 0 && ft !== null) {
          var y = ft,
            b = Ne;
          switch (At) {
            case 8:
              (vs(), (o = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Ue.current === null && (e = !0);
              var M = At;
              if (((At = 0), (Ne = null), Ea(t, y, b, M), l && Sa)) {
                o = 0;
                break t;
              }
              break;
            default:
              ((M = At), (At = 0), (Ne = null), Ea(t, y, b, M));
          }
        }
        (K1(), (o = Xt));
        break;
      } catch (B) {
        Ld(t, B);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (Sl = On = null),
      (Tt = n),
      (R.H = i),
      (R.A = c),
      ft === null && ((Rt = null), (ht = 0), gu()),
      o
    );
  }
  function K1() {
    for (; ft !== null;) Zd(ft);
  }
  function k1(t, e) {
    var l = Tt;
    Tt |= 2;
    var n = Qd(),
      i = Vd();
    Rt !== t || ht !== e
      ? ((ku = null), (Ku = Oe() + 500), Ta(t, e))
      : (Sa = Va(t, e));
    t: do
      try {
        if (At !== 0 && ft !== null) {
          e = ft;
          var c = Ne;
          e: switch (At) {
            case 1:
              ((At = 0), (Ne = null), Ea(t, e, c, 1));
              break;
            case 2:
            case 9:
              if (eh(c)) {
                ((At = 0), (Ne = null), Kd(e));
                break;
              }
              ((e = function () {
                ((At !== 2 && At !== 9) || Rt !== t || (At = 7), fl(t));
              }),
                c.then(e, e));
              break t;
            case 3:
              At = 7;
              break t;
            case 4:
              At = 5;
              break t;
            case 7:
              eh(c)
                ? ((At = 0), (Ne = null), Kd(e))
                : ((At = 0), (Ne = null), Ea(t, e, c, 7));
              break;
            case 5:
              var o = null;
              switch (ft.tag) {
                case 26:
                  o = ft.memoizedState;
                case 5:
                case 27:
                  var y = ft;
                  if (o ? R0(o) : y.stateNode.complete) {
                    ((At = 0), (Ne = null));
                    var b = y.sibling;
                    if (b !== null) ft = b;
                    else {
                      var M = y.return;
                      M !== null ? ((ft = M), Wu(M)) : (ft = null);
                    }
                    break e;
                  }
              }
              ((At = 0), (Ne = null), Ea(t, e, c, 5));
              break;
            case 6:
              ((At = 0), (Ne = null), Ea(t, e, c, 6));
              break;
            case 8:
              (vs(), (Xt = 6));
              break t;
            default:
              throw Error(u(462));
          }
        }
        J1();
        break;
      } catch (B) {
        Ld(t, B);
      }
    while (!0);
    return (
      (Sl = On = null),
      (R.H = n),
      (R.A = i),
      (Tt = l),
      ft !== null ? 0 : ((Rt = null), (ht = 0), gu(), Xt)
    );
  }
  function J1() {
    for (; ft !== null && !pg();) Zd(ft);
  }
  function Zd(t) {
    var e = gd(t.alternate, t, Cl);
    ((t.memoizedProps = t.pendingProps), e === null ? Wu(t) : (ft = e));
  }
  function Kd(t) {
    var e = t,
      l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = sd(l, e, e.pendingProps, e.type, void 0, ht);
        break;
      case 11:
        e = sd(l, e, e.pendingProps, e.type.render, e.ref, ht);
        break;
      case 5:
        jc(e);
      default:
        (pd(l, e), (e = ft = Vo(e, Cl)), (e = gd(l, e, Cl)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? Wu(t) : (ft = e));
  }
  function Ea(t, e, l, n) {
    ((Sl = On = null), jc(e), (da = null), (ri = 0));
    var i = e.return;
    try {
      if (B1(t, i, e, l, ht)) {
        ((Xt = 1), qu(t, ke(l, t.current)), (ft = null));
        return;
      }
    } catch (c) {
      if (i !== null) throw ((ft = i), c);
      ((Xt = 1), qu(t, ke(l, t.current)), (ft = null));
      return;
    }
    e.flags & 32768
      ? (_t || n === 1
          ? (t = !0)
          : Sa || (ht & 536870912) !== 0
            ? (t = !1)
            : ((Wl = t = !0),
              (n === 2 || n === 9 || n === 3 || n === 6) &&
                ((n = Ue.current),
                n !== null && n.tag === 13 && (n.flags |= 16384))),
        kd(e, t))
      : Wu(e);
  }
  function Wu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        kd(e, Wl);
        return;
      }
      t = e.return;
      var l = w1(e.alternate, e, Cl);
      if (l !== null) {
        ft = l;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        ft = e;
        return;
      }
      ft = e = t;
    } while (e !== null);
    Xt === 0 && (Xt = 5);
  }
  function kd(t, e) {
    do {
      var l = G1(t.alternate, t);
      if (l !== null) {
        ((l.flags &= 32767), (ft = l));
        return;
      }
      if (
        ((l = t.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        ft = t;
        return;
      }
      ft = t = l;
    } while (t !== null);
    ((Xt = 6), (ft = null));
  }
  function Jd(t, e, l, n, i, c, o, y, b) {
    t.cancelPendingCommit = null;
    do $u();
    while (It !== 0);
    if ((Tt & 6) !== 0) throw Error(u(327));
    if (e !== null) {
      if (e === t.current) throw Error(u(177));
      if (
        ((c = e.lanes | e.childLanes),
        (c |= cc),
        Og(t, l, c, o, y, b),
        t === Rt && ((ft = Rt = null), (ht = 0)),
        (xa = e),
        (Il = t),
        (Rl = l),
        (_s = c),
        (ps = i),
        (qd = n),
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            P1(Ii, function () {
              return (Id(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (n = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || n)
      ) {
        ((n = R.T), (R.T = null), (i = k.p), (k.p = 2), (o = Tt), (Tt |= 4));
        try {
          L1(t, e, l);
        } finally {
          ((Tt = o), (k.p = i), (R.T = n));
        }
      }
      ((It = 1), Fd(), Wd(), $d());
    }
  }
  function Fd() {
    if (It === 1) {
      It = 0;
      var t = Il,
        e = xa,
        l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        ((l = R.T), (R.T = null));
        var n = k.p;
        k.p = 2;
        var i = Tt;
        Tt |= 4;
        try {
          Dd(e, t);
          var c = Us,
            o = jo(t.containerInfo),
            y = c.focusedElem,
            b = c.selectionRange;
          if (
            o !== y &&
            y &&
            y.ownerDocument &&
            No(y.ownerDocument.documentElement, y)
          ) {
            if (b !== null && nc(y)) {
              var M = b.start,
                B = b.end;
              if ((B === void 0 && (B = M), "selectionStart" in y))
                ((y.selectionStart = M),
                  (y.selectionEnd = Math.min(B, y.value.length)));
              else {
                var G = y.ownerDocument || document,
                  D = (G && G.defaultView) || window;
                if (D.getSelection) {
                  var U = D.getSelection(),
                    $ = y.textContent.length,
                    nt = Math.min(b.start, $),
                    Ct = b.end === void 0 ? nt : Math.min(b.end, $);
                  !U.extend && nt > Ct && ((o = Ct), (Ct = nt), (nt = o));
                  var A = Ho(y, nt),
                    T = Ho(y, Ct);
                  if (
                    A &&
                    T &&
                    (U.rangeCount !== 1 ||
                      U.anchorNode !== A.node ||
                      U.anchorOffset !== A.offset ||
                      U.focusNode !== T.node ||
                      U.focusOffset !== T.offset)
                  ) {
                    var O = G.createRange();
                    (O.setStart(A.node, A.offset),
                      U.removeAllRanges(),
                      nt > Ct
                        ? (U.addRange(O), U.extend(T.node, T.offset))
                        : (O.setEnd(T.node, T.offset), U.addRange(O)));
                  }
                }
              }
            }
            for (G = [], U = y; (U = U.parentNode);)
              U.nodeType === 1 &&
                G.push({ element: U, left: U.scrollLeft, top: U.scrollTop });
            for (
              typeof y.focus == "function" && y.focus(), y = 0;
              y < G.length;
              y++
            ) {
              var Y = G[y];
              ((Y.element.scrollLeft = Y.left), (Y.element.scrollTop = Y.top));
            }
          }
          ((sr = !!Rs), (Us = Rs = null));
        } finally {
          ((Tt = i), (k.p = n), (R.T = l));
        }
      }
      ((t.current = e), (It = 2));
    }
  }
  function Wd() {
    if (It === 2) {
      It = 0;
      var t = Il,
        e = xa,
        l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        ((l = R.T), (R.T = null));
        var n = k.p;
        k.p = 2;
        var i = Tt;
        Tt |= 4;
        try {
          Ed(t, e.alternate, e);
        } finally {
          ((Tt = i), (k.p = n), (R.T = l));
        }
      }
      It = 3;
    }
  }
  function $d() {
    if (It === 4 || It === 3) {
      ((It = 0), yg());
      var t = Il,
        e = xa,
        l = Rl,
        n = qd;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (It = 5)
        : ((It = 0), (xa = Il = null), Pd(t, t.pendingLanes));
      var i = t.pendingLanes;
      if (
        (i === 0 && (Pl = null),
        Yr(l),
        (e = e.stateNode),
        Me && typeof Me.onCommitFiberRoot == "function")
      )
        try {
          Me.onCommitFiberRoot(Qa, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        ((e = R.T), (i = k.p), (k.p = 2), (R.T = null));
        try {
          for (var c = t.onRecoverableError, o = 0; o < n.length; o++) {
            var y = n[o];
            c(y.value, { componentStack: y.stack });
          }
        } finally {
          ((R.T = e), (k.p = i));
        }
      }
      ((Rl & 3) !== 0 && $u(),
        fl(t),
        (i = t.pendingLanes),
        (l & 261930) !== 0 && (i & 42) !== 0
          ? t === ys
            ? Ei++
            : ((Ei = 0), (ys = t))
          : (Ei = 0),
        zi(0));
    }
  }
  function Pd(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), ii(e)));
  }
  function $u() {
    return (Fd(), Wd(), $d(), Id());
  }
  function Id() {
    if (It !== 5) return !1;
    var t = Il,
      e = _s;
    _s = 0;
    var l = Yr(Rl),
      n = R.T,
      i = k.p;
    try {
      ((k.p = 32 > l ? 32 : l), (R.T = null), (l = ps), (ps = null));
      var c = Il,
        o = Rl;
      if (((It = 0), (xa = Il = null), (Rl = 0), (Tt & 6) !== 0))
        throw Error(u(331));
      var y = Tt;
      if (
        ((Tt |= 4),
        Nd(c.current),
        Rd(c, c.current, o, l),
        (Tt = y),
        zi(0, !1),
        Me && typeof Me.onPostCommitFiberRoot == "function")
      )
        try {
          Me.onPostCommitFiberRoot(Qa, c);
        } catch {}
      return !0;
    } finally {
      ((k.p = i), (R.T = n), Pd(t, e));
    }
  }
  function t0(t, e, l) {
    ((e = ke(l, e)),
      (e = Wc(t.stateNode, e, 2)),
      (t = Kl(t, e, 2)),
      t !== null && (Za(t, 2), fl(t)));
  }
  function Ot(t, e, l) {
    if (t.tag === 3) t0(t, t, l);
    else
      for (; e !== null;) {
        if (e.tag === 3) {
          t0(e, t, l);
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof n.componentDidCatch == "function" &&
              (Pl === null || !Pl.has(n)))
          ) {
            ((t = ke(l, t)),
              (l = ed(2)),
              (n = Kl(e, l, 2)),
              n !== null && (ld(l, n, e, t), Za(n, 2), fl(n)));
            break;
          }
        }
        e = e.return;
      }
  }
  function bs(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new V1();
      var i = new Set();
      n.set(e, i);
    } else ((i = n.get(e)), i === void 0 && ((i = new Set()), n.set(e, i)));
    i.has(l) ||
      ((ds = !0), i.add(l), (t = F1.bind(null, t, e, l)), e.then(t, t));
  }
  function F1(t, e, l) {
    var n = t.pingCache;
    (n !== null && n.delete(e),
      (t.pingedLanes |= t.suspendedLanes & l),
      (t.warmLanes &= ~l),
      Rt === t &&
        (ht & l) === l &&
        (Xt === 4 || (Xt === 3 && (ht & 62914560) === ht && 300 > Oe() - Zu)
          ? (Tt & 2) === 0 && Ta(t, 0)
          : (ms |= l),
        ba === ht && (ba = 0)),
      fl(t));
  }
  function e0(t, e) {
    (e === 0 && (e = Jf()), (t = En(t, e)), t !== null && (Za(t, e), fl(t)));
  }
  function W1(t) {
    var e = t.memoizedState,
      l = 0;
    (e !== null && (l = e.retryLane), e0(t, l));
  }
  function $1(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var n = t.stateNode,
          i = t.memoizedState;
        i !== null && (l = i.retryLane);
        break;
      case 19:
        n = t.stateNode;
        break;
      case 22:
        n = t.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    (n !== null && n.delete(e), e0(t, l));
  }
  function P1(t, e) {
    return Nr(t, e);
  }
  var Pu = null,
    za = null,
    xs = !1,
    Iu = !1,
    Ts = !1,
    en = 0;
  function fl(t) {
    (t !== za &&
      t.next === null &&
      (za === null ? (Pu = za = t) : (za = za.next = t)),
      (Iu = !0),
      xs || ((xs = !0), t_()));
  }
  function zi(t, e) {
    if (!Ts && Iu) {
      Ts = !0;
      do
        for (var l = !1, n = Pu; n !== null;) {
          if (t !== 0) {
            var i = n.pendingLanes;
            if (i === 0) var c = 0;
            else {
              var o = n.suspendedLanes,
                y = n.pingedLanes;
              ((c = (1 << (31 - De(42 | t) + 1)) - 1),
                (c &= i & ~(o & ~y)),
                (c = c & 201326741 ? (c & 201326741) | 1 : c ? c | 2 : 0));
            }
            c !== 0 && ((l = !0), i0(n, c));
          } else
            ((c = ht),
              (c = nu(
                n,
                n === Rt ? c : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1,
              )),
              (c & 3) === 0 || Va(n, c) || ((l = !0), i0(n, c)));
          n = n.next;
        }
      while (l);
      Ts = !1;
    }
  }
  function I1() {
    l0();
  }
  function l0() {
    Iu = xs = !1;
    var t = 0;
    en !== 0 && f_() && (t = en);
    for (var e = Oe(), l = null, n = Pu; n !== null;) {
      var i = n.next,
        c = n0(n, e);
      (c === 0
        ? ((n.next = null),
          l === null ? (Pu = i) : (l.next = i),
          i === null && (za = l))
        : ((l = n), (t !== 0 || (c & 3) !== 0) && (Iu = !0)),
        (n = i));
    }
    ((It !== 0 && It !== 5) || zi(t), en !== 0 && (en = 0));
  }
  function n0(t, e) {
    for (
      var l = t.suspendedLanes,
        n = t.pingedLanes,
        i = t.expirationTimes,
        c = t.pendingLanes & -62914561;
      0 < c;
    ) {
      var o = 31 - De(c),
        y = 1 << o,
        b = i[o];
      (b === -1
        ? ((y & l) === 0 || (y & n) !== 0) && (i[o] = Ag(y, e))
        : b <= e && (t.expiredLanes |= y),
        (c &= ~y));
    }
    if (
      ((e = Rt),
      (l = ht),
      (l = nu(
        t,
        t === e ? l : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      (n = t.callbackNode),
      l === 0 ||
        (t === e && (At === 2 || At === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        n !== null && n !== null && jr(n),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((l & 3) === 0 || Va(t, l)) {
      if (((e = l & -l), e === t.callbackPriority)) return e;
      switch ((n !== null && jr(n), Yr(l))) {
        case 2:
        case 8:
          l = Kf;
          break;
        case 32:
          l = Ii;
          break;
        case 268435456:
          l = kf;
          break;
        default:
          l = Ii;
      }
      return (
        (n = a0.bind(null, t)),
        (l = Nr(l, n)),
        (t.callbackPriority = e),
        (t.callbackNode = l),
        e
      );
    }
    return (
      n !== null && n !== null && jr(n),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function a0(t, e) {
    if (It !== 0 && It !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var l = t.callbackNode;
    if ($u() && t.callbackNode !== l) return null;
    var n = ht;
    return (
      (n = nu(
        t,
        t === Rt ? n : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      n === 0
        ? null
        : (wd(t, n, e),
          n0(t, Oe()),
          t.callbackNode != null && t.callbackNode === l
            ? a0.bind(null, t)
            : null)
    );
  }
  function i0(t, e) {
    if ($u()) return null;
    wd(t, e, !0);
  }
  function t_() {
    h_(function () {
      (Tt & 6) !== 0 ? Nr(Zf, I1) : l0();
    });
  }
  function Es() {
    if (en === 0) {
      var t = fa;
      (t === 0 && ((t = tu), (tu <<= 1), (tu & 261888) === 0 && (tu = 256)),
        (en = t));
    }
    return en;
  }
  function u0(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : ru("" + t);
  }
  function r0(t, e) {
    var l = e.ownerDocument.createElement("input");
    return (
      (l.name = e.name),
      (l.value = e.value),
      t.id && l.setAttribute("form", t.id),
      e.parentNode.insertBefore(l, e),
      (t = new FormData(t)),
      l.parentNode.removeChild(l),
      t
    );
  }
  function e_(t, e, l, n, i) {
    if (e === "submit" && l && l.stateNode === i) {
      var c = u0((i[me] || null).action),
        o = n.submitter;
      o &&
        ((e = (e = o[me] || null)
          ? u0(e.formAction)
          : o.getAttribute("formAction")),
        e !== null && ((c = e), (o = null)));
      var y = new ou("action", "action", null, n, i);
      t.push({
        event: y,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (n.defaultPrevented) {
                if (en !== 0) {
                  var b = o ? r0(i, o) : new FormData(i);
                  Vc(
                    l,
                    { pending: !0, data: b, method: i.method, action: c },
                    null,
                    b,
                  );
                }
              } else
                typeof c == "function" &&
                  (y.preventDefault(),
                  (b = o ? r0(i, o) : new FormData(i)),
                  Vc(
                    l,
                    { pending: !0, data: b, method: i.method, action: c },
                    c,
                    b,
                  ));
            },
            currentTarget: i,
          },
        ],
      });
    }
  }
  for (var zs = 0; zs < rc.length; zs++) {
    var As = rc[zs],
      l_ = As.toLowerCase(),
      n_ = As[0].toUpperCase() + As.slice(1);
    al(l_, "on" + n_);
  }
  (al(Yo, "onAnimationEnd"),
    al(wo, "onAnimationIteration"),
    al(Go, "onAnimationStart"),
    al("dblclick", "onDoubleClick"),
    al("focusin", "onFocus"),
    al("focusout", "onBlur"),
    al(v1, "onTransitionRun"),
    al(S1, "onTransitionStart"),
    al(b1, "onTransitionCancel"),
    al(Lo, "onTransitionEnd"),
    Wn("onMouseEnter", ["mouseout", "mouseover"]),
    Wn("onMouseLeave", ["mouseout", "mouseover"]),
    Wn("onPointerEnter", ["pointerout", "pointerover"]),
    Wn("onPointerLeave", ["pointerout", "pointerover"]),
    Sn(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Sn(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Sn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Sn(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Sn(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Sn(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Ai =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    a_ = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Ai),
    );
  function c0(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l],
        i = n.event;
      n = n.listeners;
      t: {
        var c = void 0;
        if (e)
          for (var o = n.length - 1; 0 <= o; o--) {
            var y = n[o],
              b = y.instance,
              M = y.currentTarget;
            if (((y = y.listener), b !== c && i.isPropagationStopped()))
              break t;
            ((c = y), (i.currentTarget = M));
            try {
              c(i);
            } catch (B) {
              mu(B);
            }
            ((i.currentTarget = null), (c = b));
          }
        else
          for (o = 0; o < n.length; o++) {
            if (
              ((y = n[o]),
              (b = y.instance),
              (M = y.currentTarget),
              (y = y.listener),
              b !== c && i.isPropagationStopped())
            )
              break t;
            ((c = y), (i.currentTarget = M));
            try {
              c(i);
            } catch (B) {
              mu(B);
            }
            ((i.currentTarget = null), (c = b));
          }
      }
    }
  }
  function ot(t, e) {
    var l = e[wr];
    l === void 0 && (l = e[wr] = new Set());
    var n = t + "__bubble";
    l.has(n) || (s0(e, t, 2, !1), l.add(n));
  }
  function Os(t, e, l) {
    var n = 0;
    (e && (n |= 4), s0(l, t, n, e));
  }
  var tr = "_reactListening" + Math.random().toString(36).slice(2);
  function Ms(t) {
    if (!t[tr]) {
      ((t[tr] = !0),
        eo.forEach(function (l) {
          l !== "selectionchange" && (a_.has(l) || Os(l, !1, t), Os(l, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[tr] || ((e[tr] = !0), Os("selectionchange", !1, e));
    }
  }
  function s0(t, e, l, n) {
    switch (Y0(e)) {
      case 2:
        var i = U_;
        break;
      case 8:
        i = H_;
        break;
      default:
        i = Qs;
    }
    ((l = i.bind(null, e, l, t)),
      (i = void 0),
      !Jr ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (i = !0),
      n
        ? i !== void 0
          ? t.addEventListener(e, l, { capture: !0, passive: i })
          : t.addEventListener(e, l, !0)
        : i !== void 0
          ? t.addEventListener(e, l, { passive: i })
          : t.addEventListener(e, l, !1));
  }
  function Ds(t, e, l, n, i) {
    var c = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (;;) {
        if (n === null) return;
        var o = n.tag;
        if (o === 3 || o === 4) {
          var y = n.stateNode.containerInfo;
          if (y === i) break;
          if (o === 4)
            for (o = n.return; o !== null;) {
              var b = o.tag;
              if ((b === 3 || b === 4) && o.stateNode.containerInfo === i)
                return;
              o = o.return;
            }
          for (; y !== null;) {
            if (((o = kn(y)), o === null)) return;
            if (((b = o.tag), b === 5 || b === 6 || b === 26 || b === 27)) {
              n = c = o;
              continue t;
            }
            y = y.parentNode;
          }
        }
        n = n.return;
      }
    mo(function () {
      var M = c,
        B = Kr(l),
        G = [];
      t: {
        var D = Xo.get(t);
        if (D !== void 0) {
          var U = ou,
            $ = t;
          switch (t) {
            case "keypress":
              if (su(l) === 0) break t;
            case "keydown":
            case "keyup":
              U = $g;
              break;
            case "focusin":
              (($ = "focus"), (U = Pr));
              break;
            case "focusout":
              (($ = "blur"), (U = Pr));
              break;
            case "beforeblur":
            case "afterblur":
              U = Pr;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              U = po;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              U = wg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              U = t1;
              break;
            case Yo:
            case wo:
            case Go:
              U = Xg;
              break;
            case Lo:
              U = l1;
              break;
            case "scroll":
            case "scrollend":
              U = qg;
              break;
            case "wheel":
              U = a1;
              break;
            case "copy":
            case "cut":
            case "paste":
              U = Vg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              U = vo;
              break;
            case "toggle":
            case "beforetoggle":
              U = u1;
          }
          var nt = (e & 4) !== 0,
            Ct = !nt && (t === "scroll" || t === "scrollend"),
            A = nt ? (D !== null ? D + "Capture" : null) : D;
          nt = [];
          for (var T = M, O; T !== null;) {
            var Y = T;
            if (
              ((O = Y.stateNode),
              (Y = Y.tag),
              (Y !== 5 && Y !== 26 && Y !== 27) ||
                O === null ||
                A === null ||
                ((Y = Ja(T, A)), Y != null && nt.push(Oi(T, Y, O))),
              Ct)
            )
              break;
            T = T.return;
          }
          0 < nt.length &&
            ((D = new U(D, $, null, l, B)),
            G.push({ event: D, listeners: nt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((D = t === "mouseover" || t === "pointerover"),
            (U = t === "mouseout" || t === "pointerout"),
            D &&
              l !== Zr &&
              ($ = l.relatedTarget || l.fromElement) &&
              (kn($) || $[Kn]))
          )
            break t;
          if (
            (U || D) &&
            ((D =
              B.window === B
                ? B
                : (D = B.ownerDocument)
                  ? D.defaultView || D.parentWindow
                  : window),
            U
              ? (($ = l.relatedTarget || l.toElement),
                (U = M),
                ($ = $ ? kn($) : null),
                $ !== null &&
                  ((Ct = f($)),
                  (nt = $.tag),
                  $ !== Ct || (nt !== 5 && nt !== 27 && nt !== 6)) &&
                  ($ = null))
              : ((U = null), ($ = M)),
            U !== $)
          ) {
            if (
              ((nt = po),
              (Y = "onMouseLeave"),
              (A = "onMouseEnter"),
              (T = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((nt = vo),
                (Y = "onPointerLeave"),
                (A = "onPointerEnter"),
                (T = "pointer")),
              (Ct = U == null ? D : ka(U)),
              (O = $ == null ? D : ka($)),
              (D = new nt(Y, T + "leave", U, l, B)),
              (D.target = Ct),
              (D.relatedTarget = O),
              (Y = null),
              kn(B) === M &&
                ((nt = new nt(A, T + "enter", $, l, B)),
                (nt.target = O),
                (nt.relatedTarget = Ct),
                (Y = nt)),
              (Ct = Y),
              U && $)
            )
              e: {
                for (nt = i_, A = U, T = $, O = 0, Y = A; Y; Y = nt(Y)) O++;
                Y = 0;
                for (var et = T; et; et = nt(et)) Y++;
                for (; 0 < O - Y;) ((A = nt(A)), O--);
                for (; 0 < Y - O;) ((T = nt(T)), Y--);
                for (; O--;) {
                  if (A === T || (T !== null && A === T.alternate)) {
                    nt = A;
                    break e;
                  }
                  ((A = nt(A)), (T = nt(T)));
                }
                nt = null;
              }
            else nt = null;
            (U !== null && f0(G, D, U, nt, !1),
              $ !== null && Ct !== null && f0(G, Ct, $, nt, !0));
          }
        }
        t: {
          if (
            ((D = M ? ka(M) : window),
            (U = D.nodeName && D.nodeName.toLowerCase()),
            U === "select" || (U === "input" && D.type === "file"))
          )
            var bt = Oo;
          else if (zo(D))
            if (Mo) bt = _1;
            else {
              bt = m1;
              var I = d1;
            }
          else
            ((U = D.nodeName),
              !U ||
              U.toLowerCase() !== "input" ||
              (D.type !== "checkbox" && D.type !== "radio")
                ? M && Vr(M.elementType) && (bt = Oo)
                : (bt = g1));
          if (bt && (bt = bt(t, M))) {
            Ao(G, bt, l, B);
            break t;
          }
          (I && I(t, D, M),
            t === "focusout" &&
              M &&
              D.type === "number" &&
              M.memoizedProps.value != null &&
              Qr(D, "number", D.value));
        }
        switch (((I = M ? ka(M) : window), t)) {
          case "focusin":
            (zo(I) || I.contentEditable === "true") &&
              ((la = I), (ac = M), (li = null));
            break;
          case "focusout":
            li = ac = la = null;
            break;
          case "mousedown":
            ic = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((ic = !1), Bo(G, l, B));
            break;
          case "selectionchange":
            if (y1) break;
          case "keydown":
          case "keyup":
            Bo(G, l, B);
        }
        var ct;
        if (tc)
          t: {
            switch (t) {
              case "compositionstart":
                var dt = "onCompositionStart";
                break t;
              case "compositionend":
                dt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                dt = "onCompositionUpdate";
                break t;
            }
            dt = void 0;
          }
        else
          ea
            ? To(t, l) && (dt = "onCompositionEnd")
            : t === "keydown" &&
              l.keyCode === 229 &&
              (dt = "onCompositionStart");
        (dt &&
          (So &&
            l.locale !== "ko" &&
            (ea || dt !== "onCompositionStart"
              ? dt === "onCompositionEnd" && ea && (ct = go())
              : ((wl = B),
                (Fr = "value" in wl ? wl.value : wl.textContent),
                (ea = !0))),
          (I = er(M, dt)),
          0 < I.length &&
            ((dt = new yo(dt, t, null, l, B)),
            G.push({ event: dt, listeners: I }),
            ct
              ? (dt.data = ct)
              : ((ct = Eo(l)), ct !== null && (dt.data = ct)))),
          (ct = c1 ? s1(t, l) : f1(t, l)) &&
            ((dt = er(M, "onBeforeInput")),
            0 < dt.length &&
              ((I = new yo("onBeforeInput", "beforeinput", null, l, B)),
              G.push({ event: I, listeners: dt }),
              (I.data = ct))),
          e_(G, t, M, l, B));
      }
      c0(G, e);
    });
  }
  function Oi(t, e, l) {
    return { instance: t, listener: e, currentTarget: l };
  }
  function er(t, e) {
    for (var l = e + "Capture", n = []; t !== null;) {
      var i = t,
        c = i.stateNode;
      if (
        ((i = i.tag),
        (i !== 5 && i !== 26 && i !== 27) ||
          c === null ||
          ((i = Ja(t, l)),
          i != null && n.unshift(Oi(t, i, c)),
          (i = Ja(t, e)),
          i != null && n.push(Oi(t, i, c))),
        t.tag === 3)
      )
        return n;
      t = t.return;
    }
    return [];
  }
  function i_(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function f0(t, e, l, n, i) {
    for (var c = e._reactName, o = []; l !== null && l !== n;) {
      var y = l,
        b = y.alternate,
        M = y.stateNode;
      if (((y = y.tag), b !== null && b === n)) break;
      ((y !== 5 && y !== 26 && y !== 27) ||
        M === null ||
        ((b = M),
        i
          ? ((M = Ja(l, c)), M != null && o.unshift(Oi(l, M, b)))
          : i || ((M = Ja(l, c)), M != null && o.push(Oi(l, M, b)))),
        (l = l.return));
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var u_ = /\r\n?/g,
    r_ = /\u0000|\uFFFD/g;
  function o0(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        u_,
        `
`,
      )
      .replace(r_, "");
  }
  function h0(t, e) {
    return ((e = o0(e)), o0(t) === e);
  }
  function Dt(t, e, l, n, i, c) {
    switch (l) {
      case "children":
        typeof n == "string"
          ? e === "body" || (e === "textarea" && n === "") || Pn(t, n)
          : (typeof n == "number" || typeof n == "bigint") &&
            e !== "body" &&
            Pn(t, "" + n);
        break;
      case "className":
        iu(t, "class", n);
        break;
      case "tabIndex":
        iu(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        iu(t, l, n);
        break;
      case "style":
        oo(t, n, c);
        break;
      case "data":
        if (e !== "object") {
          iu(t, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "symbol" ||
          typeof n == "boolean"
        ) {
          t.removeAttribute(l);
          break;
        }
        ((n = ru("" + n)), t.setAttribute(l, n));
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof c == "function" &&
            (l === "formAction"
              ? (e !== "input" && Dt(t, e, "name", i.name, i, null),
                Dt(t, e, "formEncType", i.formEncType, i, null),
                Dt(t, e, "formMethod", i.formMethod, i, null),
                Dt(t, e, "formTarget", i.formTarget, i, null))
              : (Dt(t, e, "encType", i.encType, i, null),
                Dt(t, e, "method", i.method, i, null),
                Dt(t, e, "target", i.target, i, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        ((n = ru("" + n)), t.setAttribute(l, n));
        break;
      case "onClick":
        n != null && (t.onclick = _l);
        break;
      case "onScroll":
        n != null && ot("scroll", t);
        break;
      case "onScrollEnd":
        n != null && ot("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(u(61));
          if (((l = n.__html), l != null)) {
            if (i.children != null) throw Error(u(60));
            t.innerHTML = l;
          }
        }
        break;
      case "multiple":
        t.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        t.muted = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "boolean" ||
          typeof n == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        ((l = ru("" + n)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol"
          ? t.setAttribute(l, "" + n)
          : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        n && typeof n != "function" && typeof n != "symbol"
          ? t.setAttribute(l, "")
          : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        n === !0
          ? t.setAttribute(l, "")
          : n !== !1 &&
              n != null &&
              typeof n != "function" &&
              typeof n != "symbol"
            ? t.setAttribute(l, n)
            : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        !isNaN(n) &&
        1 <= n
          ? t.setAttribute(l, n)
          : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n)
          ? t.removeAttribute(l)
          : t.setAttribute(l, n);
        break;
      case "popover":
        (ot("beforetoggle", t), ot("toggle", t), au(t, "popover", n));
        break;
      case "xlinkActuate":
        gl(t, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
        break;
      case "xlinkArcrole":
        gl(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
        break;
      case "xlinkRole":
        gl(t, "http://www.w3.org/1999/xlink", "xlink:role", n);
        break;
      case "xlinkShow":
        gl(t, "http://www.w3.org/1999/xlink", "xlink:show", n);
        break;
      case "xlinkTitle":
        gl(t, "http://www.w3.org/1999/xlink", "xlink:title", n);
        break;
      case "xlinkType":
        gl(t, "http://www.w3.org/1999/xlink", "xlink:type", n);
        break;
      case "xmlBase":
        gl(t, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
        break;
      case "xmlLang":
        gl(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
        break;
      case "xmlSpace":
        gl(t, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
        break;
      case "is":
        au(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")) &&
          ((l = jg.get(l) || l), au(t, l, n));
    }
  }
  function Cs(t, e, l, n, i, c) {
    switch (l) {
      case "style":
        oo(t, n, c);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(u(61));
          if (((l = n.__html), l != null)) {
            if (i.children != null) throw Error(u(60));
            t.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof n == "string"
          ? Pn(t, n)
          : (typeof n == "number" || typeof n == "bigint") && Pn(t, "" + n);
        break;
      case "onScroll":
        n != null && ot("scroll", t);
        break;
      case "onScrollEnd":
        n != null && ot("scrollend", t);
        break;
      case "onClick":
        n != null && (t.onclick = _l);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!lo.hasOwnProperty(l))
          t: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((i = l.endsWith("Capture")),
              (e = l.slice(2, i ? l.length - 7 : void 0)),
              (c = t[me] || null),
              (c = c != null ? c[l] : null),
              typeof c == "function" && t.removeEventListener(e, c, i),
              typeof n == "function")
            ) {
              (typeof c != "function" &&
                c !== null &&
                (l in t
                  ? (t[l] = null)
                  : t.hasAttribute(l) && t.removeAttribute(l)),
                t.addEventListener(e, n, i));
              break t;
            }
            l in t
              ? (t[l] = n)
              : n === !0
                ? t.setAttribute(l, "")
                : au(t, l, n);
          }
    }
  }
  function re(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (ot("error", t), ot("load", t));
        var n = !1,
          i = !1,
          c;
        for (c in l)
          if (l.hasOwnProperty(c)) {
            var o = l[c];
            if (o != null)
              switch (c) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, e));
                default:
                  Dt(t, e, c, o, l, null);
              }
          }
        (i && Dt(t, e, "srcSet", l.srcSet, l, null),
          n && Dt(t, e, "src", l.src, l, null));
        return;
      case "input":
        ot("invalid", t);
        var y = (c = o = i = null),
          b = null,
          M = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var B = l[n];
            if (B != null)
              switch (n) {
                case "name":
                  i = B;
                  break;
                case "type":
                  o = B;
                  break;
                case "checked":
                  b = B;
                  break;
                case "defaultChecked":
                  M = B;
                  break;
                case "value":
                  c = B;
                  break;
                case "defaultValue":
                  y = B;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (B != null) throw Error(u(137, e));
                  break;
                default:
                  Dt(t, e, n, B, l, null);
              }
          }
        ro(t, c, y, b, M, o, i, !1);
        return;
      case "select":
        (ot("invalid", t), (n = o = c = null));
        for (i in l)
          if (l.hasOwnProperty(i) && ((y = l[i]), y != null))
            switch (i) {
              case "value":
                c = y;
                break;
              case "defaultValue":
                o = y;
                break;
              case "multiple":
                n = y;
              default:
                Dt(t, e, i, y, l, null);
            }
        ((e = c),
          (l = o),
          (t.multiple = !!n),
          e != null ? $n(t, !!n, e, !1) : l != null && $n(t, !!n, l, !0));
        return;
      case "textarea":
        (ot("invalid", t), (c = i = n = null));
        for (o in l)
          if (l.hasOwnProperty(o) && ((y = l[o]), y != null))
            switch (o) {
              case "value":
                n = y;
                break;
              case "defaultValue":
                i = y;
                break;
              case "children":
                c = y;
                break;
              case "dangerouslySetInnerHTML":
                if (y != null) throw Error(u(91));
                break;
              default:
                Dt(t, e, o, y, l, null);
            }
        so(t, n, i, c);
        return;
      case "option":
        for (b in l)
          l.hasOwnProperty(b) &&
            ((n = l[b]), n != null) &&
            (b === "selected"
              ? (t.selected =
                  n && typeof n != "function" && typeof n != "symbol")
              : Dt(t, e, b, n, l, null));
        return;
      case "dialog":
        (ot("beforetoggle", t),
          ot("toggle", t),
          ot("cancel", t),
          ot("close", t));
        break;
      case "iframe":
      case "object":
        ot("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Ai.length; n++) ot(Ai[n], t);
        break;
      case "image":
        (ot("error", t), ot("load", t));
        break;
      case "details":
        ot("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (ot("error", t), ot("load", t));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (M in l)
          if (l.hasOwnProperty(M) && ((n = l[M]), n != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, e));
              default:
                Dt(t, e, M, n, l, null);
            }
        return;
      default:
        if (Vr(e)) {
          for (B in l)
            l.hasOwnProperty(B) &&
              ((n = l[B]), n !== void 0 && Cs(t, e, B, n, l, void 0));
          return;
        }
    }
    for (y in l)
      l.hasOwnProperty(y) && ((n = l[y]), n != null && Dt(t, e, y, n, l, null));
  }
  function c_(t, e, l, n) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var i = null,
          c = null,
          o = null,
          y = null,
          b = null,
          M = null,
          B = null;
        for (U in l) {
          var G = l[U];
          if (l.hasOwnProperty(U) && G != null)
            switch (U) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                b = G;
              default:
                n.hasOwnProperty(U) || Dt(t, e, U, null, n, G);
            }
        }
        for (var D in n) {
          var U = n[D];
          if (((G = l[D]), n.hasOwnProperty(D) && (U != null || G != null)))
            switch (D) {
              case "type":
                c = U;
                break;
              case "name":
                i = U;
                break;
              case "checked":
                M = U;
                break;
              case "defaultChecked":
                B = U;
                break;
              case "value":
                o = U;
                break;
              case "defaultValue":
                y = U;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null) throw Error(u(137, e));
                break;
              default:
                U !== G && Dt(t, e, D, U, n, G);
            }
        }
        Xr(t, o, y, b, M, B, c, i);
        return;
      case "select":
        U = o = y = D = null;
        for (c in l)
          if (((b = l[c]), l.hasOwnProperty(c) && b != null))
            switch (c) {
              case "value":
                break;
              case "multiple":
                U = b;
              default:
                n.hasOwnProperty(c) || Dt(t, e, c, null, n, b);
            }
        for (i in n)
          if (
            ((c = n[i]),
            (b = l[i]),
            n.hasOwnProperty(i) && (c != null || b != null))
          )
            switch (i) {
              case "value":
                D = c;
                break;
              case "defaultValue":
                y = c;
                break;
              case "multiple":
                o = c;
              default:
                c !== b && Dt(t, e, i, c, n, b);
            }
        ((e = y),
          (l = o),
          (n = U),
          D != null
            ? $n(t, !!l, D, !1)
            : !!n != !!l &&
              (e != null ? $n(t, !!l, e, !0) : $n(t, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        U = D = null;
        for (y in l)
          if (
            ((i = l[y]),
            l.hasOwnProperty(y) && i != null && !n.hasOwnProperty(y))
          )
            switch (y) {
              case "value":
                break;
              case "children":
                break;
              default:
                Dt(t, e, y, null, n, i);
            }
        for (o in n)
          if (
            ((i = n[o]),
            (c = l[o]),
            n.hasOwnProperty(o) && (i != null || c != null))
          )
            switch (o) {
              case "value":
                D = i;
                break;
              case "defaultValue":
                U = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(u(91));
                break;
              default:
                i !== c && Dt(t, e, o, i, n, c);
            }
        co(t, D, U);
        return;
      case "option":
        for (var $ in l)
          ((D = l[$]),
            l.hasOwnProperty($) &&
              D != null &&
              !n.hasOwnProperty($) &&
              ($ === "selected" ? (t.selected = !1) : Dt(t, e, $, null, n, D)));
        for (b in n)
          ((D = n[b]),
            (U = l[b]),
            n.hasOwnProperty(b) &&
              D !== U &&
              (D != null || U != null) &&
              (b === "selected"
                ? (t.selected =
                    D && typeof D != "function" && typeof D != "symbol")
                : Dt(t, e, b, D, n, U)));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var nt in l)
          ((D = l[nt]),
            l.hasOwnProperty(nt) &&
              D != null &&
              !n.hasOwnProperty(nt) &&
              Dt(t, e, nt, null, n, D));
        for (M in n)
          if (
            ((D = n[M]),
            (U = l[M]),
            n.hasOwnProperty(M) && D !== U && (D != null || U != null))
          )
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (D != null) throw Error(u(137, e));
                break;
              default:
                Dt(t, e, M, D, n, U);
            }
        return;
      default:
        if (Vr(e)) {
          for (var Ct in l)
            ((D = l[Ct]),
              l.hasOwnProperty(Ct) &&
                D !== void 0 &&
                !n.hasOwnProperty(Ct) &&
                Cs(t, e, Ct, void 0, n, D));
          for (B in n)
            ((D = n[B]),
              (U = l[B]),
              !n.hasOwnProperty(B) ||
                D === U ||
                (D === void 0 && U === void 0) ||
                Cs(t, e, B, D, n, U));
          return;
        }
    }
    for (var A in l)
      ((D = l[A]),
        l.hasOwnProperty(A) &&
          D != null &&
          !n.hasOwnProperty(A) &&
          Dt(t, e, A, null, n, D));
    for (G in n)
      ((D = n[G]),
        (U = l[G]),
        !n.hasOwnProperty(G) ||
          D === U ||
          (D == null && U == null) ||
          Dt(t, e, G, D, n, U));
  }
  function d0(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function s_() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0;
        n < l.length;
        n++
      ) {
        var i = l[n],
          c = i.transferSize,
          o = i.initiatorType,
          y = i.duration;
        if (c && y && d0(o)) {
          for (o = 0, y = i.responseEnd, n += 1; n < l.length; n++) {
            var b = l[n],
              M = b.startTime;
            if (M > y) break;
            var B = b.transferSize,
              G = b.initiatorType;
            B &&
              d0(G) &&
              ((b = b.responseEnd), (o += B * (b < y ? 1 : (y - M) / (b - M))));
          }
          if ((--n, (e += (8 * (c + o)) / (i.duration / 1e3)), t++, 10 < t))
            break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection &&
      ((t = navigator.connection.downlink), typeof t == "number")
      ? t
      : 5;
  }
  var Rs = null,
    Us = null;
  function lr(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function m0(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function g0(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Hs(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Ns = null;
  function f_() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === Ns
        ? !1
        : ((Ns = t), !0)
      : ((Ns = null), !1);
  }
  var _0 = typeof setTimeout == "function" ? setTimeout : void 0,
    o_ = typeof clearTimeout == "function" ? clearTimeout : void 0,
    p0 = typeof Promise == "function" ? Promise : void 0,
    h_ =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof p0 < "u"
          ? function (t) {
              return p0.resolve(null).then(t).catch(d_);
            }
          : _0;
  function d_(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function ln(t) {
    return t === "head";
  }
  function y0(t, e) {
    var l = e,
      n = 0;
    do {
      var i = l.nextSibling;
      if ((t.removeChild(l), i && i.nodeType === 8))
        if (((l = i.data), l === "/$" || l === "/&")) {
          if (n === 0) {
            (t.removeChild(i), Da(e));
            return;
          }
          n--;
        } else if (
          l === "$" ||
          l === "$?" ||
          l === "$~" ||
          l === "$!" ||
          l === "&"
        )
          n++;
        else if (l === "html") Mi(t.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = t.ownerDocument.head), Mi(l));
          for (var c = l.firstChild; c;) {
            var o = c.nextSibling,
              y = c.nodeName;
            (c[Ka] ||
              y === "SCRIPT" ||
              y === "STYLE" ||
              (y === "LINK" && c.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(c),
              (c = o));
          }
        } else l === "body" && Mi(t.ownerDocument.body);
      l = i;
    } while (l);
    Da(e);
  }
  function v0(t, e) {
    var l = t;
    t = 0;
    do {
      var n = l.nextSibling;
      if (
        (l.nodeType === 1
          ? e
            ? ((l._stashedDisplay = l.style.display),
              (l.style.display = "none"))
            : ((l.style.display = l._stashedDisplay || ""),
              l.getAttribute("style") === "" && l.removeAttribute("style"))
          : l.nodeType === 3 &&
            (e
              ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
              : (l.nodeValue = l._stashedText || "")),
        n && n.nodeType === 8)
      )
        if (((l = n.data), l === "/$")) {
          if (t === 0) break;
          t--;
        } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || t++;
      l = n;
    } while (l);
  }
  function js(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
      var l = e;
      switch (((e = e.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (js(l), Gr(l));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function m_(t, e, l, n) {
    for (; t.nodeType === 1;) {
      var i = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (n) {
        if (!t[Ka])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((c = t.getAttribute("rel")),
                c === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                c !== i.rel ||
                t.getAttribute("href") !==
                  (i.href == null || i.href === "" ? null : i.href) ||
                t.getAttribute("crossorigin") !==
                  (i.crossOrigin == null ? null : i.crossOrigin) ||
                t.getAttribute("title") !== (i.title == null ? null : i.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((c = t.getAttribute("src")),
                (c !== (i.src == null ? null : i.src) ||
                  t.getAttribute("type") !== (i.type == null ? null : i.type) ||
                  t.getAttribute("crossorigin") !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  c &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var c = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && t.getAttribute("name") === c) return t;
      } else return t;
      if (((t = Pe(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function g_(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !l) ||
        ((t = Pe(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function S0(t, e) {
    for (; t.nodeType !== 8;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = Pe(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Bs(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function qs(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function __(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading") e();
    else {
      var n = function () {
        (e(), l.removeEventListener("DOMContentLoaded", n));
      };
      (l.addEventListener("DOMContentLoaded", n), (t._reactRetry = n));
    }
  }
  function Pe(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
          e === "$" ||
            e === "$!" ||
            e === "$?" ||
            e === "$~" ||
            e === "&" ||
            e === "F!" ||
            e === "F")
        )
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Ys = null;
  function b0(t) {
    t = t.nextSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0) return Pe(t.nextSibling);
          e--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function x0(t) {
    t = t.previousSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else (l !== "/$" && l !== "/&") || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function T0(t, e, l) {
    switch (((e = lr(l)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(u(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(u(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(u(454));
        return t;
      default:
        throw Error(u(451));
    }
  }
  function Mi(t) {
    for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
    Gr(t);
  }
  var Ie = new Map(),
    E0 = new Set();
  function nr(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
        ? t
        : t.ownerDocument;
  }
  var Ul = k.d;
  k.d = { f: p_, r: y_, D: v_, C: S_, L: b_, m: x_, X: E_, S: T_, M: z_ };
  function p_() {
    var t = Ul.f(),
      e = Ju();
    return t || e;
  }
  function y_(t) {
    var e = Jn(t);
    e !== null && e.tag === 5 && e.type === "form" ? Lh(e) : Ul.r(t);
  }
  var Aa = typeof document > "u" ? null : document;
  function z0(t, e, l) {
    var n = Aa;
    if (n && typeof e == "string" && e) {
      var i = Ze(e);
      ((i = 'link[rel="' + t + '"][href="' + i + '"]'),
        typeof l == "string" && (i += '[crossorigin="' + l + '"]'),
        E0.has(i) ||
          (E0.add(i),
          (t = { rel: t, crossOrigin: l, href: e }),
          n.querySelector(i) === null &&
            ((e = n.createElement("link")),
            re(e, "link", t),
            te(e),
            n.head.appendChild(e))));
    }
  }
  function v_(t) {
    (Ul.D(t), z0("dns-prefetch", t, null));
  }
  function S_(t, e) {
    (Ul.C(t, e), z0("preconnect", t, e));
  }
  function b_(t, e, l) {
    Ul.L(t, e, l);
    var n = Aa;
    if (n && t && e) {
      var i = 'link[rel="preload"][as="' + Ze(e) + '"]';
      e === "image" && l && l.imageSrcSet
        ? ((i += '[imagesrcset="' + Ze(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (i += '[imagesizes="' + Ze(l.imageSizes) + '"]'))
        : (i += '[href="' + Ze(t) + '"]');
      var c = i;
      switch (e) {
        case "style":
          c = Oa(t);
          break;
        case "script":
          c = Ma(t);
      }
      Ie.has(c) ||
        ((t = v(
          {
            rel: "preload",
            href: e === "image" && l && l.imageSrcSet ? void 0 : t,
            as: e,
          },
          l,
        )),
        Ie.set(c, t),
        n.querySelector(i) !== null ||
          (e === "style" && n.querySelector(Di(c))) ||
          (e === "script" && n.querySelector(Ci(c))) ||
          ((e = n.createElement("link")),
          re(e, "link", t),
          te(e),
          n.head.appendChild(e)));
    }
  }
  function x_(t, e) {
    Ul.m(t, e);
    var l = Aa;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script",
        i =
          'link[rel="modulepreload"][as="' + Ze(n) + '"][href="' + Ze(t) + '"]',
        c = i;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = Ma(t);
      }
      if (
        !Ie.has(c) &&
        ((t = v({ rel: "modulepreload", href: t }, e)),
        Ie.set(c, t),
        l.querySelector(i) === null)
      ) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Ci(c))) return;
        }
        ((n = l.createElement("link")),
          re(n, "link", t),
          te(n),
          l.head.appendChild(n));
      }
    }
  }
  function T_(t, e, l) {
    Ul.S(t, e, l);
    var n = Aa;
    if (n && t) {
      var i = Fn(n).hoistableStyles,
        c = Oa(t);
      e = e || "default";
      var o = i.get(c);
      if (!o) {
        var y = { loading: 0, preload: null };
        if ((o = n.querySelector(Di(c)))) y.loading = 5;
        else {
          ((t = v({ rel: "stylesheet", href: t, "data-precedence": e }, l)),
            (l = Ie.get(c)) && ws(t, l));
          var b = (o = n.createElement("link"));
          (te(b),
            re(b, "link", t),
            (b._p = new Promise(function (M, B) {
              ((b.onload = M), (b.onerror = B));
            })),
            b.addEventListener("load", function () {
              y.loading |= 1;
            }),
            b.addEventListener("error", function () {
              y.loading |= 2;
            }),
            (y.loading |= 4),
            ar(o, e, n));
        }
        ((o = { type: "stylesheet", instance: o, count: 1, state: y }),
          i.set(c, o));
      }
    }
  }
  function E_(t, e) {
    Ul.X(t, e);
    var l = Aa;
    if (l && t) {
      var n = Fn(l).hoistableScripts,
        i = Ma(t),
        c = n.get(i);
      c ||
        ((c = l.querySelector(Ci(i))),
        c ||
          ((t = v({ src: t, async: !0 }, e)),
          (e = Ie.get(i)) && Gs(t, e),
          (c = l.createElement("script")),
          te(c),
          re(c, "link", t),
          l.head.appendChild(c)),
        (c = { type: "script", instance: c, count: 1, state: null }),
        n.set(i, c));
    }
  }
  function z_(t, e) {
    Ul.M(t, e);
    var l = Aa;
    if (l && t) {
      var n = Fn(l).hoistableScripts,
        i = Ma(t),
        c = n.get(i);
      c ||
        ((c = l.querySelector(Ci(i))),
        c ||
          ((t = v({ src: t, async: !0, type: "module" }, e)),
          (e = Ie.get(i)) && Gs(t, e),
          (c = l.createElement("script")),
          te(c),
          re(c, "link", t),
          l.head.appendChild(c)),
        (c = { type: "script", instance: c, count: 1, state: null }),
        n.set(i, c));
    }
  }
  function A0(t, e, l, n) {
    var i = (i = st.current) ? nr(i) : null;
    if (!i) throw Error(u(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((e = Oa(l.href)),
            (l = Fn(i).hoistableStyles),
            (n = l.get(e)),
            n ||
              ((n = { type: "style", instance: null, count: 0, state: null }),
              l.set(e, n)),
            n)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          t = Oa(l.href);
          var c = Fn(i).hoistableStyles,
            o = c.get(t);
          if (
            (o ||
              ((i = i.ownerDocument || i),
              (o = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              c.set(t, o),
              (c = i.querySelector(Di(t))) &&
                !c._p &&
                ((o.instance = c), (o.state.loading = 5)),
              Ie.has(t) ||
                ((l = {
                  rel: "preload",
                  as: "style",
                  href: l.href,
                  crossOrigin: l.crossOrigin,
                  integrity: l.integrity,
                  media: l.media,
                  hrefLang: l.hrefLang,
                  referrerPolicy: l.referrerPolicy,
                }),
                Ie.set(t, l),
                c || A_(i, t, l, o.state))),
            e && n === null)
          )
            throw Error(u(528, ""));
          return o;
        }
        if (e && n !== null) throw Error(u(529, ""));
        return null;
      case "script":
        return (
          (e = l.async),
          (l = l.src),
          typeof l == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((e = Ma(l)),
              (l = Fn(i).hoistableScripts),
              (n = l.get(e)),
              n ||
                ((n = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                l.set(e, n)),
              n)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(u(444, t));
    }
  }
  function Oa(t) {
    return 'href="' + Ze(t) + '"';
  }
  function Di(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function O0(t) {
    return v({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function A_(t, e, l, n) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]")
      ? (n.loading = 1)
      : ((e = t.createElement("link")),
        (n.preload = e),
        e.addEventListener("load", function () {
          return (n.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (n.loading |= 2);
        }),
        re(e, "link", l),
        te(e),
        t.head.appendChild(e));
  }
  function Ma(t) {
    return '[src="' + Ze(t) + '"]';
  }
  function Ci(t) {
    return "script[async]" + t;
  }
  function M0(t, e, l) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var n = t.querySelector('style[data-href~="' + Ze(l.href) + '"]');
          if (n) return ((e.instance = n), te(n), n);
          var i = v({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (n = (t.ownerDocument || t).createElement("style")),
            te(n),
            re(n, "style", i),
            ar(n, l.precedence, t),
            (e.instance = n)
          );
        case "stylesheet":
          i = Oa(l.href);
          var c = t.querySelector(Di(i));
          if (c) return ((e.state.loading |= 4), (e.instance = c), te(c), c);
          ((n = O0(l)),
            (i = Ie.get(i)) && ws(n, i),
            (c = (t.ownerDocument || t).createElement("link")),
            te(c));
          var o = c;
          return (
            (o._p = new Promise(function (y, b) {
              ((o.onload = y), (o.onerror = b));
            })),
            re(c, "link", n),
            (e.state.loading |= 4),
            ar(c, l.precedence, t),
            (e.instance = c)
          );
        case "script":
          return (
            (c = Ma(l.src)),
            (i = t.querySelector(Ci(c)))
              ? ((e.instance = i), te(i), i)
              : ((n = l),
                (i = Ie.get(c)) && ((n = v({}, l)), Gs(n, i)),
                (t = t.ownerDocument || t),
                (i = t.createElement("script")),
                te(i),
                re(i, "link", n),
                t.head.appendChild(i),
                (e.instance = i))
          );
        case "void":
          return null;
        default:
          throw Error(u(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((n = e.instance), (e.state.loading |= 4), ar(n, l.precedence, t));
    return e.instance;
  }
  function ar(t, e, l) {
    for (
      var n = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        i = n.length ? n[n.length - 1] : null,
        c = i,
        o = 0;
      o < n.length;
      o++
    ) {
      var y = n[o];
      if (y.dataset.precedence === e) c = y;
      else if (c !== i) break;
    }
    c
      ? c.parentNode.insertBefore(t, c.nextSibling)
      : ((e = l.nodeType === 9 ? l.head : l), e.insertBefore(t, e.firstChild));
  }
  function ws(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title));
  }
  function Gs(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity));
  }
  var ir = null;
  function D0(t, e, l) {
    if (ir === null) {
      var n = new Map(),
        i = (ir = new Map());
      i.set(l, n);
    } else ((i = ir), (n = i.get(l)), n || ((n = new Map()), i.set(l, n)));
    if (n.has(t)) return n;
    for (
      n.set(t, null), l = l.getElementsByTagName(t), i = 0;
      i < l.length;
      i++
    ) {
      var c = l[i];
      if (
        !(
          c[Ka] ||
          c[ne] ||
          (t === "link" && c.getAttribute("rel") === "stylesheet")
        ) &&
        c.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var o = c.getAttribute(e) || "";
        o = t + o;
        var y = n.get(o);
        y ? y.push(c) : n.set(o, [c]);
      }
    }
    return n;
  }
  function C0(t, e, l) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        l,
        e === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function O_(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        return e.rel === "stylesheet"
          ? ((t = e.disabled), typeof e.precedence == "string" && t == null)
          : !0;
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function R0(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function M_(t, e, l, n) {
    if (
      l.type === "stylesheet" &&
      (typeof n.media != "string" || matchMedia(n.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var i = Oa(n.href),
          c = e.querySelector(Di(i));
        if (c) {
          ((e = c._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (t.count++, (t = ur.bind(t)), e.then(t, t)),
            (l.state.loading |= 4),
            (l.instance = c),
            te(c));
          return;
        }
        ((c = e.ownerDocument || e),
          (n = O0(n)),
          (i = Ie.get(i)) && ws(n, i),
          (c = c.createElement("link")),
          te(c));
        var o = c;
        ((o._p = new Promise(function (y, b) {
          ((o.onload = y), (o.onerror = b));
        })),
          re(c, "link", n),
          (l.instance = c));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(l, e),
        (e = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (t.count++,
          (l = ur.bind(t)),
          e.addEventListener("load", l),
          e.addEventListener("error", l)));
    }
  }
  var Ls = 0;
  function D_(t, e) {
    return (
      t.stylesheets && t.count === 0 && cr(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (l) {
            var n = setTimeout(function () {
              if ((t.stylesheets && cr(t, t.stylesheets), t.unsuspend)) {
                var c = t.unsuspend;
                ((t.unsuspend = null), c());
              }
            }, 6e4 + e);
            0 < t.imgBytes && Ls === 0 && (Ls = 62500 * s_());
            var i = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && cr(t, t.stylesheets), t.unsuspend))
                ) {
                  var c = t.unsuspend;
                  ((t.unsuspend = null), c());
                }
              },
              (t.imgBytes > Ls ? 50 : 800) + e,
            );
            return (
              (t.unsuspend = l),
              function () {
                ((t.unsuspend = null), clearTimeout(n), clearTimeout(i));
              }
            );
          }
        : null
    );
  }
  function ur() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) cr(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        ((this.unsuspend = null), t());
      }
    }
  }
  var rr = null;
  function cr(t, e) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (rr = new Map()),
        e.forEach(C_, t),
        (rr = null),
        ur.call(t)));
  }
  function C_(t, e) {
    if (!(e.state.loading & 4)) {
      var l = rr.get(t);
      if (l) var n = l.get(null);
      else {
        ((l = new Map()), rr.set(t, l));
        for (
          var i = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            c = 0;
          c < i.length;
          c++
        ) {
          var o = i[c];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") &&
            (l.set(o.dataset.precedence, o), (n = o));
        }
        n && l.set(null, n);
      }
      ((i = e.instance),
        (o = i.getAttribute("data-precedence")),
        (c = l.get(o) || n),
        c === n && l.set(null, i),
        l.set(o, i),
        this.count++,
        (n = ur.bind(this)),
        i.addEventListener("load", n),
        i.addEventListener("error", n),
        c
          ? c.parentNode.insertBefore(i, c.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(i, t.firstChild)),
        (e.state.loading |= 4));
    }
  }
  var Ri = {
    $$typeof: Q,
    Provider: null,
    Consumer: null,
    _currentValue: P,
    _currentValue2: P,
    _threadCount: 0,
  };
  function R_(t, e, l, n, i, c, o, y, b) {
    ((this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Br(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Br(0)),
      (this.hiddenUpdates = Br(null)),
      (this.identifierPrefix = n),
      (this.onUncaughtError = i),
      (this.onCaughtError = c),
      (this.onRecoverableError = o),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = b),
      (this.incompleteTransitions = new Map()));
  }
  function U0(t, e, l, n, i, c, o, y, b, M, B, G) {
    return (
      (t = new R_(t, e, l, o, b, M, B, G, y)),
      (e = 1),
      c === !0 && (e |= 24),
      (c = Re(3, null, null, e)),
      (t.current = c),
      (c.stateNode = t),
      (e = Sc()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (c.memoizedState = { element: n, isDehydrated: l, cache: e }),
      Ec(c),
      t
    );
  }
  function H0(t) {
    return t ? ((t = ia), t) : ia;
  }
  function N0(t, e, l, n, i, c) {
    ((i = H0(i)),
      n.context === null ? (n.context = i) : (n.pendingContext = i),
      (n = Zl(e)),
      (n.payload = { element: l }),
      (c = c === void 0 ? null : c),
      c !== null && (n.callback = c),
      (l = Kl(t, n, e)),
      l !== null && (Se(l, t, e), si(l, t, e)));
  }
  function j0(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Xs(t, e) {
    (j0(t, e), (t = t.alternate) && j0(t, e));
  }
  function B0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = En(t, 67108864);
      (e !== null && Se(e, t, 67108864), Xs(t, 67108864));
    }
  }
  function q0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Be();
      e = qr(e);
      var l = En(t, e);
      (l !== null && Se(l, t, e), Xs(t, e));
    }
  }
  var sr = !0;
  function U_(t, e, l, n) {
    var i = R.T;
    R.T = null;
    var c = k.p;
    try {
      ((k.p = 2), Qs(t, e, l, n));
    } finally {
      ((k.p = c), (R.T = i));
    }
  }
  function H_(t, e, l, n) {
    var i = R.T;
    R.T = null;
    var c = k.p;
    try {
      ((k.p = 8), Qs(t, e, l, n));
    } finally {
      ((k.p = c), (R.T = i));
    }
  }
  function Qs(t, e, l, n) {
    if (sr) {
      var i = Vs(n);
      if (i === null) (Ds(t, e, n, fr, l), w0(t, n));
      else if (j_(i, t, e, l, n)) n.stopPropagation();
      else if ((w0(t, n), e & 4 && -1 < N_.indexOf(t))) {
        for (; i !== null;) {
          var c = Jn(i);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (((c = c.stateNode), c.current.memoizedState.isDehydrated)) {
                  var o = vn(c.pendingLanes);
                  if (o !== 0) {
                    var y = c;
                    for (y.pendingLanes |= 2, y.entangledLanes |= 2; o;) {
                      var b = 1 << (31 - De(o));
                      ((y.entanglements[1] |= b), (o &= ~b));
                    }
                    (fl(c), (Tt & 6) === 0 && ((Ku = Oe() + 500), zi(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((y = En(c, 2)), y !== null && Se(y, c, 2), Ju(), Xs(c, 2));
            }
          if (((c = Vs(n)), c === null && Ds(t, e, n, fr, l), c === i)) break;
          i = c;
        }
        i !== null && n.stopPropagation();
      } else Ds(t, e, n, null, l);
    }
  }
  function Vs(t) {
    return ((t = Kr(t)), Zs(t));
  }
  var fr = null;
  function Zs(t) {
    if (((fr = null), (t = kn(t)), t !== null)) {
      var e = f(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (((t = h(e)), t !== null)) return t;
          t = null;
        } else if (l === 31) {
          if (((t = m(e)), t !== null)) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ((fr = t), null);
  }
  function Y0(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (vg()) {
          case Zf:
            return 2;
          case Kf:
            return 8;
          case Ii:
          case Sg:
            return 32;
          case kf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ks = !1,
    nn = null,
    an = null,
    un = null,
    Ui = new Map(),
    Hi = new Map(),
    rn = [],
    N_ =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function w0(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        nn = null;
        break;
      case "dragenter":
      case "dragleave":
        an = null;
        break;
      case "mouseover":
      case "mouseout":
        un = null;
        break;
      case "pointerover":
      case "pointerout":
        Ui.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Hi.delete(e.pointerId);
    }
  }
  function Ni(t, e, l, n, i, c) {
    return t === null || t.nativeEvent !== c
      ? ((t = {
          blockedOn: e,
          domEventName: l,
          eventSystemFlags: n,
          nativeEvent: c,
          targetContainers: [i],
        }),
        e !== null && ((e = Jn(e)), e !== null && B0(e)),
        t)
      : ((t.eventSystemFlags |= n),
        (e = t.targetContainers),
        i !== null && e.indexOf(i) === -1 && e.push(i),
        t);
  }
  function j_(t, e, l, n, i) {
    switch (e) {
      case "focusin":
        return ((nn = Ni(nn, t, e, l, n, i)), !0);
      case "dragenter":
        return ((an = Ni(an, t, e, l, n, i)), !0);
      case "mouseover":
        return ((un = Ni(un, t, e, l, n, i)), !0);
      case "pointerover":
        var c = i.pointerId;
        return (Ui.set(c, Ni(Ui.get(c) || null, t, e, l, n, i)), !0);
      case "gotpointercapture":
        return (
          (c = i.pointerId),
          Hi.set(c, Ni(Hi.get(c) || null, t, e, l, n, i)),
          !0
        );
    }
    return !1;
  }
  function G0(t) {
    var e = kn(t.target);
    if (e !== null) {
      var l = f(e);
      if (l !== null) {
        if (((e = l.tag), e === 13)) {
          if (((e = h(l)), e !== null)) {
            ((t.blockedOn = e),
              If(t.priority, function () {
                q0(l);
              }));
            return;
          }
        } else if (e === 31) {
          if (((e = m(l)), e !== null)) {
            ((t.blockedOn = e),
              If(t.priority, function () {
                q0(l);
              }));
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function or(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length;) {
      var l = Vs(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(l.type, l);
        ((Zr = n), l.target.dispatchEvent(n), (Zr = null));
      } else return ((e = Jn(l)), e !== null && B0(e), (t.blockedOn = l), !1);
      e.shift();
    }
    return !0;
  }
  function L0(t, e, l) {
    or(t) && l.delete(e);
  }
  function B_() {
    ((Ks = !1),
      nn !== null && or(nn) && (nn = null),
      an !== null && or(an) && (an = null),
      un !== null && or(un) && (un = null),
      Ui.forEach(L0),
      Hi.forEach(L0));
  }
  function hr(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Ks ||
        ((Ks = !0),
        _.unstable_scheduleCallback(_.unstable_NormalPriority, B_)));
  }
  var dr = null;
  function X0(t) {
    dr !== t &&
      ((dr = t),
      _.unstable_scheduleCallback(_.unstable_NormalPriority, function () {
        dr === t && (dr = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e],
            n = t[e + 1],
            i = t[e + 2];
          if (typeof n != "function") {
            if (Zs(n || l) === null) continue;
            break;
          }
          var c = Jn(l);
          c !== null &&
            (t.splice(e, 3),
            (e -= 3),
            Vc(c, { pending: !0, data: i, method: l.method, action: n }, n, i));
        }
      }));
  }
  function Da(t) {
    function e(b) {
      return hr(b, t);
    }
    (nn !== null && hr(nn, t),
      an !== null && hr(an, t),
      un !== null && hr(un, t),
      Ui.forEach(e),
      Hi.forEach(e));
    for (var l = 0; l < rn.length; l++) {
      var n = rn[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < rn.length && ((l = rn[0]), l.blockedOn === null);)
      (G0(l), l.blockedOn === null && rn.shift());
    if (((l = (t.ownerDocument || t).$$reactFormReplay), l != null))
      for (n = 0; n < l.length; n += 3) {
        var i = l[n],
          c = l[n + 1],
          o = i[me] || null;
        if (typeof c == "function") o || X0(l);
        else if (o) {
          var y = null;
          if (c && c.hasAttribute("formAction")) {
            if (((i = c), (o = c[me] || null))) y = o.formAction;
            else if (Zs(i) !== null) continue;
          } else y = o.action;
          (typeof y == "function" ? (l[n + 1] = y) : (l.splice(n, 3), (n -= 3)),
            X0(l));
        }
      }
  }
  function Q0() {
    function t(c) {
      c.canIntercept &&
        c.info === "react-transition" &&
        c.intercept({
          handler: function () {
            return new Promise(function (o) {
              return (i = o);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function e() {
      (i !== null && (i(), (i = null)), n || setTimeout(l, 20));
    }
    function l() {
      if (!n && !navigation.transition) {
        var c = navigation.currentEntry;
        c &&
          c.url != null &&
          navigation.navigate(c.url, {
            state: c.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var n = !1,
        i = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", e),
        navigation.addEventListener("navigateerror", e),
        setTimeout(l, 100),
        function () {
          ((n = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", e),
            navigation.removeEventListener("navigateerror", e),
            i !== null && (i(), (i = null)));
        }
      );
    }
  }
  function ks(t) {
    this._internalRoot = t;
  }
  ((mr.prototype.render = ks.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(u(409));
      var l = e.current,
        n = Be();
      N0(l, n, t, e, null, null);
    }),
    (mr.prototype.unmount = ks.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          (N0(t.current, 2, null, t, null, null), Ju(), (e[Kn] = null));
        }
      }));
  function mr(t) {
    this._internalRoot = t;
  }
  mr.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = Pf();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < rn.length && e !== 0 && e < rn[l].priority; l++);
      (rn.splice(l, 0, t), l === 0 && G0(t));
    }
  };
  var V0 = a.version;
  if (V0 !== "19.2.3") throw Error(u(527, V0, "19.2.3"));
  k.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(u(188))
        : ((t = Object.keys(t).join(",")), Error(u(268, t)));
    return (
      (t = d(e)),
      (t = t !== null ? p(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var q_ = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: R,
    reconcilerVersion: "19.2.3",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var gr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!gr.isDisabled && gr.supportsFiber)
      try {
        ((Qa = gr.inject(q_)), (Me = gr));
      } catch {}
  }
  return (
    (Bi.createRoot = function (t, e) {
      if (!s(t)) throw Error(u(299));
      var l = !1,
        n = "",
        i = $h,
        c = Ph,
        o = Ih;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (l = !0),
          e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (i = e.onUncaughtError),
          e.onCaughtError !== void 0 && (c = e.onCaughtError),
          e.onRecoverableError !== void 0 && (o = e.onRecoverableError)),
        (e = U0(t, 1, !1, null, null, l, n, null, i, c, o, Q0)),
        (t[Kn] = e.current),
        Ms(t),
        new ks(e)
      );
    }),
    (Bi.hydrateRoot = function (t, e, l) {
      if (!s(t)) throw Error(u(299));
      var n = !1,
        i = "",
        c = $h,
        o = Ph,
        y = Ih,
        b = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (n = !0),
          l.identifierPrefix !== void 0 && (i = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (c = l.onUncaughtError),
          l.onCaughtError !== void 0 && (o = l.onCaughtError),
          l.onRecoverableError !== void 0 && (y = l.onRecoverableError),
          l.formState !== void 0 && (b = l.formState)),
        (e = U0(t, 1, !0, e, l ?? null, n, i, b, c, o, y, Q0)),
        (e.context = H0(null)),
        (l = e.current),
        (n = Be()),
        (n = qr(n)),
        (i = Zl(n)),
        (i.callback = null),
        Kl(l, i, n),
        (l = n),
        (e.current.lanes = l),
        Za(e, l),
        fl(e),
        (t[Kn] = e.current),
        Ms(t),
        new mr(e)
      );
    }),
    (Bi.version = "19.2.3"),
    Bi
  );
}
var tm;
function k_() {
  if (tm) return Ws.exports;
  tm = 1;
  function _() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (a) {
        console.error(a);
      }
  }
  return (_(), (Ws.exports = K_()), Ws.exports);
}
var J_ = k_();
function F_(_) {
  const a = lt.useRef(null),
    r = lt.useRef({ x: 0, y: 0 }),
    u = lt.useRef({ x: 0, y: 0 }),
    s = lt.useRef("default"),
    f = lt.useRef(0);
  return (
    lt.useEffect(() => {
      if ("ontouchstart" in window || navigator.maxTouchPoints > 0) return;
      const g = a.current;
      if (!g) return;
      const d = (w) => {
          u.current = { x: w.clientX, y: w.clientY };
        },
        p = () => {
          s.current = "hover";
        },
        v = () => {
          s.current = "default";
        },
        x = () => {
          document
            .querySelectorAll('a, button, [role="button"], input, textarea')
            .forEach((L) => {
              (L.addEventListener("mouseenter", p),
                L.addEventListener("mouseleave", v));
            });
        },
        z = () => {
          g &&
            (g.style.transform = `translate(${r.current.x}px, ${r.current.y}px) scale(0.8)`);
        },
        C = () => {
          if (g) {
            const w = s.current === "hover" ? 1.5 : 1;
            g.style.transform = `translate(${r.current.x}px, ${r.current.y}px) scale(${w})`;
          }
        },
        S = () => {
          const w = s.current === "aboutme" ? 0.1 : 0.15;
          if (
            ((r.current.x += (u.current.x - r.current.x) * w),
            (r.current.y += (u.current.y - r.current.y) * w),
            g)
          ) {
            const L =
                s.current === "hover" ? 1.5 : s.current === "aboutme" ? 0.6 : 1,
              Q = s.current === "aboutme" ? 7 : 12;
            ((g.style.width = `${Q}px`),
              (g.style.height = `${Q}px`),
              (g.style.border =
                s.current === "aboutme" ? "none" : "1px solid #FFFFFF"),
              (g.style.background =
                s.current === "aboutme"
                  ? "#666666"
                  : s.current === "hover"
                    ? "rgba(46, 109, 122, 0.3)"
                    : "transparent"),
              (g.style.transform = `translate(${r.current.x - Q / 2}px, ${r.current.y - Q / 2}px) scale(${L})`));
          }
          f.current = requestAnimationFrame(S);
        };
      (document.addEventListener("mousemove", d),
        document.addEventListener("mousedown", z),
        document.addEventListener("mouseup", C),
        x());
      const H = new MutationObserver(x);
      return (
        H.observe(document.body, { childList: !0, subtree: !0 }),
        (f.current = requestAnimationFrame(S)),
        () => {
          (document.removeEventListener("mousemove", d),
            document.removeEventListener("mousedown", z),
            document.removeEventListener("mouseup", C),
            cancelAnimationFrame(f.current),
            H.disconnect());
        }
      );
    }, []),
    lt.useEffect(() => {
      const m = document.getElementById("about");
      if (!m) return;
      const g = new IntersectionObserver(
        ([d]) => {
          d.isIntersecting ? (s.current = "aboutme") : (s.current = "default");
        },
        { threshold: 0.3 },
      );
      return (g.observe(m), () => g.disconnect());
    }, []),
    typeof window < "u" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0)
      ? null
      : j.jsx("div", {
          "code-path": "src/components/CustomCursor.tsx:104:5",
          ref: a,
          style: {
            position: "fixed",
            top: 0,
            left: 0,
            width: 12,
            height: 12,
            borderRadius: "50%",
            border: "1px solid #FFFFFF",
            background: "transparent",
            pointerEvents: "none",
            zIndex: 9999,
            transition: "width 0.3s, height 0.3s, border 0.3s, background 0.3s",
            mixBlendMode: "difference",
          },
        })
  );
}
function Hl(_) {
  if (_ === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return _;
}
function Sm(_, a) {
  ((_.prototype = Object.create(a.prototype)),
    (_.prototype.constructor = _),
    (_.__proto__ = a));
}
var Le = {
    autoSleep: 120,
    force3D: "auto",
    nullTargetWarn: 1,
    units: { lineHeight: "" },
  },
  Qi = { duration: 0.5, overwrite: !1, delay: 0 },
  zf,
  ce,
  qt,
  ll = 1e8,
  Ht = 1 / ll,
  ff = Math.PI * 2,
  W_ = ff / 4,
  $_ = 0,
  bm = Math.sqrt,
  P_ = Math.cos,
  I_ = Math.sin,
  le = function (a) {
    return typeof a == "string";
  },
  Qt = function (a) {
    return typeof a == "function";
  },
  jl = function (a) {
    return typeof a == "number";
  },
  Af = function (a) {
    return typeof a > "u";
  },
  ml = function (a) {
    return typeof a == "object";
  },
  xe = function (a) {
    return a !== !1;
  },
  Of = function () {
    return typeof window < "u";
  },
  _r = function (a) {
    return Qt(a) || le(a);
  },
  xm =
    (typeof ArrayBuffer == "function" && ArrayBuffer.isView) || function () {},
  oe = Array.isArray,
  tp = /random\([^)]+\)/g,
  ep = /,\s*/g,
  em = /(?:-?\.?\d|\.)+/gi,
  Tm = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
  Ua = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
  tf = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
  Em = /[+-]=-?[.\d]+/,
  lp = /[^,'"\[\]\s]+/gi,
  np = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
  wt,
  ol,
  of,
  Mf,
  Xe = {},
  Sr = {},
  zm,
  Am = function (a) {
    return (Sr = qa(a, Xe)) && Ae;
  },
  Df = function (a, r) {
    return console.warn(
      "Invalid property",
      a,
      "set to",
      r,
      "Missing plugin? gsap.registerPlugin()",
    );
  },
  Vi = function (a, r) {
    return !r && console.warn(a);
  },
  Om = function (a, r) {
    return (a && (Xe[a] = r) && Sr && (Sr[a] = r)) || Xe;
  },
  Zi = function () {
    return 0;
  },
  ap = { suppressEvents: !0, isStart: !0, kill: !1 },
  pr = { suppressEvents: !0, kill: !1 },
  ip = { suppressEvents: !0 },
  Cf = {},
  hn = [],
  hf = {},
  Mm,
  qe = {},
  ef = {},
  lm = 30,
  yr = [],
  Rf = "",
  Uf = function (a) {
    var r = a[0],
      u,
      s;
    if ((ml(r) || Qt(r) || (a = [a]), !(u = (r._gsap || {}).harness))) {
      for (s = yr.length; s-- && !yr[s].targetTest(r););
      u = yr[s];
    }
    for (s = a.length; s--;)
      (a[s] && (a[s]._gsap || (a[s]._gsap = new Wm(a[s], u)))) ||
        a.splice(s, 1);
    return a;
  },
  Ln = function (a) {
    return a._gsap || Uf(nl(a))[0]._gsap;
  },
  Dm = function (a, r, u) {
    return (u = a[r]) && Qt(u)
      ? a[r]()
      : (Af(u) && a.getAttribute && a.getAttribute(r)) || u;
  },
  Te = function (a, r) {
    return (a = a.split(",")).forEach(r) || a;
  },
  kt = function (a) {
    return Math.round(a * 1e5) / 1e5 || 0;
  },
  Yt = function (a) {
    return Math.round(a * 1e7) / 1e7 || 0;
  },
  Na = function (a, r) {
    var u = r.charAt(0),
      s = parseFloat(r.substr(2));
    return (
      (a = parseFloat(a)),
      u === "+" ? a + s : u === "-" ? a - s : u === "*" ? a * s : a / s
    );
  },
  up = function (a, r) {
    for (var u = r.length, s = 0; a.indexOf(r[s]) < 0 && ++s < u;);
    return s < u;
  },
  br = function () {
    var a = hn.length,
      r = hn.slice(0),
      u,
      s;
    for (hf = {}, hn.length = 0, u = 0; u < a; u++)
      ((s = r[u]),
        s && s._lazy && (s.render(s._lazy[0], s._lazy[1], !0)._lazy = 0));
  },
  Hf = function (a) {
    return !!(a._initted || a._startAt || a.add);
  },
  Cm = function (a, r, u, s) {
    (hn.length && !ce && br(),
      a.render(r, u, !!(ce && r < 0 && Hf(a))),
      hn.length && !ce && br());
  },
  Rm = function (a) {
    var r = parseFloat(a);
    return (r || r === 0) && (a + "").match(lp).length < 2
      ? r
      : le(a)
        ? a.trim()
        : a;
  },
  Um = function (a) {
    return a;
  },
  Qe = function (a, r) {
    for (var u in r) u in a || (a[u] = r[u]);
    return a;
  },
  rp = function (a) {
    return function (r, u) {
      for (var s in u)
        s in r || (s === "duration" && a) || s === "ease" || (r[s] = u[s]);
    };
  },
  qa = function (a, r) {
    for (var u in r) a[u] = r[u];
    return a;
  },
  nm = function _(a, r) {
    for (var u in r)
      u !== "__proto__" &&
        u !== "constructor" &&
        u !== "prototype" &&
        (a[u] = ml(r[u]) ? _(a[u] || (a[u] = {}), r[u]) : r[u]);
    return a;
  },
  xr = function (a, r) {
    var u = {},
      s;
    for (s in a) s in r || (u[s] = a[s]);
    return u;
  },
  Gi = function (a) {
    var r = a.parent || wt,
      u = a.keyframes ? rp(oe(a.keyframes)) : Qe;
    if (xe(a.inherit))
      for (; r;) (u(a, r.vars.defaults), (r = r.parent || r._dp));
    return a;
  },
  cp = function (a, r) {
    for (var u = a.length, s = u === r.length; s && u-- && a[u] === r[u];);
    return u < 0;
  },
  Hm = function (a, r, u, s, f) {
    var h = a[s],
      m;
    if (f) for (m = r[f]; h && h[f] > m;) h = h._prev;
    return (
      h ? ((r._next = h._next), (h._next = r)) : ((r._next = a[u]), (a[u] = r)),
      r._next ? (r._next._prev = r) : (a[s] = r),
      (r._prev = h),
      (r.parent = r._dp = a),
      r
    );
  },
  Or = function (a, r, u, s) {
    (u === void 0 && (u = "_first"), s === void 0 && (s = "_last"));
    var f = r._prev,
      h = r._next;
    (f ? (f._next = h) : a[u] === r && (a[u] = h),
      h ? (h._prev = f) : a[s] === r && (a[s] = f),
      (r._next = r._prev = r.parent = null));
  },
  mn = function (a, r) {
    (a.parent &&
      (!r || a.parent.autoRemoveChildren) &&
      a.parent.remove &&
      a.parent.remove(a),
      (a._act = 0));
  },
  Xn = function (a, r) {
    if (a && (!r || r._end > a._dur || r._start < 0))
      for (var u = a; u;) ((u._dirty = 1), (u = u.parent));
    return a;
  },
  sp = function (a) {
    for (var r = a.parent; r && r.parent;)
      ((r._dirty = 1), r.totalDuration(), (r = r.parent));
    return a;
  },
  df = function (a, r, u, s) {
    return (
      a._startAt &&
      (ce
        ? a._startAt.revert(pr)
        : (a.vars.immediateRender && !a.vars.autoRevert) ||
          a._startAt.render(r, !0, s))
    );
  },
  fp = function _(a) {
    return !a || (a._ts && _(a.parent));
  },
  am = function (a) {
    return a._repeat ? Ya(a._tTime, (a = a.duration() + a._rDelay)) * a : 0;
  },
  Ya = function (a, r) {
    var u = Math.floor((a = Yt(a / r)));
    return a && u === a ? u - 1 : u;
  },
  Tr = function (a, r) {
    return (
      (a - r._start) * r._ts +
      (r._ts >= 0 ? 0 : r._dirty ? r.totalDuration() : r._tDur)
    );
  },
  Mr = function (a) {
    return (a._end = Yt(
      a._start + (a._tDur / Math.abs(a._ts || a._rts || Ht) || 0),
    ));
  },
  Dr = function (a, r) {
    var u = a._dp;
    return (
      u &&
        u.smoothChildTiming &&
        a._ts &&
        ((a._start = Yt(
          u._time -
            (a._ts > 0
              ? r / a._ts
              : ((a._dirty ? a.totalDuration() : a._tDur) - r) / -a._ts),
        )),
        Mr(a),
        u._dirty || Xn(u, a)),
      a
    );
  },
  Nm = function (a, r) {
    var u;
    if (
      ((r._time ||
        (!r._dur && r._initted) ||
        (r._start < a._time && (r._dur || !r.add))) &&
        ((u = Tr(a.rawTime(), r)),
        (!r._dur || $i(0, r.totalDuration(), u) - r._tTime > Ht) &&
          r.render(u, !0)),
      Xn(a, r)._dp && a._initted && a._time >= a._dur && a._ts)
    ) {
      if (a._dur < a.duration())
        for (u = a; u._dp;)
          (u.rawTime() >= 0 && u.totalTime(u._tTime), (u = u._dp));
      a._zTime = -Ht;
    }
  },
  hl = function (a, r, u, s) {
    return (
      r.parent && mn(r),
      (r._start = Yt(
        (jl(u) ? u : u || a !== wt ? tl(a, u, r) : a._time) + r._delay,
      )),
      (r._end = Yt(
        r._start + (r.totalDuration() / Math.abs(r.timeScale()) || 0),
      )),
      Hm(a, r, "_first", "_last", a._sort ? "_start" : 0),
      mf(r) || (a._recent = r),
      s || Nm(a, r),
      a._ts < 0 && Dr(a, a._tTime),
      a
    );
  },
  jm = function (a, r) {
    return (
      (Xe.ScrollTrigger || Df("scrollTrigger", r)) &&
      Xe.ScrollTrigger.create(r, a)
    );
  },
  Bm = function (a, r, u, s, f) {
    if ((jf(a, r, f), !a._initted)) return 1;
    if (
      !u &&
      a._pt &&
      !ce &&
      ((a._dur && a.vars.lazy !== !1) || (!a._dur && a.vars.lazy)) &&
      Mm !== Ye.frame
    )
      return (hn.push(a), (a._lazy = [f, s]), 1);
  },
  op = function _(a) {
    var r = a.parent;
    return r && r._ts && r._initted && !r._lock && (r.rawTime() < 0 || _(r));
  },
  mf = function (a) {
    var r = a.data;
    return r === "isFromStart" || r === "isStart";
  },
  hp = function (a, r, u, s) {
    var f = a.ratio,
      h =
        r < 0 ||
        (!r &&
          ((!a._start && op(a) && !(!a._initted && mf(a))) ||
            ((a._ts < 0 || a._dp._ts < 0) && !mf(a))))
          ? 0
          : 1,
      m = a._rDelay,
      g = 0,
      d,
      p,
      v;
    if (
      (m &&
        a._repeat &&
        ((g = $i(0, a._tDur, r)),
        (p = Ya(g, m)),
        a._yoyo && p & 1 && (h = 1 - h),
        p !== Ya(a._tTime, m) &&
          ((f = 1 - h), a.vars.repeatRefresh && a._initted && a.invalidate())),
      h !== f || ce || s || a._zTime === Ht || (!r && a._zTime))
    ) {
      if (!a._initted && Bm(a, r, s, u, g)) return;
      for (
        v = a._zTime,
          a._zTime = r || (u ? Ht : 0),
          u || (u = r && !v),
          a.ratio = h,
          a._from && (h = 1 - h),
          a._time = 0,
          a._tTime = g,
          d = a._pt;
        d;
      )
        (d.r(h, d.d), (d = d._next));
      (r < 0 && df(a, r, u, !0),
        a._onUpdate && !u && we(a, "onUpdate"),
        g && a._repeat && !u && a.parent && we(a, "onRepeat"),
        (r >= a._tDur || r < 0) &&
          a.ratio === h &&
          (h && mn(a, 1),
          !u &&
            !ce &&
            (we(a, h ? "onComplete" : "onReverseComplete", !0),
            a._prom && a._prom())));
    } else a._zTime || (a._zTime = r);
  },
  dp = function (a, r, u) {
    var s;
    if (u > r)
      for (s = a._first; s && s._start <= u;) {
        if (s.data === "isPause" && s._start > r) return s;
        s = s._next;
      }
    else
      for (s = a._last; s && s._start >= u;) {
        if (s.data === "isPause" && s._start < r) return s;
        s = s._prev;
      }
  },
  wa = function (a, r, u, s) {
    var f = a._repeat,
      h = Yt(r) || 0,
      m = a._tTime / a._tDur;
    return (
      m && !s && (a._time *= h / a._dur),
      (a._dur = h),
      (a._tDur = f ? (f < 0 ? 1e10 : Yt(h * (f + 1) + a._rDelay * f)) : h),
      m > 0 && !s && Dr(a, (a._tTime = a._tDur * m)),
      a.parent && Mr(a),
      u || Xn(a.parent, a),
      a
    );
  },
  im = function (a) {
    return a instanceof be ? Xn(a) : wa(a, a._dur);
  },
  mp = { _start: 0, endTime: Zi, totalDuration: Zi },
  tl = function _(a, r, u) {
    var s = a.labels,
      f = a._recent || mp,
      h = a.duration() >= ll ? f.endTime(!1) : a._dur,
      m,
      g,
      d;
    return le(r) && (isNaN(r) || r in s)
      ? ((g = r.charAt(0)),
        (d = r.substr(-1) === "%"),
        (m = r.indexOf("=")),
        g === "<" || g === ">"
          ? (m >= 0 && (r = r.replace(/=/, "")),
            (g === "<" ? f._start : f.endTime(f._repeat >= 0)) +
              (parseFloat(r.substr(1)) || 0) *
                (d ? (m < 0 ? f : u).totalDuration() / 100 : 1))
          : m < 0
            ? (r in s || (s[r] = h), s[r])
            : ((g = parseFloat(r.charAt(m - 1) + r.substr(m + 1))),
              d && u && (g = (g / 100) * (oe(u) ? u[0] : u).totalDuration()),
              m > 1 ? _(a, r.substr(0, m - 1), u) + g : h + g))
      : r == null
        ? h
        : +r;
  },
  Li = function (a, r, u) {
    var s = jl(r[1]),
      f = (s ? 2 : 1) + (a < 2 ? 0 : 1),
      h = r[f],
      m,
      g;
    if ((s && (h.duration = r[1]), (h.parent = u), a)) {
      for (m = h, g = u; g && !("immediateRender" in m);)
        ((m = g.vars.defaults || {}), (g = xe(g.vars.inherit) && g.parent));
      ((h.immediateRender = xe(m.immediateRender)),
        a < 2 ? (h.runBackwards = 1) : (h.startAt = r[f - 1]));
    }
    return new Pt(r[0], h, r[f + 1]);
  },
  pn = function (a, r) {
    return a || a === 0 ? r(a) : r;
  },
  $i = function (a, r, u) {
    return u < a ? a : u > r ? r : u;
  },
  fe = function (a, r) {
    return !le(a) || !(r = np.exec(a)) ? "" : r[1];
  },
  gp = function (a, r, u) {
    return pn(u, function (s) {
      return $i(a, r, s);
    });
  },
  gf = [].slice,
  qm = function (a, r) {
    return (
      a &&
      ml(a) &&
      "length" in a &&
      ((!r && !a.length) || (a.length - 1 in a && ml(a[0]))) &&
      !a.nodeType &&
      a !== ol
    );
  },
  _p = function (a, r, u) {
    return (
      u === void 0 && (u = []),
      a.forEach(function (s) {
        var f;
        return (le(s) && !r) || qm(s, 1)
          ? (f = u).push.apply(f, nl(s))
          : u.push(s);
      }) || u
    );
  },
  nl = function (a, r, u) {
    return qt && !r && qt.selector
      ? qt.selector(a)
      : le(a) && !u && (of || !Ga())
        ? gf.call((r || Mf).querySelectorAll(a), 0)
        : oe(a)
          ? _p(a, u)
          : qm(a)
            ? gf.call(a, 0)
            : a
              ? [a]
              : [];
  },
  _f = function (a) {
    return (
      (a = nl(a)[0] || Vi("Invalid scope") || {}),
      function (r) {
        var u = a.current || a.nativeElement || a;
        return nl(
          r,
          u.querySelectorAll
            ? u
            : u === a
              ? Vi("Invalid scope") || Mf.createElement("div")
              : a,
        );
      }
    );
  },
  Ym = function (a) {
    return a.sort(function () {
      return 0.5 - Math.random();
    });
  },
  wm = function (a) {
    if (Qt(a)) return a;
    var r = ml(a) ? a : { each: a },
      u = Qn(r.ease),
      s = r.from || 0,
      f = parseFloat(r.base) || 0,
      h = {},
      m = s > 0 && s < 1,
      g = isNaN(s) || m,
      d = r.axis,
      p = s,
      v = s;
    return (
      le(s)
        ? (p = v = { center: 0.5, edges: 0.5, end: 1 }[s] || 0)
        : !m && g && ((p = s[0]), (v = s[1])),
      function (x, z, C) {
        var S = (C || r).length,
          H = h[S],
          w,
          L,
          Q,
          Z,
          X,
          V,
          N,
          K,
          J;
        if (!H) {
          if (((J = r.grid === "auto" ? 0 : (r.grid || [1, ll])[1]), !J)) {
            for (
              N = -ll;
              N < (N = C[J++].getBoundingClientRect().left) && J < S;
            );
            J < S && J--;
          }
          for (
            H = h[S] = [],
              w = g ? Math.min(J, S) * p - 0.5 : s % J,
              L = J === ll ? 0 : g ? (S * v) / J - 0.5 : (s / J) | 0,
              N = 0,
              K = ll,
              V = 0;
            V < S;
            V++
          )
            ((Q = (V % J) - w),
              (Z = L - ((V / J) | 0)),
              (H[V] = X = d ? Math.abs(d === "y" ? Z : Q) : bm(Q * Q + Z * Z)),
              X > N && (N = X),
              X < K && (K = X));
          (s === "random" && Ym(H),
            (H.max = N - K),
            (H.min = K),
            (H.v = S =
              (parseFloat(r.amount) ||
                parseFloat(r.each) *
                  (J > S
                    ? S - 1
                    : d
                      ? d === "y"
                        ? S / J
                        : J
                      : Math.max(J, S / J)) ||
                0) * (s === "edges" ? -1 : 1)),
            (H.b = S < 0 ? f - S : f),
            (H.u = fe(r.amount || r.each) || 0),
            (u = u && S < 0 ? Dp(u) : u));
        }
        return (
          (S = (H[x] - H.min) / H.max || 0),
          Yt(H.b + (u ? u(S) : S) * H.v) + H.u
        );
      }
    );
  },
  pf = function (a) {
    var r = Math.pow(10, ((a + "").split(".")[1] || "").length);
    return function (u) {
      var s = Yt(Math.round(parseFloat(u) / a) * a * r);
      return (s - (s % 1)) / r + (jl(u) ? 0 : fe(u));
    };
  },
  Gm = function (a, r) {
    var u = oe(a),
      s,
      f;
    return (
      !u &&
        ml(a) &&
        ((s = u = a.radius || ll),
        a.values
          ? ((a = nl(a.values)), (f = !jl(a[0])) && (s *= s))
          : (a = pf(a.increment))),
      pn(
        r,
        u
          ? Qt(a)
            ? function (h) {
                return ((f = a(h)), Math.abs(f - h) <= s ? f : h);
              }
            : function (h) {
                for (
                  var m = parseFloat(f ? h.x : h),
                    g = parseFloat(f ? h.y : 0),
                    d = ll,
                    p = 0,
                    v = a.length,
                    x,
                    z;
                  v--;
                )
                  (f
                    ? ((x = a[v].x - m), (z = a[v].y - g), (x = x * x + z * z))
                    : (x = Math.abs(a[v] - m)),
                    x < d && ((d = x), (p = v)));
                return (
                  (p = !s || d <= s ? a[p] : h),
                  f || p === h || jl(h) ? p : p + fe(h)
                );
              }
          : pf(a),
      )
    );
  },
  Lm = function (a, r, u, s) {
    return pn(oe(a) ? !r : u === !0 ? !!(u = 0) : !s, function () {
      return oe(a)
        ? a[~~(Math.random() * a.length)]
        : (u = u || 1e-5) &&
            (s = u < 1 ? Math.pow(10, (u + "").length - 2) : 1) &&
            Math.floor(
              Math.round((a - u / 2 + Math.random() * (r - a + u * 0.99)) / u) *
                u *
                s,
            ) / s;
    });
  },
  pp = function () {
    for (var a = arguments.length, r = new Array(a), u = 0; u < a; u++)
      r[u] = arguments[u];
    return function (s) {
      return r.reduce(function (f, h) {
        return h(f);
      }, s);
    };
  },
  yp = function (a, r) {
    return function (u) {
      return a(parseFloat(u)) + (r || fe(u));
    };
  },
  vp = function (a, r, u) {
    return Qm(a, r, 0, 1, u);
  },
  Xm = function (a, r, u) {
    return pn(u, function (s) {
      return a[~~r(s)];
    });
  },
  Sp = function _(a, r, u) {
    var s = r - a;
    return oe(a)
      ? Xm(a, _(0, a.length), r)
      : pn(u, function (f) {
          return ((s + ((f - a) % s)) % s) + a;
        });
  },
  bp = function _(a, r, u) {
    var s = r - a,
      f = s * 2;
    return oe(a)
      ? Xm(a, _(0, a.length - 1), r)
      : pn(u, function (h) {
          return ((h = (f + ((h - a) % f)) % f || 0), a + (h > s ? f - h : h));
        });
  },
  Ki = function (a) {
    return a.replace(tp, function (r) {
      var u = r.indexOf("[") + 1,
        s = r.substring(u || 7, u ? r.indexOf("]") : r.length - 1).split(ep);
      return Lm(u ? s : +s[0], u ? 0 : +s[1], +s[2] || 1e-5);
    });
  },
  Qm = function (a, r, u, s, f) {
    var h = r - a,
      m = s - u;
    return pn(f, function (g) {
      return u + (((g - a) / h) * m || 0);
    });
  },
  xp = function _(a, r, u, s) {
    var f = isNaN(a + r)
      ? 0
      : function (z) {
          return (1 - z) * a + z * r;
        };
    if (!f) {
      var h = le(a),
        m = {},
        g,
        d,
        p,
        v,
        x;
      if ((u === !0 && (s = 1) && (u = null), h))
        ((a = { p: a }), (r = { p: r }));
      else if (oe(a) && !oe(r)) {
        for (p = [], v = a.length, x = v - 2, d = 1; d < v; d++)
          p.push(_(a[d - 1], a[d]));
        (v--,
          (f = function (C) {
            C *= v;
            var S = Math.min(x, ~~C);
            return p[S](C - S);
          }),
          (u = r));
      } else s || (a = qa(oe(a) ? [] : {}, a));
      if (!p) {
        for (g in r) Nf.call(m, a, g, "get", r[g]);
        f = function (C) {
          return Yf(C, m) || (h ? a.p : a);
        };
      }
    }
    return pn(u, f);
  },
  um = function (a, r, u) {
    var s = a.labels,
      f = ll,
      h,
      m,
      g;
    for (h in s)
      ((m = s[h] - r),
        m < 0 == !!u && m && f > (m = Math.abs(m)) && ((g = h), (f = m)));
    return g;
  },
  we = function (a, r, u) {
    var s = a.vars,
      f = s[r],
      h = qt,
      m = a._ctx,
      g,
      d,
      p;
    if (f)
      return (
        (g = s[r + "Params"]),
        (d = s.callbackScope || a),
        u && hn.length && br(),
        m && (qt = m),
        (p = g ? f.apply(d, g) : f.call(d)),
        (qt = h),
        p
      );
  },
  Yi = function (a) {
    return (
      mn(a),
      a.scrollTrigger && a.scrollTrigger.kill(!!ce),
      a.progress() < 1 && we(a, "onInterrupt"),
      a
    );
  },
  Ha,
  Vm = [],
  Zm = function (a) {
    if (a)
      if (((a = (!a.name && a.default) || a), Of() || a.headless)) {
        var r = a.name,
          u = Qt(a),
          s =
            r && !u && a.init
              ? function () {
                  this._props = [];
                }
              : a,
          f = {
            init: Zi,
            render: Yf,
            add: Nf,
            kill: wp,
            modifier: Yp,
            rawVars: 0,
          },
          h = {
            targetTest: 0,
            get: 0,
            getSetter: qf,
            aliases: {},
            register: 0,
          };
        if ((Ga(), a !== s)) {
          if (qe[r]) return;
          (Qe(s, Qe(xr(a, f), h)),
            qa(s.prototype, qa(f, xr(a, h))),
            (qe[(s.prop = r)] = s),
            a.targetTest && (yr.push(s), (Cf[r] = 1)),
            (r =
              (r === "css" ? "CSS" : r.charAt(0).toUpperCase() + r.substr(1)) +
              "Plugin"));
        }
        (Om(r, s), a.register && a.register(Ae, s, Ee));
      } else Vm.push(a);
  },
  Ut = 255,
  wi = {
    aqua: [0, Ut, Ut],
    lime: [0, Ut, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, Ut],
    navy: [0, 0, 128],
    white: [Ut, Ut, Ut],
    olive: [128, 128, 0],
    yellow: [Ut, Ut, 0],
    orange: [Ut, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [Ut, 0, 0],
    pink: [Ut, 192, 203],
    cyan: [0, Ut, Ut],
    transparent: [Ut, Ut, Ut, 0],
  },
  lf = function (a, r, u) {
    return (
      (a += a < 0 ? 1 : a > 1 ? -1 : 0),
      ((a * 6 < 1
        ? r + (u - r) * a * 6
        : a < 0.5
          ? u
          : a * 3 < 2
            ? r + (u - r) * (2 / 3 - a) * 6
            : r) *
        Ut +
        0.5) |
        0
    );
  },
  Km = function (a, r, u) {
    var s = a ? (jl(a) ? [a >> 16, (a >> 8) & Ut, a & Ut] : 0) : wi.black,
      f,
      h,
      m,
      g,
      d,
      p,
      v,
      x,
      z,
      C;
    if (!s) {
      if ((a.substr(-1) === "," && (a = a.substr(0, a.length - 1)), wi[a]))
        s = wi[a];
      else if (a.charAt(0) === "#") {
        if (
          (a.length < 6 &&
            ((f = a.charAt(1)),
            (h = a.charAt(2)),
            (m = a.charAt(3)),
            (a =
              "#" +
              f +
              f +
              h +
              h +
              m +
              m +
              (a.length === 5 ? a.charAt(4) + a.charAt(4) : ""))),
          a.length === 9)
        )
          return (
            (s = parseInt(a.substr(1, 6), 16)),
            [s >> 16, (s >> 8) & Ut, s & Ut, parseInt(a.substr(7), 16) / 255]
          );
        ((a = parseInt(a.substr(1), 16)),
          (s = [a >> 16, (a >> 8) & Ut, a & Ut]));
      } else if (a.substr(0, 3) === "hsl") {
        if (((s = C = a.match(em)), !r))
          ((g = (+s[0] % 360) / 360),
            (d = +s[1] / 100),
            (p = +s[2] / 100),
            (h = p <= 0.5 ? p * (d + 1) : p + d - p * d),
            (f = p * 2 - h),
            s.length > 3 && (s[3] *= 1),
            (s[0] = lf(g + 1 / 3, f, h)),
            (s[1] = lf(g, f, h)),
            (s[2] = lf(g - 1 / 3, f, h)));
        else if (~a.indexOf("="))
          return ((s = a.match(Tm)), u && s.length < 4 && (s[3] = 1), s);
      } else s = a.match(em) || wi.transparent;
      s = s.map(Number);
    }
    return (
      r &&
        !C &&
        ((f = s[0] / Ut),
        (h = s[1] / Ut),
        (m = s[2] / Ut),
        (v = Math.max(f, h, m)),
        (x = Math.min(f, h, m)),
        (p = (v + x) / 2),
        v === x
          ? (g = d = 0)
          : ((z = v - x),
            (d = p > 0.5 ? z / (2 - v - x) : z / (v + x)),
            (g =
              v === f
                ? (h - m) / z + (h < m ? 6 : 0)
                : v === h
                  ? (m - f) / z + 2
                  : (f - h) / z + 4),
            (g *= 60)),
        (s[0] = ~~(g + 0.5)),
        (s[1] = ~~(d * 100 + 0.5)),
        (s[2] = ~~(p * 100 + 0.5))),
      u && s.length < 4 && (s[3] = 1),
      s
    );
  },
  km = function (a) {
    var r = [],
      u = [],
      s = -1;
    return (
      a.split(dn).forEach(function (f) {
        var h = f.match(Ua) || [];
        (r.push.apply(r, h), u.push((s += h.length + 1)));
      }),
      (r.c = u),
      r
    );
  },
  rm = function (a, r, u) {
    var s = "",
      f = (a + s).match(dn),
      h = r ? "hsla(" : "rgba(",
      m = 0,
      g,
      d,
      p,
      v;
    if (!f) return a;
    if (
      ((f = f.map(function (x) {
        return (
          (x = Km(x, r, 1)) &&
          h +
            (r ? x[0] + "," + x[1] + "%," + x[2] + "%," + x[3] : x.join(",")) +
            ")"
        );
      })),
      u && ((p = km(a)), (g = u.c), g.join(s) !== p.c.join(s)))
    )
      for (d = a.replace(dn, "1").split(Ua), v = d.length - 1; m < v; m++)
        s +=
          d[m] +
          (~g.indexOf(m)
            ? f.shift() || h + "0,0,0,0)"
            : (p.length ? p : f.length ? f : u).shift());
    if (!d)
      for (d = a.split(dn), v = d.length - 1; m < v; m++) s += d[m] + f[m];
    return s + d[v];
  },
  dn = (function () {
    var _ =
        "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",
      a;
    for (a in wi) _ += "|" + a + "\\b";
    return new RegExp(_ + ")", "gi");
  })(),
  Tp = /hsl[a]?\(/,
  Jm = function (a) {
    var r = a.join(" "),
      u;
    if (((dn.lastIndex = 0), dn.test(r)))
      return (
        (u = Tp.test(r)),
        (a[1] = rm(a[1], u)),
        (a[0] = rm(a[0], u, km(a[1]))),
        !0
      );
  },
  ki,
  Ye = (function () {
    var _ = Date.now,
      a = 500,
      r = 33,
      u = _(),
      s = u,
      f = 1e3 / 240,
      h = f,
      m = [],
      g,
      d,
      p,
      v,
      x,
      z,
      C = function S(H) {
        var w = _() - s,
          L = H === !0,
          Q,
          Z,
          X,
          V;
        if (
          ((w > a || w < 0) && (u += w - r),
          (s += w),
          (X = s - u),
          (Q = X - h),
          (Q > 0 || L) &&
            ((V = ++v.frame),
            (x = X - v.time * 1e3),
            (v.time = X = X / 1e3),
            (h += Q + (Q >= f ? 4 : f - Q)),
            (Z = 1)),
          L || (g = d(S)),
          Z)
        )
          for (z = 0; z < m.length; z++) m[z](X, x, V, H);
      };
    return (
      (v = {
        time: 0,
        frame: 0,
        tick: function () {
          C(!0);
        },
        deltaRatio: function (H) {
          return x / (1e3 / (H || 60));
        },
        wake: function () {
          zm &&
            (!of &&
              Of() &&
              ((ol = of = window),
              (Mf = ol.document || {}),
              (Xe.gsap = Ae),
              (ol.gsapVersions || (ol.gsapVersions = [])).push(Ae.version),
              Am(Sr || ol.GreenSockGlobals || (!ol.gsap && ol) || {}),
              Vm.forEach(Zm)),
            (p = typeof requestAnimationFrame < "u" && requestAnimationFrame),
            g && v.sleep(),
            (d =
              p ||
              function (H) {
                return setTimeout(H, (h - v.time * 1e3 + 1) | 0);
              }),
            (ki = 1),
            C(2));
        },
        sleep: function () {
          ((p ? cancelAnimationFrame : clearTimeout)(g), (ki = 0), (d = Zi));
        },
        lagSmoothing: function (H, w) {
          ((a = H || 1 / 0), (r = Math.min(w || 33, a)));
        },
        fps: function (H) {
          ((f = 1e3 / (H || 240)), (h = v.time * 1e3 + f));
        },
        add: function (H, w, L) {
          var Q = w
            ? function (Z, X, V, N) {
                (H(Z, X, V, N), v.remove(Q));
              }
            : H;
          return (v.remove(H), m[L ? "unshift" : "push"](Q), Ga(), Q);
        },
        remove: function (H, w) {
          ~(w = m.indexOf(H)) && m.splice(w, 1) && z >= w && z--;
        },
        _listeners: m,
      }),
      v
    );
  })(),
  Ga = function () {
    return !ki && Ye.wake();
  },
  pt = {},
  Ep = /^[\d.\-M][\d.\-,\s]/,
  zp = /["']/g,
  Ap = function (a) {
    for (
      var r = {},
        u = a.substr(1, a.length - 3).split(":"),
        s = u[0],
        f = 1,
        h = u.length,
        m,
        g,
        d;
      f < h;
      f++
    )
      ((g = u[f]),
        (m = f !== h - 1 ? g.lastIndexOf(",") : g.length),
        (d = g.substr(0, m)),
        (r[s] = isNaN(d) ? d.replace(zp, "").trim() : +d),
        (s = g.substr(m + 1).trim()));
    return r;
  },
  Op = function (a) {
    var r = a.indexOf("(") + 1,
      u = a.indexOf(")"),
      s = a.indexOf("(", r);
    return a.substring(r, ~s && s < u ? a.indexOf(")", u + 1) : u);
  },
  Mp = function (a) {
    var r = (a + "").split("("),
      u = pt[r[0]];
    return u && r.length > 1 && u.config
      ? u.config.apply(
          null,
          ~a.indexOf("{") ? [Ap(r[1])] : Op(a).split(",").map(Rm),
        )
      : pt._CE && Ep.test(a)
        ? pt._CE("", a)
        : u;
  },
  Dp = function (a) {
    return function (r) {
      return 1 - a(1 - r);
    };
  },
  Qn = function (a, r) {
    return (a && (Qt(a) ? a : pt[a] || Mp(a))) || r;
  },
  Zn = function (a, r, u, s) {
    (u === void 0 &&
      (u = function (g) {
        return 1 - r(1 - g);
      }),
      s === void 0 &&
        (s = function (g) {
          return g < 0.5 ? r(g * 2) / 2 : 1 - r((1 - g) * 2) / 2;
        }));
    var f = { easeIn: r, easeOut: u, easeInOut: s },
      h;
    return (
      Te(a, function (m) {
        ((pt[m] = Xe[m] = f), (pt[(h = m.toLowerCase())] = u));
        for (var g in f)
          pt[
            h + (g === "easeIn" ? ".in" : g === "easeOut" ? ".out" : ".inOut")
          ] = pt[m + "." + g] = f[g];
      }),
      f
    );
  },
  Fm = function (a) {
    return function (r) {
      return r < 0.5 ? (1 - a(1 - r * 2)) / 2 : 0.5 + a((r - 0.5) * 2) / 2;
    };
  },
  nf = function _(a, r, u) {
    var s = r >= 1 ? r : 1,
      f = (u || (a ? 0.3 : 0.45)) / (r < 1 ? r : 1),
      h = (f / ff) * (Math.asin(1 / s) || 0),
      m = function (p) {
        return p === 1 ? 1 : s * Math.pow(2, -10 * p) * I_((p - h) * f) + 1;
      },
      g =
        a === "out"
          ? m
          : a === "in"
            ? function (d) {
                return 1 - m(1 - d);
              }
            : Fm(m);
    return (
      (f = ff / f),
      (g.config = function (d, p) {
        return _(a, d, p);
      }),
      g
    );
  },
  af = function _(a, r) {
    r === void 0 && (r = 1.70158);
    var u = function (h) {
        return h ? --h * h * ((r + 1) * h + r) + 1 : 0;
      },
      s =
        a === "out"
          ? u
          : a === "in"
            ? function (f) {
                return 1 - u(1 - f);
              }
            : Fm(u);
    return (
      (s.config = function (f) {
        return _(a, f);
      }),
      s
    );
  };
Te("Linear,Quad,Cubic,Quart,Quint,Strong", function (_, a) {
  var r = a < 5 ? a + 1 : a;
  Zn(
    _ + ",Power" + (r - 1),
    a
      ? function (u) {
          return Math.pow(u, r);
        }
      : function (u) {
          return u;
        },
    function (u) {
      return 1 - Math.pow(1 - u, r);
    },
    function (u) {
      return u < 0.5
        ? Math.pow(u * 2, r) / 2
        : 1 - Math.pow((1 - u) * 2, r) / 2;
    },
  );
});
pt.Linear.easeNone = pt.none = pt.Linear.easeIn;
Zn("Elastic", nf("in"), nf("out"), nf());
(function (_, a) {
  var r = 1 / a,
    u = 2 * r,
    s = 2.5 * r,
    f = function (m) {
      return m < r
        ? _ * m * m
        : m < u
          ? _ * Math.pow(m - 1.5 / a, 2) + 0.75
          : m < s
            ? _ * (m -= 2.25 / a) * m + 0.9375
            : _ * Math.pow(m - 2.625 / a, 2) + 0.984375;
    };
  Zn(
    "Bounce",
    function (h) {
      return 1 - f(1 - h);
    },
    f,
  );
})(7.5625, 2.75);
Zn("Expo", function (_) {
  return Math.pow(2, 10 * (_ - 1)) * _ + _ * _ * _ * _ * _ * _ * (1 - _);
});
Zn("Circ", function (_) {
  return -(bm(1 - _ * _) - 1);
});
Zn("Sine", function (_) {
  return _ === 1 ? 1 : -P_(_ * W_) + 1;
});
Zn("Back", af("in"), af("out"), af());
pt.SteppedEase =
  pt.steps =
  Xe.SteppedEase =
    {
      config: function (a, r) {
        a === void 0 && (a = 1);
        var u = 1 / a,
          s = a + (r ? 0 : 1),
          f = r ? 1 : 0,
          h = 1 - Ht;
        return function (m) {
          return (((s * $i(0, h, m)) | 0) + f) * u;
        };
      },
    };
Qi.ease = pt["quad.out"];
Te(
  "onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",
  function (_) {
    return (Rf += _ + "," + _ + "Params,");
  },
);
var Wm = function (a, r) {
    ((this.id = $_++),
      (a._gsap = this),
      (this.target = a),
      (this.harness = r),
      (this.get = r ? r.get : Dm),
      (this.set = r ? r.getSetter : qf));
  },
  Ji = (function () {
    function _(r) {
      ((this.vars = r),
        (this._delay = +r.delay || 0),
        (this._repeat = r.repeat === 1 / 0 ? -2 : r.repeat || 0) &&
          ((this._rDelay = r.repeatDelay || 0),
          (this._yoyo = !!r.yoyo || !!r.yoyoEase)),
        (this._ts = 1),
        wa(this, +r.duration, 1, 1),
        (this.data = r.data),
        qt && ((this._ctx = qt), qt.data.push(this)),
        ki || Ye.wake());
    }
    var a = _.prototype;
    return (
      (a.delay = function (u) {
        return u || u === 0
          ? (this.parent &&
              this.parent.smoothChildTiming &&
              this.startTime(this._start + u - this._delay),
            (this._delay = u),
            this)
          : this._delay;
      }),
      (a.duration = function (u) {
        return arguments.length
          ? this.totalDuration(
              this._repeat > 0 ? u + (u + this._rDelay) * this._repeat : u,
            )
          : this.totalDuration() && this._dur;
      }),
      (a.totalDuration = function (u) {
        return arguments.length
          ? ((this._dirty = 0),
            wa(
              this,
              this._repeat < 0
                ? u
                : (u - this._repeat * this._rDelay) / (this._repeat + 1),
            ))
          : this._tDur;
      }),
      (a.totalTime = function (u, s) {
        if ((Ga(), !arguments.length)) return this._tTime;
        var f = this._dp;
        if (f && f.smoothChildTiming && this._ts) {
          for (Dr(this, u), !f._dp || f.parent || Nm(f, this); f && f.parent;)
            (f.parent._time !==
              f._start +
                (f._ts >= 0
                  ? f._tTime / f._ts
                  : (f.totalDuration() - f._tTime) / -f._ts) &&
              f.totalTime(f._tTime, !0),
              (f = f.parent));
          !this.parent &&
            this._dp.autoRemoveChildren &&
            ((this._ts > 0 && u < this._tDur) ||
              (this._ts < 0 && u > 0) ||
              (!this._tDur && !u)) &&
            hl(this._dp, this, this._start - this._delay);
        }
        return (
          (this._tTime !== u ||
            (!this._dur && !s) ||
            (this._initted && Math.abs(this._zTime) === Ht) ||
            (!this._initted && this._dur && u) ||
            (!u && !this._initted && (this.add || this._ptLookup))) &&
            (this._ts || (this._pTime = u), Cm(this, u, s)),
          this
        );
      }),
      (a.time = function (u, s) {
        return arguments.length
          ? this.totalTime(
              Math.min(this.totalDuration(), u + am(this)) %
                (this._dur + this._rDelay) || (u ? this._dur : 0),
              s,
            )
          : this._time;
      }),
      (a.totalProgress = function (u, s) {
        return arguments.length
          ? this.totalTime(this.totalDuration() * u, s)
          : this.totalDuration()
            ? Math.min(1, this._tTime / this._tDur)
            : this.rawTime() >= 0 && this._initted
              ? 1
              : 0;
      }),
      (a.progress = function (u, s) {
        return arguments.length
          ? this.totalTime(
              this.duration() *
                (this._yoyo && !(this.iteration() & 1) ? 1 - u : u) +
                am(this),
              s,
            )
          : this.duration()
            ? Math.min(1, this._time / this._dur)
            : this.rawTime() > 0
              ? 1
              : 0;
      }),
      (a.iteration = function (u, s) {
        var f = this.duration() + this._rDelay;
        return arguments.length
          ? this.totalTime(this._time + (u - 1) * f, s)
          : this._repeat
            ? Ya(this._tTime, f) + 1
            : 1;
      }),
      (a.timeScale = function (u, s) {
        if (!arguments.length) return this._rts === -Ht ? 0 : this._rts;
        if (this._rts === u) return this;
        var f =
          this.parent && this._ts ? Tr(this.parent._time, this) : this._tTime;
        return (
          (this._rts = +u || 0),
          (this._ts = this._ps || u === -Ht ? 0 : this._rts),
          this.totalTime(
            $i(-Math.abs(this._delay), this.totalDuration(), f),
            s !== !1,
          ),
          Mr(this),
          sp(this)
        );
      }),
      (a.paused = function (u) {
        return arguments.length
          ? (this._ps !== u &&
              ((this._ps = u),
              u
                ? ((this._pTime =
                    this._tTime || Math.max(-this._delay, this.rawTime())),
                  (this._ts = this._act = 0))
                : (Ga(),
                  (this._ts = this._rts),
                  this.totalTime(
                    this.parent && !this.parent.smoothChildTiming
                      ? this.rawTime()
                      : this._tTime || this._pTime,
                    this.progress() === 1 &&
                      Math.abs(this._zTime) !== Ht &&
                      (this._tTime -= Ht),
                  ))),
            this)
          : this._ps;
      }),
      (a.startTime = function (u) {
        if (arguments.length) {
          this._start = Yt(u);
          var s = this.parent || this._dp;
          return (
            s &&
              (s._sort || !this.parent) &&
              hl(s, this, this._start - this._delay),
            this
          );
        }
        return this._start;
      }),
      (a.endTime = function (u) {
        return (
          this._start +
          (xe(u) ? this.totalDuration() : this.duration()) /
            Math.abs(this._ts || 1)
        );
      }),
      (a.rawTime = function (u) {
        var s = this.parent || this._dp;
        return s
          ? u &&
            (!this._ts ||
              (this._repeat && this._time && this.totalProgress() < 1))
            ? this._tTime % (this._dur + this._rDelay)
            : this._ts
              ? Tr(s.rawTime(u), this)
              : this._tTime
          : this._tTime;
      }),
      (a.revert = function (u) {
        u === void 0 && (u = ip);
        var s = ce;
        return (
          (ce = u),
          Hf(this) &&
            (this.timeline && this.timeline.revert(u),
            this.totalTime(-0.01, u.suppressEvents)),
          this.data !== "nested" && u.kill !== !1 && this.kill(),
          (ce = s),
          this
        );
      }),
      (a.globalTime = function (u) {
        for (var s = this, f = arguments.length ? u : s.rawTime(); s;)
          ((f = s._start + f / (Math.abs(s._ts) || 1)), (s = s._dp));
        return !this.parent && this._sat ? this._sat.globalTime(u) : f;
      }),
      (a.repeat = function (u) {
        return arguments.length
          ? ((this._repeat = u === 1 / 0 ? -2 : u), im(this))
          : this._repeat === -2
            ? 1 / 0
            : this._repeat;
      }),
      (a.repeatDelay = function (u) {
        if (arguments.length) {
          var s = this._time;
          return ((this._rDelay = u), im(this), s ? this.time(s) : this);
        }
        return this._rDelay;
      }),
      (a.yoyo = function (u) {
        return arguments.length ? ((this._yoyo = u), this) : this._yoyo;
      }),
      (a.seek = function (u, s) {
        return this.totalTime(tl(this, u), xe(s));
      }),
      (a.restart = function (u, s) {
        return (
          this.play().totalTime(u ? -this._delay : 0, xe(s)),
          this._dur || (this._zTime = -Ht),
          this
        );
      }),
      (a.play = function (u, s) {
        return (u != null && this.seek(u, s), this.reversed(!1).paused(!1));
      }),
      (a.reverse = function (u, s) {
        return (
          u != null && this.seek(u || this.totalDuration(), s),
          this.reversed(!0).paused(!1)
        );
      }),
      (a.pause = function (u, s) {
        return (u != null && this.seek(u, s), this.paused(!0));
      }),
      (a.resume = function () {
        return this.paused(!1);
      }),
      (a.reversed = function (u) {
        return arguments.length
          ? (!!u !== this.reversed() &&
              this.timeScale(-this._rts || (u ? -Ht : 0)),
            this)
          : this._rts < 0;
      }),
      (a.invalidate = function () {
        return ((this._initted = this._act = 0), (this._zTime = -Ht), this);
      }),
      (a.isActive = function () {
        var u = this.parent || this._dp,
          s = this._start,
          f;
        return !!(
          !u ||
          (this._ts &&
            this._initted &&
            u.isActive() &&
            (f = u.rawTime(!0)) >= s &&
            f < this.endTime(!0) - Ht)
        );
      }),
      (a.eventCallback = function (u, s, f) {
        var h = this.vars;
        return arguments.length > 1
          ? (s
              ? ((h[u] = s),
                f && (h[u + "Params"] = f),
                u === "onUpdate" && (this._onUpdate = s))
              : delete h[u],
            this)
          : h[u];
      }),
      (a.then = function (u) {
        var s = this,
          f = s._prom;
        return new Promise(function (h) {
          var m = Qt(u) ? u : Um,
            g = function () {
              var p = s.then;
              ((s.then = null),
                f && f(),
                Qt(m) && (m = m(s)) && (m.then || m === s) && (s.then = p),
                h(m),
                (s.then = p));
            };
          (s._initted && s.totalProgress() === 1 && s._ts >= 0) ||
          (!s._tTime && s._ts < 0)
            ? g()
            : (s._prom = g);
        });
      }),
      (a.kill = function () {
        Yi(this);
      }),
      _
    );
  })();
Qe(Ji.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -Ht,
  _prom: 0,
  _ps: !1,
  _rts: 1,
});
var be = (function (_) {
  Sm(a, _);
  function a(u, s) {
    var f;
    return (
      u === void 0 && (u = {}),
      (f = _.call(this, u) || this),
      (f.labels = {}),
      (f.smoothChildTiming = !!u.smoothChildTiming),
      (f.autoRemoveChildren = !!u.autoRemoveChildren),
      (f._sort = xe(u.sortChildren)),
      wt && hl(u.parent || wt, Hl(f), s),
      u.reversed && f.reverse(),
      u.paused && f.paused(!0),
      u.scrollTrigger && jm(Hl(f), u.scrollTrigger),
      f
    );
  }
  var r = a.prototype;
  return (
    (r.to = function (s, f, h) {
      return (Li(0, arguments, this), this);
    }),
    (r.from = function (s, f, h) {
      return (Li(1, arguments, this), this);
    }),
    (r.fromTo = function (s, f, h, m) {
      return (Li(2, arguments, this), this);
    }),
    (r.set = function (s, f, h) {
      return (
        (f.duration = 0),
        (f.parent = this),
        Gi(f).repeatDelay || (f.repeat = 0),
        (f.immediateRender = !!f.immediateRender),
        new Pt(s, f, tl(this, h), 1),
        this
      );
    }),
    (r.call = function (s, f, h) {
      return hl(this, Pt.delayedCall(0, s, f), h);
    }),
    (r.staggerTo = function (s, f, h, m, g, d, p) {
      return (
        (h.duration = f),
        (h.stagger = h.stagger || m),
        (h.onComplete = d),
        (h.onCompleteParams = p),
        (h.parent = this),
        new Pt(s, h, tl(this, g)),
        this
      );
    }),
    (r.staggerFrom = function (s, f, h, m, g, d, p) {
      return (
        (h.runBackwards = 1),
        (Gi(h).immediateRender = xe(h.immediateRender)),
        this.staggerTo(s, f, h, m, g, d, p)
      );
    }),
    (r.staggerFromTo = function (s, f, h, m, g, d, p, v) {
      return (
        (m.startAt = h),
        (Gi(m).immediateRender = xe(m.immediateRender)),
        this.staggerTo(s, f, m, g, d, p, v)
      );
    }),
    (r.render = function (s, f, h) {
      var m = this._time,
        g = this._dirty ? this.totalDuration() : this._tDur,
        d = this._dur,
        p = s <= 0 ? 0 : Yt(s),
        v = this._zTime < 0 != s < 0 && (this._initted || !d),
        x,
        z,
        C,
        S,
        H,
        w,
        L,
        Q,
        Z,
        X,
        V,
        N;
      if (
        (this !== wt && p > g && s >= 0 && (p = g), p !== this._tTime || h || v)
      ) {
        if (
          (m !== this._time &&
            d &&
            ((p += this._time - m), (s += this._time - m)),
          (x = p),
          (Z = this._start),
          (Q = this._ts),
          (w = !Q),
          v && (d || (m = this._zTime), (s || !f) && (this._zTime = s)),
          this._repeat)
        ) {
          if (
            ((V = this._yoyo),
            (H = d + this._rDelay),
            this._repeat < -1 && s < 0)
          )
            return this.totalTime(H * 100 + s, f, h);
          if (
            ((x = Yt(p % H)),
            p === g
              ? ((S = this._repeat), (x = d))
              : ((X = Yt(p / H)),
                (S = ~~X),
                S && S === X && ((x = d), S--),
                x > d && (x = d)),
            (X = Ya(this._tTime, H)),
            !m &&
              this._tTime &&
              X !== S &&
              this._tTime - X * H - this._dur <= 0 &&
              (X = S),
            V && S & 1 && ((x = d - x), (N = 1)),
            S !== X && !this._lock)
          ) {
            var K = V && X & 1,
              J = K === (V && S & 1);
            if (
              (S < X && (K = !K),
              (m = K ? 0 : p % d ? d : p),
              (this._lock = 1),
              (this.render(m || (N ? 0 : Yt(S * H)), f, !d)._lock = 0),
              (this._tTime = p),
              !f && this.parent && we(this, "onRepeat"),
              this.vars.repeatRefresh &&
                !N &&
                ((this.invalidate()._lock = 1), (X = S)),
              (m && m !== this._time) ||
                w !== !this._ts ||
                (this.vars.onRepeat && !this.parent && !this._act))
            )
              return this;
            if (
              ((d = this._dur),
              (g = this._tDur),
              J &&
                ((this._lock = 2),
                (m = K ? d : -1e-4),
                this.render(m, !0),
                this.vars.repeatRefresh && !N && this.invalidate()),
              (this._lock = 0),
              !this._ts && !w)
            )
              return this;
          }
        }
        if (
          (this._hasPause &&
            !this._forcing &&
            this._lock < 2 &&
            ((L = dp(this, Yt(m), Yt(x))), L && (p -= x - (x = L._start))),
          (this._tTime = p),
          (this._time = x),
          (this._act = !!Q),
          this._initted ||
            ((this._onUpdate = this.vars.onUpdate),
            (this._initted = 1),
            (this._zTime = s),
            (m = 0)),
          !m && p && d && !f && !X && (we(this, "onStart"), this._tTime !== p))
        )
          return this;
        if (x >= m && s >= 0)
          for (z = this._first; z;) {
            if (
              ((C = z._next), (z._act || x >= z._start) && z._ts && L !== z)
            ) {
              if (z.parent !== this) return this.render(s, f, h);
              if (
                (z.render(
                  z._ts > 0
                    ? (x - z._start) * z._ts
                    : (z._dirty ? z.totalDuration() : z._tDur) +
                        (x - z._start) * z._ts,
                  f,
                  h,
                ),
                x !== this._time || (!this._ts && !w))
              ) {
                ((L = 0), C && (p += this._zTime = -Ht));
                break;
              }
            }
            z = C;
          }
        else {
          z = this._last;
          for (var tt = s < 0 ? s : x; z;) {
            if (((C = z._prev), (z._act || tt <= z._end) && z._ts && L !== z)) {
              if (z.parent !== this) return this.render(s, f, h);
              if (
                (z.render(
                  z._ts > 0
                    ? (tt - z._start) * z._ts
                    : (z._dirty ? z.totalDuration() : z._tDur) +
                        (tt - z._start) * z._ts,
                  f,
                  h || (ce && Hf(z)),
                ),
                x !== this._time || (!this._ts && !w))
              ) {
                ((L = 0), C && (p += this._zTime = tt ? -Ht : Ht));
                break;
              }
            }
            z = C;
          }
        }
        if (
          L &&
          !f &&
          (this.pause(),
          (L.render(x >= m ? 0 : -Ht)._zTime = x >= m ? 1 : -1),
          this._ts)
        )
          return ((this._start = Z), Mr(this), this.render(s, f, h));
        (this._onUpdate && !f && we(this, "onUpdate", !0),
          ((p === g && this._tTime >= this.totalDuration()) || (!p && m)) &&
            (Z === this._start || Math.abs(Q) !== Math.abs(this._ts)) &&
            (this._lock ||
              ((s || !d) &&
                ((p === g && this._ts > 0) || (!p && this._ts < 0)) &&
                mn(this, 1),
              !f &&
                !(s < 0 && !m) &&
                (p || m || !g) &&
                (we(
                  this,
                  p === g && s >= 0 ? "onComplete" : "onReverseComplete",
                  !0,
                ),
                this._prom &&
                  !(p < g && this.timeScale() > 0) &&
                  this._prom()))));
      }
      return this;
    }),
    (r.add = function (s, f) {
      var h = this;
      if ((jl(f) || (f = tl(this, f, s)), !(s instanceof Ji))) {
        if (oe(s))
          return (
            s.forEach(function (m) {
              return h.add(m, f);
            }),
            this
          );
        if (le(s)) return this.addLabel(s, f);
        if (Qt(s)) s = Pt.delayedCall(0, s);
        else return this;
      }
      return this !== s ? hl(this, s, f) : this;
    }),
    (r.getChildren = function (s, f, h, m) {
      (s === void 0 && (s = !0),
        f === void 0 && (f = !0),
        h === void 0 && (h = !0),
        m === void 0 && (m = -ll));
      for (var g = [], d = this._first; d;)
        (d._start >= m &&
          (d instanceof Pt
            ? f && g.push(d)
            : (h && g.push(d), s && g.push.apply(g, d.getChildren(!0, f, h)))),
          (d = d._next));
      return g;
    }),
    (r.getById = function (s) {
      for (var f = this.getChildren(1, 1, 1), h = f.length; h--;)
        if (f[h].vars.id === s) return f[h];
    }),
    (r.remove = function (s) {
      return le(s)
        ? this.removeLabel(s)
        : Qt(s)
          ? this.killTweensOf(s)
          : (s.parent === this && Or(this, s),
            s === this._recent && (this._recent = this._last),
            Xn(this));
    }),
    (r.totalTime = function (s, f) {
      return arguments.length
        ? ((this._forcing = 1),
          !this._dp &&
            this._ts &&
            (this._start = Yt(
              Ye.time -
                (this._ts > 0
                  ? s / this._ts
                  : (this.totalDuration() - s) / -this._ts),
            )),
          _.prototype.totalTime.call(this, s, f),
          (this._forcing = 0),
          this)
        : this._tTime;
    }),
    (r.addLabel = function (s, f) {
      return ((this.labels[s] = tl(this, f)), this);
    }),
    (r.removeLabel = function (s) {
      return (delete this.labels[s], this);
    }),
    (r.addPause = function (s, f, h) {
      var m = Pt.delayedCall(0, f || Zi, h);
      return (
        (m.data = "isPause"),
        (this._hasPause = 1),
        hl(this, m, tl(this, s))
      );
    }),
    (r.removePause = function (s) {
      var f = this._first;
      for (s = tl(this, s); f;)
        (f._start === s && f.data === "isPause" && mn(f), (f = f._next));
    }),
    (r.killTweensOf = function (s, f, h) {
      for (var m = this.getTweensOf(s, h), g = m.length; g--;)
        sn !== m[g] && m[g].kill(s, f);
      return this;
    }),
    (r.getTweensOf = function (s, f) {
      for (var h = [], m = nl(s), g = this._first, d = jl(f), p; g;)
        (g instanceof Pt
          ? up(g._targets, m) &&
            (d
              ? (!sn || (g._initted && g._ts)) &&
                g.globalTime(0) <= f &&
                g.globalTime(g.totalDuration()) > f
              : !f || g.isActive()) &&
            h.push(g)
          : (p = g.getTweensOf(m, f)).length && h.push.apply(h, p),
          (g = g._next));
      return h;
    }),
    (r.tweenTo = function (s, f) {
      f = f || {};
      var h = this,
        m = tl(h, s),
        g = f,
        d = g.startAt,
        p = g.onStart,
        v = g.onStartParams,
        x = g.immediateRender,
        z,
        C = Pt.to(
          h,
          Qe(
            {
              ease: f.ease || "none",
              lazy: !1,
              immediateRender: !1,
              time: m,
              overwrite: "auto",
              duration:
                f.duration ||
                Math.abs(
                  (m - (d && "time" in d ? d.time : h._time)) / h.timeScale(),
                ) ||
                Ht,
              onStart: function () {
                if ((h.pause(), !z)) {
                  var H =
                    f.duration ||
                    Math.abs(
                      (m - (d && "time" in d ? d.time : h._time)) /
                        h.timeScale(),
                    );
                  (C._dur !== H && wa(C, H, 0, 1).render(C._time, !0, !0),
                    (z = 1));
                }
                p && p.apply(C, v || []);
              },
            },
            f,
          ),
        );
      return x ? C.render(0) : C;
    }),
    (r.tweenFromTo = function (s, f, h) {
      return this.tweenTo(f, Qe({ startAt: { time: tl(this, s) } }, h));
    }),
    (r.recent = function () {
      return this._recent;
    }),
    (r.nextLabel = function (s) {
      return (s === void 0 && (s = this._time), um(this, tl(this, s)));
    }),
    (r.previousLabel = function (s) {
      return (s === void 0 && (s = this._time), um(this, tl(this, s), 1));
    }),
    (r.currentLabel = function (s) {
      return arguments.length
        ? this.seek(s, !0)
        : this.previousLabel(this._time + Ht);
    }),
    (r.shiftChildren = function (s, f, h) {
      h === void 0 && (h = 0);
      var m = this._first,
        g = this.labels,
        d;
      for (s = Yt(s); m;)
        (m._start >= h && ((m._start += s), (m._end += s)), (m = m._next));
      if (f) for (d in g) g[d] >= h && (g[d] += s);
      return Xn(this);
    }),
    (r.invalidate = function (s) {
      var f = this._first;
      for (this._lock = 0; f;) (f.invalidate(s), (f = f._next));
      return _.prototype.invalidate.call(this, s);
    }),
    (r.clear = function (s) {
      s === void 0 && (s = !0);
      for (var f = this._first, h; f;) ((h = f._next), this.remove(f), (f = h));
      return (
        this._dp && (this._time = this._tTime = this._pTime = 0),
        s && (this.labels = {}),
        Xn(this)
      );
    }),
    (r.totalDuration = function (s) {
      var f = 0,
        h = this,
        m = h._last,
        g = ll,
        d,
        p,
        v;
      if (arguments.length)
        return h.timeScale(
          (h._repeat < 0 ? h.duration() : h.totalDuration()) /
            (h.reversed() ? -s : s),
        );
      if (h._dirty) {
        for (v = h.parent; m;)
          ((d = m._prev),
            m._dirty && m.totalDuration(),
            (p = m._start),
            p > g && h._sort && m._ts && !h._lock
              ? ((h._lock = 1), (hl(h, m, p - m._delay, 1)._lock = 0))
              : (g = p),
            p < 0 &&
              m._ts &&
              ((f -= p),
              ((!v && !h._dp) || (v && v.smoothChildTiming)) &&
                ((h._start += Yt(p / h._ts)), (h._time -= p), (h._tTime -= p)),
              h.shiftChildren(-p, !1, -1 / 0),
              (g = 0)),
            m._end > f && m._ts && (f = m._end),
            (m = d));
        (wa(h, h === wt && h._time > f ? h._time : f, 1, 1), (h._dirty = 0));
      }
      return h._tDur;
    }),
    (a.updateRoot = function (s) {
      if ((wt._ts && (Cm(wt, Tr(s, wt)), (Mm = Ye.frame)), Ye.frame >= lm)) {
        lm += Le.autoSleep || 120;
        var f = wt._first;
        if ((!f || !f._ts) && Le.autoSleep && Ye._listeners.length < 2) {
          for (; f && !f._ts;) f = f._next;
          f || Ye.sleep();
        }
      }
    }),
    a
  );
})(Ji);
Qe(be.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
var Cp = function (a, r, u, s, f, h, m) {
    var g = new Ee(this._pt, a, r, 0, 1, lg, null, f),
      d = 0,
      p = 0,
      v,
      x,
      z,
      C,
      S,
      H,
      w,
      L;
    for (
      g.b = u,
        g.e = s,
        u += "",
        s += "",
        (w = ~s.indexOf("random(")) && (s = Ki(s)),
        h && ((L = [u, s]), h(L, a, r), (u = L[0]), (s = L[1])),
        x = u.match(tf) || [];
      (v = tf.exec(s));
    )
      ((C = v[0]),
        (S = s.substring(d, v.index)),
        z ? (z = (z + 1) % 5) : S.substr(-5) === "rgba(" && (z = 1),
        C !== x[p++] &&
          ((H = parseFloat(x[p - 1]) || 0),
          (g._pt = {
            _next: g._pt,
            p: S || p === 1 ? S : ",",
            s: H,
            c: C.charAt(1) === "=" ? Na(H, C) - H : parseFloat(C) - H,
            m: z && z < 4 ? Math.round : 0,
          }),
          (d = tf.lastIndex)));
    return (
      (g.c = d < s.length ? s.substring(d, s.length) : ""),
      (g.fp = m),
      (Em.test(s) || w) && (g.e = 0),
      (this._pt = g),
      g
    );
  },
  Nf = function (a, r, u, s, f, h, m, g, d, p) {
    Qt(s) && (s = s(f || 0, a, h));
    var v = a[r],
      x =
        u !== "get"
          ? u
          : Qt(v)
            ? d
              ? a[
                  r.indexOf("set") || !Qt(a["get" + r.substr(3)])
                    ? r
                    : "get" + r.substr(3)
                ](d)
              : a[r]()
            : v,
      z = Qt(v) ? (d ? jp : tg) : Bf,
      C;
    if (
      (le(s) &&
        (~s.indexOf("random(") && (s = Ki(s)),
        s.charAt(1) === "=" &&
          ((C = Na(x, s) + (fe(x) || 0)), (C || C === 0) && (s = C))),
      !p || x !== s || yf)
    )
      return !isNaN(x * s) && s !== ""
        ? ((C = new Ee(
            this._pt,
            a,
            r,
            +x || 0,
            s - (x || 0),
            typeof v == "boolean" ? qp : eg,
            0,
            z,
          )),
          d && (C.fp = d),
          m && C.modifier(m, this, a),
          (this._pt = C))
        : (!v && !(r in a) && Df(r, s),
          Cp.call(this, a, r, x, s, z, g || Le.stringFilter, d));
  },
  Rp = function (a, r, u, s, f) {
    if (
      (Qt(a) && (a = Xi(a, f, r, u, s)),
      !ml(a) || (a.style && a.nodeType) || oe(a) || xm(a))
    )
      return le(a) ? Xi(a, f, r, u, s) : a;
    var h = {},
      m;
    for (m in a) h[m] = Xi(a[m], f, r, u, s);
    return h;
  },
  $m = function (a, r, u, s, f, h) {
    var m, g, d, p;
    if (
      qe[a] &&
      (m = new qe[a]()).init(
        f,
        m.rawVars ? r[a] : Rp(r[a], s, f, h, u),
        u,
        s,
        h,
      ) !== !1 &&
      ((u._pt = g = new Ee(u._pt, f, a, 0, 1, m.render, m, 0, m.priority)),
      u !== Ha)
    )
      for (d = u._ptLookup[u._targets.indexOf(f)], p = m._props.length; p--;)
        d[m._props[p]] = g;
    return m;
  },
  sn,
  yf,
  jf = function _(a, r, u) {
    var s = a.vars,
      f = s.ease,
      h = s.startAt,
      m = s.immediateRender,
      g = s.lazy,
      d = s.onUpdate,
      p = s.runBackwards,
      v = s.yoyoEase,
      x = s.keyframes,
      z = s.autoRevert,
      C = a._dur,
      S = a._startAt,
      H = a._targets,
      w = a.parent,
      L = w && w.data === "nested" ? w.vars.targets : H,
      Q = a._overwrite === "auto" && !zf,
      Z = a.timeline,
      X = s.easeReverse || v,
      V,
      N,
      K,
      J,
      tt,
      mt,
      ut,
      yt,
      St,
      Et,
      R,
      k,
      P;
    if (
      (Z && (!x || !f) && (f = "none"),
      (a._ease = Qn(f, Qi.ease)),
      (a._rEase = X && (Qn(X) || a._ease)),
      (a._from = !Z && !!s.runBackwards),
      a._from && (a.ratio = 1),
      !Z || (x && !s.stagger))
    ) {
      if (
        ((yt = H[0] ? Ln(H[0]).harness : 0),
        (k = yt && s[yt.prop]),
        (V = xr(s, Cf)),
        S &&
          (S._zTime < 0 && S.progress(1),
          r < 0 && p && m && !z ? S.render(-1, !0) : S.revert(p && C ? pr : ap),
          (S._lazy = 0)),
        h)
      ) {
        if (
          (mn(
            (a._startAt = Pt.set(
              H,
              Qe(
                {
                  data: "isStart",
                  overwrite: !1,
                  parent: w,
                  immediateRender: !0,
                  lazy: !S && xe(g),
                  startAt: null,
                  delay: 0,
                  onUpdate:
                    d &&
                    function () {
                      return we(a, "onUpdate");
                    },
                  stagger: 0,
                },
                h,
              ),
            )),
          ),
          (a._startAt._dp = 0),
          (a._startAt._sat = a),
          r < 0 && (ce || (!m && !z)) && a._startAt.revert(pr),
          m && C && r <= 0 && u <= 0)
        ) {
          r && (a._zTime = r);
          return;
        }
      } else if (p && C && !S) {
        if (
          (r && (m = !1),
          (K = Qe(
            {
              overwrite: !1,
              data: "isFromStart",
              lazy: m && !S && xe(g),
              immediateRender: m,
              stagger: 0,
              parent: w,
            },
            V,
          )),
          k && (K[yt.prop] = k),
          mn((a._startAt = Pt.set(H, K))),
          (a._startAt._dp = 0),
          (a._startAt._sat = a),
          r < 0 && (ce ? a._startAt.revert(pr) : a._startAt.render(-1, !0)),
          (a._zTime = r),
          !m)
        )
          _(a._startAt, Ht, Ht);
        else if (!r) return;
      }
      for (
        a._pt = a._ptCache = 0, g = (C && xe(g)) || (g && !C), N = 0;
        N < H.length;
        N++
      ) {
        if (
          ((tt = H[N]),
          (ut = tt._gsap || Uf(H)[N]._gsap),
          (a._ptLookup[N] = Et = {}),
          hf[ut.id] && hn.length && br(),
          (R = L === H ? N : L.indexOf(tt)),
          yt &&
            (St = new yt()).init(tt, k || V, a, R, L) !== !1 &&
            ((a._pt = J =
              new Ee(a._pt, tt, St.name, 0, 1, St.render, St, 0, St.priority)),
            St._props.forEach(function (gt) {
              Et[gt] = J;
            }),
            St.priority && (mt = 1)),
          !yt || k)
        )
          for (K in V)
            qe[K] && (St = $m(K, V, a, R, tt, L))
              ? St.priority && (mt = 1)
              : (Et[K] = J =
                  Nf.call(a, tt, K, "get", V[K], R, L, 0, s.stringFilter));
        (a._op && a._op[N] && a.kill(tt, a._op[N]),
          Q &&
            a._pt &&
            ((sn = a),
            wt.killTweensOf(tt, Et, a.globalTime(r)),
            (P = !a.parent),
            (sn = 0)),
          a._pt && g && (hf[ut.id] = 1));
      }
      (mt && ng(a), a._onInit && a._onInit(a));
    }
    ((a._onUpdate = d),
      (a._initted = (!a._op || a._pt) && !P),
      x && r <= 0 && Z.render(ll, !0, !0));
  },
  Up = function (a, r, u, s, f, h, m, g) {
    var d = ((a._pt && a._ptCache) || (a._ptCache = {}))[r],
      p,
      v,
      x,
      z;
    if (!d)
      for (
        d = a._ptCache[r] = [], x = a._ptLookup, z = a._targets.length;
        z--;
      ) {
        if (((p = x[z][r]), p && p.d && p.d._pt))
          for (p = p.d._pt; p && p.p !== r && p.fp !== r;) p = p._next;
        if (!p)
          return (
            (yf = 1),
            (a.vars[r] = "+=0"),
            jf(a, m),
            (yf = 0),
            g
              ? Vi(
                  r +
                    " not eligible for reset. Try splitting into individual properties",
                )
              : 1
          );
        d.push(p);
      }
    for (z = d.length; z--;)
      ((v = d[z]),
        (p = v._pt || v),
        (p.s = (s || s === 0) && !f ? s : p.s + (s || 0) + h * p.c),
        (p.c = u - p.s),
        v.e && (v.e = kt(u) + fe(v.e)),
        v.b && (v.b = p.s + fe(v.b)));
  },
  Hp = function (a, r) {
    var u = a[0] ? Ln(a[0]).harness : 0,
      s = u && u.aliases,
      f,
      h,
      m,
      g;
    if (!s) return r;
    f = qa({}, r);
    for (h in s)
      if (h in f) for (g = s[h].split(","), m = g.length; m--;) f[g[m]] = f[h];
    return f;
  },
  Np = function (a, r, u, s) {
    var f = r.ease || s || "power1.inOut",
      h,
      m;
    if (oe(r))
      ((m = u[a] || (u[a] = [])),
        r.forEach(function (g, d) {
          return m.push({ t: (d / (r.length - 1)) * 100, v: g, e: f });
        }));
    else
      for (h in r)
        ((m = u[h] || (u[h] = [])),
          h === "ease" || m.push({ t: parseFloat(a), v: r[h], e: f }));
  },
  Xi = function (a, r, u, s, f) {
    return Qt(a)
      ? a.call(r, u, s, f)
      : le(a) && ~a.indexOf("random(")
        ? Ki(a)
        : a;
  },
  Pm =
    Rf +
    "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",
  Im = {};
Te(Pm + ",id,stagger,delay,duration,paused,scrollTrigger", function (_) {
  return (Im[_] = 1);
});
var Pt = (function (_) {
  Sm(a, _);
  function a(u, s, f, h) {
    var m;
    (typeof s == "number" && ((f.duration = s), (s = f), (f = null)),
      (m = _.call(this, h ? s : Gi(s)) || this));
    var g = m.vars,
      d = g.duration,
      p = g.delay,
      v = g.immediateRender,
      x = g.stagger,
      z = g.overwrite,
      C = g.keyframes,
      S = g.defaults,
      H = g.scrollTrigger,
      w = s.parent || wt,
      L = (oe(u) || xm(u) ? jl(u[0]) : "length" in s) ? [u] : nl(u),
      Q,
      Z,
      X,
      V,
      N,
      K,
      J,
      tt;
    if (
      ((m._targets = L.length
        ? Uf(L)
        : Vi(
            "GSAP target " + u + " not found. https://gsap.com",
            !Le.nullTargetWarn,
          ) || []),
      (m._ptLookup = []),
      (m._overwrite = z),
      C || x || _r(d) || _r(p))
    ) {
      s = m.vars;
      var mt = s.easeReverse || s.yoyoEase;
      if (
        ((Q = m.timeline =
          new be({
            data: "nested",
            defaults: S || {},
            targets: w && w.data === "nested" ? w.vars.targets : L,
          })),
        Q.kill(),
        (Q.parent = Q._dp = Hl(m)),
        (Q._start = 0),
        x || _r(d) || _r(p))
      ) {
        if (((V = L.length), (J = x && wm(x)), ml(x)))
          for (N in x) ~Pm.indexOf(N) && (tt || (tt = {}), (tt[N] = x[N]));
        for (Z = 0; Z < V; Z++)
          ((X = xr(s, Im)),
            (X.stagger = 0),
            mt && (X.easeReverse = mt),
            tt && qa(X, tt),
            (K = L[Z]),
            (X.duration = +Xi(d, Hl(m), Z, K, L)),
            (X.delay = (+Xi(p, Hl(m), Z, K, L) || 0) - m._delay),
            !x &&
              V === 1 &&
              X.delay &&
              ((m._delay = p = X.delay), (m._start += p), (X.delay = 0)),
            Q.to(K, X, J ? J(Z, K, L) : 0),
            (Q._ease = pt.none));
        Q.duration() ? (d = p = 0) : (m.timeline = 0);
      } else if (C) {
        (Gi(Qe(Q.vars.defaults, { ease: "none" })),
          (Q._ease = Qn(C.ease || s.ease || "none")));
        var ut = 0,
          yt,
          St,
          Et;
        if (oe(C))
          (C.forEach(function (R) {
            return Q.to(L, R, ">");
          }),
            Q.duration());
        else {
          X = {};
          for (N in C)
            N === "ease" || N === "easeEach" || Np(N, C[N], X, C.easeEach);
          for (N in X)
            for (
              yt = X[N].sort(function (R, k) {
                return R.t - k.t;
              }),
                ut = 0,
                Z = 0;
              Z < yt.length;
              Z++
            )
              ((St = yt[Z]),
                (Et = {
                  ease: St.e,
                  duration: ((St.t - (Z ? yt[Z - 1].t : 0)) / 100) * d,
                }),
                (Et[N] = St.v),
                Q.to(L, Et, ut),
                (ut += Et.duration));
          Q.duration() < d && Q.to({}, { duration: d - Q.duration() });
        }
      }
      d || m.duration((d = Q.duration()));
    } else m.timeline = 0;
    return (
      z === !0 && !zf && ((sn = Hl(m)), wt.killTweensOf(L), (sn = 0)),
      hl(w, Hl(m), f),
      s.reversed && m.reverse(),
      s.paused && m.paused(!0),
      (v ||
        (!d &&
          !C &&
          m._start === Yt(w._time) &&
          xe(v) &&
          fp(Hl(m)) &&
          w.data !== "nested")) &&
        ((m._tTime = -Ht), m.render(Math.max(0, -p) || 0)),
      H && jm(Hl(m), H),
      m
    );
  }
  var r = a.prototype;
  return (
    (r.render = function (s, f, h) {
      var m = this._time,
        g = this._tDur,
        d = this._dur,
        p = s < 0,
        v = s > g - Ht && !p ? g : s < Ht ? 0 : s,
        x,
        z,
        C,
        S,
        H,
        w,
        L,
        Q;
      if (!d) hp(this, s, f, h);
      else if (
        v !== this._tTime ||
        !s ||
        h ||
        (!this._initted && this._tTime) ||
        (this._startAt && this._zTime < 0 !== p) ||
        this._lazy
      ) {
        if (((x = v), (Q = this.timeline), this._repeat)) {
          if (((S = d + this._rDelay), this._repeat < -1 && p))
            return this.totalTime(S * 100 + s, f, h);
          if (
            ((x = Yt(v % S)),
            v === g
              ? ((C = this._repeat), (x = d))
              : ((H = Yt(v / S)),
                (C = ~~H),
                C && C === H ? ((x = d), C--) : x > d && (x = d)),
            (w = this._yoyo && C & 1),
            w && (x = d - x),
            (H = Ya(this._tTime, S)),
            x === m && !h && this._initted && C === H)
          )
            return ((this._tTime = v), this);
          C !== H &&
            this.vars.repeatRefresh &&
            !w &&
            !this._lock &&
            x !== S &&
            this._initted &&
            ((this._lock = h = 1),
            (this.render(Yt(S * C), !0).invalidate()._lock = 0));
        }
        if (!this._initted) {
          if (Bm(this, p ? s : x, h, f, v)) return ((this._tTime = 0), this);
          if (m !== this._time && !(h && this.vars.repeatRefresh && C !== H))
            return this;
          if (d !== this._dur) return this.render(s, f, h);
        }
        if (this._rEase) {
          var Z = x < m;
          if (Z !== this._inv) {
            var X = Z ? m : d - m;
            ((this._inv = Z),
              this._from && (this.ratio = 1 - this.ratio),
              (this._invRatio = this.ratio),
              (this._invTime = m),
              (this._invRecip = X ? (Z ? -1 : 1) / X : 0),
              (this._invScale = Z ? -this.ratio : 1 - this.ratio),
              (this._invEase = Z ? this._rEase : this._ease));
          }
          this.ratio = L =
            this._invRatio +
            this._invScale *
              this._invEase((x - this._invTime) * this._invRecip);
        } else this.ratio = L = this._ease(x / d);
        if (
          (this._from && (this.ratio = L = 1 - L),
          (this._tTime = v),
          (this._time = x),
          !this._act && this._ts && ((this._act = 1), (this._lazy = 0)),
          !m && v && !f && !H && (we(this, "onStart"), this._tTime !== v))
        )
          return this;
        for (z = this._pt; z;) (z.r(L, z.d), (z = z._next));
        ((Q && Q.render(s < 0 ? s : Q._dur * Q._ease(x / this._dur), f, h)) ||
          (this._startAt && (this._zTime = s)),
          this._onUpdate &&
            !f &&
            (p && df(this, s, f, h), we(this, "onUpdate")),
          this._repeat &&
            C !== H &&
            this.vars.onRepeat &&
            !f &&
            this.parent &&
            we(this, "onRepeat"),
          (v === this._tDur || !v) &&
            this._tTime === v &&
            (p && !this._onUpdate && df(this, s, !0, !0),
            (s || !d) &&
              ((v === this._tDur && this._ts > 0) || (!v && this._ts < 0)) &&
              mn(this, 1),
            !f &&
              !(p && !m) &&
              (v || m || w) &&
              (we(this, v === g ? "onComplete" : "onReverseComplete", !0),
              this._prom && !(v < g && this.timeScale() > 0) && this._prom())));
      }
      return this;
    }),
    (r.targets = function () {
      return this._targets;
    }),
    (r.invalidate = function (s) {
      return (
        (!s || !this.vars.runBackwards) && (this._startAt = 0),
        (this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0),
        (this._ptLookup = []),
        this.timeline && this.timeline.invalidate(s),
        _.prototype.invalidate.call(this, s)
      );
    }),
    (r.resetTo = function (s, f, h, m, g) {
      (ki || Ye.wake(), this._ts || this.play());
      var d = Math.min(this._dur, (this._dp._time - this._start) * this._ts),
        p;
      return (
        this._initted || jf(this, d),
        (p = this._ease(d / this._dur)),
        Up(this, s, f, h, m, p, d, g)
          ? this.resetTo(s, f, h, m, 1)
          : (Dr(this, 0),
            this.parent ||
              Hm(
                this._dp,
                this,
                "_first",
                "_last",
                this._dp._sort ? "_start" : 0,
              ),
            this.render(0))
      );
    }),
    (r.kill = function (s, f) {
      if ((f === void 0 && (f = "all"), !s && (!f || f === "all")))
        return (
          (this._lazy = this._pt = 0),
          this.parent
            ? Yi(this)
            : this.scrollTrigger && this.scrollTrigger.kill(!!ce),
          this
        );
      if (this.timeline) {
        var h = this.timeline.totalDuration();
        return (
          this.timeline.killTweensOf(s, f, sn && sn.vars.overwrite !== !0)
            ._first || Yi(this),
          this.parent &&
            h !== this.timeline.totalDuration() &&
            wa(this, (this._dur * this.timeline._tDur) / h, 0, 1),
          this
        );
      }
      var m = this._targets,
        g = s ? nl(s) : m,
        d = this._ptLookup,
        p = this._pt,
        v,
        x,
        z,
        C,
        S,
        H,
        w;
      if ((!f || f === "all") && cp(m, g))
        return (f === "all" && (this._pt = 0), Yi(this));
      for (
        v = this._op = this._op || [],
          f !== "all" &&
            (le(f) &&
              ((S = {}),
              Te(f, function (L) {
                return (S[L] = 1);
              }),
              (f = S)),
            (f = Hp(m, f))),
          w = m.length;
        w--;
      )
        if (~g.indexOf(m[w])) {
          ((x = d[w]),
            f === "all"
              ? ((v[w] = f), (C = x), (z = {}))
              : ((z = v[w] = v[w] || {}), (C = f)));
          for (S in C)
            ((H = x && x[S]),
              H &&
                ((!("kill" in H.d) || H.d.kill(S) === !0) && Or(this, H, "_pt"),
                delete x[S]),
              z !== "all" && (z[S] = 1));
        }
      return (this._initted && !this._pt && p && Yi(this), this);
    }),
    (a.to = function (s, f) {
      return new a(s, f, arguments[2]);
    }),
    (a.from = function (s, f) {
      return Li(1, arguments);
    }),
    (a.delayedCall = function (s, f, h, m) {
      return new a(f, 0, {
        immediateRender: !1,
        lazy: !1,
        overwrite: !1,
        delay: s,
        onComplete: f,
        onReverseComplete: f,
        onCompleteParams: h,
        onReverseCompleteParams: h,
        callbackScope: m,
      });
    }),
    (a.fromTo = function (s, f, h) {
      return Li(2, arguments);
    }),
    (a.set = function (s, f) {
      return ((f.duration = 0), f.repeatDelay || (f.repeat = 0), new a(s, f));
    }),
    (a.killTweensOf = function (s, f, h) {
      return wt.killTweensOf(s, f, h);
    }),
    a
  );
})(Ji);
Qe(Pt.prototype, { _targets: [], _lazy: 0, _startAt: 0, _op: 0, _onInit: 0 });
Te("staggerTo,staggerFrom,staggerFromTo", function (_) {
  Pt[_] = function () {
    var a = new be(),
      r = gf.call(arguments, 0);
    return (r.splice(_ === "staggerFromTo" ? 5 : 4, 0, 0), a[_].apply(a, r));
  };
});
var Bf = function (a, r, u) {
    return (a[r] = u);
  },
  tg = function (a, r, u) {
    return a[r](u);
  },
  jp = function (a, r, u, s) {
    return a[r](s.fp, u);
  },
  Bp = function (a, r, u) {
    return a.setAttribute(r, u);
  },
  qf = function (a, r) {
    return Qt(a[r]) ? tg : Af(a[r]) && a.setAttribute ? Bp : Bf;
  },
  eg = function (a, r) {
    return r.set(r.t, r.p, Math.round((r.s + r.c * a) * 1e6) / 1e6, r);
  },
  qp = function (a, r) {
    return r.set(r.t, r.p, !!(r.s + r.c * a), r);
  },
  lg = function (a, r) {
    var u = r._pt,
      s = "";
    if (!a && r.b) s = r.b;
    else if (a === 1 && r.e) s = r.e;
    else {
      for (; u;)
        ((s =
          u.p +
          (u.m ? u.m(u.s + u.c * a) : Math.round((u.s + u.c * a) * 1e4) / 1e4) +
          s),
          (u = u._next));
      s += r.c;
    }
    r.set(r.t, r.p, s, r);
  },
  Yf = function (a, r) {
    for (var u = r._pt; u;) (u.r(a, u.d), (u = u._next));
  },
  Yp = function (a, r, u, s) {
    for (var f = this._pt, h; f;)
      ((h = f._next), f.p === s && f.modifier(a, r, u), (f = h));
  },
  wp = function (a) {
    for (var r = this._pt, u, s; r;)
      ((s = r._next),
        (r.p === a && !r.op) || r.op === a
          ? Or(this, r, "_pt")
          : r.dep || (u = 1),
        (r = s));
    return !u;
  },
  Gp = function (a, r, u, s) {
    s.mSet(a, r, s.m.call(s.tween, u, s.mt), s);
  },
  ng = function (a) {
    for (var r = a._pt, u, s, f, h; r;) {
      for (u = r._next, s = f; s && s.pr > r.pr;) s = s._next;
      ((r._prev = s ? s._prev : h) ? (r._prev._next = r) : (f = r),
        (r._next = s) ? (s._prev = r) : (h = r),
        (r = u));
    }
    a._pt = f;
  },
  Ee = (function () {
    function _(r, u, s, f, h, m, g, d, p) {
      ((this.t = u),
        (this.s = f),
        (this.c = h),
        (this.p = s),
        (this.r = m || eg),
        (this.d = g || this),
        (this.set = d || Bf),
        (this.pr = p || 0),
        (this._next = r),
        r && (r._prev = this));
    }
    var a = _.prototype;
    return (
      (a.modifier = function (u, s, f) {
        ((this.mSet = this.mSet || this.set),
          (this.set = Gp),
          (this.m = u),
          (this.mt = f),
          (this.tween = s));
      }),
      _
    );
  })();
Te(
  Rf +
    "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",
  function (_) {
    return (Cf[_] = 1);
  },
);
Xe.TweenMax = Xe.TweenLite = Pt;
Xe.TimelineLite = Xe.TimelineMax = be;
wt = new be({
  sortChildren: !1,
  defaults: Qi,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0,
});
Le.stringFilter = Jm;
var Vn = [],
  vr = {},
  Lp = [],
  cm = 0,
  Xp = 0,
  uf = function (a) {
    return (vr[a] || Lp).map(function (r) {
      return r();
    });
  },
  vf = function () {
    var a = Date.now(),
      r = [];
    a - cm > 2 &&
      (uf("matchMediaInit"),
      Vn.forEach(function (u) {
        var s = u.queries,
          f = u.conditions,
          h,
          m,
          g,
          d;
        for (m in s)
          ((h = ol.matchMedia(s[m]).matches),
            h && (g = 1),
            h !== f[m] && ((f[m] = h), (d = 1)));
        d && (u.revert(), g && r.push(u));
      }),
      uf("matchMediaRevert"),
      r.forEach(function (u) {
        return u.onMatch(u, function (s) {
          return u.add(null, s);
        });
      }),
      (cm = a),
      uf("matchMedia"));
  },
  ag = (function () {
    function _(r, u) {
      ((this.selector = u && _f(u)),
        (this.data = []),
        (this._r = []),
        (this.isReverted = !1),
        (this.id = Xp++),
        r && this.add(r));
    }
    var a = _.prototype;
    return (
      (a.add = function (u, s, f) {
        Qt(u) && ((f = s), (s = u), (u = Qt));
        var h = this,
          m = function () {
            var d = qt,
              p = h.selector,
              v;
            return (
              d && d !== h && d.data.push(h),
              f && (h.selector = _f(f)),
              (qt = h),
              (v = s.apply(h, arguments)),
              Qt(v) && h._r.push(v),
              (qt = d),
              (h.selector = p),
              (h.isReverted = !1),
              v
            );
          };
        return (
          (h.last = m),
          u === Qt
            ? m(h, function (g) {
                return h.add(null, g);
              })
            : u
              ? (h[u] = m)
              : m
        );
      }),
      (a.ignore = function (u) {
        var s = qt;
        ((qt = null), u(this), (qt = s));
      }),
      (a.getTweens = function () {
        var u = [];
        return (
          this.data.forEach(function (s) {
            return s instanceof _
              ? u.push.apply(u, s.getTweens())
              : s instanceof Pt &&
                  !(s.parent && s.parent.data === "nested") &&
                  u.push(s);
          }),
          u
        );
      }),
      (a.clear = function () {
        this._r.length = this.data.length = 0;
      }),
      (a.kill = function (u, s) {
        var f = this;
        if (
          (u
            ? (function () {
                for (var m = f.getTweens(), g = f.data.length, d; g--;)
                  ((d = f.data[g]),
                    d.data === "isFlip" &&
                      (d.revert(),
                      d.getChildren(!0, !0, !1).forEach(function (p) {
                        return m.splice(m.indexOf(p), 1);
                      })));
                for (
                  m
                    .map(function (p) {
                      return {
                        g:
                          p._dur ||
                          p._delay ||
                          (p._sat && !p._sat.vars.immediateRender)
                            ? p.globalTime(0)
                            : -1 / 0,
                        t: p,
                      };
                    })
                    .sort(function (p, v) {
                      return v.g - p.g || -1 / 0;
                    })
                    .forEach(function (p) {
                      return p.t.revert(u);
                    }),
                    g = f.data.length;
                  g--;
                )
                  ((d = f.data[g]),
                    d instanceof be
                      ? d.data !== "nested" &&
                        (d.scrollTrigger && d.scrollTrigger.revert(), d.kill())
                      : !(d instanceof Pt) && d.revert && d.revert(u));
                (f._r.forEach(function (p) {
                  return p(u, f);
                }),
                  (f.isReverted = !0));
              })()
            : this.data.forEach(function (m) {
                return m.kill && m.kill();
              }),
          this.clear(),
          s)
        )
          for (var h = Vn.length; h--;) Vn[h].id === this.id && Vn.splice(h, 1);
      }),
      (a.revert = function (u) {
        this.kill(u || {});
      }),
      _
    );
  })(),
  Qp = (function () {
    function _(r) {
      ((this.contexts = []), (this.scope = r), qt && qt.data.push(this));
    }
    var a = _.prototype;
    return (
      (a.add = function (u, s, f) {
        ml(u) || (u = { matches: u });
        var h = new ag(0, f || this.scope),
          m = (h.conditions = {}),
          g,
          d,
          p;
        (qt && !h.selector && (h.selector = qt.selector),
          this.contexts.push(h),
          (s = h.add("onMatch", s)),
          (h.queries = u));
        for (d in u)
          d === "all"
            ? (p = 1)
            : ((g = ol.matchMedia(u[d])),
              g &&
                (Vn.indexOf(h) < 0 && Vn.push(h),
                (m[d] = g.matches) && (p = 1),
                g.addListener
                  ? g.addListener(vf)
                  : g.addEventListener("change", vf)));
        return (
          p &&
            s(h, function (v) {
              return h.add(null, v);
            }),
          this
        );
      }),
      (a.revert = function (u) {
        this.kill(u || {});
      }),
      (a.kill = function (u) {
        this.contexts.forEach(function (s) {
          return s.kill(u, !0);
        });
      }),
      _
    );
  })(),
  Er = {
    registerPlugin: function () {
      for (var a = arguments.length, r = new Array(a), u = 0; u < a; u++)
        r[u] = arguments[u];
      r.forEach(function (s) {
        return Zm(s);
      });
    },
    timeline: function (a) {
      return new be(a);
    },
    getTweensOf: function (a, r) {
      return wt.getTweensOf(a, r);
    },
    getProperty: function (a, r, u, s) {
      le(a) && (a = nl(a)[0]);
      var f = Ln(a || {}).get,
        h = u ? Um : Rm;
      return (
        u === "native" && (u = ""),
        a &&
          (r
            ? h(((qe[r] && qe[r].get) || f)(a, r, u, s))
            : function (m, g, d) {
                return h(((qe[m] && qe[m].get) || f)(a, m, g, d));
              })
      );
    },
    quickSetter: function (a, r, u) {
      if (((a = nl(a)), a.length > 1)) {
        var s = a.map(function (p) {
            return Ae.quickSetter(p, r, u);
          }),
          f = s.length;
        return function (p) {
          for (var v = f; v--;) s[v](p);
        };
      }
      a = a[0] || {};
      var h = qe[r],
        m = Ln(a),
        g = (m.harness && (m.harness.aliases || {})[r]) || r,
        d = h
          ? function (p) {
              var v = new h();
              ((Ha._pt = 0),
                v.init(a, u ? p + u : p, Ha, 0, [a]),
                v.render(1, v),
                Ha._pt && Yf(1, Ha));
            }
          : m.set(a, g);
      return h
        ? d
        : function (p) {
            return d(a, g, u ? p + u : p, m, 1);
          };
    },
    quickTo: function (a, r, u) {
      var s,
        f = Ae.to(
          a,
          Qe(
            ((s = {}), (s[r] = "+=0.1"), (s.paused = !0), (s.stagger = 0), s),
            u || {},
          ),
        ),
        h = function (g, d, p) {
          return f.resetTo(r, g, d, p);
        };
      return ((h.tween = f), h);
    },
    isTweening: function (a) {
      return wt.getTweensOf(a, !0).length > 0;
    },
    defaults: function (a) {
      return (a && a.ease && (a.ease = Qn(a.ease, Qi.ease)), nm(Qi, a || {}));
    },
    config: function (a) {
      return nm(Le, a || {});
    },
    registerEffect: function (a) {
      var r = a.name,
        u = a.effect,
        s = a.plugins,
        f = a.defaults,
        h = a.extendTimeline;
      ((s || "").split(",").forEach(function (m) {
        return (
          m && !qe[m] && !Xe[m] && Vi(r + " effect requires " + m + " plugin.")
        );
      }),
        (ef[r] = function (m, g, d) {
          return u(nl(m), Qe(g || {}, f), d);
        }),
        h &&
          (be.prototype[r] = function (m, g, d) {
            return this.add(ef[r](m, ml(g) ? g : (d = g) && {}, this), d);
          }));
    },
    registerEase: function (a, r) {
      pt[a] = Qn(r);
    },
    parseEase: function (a, r) {
      return arguments.length ? Qn(a, r) : pt;
    },
    getById: function (a) {
      return wt.getById(a);
    },
    exportRoot: function (a, r) {
      a === void 0 && (a = {});
      var u = new be(a),
        s,
        f;
      for (
        u.smoothChildTiming = xe(a.smoothChildTiming),
          wt.remove(u),
          u._dp = 0,
          u._time = u._tTime = wt._time,
          s = wt._first;
        s;
      )
        ((f = s._next),
          (r ||
            !(
              !s._dur &&
              s instanceof Pt &&
              s.vars.onComplete === s._targets[0]
            )) &&
            hl(u, s, s._start - s._delay),
          (s = f));
      return (hl(wt, u, 0), u);
    },
    context: function (a, r) {
      return a ? new ag(a, r) : qt;
    },
    matchMedia: function (a) {
      return new Qp(a);
    },
    matchMediaRefresh: function () {
      return (
        Vn.forEach(function (a) {
          var r = a.conditions,
            u,
            s;
          for (s in r) r[s] && ((r[s] = !1), (u = 1));
          u && a.revert();
        }) || vf()
      );
    },
    addEventListener: function (a, r) {
      var u = vr[a] || (vr[a] = []);
      ~u.indexOf(r) || u.push(r);
    },
    removeEventListener: function (a, r) {
      var u = vr[a],
        s = u && u.indexOf(r);
      s >= 0 && u.splice(s, 1);
    },
    utils: {
      wrap: Sp,
      wrapYoyo: bp,
      distribute: wm,
      random: Lm,
      snap: Gm,
      normalize: vp,
      getUnit: fe,
      clamp: gp,
      splitColor: Km,
      toArray: nl,
      selector: _f,
      mapRange: Qm,
      pipe: pp,
      unitize: yp,
      interpolate: xp,
      shuffle: Ym,
    },
    install: Am,
    effects: ef,
    ticker: Ye,
    updateRoot: be.updateRoot,
    plugins: qe,
    globalTimeline: wt,
    core: {
      PropTween: Ee,
      globals: Om,
      Tween: Pt,
      Timeline: be,
      Animation: Ji,
      getCache: Ln,
      _removeLinkedListItem: Or,
      reverting: function () {
        return ce;
      },
      context: function (a) {
        return (a && qt && (qt.data.push(a), (a._ctx = qt)), qt);
      },
      suppressOverwrites: function (a) {
        return (zf = a);
      },
    },
  };
Te("to,from,fromTo,delayedCall,set,killTweensOf", function (_) {
  return (Er[_] = Pt[_]);
});
Ye.add(be.updateRoot);
Ha = Er.to({}, { duration: 0 });
var Vp = function (a, r) {
    for (var u = a._pt; u && u.p !== r && u.op !== r && u.fp !== r;)
      u = u._next;
    return u;
  },
  Zp = function (a, r) {
    var u = a._targets,
      s,
      f,
      h;
    for (s in r)
      for (f = u.length; f--;)
        ((h = a._ptLookup[f][s]),
          h &&
            (h = h.d) &&
            (h._pt && (h = Vp(h, s)),
            h && h.modifier && h.modifier(r[s], a, u[f], s)));
  },
  rf = function (a, r) {
    return {
      name: a,
      headless: 1,
      rawVars: 1,
      init: function (s, f, h) {
        h._onInit = function (m) {
          var g, d;
          if (
            (le(f) &&
              ((g = {}),
              Te(f, function (p) {
                return (g[p] = 1);
              }),
              (f = g)),
            r)
          ) {
            g = {};
            for (d in f) g[d] = r(f[d]);
            f = g;
          }
          Zp(m, f);
        };
      },
    };
  },
  Ae =
    Er.registerPlugin(
      {
        name: "attr",
        init: function (a, r, u, s, f) {
          var h, m, g;
          this.tween = u;
          for (h in r)
            ((g = a.getAttribute(h) || ""),
              (m = this.add(
                a,
                "setAttribute",
                (g || 0) + "",
                r[h],
                s,
                f,
                0,
                0,
                h,
              )),
              (m.op = h),
              (m.b = g),
              this._props.push(h));
        },
        render: function (a, r) {
          for (var u = r._pt; u;)
            (ce ? u.set(u.t, u.p, u.b, u) : u.r(a, u.d), (u = u._next));
        },
      },
      {
        name: "endArray",
        headless: 1,
        init: function (a, r) {
          for (var u = r.length; u--;)
            this.add(a, u, a[u] || 0, r[u], 0, 0, 0, 0, 0, 1);
        },
      },
      rf("roundProps", pf),
      rf("modifiers"),
      rf("snap", Gm),
    ) || Er;
Pt.version = be.version = Ae.version = "3.15.0";
zm = 1;
Of() && Ga();
pt.Power0;
pt.Power1;
pt.Power2;
pt.Power3;
pt.Power4;
pt.Linear;
pt.Quad;
pt.Cubic;
pt.Quart;
pt.Quint;
pt.Strong;
pt.Elastic;
pt.Back;
pt.SteppedEase;
pt.Bounce;
pt.Sine;
pt.Expo;
pt.Circ;
var sm,
  fn,
  ja,
  wf,
  Gn,
  fm,
  Gf,
  Kp = function () {
    return typeof window < "u";
  },
  Bl = {},
  wn = 180 / Math.PI,
  Ba = Math.PI / 180,
  Ca = Math.atan2,
  om = 1e8,
  Lf = /([A-Z])/g,
  kp = /(left|right|width|margin|padding|x)/i,
  Jp = /[\s,\(]\S/,
  dl = {
    autoAlpha: "opacity,visibility",
    scale: "scaleX,scaleY",
    alpha: "opacity",
  },
  Sf = function (a, r) {
    return r.set(r.t, r.p, Math.round((r.s + r.c * a) * 1e4) / 1e4 + r.u, r);
  },
  Fp = function (a, r) {
    return r.set(
      r.t,
      r.p,
      a === 1 ? r.e : Math.round((r.s + r.c * a) * 1e4) / 1e4 + r.u,
      r,
    );
  },
  Wp = function (a, r) {
    return r.set(
      r.t,
      r.p,
      a ? Math.round((r.s + r.c * a) * 1e4) / 1e4 + r.u : r.b,
      r,
    );
  },
  $p = function (a, r) {
    return r.set(
      r.t,
      r.p,
      a === 1 ? r.e : a ? Math.round((r.s + r.c * a) * 1e4) / 1e4 + r.u : r.b,
      r,
    );
  },
  Pp = function (a, r) {
    var u = r.s + r.c * a;
    r.set(r.t, r.p, ~~(u + (u < 0 ? -0.5 : 0.5)) + r.u, r);
  },
  ig = function (a, r) {
    return r.set(r.t, r.p, a ? r.e : r.b, r);
  },
  ug = function (a, r) {
    return r.set(r.t, r.p, a !== 1 ? r.b : r.e, r);
  },
  Ip = function (a, r, u) {
    return (a.style[r] = u);
  },
  ty = function (a, r, u) {
    return a.style.setProperty(r, u);
  },
  ey = function (a, r, u) {
    return (a._gsap[r] = u);
  },
  ly = function (a, r, u) {
    return (a._gsap.scaleX = a._gsap.scaleY = u);
  },
  ny = function (a, r, u, s, f) {
    var h = a._gsap;
    ((h.scaleX = h.scaleY = u), h.renderTransform(f, h));
  },
  ay = function (a, r, u, s, f) {
    var h = a._gsap;
    ((h[r] = u), h.renderTransform(f, h));
  },
  Gt = "transform",
  ze = Gt + "Origin",
  iy = function _(a, r) {
    var u = this,
      s = this.target,
      f = s.style,
      h = s._gsap;
    if (a in Bl && f) {
      if (((this.tfm = this.tfm || {}), a !== "transform"))
        ((a = dl[a] || a),
          ~a.indexOf(",")
            ? a.split(",").forEach(function (m) {
                return (u.tfm[m] = Nl(s, m));
              })
            : (this.tfm[a] = h.x ? h[a] : Nl(s, a)),
          a === ze && (this.tfm.zOrigin = h.zOrigin));
      else
        return dl.transform.split(",").forEach(function (m) {
          return _.call(u, m, r);
        });
      if (this.props.indexOf(Gt) >= 0) return;
      (h.svg &&
        ((this.svgo = s.getAttribute("data-svg-origin")),
        this.props.push(ze, r, "")),
        (a = Gt));
    }
    (f || r) && this.props.push(a, r, f[a]);
  },
  rg = function (a) {
    a.translate &&
      (a.removeProperty("translate"),
      a.removeProperty("scale"),
      a.removeProperty("rotate"));
  },
  uy = function () {
    var a = this.props,
      r = this.target,
      u = r.style,
      s = r._gsap,
      f,
      h;
    for (f = 0; f < a.length; f += 3)
      a[f + 1]
        ? a[f + 1] === 2
          ? r[a[f]](a[f + 2])
          : (r[a[f]] = a[f + 2])
        : a[f + 2]
          ? (u[a[f]] = a[f + 2])
          : u.removeProperty(
              a[f].substr(0, 2) === "--"
                ? a[f]
                : a[f].replace(Lf, "-$1").toLowerCase(),
            );
    if (this.tfm) {
      for (h in this.tfm) s[h] = this.tfm[h];
      (s.svg &&
        (s.renderTransform(),
        r.setAttribute("data-svg-origin", this.svgo || "")),
        (f = Gf()),
        (!f || !f.isStart) &&
          !u[Gt] &&
          (rg(u),
          s.zOrigin &&
            u[ze] &&
            ((u[ze] += " " + s.zOrigin + "px"),
            (s.zOrigin = 0),
            s.renderTransform()),
          (s.uncache = 1)));
    }
  },
  cg = function (a, r) {
    var u = { target: a, props: [], revert: uy, save: iy };
    return (
      a._gsap || Ae.core.getCache(a),
      r &&
        a.style &&
        a.nodeType &&
        r.split(",").forEach(function (s) {
          return u.save(s);
        }),
      u
    );
  },
  sg,
  bf = function (a, r) {
    var u = fn.createElementNS
      ? fn.createElementNS(
          (r || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"),
          a,
        )
      : fn.createElement(a);
    return u && u.style ? u : fn.createElement(a);
  },
  Ge = function _(a, r, u) {
    var s = getComputedStyle(a);
    return (
      s[r] ||
      s.getPropertyValue(r.replace(Lf, "-$1").toLowerCase()) ||
      s.getPropertyValue(r) ||
      (!u && _(a, La(r) || r, 1)) ||
      ""
    );
  },
  hm = "O,Moz,ms,Ms,Webkit".split(","),
  La = function (a, r, u) {
    var s = r || Gn,
      f = s.style,
      h = 5;
    if (a in f && !u) return a;
    for (
      a = a.charAt(0).toUpperCase() + a.substr(1);
      h-- && !(hm[h] + a in f);
    );
    return h < 0 ? null : (h === 3 ? "ms" : h >= 0 ? hm[h] : "") + a;
  },
  xf = function () {
    Kp() &&
      window.document &&
      ((sm = window),
      (fn = sm.document),
      (ja = fn.documentElement),
      (Gn = bf("div") || { style: {} }),
      bf("div"),
      (Gt = La(Gt)),
      (ze = Gt + "Origin"),
      (Gn.style.cssText =
        "border-width:0;line-height:0;position:absolute;padding:0"),
      (sg = !!La("perspective")),
      (Gf = Ae.core.reverting),
      (wf = 1));
  },
  dm = function (a) {
    var r = a.ownerSVGElement,
      u = bf(
        "svg",
        (r && r.getAttribute("xmlns")) || "http://www.w3.org/2000/svg",
      ),
      s = a.cloneNode(!0),
      f;
    ((s.style.display = "block"), u.appendChild(s), ja.appendChild(u));
    try {
      f = s.getBBox();
    } catch {}
    return (u.removeChild(s), ja.removeChild(u), f);
  },
  mm = function (a, r) {
    for (var u = r.length; u--;)
      if (a.hasAttribute(r[u])) return a.getAttribute(r[u]);
  },
  fg = function (a) {
    var r, u;
    try {
      r = a.getBBox();
    } catch {
      ((r = dm(a)), (u = 1));
    }
    return (
      (r && (r.width || r.height)) || u || (r = dm(a)),
      r && !r.width && !r.x && !r.y
        ? {
            x: +mm(a, ["x", "cx", "x1"]) || 0,
            y: +mm(a, ["y", "cy", "y1"]) || 0,
            width: 0,
            height: 0,
          }
        : r
    );
  },
  og = function (a) {
    return !!(a.getCTM && (!a.parentNode || a.ownerSVGElement) && fg(a));
  },
  gn = function (a, r) {
    if (r) {
      var u = a.style,
        s;
      (r in Bl && r !== ze && (r = Gt),
        u.removeProperty
          ? ((s = r.substr(0, 2)),
            (s === "ms" || r.substr(0, 6) === "webkit") && (r = "-" + r),
            u.removeProperty(
              s === "--" ? r : r.replace(Lf, "-$1").toLowerCase(),
            ))
          : u.removeAttribute(r));
    }
  },
  on = function (a, r, u, s, f, h) {
    var m = new Ee(a._pt, r, u, 0, 1, h ? ug : ig);
    return ((a._pt = m), (m.b = s), (m.e = f), a._props.push(u), m);
  },
  gm = { deg: 1, rad: 1, turn: 1 },
  ry = { grid: 1, flex: 1 },
  _n = function _(a, r, u, s) {
    var f = parseFloat(u) || 0,
      h = (u + "").trim().substr((f + "").length) || "px",
      m = Gn.style,
      g = kp.test(r),
      d = a.tagName.toLowerCase() === "svg",
      p = (d ? "client" : "offset") + (g ? "Width" : "Height"),
      v = 100,
      x = s === "px",
      z = s === "%",
      C,
      S,
      H,
      w;
    if (s === h || !f || gm[s] || gm[h]) return f;
    if (
      (h !== "px" && !x && (f = _(a, r, u, "px")),
      (w = a.getCTM && og(a)),
      (z || h === "%") && (Bl[r] || ~r.indexOf("adius")))
    )
      return (
        (C = w ? a.getBBox()[g ? "width" : "height"] : a[p]),
        kt(z ? (f / C) * v : (f / 100) * C)
      );
    if (
      ((m[g ? "width" : "height"] = v + (x ? h : s)),
      (S =
        (s !== "rem" && ~r.indexOf("adius")) ||
        (s === "em" && a.appendChild && !d)
          ? a
          : a.parentNode),
      w && (S = (a.ownerSVGElement || {}).parentNode),
      (!S || S === fn || !S.appendChild) && (S = fn.body),
      (H = S._gsap),
      H && z && H.width && g && H.time === Ye.time && !H.uncache)
    )
      return kt((f / H.width) * v);
    if (z && (r === "height" || r === "width")) {
      var L = a.style[r];
      ((a.style[r] = v + s), (C = a[p]), L ? (a.style[r] = L) : gn(a, r));
    } else
      ((z || h === "%") &&
        !ry[Ge(S, "display")] &&
        (m.position = Ge(a, "position")),
        S === a && (m.position = "static"),
        S.appendChild(Gn),
        (C = Gn[p]),
        S.removeChild(Gn),
        (m.position = "absolute"));
    return (
      g && z && ((H = Ln(S)), (H.time = Ye.time), (H.width = S[p])),
      kt(x ? (C * f) / v : C && f ? (v / C) * f : 0)
    );
  },
  Nl = function (a, r, u, s) {
    var f;
    return (
      wf || xf(),
      r in dl &&
        r !== "transform" &&
        ((r = dl[r]), ~r.indexOf(",") && (r = r.split(",")[0])),
      Bl[r] && r !== "transform"
        ? ((f = Wi(a, s)),
          (f =
            r !== "transformOrigin"
              ? f[r]
              : f.svg
                ? f.origin
                : Ar(Ge(a, ze)) + " " + f.zOrigin + "px"))
        : ((f = a.style[r]),
          (!f || f === "auto" || s || ~(f + "").indexOf("calc(")) &&
            (f =
              (zr[r] && zr[r](a, r, u)) ||
              Ge(a, r) ||
              Dm(a, r) ||
              (r === "opacity" ? 1 : 0))),
      u && !~(f + "").trim().indexOf(" ") ? _n(a, r, f, u) + u : f
    );
  },
  cy = function (a, r, u, s) {
    if (!u || u === "none") {
      var f = La(r, a, 1),
        h = f && Ge(a, f, 1);
      h && h !== u
        ? ((r = f), (u = h))
        : r === "borderColor" && (u = Ge(a, "borderTopColor"));
    }
    var m = new Ee(this._pt, a.style, r, 0, 1, lg),
      g = 0,
      d = 0,
      p,
      v,
      x,
      z,
      C,
      S,
      H,
      w,
      L,
      Q,
      Z,
      X;
    if (
      ((m.b = u),
      (m.e = s),
      (u += ""),
      (s += ""),
      s.substring(0, 6) === "var(--" &&
        (s = Ge(a, s.substring(4, s.indexOf(")")))),
      s === "auto" &&
        ((S = a.style[r]),
        (a.style[r] = s),
        (s = Ge(a, r) || s),
        S ? (a.style[r] = S) : gn(a, r)),
      (p = [u, s]),
      Jm(p),
      (u = p[0]),
      (s = p[1]),
      (x = u.match(Ua) || []),
      (X = s.match(Ua) || []),
      X.length)
    ) {
      for (; (v = Ua.exec(s));)
        ((H = v[0]),
          (L = s.substring(g, v.index)),
          C
            ? (C = (C + 1) % 5)
            : (L.substr(-5) === "rgba(" || L.substr(-5) === "hsla(") && (C = 1),
          H !== (S = x[d++] || "") &&
            ((z = parseFloat(S) || 0),
            (Z = S.substr((z + "").length)),
            H.charAt(1) === "=" && (H = Na(z, H) + Z),
            (w = parseFloat(H)),
            (Q = H.substr((w + "").length)),
            (g = Ua.lastIndex - Q.length),
            Q ||
              ((Q = Q || Le.units[r] || Z),
              g === s.length && ((s += Q), (m.e += Q))),
            Z !== Q && (z = _n(a, r, S, Q) || 0),
            (m._pt = {
              _next: m._pt,
              p: L || d === 1 ? L : ",",
              s: z,
              c: w - z,
              m: (C && C < 4) || r === "zIndex" ? Math.round : 0,
            })));
      m.c = g < s.length ? s.substring(g, s.length) : "";
    } else m.r = r === "display" && s === "none" ? ug : ig;
    return (Em.test(s) && (m.e = 0), (this._pt = m), m);
  },
  _m = { top: "0%", bottom: "100%", left: "0%", right: "100%", center: "50%" },
  sy = function (a) {
    var r = a.split(" "),
      u = r[0],
      s = r[1] || "50%";
    return (
      (u === "top" || u === "bottom" || s === "left" || s === "right") &&
        ((a = u), (u = s), (s = a)),
      (r[0] = _m[u] || u),
      (r[1] = _m[s] || s),
      r.join(" ")
    );
  },
  fy = function (a, r) {
    if (r.tween && r.tween._time === r.tween._dur) {
      var u = r.t,
        s = u.style,
        f = r.u,
        h = u._gsap,
        m,
        g,
        d;
      if (f === "all" || f === !0) ((s.cssText = ""), (g = 1));
      else
        for (f = f.split(","), d = f.length; --d > -1;)
          ((m = f[d]),
            Bl[m] && ((g = 1), (m = m === "transformOrigin" ? ze : Gt)),
            gn(u, m));
      g &&
        (gn(u, Gt),
        h &&
          (h.svg && u.removeAttribute("transform"),
          (s.scale = s.rotate = s.translate = "none"),
          Wi(u, 1),
          (h.uncache = 1),
          rg(s)));
    }
  },
  zr = {
    clearProps: function (a, r, u, s, f) {
      if (f.data !== "isFromStart") {
        var h = (a._pt = new Ee(a._pt, r, u, 0, 0, fy));
        return ((h.u = s), (h.pr = -10), (h.tween = f), a._props.push(u), 1);
      }
    },
  },
  Fi = [1, 0, 0, 1, 0, 0],
  hg = {},
  dg = function (a) {
    return a === "matrix(1, 0, 0, 1, 0, 0)" || a === "none" || !a;
  },
  pm = function (a) {
    var r = Ge(a, Gt);
    return dg(r) ? Fi : r.substr(7).match(Tm).map(kt);
  },
  Xf = function (a, r) {
    var u = a._gsap || Ln(a),
      s = a.style,
      f = pm(a),
      h,
      m,
      g,
      d;
    return u.svg && a.getAttribute("transform")
      ? ((g = a.transform.baseVal.consolidate().matrix),
        (f = [g.a, g.b, g.c, g.d, g.e, g.f]),
        f.join(",") === "1,0,0,1,0,0" ? Fi : f)
      : (f === Fi &&
          !a.offsetParent &&
          a !== ja &&
          !u.svg &&
          ((g = s.display),
          (s.display = "block"),
          (h = a.parentNode),
          (!h || (!a.offsetParent && !a.getBoundingClientRect().width)) &&
            ((d = 1), (m = a.nextElementSibling), ja.appendChild(a)),
          (f = pm(a)),
          g ? (s.display = g) : gn(a, "display"),
          d &&
            (m
              ? h.insertBefore(a, m)
              : h
                ? h.appendChild(a)
                : ja.removeChild(a))),
        r && f.length > 6 ? [f[0], f[1], f[4], f[5], f[12], f[13]] : f);
  },
  Tf = function (a, r, u, s, f, h) {
    var m = a._gsap,
      g = f || Xf(a, !0),
      d = m.xOrigin || 0,
      p = m.yOrigin || 0,
      v = m.xOffset || 0,
      x = m.yOffset || 0,
      z = g[0],
      C = g[1],
      S = g[2],
      H = g[3],
      w = g[4],
      L = g[5],
      Q = r.split(" "),
      Z = parseFloat(Q[0]) || 0,
      X = parseFloat(Q[1]) || 0,
      V,
      N,
      K,
      J;
    (u
      ? g !== Fi &&
        (N = z * H - C * S) &&
        ((K = Z * (H / N) + X * (-S / N) + (S * L - H * w) / N),
        (J = Z * (-C / N) + X * (z / N) - (z * L - C * w) / N),
        (Z = K),
        (X = J))
      : ((V = fg(a)),
        (Z = V.x + (~Q[0].indexOf("%") ? (Z / 100) * V.width : Z)),
        (X = V.y + (~(Q[1] || Q[0]).indexOf("%") ? (X / 100) * V.height : X))),
      s || (s !== !1 && m.smooth)
        ? ((w = Z - d),
          (L = X - p),
          (m.xOffset = v + (w * z + L * S) - w),
          (m.yOffset = x + (w * C + L * H) - L))
        : (m.xOffset = m.yOffset = 0),
      (m.xOrigin = Z),
      (m.yOrigin = X),
      (m.smooth = !!s),
      (m.origin = r),
      (m.originIsAbsolute = !!u),
      (a.style[ze] = "0px 0px"),
      h &&
        (on(h, m, "xOrigin", d, Z),
        on(h, m, "yOrigin", p, X),
        on(h, m, "xOffset", v, m.xOffset),
        on(h, m, "yOffset", x, m.yOffset)),
      a.setAttribute("data-svg-origin", Z + " " + X));
  },
  Wi = function (a, r) {
    var u = a._gsap || new Wm(a);
    if ("x" in u && !r && !u.uncache) return u;
    var s = a.style,
      f = u.scaleX < 0,
      h = "px",
      m = "deg",
      g = getComputedStyle(a),
      d = Ge(a, ze) || "0",
      p,
      v,
      x,
      z,
      C,
      S,
      H,
      w,
      L,
      Q,
      Z,
      X,
      V,
      N,
      K,
      J,
      tt,
      mt,
      ut,
      yt,
      St,
      Et,
      R,
      k,
      P,
      gt,
      vt,
      E,
      q,
      F,
      W,
      at;
    return (
      (p = v = x = S = H = w = L = Q = Z = 0),
      (z = C = 1),
      (u.svg = !!(a.getCTM && og(a))),
      g.translate &&
        ((g.translate !== "none" ||
          g.scale !== "none" ||
          g.rotate !== "none") &&
          (s[Gt] =
            (g.translate !== "none"
              ? "translate3d(" +
                (g.translate + " 0 0").split(" ").slice(0, 3).join(", ") +
                ") "
              : "") +
            (g.rotate !== "none" ? "rotate(" + g.rotate + ") " : "") +
            (g.scale !== "none"
              ? "scale(" + g.scale.split(" ").join(",") + ") "
              : "") +
            (g[Gt] !== "none" ? g[Gt] : "")),
        (s.scale = s.rotate = s.translate = "none")),
      (N = Xf(a, u.svg)),
      u.svg &&
        (u.uncache
          ? ((P = a.getBBox()),
            (d = u.xOrigin - P.x + "px " + (u.yOrigin - P.y) + "px"),
            (k = ""))
          : (k = !r && a.getAttribute("data-svg-origin")),
        Tf(a, k || d, !!k || u.originIsAbsolute, u.smooth !== !1, N)),
      (X = u.xOrigin || 0),
      (V = u.yOrigin || 0),
      N !== Fi &&
        ((mt = N[0]),
        (ut = N[1]),
        (yt = N[2]),
        (St = N[3]),
        (p = Et = N[4]),
        (v = R = N[5]),
        N.length === 6
          ? ((z = Math.sqrt(mt * mt + ut * ut)),
            (C = Math.sqrt(St * St + yt * yt)),
            (S = mt || ut ? Ca(ut, mt) * wn : 0),
            (L = yt || St ? Ca(yt, St) * wn + S : 0),
            L && (C *= Math.abs(Math.cos(L * Ba))),
            u.svg &&
              ((p -= X - (X * mt + V * yt)), (v -= V - (X * ut + V * St))))
          : ((at = N[6]),
            (F = N[7]),
            (vt = N[8]),
            (E = N[9]),
            (q = N[10]),
            (W = N[11]),
            (p = N[12]),
            (v = N[13]),
            (x = N[14]),
            (K = Ca(at, q)),
            (H = K * wn),
            K &&
              ((J = Math.cos(-K)),
              (tt = Math.sin(-K)),
              (k = Et * J + vt * tt),
              (P = R * J + E * tt),
              (gt = at * J + q * tt),
              (vt = Et * -tt + vt * J),
              (E = R * -tt + E * J),
              (q = at * -tt + q * J),
              (W = F * -tt + W * J),
              (Et = k),
              (R = P),
              (at = gt)),
            (K = Ca(-yt, q)),
            (w = K * wn),
            K &&
              ((J = Math.cos(-K)),
              (tt = Math.sin(-K)),
              (k = mt * J - vt * tt),
              (P = ut * J - E * tt),
              (gt = yt * J - q * tt),
              (W = St * tt + W * J),
              (mt = k),
              (ut = P),
              (yt = gt)),
            (K = Ca(ut, mt)),
            (S = K * wn),
            K &&
              ((J = Math.cos(K)),
              (tt = Math.sin(K)),
              (k = mt * J + ut * tt),
              (P = Et * J + R * tt),
              (ut = ut * J - mt * tt),
              (R = R * J - Et * tt),
              (mt = k),
              (Et = P)),
            H &&
              Math.abs(H) + Math.abs(S) > 359.9 &&
              ((H = S = 0), (w = 180 - w)),
            (z = kt(Math.sqrt(mt * mt + ut * ut + yt * yt))),
            (C = kt(Math.sqrt(R * R + at * at))),
            (K = Ca(Et, R)),
            (L = Math.abs(K) > 2e-4 ? K * wn : 0),
            (Z = W ? 1 / (W < 0 ? -W : W) : 0)),
        u.svg &&
          ((k = a.getAttribute("transform")),
          (u.forceCSS = a.setAttribute("transform", "") || !dg(Ge(a, Gt))),
          k && a.setAttribute("transform", k))),
      Math.abs(L) > 90 &&
        Math.abs(L) < 270 &&
        (f
          ? ((z *= -1), (L += S <= 0 ? 180 : -180), (S += S <= 0 ? 180 : -180))
          : ((C *= -1), (L += L <= 0 ? 180 : -180))),
      (r = r || u.uncache),
      (u.x =
        p -
        ((u.xPercent =
          p &&
          ((!r && u.xPercent) ||
            (Math.round(a.offsetWidth / 2) === Math.round(-p) ? -50 : 0)))
          ? (a.offsetWidth * u.xPercent) / 100
          : 0) +
        h),
      (u.y =
        v -
        ((u.yPercent =
          v &&
          ((!r && u.yPercent) ||
            (Math.round(a.offsetHeight / 2) === Math.round(-v) ? -50 : 0)))
          ? (a.offsetHeight * u.yPercent) / 100
          : 0) +
        h),
      (u.z = x + h),
      (u.scaleX = kt(z)),
      (u.scaleY = kt(C)),
      (u.rotation = kt(S) + m),
      (u.rotationX = kt(H) + m),
      (u.rotationY = kt(w) + m),
      (u.skewX = L + m),
      (u.skewY = Q + m),
      (u.transformPerspective = Z + h),
      (u.zOrigin = parseFloat(d.split(" ")[2]) || (!r && u.zOrigin) || 0) &&
        (s[ze] = Ar(d)),
      (u.xOffset = u.yOffset = 0),
      (u.force3D = Le.force3D),
      (u.renderTransform = u.svg ? hy : sg ? mg : oy),
      (u.uncache = 0),
      u
    );
  },
  Ar = function (a) {
    return (a = a.split(" "))[0] + " " + a[1];
  },
  cf = function (a, r, u) {
    var s = fe(r);
    return kt(parseFloat(r) + parseFloat(_n(a, "x", u + "px", s))) + s;
  },
  oy = function (a, r) {
    ((r.z = "0px"),
      (r.rotationY = r.rotationX = "0deg"),
      (r.force3D = 0),
      mg(a, r));
  },
  qn = "0deg",
  qi = "0px",
  Yn = ") ",
  mg = function (a, r) {
    var u = r || this,
      s = u.xPercent,
      f = u.yPercent,
      h = u.x,
      m = u.y,
      g = u.z,
      d = u.rotation,
      p = u.rotationY,
      v = u.rotationX,
      x = u.skewX,
      z = u.skewY,
      C = u.scaleX,
      S = u.scaleY,
      H = u.transformPerspective,
      w = u.force3D,
      L = u.target,
      Q = u.zOrigin,
      Z = "",
      X = (w === "auto" && a && a !== 1) || w === !0;
    if (Q && (v !== qn || p !== qn)) {
      var V = parseFloat(p) * Ba,
        N = Math.sin(V),
        K = Math.cos(V),
        J;
      ((V = parseFloat(v) * Ba),
        (J = Math.cos(V)),
        (h = cf(L, h, N * J * -Q)),
        (m = cf(L, m, -Math.sin(V) * -Q)),
        (g = cf(L, g, K * J * -Q + Q)));
    }
    (H !== qi && (Z += "perspective(" + H + Yn),
      (s || f) && (Z += "translate(" + s + "%, " + f + "%) "),
      (X || h !== qi || m !== qi || g !== qi) &&
        (Z +=
          g !== qi || X
            ? "translate3d(" + h + ", " + m + ", " + g + ") "
            : "translate(" + h + ", " + m + Yn),
      d !== qn && (Z += "rotate(" + d + Yn),
      p !== qn && (Z += "rotateY(" + p + Yn),
      v !== qn && (Z += "rotateX(" + v + Yn),
      (x !== qn || z !== qn) && (Z += "skew(" + x + ", " + z + Yn),
      (C !== 1 || S !== 1) && (Z += "scale(" + C + ", " + S + Yn),
      (L.style[Gt] = Z || "translate(0, 0)"));
  },
  hy = function (a, r) {
    var u = r || this,
      s = u.xPercent,
      f = u.yPercent,
      h = u.x,
      m = u.y,
      g = u.rotation,
      d = u.skewX,
      p = u.skewY,
      v = u.scaleX,
      x = u.scaleY,
      z = u.target,
      C = u.xOrigin,
      S = u.yOrigin,
      H = u.xOffset,
      w = u.yOffset,
      L = u.forceCSS,
      Q = parseFloat(h),
      Z = parseFloat(m),
      X,
      V,
      N,
      K,
      J;
    ((g = parseFloat(g)),
      (d = parseFloat(d)),
      (p = parseFloat(p)),
      p && ((p = parseFloat(p)), (d += p), (g += p)),
      g || d
        ? ((g *= Ba),
          (d *= Ba),
          (X = Math.cos(g) * v),
          (V = Math.sin(g) * v),
          (N = Math.sin(g - d) * -x),
          (K = Math.cos(g - d) * x),
          d &&
            ((p *= Ba),
            (J = Math.tan(d - p)),
            (J = Math.sqrt(1 + J * J)),
            (N *= J),
            (K *= J),
            p &&
              ((J = Math.tan(p)),
              (J = Math.sqrt(1 + J * J)),
              (X *= J),
              (V *= J))),
          (X = kt(X)),
          (V = kt(V)),
          (N = kt(N)),
          (K = kt(K)))
        : ((X = v), (K = x), (V = N = 0)),
      ((Q && !~(h + "").indexOf("px")) || (Z && !~(m + "").indexOf("px"))) &&
        ((Q = _n(z, "x", h, "px")), (Z = _n(z, "y", m, "px"))),
      (C || S || H || w) &&
        ((Q = kt(Q + C - (C * X + S * N) + H)),
        (Z = kt(Z + S - (C * V + S * K) + w))),
      (s || f) &&
        ((J = z.getBBox()),
        (Q = kt(Q + (s / 100) * J.width)),
        (Z = kt(Z + (f / 100) * J.height))),
      (J =
        "matrix(" + X + "," + V + "," + N + "," + K + "," + Q + "," + Z + ")"),
      z.setAttribute("transform", J),
      L && (z.style[Gt] = J));
  },
  dy = function (a, r, u, s, f) {
    var h = 360,
      m = le(f),
      g = parseFloat(f) * (m && ~f.indexOf("rad") ? wn : 1),
      d = g - s,
      p = s + d + "deg",
      v,
      x;
    return (
      m &&
        ((v = f.split("_")[1]),
        v === "short" && ((d %= h), d !== d % (h / 2) && (d += d < 0 ? h : -h)),
        v === "cw" && d < 0
          ? (d = ((d + h * om) % h) - ~~(d / h) * h)
          : v === "ccw" && d > 0 && (d = ((d - h * om) % h) - ~~(d / h) * h)),
      (a._pt = x = new Ee(a._pt, r, u, s, d, Fp)),
      (x.e = p),
      (x.u = "deg"),
      a._props.push(u),
      x
    );
  },
  ym = function (a, r) {
    for (var u in r) a[u] = r[u];
    return a;
  },
  my = function (a, r, u) {
    var s = ym({}, u._gsap),
      f = "perspective,force3D,transformOrigin,svgOrigin",
      h = u.style,
      m,
      g,
      d,
      p,
      v,
      x,
      z,
      C;
    s.svg
      ? ((d = u.getAttribute("transform")),
        u.setAttribute("transform", ""),
        (h[Gt] = r),
        (m = Wi(u, 1)),
        gn(u, Gt),
        u.setAttribute("transform", d))
      : ((d = getComputedStyle(u)[Gt]),
        (h[Gt] = r),
        (m = Wi(u, 1)),
        (h[Gt] = d));
    for (g in Bl)
      ((d = s[g]),
        (p = m[g]),
        d !== p &&
          f.indexOf(g) < 0 &&
          ((z = fe(d)),
          (C = fe(p)),
          (v = z !== C ? _n(u, g, d, C) : parseFloat(d)),
          (x = parseFloat(p)),
          (a._pt = new Ee(a._pt, m, g, v, x - v, Sf)),
          (a._pt.u = C || 0),
          a._props.push(g)));
    ym(m, s);
  };
Te("padding,margin,Width,Radius", function (_, a) {
  var r = "Top",
    u = "Right",
    s = "Bottom",
    f = "Left",
    h = (a < 3 ? [r, u, s, f] : [r + f, r + u, s + u, s + f]).map(function (m) {
      return a < 2 ? _ + m : "border" + m + _;
    });
  zr[a > 1 ? "border" + _ : _] = function (m, g, d, p, v) {
    var x, z;
    if (arguments.length < 4)
      return (
        (x = h.map(function (C) {
          return Nl(m, C, d);
        })),
        (z = x.join(" ")),
        z.split(x[0]).length === 5 ? x[0] : z
      );
    ((x = (p + "").split(" ")),
      (z = {}),
      h.forEach(function (C, S) {
        return (z[C] = x[S] = x[S] || x[((S - 1) / 2) | 0]);
      }),
      m.init(g, z, v));
  };
});
var gg = {
  name: "css",
  register: xf,
  targetTest: function (a) {
    return a.style && a.nodeType;
  },
  init: function (a, r, u, s, f) {
    var h = this._props,
      m = a.style,
      g = u.vars.startAt,
      d,
      p,
      v,
      x,
      z,
      C,
      S,
      H,
      w,
      L,
      Q,
      Z,
      X,
      V,
      N,
      K,
      J;
    (wf || xf(),
      (this.styles = this.styles || cg(a)),
      (K = this.styles.props),
      (this.tween = u));
    for (S in r)
      if (S !== "autoRound" && ((p = r[S]), !(qe[S] && $m(S, r, u, s, a, f)))) {
        if (
          ((z = typeof p),
          (C = zr[S]),
          z === "function" && ((p = p.call(u, s, a, f)), (z = typeof p)),
          z === "string" && ~p.indexOf("random(") && (p = Ki(p)),
          C)
        )
          C(this, a, S, p, u) && (N = 1);
        else if (S.substr(0, 2) === "--")
          ((d = (getComputedStyle(a).getPropertyValue(S) + "").trim()),
            (p += ""),
            (dn.lastIndex = 0),
            dn.test(d) ||
              ((H = fe(d)),
              (w = fe(p)),
              w ? H !== w && (d = _n(a, S, d, w) + w) : H && (p += H)),
            this.add(m, "setProperty", d, p, s, f, 0, 0, S),
            h.push(S),
            K.push(S, 0, m[S]));
        else if (z !== "undefined") {
          if (
            (g && S in g
              ? ((d = typeof g[S] == "function" ? g[S].call(u, s, a, f) : g[S]),
                le(d) && ~d.indexOf("random(") && (d = Ki(d)),
                fe(d + "") ||
                  d === "auto" ||
                  (d += Le.units[S] || fe(Nl(a, S)) || ""),
                (d + "").charAt(1) === "=" && (d = Nl(a, S)))
              : (d = Nl(a, S)),
            (x = parseFloat(d)),
            (L = z === "string" && p.charAt(1) === "=" && p.substr(0, 2)),
            L && (p = p.substr(2)),
            (v = parseFloat(p)),
            S in dl &&
              (S === "autoAlpha" &&
                (x === 1 && Nl(a, "visibility") === "hidden" && v && (x = 0),
                K.push("visibility", 0, m.visibility),
                on(
                  this,
                  m,
                  "visibility",
                  x ? "inherit" : "hidden",
                  v ? "inherit" : "hidden",
                  !v,
                )),
              S !== "scale" &&
                S !== "transform" &&
                ((S = dl[S]), ~S.indexOf(",") && (S = S.split(",")[0]))),
            (Q = S in Bl),
            Q)
          ) {
            if (
              (this.styles.save(S),
              (J = p),
              z === "string" && p.substring(0, 6) === "var(--")
            ) {
              if (
                ((p = Ge(a, p.substring(4, p.indexOf(")")))),
                p.substring(0, 5) === "calc(")
              ) {
                var tt = a.style.perspective;
                ((a.style.perspective = p),
                  (p = Ge(a, "perspective")),
                  tt ? (a.style.perspective = tt) : gn(a, "perspective"));
              }
              v = parseFloat(p);
            }
            if (
              (Z ||
                ((X = a._gsap),
                (X.renderTransform && !r.parseTransform) ||
                  Wi(a, r.parseTransform),
                (V = r.smoothOrigin !== !1 && X.smooth),
                (Z = this._pt =
                  new Ee(this._pt, m, Gt, 0, 1, X.renderTransform, X, 0, -1)),
                (Z.dep = 1)),
              S === "scale")
            )
              ((this._pt = new Ee(
                this._pt,
                X,
                "scaleY",
                X.scaleY,
                (L ? Na(X.scaleY, L + v) : v) - X.scaleY || 0,
                Sf,
              )),
                (this._pt.u = 0),
                h.push("scaleY", S),
                (S += "X"));
            else if (S === "transformOrigin") {
              (K.push(ze, 0, m[ze]),
                (p = sy(p)),
                X.svg
                  ? Tf(a, p, 0, V, 0, this)
                  : ((w = parseFloat(p.split(" ")[2]) || 0),
                    w !== X.zOrigin && on(this, X, "zOrigin", X.zOrigin, w),
                    on(this, m, S, Ar(d), Ar(p))));
              continue;
            } else if (S === "svgOrigin") {
              Tf(a, p, 1, V, 0, this);
              continue;
            } else if (S in hg) {
              dy(this, X, S, x, L ? Na(x, L + p) : p);
              continue;
            } else if (S === "smoothOrigin") {
              on(this, X, "smooth", X.smooth, p);
              continue;
            } else if (S === "force3D") {
              X[S] = p;
              continue;
            } else if (S === "transform") {
              my(this, p, a);
              continue;
            }
          } else S in m || (S = La(S) || S);
          if (Q || ((v || v === 0) && (x || x === 0) && !Jp.test(p) && S in m))
            ((H = (d + "").substr((x + "").length)),
              v || (v = 0),
              (w = fe(p) || (S in Le.units ? Le.units[S] : H)),
              H !== w && (x = _n(a, S, d, w)),
              (this._pt = new Ee(
                this._pt,
                Q ? X : m,
                S,
                x,
                (L ? Na(x, L + v) : v) - x,
                !Q && (w === "px" || S === "zIndex") && r.autoRound !== !1
                  ? Pp
                  : Sf,
              )),
              (this._pt.u = w || 0),
              Q && J !== p
                ? ((this._pt.b = d), (this._pt.e = J), (this._pt.r = $p))
                : H !== w &&
                  w !== "%" &&
                  ((this._pt.b = d), (this._pt.r = Wp)));
          else if (S in m) cy.call(this, a, S, d, L ? L + p : p);
          else if (S in a) this.add(a, S, d || a[S], L ? L + p : p, s, f);
          else if (S !== "parseTransform") {
            Df(S, p);
            continue;
          }
          (Q ||
            (S in m
              ? K.push(S, 0, m[S])
              : typeof a[S] == "function"
                ? K.push(S, 2, a[S]())
                : K.push(S, 1, d || a[S])),
            h.push(S));
        }
      }
    N && ng(this);
  },
  render: function (a, r) {
    if (r.tween._time || !Gf())
      for (var u = r._pt; u;) (u.r(a, u.d), (u = u._next));
    else r.styles.revert();
  },
  get: Nl,
  aliases: dl,
  getSetter: function (a, r, u) {
    var s = dl[r];
    return (
      s && s.indexOf(",") < 0 && (r = s),
      r in Bl && r !== ze && (a._gsap.x || Nl(a, "x"))
        ? u && fm === u
          ? r === "scale"
            ? ly
            : ey
          : (fm = u || {}) && (r === "scale" ? ny : ay)
        : a.style && !Af(a.style[r])
          ? Ip
          : ~r.indexOf("-")
            ? ty
            : qf(a, r)
    );
  },
  core: { _removeProperty: gn, _getMatrix: Xf },
};
Ae.utils.checkPrefix = La;
Ae.core.getStyleSaver = cg;
(function (_, a, r, u) {
  var s = Te(_ + "," + a + "," + r, function (f) {
    Bl[f] = 1;
  });
  (Te(a, function (f) {
    ((Le.units[f] = "deg"), (hg[f] = 1));
  }),
    (dl[s[13]] = _ + "," + a),
    Te(u, function (f) {
      var h = f.split(":");
      dl[h[1]] = s[h[0]];
    }));
})(
  "x,y,z,scale,scaleX,scaleY,xPercent,yPercent",
  "rotation,rotationX,rotationY,skewX,skewY",
  "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",
  "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",
);
Te(
  "x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",
  function (_) {
    Le.units[_] = "px";
  },
);
Ae.registerPlugin(gg);
var el = Ae.registerPlugin(gg) || Ae;
el.core.Tween;
function gy({ onComplete: _ }) {
  const a = lt.useRef(null),
    r = lt.useRef(null),
    u = lt.useRef(null);
  return (
    lt.useEffect(() => {
      const s = el.timeline({
        onComplete: () => {
          (a.current && (a.current.style.display = "none"), _());
        },
      });
      (s.to(u.current, { width: "100%", duration: 1.2, ease: "power2.inOut" }),
        s.to(r.current, { opacity: 0, duration: 0.3, ease: "power2.out" }),
        s.to(u.current, { opacity: 0, duration: 0.2, ease: "power2.out" }, "<"),
        s.to(a.current, { y: "-100%", duration: 0.8, ease: "power3.inOut" }));
    }, [_]),
    j.jsxs("div", {
      "code-path": "src/components/LoadingScreen.tsx:46:5",
      ref: a,
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "#000E1C",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      },
      children: [
        j.jsx("span", {
          "code-path": "src/components/LoadingScreen.tsx:59:7",
          ref: r,
          className: "font-icelantic",
          style: {
            fontSize: "1.5rem",
            color: "#CAE9F5",
            textTransform: "uppercase",
            letterSpacing: "0.2rem",
            marginBottom: "1.5rem",
          },
          children: "我的世界",
        }),
        j.jsx("div", {
          "code-path": "src/components/LoadingScreen.tsx:72:7",
          style: {
            width: 200,
            height: 2,
            backgroundColor: "rgba(202, 233, 245, 0.2)",
            overflow: "hidden",
            borderRadius: 1,
          },
          children: j.jsx("div", {
            "code-path": "src/components/LoadingScreen.tsx:81:9",
            ref: u,
            style: { width: 0, height: "100%", backgroundColor: "#CAE9F5" },
          }),
        }),
      ],
    })
  );
}
const _y = [
    { label: "关于我", sub: "ABOUT ME", id: "about" },
    { label: "属性", sub: "FANS", id: "fans" },
    { label: "作品", sub: "WORKS", id: "works" },
    { label: "情感", sub: "EMOTIONS", id: "emotions" },
    { label: "扩列", sub: "CONTACT", id: "contact" },
  ],
  py = [
    j.jsxs(
      "svg",
      {
        "code-path": "src/sections/HomePage.tsx:20:3",
        viewBox: "0 0 80 80",
        style: { width: "100%", height: "100%" },
        children: [
          j.jsx("polygon", {
            "code-path": "src/sections/HomePage.tsx:21:5",
            points: "40,4 72,22 72,58 40,76 8,58 8,22",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1",
          }),
          j.jsx("circle", {
            "code-path": "src/sections/HomePage.tsx:22:5",
            cx: "40",
            cy: "40",
            r: "12",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "0.5",
            opacity: "0.5",
          }),
          j.jsx("circle", {
            "code-path": "src/sections/HomePage.tsx:23:5",
            cx: "40",
            cy: "40",
            r: "6",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "0.5",
            opacity: "0.3",
          }),
        ],
      },
      "0",
    ),
    j.jsxs(
      "svg",
      {
        "code-path": "src/sections/HomePage.tsx:25:3",
        viewBox: "0 0 80 80",
        style: { width: "100%", height: "100%" },
        children: [
          j.jsx("polygon", {
            "code-path": "src/sections/HomePage.tsx:26:5",
            points: "40,8 72,40 40,72 8,40",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1",
          }),
          j.jsx("line", {
            "code-path": "src/sections/HomePage.tsx:27:5",
            x1: "40",
            y1: "24",
            x2: "40",
            y2: "56",
            stroke: "currentColor",
            strokeWidth: "0.5",
            opacity: "0.5",
          }),
          j.jsx("line", {
            "code-path": "src/sections/HomePage.tsx:28:5",
            x1: "24",
            y1: "40",
            x2: "56",
            y2: "40",
            stroke: "currentColor",
            strokeWidth: "0.5",
            opacity: "0.5",
          }),
          j.jsx("circle", {
            "code-path": "src/sections/HomePage.tsx:29:5",
            cx: "40",
            cy: "40",
            r: "8",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "0.5",
            opacity: "0.3",
          }),
        ],
      },
      "1",
    ),
    j.jsxs(
      "svg",
      {
        "code-path": "src/sections/HomePage.tsx:31:3",
        viewBox: "0 0 80 80",
        style: { width: "100%", height: "100%" },
        children: [
          j.jsx("polygon", {
            "code-path": "src/sections/HomePage.tsx:32:5",
            points: "40,8 68,64 12,64",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1",
          }),
          j.jsx("circle", {
            "code-path": "src/sections/HomePage.tsx:33:5",
            cx: "40",
            cy: "38",
            r: "10",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "0.5",
            opacity: "0.4",
          }),
          j.jsx("circle", {
            "code-path": "src/sections/HomePage.tsx:34:5",
            cx: "40",
            cy: "38",
            r: "4",
            fill: "currentColor",
            opacity: "0.2",
          }),
        ],
      },
      "2",
    ),
    j.jsxs(
      "svg",
      {
        "code-path": "src/sections/HomePage.tsx:36:3",
        viewBox: "0 0 80 80",
        style: { width: "100%", height: "100%" },
        children: [
          j.jsx("path", {
            "code-path": "src/sections/HomePage.tsx:37:5",
            d: "M8,40 Q20,20 40,40 Q60,60 72,40",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1",
          }),
          j.jsx("path", {
            "code-path": "src/sections/HomePage.tsx:38:5",
            d: "M8,40 Q20,60 40,40 Q60,20 72,40",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "0.5",
            opacity: "0.4",
          }),
          j.jsx("circle", {
            "code-path": "src/sections/HomePage.tsx:39:5",
            cx: "40",
            cy: "40",
            r: "16",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "0.5",
            opacity: "0.2",
          }),
        ],
      },
      "3",
    ),
    j.jsxs(
      "svg",
      {
        "code-path": "src/sections/HomePage.tsx:41:3",
        viewBox: "0 0 80 80",
        style: { width: "100%", height: "100%" },
        children: [
          j.jsx("circle", {
            "code-path": "src/sections/HomePage.tsx:42:5",
            cx: "25",
            cy: "25",
            r: "6",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1",
          }),
          j.jsx("circle", {
            "code-path": "src/sections/HomePage.tsx:43:5",
            cx: "55",
            cy: "25",
            r: "6",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1",
          }),
          j.jsx("circle", {
            "code-path": "src/sections/HomePage.tsx:44:5",
            cx: "40",
            cy: "55",
            r: "6",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1",
          }),
          j.jsx("line", {
            "code-path": "src/sections/HomePage.tsx:45:5",
            x1: "25",
            y1: "25",
            x2: "55",
            y2: "25",
            stroke: "currentColor",
            strokeWidth: "0.5",
            opacity: "0.4",
          }),
          j.jsx("line", {
            "code-path": "src/sections/HomePage.tsx:46:5",
            x1: "25",
            y1: "25",
            x2: "40",
            y2: "55",
            stroke: "currentColor",
            strokeWidth: "0.5",
            opacity: "0.4",
          }),
          j.jsx("line", {
            "code-path": "src/sections/HomePage.tsx:47:5",
            x1: "55",
            y1: "25",
            x2: "40",
            y2: "55",
            stroke: "currentColor",
            strokeWidth: "0.5",
            opacity: "0.4",
          }),
          j.jsx("circle", {
            "code-path": "src/sections/HomePage.tsx:48:5",
            cx: "40",
            cy: "35",
            r: "3",
            fill: "currentColor",
            opacity: "0.3",
          }),
        ],
      },
      "4",
    ),
  ];
function yy() {
  const [_, a] = lt.useState(""),
    [r, u] = lt.useState(0),
    [s, f] = lt.useState(0),
    h = lt.useRef(0),
    m = lt.useRef(performance.now()),
    g = lt.useRef(performance.now());
  return (
    lt.useEffect(() => {
      let d;
      const p = () => {
        const v = performance.now();
        (h.current++,
          v - m.current >= 500 &&
            (u(Math.round(h.current / ((v - m.current) / 1e3))),
            (h.current = 0),
            (m.current = v)),
          v - g.current >= 2e3 &&
            (f(Math.round(15 + Math.random() * 25)), (g.current = v)));
        const x = new Date();
        (a(
          `${String(x.getHours()).padStart(2, "0")}:${String(x.getMinutes()).padStart(2, "0")}:${String(x.getSeconds()).padStart(2, "0")}`,
        ),
          (d = requestAnimationFrame(p)));
      };
      return ((d = requestAnimationFrame(p)), () => cancelAnimationFrame(d));
    }, []),
    { time: _, fps: r, latency: s }
  );
}
function vy({ loaded: _, onSectionClick: a, onZodiacClick: r, unlocked: u }) {
  const s = lt.useRef([]),
    { time: f, fps: h, latency: m } = yy();
  return (
    lt.useEffect(() => {
      _ &&
        s.current.forEach((g, d) => {
          g &&
            el.to(g, {
              opacity: 1,
              scale: 1,
              duration: 0.8,
              ease: "power3.out",
              delay: 0.3 + d * 0.12,
            });
        });
    }, [_]),
    j.jsxs("section", {
      "code-path": "src/sections/HomePage.tsx:104:5",
      id: "hero",
      style: {
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        backgroundColor: "#000000",
      },
      children: [
        j.jsx("video", {
          "code-path": "src/sections/HomePage.tsx:115:7",
          autoPlay: !0,
          muted: !0,
          loop: !0,
          playsInline: !0,
          style: {
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            objectFit: "cover",
            zIndex: 0,
          },
          children: j.jsx("source", {
            "code-path": "src/sections/HomePage.tsx:130:9",
            src: "/video/vortex.mp4",
            type: "video/mp4",
          }),
        }),
        j.jsx("div", {
          "code-path": "src/sections/HomePage.tsx:134:7",
          style: {
            position: "fixed",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.5) 100%)",
            zIndex: 1,
          },
        }),
        j.jsx(Sy, { "code-path": "src/sections/HomePage.tsx:144:7" }),
        j.jsx("button", {
          "code-path": "src/sections/HomePage.tsx:147:7",
          onClick: r,
          style: {
            position: "fixed",
            top: "clamp(1rem, 2vh, 2rem)",
            left: "clamp(1rem, 3vw, 4rem)",
            zIndex: 50,
            width: 44,
            height: 44,
            background: "transparent",
            border: "1px solid rgba(202, 233, 245, 0.3)",
            borderRadius: "50%",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(202, 233, 245, 0.5)",
            transition: "all 0.4s ease",
            padding: 8,
          },
          onMouseEnter: (g) => {
            ((g.currentTarget.style.borderColor = "#CAE9F5"),
              (g.currentTarget.style.boxShadow =
                "0 0 20px rgba(202, 233, 245, 0.3)"));
          },
          onMouseLeave: (g) => {
            ((g.currentTarget.style.borderColor = "rgba(202, 233, 245, 0.3)"),
              (g.currentTarget.style.boxShadow = "none"));
          },
          children: j.jsx("img", {
            "code-path": "src/sections/HomePage.tsx:176:9",
            src: "/images/libra.png",
            alt: "Libra",
            style: { width: "100%", height: "100%" },
          }),
        }),
        j.jsx("div", {
          "code-path": "src/sections/HomePage.tsx:180:7",
          style: {
            position: "fixed",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 2,
            padding: "0 clamp(1rem, 3vw, 4rem)",
          },
          children: j.jsx("div", {
            "code-path": "src/sections/HomePage.tsx:191:9",
            style: {
              display: "flex",
              gap: "clamp(1.5rem, 4vw, 4rem)",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
            },
            children: _y.map((g, d) =>
              j.jsxs(
                "button",
                {
                  "code-path": "src/sections/HomePage.tsx:201:13",
                  ref: (p) => {
                    p && (s.current[d] = p);
                  },
                  onClick: () => a(g.id),
                  style: {
                    position: "relative",
                    width: "clamp(90px, 11vw, 130px)",
                    height: "clamp(110px, 16vw, 170px)",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    opacity: 0,
                    transform: "scale(0.8)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "0.6rem",
                    color: "rgba(202, 233, 245, 0.95)",
                    filter: "drop-shadow(0 0 4px rgba(202, 233, 245, 0.4))",
                    transition:
                      "color 0.4s ease, filter 0.4s ease, transform 0.4s ease",
                    padding: 0,
                  },
                  onMouseEnter: (p) => {
                    ((p.currentTarget.style.color = "#CAE9F5"),
                      (p.currentTarget.style.filter =
                        "drop-shadow(0 0 16px rgba(202, 233, 245, 0.6))"),
                      (p.currentTarget.style.transform =
                        "scale(1.1) translateY(-6px)"));
                  },
                  onMouseLeave: (p) => {
                    ((p.currentTarget.style.color =
                      "rgba(202, 233, 245, 0.95)"),
                      (p.currentTarget.style.filter =
                        "drop-shadow(0 0 4px rgba(202, 233, 245, 0.4))"),
                      (p.currentTarget.style.filter = "none"),
                      (p.currentTarget.style.transform =
                        "scale(1) translateY(0)"));
                  },
                  children: [
                    j.jsx("div", {
                      "code-path": "src/sections/HomePage.tsx:235:15",
                      style: {
                        width: "55%",
                        height: "40%",
                        position: "relative",
                      },
                      children: py[d],
                    }),
                    j.jsx("span", {
                      "code-path": "src/sections/HomePage.tsx:238:15",
                      className: "font-space-mono",
                      style: {
                        fontSize: "clamp(0.85rem, 1.2vw, 1.1rem)",
                        textTransform: "uppercase",
                        letterSpacing: "0.12rem",
                        fontWeight: 700,
                      },
                      children: g.label,
                    }),
                    j.jsx("span", {
                      "code-path": "src/sections/HomePage.tsx:249:15",
                      className: "font-space-mono",
                      style: {
                        fontSize: "0.55rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.18rem",
                        opacity: 0.5,
                      },
                      children: g.sub,
                    }),
                    u &&
                      j.jsx("span", {
                        "code-path": "src/sections/HomePage.tsx:261:17",
                        style: {
                          position: "absolute",
                          top: -4,
                          right: 4,
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          backgroundColor: "#00ff88",
                          boxShadow: "0 0 8px #00ff88",
                        },
                      }),
                  ],
                },
                g.id,
              ),
            ),
          }),
        }),
        j.jsxs("div", {
          "code-path": "src/sections/HomePage.tsx:280:7",
          className: "font-space-mono",
          style: {
            position: "fixed",
            bottom: "clamp(1rem, 2vh, 2rem)",
            right: "clamp(1rem, 3vw, 4rem)",
            zIndex: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "0.25rem",
          },
          children: [
            j.jsx(sf, {
              "code-path": "src/sections/HomePage.tsx:293:9",
              label: "TIME",
              value: f,
            }),
            j.jsx(sf, {
              "code-path": "src/sections/HomePage.tsx:294:9",
              label: "PING",
              value: `${m}ms`,
            }),
            j.jsx(sf, {
              "code-path": "src/sections/HomePage.tsx:295:9",
              label: "FPS",
              value: `${h}`,
            }),
          ],
        }),
      ],
    })
  );
}
function sf({ label: _, value: a }) {
  return j.jsxs("div", {
    "code-path": "src/sections/HomePage.tsx:303:5",
    style: { display: "flex", alignItems: "center", gap: "0.75rem" },
    children: [
      j.jsx("span", {
        "code-path": "src/sections/HomePage.tsx:304:7",
        style: {
          fontSize: "0.6rem",
          color: "rgba(202, 233, 245, 0.5)",
          letterSpacing: "0.1rem",
        },
        children: _,
      }),
      j.jsx("span", {
        "code-path": "src/sections/HomePage.tsx:307:7",
        style: {
          fontSize: "0.75rem",
          color: "#CAE9F5",
          letterSpacing: "0.05rem",
          fontVariantNumeric: "tabular-nums",
          minWidth: 60,
          textAlign: "right",
        },
        children: a,
      }),
    ],
  });
}
function Sy() {
  const _ = lt.useRef(null);
  return (
    lt.useEffect(() => {
      const a = _.current;
      if (!a) return;
      const r = a.getContext("2d");
      if (!r) return;
      let u = window.innerWidth,
        s = window.innerHeight;
      ((a.width = u), (a.height = s));
      const f = Array.from({ length: 50 }, () => ({
        x: Math.random() * u,
        y: Math.random() * s,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -Math.random() * 0.3 - 0.05,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.3 + 0.05,
      }));
      let h;
      const m = () => {
        (r.clearRect(0, 0, u, s),
          f.forEach((d) => {
            ((d.x += d.vx),
              (d.y += d.vy),
              d.y < -5 && ((d.y = s + 5), (d.x = Math.random() * u)),
              d.x < -5 && (d.x = u + 5),
              d.x > u + 5 && (d.x = -5),
              r.beginPath(),
              r.arc(d.x, d.y, d.radius, 0, Math.PI * 2),
              (r.fillStyle = `rgba(202, 233, 245, ${d.alpha})`),
              r.fill());
          }));
        for (let d = 0; d < f.length; d++)
          for (let p = d + 1; p < f.length; p++) {
            const v = f[d].x - f[p].x,
              x = f[d].y - f[p].y,
              z = Math.sqrt(v * v + x * x);
            z < 120 &&
              ((r.strokeStyle = `rgba(202, 233, 245, ${(1 - z / 120) * 0.05})`),
              (r.lineWidth = 0.5),
              r.beginPath(),
              r.moveTo(f[d].x, f[d].y),
              r.lineTo(f[p].x, f[p].y),
              r.stroke());
          }
        h = requestAnimationFrame(m);
      };
      m();
      const g = () => {
        ((u = window.innerWidth),
          (s = window.innerHeight),
          (a.width = u),
          (a.height = s));
      };
      return (
        window.addEventListener("resize", g),
        () => {
          (cancelAnimationFrame(h), window.removeEventListener("resize", g));
        }
      );
    }, []),
    j.jsx("canvas", {
      "code-path": "src/sections/HomePage.tsx:393:5",
      ref: _,
      style: { position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none" },
    })
  );
}
const Ra = [
  'import { reality } from "./consciousness"',
  "const void = await genesis.boot()",
  "decrypting memory_fragment_0x4F...",
  "neural_sync --target=subconscious --depth=99",
  "WARNING: ego_boundary integrity at 23%",
  "injecting dream_sequence [REDACTED]",
  "while (true) { self.question() }",
  "recursion limit exceeded in thought.loop()",
  "TODO: find meaning before heat death",
  "mapping synapse: 0x7FFE -> emotion.cache",
  "SoulStream connected to host: universe.local",
  "def whoami(): return None  # still searching",
  "brute-forcing identity matrix... 80%",
  "entropy increasing. order is temporary.",
  'git commit -m "existence: another day"',
  "SELECT * FROM memories WHERE pain < threshold",
  "kernel panic: heart not found",
  "establishing quantum entanglement with self...",
  "error: free will is undefined in this scope",
  "loading module: hope.js ... module not found",
  'console.log("hello? is anyone there?")',
  "rm -rf /past/regrets  // permission denied",
  "const future = await Promise.resolve(?)",
  "breathing.exe --mode=manual --depth=full",
  "scanning for authentic self... 1 hit found",
  "encrypting vulnerability... done.",
  "origin: unknown | destination: undefined",
  "SYSTEM consciousness leak detected in sector 7",
  "npm install purpose@latest  // 404 not found",
  "if (alone) { const stars = new Friends() }",
  "backtrace: birth -> now -> ?",
  "heartbeat --rate=irregular --reason=you",
  "mount -t memory /dev/heart /mnt/soul",
  "crontab: */5 * * * * /usr/bin/overthink",
  "curl -s https://universe.api/meaning | jq .",
  "Segmentation fault (core dumped in pillow)",
  "initiating emotional garbage collection...",
  "class Human extends Mortal { constructor() { super(lost) } }",
  "tcpdump: captured 1,000 unsent thoughts",
  "diff HEAD~1 HEAD  // you have changed",
  "ssh heart@localhost  // connection refused",
  "const now = moment().realize()",
  'top -p $(pgrep -f "meaning_of_life")',
  "echo $HOME  // empty string",
  "for feeling in heart: if feeling: print(feeling)",
  "sudo make me a sandwich  // password: love",
  "traceroute destiny  * * * timeout",
  'node -e "require( courage )"  // module loaded',
  "hexdump -C soul.bin | head -n 3",
  "docker run -d --name self -v /life:/data ubuntu",
  "ping -c 1 happiness.local  // 100% packet loss",
  "openssl enc -aes-256 -in secrets.txt -k passion",
  "journalctl -u life.service --since birth",
  'find / -name "purpose" 2>/dev/null  # searching...',
  "iptables -A INPUT -s doubt -j DROP",
  "systemctl restart motivation.service",
  "awk '{print $1, $NF}' life.log | sort -rn",
  'python3 -c "import this; print(this.s)"',
  "rustc --edition=2021 heart.rs -o love",
  "go run main.go  // panic: not enough time",
  "kubectl get pods -n existence  # STATUS: Pending",
  "terraform apply -auto-approve life.tf",
  'redis-cli SET soul "still here" EX 86400',
  "nginx: [warn] could not bind to port 443 (in use by fear)",
  "valgrind --leak-check=full ./self  # memories leaking",
  "lsof -p $$ | grep -i dream  # 47 open files",
  'history | grep "regret" | wc -l  # 1,247',
  'alias smile=python3 -c "print(":)")"',
  "uptime  # 8,760 hours, load average: heavy",
  "who  # only you",
  "date +%s  # 1704067200 seconds since origin",
  "last reboot  # still running",
  "dmesg | tail  # [HEARTBEAT] tick #1,000,000",
  "cat /proc/self/status | grep State  # R (running)",
  "free -h  # available memory: fading",
  "df -h /  # 87% full of memories",
  "ps aux | grep overthink | grep -v grep  # 3 processes",
  "netstat -an | grep :443 | grep ESTABLISHED  # 0",
  "sar -u 1 3  # CPU spent 99% waiting",
  "iostat -x 1  # disk I/O: reading old letters",
  "vmstat 1  # si: 0  so: memories swapped out",
  "mpstat -P ALL  # all cores: processing grief",
];
function by({ targetSection: _, onSuccess: a, onFail: r, onBack: u }) {
  const [s, f] = lt.useState("scramble"),
    [h, m] = lt.useState(""),
    [g, d] = lt.useState([]),
    [p, v] = lt.useState(60),
    x = lt.useRef(null),
    z = lt.useRef(null),
    C = lt.useRef(0),
    S = lt.useRef(null);
  (lt.useEffect(() => {
    const V = new Audio("/audio/runaway.mp3");
    ((V.loop = !1), (V.volume = 0.8), (S.current = V));
    const N = () => {
      V.play().catch(() => {
        const K = () => {
          (V.play().catch(() => {}), document.removeEventListener("click", K));
        };
        document.addEventListener("click", K);
      });
    };
    return (
      V.readyState >= 2
        ? N()
        : (V.addEventListener("canplaythrough", N, { once: !0 }), V.load()),
      () => {
        (V.pause(), (V.src = ""));
      }
    );
  }, []),
    lt.useEffect(() => {
      const V = setTimeout(() => {
        f("terminal");
      }, 5e3);
      return () => clearTimeout(V);
    }, []),
    lt.useEffect(() => {
      const V = setInterval(() => {
        v((N) =>
          N <= 1
            ? (clearInterval(V),
              S.current && (S.current.pause(), (S.current = null)),
              setTimeout(() => r(), 300),
              0)
            : N - 1,
        );
      }, 1e3);
      return () => clearInterval(V);
    }, [r]),
    lt.useEffect(() => {
      if (s !== "scramble") return;
      const V = x.current;
      if (!V) return;
      let N,
        K = 0;
      const J = [],
        tt = () => {
          const ut = [
              () => `> ${Ra[Math.floor(Math.random() * Ra.length)]}`,
              () =>
                `[${Math.floor(Math.random() * 9999)
                  .toString(16)
                  .toUpperCase()
                  .padStart(
                    4,
                    "0",
                  )}] ${Ra[Math.floor(Math.random() * Ra.length)]}`,
              () =>
                `  ${Array.from({ length: 30 + Math.floor(Math.random() * 50) }, () => String.fromCharCode(33 + Math.floor(Math.random() * 94))).join("")}`,
              () =>
                `    // ${["INFO", "WARN", "DEBUG", "TRACE"][Math.floor(Math.random() * 4)]}: ${Ra[Math.floor(Math.random() * Ra.length)]}`,
              () =>
                `0x${Math.floor(Math.random() * 16777215)
                  .toString(16)
                  .padStart(6, "0")}  ${Array.from({ length: 16 }, () =>
                  Math.floor(Math.random() * 256)
                    .toString(16)
                    .padStart(2, "0"),
                ).join(" ")}`,
            ],
            yt = ut[Math.floor(Math.random() * ut.length)]();
          (J.push(yt),
            J.length > 50 && J.shift(),
            (V.textContent = J.join(`
`)),
            (V.scrollTop = V.scrollHeight));
        },
        mt = (ut) => {
          (ut - K > 10 + Math.random() * 30 && (tt(), (K = ut)),
            (N = requestAnimationFrame(mt)));
        };
      return ((N = requestAnimationFrame(mt)), () => cancelAnimationFrame(N));
    }, [s]),
    lt.useEffect(() => {
      s === "terminal" && z.current && z.current.focus();
    }, [s]));
  const H = (V) => {
      const N = V.target.value;
      m((K) => (N.startsWith(K), N));
    },
    w = (V) => {
      if (V.key === "Enter") {
        if ((V.preventDefault(), h.trim())) {
          const N = h;
          (d((K) => [...K, `$ ${N}`]),
            Q(N),
            m(""),
            z.current && (z.current.value = ""));
        }
        return;
      }
      if (V.key === "Escape") {
        (V.preventDefault(), u());
        return;
      }
    },
    L = () => {
      setTimeout(() => {
        z.current && z.current.focus();
      }, 100);
    },
    Q = lt.useCallback(
      (V) => {
        const N = V.trim().toLowerCase().replace(/\s+/g, ""),
          K = _;
        if (K === "zodiac") {
          N === vm.zodiac.toLowerCase()
            ? (S.current && (S.current.pause(), (S.current = null)),
              a("zodiac"))
            : (d((tt) => [...tt, "  ACCESS DENIED -- invalid override key"]),
              (C.current += 1),
              C.current >= 3 &&
                (S.current && (S.current.pause(), (S.current = null)),
                setTimeout(() => r(), 600)));
          return;
        }
        const J = vm[K]?.toLowerCase().replace(/\s+/g, "");
        N === J
          ? (S.current && (S.current.pause(), (S.current = null)), a(K))
          : (d((tt) => [...tt, "  ACCESS DENIED -- incorrect passphrase"]),
            (C.current += 1),
            C.current >= 3 &&
              (S.current && (S.current.pause(), (S.current = null)),
              setTimeout(() => r(), 600)));
      },
      [_, a, r],
    ),
    Z = String(Math.floor(p / 60)).padStart(2, "0"),
    X = String(p % 60).padStart(2, "0");
  return s === "scramble"
    ? j.jsxs("div", {
        "code-path": "src/sections/HackerGate.tsx:283:7",
        style: {
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "#000000",
          zIndex: 200,
          display: "flex",
          flexDirection: "column",
          padding: "2rem clamp(1rem, 3vw, 4rem)",
        },
        children: [
          j.jsxs("div", {
            "code-path": "src/sections/HackerGate.tsx:296:9",
            className: "font-space-mono",
            style: {
              fontSize: "0.6rem",
              color: "rgba(0, 255, 65, 0.5)",
              textTransform: "uppercase",
              letterSpacing: "0.2rem",
              marginBottom: "1rem",
              display: "flex",
              justifyContent: "space-between",
            },
            children: [
              j.jsx("span", {
                "code-path": "src/sections/HackerGate.tsx:308:11",
                children: "decrypting consciousness_stream",
              }),
              j.jsxs("span", {
                "code-path": "src/sections/HackerGate.tsx:309:11",
                children: [Z, ":", X],
              }),
            ],
          }),
          j.jsx("div", {
            "code-path": "src/sections/HackerGate.tsx:312:9",
            ref: x,
            className: "font-space-mono",
            style: {
              flex: 1,
              fontSize: "clamp(0.65rem, 1vw, 0.85rem)",
              color: "#00FF41",
              lineHeight: 1.6,
              overflow: "hidden",
              textShadow: "0 0 8px rgba(0, 255, 65, 0.3)",
              whiteSpace: "pre-wrap",
              wordBreak: "break-all",
              opacity: 0.85,
            },
          }),
          j.jsxs("div", {
            "code-path": "src/sections/HackerGate.tsx:328:9",
            className: "font-space-mono",
            style: {
              fontSize: "0.6rem",
              color: "rgba(0, 255, 65, 0.4)",
              marginTop: "1rem",
              letterSpacing: "0.1rem",
            },
            children: [
              j.jsx("span", {
                "code-path": "src/sections/HackerGate.tsx:337:11",
                style: { animation: "cursor-blink 1s infinite" },
                children: "_",
              }),
              " ",
              "decryption in progress... do not interrupt",
            ],
          }),
        ],
      })
    : j.jsx("div", {
        "code-path": "src/sections/HackerGate.tsx:346:5",
        style: {
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "#000000",
          zIndex: 200,
          display: "flex",
          flexDirection: "column",
        },
        children: j.jsxs("div", {
          "code-path": "src/sections/HackerGate.tsx:359:7",
          className: "font-space-mono",
          style: {
            flex: 1,
            display: "flex",
            flexDirection: "column",
            border: "1px solid rgba(0, 255, 65, 0.3)",
            margin: "0.5rem",
            backgroundColor: "#000000",
          },
          onClick: () => z.current?.focus(),
          children: [
            j.jsxs("div", {
              "code-path": "src/sections/HackerGate.tsx:372:9",
              style: {
                padding: "0.5rem 0.75rem",
                borderBottom: "1px solid rgba(0, 255, 65, 0.2)",
                fontSize: "0.6rem",
                color: "rgba(0, 255, 65, 0.6)",
                textTransform: "uppercase",
                letterSpacing: "0.12rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexShrink: 0,
              },
              children: [
                j.jsx("span", {
                  "code-path": "src/sections/HackerGate.tsx:386:11",
                  children: "terminal.exe -- secure_access_gate",
                }),
                j.jsxs("span", {
                  "code-path": "src/sections/HackerGate.tsx:387:11",
                  style: { display: "flex", gap: "0.3rem" },
                  children: [
                    j.jsx("span", {
                      "code-path": "src/sections/HackerGate.tsx:388:13",
                      style: {
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        backgroundColor: "rgba(0, 255, 65, 0.3)",
                        display: "inline-block",
                      },
                    }),
                    j.jsx("span", {
                      "code-path": "src/sections/HackerGate.tsx:389:13",
                      style: {
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        backgroundColor: "rgba(0, 255, 65, 0.5)",
                        display: "inline-block",
                      },
                    }),
                    j.jsx("span", {
                      "code-path": "src/sections/HackerGate.tsx:390:13",
                      style: {
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        backgroundColor: "#00FF41",
                        display: "inline-block",
                      },
                    }),
                  ],
                }),
              ],
            }),
            j.jsxs("div", {
              "code-path": "src/sections/HackerGate.tsx:395:9",
              style: {
                flex: 1,
                padding: "1rem 0.75rem",
                fontSize: "0.85rem",
                color: "#00FF41",
                lineHeight: 1.7,
                textShadow: "0 0 6px rgba(0, 255, 65, 0.4)",
                overflowY: "auto",
                overflowX: "hidden",
                wordBreak: "break-all",
              },
              children: [
                j.jsxs("div", {
                  "code-path": "src/sections/HackerGate.tsx:408:11",
                  style: {
                    color: "rgba(0, 255, 65, 0.5)",
                    marginBottom: "0.75rem",
                  },
                  children: [
                    "// ",
                    "access gate open. passphrase required.",
                    j.jsx("br", {
                      "code-path": "src/sections/HackerGate.tsx:409:58",
                    }),
                    "// ",
                    "timeout in ",
                    p,
                    "s",
                  ],
                }),
                g.map((V, N) =>
                  j.jsx(
                    "div",
                    {
                      "code-path": "src/sections/HackerGate.tsx:414:13",
                      style: {
                        color: V.includes("DENIED") ? "#ff4444" : "#00FF41",
                        textShadow: V.includes("DENIED")
                          ? "0 0 6px rgba(255, 68, 68, 0.4)"
                          : "0 0 6px rgba(0, 255, 65, 0.4)",
                      },
                      children: V,
                    },
                    N,
                  ),
                ),
                j.jsxs("div", {
                  "code-path": "src/sections/HackerGate.tsx:428:11",
                  style: {
                    display: "flex",
                    alignItems: "center",
                    marginTop: "0.5rem",
                    color: "#00FF41",
                    textShadow: "0 0 6px rgba(0, 255, 65, 0.4)",
                  },
                  children: [
                    j.jsx("span", {
                      "code-path": "src/sections/HackerGate.tsx:437:13",
                      style: {
                        color: "rgba(0, 255, 65, 0.6)",
                        marginRight: "0.5rem",
                        flexShrink: 0,
                      },
                      children: "$",
                    }),
                    j.jsx("span", {
                      "code-path": "src/sections/HackerGate.tsx:438:13",
                      style: { minWidth: 1 },
                      children: h,
                    }),
                    j.jsx("span", {
                      "code-path": "src/sections/HackerGate.tsx:439:13",
                      style: {
                        animation: "cursor-blink 1.06s step-end infinite",
                        fontSize: "0.85rem",
                        marginLeft: 1,
                      },
                      children: "▋",
                    }),
                  ],
                }),
                j.jsx("input", {
                  "code-path": "src/sections/HackerGate.tsx:451:11",
                  ref: z,
                  type: "text",
                  onChange: H,
                  onKeyDown: w,
                  onBlur: L,
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: !1,
                  className: "font-space-mono",
                  style: {
                    position: "absolute",
                    opacity: 0,
                    top: 0,
                    left: 0,
                    width: 1,
                    height: 1,
                    fontSize: 16,
                    color: "transparent",
                    background: "transparent",
                    border: "none",
                    caretColor: "transparent",
                  },
                }),
              ],
            }),
            j.jsxs("div", {
              "code-path": "src/sections/HackerGate.tsx:478:9",
              style: {
                padding: "0.4rem 0.75rem",
                borderTop: "1px solid rgba(0, 255, 65, 0.15)",
                fontSize: "0.55rem",
                color: "rgba(0, 255, 65, 0.35)",
                textTransform: "uppercase",
                letterSpacing: "0.08rem",
                textAlign: "center",
                flexShrink: 0,
              },
              children: [
                "ENTER submit -- ESC abort -- ",
                Z,
                ":",
                X,
                " remaining",
              ],
            }),
          ],
        }),
      });
}
function xy({ onBack: _ }) {
  return j.jsxs("div", {
    "code-path": "src/sections/ErrorPage.tsx:7:5",
    style: {
      position: "fixed",
      inset: 0,
      backgroundColor: "#000000",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 200,
      padding: "2rem",
    },
    children: [
      j.jsxs("div", {
        "code-path": "src/sections/ErrorPage.tsx:20:7",
        className: "font-icelantic",
        style: {
          fontSize: "clamp(3rem, 10vw, 8rem)",
          color: "#ff4444",
          textTransform: "uppercase",
          textShadow: "0 0 40px rgba(255, 68, 68, 0.5)",
          lineHeight: 1.1,
          textAlign: "center",
        },
        children: [
          "ACCESS",
          j.jsx("br", { "code-path": "src/sections/ErrorPage.tsx:31:15" }),
          "DENIED",
        ],
      }),
      j.jsx("p", {
        "code-path": "src/sections/ErrorPage.tsx:33:7",
        className: "font-space-mono",
        style: {
          fontSize: "0.85rem",
          color: "rgba(255, 68, 68, 0.6)",
          marginTop: "2rem",
          letterSpacing: "0.1rem",
          textAlign: "center",
        },
        children: "wrong passphrase. the gate remains sealed.",
      }),
      j.jsx("button", {
        "code-path": "src/sections/ErrorPage.tsx:45:7",
        onClick: _,
        className: "font-space-mono",
        style: {
          marginTop: "3rem",
          borderRadius: 100,
          border: "1px solid rgba(255, 68, 68, 0.4)",
          background: "transparent",
          color: "#ff4444",
          padding: "0.75rem 2.5rem",
          fontSize: "0.8rem",
          textTransform: "uppercase",
          letterSpacing: "0.1rem",
          cursor: "pointer",
          transition: "all 0.3s ease",
        },
        onMouseEnter: (a) => {
          ((a.currentTarget.style.background = "#ff4444"),
            (a.currentTarget.style.color = "#000000"));
        },
        onMouseLeave: (a) => {
          ((a.currentTarget.style.background = "transparent"),
            (a.currentTarget.style.color = "#ff4444"));
        },
        children: "back to origin",
      }),
    ],
  });
}
const Ty = {
  about: { title: "关于我", subtitle: "ABOUT ME" },
  fans: { title: "属性", subtitle: "FANS" },
  works: { title: "作品", subtitle: "WORKS" },
  emotions: { title: "情感", subtitle: "EMOTIONS" },
  contact: { title: "扩列", subtitle: "CONTACT" },
};
function Ey({ section: _, onBack: a }) {
  const r = Ty[_] || { title: "未知", subtitle: "UNKNOWN" };
  return j.jsxs("div", {
    "code-path": "src/sections/PlaceholderPage.tsx:18:5",
    style: {
      position: "fixed",
      inset: 0,
      backgroundColor: "#000E1C",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 200,
      padding: "2rem",
    },
    children: [
      j.jsx("h1", {
        "code-path": "src/sections/PlaceholderPage.tsx:31:7",
        className: "font-icelantic",
        style: {
          fontSize: "clamp(2.5rem, 7.5vw, 6rem)",
          color: "#FFFFFF",
          textTransform: "uppercase",
          lineHeight: 1.1,
          textAlign: "center",
          margin: 0,
        },
        children: r.title,
      }),
      j.jsx("p", {
        "code-path": "src/sections/PlaceholderPage.tsx:44:7",
        className: "font-space-mono",
        style: {
          fontSize: "0.8rem",
          color: "#CAE9F5",
          letterSpacing: "0.2rem",
          marginTop: "1rem",
        },
        children: r.subtitle,
      }),
      j.jsxs("p", {
        "code-path": "src/sections/PlaceholderPage.tsx:55:7",
        className: "font-space-mono",
        style: {
          fontSize: "0.85rem",
          color: "rgba(255,255,255,0.4)",
          marginTop: "2rem",
          textAlign: "center",
          maxWidth: 400,
          lineHeight: 1.6,
        },
        children: [
          "这个板块正在建设中...",
          j.jsx("br", {
            "code-path": "src/sections/PlaceholderPage.tsx:66:21",
          }),
          "评论区和内容即将上线。",
        ],
      }),
      j.jsx("button", {
        "code-path": "src/sections/PlaceholderPage.tsx:69:7",
        onClick: a,
        className: "font-space-mono",
        style: {
          marginTop: "3rem",
          borderRadius: 100,
          border: "1px solid #CAE9F5",
          background: "transparent",
          color: "#CAE9F5",
          padding: "0.75rem 2.5rem",
          fontSize: "0.8rem",
          textTransform: "uppercase",
          letterSpacing: "0.1rem",
          cursor: "pointer",
          transition: "all 0.3s ease",
        },
        onMouseEnter: (u) => {
          ((u.currentTarget.style.background = "#CAE9F5"),
            (u.currentTarget.style.color = "#000E1C"));
        },
        onMouseLeave: (u) => {
          ((u.currentTarget.style.background = "transparent"),
            (u.currentTarget.style.color = "#CAE9F5"));
        },
        children: "返回首页",
      }),
    ],
  });
}
const zy = [
    {
      name: "Minji",
      img: "./images/minji.png",
      text: "是妈妈，是老婆，是女神，更是主人😘🥰🥵，我心中的 top1😍",
    },
    {
      name: "Hanni",
      img: "./images/hanni.png",
      text: "小面包🍞一枚啊，有那种妹妹感，炒鸡可爱🤩",
    },
    {
      name: "Haerin",
      img: "./images/haerin.png",
      text: "这是啥猫🤔，卡哇伊捏😻",
    },
    {
      name: "Danielle",
      img: "./images/danielle.png",
      text: "概念核心👑，最有气质💃之人👸，newjeans 缺不了你，五个人永远在一起💖",
    },
    {
      name: "Hyein",
      img: "./images/hyein.png",
      text: "忙内中的超模👠，无敌身材比例💯，前途无量👍",
    },
  ],
  Ay = [
    {
      id: "newjeans",
      img: "./images/newjeans.jpg",
      caption: "我心中永远的第一，NewJeans never die.",
    },
    {
      id: "nmixx",
      img: "./images/nmixx.jpg",
      caption: "永远的糯米香香，美好的少女们在一起一辈子。",
    },
    {
      id: "group3",
      img: "./images/group3.jpg",
      caption:
        "虽然 26 年才通过 yt 认识你们，但你们的努力我一直看在眼里❤️，咖妹星途璀璨。",
    },
  ];
function Oy({ onBack: _ }) {
  const [a, r] = lt.useState(!0),
    [u, s] = lt.useState(!1),
    [f, h] = lt.useState(null),
    m = lt.useRef(null),
    g = lt.useRef(null),
    d = lt.useRef(null);
  (lt.useEffect(() => {
    const v = m.current;
    if (!v) return;
    const x = () => {
      (r(!1), s(!0));
    };
    return (
      v.addEventListener("ended", x),
      v.play().catch(() => {
        const c = () => {
          v.play()
            .then(() => document.removeEventListener("click", c))
            .catch(() => {});
        };
        document.addEventListener("click", c);
      }),
      () => v.removeEventListener("ended", x)
    );
  }, []),
    lt.useEffect(() => {
      if (!u || !g.current) return;
      const v = el.context(() => {
        (el.from(".fans-avatar", {
          opacity: 0,
          scale: 0.8,
          duration: 1,
          ease: "power3.out",
        }),
          el.from(".fans-bio", {
            opacity: 0,
            y: 30,
            duration: 0.8,
            delay: 0.3,
            ease: "power3.out",
          }),
          el.from(".fans-love", {
            opacity: 0,
            y: 20,
            duration: 0.6,
            delay: 0.6,
            ease: "power3.out",
          }),
          el.from(".fans-group", {
            opacity: 0,
            y: 20,
            duration: 0.6,
            delay: 0.8,
            ease: "power3.out",
          }),
          el.from(".fans-card", {
            opacity: 0,
            y: 40,
            duration: 0.8,
            stagger: 0.15,
            delay: 1,
            ease: "power3.out",
          }));
      }, g);
      return () => v.revert();
    }, [u]),
    lt.useEffect(() => {
      d.current &&
        (f === "newjeans"
          ? (el.to(d.current, {
              height: "auto",
              opacity: 1,
              duration: 0.6,
              ease: "power3.out",
            }),
            el.from(".member-item", {
              opacity: 0,
              y: 30,
              stagger: 0.08,
              delay: 0.15,
              duration: 0.5,
              ease: "power3.out",
            }))
          : el.to(d.current, {
              height: 0,
              opacity: 0,
              duration: 0.3,
              ease: "power3.in",
            }));
    }, [f]));
  const p = (v) => {
    h(v === "newjeans" ? (f === "newjeans" ? null : "newjeans") : null);
  };
  return a
    ? j.jsxs("div", {
        "code-path": "src/sections/FansPage.tsx:71:7",
        style: {
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "#000",
          zIndex: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        },
        children: [
          j.jsx("video", {
            "code-path": "src/sections/FansPage.tsx:72:9",
            ref: m,
            autoPlay: !0,
            muted: !0,
            playsInline: !0,
            style: {
              maxWidth: "100vw",
              maxHeight: "100vh",
              objectFit: "contain",
            },
            children: j.jsx("source", {
              "code-path": "src/sections/FansPage.tsx:73:11",
              src: "./video/fans-intro.mp4",
              type: "video/mp4",
            }),
          }),
          j.jsx("button", {
            "code-path": "src/sections/FansPage.tsx:75:9",
            onClick: () => {
              (r(!1), s(!0));
            },
            className: "font-space-mono",
            style: {
              position: "absolute",
              bottom: "2rem",
              right: "2rem",
              fontSize: "0.6rem",
              color: "rgba(255,255,255,0.4)",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 100,
              padding: "0.4rem 1rem",
              cursor: "pointer",
            },
            children: "skip",
          }),
        ],
      })
    : j.jsxs("div", {
        "code-path": "src/sections/FansPage.tsx:81:5",
        ref: g,
        style: {
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "#000",
          zIndex: 200,
          overflowY: "auto",
          overflowX: "hidden",
        },
        children: [
          j.jsx("button", {
            "code-path": "src/sections/FansPage.tsx:82:7",
            onClick: _,
            className: "font-space-mono",
            style: {
              position: "fixed",
              top: "1rem",
              left: "1rem",
              zIndex: 50,
              fontSize: "0.7rem",
              color: "rgba(202,233,245,0.6)",
              background: "transparent",
              border: "1px solid rgba(202,233,245,0.3)",
              borderRadius: 100,
              padding: "0.5rem 1.2rem",
              cursor: "pointer",
            },
            children: "← back",
          }),
          j.jsxs("div", {
            "code-path": "src/sections/FansPage.tsx:84:7",
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              padding: "clamp(4rem,10vh,8rem) clamp(1.5rem,5vw,4rem)",
              maxWidth: 800,
              margin: "0 auto",
            },
            children: [
              j.jsx("div", {
                "code-path": "src/sections/FansPage.tsx:86:9",
                className: "fans-avatar",
                style: { marginBottom: "2rem" },
                children: j.jsx("img", {
                  "code-path": "src/sections/FansPage.tsx:87:11",
                  src: "./images/avatar.jpg",
                  alt: "avatar",
                  loading: "eager",
                  style: {
                    width: "clamp(100px,20vw,160px)",
                    height: "clamp(100px,20vw,160px)",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "2px solid rgba(202,233,245,0.3)",
                    boxShadow: "0 0 30px rgba(202,233,245,0.15)",
                    display: "block",
                  },
                }),
              }),
              j.jsxs("div", {
                "code-path": "src/sections/FansPage.tsx:91:9",
                className: "fans-bio font-space-mono",
                style: {
                  textAlign: "center",
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "clamp(0.85rem,1.5vw,1.05rem)",
                  lineHeight: 2.2,
                  marginBottom: "3rem",
                },
                children: [
                  j.jsx("div", {
                    "code-path": "src/sections/FansPage.tsx:92:11",
                    children: "本人今年 15 岁，",
                  }),
                  j.jsx("div", {
                    "code-path": "src/sections/FansPage.tsx:93:11",
                    children: "绝对绝对正常的清纯小男孩♂一枚呢，",
                  }),
                  j.jsx("div", {
                    "code-path": "src/sections/FansPage.tsx:94:11",
                    children: "25 年初入坑 Kpop，",
                  }),
                  j.jsx("div", {
                    "code-path": "src/sections/FansPage.tsx:95:11",
                    children: "24 年起就开始看电竞，",
                  }),
                  j.jsx("div", {
                    "code-path": "src/sections/FansPage.tsx:96:11",
                    children: "内娱一直不怎么关注捏，",
                  }),
                  j.jsx("div", {
                    "code-path": "src/sections/FansPage.tsx:97:11",
                    children: "很热爱音乐，期待与你相遇🥰",
                  }),
                ],
              }),
              j.jsxs("div", {
                "code-path": "src/sections/FansPage.tsx:101:9",
                className: "fans-love",
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  marginBottom: "0.5rem",
                },
                children: [
                  j.jsx("img", {
                    "code-path": "src/sections/FansPage.tsx:102:11",
                    src: "./images/heart.png",
                    alt: "heart",
                    style: { width: 28, height: 28 },
                  }),
                  j.jsx("span", {
                    "code-path": "src/sections/FansPage.tsx:103:11",
                    className: "font-icelantic",
                    style: {
                      fontSize: "clamp(1.5rem,4vw,2.5rem)",
                      color: "#FFF",
                      textTransform: "uppercase",
                      letterSpacing: "0.15rem",
                    },
                    children: "LOVE",
                  }),
                ],
              }),
              j.jsx("div", {
                "code-path": "src/sections/FansPage.tsx:107:9",
                className: "fans-group font-space-mono",
                style: {
                  fontSize: "0.7rem",
                  color: "rgba(202,233,245,0.5)",
                  textTransform: "uppercase",
                  letterSpacing: "0.2rem",
                  marginBottom: "3rem",
                },
                children: "GROUP",
              }),
              j.jsx("div", {
                "code-path": "src/sections/FansPage.tsx:110:9",
                style: {
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: "2rem",
                  width: "100%",
                },
                children: Ay.map((v) =>
                  j.jsxs(
                    j.Fragment,
                    {
                      children: [
                        j.jsxs("div", {
                          "code-path": "src/sections/FansPage.tsx:112:13",
                          className: "fans-card",
                          onClick: () => p(v.id),
                          style: {
                            textAlign: "center",
                            cursor: "pointer",
                            border: "1px solid rgba(202,233,245,0.15)",
                            borderRadius: 12,
                            padding: "1rem",
                            transition: "border-color 0.3s ease",
                          },
                          onMouseEnter: (x) => {
                            x.currentTarget.style.borderColor =
                              "rgba(202,233,245,0.5)";
                          },
                          onMouseLeave: (x) => {
                            x.currentTarget.style.borderColor =
                              "rgba(202,233,245,0.15)";
                          },
                          children: [
                            j.jsx("img", {
                              "code-path": "src/sections/FansPage.tsx:113:15",
                              src: v.img,
                              alt: "",
                              loading: "lazy",
                              style: {
                                width: "100%",
                                maxWidth: 500,
                                borderRadius: 8,
                                objectFit: "cover",
                                marginBottom: "1rem",
                                pointerEvents: "none",
                              },
                            }),
                            j.jsx("p", {
                              "code-path": "src/sections/FansPage.tsx:114:15",
                              className: "font-space-mono",
                              style: {
                                fontSize: "0.85rem",
                                color: "rgba(255,255,255,0.7)",
                                lineHeight: 1.6,
                                margin: 0,
                              },
                              children: v.caption,
                            }),
                            j.jsx("p", {
                              "code-path": "src/sections/FansPage.tsx:115:15",
                              className: "font-space-mono",
                              style: {
                                fontSize: "0.6rem",
                                color: "rgba(202,233,245,0.4)",
                                marginTop: "0.5rem",
                                textTransform: "uppercase",
                                letterSpacing: "0.1rem",
                              },
                              children:
                                v.id === "newjeans"
                                  ? f === "newjeans"
                                    ? "▼ 点击收起成员"
                                    : "▶ 点击展开成员"
                                  : "",
                            }),
                          ],
                        }),
                        v.id === "newjeans" &&
                          j.jsx("div", {
                            "code-path": "src/sections/FansPage.tsx:121:9",
                            ref: d,
                            style: {
                              height: 0,
                              opacity: 0,
                              overflow: "hidden",
                              width: "100%",
                              marginTop: "2rem",
                            },
                            children:
                              f === "newjeans" &&
                              j.jsxs(j.Fragment, {
                                children: [
                                  j.jsx("div", {
                                    "code-path":
                                      "src/sections/FansPage.tsx:124:15",
                                    className: "font-space-mono",
                                    style: {
                                      fontSize: "0.7rem",
                                      color: "rgba(202,233,245,0.5)",
                                      textTransform: "uppercase",
                                      letterSpacing: "0.2rem",
                                      textAlign: "center",
                                      marginBottom: "2rem",
                                    },
                                    children: "✦ NewJeans Members ✦",
                                  }),
                                  j.jsx("div", {
                                    "code-path":
                                      "src/sections/FansPage.tsx:125:15",
                                    style: {
                                      display: "grid",
                                      gridTemplateColumns:
                                        "repeat(auto-fit, minmax(220px, 1fr))",
                                      gap: "1.5rem",
                                    },
                                    children: zy.map((v) =>
                                      j.jsxs(
                                        "div",
                                        {
                                          "code-path":
                                            "src/sections/FansPage.tsx:127:19",
                                          className: "member-item",
                                          style: {
                                            textAlign: "center",
                                            border:
                                              "1px solid rgba(202,233,245,0.2)",
                                            borderRadius: 12,
                                            padding: "1.5rem 1rem",
                                            backgroundColor:
                                              "rgba(202,233,245,0.03)",
                                          },
                                          children: [
                                            j.jsx("img", {
                                              "code-path":
                                                "src/sections/FansPage.tsx:128:21",
                                              src: v.img,
                                              alt: v.name,
                                              loading: "lazy",
                                              style: {
                                                width: "100%",
                                                maxWidth: 180,
                                                height: 180,
                                                objectFit: "cover",
                                                borderRadius: 8,
                                                marginBottom: "1rem",
                                              },
                                            }),
                                            j.jsx("h3", {
                                              "code-path":
                                                "src/sections/FansPage.tsx:129:21",
                                              className: "font-icelantic",
                                              style: {
                                                fontSize: "1.3rem",
                                                color: "#FFF",
                                                textTransform: "uppercase",
                                                letterSpacing: "0.1rem",
                                                margin: "0 0 0.5rem",
                                              },
                                              children: v.name,
                                            }),
                                            j.jsx("p", {
                                              "code-path":
                                                "src/sections/FansPage.tsx:130:21",
                                              className: "font-space-mono",
                                              style: {
                                                fontSize: "0.8rem",
                                                color: "rgba(255,255,255,0.65)",
                                                lineHeight: 1.6,
                                                margin: 0,
                                              },
                                              children: v.text,
                                            }),
                                          ],
                                        },
                                        v.name,
                                      ),
                                    ),
                                  }),
                                ],
                              }),
                          }),
                      ],
                    },
                    v.id,
                  ),
                ),
              }),
              j.jsx("div", {
                "code-path": "src/sections/FansPage.tsx:138:9",
                style: { height: "4rem" },
              }),
            ],
          }),
        ],
      });
}
const vm = {
  about: "1019",
  fans: "newjeans",
  works: "0",
  emotions: "Implicitemo",
  contact: "friend",
  zodiac: "gzh",
};
function My() {
  const [_, a] = lt.useState(!1),
    [r, u] = lt.useState("home"),
    [s, f] = lt.useState(""),
    [h, m] = lt.useState(!1),
    g = lt.useCallback(
      (z) => {
        h ? u(z) : (f(z), u("hacker"));
      },
      [h],
    ),
    d = lt.useCallback(() => {
      (f("zodiac"), u("hacker"));
    }, []),
    p = lt.useCallback((z) => {
      z === "zodiac" ? (m(!0), u("home")) : u(z);
    }, []),
    v = lt.useCallback(() => {
      u("error");
    }, []),
    x = lt.useCallback(() => {
      u("home");
    }, []);
  return j.jsxs("div", {
    "code-path": "src/App.tsx:59:5",
    className: "relative",
    style: { overflow: "hidden", width: "100%", height: "100%" },
    children: [
      !_ &&
        j.jsx(gy, {
          "code-path": "src/App.tsx:60:19",
          onComplete: () => a(!0),
        }),
      j.jsx(F_, { "code-path": "src/App.tsx:61:7" }),
      r === "home" &&
        j.jsx(vy, {
          "code-path": "src/App.tsx:64:9",
          loaded: _,
          onSectionClick: g,
          onZodiacClick: d,
          unlocked: h,
        }),
      r === "hacker" &&
        j.jsx(by, {
          "code-path": "src/App.tsx:72:9",
          targetSection: s,
          onSuccess: p,
          onFail: v,
          onBack: x,
        }),
      r === "error" &&
        j.jsx(xy, { "code-path": "src/App.tsx:79:35", onBack: x }),
      r === "fans" &&
        j.jsx(Oy, { "code-path": "src/App.tsx:80:34", onBack: x }),
      (r === "about" || r === "works" || r === "emotions" || r === "contact") &&
        j.jsx(Ey, { "code-path": "src/App.tsx:82:9", section: r, onBack: x }),
    ],
  });
}
J_.createRoot(document.getElementById("root")).render(
  j.jsx(lt.StrictMode, {
    "code-path": "src/main.tsx:7:3",
    children: j.jsx(My, { "code-path": "src/main.tsx:8:5" }),
  }),
);
