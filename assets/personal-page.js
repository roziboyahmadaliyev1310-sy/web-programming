// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function ee(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var te = ee.prototype = new b();
	te.constructor = ee, _(te, y.prototype), te.isPureReactComponent = !0;
	var ne = Array.isArray;
	function re() {}
	var x = {
		H: null,
		A: null,
		T: null,
		S: null
	}, S = Object.prototype.hasOwnProperty;
	function C(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function w(e, t) {
		return C(e.type, t, e.props);
	}
	function ie(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function ae(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var oe = /\/+/g;
	function se(e, t) {
		return typeof e == "object" && e && e.key != null ? ae("" + e.key) : t.toString(36);
	}
	function ce(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(re, re) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function le(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, le(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + se(e, 0) : a, ne(o) ? (i = "", c != null && (i = c.replace(oe, "$&/") + "/"), le(o, r, i, "", function(e) {
			return e;
		})) : o != null && (ie(o) && (o = w(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(oe, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (ne(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + se(a, u), c += le(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + se(a, u++), c += le(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return le(ce(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function ue(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return le(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function de(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var fe = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function pe(e) {
		var t = x.T, n = {};
		n.types = t === null ? null : t.types, x.T = n;
		try {
			var r = e(), i = x.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(re, fe);
		} catch (e) {
			fe(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), x.T = t;
		}
	}
	function me(e) {
		var t = x.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else pe(me.bind(null, e));
	}
	var he = {
		map: ue,
		forEach: function(e, t, n) {
			ue(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return ue(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return ue(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!ie(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = he, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = ee, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = x, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return x.H.useMemoCache(e);
		}
	}, e.addTransitionType = me, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !S.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return C(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) S.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return C(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = ie, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: de
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = pe, e.unstable_useCacheRefresh = function() {
		return x.H.useCacheRefresh();
	}, e.use = function(e) {
		return x.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return x.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return x.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return x.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return x.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return x.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return x.H.useEffectEvent(e);
	}, e.useId = function() {
		return x.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return x.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return x.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return x.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return x.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return x.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return x.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return x.H.useRef(e);
	}, e.useState = function(e) {
		return x.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return x.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return x.H.useTransition();
	}, e.version = "19.3.1";
})), u = /* @__PURE__ */ o(((e, t) => {
	process.env.NODE_ENV !== "production" && (function() {
		function n(e, t) {
			Object.defineProperty(a.prototype, e, { get: function() {
				console.warn("%s(...) is deprecated in plain JavaScript React classes. %s", t[0], t[1]);
			} });
		}
		function r(e) {
			return typeof e != "object" || !e ? null : (e = E && e[E] || e["@@iterator"], typeof e == "function" ? e : null);
		}
		function i(e, t) {
			e = (e = e.constructor) && (e.displayName || e.name) || "ReactClass";
			var n = e + "." + t;
			Te[n] || (console.error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", t, e), Te[n] = !0);
		}
		function a(e, t, n) {
			this.props = e, this.context = t, this.refs = Oe, this.updater = n || Ee;
		}
		function o() {}
		function s(e, t, n) {
			this.props = e, this.context = t, this.refs = Oe, this.updater = n || Ee;
		}
		function c() {}
		function l(e) {
			return "" + e;
		}
		function u(e) {
			try {
				l(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var n = t.error, r = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return n.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", r), l(e);
			}
		}
		function d(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === je ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case me: return "Fragment";
				case T: return "Profiler";
				case he: return "StrictMode";
				case ye: return "Suspense";
				case be: return "SuspenseList";
				case Ce: return "Activity";
				case we: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case pe: return "Portal";
				case _e: return e.displayName || "Context";
				case ge: return (e._context.displayName || "Context") + ".Consumer";
				case ve:
					var t = e.render;
					return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case xe: return t = e.displayName || null, t === null ? d(e.type) || "Memo" : t;
				case Se:
					t = e._payload, e = e._init;
					try {
						return d(e(t));
					} catch {}
			}
			return null;
		}
		function f(e) {
			if (e === me) return "<>";
			if (typeof e == "object" && e && e.$$typeof === Se) return "<...>";
			try {
				var t = d(e);
				return t ? "<" + t + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function p() {
			var e = D.A;
			return e === null ? null : e.getOwner();
		}
		function m() {
			return Error("react-stack-top-frame");
		}
		function h(e) {
			if (Me.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function g(e, t) {
			function n() {
				O || (O = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function _() {
			var e = d(this.type);
			return Fe[e] || (Fe[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function v(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: fe,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: _
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function y(e, t) {
			return t = v(e.type, t, e.props, e._owner, e._debugStack, e._debugTask), e._store && (t._store.validated = e._store.validated), t;
		}
		function b(e) {
			ee(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === Se && (e._payload.status === "fulfilled" ? ee(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function ee(e) {
			return typeof e == "object" && !!e && e.$$typeof === fe;
		}
		function te(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}
		function ne(e, t) {
			return typeof e == "object" && e && e.key != null ? (u(e.key), te("" + e.key)) : t.toString(36);
		}
		function re(e) {
			switch (e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
				default: switch (typeof e.status == "string" ? e.then(c, c) : (e.status = "pending", e.then(function(t) {
					e.status === "pending" && (e.status = "fulfilled", e.value = t);
				}, function(t) {
					e.status === "pending" && (e.status = "rejected", e.reason = t);
				})), e.status) {
					case "fulfilled": return e.value;
					case "rejected": throw e.reason;
				}
			}
			throw e;
		}
		function x(e, t, n, i, a) {
			var o = typeof e;
			(o === "undefined" || o === "boolean") && (e = null);
			var s = !1;
			if (e === null) s = !0;
			else switch (o) {
				case "bigint":
				case "string":
				case "number":
					s = !0;
					break;
				case "object": switch (e.$$typeof) {
					case fe:
					case pe:
						s = !0;
						break;
					case Se: return s = e._init, x(s(e._payload), t, n, i, a);
				}
			}
			if (s) {
				s = e, a = a(s);
				var c = i === "" ? "." + ne(s, 0) : i;
				return Ae(a) ? (n = "", c != null && (n = c.replace(ze, "$&/") + "/"), x(a, t, n, "", function(e) {
					return e;
				})) : a != null && (ee(a) && (a.key != null && (s && s.key === a.key || u(a.key)), n = y(a, n + (a.key == null || s && s.key === a.key ? "" : ("" + a.key).replace(ze, "$&/") + "/") + c), i !== "" && s != null && ee(s) && s.key == null && s._store && !s._store.validated && (n._store.validated = 2), a = n), t.push(a)), 1;
			}
			if (s = 0, c = i === "" ? "." : i + ":", Ae(e)) for (var l = 0; l < e.length; l++) i = e[l], o = c + ne(i, l), s += x(i, t, n, o, a);
			else if (l = r(e), typeof l == "function") for (l === e.entries && (Re || console.warn("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), Re = !0), e = l.call(e), l = 0; !(i = e.next()).done;) i = i.value, o = c + ne(i, l++), s += x(i, t, n, o, a);
			else if (o === "object") {
				if (typeof e.then == "function") return x(re(e), t, n, i, a);
				throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
			}
			return s;
		}
		function S(e, t, n) {
			if (e == null) return e;
			var r = [], i = 0;
			return x(e, r, "", "", function(e) {
				return t.call(n, e, i++);
			}), r;
		}
		function C(e) {
			if (e._status === -1) {
				var t = null, n = null, r = e._ioInfo;
				r != null && (r.start = r.end = performance.now(), r.value = new Promise(function(e, r) {
					t = e, n = r;
				})), r = e._result;
				var i = r();
				if (i.then(function(n) {
					if (e._status === 0 || e._status === -1) {
						e._status = 1, e._result = n;
						var r = e._ioInfo;
						if (r != null) {
							r.end = performance.now();
							var a = n?.default;
							t(a), r.value.status = "fulfilled", r.value.value = a;
						}
						i.status === void 0 && (i.status = "fulfilled", i.value = n);
					}
				}, function(t) {
					if (e._status === 0 || e._status === -1) {
						e._status = 2, e._result = t;
						var r = e._ioInfo;
						r != null && (r.end = performance.now(), r.value.then(c, c), n(t), r.value.status = "rejected", r.value.reason = t), i.status === void 0 && (i.status = "rejected", i.reason = t);
					}
				}), r = e._ioInfo, r != null) {
					var a = i.displayName;
					typeof a == "string" && (r.name = a);
				}
				e._status === -1 && (e._status = 0, e._result = i);
			}
			if (e._status === 1) return r = e._result, r === void 0 && console.error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?", r), "default" in r || console.error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))", r), r.default;
			throw e._result;
		}
		function w() {
			var e = D.H;
			return e === null && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."), e;
		}
		function ie() {
			D.asyncTransitions--;
		}
		function ae(e) {
			var t = D.T, n = {};
			n.types = t === null ? null : t.types, n._updatedFibers = /* @__PURE__ */ new Set(), D.T = n;
			try {
				var r = e(), i = D.S;
				i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && (D.asyncTransitions++, r.then(ie, ie), r.then(c, Be));
			} catch (e) {
				Be(e);
			} finally {
				t === null && n._updatedFibers && (e = n._updatedFibers.size, n._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.")), t !== null && n.types !== null && (t.types !== null && t.types !== n.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), t.types = n.types), D.T = t;
			}
		}
		function oe(e) {
			var t = D.T;
			if (t !== null) {
				var n = t.types;
				n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
			} else D.asyncTransitions === 0 && console.error("addTransitionType can only be called inside a `startTransition()` callback. It must be associated with a specific Transition."), ae(oe.bind(null, e));
		}
		function se(e) {
			if (He === null) try {
				var n = ("require" + Math.random()).slice(0, 7);
				He = (t && t[n]).call(t, "timers").setImmediate;
			} catch {
				He = function(e) {
					!1 === Ve && (Ve = !0, typeof MessageChannel > "u" && console.error("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));
					var t = new MessageChannel();
					t.port1.onmessage = e, t.port2.postMessage(void 0);
				};
			}
			return He(e);
		}
		function ce(e) {
			return 1 < e.length && typeof AggregateError == "function" ? AggregateError(e) : e[0];
		}
		function le(e, t) {
			t !== Ue - 1 && console.error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "), Ue = t;
		}
		function ue(e, t, n) {
			var r = D.actQueue;
			if (r !== null) {
				if (r.length !== 0) try {
					de(r), se(function() {
						return ue(e, t, n);
					});
					return;
				} catch (e) {
					D.thrownErrors.push(e);
				}
				else D.actQueue = null;
			}
			0 < D.thrownErrors.length ? (r = ce(D.thrownErrors), D.thrownErrors.length = 0, n(r)) : t(e);
		}
		function de(e) {
			if (!Ge) {
				Ge = !0;
				var t = 0;
				try {
					for (; t < e.length; t++) {
						var n = e[t];
						do {
							D.didUsePromise = !1;
							var r = n(!1);
							if (r !== null) {
								if (D.didUsePromise) {
									e[t] = n, e.splice(0, t);
									return;
								}
								n = r;
							} else break;
						} while (1);
					}
					e.length = 0;
				} catch (n) {
					e.splice(0, t + 1), D.thrownErrors.push(n);
				} finally {
					Ge = !1;
				}
			}
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var fe = Symbol.for("react.transitional.element"), pe = Symbol.for("react.portal"), me = Symbol.for("react.fragment"), he = Symbol.for("react.strict_mode"), T = Symbol.for("react.profiler"), ge = Symbol.for("react.consumer"), _e = Symbol.for("react.context"), ve = Symbol.for("react.forward_ref"), ye = Symbol.for("react.suspense"), be = Symbol.for("react.suspense_list"), xe = Symbol.for("react.memo"), Se = Symbol.for("react.lazy"), Ce = Symbol.for("react.activity"), we = Symbol.for("react.view_transition"), E = Symbol.iterator, Te = {}, Ee = {
			isMounted: function() {
				return !1;
			},
			enqueueForceUpdate: function(e) {
				i(e, "forceUpdate");
			},
			enqueueReplaceState: function(e) {
				i(e, "replaceState");
			},
			enqueueSetState: function(e) {
				i(e, "setState");
			}
		}, De = Object.assign, Oe = {};
		Object.freeze(Oe), a.prototype.isReactComponent = {}, a.prototype.setState = function(e, t) {
			if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
			this.updater.enqueueSetState(this, e, t, "setState");
		}, a.prototype.forceUpdate = function(e) {
			this.updater.enqueueForceUpdate(this, e, "forceUpdate");
		};
		var ke = {
			isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
			replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
		};
		for (qe in ke) ke.hasOwnProperty(qe) && n(qe, ke[qe]);
		o.prototype = a.prototype, ke = s.prototype = new o(), ke.constructor = s, De(ke, a.prototype), ke.isPureReactComponent = !0;
		var Ae = Array.isArray, je = Symbol.for("react.client.reference"), D = {
			H: null,
			A: null,
			T: null,
			S: null,
			actQueue: null,
			asyncTransitions: 0,
			isBatchingLegacy: !1,
			didScheduleLegacyUpdate: !1,
			didUsePromise: !1,
			thrownErrors: [],
			getCurrentStack: null,
			recentlyCreatedOwnerStacks: 0
		}, Me = Object.prototype.hasOwnProperty, Ne = console.createTask ? console.createTask : function() {
			return null;
		};
		ke = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var O, Pe, Fe = {}, Ie = ke.react_stack_bottom_frame.bind(ke, m)(), Le = Ne(f(m)), Re = !1, ze = /\/+/g, Be = typeof reportError == "function" ? reportError : function(e) {
			if (typeof window == "object" && typeof window.ErrorEvent == "function") {
				var t = new window.ErrorEvent("error", {
					bubbles: !0,
					cancelable: !0,
					message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
					error: e
				});
				if (!window.dispatchEvent(t)) return;
			} else if (typeof process == "object" && typeof process.emit == "function") {
				process.emit("uncaughtException", e);
				return;
			}
			console.error(e);
		}, Ve = !1, He = null, Ue = 0, We = !1, Ge = !1, Ke = typeof queueMicrotask == "function" ? function(e) {
			queueMicrotask(function() {
				return queueMicrotask(e);
			});
		} : se;
		ke = Object.freeze({
			__proto__: null,
			c: function(e) {
				return w().useMemoCache(e);
			}
		});
		var qe = {
			map: S,
			forEach: function(e, t, n) {
				S(e, function() {
					t.apply(this, arguments);
				}, n);
			},
			count: function(e) {
				var t = 0;
				return S(e, function() {
					t++;
				}), t;
			},
			toArray: function(e) {
				return S(e, function(e) {
					return e;
				}) || [];
			},
			only: function(e) {
				if (!ee(e)) throw Error("React.Children.only expected to receive a single React element child.");
				return e;
			}
		};
		e.Activity = Ce, e.Children = qe, e.Component = a, e.Fragment = me, e.Profiler = T, e.PureComponent = s, e.StrictMode = he, e.Suspense = ye, e.ViewTransition = we, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = D, e.__COMPILER_RUNTIME = ke, e.act = function(e) {
			var t = D.actQueue, n = Ue;
			Ue++;
			var r = D.actQueue = t === null ? [] : t, i = !1;
			try {
				var a = e();
			} catch (e) {
				D.thrownErrors.push(e);
			}
			if (0 < D.thrownErrors.length) throw le(t, n), e = ce(D.thrownErrors), D.thrownErrors.length = 0, e;
			if (typeof a == "object" && a && typeof a.then == "function") {
				var o = a;
				return Ke(function() {
					i || We || (We = !0, console.error("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"));
				}), { then: function(e, a) {
					i = !0, o.then(function(i) {
						if (le(t, n), n === 0) {
							try {
								de(r), se(function() {
									return ue(i, e, a);
								});
							} catch (e) {
								D.thrownErrors.push(e);
							}
							if (0 < D.thrownErrors.length) {
								var o = ce(D.thrownErrors);
								D.thrownErrors.length = 0, a(o);
							}
						} else e(i);
					}, function(e) {
						le(t, n), 0 < D.thrownErrors.length && (e = ce(D.thrownErrors), D.thrownErrors.length = 0), a(e);
					});
				} };
			}
			var s = a;
			if (le(t, n), n === 0 && (de(r), r.length !== 0 && Ke(function() {
				i || We || (We = !0, console.error("A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"));
			}), D.actQueue = null), 0 < D.thrownErrors.length) throw e = ce(D.thrownErrors), D.thrownErrors.length = 0, e;
			return { then: function(e, t) {
				i = !0, n === 0 ? (D.actQueue = r, se(function() {
					return ue(s, e, t);
				})) : e(s);
			} };
		}, e.addTransitionType = oe, e.cache = function(e) {
			return function() {
				return e.apply(null, arguments);
			};
		}, e.cacheSignal = function() {
			return null;
		}, e.captureOwnerStack = function() {
			var e = D.getCurrentStack;
			return e === null ? null : e();
		}, e.cloneElement = function(e, t, n) {
			if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
			var r = De({}, e.props), i = e.key, a = e._owner;
			if (t != null) {
				var o;
				e: {
					if (Me.call(t, "ref") && (o = Object.getOwnPropertyDescriptor(t, "ref").get) && o.isReactWarning) {
						o = !1;
						break e;
					}
					o = t.ref !== void 0;
				}
				for (s in o && (a = p()), h(t) && (u(t.key), i = "" + t.key), t) !Me.call(t, s) || s === "key" || s === "__self" || s === "__source" || s === "ref" && t.ref === void 0 || (r[s] = t[s]);
			}
			var s = arguments.length - 2;
			if (s === 1) r.children = n;
			else if (1 < s) {
				o = Array(s);
				for (var c = 0; c < s; c++) o[c] = arguments[c + 2];
				r.children = o;
			}
			for (r = v(e.type, i, r, a, e._debugStack, e._debugTask), i = 2; i < arguments.length; i++) b(arguments[i]);
			return r;
		}, e.createContext = function(e) {
			return e = {
				$$typeof: _e,
				_currentValue: e,
				_currentValue2: e,
				_threadCount: 0,
				Provider: null,
				Consumer: null
			}, e.Provider = e, e.Consumer = {
				$$typeof: ge,
				_context: e
			}, e._currentRenderer = null, e._currentRenderer2 = null, e;
		}, e.createElement = function(e, t, n) {
			for (var r = 2; r < arguments.length; r++) b(arguments[r]);
			var i;
			r = {};
			var a = null;
			if (t != null) for (i in Pe || !("__self" in t) || "key" in t || (Pe = !0, console.warn("Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform")), h(t) && (u(t.key), a = "" + t.key), t) Me.call(t, i) && i !== "key" && i !== "__self" && i !== "__source" && (r[i] = t[i]);
			var o = arguments.length - 2;
			if (o === 1) r.children = n;
			else if (1 < o) {
				for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
				Object.freeze && Object.freeze(s), r.children = s;
			}
			if (e && e.defaultProps) for (i in o = e.defaultProps, o) r[i] === void 0 && (r[i] = o[i]);
			return a && g(r, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), (i = 1e4 > D.recentlyCreatedOwnerStacks++) ? (s = Error.stackTraceLimit, Error.stackTraceLimit = 10, o = Error("react-stack-top-frame"), Error.stackTraceLimit = s) : o = Ie, v(e, a, r, p(), o, i ? Ne(f(e)) : Le);
		}, e.createRef = function() {
			var e = { current: null };
			return Object.seal(e), e;
		}, e.forwardRef = function(e) {
			e != null && e.$$typeof === xe ? console.error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).") : typeof e == "function" ? e.length !== 0 && e.length !== 2 && console.error("forwardRef render functions accept exactly two parameters: props and ref. %s", e.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined.") : console.error("forwardRef requires a render function but was given %s.", e === null ? "null" : typeof e), e != null && e.defaultProps != null && console.error("forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?");
			var t = {
				$$typeof: ve,
				render: e
			}, n;
			return Object.defineProperty(t, "displayName", {
				enumerable: !1,
				configurable: !0,
				get: function() {
					return n;
				},
				set: function(t) {
					n = t, e.name || e.displayName || (Object.defineProperty(e, "name", { value: t }), e.displayName = t);
				}
			}), t;
		}, e.isValidElement = ee, e.lazy = function(e) {
			e = {
				_status: -1,
				_result: e
			};
			var t = {
				$$typeof: Se,
				_payload: e,
				_init: C
			}, n = {
				name: "lazy",
				start: -1,
				end: -1,
				value: null,
				owner: null,
				debugStack: Error("react-stack-top-frame"),
				debugTask: console.createTask ? console.createTask("lazy()") : null
			};
			return e._ioInfo = n, t._debugInfo = [{ awaited: n }], t;
		}, e.memo = function(e, t) {
			e ?? console.error("memo: The first argument must be a component. Instead received: %s", e === null ? "null" : typeof e), t = {
				$$typeof: xe,
				type: e,
				compare: t === void 0 ? null : t
			};
			var n;
			return Object.defineProperty(t, "displayName", {
				enumerable: !1,
				configurable: !0,
				get: function() {
					return n;
				},
				set: function(t) {
					n = t, e.name || e.displayName || (Object.defineProperty(e, "name", { value: t }), e.displayName = t);
				}
			}), t;
		}, e.startTransition = ae, e.unstable_useCacheRefresh = function() {
			return w().useCacheRefresh();
		}, e.use = function(e) {
			return w().use(e);
		}, e.useActionState = function(e, t, n) {
			return w().useActionState(e, t, n);
		}, e.useCallback = function(e, t) {
			return w().useCallback(e, t);
		}, e.useContext = function(e) {
			var t = w();
			return e.$$typeof === ge && console.error("Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"), t.useContext(e);
		}, e.useDebugValue = function(e, t) {
			return w().useDebugValue(e, t);
		}, e.useDeferredValue = function(e, t) {
			return w().useDeferredValue(e, t);
		}, e.useEffect = function(e, t) {
			return e ?? console.warn("React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"), w().useEffect(e, t);
		}, e.useEffectEvent = function(e) {
			return w().useEffectEvent(e);
		}, e.useId = function() {
			return w().useId();
		}, e.useImperativeHandle = function(e, t, n) {
			return w().useImperativeHandle(e, t, n);
		}, e.useInsertionEffect = function(e, t) {
			return e ?? console.warn("React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"), w().useInsertionEffect(e, t);
		}, e.useLayoutEffect = function(e, t) {
			return e ?? console.warn("React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"), w().useLayoutEffect(e, t);
		}, e.useMemo = function(e, t) {
			return w().useMemo(e, t);
		}, e.useOptimistic = function(e, t) {
			return w().useOptimistic(e, t);
		}, e.useReducer = function(e, t, n) {
			return w().useReducer(e, t, n);
		}, e.useRef = function(e) {
			return w().useRef(e);
		}, e.useState = function(e) {
			return w().useState(e);
		}, e.useSyncExternalStore = function(e, t, n) {
			return w().useSyncExternalStore(e, t, n);
		}, e.useTransition = function() {
			return w().useTransition();
		}, e.version = "19.3.1", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), d = /* @__PURE__ */ o(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? l() : u();
})), f = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function ee(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, te || (te = !0, w());
			else {
				var t = n(l);
				t !== null && oe(ee, t.startTime - e);
			}
		}
	}
	var te = !1, ne = -1, re = 5, x = -1;
	function S() {
		return g ? !0 : !(e.unstable_now() - x < re);
	}
	function C() {
		if (g = !1, te) {
			var t = e.unstable_now();
			x = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(ne), ne = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && S());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && oe(ee, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? w() : te = !1;
			}
		}
	}
	var w;
	if (typeof y == "function") w = function() {
		y(C);
	};
	else if (typeof MessageChannel < "u") {
		var ie = new MessageChannel(), ae = ie.port2;
		ie.port1.onmessage = C, w = function() {
			ae.postMessage(null);
		};
	} else w = function() {
		_(C, 0);
	};
	function oe(t, n) {
		ne = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : re = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(ne), ne = -1) : h = !0, oe(ee, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, te || (te = !0, w()))), r;
	}, e.unstable_shouldYield = S, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), p = /* @__PURE__ */ o(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t() {
			if (ee = !1, x) {
				var t = e.unstable_now();
				w = t;
				var n = !0;
				try {
					e: {
						y = !1, b && (b = !1, ne(S), S = -1), v = !0;
						var a = _;
						try {
							t: {
								for (o(t), g = r(p); g !== null && !(g.expirationTime > t && c());) {
									var u = g.callback;
									if (typeof u == "function") {
										g.callback = null, _ = g.priorityLevel;
										var d = u(g.expirationTime <= t);
										if (t = e.unstable_now(), typeof d == "function") {
											g.callback = d, o(t), n = !0;
											break t;
										}
										g === r(p) && i(p), o(t);
									} else i(p);
									g = r(p);
								}
								if (g !== null) n = !0;
								else {
									var f = r(m);
									f !== null && l(s, f.startTime - t), n = !1;
								}
							}
							break e;
						} finally {
							g = null, _ = a, v = !1;
						}
						n = void 0;
					}
				} finally {
					n ? ie() : x = !1;
				}
			}
		}
		function n(e, t) {
			var n = e.length;
			for (e.push(t); 0 < n;) {
				var r = n - 1 >>> 1, i = e[r];
				if (0 < a(i, t)) e[r] = t, e[n] = i, n = r;
				else break;
			}
		}
		function r(e) {
			return e.length === 0 ? null : e[0];
		}
		function i(e) {
			if (e.length === 0) return null;
			var t = e[0], n = e.pop();
			if (n !== t) {
				e[0] = n;
				for (var r = 0, i = e.length, o = i >>> 1; r < o;) {
					var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
					if (0 > a(c, n)) l < i && 0 > a(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
					else if (l < i && 0 > a(u, n)) e[r] = u, e[l] = n, r = l;
					else break;
				}
			}
			return t;
		}
		function a(e, t) {
			var n = e.sortIndex - t.sortIndex;
			return n === 0 ? e.id - t.id : n;
		}
		function o(e) {
			for (var t = r(m); t !== null;) {
				if (t.callback === null) i(m);
				else if (t.startTime <= e) i(m), t.sortIndex = t.expirationTime, n(p, t);
				else break;
				t = r(m);
			}
		}
		function s(e) {
			if (b = !1, o(e), !y) {
				if (r(p) !== null) y = !0, x || (x = !0, ie());
				else {
					var t = r(m);
					t !== null && l(s, t.startTime - e);
				}
			}
		}
		function c() {
			return ee ? !0 : !(e.unstable_now() - w < C);
		}
		function l(t, n) {
			S = te(function() {
				t(e.unstable_now());
			}, n);
		}
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error()), e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
			var u = performance;
			e.unstable_now = function() {
				return u.now();
			};
		} else {
			var d = Date, f = d.now();
			e.unstable_now = function() {
				return d.now() - f;
			};
		}
		var p = [], m = [], h = 1, g = null, _ = 3, v = !1, y = !1, b = !1, ee = !1, te = typeof setTimeout == "function" ? setTimeout : null, ne = typeof clearTimeout == "function" ? clearTimeout : null, re = typeof setImmediate < "u" ? setImmediate : null, x = !1, S = -1, C = 5, w = -1;
		if (typeof re == "function") var ie = function() {
			re(t);
		};
		else if (typeof MessageChannel < "u") {
			var ae = new MessageChannel(), oe = ae.port2;
			ae.port1.onmessage = t, ie = function() {
				oe.postMessage(null);
			};
		} else ie = function() {
			te(t, 0);
		};
		e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
			e.callback = null;
		}, e.unstable_forceFrameRate = function(e) {
			0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : C = 0 < e ? Math.floor(1e3 / e) : 5;
		}, e.unstable_getCurrentPriorityLevel = function() {
			return _;
		}, e.unstable_next = function(e) {
			switch (_) {
				case 1:
				case 2:
				case 3:
					var t = 3;
					break;
				default: t = _;
			}
			var n = _;
			_ = t;
			try {
				return e();
			} finally {
				_ = n;
			}
		}, e.unstable_requestPaint = function() {
			ee = !0;
		}, e.unstable_runWithPriority = function(e, t) {
			switch (e) {
				case 1:
				case 2:
				case 3:
				case 4:
				case 5: break;
				default: e = 3;
			}
			var n = _;
			_ = e;
			try {
				return t();
			} finally {
				_ = n;
			}
		}, e.unstable_scheduleCallback = function(t, i, a) {
			var o = e.unstable_now();
			switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, t) {
				case 1:
					var c = -1;
					break;
				case 2:
					c = 250;
					break;
				case 5:
					c = 0x3fffffff;
					break;
				case 4:
					c = 1e4;
					break;
				default: c = 5e3;
			}
			return c = a + c, t = {
				id: h++,
				callback: i,
				priorityLevel: t,
				startTime: a,
				expirationTime: c,
				sortIndex: -1
			}, a > o ? (t.sortIndex = a, n(m, t), r(p) === null && t === r(m) && (b ? (ne(S), S = -1) : b = !0, l(s, a - o))) : (t.sortIndex = c, n(p, t), y || v || (y = !0, x || (x = !0, ie()))), t;
		}, e.unstable_shouldYield = c, e.unstable_wrapCallback = function(e) {
			var t = _;
			return function() {
				var n = _;
				_ = t;
				try {
					return e.apply(this, arguments);
				} finally {
					_ = n;
				}
			};
		}, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), m = /* @__PURE__ */ o(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? f() : p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = d();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key");
	function c(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : r === s ? s : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function u(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return c(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = i.p;
		try {
			if (l.T = null, i.p = 2, e) return e();
		} finally {
			l.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = u(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = u(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), g = /* @__PURE__ */ o(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t() {}
		function n(e) {
			return "" + e;
		}
		function r(e, t, r) {
			var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			if (i == null) i = null;
			else if (i === p) i = p;
			else {
				try {
					n(i);
					var a = !1;
				} catch {
					a = !0;
				}
				a && (console.error("The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", typeof Symbol == "function" && Symbol.toStringTag && i[Symbol.toStringTag] || i.constructor.name || "Object"), n(i)), i = "" + i;
			}
			return {
				$$typeof: u,
				key: i,
				children: e,
				containerInfo: t,
				implementation: r
			};
		}
		function i(e, t) {
			if (e === "font") return "";
			if (typeof t == "string") return t === "use-credentials" ? t : "";
		}
		function a(e) {
			return e === null ? "`null`" : e === void 0 ? "`undefined`" : e === "" ? "an empty string" : "something with type \"" + typeof e + "\"";
		}
		function o(e) {
			return e === null ? "`null`" : e === void 0 ? "`undefined`" : e === "" ? "an empty string" : typeof e == "string" ? JSON.stringify(e) : typeof e == "number" ? "`" + e + "`" : "something with type \"" + typeof e + "\"";
		}
		function s() {
			var e = m.H;
			return e === null && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."), e;
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var c = d(), l = {
			d: {
				f: t,
				r: function() {
					throw Error("Invalid form element. requestFormReset must be passed a form that was rendered by React.");
				},
				D: t,
				C: t,
				L: t,
				m: t,
				X: t,
				S: t,
				M: t
			},
			p: 0,
			findDOMNode: null
		}, u = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), p = Symbol.for("react.optimistic_key"), m = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
		typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"), e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = l, e.browser = function(e) {
			return {
				$$typeof: f,
				_reason: e
			};
		}, e.createPortal = function(e, t) {
			var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
			if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error("Target container is not a DOM element.");
			return r(e, t, null, n);
		}, e.flushSync = function(e) {
			var t = m.T, n = l.p;
			try {
				if (m.T = null, l.p = 2, e) return e();
			} finally {
				m.T = t, l.p = n, l.d.f() && console.error("flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.");
			}
		}, e.preconnect = function(e, t) {
			typeof e == "string" && e ? t != null && typeof t != "object" ? console.error("ReactDOM.preconnect(): Expected the `options` argument (second) to be an object but encountered %s instead. The only supported option at this time is `crossOrigin` which accepts a string.", o(t)) : t != null && typeof t.crossOrigin != "string" && console.error("ReactDOM.preconnect(): Expected the `crossOrigin` option (second argument) to be a string but encountered %s instead. Try removing this option or passing a string value instead.", a(t.crossOrigin)) : console.error("ReactDOM.preconnect(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a(e)), typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, l.d.C(e, t));
		}, e.prefetchDNS = function(e) {
			if (typeof e != "string" || !e) console.error("ReactDOM.prefetchDNS(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a(e));
			else if (1 < arguments.length) {
				var t = arguments[1];
				typeof t == "object" && t.hasOwnProperty("crossOrigin") ? console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. It looks like the you are attempting to set a crossOrigin property for this DNS lookup hint. Browsers do not perform DNS queries using CORS and setting this attribute on the resource hint has no effect. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", o(t)) : console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", o(t));
			}
			typeof e == "string" && l.d.D(e);
		}, e.preinit = function(e, t) {
			if (typeof e == "string" && e ? typeof t != "object" || !t ? console.error("ReactDOM.preinit(): Expected the `options` argument (second) to be an object with an `as` property describing the type of resource to be preinitialized but encountered %s instead.", o(t)) : t.as !== "style" && t.as !== "script" && console.error("ReactDOM.preinit(): Expected the `as` property in the `options` argument (second) to contain a valid value describing the type of resource to be preinitialized but encountered %s instead. Valid values for `as` are \"style\" and \"script\".", o(t.as)) : console.error("ReactDOM.preinit(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a(e)), typeof e == "string" && t && typeof t.as == "string") {
				var n = t.as, r = i(n, t.crossOrigin), s = typeof t.integrity == "string" ? t.integrity : void 0, c = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
				n === "style" ? l.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
					crossOrigin: r,
					integrity: s,
					fetchPriority: c
				}) : n === "script" && l.d.X(e, {
					crossOrigin: r,
					integrity: s,
					fetchPriority: c,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0
				});
			}
		}, e.preinitModule = function(e, t) {
			var n = "";
			if (typeof e == "string" && e || (n += " The `href` argument encountered was " + a(e) + "."), t !== void 0 && typeof t != "object" ? n += " The `options` argument encountered was " + a(t) + "." : t && "as" in t && t.as !== "script" && (n += " The `as` option encountered was " + o(t.as) + "."), n) console.error("ReactDOM.preinitModule(): Expected up to two arguments, a non-empty `href` string and, optionally, an `options` object with a valid `as` property.%s", n);
			else switch (n = t && typeof t.as == "string" ? t.as : "script", n) {
				case "script": break;
				default: n = o(n), console.error("ReactDOM.preinitModule(): Currently the only supported \"as\" type for this function is \"script\" but received \"%s\" instead. This warning was generated for `href` \"%s\". In the future other module types will be supported, aligning with the import-attributes proposal. Learn more here: (https://github.com/tc39/proposal-import-attributes)", n, e);
			}
			typeof e == "string" && (typeof t == "object" && t ? (t.as == null || t.as === "script") && (n = i(t.as, t.crossOrigin), l.d.M(e, {
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
			})) : t ?? l.d.M(e));
		}, e.preload = function(e, t) {
			var n = "";
			if (typeof e == "string" && e || (n += " The `href` argument encountered was " + a(e) + "."), typeof t != "object" || !t ? n += " The `options` argument encountered was " + a(t) + "." : typeof t.as == "string" && t.as || (n += " The `as` option encountered was " + a(t.as) + "."), n && console.error("ReactDOM.preload(): Expected two arguments, a non-empty `href` string and an `options` object with an `as` property valid for a `<link rel=\"preload\" as=\"...\" />` tag.%s", n), typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
				n = t.as;
				var r = i(n, t.crossOrigin);
				l.d.L(e, n, {
					crossOrigin: r,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					type: typeof t.type == "string" ? t.type : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
					referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
					imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
					imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
					media: typeof t.media == "string" ? t.media : void 0
				});
			}
		}, e.preloadModule = function(e, t) {
			var n = "";
			typeof e == "string" && e || (n += " The `href` argument encountered was " + a(e) + "."), t !== void 0 && typeof t != "object" ? n += " The `options` argument encountered was " + a(t) + "." : t && "as" in t && typeof t.as != "string" && (n += " The `as` option encountered was " + a(t.as) + "."), n && console.error("ReactDOM.preloadModule(): Expected two arguments, a non-empty `href` string and, optionally, an `options` object with an `as` property valid for a `<link rel=\"modulepreload\" as=\"...\" />` tag.%s", n), typeof e == "string" && (t ? (n = i(t.as, t.crossOrigin), l.d.m(e, {
				as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
			})) : l.d.m(e));
		}, e.requestFormReset = function(e) {
			l.d.r(e);
		}, e.unstable_batchedUpdates = function(e, t) {
			return e(t);
		}, e.useFormState = function(e, t, n) {
			return s().useFormState(e, t, n);
		}, e.useFormStatus = function() {
			return s().useHostTransitionStatus();
		}, e.version = "19.3.1", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), _ = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") {
			if (process.env.NODE_ENV !== "production") throw Error("^_^");
			try {
				__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
			} catch (e) {
				console.error(e);
			}
		}
	}
	process.env.NODE_ENV === "production" ? (n(), t.exports = h()) : t.exports = g();
})), v = /* @__PURE__ */ o(((e) => {
	var t = m(), n = d(), r = _();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function f(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = f(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function p(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && p(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function h(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function g(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function v(e) {
		var t = [null, null], n = h(e);
		return n === null || y(t, e, n.child, { foundSelf: !1 }), t;
	}
	function y(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && y(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function b(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var ee = null, te = null;
	function ne(e, t, n) {
		return e === n || e === t && (ee = e, !0);
	}
	function re(e, t, n) {
		return e === n ? (te = e, !1) : e === t && (te !== null && (ee = e), !0);
	}
	function x(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function S(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var C = Object.assign, w = Symbol.for("react.element"), ie = Symbol.for("react.transitional.element"), ae = Symbol.for("react.portal"), oe = Symbol.for("react.fragment"), se = Symbol.for("react.strict_mode"), ce = Symbol.for("react.profiler"), le = Symbol.for("react.consumer"), ue = Symbol.for("react.context"), de = Symbol.for("react.forward_ref"), fe = Symbol.for("react.suspense"), pe = Symbol.for("react.suspense_list"), me = Symbol.for("react.memo"), he = Symbol.for("react.lazy"), T = Symbol.for("react.activity"), ge = Symbol.for("react.legacy_hidden"), _e = Symbol.for("react.memo_cache_sentinel"), ve = Symbol.for("react.view_transition"), ye = Symbol.for("react.recoverable"), be = Symbol.iterator;
	function xe(e) {
		return typeof e != "object" || !e ? null : (e = be && e[be] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var Se = Symbol.for("react.client.reference");
	function Ce(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === Se ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case oe: return "Fragment";
			case ce: return "Profiler";
			case se: return "StrictMode";
			case fe: return "Suspense";
			case pe: return "SuspenseList";
			case T: return "Activity";
			case ve: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case ae: return "Portal";
			case ue: return e.displayName || "Context";
			case le: return (e._context.displayName || "Context") + ".Consumer";
			case de:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case me: return t = e.displayName || null, t === null ? Ce(e.type) || "Memo" : t;
			case he:
				t = e._payload, e = e._init;
				try {
					return Ce(e(t));
				} catch {}
		}
		return null;
	}
	var we = Array.isArray, E = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Te = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ee = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, De = [], Oe = -1;
	function ke(e) {
		return { current: e };
	}
	function Ae(e) {
		0 > Oe || (e.current = De[Oe], De[Oe] = null, Oe--);
	}
	function je(e, t) {
		Oe++, De[Oe] = e.current, e.current = t;
	}
	var D = ke(null), Me = ke(null), Ne = ke(null), O = ke(null);
	function Pe(e, t) {
		switch (je(Ne, t), je(Me, e), je(D, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? wp(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = wp(t), e = Tp(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		Ae(D), je(D, e);
	}
	function Fe() {
		Ae(D), Ae(Me), Ae(Ne);
	}
	function Ie(e) {
		var t = e.memoizedState;
		t !== null && (yh._currentValue = t.memoizedState, je(O, e)), t = D.current;
		var n = Tp(t, e.type);
		t !== n && (je(Me, e), je(D, n));
	}
	function Le(e) {
		Me.current === e && (Ae(D), Ae(Me)), O.current === e && (Ae(O), yh._currentValue = Ee);
	}
	var Re, ze;
	function Be(e) {
		if (Re === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Re = t && t[1] || "", ze = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Re + e + ze;
	}
	var Ve = !1;
	function He(e, t) {
		if (!e || Ve) return "";
		Ve = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Ve = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Be(n) : "";
	}
	function Ue(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Be(e.type);
			case 16: return Be("Lazy");
			case 13: return e.child !== t && t !== null ? Be("Suspense Fallback") : Be("Suspense");
			case 19: return Be("SuspenseList");
			case 0:
			case 15: return He(e.type, !1);
			case 11: return He(e.type.render, !1);
			case 1: return He(e.type, !0);
			case 31: return Be("Activity");
			case 30: return Be("ViewTransition");
			default: return "";
		}
	}
	function We(e) {
		try {
			var t = "", n = null;
			do
				t += Ue(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Ge = Object.prototype.hasOwnProperty, Ke = t.unstable_scheduleCallback, qe = t.unstable_cancelCallback, Je = t.unstable_shouldYield, Ye = t.unstable_requestPaint, Xe = t.unstable_now, Ze = t.unstable_getCurrentPriorityLevel, Qe = t.unstable_ImmediatePriority, $e = t.unstable_UserBlockingPriority, et = t.unstable_NormalPriority, tt = t.unstable_LowPriority, nt = t.unstable_IdlePriority, rt = t.log, it = t.unstable_setDisableYieldValue, at = null, ot = null;
	function st(e) {
		if (typeof rt == "function" && it(e), ot && typeof ot.setStrictMode == "function") try {
			ot.setStrictMode(at, e);
		} catch {}
	}
	var ct = Math.clz32 ? Math.clz32 : dt, lt = Math.log, ut = Math.LN2;
	function dt(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (lt(e) / ut | 0) | 0;
	}
	var ft = 256, pt = 262144, mt = 4194304;
	function ht(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function gt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = ht(n))) : i = ht(o) : i = ht(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = ht(n))) : i = ht(o)) : i = ht(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function _t(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function vt(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - ct(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function yt(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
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
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function bt() {
		var e = mt;
		return mt <<= 1, !(mt & 62914560) && (mt = 4194304), e;
	}
	function xt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function St(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Ct(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - ct(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && wt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function wt(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - ct(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function Tt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - ct(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Et(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : Dt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function Dt(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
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
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function Ot(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function kt() {
		var e = Te.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Fh(e.type)) : e;
	}
	function At(e, t) {
		var n = Te.p;
		try {
			return Te.p = e, t();
		} finally {
			Te.p = n;
		}
	}
	var jt = Math.random().toString(36).slice(2), Mt = "__reactFiber$" + jt, Nt = "__reactProps$" + jt, Pt = "__reactContainer$" + jt, Ft = "__reactEvents$" + jt, It = "__reactListeners$" + jt, Lt = "__reactHandles$" + jt, Rt = "__reactResources$" + jt, zt = "__reactMarker$" + jt, Bt = "__reactLoad$" + jt;
	function Vt(e) {
		delete e[Mt], delete e[Nt], delete e[It], delete e[Lt];
	}
	function Ht(e) {
		var t;
		if (t = e[Mt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[Pt] || n[Mt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Tm(e); e !== null;) {
					if (n = e[Mt]) return n;
					e = Tm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Ut(e) {
		if (e = e[Mt] || e[Pt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Wt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Gt(e) {
		var t = e[Rt];
		return t ||= e[Rt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Kt(e) {
		e[zt] = !0;
	}
	function qt(e) {
		e[Bt] = void 0;
	}
	var Jt = /* @__PURE__ */ new Set(), Yt = {};
	function Xt(e, t) {
		Zt(e, t), Zt(e + "Capture", t);
	}
	function Zt(e, t) {
		for (Yt[e] = t, e = 0; e < t.length; e++) Jt.add(t[e]);
	}
	var Qt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), $t = {}, en = {};
	function tn(e) {
		return Ge.call(en, e) ? !0 : Ge.call($t, e) ? !1 : Qt.test(e) ? en[e] = !0 : ($t[e] = !0, !1);
	}
	var nn = !1;
	function rn() {
		var e = nn;
		return nn = !1, e;
	}
	function an(e, t, n) {
		if (tn(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function on(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function sn(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function cn(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function ln(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function un(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function dn(e) {
		if (!e._valueTracker) {
			var t = ln(e) ? "checked" : "value";
			e._valueTracker = un(e, t, "" + e[t]);
		}
	}
	function fn(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = ln(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var pn = /[\n"\\]/g;
	function mn(e) {
		return e.replace(pn, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function hn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + cn(t)) : e.value !== "" + cn(t) && (e.value = "" + cn(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : _n(e, cn(n)) : o === "number" && e.value == t ? _n(e, cn(e.value)) : _n(e, cn(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + cn(s) : e.removeAttribute("name");
	}
	function gn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				dn(e);
				return;
			}
			n = n == null ? "" : "" + cn(n), t = t == null ? n : "" + cn(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), dn(e);
	}
	function _n(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function vn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + cn(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function yn(e, t, n) {
		t != null && (t = "" + cn(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + cn(n);
	}
	function bn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (we(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = cn(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), dn(e);
	}
	function xn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Sn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Cn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Sn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function wn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", nn = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (Cn(e, a, r), nn = !0);
		} else for (var o in t) t.hasOwnProperty(o) && Cn(e, o, t[o]);
	}
	function Tn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var En = /* @__PURE__ */ new Map([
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
		["maskType", "mask-type"],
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
		["xHeight", "x-height"]
	]), Dn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function On(e) {
		return Dn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function kn() {}
	var An = null;
	function jn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Mn = null, Nn = null;
	function Pn(e) {
		var t = Ut(e);
		if (t && (e = t.stateNode)) {
			var n = e[Nt] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (hn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + mn("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[Nt] || null;
								if (!a) throw Error(i(90));
								hn(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && fn(r);
					}
					break;
				case "textarea":
					yn(e, n.value, n.defaultValue);
					break;
				case "select": t = n.value, t != null && vn(e, !!n.multiple, t, !1);
			}
		}
	}
	var Fn = !1;
	function In(e, t, n) {
		if (Fn) return e(t, n);
		Fn = !0;
		try {
			return e(t);
		} finally {
			if (Fn = !1, (Mn !== null || Nn !== null) && (Zd(), Mn && (t = Mn, e = Nn, Nn = Mn = null, Pn(t), e))) for (t = 0; t < e.length; t++) Pn(e[t]);
		}
	}
	function Ln(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Nt] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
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
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var Rn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, zn = !1;
	if (Rn) try {
		var Bn = {};
		Object.defineProperty(Bn, "passive", { get: function() {
			zn = !0;
		} }), window.addEventListener("test", Bn, Bn), window.removeEventListener("test", Bn, Bn);
	} catch {
		zn = !1;
	}
	var Vn = null, Hn = null, Un = null;
	function Wn() {
		if (Un) return Un;
		var e, t = Hn, n = t.length, r, i = "value" in Vn ? Vn.value : Vn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Un = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Gn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Kn() {
		return !0;
	}
	function qn() {
		return !1;
	}
	function Jn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Kn : qn, this.isPropagationStopped = qn, this;
		}
		return C(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Kn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Kn);
			},
			persist: function() {},
			isPersistent: Kn
		}), t;
	}
	var Yn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Xn = Jn(Yn), Zn = C({}, Yn, {
		view: 0,
		detail: 0
	}), Qn = Jn(Zn), $n, er, tr, nr = C({}, Zn, {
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
		getModifierState: pr,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== tr && (tr && e.type === "mousemove" ? ($n = e.screenX - tr.screenX, er = e.screenY - tr.screenY) : er = $n = 0, tr = e), $n);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : er;
		}
	}), rr = Jn(nr), ir = Jn(C({}, nr, { dataTransfer: 0 })), ar = Jn(C({}, Zn, { relatedTarget: 0 })), or = Jn(C({}, Yn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), sr = Jn(C({}, Yn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), cr = Jn(C({}, Yn, { data: 0 })), lr = {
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
		MozPrintableKey: "Unidentified"
	}, ur = {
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
		224: "Meta"
	}, dr = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function fr(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = dr[e]) ? !!t[e] : !1;
	}
	function pr() {
		return fr;
	}
	var mr = Jn(C({}, Zn, {
		key: function(e) {
			if (e.key) {
				var t = lr[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Gn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? ur[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: pr,
		charCode: function(e) {
			return e.type === "keypress" ? Gn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Gn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), hr = Jn(C({}, nr, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), gr = Jn(C({}, Yn, { submitter: 0 })), _r = Jn(C({}, Zn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: pr
	})), vr = Jn(C({}, Yn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), yr = Jn(C({}, nr, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), br = Jn(C({}, Yn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), xr = [
		9,
		13,
		27,
		32
	], Sr = Rn && "CompositionEvent" in window, Cr = null;
	Rn && "documentMode" in document && (Cr = document.documentMode);
	var wr = Rn && "TextEvent" in window && !Cr, Tr = Rn && (!Sr || Cr && 8 < Cr && 11 >= Cr), Er = " ", Dr = !1;
	function Or(e, t) {
		switch (e) {
			case "keyup": return xr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function kr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Ar = !1;
	function jr(e, t) {
		switch (e) {
			case "compositionend": return kr(t);
			case "keypress": return t.which === 32 ? (Dr = !0, Er) : null;
			case "textInput": return e = t.data, e === Er && Dr ? null : e;
			default: return null;
		}
	}
	function Mr(e, t) {
		if (Ar) return e === "compositionend" || !Sr && Or(e, t) ? (e = Wn(), Un = Hn = Vn = null, Ar = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Tr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Nr = {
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
		week: !0
	};
	function Pr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Nr[e.type] : t === "textarea";
	}
	function Fr(e, t, n, r) {
		Mn ? Nn ? Nn.push(r) : Nn = [r] : Mn = r, t = sp(t, "onChange"), 0 < t.length && (n = new Xn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Ir = null, Lr = null;
	function Rr(e) {
		ep(e, 0);
	}
	function zr(e) {
		if (fn(Wt(e))) return e;
	}
	function Br(e, t) {
		if (e === "change") return t;
	}
	var Vr = !1;
	if (Rn) {
		var Hr;
		if (Rn) {
			var Ur = "oninput" in document;
			if (!Ur) {
				var Wr = document.createElement("div");
				Wr.setAttribute("oninput", "return;"), Ur = typeof Wr.oninput == "function";
			}
			Hr = Ur;
		} else Hr = !1;
		Vr = Hr && (!document.documentMode || 9 < document.documentMode);
	}
	function Gr() {
		Ir && (Ir.detachEvent("onpropertychange", Kr), Lr = Ir = null);
	}
	function Kr(e) {
		if (e.propertyName === "value" && zr(Lr)) {
			var t = [];
			Fr(t, Lr, e, jn(e)), In(Rr, t);
		}
	}
	function qr(e, t, n) {
		e === "focusin" ? (Gr(), Ir = t, Lr = n, Ir.attachEvent("onpropertychange", Kr)) : e === "focusout" && Gr();
	}
	function Jr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return zr(Lr);
	}
	function Yr(e, t) {
		if (e === "click") return zr(t);
	}
	function Xr(e, t) {
		if (e === "input" || e === "change") return zr(t);
	}
	function Zr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Qr = typeof Object.is == "function" ? Object.is : Zr;
	function $r(e, t) {
		if (Qr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Ge.call(t, i) || !Qr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function ei(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function ti(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function ni(e, t) {
		var n = ti(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = ti(n);
		}
	}
	function ri(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ri(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ii(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = ei(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = ei(e.document);
		}
		return t;
	}
	function ai(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var oi = Rn && "documentMode" in document && 11 >= document.documentMode, si = null, ci = null, li = null, ui = !1;
	function di(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ui || si == null || si !== ei(r) || (r = si, "selectionStart" in r && ai(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), li && $r(li, r) || (li = r, r = sp(ci, "onSelect"), 0 < r.length && (t = new Xn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = si)));
	}
	function fi(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var pi = {
		animationend: fi("Animation", "AnimationEnd"),
		animationiteration: fi("Animation", "AnimationIteration"),
		animationstart: fi("Animation", "AnimationStart"),
		transitionrun: fi("Transition", "TransitionRun"),
		transitionstart: fi("Transition", "TransitionStart"),
		transitioncancel: fi("Transition", "TransitionCancel"),
		transitionend: fi("Transition", "TransitionEnd")
	}, mi = {}, hi = {};
	Rn && (hi = document.createElement("div").style, "AnimationEvent" in window || (delete pi.animationend.animation, delete pi.animationiteration.animation, delete pi.animationstart.animation), "TransitionEvent" in window || delete pi.transitionend.transition);
	function gi(e) {
		if (mi[e]) return mi[e];
		if (!pi[e]) return e;
		var t = pi[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in hi) return mi[e] = t[n];
		return e;
	}
	var _i = gi("animationend"), vi = gi("animationiteration"), yi = gi("animationstart"), bi = gi("transitionrun"), xi = gi("transitionstart"), Si = gi("transitioncancel"), Ci = gi("transitionend"), wi = /* @__PURE__ */ new Map(), Ti = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Ti.push("scrollEnd");
	function Ei(e, t) {
		wi.set(e, t), Xt(t, [e]);
	}
	var Di = 0;
	function Oi(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = Md.identifierPrefix;
		var n = Di++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function ki(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Bd;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function Ai(e, t) {
		return e = ki(e), t = ki(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var ji = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, Mi = [], Ni = 0, Pi = 0;
	function Fi() {
		for (var e = Ni, t = Pi = Ni = 0; t < e;) {
			var n = Mi[t];
			Mi[t++] = null;
			var r = Mi[t];
			Mi[t++] = null;
			var i = Mi[t];
			Mi[t++] = null;
			var a = Mi[t];
			if (Mi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && zi(n, i, a);
		}
	}
	function Ii(e, t, n, r) {
		Mi[Ni++] = e, Mi[Ni++] = t, Mi[Ni++] = n, Mi[Ni++] = r, Pi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Li(e, t, n, r) {
		return Ii(e, t, n, r), Bi(e);
	}
	function Ri(e, t) {
		return Ii(e, null, null, t), Bi(e);
	}
	function zi(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - ct(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Bi(e) {
		if (50 < Vd) throw Vd = 0, Hd = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Vi = {};
	function Hi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Ui(e, t, n, r) {
		return new Hi(e, t, n, r);
	}
	function Wi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Gi(e, t) {
		var n = e.alternate;
		return n === null ? (n = Ui(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Ki(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function qi(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Wi(r) && (s = 1);
		else if (typeof r == "string") s = ah(e, n, D.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case T: return e = Ui(31, n, t, a), e.elementType = T, e.lanes = o, e;
			case oe: return Ji(n.children, a, o, t);
			case se:
				s = 8, a |= 24;
				break;
			case ce: return e = Ui(12, n, t, a | 2), e.elementType = ce, e.lanes = o, e;
			case fe: return e = Ui(13, n, t, a), e.elementType = fe, e.lanes = o, e;
			case pe: return e = Ui(19, n, t, a), e.elementType = pe, e.lanes = o, e;
			case ge:
			case ve: return e = a | 32, e = Ui(30, n, t, e), e.elementType = ve, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case ue:
						s = 10;
						break e;
					case le:
						s = 9;
						break e;
					case de:
						s = 11;
						break e;
					case me:
						s = 14;
						break e;
					case he:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Ui(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Ji(e, t, n, r) {
		return e = Ui(7, e, r, t), e.lanes = n, e;
	}
	function Yi(e, t, n) {
		return e = Ui(6, e, null, t), e.lanes = n, e;
	}
	function Xi(e) {
		var t = Ui(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Zi(e, t, n) {
		return t = Ui(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Qi = /* @__PURE__ */ new WeakMap();
	function $i(e, t) {
		if (typeof e == "object" && e) {
			var n = Qi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: We(t)
			}, Qi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: We(t)
		};
	}
	var ea = [], ta = 0, na = null, ra = 0, ia = [], aa = 0, oa = null, sa = 1, ca = "";
	function la(e, t) {
		ea[ta++] = ra, ea[ta++] = na, na = e, ra = t;
	}
	function ua(e, t, n) {
		ia[aa++] = sa, ia[aa++] = ca, ia[aa++] = oa, oa = e;
		var r = sa;
		e = ca;
		var i = 32 - ct(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - ct(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, sa = 1 << 32 - ct(t) + i | n << i | r, ca = a + e;
		} else sa = 1 << a | n << i | r, ca = e;
	}
	function da(e) {
		e.return !== null && (la(e, 1), ua(e, 1, 0));
	}
	function fa(e) {
		for (; e === na;) na = ea[--ta], ea[ta] = null, ra = ea[--ta], ea[ta] = null;
		for (; e === oa;) oa = ia[--aa], ia[aa] = null, ca = ia[--aa], ia[aa] = null, sa = ia[--aa], ia[aa] = null;
	}
	function pa(e, t) {
		ia[aa++] = sa, ia[aa++] = ca, ia[aa++] = oa, sa = t.id, ca = t.overflow, oa = e;
	}
	var ma = null, ha = null, k = !1, ga = null, _a = !1, va = Error(i(519));
	function ya(e) {
		throw Ta($i(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), va;
	}
	function ba(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[Mt] = e, t[Nt] = r, n) {
			case "dialog":
				z("cancel", t), z("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				z("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Qf.length; n++) z(Qf[n], t);
				break;
			case "source":
				z("error", t);
				break;
			case "img":
			case "image":
			case "link":
				z("error", t), z("load", t);
				break;
			case "details":
				z("toggle", t);
				break;
			case "input":
				z("invalid", t), gn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				z("invalid", t);
				break;
			case "textarea": z("invalid", t), bn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || pp(t.textContent, n) ? (r.popover != null && (z("beforetoggle", t), z("toggle", t)), r.onScroll != null && z("scroll", t), r.onScrollEnd != null && z("scrollend", t), r.onClick != null && (t.onclick = kn), t = !0) : t = !1, t || ya(e, !0);
	}
	function xa(e) {
		for (ma = e.return; ma;) switch (ma.tag) {
			case 5:
			case 31:
			case 13:
				_a = !1;
				return;
			case 27:
			case 3:
				_a = !0;
				return;
			default: ma = ma.return;
		}
	}
	function Sa(e) {
		if (e !== ma) return !1;
		if (!k) return xa(e), k = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || Dp(e.type, e.memoizedProps)), n = !n), n && ha && ya(e), xa(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			ha = B(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			ha = B(e);
		} else t === 27 ? (t = ha, Ip(e.type) ? (e = wm, wm = null, ha = e) : ha = t) : ha = ma ? Cm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Ca() {
		ha = ma = null, k = !1;
	}
	function wa() {
		var e = ga;
		return e !== null && (Td === null ? Td = e : Td.push.apply(Td, e), ga = null), e;
	}
	function Ta(e) {
		ga === null ? ga = [e] : ga.push(e);
	}
	var Ea = ke(null), Da = null, Oa = null;
	function ka(e, t, n) {
		je(Ea, t._currentValue), t._currentValue = n;
	}
	function Aa(e) {
		e._currentValue = Ea.current, Ae(Ea);
	}
	function ja(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Ma(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ja(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ja(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), ja(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function Na(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Qr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === O.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [yh] : e.push(yh));
			}
			a = a.return;
		}
		return e !== null && Ma(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function Pa(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Qr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Fa(e) {
		Da = e, Oa = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Ia(e) {
		return Ra(Da, e);
	}
	function La(e, t) {
		return Da === null && Fa(e), Ra(e, t);
	}
	function Ra(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Oa === null) {
			if (e === null) throw Error(i(308));
			Oa = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Oa = Oa.next = t;
		return n;
	}
	var za = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Ba = t.unstable_scheduleCallback, Va = t.unstable_NormalPriority, A = {
		$$typeof: ue,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function j() {
		return {
			controller: new za(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Ha(e) {
		e.refCount--, e.refCount === 0 && Ba(Va, function() {
			e.controller.abort();
		});
	}
	function Ua(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Wa = null;
	function Ga(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Ka = null, qa = 0, Ja = 0, Ya = null;
	function Xa(e, t) {
		if (Ka === null) {
			var n = Ka = [];
			qa = 0, Ja = qf(), Ya = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return qa++, t.then(Za, Za), t;
	}
	function Za() {
		if (--qa === 0 && (Wa = null, Ka !== null)) {
			Ya !== null && (Ya.status = "fulfilled");
			var e = Ka;
			Ka = null, Ja = 0, Ya = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Qa(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var $a = E.S;
	E.S = function(e, t) {
		if (Od = Xe(), typeof t == "object" && t && typeof t.then == "function" && Xa(e, t), Wa !== null) for (var n = Nf; n !== null;) Ua(n, Wa), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = Nf; r !== null;) Ua(r, n), r = r.next;
			if (Ja !== 0) {
				r = Wa, r === null && (r = Wa = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		$a !== null && $a(e, t);
	};
	var M = ke(null);
	function eo() {
		var e = M.current;
		return e === null ? fd.pooledCache : e;
	}
	function to(e, t) {
		t === null ? je(M, M.current) : je(M, t.pool);
	}
	function no() {
		var e = eo();
		return e === null ? null : {
			parent: A._currentValue,
			pool: e
		};
	}
	var ro = Error(i(460)), io = Error(i(474)), ao = Error(i(542)), oo = { then: function() {} };
	function so(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function co(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(kn, kn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, po(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(kn, kn);
				else {
					if (e = fd, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, po(e), e;
				}
				throw uo = t, ro;
		}
	}
	function lo(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (uo = e, ro) : e;
		}
	}
	var uo = null;
	function fo() {
		if (uo === null) throw Error(i(459));
		var e = uo;
		return uo = null, e;
	}
	function po(e) {
		if (e === ro || e === ao) throw Error(i(483));
	}
	var mo = null, ho = 0;
	function go(e) {
		var t = ho;
		return ho += 1, mo === null && (mo = []), co(mo, e, t);
	}
	function _o(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function vo(e, t) {
		throw t.$$typeof === w ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function yo(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = Gi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Yi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === oe ? (e = d(e, t, n.props.children, r, n.key), _o(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === he && lo(i) === t.type) ? (t = a(t, n.props), _o(t, n), t.return = e, t) : (t = qi(n.type, n.key, n.props, null, e.mode, r), _o(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Zi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Ji(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Yi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case ie: return n = qi(t.type, t.key, t.props, null, e.mode, n), _o(n, t), n.return = e, n;
					case ae: return t = Zi(t, e.mode, n), t.return = e, t;
					case he: return t = lo(t), f(e, t, n);
				}
				if (we(t) || xe(t)) return t = Ji(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, go(t), n);
				if (t.$$typeof === ue) return f(e, La(e, t), n);
				vo(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case ie: return n.key === i ? l(e, t, n, r) : null;
					case ae: return n.key === i ? u(e, t, n, r) : null;
					case he: return n = lo(n), p(e, t, n, r);
				}
				if (we(n) || xe(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, go(n), r);
				if (n.$$typeof === ue) return p(e, t, La(e, n), r);
				vo(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case ie: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case ae: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case he: return r = lo(r), m(e, t, n, r, i);
				}
				if (we(r) || xe(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, go(r), i);
				if (r.$$typeof === ue) return m(e, t, n, La(t, r), i);
				vo(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), k && la(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return k && la(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), k && la(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), k && la(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return k && la(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), k && la(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === oe && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case ie:
						e: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === oe) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), _o(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === he && lo(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), _o(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === oe ? (c = Ji(o.props.children, e.mode, c, o.key), _o(c, o), c.return = e, e = c) : (c = qi(o.type, o.key, o.props, null, e.mode, c), _o(c, o), c.return = e, e = c);
						}
						return s(e);
					case ae:
						e: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Zi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case he: return o = lo(o), _(e, r, o, c);
				}
				if (we(o)) return h(e, r, o, c);
				if (xe(o)) {
					if (l = xe(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, go(o), c);
				if (o.$$typeof === ue) return _(e, r, La(e, o), c);
				vo(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Yi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				ho = 0;
				var i = _(e, t, n, r);
				return mo = null, i;
			} catch (t) {
				if (t === ro || t === ao) throw t;
				var a = Ui(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var bo = yo(!0), xo = yo(!1), So = !1;
	function Co(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function wo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function To(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Eo(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, dd & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Bi(e), zi(e, null, n), t;
		}
		return Ii(e, r, t, n), Bi(e);
	}
	function Do(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Tt(e, n);
		}
	}
	function Oo(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var ko = !1;
	function Ao() {
		if (ko) {
			var e = Ya;
			if (e !== null) throw e;
		}
	}
	function jo(e, t, n, r) {
		ko = !1;
		var i = e.updateQueue;
		So = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (I & f) === f : (r & f) === f) {
					f !== 0 && f === Ja && (ko = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break e;
								d = C({}, d, f);
								break e;
							case 2: So = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), yd |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Mo(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function No(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Mo(n[e], t);
	}
	var Po = ke(null), Fo = ke(0);
	function Io(e, t) {
		e = _d, je(Fo, e), je(Po, t), _d = e | t.baseLanes;
	}
	function Lo() {
		je(Fo, _d), je(Po, Po.current);
	}
	function Ro() {
		_d = Fo.current, Ae(Po), Ae(Fo);
	}
	var zo = ke(null), Bo = null;
	function Vo(e) {
		var t = e.alternate;
		je(Ko, Ko.current & 1), je(zo, e), Bo === null && (t === null || Po.current !== null || t.memoizedState !== null) && (Bo = e);
	}
	function Ho(e) {
		je(Ko, Ko.current), je(zo, e), Bo === null && (Bo = e);
	}
	function Uo(e) {
		e.tag === 22 ? (je(Ko, Ko.current), je(zo, e), Bo === null && (Bo = e)) : Wo();
	}
	function Wo() {
		je(Ko, Ko.current), je(zo, zo.current);
	}
	function Go(e) {
		Ae(zo), Bo === e && (Bo = null), Ae(Ko);
	}
	var Ko = ke(0);
	function qo(e, t) {
		je(zo, zo.current), je(Ko, t);
	}
	function Jo(e) {
		Ae(Ko), Ae(zo), Bo === e && (Bo = null);
	}
	function Yo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || bm(n) || xm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Xo = 0, N = null, Zo = null, Qo = null, $o = !1, es = !1, ts = !1, ns = 0, rs = 0, is = null, as = 0;
	function os() {
		throw Error(i(321));
	}
	function ss(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Qr(e[n], t[n])) return !1;
		return !0;
	}
	function cs(e, t, n, r, i, a) {
		return Xo = a, N = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, E.H = e === null || e.memoizedState === null ? Tc : Ec, ts = !1, a = n(r, i), ts = !1, es && (a = us(t, n, r, i)), ls(e), a;
	}
	function ls(e) {
		E.H = wc;
		var t = Zo !== null && Zo.next !== null;
		if (Xo = 0, Qo = Zo = N = null, $o = !1, rs = 0, is = null, t) throw Error(i(300));
		e === null || Uc || (e = e.dependencies, e !== null && Pa(e) && (Uc = !0));
	}
	function us(e, t, n, r) {
		N = e;
		var a = 0;
		do {
			if (es && (is = null), rs = 0, es = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Qo = Zo = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			E.H = Dc, o = t(n, r);
		} while (es);
		return o;
	}
	function ds() {
		var e = E.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? vs(t) : t, e = e.useState()[0], (Zo === null ? null : Zo.memoizedState) !== e && (N.flags |= 1024), t;
	}
	function fs() {
		var e = ns !== 0;
		return ns = 0, e;
	}
	function ps(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function ms(e) {
		if ($o) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			$o = !1;
		}
		Xo = 0, Qo = Zo = N = null, es = !1, rs = ns = 0, is = null;
	}
	function hs() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Qo === null ? N.memoizedState = Qo = e : Qo = Qo.next = e, Qo;
	}
	function gs() {
		if (Zo === null) {
			var e = N.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = Zo.next;
		var t = Qo === null ? N.memoizedState : Qo.next;
		if (t !== null) Qo = t, Zo = e;
		else {
			if (e === null) throw N.alternate === null ? Error(i(467)) : Error(i(310));
			Zo = e, e = {
				memoizedState: Zo.memoizedState,
				baseState: Zo.baseState,
				baseQueue: Zo.baseQueue,
				queue: Zo.queue,
				next: null
			}, Qo === null ? N.memoizedState = Qo = e : Qo = Qo.next = e;
		}
		return Qo;
	}
	function _s() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function vs(e) {
		var t = rs;
		return rs += 1, is === null && (is = []), e = co(is, e, t), t = N, (Qo === null ? t.memoizedState : Qo.next) === null && (t = t.alternate, E.H = t === null || t.memoizedState === null ? Tc : Ec), e;
	}
	function ys(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return vs(e);
			if (e.$$typeof === ye) return;
			if (e.$$typeof === ue) return Ia(e);
		}
		throw Error(i(438, String(e)));
	}
	function bs(e) {
		var t = null, n = N.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = N.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = _s(), N.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = _e;
		return t.index++, n;
	}
	function xs(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Ss(e) {
		return Cs(gs(), Zo, e);
	}
	function Cs(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Xo & f) === f : (I & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Ja && (d = !0);
					else if ((Xo & p) === p) {
						u = u.next, p === Ja && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, N.lanes |= p, yd |= p;
					f = u.action, ts && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, N.lanes |= f, yd |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Qr(o, e.memoizedState) && (Uc = !0, d && (n = Ya, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function ws(e) {
		var t = gs(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Qr(o, t.memoizedState) || (Uc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Ts(e, t, n) {
		var r = N, a = gs(), o = k;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Qr((Zo || a).memoizedState, n);
		if (s && (a.memoizedState = n, Uc = !0), a = a.queue, Xs(Os.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Qo !== null && !!(Qo.memoizedState.tag & 1), Gs(e ? 9 : 8, { destroy: void 0 }, Ds.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, fd === null) throw Error(i(349));
			o || Xo & 127 || Es(r, t, n);
		}
		return n;
	}
	function Es(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = N.updateQueue, t === null ? (t = _s(), N.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Ds(e, t, n, r) {
		t.value = n, t.getSnapshot = r, ks(t) && As(e);
	}
	function Os(e, t, n) {
		return n(function() {
			ks(t) && As(e);
		});
	}
	function ks(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Qr(e, n);
		} catch {
			return !0;
		}
	}
	function As(e) {
		var t = Ri(e, 2);
		t !== null && Kd(t, e, 2);
	}
	function js(e) {
		var t = hs();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), ts) {
				st(!0);
				try {
					n();
				} finally {
					st(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: xs,
			lastRenderedState: e
		}, t;
	}
	function Ms(e, t, n, r) {
		return e.baseState = n, Cs(e, Zo, typeof r == "function" ? r : xs);
	}
	function Ns(e, t, n, r, a) {
		if (xc(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			E.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Ps(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Ps(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = E.T, o = {};
			o.types = a === null ? null : a.types, E.T = o;
			try {
				var s = n(i, r), c = E.S;
				c !== null && c(o, s), Fs(e, t, s);
			} catch (n) {
				Ls(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), E.T = a;
			}
		} else try {
			a = n(i, r), Fs(e, t, a);
		} catch (n) {
			Ls(e, t, n);
		}
	}
	function Fs(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Is(e, t, n);
		}, function(n) {
			return Ls(e, t, n);
		}) : Is(e, t, n);
	}
	function Is(e, t, n) {
		t.status = "fulfilled", t.value = n, Rs(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Ps(e, n)));
	}
	function Ls(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Rs(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Rs(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function zs(e, t) {
		return t;
	}
	function Bs(e, t) {
		if (k) {
			var n = fd.formState;
			if (n !== null) {
				e: {
					var r = N;
					if (k) {
						if (ha) {
							t: {
								for (var i = ha, a = _a; i.nodeType !== 8;) if (!a || (i = Cm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								ha = Cm(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						ya(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = hs(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: zs,
			lastRenderedState: t
		}, n.queue = r, n = vc.bind(null, N, r), r.dispatch = n, r = js(!1), a = bc.bind(null, N, !1, r.queue), r = hs(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Ns.bind(null, N, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Vs(e) {
		return Hs(gs(), Zo, e);
	}
	function Hs(e, t, n) {
		if (t = Cs(e, t, zs)[0], e = Ss(xs)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = vs(t);
		} catch (e) {
			throw e === ro ? ao : e;
		}
		else r = t;
		t = gs();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (N.flags |= 2048, Gs(9, { destroy: void 0 }, Us.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Us(e, t) {
		e.action = t;
	}
	function Ws(e) {
		var t = gs(), n = Zo;
		if (n !== null) return Hs(t, n, e);
		gs(), t = t.memoizedState, n = gs();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Gs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = N.updateQueue, t === null && (t = _s(), N.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Ks() {
		return gs().memoizedState;
	}
	function qs(e, t, n, r) {
		var i = hs();
		N.flags |= e, i.memoizedState = Gs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Js(e, t, n, r) {
		var i = gs();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		Zo !== null && r !== null && ss(r, Zo.memoizedState.deps) ? i.memoizedState = Gs(t, a, n, r) : (N.flags |= e, i.memoizedState = Gs(1 | t, a, n, r));
	}
	function Ys(e, t) {
		qs(8390656, 8, e, t);
	}
	function Xs(e, t) {
		Js(2048, 8, e, t);
	}
	function Zs(e) {
		N.flags |= 4;
		var t = N.updateQueue;
		if (t === null) t = _s(), N.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Qs(e) {
		var t = gs().memoizedState;
		return Zs({
			ref: t,
			nextImpl: e
		}), function() {
			if (dd & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function $s(e, t) {
		return Js(4, 2, e, t);
	}
	function ec(e, t) {
		return Js(4, 4, e, t);
	}
	function tc(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function nc(e, t, n) {
		n = n == null ? null : n.concat([e]), Js(4, 4, tc.bind(null, t, e), n);
	}
	function rc() {}
	function ic(e, t) {
		var n = gs();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && ss(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function ac(e, t) {
		var n = gs();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && ss(t, r[1])) return r[0];
		if (r = e(), ts) {
			st(!0);
			try {
				e();
			} finally {
				st(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function oc(e, t, n) {
		return n === void 0 || Xo & 0x40000000 && !(I & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Wd(), N.lanes |= e, yd |= e, n);
	}
	function sc(e, t, n, r) {
		return Qr(n, t) ? n : Po.current === null ? !(Xo & 106) || Xo & 0x40000000 && !(I & 261930) ? (Uc = !0, e.memoizedState = n) : (e = Wd(), N.lanes |= e, yd |= e, t) : (e = oc(e, n, r), Qr(e, t) || (Uc = !0), e);
	}
	function cc(e, t, n, r, i) {
		var a = Te.p;
		Te.p = a !== 0 && 8 > a ? a : 8;
		var o = E.T, s = {};
		s.types = o === null ? null : o.types, E.T = s, bc(e, !1, t, n);
		try {
			var c = i(), l = E.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? yc(e, t, Qa(c, r), Ud(e)) : yc(e, t, r, Ud(e));
		} catch (n) {
			yc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, Ud());
		} finally {
			Te.p = a, o !== null && s.types !== null && (o.types = s.types), E.T = o;
		}
	}
	function lc() {}
	function uc(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		cc(e, dc(e).queue, t, Ee, n === null ? lc : function() {
			return fc(e), n(r);
		});
	}
	function dc(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: Ee,
			baseState: Ee,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: xs,
				lastRenderedState: Ee
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: xs,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function fc(e) {
		var t = dc(e);
		t.next === null && (t = e.alternate.memoizedState), yc(e, t.next.queue, {}, Ud());
	}
	function pc() {
		return Ia(yh);
	}
	function mc() {
		return gs().memoizedState;
	}
	function hc() {
		return gs().memoizedState;
	}
	function gc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = Ud();
					e = To(n);
					var r = Eo(t, e, n);
					r !== null && (Kd(r, t, n), Do(r, t, n)), t = { cache: j() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function _c(e, t, n) {
		var r = Ud();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, xc(e) ? Sc(t, n) : (n = Li(e, t, n, r), n !== null && (Kd(n, e, r), Cc(n, t, r)));
	}
	function vc(e, t, n) {
		yc(e, t, n, Ud());
	}
	function yc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (xc(e)) Sc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Qr(s, o)) return Ii(e, t, i, 0), fd === null && Fi(), !1;
			} catch {}
			if (n = Li(e, t, i, r), n !== null) return Kd(n, e, r), Cc(n, t, r), !0;
		}
		return !1;
	}
	function bc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: qf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, xc(e)) {
			if (t) throw Error(i(479));
		} else t = Li(e, n, r, 2), t !== null && Kd(t, e, 2);
	}
	function xc(e) {
		var t = e.alternate;
		return e === N || t !== null && t === N;
	}
	function Sc(e, t) {
		es = $o = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Cc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Tt(e, n);
		}
	}
	var wc = {
		readContext: Ia,
		use: ys,
		useCallback: os,
		useContext: os,
		useEffect: os,
		useImperativeHandle: os,
		useLayoutEffect: os,
		useInsertionEffect: os,
		useMemo: os,
		useReducer: os,
		useRef: os,
		useState: os,
		useDebugValue: os,
		useDeferredValue: os,
		useTransition: os,
		useSyncExternalStore: os,
		useId: os,
		useHostTransitionStatus: os,
		useFormState: os,
		useActionState: os,
		useOptimistic: os,
		useMemoCache: os,
		useCacheRefresh: os,
		useEffectEvent: os
	}, Tc = {
		readContext: Ia,
		use: ys,
		useCallback: function(e, t) {
			return hs().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Ia,
		useEffect: Ys,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), qs(4194308, 4, tc.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return qs(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			qs(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = hs();
			t = t === void 0 ? null : t;
			var r = e();
			if (ts) {
				st(!0);
				try {
					e();
				} finally {
					st(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = hs();
			if (n !== void 0) {
				var i = n(t);
				if (ts) {
					st(!0);
					try {
						n(t);
					} finally {
						st(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = _c.bind(null, N, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = hs();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = js(e);
			var t = e.queue, n = vc.bind(null, N, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: rc,
		useDeferredValue: function(e, t) {
			return oc(hs(), e, t);
		},
		useTransition: function() {
			var e = js(!1);
			return e = cc.bind(null, N, e.queue, !0, !1), hs().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = N, a = hs();
			if (k) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), fd === null) throw Error(i(349));
				I & 127 || Es(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Ys(Os.bind(null, r, o, e), [e]), r.flags |= 2048, Gs(9, { destroy: void 0 }, Ds.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = hs(), t = fd.identifierPrefix;
			if (k) {
				var n = ca, r = sa;
				n = (r & ~(1 << 32 - ct(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = ns++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = as++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: pc,
		useFormState: Bs,
		useActionState: Bs,
		useOptimistic: function(e) {
			var t = hs();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = bc.bind(null, N, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: bs,
		useCacheRefresh: function() {
			return hs().memoizedState = gc.bind(null, N);
		},
		useEffectEvent: function(e) {
			var t = hs(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (dd & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Ec = {
		readContext: Ia,
		use: ys,
		useCallback: ic,
		useContext: Ia,
		useEffect: Xs,
		useImperativeHandle: nc,
		useInsertionEffect: $s,
		useLayoutEffect: ec,
		useMemo: ac,
		useReducer: Ss,
		useRef: Ks,
		useState: function() {
			return Ss(xs);
		},
		useDebugValue: rc,
		useDeferredValue: function(e, t) {
			return sc(gs(), Zo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Ss(xs)[0], t = gs().memoizedState;
			return [typeof e == "boolean" ? e : vs(e), t];
		},
		useSyncExternalStore: Ts,
		useId: mc,
		useHostTransitionStatus: pc,
		useFormState: Vs,
		useActionState: Vs,
		useOptimistic: function(e, t) {
			return Ms(gs(), Zo, e, t);
		},
		useMemoCache: bs,
		useCacheRefresh: hc,
		useEffectEvent: Qs
	}, Dc = {
		readContext: Ia,
		use: ys,
		useCallback: ic,
		useContext: Ia,
		useEffect: Xs,
		useImperativeHandle: nc,
		useInsertionEffect: $s,
		useLayoutEffect: ec,
		useMemo: ac,
		useReducer: ws,
		useRef: Ks,
		useState: function() {
			return ws(xs);
		},
		useDebugValue: rc,
		useDeferredValue: function(e, t) {
			var n = gs();
			return Zo === null ? oc(n, e, t) : sc(n, Zo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ws(xs)[0], t = gs().memoizedState;
			return [typeof e == "boolean" ? e : vs(e), t];
		},
		useSyncExternalStore: Ts,
		useId: mc,
		useHostTransitionStatus: pc,
		useFormState: Ws,
		useActionState: Ws,
		useOptimistic: function(e, t) {
			var n = gs();
			return Zo === null ? (n.baseState = e, [e, n.queue.dispatch]) : Ms(n, Zo, e, t);
		},
		useMemoCache: bs,
		useCacheRefresh: hc,
		useEffectEvent: Qs
	};
	function Oc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : C({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var kc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = Ud(), i = To(r);
			i.payload = t, n != null && (i.callback = n), t = Eo(e, i, r), t !== null && (Kd(t, e, r), Do(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = Ud(), i = To(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Eo(e, i, r), t !== null && (Kd(t, e, r), Do(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = Ud(), r = To(n);
			r.tag = 2, t != null && (r.callback = t), t = Eo(e, r, n), t !== null && (Kd(t, e, n), Do(t, e, n));
		}
	};
	function Ac(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !$r(n, r) || !$r(i, a) : !0;
	}
	function jc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && kc.enqueueReplaceState(t, t.state, null);
	}
	function Mc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = C({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Nc(e) {
		ji(e);
	}
	function Pc(e) {
		console.error(e);
	}
	function Fc(e) {
		ji(e);
	}
	function Ic(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Lc(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Rc(e, t, n) {
		return n = To(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Ic(e, t);
		}, n;
	}
	function zc(e) {
		return e = To(e), e.tag = 3, e;
	}
	function Bc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Lc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Lc(t, n, r), typeof i != "function" && (R === null ? R = /* @__PURE__ */ new Set([this]) : R.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Vc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && Na(t, n, a, !0), n = zo.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Bo === null ? af() : n.alternate === null && vd === 0 && (vd = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === oo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Df(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === oo ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Df(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return Df(e, r, a), af(), !1;
		}
		if (k) return t = zo.current, t === null ? (r !== va && (t = Error(i(423), { cause: r }), Ta($i(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = $i(r, n), a = Rc(e.stateNode, r, a), Oo(e, a), vd !== 4 && (vd = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== va && (e = Error(i(422), { cause: r }), Ta($i(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = $i(o, n), wd === null ? wd = [o] : wd.push(o), vd !== 4 && (vd = 2), t === null) return !0;
		r = $i(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Rc(n.stateNode, r, e), Oo(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (R === null || !R.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = zc(a), Bc(a, e, n, r), Oo(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Hc = Error(i(461)), Uc = !1;
	function Wc(e, t, n, r) {
		t.child = e === null ? xo(t, null, n, r) : bo(t, e.child, n, r);
	}
	function Gc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Fa(t), r = cs(e, t, n, o, a, i), s = fs(), e !== null && !Uc ? (ps(e, t, i), yl(e, t, i)) : (k && s && da(t), t.flags |= 1, Wc(e, t, r, i), t.child);
	}
	function Kc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Wi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, qc(e, t, a, r, i)) : (e = qi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !bl(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? $r : n, n(o, r) && e.ref === t.ref) return yl(e, t, i);
		}
		return t.flags |= 1, e = Gi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function qc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if ($r(a, r) && e.ref === t.ref) {
				if (Uc = !1, t.pendingProps = r = a, bl(e, i)) e.flags & 131072 && (Uc = !0);
				else return t.lanes = e.lanes, yl(e, t, i);
			}
		}
		return tl(e, t, n, r, i);
	}
	function Jc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Xc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && to(t, a === null ? null : a.cachePool), a === null ? Lo() : Io(t, a), Uo(t);
			else return r = t.lanes = 536870912, Xc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && to(t, null), Lo(), Wo()) : (to(t, a.cachePool), Io(t, a), Wo(), t.memoizedState = null);
		return Wc(e, t, i, n), t.child;
	}
	function Yc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Xc(e, t, n, r, i) {
		var a = eo();
		return a = a === null ? null : {
			parent: A._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && to(t, null), Lo(), Uo(t), e !== null && Na(e, t, r, !0), t.childLanes = i, null;
	}
	function Zc(e, t) {
		return t = ul({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Qc(e, t, n) {
		return bo(t, e.child, null, n), e = Zc(t, t.pendingProps), e.flags |= 2, Go(t), t.memoizedState = null, e;
	}
	function $c(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (k) {
				if (r.mode === "hidden") return e = Zc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Yc(null, e);
				if (Ho(t), (e = ha) ? (e = ym(e, _a), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: oa === null ? null : {
						id: sa,
						overflow: ca
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Xi(e), n.return = t, t.child = n, ma = t, ha = null)) : e = null, e === null) throw ya(t);
				return t.lanes = 536870912, null;
			}
			return Zc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Ho(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Qc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Uc || Na(e, t, n, !1), a = (n & e.childLanes) !== 0, Uc || a) {
				if (Po.current === null) {
					if (r = fd, r !== null && (s = Et(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Ri(e, s), Kd(r, e, s), Hc;
					af();
				}
				t = Qc(e, t, n);
			} else e = o.treeContext, ha = Cm(s.nextSibling), ma = t, k = !0, ga = null, _a = !1, e !== null && pa(t, e), t = Zc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Gi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function el(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function tl(e, t, n, r, i) {
		return Fa(t), n = cs(e, t, n, r, void 0, i), r = fs(), e !== null && !Uc ? (ps(e, t, i), yl(e, t, i)) : (k && r && da(t), t.flags |= 1, Wc(e, t, n, i), t.child);
	}
	function nl(e, t, n, r, i, a) {
		return Fa(t), t.updateQueue = null, n = us(t, r, n, i), ls(e), r = fs(), e !== null && !Uc ? (ps(e, t, a), yl(e, t, a)) : (k && r && da(t), t.flags |= 1, Wc(e, t, n, a), t.child);
	}
	function rl(e, t, n, r, i) {
		if (Fa(t), t.stateNode === null) {
			var a = Vi, o = n.contextType;
			typeof o == "object" && o && (a = Ia(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = kc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Co(t), o = n.contextType, a.context = typeof o == "object" && o ? Ia(o) : Vi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Oc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && kc.enqueueReplaceState(a, a.state, null), jo(t, r, a, i), Ao(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Mc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Vi, typeof u == "object" && u && (o = Ia(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && jc(t, a, r, o), So = !1;
			var f = t.memoizedState;
			a.state = f, jo(t, r, a, i), Ao(), l = t.memoizedState, s || f !== l || So ? (typeof d == "function" && (Oc(t, n, d, r), l = t.memoizedState), (c = So || Ac(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, wo(e, t), o = t.memoizedProps, u = Mc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Vi, typeof l == "object" && l && (c = Ia(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && jc(t, a, r, c), So = !1, f = t.memoizedState, a.state = f, jo(t, r, a, i), Ao();
			var p = t.memoizedState;
			o !== d || f !== p || So || e !== null && e.dependencies !== null && Pa(e.dependencies) ? (typeof s == "function" && (Oc(t, n, s, r), p = t.memoizedState), (u = So || Ac(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Pa(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, el(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = bo(t, e.child, null, i), t.child = bo(t, null, n, i)) : Wc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = yl(e, t, i), e;
	}
	function il(e, t, n, r) {
		return Ca(), t.flags |= 256, Wc(e, t, n, r), t.child;
	}
	var al = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function ol(e) {
		return {
			baseLanes: e,
			cachePool: no()
		};
	}
	function sl(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Sd), e;
	}
	function cl(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Ko.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (k) {
				if (i ? Vo(t) : Wo(), (e = ha) ? (e = ym(e, _a), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: oa === null ? null : {
						id: sa,
						overflow: ca
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Xi(e), n.return = t, t.child = n, ma = t, ha = null)) : e = null, e === null) throw ya(t);
				return t.lanes = xm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Wo(), i = t.mode, a = ul({
				mode: "hidden",
				children: a
			}, i), r = Ji(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = ol(n), r.childLanes = sl(e, o, n), t.memoizedState = al, Yc(null, r)) : (Vo(t), ll(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return fl(e, t, a, o, r, c, s, n);
		}
		return i ? (Wo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Gi(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Ji(i, a, n, null), i.flags |= 2) : i = Gi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Yc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = ol(n) : (a = i.cachePool, a === null ? a = no() : (s = A._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = sl(e, o, n), t.memoizedState = al, Yc(e.child, r)) : (Vo(t), n = e.child, e = n.sibling, n = Gi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function ll(e, t) {
		return t = ul({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function ul(e, t) {
		return e = Ui(22, e, null, t), e.lanes = 0, e;
	}
	function dl(e, t, n) {
		return bo(t, e.child, null, n), e = ll(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function fl(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Vo(t), t.flags &= -257, dl(e, t, c)) : t.memoizedState === null ? (Wo(), o = a.fallback, s = t.mode, a = ul({
			mode: "visible",
			children: a.children
		}, s), o = Ji(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, bo(t, e.child, null, c), a = t.child, a.memoizedState = ol(c), a.childLanes = sl(e, r, c), t.memoizedState = al, Yc(null, a)) : (Wo(), t.child = e.child, t.flags |= 128, null);
		if (Vo(t), xm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, Ta({
				value: a,
				source: null,
				stack: null
			})), dl(e, t, c);
		}
		if (Uc || Na(e, t, c, !1), r = (c & e.childLanes) !== 0, Uc || r) {
			if (Po.current !== null) return dl(e, t, c);
			if (r = fd, r !== null && (a = Et(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, Ri(e, a), Kd(r, e, a), Hc;
			return bm(o) || af(), dl(e, t, c);
		}
		return bm(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, ha = Cm(o.nextSibling), ma = t, k = !0, ga = null, _a = !1, e !== null && pa(t, e), t = ll(t, a.children), t.flags |= 0x8001000, t);
	}
	function pl(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ja(e.return, t, n);
	}
	function ml(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Yo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function hl(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function gl(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function _l(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Ko.current;
		if (t.flags & 128) return qo(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, qo(t, o), i === "backwards" && e !== null ? (gl(e), Wc(e, t, r, n), gl(e)) : Wc(e, t, r, n), r = k ? ra : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && pl(e, n, t);
			else if (e.tag === 19) pl(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = ml(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, gl(t)), hl(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Yo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				hl(t, !0, n, null, a, r);
				break;
			case "together":
				hl(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = ml(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), hl(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function vl(e, t, n) {
		var r = t.pendingProps;
		return ka(t, t.type, r.value), Wc(e, t, r.children, n), t.child;
	}
	function yl(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), yd |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (Na(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Gi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Gi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function bl(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Pa(e)));
	}
	function xl(e, t, n) {
		switch (t.tag) {
			case 3:
				Pe(t, t.stateNode.containerInfo), ka(t, A, e.memoizedState.cache), Ca();
				break;
			case 27:
			case 5:
				Ie(t);
				break;
			case 4:
				Pe(t, t.stateNode.containerInfo);
				break;
			case 10:
				ka(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Ho(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Vo(t), t.flags |= 128, null;
					r = Na(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? cl(e, t, n) : (Vo(t), e = yl(e, t, n), e === null ? null : e.sibling);
				}
				Vo(t);
				break;
			case 19:
				if (t.flags & 128) return _l(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (Na(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return _l(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), qo(t, Ko.current), r) break;
				return null;
			case 22: return t.lanes = 0, Jc(e, t, n, t.pendingProps);
			case 24: ka(t, A, e.memoizedState.cache);
		}
		return yl(e, t, n);
	}
	function Sl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Uc = !0;
			else {
				if (!bl(e, n) && !(t.flags & 128)) return Uc = !1, xl(e, t, n);
				Uc = !!(e.flags & 131072);
			}
		} else Uc = !1, k && t.flags & 1048576 && ua(t, ra, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = lo(t.elementType), t.type = e, typeof e == "function") Wi(e) ? (r = Mc(e, r), t.tag = 1, t = rl(null, t, e, r, n)) : (t.tag = 0, t = tl(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === de) {
								t.tag = 11, t = Gc(null, t, e, r, n);
								break e;
							}
							if (a === me) {
								t.tag = 14, t = Kc(null, t, e, r, n);
								break e;
							}
							if (a === ue) {
								t.tag = 10, t.type = e, t = vl(null, t, n);
								break e;
							}
						}
						throw t = Ce(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return tl(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Mc(r, t.pendingProps), rl(e, t, r, a, n);
			case 3:
				e: {
					if (Pe(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, wo(e, t), jo(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, ka(t, A, r), r !== o.cache && Ma(t, [A], n, !0), Ao(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = il(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = $i(Error(i(424)), t), Ta(a), t = il(e, t, r, n);
							break e;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (ha = Cm(e.firstChild), ma = t, k = !0, ga = null, _a = !0, n = xo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (Ca(), r === a) {
							t = yl(e, t, n);
							break e;
						}
						Wc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return el(e, t), e === null ? (n = V(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : k || (t.stateNode = Ep(t.type, t.pendingProps, Ne.current, t)) : t.memoizedState = V(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Ie(t), e === null && k && (r = t.stateNode = Om(t.type, t.pendingProps, Ne.current), ma = t, _a = !0, a = ha, Ip(t.type) ? (wm = a, ha = Cm(r.firstChild)) : ha = a), Wc(e, t, t.pendingProps.children, n), el(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && k && ((a = r = ha) && (r = _m(r, t.type, t.pendingProps, _a), r === null ? a = !1 : (t.stateNode = r, ma = t, ha = Cm(r.firstChild), _a = !1, a = !0)), a || ya(t)), Ie(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Dp(a, o) ? r = null : s !== null && Dp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = cs(e, t, ds, null, null, n), yh._currentValue = a), el(e, t), Wc(e, t, r, n), t.child;
			case 6: return e === null && k && ((e = n = ha) && (n = vm(n, t.pendingProps, _a), n === null ? e = !1 : (t.stateNode = n, ma = t, ha = null, e = !0)), e || ya(t)), null;
			case 13: return cl(e, t, n);
			case 4: return Pe(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = bo(t, null, r, n) : Wc(e, t, r, n), t.child;
			case 11: return Gc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, el(e, t), Wc(e, t, r, n), t.child;
			case 8:
			case 12: return Wc(e, t, t.pendingProps.children, n), t.child;
			case 10: return vl(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, Fa(t), a = Ia(a), r = r(a), t.flags |= 1, Wc(e, t, r, n), t.child;
			case 14: return Kc(e, t, t.type, t.pendingProps, n);
			case 15: return qc(e, t, t.type, t.pendingProps, n);
			case 19: return _l(e, t, n);
			case 31: return $c(e, t, n);
			case 22: return Jc(e, t, n, t.pendingProps);
			case 24: return Fa(t), r = Ia(A), e === null ? (a = eo(), a === null && (a = fd, o = j(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, Co(t), ka(t, A, a)) : ((e.lanes & n) !== 0 && (wo(e, t), jo(t, null, null, n), Ao()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, ka(t, A, r), r !== a.cache && Ma(t, [A], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), ka(t, A, r))), Wc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : k && da(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : el(e, t), Wc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function Cl(e) {
		e.flags |= 4;
	}
	function wl(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? oh(t, r) : oh(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (tf()) e.flags |= 8192;
				else throw uo = oo, io;
			}
		} else e.flags &= -16777217;
	}
	function Tl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !sh(t)) {
			if (tf()) e.flags |= 8192;
			else throw uo = oo, io;
		}
	}
	function El(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : bt(), e.lanes |= t, Cd |= t);
	}
	function Dl(e, t) {
		if (!k) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function P(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Ol(e, t, n) {
		var r = t.pendingProps;
		switch (fa(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return P(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Aa(A), Fe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Sa(t) ? Cl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, wa())), P(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (Cl(t), o === null ? (P(t), wl(t, a, null, r, n)) : (P(t), Tl(t, o))) : o ? o === e.memoizedState ? (P(t), t.flags &= -16777217) : (Cl(t), P(t), Tl(t, o)) : (e = e.memoizedProps, e !== r && Cl(t), P(t), wl(t, a, e, r, n)), null;
			case 27:
				if (Le(t), n = Ne.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Cl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return P(t), t.subtreeFlags &= -33554433, null;
					}
					e = D.current, Sa(t) ? ba(t, e) : (e = Om(a, r, n), t.stateNode = e, Cl(t));
				}
				return P(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Le(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Cl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return P(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = D.current, Sa(t)) ba(t, o);
					else {
						var s = Cp(Ne.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[Mt] = t, o[Nt] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, gp(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && Cl(t);
					}
				}
				return P(t), t.subtreeFlags &= -33554433, wl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Cl(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Ne.current, Sa(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = ma, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[Mt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || pp(e.nodeValue, n)), e || ya(t, !0);
					} else e = Cp(e).createTextNode(r), e[Mt] = t, t.stateNode = e;
				}
				return P(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Sa(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[Mt] = t;
						} else Ca(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						P(t), e = !1;
					} else n = wa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Go(t), t) : (Go(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return P(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = Sa(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[Mt] = t;
						} else Ca(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						P(t), a = !1;
					} else a = wa(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Go(t), t) : (Go(t), null);
				}
				return Go(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), El(t, t.updateQueue), P(t), null);
			case 4: return Fe(), e === null && rp(t.stateNode.containerInfo), t.flags |= 67108864, P(t), null;
			case 10: return Aa(t.type), P(t), null;
			case 19:
				if (Jo(t), r = t.memoizedState, r === null) return P(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) Dl(r, !1);
					else {
						if (vd !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = Yo(e), o !== null) {
								for (t.flags |= 128, Dl(r, !1), e = o.updateQueue, t.updateQueue = e, El(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Ki(n, e), n = n.sibling;
								return qo(t, Ko.current & 1 | 2), k && la(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Xe() > kd && (t.flags |= 128, a = !0, Dl(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = Yo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, El(t, e), Dl(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !k) return P(t), null;
						} else 2 * Xe() - r.renderingStartTime > kd && n !== 536870912 && (t.flags |= 128, a = !0, Dl(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Xe(), e.sibling = null, o = Ko.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || k ? qo(t, o) : (n = o, je(zo, t), je(Ko, n), Bo === null && (Bo = t)), k && la(t, r.treeForkCount), e;
				}
				return P(t), null;
			case 22:
			case 23: return Go(t), Ro(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (P(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : P(t), n = t.updateQueue, n !== null && El(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && Ae(M), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Aa(A), P(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, P(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function kl(e, t) {
		switch (fa(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Aa(A), Fe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Le(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Go(t), t.alternate === null) throw Error(i(340));
					Ca();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Go(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Ca();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Jo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Fe(), null;
			case 10: return Aa(t.type), null;
			case 22:
			case 23: return Go(t), Ro(), e !== null && Ae(M), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Aa(A), null;
			default: return null;
		}
	}
	function Al(e, t) {
		switch (fa(t), t.tag) {
			case 3:
				Aa(A), Fe();
				break;
			case 26:
			case 27:
			case 5:
				Le(t);
				break;
			case 4:
				Fe();
				break;
			case 31:
				t.memoizedState !== null && Go(t);
				break;
			case 13:
				Go(t);
				break;
			case 19:
				Jo(t);
				break;
			case 10:
				Aa(t.type);
				break;
			case 22:
			case 23:
				Go(t), Ro(), e !== null && Ae(M);
				break;
			case 24: Aa(A);
		}
	}
	function jl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Ef(t, t.return, e);
		}
	}
	function Ml(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Ef(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Ef(t, t.return, e);
		}
	}
	function Nl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				No(t, n);
			} catch (t) {
				Ef(e, e.return, t);
			}
		}
	}
	function Pl(e, t, n) {
		n.props = Mc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Ef(e, t, n);
		}
	}
	function Fl(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = Oi(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Jp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Yp(e);
							p(e.child, !1, fm, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Ef(e, t, n);
		}
	}
	function Il(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Ef(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Ef(e, t, n);
			}
			else n.current = null;
		}
	}
	function Ll(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) mm(e.stateNode, t[n]);
	}
	function Rl(e) {
		for (var t = e.return; t !== null && (Vl(t) && mm(e.stateNode, t.stateNode), !Bl(t));) t = t.return;
	}
	function zl(e) {
		for (var t = e.return; t !== null && (Vl(t) && hm(e.stateNode, t.stateNode), !Bl(t));) t = t.return;
	}
	function Bl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Vl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Hl(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Ef(e, e.return, t);
		}
	}
	function Ul(e, t, n) {
		try {
			var r = e.stateNode;
			vp(r, e.type, n, t), r[Nt] = t;
		} catch (t) {
			Ef(e, e.return, t);
		}
	}
	function Wl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ip(e.type) || e.tag === 4;
	}
	function Gl(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Wl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Ip(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Kl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = kn)), Ll(e, r), nn = !0;
		else if (i !== 4 && (i === 27 && (Ll(e, r), r = null, Ip(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Kl(e, t, n, r), e = e.sibling; e !== null;) Kl(e, t, n, r), e = e.sibling;
	}
	function ql(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Ll(e, r), nn = !0;
		else if (i !== 4 && (i === 27 && (Ll(e, r), r = null, Ip(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (ql(e, t, n, r), e = e.sibling; e !== null;) ql(e, t, n, r), e = e.sibling;
	}
	function Jl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			gp(t, r, n), t[Mt] = e, t[Nt] = n;
		} catch (t) {
			Ef(e, e.return, t);
		}
	}
	var Yl = !1, Xl = null;
	function Zl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Yl = !0);
	}
	var Ql = null;
	function $l() {
		var e = Ql;
		return Ql = null, e;
	}
	var eu = 0;
	function tu(e, t, n, r, i) {
		return eu = 0, nu(e.child, t, n, r, i);
	}
	function nu(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Hp(o);
					r.push(s), s.view && (a = !0);
				} else a || Hp(o).view && (a = !0);
				Yl = !0, zp(o, eu === 0 ? t : t + "_" + eu, n), eu++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || nu(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function ru(e, t) {
		for (; e !== null;) e.tag === 5 ? Bp(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || ru(e.child, t), e = e.sibling;
	}
	function iu(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (iu(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = Ai(t.default, t.share), t !== "none" && (tu(e, n, t, null, !1) || ru(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function au(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = Oi(r, n), a = Ai(r.default, n.paired ? r.share : r.enter);
			a === "none" ? iu(e) : tu(e, i, a, null, !1) ? (iu(e), n.paired || t || Gd(e, r.onEnter)) : ru(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) au(e, t), e = e.sibling;
		else iu(e);
	}
	function ou(e) {
		if (Xl !== null && Xl.size !== 0) {
			var t = Xl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = Ai(n.default, n.share);
								if (a !== "none" && (tu(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Gd(e, n.onShare)) : ru(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					ou(e);
				}
				e = e.sibling;
			}
		}
	}
	function su(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = Oi(t, e.stateNode), r = Xl === null ? void 0 : Xl.get(n), i = Ai(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (tu(e, n, i, null, !1) ? r === void 0 ? Gd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Xl.delete(n), Gd(e, t.onShare)) : ru(e.child, !1)), Xl !== null && ou(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) su(e), e = e.sibling;
		else Xl !== null && ou(e);
	}
	function cu(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = Oi(t, e.stateNode);
				t = Ai(t.default, t.update), e.flags &= -5, t !== "none" && tu(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && cu(e);
			e = e.sibling;
		}
	}
	function lu(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, ru(e.child, !1));
				}
				lu(e);
			}
			e = e.sibling;
		}
	}
	function uu(e) {
		if (e.tag === 30) e.stateNode.paired = null, ru(e.child, !1), lu(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) uu(e), e = e.sibling;
		else lu(e);
	}
	function du(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? ru(e.child, !1) : e.subtreeFlags & 33554432 && du(e), e = e.sibling;
	}
	function fu(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && eu < a.length) {
					var l = a[eu], u = Hp(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && zp(c, eu === 0 ? n : n + "_" + eu, i), s && e.flags & 4 || (Ql === null && (Ql = []), Ql.push(c, eu === 0 ? r : r + "_" + eu, t.memoizedProps)), eu++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : fu(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function pu(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = Oi(n, r), a = Ai(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(Up);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				eu = 0, i = fu(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Gd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && pu(e, t);
			e = e.sibling;
		}
	}
	var mu = !1, hu = !1, gu = !1, _u = !1, vu = typeof WeakSet == "function" ? WeakSet : Set, yu = null, bu = !1, xu = !1, Su = !1, Cu = !1;
	function wu(e, t, n) {
		if (e = e.containerInfo, xp = Oh, e = ii(e), ai(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (Sp = {
			focusedElem: e,
			selectionRange: r
		}, Oh = !1, n = (n & 335544064) === n, yu = t, t = n ? 9270 : 1024; yu !== null;) {
			if (e = yu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && su(r[a]);
			if (e.alternate === null && e.flags & 2) n && Zl(e), Tu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && su(r), Tu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Zl(e), Tu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, yu = r) : (n && cu(e), Tu(n));
			}
		}
		Xl = null;
	}
	function Tu(e) {
		for (; yu !== null;) {
			var t = yu, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = Mc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Ef(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) gm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								gm(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = Oi(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = Ai(a.default, a.update), a !== "none" && tu(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, yu = r;
				break;
			}
			yu = t.return;
		}
	}
	function Eu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Ku(e, n), r & 4 && jl(5, n);
				break;
			case 1:
				if (Ku(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Ef(n, n.return, e);
					}
					else {
						var i = Mc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Ef(n, n.return, e);
						}
					}
				}
				r & 64 && Nl(n), r & 512 && Fl(n, n.return);
				break;
			case 3:
				if (Ku(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						No(e, t);
					} catch (e) {
						Ef(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Jl(n);
			case 26:
			case 5:
				Ku(e, n), t === null && r & 4 && Hl(n), r & 512 && Fl(n, n.return);
				break;
			case 12:
				Ku(e, n);
				break;
			case 31:
				Ku(e, n), r & 4 && Fu(e, n);
				break;
			case 13:
				Ku(e, n), r & 4 && Iu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Af.bind(null, n), Sm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || mu, !r) {
					var a = t !== null && t.memoizedState !== null || hu;
					t = mu, i = hu, mu = r, (hu = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Ju(e, n, r)) : Ku(e, n), mu = t, hu = i;
				}
				break;
			case 30:
				Ku(e, n), r & 512 && Fl(n, n.return);
				break;
			case 7: r & 512 && Fl(n, n.return);
			default: Ku(e, n);
		}
	}
	function Du(e, t) {
		for (e = e.child; e !== null;) Ou(e, t), e = e.sibling;
	}
	function Ou(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Ef(e, e.return, t);
				}
				ku(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, nn = !0;
				} catch (t) {
					Ef(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? Rp(s, !0) : Rp(e.stateNode, !1);
				} catch (t) {
					Ef(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && Du(e, t);
				break;
			default: Du(e, t);
		}
	}
	function ku(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						Ou(n, r);
						break e;
					case 22:
						n.memoizedState === null && ku(n, r);
						break e;
					default: ku(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function Au(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, Au(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Vt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var ju = null, Mu = !1;
	function Nu(e, t, n) {
		for (n = n.child; n !== null;) Pu(e, t, n), n = n.sibling;
	}
	function Pu(e, t, n) {
		if (ot && typeof ot.onCommitFiberUnmount == "function") try {
			ot.onCommitFiberUnmount(at, n);
		} catch {}
		switch (n.tag) {
			case 26:
				hu || Il(n, t), Nu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !hu && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				hu || Il(n, t), zl(n);
				var r = ju, i = Mu;
				Ip(n.type) && (ju = n.stateNode, Mu = !1), Nu(e, t, n), km(n.stateNode, n.type, n.memoizedProps), ju = r, Mu = i;
				break;
			case 5: hu || Il(n, t), zl(n);
			case 6:
				if (n.tag === 6 && zl(n), r = ju, i = Mu, ju = null, Nu(e, t, n), ju = r, Mu = i, ju !== null) {
					if (Mu) try {
						(ju.nodeType === 9 ? ju.body : ju.nodeName === "HTML" ? ju.ownerDocument.body : ju).removeChild(n.stateNode), nn = !0;
					} catch (e) {
						Ef(n, t, e);
					}
					else try {
						ju.removeChild(n.stateNode), nn = !0;
					} catch (e) {
						Ef(n, t, e);
					}
				}
				break;
			case 18:
				ju !== null && (Mu ? (e = ju, Lp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), eg(e)) : Lp(ju, n.stateNode));
				break;
			case 4:
				r = ju, i = Mu, ju = n.stateNode.containerInfo, Mu = !0, Nu(e, t, n), ju = r, Mu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Ml(2, n, t), hu || Ml(4, n, t), Nu(e, t, n);
				break;
			case 1:
				hu || (Il(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Pl(n, t, r)), Nu(e, t, n);
				break;
			case 21:
				Nu(e, t, n);
				break;
			case 22:
				hu = (r = hu) || n.memoizedState !== null, Nu(e, t, n), hu = r;
				break;
			case 30:
				Il(n, t), Nu(e, t, n);
				break;
			case 7:
				hu || Il(n, t), Nu(e, t, n);
				break;
			default: Nu(e, t, n);
		}
	}
	function Fu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				eg(e);
			} catch (e) {
				Ef(t, t.return, e);
			}
		}
	}
	function Iu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			eg(e);
		} catch (e) {
			Ef(t, t.return, e);
		}
	}
	function Lu(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new vu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new vu()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function Ru(e, t) {
		var n = Lu(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = jf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function zu(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Ip(l.type)) {
							ju = l.stateNode, Mu = !1;
							break e;
						}
						break;
					case 5:
						ju = l.stateNode, Mu = !1;
						break e;
					case 3:
					case 4:
						ju = l.stateNode.containerInfo, Mu = !0;
						break e;
				}
				l = l.return;
			}
			if (ju === null) throw Error(i(160));
			Pu(s, c, o), ju = null, Mu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Vu(t, e, n), t = t.sibling;
	}
	var Bu = null;
	function Vu(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				zu(t, e, n), Hu(e), a & 4 && (Ml(3, e, e.return), jl(3, e), Ml(5, e, e.return));
				break;
			case 1:
				zu(t, e, n), Hu(e), a & 512 && (hu || r === null || Il(r, r.return)), a & 64 && mu && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = Bu, zu(t, e, n), Hu(e), a & 512 && (hu || r === null || Il(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (mu) e.stateNode = Ep(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[zt] || r[Mt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), gp(r, t, n), r[Mt] = e, Kt(r), t = r;
												break e;
											case "link":
												if (o = rh("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), gp(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = rh("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), gp(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[Mt] = e, Kt(r), t = r;
									}
									e.stateNode = t;
								}
							} else mu || ih(o, e.type, e.stateNode);
						} else e.stateNode = Qm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Ul(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || hu || t.parentNode.removeChild(t)) : a.count--, n === null ? mu || ih(o, e.type, e.stateNode) : Qm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				zu(t, e, n), Hu(e), a & 512 && (hu || r === null || Il(r, r.return)), r !== null && a & 4 && Ul(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = gu, gu = !1, zu(t, e, n), gu = o, Hu(e), a & 512 && (hu || r === null || Il(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						xn(t, ""), nn = !0;
					} catch (t) {
						Ef(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Ul(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (_u = !0);
				break;
			case 6:
				if (zu(t, e, n), Hu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, nn = !0;
					} catch (t) {
						Ef(e, e.return, t);
					}
				}
				break;
			case 3:
				if (nn = !1, nh = null, o = Bu, Bu = Nm(t.containerInfo), zu(t, e, n), Bu = o, Hu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					eg(t.containerInfo);
				} catch (t) {
					Ef(e, e.return, t);
				}
				_u && (_u = !1, Uu(e)), nn = !1;
				break;
			case 4:
				a = gu, gu = mu, r = rn(), o = Bu, Bu = Nm(e.stateNode.containerInfo), zu(t, e, n), Hu(e), Bu = o, nn && xu && (Su = !0), nn = r, gu = a;
				break;
			case 12:
				zu(t, e, n), Hu(e);
				break;
			case 31:
				zu(t, e, n), Hu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ru(e, t)));
				break;
			case 13:
				zu(t, e, n), Hu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (Dd = Xe()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ru(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = mu, l = hu, u = gu;
				mu = c || o, gu = u || o, hu = l || s, zu(t, e, n), hu = l, gu = u, mu = c, Hu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || mu || hu || (t = s || hu, n = mu, r = hu, mu = o || mu, hu = t, qu(e, 2), mu = n, hu = r), !o && gu || Du(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Ru(e, n))));
				break;
			case 19:
				zu(t, e, n), Hu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ru(e, t)));
				break;
			case 30:
				a & 512 && (hu || r === null || Il(r, r.return)), a = rn(), o = xu, s = (n & 335544064) === n, c = e.memoizedProps, xu = s && Ai(c.default, c.update) !== "none", zu(t, e, n), Hu(e), s && r !== null && nn && (e.flags |= 4), xu = o, nn = a;
				break;
			case 21: break;
			case 7: a & 512 && (hu || r === null || Il(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: zu(t, e, n), Hu(e);
		}
	}
	function Hu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Wl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (Vl(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (Bl(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						ql(e, Gl(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (xn(l, ""), n.flags &= -33), ql(e, Gl(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Kl(e, Gl(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Ef(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Uu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Uu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Oh = !0, t.reset(), Oh = !1), e = e.sibling;
		}
	}
	function Wu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Gu(t, e), t = t.sibling;
		else pu(t, !1);
	}
	function Gu(e, t) {
		var n = e.alternate;
		if (n === null) au(e, !1);
		else switch (e.tag) {
			case 3:
				if (Cu = bu = !1, $l(), Wu(t, e), !bu && !Su) {
					if (e = Ql, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Bp(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), Cu = !0;
				}
				Ql = null;
				break;
			case 5:
				Wu(t, e);
				break;
			case 4:
				r = bu, bu = !1, Wu(t, e), bu && (Su = !0), bu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Wu(t, e) : au(e, !1));
				break;
			case 30:
				r = bu, i = $l(), bu = !1, Wu(t, e), bu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = Oi(a, o), o = Oi(n.memoizedProps, o);
				var s = Ai(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, eu = 0, t = fu(e, n, t, o, s, a, !0), eu !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Gd(e, e.memoizedProps.onUpdate), Ql = i) : i !== null && (i.push.apply(i, Ql), Ql = i), bu = e.flags & 32 ? !0 : r;
				break;
			default: Wu(t, e);
		}
	}
	function Ku(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) Eu(e, t.alternate, t), t = t.sibling;
	}
	function qu(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Ml(4, n, n.return), qu(n, r);
					break;
				case 1:
					Il(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && Pl(n, n.return, i), qu(n, r);
					break;
				case 27: r & 2 && km(n.stateNode, n.type, n.memoizedProps);
				case 5:
					Il(n, n.return), n.tag !== 5 && n.tag !== 27 || zl(n), qu(n, r);
					break;
				case 6:
					zl(n);
					break;
				case 26:
					Il(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || hu || i.parentNode.removeChild(i), qu(n, r);
					break;
				case 22:
					n.memoizedState === null && qu(n, r);
					break;
				case 30:
					Il(n, n.return), qu(n, r);
					break;
				case 7: Il(n, n.return);
				default: qu(n, r);
			}
			e = e.sibling;
		}
	}
	function Ju(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Ju(i, a, n), jl(4, a);
					break;
				case 1:
					if (Ju(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Ef(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Mo(l[i], c);
						} catch (e) {
							Ef(r, r.return, e);
						}
					}
					s && o & 64 && Nl(a), Fl(a, a.return);
					break;
				case 27: n & 2 && Jl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Rl(a), Ju(i, a, n), s && r === null && o & 4 && Hl(a), Fl(a, a.return);
					break;
				case 6:
					Rl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || mu || ih(Nm(c.ownerDocument), a.type, c), Ju(i, a, n), s && r === null && o & 4 && Hl(a), Fl(a, a.return);
					break;
				case 12:
					Ju(i, a, n);
					break;
				case 31:
					Ju(i, a, n), s && o & 4 && Fu(i, a);
					break;
				case 13:
					Ju(i, a, n), s && o & 4 && Iu(i, a);
					break;
				case 22:
					a.memoizedState === null && Ju(i, a, n), Fl(a, a.return);
					break;
				case 30:
					Ju(i, a, n), Fl(a, a.return);
					break;
				case 7: Fl(a, a.return);
				default: Ju(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Yu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ha(n));
	}
	function Xu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ha(e));
	}
	function Zu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Qu(e, t, n, r), t = t.sibling;
		else i && du(t);
	}
	function Qu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && uu(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Zu(e, t, n, r), a & 2048 && jl(9, t);
				break;
			case 1:
				Zu(e, t, n, r);
				break;
			case 3:
				Zu(e, t, n, r), i && Cu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Ha(a)));
				break;
			case 12:
				if (a & 2048) {
					Zu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Ef(t, t.return, e);
					}
				} else Zu(e, t, n, r);
				break;
			case 31:
			case 13:
				Zu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && uu(t), o._visibility & 2 ? Zu(e, t, n, r) : (o._visibility |= 2, $u(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && uu(s), o._visibility & 2 ? Zu(e, t, n, r) : ed(e, t)), a & 2048 && Yu(s, t);
				break;
			case 24:
				Zu(e, t, n, r), a & 2048 && Xu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (ru(a.child, !0), ru(t.child, !0))), Zu(e, t, n, r);
				break;
			default: Zu(e, t, n, r);
		}
	}
	function $u(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					$u(a, o, s, c, i), jl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, $u(a, o, s, c, i)) : u._visibility & 2 ? $u(a, o, s, c, i) : ed(a, o), i && l & 2048 && Yu(o.alternate, o);
					break;
				case 24:
					$u(a, o, s, c, i), i && l & 2048 && Xu(o.alternate, o);
					break;
				default: $u(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function ed(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					ed(n, r), i & 2048 && Yu(r.alternate, r);
					break;
				case 24:
					ed(n, r), i & 2048 && Xu(r.alternate, r);
					break;
				default: ed(n, r);
			}
			t = t.sibling;
		}
	}
	var td = 8192;
	function nd(e, t, n) {
		if (e.subtreeFlags & td) for (e = e.child; e !== null;) rd(e, t, n), e = e.sibling;
	}
	function rd(e, t, n) {
		switch (e.tag) {
			case 26:
				nd(e, t, n), e.flags & td && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && lh(n, e)) : uh(n, Bu, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				nd(e, t, n), e.flags & td && (e = e.stateNode, (t & 335544128) === t && lh(n, e));
				break;
			case 3:
			case 4:
				var r = Bu;
				Bu = Nm(e.stateNode.containerInfo), nd(e, t, n), Bu = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = td, td = 16777216, nd(e, t, n), td = r) : nd(e, t, n));
				break;
			case 30:
				if ((e.flags & td) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Xl === null && (Xl = /* @__PURE__ */ new Map()), Xl.set(r, i);
				}
				nd(e, t, n);
				break;
			default: nd(e, t, n);
		}
	}
	function id(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function ad(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				yu = r, cd(r, e);
			}
			id(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) od(e), e = e.sibling;
	}
	function od(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				ad(e), e.flags & 2048 && Ml(9, e, e.return);
				break;
			case 3:
			case 12:
				ad(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, sd(e)) : ad(e);
				break;
			default: ad(e);
		}
	}
	function sd(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				yu = r, cd(r, e);
			}
			id(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Ml(8, t, t.return), sd(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, sd(t));
					break;
				default: sd(t);
			}
			e = e.sibling;
		}
	}
	function cd(e, t) {
		for (; yu !== null;) {
			var n = yu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Ml(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Ha(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, yu = r;
			else for (n = e; yu !== null;) {
				r = yu;
				var i = r.sibling, a = r.return;
				if (Au(r), r === n) {
					yu = null;
					break;
				}
				if (i !== null) {
					i.return = a, yu = i;
					break;
				}
				yu = a;
			}
		}
	}
	var ld = {
		getCacheForType: function(e) {
			var t = Ia(A), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Ia(A).controller.signal;
		}
	}, ud = typeof WeakMap == "function" ? WeakMap : Map, dd = 0, fd = null, F = null, I = 0, pd = 0, L = null, md = !1, hd = !1, gd = !1, _d = 0, vd = 0, yd = 0, bd = 0, xd = 0, Sd = 0, Cd = 0, wd = null, Td = null, Ed = !1, Dd = 0, Od = 0, kd = 1e400, Ad = null, R = null, jd = 0, Md = null, Nd = null, Pd = 0, Fd = 0, Id = null, Ld = null, Rd = null, zd = null, Bd = null, Vd = 0, Hd = null;
	function Ud() {
		return dd & 2 && I !== 0 ? I & -I : E.T === null ? kt() : qf();
	}
	function Wd() {
		if (Sd === 0) {
			if (!(I & 536870912) || k) {
				var e = pt;
				pt <<= 1, !(pt & 3932160) && (pt = 262144), Sd = e;
			} else Sd = 536870912;
		}
		return e = zo.current, e !== null && (e.flags |= 32), Sd;
	}
	function Gd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Jp(Oi(e.memoizedProps, n))), zd === null && (zd = []), zd.push(t.bind(null, r));
		}
	}
	function Kd(e, t, n) {
		(e === fd && (pd === 2 || pd === 9) || e.cancelPendingCommit !== null) && ($d(e, 0), Xd(e, I, Sd, !1)), St(e, n), dd & 2 && e === fd || (e === fd && (!(dd & 2) && (bd |= n), vd === 4 && Xd(e, I, Sd, !1)), zf(e));
	}
	function qd(e, t, n) {
		if (dd & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || _t(e, t), a = r ? cf(e, t) : of(e, t, !0), o = r;
		do {
			if (a === 0) {
				hd && !r && Xd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Yd(n)) a = of(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = wd;
							var l = c.current.memoizedState.isDehydrated;
							if (l && ($d(c, s).flags |= 256), s = of(c, s, !1), s !== 2 && s !== 6) {
								if (gd && !l) {
									c.errorRecoveryDisabledLanes |= o, bd |= o, a = 4;
									break e;
								}
								o = Td, Td = a, o !== null && (Td === null ? Td = o : Td.push.apply(Td, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					$d(e, 0), Xd(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Xd(r, t, Sd, !md);
							break e;
						case 2:
							Td = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = Dd + 300 - Xe(), 10 < a)) {
						if (Xd(r, t, Sd, !md), gt(r, 0, !0) !== 0) break e;
						Pd = t, r.timeoutHandle = Ap(Jd.bind(null, r, n, Td, Ad, Ed, t, Sd, bd, Cd, md, o, "Throttled", -0, 0), a);
						break e;
					}
					Jd(r, n, Td, Ad, Ed, t, Sd, bd, Cd, md, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		zf(e);
	}
	function Jd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: kn
		}, Xl = null, rd(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = mh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? Dd - Xe() : (a & 4194048) === a ? Od - Xe() : 0, m = fh(d, m), m !== null) ? (Pd = a, e.cancelPendingCommit = m(hf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Xd(e, a, o, !l)) : hf(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Yd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Qr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Xd(e, t, n, r) {
		t = vt(e, t), t &= ~xd, t &= ~bd, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - ct(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && wt(e, n, t);
	}
	function Zd() {
		return dd & 6 ? !0 : (Bf(0, !1), !1);
	}
	function Qd() {
		if (F !== null) {
			if (pd === 0) var e = F.return;
			else e = F, Oa = Da = null, ms(e), mo = null, ho = 0, e = F;
			for (; e !== null;) Al(e.alternate, e), e = e.return;
			F = null;
		}
	}
	function $d(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, jp(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Pd = 0, Qd(), fd = e, F = n = Gi(e.current, null), I = t, pd = 0, L = null, md = !1, hd = _t(e, t), gd = !1, Cd = Sd = xd = bd = yd = vd = 0, Td = wd = null, Ed = !1, _d = vt(e, t), Fi(), n;
	}
	function ef(e, t) {
		N = null, E.H = wc, t === ro || t === ao ? (t = fo(), pd = 3) : t === io ? (t = fo(), pd = 4) : pd = t === Hc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, L = t, F === null && (vd = 1, Ic(e, $i(t, e.current)));
	}
	function tf() {
		var e = zo.current;
		return e === null ? !0 : (I & 4194048) === I ? Bo === null : (I & 62914560) === I || I & 536870912 ? e === Bo : !1;
	}
	function nf() {
		var e = E.H;
		return E.H = wc, e === null ? wc : e;
	}
	function rf() {
		var e = E.A;
		return E.A = ld, e;
	}
	function af() {
		vd = 4, md || (I & 4194048) !== I && zo.current !== null || (hd = !0), !(yd & 0x7ffffff) && !(bd & 0x7ffffff) || fd === null || Xd(fd, I, Sd, !1);
	}
	function of(e, t, n) {
		var r = dd;
		dd |= 2;
		var i = nf(), a = rf();
		(fd !== e || I !== t) && (Ad = null, $d(e, t)), t = !1;
		var o = vd;
		e: do
			try {
				if (pd !== 0 && F !== null) {
					var s = F, c = L;
					switch (pd) {
						case 8:
							Qd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							zo.current === null && (t = !0);
							var l = pd;
							if (pd = 0, L = null, ff(e, s, c, l), n && hd) {
								o = 0;
								break e;
							}
							break;
						default: l = pd, pd = 0, L = null, ff(e, s, c, l);
					}
				}
				sf(), o = vd;
				break;
			} catch (t) {
				ef(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Oa = Da = null, dd = r, E.H = i, E.A = a, F === null && (fd = null, I = 0, Fi()), o;
	}
	function sf() {
		for (; F !== null;) uf(F);
	}
	function cf(e, t) {
		var n = dd;
		dd |= 2;
		var r = nf(), a = rf();
		fd !== e || I !== t ? (Ad = null, kd = Xe() + 500, $d(e, t)) : hd = _t(e, t);
		e: do
			try {
				if (pd !== 0 && F !== null) {
					t = F;
					var o = L;
					t: switch (pd) {
						case 1:
							pd = 0, L = null, ff(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (so(o)) {
								pd = 0, L = null, df(t);
								break;
							}
							t = function() {
								pd !== 2 && pd !== 9 || fd !== e || (pd = 7), zf(e);
							}, o.then(t, t);
							break e;
						case 3:
							pd = 7;
							break e;
						case 4:
							pd = 5;
							break e;
						case 7:
							so(o) ? (pd = 0, L = null, df(t)) : (pd = 0, L = null, ff(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (F.tag) {
								case 26: s = F.memoizedState;
								case 5:
								case 27:
									var c = F;
									if (s ? sh(s) : c.stateNode.complete) {
										pd = 0, L = null;
										var l = c.sibling;
										if (l !== null) F = l;
										else {
											var u = c.return;
											u === null ? F = null : (F = u, pf(u));
										}
										break t;
									}
							}
							pd = 0, L = null, ff(e, t, o, 5);
							break;
						case 6:
							pd = 0, L = null, ff(e, t, o, 6);
							break;
						case 8:
							Qd(), vd = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				lf();
				break;
			} catch (t) {
				ef(e, t);
			}
		while (1);
		return Oa = Da = null, E.H = r, E.A = a, dd = n, F === null ? (fd = null, I = 0, Fi(), vd) : 0;
	}
	function lf() {
		for (; F !== null && !Je();) uf(F);
	}
	function uf(e) {
		var t = Sl(e.alternate, e, _d);
		e.memoizedProps = e.pendingProps, t === null ? pf(e) : F = t;
	}
	function df(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = nl(n, t, t.pendingProps, t.type, void 0, I);
				break;
			case 11:
				t = nl(n, t, t.pendingProps, t.type.render, t.ref, I);
				break;
			case 5:
				ms(t);
				var r = t;
				r === ma && (k ? (xa(r), r.tag === 5 && r.stateNode != null && (ha = r.stateNode)) : (xa(r), k = !0));
			default: Al(n, t), t = F = Ki(t, _d), t = Sl(n, t, _d);
		}
		e.memoizedProps = e.pendingProps, t === null ? pf(e) : F = t;
	}
	function ff(e, t, n, r) {
		Oa = Da = null, ms(t), mo = null, ho = 0;
		var i = t.return;
		try {
			if (Vc(e, i, t, n, I)) {
				vd = 1, Ic(e, $i(n, e.current)), F = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw F = i, t;
			vd = 1, Ic(e, $i(n, e.current)), F = null;
			return;
		}
		t.flags & 32768 ? (k || r === 1 ? e = !0 : hd || I & 536870912 ? e = !1 : (md = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = zo.current, r !== null && r.tag === 13 && (r.flags |= 16384))), mf(t, e)) : pf(t);
	}
	function pf(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				mf(t, md);
				return;
			}
			e = t.return;
			var n = Ol(t.alternate, t, _d);
			if (n !== null) {
				F = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				F = t;
				return;
			}
			F = t = e;
		} while (t !== null);
		vd === 0 && (vd = 5);
	}
	function mf(e, t) {
		do {
			var n = kl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, F = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				F = e;
				return;
			}
			F = e = n;
		} while (e !== null);
		vd = 6, F = null;
	}
	function hf(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			Cf();
		while (jd !== 0);
		if (dd & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === fd && (F = fd = null, I = 0), Nd = t, Md = e, Pd = n, Id = a, Ld = r, gf(e, t, n, s, c, l, f);
		}
	}
	function gf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (Fd = s, s |= Pi, Ct(e, n, s, r, i, a), zd = null, (n & 335544064) === n ? (Bd = Ga(e), r = 10262) : (Bd = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Mf(et, function() {
			return wf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Yl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = E.T, E.T = null, i = Te.p, Te.p = 2, a = dd, dd |= 4;
			try {
				wu(e, t, n);
			} finally {
				dd = a, Te.p = i, E.T = r;
			}
		}
		jd = 1, Yl ? Rd = Kp(o, e.containerInfo, Bd, yf, bf, vf, xf, wf, _f, null, null) : (yf(), bf(), xf());
	}
	function _f(e) {
		jd !== 0 && (0, Md.onRecoverableError)(e, { componentStack: null });
	}
	function vf() {
		jd === 3 && (jd = 0, Gu(Nd, Md), jd = 4);
	}
	function yf() {
		if (jd === 1) {
			jd = 0;
			var e = Md, t = Nd, n = Pd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = E.T, E.T = null;
				var i = Te.p;
				Te.p = 2;
				var a = dd;
				dd |= 4;
				try {
					xu = Su = !1, Vu(t, e, n), n = Sp;
					var o = ii(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && ri(s.ownerDocument.documentElement, s)) {
						if (c !== null && ai(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = ni(s, h), v = ni(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					Oh = !!xp, Sp = xp = null;
				} finally {
					dd = a, Te.p = i, E.T = r;
				}
			}
			e.current = t, jd = 2;
		}
	}
	function bf() {
		if (jd === 2) {
			jd = 0;
			var e = Md, t = Nd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = E.T, E.T = null;
				var r = Te.p;
				Te.p = 2;
				var i = dd;
				dd |= 4;
				try {
					Eu(e, t.alternate, t);
				} finally {
					dd = i, Te.p = r, E.T = n;
				}
			}
			jd = 3;
		}
	}
	function xf() {
		if (jd === 4 || jd === 3) {
			jd = 0;
			var e = Rd;
			Rd = null, Ye();
			var t = Md, n = Nd, r = Pd, i = Ld, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? jd = 5 : (jd = 0, Nd = Md = null, Sf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (R = null), Ot(r), n = n.stateNode, ot && typeof ot.onCommitFiberRoot == "function") try {
				ot.onCommitFiberRoot(at, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = E.T, a = Te.p, Te.p = 2, E.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					E.T = n, Te.p = a;
				}
			}
			if (i = zd, o = Bd, Bd = null, i !== null && (zd = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			Pd & 3 && Cf(), zf(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Hd ? Vd++ : (Vd = 0, Hd = t) : (Vd = 0, Hd = null), Bf(0, !1);
		}
	}
	function Sf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ha(t)));
	}
	function Cf() {
		return Rd !== null && (Rd.skipTransition(), Rd = null), yf(), bf(), xf(), wf();
	}
	function wf() {
		if (jd !== 5) return !1;
		var e = Md, t = Fd;
		Fd = 0;
		var n = Ot(Pd), r = E.T, a = Te.p;
		try {
			Te.p = 32 > n ? 32 : n, E.T = null, n = Id, Id = null;
			var o = Md, s = Pd;
			if (jd = 0, Nd = Md = null, Pd = 0, dd & 6) throw Error(i(331));
			var c = dd;
			if (dd |= 4, od(o.current), Qu(o, o.current, s, n), dd = c, Bf(0, !1), ot && typeof ot.onPostCommitFiberRoot == "function") try {
				ot.onPostCommitFiberRoot(at, o);
			} catch {}
			return !0;
		} finally {
			Te.p = a, E.T = r, Sf(e, t);
		}
	}
	function Tf(e, t, n) {
		t = $i(n, t), t = Rc(e.stateNode, t, 2), e = Eo(e, t, 2), e !== null && (St(e, 2), zf(e));
	}
	function Ef(e, t, n) {
		if (e.tag === 3) Tf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Tf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (R === null || !R.has(r))) {
					e = $i(n, e), n = zc(2), r = Eo(t, n, 2), r !== null && (Bc(n, r, t, e), St(r, 2), zf(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Df(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new ud();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (gd = !0, i.add(n), e = Of.bind(null, e, t, n), t.then(e, e));
	}
	function Of(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, fd === e && (I & n) === n && (vd === 4 || vd === 3 && (I & 62914560) === I && 300 > Xe() - Dd ? dd & 2 ? xd |= n : $d(e, 0) : xd |= n, Cd === I && (Cd = 0)), zf(e);
	}
	function kf(e, t) {
		t === 0 && (t = bt()), e = Ri(e, t), e !== null && (St(e, t), zf(e));
	}
	function Af(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), kf(e, n);
	}
	function jf(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), kf(e, n);
	}
	function Mf(e, t) {
		return Ke(e, t);
	}
	var Nf = null, Pf = null, Ff = !1, If = !1, Lf = !1, Rf = 0;
	function zf(e) {
		e !== Pf && e.next === null && (Pf === null ? Nf = Pf = e : Pf = Pf.next = e), If = !0, Ff || (Ff = !0, Kf());
	}
	function Bf(e, t) {
		if (!Lf && If) {
			Lf = !0;
			do
				for (var n = !1, r = Nf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - ct(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Gf(r, a));
						} else a = I, a = gt(r, r === fd ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || _t(r, a) || (n = !0, Gf(r, a));
					}
					r = r.next;
				}
			while (n);
			Lf = !1;
		}
	}
	function Vf() {
		Hf();
	}
	function Hf() {
		If = Ff = !1;
		var e = 0;
		Rf !== 0 && kp() && (e = Rf);
		for (var t = Xe(), n = null, r = Nf; r !== null;) {
			var i = r.next, a = Uf(r, t);
			a === 0 ? (r.next = null, n === null ? Nf = i : n.next = i, i === null && (Pf = n)) : (n = r, (e !== 0 || a & 3) && (If = !0)), r = i;
		}
		jd !== 0 && jd !== 5 || Bf(e, !1), Rf !== 0 && (Rf = 0);
	}
	function Uf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - ct(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = yt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = fd, n = I, n = gt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (pd === 2 || pd === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && qe(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || _t(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && qe(r), Ot(n)) {
				case 2:
				case 8:
					n = $e;
					break;
				case 32:
					n = et;
					break;
				case 268435456:
					n = nt;
					break;
				default: n = et;
			}
			return r = Wf.bind(null, e), n = Ke(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && qe(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Wf(e, t) {
		if (jd !== 0 && jd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Cf() && e.callbackNode !== n) return null;
		var r = I;
		return r = gt(e, e === fd ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (qd(e, r, t), Uf(e, Xe()), e.callbackNode != null && e.callbackNode === n ? Wf.bind(null, e) : null);
	}
	function Gf(e, t) {
		if (Cf()) return null;
		qd(e, t, !0);
	}
	function Kf() {
		Pp(function() {
			dd & 6 ? Ke(Qe, Vf) : Hf();
		});
	}
	function qf() {
		if (Rf === 0) {
			var e = Ja;
			e === 0 && (e = ft, ft <<= 1, !(ft & 261888) && (ft = 256)), Rf = e;
		}
		return Rf;
	}
	function Jf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : On(e);
	}
	function Yf(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Jf((i[Nt] || null).action), o = r.submitter;
			o && (t = (t = o[Nt] || null) ? Jf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Xn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Rf !== 0) {
								var e = new FormData(i, o);
								uc(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), uc(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var Xf = 0; Xf < Ti.length; Xf++) {
		var Zf = Ti[Xf];
		Ei(Zf.toLowerCase(), "on" + (Zf[0].toUpperCase() + Zf.slice(1)));
	}
	Ei(_i, "onAnimationEnd"), Ei(vi, "onAnimationIteration"), Ei(yi, "onAnimationStart"), Ei("dblclick", "onDoubleClick"), Ei("focusin", "onFocus"), Ei("focusout", "onBlur"), Ei(bi, "onTransitionRun"), Ei(xi, "onTransitionStart"), Ei(Si, "onTransitionCancel"), Ei(Ci, "onTransitionEnd"), Zt("onMouseEnter", ["mouseout", "mouseover"]), Zt("onMouseLeave", ["mouseout", "mouseover"]), Zt("onPointerEnter", ["pointerout", "pointerover"]), Zt("onPointerLeave", ["pointerout", "pointerover"]), Xt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Xt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Xt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Xt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Xt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Xt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Qf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), $f = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Qf));
	function ep(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ji(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ji(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function z(e, t) {
		var n = t[Ft];
		n === void 0 && (n = t[Ft] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (ip(t, e, 2, !1), n.add(r));
	}
	function tp(e, t, n) {
		var r = 0;
		t && (r |= 4), ip(n, e, r, t);
	}
	var np = "_reactListening" + Math.random().toString(36).slice(2);
	function rp(e) {
		if (!e[np]) {
			e[np] = !0, Jt.forEach(function(t) {
				t !== "selectionchange" && ($f.has(t) || tp(t, !1, e), tp(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[np] || (t[np] = !0, tp("selectionchange", !1, t));
		}
	}
	function ip(e, t, n, r) {
		switch (Fh(t)) {
			case 2:
				var i = kh;
				break;
			case 8:
				i = Ah;
				break;
			default: i = jh;
		}
		n = i.bind(null, t, n, e), i = void 0, !zn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function ap(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = Ht(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		In(function() {
			var r = a, i = jn(n), s = [];
			e: {
				var c = wi.get(e);
				if (c !== void 0) {
					var l = Xn, u = e;
					switch (e) {
						case "keypress": if (Gn(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = mr;
							break;
						case "focusin":
							u = "focus", l = ar;
							break;
						case "focusout":
							u = "blur", l = ar;
							break;
						case "beforeblur":
						case "afterblur":
							l = ar;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = rr;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = ir;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = _r;
							break;
						case _i:
						case vi:
						case yi:
							l = or;
							break;
						case Ci:
							l = vr;
							break;
						case "scroll":
						case "scrollend":
							l = Qn;
							break;
						case "wheel":
							l = yr;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = sr;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = hr;
							break;
						case "submit":
							l = gr;
							break;
						case "toggle":
						case "beforetoggle": l = br;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Ln(m, p), g != null && d.push(op(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== An && (u = n.relatedTarget || n.fromElement) && (Ht(u) || u[Pt])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Ht(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = rr, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = hr, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : Wt(c), h = l == null ? u : Wt(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Ht(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? S(c, l, cp) : null, c !== null && lp(s, u, c, d, !1), l !== null && f !== null && lp(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? Wt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = Br;
					else if (Pr(c)) {
						if (Vr) _ = Xr;
						else {
							_ = Jr;
							var v = qr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && Tn(r.elementType) && (_ = Br) : _ = Yr;
					if (_ &&= _(e, r)) {
						Fr(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? Wt(r) : window, e) {
					case "focusin":
						(Pr(v) || v.contentEditable === "true") && (si = v, ci = r, li = null);
						break;
					case "focusout":
						li = ci = si = null;
						break;
					case "mousedown":
						ui = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ui = !1, di(s, n, i);
						break;
					case "selectionchange": if (oi) break;
					case "keydown":
					case "keyup": di(s, n, i);
				}
				var y;
				if (Sr) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else Ar ? Or(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (Tr && n.locale !== "ko" && (Ar || b !== "onCompositionStart" ? b === "onCompositionEnd" && Ar && (y = Wn()) : (Vn = i, Hn = "value" in Vn ? Vn.value : Vn.textContent, Ar = !0)), v = sp(r, b), 0 < v.length && (b = new cr(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = kr(n), y !== null && (b.data = y)))), (y = wr ? jr(e, n) : Mr(e, n)) && (b = sp(r, "onBeforeInput"), 0 < b.length && (v = new cr("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Yf(s, e, r, n, i);
			}
			ep(s, t);
		});
	}
	function op(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function sp(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = Ln(e, n), i != null && r.unshift(op(e, i, a)), i = Ln(e, t), i != null && r.push(op(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function cp(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function lp(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Ln(n, a), l != null && o.unshift(op(n, l, c))) : i || (l = Ln(n, a), l != null && o.push(op(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var up = /\r\n?/g, dp = /\u0000|\uFFFD/g;
	function fp(e) {
		return (typeof e == "string" ? e : "" + e).replace(up, "\n").replace(dp, "");
	}
	function pp(e, t) {
		return t = fp(t), fp(e) === t;
	}
	function mp(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || xn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && xn(e, "" + r);
				else return;
				break;
			case "className":
				on(e, "class", r);
				break;
			case "tabIndex":
				on(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				on(e, n, r);
				break;
			case "style":
				wn(e, r, o);
				return;
			case "data": if (t !== "object") {
				on(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = On(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && mp(e, t, "name", a.name, a, null), mp(e, t, "formEncType", a.formEncType, a, null), mp(e, t, "formMethod", a.formMethod, a, null), mp(e, t, "formTarget", a.formTarget, a, null)) : (mp(e, t, "encType", a.encType, a, null), mp(e, t, "method", a.method, a, null), mp(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = On(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = kn);
				return;
			case "onScroll":
				r != null && z("scroll", e);
				return;
			case "onScrollEnd":
				r != null && z("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = On(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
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
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				z("beforetoggle", e), z("toggle", e), an(e, "popover", r);
				break;
			case "xlinkActuate":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				sn(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				sn(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				sn(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				sn(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				an(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = En.get(n) || n, an(e, n, r);
			else return;
		}
		nn = !0;
	}
	function hp(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				wn(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") xn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") xn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && z("scroll", e);
				return;
			case "onScrollEnd":
				r != null && z("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = kn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!Yt.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[Nt] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					nn = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : an(e, n, r);
				}
				return;
		}
		nn = !0;
	}
	function gp(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				z("error", e), z("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: mp(e, t, o, s, n, null);
					}
				}
				a && mp(e, t, "srcSet", n.srcSet, n, null), r && mp(e, t, "src", n.src, n, null);
				return;
			case "input":
				z("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: mp(e, t, r, d, n, null);
					}
				}
				gn(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in z("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: mp(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && vn(e, !!r, n, !0) : vn(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in z("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: mp(e, t, s, c, n, null);
				}
				bn(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: mp(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				z("beforetoggle", e), z("toggle", e), z("cancel", e), z("close", e);
				break;
			case "iframe":
			case "object":
				z("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Qf.length; r++) z(Qf[r], e);
				break;
			case "image":
				z("error", e), z("load", e);
				break;
			case "details":
				z("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": z("error", e), z("load", e);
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
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: mp(e, t, u, r, n, null);
				}
				return;
			default: if (Tn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && hp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && mp(e, t, c, r, n, null));
	}
	var _p = {};
	function vp(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || mp(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (nn = !0), o = m;
							break;
						case "name":
							m !== f && (nn = !0), a = m;
							break;
						case "checked":
							m !== f && (nn = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (nn = !0), d = m;
							break;
						case "value":
							m !== f && (nn = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (nn = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && mp(e, t, p, m, r, f);
					}
				}
				hn(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || mp(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (nn = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (nn = !0), c = o;
						break;
					case "multiple": o !== l && (nn = !0), s = o;
					default: o !== l && mp(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? vn(e, !!n, n ? [] : "", !1) : vn(e, !!n, t, !0)) : vn(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: mp(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (nn = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (nn = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && mp(e, t, s, a, r, o);
				}
				yn(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: mp(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						p !== m && (nn = !0), e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: mp(e, t, l, p, r, m);
				}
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
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && mp(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: mp(e, t, u, p, r, m);
				}
				return;
			default: if (Tn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && hp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || hp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && mp(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || mp(e, t, f, p, r, m);
	}
	function yp(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function bp() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && yp(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && yp(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var xp = null, Sp = null;
	function Cp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function wp(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Tp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Ep(e, t, n, r) {
		return n = Cp(n).createElement(e), n[Mt] = r, n[Nt] = t, gp(n, e, t), Kt(n), n;
	}
	function Dp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var Op = null;
	function kp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== Op && (Op = e, !0) : (Op = null, !1);
	}
	var Ap = typeof setTimeout == "function" ? setTimeout : void 0, jp = typeof clearTimeout == "function" ? clearTimeout : void 0, Mp = typeof Promise == "function" ? Promise : void 0, Np = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ap, Pp = typeof queueMicrotask == "function" ? queueMicrotask : Mp === void 0 ? Ap : function(e) {
		return Mp.resolve(null).then(e).catch(Fp);
	};
	function Fp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Ip(e) {
		return e === "head";
	}
	function Lp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), eg(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") Am(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, Am(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[zt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && Am(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		eg(t);
	}
	function Rp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function zp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Bp(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Vp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Hp(e) {
		return Vp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function Up(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Vp(t, n, e);
	}
	function Wp(e) {
		return e.documentElement.clientHeight;
	}
	function Gp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Kp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Wp(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += ch(f), u > dh) {
									s.length = o;
									break;
								}
								f = new Promise(Gp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function qp(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	qp.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : C({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, qp.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, qp.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Jp(e) {
		return {
			name: e,
			group: new qp("group", e),
			imagePair: new qp("image-pair", e),
			old: new qp("old", e),
			new: new qp("new", e)
		};
	}
	function Yp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Yp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (em(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Qp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), p(this._fragmentFiber.child, !1, Xp, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Xp(e, t, n, r) {
		return b(e).addEventListener(t, n, r), !1;
	}
	Yp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = em(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Qp(i.optionsOrUseCapture), p(this._fragmentFiber.child, !1, Zp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Zp(e, t, n, r) {
		return b(e).removeEventListener(t, n, r), !1;
	}
	function Qp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function $p(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function em(e, t, n, r) {
		if (e.length === 0) return -1;
		r = $p(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && $p(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Yp.prototype.dispatchEvent = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return !0;
		t = b(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Qp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Qp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Yp.prototype.focus = function(e) {
		p(this._fragmentFiber.child, !0, tm, e, void 0, void 0);
	};
	function tm(e, t) {
		return e.tag !== 6 && (e = b(e), Em(e, t));
	}
	Yp.prototype.focusLast = function(e) {
		var t = [];
		p(this._fragmentFiber.child, !0, nm, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !tm(t[n], e); n--);
	};
	function nm(e, t) {
		return t.push(e), !1;
	}
	Yp.prototype.blur = function() {
		var e = h(this._fragmentFiber);
		e !== null && (e = b(e), e = Cp(e).activeElement, e !== null && p(this._fragmentFiber.child, !1, rm, e, void 0, void 0));
	};
	function rm(e, t) {
		return e.tag !== 6 && (e = b(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Yp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), p(this._fragmentFiber.child, !1, im, e, void 0, void 0);
	};
	function im(e, t) {
		return e.tag === 6 || (e = b(e), t.observe(e)), !1;
	}
	Yp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), p(this._fragmentFiber.child, !1, am, e, void 0, void 0);
			for (var n = t = 0; n < om.length; n++) {
				var r = om[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : om[t++] = r;
			}
			om.length = t;
		}
	};
	function am(e, t) {
		return e.tag === 6 || (e = b(e), t.unobserve(e)), !1;
	}
	var om = [], sm = !1;
	function cm(e, t, n) {
		om.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), sm || (sm = !0, Dm(function() {
			sm = !1;
			var e = om;
			om = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Yp.prototype.getClientRects = function() {
		var e = [];
		return p(this._fragmentFiber.child, !1, lm, e, void 0, void 0), e;
	};
	function lm(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = b(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Yp.prototype.getRootNode = function(e) {
		var t = h(this._fragmentFiber);
		return t === null ? this : b(t).getRootNode(e);
	}, Yp.prototype.compareDocumentPosition = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		p(this._fragmentFiber.child, !1, nm, n, void 0, void 0);
		var r = b(t);
		if (n.length === 0) {
			if (n = r, g(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = v(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = b(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = b(n[0]), i = b(n[n.length - 1]);
		var a = g(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || um(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function um(e, t, n, r, i) {
		var a = Ht(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = h(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = S(n, a, x), t === null ? t = !1 : (p(t, !0, ne, a, n), a = ee, ee = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = S(r, a, x), t === null ? t = !1 : (p(t, !0, re, a, r), a = ee, te = ee = null, t = a !== null)), t) : !1;
	}
	function dm(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Yp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		p(this._fragmentFiber.child, !1, nm, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = v(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || h(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = b(r), dm(e, n);
				return;
			}
			if (r = b(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = b(a), dm(a, n)) : b(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function fm(e, t) {
		return e = b(e), pm(e, t), !1;
	}
	function pm(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function mm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Qp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < om.length; i++) {
				var a = om[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (om[r++] = a);
			}
			om.length = r, n.observe(e);
		}), pm(e, t));
	}
	function hm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Qp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? cm(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function gm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					gm(n), Vt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function _m(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[zt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = Cm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function vm(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Cm(e.nextSibling), e === null)) return null;
		return e;
	}
	function ym(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Cm(e.nextSibling), e === null)) return null;
		return e;
	}
	function bm(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function xm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function Sm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function Cm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var wm = null;
	function B(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return Cm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function Tm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function Em(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function Dm(e) {
		Np(function() {
			Np(function(t) {
				return e(t);
			});
		});
	}
	function Om(e, t, n) {
		switch (t = Cp(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function km(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && mp(e, t, r, null, _p, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === kn && (e.onclick = null), Vt(e);
	}
	function Am(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Vt(e);
	}
	var jm = /* @__PURE__ */ new Map(), Mm = /* @__PURE__ */ new Set();
	function Nm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var Pm = Te.d;
	Te.d = {
		f: Fm,
		r: Im,
		D: zm,
		C: Bm,
		L: Vm,
		m: Hm,
		X: Wm,
		S: Um,
		M: Gm
	};
	function Fm() {
		var e = Pm.f(), t = Zd();
		return e || t;
	}
	function Im(e) {
		var t = Ut(e);
		t !== null && t.tag === 5 && t.type === "form" ? fc(t) : Pm.r(e);
	}
	var Lm = typeof document > "u" ? null : document;
	function Rm(e, t, n) {
		var r = Lm;
		if (r && typeof t == "string" && t) {
			var i = mn(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), Mm.has(i) || (Mm.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), gp(t, "link", e), Kt(t), r.head.appendChild(t)));
		}
	}
	function zm(e) {
		Pm.D(e), Rm("dns-prefetch", e, null);
	}
	function Bm(e, t) {
		Pm.C(e, t), Rm("preconnect", e, t);
	}
	function Vm(e, t, n) {
		Pm.L(e, t, n);
		var r = Lm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + mn(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + mn(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + mn(n.imageSizes) + "\"]")) : i += "[href=\"" + mn(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Km(e);
					break;
				case "script": a = Xm(e);
			}
			if (!(jm.has(a) || (e = C({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), jm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(qm(a)) || t === "script" && r.querySelector(Zm(a))))) {
				var o = r.createElement("link");
				gp(o, "link", e), t === "style" && (o[Bt] = !0, o.onload = o.onerror = function() {
					qt(o);
				}), Kt(o), r.head.appendChild(o);
			}
		}
	}
	function Hm(e, t) {
		Pm.m(e, t);
		var n = Lm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + mn(r) + "\"][href=\"" + mn(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Xm(e);
			}
			if (!jm.has(a) && (e = C({
				rel: "modulepreload",
				href: e
			}, t), jm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Zm(a))) return;
				}
				r = n.createElement("link"), gp(r, "link", e), Kt(r), n.head.appendChild(r);
			}
		}
	}
	function Um(e, t, n) {
		Pm.S(e, t, n);
		var r = Lm;
		if (r && e) {
			var i = Gt(r).hoistableStyles, a = Km(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(qm(a))) s.loading = 5;
				else {
					e = C({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = jm.get(a)) && eh(e, n);
					var c = o = r.createElement("link");
					Kt(c), gp(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, $m(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Wm(e, t) {
		Pm.X(e, t);
		var n = Lm;
		if (n && e) {
			var r = Gt(n).hoistableScripts, i = Xm(e), a = r.get(i);
			a || (a = n.querySelector(Zm(i)), a || (e = C({
				src: e,
				async: !0
			}, t), (t = jm.get(i)) && th(e, t), a = n.createElement("script"), Kt(a), gp(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Gm(e, t) {
		Pm.M(e, t);
		var n = Lm;
		if (n && e) {
			var r = Gt(n).hoistableScripts, i = Xm(e), a = r.get(i);
			a || (a = n.querySelector(Zm(i)), a || (e = C({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = jm.get(i)) && th(e, t), a = n.createElement("script"), Kt(a), gp(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function V(e, t, n, r) {
		var a = (a = Ne.current) ? Nm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Km(n.href), t = Gt(a).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Km(n.href);
					var o = Gt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(qm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = jm.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, jm.set(e, o)), Ym(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Xm(n), t = Gt(a).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Km(e) {
		return "href=\"" + mn(e) + "\"";
	}
	function qm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Jm(e) {
		return C({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Ym(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[Bt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[Bt] = !0, t.onload = t.onerror = qt.bind(null, t), gp(t, "link", n), Kt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Xm(e) {
		return "[src=\"" + mn(e) + "\"]";
	}
	function Zm(e) {
		return "script[async]" + e;
	}
	function Qm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + mn(n.href) + "\"]");
				if (r) return t.instance = r, Kt(r), r;
				var a = C({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Kt(r), gp(r, "style", a), $m(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Km(n.href);
				var o = e.querySelector(qm(a));
				if (o) return t.state.loading |= 4, t.instance = o, Kt(o), o;
				r = Jm(n), (a = jm.get(a)) && eh(r, a), o = (e.ownerDocument || e).createElement("link"), Kt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), gp(o, "link", r), t.state.loading |= 4, $m(o, n.precedence, e), t.instance = o;
			case "script": return o = Xm(n.src), (a = e.querySelector(Zm(o))) ? (t.instance = a, Kt(a), a) : (r = n, (a = jm.get(o)) && (r = C({}, n), th(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Kt(a), gp(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, $m(r, n.precedence, e));
		return t.instance;
	}
	function $m(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function eh(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function th(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var nh = null;
	function rh(e, t, n) {
		if (nh === null) {
			var r = /* @__PURE__ */ new Map(), i = nh = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = nh, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[zt] || a[Mt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function ih(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function ah(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function oh(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function sh(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function ch(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function lh(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += ch(t), e.suspenseyImages.push(t)), e = hh.bind(e), t.decode().then(e, e));
	}
	function uh(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Km(r.href), a = t.querySelector(qm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = mh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Kt(a);
					return;
				}
				a = t.ownerDocument || t, r = Jm(r), (i = jm.get(i)) && eh(r, i), a = a.createElement("link"), Kt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), gp(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = mh.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var dh = 0;
	function fh(e, t) {
		return e.stylesheets && e.count === 0 && _h(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && _h(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && dh === 0 && (dh = 62500 * bp());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && _h(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > dh ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function ph(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) _h(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function mh() {
		this.count--, ph(this);
	}
	function hh() {
		this.imgCount--, ph(this);
	}
	var gh = null;
	function _h(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, gh = /* @__PURE__ */ new Map(), t.forEach(vh, e), gh = null, mh.call(e));
	}
	function vh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = gh.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), gh.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = mh.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var yh = {
		$$typeof: ue,
		Provider: null,
		Consumer: null,
		_currentValue: Ee,
		_currentValue2: Ee,
		_threadCount: 0
	};
	function bh(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = xt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = xt(0), this.hiddenUpdates = xt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function xh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new bh(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Ui(3, null, null, t), e.current = a, a.stateNode = e, t = j(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Co(a), e;
	}
	function Sh(e) {
		return e ? (e = Vi, e) : Vi;
	}
	function Ch(e, t, n, r, i, a) {
		i = Sh(i), r.context === null ? r.context = i : r.pendingContext = i, r = To(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Eo(e, r, t), n !== null && (Kd(n, e, t), Do(n, e, t));
	}
	function wh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function Th(e, t) {
		wh(e, t), (e = e.alternate) && wh(e, t);
	}
	function Eh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Ri(e, 67108864);
			t !== null && Kd(t, e, 67108864), Th(e, 67108864);
		}
	}
	function Dh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Ud();
			t = Dt(t);
			var n = Ri(e, t);
			n !== null && Kd(n, e, t), Th(e, t);
		}
	}
	var Oh = !0;
	function kh(e, t, n, r) {
		var i = E.T;
		E.T = null;
		var a = Te.p;
		try {
			Te.p = 2, jh(e, t, n, r);
		} finally {
			Te.p = a, E.T = i;
		}
	}
	function Ah(e, t, n, r) {
		var i = E.T;
		E.T = null;
		var a = Te.p;
		try {
			Te.p = 8, jh(e, t, n, r);
		} finally {
			Te.p = a, E.T = i;
		}
	}
	function jh(e, t, n, r) {
		if (Oh) {
			var i = Mh(r);
			if (i === null) ap(e, t, r, Nh, n), Wh(e, r);
			else if (Kh(i, e, t, n, r)) r.stopPropagation();
			else if (Wh(e, r), t & 4 && -1 < Uh.indexOf(e)) {
				for (; i !== null;) {
					var a = Ut(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = ht(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - ct(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									zf(a), !(dd & 6) && (kd = Xe() + 500, Bf(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Ri(a, 2), s !== null && Kd(s, a, 2), Zd(), Th(a, 2);
					}
					if (a = Mh(r), a === null && ap(e, t, r, Nh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else ap(e, t, r, null, n);
		}
	}
	function Mh(e) {
		return e = jn(e), Ph(e);
	}
	var Nh = null;
	function Ph(e) {
		if (Nh = null, e = Ht(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return Nh = e, null;
	}
	function Fh(e) {
		switch (e) {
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
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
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
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Ze()) {
				case Qe: return 2;
				case $e: return 8;
				case et:
				case tt: return 32;
				case nt: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var Ih = !1, Lh = null, Rh = null, zh = null, Bh = /* @__PURE__ */ new Map(), Vh = /* @__PURE__ */ new Map(), Hh = [], Uh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Wh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Lh = null;
				break;
			case "dragenter":
			case "dragleave":
				Rh = null;
				break;
			case "mouseover":
			case "mouseout":
				zh = null;
				break;
			case "pointerover":
			case "pointerout":
				Bh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": Vh.delete(t.pointerId);
		}
	}
	function Gh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Ut(t), t !== null && Eh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Kh(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Lh = Gh(Lh, e, t, n, r, i), !0;
			case "dragenter": return Rh = Gh(Rh, e, t, n, r, i), !0;
			case "mouseover": return zh = Gh(zh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Bh.set(a, Gh(Bh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, Vh.set(a, Gh(Vh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function qh(e) {
		var t = Ht(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, At(e.priority, function() {
							Dh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, At(e.priority, function() {
							Dh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Jh(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = Mh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				An = r, n.target.dispatchEvent(r), An = null;
			} else return t = Ut(n), t !== null && Eh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Yh(e, t, n) {
		Jh(e) && n.delete(t);
	}
	function Xh() {
		Ih = !1, Lh !== null && Jh(Lh) && (Lh = null), Rh !== null && Jh(Rh) && (Rh = null), zh !== null && Jh(zh) && (zh = null), Bh.forEach(Yh), Vh.forEach(Yh);
	}
	function Zh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, Ih || (Ih = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Xh)));
	}
	var Qh = null;
	function $h(e) {
		Qh !== e && (Qh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Qh === e && (Qh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Ph(r || n) === null) continue;
					break;
				}
				var a = Ut(n);
				a !== null && (e.splice(t, 3), t -= 3, uc(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function eg(e) {
		function t(t) {
			return Zh(t, e);
		}
		Lh !== null && Zh(Lh, e), Rh !== null && Zh(Rh, e), zh !== null && Zh(zh, e), Bh.forEach(t), Vh.forEach(t);
		for (var n = 0; n < Hh.length; n++) {
			var r = Hh[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Hh.length && (n = Hh[0], n.blockedOn === null);) qh(n), n.blockedOn === null && Hh.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Nt] || null;
			if (typeof a == "function") o || $h(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Nt] || null) s = o.formAction;
					else if (Ph(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), $h(n);
			}
		}
	}
	function tg() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function ng(e) {
		this._internalRoot = e;
	}
	rg.prototype.render = ng.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		Ch(t.current, Ud(), e, t, null, null);
	}, rg.prototype.unmount = ng.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			Ch(e.current, 2, null, e, null, null), Zd(), t[Pt] = null;
		}
	};
	function rg(e) {
		this._internalRoot = e;
	}
	rg.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = kt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Hh.length && t !== 0 && t < Hh[n].priority; n++);
			Hh.splice(n, 0, e), n === 0 && qh(e);
		}
	};
	var ig = n.version;
	if (ig !== "19.3.1") throw Error(i(527, ig, "19.3.1"));
	Te.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : f(e), e = e === null ? null : e.stateNode, e;
	};
	var ag = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: E,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var og = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!og.isDisabled && og.supportsFiber) try {
			at = og.inject(ag), ot = og;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Nc, s = Pc, c = Fc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = xh(e, 1, !1, null, null, n, r, null, o, s, c, tg), e[Pt] = t.current, rp(e), new ng(t);
	}, e.hydrateRoot = function(e, t, n) {
		if (!a(e)) throw Error(i(299));
		var r = !1, o = "", s = Nc, c = Pc, l = Fc, u = null;
		return n != null && (!0 === n.unstable_strictMode && (r = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (c = n.onCaughtError), n.onRecoverableError !== void 0 && (l = n.onRecoverableError), n.formState !== void 0 && (u = n.formState)), t = xh(e, 1, !0, t, n ?? null, r, o, u, s, c, l, tg), t.context = Sh(null), n = t.current, r = Ud(), r = Dt(r), o = To(r), o.callback = null, Eo(n, o, r), n = r, t.current.lanes = n, St(t, n), zf(t), e[Pt] = t.current, rp(e), new rg(t);
	}, e.version = "19.3.1";
})), y = /* @__PURE__ */ o(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e, t) {
			for (e = e.memoizedState; e !== null && 0 < t;) e = e.next, t--;
			return e;
		}
		function n(e, t, r, i) {
			if (r >= t.length) return i;
			var a = t[r], o = Gm(e) ? e.slice() : B({}, e);
			return o[a] = n(e[a], t, r + 1, i), o;
		}
		function r(e, t, n) {
			if (t.length !== n.length) console.warn("copyWithRename() expects paths of the same length");
			else {
				for (var r = 0; r < n.length - 1; r++) if (t[r] !== n[r]) {
					console.warn("copyWithRename() expects paths to be the same except for the deepest key");
					return;
				}
				return i(e, t, n, 0);
			}
		}
		function i(e, t, n, r) {
			var a = t[r], o = Gm(e) ? e.slice() : B({}, e);
			return r + 1 === t.length ? (o[n[r]] = o[a], Gm(o) ? o.splice(a, 1) : delete o[a]) : o[a] = i(e[a], t, n, r + 1), o;
		}
		function a(e, t, n) {
			var r = t[n], i = Gm(e) ? e.slice() : B({}, e);
			return n + 1 === t.length ? (Gm(i) ? i.splice(r, 1) : delete i[r], i) : (i[r] = a(e[r], t, n + 1), i);
		}
		function o() {
			return !1;
		}
		function s() {
			return null;
		}
		function c() {
			console.error("Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://react.dev/link/rules-of-hooks");
		}
		function l() {
			console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
		}
		function u() {}
		function f() {}
		function p(e) {
			var t = [];
			return e.forEach(function(e) {
				t.push(e);
			}), t.sort().join(", ");
		}
		function h(e, t, n, r) {
			return new zr(e, t, n, r);
		}
		function g(e, t) {
			e.context === Lv && (Jp(e.current, 2, t, e, null, null), lu());
		}
		function v(e, t) {
			if (Rv !== null) {
				var n = t.staleFamilies;
				t = t.updatedFamilies, Bu(), Rr(e.current, t, n), lu();
			}
		}
		function y(e) {
			Rv = e;
		}
		function b(e) {
			return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
		}
		function ee(e) {
			for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
			for (; t.return;) t = t.return;
			return t.tag === 3 ? e : null;
		}
		function te(e) {
			if (e.tag === 13) {
				var t = e.memoizedState;
				if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
			}
			return null;
		}
		function ne(e) {
			if (e.tag === 31) {
				var t = e.memoizedState;
				if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
			}
			return null;
		}
		function re(e) {
			if (ee(e) !== e) throw Error("Unable to find node on an unmounted component.");
		}
		function x(e) {
			var t = e.alternate;
			if (!t) {
				if (t = ee(e), t === null) throw Error("Unable to find node on an unmounted component.");
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var i = n.return;
				if (i === null) break;
				var a = i.alternate;
				if (a === null) {
					if (r = i.return, r !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (i.child === a.child) {
					for (a = i.child; a;) {
						if (a === n) return re(i), e;
						if (a === r) return re(i), t;
						a = a.sibling;
					}
					throw Error("Unable to find node on an unmounted component.");
				}
				if (n.return !== r.return) n = i, r = a;
				else {
					for (var o = !1, s = i.child; s;) {
						if (s === n) {
							o = !0, n = i, r = a;
							break;
						}
						if (s === r) {
							o = !0, r = i, n = a;
							break;
						}
						s = s.sibling;
					}
					if (!o) {
						for (s = a.child; s;) {
							if (s === n) {
								o = !0, n = a, r = i;
								break;
							}
							if (s === r) {
								o = !0, r = a, n = i;
								break;
							}
							s = s.sibling;
						}
						if (!o) throw Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.");
					}
				}
				if (n.alternate !== r) throw Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.");
			}
			if (n.tag !== 3) throw Error("Unable to find node on an unmounted component.");
			return n.stateNode.current === n ? e : t;
		}
		function S(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e;
			for (e = e.child; e !== null;) {
				if (t = S(e), t !== null) return t;
				e = e.sibling;
			}
			return null;
		}
		function C(e, t, n, r, i) {
			w(e.child, !1, t, n, r, i);
		}
		function w(e, t, n, r, i, a) {
			for (; e !== null;) {
				if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && w(e.child, t, n, r, i, a)) return !0;
				e = e.sibling;
			}
			return !1;
		}
		function ie(e) {
			for (e = e.return; e !== null;) {
				if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
				e = e.return;
			}
			return null;
		}
		function ae(e) {
			var t = !1;
			for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
			return t;
		}
		function oe(e) {
			var t = [null, null], n = ie(e);
			return n === null || se(t, e, n.child, { foundSelf: !1 }), t;
		}
		function se(e, t, n, r) {
			for (; n !== null;) {
				if (n === t) r.foundSelf = !0;
				else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
					if (r.foundSelf) return e[1] = n, !0;
					e[0] = n;
				} else if ((n.tag !== 22 || n.memoizedState === null) && se(e, t, n.child, r)) return !0;
				n = n.sibling;
			}
			return !1;
		}
		function ce(e) {
			switch (e.tag) {
				case 5:
				case 27:
				case 6: return e.stateNode;
				case 3: return e.stateNode.containerInfo;
				default: throw Error("Expected to find a host node. This is a bug in React.");
			}
		}
		function le(e, t, n) {
			return e === n || e === t && (Cm = e, !0);
		}
		function ue(e, t, n) {
			return e === n ? (wm = e, !1) : e === t && (wm !== null && (Cm = e), !0);
		}
		function de(e) {
			if (e === null) return null;
			do
				e = e === null ? null : e.return;
			while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
			return e || null;
		}
		function fe(e, t, n) {
			for (var r = 0, i = e; i; i = n(i)) r++;
			i = 0;
			for (var a = t; a; a = n(a)) i++;
			for (; 0 < r - i;) e = n(e), r--;
			for (; 0 < i - r;) t = n(t), i--;
			for (; r--;) {
				if (e === t || t !== null && e === t.alternate) return e;
				e = n(e), t = n(t);
			}
			return null;
		}
		function pe(e) {
			return typeof e != "object" || !e ? null : (e = Um && e[Um] || e["@@iterator"], typeof e == "function" ? e : null);
		}
		function me(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === Wm ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case Om: return "Fragment";
				case Am: return "Profiler";
				case km: return "StrictMode";
				case Pm: return "Suspense";
				case Fm: return "SuspenseList";
				case Rm: return "Activity";
				case Vm: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case Dm: return "Portal";
				case Mm: return e.displayName || "Context";
				case jm: return (e._context.displayName || "Context") + ".Consumer";
				case Nm:
					var t = e.render;
					return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case Im: return t = e.displayName || null, t === null ? me(e.type) || "Memo" : t;
				case Lm:
					t = e._payload, e = e._init;
					try {
						return me(e(t));
					} catch {}
			}
			return null;
		}
		function he(e) {
			return typeof e.tag == "number" ? T(e) : typeof e.name == "string" ? e.name : null;
		}
		function T(e) {
			var t = e.type;
			switch (e.tag) {
				case 31: return "Activity";
				case 24: return "Cache";
				case 9: return (t._context.displayName || "Context") + ".Consumer";
				case 10: return t.displayName || "Context";
				case 18: return "DehydratedFragment";
				case 11: return e = t.render, e = e.displayName || e.name || "", t.displayName || (e === "" ? "ForwardRef" : "ForwardRef(" + e + ")");
				case 7: return "Fragment";
				case 26:
				case 27:
				case 5: return t;
				case 4: return "Portal";
				case 3: return "Root";
				case 6: return "Text";
				case 16: return me(t);
				case 8: return t === km ? "StrictMode" : "Mode";
				case 22:
					if (e.return !== null) return T(e.return);
					break;
				case 12: return "Profiler";
				case 21: return "Scope";
				case 13: return "Suspense";
				case 19: return "SuspenseList";
				case 25: return "TracingMarker";
				case 30: return "ViewTransition";
				case 1:
				case 0:
				case 14:
				case 15:
					if (typeof t == "function") return t.displayName || t.name || null;
					if (typeof t == "string") return t;
					break;
				case 29:
					if (t = e._debugInfo, t != null) {
						for (var n = t.length - 1; 0 <= n; n--) if (typeof t[n].name == "string") return t[n].name;
					}
					if (e.return !== null) return T(e.return);
			}
			return null;
		}
		function ge(e) {
			return { current: e };
		}
		function _e(e, t) {
			0 > Xm ? console.error("Unexpected pop.") : (t !== Ym[Xm] && console.error("Unexpected Fiber popped."), e.current = Jm[Xm], Jm[Xm] = null, Ym[Xm] = null, Xm--);
		}
		function ve(e, t, n) {
			Xm++, Jm[Xm] = e.current, Ym[Xm] = n, e.current = t;
		}
		function ye(e) {
			return e === null && console.error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue."), e;
		}
		function be(e, t) {
			ve($m, t, e), ve(Qm, e, e), ve(Zm, null, e);
			var n = t.nodeType;
			switch (n) {
				case 9:
				case 11:
					n = n === 9 ? "#document" : "#fragment", t = (t = t.documentElement) && (t = t.namespaceURI) ? qd(t) : _T;
					break;
				default: if (n = t.tagName, t = t.namespaceURI) t = qd(t), t = Jd(t, n);
				else switch (n) {
					case "svg":
						t = vT;
						break;
					case "math":
						t = yT;
						break;
					default: t = _T;
				}
			}
			n = n.toLowerCase(), n = an(null, n), n = {
				context: t,
				ancestorInfo: n
			}, _e(Zm, e), ve(Zm, n, e);
		}
		function xe(e) {
			_e(Zm, e), _e(Qm, e), _e($m, e);
		}
		function Se() {
			return ye(Zm.current);
		}
		function Ce(e) {
			var t = e.memoizedState;
			t !== null && ($T._currentValue = t.memoizedState, ve(eh, e, e)), t = ye(Zm.current);
			var n = e.type, r = Jd(t.context, n);
			n = an(t.ancestorInfo, n), r = {
				context: r,
				ancestorInfo: n
			}, t !== r && (ve(Qm, e, e), ve(Zm, r, e));
		}
		function we(e) {
			Qm.current === e && (_e(Zm, e), _e(Qm, e)), eh.current === e && (_e(eh, e), $T._currentValue = QT);
		}
		function E() {}
		function Te() {
			if (th === 0) {
				nh = console.log, rh = console.info, ih = console.warn, ah = console.error, oh = console.group, sh = console.groupCollapsed, ch = console.groupEnd;
				var e = {
					configurable: !0,
					enumerable: !0,
					value: E,
					writable: !0
				};
				Object.defineProperties(console, {
					info: e,
					log: e,
					warn: e,
					error: e,
					group: e,
					groupCollapsed: e,
					groupEnd: e
				});
			}
			th++;
		}
		function Ee() {
			if (th--, th === 0) {
				var e = {
					configurable: !0,
					enumerable: !0,
					writable: !0
				};
				Object.defineProperties(console, {
					log: B({}, e, { value: nh }),
					info: B({}, e, { value: rh }),
					warn: B({}, e, { value: ih }),
					error: B({}, e, { value: ah }),
					group: B({}, e, { value: oh }),
					groupCollapsed: B({}, e, { value: sh }),
					groupEnd: B({}, e, { value: ch })
				});
			}
			0 > th && console.error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
		}
		function De(e) {
			var t = Error.prepareStackTrace;
			if (Error.prepareStackTrace = void 0, e = e.stack, Error.prepareStackTrace = t, e.startsWith("Error: react-stack-top-frame\n") && (e = e.slice(29)), t = e.indexOf("\n"), t !== -1 && (e = e.slice(t + 1)), t = e.indexOf("react_stack_bottom_frame"), t !== -1 && (t = e.lastIndexOf("\n", t)), t !== -1) e = e.slice(0, t);
			else return "";
			return e;
		}
		function Oe(e) {
			if (lh === void 0) try {
				throw Error();
			} catch (e) {
				var t = e.stack.trim().match(/\n( *(at )?)/);
				lh = t && t[1] || "", uh = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
			}
			return "\n" + lh + e + uh;
		}
		function ke(e, t) {
			if (!e || dh) return "";
			var n = fh.get(e);
			if (n !== void 0) return n;
			dh = !0, n = Error.prepareStackTrace, Error.prepareStackTrace = void 0;
			var r = null;
			r = V.H, V.H = null, Te();
			try {
				var i = { DetermineComponentFrameRoot: function() {
					try {
						if (t) {
							var n = function() {
								throw Error();
							};
							if (Object.defineProperty(n.prototype, "props", { set: function() {
								throw Error();
							} }), typeof Reflect == "object" && Reflect.construct) {
								try {
									Reflect.construct(n, []);
								} catch (e) {
									var r = e;
								}
								Reflect.construct(e, [], n);
							} else {
								try {
									n.call();
								} catch (e) {
									r = e;
								}
								n = !1;
								try {
									var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
									Object.defineProperty(e.prototype, "props", {
										configurable: !0,
										set: function() {
											throw Error();
										}
									}), n = !0, new e();
								} finally {
									n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
								}
							}
						} else {
							try {
								throw Error();
							} catch (e) {
								r = e;
							}
							(n = e()) && typeof n.catch == "function" && n.catch(function() {});
						}
					} catch (e) {
						if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
					}
					return [null, null];
				} };
				i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
				var a = Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot, "name");
				a && a.configurable && Object.defineProperty(i.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
				var o = i.DetermineComponentFrameRoot(), s = o[0], c = o[1];
				if (s && c) {
					var l = s.split("\n"), u = c.split("\n");
					for (o = a = 0; a < l.length && !l[a].includes("DetermineComponentFrameRoot");) a++;
					for (; o < u.length && !u[o].includes("DetermineComponentFrameRoot");) o++;
					if (a === l.length || o === u.length) for (a = l.length - 1, o = u.length - 1; 1 <= a && 0 <= o && l[a] !== u[o];) o--;
					for (; 1 <= a && 0 <= o; a--, o--) if (l[a] !== u[o]) {
						if (a !== 1 || o !== 1) do
							if (a--, o--, 0 > o || l[a] !== u[o]) {
								var d = "\n" + l[a].replace(" at new ", " at ");
								return e.displayName && d.includes("<anonymous>") && (d = d.replace("<anonymous>", e.displayName)), typeof e == "function" && fh.set(e, d), d;
							}
						while (1 <= a && 0 <= o);
						break;
					}
				}
			} finally {
				dh = !1, V.H = r, Ee(), Error.prepareStackTrace = n;
			}
			return l = (l = e ? e.displayName || e.name : "") ? Oe(l) : "", typeof e == "function" && fh.set(e, l), l;
		}
		function Ae(e, t) {
			switch (e.tag) {
				case 26:
				case 27:
				case 5: return Oe(e.type);
				case 16: return Oe("Lazy");
				case 13: return e.child !== t && t !== null ? Oe("Suspense Fallback") : Oe("Suspense");
				case 19: return Oe("SuspenseList");
				case 0:
				case 15: return ke(e.type, !1);
				case 11: return ke(e.type.render, !1);
				case 1: return ke(e.type, !0);
				case 31: return Oe("Activity");
				case 30: return Oe("ViewTransition");
				default: return "";
			}
		}
		function je(e) {
			try {
				var t = "", n = null;
				do {
					t += Ae(e, n);
					var r = e._debugInfo;
					if (r) for (var i = r.length - 1; 0 <= i; i--) {
						var a = r[i];
						if (typeof a.name == "string") {
							var o = t;
							e: {
								var s = a.name, c = a.env, l = a.debugLocation;
								if (l != null) {
									var u = De(l), d = u.lastIndexOf("\n"), f = d === -1 ? u : u.slice(d + 1);
									if (f.indexOf(s) !== -1) {
										var p = "\n" + f;
										break e;
									}
								}
								p = Oe(s + (c ? " [" + c + "]" : ""));
							}
							t = o + p;
						}
					}
					n = e, e = e.return;
				} while (e);
				return t;
			} catch (e) {
				return "\nError generating stack: " + e.message + "\n" + e.stack;
			}
		}
		function D(e) {
			return (e = e ? e.displayName || e.name : "") ? Oe(e) : "";
		}
		function Me() {
			if (ph === null) return null;
			var e = ph._debugOwner;
			return e == null ? null : he(e);
		}
		function Ne() {
			if (ph === null) return "";
			var e = ph;
			try {
				var t = "";
				switch (e.tag === 6 && (e = e.return), e.tag) {
					case 26:
					case 27:
					case 5:
						t += Oe(e.type);
						break;
					case 13:
						t += Oe("Suspense");
						break;
					case 19:
						t += Oe("SuspenseList");
						break;
					case 31:
						t += Oe("Activity");
						break;
					case 30:
						t += Oe("ViewTransition");
						break;
					case 0:
					case 15:
					case 1:
						e._debugOwner || t !== "" || (t += D(e.type));
						break;
					case 11: e._debugOwner || t !== "" || (t += D(e.type.render));
				}
				for (; e;) if (typeof e.tag == "number") {
					var n = e;
					e = n._debugOwner;
					var r = n._debugStack;
					if (e && r) {
						var i = De(r);
						i !== "" && (t += "\n" + i);
					}
				} else if (e.debugStack != null) {
					var a = e.debugStack;
					(e = e.owner) && a && (t += "\n" + De(a));
				} else break;
				var o = t;
			} catch (e) {
				o = "\nError generating stack: " + e.message + "\n" + e.stack;
			}
			return o;
		}
		function O(e, t, n, r, i, a, o) {
			var s = ph;
			Pe(e);
			try {
				return e !== null && e._debugTask ? e._debugTask.run(t.bind(null, n, r, i, a, o)) : t(n, r, i, a, o);
			} finally {
				Pe(s);
			}
			throw Error("runWithFiberInDEV should never be called in production. This is a bug in React.");
		}
		function Pe(e) {
			V.getCurrentStack = e === null ? null : Ne, mh = !1, ph = e;
		}
		function Fe(e) {
			return typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
		}
		function Ie(e) {
			try {
				return Le(e), !1;
			} catch {
				return !0;
			}
		}
		function Le(e) {
			return "" + e;
		}
		function Re(e, t) {
			if (Ie(e)) return console.error("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before using it here.", t, Fe(e)), Le(e);
		}
		function ze(e, t) {
			if (Ie(e)) return console.error("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before using it here.", t, Fe(e)), Le(e);
		}
		function Be(e) {
			if (Ie(e)) return console.error("Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before using it here.", Fe(e)), Le(e);
		}
		function Ve(e) {
			if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") return !1;
			var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
			if (t.isDisabled) return !0;
			if (!t.supportsFiber) return console.error("The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://react.dev/link/react-devtools"), !0;
			try {
				kh = t.inject(e), Ah = t;
			} catch (e) {
				console.error("React instrumentation encountered an error: %o.", e);
			}
			return !!t.checkDCE;
		}
		function He(e) {
			if (typeof Dh == "function" && Oh(e), Ah && typeof Ah.setStrictMode == "function") try {
				Ah.setStrictMode(kh, e);
			} catch (e) {
				jh || (jh = !0, console.error("React instrumentation encountered an error: %o", e));
			}
		}
		function Ue(e) {
			return e >>>= 0, e === 0 ? 32 : 31 - (Ph(e) / Fh | 0) | 0;
		}
		function We(e) {
			var t = e & 42;
			if (t !== 0) return t;
			switch (e & -e) {
				case 1: return 1;
				case 2: return 2;
				case 4: return 4;
				case 8: return 8;
				case 16: return 16;
				case 32: return 32;
				case 64: return 64;
				case 128: return 128;
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072: return e & -e;
				case 262144:
				case 524288:
				case 1048576:
				case 2097152: return e & 3932160;
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432: return e & 62914560;
				case 67108864: return 67108864;
				case 0x8000000: return 0x8000000;
				case 268435456: return 268435456;
				case 536870912: return 536870912;
				case 0x40000000: return 0;
				default: return console.error("Should have found matching lanes. This is a bug in React."), e;
			}
		}
		function Ge(e, t, n) {
			var r = e.pendingLanes;
			if (r === 0) return 0;
			var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
			e = e.warmLanes;
			var s = r & 0x7ffffff;
			return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = We(n))) : i = We(o) : i = We(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = We(n))) : i = We(o)) : i = We(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
		}
		function Ke(e, t) {
			return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
		}
		function qe(e, t) {
			t & 8 && (t |= t & 32);
			var n = e.entangledLanes;
			if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
				var r = 31 - Nh(n), i = 1 << r;
				t |= e[r], n &= ~i;
			}
			return t;
		}
		function Je(e, t) {
			switch (e) {
				case 1:
				case 2:
				case 4:
				case 8:
				case 64: return t + 250;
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
				case 2097152: return t + 5e3;
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432:
				case 67108864:
				case 0x8000000:
				case 268435456:
				case 536870912:
				case 0x40000000: return -1;
				default: return console.error("Should have found matching lanes. This is a bug in React."), -1;
			}
		}
		function Ye() {
			var e = Rh;
			return Rh <<= 1, !(Rh & 62914560) && (Rh = 4194304), e;
		}
		function Xe(e) {
			for (var t = [], n = 0; 31 > n; n++) t.push(e);
			return t;
		}
		function Ze(e, t) {
			e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
		}
		function Qe(e, t, n, r, i, a) {
			var o = e.pendingLanes;
			e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
			var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
			for (n = o & ~n; 0 < n;) {
				var u = 31 - Nh(n), d = 1 << u;
				s[u] = 0, c[u] = -1;
				var f = l[u];
				if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
					var p = f[u];
					p !== null && (p.lane &= -536870913);
				}
				n &= ~d;
			}
			r !== 0 && $e(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
		}
		function $e(e, t, n) {
			e.pendingLanes |= t, e.suspendedLanes &= ~t;
			var r = 31 - Nh(t);
			e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
		}
		function et(e, t) {
			var n = e.entangledLanes |= t;
			for (e = e.entanglements; n;) {
				var r = 31 - Nh(n), i = 1 << r;
				i & t | e[r] & t && (e[r] |= t), n &= ~i;
			}
		}
		function tt(e, t) {
			var n = t & -t;
			return n = n & 42 ? 1 : nt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
		}
		function nt(e) {
			switch (e) {
				case 2:
					e = 1;
					break;
				case 8:
					e = 4;
					break;
				case 32:
					e = 16;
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
					e = 128;
					break;
				case 268435456:
					e = 0x8000000;
					break;
				default: e = 0;
			}
			return e;
		}
		function rt(e, t, n) {
			if (Mh) for (e = e.pendingUpdatersLaneMap; 0 < n;) {
				var r = 31 - Nh(n), i = 1 << r;
				e[r].add(t), n &= ~i;
			}
		}
		function it(e, t) {
			if (Mh) for (var n = e.pendingUpdatersLaneMap, r = e.memoizedUpdaters; 0 < t;) {
				var i = 31 - Nh(t);
				e = 1 << i, i = n[i], 0 < i.size && (i.forEach(function(e) {
					var t = e.alternate;
					t !== null && r.has(t) || r.add(e);
				}), i.clear()), t &= ~e;
			}
		}
		function at(e) {
			return e &= -e, zh !== 0 && zh < e ? Bh !== 0 && Bh < e ? e & 0x7ffffff ? Vh : Hh : Bh : zh;
		}
		function ot() {
			var e = Km.p;
			return e === 0 ? (e = window.event, e === void 0 ? Vh : am(e.type)) : e;
		}
		function st(e, t) {
			var n = Km.p;
			try {
				return Km.p = e, t();
			} finally {
				Km.p = n;
			}
		}
		function ct(e) {
			delete e[Wh], delete e[Gh], delete e[Jh], delete e[Yh];
		}
		function lt(e) {
			var t;
			if (t = e[Wh]) return t;
			for (var n = e.parentNode; n;) {
				if (t = n[Kh] || n[Wh]) {
					if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = sp(e); e !== null;) {
						if (n = e[Wh]) return n;
						e = sp(e);
					}
					return t;
				}
				e = n, n = e.parentNode;
			}
			return null;
		}
		function ut(e) {
			if (e = e[Wh] || e[Kh]) {
				var t = e.tag;
				if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
			}
			return null;
		}
		function dt(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
			throw Error("getNodeFromInstance: Invalid argument.");
		}
		function ft(e) {
			var t = e[Xh];
			return t ||= e[Xh] = {
				hoistableStyles: /* @__PURE__ */ new Map(),
				hoistableScripts: /* @__PURE__ */ new Map()
			}, t;
		}
		function pt(e) {
			e[Zh] = !0;
		}
		function mt(e) {
			e[Qh] = void 0;
		}
		function ht(e, t) {
			gt(e, t), gt(e + "Capture", t);
		}
		function gt(e, t) {
			eg[e] && console.error("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.", e), eg[e] = t;
			var n = e.toLowerCase();
			for (tg[n] = e, e === "onDoubleClick" && (tg.ondblclick = e), e = 0; e < t.length; e++) $h.add(t[e]);
		}
		function _t(e, t) {
			ng[t.type] || t.onChange || t.onInput || t.readOnly || t.disabled || t.value == null || console.error(e === "select" ? "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set `onChange`." : "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."), t.onChange || t.readOnly || t.disabled || t.checked == null || console.error("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.");
		}
		function vt(e) {
			return hh.call(ag, e) ? !0 : hh.call(ig, e) ? !1 : rg.test(e) ? ag[e] = !0 : (ig[e] = !0, console.error("Invalid attribute name: `%s`", e), !1);
		}
		function yt() {
			var e = og;
			return og = !1, e;
		}
		function bt(e, t, n) {
			if (vt(t)) {
				if (!e.hasAttribute(t)) {
					switch (typeof n) {
						case "symbol":
						case "object":
						case "function": return n;
						case "boolean": if (!1 === n) return n;
					}
					return n === void 0 ? void 0 : null;
				}
				return e = t.toLowerCase() === "nonce" ? e.nonce : e.getAttribute(t), e === "" && !0 === n || (Re(n, t), e === "" + n ? n : e);
			}
		}
		function xt(e, t, n) {
			if (vt(t)) {
				if (n === null) e.removeAttribute(t);
				else {
					switch (typeof n) {
						case "undefined":
						case "function":
						case "symbol":
							e.removeAttribute(t);
							return;
						case "boolean":
							var r = t.toLowerCase().slice(0, 5);
							if (r !== "data-" && r !== "aria-") {
								e.removeAttribute(t);
								return;
							}
					}
					Re(n, t), e.setAttribute(t, n);
				}
			}
		}
		function St(e, t, n) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
					case "boolean":
						e.removeAttribute(t);
						return;
				}
				Re(n, t), e.setAttribute(t, n);
			}
		}
		function Ct(e, t, n, r) {
			if (r === null) e.removeAttribute(n);
			else {
				switch (typeof r) {
					case "undefined":
					case "function":
					case "symbol":
					case "boolean":
						e.removeAttribute(n);
						return;
				}
				Re(r, n), e.setAttributeNS(t, n, r);
			}
		}
		function wt(e) {
			switch (typeof e) {
				case "bigint":
				case "boolean":
				case "number":
				case "string":
				case "undefined": return e;
				case "object": return Be(e), e;
				default: return "";
			}
		}
		function Tt(e) {
			var t = e.type;
			return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
		}
		function Et(e, t, n) {
			var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
			if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
				var i = r.get, a = r.set;
				return Object.defineProperty(e, t, {
					configurable: !0,
					get: function() {
						return i.call(this);
					},
					set: function(e) {
						Be(e), n = "" + e, a.call(this, e);
					}
				}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
					getValue: function() {
						return n;
					},
					setValue: function(e) {
						Be(e), n = "" + e;
					},
					stopTracking: function() {
						e._valueTracker = null, delete e[t];
					}
				};
			}
		}
		function Dt(e) {
			if (!e._valueTracker) {
				var t = Tt(e) ? "checked" : "value";
				e._valueTracker = Et(e, t, "" + e[t]);
			}
		}
		function Ot(e) {
			if (!e) return !1;
			var t = e._valueTracker;
			if (!t) return !0;
			var n = t.getValue(), r = "";
			return e && (r = Tt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
		}
		function kt(e) {
			return e.replace(sg, function(e) {
				return "\\" + e.charCodeAt(0).toString(16) + " ";
			});
		}
		function At(e, t) {
			t.checked === void 0 || t.defaultChecked === void 0 || lg || (console.error("%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", Me() || "A component", t.type), lg = !0), t.value === void 0 || t.defaultValue === void 0 || cg || (console.error("%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", Me() || "A component", t.type), cg = !0);
		}
		function jt(e, t, n, r, i, a, o, s) {
			e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? (Re(o, "type"), e.type = o) : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + wt(t)) : e.value !== "" + wt(t) && (e.value = "" + wt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Nt(e, wt(n)) : o === "number" && e.value == t ? Nt(e, wt(e.value)) : Nt(e, wt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? (Re(s, "name"), e.name = "" + wt(s)) : e.removeAttribute("name");
		}
		function Mt(e, t, n, r, i, a, o, s) {
			if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (Re(a, "type"), e.type = a), t != null || n != null) {
				if (!(a !== "submit" && a !== "reset" || t != null)) {
					Dt(e);
					return;
				}
				n = n == null ? "" : "" + wt(n), t = t == null ? n : "" + wt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
			}
			r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (Re(o, "name"), e.name = o), Dt(e);
		}
		function Nt(e, t) {
			e.defaultValue !== "" + t && (e.defaultValue = "" + t);
		}
		function Pt(e, t) {
			t.value ?? (typeof t.children == "object" && t.children !== null ? xm.Children.forEach(t.children, function(e) {
				e == null || typeof e == "string" || typeof e == "number" || typeof e == "bigint" || dg || (dg = !0, console.error("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>."));
			}) : t.dangerouslySetInnerHTML == null || fg || (fg = !0, console.error("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected."))), t.selected == null || ug || (console.error("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."), ug = !0);
		}
		function Ft() {
			var e = Me();
			return e ? "\n\nCheck the render method of `" + e + "`." : "";
		}
		function It(e, t, n, r) {
			if (e = e.options, t) {
				t = {};
				for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
				for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
			} else {
				for (n = "" + wt(n), t = null, i = 0; i < e.length; i++) {
					if (e[i].value === n) {
						e[i].selected = !0, r && (e[i].defaultSelected = !0);
						return;
					}
					t !== null || e[i].disabled || (t = e[i]);
				}
				t !== null && (t.selected = !0);
			}
		}
		function Lt(e, t) {
			for (e = 0; e < mg.length; e++) {
				var n = mg[e];
				if (t[n] != null) {
					var r = Gm(t[n]);
					t.multiple && !r ? console.error("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s", n, Ft()) : !t.multiple && r && console.error("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s", n, Ft());
				}
			}
			t.value === void 0 || t.defaultValue === void 0 || pg || (console.error("Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://react.dev/link/controlled-components"), pg = !0);
		}
		function Rt(e, t) {
			t.value === void 0 || t.defaultValue === void 0 || hg || (console.error("%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://react.dev/link/controlled-components", Me() || "A component"), hg = !0), t.children != null && t.value == null && console.error("Use the `defaultValue` or `value` props instead of setting children on <textarea>.");
		}
		function zt(e, t, n) {
			t != null && (t = "" + wt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + wt(n);
		}
		function Bt(e, t, n, r) {
			if (t == null) {
				if (r != null) {
					if (n != null) throw Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
					if (Gm(r)) {
						if (1 < r.length) throw Error("<textarea> can only have at most one child.");
						r = r[0];
					}
					n = r;
				}
				n ??= "", t = n;
			}
			n = wt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Dt(e);
		}
		function Vt(e, t) {
			return e.serverProps === void 0 && e.serverTail.length === 0 && e.children.length === 1 && 3 < e.distanceFromLeaf && e.distanceFromLeaf > 15 - t ? Vt(e.children[0], t) : e;
		}
		function Ht(e) {
			return "  " + "  ".repeat(e);
		}
		function Ut(e) {
			return "+ " + "  ".repeat(e);
		}
		function Wt(e) {
			return "- " + "  ".repeat(e);
		}
		function Gt(e) {
			switch (e.tag) {
				case 26:
				case 27:
				case 5: return e.type;
				case 16: return "Lazy";
				case 31: return "Activity";
				case 13: return "Suspense";
				case 19: return "SuspenseList";
				case 0:
				case 15: return e = e.type, e.displayName || e.name || null;
				case 11: return e = e.type.render, e.displayName || e.name || null;
				case 1: return e = e.type, e.displayName || e.name || null;
				default: return null;
			}
		}
		function Kt(e, t) {
			return gg.test(e) ? (e = JSON.stringify(e), e.length > t - 2 ? 8 > t ? "{\"...\"}" : "{" + e.slice(0, t - 7) + "...\"}" : "{" + e + "}") : e.length > t ? 5 > t ? "{\"...\"}" : e.slice(0, t - 3) + "..." : e;
		}
		function qt(e, t, n) {
			var r = 120 - 2 * n;
			if (t === null) return Ut(n) + Kt(e, r) + "\n";
			if (typeof t == "string") {
				for (var i = 0; i < t.length && i < e.length && t.charCodeAt(i) === e.charCodeAt(i); i++);
				return i > r - 8 && 10 < i && (e = "..." + e.slice(i - 8), t = "..." + t.slice(i - 8)), Ut(n) + Kt(e, r) + "\n" + Wt(n) + Kt(t, r) + "\n";
			}
			return Ht(n) + Kt(e, r) + "\n";
		}
		function Jt(e) {
			return Object.prototype.toString.call(e).replace(/^\[object (.*)\]$/, function(e, t) {
				return t;
			});
		}
		function Yt(e, t) {
			switch (typeof e) {
				case "string": return e = JSON.stringify(e), e.length > t ? 5 > t ? "\"...\"" : e.slice(0, t - 4) + "...\"" : e;
				case "object":
					if (e === null) return "null";
					if (Gm(e)) return "[...]";
					if (e.$$typeof === Em) return (t = me(e.type)) ? "<" + t + ">" : "<...>";
					var n = Jt(e);
					if (n === "Object") {
						for (var r in n = "", t -= 2, e) if (e.hasOwnProperty(r)) {
							var i = JSON.stringify(r);
							if (i !== "\"" + r + "\"" && (r = i), t -= r.length - 2, i = Yt(e[r], 15 > t ? t : 15), t -= i.length, 0 > t) {
								n += n === "" ? "..." : ", ...";
								break;
							}
							n += (n === "" ? "" : ",") + r + ":" + i;
						}
						return "{" + n + "}";
					}
					return n;
				case "function": return (t = e.displayName || e.name) ? "function " + t : "function";
				default: return String(e);
			}
		}
		function Xt(e, t) {
			return typeof e != "string" || gg.test(e) ? "{" + Yt(e, t - 2) + "}" : e.length > t - 2 ? 5 > t ? "\"...\"" : "\"" + e.slice(0, t - 5) + "...\"" : "\"" + e + "\"";
		}
		function Zt(e, t, n) {
			var r = 120 - n.length - e.length, i = [], a;
			for (a in t) if (t.hasOwnProperty(a) && a !== "children") {
				var o = Xt(t[a], 120 - n.length - a.length - 1);
				r -= a.length + o.length + 2, i.push(a + "=" + o);
			}
			return i.length === 0 ? n + "<" + e + ">\n" : 0 < r ? n + "<" + e + " " + i.join(" ") + ">\n" : n + "<" + e + "\n" + n + "  " + i.join("\n" + n + "  ") + "\n" + n + ">\n";
		}
		function Qt(e, t, n) {
			var r = "", i = B({}, t), a;
			for (a in e) if (e.hasOwnProperty(a)) {
				delete i[a];
				var o = 120 - 2 * n - a.length - 2, s = Yt(e[a], o);
				t.hasOwnProperty(a) ? (o = Yt(t[a], o), r += Ut(n) + a + ": " + s + "\n", r += Wt(n) + a + ": " + o + "\n") : r += Ut(n) + a + ": " + s + "\n";
			}
			for (var c in i) i.hasOwnProperty(c) && (e = Yt(i[c], 120 - 2 * n - c.length - 2), r += Wt(n) + c + ": " + e + "\n");
			return r;
		}
		function $t(e, t, n, r) {
			var i = "", a = /* @__PURE__ */ new Map();
			for (l in n) n.hasOwnProperty(l) && a.set(l.toLowerCase(), l);
			if (a.size === 1 && a.has("children")) i += Zt(e, t, Ht(r));
			else {
				for (var o in t) if (t.hasOwnProperty(o) && o !== "children") {
					var s = 120 - 2 * (r + 1) - o.length - 1, c = a.get(o.toLowerCase());
					if (c !== void 0) {
						a.delete(o.toLowerCase());
						var l = t[o];
						c = n[c];
						var u = Xt(l, s);
						s = Xt(c, s), typeof l == "object" && l && typeof c == "object" && c && Jt(l) === "Object" && Jt(c) === "Object" && (2 < Object.keys(l).length || 2 < Object.keys(c).length || -1 < u.indexOf("...") || -1 < s.indexOf("...")) ? i += Ht(r + 1) + o + "={{\n" + Qt(l, c, r + 2) + Ht(r + 1) + "}}\n" : (i += Ut(r + 1) + o + "=" + u + "\n", i += Wt(r + 1) + o + "=" + s + "\n");
					} else i += Ht(r + 1) + o + "=" + Xt(t[o], s) + "\n";
				}
				a.forEach(function(e) {
					if (e !== "children") {
						var t = 120 - 2 * (r + 1) - e.length - 1;
						i += Wt(r + 1) + e + "=" + Xt(n[e], t) + "\n";
					}
				}), i = i === "" ? Ht(r) + "<" + e + ">\n" : Ht(r) + "<" + e + "\n" + i + Ht(r) + ">\n";
			}
			return e = n.children, t = t.children, typeof e == "string" || typeof e == "number" || typeof e == "bigint" ? (a = "", (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (a = "" + t), i += qt(a, "" + e, r + 1)) : (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (i = e == null ? i + qt("" + t, null, r + 1) : i + qt("" + t, void 0, r + 1)), i;
		}
		function en(e, t) {
			var n = Gt(e);
			if (n === null) {
				for (n = "", e = e.child; e;) n += en(e, t), e = e.sibling;
				return n;
			}
			return Ht(t) + "<" + n + ">\n";
		}
		function tn(e, t) {
			var n = Vt(e, t);
			if (n !== e && (e.children.length !== 1 || e.children[0] !== n)) return Ht(t) + "...\n" + tn(n, t + 1);
			n = "";
			var r = e.fiber._debugInfo;
			if (r) for (var i = 0; i < r.length; i++) {
				var a = r[i].name;
				typeof a == "string" && (n += Ht(t) + "<" + a + ">\n", t++);
			}
			if (r = "", i = e.fiber.pendingProps, e.fiber.tag === 6) r = qt(i, e.serverProps, t), t++;
			else if (a = Gt(e.fiber), a !== null) {
				if (e.serverProps === void 0) {
					r = t;
					var o = 120 - 2 * r - a.length - 2, s = "";
					for (l in i) if (i.hasOwnProperty(l) && l !== "children") {
						var c = Xt(i[l], 15);
						if (o -= l.length + c.length + 2, 0 > o) {
							s += " ...";
							break;
						}
						s += " " + l + "=" + c;
					}
					r = Ht(r) + "<" + a + s + ">\n", t++;
				} else e.serverProps === null ? (r = Zt(a, i, Ut(t)), t++) : typeof e.serverProps == "string" ? console.error("Should not have matched a non HostText fiber to a Text node. This is a bug in React.") : (r = $t(a, i, e.serverProps, t), t++);
			}
			var l = "";
			for (i = e.fiber.child, a = 0; i && a < e.children.length;) o = e.children[a], o.fiber === i ? (l += tn(o, t), a++) : l += en(i, t), i = i.sibling;
			for (i && 0 < e.children.length && (l += Ht(t) + "...\n"), i = e.serverTail, e.serverProps === null && t--, e = 0; e < i.length; e++) a = i[e], l = typeof a == "string" ? l + (Wt(t) + Kt(a, 120 - 2 * t) + "\n") : l + Zt(a.type, a.props, Wt(t));
			return n + r + l;
		}
		function nn(e) {
			try {
				return "\n\n" + tn(e, 0);
			} catch {
				return "";
			}
		}
		function rn(e, t, n) {
			for (var r = t, i = null, a = 0; r;) r === e && (a = 0), i = {
				fiber: r,
				children: i === null ? [] : [i],
				serverProps: r === t ? n : r === e ? null : void 0,
				serverTail: [],
				distanceFromLeaf: a
			}, a++, r = r.return;
			return i === null ? "" : nn(i).replaceAll(/^[+-]/gm, ">");
		}
		function an(e, t) {
			var n = B({}, e || xg), r = { tag: t };
			return vg.indexOf(t) !== -1 && (n.aTagInScope = null, n.buttonTagInScope = null, n.nobrTagInScope = null), yg.indexOf(t) !== -1 && (n.pTagInButtonScope = null), _g.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p" && (n.listItemTagAutoclosing = null, n.dlItemTagAutoclosing = null), n.current = r, t === "form" && (n.formTag = r), t === "a" && (n.aTagInScope = r), t === "button" && (n.buttonTagInScope = r), t === "nobr" && (n.nobrTagInScope = r), t === "p" && (n.pTagInButtonScope = r), t === "li" && (n.listItemTagAutoclosing = r), (t === "dd" || t === "dt") && (n.dlItemTagAutoclosing = r), t === "#document" || t === "html" ? n.containerTagInScope = null : n.containerTagInScope ||= r, e !== null || t !== "#document" && t !== "html" && t !== "body" ? !0 === n.implicitRootScope && (n.implicitRootScope = !1) : n.implicitRootScope = !0, n;
		}
		function on(e, t, n) {
			switch (t) {
				case "tr": return e === "th" || e === "td" || e === "style" || e === "script" || e === "template";
				case "tbody":
				case "thead":
				case "tfoot": return e === "tr" || e === "style" || e === "script" || e === "template";
				case "colgroup": return e === "col" || e === "template";
				case "table": return e === "caption" || e === "colgroup" || e === "tbody" || e === "tfoot" || e === "thead" || e === "style" || e === "script" || e === "template";
				case "head": return e === "base" || e === "basefont" || e === "bgsound" || e === "link" || e === "meta" || e === "title" || e === "noscript" || e === "noframes" || e === "style" || e === "script" || e === "template";
				case "html":
					if (n) break;
					return e === "head" || e === "body" || e === "frameset";
				case "frameset": return e === "frame";
				case "#document": if (!n) return e === "html";
			}
			switch (e) {
				case "h1":
				case "h2":
				case "h3":
				case "h4":
				case "h5":
				case "h6": return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6";
				case "rp":
				case "rt": return bg.indexOf(t) === -1;
				case "caption":
				case "col":
				case "colgroup":
				case "input": return t !== "select";
				case "frameset":
				case "frame":
				case "tbody":
				case "td":
				case "tfoot":
				case "th":
				case "thead":
				case "tr": return t == null;
				case "head": return n || t === null;
				case "html": return n && t === "#document" || t === null;
				case "body": return n && (t === "#document" || t === "html") || t === null;
			}
			return !0;
		}
		function sn(e, t) {
			switch (e) {
				case "address":
				case "article":
				case "aside":
				case "blockquote":
				case "center":
				case "details":
				case "dialog":
				case "dir":
				case "div":
				case "dl":
				case "fieldset":
				case "figcaption":
				case "figure":
				case "footer":
				case "header":
				case "hgroup":
				case "main":
				case "menu":
				case "nav":
				case "ol":
				case "p":
				case "section":
				case "summary":
				case "ul":
				case "pre":
				case "listing":
				case "table":
				case "hr":
				case "xmp":
				case "h1":
				case "h2":
				case "h3":
				case "h4":
				case "h5":
				case "h6": return t.pTagInButtonScope;
				case "form": return t.formTag || t.pTagInButtonScope;
				case "li": return t.listItemTagAutoclosing;
				case "dd":
				case "dt": return t.dlItemTagAutoclosing;
				case "button": return t.buttonTagInScope;
				case "a": return t.aTagInScope;
				case "nobr": return t.nobrTagInScope;
			}
			return null;
		}
		function cn(e, t) {
			for (; e;) {
				switch (e.tag) {
					case 5:
					case 26:
					case 27: if (e.type === t) return e;
				}
				e = e.return;
			}
			return null;
		}
		function ln(e, t) {
			t ||= xg;
			var n = t.current;
			if (t = (n = on(e, n && n.tag, t.implicitRootScope) ? null : n) ? null : sn(e, t), t = n || t, !t) return !0;
			var r = t.tag;
			if (t = String(!!n) + "|" + e + "|" + r, Sg[t]) return !1;
			Sg[t] = !0;
			var i = (t = ph) ? cn(t.return, r) : null, a = t !== null && i !== null ? rn(i, t, null) : "", o = "<" + e + ">";
			return n ? (n = "", r === "table" && e === "tr" && (n += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."), console.error("In HTML, %s cannot be a child of <%s>.%s\nThis will cause a hydration error.%s", o, r, n, a)) : console.error("In HTML, %s cannot be a descendant of <%s>.\nThis will cause a hydration error.%s", o, r, a), t && (e = t.return, i === null || e === null || i === e && e._debugOwner === t._debugOwner || O(i, function() {
				console.error("<%s> cannot contain a nested %s.\nSee this log for the ancestor stack trace.", r, o);
			})), !1;
		}
		function un(e, t, n) {
			if (n || on("#text", t, !1)) return !0;
			if (n = "#text|" + t, Sg[n]) return !1;
			Sg[n] = !0;
			var r = (n = ph) ? cn(n, t) : null;
			return n = n !== null && r !== null ? rn(r, n, n.tag === 6 ? null : { children: null }) : "", /\S/.test(e) ? console.error("In HTML, text nodes cannot be a child of <%s>.\nThis will cause a hydration error.%s", t, n) : console.error("In HTML, whitespace text nodes cannot be a child of <%s>. Make sure you don't have any extra whitespace between tags on each line of your source code.\nThis will cause a hydration error.%s", t, n), !1;
		}
		function dn(e, t) {
			if (t) {
				var n = e.firstChild;
				if (n && n === e.lastChild && n.nodeType === 3) {
					n.nodeValue = t;
					return;
				}
			}
			e.textContent = t;
		}
		function fn(e) {
			return e.replace(Og, function(e, t) {
				return t.toUpperCase();
			});
		}
		function pn(e, t, n) {
			var r = t.indexOf("--") === 0;
			r || (-1 < t.indexOf("-") ? Ag.hasOwnProperty(t) && Ag[t] || (Ag[t] = !0, console.error("Unsupported style property %s. Did you mean %s?", t, fn(t.replace(Dg, "ms-")))) : Eg.test(t) ? Ag.hasOwnProperty(t) && Ag[t] || (Ag[t] = !0, console.error("Unsupported vendor-prefixed style property %s. Did you mean %s?", t, t.charAt(0).toUpperCase() + t.slice(1))) : !kg.test(n) || jg.hasOwnProperty(n) && jg[n] || (jg[n] = !0, console.error("Style property values shouldn't contain a semicolon. Try \"%s: %s\" instead.", t, n.replace(kg, ""))), typeof n == "number" && (isNaN(n) ? Mg || (Mg = !0, console.error("`NaN` is an invalid value for the `%s` css style property.", t)) : isFinite(n) || Ng || (Ng = !0, console.error("`Infinity` is an invalid value for the `%s` css style property.", t)))), n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Pg.has(t) ? t === "float" ? e.cssFloat = n : (ze(n, t), e[t] = ("" + n).trim()) : e[t] = n + "px";
		}
		function mn(e, t, n) {
			if (t != null && typeof t != "object") throw Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
			if (t && Object.freeze(t), e = e.style, n != null) {
				if (t) {
					var r = {};
					if (n) {
						for (var i in n) if (n.hasOwnProperty(i) && !t.hasOwnProperty(i)) for (var a = Cg[i] || [i], o = 0; o < a.length; o++) r[a[o]] = i;
					}
					for (var s in t) if (t.hasOwnProperty(s) && (!n || n[s] !== t[s])) for (i = Cg[s] || [s], a = 0; a < i.length; a++) r[i[a]] = s;
					for (var c in s = {}, t) for (i = Cg[c] || [c], a = 0; a < i.length; a++) s[i[a]] = c;
					for (var l in c = {}, r) if (i = r[l], (a = s[l]) && i !== a && (o = i + "," + a, !c[o])) {
						c[o] = !0, o = console;
						var u = t[i];
						o.error.call(o, "%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.", u == null || typeof u == "boolean" || u === "" ? "Removing" : "Updating", i, a);
					}
				}
				for (var d in n) !n.hasOwnProperty(d) || t != null && t.hasOwnProperty(d) || (d.indexOf("--") === 0 ? e.setProperty(d, "") : d === "float" ? e.cssFloat = "" : e[d] = "", og = !0);
				for (var f in t) l = t[f], t.hasOwnProperty(f) && n[f] !== l && (pn(e, f, l), og = !0);
			} else for (r in t) t.hasOwnProperty(r) && pn(e, r, t[r]);
		}
		function hn(e) {
			if (e.indexOf("-") === -1) return !1;
			switch (e) {
				case "annotation-xml":
				case "color-profile":
				case "font-face":
				case "font-face-src":
				case "font-face-uri":
				case "font-face-format":
				case "font-face-name":
				case "missing-glyph": return !1;
				default: return !0;
			}
		}
		function gn(e) {
			return Lg.get(e) || e;
		}
		function _n(e, t) {
			if (hh.call(Bg, t) && Bg[t]) return !0;
			if (Hg.test(t)) {
				if (e = "aria-" + t.slice(4).toLowerCase(), e = zg.hasOwnProperty(e) ? e : null, e == null) return console.error("Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.", t), Bg[t] = !0;
				if (t !== e) return console.error("Invalid ARIA attribute `%s`. Did you mean `%s`?", t, e), Bg[t] = !0;
			}
			if (Vg.test(t)) {
				if (e = t.toLowerCase(), e = zg.hasOwnProperty(e) ? e : null, e == null) return Bg[t] = !0, !1;
				t !== e && (console.error("Unknown ARIA attribute `%s`. Did you mean `%s`?", t, e), Bg[t] = !0);
			}
			return !0;
		}
		function vn(e, t) {
			var n = [], r;
			for (r in t) _n(e, r) || n.push(r);
			t = n.map(function(e) {
				return "`" + e + "`";
			}).join(", "), n.length === 1 ? console.error("Invalid aria prop %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e) : 1 < n.length && console.error("Invalid aria props %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e);
		}
		function yn(e, t, n, r) {
			if (hh.call(Wg, t) && Wg[t]) return !0;
			var i = t.toLowerCase();
			if (i === "onfocusin" || i === "onfocusout") return console.error("React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React."), Wg[t] = !0;
			if (typeof n == "function" && (e === "form" && t === "action" || e === "input" && t === "formAction" || e === "button" && t === "formAction")) return !0;
			if (r != null) {
				if (e = r.possibleRegistrationNames, r.registrationNameDependencies.hasOwnProperty(t)) return !0;
				if (r = e.hasOwnProperty(i) ? e[i] : null, r != null) return console.error("Invalid event handler property `%s`. Did you mean `%s`?", t, r), Wg[t] = !0;
				if (Gg.test(t)) return console.error("Unknown event handler property `%s`. It will be ignored.", t), Wg[t] = !0;
			} else if (Gg.test(t)) return Kg.test(t) && console.error("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.", t), Wg[t] = !0;
			if (qg.test(t) || Jg.test(t)) return !0;
			if (i === "innerhtml") return console.error("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."), Wg[t] = !0;
			if (i === "aria") return console.error("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."), Wg[t] = !0;
			if (i === "is" && n != null && typeof n != "string") return console.error("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.", typeof n), Wg[t] = !0;
			if (typeof n == "number" && isNaN(n)) return console.error("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.", t), Wg[t] = !0;
			if (Rg.hasOwnProperty(i)) {
				if (i = Rg[i], i !== t) return console.error("Invalid DOM property `%s`. Did you mean `%s`?", t, i), Wg[t] = !0;
			} else if (t !== i) return console.error("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.", t, i), Wg[t] = !0;
			switch (t) {
				case "dangerouslySetInnerHTML":
				case "children":
				case "style":
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "defaultValue":
				case "defaultChecked":
				case "innerHTML":
				case "ref":
				case "innerText":
				case "textContent": return !0;
			}
			switch (typeof n) {
				case "boolean": switch (t) {
					case "autoFocus":
					case "checked":
					case "multiple":
					case "muted":
					case "selected":
					case "contentEditable":
					case "spellCheck":
					case "draggable":
					case "value":
					case "autoReverse":
					case "externalResourcesRequired":
					case "focusable":
					case "preserveAlpha":
					case "allowFullScreen":
					case "async":
					case "autoPlay":
					case "controls":
					case "credentialless":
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
					case "capture":
					case "download":
					case "inert": return !0;
					default: return i = t.toLowerCase().slice(0, 5), i === "data-" || i === "aria-" || (n ? console.error("Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s=\"%s\" or %s={value.toString()}.", n, t, t, n, t) : console.error("Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s=\"%s\" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", n, t, t, n, t, t, t), Wg[t] = !0);
				}
				case "function":
				case "symbol": return Wg[t] = !0, !1;
				case "string": if (n === "false" || n === "true") {
					switch (t) {
						case "checked":
						case "selected":
						case "multiple":
						case "muted":
						case "allowFullScreen":
						case "async":
						case "autoPlay":
						case "controls":
						case "credentialless":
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
						case "inert": break;
						default: return !0;
					}
					console.error("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?", n, t, n === "false" ? "The browser will interpret it as a truthy value." : "Although this works, it will not work as expected if you pass the string \"false\".", t, n), Wg[t] = !0;
				}
			}
			return !0;
		}
		function bn(e, t, n) {
			var r = [], i;
			for (i in t) yn(e, i, t[i], n) || r.push(i);
			t = r.map(function(e) {
				return "`" + e + "`";
			}).join(", "), r.length === 1 ? console.error("Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e) : 1 < r.length && console.error("Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e);
		}
		function xn(e) {
			return Yg.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
		}
		function Sn() {}
		function Cn(e) {
			return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
		}
		function wn(e) {
			var t = ut(e);
			if (t && (e = t.stateNode)) {
				var n = e[Gh] || null;
				switch (e = t.stateNode, t.type) {
					case "input":
						if (jt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
							for (n = e; n.parentNode;) n = n.parentNode;
							for (Re(t, "name"), n = n.querySelectorAll("input[name=\"" + kt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
								var r = n[t];
								if (r !== e && r.form === e.form) {
									var i = r[Gh] || null;
									if (!i) throw Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");
									jt(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
								}
							}
							for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Ot(r);
						}
						break;
					case "textarea":
						zt(e, n.value, n.defaultValue);
						break;
					case "select": t = n.value, t != null && It(e, !!n.multiple, t, !1);
				}
			}
		}
		function Tn(e, t, n) {
			if ($g) return e(t, n);
			$g = !0;
			try {
				return e(t);
			} finally {
				if ($g = !1, (Zg !== null || Qg !== null) && (lu(), Zg && (t = Zg, e = Qg, Qg = Zg = null, wn(t), e))) for (t = 0; t < e.length; t++) wn(e[t]);
			}
		}
		function En(e, t) {
			var n = e.stateNode;
			if (n === null) return null;
			var r = n[Gh] || null;
			if (r === null) return null;
			switch (n = r[t], t) {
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
					(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
					break;
				default: e = !1;
			}
			if (e) return null;
			if (n && typeof n != "function") throw Error("Expected `" + t + "` listener to be a function, instead got a value of `" + typeof n + "` type.");
			return n;
		}
		function Dn() {
			if (a_) return a_;
			var e, t = i_, n = t.length, r, i = "value" in r_ ? r_.value : r_.textContent, a = i.length;
			for (e = 0; e < n && t[e] === i[e]; e++);
			var o = n - e;
			for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
			return a_ = i.slice(e, 1 < r ? 1 - r : void 0);
		}
		function On(e) {
			var t = e.keyCode;
			return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
		}
		function kn() {
			return !0;
		}
		function An() {
			return !1;
		}
		function jn(e) {
			function t(t, n, r, i, a) {
				for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
				return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? kn : An, this.isPropagationStopped = An, this;
			}
			return B(t.prototype, {
				preventDefault: function() {
					this.defaultPrevented = !0;
					var e = this.nativeEvent;
					e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = kn);
				},
				stopPropagation: function() {
					var e = this.nativeEvent;
					e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = kn);
				},
				persist: function() {},
				isPersistent: kn
			}), t;
		}
		function Mn(e) {
			var t = this.nativeEvent;
			return t.getModifierState ? t.getModifierState(e) : (e = C_[e]) ? !!t[e] : !1;
		}
		function Nn() {
			return Mn;
		}
		function Pn(e, t) {
			switch (e) {
				case "keyup": return j_.indexOf(t.keyCode) !== -1;
				case "keydown": return t.keyCode !== M_;
				case "keypress":
				case "mousedown":
				case "focusout": return !0;
				default: return !1;
			}
		}
		function Fn(e) {
			return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
		}
		function In(e, t) {
			switch (e) {
				case "compositionend": return Fn(t);
				case "keypress": return t.which === L_ ? (z_ = !0, R_) : null;
				case "textInput": return e = t.data, e === R_ && z_ ? null : e;
				default: return null;
			}
		}
		function Ln(e, t) {
			if (B_) return e === "compositionend" || !N_ && Pn(e, t) ? (e = Dn(), a_ = i_ = r_ = null, B_ = !1, e) : null;
			switch (e) {
				case "paste": return null;
				case "keypress":
					if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
						if (t.char && 1 < t.char.length) return t.char;
						if (t.which) return String.fromCharCode(t.which);
					}
					return null;
				case "compositionend": return I_ && t.locale !== "ko" ? null : t.data;
				default: return null;
			}
		}
		function Rn(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t === "input" ? !!V_[e.type] : t === "textarea";
		}
		function zn(e) {
			if (!e_) return !1;
			e = "on" + e;
			var t = e in document;
			return t ||= (t = document.createElement("div"), t.setAttribute(e, "return;"), typeof t[e] == "function"), t;
		}
		function Bn(e, t, n, r) {
			Zg ? Qg ? Qg.push(r) : Qg = [r] : Zg = r, t = yd(t, "onChange"), 0 < t.length && (n = new s_("onChange", "change", null, n, r), e.push({
				event: n,
				listeners: t
			}));
		}
		function Vn(e) {
			pd(e, 0);
		}
		function Hn(e) {
			if (Ot(dt(e))) return e;
		}
		function Un(e, t) {
			if (e === "change") return t;
		}
		function Wn() {
			H_ && (H_.detachEvent("onpropertychange", Gn), U_ = H_ = null);
		}
		function Gn(e) {
			if (e.propertyName === "value" && Hn(U_)) {
				var t = [];
				Bn(t, U_, e, Cn(e)), Tn(Vn, t);
			}
		}
		function Kn(e, t, n) {
			e === "focusin" ? (Wn(), H_ = t, U_ = n, H_.attachEvent("onpropertychange", Gn)) : e === "focusout" && Wn();
		}
		function qn(e) {
			if (e === "selectionchange" || e === "keyup" || e === "keydown") return Hn(U_);
		}
		function Jn(e, t) {
			if (e === "click") return Hn(t);
		}
		function Yn(e, t) {
			if (e === "input" || e === "change") return Hn(t);
		}
		function Xn(e, t) {
			return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
		}
		function Zn(e, t) {
			if (G_(e, t)) return !0;
			if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
			var n = Object.keys(e), r = Object.keys(t);
			if (n.length !== r.length) return !1;
			for (r = 0; r < n.length; r++) {
				var i = n[r];
				if (!hh.call(t, i) || !G_(e[i], t[i])) return !1;
			}
			return !0;
		}
		function Qn(e) {
			if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
			try {
				return e.activeElement || e.body;
			} catch {
				return e.body;
			}
		}
		function $n(e) {
			for (; e && e.firstChild;) e = e.firstChild;
			return e;
		}
		function er(e, t) {
			var n = $n(e);
			e = 0;
			for (var r; n;) {
				if (n.nodeType === 3) {
					if (r = e + n.textContent.length, e <= t && r >= t) return {
						node: n,
						offset: t - e
					};
					e = r;
				}
				e: {
					for (; n;) {
						if (n.nextSibling) {
							n = n.nextSibling;
							break e;
						}
						n = n.parentNode;
					}
					n = void 0;
				}
				n = $n(n);
			}
		}
		function tr(e, t) {
			return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? tr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
		}
		function nr(e) {
			e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
			for (var t = Qn(e.document); t instanceof e.HTMLIFrameElement;) {
				try {
					var n = typeof t.contentWindow.location.href == "string";
				} catch {
					n = !1;
				}
				if (n) e = t.contentWindow;
				else break;
				t = Qn(e.document);
			}
			return t;
		}
		function rr(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
		}
		function ir(e, t, n) {
			var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
			X_ || q_ == null || q_ !== Qn(r) || (r = q_, "selectionStart" in r && rr(r) ? r = {
				start: r.selectionStart,
				end: r.selectionEnd
			} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
				anchorNode: r.anchorNode,
				anchorOffset: r.anchorOffset,
				focusNode: r.focusNode,
				focusOffset: r.focusOffset
			}), Y_ && Zn(Y_, r) || (Y_ = r, r = yd(J_, "onSelect"), 0 < r.length && (t = new s_("onSelect", "select", null, t, n), e.push({
				event: t,
				listeners: r
			}), t.target = q_)));
		}
		function ar(e, t) {
			var n = {};
			return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
		}
		function or(e) {
			if (Q_[e]) return Q_[e];
			if (!Z_[e]) return e;
			var t = Z_[e], n;
			for (n in t) if (t.hasOwnProperty(n) && n in $_) return Q_[e] = t[n];
			return e;
		}
		function sr(e, t) {
			sv.set(e, t), ht(t, [e]);
		}
		function cr(e, t) {
			if (e.name != null && e.name !== "auto") return e.name;
			if (t.autoName !== null) return t.autoName;
			e = iw.identifierPrefix;
			var n = lv++;
			return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
		}
		function lr(e) {
			if (e == null || typeof e == "string") return e;
			var t = null, n = pw;
			if (n !== null) for (var r = 0; r < n.length; r++) {
				var i = e[n[r]];
				if (i != null) {
					if (i === "none") return "none";
					t = t == null ? i : t + (" " + i);
				}
			}
			return t ?? e.default;
		}
		function ur(e, t) {
			return e = lr(e), t = lr(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
		}
		function dr(e) {
			for (var t = gv, n = 0; n < e.length && n < bv; n++) {
				var r = e[n];
				if (typeof r == "object" && r) {
					if (Gm(r) && r.length === 2 && typeof r[0] == "string") {
						if (t !== gv && t !== yv) return _v;
						t = yv;
					} else return _v;
				} else {
					if (typeof r == "function" || typeof r == "string" && 50 < r.length || t !== gv && t !== vv || typeof r == "bigint") return _v;
					t = vv;
				}
			}
			return t;
		}
		function fr(e, t, n, r) {
			if (!ArrayBuffer.isView(e)) {
				var i = 0, a;
				for (a in e) if (hh.call(e, a) && a[0] !== "_" && (i++, mr(a, e[a], t, n, r), i >= bv)) {
					t.push([r + "\xA0\xA0".repeat(n) + "Only " + bv + " properties are shown. React will not log more properties of this object.", ""]);
					break;
				}
			}
		}
		function pr(e) {
			return "$$typeof" in e && hh.call(e, "$$typeof") ? e.$$typeof : void 0;
		}
		function mr(e, t, n, r, i) {
			switch (typeof t) {
				case "object":
					if (t === null) {
						t = "null";
						break;
					}
					if (pr(t) === Em) {
						var a = me(t.type) || "…", o = t.key;
						t = t.props;
						var s = Object.keys(t), c = s.length;
						if (o == null && c === 0) {
							t = "<" + a + " />";
							break;
						}
						if (3 > r || c === 1 && s[0] === "children" && o == null) {
							t = "<" + a + " … />";
							break;
						}
						for (var l in n.push([i + "\xA0\xA0".repeat(r) + e, "<" + a]), o !== null && mr("key", o, n, r + 1, i), e = !1, o = 0, t) if (o++, l === "children" ? t.children != null && (!Gm(t.children) || 0 < t.children.length) && (e = !0) : hh.call(t, l) && l[0] !== "_" && mr(l, t[l], n, r + 1, i), o >= bv) break;
						n.push(["", e ? ">…</" + a + ">" : "/>"]);
						return;
					}
					if (a = Object.prototype.toString.call(t), a = a.slice(8, a.length - 1), ArrayBuffer.isView(t)) {
						t = t.length, t = typeof t == "number" ? a + "(" + t + ")" : a;
						break;
					}
					if (a === "Array") {
						if (l = t.length > bv, o = dr(t), o === vv || o === gv) {
							t = JSON.stringify(l ? t.slice(0, bv).concat("…") : t);
							break;
						}
						if (o === yv) {
							for (n.push([i + "\xA0\xA0".repeat(r) + e, ""]), e = 0; e < t.length && e < bv; e++) a = t[e], mr(a[0], a[1], n, r + 1, i);
							l && mr(bv.toString(), "…", n, r + 1, i);
							return;
						}
					}
					if (a === "Promise") {
						if (t.status === "fulfilled") {
							if (a = n.length, mr(e, t.value, n, r, i), n.length > a) {
								n = n[a], n[1] = "Promise<" + (n[1] || "Object") + ">";
								return;
							}
						} else if (t.status === "rejected" && (a = n.length, mr(e, t.reason, n, r, i), n.length > a)) {
							n = n[a], n[1] = "Rejected Promise<" + n[1] + ">";
							return;
						}
						n.push(["\xA0\xA0".repeat(r) + e, "Promise"]);
						return;
					}
					a === "Object" && (l = Object.getPrototypeOf(t)) && typeof l.constructor == "function" && (a = l.constructor.name), n.push([i + "\xA0\xA0".repeat(r) + e, a === "Object" ? 3 > r ? "" : "…" : a]), 3 > r && fr(t, n, r + 1, i);
					return;
				case "function":
					t = t.name, t = t === "" || typeof t != "string" ? "() => {}" : t + "() {}";
					break;
				case "string":
					t = t === hv ? "…" : JSON.stringify(1024 <= t.length ? t.slice(0, 1023) + "…" : t);
					break;
				case "undefined":
					t = "undefined";
					break;
				case "boolean":
					t = t ? "true" : "false";
					break;
				default: t = String(t);
			}
			n.push([i + "\xA0\xA0".repeat(r) + e, t]);
		}
		function hr(e, t, n, r) {
			var i = !0, a = 0;
			for (s in e) {
				if (a > bv) {
					n.push(["Previous object has more than " + bv + " properties. React will not attempt to diff objects with too many properties.", ""]), i = !1;
					break;
				}
				s in t || (n.push([xv + "\xA0\xA0".repeat(r) + s, "…"]), i = !1), a++;
			}
			for (var o in a = 0, t) {
				if (a > bv) {
					n.push(["Next object has more than " + bv + " properties. React will not attempt to diff objects with too many properties.", ""]), i = !1;
					break;
				}
				if (o in e) {
					var s = e[o], c = t[o];
					if (s !== c) {
						if (r === 0 && o === "children") {
							i = "\xA0\xA0".repeat(r) + o, n.push([xv + i, "…"], [Sv + i, "…"]), i = !1;
							continue;
						}
						if (!(3 <= r)) {
							if (typeof s == "object" && typeof c == "object" && s !== null && c !== null && pr(s) === pr(c)) {
								if (pr(c) === Em) {
									if (s.type === c.type && s.key === c.key) {
										s = me(c.type) || "…", i = "\xA0\xA0".repeat(r) + o, s = "<" + s + " … />", n.push([xv + i, s], [Sv + i, s]), i = !1;
										continue;
									}
								} else {
									var l = Object.prototype.toString.call(s), u = Object.prototype.toString.call(c);
									if (l === u && (u === "[object Object]" || u === "[object Array]")) {
										l = [Cv + "\xA0\xA0".repeat(r) + o, u === "[object Array]" ? "Array" : ""], n.push(l), u = n.length, hr(s, c, n, r + 1) ? u === n.length && (l[1] = "Referentially unequal but deeply equal objects. Consider memoization.") : i = !1;
										continue;
									}
								}
							} else if (typeof s == "function" && typeof c == "function" && s.name === c.name && s.length === c.length && (l = Function.prototype.toString.call(s), u = Function.prototype.toString.call(c), l === u)) {
								s = c.name === "" ? "() => {}" : c.name + "() {}", n.push([Cv + "\xA0\xA0".repeat(r) + o, s + " Referentially unequal function closure. Consider memoization."]);
								continue;
							}
						}
						mr(o, s, n, r, xv), mr(o, c, n, r, Sv), i = !1;
					}
				} else n.push([Sv + "\xA0\xA0".repeat(r) + o, "…"]), i = !1;
				a++;
			}
			return i;
		}
		function gr(e) {
			U = e & 63 ? "Blocking" : e & 64 ? "Gesture" : e & 4194176 ? "Transition" : e & 62914560 ? "Suspense" : e & 0x7c000000 ? "Idle" : "Other";
		}
		function _r(e, t, n, r) {
			wv && (Ov.start = t, Ov.end = n, Dv.color = "warning", Dv.tooltipText = r, Dv.properties = null, (e = e._debugTask) ? e.run(performance.measure.bind(performance, r, Ov)) : performance.measure(r, Ov), performance.clearMeasures(r));
		}
		function vr(e, t, n) {
			_r(e, t, n, "Reconnect");
		}
		function yr(e, t, n, r, i) {
			var a = T(e);
			if (a !== null && wv) {
				var o = e.alternate, s = e.actualDuration;
				if (o === null || o.child !== e.child) for (var c = e.child; c !== null; c = c.sibling) s -= c.actualDuration;
				s = .5 > s ? r ? "tertiary-light" : "primary-light" : 10 > s ? r ? "tertiary" : "primary" : 100 > s ? r ? "tertiary-dark" : "primary-dark" : "error";
				var l = e.memoizedProps;
				r = e._debugTask, l !== null && o !== null && o.memoizedProps !== l ? (c = [kv], l = hr(o.memoizedProps, l, c, 0), 1 < c.length ? (l && !Ev && (o.lanes & i) === 0 && 100 < e.actualDuration ? (Ev = !0, c[0] = jv, Dv.color = "warning", Dv.tooltipText = Av) : (Dv.color = s, Dv.tooltipText = a), Dv.properties = c, Ov.start = t, Ov.end = n, e = "​" + a, r == null ? performance.measure(e, Ov) : r.run(performance.measure.bind(performance, e, Ov)), performance.clearMeasures(e)) : r == null ? console.timeStamp(a, t, n, Tv, void 0, s) : r.run(console.timeStamp.bind(console, a, t, n, Tv, void 0, s))) : r == null ? console.timeStamp(a, t, n, Tv, void 0, s) : r.run(console.timeStamp.bind(console, a, t, n, Tv, void 0, s));
			}
		}
		function br(e, t, n, r) {
			if (wv) {
				var i = T(e);
				if (i !== null) {
					for (var a = null, o = [], s = 0; s < r.length; s++) {
						var c = r[s];
						a == null && c.source !== null && (a = c.source._debugTask), c = c.value, o.push(["Error", typeof c == "object" && c && typeof c.message == "string" ? String(c.message) : String(c)]);
					}
					e.key !== null && mr("key", e.key, o, 0, ""), e.memoizedProps !== null && fr(e.memoizedProps, o, 0, ""), a ??= e._debugTask, e = {
						start: t,
						end: n,
						detail: { devtools: {
							color: "error",
							track: Tv,
							tooltipText: e.tag === 13 ? "Hydration failed" : "Error boundary caught an error",
							properties: o
						} }
					}, i = "​" + i, a ? a.run(performance.measure.bind(performance, i, e)) : performance.measure(i, e), performance.clearMeasures(i);
				}
			}
		}
		function xr(e, t, n, r, i) {
			if (i !== null) {
				if (wv) {
					var a = T(e);
					if (a !== null) {
						r = [];
						for (var o = 0; o < i.length; o++) {
							var s = i[o].value;
							r.push(["Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
						}
						e.key !== null && mr("key", e.key, r, 0, ""), e.memoizedProps !== null && fr(e.memoizedProps, r, 0, ""), t = {
							start: t,
							end: n,
							detail: { devtools: {
								color: "error",
								track: Tv,
								tooltipText: "A lifecycle or effect errored",
								properties: r
							} }
						}, e = e._debugTask, n = "​" + a, e ? e.run(performance.measure.bind(performance, n, t)) : performance.measure(n, t), performance.clearMeasures(n);
					}
				}
			} else a = T(e), a !== null && wv && (i = 1 > r ? "secondary-light" : 100 > r ? "secondary" : 500 > r ? "secondary-dark" : "error", (e = e._debugTask) ? e.run(console.timeStamp.bind(console, a, t, n, Tv, void 0, i)) : console.timeStamp(a, t, n, Tv, void 0, i));
		}
		function Sr(e, t, n, r) {
			!wv || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Prewarm", e, t, U, H, n)) : console.timeStamp("Prewarm", e, t, U, H, n));
		}
		function Cr(e, t, n, r) {
			!wv || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Suspended", e, t, U, H, n)) : console.timeStamp("Suspended", e, t, U, H, n));
		}
		function wr(e, t, n, r) {
			!wv || t <= e || (r ? r.run(console.timeStamp.bind(console, "Errored", e, t, U, H, "error")) : console.timeStamp("Errored", e, t, U, H, "error"));
		}
		function Tr(e, t, n, r) {
			!wv || t <= e || (r ? r.run(console.timeStamp.bind(console, n, e, t, U, H, "secondary-light")) : console.timeStamp(n, e, t, U, H, "secondary-light"));
		}
		function Er(e, t, n, r, i) {
			if (wv && !(t <= e)) {
				for (var a = [], o = 0; o < n.length; o++) {
					var s = n[o].value;
					a.push(["Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
				}
				e = {
					start: e,
					end: t,
					detail: { devtools: {
						color: "error",
						track: U,
						trackGroup: H,
						tooltipText: r ? "Remaining Effects Errored" : "Commit Errored",
						properties: a
					} }
				}, i ? i.run(performance.measure.bind(performance, "Errored", e)) : performance.measure("Errored", e), performance.clearMeasures("Errored");
			}
		}
		function Dr(e, t, n, r, i) {
			n === null ? !wv || t <= e || (i ? i.run(console.timeStamp.bind(console, r ? "Commit Interrupted View Transition" : "Commit", e, t, U, H, r ? "error" : "secondary-dark")) : console.timeStamp(r ? "Commit Interrupted View Transition" : "Commit", e, t, U, H, r ? "error" : "secondary-dark")) : Er(e, t, n, !1, i);
		}
		function Or(e, t, n) {
			!wv || t <= e || (n ? n.run(console.timeStamp.bind(console, "Animating", e, t, U, H, "secondary-dark")) : console.timeStamp("Animating", e, t, U, H, "secondary-dark"));
		}
		function kr() {
			for (var e = Fv, t = Iv = Fv = 0; t < e;) {
				var n = Pv[t];
				Pv[t++] = null;
				var r = Pv[t];
				Pv[t++] = null;
				var i = Pv[t];
				Pv[t++] = null;
				var a = Pv[t];
				if (Pv[t++] = null, r !== null && i !== null) {
					var o = r.pending;
					o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
				}
				a !== 0 && Nr(n, i, a);
			}
		}
		function Ar(e, t, n, r) {
			Pv[Fv++] = e, Pv[Fv++] = t, Pv[Fv++] = n, Pv[Fv++] = r, Iv |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
		}
		function jr(e, t, n, r) {
			return Ar(e, t, n, r), Pr(e);
		}
		function Mr(e, t) {
			return Ar(e, null, null, t), Pr(e);
		}
		function Nr(e, t, n) {
			e.lanes |= n;
			var r = e.alternate;
			r !== null && (r.lanes |= n);
			for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & Mv || (i = !0)), e = a, a = a.return;
			return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Nh(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
		}
		function Pr(e) {
			if (vw > _w) throw Cw = vw = 0, ww = yw = null, Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
			Cw > Sw && (Cw = 0, ww = null, console.error("Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.")), e.alternate === null && e.flags & 4098 && Qu(e);
			for (var t = e, n = t.return; n !== null;) t.alternate === null && t.flags & 4098 && Qu(e), t = n, n = t.return;
			return t.tag === 3 ? t.stateNode : null;
		}
		function Fr(e) {
			if (Rv === null) return e;
			var t = Rv(e);
			return t === void 0 ? e : t.current;
		}
		function Ir(e, t) {
			if (Rv === null) return !1;
			var n = Rv, r = e.elementType;
			t = t.type;
			var i = !1, a = typeof t == "object" && t ? t.$$typeof : null;
			switch (e.tag) {
				case 1:
					typeof t == "function" && (i = !0);
					break;
				case 0:
					(typeof t == "function" || a === Lm) && (i = !0);
					break;
				case 11:
					(a === Nm || a === Lm) && (i = !0);
					break;
				case 14:
				case 15:
					(a === Im || a === Lm) && (i = !0);
					break;
				default: return !1;
			}
			return !!(i && (e = n(r), e !== void 0 && e === n(t)));
		}
		function Lr(e) {
			Rv !== null && typeof WeakSet == "function" && (zv === null && (zv = /* @__PURE__ */ new WeakSet()), zv.add(e));
		}
		function Rr(e, t, n) {
			do {
				var r = e, i = r.alternate, a = r.child, o = r.sibling, s = r.tag, c = r.type, l = r.elementType, u = null;
				switch (r = null, s) {
					case 0:
					case 1:
						u = c;
						break;
					case 15:
						u = c, r = l;
						break;
					case 14:
						r = l;
						break;
					case 11: u = c.render, r = l;
				}
				if (Rv === null) throw Error("Expected resolveFamily to be set during hot reload.");
				var d = Rv;
				if (c = l = !1, u !== null && (u = d(u), u !== void 0 && (n.has(u) ? c = !0 : t.has(u) && (s === 1 ? c = !0 : l = !0))), c || r === null || (s = d(r), s !== void 0 && n.has(s) ? c = !0 : typeof r == "object" && r.$$typeof === Lm && (s = r._payload, s._status === 1 && (s = d(s._result.default), s !== void 0 && n.has(s) && (c = !0)))), zv !== null && (zv.has(e) || i !== null && zv.has(i)) && (c = !0), c && (e._debugNeedsRemount = !0), (c || l) && (i = Mr(e, 2), i !== null && iu(i, e, 2)), a === null || c || Rr(a, t, n), o === null) break;
				e = o;
			} while (1);
		}
		function zr(e, t, n, r) {
			this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null, this.actualDuration = -0, this.actualStartTime = -1.1, this.treeBaseDuration = this.selfBaseDuration = -0, this._debugTask = this._debugStack = this._debugOwner = this._debugInfo = null, this._debugNeedsRemount = !1, this._debugHookTypes = null, Wv || typeof Object.preventExtensions != "function" || Object.preventExtensions(this);
		}
		function Br(e) {
			return e = e.prototype, !(!e || !e.isReactComponent);
		}
		function Vr(e, t) {
			var n = e.alternate;
			switch (n === null ? (n = h(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n._debugOwner = e._debugOwner, n._debugStack = e._debugStack, n._debugTask = e._debugTask, n._debugHookTypes = e._debugHookTypes, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null, n.actualDuration = -0, n.actualStartTime = -1.1), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n.selfBaseDuration = e.selfBaseDuration, n.treeBaseDuration = e.treeBaseDuration, n._debugInfo = e._debugInfo, n._debugNeedsRemount = e._debugNeedsRemount, n.tag) {
				case 0:
				case 15:
				case 14:
				case 1:
				case 11: n.type = Fr(e.type);
			}
			return n;
		}
		function Hr(e, t) {
			e.flags &= 0x47f00002;
			var n = e.alternate;
			return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null, e.selfBaseDuration = 0, e.treeBaseDuration = 0) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, e.selfBaseDuration = n.selfBaseDuration, e.treeBaseDuration = n.treeBaseDuration), e;
		}
		function Ur(e, t, n, r, i, a) {
			var o = 0, s = Fr(e);
			if (typeof s == "function") Br(s) && (o = 1);
			else if (typeof s == "string") o = Se(), o = Np(e, n, o) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
			else e: switch (s) {
				case Rm: return t = h(31, n, t, i), t.elementType = Rm, t.lanes = a, t;
				case Om: return Gr(n.children, i, a, t);
				case km:
					o = 8, i |= Vv, i |= Hv;
					break;
				case Am: return e = n, r = i, typeof e.id != "string" && console.error("Profiler must specify an \"id\" of type `string` as a prop. Received the type `%s` instead.", typeof e.id), t = h(12, e, t, r | G), t.elementType = Am, t.lanes = a, t.stateNode = {
					effectDuration: 0,
					passiveEffectDuration: 0
				}, t;
				case Pm: return t = h(13, n, t, i), t.elementType = Pm, t.lanes = a, t;
				case Fm: return t = h(19, n, t, i), t.elementType = Fm, t.lanes = a, t;
				case zm:
				case Vm: return e = i | Uv, t = h(30, n, t, e), t.elementType = Vm, t.lanes = a, t.stateNode = {
					autoName: null,
					paired: null,
					clones: null,
					ref: null
				}, t;
				default:
					if (typeof s == "object" && s) switch (s.$$typeof) {
						case Mm:
							o = 10;
							break e;
						case jm:
							o = 9;
							break e;
						case Nm:
							o = 11;
							break e;
						case Im:
							o = 14;
							break e;
						case Lm:
							o = 16, s = null;
							break e;
					}
					n = "", (e === void 0 || typeof e == "object" && e && Object.keys(e).length === 0) && (n += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports."), e === null ? s = "null" : Gm(e) ? s = "array" : e !== void 0 && e.$$typeof === Em ? (s = "<" + (me(e.type) || "Unknown") + " />", n = " Did you accidentally export a JSX literal instead of a component?") : s = typeof e, (o = r ? he(r) : null) && (n += "\n\nCheck the render method of `" + o + "`."), o = 29, n = Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + (s + "." + n)), s = null;
			}
			return t = h(o, n, t, i), t.elementType = e, t.type = s, t.lanes = a, t._debugOwner = r, t;
		}
		function Wr(e, t, n) {
			return t = Ur(e.type, e.key, e.props, e._owner, t, n), t._debugOwner = e._owner, t._debugStack = e._debugStack, t._debugTask = e._debugTask, t;
		}
		function Gr(e, t, n, r) {
			return e = h(7, e, r, t), e.lanes = n, e;
		}
		function Kr(e, t, n) {
			return e = h(6, e, null, t), e.lanes = n, e;
		}
		function qr(e) {
			var t = h(18, null, null, W);
			return t.stateNode = e, t;
		}
		function Jr(e, t, n) {
			return t = h(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
				containerInfo: e.containerInfo,
				pendingChildren: null,
				implementation: e.implementation
			}, t;
		}
		function Yr(e, t) {
			if (typeof e == "object" && e) {
				var n = Gv.get(e);
				return n === void 0 ? (t = {
					value: e,
					source: t,
					stack: je(t)
				}, Gv.set(e, t), t) : n;
			}
			return {
				value: e,
				source: t,
				stack: je(t)
			};
		}
		function Xr(e, t) {
			ni(), Kv[qv++] = Yv, Kv[qv++] = Jv, Jv = e, Yv = t;
		}
		function Zr(e, t, n) {
			ni(), Xv[Zv++] = $v, Xv[Zv++] = ey, Xv[Zv++] = Qv, Qv = e;
			var r = $v;
			e = ey;
			var i = 32 - Nh(r) - 1;
			r &= ~(1 << i), n += 1;
			var a = 32 - Nh(t) + i;
			if (30 < a) {
				var o = i - i % 5;
				a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, $v = 1 << 32 - Nh(t) + i | n << i | r, ey = a + e;
			} else $v = 1 << a | n << i | r, ey = e;
		}
		function Qr(e) {
			ni(), e.return !== null && (Xr(e, 1), Zr(e, 1, 0));
		}
		function $r(e) {
			for (; e === Jv;) Jv = Kv[--qv], Kv[qv] = null, Yv = Kv[--qv], Kv[qv] = null;
			for (; e === Qv;) Qv = Xv[--Zv], Xv[Zv] = null, ey = Xv[--Zv], Xv[Zv] = null, $v = Xv[--Zv], Xv[Zv] = null;
		}
		function ei() {
			return ni(), Qv === null ? null : {
				id: $v,
				overflow: ey
			};
		}
		function ti(e, t) {
			ni(), Xv[Zv++] = $v, Xv[Zv++] = ey, Xv[Zv++] = Qv, $v = t.id, ey = t.overflow, Qv = e;
		}
		function ni() {
			K || console.error("Expected to be hydrating. This is a bug in React. Please file an issue.");
		}
		function ri(e, t) {
			if (e.return === null) {
				if (iy === null) iy = {
					fiber: e,
					children: [],
					serverProps: void 0,
					serverTail: [],
					distanceFromLeaf: t
				};
				else {
					if (iy.fiber !== e) throw Error("Saw multiple hydration diff roots in a pass. This is a bug in React.");
					iy.distanceFromLeaf > t && (iy.distanceFromLeaf = t);
				}
				return iy;
			}
			var n = ri(e.return, t + 1).children;
			return 0 < n.length && n[n.length - 1].fiber === e ? (n = n[n.length - 1], n.distanceFromLeaf > t && (n.distanceFromLeaf = t), n) : (t = {
				fiber: e,
				children: [],
				serverProps: void 0,
				serverTail: [],
				distanceFromLeaf: t
			}, n.push(t), t);
		}
		function ii() {
			K && console.error("We should not be hydrating here. This is a bug in React. Please file a bug.");
		}
		function ai(e, t) {
			ry || (e = ri(e, 0), e.serverProps = null, t !== null && (t = ip(t), e.serverTail.push(t)));
		}
		function oi(e) {
			var t = 1 < arguments.length && arguments[1] !== void 0 && arguments[1], n = "", r = iy;
			throw r !== null && (iy = null, n = nn(r)), fi(Yr(Error("Hydration failed because the server rendered " + (t ? "text" : "HTML") + " didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\nhttps://react.dev/link/hydration-mismatch" + n), e)), sy;
		}
		function si(e) {
			var t = e.stateNode, n = e.type, r = e.memoizedProps;
			switch (t[Wh] = e, t[Gh] = r, Sd(n, r), n) {
				case "dialog":
					L("cancel", t), L("close", t);
					break;
				case "iframe":
				case "object":
				case "embed":
					L("load", t);
					break;
				case "video":
				case "audio":
					for (n = 0; n < zw.length; n++) L(zw[n], t);
					break;
				case "source":
					L("error", t);
					break;
				case "img":
				case "image":
				case "link":
					L("error", t), L("load", t);
					break;
				case "details":
					L("toggle", t);
					break;
				case "input":
					_t("input", r), L("invalid", t), At(t, r), Mt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
					break;
				case "option":
					Pt(t, r);
					break;
				case "select":
					_t("select", r), L("invalid", t), Lt(t, r);
					break;
				case "textarea": _t("textarea", r), L("invalid", t), Rt(t, r), Bt(t, r.value, r.defaultValue, r.children);
			}
			n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Ad(t.textContent, n) ? (r.popover != null && (L("beforetoggle", t), L("toggle", t)), r.onScroll != null && L("scroll", t), r.onScrollEnd != null && L("scrollend", t), r.onClick != null && (t.onclick = Sn), t = !0) : t = !1, t || oi(e, !0);
		}
		function ci(e) {
			for (ty = e.return; ty;) switch (ty.tag) {
				case 5:
				case 31:
				case 13:
					oy = !1;
					return;
				case 27:
				case 3:
					oy = !0;
					return;
				default: ty = ty.return;
			}
		}
		function li(e) {
			if (e !== ty) return !1;
			if (!K) return ci(e), K = !0, !1;
			var t = e.tag, n;
			if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || Zd(e.type, e.memoizedProps)), n = !n), n && ny) {
				for (n = ny; n;) {
					var r = ri(e, 0), i = ip(n);
					r.serverTail.push(i), n = i.type === "Suspense" ? op(n) : rp(n.nextSibling);
				}
				oi(e);
			}
			if (ci(e), t === 13) {
				if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				ny = op(e);
			} else if (t === 31) {
				if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				ny = op(e);
			} else t === 27 ? (t = ny, lf(e.type) ? (e = FT, FT = null, ny = e) : ny = t) : ny = ty ? rp(e.stateNode.nextSibling) : null;
			return !0;
		}
		function ui() {
			ny = ty = null, ry = K = !1;
		}
		function di() {
			var e = ay;
			return e !== null && (LC === null ? LC = e : LC.push.apply(LC, e), ay = null), e;
		}
		function fi(e) {
			ay === null ? ay = [e] : ay.push(e);
		}
		function pi() {
			var e = iy;
			if (e !== null) {
				iy = null;
				for (var t = nn(e); 0 < e.children.length;) e = e.children[0];
				O(e.fiber, function() {
					console.error("A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\n%s%s", "https://react.dev/link/hydration-mismatch", t);
				});
			}
		}
		function mi() {
			fy = dy = null, py = !1;
		}
		function hi(e, t, n) {
			ve(cy, t._currentValue, e), t._currentValue = n, ve(ly, t._currentRenderer, e), t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== uy && console.error("Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."), t._currentRenderer = uy;
		}
		function gi(e, t) {
			e._currentValue = cy.current;
			var n = ly.current;
			_e(ly, t), e._currentRenderer = n, _e(cy, t);
		}
		function _i(e, t, n) {
			for (; e !== null;) {
				var r = e.alternate;
				if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
				e = e.return;
			}
			e !== n && console.error("Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.");
		}
		function vi(e, t, n, r) {
			var i = e.child;
			for (i !== null && (i.return = e); i !== null;) {
				var a = i.dependencies;
				if (a !== null) {
					var o = i.child;
					a = a.firstContext;
					e: for (; a !== null;) {
						var s = a;
						a = i;
						for (var c = 0; c < t.length; c++) if (s.context === t[c]) {
							a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), _i(a.return, n, e), r || (o = null);
							break e;
						}
						a = s.next;
					}
				} else if (i.tag === 18) {
					if (o = i.return, o === null) throw Error("We just came from a parent so we must have had a parent. This is a bug in React.");
					o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), _i(o, n, e), o = null;
				} else i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, o = i.alternate, o !== null && (o.lanes |= n), _i(i.return, n, e), o = i.child, o = o === null ? null : o.sibling) : o = i.child;
				if (o !== null) o.return = i;
				else for (o = i; o !== null;) {
					if (o === e) {
						o = null;
						break;
					}
					if (i = o.sibling, i !== null) {
						i.return = o.return, o = i;
						break;
					}
					o = o.return;
				}
				i = o;
			}
		}
		function yi(e, t, n, r) {
			e = null;
			for (var i = t, a = !1; i !== null;) {
				if (!a) {
					if (i.flags & 524288) a = !0;
					else if (i.flags & 262144) break;
				}
				if (i.tag === 10) {
					var o = i.alternate;
					if (o === null) throw Error("Should have a current fiber. This is a bug in React.");
					if (o = o.memoizedProps, o !== null) {
						var s = i.type;
						G_(i.pendingProps.value, o.value) || (e === null ? e = [s] : e.push(s));
					}
				} else if (i === eh.current) {
					if (o = i.alternate, o === null) throw Error("Should have a current fiber. This is a bug in React.");
					o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [$T] : e.push($T));
				}
				i = i.return;
			}
			return e !== null && vi(t, e, n, r), t.flags |= 262144, e !== null;
		}
		function bi(e) {
			for (e = e.firstContext; e !== null;) {
				if (!G_(e.context._currentValue, e.memoizedValue)) return !0;
				e = e.next;
			}
			return !1;
		}
		function xi(e) {
			dy = e, fy = null, e = e.dependencies, e !== null && (e.firstContext = null);
		}
		function Si(e) {
			return py && console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."), wi(dy, e);
		}
		function Ci(e, t) {
			return dy === null && xi(e), wi(e, t);
		}
		function wi(e, t) {
			var n = t._currentValue;
			if (t = {
				context: t,
				memoizedValue: n,
				next: null
			}, fy === null) {
				if (e === null) throw Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
				fy = t, e.dependencies = {
					lanes: 0,
					firstContext: t,
					_debugThenableState: null
				}, e.flags |= 524288;
			} else fy = fy.next = t;
			return n;
		}
		function Ti() {
			return {
				controller: new my(),
				data: /* @__PURE__ */ new Map(),
				refCount: 0
			};
		}
		function Ei(e) {
			e.controller.signal.aborted && console.warn("A cache instance was retained after it was already freed. This likely indicates a bug in React."), e.refCount++;
		}
		function Di(e) {
			e.refCount--, 0 > e.refCount && console.warn("A cache instance was released after it was already freed. This likely indicates a bug in React."), e.refCount === 0 && hy(gy, function() {
				e.controller.abort();
			});
		}
		function Oi(e, t) {
			if (e.pendingLanes & 4194048) {
				var n = e.transitionTypes;
				for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
					var r = t[e];
					n.indexOf(r) === -1 && n.push(r);
				}
			}
		}
		function ki(e) {
			var t = e.transitionTypes;
			return e.transitionTypes = null, t;
		}
		function Ai(e, t, n) {
			e & 127 ? 0 > Ny && (Ny = yy(), Py = by(t), Iy = t, n != null && (Ly = T(n)), (fC & (rC | iC)) !== nC && (jy = !0, Fy = xy), e = ef(), t = $d(), e !== By || t !== zy ? By = -1.1 : t !== null && (Fy = xy), Ry = e, zy = t) : e & 4194048 && 0 > Wy && (Wy = yy(), Ky = by(t), qy = t, n != null && (Jy = T(n)), 0 > Uy) && (e = ef(), t = $d(), (e !== Zy || t !== Xy) && (Zy = -1.1), Yy = e, Xy = t);
		}
		function ji(e) {
			if (0 > Ny) {
				Ny = yy(), Py = e._debugTask == null ? null : e._debugTask, (fC & (rC | iC)) !== nC && (Fy = xy);
				var t = ef(), n = $d();
				t !== By || n !== zy ? By = -1.1 : n !== null && (Fy = xy), Ry = t, zy = n;
			}
			0 > Wy && (Wy = yy(), Ky = e._debugTask == null ? null : e._debugTask, 0 > Uy) && (e = ef(), t = $d(), (e !== Zy || t !== Xy) && (Zy = -1.1), Yy = e, Xy = t);
		}
		function Mi() {
			var e = Oy;
			return Oy = 0, e;
		}
		function Ni(e) {
			var t = Oy;
			return Oy = e, t;
		}
		function Pi(e) {
			var t = Oy;
			return Oy += e, t;
		}
		function Fi() {
			J = q = -1.1;
		}
		function Ii() {
			var e = q;
			return q = -1.1, e;
		}
		function Li(e) {
			0 <= e && (q = e);
		}
		function Ri() {
			var e = ky;
			return ky = -0, e;
		}
		function zi(e) {
			0 <= e && (ky = e);
		}
		function Bi() {
			var e = Ay;
			return Ay = null, e;
		}
		function Vi() {
			var e = jy;
			return jy = !1, e;
		}
		function Hi(e) {
			Dy = yy(), 0 > e.actualStartTime && (e.actualStartTime = Dy);
		}
		function Ui(e) {
			if (0 <= Dy) {
				var t = yy() - Dy;
				e.actualDuration += t, e.selfBaseDuration = t, Dy = -1;
			}
		}
		function Wi(e) {
			if (0 <= Dy) {
				var t = yy() - Dy;
				e.actualDuration += t, Dy = -1;
			}
		}
		function Gi() {
			if (0 <= Dy) {
				var e = yy(), t = e - Dy;
				Dy = -1, Oy += t, ky += t, J = e;
			}
		}
		function Ki(e) {
			Ay === null && (Ay = []), Ay.push(e), Ey === null && (Ey = []), Ey.push(e);
		}
		function qi() {
			Dy = yy(), 0 > q && (q = Dy);
		}
		function Ji(e) {
			for (var t = e.child; t;) e.actualDuration += t.actualDuration, t = t.sibling;
		}
		function Yi(e, t) {
			if (sb === null) {
				var n = sb = [];
				cb = 0, lb = dd(), ub = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return cb++, t.then(Xi, Xi), t;
		}
		function Xi() {
			if (--cb === 0 && (-1 < Wy || (Uy = -1.1), vy = null, sb !== null)) {
				ub !== null && (ub.status = "fulfilled");
				var e = sb;
				sb = null, lb = 0, ub = null;
				for (var t = 0; t < e.length; t++) (0, e[t])();
			}
		}
		function Zi(e, t) {
			var n = [], r = {
				status: "pending",
				value: null,
				reason: null,
				then: function(e) {
					n.push(e);
				}
			};
			return e.then(function() {
				r.status = "fulfilled", r.value = t;
				for (var e = 0; e < n.length; e++) (0, n[e])(t);
			}, function(e) {
				for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
			}), r;
		}
		function Qi() {
			var e = fb.current;
			return e === null ? pC.pooledCache : e;
		}
		function $i(e, t) {
			t === null ? ve(fb, fb.current, e) : ve(fb, t.pool, e);
		}
		function ea() {
			var e = Qi();
			return e === null ? null : {
				parent: _y._currentValue,
				pool: e
			};
		}
		function ta() {
			return {
				didWarnAboutUncachedPromise: !1,
				thenables: []
			};
		}
		function na(e) {
			return e = e.status, e === "fulfilled" || e === "rejected";
		}
		function ra(e, t, n, r) {
			V.actQueue !== null && (V.didUsePromise = !0);
			var i = e.thenables;
			if (n = i[n], n === void 0 ? i.push(t) : n !== t && (e.didWarnAboutUncachedPromise || (e.didWarnAboutUncachedPromise = !0, console.error("A component was suspended by an uncached promise. Creating promises inside a Client Component or hook is not yet supported, except via a Suspense-compatible library or framework.")), t.then(Sn, Sn), t = n), t._debugInfo === void 0) {
				e = performance.now(), i = t.displayName;
				var a = {
					name: typeof i == "string" ? i : "Promise",
					start: e,
					end: e,
					value: t
				};
				t._debugInfo = [{ awaited: a }], t.status !== "fulfilled" && t.status !== "rejected" && (e = function() {
					a.end = performance.now();
				}, t.then(e, e));
			}
			switch (t.status) {
				case "fulfilled": return t.value;
				case "rejected": throw r = t.reason, oa(r), r === void 0 && !("reason" in t) ? Error("A rejected Promise was passed to React without a `reason` property. React threw a generic error from where the Promise was used to assist in identifying the problematic Promise. Make sure that instrumented Promises correctly set the `reason` property when setting `status` to `'rejected'`.") : r;
				default:
					if (typeof t.status == "string") t.then(Sn, Sn);
					else {
						if (e = pC, e !== null && 100 < e.shellSuspendCounter) throw Error("An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
						e = t, e.status = "pending", e.then(function(e) {
							if (t.status === "pending") {
								var n = t;
								n.status = "fulfilled", n.value = e;
							}
						}, function(e) {
							if (t.status === "pending") {
								var n = t;
								n.status = "rejected", n.reason = e;
							}
						});
					}
					switch (t.status) {
						case "fulfilled": return t.value;
						case "rejected": throw r = t.reason, oa(r), r;
					}
					throw Yb = t, Xb = !0, Jb || r === null || r.alternate !== null || (Kb = r, qb = Error("This library called use() to suspend in a previous render but did not call use() when it finished. This indicates an incorrect use of use(). Learn more: https://react.dev/warnings/conditional-use-of-use")), Hb;
			}
		}
		function ia(e) {
			try {
				return Vb(e);
			} catch (e) {
				throw typeof e == "object" && e && typeof e.then == "function" ? (Yb = e, Xb = !0, Hb) : e;
			}
		}
		function aa() {
			if (Yb === null) throw Error("Expected a suspended thenable. This is a bug in React. Please file an issue.");
			var e = Yb;
			return Yb = null, Xb = !1, e;
		}
		function oa(e) {
			if (e === Hb || e === Wb) throw Error("Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
		}
		function sa(e, t) {
			return e === t ? !0 : e.tag !== t.tag || e.type !== t.type || e.key !== t.key || e.index !== t.index || e.tag === 3 && e.stateNode !== t.stateNode || e.return === null || t.return === null ? !1 : sa(e.return, t.return);
		}
		function ca(e) {
			var t = Y;
			return e != null && (Y = t === null ? e : t.concat(e)), t;
		}
		function la() {
			var e = Y;
			if (e != null) {
				for (var t = e.length - 1; 0 <= t; t--) if (e[t].name != null) {
					var n = e[t].debugTask;
					if (n != null) return n;
				}
			}
			return null;
		}
		function ua(e, t, n) {
			for (var r = Object.keys(e.props), i = 0; i < r.length; i++) {
				var a = r[i];
				if (a !== "children" && a !== "key" && a !== "ref") {
					t === null && (t = Wr(e, n.mode, 0), t._debugInfo = Y, t.return = n), O(t, function(e) {
						console.error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key`, `ref`, and `children` props.", e);
					}, a);
					break;
				}
			}
		}
		function da(e) {
			var t = Qb;
			return Qb += 1, Zb === null && (Zb = ta()), ra(Zb, e, t, null);
		}
		function fa(e, t) {
			t = t.props.ref, e.ref = t === void 0 ? null : t;
		}
		function pa(e, t) {
			throw t.$$typeof === Tm ? Error("A React Element from an older version of React was rendered. This is not supported. It can happen if:\n- Multiple copies of the \"react\" package is used.\n- A library pre-bundled an old copy of \"react\" or \"react/jsx-runtime\".\n- A compiler tries to \"inline\" JSX instead of using the runtime.") : (e = Object.prototype.toString.call(t), Error("Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead."));
		}
		function ma(e, t) {
			var n = la();
			n === null ? pa(e, t) : n.run(pa.bind(null, e, t));
		}
		function ha(e, t) {
			var n = T(e) || "Component";
			nx[n] || (nx[n] = !0, t = t.displayName || t.name || "Component", e.tag === 3 ? console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  root.render(%s)", t, t, t) : console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  <%s>{%s}</%s>", t, t, n, t, n));
		}
		function k(e, t) {
			var n = la();
			n === null ? ha(e, t) : n.run(ha.bind(null, e, t));
		}
		function ga(e, t) {
			var n = T(e) || "Component";
			rx[n] || (rx[n] = !0, t = String(t), e.tag === 3 ? console.error("Symbols are not valid as a React child.\n  root.render(%s)", t) : console.error("Symbols are not valid as a React child.\n  <%s>%s</%s>", n, t, n));
		}
		function _a(e, t) {
			var n = la();
			n === null ? ga(e, t) : n.run(ga.bind(null, e, t));
		}
		function va(e) {
			function t(t, n) {
				if (e) {
					var r = t.deletions;
					r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
				}
			}
			function n(n, r) {
				if (!e) return null;
				for (; r !== null;) t(n, r), r = r.sibling;
				return null;
			}
			function r(e) {
				for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
				return t;
			}
			function i(e, t) {
				return e = Vr(e, t), e.index = 0, e.sibling = null, e;
			}
			function a(t, n, r) {
				return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
			}
			function o(t) {
				return e && t.alternate === null && (t.flags |= 0x8000002), t;
			}
			function s(e, t, n, r) {
				return t === null || t.tag !== 6 ? (t = Kr(n, e.mode, r), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = Y, t) : (t = i(t, n), t.return = e, t._debugInfo = Y, t);
			}
			function c(e, t, n, r) {
				var a = n.type;
				return a === Om ? (t = u(e, t, n.props.children, r, n.key), fa(t, n), ua(n, t, e), t) : t !== null && (t.elementType === a || Ir(t, n) || typeof a == "object" && a && a.$$typeof === Lm && ia(a) === t.type) ? (t = i(t, n.props), fa(t, n), t.return = e, t._debugOwner = n._owner, t._debugInfo = Y, t) : (t = Wr(n, e.mode, r), fa(t, n), t.return = e, t._debugInfo = Y, t);
			}
			function l(e, t, n, r) {
				return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Jr(n, e.mode, r), t.return = e, t._debugInfo = Y, t) : (t = i(t, n.children || []), t.return = e, t._debugInfo = Y, t);
			}
			function u(e, t, n, r, a) {
				return t === null || t.tag !== 7 ? (t = Gr(n, e.mode, r, a), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = Y, t) : (t = i(t, n), t.return = e, t._debugInfo = Y, t);
			}
			function d(e, t, n) {
				if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Kr("" + t, e.mode, n), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = Y, t;
				if (typeof t == "object" && t) {
					switch (t.$$typeof) {
						case Em: return n = Wr(t, e.mode, n), fa(n, t), n.return = e, e = ca(t._debugInfo), n._debugInfo = Y, Y = e, n;
						case Dm: return t = Jr(t, e.mode, n), t.return = e, t._debugInfo = Y, t;
						case Lm:
							var r = ca(t._debugInfo);
							return t = ia(t), e = d(e, t, n), Y = r, e;
					}
					if (Gm(t) || pe(t)) return n = Gr(t, e.mode, n, null), n.return = e, n._debugOwner = e, n._debugTask = e._debugTask, e = ca(t._debugInfo), n._debugInfo = Y, Y = e, n;
					if (typeof t.then == "function") return r = ca(t._debugInfo), e = d(e, da(t), n), Y = r, e;
					if (t.$$typeof === Mm) return d(e, Ci(e, t), n);
					ma(e, t);
				}
				return typeof t == "function" && k(e, t), typeof t == "symbol" && _a(e, t), null;
			}
			function p(e, t, n, r) {
				var i = t === null ? null : t.key;
				if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? s(e, t, "" + n, r) : null;
				if (typeof n == "object" && n) {
					switch (n.$$typeof) {
						case Em: return n.key === i ? (i = ca(n._debugInfo), e = c(e, t, n, r), Y = i, e) : null;
						case Dm: return n.key === i ? l(e, t, n, r) : null;
						case Lm: return i = ca(n._debugInfo), n = ia(n), e = p(e, t, n, r), Y = i, e;
					}
					if (Gm(n) || pe(n)) return i === null ? (i = ca(n._debugInfo), e = u(e, t, n, r, null), Y = i, e) : null;
					if (typeof n.then == "function") return i = ca(n._debugInfo), e = p(e, t, da(n), r), Y = i, e;
					if (n.$$typeof === Mm) return p(e, t, Ci(e, n), r);
					ma(e, n);
				}
				return typeof n == "function" && k(e, n), typeof n == "symbol" && _a(e, n), null;
			}
			function m(e, t, n, r, i) {
				if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, s(t, e, "" + r, i);
				if (typeof r == "object" && r) {
					switch (r.$$typeof) {
						case Em: return n = e.get(r.key === null ? n : r.key) || null, e = ca(r._debugInfo), t = c(t, n, r, i), Y = e, t;
						case Dm: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
						case Lm:
							var a = ca(r._debugInfo);
							return r = ia(r), t = m(e, t, n, r, i), Y = a, t;
					}
					if (Gm(r) || pe(r)) return n = e.get(n) || null, e = ca(r._debugInfo), t = u(t, n, r, i, null), Y = e, t;
					if (typeof r.then == "function") return a = ca(r._debugInfo), t = m(e, t, n, da(r), i), Y = a, t;
					if (r.$$typeof === Mm) return m(e, t, n, Ci(t, r), i);
					ma(t, r);
				}
				return typeof r == "function" && k(t, r), typeof r == "symbol" && _a(t, r), null;
			}
			function g(e, t, n, r) {
				if (typeof n != "object" || !n) return r;
				switch (n.$$typeof) {
					case Em:
					case Dm:
						f(e, t, n);
						var i = n.key;
						if (typeof i != "string") break;
						if (r === null) {
							r = /* @__PURE__ */ new Set(), r.add(i);
							break;
						}
						if (!r.has(i)) {
							r.add(i);
							break;
						}
						O(t, function() {
							console.error("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.", i);
						});
						break;
					case Lm: n = ia(n), g(e, t, n, r);
				}
				return r;
			}
			function _(i, o, s, c) {
				for (var l = null, u = null, f = null, h = o, _ = o = 0, v = null; h !== null && _ < s.length; _++) {
					h.index > _ ? (v = h, h = null) : v = h.sibling;
					var y = p(i, h, s[_], c);
					if (y === null) {
						h === null && (h = v);
						break;
					}
					l = g(i, y, s[_], l), e && h && y.alternate === null && t(i, h), o = a(y, o, _), f === null ? u = y : f.sibling = y, f = y, h = v;
				}
				if (_ === s.length) return n(i, h), K && Xr(i, _), u;
				if (h === null) {
					for (; _ < s.length; _++) h = d(i, s[_], c), h !== null && (l = g(i, h, s[_], l), o = a(h, o, _), f === null ? u = h : f.sibling = h, f = h);
					return K && Xr(i, _), u;
				}
				for (h = r(h); _ < s.length; _++) v = m(h, i, _, s[_], c), v !== null && (l = g(i, v, s[_], l), e && (y = v.alternate, y !== null && h.delete(y.key === null ? _ : y.key)), o = a(v, o, _), f === null ? u = v : f.sibling = v, f = v);
				return e && h.forEach(function(e) {
					return t(i, e);
				}), K && Xr(i, _), u;
			}
			function v(i, o, s, c) {
				if (s == null) throw Error("An iterable object provided no iterator.");
				for (var l = null, u = null, f = o, h = o = 0, _ = null, v = null, y = s.next(); f !== null && !y.done; h++, y = s.next()) {
					f.index > h ? (_ = f, f = null) : _ = f.sibling;
					var b = p(i, f, y.value, c);
					if (b === null) {
						f === null && (f = _);
						break;
					}
					v = g(i, b, y.value, v), e && f && b.alternate === null && t(i, f), o = a(b, o, h), u === null ? l = b : u.sibling = b, u = b, f = _;
				}
				if (y.done) return n(i, f), K && Xr(i, h), l;
				if (f === null) {
					for (; !y.done; h++, y = s.next()) f = d(i, y.value, c), f !== null && (v = g(i, f, y.value, v), o = a(f, o, h), u === null ? l = f : u.sibling = f, u = f);
					return K && Xr(i, h), l;
				}
				for (f = r(f); !y.done; h++, y = s.next()) _ = m(f, i, h, y.value, c), _ !== null && (v = g(i, _, y.value, v), e && (y = _.alternate, y !== null && f.delete(y.key === null ? h : y.key)), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _);
				return e && f.forEach(function(e) {
					return t(i, e);
				}), K && Xr(i, h), l;
			}
			function y(e, r, a, s) {
				if (typeof a == "object" && a && a.type === Om && a.key === null && a.props.ref === void 0 && (ua(a, null, e), a = a.props.children), typeof a == "object" && a) {
					switch (a.$$typeof) {
						case Em:
							var c = ca(a._debugInfo);
							e: {
								for (var l = a.key; r !== null;) {
									if (r.key === l) {
										if (l = a.type, l === Om) {
											if (r.tag === 7) {
												n(e, r.sibling), s = i(r, a.props.children), fa(s, a), s.return = e, s._debugOwner = a._owner, s._debugInfo = Y, ua(a, s, e), e = s;
												break e;
											}
										} else if (r.elementType === l || Ir(r, a) || typeof l == "object" && l && l.$$typeof === Lm && ia(l) === r.type) {
											n(e, r.sibling), s = i(r, a.props), fa(s, a), s.return = e, s._debugOwner = a._owner, s._debugInfo = Y, e = s;
											break e;
										}
										n(e, r);
										break;
									}
									t(e, r), r = r.sibling;
								}
								a.type === Om ? (s = Gr(a.props.children, e.mode, s, a.key), fa(s, a), s.return = e, s._debugOwner = e, s._debugTask = e._debugTask, s._debugInfo = Y, ua(a, s, e), e = s) : (s = Wr(a, e.mode, s), fa(s, a), s.return = e, s._debugInfo = Y, e = s);
							}
							return e = o(e), Y = c, e;
						case Dm:
							e: {
								for (c = a, a = c.key; r !== null;) {
									if (r.key === a) {
										if (r.tag === 4 && r.stateNode.containerInfo === c.containerInfo && r.stateNode.implementation === c.implementation) {
											n(e, r.sibling), s = i(r, c.children || []), s.return = e, e = s;
											break e;
										}
										n(e, r);
										break;
									}
									t(e, r), r = r.sibling;
								}
								s = Jr(c, e.mode, s), s.return = e, e = s;
							}
							return o(e);
						case Lm: return c = ca(a._debugInfo), a = ia(a), e = y(e, r, a, s), Y = c, e;
					}
					if (Gm(a)) return _(e, r, a, s);
					if (pe(a)) {
						if (c = a, a = pe(c), typeof a != "function") throw Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
						return l = a.call(c), l === c ? (e.tag !== 0 || Object.prototype.toString.call(e.type) !== "[object GeneratorFunction]" || Object.prototype.toString.call(l) !== "[object Generator]") && (ex || console.error("Using Iterators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. You can also use an Iterable that can iterate multiple times over the same items."), ex = !0) : c.entries !== a || $b || (console.error("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), $b = !0), v(e, r, l, s);
					}
					if (typeof a.then == "function") return c = ca(a._debugInfo), e = y(e, r, da(a), s), Y = c, e;
					if (a.$$typeof === Mm) return y(e, r, Ci(e, a), s);
					ma(e, a);
				}
				return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (c = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), s = i(r, c), s.return = e, e = s) : (n(e, r), s = Kr(c, e.mode, s), s.return = e, s._debugOwner = e, s._debugTask = e._debugTask, s._debugInfo = Y, e = s), o(e)) : (typeof a == "function" && k(e, a), typeof a == "symbol" && _a(e, a), n(e, r));
			}
			return function(e, t, n, r) {
				var i = Y;
				Y = null;
				try {
					Qb = 0;
					var a = y(e, t, n, r);
					return Zb = null, a;
				} catch (t) {
					if (t === Hb || t === Wb) throw t;
					var o = h(29, t, null, e.mode);
					o.lanes = r, o.return = e;
					var s = o._debugInfo = Y;
					if (o._debugOwner = e._debugOwner, o._debugTask = e._debugTask, s != null) {
						for (var c = s.length - 1; 0 <= c; c--) if (typeof s[c].stack == "string") {
							o._debugOwner = s[c], o._debugTask = s[c].debugTask;
							break;
						}
					}
					return o;
				} finally {
					Y = i;
				}
			};
		}
		function ya(e, t) {
			var n = Gm(e);
			return e = !n && typeof pe(e) == "function", n || e ? (n = n ? "array" : "iterable", console.error("A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>", n, t, n), !1) : !0;
		}
		function ba(e) {
			e.updateQueue = {
				baseState: e.memoizedState,
				firstBaseUpdate: null,
				lastBaseUpdate: null,
				shared: {
					pending: null,
					lanes: 0,
					hiddenCallbacks: null
				},
				callbacks: null
			};
		}
		function xa(e, t) {
			e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
				baseState: e.baseState,
				firstBaseUpdate: e.firstBaseUpdate,
				lastBaseUpdate: e.lastBaseUpdate,
				shared: e.shared,
				callbacks: null
			});
		}
		function Sa(e) {
			return {
				lane: e,
				tag: ox,
				payload: null,
				callback: null,
				next: null
			};
		}
		function Ca(e, t, n) {
			var r = e.updateQueue;
			if (r === null) return null;
			if (r = r.shared, fx === r && !dx) {
				var i = T(e);
				console.error("An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback.\n\nPlease update the following component: %s", i), dx = !0;
			}
			return (fC & rC) === nC ? (Ar(e, r, t, n), Pr(e)) : (i = r.pending, i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Pr(e), Nr(e, null, n), t);
		}
		function wa(e, t, n) {
			if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, et(e, n);
			}
		}
		function Ta(e, t) {
			var n = e.updateQueue, r = e.alternate;
			if (r !== null && (r = r.updateQueue, n === r)) {
				var i = null, a = null;
				if (n = n.firstBaseUpdate, n !== null) {
					do {
						var o = {
							lane: n.lane,
							tag: n.tag,
							payload: n.payload,
							callback: null,
							next: null
						};
						a === null ? i = a = o : a = a.next = o, n = n.next;
					} while (n !== null);
					a === null ? i = a = t : a = a.next = t;
				} else i = a = t;
				n = {
					baseState: r.baseState,
					firstBaseUpdate: i,
					lastBaseUpdate: a,
					shared: r.shared,
					callbacks: r.callbacks
				}, e.updateQueue = n;
			} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
		}
		function Ea() {
			if (px) {
				var e = ub;
				if (e !== null) throw e;
			}
		}
		function Da(e, t, n, r) {
			px = !1;
			var i = e.updateQueue;
			ux = !1, fx = i.shared;
			var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
			if (s !== null) {
				i.shared.pending = null;
				var c = s, l = c.next;
				c.next = null, o === null ? a = l : o.next = l, o = c;
				var u = e.alternate;
				u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
			}
			if (a !== null) {
				var d = i.baseState;
				o = 0, u = l = c = null, s = a;
				do {
					var f = s.lane & -536870913, p = f !== s.lane;
					if (p ? ($ & f) === f : (r & f) === f) {
						f !== 0 && f === lb && (px = !0), u !== null && (u = u.next = {
							lane: 0,
							tag: s.tag,
							payload: s.payload,
							callback: null,
							next: null
						});
						e: {
							f = e;
							var m = s, h = t, g = n;
							switch (m.tag) {
								case sx:
									if (m = m.payload, typeof m == "function") {
										py = !0;
										var _ = m.call(g, d, h);
										if (f.mode & Vv) {
											He(!0);
											try {
												m.call(g, d, h);
											} finally {
												He(!1);
											}
										}
										py = !1, d = _;
										break e;
									}
									d = m;
									break e;
								case lx: f.flags = f.flags & -65537 | 128;
								case ox:
									if (_ = m.payload, typeof _ == "function") {
										if (py = !0, m = _.call(g, d, h), f.mode & Vv) {
											He(!0);
											try {
												_.call(g, d, h);
											} finally {
												He(!1);
											}
										}
										py = !1;
									} else m = _;
									if (m == null) break e;
									d = B({}, d, m);
									break e;
								case cx: ux = !0;
							}
						}
						f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
					} else p = {
						lane: f,
						tag: s.tag,
						payload: s.payload,
						callback: s.callback,
						next: null
					}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
					if (s = s.next, s === null) {
						if (s = i.shared.pending, s === null) break;
						p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
					}
				} while (1);
				u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), jC |= o, e.lanes = o, e.memoizedState = d;
			}
			fx = null;
		}
		function Oa(e, t) {
			if (typeof e != "function") throw Error("Invalid argument passed as callback. Expected a function. Instead received: " + e);
			e.call(t);
		}
		function ka(e, t) {
			var n = e.shared.hiddenCallbacks;
			if (n !== null) for (e.shared.hiddenCallbacks = null, e = 0; e < n.length; e++) Oa(n[e], t);
		}
		function Aa(e, t) {
			var n = e.callbacks;
			if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Oa(n[e], t);
		}
		function ja(e, t) {
			var n = kC;
			ve(hx, n, e), ve(mx, t, e), kC = n | t.baseLanes;
		}
		function Ma(e) {
			ve(hx, kC, e), ve(mx, mx.current, e);
		}
		function Na(e) {
			kC = hx.current, _e(mx, e), _e(hx, e);
		}
		function Pa(e) {
			var t = e.alternate;
			ve(bx, bx.current & vx, e), ve(gx, e, e), _x === null && (t === null || mx.current !== null || t.memoizedState !== null) && (_x = e);
		}
		function Fa(e) {
			ve(bx, bx.current, e), ve(gx, e, e), _x === null && (_x = e);
		}
		function Ia(e) {
			e.tag === 22 ? (ve(bx, bx.current, e), ve(gx, e, e), _x === null && (_x = e)) : La(e);
		}
		function La(e) {
			ve(bx, bx.current, e), ve(gx, gx.current, e);
		}
		function Ra(e) {
			_e(gx, e), _x === e && (_x = null), _e(bx, e);
		}
		function za(e, t) {
			ve(gx, gx.current, e), ve(bx, t, e);
		}
		function Ba(e) {
			_e(bx, e), _e(gx, e), _x === e && (_x = null);
		}
		function Va(e) {
			for (var t = e; t !== null;) {
				if (t.tag === 13) {
					var n = t.memoizedState;
					if (n !== null && (n = n.dehydrated, n === null || z(n) || tp(n))) return t;
				} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
					if (t.flags & 128) return t;
				} else if (t.child !== null) {
					t.child.return = t, t = t.child;
					continue;
				}
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return null;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
			return null;
		}
		function A() {
			var e = Z;
			Hx === null ? Hx = [e] : Hx.push(e);
		}
		function j() {
			var e = Z;
			if (Hx !== null && (Ux++, Hx[Ux] !== e)) {
				var t = T(X);
				if (!Dx.has(t) && (Dx.add(t), Hx !== null)) {
					for (var n = "", r = 0; r <= Ux; r++) {
						var i = Hx[r], a = r === Ux ? e : i;
						for (i = r + 1 + ". " + i; 30 > i.length;) i += " ";
						i += a + "\n", n += i;
					}
					console.error("React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://react.dev/link/rules-of-hooks\n\n   Previous render            Next render\n   ------------------------------------------------------\n%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n", t, n);
				}
			}
		}
		function Ha(e) {
			e == null || Gm(e) || console.error("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.", Z, typeof e);
		}
		function Ua() {
			var e = T(X);
			Ax.has(e) || (Ax.add(e), console.error("ReactDOM.useFormState has been renamed to React.useActionState. Please update %s to use React.useActionState.", e));
		}
		function Wa() {
			throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.");
		}
		function Ga(e, t) {
			if (Wx) return !1;
			if (t === null) return console.error("%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.", Z), !1;
			e.length !== t.length && console.error("The final argument passed to %s changed size between renders. The order and size of this array must remain constant.\n\nPrevious: %s\nIncoming: %s", Z, "[" + t.join(", ") + "]", "[" + e.join(", ") + "]");
			for (var n = 0; n < t.length && n < e.length; n++) if (!G_(e[n], t[n])) return !1;
			return !0;
		}
		function Ka(e, t, n, r, i, a) {
			jx = a, X = t, Hx = e === null ? null : e._debugHookTypes, Ux = -1, Wx = e !== null && e.type !== t.type, (Object.prototype.toString.call(n) === "[object AsyncFunction]" || Object.prototype.toString.call(n) === "[object AsyncGeneratorFunction]") && (a = T(X), kx.has(a) || (kx.add(a), console.error("%s is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.", a === null ? "An unknown Component" : "<" + a + ">"))), t.memoizedState = null, t.updateQueue = null, t.lanes = 0, V.H = e !== null && e.memoizedState !== null ? Jx : Hx === null ? Kx : qx, Ix = a = (t.mode & Vv) !== W;
			var o = Tb(n, r, i);
			if (Ix = !1, Fx && (o = Ja(t, n, r, i)), a) {
				He(!0);
				try {
					o = Ja(t, n, r, i);
				} finally {
					He(!1);
				}
			}
			return qa(e, t), o;
		}
		function qa(e, t) {
			t._debugHookTypes = Hx, t.dependencies === null ? zx !== null && (t.dependencies = {
				lanes: 0,
				firstContext: null,
				_debugThenableState: zx
			}) : t.dependencies._debugThenableState = zx;
			var n = zx;
			if (Kb !== null && sa(Kb, t) && (n !== null || qb === null || Jb || (Jb = !0, console.error(qb)), qb = Kb = null), V.H = Gx, n = Mx !== null && Mx.next !== null, jx = 0, Hx = Z = Nx = Mx = X = null, Ux = -1, e !== null && (e.flags & 0x47f00000) != (t.flags & 0x47f00000) && console.error("Internal React error: Expected static flag was missing. Please notify the React team."), Px = !1, Rx = 0, zx = null, n) throw Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
			e === null || mS || (e = e.dependencies, e !== null && bi(e) && (mS = !0)), Xb ? (Xb = !1, e = !0) : e = !1, e && (t = T(t) || "Unknown", Ox.has(t) || kx.has(t) || (Ox.add(t), console.error("`use` was called from inside a try/catch block. This is not allowed and can lead to unexpected behavior. To handle errors triggered by `use`, wrap your component in a error boundary.")));
		}
		function Ja(e, t, n, r) {
			X = e;
			var i = 0;
			do {
				if (Fx && (zx = null), Rx = 0, Fx = !1, i >= Vx) throw Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
				if (i += 1, Wx = !1, Nx = Mx = null, e.updateQueue != null) {
					var a = e.updateQueue;
					a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
				}
				Ux = -1, V.H = Yx, a = Tb(t, n, r);
			} while (Fx);
			return a;
		}
		function Ya() {
			var e = V.H, t = e.useState()[0];
			return t = typeof t.then == "function" ? to(t) : t, e = e.useState()[0], (Mx === null ? null : Mx.memoizedState) !== e && (X.flags |= 1024), t;
		}
		function Xa() {
			var e = Lx !== 0;
			return Lx = 0, e;
		}
		function Za(e, t, n) {
			t.updateQueue = e.updateQueue, t.flags = (t.mode & Hv) === W ? t.flags & -2053 : t.flags & -805308421, e.lanes &= ~n;
		}
		function Qa(e) {
			if (Px) {
				for (e = e.memoizedState; e !== null;) {
					var t = e.queue;
					t !== null && (t.pending = null), e = e.next;
				}
				Px = !1;
			}
			jx = 0, Hx = Nx = Mx = X = null, Ux = -1, Z = null, Fx = !1, Rx = Lx = 0, zx = null;
		}
		function $a() {
			var e = {
				memoizedState: null,
				baseState: null,
				baseQueue: null,
				queue: null,
				next: null
			};
			return Nx === null ? X.memoizedState = Nx = e : Nx = Nx.next = e, Nx;
		}
		function M() {
			if (Mx === null) {
				var e = X.alternate;
				e = e === null ? null : e.memoizedState;
			} else e = Mx.next;
			var t = Nx === null ? X.memoizedState : Nx.next;
			if (t !== null) Nx = t, Mx = e;
			else {
				if (e === null) throw X.alternate === null ? Error("Update hook called on initial render. This is likely a bug in React. Please file an issue.") : Error("Rendered more hooks than during the previous render.");
				Mx = e, e = {
					memoizedState: Mx.memoizedState,
					baseState: Mx.baseState,
					baseQueue: Mx.baseQueue,
					queue: Mx.queue,
					next: null
				}, Nx === null ? X.memoizedState = Nx = e : Nx = Nx.next = e;
			}
			return Nx;
		}
		function eo() {
			return {
				lastEffect: null,
				events: null,
				stores: null,
				memoCache: null
			};
		}
		function to(e) {
			var t = Rx;
			return Rx += 1, zx === null && (zx = ta()), e = ra(zx, e, t, X), t = X, (Nx === null ? t.memoizedState : Nx.next) === null && (t = t.alternate, V.H = t !== null && t.memoizedState !== null ? Jx : Kx), e;
		}
		function no(e) {
			if (typeof e == "object" && e) {
				if (typeof e.then == "function") return to(e);
				if (e.$$typeof === Hm) return;
				if (e.$$typeof === Mm) return Si(e);
			}
			throw Error("An unsupported type was passed to use(): " + String(e));
		}
		function ro(e) {
			var t = null, n = X.updateQueue;
			if (n !== null && (t = n.memoCache), t == null) {
				var r = X.alternate;
				r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
					data: r.data.map(function(e) {
						return e.slice();
					}),
					index: 0
				})));
			}
			if (t ??= {
				data: [],
				index: 0
			}, n === null && (n = eo(), X.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0 || Wx) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = Bm;
			else n.length !== e && console.error("Expected a constant size argument for each invocation of useMemoCache. The previous cache was allocated with size %s but size %s was requested.", n.length, e);
			return t.index++, n;
		}
		function io(e, t) {
			return typeof t == "function" ? t(e) : t;
		}
		function ao(e, t, n) {
			var r = $a();
			if (n !== void 0) {
				var i = n(t);
				if (Ix) {
					He(!0);
					try {
						n(t);
					} finally {
						He(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ps.bind(null, X, e), [r.memoizedState, e];
		}
		function oo(e) {
			return so(M(), Mx, e);
		}
		function so(e, t, n) {
			var r = e.queue;
			if (r === null) throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
			r.lastRenderedReducer = n;
			var i = e.baseQueue, a = r.pending;
			if (a !== null) {
				if (i !== null) {
					var o = i.next;
					i.next = a.next, a.next = o;
				}
				t.baseQueue !== i && console.error("Internal error: Expected work-in-progress queue to be a clone. This is a bug in React."), t.baseQueue = i = a, r.pending = null;
			}
			if (a = e.baseState, i === null) e.memoizedState = a;
			else {
				t = i.next;
				var s = o = null, c = null, l = t, u = !1;
				do {
					var d = l.lane & -536870913;
					if (d === l.lane ? (jx & d) === d : ($ & d) === d) {
						var f = l.revertLane;
						if (f === 0) c !== null && (c = c.next = {
							lane: 0,
							revertLane: 0,
							gesture: null,
							action: l.action,
							hasEagerState: l.hasEagerState,
							eagerState: l.eagerState,
							next: null
						}), d === lb && (u = !0);
						else if ((jx & f) === f) {
							l = l.next, f === lb && (u = !0);
							continue;
						} else d = {
							lane: 0,
							revertLane: l.revertLane,
							gesture: null,
							action: l.action,
							hasEagerState: l.hasEagerState,
							eagerState: l.eagerState,
							next: null
						}, c === null ? (s = c = d, o = a) : c = c.next = d, X.lanes |= f, jC |= f;
						d = l.action, Ix && n(a, d), a = l.hasEagerState ? l.eagerState : n(a, d);
					} else f = {
						lane: d,
						revertLane: l.revertLane,
						gesture: l.gesture,
						action: l.action,
						hasEagerState: l.hasEagerState,
						eagerState: l.eagerState,
						next: null
					}, c === null ? (s = c = f, o = a) : c = c.next = f, X.lanes |= d, jC |= d;
					l = l.next;
				} while (l !== null && l !== t);
				if (c === null ? o = a : c.next = s, !G_(a, e.memoizedState) && (mS = !0, u && (n = ub, n !== null))) throw n;
				e.memoizedState = a, e.baseState = o, e.baseQueue = c, r.lastRenderedState = a;
			}
			return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
		}
		function co(e) {
			var t = M(), n = t.queue;
			if (n === null) throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
			n.lastRenderedReducer = e;
			var r = n.dispatch, i = n.pending, a = t.memoizedState;
			if (i !== null) {
				n.pending = null;
				var o = i = i.next;
				do
					a = e(a, o.action), o = o.next;
				while (o !== i);
				G_(a, t.memoizedState) || (mS = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
			}
			return [a, r];
		}
		function lo(e, t, n) {
			var r = X, i = $a();
			if (K) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				var a = n();
				Ex || a === n() || (console.error("The result of getServerSnapshot should be cached to avoid an infinite loop"), Ex = !0);
			} else {
				if (a = t(), Ex || (n = t(), G_(a, n) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), Ex = !0)), pC === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				$ & 127 || fo(r, t, a);
			}
			return i.memoizedState = a, n = {
				value: a,
				getSnapshot: t
			}, i.queue = n, zo(mo.bind(null, r, n, e), [e]), r.flags |= 2048, Fo(Sx | Tx, { destroy: void 0 }, po.bind(null, r, n, a, t), null), a;
		}
		function uo(e, t, n) {
			var r = X, i = M(), a = K;
			if (a) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				n = n();
			} else if (n = t(), !Ex) {
				var o = t();
				G_(n, o) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), Ex = !0);
			}
			if ((o = !G_((Mx || i).memoizedState, n)) && (i.memoizedState = n, mS = !0), i = i.queue, Ro(2048, Tx, mo.bind(null, r, i, e), [e]), e = i.getSnapshot !== t || o || Nx !== null && (Nx.memoizedState.tag & Sx) !== xx, Fo(e ? Sx | Tx : Tx, { destroy: void 0 }, po.bind(null, r, i, n, t), null), e) {
				if (r.flags |= 2048, pC === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				a || jx & 127 || fo(r, t, n);
			}
			return n;
		}
		function fo(e, t, n) {
			e.flags |= 16384, e = {
				getSnapshot: t,
				value: n
			}, t = X.updateQueue, t === null ? (t = eo(), X.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
		}
		function po(e, t, n, r) {
			t.value = n, t.getSnapshot = r, ho(t) && go(e);
		}
		function mo(e, t, n) {
			return n(function() {
				ho(t) && (Ai(2, "updateSyncExternalStore()", e), go(e));
			});
		}
		function ho(e) {
			var t = e.getSnapshot;
			e = e.value;
			try {
				var n = t();
				return !G_(e, n);
			} catch {
				return !0;
			}
		}
		function go(e) {
			var t = Mr(e, 2);
			t !== null && iu(t, e, 2);
		}
		function _o(e) {
			var t = $a();
			if (typeof e == "function") {
				var n = e;
				if (e = n(), Ix) {
					He(!0);
					try {
						n();
					} finally {
						He(!1);
					}
				}
			}
			return t.memoizedState = t.baseState = e, t.queue = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: io,
				lastRenderedState: e
			}, t;
		}
		function vo(e) {
			e = _o(e);
			var t = e.queue, n = ms.bind(null, X, t);
			return t.dispatch = n, [e.memoizedState, n];
		}
		function yo(e) {
			var t = $a();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = gs.bind(null, X, !0, n), n.dispatch = t, [e, t];
		}
		function bo(e, t) {
			return xo(M(), Mx, e, t);
		}
		function xo(e, t, n, r) {
			return e.baseState = n, so(e, Mx, typeof r == "function" ? r : io);
		}
		function So(e, t) {
			var n = M();
			return Mx === null ? (n.baseState = e, [e, n.queue.dispatch]) : xo(n, Mx, e, t);
		}
		function Co(e, t, n, r, i) {
			if (_s(e)) throw Error("Cannot update action state while rendering.");
			if (e = t.action, e !== null) {
				var a = {
					payload: i,
					action: e,
					next: null,
					isTransition: !0,
					status: "pending",
					value: null,
					reason: null,
					listeners: [],
					then: function(e) {
						a.listeners.push(e);
					}
				};
				V.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, wo(t, a)) : (a.next = n.next, t.pending = n.next = a);
			}
		}
		function wo(e, t) {
			var n = t.action, r = t.payload, i = e.state;
			if (t.isTransition) {
				var a = V.T, o = {};
				o.types = a === null ? null : a.types, o._updatedFibers = /* @__PURE__ */ new Set(), V.T = o;
				try {
					var s = n(i, r), c = V.S;
					c !== null && c(o, s), To(e, t, s);
				} catch (n) {
					Do(e, t, n);
				} finally {
					a !== null && o.types !== null && (a.types !== null && a.types !== o.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), a.types = o.types), V.T = a, a === null && o._updatedFibers && (e = o._updatedFibers.size, o._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
				}
			} else try {
				o = n(i, r), To(e, t, o);
			} catch (n) {
				Do(e, t, n);
			}
		}
		function To(e, t, n) {
			typeof n == "object" && n && typeof n.then == "function" ? (V.asyncTransitions++, n.then(ts, ts), n.then(function(n) {
				Eo(e, t, n);
			}, function(n) {
				return Do(e, t, n);
			}), t.isTransition || console.error("An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an `action` or `formAction` prop.")) : Eo(e, t, n);
		}
		function Eo(e, t, n) {
			t.status = "fulfilled", t.value = n, Oo(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, wo(e, n)));
		}
		function Do(e, t, n) {
			var r = e.pending;
			if (e.pending = null, r !== null) {
				r = r.next;
				do
					t.status = "rejected", t.reason = n, Oo(t), t = t.next;
				while (t !== r);
			}
			e.action = null;
		}
		function Oo(e) {
			e = e.listeners;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
		function ko(e, t) {
			return t;
		}
		function Ao(e, t) {
			if (K) {
				var n = pC.formState;
				if (n !== null) {
					e: {
						var r = X;
						if (K) {
							if (ny) {
								t: {
									for (var i = ny, a = oy; i.nodeType !== 8;) if (!a || (i = rp(i.nextSibling), i === null)) {
										i = null;
										break t;
									}
									a = i.data, i = a === pT || a === mT ? i : null;
								}
								if (i) {
									ny = rp(i.nextSibling), r = i.data === pT;
									break e;
								}
							}
							oi(r);
						}
						r = !1;
					}
					r && (t = n[0]);
				}
			}
			return n = $a(), n.memoizedState = n.baseState = t, r = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ko,
				lastRenderedState: t
			}, n.queue = r, n = ms.bind(null, X, r), r.dispatch = n, r = _o(!1), a = gs.bind(null, X, !1, r.queue), r = $a(), i = {
				state: t,
				dispatch: null,
				action: e,
				pending: null
			}, r.queue = i, n = Co.bind(null, X, i, a, n), i.dispatch = n, r.memoizedState = e, [
				t,
				n,
				!1
			];
		}
		function jo(e) {
			return Mo(M(), Mx, e);
		}
		function Mo(e, t, n) {
			if (t = so(e, t, ko)[0], e = oo(io)[0], typeof t == "object" && t && typeof t.then == "function") try {
				var r = to(t);
			} catch (e) {
				throw e === Hb ? Wb : e;
			}
			else r = t;
			t = M();
			var i = t.queue, a = i.dispatch;
			return n !== t.memoizedState && (X.flags |= 2048, Fo(Sx | Tx, { destroy: void 0 }, No.bind(null, i, n), null)), [
				r,
				a,
				e
			];
		}
		function No(e, t) {
			e.action = t;
		}
		function Po(e) {
			var t = M(), n = Mx;
			if (n !== null) return Mo(t, n, e);
			M(), t = t.memoizedState, n = M();
			var r = n.queue.dispatch;
			return n.memoizedState = e, [
				t,
				r,
				!1
			];
		}
		function Fo(e, t, n, r) {
			return e = {
				tag: e,
				create: n,
				deps: r,
				inst: t,
				next: null
			}, t = X.updateQueue, t === null && (t = eo(), X.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
		}
		function Io(e) {
			var t = $a();
			return e = { current: e }, t.memoizedState = e;
		}
		function Lo(e, t, n, r) {
			var i = $a();
			X.flags |= e, i.memoizedState = Fo(Sx | t, { destroy: void 0 }, n, r === void 0 ? null : r);
		}
		function Ro(e, t, n, r) {
			var i = M();
			r = r === void 0 ? null : r;
			var a = i.memoizedState.inst;
			Mx !== null && r !== null && Ga(r, Mx.memoizedState.deps) ? i.memoizedState = Fo(t, a, n, r) : (X.flags |= e, i.memoizedState = Fo(Sx | t, a, n, r));
		}
		function zo(e, t) {
			(X.mode & Hv) === W ? Lo(8390656, Tx, e, t) : Lo(545261568, Tx, e, t);
		}
		function Bo(e) {
			X.flags |= 4;
			var t = X.updateQueue;
			if (t === null) t = eo(), X.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}
		function Vo(e) {
			var t = $a(), n = { impl: e };
			return t.memoizedState = n, function() {
				if ((fC & rC) !== nC) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return n.impl.apply(void 0, arguments);
			};
		}
		function Ho(e) {
			var t = M().memoizedState;
			return Bo({
				ref: t,
				nextImpl: e
			}), function() {
				if ((fC & rC) !== nC) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return t.impl.apply(void 0, arguments);
			};
		}
		function Uo(e, t) {
			var n = 4194308;
			return (X.mode & Hv) !== W && (n |= 268435456), Lo(n, wx, e, t);
		}
		function Wo(e, t) {
			if (typeof t == "function") {
				e = e();
				var n = t(e);
				return function() {
					typeof n == "function" ? n() : t(null);
				};
			}
			if (t != null) return t.hasOwnProperty("current") || console.error("Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.", "an object with keys {" + Object.keys(t).join(", ") + "}"), e = e(), t.current = e, function() {
				t.current = null;
			};
		}
		function Go(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]);
			var r = 4194308;
			(X.mode & Hv) !== W && (r |= 268435456), Lo(r, wx, Wo.bind(null, t, e), n);
		}
		function Ko(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]), Ro(4, wx, Wo.bind(null, t, e), n);
		}
		function qo(e, t) {
			return $a().memoizedState = [e, t === void 0 ? null : t], e;
		}
		function Jo(e, t) {
			var n = M();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			return t !== null && Ga(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
		}
		function Yo(e, t) {
			var n = $a();
			t = t === void 0 ? null : t;
			var r = e();
			if (Ix) {
				He(!0);
				try {
					e();
				} finally {
					He(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		}
		function Xo(e, t) {
			var n = M();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			if (t !== null && Ga(t, r[1])) return r[0];
			if (r = e(), Ix) {
				He(!0);
				try {
					e();
				} finally {
					He(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		}
		function N(e, t) {
			return $o($a(), e, t);
		}
		function Zo(e, t) {
			return es(M(), Mx.memoizedState, e, t);
		}
		function Qo(e, t) {
			var n = M();
			return Mx === null ? $o(n, e, t) : es(n, Mx.memoizedState, e, t);
		}
		function $o(e, t, n) {
			return n === void 0 || jx & 0x40000000 && !($ & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = nu(), X.lanes |= e, jC |= e, n);
		}
		function es(e, t, n, r) {
			return G_(n, t) ? n : mx.current === null ? !(jx & 106) || jx & 0x40000000 && !($ & 261930) ? (mS = !0, e.memoizedState = n) : (e = nu(), X.lanes |= e, jC |= e, t) : (e = $o(e, n, r), G_(e, t) || (mS = !0), e);
		}
		function ts() {
			V.asyncTransitions--;
		}
		function ns(e, t, n, r, i) {
			var a = Km.p;
			Km.p = a !== 0 && a < Bh ? a : Bh;
			var o = V.T, s = {};
			s.types = o === null ? null : o.types, s._updatedFibers = /* @__PURE__ */ new Set(), V.T = s, gs(e, !1, t, n);
			try {
				var c = i(), l = V.S;
				if (l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function") {
					V.asyncTransitions++, c.then(ts, ts);
					var u = Zi(c, r);
					hs(e, t, u, tu(e));
				} else hs(e, t, r, tu(e));
			} catch (n) {
				hs(e, t, {
					then: function() {},
					status: "rejected",
					reason: n
				}, tu(e));
			} finally {
				Km.p = a, o !== null && s.types !== null && (o.types !== null && o.types !== s.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), o.types = s.types), V.T = o, o === null && s._updatedFibers && (e = s._updatedFibers.size, s._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
			}
		}
		function rs(e, t, n, r) {
			if (e.tag !== 5) throw Error("Expected the form instance to be a HostComponent. This is a bug in React.");
			var i = is(e).queue;
			ji(e), ns(e, i, t, QT, n === null ? u : function() {
				return as(e), n(r);
			});
		}
		function is(e) {
			var t = e.memoizedState;
			if (t !== null) return t;
			t = {
				memoizedState: QT,
				baseState: QT,
				baseQueue: null,
				queue: {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: io,
					lastRenderedState: QT
				},
				next: null
			};
			var n = {};
			return t.next = {
				memoizedState: n,
				baseState: n,
				baseQueue: null,
				queue: {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: io,
					lastRenderedState: n
				},
				next: null
			}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
		}
		function as(e) {
			V.T === null && console.error("requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition.");
			var t = is(e);
			t.next === null && (t = e.alternate.memoizedState), hs(e, t.next.queue, {}, tu(e));
		}
		function os() {
			var e = _o(!1);
			return e = ns.bind(null, X, e.queue, !0, !1), $a().memoizedState = e, [!1, e];
		}
		function ss() {
			var e = oo(io)[0], t = M().memoizedState;
			return [typeof e == "boolean" ? e : to(e), t];
		}
		function cs() {
			var e = co(io)[0], t = M().memoizedState;
			return [typeof e == "boolean" ? e : to(e), t];
		}
		function ls() {
			return Si($T);
		}
		function us() {
			var e = $a(), t = pC.identifierPrefix;
			if (K) {
				var n = ey, r = $v;
				n = (r & ~(1 << 32 - Nh(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Lx++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Bx++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		}
		function ds() {
			return $a().memoizedState = fs.bind(null, X);
		}
		function fs(e, t) {
			for (var n = e.return; n !== null;) {
				switch (n.tag) {
					case 24:
					case 3:
						var r = tu(n), i = Sa(r), a = Ca(n, i, r);
						a !== null && (Ai(r, "refresh()", e), iu(a, n, r), wa(a, n, r)), e = Ti(), t != null && a !== null && console.error("The seed argument is not enabled outside experimental channels."), i.payload = { cache: e };
						return;
				}
				n = n.return;
			}
		}
		function ps(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = tu(e);
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			_s(e) ? vs(t, i) : (i = jr(e, t, i, r), i !== null && (Ai(r, "dispatch()", e), iu(i, e, r), ys(i, t, r)));
		}
		function ms(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = tu(e), hs(e, t, n, r) && Ai(r, "setState()", e);
		}
		function hs(e, t, n, r) {
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			if (_s(e)) vs(t, i);
			else {
				var a = e.alternate;
				if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) {
					var o = V.H;
					V.H = Zx;
					try {
						var s = t.lastRenderedState, c = a(s, n);
						if (i.hasEagerState = !0, i.eagerState = c, G_(c, s)) return Ar(e, t, i, 0), pC === null && kr(), !1;
					} catch {} finally {
						V.H = o;
					}
				}
				if (n = jr(e, t, i, r), n !== null) return iu(n, e, r), ys(n, t, r), !0;
			}
			return !1;
		}
		function gs(e, t, n, r) {
			if (V.T === null && lb === 0 && console.error("An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition."), r = {
				lane: 2,
				revertLane: dd(),
				gesture: null,
				action: r,
				hasEagerState: !1,
				eagerState: null,
				next: null
			}, _s(e)) {
				if (t) throw Error("Cannot update optimistic state while rendering.");
				console.error("Cannot call startTransition while rendering.");
			} else t = jr(e, n, r, 2), t !== null && (Ai(2, "setOptimistic()", e), iu(t, e, 2));
		}
		function _s(e) {
			var t = e.alternate;
			return e === X || t !== null && t === X;
		}
		function vs(e, t) {
			Fx = Px = !0;
			var n = e.pending;
			n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
		}
		function ys(e, t, n) {
			if (n & 4194048) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, et(e, n);
			}
		}
		function bs(e) {
			if (e !== null && typeof e != "function") {
				var t = String(e);
				lS.has(t) || (lS.add(t), console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", e));
			}
		}
		function xs(e, t, n, r) {
			var i = e.memoizedState, a = n(r, i);
			if (e.mode & Vv) {
				He(!0);
				try {
					a = n(r, i);
				} finally {
					He(!1);
				}
			}
			a === void 0 && (t = me(t) || "Component", aS.has(t) || (aS.add(t), console.error("%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.", t))), i = a == null ? i : B({}, i, a), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
		}
		function Ss(e, t, n, r, i, a, o) {
			var s = e.stateNode;
			if (typeof s.shouldComponentUpdate == "function") {
				if (n = s.shouldComponentUpdate(r, a, o), e.mode & Vv) {
					He(!0);
					try {
						n = s.shouldComponentUpdate(r, a, o);
					} finally {
						He(!1);
					}
				}
				return n === void 0 && console.error("%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.", me(t) || "Component"), n;
			}
			return t.prototype && t.prototype.isPureReactComponent ? !Zn(n, r) || !Zn(i, a) : !0;
		}
		function Cs(e, t, n, r) {
			var i = t.state;
			typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== i && (e = T(e) || "Component", eS.has(e) || (eS.add(e), console.error("%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", e)), uS.enqueueReplaceState(t, t.state, null));
		}
		function ws(e, t) {
			var n = t;
			if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
			if (e = e.defaultProps) for (var i in n === t && (n = B({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
			return n;
		}
		function Ts(e) {
			mv(e), console.warn("%s\n\n%s\n", dS ? "An error occurred in the <" + dS + "> component." : "An error occurred in one of your React components.", "Consider adding an error boundary to your tree to customize error handling behavior.\nVisit https://react.dev/link/error-boundaries to learn more about error boundaries.");
		}
		function Es(e) {
			var t = dS ? "The above error occurred in the <" + dS + "> component." : "The above error occurred in one of your React components.", n = "React will try to recreate this component tree from scratch using the error boundary you provided, " + ((fS || "Anonymous") + ".");
			if (typeof e == "object" && e && typeof e.environmentName == "string") {
				var r = e.environmentName;
				e = [
					"%o\n\n%s\n\n%s\n",
					e,
					t,
					n
				].slice(0), typeof e[0] == "string" ? e.splice(0, 1, eE + " " + e[0], tE, rE + r + rE, nE) : e.splice(0, 0, eE, tE, rE + r + rE, nE), e.unshift(console), r = iE.apply(console.error, e), r();
			} else console.error("%o\n\n%s\n\n%s\n", e, t, n);
		}
		function Ds(e) {
			mv(e);
		}
		function Os(e, t) {
			try {
				dS = t.source ? T(t.source) : null, fS = null;
				var n = t.value;
				V.actQueue === null ? (0, e.onUncaughtError)(n, { componentStack: t.stack }) : V.thrownErrors.push(n);
			} catch (e) {
				setTimeout(function() {
					throw e;
				});
			}
		}
		function ks(e, t, n) {
			try {
				dS = n.source ? T(n.source) : null, fS = T(t), (0, e.onCaughtError)(n.value, {
					componentStack: n.stack,
					errorBoundary: t.tag === 1 ? t.stateNode : null
				});
			} catch (e) {
				setTimeout(function() {
					throw e;
				});
			}
		}
		function As(e, t, n) {
			return n = Sa(n), n.tag = lx, n.payload = { element: null }, n.callback = function() {
				O(t.source, Os, e, t);
			}, n;
		}
		function js(e) {
			return e = Sa(e), e.tag = lx, e;
		}
		function Ms(e, t, n, r) {
			var i = n.type.getDerivedStateFromError;
			if (typeof i == "function") {
				var a = r.value;
				e.payload = function() {
					return i(a);
				}, e.callback = function() {
					Lr(n), O(r.source, ks, t, n, r);
				};
			}
			var o = n.stateNode;
			o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
				Lr(n), O(r.source, ks, t, n, r), typeof i != "function" && (KC === null ? KC = /* @__PURE__ */ new Set([this]) : KC.add(this)), Nb(this, r), typeof i == "function" || !(n.lanes & 2) && console.error("%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.", T(n) || "Unknown");
			});
		}
		function Ns(e, t, n, r, i) {
			if (n.flags |= 32768, Mh && $u(e, i), typeof r == "object" && r && typeof r.then == "function") {
				if (t = n.alternate, t !== null && yi(t, n, i, !0), K && (ry = !0), n = gx.current, n !== null) {
					switch (n.tag) {
						case 31:
						case 13:
						case 19: return _x === null ? vu() : n.alternate === null && AC === aC && (AC = cC), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Gb ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Wu(e, r, i)), !1;
						case 22: return n.flags |= 65536, r === Gb ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
							transitions: null,
							markerInstances: null,
							retryQueue: /* @__PURE__ */ new Set([r])
						}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Wu(e, r, i)), !1;
					}
					throw Error("Unexpected Suspense handler tag (" + n.tag + "). This is a bug in React.");
				}
				return Wu(e, r, i), vu(), !1;
			}
			if (K) return ry = !0, t = gx.current, t === null ? (r !== sy && fi(Yr(Error("There was an error while hydrating but React was able to recover by instead client rendering the entire root.", { cause: r }), n)), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = Yr(r, n), i = As(e.stateNode, r, i), Ta(e, i), AC !== lC && (AC = sC)) : (t.tag === 19 && console.error("SuspenseList should never catch while hydrating. This is a bug in React."), !(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== sy && fi(Yr(Error("There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.", { cause: r }), n))), !1;
			var a = Yr(Error("There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.", { cause: r }), n);
			if (IC === null ? IC = [a] : IC.push(a), AC !== lC && (AC = sC), t === null) return !0;
			r = Yr(r, n), n = t;
			do {
				switch (n.tag) {
					case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = As(n.stateNode, r, e), Ta(n, e), !1;
					case 1:
						if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (KC === null || !KC.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = js(i), Ms(i, e, n, r), Ta(n, i), !1;
						break;
					case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
				}
				n = n.return;
			} while (n !== null);
			return !1;
		}
		function Ps(e, t, n, r) {
			t.child = e === null ? ax(t, null, n, r) : ix(t, e.child, n, r);
		}
		function Fs(e, t, n, r, i) {
			n = n.render;
			var a = Fr(n);
			if (a !== n && (n = a, e !== null && (mS = !0)), a = t.ref, "ref" in r) {
				var o = {};
				for (var s in r) s !== "ref" && (o[s] = r[s]);
			} else o = r;
			return xi(t), r = Ka(e, t, n, o, a, i), s = Xa(), e !== null && !mS ? (Za(e, t, i), lc(e, t, i)) : (K && s && Qr(t), t.flags |= 1, Ps(e, t, r, i), t.child);
		}
		function Is(e, t, n, r, i) {
			if (e === null) {
				var a = n.type;
				return typeof a == "function" && !Br(a) && a.defaultProps === void 0 && n.compare === null ? (n = Fr(a), t.tag = 15, t.type = n, Ys(t, a), Ls(e, t, n, r, i)) : (e = Ur(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
			}
			if (a = e.child, !uc(e, i)) {
				var o = a.memoizedProps;
				if (n = n.compare, n = n === null ? Zn : n, n(o, r) && e.ref === t.ref) return lc(e, t, i);
			}
			return t.flags |= 1, e = Vr(a, r), e.ref = t.ref, e.return = t, t.child = e;
		}
		function Ls(e, t, n, r, i) {
			if (e !== null) {
				var a = e.memoizedProps;
				if (Zn(a, r) && e.ref === t.ref && t.type === e.type) {
					if (mS = !1, t.pendingProps = r = a, uc(e, i)) e.flags & 131072 && (mS = !0);
					else return t.lanes = e.lanes, lc(e, t, i);
				}
			}
			return Gs(e, t, n, r, i);
		}
		function Rs(e, t, n, r) {
			var i = r.children, a = e === null ? null : e.memoizedState;
			if (e === null && t.stateNode === null && (t.stateNode = {
				_visibility: Mv,
				_pendingMarkers: null,
				_retryCache: null,
				_transitions: null
			}), r.mode === "hidden") {
				if (t.flags & 128) {
					if (a = a === null ? n : a.baseLanes | n, e !== null) {
						for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
						r = i & ~a;
					} else r = 0, t.child = null;
					return Bs(e, t, a, n, r);
				}
				if (n & 536870912) t.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, e !== null && $i(t, a === null ? null : a.cachePool), a === null ? Ma(t) : ja(t, a), Ia(t);
				else return r = t.lanes = 536870912, Bs(e, t, a === null ? n : a.baseLanes | n, n, r);
			} else a === null ? (e !== null && $i(t, null), Ma(t), La(t)) : ($i(t, a.cachePool), ja(t, a), La(t), t.memoizedState = null);
			return Ps(e, t, i, n), t.child;
		}
		function zs(e, t) {
			return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
				_visibility: Mv,
				_pendingMarkers: null,
				_retryCache: null,
				_transitions: null
			}), t.sibling;
		}
		function Bs(e, t, n, r, i) {
			var a = Qi();
			return a = a === null ? null : {
				parent: _y._currentValue,
				pool: a
			}, t.memoizedState = {
				baseLanes: n,
				cachePool: a
			}, e !== null && $i(t, null), Ma(t), Ia(t), e !== null && yi(e, t, r, !0), t.childLanes = i, null;
		}
		function Vs(e, t) {
			var n = t.hidden;
			return n !== void 0 && console.error("<Activity> doesn't accept a hidden prop. Use mode=\"hidden\" instead.\n- <Activity %s>\n+ <Activity %s>", !0 === n ? "hidden" : !1 === n ? "hidden={false}" : "hidden={...}", n ? "mode=\"hidden\"" : "mode=\"visible\""), t = ec({
				mode: t.mode,
				children: t.children
			}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
		}
		function Hs(e, t, n) {
			return ix(t, e.child, null, n), e = Vs(t, t.pendingProps), e.flags |= 2, Ra(t), t.memoizedState = null, e;
		}
		function Us(e, t, n) {
			var r = t.pendingProps, i = !!(t.flags & 128);
			if (t.flags &= -129, e === null) {
				if (K) {
					if (r.mode === "hidden") return e = Vs(t, r), t.lanes = 536870912, e.memoizedState = {
						baseLanes: 0,
						cachePool: null
					}, zs(null, e);
					if (Fa(t), (e = ny) ? (n = ep(e, oy), n = n !== null && n.data === rT ? n : null, n !== null && (r = {
						dehydrated: n,
						treeContext: ei(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = r, r = qr(n), r.return = t, t.child = r, ty = t, ny = null)) : n = null, n === null) throw ai(t, e), oi(t);
					return t.lanes = 536870912, null;
				}
				return Vs(t, r);
			}
			var a = e.memoizedState;
			if (a !== null) {
				var o = a.dehydrated;
				if (Fa(t), i) {
					if (t.flags & 256) t.flags &= -257, t = Hs(e, t, n);
					else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
					else throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
				} else if (ii(), n & 536870912 && _u(t), mS || yi(e, t, n, !1), i = (n & e.childLanes) !== 0, mS || i) {
					if (mx.current === null) {
						if (r = pC, r !== null && (o = tt(r, n), o !== 0 && o !== a.retryLane)) throw a.retryLane = o, Mr(e, o), iu(r, e, o), pS;
						vu();
					}
					t = Hs(e, t, n);
				} else e = a.treeContext, ny = rp(o.nextSibling), ty = t, K = !0, ay = null, ry = !1, iy = null, oy = !1, e !== null && ti(t, e), t = Vs(t, r), t.flags |= 0x8001000;
				return t;
			}
			return a = e.child, r = {
				mode: r.mode,
				children: r.children
			}, n & 536870912 && (n & e.lanes) !== 0 && _u(t), e = Vr(a, r), e.ref = t.ref, t.child = e, e.return = t, e;
		}
		function Ws(e, t) {
			var n = t.ref;
			if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
			else {
				if (typeof n != "function" && typeof n != "object") throw Error("Expected ref to be a function, an object returned by React.createRef(), or undefined/null.");
				(e === null || e.ref !== n) && (t.flags |= 4194816);
			}
		}
		function Gs(e, t, n, r, i) {
			if (n.prototype && typeof n.prototype.render == "function") {
				var a = me(n) || "Unknown";
				hS[a] || (console.error("The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.", a, a), hS[a] = !0);
			}
			return t.mode & Vv && pb.recordLegacyContextWarning(t, null), e === null && (Ys(t, t.type), n.contextTypes && (a = me(n) || "Unknown", _S[a] || (_S[a] = !0, console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with React.useContext() instead. (https://react.dev/link/legacy-context)", a)))), xi(t), n = Ka(e, t, n, r, void 0, i), r = Xa(), e !== null && !mS ? (Za(e, t, i), lc(e, t, i)) : (K && r && Qr(t), t.flags |= 1, Ps(e, t, n, i), t.child);
		}
		function Ks(e, t, n, r, i, a) {
			return xi(t), Ux = -1, Wx = e !== null && e.type !== t.type, t.updateQueue = null, n = Ja(t, r, n, i), qa(e, t), r = Xa(), e !== null && !mS ? (Za(e, t, a), lc(e, t, a)) : (K && r && Qr(t), t.flags |= 1, Ps(e, t, n, a), t.child);
		}
		function qs(e, t, n, r, i) {
			switch (s(t)) {
				case !1:
					var a = t.stateNode, o = new t.type(t.memoizedProps, a.context).state;
					a.updater.enqueueSetState(a, o, null);
					break;
				case !0:
					t.flags |= 128, t.flags |= 65536, a = Error("Simulated error coming from DevTools");
					var c = i & -i;
					if (t.lanes |= c, o = pC, o === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
					c = js(c), Ms(c, o, t, Yr(a, t)), Ta(t, c);
			}
			if (xi(t), t.stateNode === null) {
				if (o = Lv, a = n.contextType, "contextType" in n && a !== null && (a === void 0 || a.$$typeof !== Mm) && !cS.has(n) && (cS.add(n), c = a === void 0 ? " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof a == "object" ? a.$$typeof === jm ? " Did you accidentally pass the Context.Consumer instead?" : " However, it is set to an object with keys {" + Object.keys(a).join(", ") + "}." : " However, it is set to a " + typeof a + ".", console.error("%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s", me(n) || "Component", c)), typeof a == "object" && a && (o = Si(a)), a = new n(r, o), t.mode & Vv) {
					He(!0);
					try {
						a = new n(r, o);
					} finally {
						He(!1);
					}
				}
				if (o = t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = uS, t.stateNode = a, a._reactInternals = t, a._reactInternalInstance = $x, typeof n.getDerivedStateFromProps == "function" && o === null && (o = me(n) || "Component", tS.has(o) || (tS.add(o), console.error("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.", o, a.state === null ? "null" : "undefined", o))), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function") {
					var l = c = o = null;
					if (typeof a.componentWillMount == "function" && !0 !== a.componentWillMount.__suppressDeprecationWarning ? o = "componentWillMount" : typeof a.UNSAFE_componentWillMount == "function" && (o = "UNSAFE_componentWillMount"), typeof a.componentWillReceiveProps == "function" && !0 !== a.componentWillReceiveProps.__suppressDeprecationWarning ? c = "componentWillReceiveProps" : typeof a.UNSAFE_componentWillReceiveProps == "function" && (c = "UNSAFE_componentWillReceiveProps"), typeof a.componentWillUpdate == "function" && !0 !== a.componentWillUpdate.__suppressDeprecationWarning ? l = "componentWillUpdate" : typeof a.UNSAFE_componentWillUpdate == "function" && (l = "UNSAFE_componentWillUpdate"), o !== null || c !== null || l !== null) {
						a = me(n) || "Component";
						var u = typeof n.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
						rS.has(a) || (rS.add(a), console.error("Unsafe legacy lifecycles will not be called for components using new component APIs.\n\n%s uses %s but also contains the following legacy lifecycles:%s%s%s\n\nThe above lifecycles should be removed. Learn more about this warning here:\nhttps://react.dev/link/unsafe-component-lifecycles", a, u, o === null ? "" : "\n  " + o, c === null ? "" : "\n  " + c, l === null ? "" : "\n  " + l));
					}
				}
				a = t.stateNode, o = me(n) || "Component", a.render || (n.prototype && typeof n.prototype.render == "function" ? console.error("No `render` method found on the %s instance: did you accidentally return an object from the constructor?", o) : console.error("No `render` method found on the %s instance: you may have forgotten to define `render`.", o)), !a.getInitialState || a.getInitialState.isReactClassApproved || a.state || console.error("getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?", o), a.getDefaultProps && !a.getDefaultProps.isReactClassApproved && console.error("getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.", o), a.contextType && console.error("contextType was defined as an instance property on %s. Use a static property to define contextType instead.", o), n.childContextTypes && !sS.has(n) && (sS.add(n), console.error("%s uses the legacy childContextTypes API which was removed in React 19. Use React.createContext() instead. (https://react.dev/link/legacy-context)", o)), n.contextTypes && !oS.has(n) && (oS.add(n), console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead. (https://react.dev/link/legacy-context)", o)), typeof a.componentShouldUpdate == "function" && console.error("%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.", o), n.prototype && n.prototype.isPureReactComponent && a.shouldComponentUpdate !== void 0 && console.error("%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.", me(n) || "A pure component"), typeof a.componentDidUnmount == "function" && console.error("%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?", o), typeof a.componentDidReceiveProps == "function" && console.error("%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().", o), typeof a.componentWillRecieveProps == "function" && console.error("%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?", o), typeof a.UNSAFE_componentWillRecieveProps == "function" && console.error("%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?", o), c = a.props !== r, a.props !== void 0 && c && console.error("When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.", o), a.defaultProps && console.error("Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.", o, o), typeof a.getSnapshotBeforeUpdate != "function" || typeof a.componentDidUpdate == "function" || nS.has(n) || (nS.add(n), console.error("%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.", me(n))), typeof a.getDerivedStateFromProps == "function" && console.error("%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof a.getDerivedStateFromError == "function" && console.error("%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof n.getSnapshotBeforeUpdate == "function" && console.error("%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.", o), (c = a.state) && (typeof c != "object" || Gm(c)) && console.error("%s.state: must be set to an object or null", o), typeof a.getChildContext == "function" && typeof n.childContextTypes != "object" && console.error("%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().", o), a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, ba(t), o = n.contextType, a.context = typeof o == "object" && o ? Si(o) : Lv, a.state === r && (o = me(n) || "Component", iS.has(o) || (iS.add(o), console.error("%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.", o))), t.mode & Vv && pb.recordLegacyContextWarning(t, a), pb.recordUnsafeLifecycleWarnings(t, a), a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (xs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && (console.error("%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", T(t) || "Component"), uS.enqueueReplaceState(a, a.state, null)), Da(t, r, a, i), Ea(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Hv) !== W && (t.flags |= 268435456), a = !0;
			} else if (e === null) {
				a = t.stateNode;
				var d = t.memoizedProps;
				c = ws(n, d), a.props = c;
				var f = a.context;
				l = n.contextType, o = Lv, typeof l == "object" && l && (o = Si(l)), u = n.getDerivedStateFromProps, l = typeof u == "function" || typeof a.getSnapshotBeforeUpdate == "function", d = t.pendingProps !== d, l || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d || f !== o) && Cs(t, a, r, o), ux = !1;
				var p = t.memoizedState;
				a.state = p, Da(t, r, a, i), Ea(), f = t.memoizedState, d || p !== f || ux ? (typeof u == "function" && (xs(t, n, u, r), f = t.memoizedState), (c = ux || Ss(t, n, c, r, p, f, o)) ? (l || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Hv) !== W && (t.flags |= 268435456)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Hv) !== W && (t.flags |= 268435456), t.memoizedProps = r, t.memoizedState = f), a.props = r, a.state = f, a.context = o, a = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Hv) !== W && (t.flags |= 268435456), a = !1);
			} else {
				a = t.stateNode, xa(e, t), o = t.memoizedProps, l = ws(n, o), a.props = l, u = t.pendingProps, p = a.context, f = n.contextType, c = Lv, typeof f == "object" && f && (c = Si(f)), d = n.getDerivedStateFromProps, (f = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== u || p !== c) && Cs(t, a, r, c), ux = !1, p = t.memoizedState, a.state = p, Da(t, r, a, i), Ea();
				var m = t.memoizedState;
				o !== u || p !== m || ux || e !== null && e.dependencies !== null && bi(e.dependencies) ? (typeof d == "function" && (xs(t, n, d, r), m = t.memoizedState), (l = ux || Ss(t, n, l, r, p, m, c) || e !== null && e.dependencies !== null && bi(e.dependencies)) ? (f || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, m, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, m, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = m), a.props = r, a.state = m, a.context = c, a = l) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), a = !1);
			}
			if (c = a, Ws(e, t), o = !!(t.flags & 128), c || o) {
				if (c = t.stateNode, Pe(t), o && typeof n.getDerivedStateFromError != "function") n = null, Dy = -1;
				else if (n = Db(c), t.mode & Vv) {
					He(!0);
					try {
						Db(c);
					} finally {
						He(!1);
					}
				}
				t.flags |= 1, e !== null && o ? (t.child = ix(t, e.child, null, i), t.child = ix(t, null, n, i)) : Ps(e, t, n, i), t.memoizedState = c.state, e = t.child;
			} else e = lc(e, t, i);
			return i = t.stateNode, a && i.props !== r && (yS || console.error("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.", T(t) || "a component"), yS = !0), e;
		}
		function Js(e, t, n, r) {
			return ui(), t.flags |= 256, Ps(e, t, n, r), t.child;
		}
		function Ys(e, t) {
			t && t.childContextTypes && console.error("childContextTypes cannot be defined on a function component.\n  %s.childContextTypes = ...", t.displayName || t.name || "Component"), typeof t.getDerivedStateFromProps == "function" && (e = me(t) || "Unknown", vS[e] || (console.error("%s: Function components do not support getDerivedStateFromProps.", e), vS[e] = !0)), typeof t.contextType == "object" && t.contextType !== null && (t = me(t) || "Unknown", gS[t] || (console.error("%s: Function components do not support contextType.", t), gS[t] = !0));
		}
		function Xs(e) {
			return {
				baseLanes: e,
				cachePool: ea()
			};
		}
		function Zs(e, t, n) {
			return e = e === null ? 0 : e.childLanes & ~n, t && (e |= PC), e;
		}
		function Qs(e, t, n) {
			var r = t.pendingProps;
			o(t) && (t.flags |= 128);
			var i = !1, a = !!(t.flags & 128), s;
			if ((s = a) || (s = e !== null && e.memoizedState === null ? !1 : (bx.current & yx) !== 0), s && (i = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
				if (K) {
					if (i ? Pa(t) : La(t), (e = ny) ? (n = ep(e, oy), n = n !== null && n.data !== rT ? n : null, n !== null && (s = {
						dehydrated: n,
						treeContext: ei(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = s, s = qr(n), s.return = t, t.child = s, ty = t, ny = null)) : n = null, n === null) throw ai(t, e), oi(t);
					return t.lanes = tp(n) ? 32 : 536870912, null;
				}
				return a = r.children, r = r.fallback, i ? (La(t), i = t.mode, a = ec({
					mode: "hidden",
					children: a
				}, i), r = Gr(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Xs(n), r.childLanes = Zs(e, s, n), t.memoizedState = CS, zs(null, r)) : (Pa(t), $s(t, a));
			}
			var c = e.memoizedState;
			if (c !== null) {
				var l = c.dehydrated;
				if (l !== null) return nc(e, t, a, s, r, l, c, n);
			}
			return i ? (La(t), i = r.fallback, a = t.mode, c = e.child, l = c.sibling, r = Vr(c, {
				mode: "hidden",
				children: r.children
			}), r.subtreeFlags = c.subtreeFlags & 0x47f00000, l === null ? (i = Gr(i, a, n, null), i.flags |= 2) : i = Vr(l, i), i.return = t, r.return = t, r.sibling = i, t.child = r, zs(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Xs(n) : (a = i.cachePool, a === null ? a = ea() : (c = _y._currentValue, a = a.parent === c ? a : {
				parent: c,
				pool: c
			}), i = {
				baseLanes: i.baseLanes | n,
				cachePool: a
			}), r.memoizedState = i, r.childLanes = Zs(e, s, n), t.memoizedState = CS, zs(e.child, r)) : (c !== null && (n & 62914560) === n && (n & e.lanes) !== 0 && _u(t), Pa(t), n = e.child, e = n.sibling, n = Vr(n, {
				mode: "visible",
				children: r.children
			}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
		}
		function $s(e, t) {
			return t = ec({
				mode: "visible",
				children: t
			}, e.mode), t.return = e, e.child = t;
		}
		function ec(e, t) {
			return e = h(22, e, null, t), e.lanes = 0, e;
		}
		function tc(e, t, n) {
			return ix(t, e.child, null, n), e = $s(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
		}
		function nc(e, t, n, r, i, a, o, s) {
			if (n) {
				if (t.flags & 256) return Pa(t), t.flags &= -257, tc(e, t, s);
				if (t.memoizedState !== null) return La(t), t.child = e.child, t.flags |= 128, null;
				La(t);
				var c = i.fallback, l = t.mode, u = ec({
					mode: "visible",
					children: i.children
				}, l);
				return c = Gr(c, l, s, null), c.flags |= 2, u.return = t, c.return = t, u.sibling = c, t.child = u, ix(t, e.child, null, s), c = t.child, c.memoizedState = Xs(s), c.childLanes = Zs(e, r, s), t.memoizedState = CS, zs(null, c);
			}
			if (Pa(t), ii(), s & 536870912 && _u(t), tp(a)) {
				if (r = a.nextSibling && a.nextSibling.dataset, r) {
					c = r.dgst;
					var d = r.msg;
					l = r.stck, u = r.cstck;
				}
				return a = d, o = c, i = l, r = u, c = o, l = a, u = i, i = r, c !== Cb && (r = Error(l || "The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering."), r.stack = u || "", r.digest = c, c = i === void 0 ? null : i, l = {
					value: r,
					source: null,
					stack: c
				}, typeof c == "string" && Gv.set(r, l), fi(l)), tc(e, t, s);
			}
			if (mS || yi(e, t, s, !1), r = (s & e.childLanes) !== 0, mS || r) {
				if (mx.current !== null) return tc(e, t, s);
				if (r = pC, r !== null && (c = tt(r, s), c !== 0 && c !== o.retryLane)) throw o.retryLane = c, Mr(e, c), iu(r, e, c), pS;
				return z(a) || vu(), tc(e, t, s);
			}
			return z(a) ? (t.flags |= 192, t.child = e.child, null) : (e = o.treeContext, ny = rp(a.nextSibling), ty = t, K = !0, ay = null, ry = !1, iy = null, oy = !1, e !== null && ti(t, e), t = $s(t, i.children), t.flags |= 0x8001000, t);
		}
		function rc(e, t, n) {
			e.lanes |= t;
			var r = e.alternate;
			r !== null && (r.lanes |= t), _i(e.return, t, n);
		}
		function ic(e) {
			for (var t = null; e !== null;) {
				var n = e.alternate;
				n !== null && Va(n) === null && (t = e), e = e.sibling;
			}
			return t;
		}
		function ac(e, t, n, r, i, a) {
			var o = e.memoizedState;
			o === null ? e.memoizedState = {
				isBackwards: t,
				rendering: null,
				renderingStartTime: 0,
				last: r,
				tail: n,
				tailMode: i,
				treeForkCount: a
			} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
		}
		function oc(e) {
			var t = e.child;
			for (e.child = null; t !== null;) {
				var n = t.sibling;
				t.sibling = e.child, e.child = t, t = n;
			}
		}
		function sc(e, t, n) {
			var r = t.pendingProps, i = r.revealOrder, a = r.tail, o = r.children, s = bx.current;
			if (t.flags & 128) return za(t, s), null;
			if ((r = (s & yx) !== 0) ? (s = s & vx | yx, t.flags |= 128) : s &= vx, za(t, s), s = i ?? "null", i != null && i !== "forwards" && i !== "backwards" && i !== "unstable_legacy-backwards" && i !== "together" && i !== "independent" && !bS[s]) {
				if (bS[s] = !0, typeof i == "string") switch (i.toLowerCase()) {
					case "together":
					case "forwards":
					case "backwards":
					case "independent":
						console.error("\"%s\" is not a valid value for revealOrder on <SuspenseList />. Use lowercase \"%s\" instead.", i, i.toLowerCase());
						break;
					case "forward":
					case "backward":
						console.error("\"%s\" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use \"%ss\" instead.", i, i.toLowerCase());
						break;
					default: console.error("\"%s\" is not a supported revealOrder on <SuspenseList />. Did you mean \"independent\", \"together\", \"forwards\" or \"backwards\"?", i);
				}
				else console.error("%s is not a supported value for revealOrder on <SuspenseList />. Did you mean \"independent\", \"together\", \"forwards\" or \"backwards\"?", i);
			}
			s = a ?? "null", xS[s] || a == null || (a !== "visible" && a !== "collapsed" && a !== "hidden" ? (xS[s] = !0, console.error("\"%s\" is not a supported value for tail on <SuspenseList />. Did you mean \"visible\", \"collapsed\" or \"hidden\"?", a)) : i != null && i !== "forwards" && i !== "backwards" && i !== "unstable_legacy-backwards" && (xS[s] = !0, console.error("<SuspenseList tail=\"%s\" /> is only valid if revealOrder is \"forwards\" (default) or \"backwards\". Did you mean to specify revealOrder=\"forwards\"?", a)));
			e: if ((i == null || i === "forwards" || i === "backwards" || i === "unstable_legacy-backwards") && o != null && !1 !== o) {
				if (Gm(o)) {
					for (s = 0; s < o.length; s++) if (!ya(o[s], s)) break e;
				} else if (s = pe(o), typeof s == "function") {
					if (s = s.call(o)) for (var c = s.next(), l = 0; !c.done; c = s.next()) {
						if (!ya(c.value, l)) break e;
						l++;
					}
				} else console.error("A single row was passed to a <SuspenseList revealOrder=\"%s\" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?", i);
			}
			if (i === "backwards" && e !== null ? (oc(e), Ps(e, t, o, n), oc(e)) : Ps(e, t, o, n), K ? (ni(), o = Yv) : o = 0, !r && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
				if (e.tag === 13) e.memoizedState !== null && rc(e, n, t);
				else if (e.tag === 19) rc(e, n, t);
				else if (e.child !== null) {
					e.child.return = e, e = e.child;
					continue;
				}
				if (e === t) break;
				for (; e.sibling === null;) {
					if (e.return === null || e.return === t) break e;
					e = e.return;
				}
				e.sibling.return = e.return, e = e.sibling;
			}
			switch (i) {
				case "backwards":
					n = ic(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, oc(t)), ac(t, !0, i, null, a, o);
					break;
				case "unstable_legacy-backwards":
					for (n = null, i = t.child, t.child = null; i !== null;) {
						if (e = i.alternate, e !== null && Va(e) === null) {
							t.child = i;
							break;
						}
						e = i.sibling, i.sibling = n, n = i, i = e;
					}
					ac(t, !0, n, null, a, o);
					break;
				case "together":
					ac(t, !1, null, null, void 0, o);
					break;
				case "independent":
					t.memoizedState = null;
					break;
				default: n = ic(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), ac(t, !1, i, n, a, o);
			}
			return t.child;
		}
		function cc(e, t, n) {
			var r = t.type, i = t.pendingProps, a = i.value;
			return "value" in i || wS || (wS = !0, console.error("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?")), hi(t, r, a), Ps(e, t, i.children, n), t.child;
		}
		function lc(e, t, n) {
			if (e !== null && (t.dependencies = e.dependencies), Dy = -1, jC |= t.lanes, (n & t.childLanes) === 0) {
				if (e !== null) {
					if (yi(e, t, n, !1), (n & t.childLanes) === 0) return null;
				} else return null;
			}
			if (e !== null && t.child !== e.child) throw Error("Resuming work not yet implemented.");
			if (t.child !== null) {
				for (e = t.child, n = Vr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Vr(e, e.pendingProps), n.return = t;
				n.sibling = null;
			}
			return t.child;
		}
		function uc(e, t) {
			return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && bi(e)));
		}
		function dc(e, t, n) {
			switch (t.tag) {
				case 3:
					be(t, t.stateNode.containerInfo), hi(t, _y, e.memoizedState.cache), ui();
					break;
				case 27:
				case 5:
					Ce(t);
					break;
				case 4:
					be(t, t.stateNode.containerInfo);
					break;
				case 10:
					hi(t, t.type, t.memoizedProps.value);
					break;
				case 12:
					(n & t.childLanes) !== 0 && (t.flags |= 4), t.flags |= 2048;
					var r = t.stateNode;
					r.effectDuration = -0, r.passiveEffectDuration = -0;
					break;
				case 31:
					if (t.memoizedState !== null) return t.flags |= 128, Fa(t), null;
					break;
				case 13:
					if (r = t.memoizedState, r !== null) {
						if (r.dehydrated !== null) return Pa(t), t.flags |= 128, null;
						r = yi(e, t, n, !1);
						var i = t.child.childLanes;
						return r || (n & i) !== 0 ? Qs(e, t, n) : (Pa(t), e = lc(e, t, n), e === null ? null : e.sibling);
					}
					Pa(t);
					break;
				case 19:
					if (t.flags & 128) return sc(e, t, n);
					if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (yi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
						if (r) return sc(e, t, n);
						t.flags |= 128;
					}
					if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), za(t, bx.current), r) break;
					return null;
				case 22: return t.lanes = 0, Rs(e, t, n, t.pendingProps);
				case 24: hi(t, _y, e.memoizedState.cache);
			}
			return lc(e, t, n);
		}
		function fc(e, t, n) {
			if (t._debugNeedsRemount && e !== null) {
				n = Ur(Fr(t.elementType), t.key, t.pendingProps, t._debugOwner || null, t.mode, t.lanes), n._debugStack = t._debugStack, n._debugTask = t._debugTask;
				var r = t.return;
				if (r === null) throw Error("Cannot swap the root fiber.");
				if (e.alternate = null, t.alternate = null, n.index = t.index, n.sibling = t.sibling, n.return = t.return, n.ref = t.ref, n._debugInfo = t._debugInfo, t === r.child) r.child = n;
				else {
					var i = r.child;
					if (i === null) throw Error("Expected parent to have a child.");
					for (; i.sibling !== t;) if (i = i.sibling, i === null) throw Error("Expected to find the previous sibling.");
					i.sibling = n;
				}
				return t = r.deletions, t === null ? (r.deletions = [e], r.flags |= 16) : t.push(e), n.flags |= 0x8000002, n;
			}
			if (e !== null) {
				if (e.memoizedProps !== t.pendingProps || t.type !== e.type) mS = !0;
				else {
					if (!uc(e, n) && !(t.flags & 128)) return mS = !1, dc(e, t, n);
					mS = !!(e.flags & 131072);
				}
			} else mS = !1, (r = K) && (ni(), r = !!(t.flags & 1048576)), r && (r = t.index, ni(), Zr(t, Yv, r));
			switch (t.lanes = 0, t.tag) {
				case 16:
					e: if (r = t.pendingProps, e = ia(t.elementType), e = Fr(e), t.type = e, typeof e == "function") Br(e) ? (r = ws(e, r), t.tag = 1, t = qs(null, t, e, r, n)) : (t.tag = 0, Ys(t, e), t = Gs(null, t, e, r, n));
					else {
						if (e != null) {
							if (i = e.$$typeof, i === Nm) {
								t.tag = 11, t = Fs(null, t, e, r, n);
								break e;
							}
							if (i === Im) {
								t.tag = 14, t = Is(null, t, e, r, n);
								break e;
							}
							if (i === Mm) {
								t.tag = 10, t.type = e, t = cc(null, t, n);
								break e;
							}
						}
						throw t = "", typeof e == "object" && e && e.$$typeof === Lm && (t = " Did you wrap a component in React.lazy() more than once?"), n = me(e) || e, Error("Element type is invalid. Received a promise that resolves to: " + n + ". Lazy element type must resolve to a class or function." + t);
					}
					return t;
				case 0: return Gs(e, t, t.type, t.pendingProps, n);
				case 1: return r = t.type, i = ws(r, t.pendingProps), qs(e, t, r, i, n);
				case 3:
					e: {
						if (be(t, t.stateNode.containerInfo), e === null) throw Error("Should have a current fiber. This is a bug in React.");
						r = t.pendingProps;
						var a = t.memoizedState;
						i = a.element, xa(e, t), Da(t, r, null, n);
						var o = t.memoizedState;
						if (r = o.cache, hi(t, _y, r), r !== a.cache && vi(t, [_y], n, !0), Ea(), r = o.element, a.isDehydrated) {
							if (a = {
								element: r,
								isDehydrated: !1,
								cache: o.cache
							}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
								t = Js(e, t, r, n);
								break e;
							}
							if (r !== i) {
								i = Yr(Error("This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."), t), fi(i), t = Js(e, t, r, n);
								break e;
							}
							switch (e = t.stateNode.containerInfo, e.nodeType) {
								case 9:
									e = e.body;
									break;
								default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
							}
							for (ny = rp(e.firstChild), ty = t, K = !0, ay = null, ry = !1, iy = null, oy = !0, n = ax(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
						} else {
							if (ui(), r === i) {
								t = lc(e, t, n);
								break e;
							}
							Ps(e, t, r, n);
						}
						t = t.child;
					}
					return t;
				case 26: return Ws(e, t), e === null ? (n = yp(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : K || (t.stateNode = Yd(t.type, t.pendingProps, ye($m.current), t)) : t.memoizedState = yp(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
				case 27: return Ce(t), e === null && K && (r = ye($m.current), i = Se(), r = t.stateNode = pp(t.type, t.pendingProps, r, i, !1), ry || (i = Hd(r, t.type, t.pendingProps, i), i !== null && (ri(t, 0).serverProps = i)), ty = t, oy = !0, i = ny, lf(t.type) ? (FT = i, ny = rp(r.firstChild)) : ny = i), Ps(e, t, t.pendingProps.children, n), Ws(e, t), e === null && (t.flags |= 4194304), t.child;
				case 5: return e === null && K && (a = Se(), r = ln(t.type, a.ancestorInfo), i = ny, (o = !i) || (o = Qf(i, t.type, t.pendingProps, oy), o === null ? a = !1 : (t.stateNode = o, ry || (a = Hd(o, t.type, t.pendingProps, a), a !== null && (ri(t, 0).serverProps = a)), ty = t, ny = rp(o.firstChild), oy = !1, a = !0), o = !a), o && (r && ai(t, i), oi(t))), Ce(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, Zd(i, a) ? r = null : o !== null && Zd(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = Ka(e, t, Ya, null, null, n), $T._currentValue = i), Ws(e, t), Ps(e, t, r, n), t.child;
				case 6: return e === null && K && (n = t.pendingProps, e = Se(), r = e.ancestorInfo.current, n = r == null || un(n, r.tag, e.ancestorInfo.implicitRootScope), e = ny, (r = !e) || (r = $f(e, t.pendingProps, oy), r === null ? r = !1 : (t.stateNode = r, ty = t, ny = null, r = !0), r = !r), r && (n && ai(t, e), oi(t))), null;
				case 13: return Qs(e, t, n);
				case 4: return be(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = ix(t, null, r, n) : Ps(e, t, r, n), t.child;
				case 11: return Fs(e, t, t.type, t.pendingProps, n);
				case 7: return r = t.pendingProps, Ws(e, t), Ps(e, t, r, n), t.child;
				case 8: return Ps(e, t, t.pendingProps.children, n), t.child;
				case 12: return t.flags |= 4, t.flags |= 2048, r = t.stateNode, r.effectDuration = -0, r.passiveEffectDuration = -0, Ps(e, t, t.pendingProps.children, n), t.child;
				case 10: return cc(e, t, n);
				case 9: return i = t.type._context, r = t.pendingProps.children, typeof r != "function" && console.error("A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."), xi(t), i = Si(i), r = Tb(r, i, void 0), t.flags |= 1, Ps(e, t, r, n), t.child;
				case 14: return Is(e, t, t.type, t.pendingProps, n);
				case 15: return Ls(e, t, t.type, t.pendingProps, n);
				case 19: return sc(e, t, n);
				case 31: return Us(e, t, n);
				case 22: return Rs(e, t, n, t.pendingProps);
				case 24: return xi(t), r = Si(_y), e === null ? (i = Qi(), i === null && (i = pC, a = Ti(), i.pooledCache = a, Ei(a), a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
					parent: r,
					cache: i
				}, ba(t), hi(t, _y, i)) : ((e.lanes & n) !== 0 && (xa(e, t), Da(t, null, null, n), Ea()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, hi(t, _y, r), r !== i.cache && vi(t, [_y], n, !0)) : (i = {
					parent: r,
					cache: r
				}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), hi(t, _y, r))), Ps(e, t, t.pendingProps.children, n), t.child;
				case 30: return t.stateNode === null && (t.stateNode = {
					autoName: null,
					paired: null,
					clones: null,
					ref: null
				}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : K && Qr(t), r.className !== void 0 && (i = typeof r.className == "string" ? JSON.stringify(r.className) : "{...}", SS[i] || (SS[i] = !0, console.error("<ViewTransition> doesn't accept a \"className\" prop. It has been renamed to \"default\".\n-   <ViewTransition className=%s>\n+   <ViewTransition default=%s>", i, i))), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Ws(e, t), Ps(e, t, r.children, n), t.child;
				case 29: throw t.pendingProps;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function pc(e) {
			e.flags |= 4;
		}
		function mc(e, t, n, r, i) {
			var a;
			if ((a = (e.mode & Uv) !== W) && (a = n === null ? Pp(t, r) : Pp(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
				if (e.flags |= 16777216, (i & 335544128) === i) {
					if (e.stateNode.complete) e.flags |= 8192;
					else if (mu()) e.flags |= 8192;
					else throw Yb = Gb, Ub;
				}
			} else e.flags &= -16777217;
		}
		function hc(e, t) {
			if (t.type !== "stylesheet" || (t.state.loading & BT) !== IT) e.flags &= -16777217;
			else if (e.flags |= 16777216, !Fp(t)) {
				if (mu()) e.flags |= 8192;
				else throw Yb = Gb, Ub;
			}
		}
		function gc(e, t) {
			t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Ye(), e.lanes |= t, FC |= t);
		}
		function _c(e, t) {
			if (!K) switch (e.tailMode) {
				case "visible": break;
				case "collapsed":
					for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
					r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
					break;
				default:
					for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
					n === null ? e.tail = null : n.sibling = null;
			}
		}
		function vc(e) {
			var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
			if (t) {
				if ((e.mode & G) !== W) {
					for (var i = e.selfBaseDuration, a = e.child; a !== null;) n |= a.lanes | a.childLanes, r |= a.subtreeFlags & 0x47f00000, r |= a.flags & 0x47f00000, i += a.treeBaseDuration, a = a.sibling;
					e.treeBaseDuration = i;
				} else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
			} else if ((e.mode & G) !== W) {
				i = e.actualDuration, a = e.selfBaseDuration;
				for (var o = e.child; o !== null;) n |= o.lanes | o.childLanes, r |= o.subtreeFlags, r |= o.flags, i += o.actualDuration, a += o.treeBaseDuration, o = o.sibling;
				e.actualDuration = i, e.treeBaseDuration = a;
			} else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
			return e.subtreeFlags |= r, e.childLanes = n, t;
		}
		function yc(e, t, n) {
			var r = t.pendingProps;
			switch ($r(t), t.tag) {
				case 16:
				case 15:
				case 0:
				case 11:
				case 7:
				case 8:
				case 12:
				case 9:
				case 14:
				case 1: return vc(t), null;
				case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), gi(_y, t), xe(t), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (li(t) ? (pi(), pc(t)) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, di())), vc(t), null;
				case 26:
					var i = t.type, a = t.memoizedState;
					return e === null ? (pc(t), a === null ? (vc(t), mc(t, i, null, r, n)) : (vc(t), hc(t, a))) : a ? a === e.memoizedState ? (vc(t), t.flags &= -16777217) : (pc(t), vc(t), hc(t, a)) : (e = e.memoizedProps, e !== r && pc(t), vc(t), mc(t, i, e, r, n)), null;
				case 27:
					if (we(t), n = ye($m.current), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pc(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return vc(t), t.subtreeFlags &= -33554433, null;
						}
						e = Se(), li(t) ? si(t, e) : (e = pp(i, r, n, e, !0), t.stateNode = e, pc(t));
					}
					return vc(t), t.subtreeFlags &= -33554433, null;
				case 5:
					if (we(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pc(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return vc(t), t.subtreeFlags &= -33554433, null;
						}
						var o = Se();
						if (li(t)) si(t, o);
						else {
							switch (a = ye($m.current), ln(i, o.ancestorInfo), o = o.context, a = Kd(a), o) {
								case vT:
									a = a.createElementNS(Ig, i);
									break;
								case yT:
									a = a.createElementNS(Fg, i);
									break;
								default: switch (i) {
									case "svg":
										a = a.createElementNS(Ig, i);
										break;
									case "math":
										a = a.createElementNS(Fg, i);
										break;
									case "script":
										a = a.createElement("div"), ST || Xd(r) || (console.error("Encountered a script tag while rendering React component. Scripts inside React components are never executed when rendering on the client. Consider using template tag instead (https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template)."), ST = !0), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
										break;
									case "select":
										a = typeof r.is == "string" ? a.createElement("select", { is: r.is }) : a.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
										break;
									default: a = typeof r.is == "string" ? a.createElement(i, { is: r.is }) : a.createElement(i), i.indexOf("-") === -1 && (i !== i.toLowerCase() && console.error("<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.", i), Object.prototype.toString.call(a) !== "[object HTMLUnknownElement]" || hh.call(CT, i) || (CT[i] = !0, console.error("The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.", i)));
								}
							}
							a[Wh] = t, a[Gh] = r;
							e: for (o = t.child; o !== null;) {
								if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
								else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
									o.child.return = o, o = o.child;
									continue;
								}
								if (o === t) break;
								for (; o.sibling === null;) {
									if (o.return === null || o.return === t) break e;
									o = o.return;
								}
								o.sibling.return = o.return, o = o.sibling;
							}
							switch (t.stateNode = a, Md(a, i, r), i) {
								case "button":
								case "input":
								case "select":
								case "textarea":
									r = !!r.autoFocus;
									break;
								case "img":
									r = !0;
									break;
								default: r = !1;
							}
							r && pc(t);
						}
					}
					return vc(t), t.subtreeFlags &= -33554433, mc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
				case 6:
					if (e && t.stateNode != null) e.memoizedProps !== r && pc(t);
					else {
						if (typeof r != "string" && t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
						if (e = ye($m.current), n = Se(), li(t)) {
							if (e = t.stateNode, n = t.memoizedProps, i = !ry, r = null, a = ty, a !== null) switch (a.tag) {
								case 3:
									i && (i = ap(e, n, r), i !== null && (ri(t, 0).serverProps = i));
									break;
								case 27:
								case 5: r = a.memoizedProps, i && (i = ap(e, n, r), i !== null && (ri(t, 0).serverProps = i));
							}
							e[Wh] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Ad(e.nodeValue, n)), e || oi(t, !0);
						} else i = n.ancestorInfo.current, i != null && un(r, i.tag, n.ancestorInfo.implicitRootScope), e = Kd(e).createTextNode(r), e[Wh] = t, t.stateNode = e;
					}
					return vc(t), null;
				case 31:
					if (n = t.memoizedState, e === null || e.memoizedState !== null) {
						if (r = li(t), n !== null) {
							if (e === null) {
								if (!r) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated activity instance. This error is likely caused by a bug in React. Please file an issue.");
								e[Wh] = t, vc(t), (t.mode & G) !== W && n !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
							} else pi(), ui(), !(t.flags & 128) && (n = t.memoizedState = null), t.flags |= 4, vc(t), (t.mode & G) !== W && n !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
							e = !1;
						} else n = di(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
						if (!e) return t.flags & 256 ? (Ra(t), t) : (Ra(t), null);
						if (t.flags & 128) throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
					}
					return vc(t), null;
				case 13:
					if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
						if (i = r, a = li(t), i !== null && i.dehydrated !== null) {
							if (e === null) {
								if (!a) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
								a[Wh] = t, vc(t), (t.mode & G) !== W && i !== null && (i = t.child, i !== null && (t.treeBaseDuration -= i.treeBaseDuration));
							} else pi(), ui(), !(t.flags & 128) && (i = t.memoizedState = null), t.flags |= 4, vc(t), (t.mode & G) !== W && i !== null && (i = t.child, i !== null && (t.treeBaseDuration -= i.treeBaseDuration));
							i = !1;
						} else i = di(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
						if (!i) return t.flags & 256 ? (Ra(t), t) : (Ra(t), null);
					}
					return Ra(t), t.flags & 128 ? (t.lanes = n, (t.mode & G) !== W && Ji(t), t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), gc(t, t.updateQueue), vc(t), (t.mode & G) !== W && n && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration)), null);
				case 4: return xe(t), e === null && hd(t.stateNode.containerInfo), t.flags |= 67108864, vc(t), null;
				case 10: return gi(t.type, t), vc(t), null;
				case 19:
					if (Ba(t), r = t.memoizedState, r === null) return vc(t), null;
					if (i = !!(t.flags & 128), a = r.rendering, a === null) {
						if (i) _c(r, !1);
						else {
							if (AC !== aC || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
								if (a = Va(e), a !== null) {
									for (t.flags |= 128, _c(r, !1), e = a.updateQueue, t.updateQueue = e, gc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Hr(n, e), n = n.sibling;
									return za(t, bx.current & vx | yx), K && Xr(t, r.treeForkCount), t.child;
								}
								e = e.sibling;
							}
							r.tail !== null && bh() > HC && (t.flags |= 128, i = !0, _c(r, !1), t.lanes = 4194304);
						}
					} else {
						if (!i) {
							if (e = Va(a), e !== null) {
								if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, gc(t, e), _c(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !a.alternate && !K) return vc(t), null;
							} else 2 * bh() - r.renderingStartTime > HC && n !== 536870912 && (t.flags |= 128, i = !0, _c(r, !1), t.lanes = 4194304);
						}
						r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a);
					}
					if (r.tail !== null) {
						e = r.tail;
						e: {
							for (n = e; n !== null;) {
								if (n.alternate !== null) {
									n = !1;
									break e;
								}
								n = n.sibling;
							}
							n = !0;
						}
						return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = bh(), e.sibling = null, a = bx.current, a = i ? a & vx | yx : a & vx, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || K ? za(t, a) : (n = a, ve(gx, t, t), ve(bx, n, t), _x === null && (_x = t)), K && Xr(t, r.treeForkCount), e;
					}
					return vc(t), null;
				case 22:
				case 23: return Ra(t), Na(t), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (vc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : vc(t), n = t.updateQueue, n !== null && gc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && _e(fb, t), null;
				case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), gi(_y, t), vc(t), null;
				case 25: return null;
				case 30: return t.flags |= 33554432, vc(t), null;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function bc(e, t) {
			switch ($r(t), t.tag) {
				case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & G) !== W && Ji(t), t) : null;
				case 3: return gi(_y, t), xe(t), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
				case 26:
				case 27:
				case 5: return we(t), null;
				case 31:
					if (t.memoizedState !== null) {
						if (Ra(t), t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						ui();
					}
					return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & G) !== W && Ji(t), t) : null;
				case 13:
					if (Ra(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
						if (t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						ui();
					}
					return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & G) !== W && Ji(t), t) : null;
				case 19: return Ba(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
				case 4: return xe(t), null;
				case 10: return gi(t.type, t), null;
				case 22:
				case 23: return Ra(t), Na(t), e !== null && _e(fb, t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & G) !== W && Ji(t), t) : null;
				case 24: return gi(_y, t), null;
				default: return null;
			}
		}
		function xc(e, t) {
			switch ($r(t), t.tag) {
				case 3:
					gi(_y, t), xe(t);
					break;
				case 26:
				case 27:
				case 5:
					we(t);
					break;
				case 4:
					xe(t);
					break;
				case 31:
					t.memoizedState !== null && Ra(t);
					break;
				case 13:
					Ra(t);
					break;
				case 19:
					Ba(t);
					break;
				case 10:
					gi(t.type, t);
					break;
				case 22:
				case 23:
					Ra(t), Na(t), e !== null && _e(fb, t);
					break;
				case 24: gi(_y, t);
			}
		}
		function Sc(e) {
			return (e.mode & G) !== W;
		}
		function Cc(e, t) {
			Sc(e) ? (qi(), Tc(t, e), Gi()) : Tc(t, e);
		}
		function wc(e, t, n) {
			Sc(e) ? (qi(), Ec(n, e, t), Gi()) : Ec(n, e, t);
		}
		function Tc(e, t) {
			try {
				var n = t.updateQueue, r = n === null ? null : n.lastEffect;
				if (r !== null) {
					var i = r.next;
					n = i;
					do {
						if ((n.tag & e) === e && (r = void 0, (e & Cx) !== xx && (Tw = !0), r = O(t, Lb, n), (e & Cx) !== xx && (Tw = !1), r !== void 0 && typeof r != "function")) {
							var a = void 0;
							a = (n.tag & wx) === 0 ? (n.tag & Cx) === 0 ? "useEffect" : "useInsertionEffect" : "useLayoutEffect";
							var o = void 0;
							o = r === null ? " You returned null. If your effect does not require clean up, return undefined (or nothing)." : typeof r.then == "function" ? "\n\nIt looks like you wrote " + a + "(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:\n\n" + a + "(() => {\n  async function fetchData() {\n    // You can await here\n    const response = await MyAPI.getData(someId);\n    // ...\n  }\n  fetchData();\n}, [someId]); // Or [] if effect doesn't need props or state\n\nLearn more about data fetching with Hooks: https://react.dev/link/hooks-data-fetching" : " You returned: " + r, O(t, function(e, t) {
								console.error("%s must not return anything besides a function, which is used for clean-up.%s", e, t);
							}, a, o);
						}
						n = n.next;
					} while (n !== i);
				}
			} catch (e) {
				Uu(t, t.return, e);
			}
		}
		function Ec(e, t, n) {
			try {
				var r = t.updateQueue, i = r === null ? null : r.lastEffect;
				if (i !== null) {
					var a = i.next;
					r = a;
					do {
						if ((r.tag & e) === e) {
							var o = r.inst, s = o.destroy;
							s !== void 0 && (o.destroy = void 0, (e & Cx) !== xx && (Tw = !0), i = t, O(i, zb, i, n, s), (e & Cx) !== xx && (Tw = !1));
						}
						r = r.next;
					} while (r !== a);
				}
			} catch (e) {
				Uu(t, t.return, e);
			}
		}
		function Dc(e, t) {
			Sc(e) ? (qi(), Tc(t, e), Gi()) : Tc(t, e);
		}
		function Oc(e, t, n) {
			Sc(e) ? (qi(), Ec(n, e, t), Gi()) : Ec(n, e, t);
		}
		function kc(e) {
			var t = e.updateQueue;
			if (t !== null) {
				var n = e.stateNode;
				e.type.defaultProps || "ref" in e.memoizedProps || yS || (n.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", T(e) || "instance"), n.state !== e.memoizedState && console.error("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", T(e) || "instance"));
				try {
					O(e, Aa, t, n);
				} catch (t) {
					Uu(e, e.return, t);
				}
			}
		}
		function Ac(e, t, n) {
			return e.getSnapshotBeforeUpdate(t, n);
		}
		function jc(e, t) {
			var n = t.memoizedProps, r = t.memoizedState;
			t = e.stateNode, e.type.defaultProps || "ref" in e.memoizedProps || yS || (t.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", T(e) || "instance"), t.state !== e.memoizedState && console.error("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", T(e) || "instance"));
			try {
				var i = ws(e.type, n), a = O(e, Ac, t, i, r);
				n = TS, a !== void 0 || n.has(e.type) || (n.add(e.type), O(e, function() {
					console.error("%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.", T(e));
				})), t.__reactInternalSnapshotBeforeUpdate = a;
			} catch (t) {
				Uu(e, e.return, t);
			}
		}
		function Mc(e, t, n) {
			n.props = ws(e.type, e.memoizedProps), n.state = e.memoizedState, Sc(e) ? (qi(), O(e, Fb, e, t, n), Gi()) : O(e, Fb, e, t, n);
		}
		function Nc(e) {
			var t = e.ref;
			if (t !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var n = e.stateNode;
						break;
					case 30:
						n = e.stateNode;
						var r = cr(e.memoizedProps, n);
						(n.ref === null || n.ref.name !== r) && (n.ref = jf(r)), n = n.ref;
						break;
					case 7:
						e.stateNode === null && (n = new Mf(e), C(e, qf, n), e.stateNode = n), n = e.stateNode;
						break;
					default: n = e.stateNode;
				}
				if (typeof t == "function") {
					if (Sc(e)) try {
						qi(), e.refCleanup = t(n);
					} finally {
						Gi();
					}
					else e.refCleanup = t(n);
				} else typeof t == "string" ? console.error("String refs are no longer supported.") : t.hasOwnProperty("current") || console.error("Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().", T(e)), t.current = n;
			}
		}
		function Pc(e, t) {
			try {
				O(e, Nc, e);
			} catch (n) {
				Uu(e, t, n);
			}
		}
		function Fc(e, t) {
			var n = e.ref, r = e.refCleanup;
			if (n !== null) {
				if (typeof r == "function") try {
					if (Sc(e)) try {
						qi(), O(e, r);
					} finally {
						Gi(e);
					}
					else O(e, r);
				} catch (n) {
					Uu(e, t, n);
				} finally {
					e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
				}
				else if (typeof n == "function") try {
					if (Sc(e)) try {
						qi(), O(e, n, null);
					} finally {
						Gi(e);
					}
					else O(e, n, null);
				} catch (n) {
					Uu(e, t, n);
				}
				else n.current = null;
			}
		}
		function Ic(e, t, n, r) {
			var i = e.memoizedProps, a = i.id, o = i.onCommit;
			i = i.onRender, t = t === null ? "mount" : "update", ab && (t = "nested-update"), typeof i == "function" && i(a, t, e.actualDuration, e.treeBaseDuration, e.actualStartTime, n), typeof o == "function" && o(a, t, r, n);
		}
		function Lc(e, t, n, r) {
			var i = e.memoizedProps;
			e = i.id, i = i.onPostCommit, t = t === null ? "mount" : "update", ab && (t = "nested-update"), typeof i == "function" && i(e, t, r, n);
		}
		function Rc(e, t) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) Yf(e.stateNode, t[n]);
		}
		function zc(e) {
			for (var t = e.return; t !== null && (Hc(t) && Yf(e.stateNode, t.stateNode), !Vc(t));) t = t.return;
		}
		function Bc(e) {
			for (var t = e.return; t !== null && (Hc(t) && Xf(e.stateNode, t.stateNode), !Vc(t));) t = t.return;
		}
		function Vc(e) {
			return e.tag === 5 || e.tag === 3 || e.tag === 27;
		}
		function Hc(e) {
			return e && e.tag === 7 && e.stateNode !== null;
		}
		function Uc(e) {
			var t = e.type, n = e.memoizedProps, r = e.stateNode;
			try {
				O(e, nf, r, t, n, e);
			} catch (t) {
				Uu(e, e.return, t);
			}
		}
		function Wc(e, t, n) {
			try {
				O(e, af, e.stateNode, e.type, n, t, e);
			} catch (t) {
				Uu(e, e.return, t);
			}
		}
		function Gc(e) {
			return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && lf(e.type) || e.tag === 4;
		}
		function Kc(e) {
			e: for (;;) {
				for (; e.sibling === null;) {
					if (e.return === null || Gc(e.return)) return null;
					e = e.return;
				}
				for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
					if (e.tag === 27 && lf(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
					e.child.return = e, e = e.child;
				}
				if (!(e.flags & 2)) return e.stateNode;
			}
		}
		function qc(e, t, n, r) {
			var i = e.tag;
			if (i === 5 || i === 6) i = e.stateNode, t ? (cf(n), (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t)) : (cf(n), t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), i = n._reactRootContainer, i != null || t.onclick !== null || (t.onclick = Sn)), Rc(e, r), og = !0;
			else if (i !== 4 && (i === 27 && (Rc(e, r), r = null, lf(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (qc(e, t, n, r), e = e.sibling; e !== null;) qc(e, t, n, r), e = e.sibling;
		}
		function Jc(e, t, n, r) {
			var i = e.tag;
			if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Rc(e, r), og = !0;
			else if (i !== 4 && (i === 27 && (Rc(e, r), r = null, lf(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Jc(e, t, n, r), e = e.sibling; e !== null;) Jc(e, t, n, r), e = e.sibling;
		}
		function Yc(e) {
			for (var t, n = e.return; n !== null;) {
				if (Gc(n)) {
					t = n;
					break;
				}
				n = n.return;
			}
			n = null;
			for (var r = e.return; r !== null;) {
				if (Hc(r)) {
					var i = r.stateNode;
					n === null ? n = [i] : n.push(i);
				}
				if (Vc(r)) break;
				r = r.return;
			}
			if (t == null) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
			switch (t.tag) {
				case 27:
					t = t.stateNode, r = Kc(e), Jc(e, r, t, n);
					break;
				case 5:
					r = t.stateNode, t.flags & 32 && (of(r), t.flags &= -33), t = Kc(e), Jc(e, t, r, n);
					break;
				case 3:
				case 4:
					t = t.stateNode.containerInfo, r = Kc(e), qc(e, r, t, n);
					break;
				default: throw Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
			}
		}
		function Xc(e) {
			var t = e.stateNode, n = e.memoizedProps;
			try {
				O(e, mp, e.type, n, t, e);
			} catch (t) {
				Uu(e, e.return, t);
			}
		}
		function Zc(e) {
			(e.tag === 30 || e.subtreeFlags & 33554432) && (ES = !0);
		}
		function Qc() {
			var e = OS;
			return OS = null, e;
		}
		function $c(e, t, n, r, i) {
			return kS = 0, (t = el(e.child, t, n, r, i)) && e._debugTask != null && nb === null && (nb = e._debugTask), t;
		}
		function el(e, t, n, r, i) {
			for (var a = !1; e !== null;) {
				if (e.tag === 5) {
					var o = e.stateNode;
					if (r !== null) {
						var s = wf(o);
						r.push(s), s.view && (a = !0);
					} else a || wf(o).view && (a = !0);
					ES = !0, xf(o, kS === 0 ? t : t + "_" + kS, n), kS++;
				} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || el(e.child, t, n, r, i) && (a = !0);
				e = e.sibling;
			}
			return a;
		}
		function tl(e, t) {
			for (; e !== null;) e.tag === 5 ? Sf(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || tl(e.child, t), e = e.sibling;
		}
		function nl(e) {
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if ((e.tag !== 22 || e.memoizedState === null) && (nl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
					var t = e.memoizedProps;
					if (t.name == null || t.name === "auto") throw Error("Found a pair with an auto name. This is a bug in React.");
					var n = t.name;
					t = ur(t.default, t.share), t !== "none" && ($c(e, n, t, null, !1) || tl(e.child, !1));
				}
				e = e.sibling;
			}
		}
		function rl(e, t) {
			if (e.tag === 30) {
				var n = e.stateNode, r = e.memoizedProps, i = cr(r, n), a = ur(r.default, n.paired ? r.share : r.enter);
				a === "none" ? nl(e) : $c(e, i, a, null, !1) ? (nl(e), n.paired || t || ru(e, r.onEnter)) : tl(e.child, !1);
			} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) rl(e, t), e = e.sibling;
			else nl(e);
		}
		function il(e) {
			if (DS !== null && DS.size !== 0) {
				var t = DS;
				if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
					if (e.tag !== 22 || e.memoizedState === null) {
						if (e.tag === 30 && e.flags & 18874368) {
							var n = e.memoizedProps, r = n.name;
							if (r != null && r !== "auto") {
								var i = t.get(r);
								if (i !== void 0) {
									var a = ur(n.default, n.share);
									if (a !== "none" && ($c(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, ru(e, n.onShare)) : tl(e.child, !1)), t.delete(r), t.size === 0) break;
								}
							}
						}
						il(e);
					}
					e = e.sibling;
				}
			}
		}
		function al(e) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = cr(t, e.stateNode), r = DS === null ? void 0 : DS.get(n), i = ur(t.default, r === void 0 ? t.exit : t.share);
				i !== "none" && ($c(e, n, i, null, !1) ? r === void 0 ? ru(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, DS.delete(n), ru(e, t.onShare)) : tl(e.child, !1)), DS !== null && il(e);
			} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) al(e), e = e.sibling;
			else DS !== null && il(e);
		}
		function ol(e) {
			for (e = e.child; e !== null;) {
				if (e.tag === 30) {
					var t = e.memoizedProps, n = cr(t, e.stateNode);
					t = ur(t.default, t.update), e.flags &= -5, t !== "none" && $c(e, n, t, e.memoizedState = [], !1);
				} else e.subtreeFlags & 33554432 && ol(e);
				e = e.sibling;
			}
		}
		function sl(e) {
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var t = e.stateNode;
						t.paired !== null && (t.paired = null, tl(e.child, !1));
					}
					sl(e);
				}
				e = e.sibling;
			}
		}
		function cl(e) {
			if (e.tag === 30) e.stateNode.paired = null, tl(e.child, !1), sl(e);
			else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) cl(e), e = e.sibling;
			else sl(e);
		}
		function ll(e) {
			for (e = e.child; e !== null;) e.tag === 30 ? tl(e.child, !1) : e.subtreeFlags & 33554432 && ll(e), e = e.sibling;
		}
		function ul(e, t, n, r, i, a, o) {
			for (var s = !1; t !== null;) {
				if (t.tag === 5) {
					var c = t.stateNode;
					if (a !== null && kS < a.length) {
						var l = a[kS], u = wf(c);
						(l.view || u.view) && (s = !0);
						var d;
						if (d = !(e.flags & 4)) {
							if (u.clip) d = !0;
							else {
								d = l.rect;
								var f = u.rect;
								d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
							}
						}
						d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
					} else e.flags |= 32;
					e.flags & 4 && xf(c, kS === 0 ? n : n + "_" + kS, i), s && e.flags & 4 || (OS === null && (OS = []), OS.push(c, kS === 0 ? r : r + "_" + kS, t.memoizedProps)), kS++;
				} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : ul(e, t.child, n, r, i, a, o) && (s = !0));
				t = t.sibling;
			}
			return s;
		}
		function dl(e, t) {
			for (e = e.child; e !== null;) {
				if (e.tag === 30) {
					var n = e.memoizedProps, r = e.stateNode, i = cr(n, r), a = ur(n.default, n.update);
					if (t) {
						r = r.clones;
						var o = r === null ? null : r.map(Tf);
					} else o = e.memoizedState, e.memoizedState = null;
					r = e;
					var s = e.child, c = i;
					kS = 0, a = ul(r, s, c, i, a, o, !1), e.flags & 4 && a && (t || ru(e, n.onUpdate));
				} else e.subtreeFlags & 33554432 && dl(e, t);
				e = e.sibling;
			}
		}
		function fl(e) {
			var t = e.memoizedProps.name;
			if (t != null && t !== "auto") {
				var n = AS.get(t);
				if (n !== void 0) {
					if (n !== e && n !== e.alternate && !jS[t]) {
						jS[t] = !0;
						var r = JSON.stringify(t);
						O(e, function() {
							console.error("There are two <ViewTransition name=%s> components with the same name mounted at the same time. This is not supported and will cause View Transitions to error. Try to use a more unique name e.g. by using a namespace prefix and adding the id of an item to the name.", r);
						}), O(n, function() {
							console.error("The existing <ViewTransition name=%s> duplicate has this stack trace.", r);
						});
					}
				} else AS.set(t, e);
			}
		}
		function pl(e) {
			var t = e.memoizedProps.name;
			if (t != null && t !== "auto") {
				var n = AS.get(t);
				n === void 0 || n !== e && n !== e.alternate || AS.delete(t);
			}
		}
		function ml(e, t) {
			return t.tag === 31 ? (t = t.memoizedState, e.memoizedState !== null && t === null) : t.tag === 13 ? (e = e.memoizedState, t = t.memoizedState, e !== null && e.dehydrated !== null && (t === null || t.dehydrated === null)) : t.tag === 3 && e.memoizedState.isDehydrated && !(t.flags & 256);
		}
		function hl(e, t, n) {
			if (e = e.containerInfo, bT = gE, e = nr(e), rr(e)) {
				if ("selectionStart" in e) var r = {
					start: e.selectionStart,
					end: e.selectionEnd
				};
				else e: {
					r = (r = e.ownerDocument) && r.defaultView || window;
					var i = r.getSelection && r.getSelection();
					if (i && i.rangeCount !== 0) {
						r = i.anchorNode;
						var a = i.anchorOffset, o = i.focusNode;
						i = i.focusOffset;
						try {
							r.nodeType, o.nodeType;
						} catch {
							r = null;
							break e;
						}
						var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
						t: for (;;) {
							for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
							for (;;) {
								if (f === e) break t;
								if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
								f = p, p = f.parentNode;
							}
							f = m;
						}
						r = c === -1 || l === -1 ? null : {
							start: c,
							end: l
						};
					} else r = null;
				}
				r ||= {
					start: 0,
					end: 0
				};
			} else r = null;
			for (xT = {
				focusedElem: e,
				selectionRange: r
			}, gE = !1, n = (n & 335544064) === n, BS = t, t = n ? 9270 : 1024; BS !== null;) {
				if (e = BS, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && al(r[a]);
				if (e.alternate === null && e.flags & 2) n && Zc(e), gl(n);
				else {
					if (e.tag === 22) {
						if (r = e.alternate, e.memoizedState !== null) {
							r !== null && r.memoizedState === null && n && al(r), gl(n);
							continue;
						}
						if (r !== null && r.memoizedState !== null) {
							n && Zc(e), gl(n);
							continue;
						}
					}
					r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, BS = r) : (n && ol(e), gl(n));
				}
			}
			DS = null;
		}
		function gl(e) {
			for (; BS !== null;) {
				var t = BS, n = t, r = e, i = n.alternate, a = n.flags;
				switch (n.tag) {
					case 0:
					case 11:
					case 15: break;
					case 1:
						a & 1024 && i !== null && jc(n, i);
						break;
					case 3:
						if (a & 1024) {
							if (r = n.stateNode.containerInfo, n = r.nodeType, n === 9) Zf(r);
							else if (n === 1) switch (r.nodeName) {
								case "HEAD":
								case "HTML":
								case "BODY":
									Zf(r);
									break;
								default: r.textContent = "";
							}
						}
						break;
					case 5:
					case 26:
					case 27:
					case 6:
					case 4:
					case 17: break;
					case 30:
						r && i !== null && (r = i, i = n, n = cr(r.memoizedProps, r.stateNode), i = i.memoizedProps, i = ur(i.default, i.update), i !== "none" && $c(r, n, i, r.memoizedState = [], !0));
						break;
					default: if (a & 1024) throw Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
				}
				if (r = t.sibling, r !== null) {
					r.return = t.return, BS = r;
					break;
				}
				BS = t.return;
			}
		}
		function _l(e, t, n) {
			var r = Ii(), i = Ri(), a = Bi(), o = Vi(), s = n.flags;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Nl(e, n), s & 4 && Cc(n, wx | Sx);
					break;
				case 1:
					if (Nl(e, n), s & 4) {
						if (e = n.stateNode, t === null) n.type.defaultProps || "ref" in n.memoizedProps || yS || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", T(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", T(n) || "instance")), Sc(n) ? (qi(), O(n, kb, n, e), Gi()) : O(n, kb, n, e);
						else {
							var c = ws(n.type, t.memoizedProps);
							t = t.memoizedState, n.type.defaultProps || "ref" in n.memoizedProps || yS || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", T(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", T(n) || "instance")), Sc(n) ? (qi(), O(n, jb, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate), Gi()) : O(n, jb, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate);
						}
					}
					s & 64 && kc(n), s & 512 && Pc(n, n.return);
					break;
				case 3:
					if (t = Mi(), Nl(e, n), s & 64 && (s = n.updateQueue, s !== null)) {
						if (c = null, n.child !== null) switch (n.child.tag) {
							case 27:
							case 5:
							case 1: c = n.child.stateNode;
						}
						try {
							O(n, Aa, s, c);
						} catch (e) {
							Uu(n, n.return, e);
						}
					}
					e.effectDuration += Ni(t);
					break;
				case 27: t === null && s & 4 && Xc(n);
				case 26:
				case 5:
					if (Nl(e, n), t === null) {
						if (s & 4) Uc(n);
						else if (s & 64) {
							e = n.type, t = n.memoizedProps, c = n.stateNode;
							try {
								O(n, rf, c, e, t, n);
							} catch (e) {
								Uu(n, n.return, e);
							}
						}
					}
					s & 512 && Pc(n, n.return);
					break;
				case 12:
					if (s & 4) {
						s = Mi(), Nl(e, n), e = n.stateNode, e.effectDuration += Pi(s);
						try {
							O(n, Ic, n, t, wy, e.effectDuration);
						} catch (e) {
							Uu(n, n.return, e);
						}
					} else Nl(e, n);
					break;
				case 31:
					Nl(e, n), s & 4 && wl(e, n);
					break;
				case 13:
					Nl(e, n), s & 4 && Tl(e, n), s & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (s = qu.bind(null, n), np(e, s))));
					break;
				case 22:
					if (s = n.memoizedState !== null || FS, !s) {
						var l = t !== null && t.memoizedState !== null || IS;
						t = FS, c = IS, FS = s, (IS = l) && !c ? (s = PS, n.subtreeFlags & 8772 && (s |= NS), Ll(e, n, s), (n.mode & G) !== W && 0 <= q && 0 <= J && .05 < J - q && vr(n, q, J)) : Nl(e, n), FS = t, IS = c;
					}
					break;
				case 30:
					s & 18874368 && fl(n), Nl(e, n), s & 512 && Pc(n, n.return);
					break;
				case 7: s & 512 && Pc(n, n.return);
				default: Nl(e, n);
			}
			(n.mode & G) !== W && 0 <= q && 0 <= J && ((jy || .05 < ky) && xr(n, q, J, ky, Ay), n.alternate === null && n.return !== null && n.return.alternate !== null && .05 < J - q && (ml(n.return.alternate, n.return) || _r(n, q, J, "Mount"))), Li(r), zi(i), Ay = a, jy = o;
		}
		function vl(e, t) {
			for (e = e.child; e !== null;) yl(e, t), e = e.sibling;
		}
		function yl(e, t) {
			switch (e.tag) {
				case 5:
				case 26:
					try {
						var n = e.stateNode;
						t ? O(e, hf, n) : O(e, vf, e.stateNode, e.memoizedProps);
					} catch (t) {
						Uu(e, e.return, t);
					}
					bl(e, t);
					break;
				case 6:
					try {
						var r = e.stateNode;
						t ? O(e, gf, r) : O(e, yf, r, e.memoizedProps), og = !0;
					} catch (t) {
						Uu(e, e.return, t);
					}
					break;
				case 18:
					try {
						var i = e.stateNode;
						t ? O(e, mf, i) : O(e, _f, e.stateNode);
					} catch (t) {
						Uu(e, e.return, t);
					}
					break;
				case 22:
				case 23:
					e.memoizedState === null && vl(e, t);
					break;
				default: vl(e, t);
			}
		}
		function bl(e, t) {
			if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
				e: {
					var n = e, r = t;
					switch (n.tag) {
						case 4:
							yl(n, r);
							break e;
						case 22:
							n.memoizedState === null && bl(n, r);
							break e;
						default: bl(n, r);
					}
				}
				e = e.sibling;
			}
		}
		function xl(e) {
			var t = e.alternate;
			t !== null && (e.alternate = null, xl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ct(t)), e.stateNode = null, e._debugOwner = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
		}
		function Sl(e, t, n) {
			for (n = n.child; n !== null;) Cl(e, t, n), n = n.sibling;
		}
		function Cl(e, t, n) {
			if (Ah && typeof Ah.onCommitFiberUnmount == "function") try {
				Ah.onCommitFiberUnmount(kh, n);
			} catch (e) {
				jh || (jh = !0, console.error("React instrumentation encountered an error: %o", e));
			}
			var r = Ii(), i = Ri(), a = Bi(), o = Vi();
			switch (n.tag) {
				case 26:
					IS || Fc(n, t), Sl(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !IS && (e = n.stateNode, e.parentNode.removeChild(e));
					break;
				case 27:
					IS || Fc(n, t), Bc(n);
					var s = qS, c = JS;
					lf(n.type) && (qS = n.stateNode, JS = !1), Sl(e, t, n), O(n, hp, n.stateNode, n.type, n.memoizedProps), qS = s, JS = c;
					break;
				case 5: IS || Fc(n, t), Bc(n);
				case 6:
					if (n.tag === 6 && Bc(n), s = qS, c = JS, qS = null, Sl(e, t, n), qS = s, JS = c, qS !== null) {
						if (JS) try {
							O(n, df, qS, n.stateNode), og = !0;
						} catch (e) {
							Uu(n, t, e);
						}
						else try {
							O(n, uf, qS, n.stateNode), og = !0;
						} catch (e) {
							Uu(n, t, e);
						}
					}
					break;
				case 18:
					qS !== null && (JS ? (e = qS, ff(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), hm(e)) : ff(qS, n.stateNode));
					break;
				case 4:
					s = qS, c = JS, qS = n.stateNode.containerInfo, JS = !0, Sl(e, t, n), qS = s, JS = c;
					break;
				case 0:
				case 11:
				case 14:
				case 15:
					Ec(Cx, n, t), IS || wc(n, t, wx), Sl(e, t, n);
					break;
				case 1:
					IS || (Fc(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function" && Mc(n, t, s)), Sl(e, t, n);
					break;
				case 21:
					Sl(e, t, n);
					break;
				case 22:
					IS = (s = IS) || n.memoizedState !== null, Sl(e, t, n), IS = s;
					break;
				case 30:
					n.flags & 18874368 && pl(n), Fc(n, t), Sl(e, t, n);
					break;
				case 7:
					IS || Fc(n, t), Sl(e, t, n);
					break;
				default: Sl(e, t, n);
			}
			(n.mode & G) !== W && 0 <= q && 0 <= J && (jy || .05 < ky) && xr(n, q, J, ky, Ay), Li(r), zi(i), Ay = a, jy = o;
		}
		function wl(e, t) {
			if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
				e = e.dehydrated;
				try {
					O(t, lp, e);
				} catch (e) {
					Uu(t, t.return, e);
				}
			}
		}
		function Tl(e, t) {
			if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
				O(t, up, e);
			} catch (e) {
				Uu(t, t.return, e);
			}
		}
		function El(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new zS()), t;
				case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new zS()), t;
				default: throw Error("Unexpected Suspense handler tag (" + e.tag + "). This is a bug in React.");
			}
		}
		function Dl(e, t) {
			var n = El(e);
			t.forEach(function(t) {
				if (!n.has(t)) {
					if (n.add(t), Mh) {
						if (VS !== null && HS !== null) $u(HS, VS);
						else throw Error("Expected finished root and lanes to be set. This is a bug in React.");
					}
					var r = Ju.bind(null, e, t);
					t.then(r, r);
				}
			});
		}
		function P(e, t, n) {
			var r = t.deletions;
			if (r !== null) for (var i = 0; i < r.length; i++) {
				var a = e, o = t, s = r[i], c = Ii(), l = o;
				e: for (; l !== null;) {
					switch (l.tag) {
						case 27:
							if (lf(l.type)) {
								qS = l.stateNode, JS = !1;
								break e;
							}
							break;
						case 5:
							qS = l.stateNode, JS = !1;
							break e;
						case 3:
						case 4:
							qS = l.stateNode.containerInfo, JS = !0;
							break e;
					}
					l = l.return;
				}
				if (qS === null) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
				Cl(a, o, s), qS = null, JS = !1, (s.mode & G) !== W && 0 <= q && 0 <= J && .05 < J - q && _r(s, q, J, "Unmount"), Li(c), a = s, o = a.alternate, o !== null && (o.return = null), a.return = null;
			}
			if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Ol(t, e, n), t = t.sibling;
		}
		function Ol(e, t, n) {
			var r = Ii(), i = Ri(), a = Bi(), o = Vi(), s = e.alternate, c = e.flags;
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					if (c & 4 && (s = e.updateQueue, s = s === null ? null : s.events, s !== null)) for (var l = 0; l < s.length; l++) {
						var u = s[l];
						u.ref.impl = u.nextImpl;
					}
					P(t, e, n), kl(e), c & 4 && (Ec(Cx | Sx, e, e.return), Tc(Cx | Sx, e), wc(e, e.return, wx | Sx));
					break;
				case 1:
					P(t, e, n), kl(e), c & 512 && (IS || s === null || Fc(s, s.return)), c & 64 && FS && (t = e.updateQueue, t !== null && (n = t.callbacks, n !== null && (c = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = c === null ? n : c.concat(n))));
					break;
				case 26:
					if (l = YS, P(t, e, n), kl(e), c & 512 && (IS || s === null || Fc(s, s.return)), c & 4) {
						if (c = s === null ? null : s.memoizedState, n = e.memoizedState, s === null) {
							if (n === null) {
								if (e.stateNode === null) {
									if (FS) e.stateNode = Yd(e.type, e.memoizedProps, t.containerInfo, e);
									else {
										e: {
											t = e.type, n = e.memoizedProps, c = l.ownerDocument || l;
											t: switch (t) {
												case "title":
													s = c.getElementsByTagName("title")[0], (!s || s[Zh] || s[Wh] || s.namespaceURI === Ig || s.hasAttribute("itemprop")) && (s = c.createElement(t), c.head.insertBefore(s, c.querySelector("head > title"))), Md(s, t, n), s[Wh] = e, pt(s), t = s;
													break e;
												case "link":
													if (l = jp("link", "href", c).get(t + (n.href || ""))) {
														for (u = 0; u < l.length; u++) if (s = l[u], s.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && s.getAttribute("rel") === (n.rel == null ? null : n.rel) && s.getAttribute("title") === (n.title == null ? null : n.title) && s.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
															l.splice(u, 1);
															break t;
														}
													}
													s = c.createElement(t), Md(s, t, n), c.head.appendChild(s);
													break;
												case "meta":
													if (l = jp("meta", "content", c).get(t + (n.content || ""))) {
														for (u = 0; u < l.length; u++) if (s = l[u], Re(n.content, "content"), s.getAttribute("content") === (n.content == null ? null : "" + n.content) && s.getAttribute("name") === (n.name == null ? null : n.name) && s.getAttribute("property") === (n.property == null ? null : n.property) && s.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && s.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
															l.splice(u, 1);
															break t;
														}
													}
													s = c.createElement(t), Md(s, t, n), c.head.appendChild(s);
													break;
												default: throw Error("getNodesForType encountered a type it did not expect: \"" + t + "\". This is a bug in React.");
											}
											s[Wh] = e, pt(s), t = s;
										}
										e.stateNode = t;
									}
								} else FS || Mp(l, e.type, e.stateNode);
							} else e.stateNode = Dp(l, n, e.memoizedProps);
						} else c === n ? n === null && e.stateNode !== null && Wc(e, e.memoizedProps, s.memoizedProps) : (c === null ? (t = s.stateNode, t === null || IS || t.parentNode.removeChild(t)) : c.count--, n === null ? FS || Mp(l, e.type, e.stateNode) : Dp(l, n, e.memoizedProps));
					}
					break;
				case 27:
					P(t, e, n), kl(e), c & 512 && (IS || s === null || Fc(s, s.return)), s !== null && c & 4 && Wc(e, e.memoizedProps, s.memoizedProps);
					break;
				case 5:
					if (l = LS, LS = !1, P(t, e, n), LS = l, kl(e), c & 512 && (IS || s === null || Fc(s, s.return)), e.flags & 32) {
						t = e.stateNode;
						try {
							O(e, of, t), og = !0;
						} catch (t) {
							Uu(e, e.return, t);
						}
					}
					c & 4 && e.stateNode != null && (t = e.memoizedProps, Wc(e, t, s === null ? t : s.memoizedProps)), c & 1024 && (RS = !0, e.type !== "form" && console.error("Unexpected host component type. Expected a form. This is a bug in React."));
					break;
				case 6:
					if (P(t, e, n), kl(e), c & 4) {
						if (e.stateNode === null) throw Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
						t = e.memoizedProps, n = s === null ? t : s.memoizedProps, c = e.stateNode;
						try {
							O(e, sf, c, n, t), og = !0;
						} catch (t) {
							Uu(e, e.return, t);
						}
					}
					break;
				case 3:
					if (l = Mi(), og = !1, GT = null, u = YS, YS = _p(t.containerInfo), P(t, e, n), YS = u, kl(e), c & 4 && s !== null && s.memoizedState.isDehydrated) try {
						O(e, cp, t.containerInfo);
					} catch (t) {
						Uu(e, e.return, t);
					}
					RS && (RS = !1, Al(e)), t.effectDuration += Ni(l), og = !1;
					break;
				case 4:
					c = LS, LS = FS, s = yt(), l = YS, YS = _p(e.stateNode.containerInfo), P(t, e, n), kl(e), YS = l, og && WS && (GS = !0), og = s, LS = c;
					break;
				case 12:
					c = Mi(), P(t, e, n), kl(e), e.stateNode.effectDuration += Pi(c);
					break;
				case 31:
					P(t, e, n), kl(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Dl(e, t)));
					break;
				case 13:
					P(t, e, n), kl(e), e.child.flags & 8192 && e.memoizedState !== null != (s !== null && s.memoizedState !== null) && (zC = bh()), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Dl(e, t)));
					break;
				case 22:
					l = e.memoizedState !== null, u = s !== null && s.memoizedState !== null;
					var d = FS, f = IS, p = LS;
					FS = d || l, LS = p || l, IS = f || u, P(t, e, n), IS = f, LS = p, FS = d, u && !l && !d && !f && (e.mode & G) !== W && 0 <= q && 0 <= J && .05 < J - q && vr(e, q, J), kl(e), c & 8192 && (t = e.stateNode, t._visibility = l ? t._visibility & ~Mv : t._visibility | Mv, !l || s === null || u || FS || IS || (t = PS, n = u || IS, s = FS, u = IS, FS = l || FS, IS = n, Fl(e, t), (e.mode & G) !== W && 0 <= q && 0 <= J && .05 < J - q && _r(e, q, J, "Disconnect"), FS = s, IS = u), !l && LS || vl(e, l)), c & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Dl(e, n))));
					break;
				case 19:
					P(t, e, n), kl(e), c & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Dl(e, t)));
					break;
				case 30:
					c & 512 && (IS || s === null || Fc(s, s.return)), c = yt(), l = WS, u = (n & 335544064) === n, d = e.memoizedProps, WS = u && ur(d.default, d.update) !== "none", P(t, e, n), kl(e), u && s !== null && og && (e.flags |= 4), WS = l, og = c;
					break;
				case 21: break;
				case 7: c & 512 && (IS || s === null || Fc(s, s.return)), s && s.stateNode !== null && (s.stateNode._fragmentFiber = e);
				default: P(t, e, n), kl(e);
			}
			(e.mode & G) !== W && 0 <= q && 0 <= J && ((jy || .05 < ky) && xr(e, q, J, ky, Ay), e.alternate === null && e.return !== null && e.return.alternate !== null && .05 < J - q && (ml(e.return.alternate, e.return) || _r(e, q, J, "Mount"))), Li(r), zi(i), Ay = a, jy = o;
		}
		function kl(e) {
			var t = e.flags;
			if (t & 2) {
				try {
					O(e, Yc, e);
				} catch (t) {
					Uu(e, e.return, t);
				}
				e.flags &= -3;
			}
			t & 4096 && (e.flags &= -4097);
		}
		function Al(e) {
			if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
				var t = e;
				Al(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gE = !0, t.reset(), gE = !1), e = e.sibling;
			}
		}
		function jl(e, t) {
			if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Ml(t, e), t = t.sibling;
			else dl(t, !1);
		}
		function Ml(e, t) {
			var n = e.alternate;
			if (n === null) rl(e, !1);
			else switch (e.tag) {
				case 3:
					if (KS = US = !1, Qc(), jl(t, e), !US && !GS) {
						if (e = OS, e !== null) for (var r = 0; r < e.length; r += 3) {
							n = e[r];
							var i = e[r + 1];
							Sf(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
								opacity: [0, 0],
								pointerEvents: ["none", "none"]
							}, {
								duration: 0,
								fill: "forwards",
								pseudoElement: "::view-transition-group(" + i + ")"
							});
						}
						e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(root)"
						}), e.animate({
							width: [0, 0],
							height: [0, 0]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition"
						})), KS = !0;
					}
					OS = null;
					break;
				case 5:
					jl(t, e);
					break;
				case 4:
					r = US, US = !1, jl(t, e), US && (GS = !0), US = r;
					break;
				case 22:
					e.memoizedState === null && (n.memoizedState === null ? jl(t, e) : rl(e, !1));
					break;
				case 30:
					r = US, i = Qc(), US = !1, jl(t, e), US && (e.flags |= 4);
					var a = e.memoizedProps, o = e.stateNode;
					t = cr(a, o), o = cr(n.memoizedProps, o);
					var s = ur(a.default, a.update);
					s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, kS = 0, t = ul(e, n, t, o, s, a, !0), kS !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (ru(e, e.memoizedProps.onUpdate), OS = i) : i !== null && (i.push.apply(i, OS), OS = i), US = e.flags & 32 ? !0 : r;
					break;
				default: jl(t, e);
			}
		}
		function Nl(e, t) {
			if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) _l(e, t.alternate, t), t = t.sibling;
		}
		function Pl(e, t) {
			var n = Ii(), r = Ri(), i = Bi(), a = Vi();
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					wc(e, e.return, wx), Fl(e, t);
					break;
				case 1:
					Fc(e, e.return);
					var o = e.stateNode;
					typeof o.componentWillUnmount == "function" && Mc(e, e.return, o), Fl(e, t);
					break;
				case 27: (t & PS) !== MS && O(e, hp, e.stateNode, e.type, e.memoizedProps);
				case 5:
					Fc(e, e.return), e.tag !== 5 && e.tag !== 27 || Bc(e), Fl(e, t);
					break;
				case 6:
					Bc(e);
					break;
				case 26:
					Fc(e, e.return), o = e.stateNode, e.memoizedState !== null || o === null || IS || o.parentNode.removeChild(o), Fl(e, t);
					break;
				case 22:
					e.memoizedState === null && Fl(e, t);
					break;
				case 30:
					e.flags & 18874368 && pl(e), Fc(e, e.return), Fl(e, t);
					break;
				case 7: Fc(e, e.return);
				default: Fl(e, t);
			}
			(e.mode & G) !== W && 0 <= q && 0 <= J && (jy || .05 < ky) && xr(e, q, J, ky, Ay), Li(n), zi(r), Ay = i, jy = a;
		}
		function Fl(e, t) {
			for (e = e.child; e !== null;) Pl(e, t), e = e.sibling;
		}
		function Il(e, t, n, r) {
			var i = Ii(), a = Ri(), o = Bi(), s = Vi(), c = n.flags, l = (r & NS) !== MS;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Ll(e, n, r), Cc(n, wx);
					break;
				case 1:
					if (Ll(e, n, r), t = n.stateNode, typeof t.componentDidMount == "function" && O(n, kb, n, t), t = n.updateQueue, t !== null) {
						e = n.stateNode;
						try {
							O(n, ka, t, e);
						} catch (e) {
							Uu(n, n.return, e);
						}
					}
					l && c & 64 && kc(n), Pc(n, n.return);
					break;
				case 27: (r & PS) !== MS && Xc(n);
				case 5:
					n.tag !== 5 && n.tag !== 27 || zc(n), Ll(e, n, r), l && t === null && c & 4 && Uc(n), Pc(n, n.return);
					break;
				case 6:
					zc(n);
					break;
				case 26:
					var u = n.stateNode;
					n.memoizedState !== null || u === null || FS || Mp(_p(u.ownerDocument), n.type, u), Ll(e, n, r), l && t === null && c & 4 && Uc(n), Pc(n, n.return);
					break;
				case 12:
					if (l && c & 4) {
						c = Mi(), Ll(e, n, r), l = n.stateNode, l.effectDuration += Pi(c);
						try {
							O(n, Ic, n, t, wy, l.effectDuration);
						} catch (e) {
							Uu(n, n.return, e);
						}
					} else Ll(e, n, r);
					break;
				case 31:
					Ll(e, n, r), l && c & 4 && wl(e, n);
					break;
				case 13:
					Ll(e, n, r), l && c & 4 && Tl(e, n);
					break;
				case 22:
					n.memoizedState === null && Ll(e, n, r), Pc(n, n.return);
					break;
				case 30:
					Ll(e, n, r), c & 18874368 && fl(n), Pc(n, n.return);
					break;
				case 7: Pc(n, n.return);
				default: Ll(e, n, r);
			}
			(n.mode & G) !== W && 0 <= q && 0 <= J && (jy || .05 < ky) && xr(n, q, J, ky, Ay), Li(i), zi(a), Ay = o, jy = s;
		}
		function Ll(e, t, n) {
			for (n = t.subtreeFlags & 8772 ? n : n & ~NS, t = t.child; t !== null;) Il(e, t.alternate, t, n), t = t.sibling;
		}
		function Rl(e, t) {
			var n = null;
			e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && Ei(e), n != null && Di(n));
		}
		function zl(e, t) {
			e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (Ei(t), e != null && Di(e));
		}
		function Bl(e, t, n, r, i) {
			var a = (n & 335544064) === n;
			if (t.subtreeFlags & (a ? 10262 : 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (t = t.child; t !== null;) a = t.sibling, Vl(e, t, n, r, a === null ? i : a.actualStartTime), t = a;
			else a && ll(t);
		}
		function Vl(e, t, n, r, i) {
			var a = Ii(), o = Ri(), s = Bi(), c = Vi(), l = Ev, u = (n & 335544064) === n;
			u && t.alternate === null && t.return !== null && t.return.alternate !== null && cl(t);
			var d = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					(t.mode & G) !== W && 0 < t.actualStartTime && t.flags & 1 && yr(t, t.actualStartTime, i, XS, n), Bl(e, t, n, r, i), d & 2048 && Dc(t, Tx | Sx);
					break;
				case 1:
					(t.mode & G) !== W && 0 < t.actualStartTime && (t.flags & 128 ? br(t, t.actualStartTime, i, []) : t.flags & 1 && yr(t, t.actualStartTime, i, XS, n)), Bl(e, t, n, r, i);
					break;
				case 3:
					var f = Mi(), p = XS;
					XS = t.alternate !== null && t.alternate.memoizedState.isDehydrated && !(t.flags & 256), Bl(e, t, n, r, i), XS = p, u && KS && (n = e.containerInfo, n = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, n.style.viewTransitionName === "root" && (n.style.viewTransitionName = ""), n = n.ownerDocument.documentElement, n !== null && n.style.viewTransitionName === "none" && (n.style.viewTransitionName = "")), d & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), r = t.memoizedState.cache, r !== n && (Ei(r), n != null && Di(n))), e.passiveEffectDuration += Ni(f);
					break;
				case 12:
					if (d & 2048) {
						d = Mi(), Bl(e, t, n, r, i), e = t.stateNode, e.passiveEffectDuration += Pi(d);
						try {
							O(t, Lc, t, t.alternate, wy, e.passiveEffectDuration);
						} catch (e) {
							Uu(t, t.return, e);
						}
					} else Bl(e, t, n, r, i);
					break;
				case 31:
					d = XS, f = t.alternate === null ? null : t.alternate.memoizedState, u = t.memoizedState, f !== null && u === null ? (u = t.deletions, u !== null && 0 < u.length && u[0].tag === 18 ? (XS = !1, f = f.hydrationErrors, f !== null && br(t, t.actualStartTime, i, f)) : XS = !0) : XS = !1, Bl(e, t, n, r, i), XS = d;
					break;
				case 13:
					d = XS, f = t.alternate === null ? null : t.alternate.memoizedState, u = t.memoizedState, f === null || f.dehydrated === null || u !== null && u.dehydrated !== null ? XS = !1 : (u = t.deletions, u !== null && 0 < u.length && u[0].tag === 18 ? (XS = !1, f = f.hydrationErrors, f !== null && br(t, t.actualStartTime, i, f)) : XS = !0), Bl(e, t, n, r, i), XS = d;
					break;
				case 23: break;
				case 22:
					p = t.stateNode, f = t.alternate, t.memoizedState === null ? (u && f !== null && f.memoizedState !== null && cl(t), p._visibility & Nv ? Bl(e, t, n, r, i) : (p._visibility |= Nv, Hl(e, t, n, r, !!(t.subtreeFlags & 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), i), (t.mode & G) === W || XS || (e = t.actualStartTime, 0 <= e && .05 < i - e && vr(t, e, i), 0 <= q && 0 <= J && .05 < J - q && vr(t, q, J)))) : (u && f !== null && f.memoizedState === null && cl(f), p._visibility & Nv ? Bl(e, t, n, r, i) : Wl(e, t, n, r, i)), d & 2048 && Rl(f, t);
					break;
				case 24:
					Bl(e, t, n, r, i), d & 2048 && zl(t.alternate, t);
					break;
				case 30:
					u && (d = t.alternate, d !== null && (tl(d.child, !0), tl(t.child, !0))), Bl(e, t, n, r, i);
					break;
				default: Bl(e, t, n, r, i);
			}
			(t.mode & G) !== W && ((e = !XS && t.alternate === null && t.return !== null && t.return.alternate !== null) && (n = t.actualStartTime, 0 <= n && .05 < i - n && _r(t, n, i, "Mount")), 0 <= q && 0 <= J && ((jy || .05 < ky) && xr(t, q, J, ky, Ay), e && .05 < J - q && _r(t, q, J, "Mount"))), Li(a), zi(o), Ay = s, jy = c, Ev = l;
		}
		function Hl(e, t, n, r, i, a) {
			for (i &&= !!(t.subtreeFlags & 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), t = t.child; t !== null;) {
				var o = t.sibling;
				Ul(e, t, n, r, i, o === null ? a : o.actualStartTime), t = o;
			}
		}
		function Ul(e, t, n, r, i, a) {
			var o = Ii(), s = Ri(), c = Bi(), l = Vi(), u = Ev;
			i && (t.mode & G) !== W && 0 < t.actualStartTime && t.flags & 1 && yr(t, t.actualStartTime, a, XS, n);
			var d = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					Hl(e, t, n, r, i, a), Dc(t, Tx);
					break;
				case 23: break;
				case 22:
					var f = t.stateNode;
					t.memoizedState === null ? (f._visibility |= Nv, Hl(e, t, n, r, i, a)) : f._visibility & Nv ? Hl(e, t, n, r, i, a) : Wl(e, t, n, r, a), i && d & 2048 && Rl(t.alternate, t);
					break;
				case 24:
					Hl(e, t, n, r, i, a), i && d & 2048 && zl(t.alternate, t);
					break;
				default: Hl(e, t, n, r, i, a);
			}
			(t.mode & G) !== W && 0 <= q && 0 <= J && (jy || .05 < ky) && xr(t, q, J, ky, Ay), Li(o), zi(s), Ay = c, jy = l, Ev = u;
		}
		function Wl(e, t, n, r, i) {
			if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (var a = t.child; a !== null;) {
				t = a.sibling;
				var o = e, s = n, c = r, l = t === null ? i : t.actualStartTime, u = Ev;
				(a.mode & G) !== W && 0 < a.actualStartTime && a.flags & 1 && yr(a, a.actualStartTime, l, XS, s);
				var d = a.flags;
				switch (a.tag) {
					case 22:
						Wl(o, a, s, c, l), d & 2048 && Rl(a.alternate, a);
						break;
					case 24:
						Wl(o, a, s, c, l), d & 2048 && zl(a.alternate, a);
						break;
					default: Wl(o, a, s, c, l);
				}
				Ev = u, a = t;
			}
		}
		function Gl(e, t, n) {
			if (e.subtreeFlags & ZS) for (e = e.child; e !== null;) Kl(e, t, n), e = e.sibling;
		}
		function Kl(e, t, n) {
			switch (e.tag) {
				case 26:
					Gl(e, t, n), e.flags & ZS && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Lp(n, e)) : Rp(n, YS, e.memoizedState, e.memoizedProps));
					break;
				case 5:
					Gl(e, t, n), e.flags & ZS && (e = e.stateNode, (t & 335544128) === t && Lp(n, e));
					break;
				case 3:
				case 4:
					var r = YS;
					YS = _p(e.stateNode.containerInfo), Gl(e, t, n), YS = r;
					break;
				case 22:
					e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = ZS, ZS = 16777216, Gl(e, t, n), ZS = r) : Gl(e, t, n));
					break;
				case 30:
					if ((e.flags & ZS) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
						var i = e.stateNode;
						i.paired = null, DS === null && (DS = /* @__PURE__ */ new Map()), DS.set(r, i);
					}
					Gl(e, t, n);
					break;
				default: Gl(e, t, n);
			}
		}
		function ql(e) {
			var t = e.alternate;
			if (t !== null && (e = t.child, e !== null)) {
				t.child = null;
				do
					t = e.sibling, e.sibling = null, e = t;
				while (e !== null);
			}
		}
		function Jl(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = Ii();
					BS = r, Ql(r, e), (r.mode & G) !== W && 0 <= q && 0 <= J && .05 < J - q && _r(r, q, J, "Unmount"), Li(i);
				}
				ql(e);
			}
			if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Yl(e), e = e.sibling;
		}
		function Yl(e) {
			var t = Ii(), n = Ri(), r = Bi(), i = Vi();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					Jl(e), e.flags & 2048 && Oc(e, e.return, Tx | Sx);
					break;
				case 3:
					var a = Mi();
					Jl(e), e.stateNode.passiveEffectDuration += Ni(a);
					break;
				case 12:
					a = Mi(), Jl(e), e.stateNode.passiveEffectDuration += Pi(a);
					break;
				case 22:
					a = e.stateNode, e.memoizedState !== null && a._visibility & Nv && (e.return === null || e.return.tag !== 13) ? (a._visibility &= ~Nv, Xl(e), (e.mode & G) !== W && 0 <= q && 0 <= J && .05 < J - q && _r(e, q, J, "Disconnect")) : Jl(e);
					break;
				default: Jl(e);
			}
			(e.mode & G) !== W && 0 <= q && 0 <= J && (jy || .05 < ky) && xr(e, q, J, ky, Ay), Li(t), zi(n), jy = i, Ay = r;
		}
		function Xl(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = Ii();
					BS = r, Ql(r, e), (r.mode & G) !== W && 0 <= q && 0 <= J && .05 < J - q && _r(r, q, J, "Unmount"), Li(i);
				}
				ql(e);
			}
			for (e = e.child; e !== null;) Zl(e), e = e.sibling;
		}
		function Zl(e) {
			var t = Ii(), n = Ri(), r = Bi(), i = Vi();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					Oc(e, e.return, Tx), Xl(e);
					break;
				case 22:
					var a = e.stateNode;
					a._visibility & Nv && (a._visibility &= ~Nv, Xl(e));
					break;
				default: Xl(e);
			}
			(e.mode & G) !== W && 0 <= q && 0 <= J && (jy || .05 < ky) && xr(e, q, J, ky, Ay), Li(t), zi(n), jy = i, Ay = r;
		}
		function Ql(e, t) {
			for (; BS !== null;) {
				var n = BS, r = n, i = t, a = Ii(), o = Ri(), s = Bi(), c = Vi();
				switch (r.tag) {
					case 0:
					case 11:
					case 15:
						Oc(r, i, Tx);
						break;
					case 23:
					case 22:
						r.memoizedState !== null && r.memoizedState.cachePool !== null && (i = r.memoizedState.cachePool.pool, i != null && Ei(i));
						break;
					case 24: Di(r.memoizedState.cache);
				}
				if ((r.mode & G) !== W && 0 <= q && 0 <= J && (jy || .05 < ky) && xr(r, q, J, ky, Ay), Li(a), zi(o), jy = c, Ay = s, r = n.child, r !== null) r.return = n, BS = r;
				else for (n = e; BS !== null;) {
					if (r = BS, a = r.sibling, o = r.return, xl(r), r === n) {
						BS = null;
						break;
					}
					if (a !== null) {
						a.return = o, BS = a;
						break;
					}
					BS = o;
				}
			}
		}
		function $l() {
			eC.forEach(function(e) {
				return e();
			});
		}
		function eu() {
			var e = typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0;
			return e || V.actQueue === null || console.error("The current testing environment is not configured to support act(...)"), e;
		}
		function tu(e) {
			if ((fC & rC) !== nC && $ !== 0) return $ & -$;
			var t = V.T;
			return t === null ? (e = ot(), e === zh && (Kb = null), e) : (t._updatedFibers ||= /* @__PURE__ */ new Set(), t._updatedFibers.add(e), Kb !== null && ot() === zh && (Kb = null), dd());
		}
		function nu() {
			if (PC === 0) {
				if (!($ & 536870912) || K) {
					var e = Lh;
					Lh <<= 1, !(Lh & 3932160) && (Lh = 262144), PC = e;
				} else PC = 536870912;
			}
			return e = gx.current, e !== null && (e.flags |= 32), PC;
		}
		function ru(e, t) {
			if (t != null) {
				var n = e.stateNode, r = n.ref;
				r === null && (r = n.ref = jf(cr(e.memoizedProps, n))), fw === null && (fw = []), fw.push(t.bind(null, r));
			}
		}
		function iu(e, t, n) {
			if (Tw && console.error("useInsertionEffect must not schedule updates."), bw && (xw = !0), (e === pC && (wC === gC || wC === CC) || e.cancelPendingCommit !== null) && (fu(e, 0), cu(e, $, PC, !1)), Ze(e, n), (fC & rC) !== nC && e === pC) {
				if (mh) switch (t.tag) {
					case 0:
					case 11:
					case 15:
						e = Q && T(Q) || "Unknown", kw.has(e) || (kw.add(e), t = T(t) || "Unknown", console.error("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://react.dev/link/setstate-in-render", t, e, e));
						break;
					case 1: Ow ||= (console.error("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."), !0);
				}
			} else Mh && rt(e, t, n), td(t), e === pC && ((fC & rC) === nC && (MC |= n), AC === lC && cu(e, $, PC, !1)), nd(e);
		}
		function au(e, t, n) {
			if ((fC & (rC | iC)) !== nC) throw Error("Should not already be working.");
			if ($ !== 0 && Q !== null) {
				var r = Q, i = bh();
				switch (rb) {
					case _C:
					case gC:
						var a = ib;
						wv && ((r = r._debugTask) ? r.run(console.timeStamp.bind(console, "Suspended", a, i, Tv, void 0, "primary-light")) : console.timeStamp("Suspended", a, i, Tv, void 0, "primary-light"));
						break;
					case CC:
						a = ib, wv && ((r = r._debugTask) ? r.run(console.timeStamp.bind(console, "Action", a, i, Tv, void 0, "primary-light")) : console.timeStamp("Action", a, i, Tv, void 0, "primary-light"));
						break;
					default: wv && (r = i - ib, 3 > r || console.timeStamp("Blocked", ib, i, Tv, void 0, 5 > r ? "primary-light" : 10 > r ? "primary" : 100 > r ? "primary-dark" : "error"));
				}
			}
			a = (n = !n && !(t & 127) && (t & e.expiredLanes) === 0 || Ke(e, t)) ? xu(e, t) : yu(e, t, !0);
			var o = n;
			do {
				if (a === aC) {
					DC && !n && cu(e, t, 0, !1), t = wC, ib = yy(), rb = t;
					break;
				}
				if (r = bh(), i = e.current.alternate, o && !su(i)) gr(t), i = Cy, a = r, !wv || a <= i || (GC ? GC.run(console.timeStamp.bind(console, "Teared Render", i, a, U, H, "error")) : console.timeStamp("Teared Render", i, a, U, H, "error")), du(t, r), a = yu(e, t, !1), o = !1;
				else {
					if (a === sC) {
						if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
						else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
						if (s !== 0) {
							gr(t), wr(Cy, r, t, GC), du(t, r), t = s;
							e: {
								r = e, a = o, o = IC;
								var c = r.current.memoizedState.isDehydrated;
								if (c && (fu(r, s).flags |= 256), s = yu(r, s, !1), s !== sC && s !== uC) {
									if (OC && !c) {
										r.errorRecoveryDisabledLanes |= a, MC |= a, a = lC;
										break e;
									}
									r = LC, LC = o, r !== null && (LC === null ? LC = r : LC.push.apply(LC, r));
								}
								a = s;
							}
							if (o = !1, a !== sC) continue;
							r = bh();
						}
					}
					if (a === oC) {
						gr(t), wr(Cy, r, t, GC), du(t, r), fu(e, 0), cu(e, t, 0, !0);
						break;
					}
					e: {
						switch (n = e, a) {
							case aC:
							case oC: throw Error("Root did not complete. This is a bug in React.");
							case lC: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
							case uC:
								gr(t), Sr(Cy, r, t, GC), du(t, r), i = t, i & 127 ? Vy = r : i & 4194048 && (Qy = r), cu(n, t, PC, !EC);
								break e;
							case sC:
								LC = null;
								break;
							case cC:
							case dC: break;
							default: throw Error("Unknown root exit status.");
						}
						if (V.actQueue !== null) ku(n, i, t, LC, WC, RC, PC, MC, FC, EC, a, null, null, Cy, r);
						else {
							if ((t & 62914560) === t && (o = zC + VC - bh(), 10 < o)) {
								if (cu(n, t, PC, !EC), Ge(n, 0, !0) !== 0) break e;
								ow = t, n.timeoutHandle = ET(ou.bind(null, n, i, LC, WC, RC, t, PC, MC, FC, EC, a, "Throttled", Cy, r), o);
								break e;
							}
							ou(n, i, LC, WC, RC, t, PC, MC, FC, EC, a, null, Cy, r);
						}
					}
					break;
				}
			} while (1);
			nd(e);
		}
		function ou(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
			e.timeoutHandle = OT;
			var m = t.subtreeFlags, h = (a & 335544064) === a, g = null;
			(h || m & 8192 || (m & 16785408) == 16785408) && (g = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: Sn
			}, DS = null, Kl(t, a, g), h && (m = g, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = Vp.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? zC - bh() : (a & 4194048) === a ? BC - bh() : 0, m = zp(g, m), m !== null) ? (ow = a, e.cancelPendingCommit = m(ku.bind(null, e, t, a, n, r, i, o, s, c, l, u, g, g.waitingForViewTransition ? "Waiting for the previous Animation" : 0 < g.count ? 0 < g.imgCount ? "Suspended on CSS and Images" : "Suspended on CSS" : g.imgCount === 1 ? "Suspended on an Image" : 0 < g.imgCount ? "Suspended on Images" : null, f, p)), cu(e, a, o, !l)) : ku(e, t, a, n, r, i, o, s, c, l, u, g, d, f, p);
		}
		function su(e) {
			for (var t = e;;) {
				var n = t.tag;
				if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
					var i = n[r], a = i.getSnapshot;
					i = i.value;
					try {
						if (!G_(a(), i)) return !1;
					} catch {
						return !1;
					}
				}
				if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
				else {
					if (t === e) break;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) return !0;
						t = t.return;
					}
					t.sibling.return = t.return, t = t.sibling;
				}
			}
			return !0;
		}
		function cu(e, t, n, r) {
			t = qe(e, t), t &= ~NC, t &= ~MC, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
			for (var i = t; 0 < i;) {
				var a = 31 - Nh(i), o = 1 << a;
				r[a] = -1, i &= ~o;
			}
			n !== 0 && $e(e, n, t);
		}
		function lu() {
			return (fC & (rC | iC)) !== nC || (rd(0, !1), !1);
		}
		function uu() {
			if (Q !== null) {
				if (wC === mC) var e = Q.return;
				else e = Q, mi(), Qa(e), Zb = null, Qb = 0, e = Q;
				for (; e !== null;) xc(e.alternate, e), e = e.return;
				Q = null;
			}
		}
		function du(e, t) {
			e & 127 && (My = t), e & 4194048 && (Hy = t), e & 62914560 && ($y = t), e & 0x7c000000 && (eb = t);
		}
		function fu(e, t) {
			wv && (console.timeStamp("Blocking Track", .003, .003, "Blocking", H, "primary-light"), console.timeStamp("Transition Track", .003, .003, "Transition", H, "primary-light"), console.timeStamp("Suspense Track", .003, .003, "Suspense", H, "primary-light"), console.timeStamp("Idle Track", .003, .003, "Idle", H, "primary-light"));
			var n = Cy;
			if (Cy = yy(), $ !== 0 && 0 < n) {
				if (gr($), AC === cC || AC === lC) Sr(n, Cy, t, GC);
				else {
					var r = Cy, i = GC;
					if (wv && !(r <= n)) {
						var a = (t & 738197653) === t ? "tertiary-dark" : "primary-dark", o = (t & 536870912) === t ? "Prewarm" : (t & 0xc000095) === t ? "Interrupted Hydration" : "Interrupted Render";
						i ? i.run(console.timeStamp.bind(console, o, n, r, U, H, a)) : console.timeStamp(o, n, r, U, H, a);
					}
				}
				du($, Cy);
			}
			if (n = GC, GC = null, t & 127) {
				GC = Py, i = 0 <= Ny && Ny < My ? My : Ny, r = 0 <= Ry && Ry < My ? My : Ry, a = 0 <= r ? r : 0 <= i ? i : Cy, 0 <= Vy ? (gr(2), Cr(Vy, a, t, n)) : tb & 127 && (gr(2), Or(My, a, nb)), n = i;
				var s = r, c = zy, l = 0 < By, u = Fy === xy, d = Fy === Sy;
				if (i = Cy, r = Py, a = Iy, o = Ly, wv) {
					if (U = "Blocking", 0 < n ? n > i && (n = i) : n = i, 0 < s ? s > n && (s = n) : s = n, c !== null && n > s) {
						var f = l ? "secondary-light" : "warning";
						r ? r.run(console.timeStamp.bind(console, l ? "Consecutive" : "Event: " + c, s, n, U, H, f)) : console.timeStamp(l ? "Consecutive" : "Event: " + c, s, n, U, H, f);
					}
					i > n && (s = u ? "error" : (t & 738197653) === t ? "tertiary-light" : "primary-light", u = d ? "Promise Resolved" : u ? "Cascading Update" : 5 < i - n ? "Update Blocked" : "Update", d = [], o != null && d.push(["Component name", o]), a != null && d.push(["Method name", a]), n = {
						start: n,
						end: i,
						detail: { devtools: {
							properties: d,
							track: U,
							trackGroup: H,
							color: s
						} }
					}, r ? r.run(performance.measure.bind(performance, u, n)) : performance.measure(u, n), performance.clearMeasures(u));
				}
				Ny = -1.1, Fy = 0, Ly = Iy = null, Vy = -1.1, By = Ry, Ry = -1.1, My = yy();
			}
			return t & 4194048 && (GC = Ky, i = 0 <= Uy && Uy < Hy ? Hy : Uy, n = 0 <= Wy && Wy < Hy ? Hy : Wy, r = 0 <= Yy && Yy < Hy ? Hy : Yy, a = 0 <= r ? r : 0 <= n ? n : Cy, 0 <= Qy ? (gr(256), Cr(Qy, a, t, GC)) : tb & 4194048 && (gr(256), Or(Hy, a, nb)), d = r, s = Xy, c = 0 < Zy, l = Gy === Sy, a = Cy, r = Ky, o = qy, u = Jy, wv && (U = "Transition", 0 < n ? n > a && (n = a) : n = a, 0 < i ? i > n && (i = n) : i = n, 0 < d ? d > i && (d = i) : d = i, i > d && s !== null && (f = c ? "secondary-light" : "warning", r ? r.run(console.timeStamp.bind(console, c ? "Consecutive" : "Event: " + s, d, i, U, H, f)) : console.timeStamp(c ? "Consecutive" : "Event: " + s, d, i, U, H, f)), n > i && (r ? r.run(console.timeStamp.bind(console, "Action", i, n, U, H, "primary-dark")) : console.timeStamp("Action", i, n, U, H, "primary-dark")), a > n && (i = l ? "Promise Resolved" : 5 < a - n ? "Update Blocked" : "Update", d = [], u != null && d.push(["Component name", u]), o != null && d.push(["Method name", o]), n = {
				start: n,
				end: a,
				detail: { devtools: {
					properties: d,
					track: U,
					trackGroup: H,
					color: "primary-light"
				} }
			}, r ? r.run(performance.measure.bind(performance, i, n)) : performance.measure(i, n), performance.clearMeasures(i))), Wy = Uy = -1.1, Gy = 0, Qy = -1.1, Zy = Yy, Yy = -1.1, Hy = yy()), t & 62914560 && tb & 62914560 && (gr(4194304), Or($y, Cy, nb)), t & 0x7c000000 && tb & 0x7c000000 && (gr(268435456), Or(eb, Cy, nb)), n = e.timeoutHandle, n !== OT && (e.timeoutHandle = OT, DT(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), ow = 0, uu(), pC = e, Q = n = Vr(e.current, null), $ = t, wC = mC, TC = null, EC = !1, DC = Ke(e, t), OC = !1, AC = aC, FC = PC = NC = MC = jC = 0, LC = IC = null, RC = !1, kC = qe(e, t), kr(), e = fv(), 1e3 < e - uv && (V.recentlyCreatedOwnerStacks = 0, uv = e), pb.discardPendingWarnings(), n;
		}
		function pu(e, t) {
			X = null, V.H = Gx, V.getCurrentStack = null, mh = !1, ph = null, t === Hb || t === Wb ? (t = aa(), wC = _C) : t === Ub ? (t = aa(), wC = vC) : wC = t === pS ? SC : typeof t == "object" && t && typeof t.then == "function" ? bC : hC, TC = t;
			var n = Q;
			n === null ? (AC = oC, Os(e, Yr(t, e.current))) : n.mode & G && Ui(n);
		}
		function mu() {
			var e = gx.current;
			return e === null ? !0 : ($ & 4194048) === $ ? _x === null : ($ & 62914560) === $ || $ & 536870912 ? e === _x : !1;
		}
		function hu() {
			var e = V.H;
			return V.H = Gx, e === null ? Gx : e;
		}
		function gu() {
			var e = V.A;
			return V.A = QS, e;
		}
		function _u(e) {
			GC === null && (GC = e._debugTask == null ? null : e._debugTask);
		}
		function vu() {
			AC = lC, EC || ($ & 4194048) !== $ && gx.current !== null || (DC = !0), !(jC & 0x7ffffff) && !(MC & 0x7ffffff) || pC === null || cu(pC, $, PC, !1);
		}
		function yu(e, t, n) {
			var r = fC;
			fC |= rC;
			var i = hu(), a = gu();
			if (pC !== e || $ !== t) {
				if (Mh) {
					var o = e.memoizedUpdaters;
					0 < o.size && ($u(e, $), o.clear()), it(e, t);
				}
				WC = null, fu(e, t);
			}
			t = !1, o = AC;
			e: do
				try {
					if (wC !== mC && Q !== null) {
						var s = Q, c = TC;
						switch (wC) {
							case SC:
								uu(), o = uC;
								break e;
							case _C:
							case gC:
							case CC:
							case bC:
								gx.current === null && (t = !0);
								var l = wC;
								if (wC = mC, TC = null, Eu(e, s, c, l), n && DC) {
									o = aC;
									break e;
								}
								break;
							default: l = wC, wC = mC, TC = null, Eu(e, s, c, l);
						}
					}
					bu(), o = AC;
					break;
				} catch (t) {
					pu(e, t);
				}
			while (1);
			return t && e.shellSuspendCounter++, mi(), fC = r, V.H = i, V.A = a, Q === null && (pC = null, $ = 0, kr()), o;
		}
		function bu() {
			for (; Q !== null;) Cu(Q);
		}
		function xu(e, t) {
			var n = fC;
			fC |= rC;
			var r = hu(), i = gu();
			if (pC !== e || $ !== t) {
				if (Mh) {
					var a = e.memoizedUpdaters;
					0 < a.size && ($u(e, $), a.clear()), it(e, t);
				}
				WC = null, HC = bh() + UC, fu(e, t);
			} else DC = Ke(e, t);
			e: do
				try {
					if (wC !== mC && Q !== null) t: switch (t = Q, a = TC, wC) {
						case hC:
							wC = mC, TC = null, Eu(e, t, a, hC);
							break;
						case gC:
						case CC:
							if (na(a)) {
								wC = mC, TC = null, wu(t);
								break;
							}
							t = function() {
								wC !== gC && wC !== CC || pC !== e || (wC = xC), nd(e);
							}, a.then(t, t);
							break e;
						case _C:
							wC = xC;
							break e;
						case vC:
							wC = yC;
							break e;
						case xC:
							na(a) ? (wC = mC, TC = null, wu(t)) : (wC = mC, TC = null, Eu(e, t, a, xC));
							break;
						case yC:
							var o = null;
							switch (Q.tag) {
								case 26: o = Q.memoizedState;
								case 5:
								case 27:
									var s = Q;
									if (o ? Fp(o) : s.stateNode.complete) {
										wC = mC, TC = null;
										var c = s.sibling;
										if (c !== null) Q = c;
										else {
											var l = s.return;
											l === null ? Q = null : (Q = l, Du(l));
										}
										break t;
									}
									break;
								default: console.error("Unexpected type of fiber triggered a suspensey commit. This is a bug in React.");
							}
							wC = mC, TC = null, Eu(e, t, a, yC);
							break;
						case bC:
							wC = mC, TC = null, Eu(e, t, a, bC);
							break;
						case SC:
							uu(), AC = uC;
							break e;
						default: throw Error("Unexpected SuspendedReason. This is a bug in React.");
					}
					V.actQueue === null ? Su() : bu();
					break;
				} catch (t) {
					pu(e, t);
				}
			while (1);
			return mi(), V.H = r, V.A = i, fC = n, Q === null ? (pC = null, $ = 0, kr(), AC) : aC;
		}
		function Su() {
			for (; Q !== null && !vh();) Cu(Q);
		}
		function Cu(e) {
			var t = e.alternate;
			(e.mode & G) === W ? t = O(e, fc, t, e, kC) : (Hi(e), t = O(e, fc, t, e, kC), Ui(e)), e.memoizedProps = e.pendingProps, t === null ? Du(e) : Q = t;
		}
		function wu(e) {
			var t = O(e, Tu, e);
			e.memoizedProps = e.pendingProps, t === null ? Du(e) : Q = t;
		}
		function Tu(e) {
			var t = e.alternate, n = (e.mode & G) !== W;
			switch (n && Hi(e), e.tag) {
				case 15:
				case 0:
					t = Ks(t, e, e.pendingProps, e.type, void 0, $);
					break;
				case 11:
					t = Ks(t, e, e.pendingProps, e.type.render, e.ref, $);
					break;
				case 5:
					Qa(e);
					var r = e;
					r === ty && (K ? (ci(r), r.tag === 5 && r.stateNode != null && (ny = r.stateNode)) : (ci(r), K = !0));
				default: xc(t, e), e = Q = Hr(e, kC), t = fc(t, e, kC);
			}
			return n && Ui(e), t;
		}
		function Eu(e, t, n, r) {
			mi(), Qa(t), Zb = null, Qb = 0;
			var i = t.return;
			try {
				if (Ns(e, i, t, n, $)) {
					AC = oC, Os(e, Yr(n, e.current)), Q = null;
					return;
				}
			} catch (t) {
				if (i !== null) throw Q = i, t;
				AC = oC, Os(e, Yr(n, e.current)), Q = null;
				return;
			}
			t.flags & 32768 ? (K || r === hC ? e = !0 : DC || $ & 536870912 ? e = !1 : (EC = e = !0, (r === gC || r === CC || r === _C || r === bC) && (r = gx.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Ou(t, e)) : Du(t);
		}
		function Du(e) {
			var t = e;
			do {
				if (t.flags & 32768) {
					Ou(t, EC);
					return;
				}
				var n = t.alternate;
				if (e = t.return, Hi(t), n = O(t, yc, n, t, kC), (t.mode & G) !== W && Wi(t), n !== null) {
					Q = n;
					return;
				}
				if (t = t.sibling, t !== null) {
					Q = t;
					return;
				}
				Q = t = e;
			} while (t !== null);
			AC === aC && (AC = dC);
		}
		function Ou(e, t) {
			do {
				var n = bc(e.alternate, e);
				if (n !== null) {
					n.flags &= 32767, Q = n;
					return;
				}
				if ((e.mode & G) !== W) {
					Wi(e), n = e.actualDuration;
					for (var r = e.child; r !== null;) n += r.actualDuration, r = r.sibling;
					e.actualDuration = n;
				}
				if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
					Q = e;
					return;
				}
				Q = e = n;
			} while (e !== null);
			AC = uC, Q = null;
		}
		function ku(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m) {
			e.cancelPendingCommit = null;
			do
				Bu();
			while (rw !== ZC);
			if (pb.flushLegacyContextWarning(), pb.flushPendingUnsafeLifecycleWarnings(), (fC & (rC | iC)) !== nC) throw Error("Should not already be working.");
			if (gr(n), u === sC) wr(p, m, n, GC);
			else if (r !== null) {
				if (l = t !== null && t.alternate !== null && t.alternate.memoizedState.isDehydrated && !!(t.flags & 256), a = GC, wv && !(m <= p)) {
					u = [];
					for (var h = 0; h < r.length; h++) {
						var g = r[h].value;
						u.push(["Recoverable Error", typeof g == "object" && g && typeof g.message == "string" ? String(g.message) : String(g)]);
					}
					p = {
						start: p,
						end: m,
						detail: { devtools: {
							color: "primary-dark",
							track: U,
							trackGroup: H,
							tooltipText: l ? "Hydration Failed" : "Recovered after Error",
							properties: u
						} }
					}, a ? a.run(performance.measure.bind(performance, "Recovered", p)) : performance.measure("Recovered", p), performance.clearMeasures("Recovered");
				}
			} else a = GC, !wv || m <= p || (l = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", u = (n & 536870912) === n ? "Prepared" : (n & 0xc000095) === n ? "Hydrated" : "Render", a ? a.run(console.timeStamp.bind(console, u, p, m, U, H, l)) : console.timeStamp(u, p, m, U, H, l));
			if (t !== null) {
				if (n === 0 && console.error("finishedLanes should not be empty during a commit. This is a bug in React."), t === e.current) throw Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
				e === pC && (Q = pC = null, $ = 0), aw = t, iw = e, ow = n, lw = i, uw = r, cw = m, mw = f, hw = qC, gw = null, Au(e, t, n, o, s, c, d, f, m);
			}
		}
		function Au(e, t, n, r, i, a, o, s, c) {
			var l = t.lanes | t.childLanes;
			if (sw = l, l |= Iv, Qe(e, n, l, r, i, a), fw = null, (n & 335544064) === n ? (pw = ki(e), r = 10262) : (pw = null, r = 10256), t.actualDuration !== 0 || (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, ed(wh, function() {
				return TT = window.event, hw === qC && (hw = YC), Vu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), Ey = null, wy = yy(), s !== null && Tr(c, wy, s, GC), ES = !1, s = !!(t.flags & 13878), t.subtreeFlags & 13878 || s) {
				s = V.T, V.T = null, c = Km.p, Km.p = zh, r = fC, fC |= iC;
				try {
					hl(e, t, n);
				} finally {
					fC = r, Km.p = c, V.T = s;
				}
			}
			rw = QC, ES ? (tb |= n, nb = null, dw = kf(o, e.containerInfo, pw, Fu, Iu, Pu, Lu, Vu, ju, Mu, Nu.bind(null, n))) : (Fu(), Iu(), Lu());
		}
		function ju(e) {
			rw !== ZC && (0, iw.onRecoverableError)(e, Ru(null));
		}
		function Mu(e) {
			Ty = yy(), Dr(mw === null ? cw : wy, Ty, Ey, hw === JC, GC), mw = gw = e;
		}
		function Nu(e) {
			if ((tb & e) !== 0) {
				var t = nb;
				tb &= ~e, nb = null, e & 4194048 && !($ & 4194048) && !(ow & 4194048) && (gr(256), Or(Hy, bh(), t)), e & 62914560 && !($ & 62914560) && !(ow & 62914560) && (gr(4194304), Or($y, bh(), t)), e & 0x7c000000 && !($ & 0x7c000000) && !(ow & 0x7c000000) && (gr(268435456), Or(eb, bh(), t));
			}
		}
		function Pu() {
			rw === ew && (rw = ZC, Ml(aw, iw), rw = tw);
		}
		function Fu() {
			if (rw === QC) {
				rw = ZC;
				var e = iw, t = aw, n = ow, r = !!(t.flags & 13878);
				if (t.subtreeFlags & 13878 || r) {
					r = V.T, V.T = null;
					var i = Km.p;
					Km.p = zh;
					var a = fC;
					fC |= iC;
					try {
						VS = n, HS = e, WS = GS = !1, Fi(), Ol(t, e, n), HS = VS = null, n = xT;
						var o = nr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
						if (o !== s && s && s.ownerDocument && tr(s.ownerDocument.documentElement, s)) {
							if (c !== null && rr(s)) {
								var l = c.start, u = c.end;
								if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
								else {
									var d = s.ownerDocument || document, f = d && d.defaultView || window;
									if (f.getSelection) {
										var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
										!p.extend && h > g && (o = g, g = h, h = o);
										var _ = er(s, h), v = er(s, g);
										if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
											var y = d.createRange();
											y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
										}
									}
								}
							}
							for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
								element: p,
								left: p.scrollLeft,
								top: p.scrollTop
							});
							for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
								var b = d[s];
								b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
							}
						}
						gE = !!bT, xT = bT = null;
					} finally {
						fC = a, Km.p = i, V.T = r;
					}
				}
				e.current = t, rw = $C;
			}
		}
		function Iu() {
			if (rw === $C) {
				rw = ZC;
				var e = gw;
				if (e !== null) {
					wy = yy();
					var t = Ty, n = wy;
					!wv || n <= t || (nb ? nb.run(console.timeStamp.bind(console, e, t, n, U, H, "secondary-light")) : console.timeStamp(e, t, n, U, H, "secondary-light"));
				}
				e = iw, t = aw, n = ow;
				var r = !!(t.flags & 8772);
				if (t.subtreeFlags & 8772 || r) {
					r = V.T, V.T = null;
					var i = Km.p;
					Km.p = zh;
					var a = fC;
					fC |= iC;
					try {
						VS = n, HS = e, Fi(), _l(e, t.alternate, t), HS = VS = null;
					} finally {
						fC = a, Km.p = i, V.T = r;
					}
				}
				e = cw, t = mw, Ty = yy(), Dr(t === null ? e : wy, Ty, Ey, hw === JC, GC), rw = ew;
			}
		}
		function Lu() {
			if (rw === tw || rw === ew) {
				if (rw === tw) {
					var e = Ty;
					Ty = yy();
					var t = Ty, n = hw === JC;
					!wv || t <= e || (nb ? nb.run(console.timeStamp.bind(console, n ? "Interrupted View Transition" : "Starting Animation", e, t, U, H, n ? "error" : "secondary-light")) : console.timeStamp(n ? "Interrupted View Transition" : "Starting Animation", e, t, U, H, n ? " error" : "secondary-light")), hw !== JC && (hw = XC);
				}
				rw = ZC, e = dw, dw = null, yh(), t = iw;
				var r = aw;
				n = ow;
				var i = uw, a = (n & 335544064) === n ? 10262 : 10256;
				(a = r.actualDuration !== 0 || (r.subtreeFlags & a) !== 0 || (r.flags & a) !== 0) ? rw = nw : (rw = ZC, aw = iw = null, zu(t, t.pendingLanes), Cw = 0, ww = null);
				var o = t.pendingLanes;
				if (o === 0 && (KC = null), a || Zu(t), o = at(n), r = r.stateNode, Ah && typeof Ah.onCommitFiberRoot == "function") try {
					var s = (r.current.flags & 128) == 128;
					switch (o) {
						case zh:
							var c = Sh;
							break;
						case Bh:
							c = Ch;
							break;
						case Vh:
							c = wh;
							break;
						case Hh:
							c = Eh;
							break;
						default: c = wh;
					}
					Ah.onCommitFiberRoot(kh, r, c, s);
				} catch (e) {
					jh || (jh = !0, console.error("React instrumentation encountered an error: %o", e));
				}
				if (Mh && t.memoizedUpdaters.clear(), $l(), i !== null) {
					s = V.T, c = Km.p, Km.p = zh, V.T = null;
					try {
						var l = t.onRecoverableError;
						for (r = 0; r < i.length; r++) {
							var u = i[r], d = Ru(u.stack);
							O(u.source, l, u.value, d);
						}
					} finally {
						V.T = s, Km.p = c;
					}
				}
				if (l = fw, u = pw, pw = null, l !== null && (fw = null, u === null && (u = []), e !== null)) for (d = 0; d < l.length; d++) i = (0, l[d])(u), i !== void 0 && e.finished.finally(i);
				ow & 3 && Bu(), nd(t), o = t.pendingLanes, n & 261930 && o & 42 ? (ob = !0, t === yw ? vw++ : (vw = 0, yw = t)) : (vw = 0, yw = null), a || du(n, Ty), rd(0, !1);
			}
		}
		function Ru(e) {
			return e = { componentStack: e }, Object.defineProperty(e, "digest", { get: function() {
				console.error("You are accessing \"digest\" from the errorInfo object passed to onRecoverableError. This property is no longer provided as part of errorInfo but can be accessed as a property of the Error instance itself.");
			} }), e;
		}
		function zu(e, t) {
			(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Di(t)));
		}
		function Bu() {
			return dw !== null && (dw.skipTransition(), Ew || (Ew = !0, console.warn("A flushSync update cancelled a View Transition because it was called while the View Transition was still preparing. To preserve the synchronous semantics, React had to skip the View Transition. If you can, try to avoid flushSync() in a scenario that's likely to interfere.")), dw = null, hw = JC), Fu(), Iu(), Lu(), Vu();
		}
		function Vu() {
			if (rw !== nw) return !1;
			var e = iw, t = sw;
			sw = 0;
			var n = at(ow), r = Vh === 0 || Vh > n ? Vh : n;
			n = V.T;
			var i = Km.p;
			try {
				Km.p = r, V.T = null;
				var a = lw;
				lw = null, r = iw;
				var o = ow;
				if (rw = ZC, aw = iw = null, ow = 0, (fC & (rC | iC)) !== nC) throw Error("Cannot flush passive effects while already rendering.");
				gr(o), bw = !0, xw = !1;
				var s = 0;
				if (Ey = null, s = bh(), hw === XC) Or(Ty, s, nb);
				else {
					var c = Ty, l = s, u = hw === YC;
					!wv || l <= c || (GC ? GC.run(console.timeStamp.bind(console, u ? "Waiting for Paint" : "Waiting", c, l, U, H, "secondary-light")) : console.timeStamp(u ? "Waiting for Paint" : "Waiting", c, l, U, H, "secondary-light"));
				}
				c = fC, fC |= iC;
				var d = r.current;
				Fi(), Yl(d);
				var f = r.current;
				d = cw, Fi(), Vl(r, f, o, a, d), Zu(r), fC = c;
				var p = bh();
				if (f = s, d = GC, Ey === null ? !wv || p <= f || (d ? d.run(console.timeStamp.bind(console, "Remaining Effects", f, p, U, H, "secondary-dark")) : console.timeStamp("Remaining Effects", f, p, U, H, "secondary-dark")) : Er(f, p, Ey, !0, d), du(o, p), rd(0, !1), xw ? r === ww ? Cw++ : (Cw = 0, ww = r) : Cw = 0, xw = bw = !1, Ah && typeof Ah.onPostCommitFiberRoot == "function") try {
					Ah.onPostCommitFiberRoot(kh, r);
				} catch (e) {
					jh || (jh = !0, console.error("React instrumentation encountered an error: %o", e));
				}
				var m = r.current.stateNode;
				return m.effectDuration = 0, m.passiveEffectDuration = 0, !0;
			} finally {
				Km.p = i, V.T = n, zu(e, t);
			}
		}
		function Hu(e, t, n) {
			t = Yr(n, t), Ki(t), t = As(e.stateNode, t, 2), e = Ca(e, t, 2), e !== null && (Ze(e, 2), nd(e));
		}
		function Uu(e, t, n) {
			if (Tw = !1, e.tag === 3) Hu(e, e, n);
			else {
				for (; t !== null;) {
					if (t.tag === 3) {
						Hu(t, e, n);
						return;
					}
					if (t.tag === 1) {
						var r = t.stateNode;
						if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (KC === null || !KC.has(r))) {
							e = Yr(n, e), Ki(e), n = js(2), r = Ca(t, n, 2), r !== null && (Ms(n, r, t, e), Ze(r, 2), nd(r));
							return;
						}
					}
					t = t.return;
				}
				console.error("Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Potential causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.\n\nError message:\n\n%s", n);
			}
		}
		function Wu(e, t, n) {
			var r = e.pingCache;
			if (r === null) {
				r = e.pingCache = new tC();
				var i = /* @__PURE__ */ new Set();
				r.set(t, i);
			} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
			i.has(n) || (OC = !0, i.add(n), r = Gu.bind(null, e, t, n), Mh && $u(e, n), t.then(r, r));
		}
		function Gu(e, t, n) {
			var r = e.pingCache;
			r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, n & 127 ? 0 > Ny && (My = Ny = yy(), Py = by("Promise Resolved"), Fy = Sy) : n & 4194048 && 0 > Wy && (Hy = Wy = yy(), Ky = by("Promise Resolved"), Gy = Sy), eu() && V.actQueue === null && console.error("A suspended resource finished loading inside a test, but the event was not wrapped in act(...).\n\nWhen testing, code that resolves suspended data should be wrapped into act(...):\n\nact(() => {\n  /* finish loading suspended data */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act"), pC === e && ($ & n) === n && ((AC === lC || AC === cC && ($ & 62914560) === $ && bh() - zC < VC) && (fC & rC) === nC ? fu(e, 0) : NC |= n, FC === $ && (FC = 0)), nd(e);
		}
		function Ku(e, t) {
			t === 0 && (t = Ye()), e = Mr(e, t), e !== null && (Ze(e, t), nd(e));
		}
		function qu(e) {
			var t = e.memoizedState, n = 0;
			t !== null && (n = t.retryLane), Ku(e, n);
		}
		function Ju(e, t) {
			var n = 0;
			switch (e.tag) {
				case 31:
				case 13:
					var r = e.stateNode, i = e.memoizedState;
					i !== null && (n = i.retryLane);
					break;
				case 19:
					r = e.stateNode;
					break;
				case 22:
					r = e.stateNode._retryCache;
					break;
				default: throw Error("Pinged unknown suspense boundary type. This is probably a bug in React.");
			}
			r !== null && r.delete(t), Ku(e, n);
		}
		function Yu(e, t, n) {
			if (t.subtreeFlags & 0x8002000) for (t = t.child; t !== null;) {
				var r = e, i = t, a = i.type === km;
				a = n || a, i.tag === 22 ? i.memoizedState === null && (a && i.flags & 0x8002000 ? O(i, Xu, r, i) : i.subtreeFlags & 0x8000000 && O(i, Yu, r, i, a)) : i.flags & 0x8000000 ? a && O(i, Xu, r, i) : Yu(r, i, a), t = t.sibling;
			}
		}
		function Xu(e, t) {
			He(!0);
			try {
				Pl(t, MS), Zl(t), Il(e, t.alternate, t, MS), Ul(e, t, 0, null, !1, 0);
			} finally {
				He(!1);
			}
		}
		function Zu(e) {
			var t = !0;
			e.current.mode & (Vv | Hv) || (t = !1), Yu(e, e.current, t);
		}
		function Qu(e) {
			if ((fC & rC) === nC) {
				var t = e.tag;
				if (t === 3 || t === 1 || t === 0 || t === 11 || t === 14 || t === 15) {
					if (t = T(e) || "ReactComponent", Dw !== null) {
						if (Dw.has(t)) return;
						Dw.add(t);
					} else Dw = /* @__PURE__ */ new Set([t]);
					O(e, function() {
						console.error("Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously tries to update the component. Move this work to useEffect instead.");
					});
				}
			}
		}
		function $u(e, t) {
			Mh && e.memoizedUpdaters.forEach(function(n) {
				rt(e, n, t);
			});
		}
		function ed(e, t) {
			var n = V.actQueue;
			return n === null ? gh(e, t) : (n.push(t), Aw);
		}
		function td(e) {
			eu() && V.actQueue === null && O(e, function() {
				console.error("An update to %s inside a test was not wrapped in act(...).\n\nWhen testing, code that causes React state updates should be wrapped into act(...):\n\nact(() => {\n  /* fire events that update state */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act", T(e));
			});
		}
		function nd(e) {
			e !== Mw && e.next === null && (Mw === null ? jw = Mw = e : Mw = Mw.next = e), Fw = !0, V.actQueue === null ? Nw || (Nw = !0, ud()) : Pw || (Pw = !0, ud());
		}
		function rd(e, t) {
			if (!Iw && Fw) {
				Iw = !0;
				do
					for (var n = !1, r = jw; r !== null;) {
						if (!t) {
							if (e !== 0) {
								var i = r.pendingLanes;
								if (i === 0) var a = 0;
								else {
									var o = r.suspendedLanes, s = r.pingedLanes;
									a = (1 << 31 - Nh(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
								}
								a !== 0 && (n = !0, cd(r, a));
							} else a = $, a = Ge(r, r === pC ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== OT), !(a & 3) || Ke(r, a) || (n = !0, cd(r, a));
						}
						r = r.next;
					}
				while (n);
				Iw = !1;
			}
		}
		function id() {
			TT = window.event, ad();
		}
		function ad() {
			Fw = Pw = Nw = !1;
			var e = 0;
			Lw !== 0 && Qd() && (e = Lw);
			for (var t = bh(), n = null, r = jw; r !== null;) {
				var i = r.next, a = od(r, t);
				a === 0 ? (r.next = null, n === null ? jw = i : n.next = i, i === null && (Mw = n)) : (n = r, (e !== 0 || a & 3) && (Fw = !0)), r = i;
			}
			rw !== ZC && rw !== nw || rd(e, !1), Lw !== 0 && (Lw = 0);
		}
		function od(e, t) {
			for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
				var o = 31 - Nh(a), s = 1 << o, c = i[o];
				c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Je(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
			}
			if (t = pC, n = $, n = Ge(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== OT), r = e.callbackNode, n === 0 || e === t && (wC === gC || wC === CC) || e.cancelPendingCommit !== null) return r !== null && ld(r), e.callbackNode = null, e.callbackPriority = 0;
			if (!(n & 3) || Ke(e, n)) {
				if (t = n & -n, t !== e.callbackPriority || V.actQueue !== null && r !== Rw) ld(r);
				else return t;
				switch (at(n)) {
					case zh:
					case Bh:
						n = Ch;
						break;
					case Vh:
						n = wh;
						break;
					case Hh:
						n = Eh;
						break;
					default: n = wh;
				}
				return r = sd.bind(null, e), V.actQueue === null ? n = gh(n, r) : (V.actQueue.push(r), n = Rw), e.callbackPriority = t, e.callbackNode = n, t;
			}
			return r !== null && ld(r), e.callbackPriority = 2, e.callbackNode = null, 2;
		}
		function sd(e, t) {
			if (ob = ab = !1, TT = window.event, rw !== ZC && rw !== nw) return e.callbackNode = null, e.callbackPriority = 0, null;
			var n = e.callbackNode;
			if (hw === qC && (hw = YC), Bu() && e.callbackNode !== n) return null;
			var r = $;
			return r = Ge(e, e === pC ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== OT), r === 0 ? null : (au(e, r, t), od(e, bh()), e.callbackNode != null && e.callbackNode === n ? sd.bind(null, e) : null);
		}
		function cd(e, t) {
			if (Bu()) return null;
			ab = ob, ob = !1, au(e, t, !0);
		}
		function ld(e) {
			e !== Rw && e !== null && _h(e);
		}
		function ud() {
			V.actQueue !== null && V.actQueue.push(function() {
				return ad(), null;
			}), jT(function() {
				(fC & (rC | iC)) === nC ? ad() : gh(Sh, id);
			});
		}
		function dd() {
			if (Lw === 0) {
				var e = lb;
				e === 0 && (e = Ih, Ih <<= 1, !(Ih & 261888) && (Ih = 256)), Lw = e;
			}
			return Lw;
		}
		function fd(e) {
			return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : (Re(e, "action"), xn(e));
		}
		function F(e, t, n, r, i) {
			if (t === "submit" && n && n.stateNode === i) {
				var a = fd((i[Gh] || null).action), o = r.submitter;
				o && (t = (t = o[Gh] || null) ? fd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
				var s = new s_("action", "action", null, r, i);
				e.push({
					event: s,
					listeners: [{
						instance: null,
						listener: function() {
							if (r.defaultPrevented) {
								if (Lw !== 0) {
									var e = new FormData(i, o), t = {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									};
									Object.freeze(t), rs(n, t, null, e);
								}
							} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), t = {
								pending: !0,
								data: e,
								method: i.method,
								action: a
							}, Object.freeze(t), rs(n, t, a, e));
						},
						currentTarget: i
					}]
				});
			}
		}
		function I(e, t, n) {
			e.currentTarget = n;
			try {
				t(e);
			} catch (e) {
				mv(e);
			}
			e.currentTarget = null;
		}
		function pd(e, t) {
			t = !!(t & 4);
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				e: {
					var i = void 0, a = r.event;
					if (r = r.listeners, t) for (var o = r.length - 1; 0 <= o; o--) {
						var s = r[o], c = s.instance, l = s.currentTarget;
						if (s = s.listener, c !== i && a.isPropagationStopped()) break e;
						c === null ? I(a, s, l) : O(c, I, a, s, l), i = c;
					}
					else for (o = 0; o < r.length; o++) {
						if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== i && a.isPropagationStopped()) break e;
						c === null ? I(a, s, l) : O(c, I, a, s, l), i = c;
					}
				}
			}
		}
		function L(e, t) {
			Bw.has(e) || console.error("Did not expect a listenToNonDelegatedEvent() call for \"%s\". This is a bug in React. Please file an issue.", e);
			var n = t[qh];
			n === void 0 && (n = t[qh] = /* @__PURE__ */ new Set());
			var r = e + "__bubble";
			n.has(r) || (gd(t, e, 2, !1), n.add(r));
		}
		function md(e, t, n) {
			Bw.has(e) && !t && console.error("Did not expect a listenToNativeEvent() call for \"%s\" in the bubble phase. This is a bug in React. Please file an issue.", e);
			var r = 0;
			t && (r |= 4), gd(n, e, r, t);
		}
		function hd(e) {
			if (!e[Vw]) {
				e[Vw] = !0, $h.forEach(function(t) {
					t !== "selectionchange" && (Bw.has(t) || md(t, !1, e), md(t, !0, e));
				});
				var t = e.nodeType === 9 ? e : e.ownerDocument;
				t === null || t[Vw] || (t[Vw] = !0, md("selectionchange", !1, t));
			}
		}
		function gd(e, t, n, r) {
			switch (am(t)) {
				case zh:
					var i = em;
					break;
				case Bh:
					i = tm;
					break;
				default: i = nm;
			}
			n = i.bind(null, t, n, e), i = void 0, !t_ || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
				capture: !0,
				passive: i
			}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
		}
		function _d(e, t, n, r, i) {
			var a = r;
			if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
				if (r === null) return;
				var o = r.tag;
				if (o === 3 || o === 4) {
					var s = r.stateNode.containerInfo;
					if (s === i) break;
					if (o === 4) for (o = r.return; o !== null;) {
						var c = o.tag;
						if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
						o = o.return;
					}
					for (; s !== null;) {
						if (o = lt(s), o === null) return;
						if (c = o.tag, c === 5 || c === 6 || c === 26 || c === 27) {
							r = a = o;
							continue e;
						}
						s = s.parentNode;
					}
				}
				r = r.return;
			}
			Tn(function() {
				var r = a, i = Cn(n), o = [];
				e: {
					var s = sv.get(e);
					if (s !== void 0) {
						var c = s_, l = e;
						switch (e) {
							case "keypress": if (On(n) === 0) break e;
							case "keydown":
							case "keyup":
								c = w_;
								break;
							case "focusin":
								l = "focus", c = g_;
								break;
							case "focusout":
								l = "blur", c = g_;
								break;
							case "beforeblur":
							case "afterblur":
								c = g_;
								break;
							case "click": if (n.button === 2) break e;
							case "auxclick":
							case "dblclick":
							case "mousedown":
							case "mousemove":
							case "mouseup":
							case "mouseout":
							case "mouseover":
							case "contextmenu":
								c = m_;
								break;
							case "drag":
							case "dragend":
							case "dragenter":
							case "dragexit":
							case "dragleave":
							case "dragover":
							case "dragstart":
							case "drop":
								c = h_;
								break;
							case "touchcancel":
							case "touchend":
							case "touchmove":
							case "touchstart":
								c = D_;
								break;
							case ev:
							case tv:
							case nv:
								c = __;
								break;
							case ov:
								c = O_;
								break;
							case "scroll":
							case "scrollend":
								c = l_;
								break;
							case "wheel":
								c = k_;
								break;
							case "copy":
							case "cut":
							case "paste":
								c = v_;
								break;
							case "gotpointercapture":
							case "lostpointercapture":
							case "pointercancel":
							case "pointerdown":
							case "pointermove":
							case "pointerout":
							case "pointerover":
							case "pointerup":
								c = T_;
								break;
							case "submit":
								c = E_;
								break;
							case "toggle":
							case "beforetoggle": c = A_;
						}
						var u = !!(t & 4), d = !u && (e === "scroll" || e === "scrollend"), f = u ? s === null ? null : s + "Capture" : s;
						u = [];
						for (var p = r, m; p !== null;) {
							var h = p;
							if (m = h.stateNode, h = h.tag, h !== 5 && h !== 26 && h !== 27 || m === null || f === null || (h = En(p, f), h != null && u.push(vd(p, h, m))), d) break;
							p = p.return;
						}
						0 < u.length && (s = new c(s, l, null, n, i), o.push({
							event: s,
							listeners: u
						}));
					}
				}
				if (!(t & 7)) {
					e: {
						if (c = e === "mouseover" || e === "pointerover", s = e === "mouseout" || e === "pointerout", c && n !== Xg && (l = n.relatedTarget || n.fromElement) && (lt(l) || l[Kh])) break e;
						(s || c) && (l = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, s ? (c = n.relatedTarget || n.toElement, s = r, c = c ? lt(c) : null, c !== null && (d = ee(c), u = c.tag, c !== d || u !== 5 && u !== 27 && u !== 6) && (c = null)) : (s = null, c = r), s !== c && (u = m_, h = "onMouseLeave", f = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (u = T_, h = "onPointerLeave", f = "onPointerEnter", p = "pointer"), d = s == null ? l : dt(s), m = c == null ? l : dt(c), l = new u(h, p + "leave", s, n, i), l.target = d, l.relatedTarget = m, h = null, lt(i) === r && (u = new u(f, p + "enter", c, n, i), u.target = m, u.relatedTarget = d, h = u), d = h, u = s && c ? fe(s, c, bd) : null, s !== null && xd(o, l, s, u, !1), c !== null && d !== null && xd(o, d, c, u, !0)));
					}
					e: {
						if (s = r ? dt(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === "select" || c === "input" && s.type === "file") var g = Un;
						else if (Rn(s)) {
							if (W_) g = Yn;
							else {
								g = qn;
								var _ = Kn;
							}
						} else c = s.nodeName, !c || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && hn(r.elementType) && (g = Un) : g = Jn;
						if (g &&= g(e, r)) {
							Bn(o, g, n, i);
							break e;
						}
						_ && _(e, s, r);
					}
					switch (_ = r ? dt(r) : window, e) {
						case "focusin":
							(Rn(_) || _.contentEditable === "true") && (q_ = _, J_ = r, Y_ = null);
							break;
						case "focusout":
							Y_ = J_ = q_ = null;
							break;
						case "mousedown":
							X_ = !0;
							break;
						case "contextmenu":
						case "mouseup":
						case "dragend":
							X_ = !1, ir(o, n, i);
							break;
						case "selectionchange": if (K_) break;
						case "keydown":
						case "keyup": ir(o, n, i);
					}
					var v;
					if (N_) e: {
						switch (e) {
							case "compositionstart":
								var y = "onCompositionStart";
								break e;
							case "compositionend":
								y = "onCompositionEnd";
								break e;
							case "compositionupdate":
								y = "onCompositionUpdate";
								break e;
						}
						y = void 0;
					}
					else B_ ? Pn(e, n) && (y = "onCompositionEnd") : e === "keydown" && n.keyCode === M_ && (y = "onCompositionStart");
					y && (I_ && n.locale !== "ko" && (B_ || y !== "onCompositionStart" ? y === "onCompositionEnd" && B_ && (v = Dn()) : (r_ = i, i_ = "value" in r_ ? r_.value : r_.textContent, B_ = !0)), _ = yd(r, y), 0 < _.length && (y = new y_(y, e, null, n, i), o.push({
						event: y,
						listeners: _
					}), v ? y.data = v : (v = Fn(n), v !== null && (y.data = v)))), (v = F_ ? In(e, n) : Ln(e, n)) && (y = yd(r, "onBeforeInput"), 0 < y.length && (_ = new b_("onBeforeInput", "beforeinput", null, n, i), o.push({
						event: _,
						listeners: y
					}), _.data = v)), F(o, e, r, n, i);
				}
				pd(o, t);
			});
		}
		function vd(e, t, n) {
			return {
				instance: e,
				listener: t,
				currentTarget: n
			};
		}
		function yd(e, t) {
			for (var n = t + "Capture", r = []; e !== null;) {
				var i = e, a = i.stateNode;
				if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = En(e, n), i != null && r.unshift(vd(e, i, a)), i = En(e, t), i != null && r.push(vd(e, i, a))), e.tag === 3) return r;
				e = e.return;
			}
			return [];
		}
		function bd(e) {
			if (e === null) return null;
			do
				e = e.return;
			while (e && e.tag !== 5 && e.tag !== 27);
			return e || null;
		}
		function xd(e, t, n, r, i) {
			for (var a = t._reactName, o = []; n !== null && n !== r;) {
				var s = n, c = s.alternate, l = s.stateNode;
				if (s = s.tag, c !== null && c === r) break;
				s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = En(n, a), l != null && o.unshift(vd(n, l, c))) : i || (l = En(n, a), l != null && o.push(vd(n, l, c)))), n = n.return;
			}
			o.length !== 0 && e.push({
				event: t,
				listeners: o
			});
		}
		function Sd(e, t) {
			vn(e, t), e !== "input" && e !== "textarea" && e !== "select" || t == null || t.value !== null || Ug || (Ug = !0, e === "select" && t.multiple ? console.error("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.", e) : console.error("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.", e));
			var n = {
				registrationNameDependencies: eg,
				possibleRegistrationNames: tg
			};
			hn(e) || typeof t.is == "string" || bn(e, t, n), t.contentEditable && !t.suppressContentEditableWarning && t.children != null && console.error("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional.");
		}
		function Cd(e, t, n, r) {
			t !== n && (n = kd(n), kd(t) !== n && (r[e] = t));
		}
		function wd(e) {
			return !!(e.getAttribute("vt-share") || e.getAttribute("vt-exit") || e.getAttribute("vt-enter") || e.getAttribute("vt-update"));
		}
		function Td(e) {
			if (!wd(e)) return !1;
			var t = e.getAttribute("vt-name");
			return e = e.style["view-transition-name"], t ? t === e : e.startsWith("_T_");
		}
		function Ed(e, t, n) {
			t.forEach(function(t) {
				t === "style" ? e.getAttribute(t) !== "" && (t = e.style, (t.length === 1 && t[0] === "view-transition-name" || t.length === 2 && t[0] === "view-transition-class" && t[1] === "view-transition-name") && Td(e) || (n.style = Fd(e))) : n[Pd(t)] = e.getAttribute(t);
			});
		}
		function Dd(e, t) {
			!1 === t ? console.error("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", e, e, e) : console.error("Expected `%s` listener to be a function, instead got a value of `%s` type.", e, typeof t);
		}
		function Od(e, t) {
			return e = e.namespaceURI === Fg || e.namespaceURI === Ig ? e.ownerDocument.createElementNS(e.namespaceURI, e.tagName) : e.ownerDocument.createElement(e.tagName), e.innerHTML = t, e.innerHTML;
		}
		function kd(e) {
			return Ie(e) && (console.error("The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before using it here.", Fe(e)), Le(e)), (typeof e == "string" ? e : "" + e).replace(Xw, "\n").replace(Zw, "");
		}
		function Ad(e, t) {
			return t = kd(t), kd(e) === t;
		}
		function R(e, t, n, r, i, a) {
			switch (n) {
				case "children":
					if (typeof r == "string") un(r, t, !1), t === "body" || t === "textarea" && r === "" || dn(e, r);
					else if (typeof r == "number" || typeof r == "bigint") un("" + r, t, !1), t !== "body" && dn(e, "" + r);
					else return;
					break;
				case "className":
					St(e, "class", r);
					break;
				case "tabIndex":
					St(e, "tabindex", r);
					break;
				case "dir":
				case "role":
				case "viewBox":
				case "width":
				case "height":
					St(e, n, r);
					break;
				case "style":
					mn(e, r, a);
					return;
				case "data": if (t !== "object") {
					St(e, "data", r);
					break;
				}
				case "src":
				case "href":
					if (r === "" && (t !== "a" || n !== "href")) {
						console.error(n === "src" ? "An empty string (\"\") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string." : "An empty string (\"\") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.", n, n), e.removeAttribute(n);
						break;
					}
					if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
						e.removeAttribute(n);
						break;
					}
					Re(r, n), r = xn(r), e.setAttribute(n, r);
					break;
				case "action":
				case "formAction":
					if (r != null && (t === "form" ? n === "formAction" ? console.error("You can only pass the formAction prop to <input> or <button>. Use the action prop on <form>.") : typeof r == "function" && (i.encType == null && i.method == null || qw || (qw = !0, console.error("Cannot specify a encType or method for a form that specifies a function as the action. React provides those automatically. They will get overridden.")), i.target == null || Kw || (Kw = !0, console.error("Cannot specify a target for a form that specifies a function as the action. The function will always be executed in the same window."))) : t === "input" || t === "button" ? n === "action" ? console.error("You can only pass the action prop to <form>. Use the formAction prop on <input> or <button>.") : t !== "input" || i.type === "submit" || i.type === "image" || Ww ? t !== "button" || i.type == null || i.type === "submit" || Ww ? typeof r == "function" && (i.name == null || Gw || (Gw = !0, console.error("Cannot specify a \"name\" prop for a button that specifies a function as a formAction. React needs it to encode which action should be invoked. It will get overridden.")), i.formEncType == null && i.formMethod == null || qw || (qw = !0, console.error("Cannot specify a formEncType or formMethod for a button that specifies a function as a formAction. React provides those automatically. They will get overridden.")), i.formTarget == null || Kw || (Kw = !0, console.error("Cannot specify a formTarget for a button that specifies a function as a formAction. The function will always be executed in the same window."))) : (Ww = !0, console.error("A button can only specify a formAction along with type=\"submit\" or no type.")) : (Ww = !0, console.error("An input can only specify a formAction along with type=\"submit\" or type=\"image\".")) : console.error(n === "action" ? "You can only pass the action prop to <form>." : "You can only pass the formAction prop to <input> or <button>.")), typeof r == "function") {
						e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
						break;
					}
					if (typeof a == "function" && (n === "formAction" ? (t !== "input" && R(e, t, "name", i.name, i, null), R(e, t, "formEncType", i.formEncType, i, null), R(e, t, "formMethod", i.formMethod, i, null), R(e, t, "formTarget", i.formTarget, i, null)) : (R(e, t, "encType", i.encType, i, null), R(e, t, "method", i.method, i, null), R(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
						e.removeAttribute(n);
						break;
					}
					Re(r, n), r = xn(r), e.setAttribute(n, r);
					break;
				case "onClick":
					r != null && (typeof r != "function" && Dd(n, r), e.onclick = Sn);
					return;
				case "onScroll":
					r != null && (typeof r != "function" && Dd(n, r), L("scroll", e));
					return;
				case "onScrollEnd":
					r != null && (typeof r != "function" && Dd(n, r), L("scrollend", e));
					return;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
						if (n = r.__html, n != null) {
							if (i.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
							a?.__html !== n && (e.innerHTML = n);
						}
					}
					break;
				case "multiple":
					e.multiple = r && typeof r != "function" && typeof r != "symbol";
					break;
				case "muted":
					e.muted = r && typeof r != "function" && typeof r != "symbol";
					break;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "defaultValue":
				case "defaultChecked":
				case "innerHTML":
				case "ref":
				case "autoFocus": break;
				case "xlinkHref":
					if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
						e.removeAttribute("xlink:href");
						break;
					}
					Re(r, n), n = xn(r), e.setAttributeNS(Qw, "xlink:href", n);
					break;
				case "contentEditable":
				case "spellCheck":
				case "draggable":
				case "value":
				case "autoReverse":
				case "externalResourcesRequired":
				case "focusable":
				case "preserveAlpha":
					r != null && typeof r != "function" && typeof r != "symbol" ? (Re(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "inert": r !== "" || Yw[n] || (Yw[n] = !0, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", n));
				case "allowFullScreen":
				case "async":
				case "autoPlay":
				case "controls":
				case "credentialless":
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
					r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
					break;
				case "capture":
				case "download":
					!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? (Re(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "cols":
				case "rows":
				case "size":
				case "span":
					r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? (Re(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "rowSpan":
				case "start":
					r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : (Re(r, n), e.setAttribute(n, r));
					break;
				case "popover":
					L("beforetoggle", e), L("toggle", e), xt(e, "popover", r);
					break;
				case "xlinkActuate":
					Ct(e, Qw, "xlink:actuate", r);
					break;
				case "xlinkArcrole":
					Ct(e, Qw, "xlink:arcrole", r);
					break;
				case "xlinkRole":
					Ct(e, Qw, "xlink:role", r);
					break;
				case "xlinkShow":
					Ct(e, Qw, "xlink:show", r);
					break;
				case "xlinkTitle":
					Ct(e, Qw, "xlink:title", r);
					break;
				case "xlinkType":
					Ct(e, Qw, "xlink:type", r);
					break;
				case "xmlBase":
					Ct(e, $w, "xml:base", r);
					break;
				case "xmlLang":
					Ct(e, $w, "xml:lang", r);
					break;
				case "xmlSpace":
					Ct(e, $w, "xml:space", r);
					break;
				case "is":
					a != null && console.error("Cannot update the \"is\" prop after it has been initialized."), xt(e, "is", r);
					break;
				case "innerText":
				case "textContent": return;
				case "popoverTarget": Jw || typeof r != "object" || !r || (Jw = !0, console.error("The `popoverTarget` prop expects the ID of an Element as a string. Received %s instead.", r));
				default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = gn(n), xt(e, n, r);
				else {
					eg.hasOwnProperty(n) && r != null && typeof r != "function" && Dd(n, r);
					return;
				}
			}
			og = !0;
		}
		function jd(e, t, n, r, i, a) {
			switch (n) {
				case "style":
					mn(e, r, a);
					return;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
						if (n = r.__html, n != null) {
							if (i.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
							a?.__html !== n && (e.innerHTML = n);
						}
					}
					break;
				case "children":
					if (typeof r == "string") dn(e, r);
					else if (typeof r == "number" || typeof r == "bigint") dn(e, "" + r);
					else return;
					break;
				case "onScroll":
					r != null && (typeof r != "function" && Dd(n, r), L("scroll", e));
					return;
				case "onScrollEnd":
					r != null && (typeof r != "function" && Dd(n, r), L("scrollend", e));
					return;
				case "onClick":
					r != null && (typeof r != "function" && Dd(n, r), e.onclick = Sn);
					return;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "innerHTML":
				case "ref":
				case "innerText":
				case "textContent": return;
				default:
					if (eg.hasOwnProperty(n)) r != null && typeof r != "function" && Dd(n, r);
					else e: {
						if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), a = n.slice(2, i ? n.length - 7 : void 0), t = e[Gh] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(a, t, i), typeof r == "function")) {
							typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(a, r, i);
							break e;
						}
						og = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : xt(e, n, r);
					}
					return;
			}
			og = !0;
		}
		function Md(e, t, n) {
			switch (Sd(t, n), t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li": break;
				case "img":
					L("error", e), L("load", e);
					var r = !1, i = !1, a;
					for (a in n) if (n.hasOwnProperty(a)) {
						var o = n[a];
						if (o != null) switch (a) {
							case "src":
								r = !0;
								break;
							case "srcSet":
								i = !0;
								break;
							case "children":
							case "dangerouslySetInnerHTML": throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
							default: R(e, t, a, o, n, null);
						}
					}
					i && R(e, t, "srcSet", n.srcSet, n, null), r && R(e, t, "src", n.src, n, null);
					return;
				case "input":
					_t("input", n), L("invalid", e);
					var s = a = o = i = null, c = null, l = null;
					for (r in n) if (n.hasOwnProperty(r)) {
						var u = n[r];
						if (u != null) switch (r) {
							case "name":
								i = u;
								break;
							case "type":
								o = u;
								break;
							case "checked":
								c = u;
								break;
							case "defaultChecked":
								l = u;
								break;
							case "value":
								a = u;
								break;
							case "defaultValue":
								s = u;
								break;
							case "children":
							case "dangerouslySetInnerHTML":
								if (u != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
								break;
							default: R(e, t, r, u, n, null);
						}
					}
					At(e, n), Mt(e, a, s, c, l, o, i, !1);
					return;
				case "select":
					for (i in _t("select", n), L("invalid", e), r = o = a = null, n) if (n.hasOwnProperty(i) && (s = n[i], s != null)) switch (i) {
						case "value":
							a = s;
							break;
						case "defaultValue":
							o = s;
							break;
						case "multiple": r = s;
						default: R(e, t, i, s, n, null);
					}
					Lt(e, n), t = a, n = o, e.multiple = !!r, t == null ? n != null && It(e, !!r, n, !0) : It(e, !!r, t, !1);
					return;
				case "textarea":
					for (o in _t("textarea", n), L("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(o) && (s = n[o], s != null)) switch (o) {
						case "value":
							r = s;
							break;
						case "defaultValue":
							i = s;
							break;
						case "children":
							a = s;
							break;
						case "dangerouslySetInnerHTML":
							if (s != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
							break;
						default: R(e, t, o, s, n, null);
					}
					Rt(e, n), Bt(e, r, i, a);
					return;
				case "option":
					for (c in Pt(e, n), n) if (n.hasOwnProperty(c) && (r = n[c], r != null)) switch (c) {
						case "selected":
							e.selected = r && typeof r != "function" && typeof r != "symbol";
							break;
						default: R(e, t, c, r, n, null);
					}
					return;
				case "dialog":
					L("beforetoggle", e), L("toggle", e), L("cancel", e), L("close", e);
					break;
				case "iframe":
				case "object":
					L("load", e);
					break;
				case "video":
				case "audio":
					for (r = 0; r < zw.length; r++) L(zw[r], e);
					break;
				case "image":
					L("error", e), L("load", e);
					break;
				case "details":
					L("toggle", e);
					break;
				case "embed":
				case "source":
				case "link": L("error", e), L("load", e);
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
					for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
						default: R(e, t, l, r, n, null);
					}
					return;
				default: if (hn(t)) {
					for (u in n) n.hasOwnProperty(u) && (r = n[u], r !== void 0 && jd(e, t, u, r, n, void 0));
					return;
				}
			}
			for (s in n) n.hasOwnProperty(s) && (r = n[s], r != null && R(e, t, s, r, n, null));
		}
		function Nd(e, t, n, r) {
			switch (Sd(t, r), t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li": break;
				case "input":
					var i = null, a = null, o = null, s = null, c = null, l = null, u = null;
					for (p in n) {
						var d = n[p];
						if (n.hasOwnProperty(p) && d != null) switch (p) {
							case "checked":
							case "value": break;
							case "defaultValue": c = d;
							default: r.hasOwnProperty(p) || R(e, t, p, null, r, d);
						}
					}
					for (var f in r) {
						var p = r[f];
						if (d = n[f], r.hasOwnProperty(f) && (p != null || d != null)) switch (f) {
							case "type":
								p !== d && (og = !0), a = p;
								break;
							case "name":
								p !== d && (og = !0), i = p;
								break;
							case "checked":
								p !== d && (og = !0), l = p;
								break;
							case "defaultChecked":
								p !== d && (og = !0), u = p;
								break;
							case "value":
								p !== d && (og = !0), o = p;
								break;
							case "defaultValue":
								p !== d && (og = !0), s = p;
								break;
							case "children":
							case "dangerouslySetInnerHTML":
								if (p != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
								break;
							default: p !== d && R(e, t, f, p, r, d);
						}
					}
					t = n.type === "checkbox" || n.type === "radio" ? n.checked != null : n.value != null, r = r.type === "checkbox" || r.type === "radio" ? r.checked != null : r.value != null, t || !r || Uw || (console.error("A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), Uw = !0), !t || r || Hw || (console.error("A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), Hw = !0), jt(e, o, s, c, l, u, a, i);
					return;
				case "select":
					for (a in p = o = s = f = null, n) if (c = n[a], n.hasOwnProperty(a) && c != null) switch (a) {
						case "value": break;
						case "multiple": p = c;
						default: r.hasOwnProperty(a) || R(e, t, a, null, r, c);
					}
					for (i in r) if (a = r[i], c = n[i], r.hasOwnProperty(i) && (a != null || c != null)) switch (i) {
						case "value":
							a !== c && (og = !0), f = a;
							break;
						case "defaultValue":
							a !== c && (og = !0), s = a;
							break;
						case "multiple": a !== c && (og = !0), o = a;
						default: a !== c && R(e, t, i, a, r, c);
					}
					r = s, t = o, n = p, f == null ? !!n != !!t && (r == null ? It(e, !!t, t ? [] : "", !1) : It(e, !!t, r, !0)) : It(e, !!t, f, !1);
					return;
				case "textarea":
					for (s in p = f = null, n) if (i = n[s], n.hasOwnProperty(s) && i != null && !r.hasOwnProperty(s)) switch (s) {
						case "value":
						case "children": break;
						default: R(e, t, s, null, r, i);
					}
					for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
						case "value":
							i !== a && (og = !0), f = i;
							break;
						case "defaultValue":
							i !== a && (og = !0), p = i;
							break;
						case "children": break;
						case "dangerouslySetInnerHTML":
							if (i != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
							break;
						default: i !== a && R(e, t, o, i, r, a);
					}
					zt(e, f, p);
					return;
				case "option":
					for (var m in n) if (f = n[m], n.hasOwnProperty(m) && f != null && !r.hasOwnProperty(m)) switch (m) {
						case "selected":
							e.selected = !1;
							break;
						default: R(e, t, m, null, r, f);
					}
					for (c in r) if (f = r[c], p = n[c], r.hasOwnProperty(c) && f !== p && (f != null || p != null)) switch (c) {
						case "selected":
							f !== p && (og = !0), e.selected = f && typeof f != "function" && typeof f != "symbol";
							break;
						default: R(e, t, c, f, r, p);
					}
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
					for (var h in n) f = n[h], n.hasOwnProperty(h) && f != null && !r.hasOwnProperty(h) && R(e, t, h, null, r, f);
					for (l in r) if (f = r[l], p = n[l], r.hasOwnProperty(l) && f !== p && (f != null || p != null)) switch (l) {
						case "children":
						case "dangerouslySetInnerHTML":
							if (f != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
							break;
						default: R(e, t, l, f, r, p);
					}
					return;
				default: if (hn(t)) {
					for (var g in n) f = n[g], n.hasOwnProperty(g) && f !== void 0 && !r.hasOwnProperty(g) && jd(e, t, g, void 0, r, f);
					for (u in r) f = r[u], p = n[u], !r.hasOwnProperty(u) || f === p || f === void 0 && p === void 0 || jd(e, t, u, f, r, p);
					return;
				}
			}
			for (var _ in n) f = n[_], n.hasOwnProperty(_) && f != null && !r.hasOwnProperty(_) && R(e, t, _, null, r, f);
			for (d in r) f = r[d], p = n[d], !r.hasOwnProperty(d) || f === p || f == null && p == null || R(e, t, d, f, r, p);
		}
		function Pd(e) {
			switch (e) {
				case "class": return "className";
				case "for": return "htmlFor";
				default: return e;
			}
		}
		function Fd(e) {
			for (var t = {}, n = e.style, r = 0; r < n.length; r++) {
				var i = n[r];
				i === "view-transition-name" && Td(e) || (t[i] = n.getPropertyValue(i));
			}
			return t;
		}
		function Id(e, t, n) {
			if (t != null && typeof t != "object") console.error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
			else {
				var r, i = r = "", a;
				for (a in t) if (t.hasOwnProperty(a)) {
					var o = t[a];
					o != null && typeof o != "boolean" && o !== "" && (a.indexOf("--") === 0 ? (ze(o, a), r += i + a + ":" + ("" + o).trim()) : typeof o != "number" || o === 0 || Pg.has(a) ? (ze(o, a), r += i + a.replace(wg, "-$1").toLowerCase().replace(Tg, "-ms-") + ":" + ("" + o).trim()) : r += i + a.replace(wg, "-$1").toLowerCase().replace(Tg, "-ms-") + ":" + o + "px", i = ";");
				}
				r ||= null, t = e.getAttribute("style"), t !== r && (r = kd(r), t = kd(t), t === r || t[t.length - 1] === ";" && wd(e) || (n.style = Fd(e)));
			}
		}
		function Ld(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (Re(r, t), e === "" + r) return;
			}
			Cd(t, e, r, a);
		}
		function Rd(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) {
				switch (typeof r) {
					case "function":
					case "symbol": return;
				}
				if (!r) return;
			} else switch (typeof r) {
				case "function":
				case "symbol": break;
				default: if (r) return;
			}
			Cd(t, e, r, a);
		}
		function zd(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol": break;
				default: if (Re(r, n), e === "" + r) return;
			}
			Cd(t, e, r, a);
		}
		function Bd(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
				default: if (isNaN(r)) return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (!isNaN(r) && (Re(r, t), e === "" + r)) return;
			}
			Cd(t, e, r, a);
		}
		function Vd(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (Re(r, t), n = xn("" + r), e === n) return;
			}
			Cd(t, e, r, a);
		}
		function Hd(e, t, n, r) {
			for (var i = {}, a = /* @__PURE__ */ new Set(), o = e.attributes, s = 0; s < o.length; s++) switch (o[s].name.toLowerCase()) {
				case "value":
				case "checked":
				case "selected":
				case "vt-name":
				case "vt-update":
				case "vt-enter":
				case "vt-exit":
				case "vt-share":
				case "vt-parent-enter":
				case "vt-parent-exit": break;
				default: a.add(o[s].name);
			}
			if (hn(t)) {
				for (var c in n) if (n.hasOwnProperty(c)) {
					var l = n[c];
					if (l != null) {
						if (eg.hasOwnProperty(c)) typeof l != "function" && Dd(c, l);
						else if (!0 !== n.suppressHydrationWarning) switch (c) {
							case "children":
								typeof l != "string" && typeof l != "number" || Cd("children", e.textContent, l, i);
								continue;
							case "suppressContentEditableWarning":
							case "suppressHydrationWarning":
							case "defaultValue":
							case "defaultChecked":
							case "innerHTML":
							case "ref": continue;
							case "dangerouslySetInnerHTML":
								o = e.innerHTML, l = l ? l.__html : void 0, l != null && (l = Od(e, l), Cd(c, o, l, i));
								continue;
							case "style":
								a.delete(c), Id(e, l, i);
								continue;
							case "offsetParent":
							case "offsetTop":
							case "offsetLeft":
							case "offsetWidth":
							case "offsetHeight":
							case "isContentEditable":
							case "outerText":
							case "outerHTML":
								a.delete(c.toLowerCase()), console.error("Assignment to read-only property will result in a no-op: `%s`", c);
								continue;
							case "className":
								a.delete("class"), o = bt(e, "class", l), Cd("className", o, l, i);
								continue;
							default: r.context === _T && t !== "svg" && t !== "math" ? a.delete(c.toLowerCase()) : a.delete(c), o = bt(e, c, l), Cd(c, o, l, i);
						}
					}
				}
			} else for (l in n) if (n.hasOwnProperty(l) && (c = n[l], c != null)) {
				if (eg.hasOwnProperty(l)) typeof c != "function" && Dd(l, c);
				else if (!0 !== n.suppressHydrationWarning) switch (l) {
					case "children":
						typeof c != "string" && typeof c != "number" || Cd("children", e.textContent, c, i);
						continue;
					case "suppressContentEditableWarning":
					case "suppressHydrationWarning":
					case "value":
					case "checked":
					case "selected":
					case "defaultValue":
					case "defaultChecked":
					case "innerHTML":
					case "ref": continue;
					case "dangerouslySetInnerHTML":
						o = e.innerHTML, c = c ? c.__html : void 0, c != null && (c = Od(e, c), o !== c && (i[l] = { __html: o }));
						continue;
					case "className":
						Ld(e, l, "class", c, a, i);
						continue;
					case "tabIndex":
						Ld(e, l, "tabindex", c, a, i);
						continue;
					case "style":
						a.delete(l), Id(e, c, i);
						continue;
					case "multiple":
						a.delete(l), Cd(l, e.multiple, c, i);
						continue;
					case "muted":
						a.delete(l), Cd(l, e.muted, c, i);
						continue;
					case "autoFocus":
						a.delete("autofocus"), Cd(l, e.autofocus, c, i);
						continue;
					case "data": if (t !== "object") {
						a.delete(l), o = e.getAttribute("data"), Cd(l, o, c, i);
						continue;
					}
					case "src":
					case "href":
						if (!(c !== "" || t === "a" && l === "href" || t === "object" && l === "data")) {
							console.error(l === "src" ? "An empty string (\"\") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string." : "An empty string (\"\") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.", l, l);
							continue;
						}
						Vd(e, l, l, c, a, i);
						continue;
					case "action":
					case "formAction":
						if (o = e.getAttribute(l), typeof c == "function") {
							a.delete(l.toLowerCase()), l === "formAction" ? (a.delete("name"), a.delete("formenctype"), a.delete("formmethod"), a.delete("formtarget")) : (a.delete("enctype"), a.delete("method"), a.delete("target"));
							continue;
						}
						if (o === tT) {
							a.delete(l.toLowerCase()), Cd(l, "function", c, i);
							continue;
						}
						Vd(e, l, l.toLowerCase(), c, a, i);
						continue;
					case "xlinkHref":
						Vd(e, l, "xlink:href", c, a, i);
						continue;
					case "contentEditable":
						zd(e, l, "contenteditable", c, a, i);
						continue;
					case "spellCheck":
						zd(e, l, "spellcheck", c, a, i);
						continue;
					case "draggable":
					case "autoReverse":
					case "externalResourcesRequired":
					case "focusable":
					case "preserveAlpha":
						zd(e, l, l, c, a, i);
						continue;
					case "allowFullScreen":
					case "async":
					case "autoPlay":
					case "controls":
					case "credentialless":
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
						Rd(e, l, l.toLowerCase(), c, a, i);
						continue;
					case "capture":
					case "download":
						e: {
							s = e;
							var u = o = l, d = i;
							if (a.delete(u), s = s.getAttribute(u), s === null) switch (typeof c) {
								case "undefined":
								case "function":
								case "symbol": break e;
								default: if (!1 === c) break e;
							}
							else if (c != null) switch (typeof c) {
								case "function":
								case "symbol": break;
								case "boolean":
									if (!0 === c && s === "") break e;
									break;
								default: if (Re(c, o), s === "" + c) break e;
							}
							Cd(o, s, c, d);
						}
						continue;
					case "cols":
					case "rows":
					case "size":
					case "span":
						e: {
							if (s = e, u = o = l, d = i, a.delete(u), s = s.getAttribute(u), s === null) switch (typeof c) {
								case "undefined":
								case "function":
								case "symbol":
								case "boolean": break e;
								default: if (isNaN(c) || 1 > c) break e;
							}
							else if (c != null) switch (typeof c) {
								case "function":
								case "symbol":
								case "boolean": break;
								default: if (!(isNaN(c) || 1 > c) && (Re(c, o), s === "" + c)) break e;
							}
							Cd(o, s, c, d);
						}
						continue;
					case "rowSpan":
						Bd(e, l, "rowspan", c, a, i);
						continue;
					case "start":
						Bd(e, l, l, c, a, i);
						continue;
					case "xHeight":
						Ld(e, l, "x-height", c, a, i);
						continue;
					case "xlinkActuate":
						Ld(e, l, "xlink:actuate", c, a, i);
						continue;
					case "xlinkArcrole":
						Ld(e, l, "xlink:arcrole", c, a, i);
						continue;
					case "xlinkRole":
						Ld(e, l, "xlink:role", c, a, i);
						continue;
					case "xlinkShow":
						Ld(e, l, "xlink:show", c, a, i);
						continue;
					case "xlinkTitle":
						Ld(e, l, "xlink:title", c, a, i);
						continue;
					case "xlinkType":
						Ld(e, l, "xlink:type", c, a, i);
						continue;
					case "xmlBase":
						Ld(e, l, "xml:base", c, a, i);
						continue;
					case "xmlLang":
						Ld(e, l, "xml:lang", c, a, i);
						continue;
					case "xmlSpace":
						Ld(e, l, "xml:space", c, a, i);
						continue;
					case "inert":
						c !== "" || Yw[l] || (Yw[l] = !0, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", l)), Rd(e, l, l, c, a, i);
						continue;
					default: if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") {
						s = gn(l), o = !1, r.context === _T && t !== "svg" && t !== "math" ? a.delete(s.toLowerCase()) : (u = l.toLowerCase(), u = Rg.hasOwnProperty(u) && Rg[u] || null, u !== null && u !== l && (o = !0, a.delete(u)), a.delete(s));
						e: if (u = e, d = s, s = c, vt(d)) {
							if (u.hasAttribute(d)) u = d.toLowerCase() === "nonce" ? u.nonce : u.getAttribute(d), Re(s, d), s = u === "" + s ? s : u;
							else {
								switch (typeof s) {
									case "function":
									case "symbol": break e;
									case "boolean": if (u = d.toLowerCase().slice(0, 5), u !== "data-" && u !== "aria-") break e;
								}
								s = s === void 0 ? void 0 : null;
							}
						} else s = void 0;
						o || Cd(l, s, c, i);
					}
				}
			}
			return 0 < a.size && !0 !== n.suppressHydrationWarning && Ed(e, a, i), Object.keys(i).length === 0 ? null : i;
		}
		function Ud(e, t) {
			switch (e.length) {
				case 0: return "";
				case 1: return e[0];
				case 2: return e[0] + " " + t + " " + e[1];
				default: return e.slice(0, -1).join(", ") + ", " + t + " " + e[e.length - 1];
			}
		}
		function Wd(e) {
			switch (e) {
				case "css":
				case "script":
				case "font":
				case "img":
				case "image":
				case "input":
				case "link": return !0;
				default: return !1;
			}
		}
		function Gd() {
			if (typeof performance.getEntriesByType == "function") {
				for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
					var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
					if (a && s && Wd(o)) {
						for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
							var c = n[r], l = c.startTime;
							if (l > s) break;
							var u = c.transferSize, d = c.initiatorType;
							u && Wd(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
						}
						if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
					}
				}
				if (0 < e) return t / e / 1e6;
			}
			return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
		}
		function Kd(e) {
			return e.nodeType === 9 ? e : e.ownerDocument;
		}
		function qd(e) {
			switch (e) {
				case Ig: return vT;
				case Fg: return yT;
				default: return _T;
			}
		}
		function Jd(e, t) {
			if (e === _T) switch (t) {
				case "svg": return vT;
				case "math": return yT;
				default: return _T;
			}
			return e === vT && t === "foreignObject" ? _T : e;
		}
		function Yd(e, t, n, r) {
			return n = Kd(n).createElement(e), n[Wh] = r, n[Gh] = t, Md(n, e, t), pt(n), n;
		}
		function Xd(e) {
			if (e = e.type, typeof e != "string" || e === "" || (e = e.toLowerCase(), e === "module" || e === "importmap" || e === "speculationrules")) return !1;
			switch (e) {
				case "application/ecmascript":
				case "application/javascript":
				case "application/x-ecmascript":
				case "application/x-javascript":
				case "text/ecmascript":
				case "text/javascript":
				case "text/javascript1.0":
				case "text/javascript1.1":
				case "text/javascript1.2":
				case "text/javascript1.3":
				case "text/javascript1.4":
				case "text/javascript1.5":
				case "text/jscript":
				case "text/livescript":
				case "text/x-ecmascript":
				case "text/x-javascript": return !1;
			}
			return !0;
		}
		function Zd(e, t) {
			return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
		}
		function Qd() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== wT && (wT = e, !0) : (wT = null, !1);
		}
		function $d() {
			var e = window.event;
			return e && e !== TT ? e.type : null;
		}
		function ef() {
			var e = window.event;
			return e && e !== TT ? e.timeStamp : -1.1;
		}
		function tf(e) {
			setTimeout(function() {
				throw e;
			});
		}
		function nf(e, t, n) {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && e.focus();
					break;
				case "img": n.src ? e.src = n.src : n.srcSet && (e.srcset = n.srcSet);
			}
		}
		function rf() {}
		function af(e, t, n, r) {
			Nd(e, t, n, r), e[Gh] = r;
		}
		function of(e) {
			dn(e, "");
		}
		function sf(e, t, n) {
			e.nodeValue = n;
		}
		function cf(e) {
			if (!e.__reactWarnedAboutChildrenConflict) {
				var t = e[Gh] || null;
				if (t !== null) {
					var n = ut(e);
					n !== null && (typeof t.children == "string" || typeof t.children == "number" ? (e.__reactWarnedAboutChildrenConflict = !0, O(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"children\" text content using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})) : t.dangerouslySetInnerHTML != null && (e.__reactWarnedAboutChildrenConflict = !0, O(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"dangerouslySetInnerHTML\" using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})));
				}
			}
		}
		function lf(e) {
			return e === "head";
		}
		function uf(e, t) {
			e.removeChild(t);
		}
		function df(e, t) {
			(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).removeChild(t);
		}
		function ff(e, t) {
			var n = t, r = 0;
			do {
				var i = n.nextSibling;
				if (e.removeChild(n), i && i.nodeType === 8) {
					if (n = i.data, n === oT || n === iT) {
						if (r === 0) {
							e.removeChild(i), hm(t);
							return;
						}
						r--;
					} else if (n === aT || n === sT || n === cT || n === lT || n === rT) r++;
					else if (n === uT) gp(e.ownerDocument.documentElement);
					else if (n === fT) {
						n = e.ownerDocument.head, gp(n);
						for (var a = n.firstChild; a;) {
							var o = a.nextSibling, s = a.nodeName;
							a[Zh] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
						}
					} else n === dT && gp(e.ownerDocument.body);
				}
				n = i;
			} while (n);
			hm(t);
		}
		function pf(e, t) {
			var n = e;
			e = 0;
			do {
				var r = n.nextSibling;
				if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
					if (n = r.data, n === oT) {
						if (e === 0) break;
						e--;
					} else n !== aT && n !== sT && n !== cT && n !== lT || e++;
				}
				n = r;
			} while (n);
		}
		function mf(e) {
			pf(e, !0);
		}
		function hf(e) {
			e = e.style, typeof e.setProperty == "function" ? e.setProperty("display", "none", "important") : e.display = "none";
		}
		function gf(e) {
			e.nodeValue = "";
		}
		function _f(e) {
			pf(e, !1);
		}
		function vf(e, t) {
			t = t[gT], t = t != null && t.hasOwnProperty("display") ? t.display : null, e.style.display = t == null || typeof t == "boolean" ? "" : ("" + t).trim();
		}
		function yf(e, t) {
			e.nodeValue = t;
		}
		function bf(e) {
			for (var t = e.firstChild; t != null;) {
				if (t.nodeType === 1 && getComputedStyle(t).display === "block") {
					O(ut(t) || ut(e), function(e, t) {
						console.error("You're about to start a <ViewTransition> around a display: inline element <%s>, which itself has a display: block element <%s> inside it. This might trigger a bug in Safari which causes the View Transition to be skipped with a duplicate name error.\nhttps://bugs.webkit.org/show_bug.cgi?id=290923", e.toLocaleLowerCase(), t.toLocaleLowerCase());
					}, e.tagName, t.tagName);
					break;
				}
				if (t.firstChild != null) t = t.firstChild;
				else {
					if (t === e) break;
					for (; t.nextSibling == null && t.parentNode != null && t.parentNode !== e;) t = t.parentNode;
					t = t.nextSibling;
				}
			}
		}
		function xf(e, t, n) {
			if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
				if (t = e.getClientRects(), t.length === 1) var r = 1;
				else for (var i = r = 0; i < t.length; i++) {
					var a = t[i];
					0 < a.width && 0 < a.height && r++;
				}
				r === 1 ? (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom) : bf(e);
			}
		}
		function Sf(e, t) {
			e = e.style, t = t[gT];
			var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
			e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
		}
		function Cf(e, t, n) {
			return n = n.ownerDocument.defaultView, {
				rect: e,
				abs: t.position === "absolute" || t.position === "fixed",
				clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
				view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
			};
		}
		function wf(e) {
			return Cf(e.getBoundingClientRect(), getComputedStyle(e), e);
		}
		function Tf(e) {
			var t = e.getBoundingClientRect();
			t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
			var n = getComputedStyle(e);
			return Cf(t, n, e);
		}
		function Ef(e, t) {
			if (typeof e == "object" && e) switch (e.name) {
				case "TimeoutError": return Error("A ViewTransition timed out because a Navigation stalled. This can happen if a Navigation is blocked on React itself. Such as if it's resolved inside useEffect. This can be solved by moving the resolution to useLayoutEffect.", { cause: e });
				case "AbortError": return t ? null : Error("A ViewTransition was aborted early. This might be because you have other View Transition libraries on the page and only one can run at a time. To avoid this, use only React's built-in <ViewTransition> to coordinate.", { cause: e });
				case "InvalidStateError": if (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") return null;
			}
			return e;
		}
		function Df(e) {
			return e.documentElement.clientHeight;
		}
		function Of(e) {
			this.addEventListener("load", e), this.addEventListener("error", e);
		}
		function kf(e, t, n, r, i, a, o, s, c, l, u) {
			var d = t.nodeType === 9 ? t : t.ownerDocument;
			try {
				var f = d.startViewTransition({
					update: function() {
						var t = d.defaultView, n = t.navigation && t.navigation.transition, o = d.fonts.status;
						r();
						var s = [];
						if (o === "loaded" && (Df(d), d.fonts.status === "loading" && s.push(d.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, f = 0; f < c.length; f++) {
							var p = c[f];
							if (!p.complete) {
								var m = p.getBoundingClientRect();
								if (0 < m.bottom && 0 < m.right && m.top < t.innerHeight && m.left < t.innerWidth) {
									if (u += Ip(p), u > YT) {
										s.length = o;
										break;
									}
									p = new Promise(Of.bind(p)), s.push(p);
								}
							}
						}
						if (0 < s.length) return l(0 < o ? s.length > o ? "Waiting on Fonts and Images" : "Waiting on Fonts" : "Waiting on Images"), t = Promise.race([Promise.all(s), new Promise(function(e) {
							return setTimeout(e, MT);
						})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
						if (i(), n) return n.finished.then(a, a);
						a();
					},
					types: n
				});
				d.__reactViewTransition = f;
				var p = [];
				return f.ready.then(function() {
					for (var e = d.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
						var n = e[t], r = n.effect, i = r.pseudoElement;
						if (i != null && i.startsWith("::view-transition")) {
							p.push(n), n = r.getKeyframes();
							for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
								var l = n[c], u = l.width;
								if (i === void 0) i = u;
								else if (i !== u) {
									s = !1;
									break;
								}
								if (u = l.height, a === void 0) a = u;
								else if (a !== u) {
									s = !1;
									break;
								}
								delete l.width, delete l.height, l.transform === "none" && delete l.transform;
							}
							s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
						}
					}
					o();
				}, function(e) {
					d.__reactViewTransition === f && (d.__reactViewTransition = null);
					try {
						e = Ef(e, !1), e !== null && c(e);
					} finally {
						r(), i(), o(), u();
					}
				}), f.finished.finally(function() {
					for (var e = 0; e < p.length; e++) p[e].cancel();
					d.__reactViewTransition === f && (d.__reactViewTransition = null), u(), s();
				}), f;
			} catch {
				return r(), i(), u(), o(), null;
			}
		}
		function Af(e, t) {
			this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
		}
		function jf(e) {
			return {
				name: e,
				group: new Af("group", e),
				imagePair: new Af("image-pair", e),
				old: new Af("old", e),
				new: new Af("new", e)
			};
		}
		function Mf(e) {
			this._fragmentFiber = e, this._observers = this._eventListeners = null;
		}
		function Nf(e, t, n, r) {
			return ce(e).addEventListener(t, n, r), !1;
		}
		function Pf(e, t, n, r) {
			return ce(e).removeEventListener(t, n, r), !1;
		}
		function Ff(e) {
			return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
				capture: e.capture,
				passive: e.passive
			} : e;
		}
		function If(e) {
			return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
		}
		function Lf(e, t, n, r) {
			if (e.length === 0) return -1;
			r = If(r);
			for (var i = 0; i < e.length; i++) {
				var a = e[i];
				if (a.type === t && a.listener === n && If(a.optionsOrUseCapture) === r) return i;
			}
			return -1;
		}
		function Rf(e, t) {
			return e.tag !== 6 && (e = ce(e), dp(e, t));
		}
		function zf(e, t) {
			return t.push(e), !1;
		}
		function Bf(e, t) {
			return e.tag !== 6 && (e = ce(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
		}
		function Vf(e, t) {
			return e.tag === 6 || (e = ce(e), t.observe(e)), !1;
		}
		function Hf(e, t) {
			return e.tag === 6 || (e = ce(e), t.unobserve(e)), !1;
		}
		function Uf(e, t, n) {
			NT.push({
				fragmentInstance: e,
				observer: t,
				instance: n
			}), PT || (PT = !0, fp(function() {
				PT = !1;
				var e = NT;
				NT = [];
				for (var t = 0; t < e.length; t++) {
					var n = e[t];
					n.observer.unobserve(n.instance);
				}
			}));
		}
		function Wf(e, t) {
			if (e.tag === 6) {
				e = e.stateNode;
				var n = e.ownerDocument.createRange();
				n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
			} else e = ce(e), t.push.apply(t, e.getClientRects());
			return !1;
		}
		function Gf(e, t, n, r, i) {
			var a = lt(i);
			if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
				if (n = !!a) e: {
					for (; a !== null;) {
						if (a.tag === 7 && (a === t || a.alternate === t)) {
							n = !0;
							break e;
						}
						a = a.return;
					}
					n = !1;
				}
				return n;
			}
			if (e & Node.DOCUMENT_POSITION_CONTAINS) {
				if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
				e: {
					for (a = t, t = ie(t); a !== null;) {
						if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
							a = !0;
							break e;
						}
						a = a.return;
					}
					a = !1;
				}
				return a;
			}
			return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = fe(n, a, de), t === null ? t = !1 : (w(t, !0, le, a, n), a = Cm, Cm = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = fe(r, a, de), t === null ? t = !1 : (w(t, !0, ue, a, r), a = Cm, wm = Cm = null, t = a !== null)), t) : !1;
		}
		function Kf(e, t) {
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
		}
		function qf(e, t) {
			return e = ce(e), Jf(e, t), !1;
		}
		function Jf(e, t) {
			e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
		}
		function Yf(e, t) {
			var n = t._eventListeners;
			if (n !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r];
				e.addEventListener(i.type, i.attachedListener, Ff(i.optionsOrUseCapture));
			}
			e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
				for (var r = 0, i = 0; i < NT.length; i++) {
					var a = NT[i];
					(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (NT[r++] = a);
				}
				NT.length = r, n.observe(e);
			}), Jf(e, t));
		}
		function Xf(e, t) {
			var n = t._eventListeners;
			if (n !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r];
				e.removeEventListener(i.type, i.attachedListener, Ff(i.optionsOrUseCapture));
			}
			e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
				typeof n.rootMargin == "string" ? Uf(t, n, e) : n.unobserve(e);
			}), e.reactFragments != null && e.reactFragments.delete(t));
		}
		function Zf(e) {
			var t = e.firstChild;
			for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
				var n = t;
				switch (t = t.nextSibling, n.nodeName) {
					case "HTML":
					case "HEAD":
					case "BODY":
						Zf(n), ct(n);
						continue;
					case "SCRIPT":
					case "STYLE": continue;
					case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
				}
				e.removeChild(n);
			}
		}
		function Qf(e, t, n, r) {
			for (; e.nodeType === 1;) {
				var i = n;
				if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
					if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
				} else if (!r) {
					if (t === "input" && e.type === "hidden") {
						Re(i.name, "name");
						var a = i.name == null ? null : "" + i.name;
						if (i.type === "hidden" && e.getAttribute("name") === a) return e;
					} else return e;
				} else if (!e[Zh]) switch (t) {
					case "meta":
						if (!e.hasAttribute("itemprop")) break;
						return e;
					case "link":
						if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
						return e;
					case "style":
						if (e.hasAttribute("data-precedence")) break;
						return e;
					case "script":
						if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
						return e;
					default: return e;
				}
				if (e = rp(e.nextSibling), e === null) break;
			}
			return null;
		}
		function $f(e, t, n) {
			if (t === "") return null;
			for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = rp(e.nextSibling), e === null)) return null;
			return e;
		}
		function ep(e, t) {
			for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = rp(e.nextSibling), e === null)) return null;
			return e;
		}
		function z(e) {
			return e.data === sT || e.data === cT;
		}
		function tp(e) {
			return e.data === lT || e.data === sT && e.ownerDocument.readyState !== hT;
		}
		function np(e, t) {
			var n = e.ownerDocument;
			if (e.data === cT) e._reactRetry = t;
			else if (e.data !== sT || n.readyState !== hT) t();
			else {
				var r = function() {
					t(), n.removeEventListener("DOMContentLoaded", r);
				};
				n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
			}
		}
		function rp(e) {
			for (; e != null; e = e.nextSibling) {
				var t = e.nodeType;
				if (t === 1 || t === 3) break;
				if (t === 8) {
					if (t = e.data, t === aT || t === lT || t === sT || t === cT || t === rT || t === pT || t === mT) break;
					if (t === oT || t === iT) return null;
				}
			}
			return e;
		}
		function ip(e) {
			if (e.nodeType === 1) {
				for (var t = e.nodeName.toLowerCase(), n = {}, r = e.attributes, i = 0; i < r.length; i++) {
					var a = r[i];
					n[Pd(a.name)] = a.name.toLowerCase() === "style" ? Fd(e) : a.value;
				}
				return {
					type: t,
					props: n
				};
			}
			return e.nodeType === 8 ? e.data === rT ? {
				type: "Activity",
				props: {}
			} : {
				type: "Suspense",
				props: {}
			} : e.nodeValue;
		}
		function ap(e, t, n) {
			return n === null || !0 !== n[nT] ? (e.nodeValue === t ? e = null : (t = kd(t), e = kd(e.nodeValue) === t ? null : e.nodeValue), e) : null;
		}
		function op(e) {
			e = e.nextSibling;
			for (var t = 0; e;) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === oT || n === iT) {
						if (t === 0) return rp(e.nextSibling);
						t--;
					} else n !== aT && n !== lT && n !== sT && n !== cT && n !== rT || t++;
				}
				e = e.nextSibling;
			}
			return null;
		}
		function sp(e) {
			e = e.previousSibling;
			for (var t = 0; e;) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === aT || n === lT || n === sT || n === cT || n === rT) {
						if (t === 0) return e;
						t--;
					} else n !== oT && n !== iT || t++;
				}
				e = e.previousSibling;
			}
			return null;
		}
		function cp(e) {
			hm(e);
		}
		function lp(e) {
			hm(e);
		}
		function up(e) {
			hm(e);
		}
		function dp(e, t) {
			function n() {
				r = !0;
			}
			if (e.ownerDocument.activeElement === e) return !0;
			var r = !1;
			try {
				e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
			} finally {
				e.ownerDocument.removeEventListener("focus", n, !0);
			}
			return r;
		}
		function fp(e) {
			AT(function() {
				AT(function(t) {
					return e(t);
				});
			});
		}
		function pp(e, t, n, r, i) {
			switch (i && ln(e, r.ancestorInfo), t = Kd(n), e) {
				case "html":
					if (e = t.documentElement, !e) throw Error("React expected an <html> element (document.documentElement) to exist in the Document but one was not found. React never removes the documentElement for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				case "head":
					if (e = t.head, !e) throw Error("React expected a <head> element (document.head) to exist in the Document but one was not found. React never removes the head for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				case "body":
					if (e = t.body, !e) throw Error("React expected a <body> element (document.body) to exist in the Document but one was not found. React never removes the body for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				default: throw Error("resolveSingletonInstance was called with an element type that is not supported. This is a bug in React.");
			}
		}
		function mp(e, t, n, r) {
			if (!n[Kh] && ut(n)) {
				var i = n.tagName.toLowerCase();
				console.error("You are mounting a new %s component when a previous one has not first unmounted. It is an error to render more than one %s component at a time and attributes and children of these components will likely fail in unpredictable ways. Please only render a single instance of <%s> and if you need to mount a new one, ensure any previous ones have unmounted first.", i, i, i);
			}
			switch (e) {
				case "html":
				case "head":
				case "body": break;
				default: console.error("acquireSingletonInstance was called with an element type that is not supported. This is a bug in React.");
			}
			for (i = n.attributes; i.length;) n.removeAttributeNode(i[0]);
			Md(n, e, t), n[Wh] = r, n[Gh] = t;
		}
		function hp(e, t, n) {
			for (var r in n) {
				var i = n[r];
				n.hasOwnProperty(r) && i != null && R(e, t, r, null, eT, i);
			}
			n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Sn && (e.onclick = null), ct(e);
		}
		function gp(e) {
			for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
			ct(e);
		}
		function _p(e) {
			if (typeof e.getRootNode == "function") {
				var t = e.getRootNode();
				if (t.nodeType === 9 || t.nodeType === 11) return t;
			}
			return e.nodeType === 9 ? e : e.ownerDocument;
		}
		function vp(e, t, n) {
			var r = WT;
			if (r && typeof t == "string" && t) {
				var i = kt(t);
				i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), HT.has(i) || (HT.add(i), e = {
					rel: e,
					crossOrigin: n,
					href: t
				}, r.querySelector(i) === null && (t = r.createElement("link"), Md(t, "link", e), pt(t), r.head.appendChild(t)));
			}
		}
		function yp(e, t, n, r) {
			var i = (i = $m.current) ? _p(i) : null;
			if (!i) throw Error("\"resourceRoot\" was expected to exist. This is a bug in React.");
			switch (e) {
				case "meta":
				case "title": return null;
				case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = xp(n.href), t = ft(i).hoistableStyles, r = t.get(n), r || (r = {
					type: "style",
					instance: null,
					count: 0,
					state: null
				}, t.set(n, r)), r) : {
					type: "void",
					instance: null,
					count: 0,
					state: null
				};
				case "link":
					if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
						e = xp(n.href);
						var a = ft(i).hoistableStyles, o = a.get(e);
						if (o || (i = i.ownerDocument || i, o = {
							type: "stylesheet",
							instance: null,
							count: 0,
							state: {
								loading: IT,
								preload: null
							}
						}, a.set(e, o), (a = i.querySelector(Sp(e))) ? a._p || (o.instance = a, o.state.loading = LT | BT) : (a = VT.get(e), a || (a = {
							rel: "preload",
							as: "style",
							href: n.href,
							crossOrigin: n.crossOrigin,
							integrity: n.integrity,
							media: n.media,
							hrefLang: n.hrefLang,
							referrerPolicy: n.referrerPolicy
						}, VT.set(e, a)), wp(i, e, a, o.state))), t && r === null) throw n = "\n\n  - " + bp(t) + "\n  + " + bp(n), Error("Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
						return o;
					}
					if (t && r !== null) throw n = "\n\n  - " + bp(t) + "\n  + " + bp(n), Error("Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
					return null;
				case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Tp(n), t = ft(i).hoistableScripts, r = t.get(n), r || (r = {
					type: "script",
					instance: null,
					count: 0,
					state: null
				}, t.set(n, r)), r) : {
					type: "void",
					instance: null,
					count: 0,
					state: null
				};
				default: throw Error("getResource encountered a type it did not expect: \"" + e + "\". this is a bug in React.");
			}
		}
		function bp(e) {
			var t = 0, n = "<link";
			return typeof e.rel == "string" ? (t++, n += " rel=\"" + e.rel + "\"") : hh.call(e, "rel") && (t++, n += " rel=\"" + (e.rel === null ? "null" : "invalid type " + typeof e.rel) + "\""), typeof e.href == "string" ? (t++, n += " href=\"" + e.href + "\"") : hh.call(e, "href") && (t++, n += " href=\"" + (e.href === null ? "null" : "invalid type " + typeof e.href) + "\""), typeof e.precedence == "string" ? (t++, n += " precedence=\"" + e.precedence + "\"") : hh.call(e, "precedence") && (t++, n += " precedence={" + (e.precedence === null ? "null" : "invalid type " + typeof e.precedence) + "}"), Object.getOwnPropertyNames(e).length > t && (n += " ..."), n + " />";
		}
		function xp(e) {
			return "href=\"" + kt(e) + "\"";
		}
		function Sp(e) {
			return "link[rel=\"stylesheet\"][" + e + "]";
		}
		function Cp(e) {
			return B({}, e, {
				"data-precedence": e.precedence,
				precedence: null
			});
		}
		function wp(e, t, n, r) {
			if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
				if (!0 !== t[Qh]) {
					r.loading = LT;
					return;
				}
			} else t = e.createElement("link"), t[Qh] = !0, t.onload = t.onerror = mt.bind(null, t), Md(t, "link", n), pt(t), e.head.appendChild(t);
			r.preload = t, t.addEventListener("load", function() {
				return r.loading |= LT;
			}), t.addEventListener("error", function() {
				return r.loading |= RT;
			});
		}
		function Tp(e) {
			return "[src=\"" + kt(e) + "\"]";
		}
		function Ep(e) {
			return "script[async]" + e;
		}
		function Dp(e, t, n) {
			if (t.count++, t.instance === null) switch (t.type) {
				case "style":
					var r = e.querySelector("style[data-href~=\"" + kt(n.href) + "\"]");
					if (r) return t.instance = r, pt(r), r;
					var i = B({}, n, {
						"data-href": n.href,
						"data-precedence": n.precedence,
						href: null,
						precedence: null
					});
					return r = (e.ownerDocument || e).createElement("style"), pt(r), Md(r, "style", i), Op(r, n.precedence, e), t.instance = r;
				case "stylesheet":
					i = xp(n.href);
					var a = e.querySelector(Sp(i));
					if (a) return t.state.loading |= BT, t.instance = a, pt(a), a;
					r = Cp(n), (i = VT.get(i)) && kp(r, i), a = (e.ownerDocument || e).createElement("link"), pt(a);
					var o = a;
					return o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), Md(a, "link", r), t.state.loading |= BT, Op(a, n.precedence, e), t.instance = a;
				case "script": return a = Tp(n.src), (i = e.querySelector(Ep(a))) ? (t.instance = i, pt(i), i) : (r = n, (i = VT.get(a)) && (r = B({}, n), Ap(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), pt(i), Md(i, "link", r), e.head.appendChild(i), t.instance = i);
				case "void": return null;
				default: throw Error("acquireResource encountered a resource type it did not expect: \"" + t.type + "\". this is a bug in React.");
			}
			else t.type === "stylesheet" && (t.state.loading & BT) === IT && (r = t.instance, t.state.loading |= BT, Op(r, n.precedence, e));
			return t.instance;
		}
		function Op(e, t, n) {
			for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
				var s = r[o];
				if (s.dataset.precedence === t) a = s;
				else if (a !== i) break;
			}
			a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
		}
		function kp(e, t) {
			e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
		}
		function Ap(e, t) {
			e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
		}
		function jp(e, t, n) {
			if (GT === null) {
				var r = /* @__PURE__ */ new Map(), i = GT = /* @__PURE__ */ new Map();
				i.set(n, r);
			} else i = GT, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
			if (r.has(e)) return r;
			for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
				var a = n[i];
				if (!(a[Zh] || a[Wh] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== Ig) {
					var o = a.getAttribute(t) || "";
					o = e + o;
					var s = r.get(o);
					s ? s.push(a) : r.set(o, [a]);
				}
			}
			return r;
		}
		function Mp(e, t, n) {
			e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
		}
		function Np(e, t, n) {
			var r = !n.ancestorInfo.containerTagInScope;
			if (n.context === vT || t.itemProp != null) return !r || t.itemProp == null || e !== "meta" && e !== "title" && e !== "style" && e !== "link" && e !== "script" || console.error("Cannot render a <%s> outside the main document if it has an `itemProp` prop. `itemProp` suggests the tag belongs to an `itemScope` which can appear anywhere in the DOM. If you were intending for React to hoist this <%s> remove the `itemProp` prop. Otherwise, try moving this tag into the <head> or <body> of the Document.", e, e), !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") {
						r && console.error("Cannot render a <style> outside the main document without knowing its precedence and a unique href key. React can hoist and deduplicate <style> tags if you provide a `precedence` prop along with an `href` prop that does not conflict with the `href` values used in any other hoisted <style> or <link rel=\"stylesheet\" ...> tags.  Note that hoisting <style> tags is considered an advanced feature that most will not use directly. Consider moving the <style> tag to the <head> or consider adding a `precedence=\"default\"` and `href=\"some unique resource identifier\"`.");
						break;
					}
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) {
						if (t.rel === "stylesheet" && typeof t.precedence == "string") {
							e = t.href;
							var i = t.onError, a = t.disabled;
							n = [], t.onLoad && n.push("`onLoad`"), i && n.push("`onError`"), a != null && n.push("`disabled`"), i = Ud(n, "and"), i += n.length === 1 ? " prop" : " props", a = n.length === 1 ? "an " + i : "the " + i, n.length && console.error("React encountered a <link rel=\"stylesheet\" href=\"%s\" ... /> with a `precedence` prop that also included %s. The presence of loading and error handlers indicates an intent to manage the stylesheet loading state from your from your Component code and React will not hoist or deduplicate this stylesheet. If your intent was to have React hoist and deduplciate this stylesheet using the `precedence` prop remove the %s, otherwise remove the `precedence` prop.", e, a, i);
						}
						r && (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" ? console.error("Cannot render a <link> outside the main document without a `rel` and `href` prop. Try adding a `rel` and/or `href` prop to this <link> or moving the link into the <head> tag") : (t.onError || t.onLoad) && console.error("Cannot render a <link> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>."));
						break;
					}
					switch (t.rel) {
						case "stylesheet": return e = t.precedence, t = t.disabled, typeof e != "string" && r && console.error("Cannot render a <link rel=\"stylesheet\" /> outside the main document without knowing its precedence. Consider adding precedence=\"default\" or moving it into the root <head> tag."), typeof e == "string" && t == null;
						default: return !0;
					}
				case "script":
					if (e = t.async && typeof t.async != "function" && typeof t.async != "symbol", !e || t.onLoad || t.onError || !t.src || typeof t.src != "string") {
						r && (e ? t.onLoad || t.onError ? console.error("Cannot render a <script> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>.") : console.error("Cannot render a <script> outside the main document without `async={true}` and a non-empty `src` prop. Ensure there is a valid `src` and either make the script async or move it into the root <head> tag or somewhere in the <body>.") : console.error("Cannot render a sync or defer <script> outside the main document without knowing its order. Try adding async=\"\" or moving it into the root <head> tag."));
						break;
					}
					return !0;
				case "noscript":
				case "template": r && console.error("Cannot render <%s> outside the main document. Try moving it into the root <head> tag.", e);
			}
			return !1;
		}
		function Pp(e, t) {
			return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
		}
		function Fp(e) {
			return e.type !== "stylesheet" || (e.state.loading & zT) !== IT;
		}
		function Ip(e) {
			return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
		}
		function Lp(e, t) {
			typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Ip(t), e.suspenseyImages.push(t)), e = Hp.bind(e), t.decode().then(e, e));
		}
		function Rp(e, t, n, r) {
			if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && (n.state.loading & BT) === IT) {
				if (n.instance === null) {
					var i = xp(r.href), a = t.querySelector(Sp(i));
					if (a) {
						t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Vp.bind(e), t.then(e, e)), n.state.loading |= BT, n.instance = a, pt(a);
						return;
					}
					a = t.ownerDocument || t, r = Cp(r), (i = VT.get(i)) && kp(r, i), a = a.createElement("link"), pt(a);
					var o = a;
					o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), Md(a, "link", r), n.instance = a;
				}
				e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & zT) === IT && (e.count++, n = Vp.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
			}
		}
		function zp(e, t) {
			return e.stylesheets && e.count === 0 && Up(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
				var r = setTimeout(function() {
					if (e.stylesheets && Up(e, e.stylesheets), e.unsuspend) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, KT + t);
				0 < e.imgBytes && YT === 0 && (YT = 125 * Gd() * JT);
				var i = setTimeout(function() {
					if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Up(e, e.stylesheets), e.unsuspend)) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, (e.imgBytes > YT ? 50 : qT) + t);
				return e.unsuspend = n, function() {
					e.unsuspend = null, clearTimeout(r), clearTimeout(i);
				};
			} : null;
		}
		function Bp(e) {
			if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
				if (e.stylesheets) Up(e, e.stylesheets);
				else if (e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}
		}
		function Vp() {
			this.count--, Bp(this);
		}
		function Hp() {
			this.imgCount--, Bp(this);
		}
		function Up(e, t) {
			e.stylesheets = null, e.unsuspend !== null && (e.count++, ZT = /* @__PURE__ */ new Map(), t.forEach(Wp, e), ZT = null, Vp.call(e));
		}
		function Wp(e, t) {
			if (!(t.state.loading & BT)) {
				var n = ZT.get(e);
				if (n) var r = n.get(XT);
				else {
					n = /* @__PURE__ */ new Map(), ZT.set(e, n);
					for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
						var o = i[a];
						(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
					}
					r && n.set(XT, r);
				}
				i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(XT, i), n.set(o, i), this.count++, r = Vp.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= BT;
			}
		}
		function Gp(e, t, n, r, i, a, o, s, c) {
			for (this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = OT, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Xe(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Xe(0), this.hiddenUpdates = Xe(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map(), this.passiveEffectDuration = this.effectDuration = -0, this.memoizedUpdaters = /* @__PURE__ */ new Set(), e = this.pendingUpdatersLaneMap = [], t = 0; 31 > t; t++) e.push(/* @__PURE__ */ new Set());
			this._debugRootType = n ? "hydrateRoot()" : "createRoot()";
		}
		function Kp(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new Gp(e, t, n, o, c, l, u, d, s), t = Bv, !0 === a && (t |= Vv | Hv), t |= G, a = h(3, null, null, t), e.current = a, a.stateNode = e, t = Ti(), Ei(t), e.pooledCache = t, Ei(t), a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, ba(a), e;
		}
		function qp(e) {
			return e ? (e = Lv, e) : Lv;
		}
		function Jp(e, t, n, r, i, a) {
			if (Ah && typeof Ah.onScheduleFiberRoot == "function") try {
				Ah.onScheduleFiberRoot(kh, r, n);
			} catch (e) {
				jh || (jh = !0, console.error("React instrumentation encountered an error: %o", e));
			}
			i = qp(i), r.context === null ? r.context = i : r.pendingContext = i, mh && ph !== null && !aE && (aE = !0, console.error("Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.\n\nCheck the render method of %s.", T(ph) || "Unknown")), r = Sa(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (typeof a != "function" && console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", a), r.callback = a), n = Ca(e, r, t), n !== null && (Ai(t, "root.render()", null), iu(n, e, t), wa(n, e, t));
		}
		function Yp(e, t) {
			if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
				var n = e.retryLane;
				e.retryLane = n !== 0 && n < t ? n : t;
			}
		}
		function Xp(e, t) {
			Yp(e, t), (e = e.alternate) && Yp(e, t);
		}
		function Zp(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = Mr(e, 67108864);
				t !== null && iu(t, e, 67108864), Xp(e, 67108864);
			}
		}
		function Qp(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = tu(e);
				t = nt(t);
				var n = Mr(e, t);
				n !== null && iu(n, e, t), Xp(e, t);
			}
		}
		function $p() {
			return ph;
		}
		function em(e, t, n, r) {
			var i = V.T;
			V.T = null;
			var a = Km.p;
			try {
				Km.p = zh, nm(e, t, n, r);
			} finally {
				Km.p = a, V.T = i;
			}
		}
		function tm(e, t, n, r) {
			var i = V.T;
			V.T = null;
			var a = Km.p;
			try {
				Km.p = Bh, nm(e, t, n, r);
			} finally {
				Km.p = a, V.T = i;
			}
		}
		function nm(e, t, n, r) {
			if (gE) {
				var i = rm(r);
				if (i === null) _d(e, t, r, _E, n), om(e, r);
				else if (cm(i, e, t, n, r)) r.stopPropagation();
				else if (om(e, r), t & 4 && -1 < TE.indexOf(e)) {
					for (; i !== null;) {
						var a = ut(i);
						if (a !== null) switch (a.tag) {
							case 3:
								if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
									var o = We(a.pendingLanes);
									if (o !== 0) {
										var s = a;
										for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
											var c = 1 << 31 - Nh(o);
											s.entanglements[1] |= c, o &= ~c;
										}
										nd(a), (fC & (rC | iC)) === nC && (HC = bh() + UC, rd(0, !1));
									}
								}
								break;
							case 31:
							case 13: s = Mr(a, 2), s !== null && iu(s, a, 2), lu(), Xp(a, 2);
						}
						if (a = rm(r), a === null && _d(e, t, r, _E, n), a === i) break;
						i = a;
					}
					i !== null && r.stopPropagation();
				} else _d(e, t, r, null, n);
			}
		}
		function rm(e) {
			return e = Cn(e), im(e);
		}
		function im(e) {
			if (_E = null, e = lt(e), e !== null) {
				var t = ee(e);
				if (t === null) e = null;
				else {
					var n = t.tag;
					if (n === 13) {
						if (e = te(t), e !== null) return e;
						e = null;
					} else if (n === 31) {
						if (e = ne(t), e !== null) return e;
						e = null;
					} else if (n === 3) {
						if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
						e = null;
					} else t !== e && (e = null);
				}
			}
			return _E = e, null;
		}
		function am(e) {
			switch (e) {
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
				case "fullscreenerror":
				case "focus":
				case "hashchange":
				case "popstate":
				case "select":
				case "selectstart": return zh;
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
				case "resize":
				case "scroll":
				case "touchmove":
				case "wheel":
				case "mouseenter":
				case "mouseleave":
				case "pointerenter":
				case "pointerleave": return Bh;
				case "message": switch (xh()) {
					case Sh: return zh;
					case Ch: return Bh;
					case wh:
					case Th: return Vh;
					case Eh: return Hh;
					default: return Vh;
				}
				default: return Vh;
			}
		}
		function om(e, t) {
			switch (e) {
				case "focusin":
				case "focusout":
					yE = null;
					break;
				case "dragenter":
				case "dragleave":
					bE = null;
					break;
				case "mouseover":
				case "mouseout":
					xE = null;
					break;
				case "pointerover":
				case "pointerout":
					SE.delete(t.pointerId);
					break;
				case "gotpointercapture":
				case "lostpointercapture": CE.delete(t.pointerId);
			}
		}
		function sm(e, t, n, r, i, a) {
			return e === null || e.nativeEvent !== a ? (e = {
				blockedOn: t,
				domEventName: n,
				eventSystemFlags: r,
				nativeEvent: a,
				targetContainers: [i]
			}, t !== null && (t = ut(t), t !== null && Zp(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
		}
		function cm(e, t, n, r, i) {
			switch (t) {
				case "focusin": return yE = sm(yE, e, t, n, r, i), !0;
				case "dragenter": return bE = sm(bE, e, t, n, r, i), !0;
				case "mouseover": return xE = sm(xE, e, t, n, r, i), !0;
				case "pointerover":
					var a = i.pointerId;
					return SE.set(a, sm(SE.get(a) || null, e, t, n, r, i)), !0;
				case "gotpointercapture": return a = i.pointerId, CE.set(a, sm(CE.get(a) || null, e, t, n, r, i)), !0;
			}
			return !1;
		}
		function lm(e) {
			var t = lt(e.target);
			if (t !== null) {
				var n = ee(t);
				if (n !== null) {
					if (t = n.tag, t === 13) {
						if (t = te(n), t !== null) {
							e.blockedOn = t, st(e.priority, function() {
								Qp(n);
							});
							return;
						}
					} else if (t === 31) {
						if (t = ne(n), t !== null) {
							e.blockedOn = t, st(e.priority, function() {
								Qp(n);
							});
							return;
						}
					} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
						e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
						return;
					}
				}
			}
			e.blockedOn = null;
		}
		function um(e) {
			if (e.blockedOn !== null) return !1;
			for (var t = e.targetContainers; 0 < t.length;) {
				var n = rm(e.nativeEvent);
				if (n === null) {
					n = e.nativeEvent;
					var r = new n.constructor(n.type, n), i = r;
					Xg !== null && console.error("Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue."), Xg = i, n.target.dispatchEvent(r), Xg === null && console.error("Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue."), Xg = null;
				} else return t = ut(n), t !== null && Zp(t), e.blockedOn = n, !1;
				t.shift();
			}
			return !0;
		}
		function dm(e, t, n) {
			um(e) && n.delete(t);
		}
		function fm() {
			vE = !1, yE !== null && um(yE) && (yE = null), bE !== null && um(bE) && (bE = null), xE !== null && um(xE) && (xE = null), SE.forEach(dm), CE.forEach(dm);
		}
		function pm(e, t) {
			e.blockedOn === t && (e.blockedOn = null, vE || (vE = !0, bm.unstable_scheduleCallback(bm.unstable_NormalPriority, fm)));
		}
		function mm(e) {
			EE !== e && (EE = e, bm.unstable_scheduleCallback(bm.unstable_NormalPriority, function() {
				EE === e && (EE = null);
				for (var t = 0; t < e.length; t += 3) {
					var n = e[t], r = e[t + 1], i = e[t + 2];
					if (typeof r != "function") {
						if (im(r || n) === null) continue;
						break;
					}
					var a = ut(n);
					a !== null && (e.splice(t, 3), t -= 3, n = {
						pending: !0,
						data: i,
						method: n.method,
						action: r
					}, Object.freeze(n), rs(a, n, r, i));
				}
			}));
		}
		function hm(e) {
			function t(t) {
				return pm(t, e);
			}
			yE !== null && pm(yE, e), bE !== null && pm(bE, e), xE !== null && pm(xE, e), SE.forEach(t), CE.forEach(t);
			for (var n = 0; n < wE.length; n++) {
				var r = wE[n];
				r.blockedOn === e && (r.blockedOn = null);
			}
			for (; 0 < wE.length && (n = wE[0], n.blockedOn === null);) lm(n), n.blockedOn === null && wE.shift();
			if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
				var i = n[r], a = n[r + 1], o = i[Gh] || null;
				if (typeof a == "function") o || mm(n);
				else if (o) {
					var s = null;
					if (a && a.hasAttribute("formAction")) {
						if (i = a, o = a[Gh] || null) s = o.formAction;
						else if (im(i) !== null) continue;
					} else s = o.action;
					typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), mm(n);
				}
			}
		}
		function gm() {
			function e(e) {
				e.canIntercept && e.info === "react-transition" && e.intercept({
					handler: function() {
						return new Promise(function(e) {
							return i = e;
						});
					},
					focusReset: "manual",
					scroll: "manual"
				});
			}
			function t() {
				i !== null && (i(), i = null), r || setTimeout(n, 20);
			}
			function n() {
				if (!r && !navigation.transition) {
					var e = navigation.currentEntry;
					e && e.url != null && navigation.navigate(e.url, {
						state: e.getState(),
						info: "react-transition",
						history: "replace"
					});
				}
			}
			if (typeof navigation == "object") {
				var r = !1, i = null;
				return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
					r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
				};
			}
		}
		function _m(e) {
			this._internalRoot = e;
		}
		function vm(e) {
			this._internalRoot = e;
		}
		function ym(e) {
			e[Kh] && (e._reactRootContainer ? console.error("You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported.") : console.error("You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it."));
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var bm = m(), xm = d(), Sm = _(), Cm = null, wm = null, B = Object.assign, Tm = Symbol.for("react.element"), Em = Symbol.for("react.transitional.element"), Dm = Symbol.for("react.portal"), Om = Symbol.for("react.fragment"), km = Symbol.for("react.strict_mode"), Am = Symbol.for("react.profiler"), jm = Symbol.for("react.consumer"), Mm = Symbol.for("react.context"), Nm = Symbol.for("react.forward_ref"), Pm = Symbol.for("react.suspense"), Fm = Symbol.for("react.suspense_list"), Im = Symbol.for("react.memo"), Lm = Symbol.for("react.lazy"), Rm = Symbol.for("react.activity"), zm = Symbol.for("react.legacy_hidden"), Bm = Symbol.for("react.memo_cache_sentinel"), Vm = Symbol.for("react.view_transition"), Hm = Symbol.for("react.recoverable"), Um = Symbol.iterator, Wm = Symbol.for("react.client.reference"), Gm = Array.isArray, V = xm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Km = Sm.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, qm = Object.freeze({
			pending: !1,
			data: null,
			method: null,
			action: null
		}), Jm = [], Ym = [], Xm = -1, Zm = ge(null), Qm = ge(null), $m = ge(null), eh = ge(null), th = 0, nh, rh, ih, ah, oh, sh, ch;
		E.__reactDisabledLog = !0;
		var lh, uh, dh = !1, fh = new (typeof WeakMap == "function" ? WeakMap : Map)(), ph = null, mh = !1, hh = Object.prototype.hasOwnProperty, gh = bm.unstable_scheduleCallback, _h = bm.unstable_cancelCallback, vh = bm.unstable_shouldYield, yh = bm.unstable_requestPaint, bh = bm.unstable_now, xh = bm.unstable_getCurrentPriorityLevel, Sh = bm.unstable_ImmediatePriority, Ch = bm.unstable_UserBlockingPriority, wh = bm.unstable_NormalPriority, Th = bm.unstable_LowPriority, Eh = bm.unstable_IdlePriority, Dh = bm.log, Oh = bm.unstable_setDisableYieldValue, kh = null, Ah = null, jh = !1, Mh = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u", Nh = Math.clz32 ? Math.clz32 : Ue, Ph = Math.log, Fh = Math.LN2, Ih = 256, Lh = 262144, Rh = 4194304, zh = 2, Bh = 8, Vh = 32, Hh = 268435456, Uh = Math.random().toString(36).slice(2), Wh = "__reactFiber$" + Uh, Gh = "__reactProps$" + Uh, Kh = "__reactContainer$" + Uh, qh = "__reactEvents$" + Uh, Jh = "__reactListeners$" + Uh, Yh = "__reactHandles$" + Uh, Xh = "__reactResources$" + Uh, Zh = "__reactMarker$" + Uh, Qh = "__reactLoad$" + Uh, $h = /* @__PURE__ */ new Set(), eg = {}, tg = {}, ng = {
			button: !0,
			checkbox: !0,
			image: !0,
			hidden: !0,
			radio: !0,
			reset: !0,
			submit: !0
		}, rg = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), ig = {}, ag = {}, og = !1, sg = /[\n"\\]/g, cg = !1, lg = !1, ug = !1, dg = !1, fg = !1, pg = !1, mg = ["value", "defaultValue"], hg = !1, gg = /["'&<>\n\t]|^\s|\s$/, _g = "address applet area article aside base basefont bgsound blockquote body br button caption center col colgroup dd details dir div dl dt embed fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe img input isindex li link listing main marquee menu menuitem meta nav noembed noframes noscript object ol p param plaintext pre script section select source style summary table tbody td template textarea tfoot th thead title tr track ul wbr xmp".split(" "), vg = "applet caption html table td th marquee object select template foreignObject desc title".split(" "), yg = vg.concat(["button"]), bg = "dd dt li option optgroup p rp rt".split(" "), xg = {
			current: null,
			formTag: null,
			aTagInScope: null,
			buttonTagInScope: null,
			nobrTagInScope: null,
			pTagInButtonScope: null,
			listItemTagAutoclosing: null,
			dlItemTagAutoclosing: null,
			containerTagInScope: null,
			implicitRootScope: !1
		}, Sg = {}, Cg = {
			animation: "animationDelay animationDirection animationDuration animationFillMode animationIterationCount animationName animationPlayState animationTimingFunction".split(" "),
			background: "backgroundAttachment backgroundClip backgroundColor backgroundImage backgroundOrigin backgroundPositionX backgroundPositionY backgroundRepeat backgroundSize".split(" "),
			backgroundPosition: ["backgroundPositionX", "backgroundPositionY"],
			border: "borderBottomColor borderBottomStyle borderBottomWidth borderImageOutset borderImageRepeat borderImageSlice borderImageSource borderImageWidth borderLeftColor borderLeftStyle borderLeftWidth borderRightColor borderRightStyle borderRightWidth borderTopColor borderTopStyle borderTopWidth".split(" "),
			borderBlock: "borderBlockEndColor borderBlockEndStyle borderBlockEndWidth borderBlockStartColor borderBlockStartStyle borderBlockStartWidth".split(" "),
			borderBlockColor: ["borderBlockEndColor", "borderBlockStartColor"],
			borderBlockEnd: [
				"borderBlockEndColor",
				"borderBlockEndStyle",
				"borderBlockEndWidth"
			],
			borderBlockStart: [
				"borderBlockStartColor",
				"borderBlockStartStyle",
				"borderBlockStartWidth"
			],
			borderBlockStyle: ["borderBlockEndStyle", "borderBlockStartStyle"],
			borderBlockWidth: ["borderBlockEndWidth", "borderBlockStartWidth"],
			borderBottom: [
				"borderBottomColor",
				"borderBottomStyle",
				"borderBottomWidth"
			],
			borderColor: [
				"borderBottomColor",
				"borderLeftColor",
				"borderRightColor",
				"borderTopColor"
			],
			borderImage: [
				"borderImageOutset",
				"borderImageRepeat",
				"borderImageSlice",
				"borderImageSource",
				"borderImageWidth"
			],
			borderInline: "borderInlineEndColor borderInlineEndStyle borderInlineEndWidth borderInlineStartColor borderInlineStartStyle borderInlineStartWidth".split(" "),
			borderInlineColor: ["borderInlineEndColor", "borderInlineStartColor"],
			borderInlineEnd: [
				"borderInlineEndColor",
				"borderInlineEndStyle",
				"borderInlineEndWidth"
			],
			borderInlineStart: [
				"borderInlineStartColor",
				"borderInlineStartStyle",
				"borderInlineStartWidth"
			],
			borderInlineStyle: ["borderInlineEndStyle", "borderInlineStartStyle"],
			borderInlineWidth: ["borderInlineEndWidth", "borderInlineStartWidth"],
			borderLeft: [
				"borderLeftColor",
				"borderLeftStyle",
				"borderLeftWidth"
			],
			borderRadius: [
				"borderBottomLeftRadius",
				"borderBottomRightRadius",
				"borderTopLeftRadius",
				"borderTopRightRadius"
			],
			borderRight: [
				"borderRightColor",
				"borderRightStyle",
				"borderRightWidth"
			],
			borderStyle: [
				"borderBottomStyle",
				"borderLeftStyle",
				"borderRightStyle",
				"borderTopStyle"
			],
			borderTop: [
				"borderTopColor",
				"borderTopStyle",
				"borderTopWidth"
			],
			borderWidth: [
				"borderBottomWidth",
				"borderLeftWidth",
				"borderRightWidth",
				"borderTopWidth"
			],
			colorAdjust: ["printColorAdjust"],
			columnRule: [
				"columnRuleColor",
				"columnRuleStyle",
				"columnRuleWidth"
			],
			columns: ["columnCount", "columnWidth"],
			containIntrinsicSize: ["containIntrinsicHeight", "containIntrinsicWidth"],
			container: ["containerName", "containerType"],
			flex: [
				"flexBasis",
				"flexGrow",
				"flexShrink"
			],
			flexFlow: ["flexDirection", "flexWrap"],
			font: "fontFamily fontFeatureSettings fontKerning fontLanguageOverride fontSize fontSizeAdjust fontStretch fontStyle fontVariant fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition fontWeight lineHeight".split(" "),
			fontSynthesis: [
				"fontSynthesisPosition",
				"fontSynthesisSmallCaps",
				"fontSynthesisStyle",
				"fontSynthesisWeight"
			],
			fontVariant: "fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition".split(" "),
			gap: ["columnGap", "rowGap"],
			grid: "gridAutoColumns gridAutoFlow gridAutoRows gridTemplateAreas gridTemplateColumns gridTemplateRows".split(" "),
			gridArea: [
				"gridColumnEnd",
				"gridColumnStart",
				"gridRowEnd",
				"gridRowStart"
			],
			gridColumn: ["gridColumnEnd", "gridColumnStart"],
			gridColumnGap: ["columnGap"],
			gridGap: ["columnGap", "rowGap"],
			gridRow: ["gridRowEnd", "gridRowStart"],
			gridRowGap: ["rowGap"],
			gridTemplate: [
				"gridTemplateAreas",
				"gridTemplateColumns",
				"gridTemplateRows"
			],
			inset: [
				"bottom",
				"left",
				"right",
				"top"
			],
			insetBlock: ["insetBlockEnd", "insetBlockStart"],
			insetInline: ["insetInlineEnd", "insetInlineStart"],
			listStyle: [
				"listStyleImage",
				"listStylePosition",
				"listStyleType"
			],
			margin: [
				"marginBottom",
				"marginLeft",
				"marginRight",
				"marginTop"
			],
			marginBlock: ["marginBlockEnd", "marginBlockStart"],
			marginInline: ["marginInlineEnd", "marginInlineStart"],
			marker: [
				"markerEnd",
				"markerMid",
				"markerStart"
			],
			mask: "maskClip maskComposite maskImage maskMode maskOrigin maskPositionX maskPositionY maskRepeat maskSize".split(" "),
			maskPosition: ["maskPositionX", "maskPositionY"],
			offset: [
				"offsetAnchor",
				"offsetDistance",
				"offsetPath",
				"offsetPosition",
				"offsetRotate"
			],
			outline: [
				"outlineColor",
				"outlineStyle",
				"outlineWidth"
			],
			overflow: ["overflowX", "overflowY"],
			overscrollBehavior: ["overscrollBehaviorX", "overscrollBehaviorY"],
			padding: [
				"paddingBottom",
				"paddingLeft",
				"paddingRight",
				"paddingTop"
			],
			paddingBlock: ["paddingBlockEnd", "paddingBlockStart"],
			paddingInline: ["paddingInlineEnd", "paddingInlineStart"],
			pageBreakAfter: ["breakAfter"],
			pageBreakBefore: ["breakBefore"],
			pageBreakInside: ["breakInside"],
			placeContent: ["alignContent", "justifyContent"],
			placeItems: ["alignItems", "justifyItems"],
			placeSelf: ["alignSelf", "justifySelf"],
			scrollMargin: [
				"scrollMarginBottom",
				"scrollMarginLeft",
				"scrollMarginRight",
				"scrollMarginTop"
			],
			scrollMarginBlock: ["scrollMarginBlockEnd", "scrollMarginBlockStart"],
			scrollMarginInline: ["scrollMarginInlineEnd", "scrollMarginInlineStart"],
			scrollPadding: [
				"scrollPaddingBottom",
				"scrollPaddingLeft",
				"scrollPaddingRight",
				"scrollPaddingTop"
			],
			scrollPaddingBlock: ["scrollPaddingBlockEnd", "scrollPaddingBlockStart"],
			scrollPaddingInline: ["scrollPaddingInlineEnd", "scrollPaddingInlineStart"],
			textDecoration: [
				"textDecorationColor",
				"textDecorationLine",
				"textDecorationStyle",
				"textDecorationThickness"
			],
			textEmphasis: ["textEmphasisColor", "textEmphasisStyle"],
			textWrap: ["textWrapMode", "textWrapStyle"],
			transition: [
				"transitionBehavior",
				"transitionDelay",
				"transitionDuration",
				"transitionProperty",
				"transitionTimingFunction"
			],
			verticalAlign: [
				"alignmentBaseline",
				"baselineShift",
				"baselineSource"
			],
			whiteSpace: ["textWrapMode", "whiteSpaceCollapse"],
			wordWrap: ["overflowWrap"]
		}, wg = /([A-Z])/g, Tg = /^ms-/, Eg = /^(?:webkit|moz|o)[A-Z]/, Dg = /^-ms-/, Og = /-(.)/g, kg = /;\s*$/, Ag = {}, jg = {}, Mg = !1, Ng = !1, Pg = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" ")), Fg = "http://www.w3.org/1998/Math/MathML", Ig = "http://www.w3.org/2000/svg", Lg = /* @__PURE__ */ new Map([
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
			["maskType", "mask-type"],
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
			["xHeight", "x-height"]
		]), Rg = {
			accept: "accept",
			acceptcharset: "acceptCharset",
			"accept-charset": "acceptCharset",
			accesskey: "accessKey",
			action: "action",
			allowfullscreen: "allowFullScreen",
			alt: "alt",
			as: "as",
			async: "async",
			autocapitalize: "autoCapitalize",
			autocomplete: "autoComplete",
			autocorrect: "autoCorrect",
			autofocus: "autoFocus",
			autoplay: "autoPlay",
			autosave: "autoSave",
			capture: "capture",
			cellpadding: "cellPadding",
			cellspacing: "cellSpacing",
			challenge: "challenge",
			charset: "charSet",
			checked: "checked",
			children: "children",
			cite: "cite",
			class: "className",
			classid: "classID",
			classname: "className",
			cols: "cols",
			colspan: "colSpan",
			content: "content",
			contenteditable: "contentEditable",
			contextmenu: "contextMenu",
			controls: "controls",
			controlslist: "controlsList",
			coords: "coords",
			credentialless: "credentialless",
			crossorigin: "crossOrigin",
			dangerouslysetinnerhtml: "dangerouslySetInnerHTML",
			data: "data",
			datetime: "dateTime",
			default: "default",
			defaultchecked: "defaultChecked",
			defaultvalue: "defaultValue",
			defer: "defer",
			dir: "dir",
			disabled: "disabled",
			disablepictureinpicture: "disablePictureInPicture",
			disableremoteplayback: "disableRemotePlayback",
			download: "download",
			draggable: "draggable",
			enctype: "encType",
			enterkeyhint: "enterKeyHint",
			fetchpriority: "fetchPriority",
			for: "htmlFor",
			form: "form",
			formmethod: "formMethod",
			formaction: "formAction",
			formenctype: "formEncType",
			formnovalidate: "formNoValidate",
			formtarget: "formTarget",
			frameborder: "frameBorder",
			headers: "headers",
			height: "height",
			hidden: "hidden",
			high: "high",
			href: "href",
			hreflang: "hrefLang",
			htmlfor: "htmlFor",
			httpequiv: "httpEquiv",
			"http-equiv": "httpEquiv",
			icon: "icon",
			id: "id",
			imagesizes: "imageSizes",
			imagesrcset: "imageSrcSet",
			inert: "inert",
			innerhtml: "innerHTML",
			inputmode: "inputMode",
			integrity: "integrity",
			is: "is",
			itemid: "itemID",
			itemprop: "itemProp",
			itemref: "itemRef",
			itemscope: "itemScope",
			itemtype: "itemType",
			keyparams: "keyParams",
			keytype: "keyType",
			kind: "kind",
			label: "label",
			lang: "lang",
			list: "list",
			loop: "loop",
			low: "low",
			manifest: "manifest",
			marginwidth: "marginWidth",
			marginheight: "marginHeight",
			max: "max",
			maxlength: "maxLength",
			media: "media",
			mediagroup: "mediaGroup",
			method: "method",
			min: "min",
			minlength: "minLength",
			multiple: "multiple",
			muted: "muted",
			name: "name",
			nomodule: "noModule",
			nonce: "nonce",
			novalidate: "noValidate",
			open: "open",
			optimum: "optimum",
			pattern: "pattern",
			placeholder: "placeholder",
			playsinline: "playsInline",
			poster: "poster",
			preload: "preload",
			profile: "profile",
			radiogroup: "radioGroup",
			readonly: "readOnly",
			referrerpolicy: "referrerPolicy",
			rel: "rel",
			required: "required",
			reversed: "reversed",
			role: "role",
			rows: "rows",
			rowspan: "rowSpan",
			sandbox: "sandbox",
			scope: "scope",
			scoped: "scoped",
			scrolling: "scrolling",
			seamless: "seamless",
			selected: "selected",
			shape: "shape",
			size: "size",
			sizes: "sizes",
			span: "span",
			spellcheck: "spellCheck",
			src: "src",
			srcdoc: "srcDoc",
			srclang: "srcLang",
			srcset: "srcSet",
			start: "start",
			step: "step",
			style: "style",
			summary: "summary",
			tabindex: "tabIndex",
			target: "target",
			title: "title",
			type: "type",
			usemap: "useMap",
			value: "value",
			width: "width",
			wmode: "wmode",
			wrap: "wrap",
			about: "about",
			accentheight: "accentHeight",
			"accent-height": "accentHeight",
			accumulate: "accumulate",
			additive: "additive",
			alignmentbaseline: "alignmentBaseline",
			"alignment-baseline": "alignmentBaseline",
			allowreorder: "allowReorder",
			alphabetic: "alphabetic",
			amplitude: "amplitude",
			arabicform: "arabicForm",
			"arabic-form": "arabicForm",
			ascent: "ascent",
			attributename: "attributeName",
			attributetype: "attributeType",
			autoreverse: "autoReverse",
			azimuth: "azimuth",
			basefrequency: "baseFrequency",
			baselineshift: "baselineShift",
			"baseline-shift": "baselineShift",
			baseprofile: "baseProfile",
			bbox: "bbox",
			begin: "begin",
			bias: "bias",
			by: "by",
			calcmode: "calcMode",
			capheight: "capHeight",
			"cap-height": "capHeight",
			clip: "clip",
			clippath: "clipPath",
			"clip-path": "clipPath",
			clippathunits: "clipPathUnits",
			cliprule: "clipRule",
			"clip-rule": "clipRule",
			color: "color",
			colorinterpolation: "colorInterpolation",
			"color-interpolation": "colorInterpolation",
			colorinterpolationfilters: "colorInterpolationFilters",
			"color-interpolation-filters": "colorInterpolationFilters",
			colorprofile: "colorProfile",
			"color-profile": "colorProfile",
			colorrendering: "colorRendering",
			"color-rendering": "colorRendering",
			contentscripttype: "contentScriptType",
			contentstyletype: "contentStyleType",
			cursor: "cursor",
			cx: "cx",
			cy: "cy",
			d: "d",
			datatype: "datatype",
			decelerate: "decelerate",
			descent: "descent",
			diffuseconstant: "diffuseConstant",
			direction: "direction",
			display: "display",
			divisor: "divisor",
			dominantbaseline: "dominantBaseline",
			"dominant-baseline": "dominantBaseline",
			dur: "dur",
			dx: "dx",
			dy: "dy",
			edgemode: "edgeMode",
			elevation: "elevation",
			enablebackground: "enableBackground",
			"enable-background": "enableBackground",
			end: "end",
			exponent: "exponent",
			externalresourcesrequired: "externalResourcesRequired",
			fill: "fill",
			fillopacity: "fillOpacity",
			"fill-opacity": "fillOpacity",
			fillrule: "fillRule",
			"fill-rule": "fillRule",
			filter: "filter",
			filterres: "filterRes",
			filterunits: "filterUnits",
			floodopacity: "floodOpacity",
			"flood-opacity": "floodOpacity",
			floodcolor: "floodColor",
			"flood-color": "floodColor",
			focusable: "focusable",
			fontfamily: "fontFamily",
			"font-family": "fontFamily",
			fontsize: "fontSize",
			"font-size": "fontSize",
			fontsizeadjust: "fontSizeAdjust",
			"font-size-adjust": "fontSizeAdjust",
			fontstretch: "fontStretch",
			"font-stretch": "fontStretch",
			fontstyle: "fontStyle",
			"font-style": "fontStyle",
			fontvariant: "fontVariant",
			"font-variant": "fontVariant",
			fontweight: "fontWeight",
			"font-weight": "fontWeight",
			format: "format",
			from: "from",
			fx: "fx",
			fy: "fy",
			g1: "g1",
			g2: "g2",
			glyphname: "glyphName",
			"glyph-name": "glyphName",
			glyphorientationhorizontal: "glyphOrientationHorizontal",
			"glyph-orientation-horizontal": "glyphOrientationHorizontal",
			glyphorientationvertical: "glyphOrientationVertical",
			"glyph-orientation-vertical": "glyphOrientationVertical",
			glyphref: "glyphRef",
			gradienttransform: "gradientTransform",
			gradientunits: "gradientUnits",
			hanging: "hanging",
			horizadvx: "horizAdvX",
			"horiz-adv-x": "horizAdvX",
			horizoriginx: "horizOriginX",
			"horiz-origin-x": "horizOriginX",
			ideographic: "ideographic",
			imagerendering: "imageRendering",
			"image-rendering": "imageRendering",
			in2: "in2",
			in: "in",
			inlist: "inlist",
			intercept: "intercept",
			k1: "k1",
			k2: "k2",
			k3: "k3",
			k4: "k4",
			k: "k",
			kernelmatrix: "kernelMatrix",
			kernelunitlength: "kernelUnitLength",
			kerning: "kerning",
			keypoints: "keyPoints",
			keysplines: "keySplines",
			keytimes: "keyTimes",
			lengthadjust: "lengthAdjust",
			letterspacing: "letterSpacing",
			"letter-spacing": "letterSpacing",
			lightingcolor: "lightingColor",
			"lighting-color": "lightingColor",
			limitingconeangle: "limitingConeAngle",
			local: "local",
			markerend: "markerEnd",
			"marker-end": "markerEnd",
			markerheight: "markerHeight",
			markermid: "markerMid",
			"marker-mid": "markerMid",
			markerstart: "markerStart",
			"marker-start": "markerStart",
			markerunits: "markerUnits",
			markerwidth: "markerWidth",
			mask: "mask",
			maskcontentunits: "maskContentUnits",
			masktype: "maskType",
			maskunits: "maskUnits",
			mathematical: "mathematical",
			mode: "mode",
			numoctaves: "numOctaves",
			offset: "offset",
			opacity: "opacity",
			operator: "operator",
			order: "order",
			orient: "orient",
			orientation: "orientation",
			origin: "origin",
			overflow: "overflow",
			overlineposition: "overlinePosition",
			"overline-position": "overlinePosition",
			overlinethickness: "overlineThickness",
			"overline-thickness": "overlineThickness",
			paintorder: "paintOrder",
			"paint-order": "paintOrder",
			panose1: "panose1",
			"panose-1": "panose1",
			pathlength: "pathLength",
			patterncontentunits: "patternContentUnits",
			patterntransform: "patternTransform",
			patternunits: "patternUnits",
			pointerevents: "pointerEvents",
			"pointer-events": "pointerEvents",
			points: "points",
			pointsatx: "pointsAtX",
			pointsaty: "pointsAtY",
			pointsatz: "pointsAtZ",
			popover: "popover",
			popovertarget: "popoverTarget",
			popovertargetaction: "popoverTargetAction",
			prefix: "prefix",
			preservealpha: "preserveAlpha",
			preserveaspectratio: "preserveAspectRatio",
			primitiveunits: "primitiveUnits",
			property: "property",
			r: "r",
			radius: "radius",
			refx: "refX",
			refy: "refY",
			renderingintent: "renderingIntent",
			"rendering-intent": "renderingIntent",
			repeatcount: "repeatCount",
			repeatdur: "repeatDur",
			requiredextensions: "requiredExtensions",
			requiredfeatures: "requiredFeatures",
			resource: "resource",
			restart: "restart",
			result: "result",
			results: "results",
			rotate: "rotate",
			rx: "rx",
			ry: "ry",
			scale: "scale",
			security: "security",
			seed: "seed",
			shaperendering: "shapeRendering",
			"shape-rendering": "shapeRendering",
			slope: "slope",
			spacing: "spacing",
			specularconstant: "specularConstant",
			specularexponent: "specularExponent",
			speed: "speed",
			spreadmethod: "spreadMethod",
			startoffset: "startOffset",
			stddeviation: "stdDeviation",
			stemh: "stemh",
			stemv: "stemv",
			stitchtiles: "stitchTiles",
			stopcolor: "stopColor",
			"stop-color": "stopColor",
			stopopacity: "stopOpacity",
			"stop-opacity": "stopOpacity",
			strikethroughposition: "strikethroughPosition",
			"strikethrough-position": "strikethroughPosition",
			strikethroughthickness: "strikethroughThickness",
			"strikethrough-thickness": "strikethroughThickness",
			string: "string",
			stroke: "stroke",
			strokedasharray: "strokeDasharray",
			"stroke-dasharray": "strokeDasharray",
			strokedashoffset: "strokeDashoffset",
			"stroke-dashoffset": "strokeDashoffset",
			strokelinecap: "strokeLinecap",
			"stroke-linecap": "strokeLinecap",
			strokelinejoin: "strokeLinejoin",
			"stroke-linejoin": "strokeLinejoin",
			strokemiterlimit: "strokeMiterlimit",
			"stroke-miterlimit": "strokeMiterlimit",
			strokewidth: "strokeWidth",
			"stroke-width": "strokeWidth",
			strokeopacity: "strokeOpacity",
			"stroke-opacity": "strokeOpacity",
			suppresscontenteditablewarning: "suppressContentEditableWarning",
			suppresshydrationwarning: "suppressHydrationWarning",
			surfacescale: "surfaceScale",
			systemlanguage: "systemLanguage",
			tablevalues: "tableValues",
			targetx: "targetX",
			targety: "targetY",
			textanchor: "textAnchor",
			"text-anchor": "textAnchor",
			textdecoration: "textDecoration",
			"text-decoration": "textDecoration",
			textlength: "textLength",
			textrendering: "textRendering",
			"text-rendering": "textRendering",
			to: "to",
			transform: "transform",
			transformorigin: "transformOrigin",
			"transform-origin": "transformOrigin",
			typeof: "typeof",
			u1: "u1",
			u2: "u2",
			underlineposition: "underlinePosition",
			"underline-position": "underlinePosition",
			underlinethickness: "underlineThickness",
			"underline-thickness": "underlineThickness",
			unicode: "unicode",
			unicodebidi: "unicodeBidi",
			"unicode-bidi": "unicodeBidi",
			unicoderange: "unicodeRange",
			"unicode-range": "unicodeRange",
			unitsperem: "unitsPerEm",
			"units-per-em": "unitsPerEm",
			unselectable: "unselectable",
			valphabetic: "vAlphabetic",
			"v-alphabetic": "vAlphabetic",
			values: "values",
			vectoreffect: "vectorEffect",
			"vector-effect": "vectorEffect",
			version: "version",
			vertadvy: "vertAdvY",
			"vert-adv-y": "vertAdvY",
			vertoriginx: "vertOriginX",
			"vert-origin-x": "vertOriginX",
			vertoriginy: "vertOriginY",
			"vert-origin-y": "vertOriginY",
			vhanging: "vHanging",
			"v-hanging": "vHanging",
			videographic: "vIdeographic",
			"v-ideographic": "vIdeographic",
			viewbox: "viewBox",
			viewtarget: "viewTarget",
			visibility: "visibility",
			vmathematical: "vMathematical",
			"v-mathematical": "vMathematical",
			vocab: "vocab",
			widths: "widths",
			wordspacing: "wordSpacing",
			"word-spacing": "wordSpacing",
			writingmode: "writingMode",
			"writing-mode": "writingMode",
			x1: "x1",
			x2: "x2",
			x: "x",
			xchannelselector: "xChannelSelector",
			xheight: "xHeight",
			"x-height": "xHeight",
			xlinkactuate: "xlinkActuate",
			"xlink:actuate": "xlinkActuate",
			xlinkarcrole: "xlinkArcrole",
			"xlink:arcrole": "xlinkArcrole",
			xlinkhref: "xlinkHref",
			"xlink:href": "xlinkHref",
			xlinkrole: "xlinkRole",
			"xlink:role": "xlinkRole",
			xlinkshow: "xlinkShow",
			"xlink:show": "xlinkShow",
			xlinktitle: "xlinkTitle",
			"xlink:title": "xlinkTitle",
			xlinktype: "xlinkType",
			"xlink:type": "xlinkType",
			xmlbase: "xmlBase",
			"xml:base": "xmlBase",
			xmllang: "xmlLang",
			"xml:lang": "xmlLang",
			xmlns: "xmlns",
			"xml:space": "xmlSpace",
			xmlnsxlink: "xmlnsXlink",
			"xmlns:xlink": "xmlnsXlink",
			xmlspace: "xmlSpace",
			y1: "y1",
			y2: "y2",
			y: "y",
			ychannelselector: "yChannelSelector",
			z: "z",
			zoomandpan: "zoomAndPan"
		}, zg = {
			"aria-current": 0,
			"aria-description": 0,
			"aria-details": 0,
			"aria-disabled": 0,
			"aria-hidden": 0,
			"aria-invalid": 0,
			"aria-keyshortcuts": 0,
			"aria-label": 0,
			"aria-roledescription": 0,
			"aria-autocomplete": 0,
			"aria-checked": 0,
			"aria-expanded": 0,
			"aria-haspopup": 0,
			"aria-level": 0,
			"aria-modal": 0,
			"aria-multiline": 0,
			"aria-multiselectable": 0,
			"aria-orientation": 0,
			"aria-placeholder": 0,
			"aria-pressed": 0,
			"aria-readonly": 0,
			"aria-required": 0,
			"aria-selected": 0,
			"aria-sort": 0,
			"aria-valuemax": 0,
			"aria-valuemin": 0,
			"aria-valuenow": 0,
			"aria-valuetext": 0,
			"aria-atomic": 0,
			"aria-busy": 0,
			"aria-live": 0,
			"aria-relevant": 0,
			"aria-dropeffect": 0,
			"aria-grabbed": 0,
			"aria-activedescendant": 0,
			"aria-colcount": 0,
			"aria-colindex": 0,
			"aria-colspan": 0,
			"aria-controls": 0,
			"aria-describedby": 0,
			"aria-errormessage": 0,
			"aria-flowto": 0,
			"aria-labelledby": 0,
			"aria-owns": 0,
			"aria-posinset": 0,
			"aria-rowcount": 0,
			"aria-rowindex": 0,
			"aria-rowspan": 0,
			"aria-setsize": 0,
			"aria-braillelabel": 0,
			"aria-brailleroledescription": 0,
			"aria-colindextext": 0,
			"aria-rowindextext": 0
		}, Bg = {}, Vg = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Hg = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Ug = !1, Wg = {}, Gg = /^on./, Kg = /^on[^A-Z]/, qg = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Jg = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Yg = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i, Xg = null, Zg = null, Qg = null, $g = !1, e_ = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, t_ = !1;
		if (e_) try {
			var n_ = {};
			Object.defineProperty(n_, "passive", { get: function() {
				t_ = !0;
			} }), window.addEventListener("test", n_, n_), window.removeEventListener("test", n_, n_);
		} catch {
			t_ = !1;
		}
		var r_ = null, i_ = null, a_ = null, o_ = {
			eventPhase: 0,
			bubbles: 0,
			cancelable: 0,
			timeStamp: function(e) {
				return e.timeStamp || Date.now();
			},
			defaultPrevented: 0,
			isTrusted: 0
		}, s_ = jn(o_), c_ = B({}, o_, {
			view: 0,
			detail: 0
		}), l_ = jn(c_), u_, d_, f_, p_ = B({}, c_, {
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
			getModifierState: Nn,
			button: 0,
			buttons: 0,
			relatedTarget: function(e) {
				return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
			},
			movementX: function(e) {
				return "movementX" in e ? e.movementX : (e !== f_ && (f_ && e.type === "mousemove" ? (u_ = e.screenX - f_.screenX, d_ = e.screenY - f_.screenY) : d_ = u_ = 0, f_ = e), u_);
			},
			movementY: function(e) {
				return "movementY" in e ? e.movementY : d_;
			}
		}), m_ = jn(p_), h_ = jn(B({}, p_, { dataTransfer: 0 })), g_ = jn(B({}, c_, { relatedTarget: 0 })), __ = jn(B({}, o_, {
			animationName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), v_ = jn(B({}, o_, { clipboardData: function(e) {
			return "clipboardData" in e ? e.clipboardData : window.clipboardData;
		} })), y_ = jn(B({}, o_, { data: 0 })), b_ = y_, x_ = {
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
			MozPrintableKey: "Unidentified"
		}, S_ = {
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
			224: "Meta"
		}, C_ = {
			Alt: "altKey",
			Control: "ctrlKey",
			Meta: "metaKey",
			Shift: "shiftKey"
		}, w_ = jn(B({}, c_, {
			key: function(e) {
				if (e.key) {
					var t = x_[e.key] || e.key;
					if (t !== "Unidentified") return t;
				}
				return e.type === "keypress" ? (e = On(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? S_[e.keyCode] || "Unidentified" : "";
			},
			code: 0,
			location: 0,
			ctrlKey: 0,
			shiftKey: 0,
			altKey: 0,
			metaKey: 0,
			repeat: 0,
			locale: 0,
			getModifierState: Nn,
			charCode: function(e) {
				return e.type === "keypress" ? On(e) : 0;
			},
			keyCode: function(e) {
				return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			},
			which: function(e) {
				return e.type === "keypress" ? On(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			}
		})), T_ = jn(B({}, p_, {
			pointerId: 0,
			width: 0,
			height: 0,
			pressure: 0,
			tangentialPressure: 0,
			tiltX: 0,
			tiltY: 0,
			twist: 0,
			pointerType: 0,
			isPrimary: 0
		})), E_ = jn(B({}, o_, { submitter: 0 })), D_ = jn(B({}, c_, {
			touches: 0,
			targetTouches: 0,
			changedTouches: 0,
			altKey: 0,
			metaKey: 0,
			ctrlKey: 0,
			shiftKey: 0,
			getModifierState: Nn
		})), O_ = jn(B({}, o_, {
			propertyName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), k_ = jn(B({}, p_, {
			deltaX: function(e) {
				return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
			},
			deltaY: function(e) {
				return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
			},
			deltaZ: 0,
			deltaMode: 0
		})), A_ = jn(B({}, o_, {
			newState: 0,
			oldState: 0,
			source: 0
		})), j_ = [
			9,
			13,
			27,
			32
		], M_ = 229, N_ = e_ && "CompositionEvent" in window, P_ = null;
		e_ && "documentMode" in document && (P_ = document.documentMode);
		var F_ = e_ && "TextEvent" in window && !P_, I_ = e_ && (!N_ || P_ && 8 < P_ && 11 >= P_), L_ = 32, R_ = String.fromCharCode(L_), z_ = !1, B_ = !1, V_ = {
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
			week: !0
		}, H_ = null, U_ = null, W_ = !1;
		e_ && (W_ = zn("input") && (!document.documentMode || 9 < document.documentMode));
		var G_ = typeof Object.is == "function" ? Object.is : Xn, K_ = e_ && "documentMode" in document && 11 >= document.documentMode, q_ = null, J_ = null, Y_ = null, X_ = !1, Z_ = {
			animationend: ar("Animation", "AnimationEnd"),
			animationiteration: ar("Animation", "AnimationIteration"),
			animationstart: ar("Animation", "AnimationStart"),
			transitionrun: ar("Transition", "TransitionRun"),
			transitionstart: ar("Transition", "TransitionStart"),
			transitioncancel: ar("Transition", "TransitionCancel"),
			transitionend: ar("Transition", "TransitionEnd")
		}, Q_ = {}, $_ = {};
		e_ && ($_ = document.createElement("div").style, "AnimationEvent" in window || (delete Z_.animationend.animation, delete Z_.animationiteration.animation, delete Z_.animationstart.animation), "TransitionEvent" in window || delete Z_.transitionend.transition);
		var ev = or("animationend"), tv = or("animationiteration"), nv = or("animationstart"), rv = or("transitionrun"), iv = or("transitionstart"), av = or("transitioncancel"), ov = or("transitionend"), sv = /* @__PURE__ */ new Map(), cv = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
		cv.push("scrollEnd");
		var lv = 0, uv = 0;
		if (typeof performance == "object" && typeof performance.now == "function") var dv = performance, fv = function() {
			return dv.now();
		};
		else {
			var pv = Date;
			fv = function() {
				return pv.now();
			};
		}
		var mv = typeof reportError == "function" ? reportError : function(e) {
			if (typeof window == "object" && typeof window.ErrorEvent == "function") {
				var t = new window.ErrorEvent("error", {
					bubbles: !0,
					cancelable: !0,
					message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
					error: e
				});
				if (!window.dispatchEvent(t)) return;
			} else if (typeof process == "object" && typeof process.emit == "function") {
				process.emit("uncaughtException", e);
				return;
			}
			console.error(e);
		}, hv = "This object has been omitted by React in the console log to avoid sending too much data from the server. Try logging smaller or more specific objects.", gv = 0, _v = 1, vv = 2, yv = 3, bv = 100, xv = "-\xA0", Sv = "+\xA0", Cv = " \xA0", wv = typeof console < "u" && typeof console.timeStamp == "function" && typeof performance < "u" && typeof performance.measure == "function", Tv = "Components ⚛", H = "Scheduler ⚛", U = "Blocking", Ev = !1, Dv = {
			color: "primary",
			properties: null,
			tooltipText: "",
			track: Tv
		}, Ov = {
			start: -0,
			end: -0,
			detail: { devtools: Dv }
		}, kv = ["Changed Props", ""], Av = "This component received deeply equal props. It might benefit from useMemo or the React Compiler in its owner.", jv = ["Changed Props", Av], Mv = 1, Nv = 2, Pv = [], Fv = 0, Iv = 0, Lv = {};
		Object.freeze(Lv);
		var Rv = null, zv = null, W = 0, Bv = 1, G = 2, Vv = 8, Hv = 16, Uv = 32, Wv = !1;
		try {
			Object.preventExtensions({});
		} catch {
			Wv = !0;
		}
		var Gv = /* @__PURE__ */ new WeakMap(), Kv = [], qv = 0, Jv = null, Yv = 0, Xv = [], Zv = 0, Qv = null, $v = 1, ey = "", ty = null, ny = null, K = !1, ry = !1, iy = null, ay = null, oy = !1, sy = Error("Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."), cy = ge(null), ly = ge(null), uy = {}, dy = null, fy = null, py = !1, my = typeof AbortController < "u" ? AbortController : function() {
			var e = [], t = this.signal = {
				aborted: !1,
				addEventListener: function(t, n) {
					e.push(n);
				}
			};
			this.abort = function() {
				t.aborted = !0, e.forEach(function(e) {
					return e();
				});
			};
		}, hy = bm.unstable_scheduleCallback, gy = bm.unstable_NormalPriority, _y = {
			$$typeof: Mm,
			Consumer: null,
			Provider: null,
			_currentValue: null,
			_currentValue2: null,
			_threadCount: 0,
			_currentRenderer: null,
			_currentRenderer2: null
		}, vy = null, yy = bm.unstable_now, by = console.createTask ? console.createTask : function() {
			return null;
		}, xy = 1, Sy = 2, Cy = -0, wy = -0, Ty = -0, Ey = null, Dy = -1.1, Oy = -0, ky = -0, q = -1.1, J = -1.1, Ay = null, jy = !1, My = -0, Ny = -1.1, Py = null, Fy = 0, Iy = null, Ly = null, Ry = -1.1, zy = null, By = -1.1, Vy = -1.1, Hy = -0, Uy = -1.1, Wy = -1.1, Gy = 0, Ky = null, qy = null, Jy = null, Yy = -1.1, Xy = null, Zy = -1.1, Qy = -1.1, $y = -0, eb = -0, tb = 0, nb = null, rb = 0, ib = -1.1, ab = !1, ob = !1, sb = null, cb = 0, lb = 0, ub = null, db = V.S;
		V.S = function(e, t) {
			if (BC = bh(), typeof t == "object" && t && typeof t.then == "function") {
				if (0 > Uy && 0 > Wy) {
					Uy = yy();
					var n = ef(), r = $d();
					(n !== Zy || r !== Xy) && (Zy = -1.1), Yy = n, Xy = r;
				}
				Yi(e, t);
			}
			if (vy !== null) for (n = jw; n !== null;) Oi(n, vy), n = n.next;
			if (n = e.types, n !== null) {
				for (r = jw; r !== null;) Oi(r, n), r = r.next;
				if (lb !== 0) {
					r = vy, r === null && (r = vy = []);
					for (var i = 0; i < n.length; i++) {
						var a = n[i];
						r.indexOf(a) === -1 && r.push(a);
					}
				}
			}
			db !== null && db(e, t);
		};
		var fb = ge(null), pb = {
			recordUnsafeLifecycleWarnings: function() {},
			flushPendingUnsafeLifecycleWarnings: function() {},
			recordLegacyContextWarning: function() {},
			flushLegacyContextWarning: function() {},
			discardPendingWarnings: function() {}
		}, mb = [], hb = [], gb = [], _b = [], vb = [], yb = [], bb = /* @__PURE__ */ new Set();
		pb.recordUnsafeLifecycleWarnings = function(e, t) {
			bb.has(e.type) || (typeof t.componentWillMount == "function" && !0 !== t.componentWillMount.__suppressDeprecationWarning && mb.push(e), e.mode & Vv && typeof t.UNSAFE_componentWillMount == "function" && hb.push(e), typeof t.componentWillReceiveProps == "function" && !0 !== t.componentWillReceiveProps.__suppressDeprecationWarning && gb.push(e), e.mode & Vv && typeof t.UNSAFE_componentWillReceiveProps == "function" && _b.push(e), typeof t.componentWillUpdate == "function" && !0 !== t.componentWillUpdate.__suppressDeprecationWarning && vb.push(e), e.mode & Vv && typeof t.UNSAFE_componentWillUpdate == "function" && yb.push(e));
		}, pb.flushPendingUnsafeLifecycleWarnings = function() {
			var e = /* @__PURE__ */ new Set();
			0 < mb.length && (mb.forEach(function(t) {
				e.add(T(t) || "Component"), bb.add(t.type);
			}), mb = []);
			var t = /* @__PURE__ */ new Set();
			0 < hb.length && (hb.forEach(function(e) {
				t.add(T(e) || "Component"), bb.add(e.type);
			}), hb = []);
			var n = /* @__PURE__ */ new Set();
			0 < gb.length && (gb.forEach(function(e) {
				n.add(T(e) || "Component"), bb.add(e.type);
			}), gb = []);
			var r = /* @__PURE__ */ new Set();
			0 < _b.length && (_b.forEach(function(e) {
				r.add(T(e) || "Component"), bb.add(e.type);
			}), _b = []);
			var i = /* @__PURE__ */ new Set();
			0 < vb.length && (vb.forEach(function(e) {
				i.add(T(e) || "Component"), bb.add(e.type);
			}), vb = []);
			var a = /* @__PURE__ */ new Set();
			if (0 < yb.length && (yb.forEach(function(e) {
				a.add(T(e) || "Component"), bb.add(e.type);
			}), yb = []), 0 < t.size) {
				var o = p(t);
				console.error("Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move code with side effects to componentDidMount, and set initial state in the constructor.\n\nPlease update the following components: %s", o);
			}
			0 < r.size && (o = p(r), console.error("Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state\n\nPlease update the following components: %s", o)), 0 < a.size && (o = p(a), console.error("Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n\nPlease update the following components: %s", o)), 0 < e.size && (o = p(e), console.warn("componentWillMount has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move code with side effects to componentDidMount, and set initial state in the constructor.\n* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o)), 0 < n.size && (o = p(n), console.warn("componentWillReceiveProps has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state\n* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o)), 0 < i.size && (o = p(i), console.warn("componentWillUpdate has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o));
		};
		var xb = /* @__PURE__ */ new Map(), Sb = /* @__PURE__ */ new Set();
		pb.recordLegacyContextWarning = function(e, t) {
			for (var n = null, r = e; r !== null;) r.mode & Vv && (n = r), r = r.return;
			n === null ? console.error("Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue.") : !Sb.has(e.type) && (r = xb.get(n), e.type.contextTypes != null || e.type.childContextTypes != null || t !== null && typeof t.getChildContext == "function") && (r === void 0 && (r = [], xb.set(n, r)), r.push(e));
		}, pb.flushLegacyContextWarning = function() {
			xb.forEach(function(e) {
				if (e.length !== 0) {
					var t = e[0], n = /* @__PURE__ */ new Set();
					e.forEach(function(e) {
						n.add(T(e) || "Component"), Sb.add(e.type);
					});
					var r = p(n);
					O(t, function() {
						console.error("Legacy context API has been detected within a strict-mode tree.\n\nThe old API will be supported in all 16.x releases, but applications using it should migrate to the new version.\n\nPlease update the following components: %s\n\nLearn more about this warning here: https://react.dev/link/legacy-context", r);
					});
				}
			});
		}, pb.discardPendingWarnings = function() {
			mb = [], hb = [], gb = [], _b = [], vb = [], yb = [], xb = /* @__PURE__ */ new Map();
		};
		var Cb = "", wb = { react_stack_bottom_frame: function(e, t, n) {
			var r = mh;
			mh = !0;
			try {
				return e(t, n);
			} finally {
				mh = r;
			}
		} }, Tb = wb.react_stack_bottom_frame.bind(wb), Eb = { react_stack_bottom_frame: function(e) {
			var t = mh;
			mh = !0;
			try {
				return e.render();
			} finally {
				mh = t;
			}
		} }, Db = Eb.react_stack_bottom_frame.bind(Eb), Ob = { react_stack_bottom_frame: function(e, t) {
			try {
				t.componentDidMount();
			} catch (t) {
				Uu(e, e.return, t);
			}
		} }, kb = Ob.react_stack_bottom_frame.bind(Ob), Ab = { react_stack_bottom_frame: function(e, t, n, r, i) {
			try {
				t.componentDidUpdate(n, r, i);
			} catch (t) {
				Uu(e, e.return, t);
			}
		} }, jb = Ab.react_stack_bottom_frame.bind(Ab), Mb = { react_stack_bottom_frame: function(e, t) {
			var n = t.stack;
			e.componentDidCatch(t.value, { componentStack: n === null ? "" : n });
		} }, Nb = Mb.react_stack_bottom_frame.bind(Mb), Pb = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n.componentWillUnmount();
			} catch (n) {
				Uu(e, t, n);
			}
		} }, Fb = Pb.react_stack_bottom_frame.bind(Pb), Ib = { react_stack_bottom_frame: function(e) {
			var t = e.create;
			return e = e.inst, t = t(), e.destroy = t;
		} }, Lb = Ib.react_stack_bottom_frame.bind(Ib), Rb = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n();
			} catch (n) {
				Uu(e, t, n);
			}
		} }, zb = Rb.react_stack_bottom_frame.bind(Rb), Bb = { react_stack_bottom_frame: function(e) {
			return (0, e._init)(e._payload);
		} }, Vb = Bb.react_stack_bottom_frame.bind(Bb), Hb = Error("Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`."), Ub = Error("Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."), Wb = Error("Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary."), Gb = { then: function() {
			console.error("Internal React error: A listener was unexpectedly attached to a \"noop\" thenable. This is a bug in React. Please file an issue.");
		} }, Kb = null, qb = null, Jb = !1, Yb = null, Xb = !1, Zb = null, Qb = 0, Y = null, $b, ex = $b = !1, tx = {}, nx = {}, rx = {};
		f = function(e, t, n) {
			if (typeof n == "object" && n && n._store && (!n._store.validated && n.key == null || n._store.validated === 2)) {
				if (typeof n._store != "object") throw Error("React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.");
				n._store.validated = 1;
				var r = T(e), i = r || "null";
				if (!tx[i]) {
					tx[i] = !0, n = n._owner, e = e._debugOwner;
					var a = "";
					e && typeof e.tag == "number" && (i = T(e)) && (a = "\n\nCheck the render method of `" + i + "`."), a || r && (a = "\n\nCheck the top-level render call using <" + r + ">.");
					var o = "";
					n != null && e !== n && (r = null, typeof n.tag == "number" ? r = T(n) : typeof n.name == "string" && (r = n.name), r && (o = " It was passed a child from " + r + ".")), O(t, function() {
						console.error("Each child in a list should have a unique \"key\" prop.%s%s See https://react.dev/link/warning-keys for more information.", a, o);
					});
				}
			}
		};
		var ix = va(!0), ax = va(!1), ox = 0, sx = 1, cx = 2, lx = 3, ux = !1, dx = !1, fx = null, px = !1, mx = ge(null), hx = ge(0), gx = ge(null), _x = null, vx = 1, yx = 2, bx = ge(0), xx = 0, Sx = 1, Cx = 2, wx = 4, Tx = 8, Ex, Dx = /* @__PURE__ */ new Set(), Ox = /* @__PURE__ */ new Set(), kx = /* @__PURE__ */ new Set(), Ax = /* @__PURE__ */ new Set(), jx = 0, X = null, Mx = null, Nx = null, Px = !1, Fx = !1, Ix = !1, Lx = 0, Rx = 0, zx = null, Bx = 0, Vx = 25, Z = null, Hx = null, Ux = -1, Wx = !1, Gx = {
			readContext: Si,
			use: no,
			useCallback: Wa,
			useContext: Wa,
			useEffect: Wa,
			useImperativeHandle: Wa,
			useLayoutEffect: Wa,
			useInsertionEffect: Wa,
			useMemo: Wa,
			useReducer: Wa,
			useRef: Wa,
			useState: Wa,
			useDebugValue: Wa,
			useDeferredValue: Wa,
			useTransition: Wa,
			useSyncExternalStore: Wa,
			useId: Wa,
			useHostTransitionStatus: Wa,
			useFormState: Wa,
			useActionState: Wa,
			useOptimistic: Wa,
			useMemoCache: Wa,
			useCacheRefresh: Wa,
			useEffectEvent: Wa
		}, Kx = null, qx = null, Jx = null, Yx = null, Xx = null, Zx = null, Qx = null;
		Kx = {
			readContext: function(e) {
				return Si(e);
			},
			use: no,
			useCallback: function(e, t) {
				return Z = "useCallback", A(), Ha(t), qo(e, t);
			},
			useContext: function(e) {
				return Z = "useContext", A(), Si(e);
			},
			useEffect: function(e, t) {
				return Z = "useEffect", A(), Ha(t), zo(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Z = "useImperativeHandle", A(), Ha(n), Go(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				Z = "useInsertionEffect", A(), Ha(t), Lo(4, Cx, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Z = "useLayoutEffect", A(), Ha(t), Uo(e, t);
			},
			useMemo: function(e, t) {
				Z = "useMemo", A(), Ha(t);
				var n = V.H;
				V.H = Xx;
				try {
					return Yo(e, t);
				} finally {
					V.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Z = "useReducer", A();
				var r = V.H;
				V.H = Xx;
				try {
					return ao(e, t, n);
				} finally {
					V.H = r;
				}
			},
			useRef: function(e) {
				return Z = "useRef", A(), Io(e);
			},
			useState: function(e) {
				Z = "useState", A();
				var t = V.H;
				V.H = Xx;
				try {
					return vo(e);
				} finally {
					V.H = t;
				}
			},
			useDebugValue: function() {
				Z = "useDebugValue", A();
			},
			useDeferredValue: function(e, t) {
				return Z = "useDeferredValue", A(), N(e, t);
			},
			useTransition: function() {
				return Z = "useTransition", A(), os();
			},
			useSyncExternalStore: function(e, t, n) {
				return Z = "useSyncExternalStore", A(), lo(e, t, n);
			},
			useId: function() {
				return Z = "useId", A(), us();
			},
			useFormState: function(e, t) {
				return Z = "useFormState", A(), Ua(), Ao(e, t);
			},
			useActionState: function(e, t) {
				return Z = "useActionState", A(), Ao(e, t);
			},
			useOptimistic: function(e) {
				return Z = "useOptimistic", A(), yo(e);
			},
			useHostTransitionStatus: ls,
			useMemoCache: ro,
			useCacheRefresh: function() {
				return Z = "useCacheRefresh", A(), ds();
			},
			useEffectEvent: function(e) {
				return Z = "useEffectEvent", A(), Vo(e);
			}
		}, qx = {
			readContext: function(e) {
				return Si(e);
			},
			use: no,
			useCallback: function(e, t) {
				return Z = "useCallback", j(), qo(e, t);
			},
			useContext: function(e) {
				return Z = "useContext", j(), Si(e);
			},
			useEffect: function(e, t) {
				return Z = "useEffect", j(), zo(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Z = "useImperativeHandle", j(), Go(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				Z = "useInsertionEffect", j(), Lo(4, Cx, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Z = "useLayoutEffect", j(), Uo(e, t);
			},
			useMemo: function(e, t) {
				Z = "useMemo", j();
				var n = V.H;
				V.H = Xx;
				try {
					return Yo(e, t);
				} finally {
					V.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Z = "useReducer", j();
				var r = V.H;
				V.H = Xx;
				try {
					return ao(e, t, n);
				} finally {
					V.H = r;
				}
			},
			useRef: function(e) {
				return Z = "useRef", j(), Io(e);
			},
			useState: function(e) {
				Z = "useState", j();
				var t = V.H;
				V.H = Xx;
				try {
					return vo(e);
				} finally {
					V.H = t;
				}
			},
			useDebugValue: function() {
				Z = "useDebugValue", j();
			},
			useDeferredValue: function(e, t) {
				return Z = "useDeferredValue", j(), N(e, t);
			},
			useTransition: function() {
				return Z = "useTransition", j(), os();
			},
			useSyncExternalStore: function(e, t, n) {
				return Z = "useSyncExternalStore", j(), lo(e, t, n);
			},
			useId: function() {
				return Z = "useId", j(), us();
			},
			useActionState: function(e, t) {
				return Z = "useActionState", j(), Ao(e, t);
			},
			useFormState: function(e, t) {
				return Z = "useFormState", j(), Ua(), Ao(e, t);
			},
			useOptimistic: function(e) {
				return Z = "useOptimistic", j(), yo(e);
			},
			useHostTransitionStatus: ls,
			useMemoCache: ro,
			useCacheRefresh: function() {
				return Z = "useCacheRefresh", j(), ds();
			},
			useEffectEvent: function(e) {
				return Z = "useEffectEvent", j(), Vo(e);
			}
		}, Jx = {
			readContext: function(e) {
				return Si(e);
			},
			use: no,
			useCallback: function(e, t) {
				return Z = "useCallback", j(), Jo(e, t);
			},
			useContext: function(e) {
				return Z = "useContext", j(), Si(e);
			},
			useEffect: function(e, t) {
				Z = "useEffect", j(), Ro(2048, Tx, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Z = "useImperativeHandle", j(), Ko(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return Z = "useInsertionEffect", j(), Ro(4, Cx, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Z = "useLayoutEffect", j(), Ro(4, wx, e, t);
			},
			useMemo: function(e, t) {
				Z = "useMemo", j();
				var n = V.H;
				V.H = Zx;
				try {
					return Xo(e, t);
				} finally {
					V.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Z = "useReducer", j();
				var r = V.H;
				V.H = Zx;
				try {
					return oo(e, t, n);
				} finally {
					V.H = r;
				}
			},
			useRef: function() {
				return Z = "useRef", j(), M().memoizedState;
			},
			useState: function() {
				Z = "useState", j();
				var e = V.H;
				V.H = Zx;
				try {
					return oo(io);
				} finally {
					V.H = e;
				}
			},
			useDebugValue: function() {
				Z = "useDebugValue", j();
			},
			useDeferredValue: function(e, t) {
				return Z = "useDeferredValue", j(), Zo(e, t);
			},
			useTransition: function() {
				return Z = "useTransition", j(), ss();
			},
			useSyncExternalStore: function(e, t, n) {
				return Z = "useSyncExternalStore", j(), uo(e, t, n);
			},
			useId: function() {
				return Z = "useId", j(), M().memoizedState;
			},
			useFormState: function(e) {
				return Z = "useFormState", j(), Ua(), jo(e);
			},
			useActionState: function(e) {
				return Z = "useActionState", j(), jo(e);
			},
			useOptimistic: function(e, t) {
				return Z = "useOptimistic", j(), bo(e, t);
			},
			useHostTransitionStatus: ls,
			useMemoCache: ro,
			useCacheRefresh: function() {
				return Z = "useCacheRefresh", j(), M().memoizedState;
			},
			useEffectEvent: function(e) {
				return Z = "useEffectEvent", j(), Ho(e);
			}
		}, Yx = {
			readContext: function(e) {
				return Si(e);
			},
			use: no,
			useCallback: function(e, t) {
				return Z = "useCallback", j(), Jo(e, t);
			},
			useContext: function(e) {
				return Z = "useContext", j(), Si(e);
			},
			useEffect: function(e, t) {
				Z = "useEffect", j(), Ro(2048, Tx, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Z = "useImperativeHandle", j(), Ko(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return Z = "useInsertionEffect", j(), Ro(4, Cx, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Z = "useLayoutEffect", j(), Ro(4, wx, e, t);
			},
			useMemo: function(e, t) {
				Z = "useMemo", j();
				var n = V.H;
				V.H = Qx;
				try {
					return Xo(e, t);
				} finally {
					V.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Z = "useReducer", j();
				var r = V.H;
				V.H = Qx;
				try {
					return co(e, t, n);
				} finally {
					V.H = r;
				}
			},
			useRef: function() {
				return Z = "useRef", j(), M().memoizedState;
			},
			useState: function() {
				Z = "useState", j();
				var e = V.H;
				V.H = Qx;
				try {
					return co(io);
				} finally {
					V.H = e;
				}
			},
			useDebugValue: function() {
				Z = "useDebugValue", j();
			},
			useDeferredValue: function(e, t) {
				return Z = "useDeferredValue", j(), Qo(e, t);
			},
			useTransition: function() {
				return Z = "useTransition", j(), cs();
			},
			useSyncExternalStore: function(e, t, n) {
				return Z = "useSyncExternalStore", j(), uo(e, t, n);
			},
			useId: function() {
				return Z = "useId", j(), M().memoizedState;
			},
			useFormState: function(e) {
				return Z = "useFormState", j(), Ua(), Po(e);
			},
			useActionState: function(e) {
				return Z = "useActionState", j(), Po(e);
			},
			useOptimistic: function(e, t) {
				return Z = "useOptimistic", j(), So(e, t);
			},
			useHostTransitionStatus: ls,
			useMemoCache: ro,
			useCacheRefresh: function() {
				return Z = "useCacheRefresh", j(), M().memoizedState;
			},
			useEffectEvent: function(e) {
				return Z = "useEffectEvent", j(), Ho(e);
			}
		}, Xx = {
			readContext: function(e) {
				return l(), Si(e);
			},
			use: function(e) {
				return c(), no(e);
			},
			useCallback: function(e, t) {
				return Z = "useCallback", c(), A(), qo(e, t);
			},
			useContext: function(e) {
				return Z = "useContext", c(), A(), Si(e);
			},
			useEffect: function(e, t) {
				return Z = "useEffect", c(), A(), zo(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Z = "useImperativeHandle", c(), A(), Go(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				Z = "useInsertionEffect", c(), A(), Lo(4, Cx, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Z = "useLayoutEffect", c(), A(), Uo(e, t);
			},
			useMemo: function(e, t) {
				Z = "useMemo", c(), A();
				var n = V.H;
				V.H = Xx;
				try {
					return Yo(e, t);
				} finally {
					V.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Z = "useReducer", c(), A();
				var r = V.H;
				V.H = Xx;
				try {
					return ao(e, t, n);
				} finally {
					V.H = r;
				}
			},
			useRef: function(e) {
				return Z = "useRef", c(), A(), Io(e);
			},
			useState: function(e) {
				Z = "useState", c(), A();
				var t = V.H;
				V.H = Xx;
				try {
					return vo(e);
				} finally {
					V.H = t;
				}
			},
			useDebugValue: function() {
				Z = "useDebugValue", c(), A();
			},
			useDeferredValue: function(e, t) {
				return Z = "useDeferredValue", c(), A(), N(e, t);
			},
			useTransition: function() {
				return Z = "useTransition", c(), A(), os();
			},
			useSyncExternalStore: function(e, t, n) {
				return Z = "useSyncExternalStore", c(), A(), lo(e, t, n);
			},
			useId: function() {
				return Z = "useId", c(), A(), us();
			},
			useFormState: function(e, t) {
				return Z = "useFormState", c(), A(), Ao(e, t);
			},
			useActionState: function(e, t) {
				return Z = "useActionState", c(), A(), Ao(e, t);
			},
			useOptimistic: function(e) {
				return Z = "useOptimistic", c(), A(), yo(e);
			},
			useMemoCache: function(e) {
				return c(), ro(e);
			},
			useHostTransitionStatus: ls,
			useCacheRefresh: function() {
				return Z = "useCacheRefresh", A(), ds();
			},
			useEffectEvent: function(e) {
				return Z = "useEffectEvent", c(), A(), Vo(e);
			}
		}, Zx = {
			readContext: function(e) {
				return l(), Si(e);
			},
			use: function(e) {
				return c(), no(e);
			},
			useCallback: function(e, t) {
				return Z = "useCallback", c(), j(), Jo(e, t);
			},
			useContext: function(e) {
				return Z = "useContext", c(), j(), Si(e);
			},
			useEffect: function(e, t) {
				Z = "useEffect", c(), j(), Ro(2048, Tx, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Z = "useImperativeHandle", c(), j(), Ko(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return Z = "useInsertionEffect", c(), j(), Ro(4, Cx, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Z = "useLayoutEffect", c(), j(), Ro(4, wx, e, t);
			},
			useMemo: function(e, t) {
				Z = "useMemo", c(), j();
				var n = V.H;
				V.H = Zx;
				try {
					return Xo(e, t);
				} finally {
					V.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Z = "useReducer", c(), j();
				var r = V.H;
				V.H = Zx;
				try {
					return oo(e, t, n);
				} finally {
					V.H = r;
				}
			},
			useRef: function() {
				return Z = "useRef", c(), j(), M().memoizedState;
			},
			useState: function() {
				Z = "useState", c(), j();
				var e = V.H;
				V.H = Zx;
				try {
					return oo(io);
				} finally {
					V.H = e;
				}
			},
			useDebugValue: function() {
				Z = "useDebugValue", c(), j();
			},
			useDeferredValue: function(e, t) {
				return Z = "useDeferredValue", c(), j(), Zo(e, t);
			},
			useTransition: function() {
				return Z = "useTransition", c(), j(), ss();
			},
			useSyncExternalStore: function(e, t, n) {
				return Z = "useSyncExternalStore", c(), j(), uo(e, t, n);
			},
			useId: function() {
				return Z = "useId", c(), j(), M().memoizedState;
			},
			useFormState: function(e) {
				return Z = "useFormState", c(), j(), jo(e);
			},
			useActionState: function(e) {
				return Z = "useActionState", c(), j(), jo(e);
			},
			useOptimistic: function(e, t) {
				return Z = "useOptimistic", c(), j(), bo(e, t);
			},
			useMemoCache: function(e) {
				return c(), ro(e);
			},
			useHostTransitionStatus: ls,
			useCacheRefresh: function() {
				return Z = "useCacheRefresh", j(), M().memoizedState;
			},
			useEffectEvent: function(e) {
				return Z = "useEffectEvent", c(), j(), Ho(e);
			}
		}, Qx = {
			readContext: function(e) {
				return l(), Si(e);
			},
			use: function(e) {
				return c(), no(e);
			},
			useCallback: function(e, t) {
				return Z = "useCallback", c(), j(), Jo(e, t);
			},
			useContext: function(e) {
				return Z = "useContext", c(), j(), Si(e);
			},
			useEffect: function(e, t) {
				Z = "useEffect", c(), j(), Ro(2048, Tx, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return Z = "useImperativeHandle", c(), j(), Ko(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return Z = "useInsertionEffect", c(), j(), Ro(4, Cx, e, t);
			},
			useLayoutEffect: function(e, t) {
				return Z = "useLayoutEffect", c(), j(), Ro(4, wx, e, t);
			},
			useMemo: function(e, t) {
				Z = "useMemo", c(), j();
				var n = V.H;
				V.H = Zx;
				try {
					return Xo(e, t);
				} finally {
					V.H = n;
				}
			},
			useReducer: function(e, t, n) {
				Z = "useReducer", c(), j();
				var r = V.H;
				V.H = Zx;
				try {
					return co(e, t, n);
				} finally {
					V.H = r;
				}
			},
			useRef: function() {
				return Z = "useRef", c(), j(), M().memoizedState;
			},
			useState: function() {
				Z = "useState", c(), j();
				var e = V.H;
				V.H = Zx;
				try {
					return co(io);
				} finally {
					V.H = e;
				}
			},
			useDebugValue: function() {
				Z = "useDebugValue", c(), j();
			},
			useDeferredValue: function(e, t) {
				return Z = "useDeferredValue", c(), j(), Qo(e, t);
			},
			useTransition: function() {
				return Z = "useTransition", c(), j(), cs();
			},
			useSyncExternalStore: function(e, t, n) {
				return Z = "useSyncExternalStore", c(), j(), uo(e, t, n);
			},
			useId: function() {
				return Z = "useId", c(), j(), M().memoizedState;
			},
			useFormState: function(e) {
				return Z = "useFormState", c(), j(), Po(e);
			},
			useActionState: function(e) {
				return Z = "useActionState", c(), j(), Po(e);
			},
			useOptimistic: function(e, t) {
				return Z = "useOptimistic", c(), j(), So(e, t);
			},
			useMemoCache: function(e) {
				return c(), ro(e);
			},
			useHostTransitionStatus: ls,
			useCacheRefresh: function() {
				return Z = "useCacheRefresh", j(), M().memoizedState;
			},
			useEffectEvent: function(e) {
				return Z = "useEffectEvent", c(), j(), Ho(e);
			}
		};
		var $x = {}, eS = /* @__PURE__ */ new Set(), tS = /* @__PURE__ */ new Set(), nS = /* @__PURE__ */ new Set(), rS = /* @__PURE__ */ new Set(), iS = /* @__PURE__ */ new Set(), aS = /* @__PURE__ */ new Set(), oS = /* @__PURE__ */ new Set(), sS = /* @__PURE__ */ new Set(), cS = /* @__PURE__ */ new Set(), lS = /* @__PURE__ */ new Set();
		Object.freeze($x);
		var uS = {
			enqueueSetState: function(e, t, n) {
				e = e._reactInternals;
				var r = tu(e), i = Sa(r);
				i.payload = t, n != null && (bs(n), i.callback = n), t = Ca(e, i, r), t !== null && (Ai(r, "this.setState()", e), iu(t, e, r), wa(t, e, r));
			},
			enqueueReplaceState: function(e, t, n) {
				e = e._reactInternals;
				var r = tu(e), i = Sa(r);
				i.tag = sx, i.payload = t, n != null && (bs(n), i.callback = n), t = Ca(e, i, r), t !== null && (Ai(r, "this.replaceState()", e), iu(t, e, r), wa(t, e, r));
			},
			enqueueForceUpdate: function(e, t) {
				e = e._reactInternals;
				var n = tu(e), r = Sa(n);
				r.tag = cx, t != null && (bs(t), r.callback = t), t = Ca(e, r, n), t !== null && (Ai(n, "this.forceUpdate()", e), iu(t, e, n), wa(t, e, n));
			}
		}, dS = null, fS = null, pS = Error("This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue."), mS = !1, hS = {}, gS = {}, _S = {}, vS = {}, yS = !1, bS = {}, xS = {}, SS = {}, CS = {
			dehydrated: null,
			treeContext: null,
			retryLane: 0,
			hydrationErrors: null
		}, wS = !1, TS = null;
		TS = /* @__PURE__ */ new Set();
		var ES = !1, DS = null, OS = null, kS = 0, AS = /* @__PURE__ */ new Map(), jS = {}, MS = 0, NS = 1, PS = 2, FS = !1, IS = !1, LS = !1, RS = !1, zS = typeof WeakSet == "function" ? WeakSet : Set, BS = null, VS = null, HS = null, US = !1, WS = !1, GS = !1, KS = !1, qS = null, JS = !1, YS = null, XS = !1, ZS = 8192, QS = {
			getCacheForType: function(e) {
				var t = Si(_y), n = t.data.get(e);
				return n === void 0 && (n = e(), t.data.set(e, n)), n;
			},
			cacheSignal: function() {
				return Si(_y).controller.signal;
			},
			getOwner: function() {
				return ph;
			}
		};
		if (typeof Symbol == "function" && Symbol.for) {
			var $S = Symbol.for;
			$S("selector.component"), $S("selector.has_pseudo_class"), $S("selector.role"), $S("selector.test_id"), $S("selector.text");
		}
		var eC = [], tC = typeof WeakMap == "function" ? WeakMap : Map, nC = 0, rC = 2, iC = 4, aC = 0, oC = 1, sC = 2, cC = 3, lC = 4, uC = 6, dC = 5, fC = nC, pC = null, Q = null, $ = 0, mC = 0, hC = 1, gC = 2, _C = 3, vC = 4, yC = 5, bC = 6, xC = 7, SC = 8, CC = 9, wC = mC, TC = null, EC = !1, DC = !1, OC = !1, kC = 0, AC = aC, jC = 0, MC = 0, NC = 0, PC = 0, FC = 0, IC = null, LC = null, RC = !1, zC = 0, BC = 0, VC = 300, HC = 1e400, UC = 500, WC = null, GC = null, KC = null, qC = 0, JC = 1, YC = 2, XC = 3, ZC = 0, QC = 1, $C = 2, ew = 3, tw = 4, nw = 5, rw = 0, iw = null, aw = null, ow = 0, sw = 0, cw = -0, lw = null, uw = null, dw = null, fw = null, pw = null, mw = null, hw = qC, gw = null, _w = 50, vw = 0, yw = null, bw = !1, xw = !1, Sw = 50, Cw = 0, ww = null, Tw = !1, Ew = !1, Dw = null, Ow = !1, kw = /* @__PURE__ */ new Set(), Aw = {}, jw = null, Mw = null, Nw = !1, Pw = !1, Fw = !1, Iw = !1, Lw = 0, Rw = {};
		(function() {
			for (var e = 0; e < cv.length; e++) {
				var t = cv[e], n = t.toLowerCase();
				t = t[0].toUpperCase() + t.slice(1), sr(n, "on" + t);
			}
			sr(ev, "onAnimationEnd"), sr(tv, "onAnimationIteration"), sr(nv, "onAnimationStart"), sr("dblclick", "onDoubleClick"), sr("focusin", "onFocus"), sr("focusout", "onBlur"), sr(rv, "onTransitionRun"), sr(iv, "onTransitionStart"), sr(av, "onTransitionCancel"), sr(ov, "onTransitionEnd");
		})(), gt("onMouseEnter", ["mouseout", "mouseover"]), gt("onMouseLeave", ["mouseout", "mouseover"]), gt("onPointerEnter", ["pointerout", "pointerover"]), gt("onPointerLeave", ["pointerout", "pointerover"]), ht("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), ht("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), ht("onBeforeInput", [
			"compositionend",
			"keypress",
			"textInput",
			"paste"
		]), ht("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), ht("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), ht("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
		var zw = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Bw = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(zw)), Vw = "_reactListening" + Math.random().toString(36).slice(2), Hw = !1, Uw = !1, Ww = !1, Gw = !1, Kw = !1, qw = !1, Jw = !1, Yw = {}, Xw = /\r\n?/g, Zw = /\u0000|\uFFFD/g, Qw = "http://www.w3.org/1999/xlink", $w = "http://www.w3.org/XML/1998/namespace", eT = {}, tT = "javascript:throw new Error('React form unexpectedly submitted.')", nT = "suppressHydrationWarning", rT = "&", iT = "/&", aT = "$", oT = "/$", sT = "$?", cT = "$~", lT = "$!", uT = "html", dT = "body", fT = "head", pT = "F!", mT = "F", hT = "loading", gT = "style", _T = 0, vT = 1, yT = 2, bT = null, xT = null, ST = !1, CT = {
			dialog: !0,
			webview: !0
		}, wT = null, TT = void 0, ET = typeof setTimeout == "function" ? setTimeout : void 0, DT = typeof clearTimeout == "function" ? clearTimeout : void 0, OT = -1, kT = typeof Promise == "function" ? Promise : void 0, AT = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ET, jT = typeof queueMicrotask == "function" ? queueMicrotask : kT === void 0 ? ET : function(e) {
			return kT.resolve(null).then(e).catch(tf);
		}, MT = 500;
		Af.prototype.animate = function(e, t) {
			return t = typeof t == "number" ? { duration: t } : B({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
		}, Af.prototype.getAnimations = function() {
			for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
				var a = n[i].effect;
				a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
			}
			return r;
		}, Af.prototype.getComputedStyle = function() {
			return getComputedStyle(this._scope, this._selector);
		}, Mf.prototype.addEventListener = function(e, t, n) {
			var r = null, i = null;
			if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
				this._eventListeners === null && (this._eventListeners = []);
				var a = this._eventListeners;
				if (Lf(a, e, t, n) === -1) {
					var o = this, s = t;
					n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
						o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
					}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Ff(n), a.push({
						type: e,
						listener: t,
						optionsOrUseCapture: n,
						attachedListener: s,
						cleanup: i
					}), C(this._fragmentFiber, Nf, e, s, r);
				}
				this._eventListeners = a;
			}
		}, Mf.prototype.removeEventListener = function(e, t, n) {
			var r = this._eventListeners;
			if (r !== null && (t = Lf(r, e, t, n), t !== -1)) {
				var i = r[t];
				n = i.attachedListener;
				var a = i.cleanup;
				i = Ff(i.optionsOrUseCapture), C(this._fragmentFiber, Pf, e, n, i), r.splice(t, 1), a !== null && a();
			}
		}, Mf.prototype.dispatchEvent = function(e) {
			var t = ie(this._fragmentFiber);
			if (t === null) return !0;
			t = ce(t);
			var n = this._eventListeners;
			if (n !== null && 0 < n.length || !e.bubbles) {
				var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
				if (n) for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.addEventListener(a.type, a.attachedListener, Ff(a.optionsOrUseCapture));
				}
				if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Ff(a.optionsOrUseCapture));
				return t.removeChild(r), e;
			}
			return t.dispatchEvent(e);
		}, Mf.prototype.focus = function(e) {
			w(this._fragmentFiber.child, !0, Rf, e, void 0, void 0);
		}, Mf.prototype.focusLast = function(e) {
			var t = [];
			w(this._fragmentFiber.child, !0, zf, t, void 0, void 0);
			for (var n = t.length - 1; 0 <= n && !Rf(t[n], e); n--);
		}, Mf.prototype.blur = function() {
			var e = ie(this._fragmentFiber);
			e !== null && (e = ce(e), e = Kd(e).activeElement, e !== null && C(this._fragmentFiber, Bf, e));
		}, Mf.prototype.observeUsing = function(e) {
			var t = !1, n = !1;
			C(this._fragmentFiber, function(e) {
				if (e.tag === 6) t = !0;
				else return n = !0;
				return !1;
			}), t && !n && console.error("observeUsing() was called on a FragmentInstance with only text children. Observers do not work on text nodes."), this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), C(this._fragmentFiber, Vf, e);
		}, Mf.prototype.unobserveUsing = function(e) {
			var t = this._observers;
			if (t !== null && t.has(e)) {
				t.delete(e), C(this._fragmentFiber, Hf, e);
				for (var n = t = 0; n < NT.length; n++) {
					var r = NT[n];
					r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : NT[t++] = r;
				}
				NT.length = t;
			} else console.error("You are calling unobserveUsing() with an observer that is not being observed with this fragment instance. First attach the observer with observeUsing()");
		};
		var NT = [], PT = !1;
		Mf.prototype.getClientRects = function() {
			var e = [];
			return C(this._fragmentFiber, Wf, e), e;
		}, Mf.prototype.getRootNode = function(e) {
			var t = ie(this._fragmentFiber);
			return t === null ? this : ce(t).getRootNode(e);
		}, Mf.prototype.compareDocumentPosition = function(e) {
			var t = ie(this._fragmentFiber);
			if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
			var n = [];
			C(this._fragmentFiber, zf, n);
			var r = ce(t);
			if (n.length === 0) {
				if (t = r, ae(this._fragmentFiber)) {
					e: {
						for (n = this._fragmentFiber.return; n !== null;) {
							if (n.tag === 4) {
								n = n.stateNode.containerInfo;
								break e;
							}
							if (n.tag === 3 || n.tag === 5 || n.tag === 27) break;
							n = n.return;
						}
						n = null;
					}
					n != null && (t = n);
				}
				n = this._fragmentFiber;
				var i = r = t.compareDocumentPosition(e);
				return t === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = oe(n)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = ce(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
			}
			t = ce(n[0]), i = ce(n[n.length - 1]);
			var a = ae(this._fragmentFiber) ? t.parentElement : r;
			if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
			r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
			var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
			return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Gf(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}, Mf.prototype.scrollIntoView = function(e) {
			if (typeof e == "object") throw Error("FragmentInstance.scrollIntoView() does not support scrollIntoViewOptions. Use the alignToTop boolean instead.");
			var t = [];
			C(this._fragmentFiber, zf, t);
			var n = !1 !== e;
			if (t.length === 0) {
				var r = oe(this._fragmentFiber);
				if (r = n ? r[1] || r[0] || ie(this._fragmentFiber) : r[0] || r[1], r === null) return;
				if (r.tag === 6) {
					e = ce(r), Kf(e, n);
					return;
				}
				if (r = ce(r), r.nodeType !== 9) {
					if (r.nodeType === 11) {
						n = "host" in r ? r.host : null, n === null ? console.warn("You are attempting to scroll a FragmentInstance that is only mounted inside a detached DocumentFragment. No scroll was performed.") : n.scrollIntoView(e);
						return;
					}
					r.scrollIntoView(e);
				}
			}
			for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
				var i = t[r];
				i.tag === 6 ? (i = ce(i), Kf(i, n)) : ce(i).scrollIntoView(e), r += n ? -1 : 1;
			}
		};
		var FT = null, IT = 0, LT = 1, RT = 2, zT = 3, BT = 4, VT = /* @__PURE__ */ new Map(), HT = /* @__PURE__ */ new Set(), UT = Km.d;
		Km.d = {
			f: function() {
				var e = UT.f(), t = lu();
				return e || t;
			},
			r: function(e) {
				var t = ut(e);
				t !== null && t.tag === 5 && t.type === "form" ? as(t) : UT.r(e);
			},
			D: function(e) {
				UT.D(e), vp("dns-prefetch", e, null);
			},
			C: function(e, t) {
				UT.C(e, t), vp("preconnect", e, t);
			},
			L: function(e, t, n) {
				UT.L(e, t, n);
				var r = WT;
				if (r && e && t) {
					var i = "link[rel=\"preload\"][as=\"" + kt(t) + "\"]";
					t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + kt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + kt(n.imageSizes) + "\"]")) : i += "[href=\"" + kt(e) + "\"]";
					var a = i;
					switch (t) {
						case "style":
							a = xp(e);
							break;
						case "script": a = Tp(e);
					}
					if (!(VT.has(a) || (e = B({
						rel: "preload",
						href: t === "image" && n && n.imageSrcSet ? void 0 : e,
						as: t
					}, n), VT.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Sp(a)) || t === "script" && r.querySelector(Ep(a))))) {
						var o = r.createElement("link");
						Md(o, "link", e), t === "style" && (o[Qh] = !0, o.onload = o.onerror = function() {
							mt(o);
						}), pt(o), r.head.appendChild(o);
					}
				}
			},
			m: function(e, t) {
				UT.m(e, t);
				var n = WT;
				if (n && e) {
					var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + kt(r) + "\"][href=\"" + kt(e) + "\"]", a = i;
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": a = Tp(e);
					}
					if (!VT.has(a) && (e = B({
						rel: "modulepreload",
						href: e
					}, t), VT.set(a, e), n.querySelector(i) === null)) {
						switch (r) {
							case "audioworklet":
							case "paintworklet":
							case "serviceworker":
							case "sharedworker":
							case "worker":
							case "script": if (n.querySelector(Ep(a))) return;
						}
						r = n.createElement("link"), Md(r, "link", e), pt(r), n.head.appendChild(r);
					}
				}
			},
			X: function(e, t) {
				UT.X(e, t);
				var n = WT;
				if (n && e) {
					var r = ft(n).hoistableScripts, i = Tp(e), a = r.get(i);
					a || (a = n.querySelector(Ep(i)), a || (e = B({
						src: e,
						async: !0
					}, t), (t = VT.get(i)) && Ap(e, t), a = n.createElement("script"), pt(a), Md(a, "link", e), n.head.appendChild(a)), a = {
						type: "script",
						instance: a,
						count: 1,
						state: null
					}, r.set(i, a));
				}
			},
			S: function(e, t, n) {
				UT.S(e, t, n);
				var r = WT;
				if (r && e) {
					var i = ft(r).hoistableStyles, a = xp(e);
					t ||= "default";
					var o = i.get(a);
					if (!o) {
						var s = {
							loading: IT,
							preload: null
						};
						if (o = r.querySelector(Sp(a))) s.loading = LT | BT;
						else {
							e = B({
								rel: "stylesheet",
								href: e,
								"data-precedence": t
							}, n), (n = VT.get(a)) && kp(e, n);
							var c = o = r.createElement("link");
							pt(c), Md(c, "link", e), c._p = new Promise(function(e, t) {
								c.onload = e, c.onerror = t;
							}), c.addEventListener("load", function() {
								s.loading |= LT;
							}), c.addEventListener("error", function() {
								s.loading |= RT;
							}), s.loading |= BT, Op(o, t, r);
						}
						o = {
							type: "stylesheet",
							instance: o,
							count: 1,
							state: s
						}, i.set(a, o);
					}
				}
			},
			M: function(e, t) {
				UT.M(e, t);
				var n = WT;
				if (n && e) {
					var r = ft(n).hoistableScripts, i = Tp(e), a = r.get(i);
					a || (a = n.querySelector(Ep(i)), a || (e = B({
						src: e,
						async: !0,
						type: "module"
					}, t), (t = VT.get(i)) && Ap(e, t), a = n.createElement("script"), pt(a), Md(a, "link", e), n.head.appendChild(a)), a = {
						type: "script",
						instance: a,
						count: 1,
						state: null
					}, r.set(i, a));
				}
			}
		};
		var WT = typeof document > "u" ? null : document, GT = null, KT = 6e4, qT = 800, JT = 500, YT = 0, XT = null, ZT = null, QT = qm, $T = {
			$$typeof: Mm,
			Provider: null,
			Consumer: null,
			_currentValue: QT,
			_currentValue2: QT,
			_threadCount: 0
		}, eE = "%c%s%c", tE = "background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px", nE = "", rE = " ", iE = Function.prototype.bind, aE = !1, oE = null, sE = null, cE = null, lE = null, uE = null, dE = null, fE = null, pE = null, mE = null, hE = null;
		oE = function(e, r, i, a) {
			r = t(e, r), r !== null && (i = n(r.memoizedState, i, 0, a), r.memoizedState = i, r.baseState = i, e.memoizedProps = B({}, e.memoizedProps), i = Mr(e, 2), i !== null && iu(i, e, 2));
		}, sE = function(e, n, r) {
			n = t(e, n), n !== null && (r = a(n.memoizedState, r, 0), n.memoizedState = r, n.baseState = r, e.memoizedProps = B({}, e.memoizedProps), r = Mr(e, 2), r !== null && iu(r, e, 2));
		}, cE = function(e, n, i, a) {
			n = t(e, n), n !== null && (i = r(n.memoizedState, i, a), n.memoizedState = i, n.baseState = i, e.memoizedProps = B({}, e.memoizedProps), i = Mr(e, 2), i !== null && iu(i, e, 2));
		}, lE = function(e, t, r) {
			e.pendingProps = n(e.memoizedProps, t, 0, r), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = Mr(e, 2), t !== null && iu(t, e, 2);
		}, uE = function(e, t) {
			e.pendingProps = a(e.memoizedProps, t, 0), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = Mr(e, 2), t !== null && iu(t, e, 2);
		}, dE = function(e, t, n) {
			e.pendingProps = r(e.memoizedProps, t, n), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = Mr(e, 2), t !== null && iu(t, e, 2);
		}, fE = function(e) {
			var t = Mr(e, 2);
			t !== null && iu(t, e, 2);
		}, pE = function(e) {
			var t = Ye(), n = Mr(e, t);
			n !== null && iu(n, e, t);
		}, mE = function(e) {
			s = e;
		}, hE = function(e) {
			o = e;
		};
		var gE = !0, _E = null, vE = !1, yE = null, bE = null, xE = null, SE = /* @__PURE__ */ new Map(), CE = /* @__PURE__ */ new Map(), wE = [], TE = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" "), EE = null;
		if (vm.prototype.render = _m.prototype.render = function(e) {
			var t = this._internalRoot;
			if (t === null) throw Error("Cannot update an unmounted root.");
			var n = arguments;
			typeof n[1] == "function" ? console.error("does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().") : b(n[1]) ? console.error("You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root.") : n[1] !== void 0 && console.error("You passed a second argument to root.render(...) but it only accepts one argument."), n = e;
			var r = t.current;
			Jp(r, tu(r), n, t, null, null);
		}, vm.prototype.unmount = _m.prototype.unmount = function() {
			var e = arguments;
			if (typeof e[0] == "function" && console.error("does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect()."), e = this._internalRoot, e !== null) {
				this._internalRoot = null;
				var t = e.containerInfo;
				(fC & (rC | iC)) !== nC && console.error("Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."), Jp(e.current, 2, null, e, null, null), lu(), t[Kh] = null;
			}
		}, vm.prototype.unstable_scheduleHydration = function(e) {
			if (e) {
				var t = ot();
				e = {
					blockedOn: null,
					target: e,
					priority: t
				};
				for (var n = 0; n < wE.length && t !== 0 && t < wE[n].priority; n++);
				wE.splice(n, 0, e), n === 0 && lm(e);
			}
		}, (function() {
			var e = xm.version;
			if (e !== "19.3.1") throw Error("Incompatible React versions: The \"react\" and \"react-dom\" packages must have the exact same version. Instead got:\n  - react:      " + (e + "\n  - react-dom:  19.3.1\nLearn more: https://react.dev/warnings/version-mismatch"));
		})(), typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://react.dev/link/react-polyfills"), Km.findDOMNode = function(e) {
			var t = e._reactInternals;
			if (t === void 0) throw typeof e.render == "function" ? Error("Unable to find node on an unmounted component.") : (e = Object.keys(e).join(","), Error("Argument appears to not be a ReactComponent. Keys: " + e));
			return e = x(t), e = e === null ? null : S(e), e = e === null ? null : e.stateNode, e;
		}, !(function() {
			var e = {
				bundleType: 1,
				version: "19.3.1",
				rendererPackageName: "react-dom",
				currentDispatcherRef: V,
				reconcilerVersion: "19.3.1"
			};
			return e.overrideHookState = oE, e.overrideHookStateDeletePath = sE, e.overrideHookStateRenamePath = cE, e.overrideProps = lE, e.overridePropsDeletePath = uE, e.overridePropsRenamePath = dE, e.scheduleUpdate = fE, e.scheduleRetry = pE, e.setErrorHandler = mE, e.setSuspenseHandler = hE, e.scheduleRefresh = v, e.scheduleRoot = g, e.setRefreshHandler = y, e.getCurrentFiber = $p, Ve(e);
		})() && e_ && window.top === window.self && (-1 < navigator.userAgent.indexOf("Chrome") && navigator.userAgent.indexOf("Edge") === -1 || -1 < navigator.userAgent.indexOf("Firefox"))) {
			var DE = window.location.protocol;
			/^(https?|file):$/.test(DE) && console.info("%cDownload the React DevTools for a better development experience: https://react.dev/link/react-devtools" + (DE === "file:" ? "\nYou might need to use a local HTTP server (instead of file://): https://react.dev/link/react-devtools-faq" : ""), "font-weight:bold");
		}
		e.createRoot = function(e, t) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			ym(e);
			var n = !1, r = "", i = Ts, a = Es, o = Ds;
			return t != null && (t.hydrate ? console.warn("hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.") : typeof t == "object" && t && t.$$typeof === Em && console.error("You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:\n\n  let root = createRoot(domContainer);\n  root.render(<App />);"), !0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = Kp(e, 1, !1, null, null, n, r, null, i, a, o, gm), e[Kh] = t.current, hd(e), new _m(t);
		}, e.hydrateRoot = function(e, t, n) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			ym(e), t === void 0 && console.error("Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)");
			var r = !1, i = "", a = Ts, o = Es, s = Ds, c = null;
			return n != null && (!0 === n.unstable_strictMode && (r = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (a = n.onUncaughtError), n.onCaughtError !== void 0 && (o = n.onCaughtError), n.onRecoverableError !== void 0 && (s = n.onRecoverableError), n.formState !== void 0 && (c = n.formState)), t = Kp(e, 1, !0, t, n ?? null, r, i, c, a, o, s, gm), t.context = qp(null), n = t.current, r = tu(n), r = nt(r), i = Sa(r), i.callback = null, Ca(n, i, r), Ai(r, "hydrateRoot()", null), n = r, t.current.lanes = n, Ze(t, n), nd(t), e[Kh] = t.current, hd(e), new vm(t);
		}, e.version = "19.3.1", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), b = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") {
			if (process.env.NODE_ENV !== "production") throw Error("^_^");
			try {
				__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
			} catch (e) {
				console.error(e);
			}
		}
	}
	process.env.NODE_ENV === "production" ? (n(), t.exports = v()) : t.exports = y();
})), ee = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), te = /* @__PURE__ */ o(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === ae ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case v: return "Fragment";
				case b: return "Profiler";
				case y: return "StrictMode";
				case re: return "Suspense";
				case x: return "SuspenseList";
				case w: return "Activity";
				case ie: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case _: return "Portal";
				case te: return e.displayName || "Context";
				case ee: return (e._context.displayName || "Context") + ".Consumer";
				case ne:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case S: return n = e.displayName || null, n === null ? t(e.type) || "Memo" : n;
				case C:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function n(e) {
			return "" + e;
		}
		function r(e) {
			try {
				n(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var r = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return r.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), n(e);
			}
		}
		function i(e) {
			if (e === v) return "<>";
			if (typeof e == "object" && e && e.$$typeof === C) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			var e = oe.A;
			return e === null ? null : e.getOwner();
		}
		function o() {
			return Error("react-stack-top-frame");
		}
		function s(e) {
			if (se.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function c(e, t) {
			function n() {
				ue || (ue = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function l() {
			var e = t(this.type);
			return de[e] || (de[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function u(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: g,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: l
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function f(e, n, i, o, l, d) {
			var f = n.children;
			if (f !== void 0) {
				if (o) {
					if (ce(f)) {
						for (o = 0; o < f.length; o++) p(f[o]);
						Object.freeze && Object.freeze(f);
					} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
				} else p(f);
			}
			if (se.call(n, "key")) {
				f = t(e);
				var m = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				o = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", me[f + o] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", o, f, m, f), me[f + o] = !0);
			}
			if (f = null, i !== void 0 && (r(i), f = "" + i), s(n) && (r(n.key), f = "" + n.key), "key" in n) for (var h in i = {}, n) h !== "key" && (i[h] = n[h]);
			else i = n;
			return f && c(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), u(e, f, i, a(), l, d);
		}
		function p(e) {
			m(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === C && (e._payload.status === "fulfilled" ? m(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function m(e) {
			return typeof e == "object" && !!e && e.$$typeof === g;
		}
		var h = d(), g = Symbol.for("react.transitional.element"), _ = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), y = Symbol.for("react.strict_mode"), b = Symbol.for("react.profiler"), ee = Symbol.for("react.consumer"), te = Symbol.for("react.context"), ne = Symbol.for("react.forward_ref"), re = Symbol.for("react.suspense"), x = Symbol.for("react.suspense_list"), S = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), w = Symbol.for("react.activity"), ie = Symbol.for("react.view_transition"), ae = Symbol.for("react.client.reference"), oe = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, se = Object.prototype.hasOwnProperty, ce = Array.isArray, le = console.createTask ? console.createTask : function() {
			return null;
		};
		h = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var ue, de = {}, fe = h.react_stack_bottom_frame.bind(h, o)(), pe = le(i(o)), me = {};
		e.Fragment = v, e.jsx = function(e, t, n) {
			var r = 1e4 > oe.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = fe;
			return f(e, t, n, !1, o, r ? le(i(e)) : pe);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > oe.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = fe;
			return f(e, t, n, !0, o, r ? le(i(e)) : pe);
		};
	})();
})), ne = /* @__PURE__ */ o(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? ee() : te();
})), re = b(), x = /* @__PURE__ */ c(d(), 1), S = ne(), C = "ruziboy-learning-space-profile", w = {
	name: "Ruziboy",
	major: "Computer Engineering",
	year: "1",
	bio: "I’m Ruziboy, a web programming student learning to create useful, interactive experiences with HTML, CSS, and JavaScript.",
	skills: []
}, ie = [
	"Computer Engineering",
	"Software Engineering",
	"AI",
	"Data Science",
	"Business"
];
function ae() {
	try {
		let e = JSON.parse(localStorage.getItem(C));
		if (e && typeof e == "object") return {
			...w,
			...e,
			skills: Array.isArray(e.skills) ? e.skills.filter((e) => typeof e == "string") : []
		};
	} catch {}
	return w;
}
function oe(e) {
	return e.trim().charAt(0).toUpperCase() || "R";
}
function se() {
	let [e, t] = (0, x.useState)(ae), [n, r] = (0, x.useState)(e), [i, a] = (0, x.useState)(!1), [o, s] = (0, x.useState)(""), [c, l] = (0, x.useState)(""), [u, d] = (0, x.useState)(""), [f, p] = (0, x.useState)(""), [m, h] = (0, x.useState)(""), [g, _] = (0, x.useState)(!1), [v, y] = (0, x.useState)(""), b = (0, x.useRef)(null), ee = {
		name: n.name.trim() ? "" : "Enter your name.",
		major: n.major ? "" : "Choose your major.",
		year: n.year ? "" : "Choose your year of study.",
		bio: n.bio.trim() ? n.bio.length >= 200 ? "Bio must be under 200 characters." : "" : "Write a short bio."
	}, te = (e) => g && ee[e];
	function ne(e) {
		let { name: t, value: n } = e.target;
		r((e) => ({
			...e,
			[t]: n
		})), y("");
	}
	function re() {
		r({
			...e,
			skills: [...e.skills]
		}), l(o), a(!0), _(!1), d(""), h(""), y("");
	}
	function w() {
		r({
			...e,
			skills: [...e.skills]
		}), a(!1), _(!1), d(""), h(""), p(""), c && c !== o && URL.revokeObjectURL(c), l(o), b.current && (b.current.value = "");
	}
	function se(e) {
		let t = e.target.files?.[0];
		e.target.value = "", t && (t.type.startsWith("image/") ? t.size > 5242880 ? d("Photo must be 5 MB or smaller.") : (c && c !== o && URL.revokeObjectURL(c), l(URL.createObjectURL(t)), d("")) : d("Choose an image file."));
	}
	function ce(e) {
		if (e.key === "Enter" && e.preventDefault(), e.type !== "click" && e.key !== "Enter") return;
		let t = f.trim();
		t && (n.skills.some((e) => e.toLowerCase() === t.toLowerCase()) ? h("That skill is already on your list.") : (r((e) => ({
			...e,
			skills: [...e.skills, t]
		})), p(""), h("")));
	}
	function le(e) {
		r((t) => ({
			...t,
			skills: t.skills.filter((t) => t !== e)
		})), h("");
	}
	function ue(e) {
		if (e.preventDefault(), _(!0), Object.values(ee).some(Boolean) || u) return;
		let r = {
			...n,
			skills: [...n.skills]
		};
		t(r), o && o !== c && URL.revokeObjectURL(o), s(c), a(!1), _(!1);
		try {
			localStorage.setItem(C, JSON.stringify(r)), y("Changes are saved only in this browser. Your photo preview resets after reload.");
		} catch {
			y("Profile updated for this visit, but browser storage is unavailable.");
		}
	}
	return /* @__PURE__ */ (0, S.jsxs)("section", {
		className: `about profile-about${i ? " is-editing" : ""}`,
		"aria-labelledby": "about-heading",
		children: [/* @__PURE__ */ (0, S.jsxs)("div", {
			className: "about-summary",
			children: [/* @__PURE__ */ (0, S.jsx)("div", {
				className: "about-avatar profile-avatar",
				"aria-hidden": "true",
				children: (i ? c : o) ? /* @__PURE__ */ (0, S.jsx)("img", {
					src: i ? c : o,
					alt: ""
				}) : oe(e.name)
			}), /* @__PURE__ */ (0, S.jsxs)("div", {
				className: "about-copy",
				children: [
					/* @__PURE__ */ (0, S.jsxs)("div", {
						className: "about-title-row",
						children: [/* @__PURE__ */ (0, S.jsxs)("div", { children: [/* @__PURE__ */ (0, S.jsx)("h2", {
							id: "about-heading",
							children: "A little about me"
						}), /* @__PURE__ */ (0, S.jsx)("p", {
							className: "profile-name",
							children: e.name
						})] }), !i && /* @__PURE__ */ (0, S.jsx)("button", {
							className: "profile-edit-button",
							type: "button",
							onClick: re,
							children: "Edit My Profile"
						})]
					}),
					/* @__PURE__ */ (0, S.jsx)("p", { children: e.bio }),
					(e.major || e.year) && /* @__PURE__ */ (0, S.jsxs)("p", {
						className: "profile-study",
						children: [e.major, e.year ? ` · Year ${e.year}` : ""]
					}),
					e.skills.length > 0 && /* @__PURE__ */ (0, S.jsx)("ul", {
						className: "profile-tags",
						"aria-label": "Profile skills",
						children: e.skills.map((e) => /* @__PURE__ */ (0, S.jsx)("li", { children: e }, e))
					}),
					v && /* @__PURE__ */ (0, S.jsx)("p", {
						className: "profile-save-message",
						role: "status",
						children: v
					})
				]
			})]
		}), i && /* @__PURE__ */ (0, S.jsxs)("form", {
			className: "profile-form",
			noValidate: !0,
			onSubmit: ue,
			children: [
				/* @__PURE__ */ (0, S.jsxs)("div", {
					className: "profile-form-grid",
					children: [/* @__PURE__ */ (0, S.jsxs)("div", {
						className: "profile-field",
						children: [
							/* @__PURE__ */ (0, S.jsxs)("label", {
								htmlFor: "profile-name",
								children: ["Name ", /* @__PURE__ */ (0, S.jsx)("span", {
									"aria-hidden": "true",
									children: "*"
								})]
							}),
							/* @__PURE__ */ (0, S.jsx)("input", {
								id: "profile-name",
								name: "name",
								value: n.name,
								onChange: ne,
								"aria-invalid": !!te("name"),
								"aria-describedby": te("name") ? "profile-name-error" : void 0
							}),
							te("name") && /* @__PURE__ */ (0, S.jsx)("span", {
								className: "profile-error",
								id: "profile-name-error",
								role: "alert",
								children: ee.name
							})
						]
					}), /* @__PURE__ */ (0, S.jsxs)("div", {
						className: "profile-field",
						children: [
							/* @__PURE__ */ (0, S.jsxs)("label", {
								htmlFor: "profile-major",
								children: ["Major ", /* @__PURE__ */ (0, S.jsx)("span", {
									"aria-hidden": "true",
									children: "*"
								})]
							}),
							/* @__PURE__ */ (0, S.jsxs)("select", {
								id: "profile-major",
								name: "major",
								value: n.major,
								onChange: ne,
								"aria-invalid": !!te("major"),
								"aria-describedby": te("major") ? "profile-major-error" : void 0,
								children: [/* @__PURE__ */ (0, S.jsx)("option", {
									value: "",
									children: "Choose a major"
								}), ie.map((e) => /* @__PURE__ */ (0, S.jsx)("option", {
									value: e,
									children: e
								}, e))]
							}),
							te("major") && /* @__PURE__ */ (0, S.jsx)("span", {
								className: "profile-error",
								id: "profile-major-error",
								role: "alert",
								children: ee.major
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, S.jsxs)("fieldset", {
					className: "profile-year-field",
					children: [
						/* @__PURE__ */ (0, S.jsxs)("legend", { children: ["Year of study ", /* @__PURE__ */ (0, S.jsx)("span", {
							"aria-hidden": "true",
							children: "*"
						})] }),
						/* @__PURE__ */ (0, S.jsx)("div", {
							className: "profile-year-options",
							children: [
								"1",
								"2",
								"3",
								"4"
							].map((e) => /* @__PURE__ */ (0, S.jsxs)("label", { children: [
								/* @__PURE__ */ (0, S.jsx)("input", {
									type: "radio",
									name: "year",
									value: e,
									checked: n.year === e,
									onChange: ne
								}),
								"Year ",
								e
							] }, e))
						}),
						te("year") && /* @__PURE__ */ (0, S.jsx)("span", {
							className: "profile-error",
							role: "alert",
							children: ee.year
						})
					]
				}),
				/* @__PURE__ */ (0, S.jsxs)("div", {
					className: "profile-field",
					children: [
						/* @__PURE__ */ (0, S.jsxs)("label", {
							htmlFor: "profile-bio",
							children: ["Bio ", /* @__PURE__ */ (0, S.jsx)("span", {
								"aria-hidden": "true",
								children: "*"
							})]
						}),
						/* @__PURE__ */ (0, S.jsx)("textarea", {
							id: "profile-bio",
							name: "bio",
							rows: "3",
							maxLength: "199",
							value: n.bio,
							onChange: ne,
							"aria-invalid": !!te("bio"),
							"aria-describedby": "profile-bio-count profile-bio-error"
						}),
						/* @__PURE__ */ (0, S.jsxs)("div", {
							className: "profile-bio-meta",
							children: [/* @__PURE__ */ (0, S.jsxs)("span", {
								id: "profile-bio-count",
								"aria-live": "polite",
								children: [n.bio.length, " / 199 characters"]
							}), te("bio") && /* @__PURE__ */ (0, S.jsx)("span", {
								className: "profile-error",
								id: "profile-bio-error",
								role: "alert",
								children: ee.bio
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, S.jsxs)("div", {
					className: "profile-field",
					children: [
						/* @__PURE__ */ (0, S.jsxs)("label", {
							htmlFor: "profile-photo",
							children: ["Photo ", /* @__PURE__ */ (0, S.jsx)("span", {
								className: "profile-optional",
								children: "Optional · image up to 5 MB"
							})]
						}),
						/* @__PURE__ */ (0, S.jsx)("input", {
							ref: b,
							id: "profile-photo",
							type: "file",
							accept: "image/*",
							onChange: se,
							"aria-describedby": "profile-photo-note profile-photo-error"
						}),
						c && /* @__PURE__ */ (0, S.jsx)("img", {
							className: "profile-photo-preview",
							src: c,
							alt: "Selected profile photo preview"
						}),
						/* @__PURE__ */ (0, S.jsx)("span", {
							className: "profile-field-note",
							id: "profile-photo-note",
							children: "Photo preview only; it resets after reload."
						}),
						u && /* @__PURE__ */ (0, S.jsx)("span", {
							className: "profile-error",
							id: "profile-photo-error",
							role: "alert",
							children: u
						})
					]
				}),
				/* @__PURE__ */ (0, S.jsxs)("div", {
					className: "profile-field",
					children: [
						/* @__PURE__ */ (0, S.jsx)("label", {
							htmlFor: "profile-skill",
							children: "Skill tags"
						}),
						/* @__PURE__ */ (0, S.jsxs)("div", {
							className: "skill-entry",
							children: [/* @__PURE__ */ (0, S.jsx)("input", {
								id: "profile-skill",
								value: f,
								onChange: (e) => {
									p(e.target.value), h("");
								},
								onKeyDown: ce,
								placeholder: "Type a skill and press Enter"
							}), /* @__PURE__ */ (0, S.jsx)("button", {
								className: "profile-edit-button",
								type: "button",
								onClick: ce,
								children: "Add skill"
							})]
						}),
						m && /* @__PURE__ */ (0, S.jsx)("span", {
							className: "profile-error",
							role: "alert",
							children: m
						}),
						n.skills.length > 0 && /* @__PURE__ */ (0, S.jsx)("ul", {
							className: "profile-tags editable-tags",
							"aria-label": "Editable skill tags",
							children: n.skills.map((e) => /* @__PURE__ */ (0, S.jsxs)("li", { children: [e, /* @__PURE__ */ (0, S.jsx)("button", {
								type: "button",
								"aria-label": `Remove ${e}`,
								onClick: () => le(e),
								children: "×"
							})] }, e))
						})
					]
				}),
				/* @__PURE__ */ (0, S.jsxs)("div", {
					className: "profile-form-actions",
					children: [/* @__PURE__ */ (0, S.jsx)("button", {
						className: "profile-save-button",
						type: "submit",
						children: "Save"
					}), /* @__PURE__ */ (0, S.jsx)("button", {
						className: "profile-cancel-button",
						type: "button",
						onClick: w,
						children: "Cancel"
					})]
				}),
				/* @__PURE__ */ (0, S.jsx)("p", {
					className: "profile-field-note",
					children: "Profile text and skill tags are saved only in this browser. The photo preview is temporary and resets after reload."
				})
			]
		})]
	});
}
function ce() {
	let [e, t] = (0, x.useState)({
		name: "",
		email: "",
		message: ""
	}), [n, r] = (0, x.useState)({}), [i, a] = (0, x.useState)(!1), [o, s] = (0, x.useState)(!1), c = {
		name: e.name.trim() ? "" : "Enter your name.",
		email: e.email.trim() ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email) ? "" : "Enter a valid email address." : "Enter your email address.",
		message: e.message.trim() ? "" : "Write a message."
	}, l = (e) => (n[e] || i) && c[e];
	function u(e) {
		let { name: n, value: r } = e.target;
		t((e) => ({
			...e,
			[n]: r
		})), s(!1);
	}
	function d(e) {
		e.preventDefault(), a(!0), Object.values(c).some(Boolean) || (t({
			name: "",
			email: "",
			message: ""
		}), r({}), a(!1), s(!0));
	}
	return /* @__PURE__ */ (0, S.jsxs)("section", {
		className: "contact-section",
		"aria-labelledby": "contact-heading",
		children: [/* @__PURE__ */ (0, S.jsxs)("div", {
			className: "contact-heading",
			children: [
				/* @__PURE__ */ (0, S.jsx)("p", {
					className: "contact-kicker",
					children: "SAY HELLO"
				}),
				/* @__PURE__ */ (0, S.jsx)("h2", {
					id: "contact-heading",
					children: "Contact Me"
				}),
				/* @__PURE__ */ (0, S.jsx)("p", { children: "This is a local form practice. Your message is not sent or stored." })
			]
		}), /* @__PURE__ */ (0, S.jsxs)("form", {
			className: "contact-form",
			noValidate: !0,
			onSubmit: d,
			children: [
				/* @__PURE__ */ (0, S.jsxs)("div", {
					className: "contact-field",
					children: [
						/* @__PURE__ */ (0, S.jsxs)("label", {
							htmlFor: "contact-name",
							children: ["Name ", /* @__PURE__ */ (0, S.jsx)("span", {
								"aria-hidden": "true",
								children: "*"
							})]
						}),
						/* @__PURE__ */ (0, S.jsx)("input", {
							id: "contact-name",
							name: "name",
							value: e.name,
							onChange: u,
							onBlur: () => r((e) => ({
								...e,
								name: !0
							})),
							"aria-invalid": !!l("name")
						}),
						l("name") && /* @__PURE__ */ (0, S.jsx)("span", {
							className: "contact-error",
							role: "alert",
							children: c.name
						})
					]
				}),
				/* @__PURE__ */ (0, S.jsxs)("div", {
					className: "contact-field",
					children: [
						/* @__PURE__ */ (0, S.jsxs)("label", {
							htmlFor: "contact-email",
							children: ["Email ", /* @__PURE__ */ (0, S.jsx)("span", {
								"aria-hidden": "true",
								children: "*"
							})]
						}),
						/* @__PURE__ */ (0, S.jsx)("input", {
							id: "contact-email",
							name: "email",
							type: "email",
							value: e.email,
							onChange: u,
							onBlur: () => r((e) => ({
								...e,
								email: !0
							})),
							"aria-invalid": !!l("email")
						}),
						l("email") && /* @__PURE__ */ (0, S.jsx)("span", {
							className: "contact-error",
							role: "alert",
							children: c.email
						})
					]
				}),
				/* @__PURE__ */ (0, S.jsxs)("div", {
					className: "contact-field contact-message-field",
					children: [
						/* @__PURE__ */ (0, S.jsxs)("label", {
							htmlFor: "contact-message",
							children: ["Message ", /* @__PURE__ */ (0, S.jsx)("span", {
								"aria-hidden": "true",
								children: "*"
							})]
						}),
						/* @__PURE__ */ (0, S.jsx)("textarea", {
							id: "contact-message",
							name: "message",
							rows: "4",
							value: e.message,
							onChange: u,
							onBlur: () => r((e) => ({
								...e,
								message: !0
							})),
							"aria-invalid": !!l("message")
						}),
						l("message") && /* @__PURE__ */ (0, S.jsx)("span", {
							className: "contact-error",
							role: "alert",
							children: c.message
						})
					]
				}),
				/* @__PURE__ */ (0, S.jsxs)("div", {
					className: "contact-submit-row",
					children: [/* @__PURE__ */ (0, S.jsx)("button", {
						className: "contact-submit",
						type: "submit",
						children: "Complete practice message"
					}), o && /* @__PURE__ */ (0, S.jsx)("p", {
						className: "contact-success",
						role: "status",
						children: "Practice message completed. Nothing was sent."
					})]
				})
			]
		})]
	});
}
// src/main.jsx
var le = document.getElementById("profile-root"), ue = document.getElementById("contact-root");
le && (0, re.createRoot)(le).render(/* @__PURE__ */ (0, S.jsx)(se, {})), ue && (0, re.createRoot)(ue).render(/* @__PURE__ */ (0, S.jsx)(ce, {}));
