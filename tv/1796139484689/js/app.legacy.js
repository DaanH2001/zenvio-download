window.__ZENVIO_BOOT = 'laden';
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // tizen/legacy/node_modules/core-js/internals/global-this.js
  var require_global_this = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/global-this.js"(exports, module) {
      "use strict";
      var check = function(it) {
        return it && it.Math === Math && it;
      };
      module.exports = // eslint-disable-next-line es/no-global-this -- safe
      check(typeof globalThis == "object" && globalThis) || check(typeof window == "object" && window) || // eslint-disable-next-line no-restricted-globals -- safe
      check(typeof self == "object" && self) || check(typeof global == "object" && global) || check(typeof exports == "object" && exports) || // eslint-disable-next-line no-new-func -- fallback
      /* @__PURE__ */ (function() {
        return this;
      })() || Function("return this")();
    }
  });

  // tizen/legacy/node_modules/core-js/internals/fails.js
  var require_fails = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/fails.js"(exports, module) {
      "use strict";
      module.exports = function(exec) {
        try {
          return !!exec();
        } catch (error) {
          return true;
        }
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/descriptors.js
  var require_descriptors = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/descriptors.js"(exports, module) {
      "use strict";
      var fails = require_fails();
      module.exports = !fails(function() {
        return Object.defineProperty({}, 1, { get: function() {
          return 7;
        } })[1] !== 7;
      });
    }
  });

  // tizen/legacy/node_modules/core-js/internals/function-bind-native.js
  var require_function_bind_native = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/function-bind-native.js"(exports, module) {
      "use strict";
      var fails = require_fails();
      module.exports = !fails(function() {
        var test = function() {
        }.bind();
        return typeof test != "function" || test.hasOwnProperty("prototype");
      });
    }
  });

  // tizen/legacy/node_modules/core-js/internals/function-call.js
  var require_function_call = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/function-call.js"(exports, module) {
      "use strict";
      var NATIVE_BIND = require_function_bind_native();
      var call = Function.prototype.call;
      module.exports = NATIVE_BIND ? call.bind(call) : function() {
        return call.apply(call, arguments);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-property-is-enumerable.js
  var require_object_property_is_enumerable = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-property-is-enumerable.js"(exports) {
      "use strict";
      var $propertyIsEnumerable = {}.propertyIsEnumerable;
      var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      var NASHORN_BUG = getOwnPropertyDescriptor && !$propertyIsEnumerable.call({ 1: 2 }, 1);
      exports.f = NASHORN_BUG ? function propertyIsEnumerable(V) {
        var descriptor = getOwnPropertyDescriptor(this, V);
        return !!descriptor && descriptor.enumerable;
      } : $propertyIsEnumerable;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/create-property-descriptor.js
  var require_create_property_descriptor = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/create-property-descriptor.js"(exports, module) {
      "use strict";
      module.exports = function(bitmap, value) {
        return {
          enumerable: !(bitmap & 1),
          configurable: !(bitmap & 2),
          writable: !(bitmap & 4),
          value
        };
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/function-uncurry-this.js
  var require_function_uncurry_this = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/function-uncurry-this.js"(exports, module) {
      "use strict";
      var NATIVE_BIND = require_function_bind_native();
      var FunctionPrototype = Function.prototype;
      var call = FunctionPrototype.call;
      var uncurryThisWithBind = NATIVE_BIND && FunctionPrototype.bind.bind(call, call);
      module.exports = NATIVE_BIND ? uncurryThisWithBind : function(fn) {
        return function() {
          return call.apply(fn, arguments);
        };
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/classof-raw.js
  var require_classof_raw = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/classof-raw.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var toString = uncurryThis({}.toString);
      var stringSlice = uncurryThis("".slice);
      module.exports = function(it) {
        return stringSlice(toString(it), 8, -1);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/indexed-object.js
  var require_indexed_object = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/indexed-object.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var fails = require_fails();
      var classof = require_classof_raw();
      var $Object = Object;
      var split = uncurryThis("".split);
      module.exports = fails(function() {
        return !$Object("z").propertyIsEnumerable(0);
      }) ? function(it) {
        return classof(it) === "String" ? split(it, "") : $Object(it);
      } : $Object;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/is-null-or-undefined.js
  var require_is_null_or_undefined = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/is-null-or-undefined.js"(exports, module) {
      "use strict";
      module.exports = function(it) {
        return it === null || it === void 0;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/require-object-coercible.js
  var require_require_object_coercible = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/require-object-coercible.js"(exports, module) {
      "use strict";
      var isNullOrUndefined = require_is_null_or_undefined();
      var $TypeError = TypeError;
      module.exports = function(it) {
        if (isNullOrUndefined(it)) throw new $TypeError("Can't call method on " + it);
        return it;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/to-indexed-object.js
  var require_to_indexed_object = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/to-indexed-object.js"(exports, module) {
      "use strict";
      var IndexedObject = require_indexed_object();
      var requireObjectCoercible = require_require_object_coercible();
      module.exports = function(it) {
        return IndexedObject(requireObjectCoercible(it));
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/is-callable.js
  var require_is_callable = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/is-callable.js"(exports, module) {
      "use strict";
      var documentAll = typeof document == "object" && document.all;
      module.exports = typeof documentAll == "undefined" && documentAll !== void 0 ? function(argument) {
        return typeof argument == "function" || argument === documentAll;
      } : function(argument) {
        return typeof argument == "function";
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/is-object.js
  var require_is_object = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/is-object.js"(exports, module) {
      "use strict";
      var isCallable = require_is_callable();
      module.exports = function(it) {
        return typeof it == "object" ? it !== null : isCallable(it);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/get-built-in.js
  var require_get_built_in = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/get-built-in.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var isCallable = require_is_callable();
      var aFunction = function(argument) {
        return isCallable(argument) ? argument : void 0;
      };
      module.exports = function(namespace, method) {
        return arguments.length < 2 ? aFunction(globalThis2[namespace]) : globalThis2[namespace] && globalThis2[namespace][method];
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-is-prototype-of.js
  var require_object_is_prototype_of = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-is-prototype-of.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      module.exports = uncurryThis({}.isPrototypeOf);
    }
  });

  // tizen/legacy/node_modules/core-js/internals/environment-user-agent.js
  var require_environment_user_agent = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/environment-user-agent.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var navigator2 = globalThis2.navigator;
      var userAgent = navigator2 && navigator2.userAgent;
      module.exports = userAgent ? String(userAgent) : "";
    }
  });

  // tizen/legacy/node_modules/core-js/internals/environment-v8-version.js
  var require_environment_v8_version = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/environment-v8-version.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var userAgent = require_environment_user_agent();
      var process = globalThis2.process;
      var Deno2 = globalThis2.Deno;
      var versions = process && process.versions || Deno2 && Deno2.version;
      var v8 = versions && versions.v8;
      var match;
      var version;
      if (v8) {
        match = v8.split(".");
        version = match[0] > 0 && match[0] < 4 ? 1 : +(match[0] + match[1]);
      }
      if (!version && userAgent) {
        match = userAgent.match(/Edge\/(\d+)/);
        if (!match || match[1] >= 74) {
          match = userAgent.match(/Chrome\/(\d+)/);
          if (match) version = +match[1];
        }
      }
      module.exports = version;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/symbol-constructor-detection.js
  var require_symbol_constructor_detection = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/symbol-constructor-detection.js"(exports, module) {
      "use strict";
      var V8_VERSION = require_environment_v8_version();
      var fails = require_fails();
      var globalThis2 = require_global_this();
      var $String = globalThis2.String;
      module.exports = !!Object.getOwnPropertySymbols && !fails(function() {
        var symbol = /* @__PURE__ */ Symbol("symbol detection");
        return !$String(symbol) || !(Object(symbol) instanceof Symbol) || // Chrome 38-40 symbols are not inherited from DOM collections prototypes to instances
        !Symbol.sham && V8_VERSION && V8_VERSION < 41;
      });
    }
  });

  // tizen/legacy/node_modules/core-js/internals/use-symbol-as-uid.js
  var require_use_symbol_as_uid = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/use-symbol-as-uid.js"(exports, module) {
      "use strict";
      var NATIVE_SYMBOL = require_symbol_constructor_detection();
      module.exports = NATIVE_SYMBOL && !Symbol.sham && typeof Symbol.iterator == "symbol";
    }
  });

  // tizen/legacy/node_modules/core-js/internals/is-symbol.js
  var require_is_symbol = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/is-symbol.js"(exports, module) {
      "use strict";
      var getBuiltIn = require_get_built_in();
      var isCallable = require_is_callable();
      var isPrototypeOf = require_object_is_prototype_of();
      var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
      var $Object = Object;
      module.exports = USE_SYMBOL_AS_UID ? function(it) {
        return typeof it == "symbol";
      } : function(it) {
        var $Symbol = getBuiltIn("Symbol");
        return isCallable($Symbol) && isPrototypeOf($Symbol.prototype, $Object(it));
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/try-to-string.js
  var require_try_to_string = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/try-to-string.js"(exports, module) {
      "use strict";
      var $String = String;
      module.exports = function(argument) {
        try {
          return $String(argument);
        } catch (error) {
          return "Object";
        }
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/a-callable.js
  var require_a_callable = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/a-callable.js"(exports, module) {
      "use strict";
      var isCallable = require_is_callable();
      var tryToString = require_try_to_string();
      var $TypeError = TypeError;
      module.exports = function(argument) {
        if (isCallable(argument)) return argument;
        throw new $TypeError(tryToString(argument) + " is not a function");
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/get-method.js
  var require_get_method = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/get-method.js"(exports, module) {
      "use strict";
      var aCallable = require_a_callable();
      var isNullOrUndefined = require_is_null_or_undefined();
      module.exports = function(V, P) {
        var func = V[P];
        return isNullOrUndefined(func) ? void 0 : aCallable(func);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/ordinary-to-primitive.js
  var require_ordinary_to_primitive = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/ordinary-to-primitive.js"(exports, module) {
      "use strict";
      var call = require_function_call();
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var $TypeError = TypeError;
      module.exports = function(input, pref) {
        var fn, val2;
        if (pref === "string" && isCallable(fn = input.toString) && !isObject(val2 = call(fn, input))) return val2;
        if (isCallable(fn = input.valueOf) && !isObject(val2 = call(fn, input))) return val2;
        if (pref !== "string" && isCallable(fn = input.toString) && !isObject(val2 = call(fn, input))) return val2;
        throw new $TypeError("Can't convert object to primitive value");
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/is-pure.js
  var require_is_pure = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/is-pure.js"(exports, module) {
      "use strict";
      module.exports = false;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/define-global-property.js
  var require_define_global_property = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/define-global-property.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var defineProperty = Object.defineProperty;
      module.exports = function(key, value) {
        try {
          defineProperty(globalThis2, key, { value, configurable: true, writable: true });
        } catch (error) {
          globalThis2[key] = value;
        }
        return value;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/shared-store.js
  var require_shared_store = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/shared-store.js"(exports, module) {
      "use strict";
      var IS_PURE = require_is_pure();
      var globalThis2 = require_global_this();
      var defineGlobalProperty = require_define_global_property();
      var SHARED = "__core-js_shared__";
      var store2 = module.exports = globalThis2[SHARED] || defineGlobalProperty(SHARED, {});
      (store2.versions || (store2.versions = [])).push({
        version: "3.51.0",
        mode: IS_PURE ? "pure" : "global",
        copyright: "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
        license: "https://github.com/zloirock/core-js/blob/v3.51.0/LICENSE",
        source: "https://github.com/zloirock/core-js"
      });
    }
  });

  // tizen/legacy/node_modules/core-js/internals/shared.js
  var require_shared = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/shared.js"(exports, module) {
      "use strict";
      var store2 = require_shared_store();
      var create = Object.create || Object;
      module.exports = function(key, value) {
        return store2[key] || (store2[key] = value || create(null));
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/to-object.js
  var require_to_object = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/to-object.js"(exports, module) {
      "use strict";
      var requireObjectCoercible = require_require_object_coercible();
      var $Object = Object;
      module.exports = function(argument) {
        return $Object(requireObjectCoercible(argument));
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/has-own-property.js
  var require_has_own_property = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/has-own-property.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var toObject = require_to_object();
      var hasOwnProperty = uncurryThis({}.hasOwnProperty);
      module.exports = Object.hasOwn || function hasOwn(it, key) {
        return hasOwnProperty(toObject(it), key);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/uid.js
  var require_uid = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/uid.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var id = 0;
      var postfix = Math.random();
      var toString = uncurryThis(1.1.toString);
      module.exports = function(key) {
        return "Symbol(" + (key === void 0 ? "" : key) + ")_" + toString(++id + postfix, 36);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/well-known-symbol.js
  var require_well_known_symbol = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/well-known-symbol.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var shared = require_shared();
      var hasOwn = require_has_own_property();
      var uid = require_uid();
      var NATIVE_SYMBOL = require_symbol_constructor_detection();
      var USE_SYMBOL_AS_UID = require_use_symbol_as_uid();
      var Symbol2 = globalThis2.Symbol;
      var WellKnownSymbolsStore = shared("wks");
      var createWellKnownSymbol = USE_SYMBOL_AS_UID ? Symbol2["for"] || Symbol2 : Symbol2 && Symbol2.withoutSetter || uid;
      module.exports = function(name) {
        if (!hasOwn(WellKnownSymbolsStore, name)) {
          WellKnownSymbolsStore[name] = NATIVE_SYMBOL && hasOwn(Symbol2, name) ? Symbol2[name] : createWellKnownSymbol("Symbol." + name);
        }
        return WellKnownSymbolsStore[name];
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/to-primitive.js
  var require_to_primitive = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/to-primitive.js"(exports, module) {
      "use strict";
      var call = require_function_call();
      var isObject = require_is_object();
      var isSymbol = require_is_symbol();
      var getMethod = require_get_method();
      var ordinaryToPrimitive = require_ordinary_to_primitive();
      var wellKnownSymbol = require_well_known_symbol();
      var $TypeError = TypeError;
      var TO_PRIMITIVE = wellKnownSymbol("toPrimitive");
      module.exports = function(input, pref) {
        if (!isObject(input) || isSymbol(input)) return input;
        var exoticToPrim = getMethod(input, TO_PRIMITIVE);
        var result;
        if (exoticToPrim) {
          if (pref === void 0) pref = "default";
          result = call(exoticToPrim, input, pref);
          if (!isObject(result) || isSymbol(result)) return result;
          throw new $TypeError("Can't convert object to primitive value");
        }
        if (pref === void 0) pref = "number";
        return ordinaryToPrimitive(input, pref);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/to-property-key.js
  var require_to_property_key = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/to-property-key.js"(exports, module) {
      "use strict";
      var toPrimitive = require_to_primitive();
      var isSymbol = require_is_symbol();
      module.exports = function(argument) {
        var key = toPrimitive(argument, "string");
        return isSymbol(key) ? key : key + "";
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/document-create-element.js
  var require_document_create_element = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/document-create-element.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var isObject = require_is_object();
      var document2 = globalThis2.document;
      var EXISTS = isObject(document2) && isObject(document2.createElement);
      module.exports = function(it) {
        return EXISTS ? document2.createElement(it) : {};
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/ie8-dom-define.js
  var require_ie8_dom_define = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/ie8-dom-define.js"(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var fails = require_fails();
      var createElement = require_document_create_element();
      module.exports = !DESCRIPTORS && !fails(function() {
        return Object.defineProperty(createElement("div"), "a", {
          get: function() {
            return 7;
          }
        }).a !== 7;
      });
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-get-own-property-descriptor.js
  var require_object_get_own_property_descriptor = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-get-own-property-descriptor.js"(exports) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var call = require_function_call();
      var propertyIsEnumerableModule = require_object_property_is_enumerable();
      var createPropertyDescriptor = require_create_property_descriptor();
      var toIndexedObject = require_to_indexed_object();
      var toPropertyKey = require_to_property_key();
      var hasOwn = require_has_own_property();
      var IE8_DOM_DEFINE = require_ie8_dom_define();
      var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      exports.f = DESCRIPTORS ? $getOwnPropertyDescriptor : function getOwnPropertyDescriptor(O, P) {
        O = toIndexedObject(O);
        P = toPropertyKey(P);
        if (IE8_DOM_DEFINE) try {
          return $getOwnPropertyDescriptor(O, P);
        } catch (error) {
        }
        if (hasOwn(O, P)) return createPropertyDescriptor(!call(propertyIsEnumerableModule.f, O, P), O[P]);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/v8-prototype-define-bug.js
  var require_v8_prototype_define_bug = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/v8-prototype-define-bug.js"(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var fails = require_fails();
      module.exports = DESCRIPTORS && fails(function() {
        return Object.defineProperty(function() {
        }, "prototype", {
          value: 42,
          writable: false
        }).prototype !== 42;
      });
    }
  });

  // tizen/legacy/node_modules/core-js/internals/an-object.js
  var require_an_object = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/an-object.js"(exports, module) {
      "use strict";
      var isObject = require_is_object();
      var $String = String;
      var $TypeError = TypeError;
      module.exports = function(argument) {
        if (isObject(argument)) return argument;
        throw new $TypeError($String(argument) + " is not an object");
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-define-property.js
  var require_object_define_property = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-define-property.js"(exports) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var IE8_DOM_DEFINE = require_ie8_dom_define();
      var V8_PROTOTYPE_DEFINE_BUG = require_v8_prototype_define_bug();
      var anObject = require_an_object();
      var toPropertyKey = require_to_property_key();
      var $TypeError = TypeError;
      var $defineProperty = Object.defineProperty;
      var $getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      var ENUMERABLE = "enumerable";
      var CONFIGURABLE = "configurable";
      var WRITABLE = "writable";
      exports.f = DESCRIPTORS ? V8_PROTOTYPE_DEFINE_BUG ? function defineProperty(O, P, Attributes) {
        anObject(O);
        P = toPropertyKey(P);
        anObject(Attributes);
        if (typeof O === "function" && P === "prototype" && "value" in Attributes && WRITABLE in Attributes && !Attributes[WRITABLE]) {
          var current2 = $getOwnPropertyDescriptor(O, P);
          if (current2 && current2[WRITABLE]) {
            O[P] = Attributes.value;
            Attributes = {
              configurable: CONFIGURABLE in Attributes ? Attributes[CONFIGURABLE] : current2[CONFIGURABLE],
              enumerable: ENUMERABLE in Attributes ? Attributes[ENUMERABLE] : current2[ENUMERABLE],
              writable: false
            };
          }
        }
        return $defineProperty(O, P, Attributes);
      } : $defineProperty : function defineProperty(O, P, Attributes) {
        anObject(O);
        P = toPropertyKey(P);
        anObject(Attributes);
        if (IE8_DOM_DEFINE) try {
          return $defineProperty(O, P, Attributes);
        } catch (error) {
        }
        if ("get" in Attributes || "set" in Attributes) throw new $TypeError("Accessors not supported");
        if ("value" in Attributes) O[P] = Attributes.value;
        return O;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/create-non-enumerable-property.js
  var require_create_non_enumerable_property = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/create-non-enumerable-property.js"(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var definePropertyModule = require_object_define_property();
      var createPropertyDescriptor = require_create_property_descriptor();
      module.exports = DESCRIPTORS ? function(object, key, value) {
        return definePropertyModule.f(object, key, createPropertyDescriptor(1, value));
      } : function(object, key, value) {
        object[key] = value;
        return object;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/function-name.js
  var require_function_name = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/function-name.js"(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var hasOwn = require_has_own_property();
      var FunctionPrototype = Function.prototype;
      var getDescriptor = DESCRIPTORS && Object.getOwnPropertyDescriptor;
      var EXISTS = hasOwn(FunctionPrototype, "name");
      var PROPER = EXISTS && function something() {
      }.name === "something";
      var CONFIGURABLE = EXISTS && (!DESCRIPTORS || DESCRIPTORS && getDescriptor(FunctionPrototype, "name").configurable);
      module.exports = {
        EXISTS,
        PROPER,
        CONFIGURABLE
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/inspect-source.js
  var require_inspect_source = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/inspect-source.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var isCallable = require_is_callable();
      var store2 = require_shared_store();
      var functionToString = uncurryThis(Function.toString);
      if (!isCallable(store2.inspectSource)) {
        store2.inspectSource = function(it) {
          return functionToString(it);
        };
      }
      module.exports = store2.inspectSource;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/weak-map-basic-detection.js
  var require_weak_map_basic_detection = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/weak-map-basic-detection.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var isCallable = require_is_callable();
      var WeakMap2 = globalThis2.WeakMap;
      module.exports = isCallable(WeakMap2) && /native code/.test(String(WeakMap2));
    }
  });

  // tizen/legacy/node_modules/core-js/internals/shared-key.js
  var require_shared_key = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/shared-key.js"(exports, module) {
      "use strict";
      var shared = require_shared();
      var uid = require_uid();
      var keys = shared("keys");
      module.exports = function(key) {
        return keys[key] || (keys[key] = uid(key));
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/hidden-keys.js
  var require_hidden_keys = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/hidden-keys.js"(exports, module) {
      "use strict";
      module.exports = {};
    }
  });

  // tizen/legacy/node_modules/core-js/internals/internal-state.js
  var require_internal_state = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/internal-state.js"(exports, module) {
      "use strict";
      var NATIVE_WEAK_MAP = require_weak_map_basic_detection();
      var globalThis2 = require_global_this();
      var isObject = require_is_object();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var hasOwn = require_has_own_property();
      var shared = require_shared_store();
      var sharedKey = require_shared_key();
      var hiddenKeys = require_hidden_keys();
      var OBJECT_ALREADY_INITIALIZED = "Object already initialized";
      var TypeError2 = globalThis2.TypeError;
      var WeakMap2 = globalThis2.WeakMap;
      var set;
      var get;
      var has;
      var enforce = function(it) {
        return has(it) ? get(it) : set(it, {});
      };
      var getterFor = function(TYPE) {
        return function(it) {
          var state2;
          if (!isObject(it) || (state2 = get(it)).type !== TYPE) {
            throw new TypeError2("Incompatible receiver, " + TYPE + " required");
          }
          return state2;
        };
      };
      if (NATIVE_WEAK_MAP || shared.state) {
        store2 = shared.state || (shared.state = new WeakMap2());
        store2.get = store2.get;
        store2.has = store2.has;
        store2.set = store2.set;
        set = function(it, metadata) {
          if (store2.has(it)) throw new TypeError2(OBJECT_ALREADY_INITIALIZED);
          metadata.facade = it;
          store2.set(it, metadata);
          return metadata;
        };
        get = function(it) {
          return store2.get(it) || {};
        };
        has = function(it) {
          return store2.has(it);
        };
      } else {
        STATE = sharedKey("state");
        hiddenKeys[STATE] = true;
        set = function(it, metadata) {
          if (hasOwn(it, STATE)) throw new TypeError2(OBJECT_ALREADY_INITIALIZED);
          metadata.facade = it;
          createNonEnumerableProperty(it, STATE, metadata);
          return metadata;
        };
        get = function(it) {
          return hasOwn(it, STATE) ? it[STATE] : {};
        };
        has = function(it) {
          return hasOwn(it, STATE);
        };
      }
      var store2;
      var STATE;
      module.exports = {
        set,
        get,
        has,
        enforce,
        getterFor
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/make-built-in.js
  var require_make_built_in = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/make-built-in.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var fails = require_fails();
      var isCallable = require_is_callable();
      var hasOwn = require_has_own_property();
      var DESCRIPTORS = require_descriptors();
      var CONFIGURABLE_FUNCTION_NAME = require_function_name().CONFIGURABLE;
      var inspectSource = require_inspect_source();
      var InternalStateModule = require_internal_state();
      var enforceInternalState = InternalStateModule.enforce;
      var getInternalState = InternalStateModule.get;
      var $String = String;
      var defineProperty = Object.defineProperty;
      var stringSlice = uncurryThis("".slice);
      var replace = uncurryThis("".replace);
      var join = uncurryThis([].join);
      var CONFIGURABLE_LENGTH = DESCRIPTORS && !fails(function() {
        return defineProperty(function() {
        }, "length", { value: 8 }).length !== 8;
      });
      var TEMPLATE = String(String).split("String");
      var makeBuiltIn = module.exports = function(value, name, options) {
        if (stringSlice($String(name), 0, 7) === "Symbol(") {
          name = "[" + replace($String(name), /^Symbol\(([^)]*)\).*$/, "$1") + "]";
        }
        if (options && options.getter) name = "get " + name;
        if (options && options.setter) name = "set " + name;
        if (!hasOwn(value, "name") || CONFIGURABLE_FUNCTION_NAME && value.name !== name) {
          if (DESCRIPTORS) defineProperty(value, "name", { value: name, configurable: true });
          else value.name = name;
        }
        if (CONFIGURABLE_LENGTH && options && hasOwn(options, "arity") && value.length !== options.arity) {
          defineProperty(value, "length", { value: options.arity });
        }
        try {
          if (options && hasOwn(options, "constructor") && options.constructor) {
            if (DESCRIPTORS) defineProperty(value, "prototype", { writable: false });
          } else if (value.prototype) value.prototype = void 0;
        } catch (error) {
        }
        var state2 = enforceInternalState(value);
        if (!hasOwn(state2, "source")) {
          state2.source = join(TEMPLATE, typeof name == "string" ? name : "");
        }
        return value;
      };
      Function.prototype.toString = makeBuiltIn(function toString() {
        return isCallable(this) && getInternalState(this).source || inspectSource(this);
      }, "toString");
    }
  });

  // tizen/legacy/node_modules/core-js/internals/define-built-in.js
  var require_define_built_in = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/define-built-in.js"(exports, module) {
      "use strict";
      var isCallable = require_is_callable();
      var definePropertyModule = require_object_define_property();
      var makeBuiltIn = require_make_built_in();
      var defineGlobalProperty = require_define_global_property();
      module.exports = function(O, key, value, options) {
        if (!options) options = {};
        var simple = options.enumerable;
        var name = options.name !== void 0 ? options.name : key;
        if (isCallable(value)) makeBuiltIn(value, name, options);
        if (options.global) {
          if (simple) O[key] = value;
          else defineGlobalProperty(key, value);
        } else {
          try {
            if (!options.unsafe) delete O[key];
            else if (O[key]) simple = true;
          } catch (error) {
          }
          if (simple) O[key] = value;
          else definePropertyModule.f(O, key, {
            value,
            enumerable: false,
            configurable: !options.nonConfigurable,
            writable: !options.nonWritable
          });
        }
        return O;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/math-trunc.js
  var require_math_trunc = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/math-trunc.js"(exports, module) {
      "use strict";
      var ceil = Math.ceil;
      var floor = Math.floor;
      module.exports = Math.trunc || function trunc(x) {
        var n = +x;
        return (n > 0 ? floor : ceil)(n);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/to-integer-or-infinity.js
  var require_to_integer_or_infinity = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/to-integer-or-infinity.js"(exports, module) {
      "use strict";
      var trunc = require_math_trunc();
      module.exports = function(argument) {
        var number = +argument;
        return number !== number || number === 0 ? 0 : trunc(number);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/to-absolute-index.js
  var require_to_absolute_index = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/to-absolute-index.js"(exports, module) {
      "use strict";
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var max = Math.max;
      var min = Math.min;
      module.exports = function(index, length) {
        var integer = toIntegerOrInfinity(index);
        return integer < 0 ? max(integer + length, 0) : min(integer, length);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/to-length.js
  var require_to_length = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/to-length.js"(exports, module) {
      "use strict";
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var min = Math.min;
      module.exports = function(argument) {
        var len = toIntegerOrInfinity(argument);
        return len > 0 ? min(len, 9007199254740991) : 0;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/length-of-array-like.js
  var require_length_of_array_like = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/length-of-array-like.js"(exports, module) {
      "use strict";
      var toLength = require_to_length();
      module.exports = function(obj) {
        return toLength(obj.length);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/array-includes.js
  var require_array_includes = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/array-includes.js"(exports, module) {
      "use strict";
      var toIndexedObject = require_to_indexed_object();
      var toAbsoluteIndex = require_to_absolute_index();
      var lengthOfArrayLike = require_length_of_array_like();
      var createMethod = function(IS_INCLUDES) {
        return function($this, el, fromIndex) {
          var O = toIndexedObject($this);
          var length = lengthOfArrayLike(O);
          if (length === 0) return !IS_INCLUDES && -1;
          var index = toAbsoluteIndex(fromIndex, length);
          var value;
          if (IS_INCLUDES && el !== el) while (length > index) {
            value = O[index++];
            if (value !== value) return true;
          }
          else for (; length > index; index++) {
            if ((IS_INCLUDES || index in O) && O[index] === el) return IS_INCLUDES || index || 0;
          }
          return !IS_INCLUDES && -1;
        };
      };
      module.exports = {
        // `Array.prototype.includes` method
        // https://tc39.es/ecma262/#sec-array.prototype.includes
        includes: createMethod(true),
        // `Array.prototype.indexOf` method
        // https://tc39.es/ecma262/#sec-array.prototype.indexof
        indexOf: createMethod(false)
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-keys-internal.js
  var require_object_keys_internal = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-keys-internal.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var hasOwn = require_has_own_property();
      var toIndexedObject = require_to_indexed_object();
      var indexOf = require_array_includes().indexOf;
      var hiddenKeys = require_hidden_keys();
      var push = uncurryThis([].push);
      module.exports = function(object, names) {
        var O = toIndexedObject(object);
        var i = 0;
        var result = [];
        var key;
        for (key in O) !hasOwn(hiddenKeys, key) && hasOwn(O, key) && push(result, key);
        while (names.length > i) if (hasOwn(O, key = names[i++])) {
          ~indexOf(result, key) || push(result, key);
        }
        return result;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/enum-bug-keys.js
  var require_enum_bug_keys = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/enum-bug-keys.js"(exports, module) {
      "use strict";
      module.exports = [
        "constructor",
        "hasOwnProperty",
        "isPrototypeOf",
        "propertyIsEnumerable",
        "toLocaleString",
        "toString",
        "valueOf"
      ];
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-get-own-property-names.js
  var require_object_get_own_property_names = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-get-own-property-names.js"(exports) {
      "use strict";
      var internalObjectKeys = require_object_keys_internal();
      var enumBugKeys = require_enum_bug_keys();
      var hiddenKeys = enumBugKeys.concat("length", "prototype");
      exports.f = Object.getOwnPropertyNames || function getOwnPropertyNames(O) {
        return internalObjectKeys(O, hiddenKeys);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-get-own-property-symbols.js
  var require_object_get_own_property_symbols = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-get-own-property-symbols.js"(exports) {
      "use strict";
      exports.f = Object.getOwnPropertySymbols;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/own-keys.js
  var require_own_keys = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/own-keys.js"(exports, module) {
      "use strict";
      var getBuiltIn = require_get_built_in();
      var uncurryThis = require_function_uncurry_this();
      var getOwnPropertyNamesModule = require_object_get_own_property_names();
      var getOwnPropertySymbolsModule = require_object_get_own_property_symbols();
      var anObject = require_an_object();
      var concat = uncurryThis([].concat);
      module.exports = getBuiltIn("Reflect", "ownKeys") || function ownKeys(it) {
        var keys = getOwnPropertyNamesModule.f(anObject(it));
        var getOwnPropertySymbols = getOwnPropertySymbolsModule.f;
        return getOwnPropertySymbols ? concat(keys, getOwnPropertySymbols(it)) : keys;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/copy-constructor-properties.js
  var require_copy_constructor_properties = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/copy-constructor-properties.js"(exports, module) {
      "use strict";
      var hasOwn = require_has_own_property();
      var ownKeys = require_own_keys();
      var getOwnPropertyDescriptorModule = require_object_get_own_property_descriptor();
      var definePropertyModule = require_object_define_property();
      module.exports = function(target, source, exceptions) {
        var keys = ownKeys(source);
        var defineProperty = definePropertyModule.f;
        var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
        for (var i = 0; i < keys.length; i++) {
          var key = keys[i];
          if (!hasOwn(target, key) && !(exceptions && hasOwn(exceptions, key))) {
            defineProperty(target, key, getOwnPropertyDescriptor(source, key));
          }
        }
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/is-forced.js
  var require_is_forced = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/is-forced.js"(exports, module) {
      "use strict";
      var fails = require_fails();
      var isCallable = require_is_callable();
      var replacement = /#|\.prototype\./;
      var isForced = function(feature, detection) {
        var value = data[normalize(feature)];
        return value === POLYFILL ? true : value === NATIVE ? false : isCallable(detection) ? fails(detection) : !!detection;
      };
      var normalize = isForced.normalize = function(string) {
        return String(string).replace(replacement, ".").toLowerCase();
      };
      var data = isForced.data = {};
      var NATIVE = isForced.NATIVE = "N";
      var POLYFILL = isForced.POLYFILL = "P";
      module.exports = isForced;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/export.js
  var require_export = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/export.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var getOwnPropertyDescriptor = require_object_get_own_property_descriptor().f;
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var defineBuiltIn = require_define_built_in();
      var defineGlobalProperty = require_define_global_property();
      var copyConstructorProperties = require_copy_constructor_properties();
      var isForced = require_is_forced();
      module.exports = function(options, source) {
        var TARGET = options.target;
        var GLOBAL = options.global;
        var STATIC = options.stat;
        var FORCED, target, key, targetProperty, sourceProperty, descriptor;
        if (GLOBAL) {
          target = globalThis2;
        } else if (STATIC) {
          target = globalThis2[TARGET] || defineGlobalProperty(TARGET, {});
        } else {
          target = globalThis2[TARGET] && globalThis2[TARGET].prototype;
        }
        if (target) for (key in source) {
          sourceProperty = source[key];
          if (options.dontCallGetSet) {
            descriptor = getOwnPropertyDescriptor(target, key);
            targetProperty = descriptor && descriptor.value;
          } else targetProperty = target[key];
          FORCED = isForced(GLOBAL ? key : TARGET + (STATIC ? "." : "#") + key, options.forced);
          if (!FORCED && targetProperty !== void 0) {
            if (typeof sourceProperty == typeof targetProperty) continue;
            copyConstructorProperties(sourceProperty, targetProperty);
          }
          if (options.sham || targetProperty && targetProperty.sham) {
            createNonEnumerableProperty(sourceProperty, "sham", true);
          }
          defineBuiltIn(target, key, sourceProperty, options);
        }
      };
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.global-this.js
  var require_es_global_this = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.global-this.js"() {
      "use strict";
      var $ = require_export();
      var globalThis2 = require_global_this();
      $({ global: true, forced: globalThis2.globalThis !== globalThis2 }, {
        globalThis: globalThis2
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/global-this.js
  var require_global_this2 = __commonJS({
    "tizen/legacy/node_modules/core-js/es/global-this.js"(exports, module) {
      "use strict";
      require_es_global_this();
      module.exports = require_global_this();
    }
  });

  // tizen/legacy/node_modules/core-js/stable/global-this.js
  var require_global_this3 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/global-this.js"(exports, module) {
      "use strict";
      var parent = require_global_this2();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/to-string-tag-support.js
  var require_to_string_tag_support = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/to-string-tag-support.js"(exports, module) {
      "use strict";
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      var test = {};
      test[TO_STRING_TAG] = "z";
      module.exports = String(test) === "[object z]";
    }
  });

  // tizen/legacy/node_modules/core-js/internals/classof.js
  var require_classof = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/classof.js"(exports, module) {
      "use strict";
      var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
      var isCallable = require_is_callable();
      var classofRaw = require_classof_raw();
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      var $Object = Object;
      var CORRECT_ARGUMENTS = classofRaw(/* @__PURE__ */ (function() {
        return arguments;
      })()) === "Arguments";
      var tryGet = function(it, key) {
        try {
          return it[key];
        } catch (error) {
        }
      };
      module.exports = TO_STRING_TAG_SUPPORT ? classofRaw : function(it) {
        var O, tag, result;
        return it === void 0 ? "Undefined" : it === null ? "Null" : typeof (tag = tryGet(O = $Object(it), TO_STRING_TAG)) == "string" ? tag : CORRECT_ARGUMENTS ? classofRaw(O) : (result = classofRaw(O)) === "Object" && isCallable(O.callee) ? "Arguments" : result;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-to-string.js
  var require_object_to_string = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-to-string.js"(exports, module) {
      "use strict";
      var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
      var classof = require_classof();
      module.exports = TO_STRING_TAG_SUPPORT ? {}.toString : function toString() {
        return "[object " + classof(this) + "]";
      };
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.object.to-string.js
  var require_es_object_to_string = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.object.to-string.js"() {
      "use strict";
      var TO_STRING_TAG_SUPPORT = require_to_string_tag_support();
      var defineBuiltIn = require_define_built_in();
      var toString = require_object_to_string();
      if (!TO_STRING_TAG_SUPPORT) {
        defineBuiltIn(Object.prototype, "toString", toString, { unsafe: true });
      }
    }
  });

  // tizen/legacy/node_modules/core-js/internals/environment.js
  var require_environment = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/environment.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var userAgent = require_environment_user_agent();
      var classof = require_classof_raw();
      var userAgentStartsWith = function(string) {
        return userAgent.slice(0, string.length) === string;
      };
      module.exports = (function() {
        if (userAgentStartsWith("Bun/")) return "BUN";
        if (userAgentStartsWith("Cloudflare-Workers")) return "CLOUDFLARE";
        if (userAgentStartsWith("Deno/")) return "DENO";
        if (userAgentStartsWith("Node.js/")) return "NODE";
        if (globalThis2.Bun && typeof Bun.version == "string") return "BUN";
        if (globalThis2.Deno && typeof Deno.version == "object") return "DENO";
        if (classof(globalThis2.process) === "process") return "NODE";
        if (globalThis2.window && globalThis2.document) return "BROWSER";
        return "REST";
      })();
    }
  });

  // tizen/legacy/node_modules/core-js/internals/environment-is-node.js
  var require_environment_is_node = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/environment-is-node.js"(exports, module) {
      "use strict";
      var ENVIRONMENT = require_environment();
      module.exports = ENVIRONMENT === "NODE";
    }
  });

  // tizen/legacy/node_modules/core-js/internals/path.js
  var require_path = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/path.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      module.exports = globalThis2;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/function-uncurry-this-accessor.js
  var require_function_uncurry_this_accessor = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/function-uncurry-this-accessor.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var aCallable = require_a_callable();
      module.exports = function(object, key, method) {
        try {
          return uncurryThis(aCallable(Object.getOwnPropertyDescriptor(object, key)[method]));
        } catch (error) {
        }
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/is-possible-prototype.js
  var require_is_possible_prototype = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/is-possible-prototype.js"(exports, module) {
      "use strict";
      var isObject = require_is_object();
      module.exports = function(argument) {
        return isObject(argument) || argument === null;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/a-possible-prototype.js
  var require_a_possible_prototype = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/a-possible-prototype.js"(exports, module) {
      "use strict";
      var isPossiblePrototype = require_is_possible_prototype();
      var $String = String;
      var $TypeError = TypeError;
      module.exports = function(argument) {
        if (isPossiblePrototype(argument)) return argument;
        throw new $TypeError("Can't set " + $String(argument) + " as a prototype");
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-set-prototype-of.js
  var require_object_set_prototype_of = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-set-prototype-of.js"(exports, module) {
      "use strict";
      var uncurryThisAccessor = require_function_uncurry_this_accessor();
      var isObject = require_is_object();
      var requireObjectCoercible = require_require_object_coercible();
      var aPossiblePrototype = require_a_possible_prototype();
      module.exports = Object.setPrototypeOf || ("__proto__" in {} ? (function() {
        var CORRECT_SETTER = false;
        var test = {};
        var setter;
        try {
          setter = uncurryThisAccessor(Object.prototype, "__proto__", "set");
          setter(test, []);
          CORRECT_SETTER = test instanceof Array;
        } catch (error) {
        }
        return function setPrototypeOf(O, proto) {
          requireObjectCoercible(O);
          aPossiblePrototype(proto);
          if (!isObject(O)) return O;
          if (CORRECT_SETTER) setter(O, proto);
          else O.__proto__ = proto;
          return O;
        };
      })() : void 0);
    }
  });

  // tizen/legacy/node_modules/core-js/internals/set-to-string-tag.js
  var require_set_to_string_tag = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/set-to-string-tag.js"(exports, module) {
      "use strict";
      var defineProperty = require_object_define_property().f;
      var hasOwn = require_has_own_property();
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      module.exports = function(target, TAG, STATIC) {
        if (target && !STATIC) target = target.prototype;
        if (target && !hasOwn(target, TO_STRING_TAG)) {
          defineProperty(target, TO_STRING_TAG, { configurable: true, value: TAG });
        }
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/define-built-in-accessor.js
  var require_define_built_in_accessor = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/define-built-in-accessor.js"(exports, module) {
      "use strict";
      var makeBuiltIn = require_make_built_in();
      var defineProperty = require_object_define_property();
      module.exports = function(target, name, descriptor) {
        if (descriptor.get) makeBuiltIn(descriptor.get, name, { getter: true });
        if (descriptor.set) makeBuiltIn(descriptor.set, name, { setter: true });
        return defineProperty.f(target, name, descriptor);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/set-species.js
  var require_set_species = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/set-species.js"(exports, module) {
      "use strict";
      var getBuiltIn = require_get_built_in();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var wellKnownSymbol = require_well_known_symbol();
      var DESCRIPTORS = require_descriptors();
      var SPECIES = wellKnownSymbol("species");
      module.exports = function(CONSTRUCTOR_NAME) {
        var Constructor = getBuiltIn(CONSTRUCTOR_NAME);
        if (DESCRIPTORS && Constructor && !Constructor[SPECIES]) {
          defineBuiltInAccessor(Constructor, SPECIES, {
            configurable: true,
            get: function() {
              return this;
            }
          });
        }
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/an-instance.js
  var require_an_instance = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/an-instance.js"(exports, module) {
      "use strict";
      var isPrototypeOf = require_object_is_prototype_of();
      var $TypeError = TypeError;
      module.exports = function(it, Prototype) {
        if (isPrototypeOf(Prototype, it)) return it;
        throw new $TypeError("Incorrect invocation");
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/is-constructor.js
  var require_is_constructor = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/is-constructor.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var fails = require_fails();
      var isCallable = require_is_callable();
      var classof = require_classof();
      var getBuiltIn = require_get_built_in();
      var inspectSource = require_inspect_source();
      var noop = function() {
      };
      var construct = getBuiltIn("Reflect", "construct");
      var constructorRegExp = /^\s*(?:class|function)\b/;
      var exec = uncurryThis(constructorRegExp.exec);
      var INCORRECT_TO_STRING = !constructorRegExp.test(noop);
      var isConstructorModern = function isConstructor(argument) {
        if (!isCallable(argument)) return false;
        try {
          construct(noop, [], argument);
          return true;
        } catch (error) {
          return false;
        }
      };
      var isConstructorLegacy = function isConstructor(argument) {
        if (!isCallable(argument)) return false;
        switch (classof(argument)) {
          case "AsyncFunction":
          case "GeneratorFunction":
          case "AsyncGeneratorFunction":
            return false;
        }
        try {
          return INCORRECT_TO_STRING || !!exec(constructorRegExp, inspectSource(argument));
        } catch (error) {
          return true;
        }
      };
      isConstructorLegacy.sham = true;
      module.exports = !construct || fails(function() {
        var called;
        return isConstructorModern(isConstructorModern.call) || !isConstructorModern(Object) || !isConstructorModern(function() {
          called = true;
        }) || called;
      }) ? isConstructorLegacy : isConstructorModern;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/a-constructor.js
  var require_a_constructor = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/a-constructor.js"(exports, module) {
      "use strict";
      var isConstructor = require_is_constructor();
      var tryToString = require_try_to_string();
      var $TypeError = TypeError;
      module.exports = function(argument) {
        if (isConstructor(argument)) return argument;
        throw new $TypeError(tryToString(argument) + " is not a constructor");
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/species-constructor.js
  var require_species_constructor = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/species-constructor.js"(exports, module) {
      "use strict";
      var anObject = require_an_object();
      var aConstructor = require_a_constructor();
      var isNullOrUndefined = require_is_null_or_undefined();
      var wellKnownSymbol = require_well_known_symbol();
      var SPECIES = wellKnownSymbol("species");
      module.exports = function(O, defaultConstructor) {
        var C = anObject(O).constructor;
        var S;
        return C === void 0 || isNullOrUndefined(S = anObject(C)[SPECIES]) ? defaultConstructor : aConstructor(S);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/function-apply.js
  var require_function_apply = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/function-apply.js"(exports, module) {
      "use strict";
      var NATIVE_BIND = require_function_bind_native();
      var FunctionPrototype = Function.prototype;
      var apply = FunctionPrototype.apply;
      var call = FunctionPrototype.call;
      module.exports = typeof Reflect == "object" && Reflect.apply || (NATIVE_BIND ? call.bind(apply) : function() {
        return call.apply(apply, arguments);
      });
    }
  });

  // tizen/legacy/node_modules/core-js/internals/function-uncurry-this-clause.js
  var require_function_uncurry_this_clause = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/function-uncurry-this-clause.js"(exports, module) {
      "use strict";
      var classofRaw = require_classof_raw();
      var uncurryThis = require_function_uncurry_this();
      module.exports = function(fn) {
        if (classofRaw(fn) === "Function") return uncurryThis(fn);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/function-bind-context.js
  var require_function_bind_context = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/function-bind-context.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this_clause();
      var aCallable = require_a_callable();
      var NATIVE_BIND = require_function_bind_native();
      var bind = uncurryThis(uncurryThis.bind);
      module.exports = function(fn, that) {
        aCallable(fn);
        return that === void 0 ? fn : NATIVE_BIND ? bind(fn, that) : function() {
          return fn.apply(that, arguments);
        };
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/html.js
  var require_html = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/html.js"(exports, module) {
      "use strict";
      var getBuiltIn = require_get_built_in();
      module.exports = getBuiltIn("document", "documentElement");
    }
  });

  // tizen/legacy/node_modules/core-js/internals/array-slice.js
  var require_array_slice = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/array-slice.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      module.exports = uncurryThis([].slice);
    }
  });

  // tizen/legacy/node_modules/core-js/internals/validate-arguments-length.js
  var require_validate_arguments_length = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/validate-arguments-length.js"(exports, module) {
      "use strict";
      var $TypeError = TypeError;
      module.exports = function(passed, required) {
        if (passed < required) throw new $TypeError("Not enough arguments");
        return passed;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/environment-is-ios.js
  var require_environment_is_ios = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/environment-is-ios.js"(exports, module) {
      "use strict";
      var userAgent = require_environment_user_agent();
      module.exports = /ipad|iphone|ipod/i.test(userAgent) && /applewebkit/i.test(userAgent);
    }
  });

  // tizen/legacy/node_modules/core-js/internals/task.js
  var require_task = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/task.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var apply = require_function_apply();
      var bind = require_function_bind_context();
      var isCallable = require_is_callable();
      var hasOwn = require_has_own_property();
      var fails = require_fails();
      var html = require_html();
      var arraySlice = require_array_slice();
      var createElement = require_document_create_element();
      var validateArgumentsLength = require_validate_arguments_length();
      var IS_IOS = require_environment_is_ios();
      var IS_NODE = require_environment_is_node();
      var set = globalThis2.setImmediate;
      var clear = globalThis2.clearImmediate;
      var process = globalThis2.process;
      var Dispatch = globalThis2.Dispatch;
      var Function2 = globalThis2.Function;
      var MessageChannel = globalThis2.MessageChannel;
      var String2 = globalThis2.String;
      var counter = 0;
      var queue = {};
      var ONREADYSTATECHANGE = "onreadystatechange";
      var $location;
      var defer;
      var channel;
      var port;
      fails(function() {
        $location = globalThis2.location;
      });
      var run = function(id) {
        if (hasOwn(queue, id)) {
          var fn = queue[id];
          delete queue[id];
          fn();
        }
      };
      var runner = function(id) {
        return function() {
          run(id);
        };
      };
      var eventListener = function(event) {
        run(event.data);
      };
      var globalPostMessageDefer = function(id) {
        globalThis2.postMessage(String2(id), $location.protocol + "//" + $location.host);
      };
      if (!set || !clear) {
        set = function setImmediate(handler) {
          validateArgumentsLength(arguments.length, 1);
          var fn = isCallable(handler) ? handler : Function2(handler);
          var args = arraySlice(arguments, 1);
          queue[++counter] = function() {
            apply(fn, void 0, args);
          };
          defer(counter);
          return counter;
        };
        clear = function clearImmediate(id) {
          delete queue[id];
        };
        if (IS_NODE) {
          defer = function(id) {
            process.nextTick(runner(id));
          };
        } else if (Dispatch && Dispatch.now) {
          defer = function(id) {
            Dispatch.now(runner(id));
          };
        } else if (MessageChannel && !IS_IOS) {
          channel = new MessageChannel();
          port = channel.port2;
          channel.port1.onmessage = eventListener;
          defer = bind(port.postMessage, port);
        } else if (globalThis2.addEventListener && isCallable(globalThis2.postMessage) && !globalThis2.importScripts && $location && $location.protocol !== "file:" && !fails(globalPostMessageDefer)) {
          defer = globalPostMessageDefer;
          globalThis2.addEventListener("message", eventListener, false);
        } else if (ONREADYSTATECHANGE in createElement("script")) {
          defer = function(id) {
            html.appendChild(createElement("script"))[ONREADYSTATECHANGE] = function() {
              html.removeChild(this);
              run(id);
            };
          };
        } else {
          defer = function(id) {
            setTimeout(runner(id), 0);
          };
        }
      }
      module.exports = {
        set,
        clear
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/safe-get-built-in.js
  var require_safe_get_built_in = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/safe-get-built-in.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var DESCRIPTORS = require_descriptors();
      var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
      module.exports = function(name) {
        if (!DESCRIPTORS) return globalThis2[name];
        var descriptor = getOwnPropertyDescriptor(globalThis2, name);
        return descriptor && descriptor.value;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/queue.js
  var require_queue = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/queue.js"(exports, module) {
      "use strict";
      var Queue = function() {
        this.head = null;
        this.tail = null;
      };
      Queue.prototype = {
        add: function(item) {
          var entry = { item, next: null };
          var tail = this.tail;
          if (tail) tail.next = entry;
          else this.head = entry;
          this.tail = entry;
        },
        get: function() {
          var entry = this.head;
          if (entry) {
            var next = this.head = entry.next;
            if (next === null) this.tail = null;
            return entry.item;
          }
        }
      };
      module.exports = Queue;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/environment-is-ios-pebble.js
  var require_environment_is_ios_pebble = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/environment-is-ios-pebble.js"(exports, module) {
      "use strict";
      var userAgent = require_environment_user_agent();
      module.exports = /ipad|iphone|ipod/i.test(userAgent) && typeof Pebble != "undefined";
    }
  });

  // tizen/legacy/node_modules/core-js/internals/environment-is-webos-webkit.js
  var require_environment_is_webos_webkit = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/environment-is-webos-webkit.js"(exports, module) {
      "use strict";
      var userAgent = require_environment_user_agent();
      module.exports = /web0s(?!.*chrome)/i.test(userAgent);
    }
  });

  // tizen/legacy/node_modules/core-js/internals/microtask.js
  var require_microtask = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/microtask.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var safeGetBuiltIn = require_safe_get_built_in();
      var bind = require_function_bind_context();
      var macrotask = require_task().set;
      var Queue = require_queue();
      var IS_IOS = require_environment_is_ios();
      var IS_IOS_PEBBLE = require_environment_is_ios_pebble();
      var IS_WEBOS_WEBKIT = require_environment_is_webos_webkit();
      var IS_NODE = require_environment_is_node();
      var MutationObserver = globalThis2.MutationObserver || globalThis2.WebKitMutationObserver;
      var document2 = globalThis2.document;
      var process = globalThis2.process;
      var Promise2 = globalThis2.Promise;
      var microtask = safeGetBuiltIn("queueMicrotask");
      var notify;
      var toggle;
      var node;
      var promise;
      var then;
      if (!microtask) {
        queue = new Queue();
        flush = function() {
          var parent, fn;
          if (IS_NODE && (parent = process.domain)) parent.exit();
          while (fn = queue.get()) try {
            fn();
          } catch (error) {
            if (queue.head) notify();
            throw error;
          }
          if (parent) parent.enter();
        };
        if (!IS_IOS && !IS_NODE && !IS_WEBOS_WEBKIT && MutationObserver && document2) {
          toggle = true;
          node = document2.createTextNode("");
          new MutationObserver(flush).observe(node, { characterData: true });
          notify = function() {
            node.data = toggle = !toggle;
          };
        } else if (!IS_IOS_PEBBLE && Promise2 && Promise2.resolve) {
          promise = Promise2.resolve(void 0);
          promise.constructor = Promise2;
          then = bind(promise.then, promise);
          notify = function() {
            then(flush);
          };
        } else if (IS_NODE) {
          notify = function() {
            process.nextTick(flush);
          };
        } else {
          macrotask = bind(macrotask, globalThis2);
          notify = function() {
            macrotask(flush);
          };
        }
        microtask = function(fn) {
          if (!queue.head) notify();
          queue.add(fn);
        };
      }
      var queue;
      var flush;
      module.exports = microtask;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/host-report-errors.js
  var require_host_report_errors = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/host-report-errors.js"(exports, module) {
      "use strict";
      module.exports = function(a, b) {
        try {
          arguments.length === 1 ? console.error(a) : console.error(a, b);
        } catch (error) {
        }
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/perform.js
  var require_perform = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/perform.js"(exports, module) {
      "use strict";
      module.exports = function(exec) {
        try {
          return { error: false, value: exec() };
        } catch (error) {
          return { error: true, value: error };
        }
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/promise-native-constructor.js
  var require_promise_native_constructor = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/promise-native-constructor.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      module.exports = globalThis2.Promise;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/promise-constructor-detection.js
  var require_promise_constructor_detection = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/promise-constructor-detection.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var NativePromiseConstructor = require_promise_native_constructor();
      var isCallable = require_is_callable();
      var isForced = require_is_forced();
      var inspectSource = require_inspect_source();
      var wellKnownSymbol = require_well_known_symbol();
      var ENVIRONMENT = require_environment();
      var IS_PURE = require_is_pure();
      var V8_VERSION = require_environment_v8_version();
      var NativePromisePrototype = NativePromiseConstructor && NativePromiseConstructor.prototype;
      var SPECIES = wellKnownSymbol("species");
      var SUBCLASSING = false;
      var NATIVE_PROMISE_REJECTION_EVENT = isCallable(globalThis2.PromiseRejectionEvent);
      var FORCED_PROMISE_CONSTRUCTOR = isForced("Promise", function() {
        var PROMISE_CONSTRUCTOR_SOURCE = inspectSource(NativePromiseConstructor);
        var GLOBAL_CORE_JS_PROMISE = PROMISE_CONSTRUCTOR_SOURCE !== String(NativePromiseConstructor);
        if (!GLOBAL_CORE_JS_PROMISE && V8_VERSION === 66) return true;
        if (IS_PURE && !(NativePromisePrototype["catch"] && NativePromisePrototype["finally"])) return true;
        if (!V8_VERSION || V8_VERSION < 51 || !/native code/.test(PROMISE_CONSTRUCTOR_SOURCE)) {
          var promise = new NativePromiseConstructor(function(resolve) {
            resolve(1);
          });
          var FakePromise = function(exec) {
            exec(function() {
            }, function() {
            });
          };
          var constructor = promise.constructor = {};
          constructor[SPECIES] = FakePromise;
          SUBCLASSING = promise.then(function() {
          }) instanceof FakePromise;
          if (!SUBCLASSING) return true;
        }
        return !GLOBAL_CORE_JS_PROMISE && (ENVIRONMENT === "BROWSER" || ENVIRONMENT === "DENO") && !NATIVE_PROMISE_REJECTION_EVENT;
      });
      module.exports = {
        CONSTRUCTOR: FORCED_PROMISE_CONSTRUCTOR,
        REJECTION_EVENT: NATIVE_PROMISE_REJECTION_EVENT,
        SUBCLASSING
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/new-promise-capability.js
  var require_new_promise_capability = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/new-promise-capability.js"(exports, module) {
      "use strict";
      var aCallable = require_a_callable();
      var $TypeError = TypeError;
      var PromiseCapability = function(C) {
        var resolve, reject;
        this.promise = new C(function($$resolve, $$reject) {
          if (resolve !== void 0 || reject !== void 0) throw new $TypeError("Bad Promise constructor");
          resolve = $$resolve;
          reject = $$reject;
        });
        this.resolve = aCallable(resolve);
        this.reject = aCallable(reject);
      };
      module.exports.f = function(C) {
        return new PromiseCapability(C);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.promise.constructor.js
  var require_es_promise_constructor = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.promise.constructor.js"() {
      "use strict";
      var $ = require_export();
      var IS_PURE = require_is_pure();
      var IS_NODE = require_environment_is_node();
      var globalThis2 = require_global_this();
      var path = require_path();
      var call = require_function_call();
      var defineBuiltIn = require_define_built_in();
      var setPrototypeOf = require_object_set_prototype_of();
      var setToStringTag = require_set_to_string_tag();
      var setSpecies = require_set_species();
      var aCallable = require_a_callable();
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var anInstance = require_an_instance();
      var speciesConstructor = require_species_constructor();
      var task = require_task().set;
      var microtask = require_microtask();
      var hostReportErrors = require_host_report_errors();
      var perform = require_perform();
      var Queue = require_queue();
      var InternalStateModule = require_internal_state();
      var NativePromiseConstructor = require_promise_native_constructor();
      var PromiseConstructorDetection = require_promise_constructor_detection();
      var newPromiseCapabilityModule = require_new_promise_capability();
      var PROMISE = "Promise";
      var FORCED_PROMISE_CONSTRUCTOR = PromiseConstructorDetection.CONSTRUCTOR;
      var NATIVE_PROMISE_REJECTION_EVENT = PromiseConstructorDetection.REJECTION_EVENT;
      var NATIVE_PROMISE_SUBCLASSING = PromiseConstructorDetection.SUBCLASSING;
      var getInternalPromiseState = InternalStateModule.getterFor(PROMISE);
      var setInternalState = InternalStateModule.set;
      var NativePromisePrototype = NativePromiseConstructor && NativePromiseConstructor.prototype;
      var PromiseConstructor = NativePromiseConstructor;
      var PromisePrototype = NativePromisePrototype;
      var TypeError2 = globalThis2.TypeError;
      var document2 = globalThis2.document;
      var process = globalThis2.process;
      var newPromiseCapability = newPromiseCapabilityModule.f;
      var newGenericPromiseCapability = newPromiseCapability;
      var DISPATCH_EVENT = !!(document2 && document2.createEvent && globalThis2.dispatchEvent);
      var UNHANDLED_REJECTION = "unhandledrejection";
      var REJECTION_HANDLED = "rejectionhandled";
      var PENDING = 0;
      var FULFILLED = 1;
      var REJECTED = 2;
      var HANDLED = 1;
      var UNHANDLED = 2;
      var Internal;
      var OwnPromiseCapability;
      var PromiseWrapper;
      var nativeThen;
      var isThenable = function(it) {
        var then;
        return isObject(it) && isCallable(then = it.then) ? then : false;
      };
      var callReaction = function(reaction, state2) {
        var value = state2.value;
        var ok = state2.state === FULFILLED;
        var handler = ok ? reaction.ok : reaction.fail;
        var resolve = reaction.resolve;
        var reject = reaction.reject;
        var domain = reaction.domain;
        var result, then, exited;
        try {
          if (handler) {
            if (!ok) {
              if (state2.rejection === UNHANDLED) onHandleUnhandled(state2);
              state2.rejection = HANDLED;
            }
            if (handler === true) result = value;
            else {
              if (domain) domain.enter();
              result = handler(value);
              if (domain) {
                domain.exit();
                exited = true;
              }
            }
            if (result === reaction.promise) {
              reject(new TypeError2("Promise-chain cycle"));
            } else if (then = isThenable(result)) {
              call(then, result, resolve, reject);
            } else resolve(result);
          } else reject(value);
        } catch (error) {
          if (domain && !exited) domain.exit();
          reject(error);
        }
      };
      var notify = function(state2, isReject) {
        if (state2.notified) return;
        state2.notified = true;
        microtask(function() {
          var reactions = state2.reactions;
          var reaction;
          while (reaction = reactions.get()) {
            callReaction(reaction, state2);
          }
          state2.notified = false;
          if (isReject && !state2.rejection) onUnhandled(state2);
        });
      };
      var dispatchEvent = function(name, promise, reason) {
        var event, handler;
        if (DISPATCH_EVENT) {
          event = document2.createEvent("Event");
          event.promise = promise;
          event.reason = reason;
          event.initEvent(name, false, true);
          globalThis2.dispatchEvent(event);
        } else event = { promise, reason };
        if (!NATIVE_PROMISE_REJECTION_EVENT && (handler = globalThis2["on" + name])) handler(event);
        else if (name === UNHANDLED_REJECTION) hostReportErrors("Unhandled promise rejection", reason);
      };
      var onUnhandled = function(state2) {
        call(task, globalThis2, function() {
          var promise = state2.facade;
          var value = state2.value;
          var IS_UNHANDLED = isUnhandled(state2);
          var result;
          if (IS_UNHANDLED) {
            result = perform(function() {
              if (IS_NODE) {
                process.emit("unhandledRejection", value, promise);
              } else dispatchEvent(UNHANDLED_REJECTION, promise, value);
            });
            state2.rejection = IS_NODE || isUnhandled(state2) ? UNHANDLED : HANDLED;
            if (result.error) throw result.value;
          }
        });
      };
      var isUnhandled = function(state2) {
        return state2.rejection !== HANDLED && !state2.parent;
      };
      var onHandleUnhandled = function(state2) {
        call(task, globalThis2, function() {
          var promise = state2.facade;
          if (IS_NODE) {
            process.emit("rejectionHandled", promise);
          } else dispatchEvent(REJECTION_HANDLED, promise, state2.value);
        });
      };
      var bind = function(fn, state2, unwrap) {
        return function(value) {
          fn(state2, value, unwrap);
        };
      };
      var internalReject = function(state2, value, unwrap) {
        if (state2.done) return;
        state2.done = true;
        if (unwrap) state2 = unwrap;
        state2.value = value;
        state2.state = REJECTED;
        notify(state2, true);
      };
      var internalResolve = function(state2, value, unwrap) {
        if (state2.done) return;
        state2.done = true;
        if (unwrap) state2 = unwrap;
        try {
          if (state2.facade === value) throw new TypeError2("Promise can't be resolved itself");
          var then = isThenable(value);
          if (then) {
            microtask(function() {
              var wrapper = { done: false };
              try {
                call(
                  then,
                  value,
                  bind(internalResolve, wrapper, state2),
                  bind(internalReject, wrapper, state2)
                );
              } catch (error) {
                internalReject(wrapper, error, state2);
              }
            });
          } else {
            state2.value = value;
            state2.state = FULFILLED;
            notify(state2, false);
          }
        } catch (error) {
          internalReject({ done: false }, error, state2);
        }
      };
      if (FORCED_PROMISE_CONSTRUCTOR) {
        PromiseConstructor = function Promise2(executor) {
          anInstance(this, PromisePrototype);
          aCallable(executor);
          call(Internal, this);
          var state2 = getInternalPromiseState(this);
          try {
            executor(bind(internalResolve, state2), bind(internalReject, state2));
          } catch (error) {
            internalReject(state2, error);
          }
        };
        PromisePrototype = PromiseConstructor.prototype;
        Internal = function Promise2(executor) {
          setInternalState(this, {
            type: PROMISE,
            done: false,
            notified: false,
            parent: false,
            reactions: new Queue(),
            rejection: false,
            state: PENDING,
            value: null
          });
        };
        Internal.prototype = defineBuiltIn(PromisePrototype, "then", function then(onFulfilled, onRejected) {
          var state2 = getInternalPromiseState(this);
          var reaction = newPromiseCapability(speciesConstructor(this, PromiseConstructor));
          state2.parent = true;
          reaction.ok = isCallable(onFulfilled) ? onFulfilled : true;
          reaction.fail = isCallable(onRejected) && onRejected;
          reaction.domain = IS_NODE ? process.domain : void 0;
          if (state2.state === PENDING) state2.reactions.add(reaction);
          else microtask(function() {
            callReaction(reaction, state2);
          });
          return reaction.promise;
        });
        OwnPromiseCapability = function() {
          var promise = new Internal();
          var state2 = getInternalPromiseState(promise);
          this.promise = promise;
          this.resolve = bind(internalResolve, state2);
          this.reject = bind(internalReject, state2);
        };
        newPromiseCapabilityModule.f = newPromiseCapability = function(C) {
          return C === PromiseConstructor || C === PromiseWrapper ? new OwnPromiseCapability(C) : newGenericPromiseCapability(C);
        };
        if (!IS_PURE && isCallable(NativePromiseConstructor) && NativePromisePrototype !== Object.prototype) {
          nativeThen = NativePromisePrototype.then;
          if (!NATIVE_PROMISE_SUBCLASSING) {
            defineBuiltIn(NativePromisePrototype, "then", function then(onFulfilled, onRejected) {
              var that = this;
              return new PromiseConstructor(function(resolve, reject) {
                call(nativeThen, that, resolve, reject);
              }).then(onFulfilled, onRejected);
            }, { unsafe: true });
          }
          try {
            delete NativePromisePrototype.constructor;
          } catch (error) {
          }
          if (setPrototypeOf) {
            setPrototypeOf(NativePromisePrototype, PromisePrototype);
          }
        }
      }
      $({ global: true, constructor: true, wrap: true, forced: FORCED_PROMISE_CONSTRUCTOR }, {
        Promise: PromiseConstructor
      });
      PromiseWrapper = path.Promise;
      setToStringTag(PromiseConstructor, PROMISE, false, true);
      setSpecies(PROMISE);
    }
  });

  // tizen/legacy/node_modules/core-js/internals/iterators.js
  var require_iterators = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/iterators.js"(exports, module) {
      "use strict";
      module.exports = Object.create ? /* @__PURE__ */ Object.create(null) : {};
    }
  });

  // tizen/legacy/node_modules/core-js/internals/is-array-iterator-method.js
  var require_is_array_iterator_method = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/is-array-iterator-method.js"(exports, module) {
      "use strict";
      var wellKnownSymbol = require_well_known_symbol();
      var Iterators = require_iterators();
      var ITERATOR = wellKnownSymbol("iterator");
      var ArrayPrototype = Array.prototype;
      module.exports = function(it) {
        return it !== void 0 && (Iterators.Array === it || ArrayPrototype[ITERATOR] === it);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/get-iterator-method-internal.js
  var require_get_iterator_method_internal = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/get-iterator-method-internal.js"(exports, module) {
      "use strict";
      var classof = require_classof_raw();
      var isNullOrUndefined = require_is_null_or_undefined();
      var getMethod = require_get_method();
      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      var ArrayPrototype = Array.prototype;
      module.exports = function(it) {
        if (!isNullOrUndefined(it)) return getMethod(it, ITERATOR) || getMethod(it, "@@iterator") || (classof(it) === "Arguments" ? ArrayPrototype[ITERATOR] : void 0);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/get-iterator-internal.js
  var require_get_iterator_internal = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/get-iterator-internal.js"(exports, module) {
      "use strict";
      var call = require_function_call();
      var isCallable = require_is_callable();
      var anObject = require_an_object();
      var tryToString = require_try_to_string();
      var getIteratorMethod = require_get_iterator_method_internal();
      var $TypeError = TypeError;
      module.exports = function(argument, usingIterator) {
        var iteratorMethod = arguments.length < 2 ? getIteratorMethod(argument) : usingIterator;
        if (isCallable(iteratorMethod)) return anObject(call(iteratorMethod, argument));
        throw new $TypeError(tryToString(argument) + " is not iterable");
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/iterator-close.js
  var require_iterator_close = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/iterator-close.js"(exports, module) {
      "use strict";
      var call = require_function_call();
      var anObject = require_an_object();
      var getMethod = require_get_method();
      module.exports = function(iterator, kind, value) {
        var innerResult, innerError;
        anObject(iterator);
        try {
          innerResult = getMethod(iterator, "return");
          if (!innerResult) {
            if (kind === "throw") throw value;
            return value;
          }
          innerResult = call(innerResult, iterator);
        } catch (error) {
          innerError = true;
          innerResult = error;
        }
        if (kind === "throw") throw value;
        if (innerError) throw innerResult;
        anObject(innerResult);
        return value;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/iterate.js
  var require_iterate = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/iterate.js"(exports, module) {
      "use strict";
      var bind = require_function_bind_context();
      var call = require_function_call();
      var anObject = require_an_object();
      var tryToString = require_try_to_string();
      var isArrayIteratorMethod = require_is_array_iterator_method();
      var lengthOfArrayLike = require_length_of_array_like();
      var isPrototypeOf = require_object_is_prototype_of();
      var getIterator = require_get_iterator_internal();
      var getIteratorMethod = require_get_iterator_method_internal();
      var iteratorClose = require_iterator_close();
      var $TypeError = TypeError;
      var Result = function(stopped, result) {
        this.stopped = stopped;
        this.result = result;
      };
      var ResultPrototype = Result.prototype;
      module.exports = function(iterable, unboundFunction, options) {
        var that = options && options.that;
        var AS_ENTRIES = !!(options && options.AS_ENTRIES);
        var IS_RECORD = !!(options && options.IS_RECORD);
        var IS_ITERATOR = !!(options && options.IS_ITERATOR);
        var INTERRUPTED = !!(options && options.INTERRUPTED);
        var fn = bind(unboundFunction, that);
        var iterator, iterFn, index, length, result, next, step;
        var stop = function(condition) {
          var $iterator = iterator;
          iterator = void 0;
          if ($iterator) iteratorClose($iterator, "normal");
          return new Result(true, condition);
        };
        var callFn = function(value2) {
          if (AS_ENTRIES) {
            anObject(value2);
            return INTERRUPTED ? fn(value2[0], value2[1], stop) : fn(value2[0], value2[1]);
          }
          return INTERRUPTED ? fn(value2, stop) : fn(value2);
        };
        if (IS_RECORD) {
          iterator = iterable.iterator;
        } else if (IS_ITERATOR) {
          iterator = iterable;
        } else {
          iterFn = getIteratorMethod(iterable);
          if (!iterFn) throw new $TypeError(tryToString(iterable) + " is not iterable");
          if (isArrayIteratorMethod(iterFn)) {
            for (index = 0, length = lengthOfArrayLike(iterable); length > index; index++) {
              result = callFn(iterable[index]);
              if (result && isPrototypeOf(ResultPrototype, result)) return result;
            }
            return new Result(false);
          }
          iterator = getIterator(iterable, iterFn);
        }
        next = IS_RECORD ? iterable.next : iterator.next;
        while (!(step = call(next, iterator)).done) {
          var value = step.value;
          try {
            result = callFn(value);
          } catch (error) {
            if (iterator) iteratorClose(iterator, "throw", error);
            else throw error;
          }
          if (typeof result == "object" && result && isPrototypeOf(ResultPrototype, result)) return result;
        }
        return new Result(false);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/check-correctness-of-iteration.js
  var require_check_correctness_of_iteration = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/check-correctness-of-iteration.js"(exports, module) {
      "use strict";
      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      var SAFE_CLOSING = false;
      try {
        called = 0;
        iteratorWithReturn = {
          next: function() {
            return { done: !!called++ };
          },
          "return": function() {
            SAFE_CLOSING = true;
          }
        };
        iteratorWithReturn[ITERATOR] = function() {
          return this;
        };
        Array.from(iteratorWithReturn, function() {
          throw 2;
        });
      } catch (error) {
      }
      var called;
      var iteratorWithReturn;
      module.exports = function(exec, SKIP_CLOSING) {
        try {
          if (!SKIP_CLOSING && !SAFE_CLOSING) return false;
        } catch (error) {
          return false;
        }
        var ITERATION_SUPPORT = false;
        try {
          var object = {};
          object[ITERATOR] = function() {
            return {
              next: function() {
                return { done: ITERATION_SUPPORT = true };
              }
            };
          };
          exec(object);
        } catch (error) {
        }
        return ITERATION_SUPPORT;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/promise-statics-incorrect-iteration.js
  var require_promise_statics_incorrect_iteration = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/promise-statics-incorrect-iteration.js"(exports, module) {
      "use strict";
      var NativePromiseConstructor = require_promise_native_constructor();
      var checkCorrectnessOfIteration = require_check_correctness_of_iteration();
      var FORCED_PROMISE_CONSTRUCTOR = require_promise_constructor_detection().CONSTRUCTOR;
      module.exports = FORCED_PROMISE_CONSTRUCTOR || !checkCorrectnessOfIteration(function(iterable) {
        NativePromiseConstructor.all(iterable).then(void 0, function() {
        });
      });
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.promise.all.js
  var require_es_promise_all = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.promise.all.js"() {
      "use strict";
      var $ = require_export();
      var call = require_function_call();
      var aCallable = require_a_callable();
      var newPromiseCapabilityModule = require_new_promise_capability();
      var perform = require_perform();
      var iterate = require_iterate();
      var PROMISE_STATICS_INCORRECT_ITERATION = require_promise_statics_incorrect_iteration();
      $({ target: "Promise", stat: true, forced: PROMISE_STATICS_INCORRECT_ITERATION }, {
        all: function all(iterable) {
          var C = this;
          var capability = newPromiseCapabilityModule.f(C);
          var resolve = capability.resolve;
          var reject = capability.reject;
          var result = perform(function() {
            var $promiseResolve = aCallable(C.resolve);
            var values = [];
            var counter = 0;
            var remaining = 1;
            iterate(iterable, function(promise) {
              var index = counter++;
              var alreadyCalled = false;
              remaining++;
              call($promiseResolve, C, promise).then(function(value) {
                if (alreadyCalled) return;
                alreadyCalled = true;
                values[index] = value;
                --remaining || resolve(values);
              }, reject);
            });
            --remaining || resolve(values);
          });
          if (result.error) reject(result.value);
          return capability.promise;
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.promise.catch.js
  var require_es_promise_catch = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.promise.catch.js"() {
      "use strict";
      var $ = require_export();
      var IS_PURE = require_is_pure();
      var FORCED_PROMISE_CONSTRUCTOR = require_promise_constructor_detection().CONSTRUCTOR;
      var NativePromiseConstructor = require_promise_native_constructor();
      var getBuiltIn = require_get_built_in();
      var isCallable = require_is_callable();
      var defineBuiltIn = require_define_built_in();
      var NativePromisePrototype = NativePromiseConstructor && NativePromiseConstructor.prototype;
      $({ target: "Promise", proto: true, forced: FORCED_PROMISE_CONSTRUCTOR, real: true }, {
        "catch": function(onRejected) {
          return this.then(void 0, onRejected);
        }
      });
      if (!IS_PURE && isCallable(NativePromiseConstructor)) {
        method = getBuiltIn("Promise").prototype["catch"];
        if (NativePromisePrototype["catch"] !== method) {
          defineBuiltIn(NativePromisePrototype, "catch", method, { unsafe: true });
        }
      }
      var method;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.promise.race.js
  var require_es_promise_race = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.promise.race.js"() {
      "use strict";
      var $ = require_export();
      var call = require_function_call();
      var aCallable = require_a_callable();
      var newPromiseCapabilityModule = require_new_promise_capability();
      var perform = require_perform();
      var iterate = require_iterate();
      var PROMISE_STATICS_INCORRECT_ITERATION = require_promise_statics_incorrect_iteration();
      $({ target: "Promise", stat: true, forced: PROMISE_STATICS_INCORRECT_ITERATION }, {
        race: function race(iterable) {
          var C = this;
          var capability = newPromiseCapabilityModule.f(C);
          var reject = capability.reject;
          var result = perform(function() {
            var $promiseResolve = aCallable(C.resolve);
            iterate(iterable, function(promise) {
              call($promiseResolve, C, promise).then(capability.resolve, reject);
            });
          });
          if (result.error) reject(result.value);
          return capability.promise;
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.promise.reject.js
  var require_es_promise_reject = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.promise.reject.js"() {
      "use strict";
      var $ = require_export();
      var newPromiseCapabilityModule = require_new_promise_capability();
      var FORCED_PROMISE_CONSTRUCTOR = require_promise_constructor_detection().CONSTRUCTOR;
      $({ target: "Promise", stat: true, forced: FORCED_PROMISE_CONSTRUCTOR }, {
        reject: function reject(r) {
          var capability = newPromiseCapabilityModule.f(this);
          var capabilityReject = capability.reject;
          capabilityReject(r);
          return capability.promise;
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/internals/promise-resolve.js
  var require_promise_resolve = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/promise-resolve.js"(exports, module) {
      "use strict";
      var anObject = require_an_object();
      var isObject = require_is_object();
      var newPromiseCapability = require_new_promise_capability();
      module.exports = function(C, x) {
        anObject(C);
        if (isObject(x) && x.constructor === C) return x;
        var promiseCapability = newPromiseCapability.f(C);
        var resolve = promiseCapability.resolve;
        resolve(x);
        return promiseCapability.promise;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.promise.resolve.js
  var require_es_promise_resolve = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.promise.resolve.js"() {
      "use strict";
      var $ = require_export();
      var getBuiltIn = require_get_built_in();
      var IS_PURE = require_is_pure();
      var NativePromiseConstructor = require_promise_native_constructor();
      var FORCED_PROMISE_CONSTRUCTOR = require_promise_constructor_detection().CONSTRUCTOR;
      var promiseResolve = require_promise_resolve();
      var PromiseConstructorWrapper = getBuiltIn("Promise");
      var CHECK_WRAPPER = IS_PURE && !FORCED_PROMISE_CONSTRUCTOR;
      $({ target: "Promise", stat: true, forced: IS_PURE || FORCED_PROMISE_CONSTRUCTOR }, {
        resolve: function resolve(x) {
          return promiseResolve(CHECK_WRAPPER && this === PromiseConstructorWrapper ? NativePromiseConstructor : this, x);
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.promise.js
  var require_es_promise = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.promise.js"() {
      "use strict";
      require_es_promise_constructor();
      require_es_promise_all();
      require_es_promise_catch();
      require_es_promise_race();
      require_es_promise_reject();
      require_es_promise_resolve();
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.promise.finally.js
  var require_es_promise_finally = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.promise.finally.js"() {
      "use strict";
      var $ = require_export();
      var IS_PURE = require_is_pure();
      var NativePromiseConstructor = require_promise_native_constructor();
      var fails = require_fails();
      var getBuiltIn = require_get_built_in();
      var isCallable = require_is_callable();
      var speciesConstructor = require_species_constructor();
      var promiseResolve = require_promise_resolve();
      var defineBuiltIn = require_define_built_in();
      var NativePromisePrototype = NativePromiseConstructor && NativePromiseConstructor.prototype;
      var NON_GENERIC = !!NativePromiseConstructor && fails(function() {
        NativePromisePrototype["finally"].call({ then: function() {
        } }, function() {
        });
      });
      $({ target: "Promise", proto: true, real: true, forced: NON_GENERIC }, {
        "finally": function(onFinally) {
          var C = speciesConstructor(this, getBuiltIn("Promise"));
          var isFunction = isCallable(onFinally);
          return this.then(
            isFunction ? function(x) {
              return promiseResolve(C, onFinally()).then(function() {
                return x;
              });
            } : onFinally,
            isFunction ? function(e) {
              return promiseResolve(C, onFinally()).then(function() {
                throw e;
              });
            } : onFinally
          );
        }
      });
      if (!IS_PURE && isCallable(NativePromiseConstructor)) {
        method = getBuiltIn("Promise").prototype["finally"];
        if (NativePromisePrototype["finally"] !== method) {
          defineBuiltIn(NativePromisePrototype, "finally", method, { unsafe: true });
        }
      }
      var method;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/entry-unbind.js
  var require_entry_unbind = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/entry-unbind.js"(exports, module) {
      "use strict";
      var globalThis2 = require_global_this();
      var uncurryThis = require_function_uncurry_this();
      module.exports = function(CONSTRUCTOR, METHOD) {
        return uncurryThis(globalThis2[CONSTRUCTOR].prototype[METHOD]);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/es/promise/finally.js
  var require_finally = __commonJS({
    "tizen/legacy/node_modules/core-js/es/promise/finally.js"(exports, module) {
      "use strict";
      require_es_object_to_string();
      require_es_promise();
      require_es_promise_finally();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("Promise", "finally");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/promise/finally.js
  var require_finally2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/promise/finally.js"(exports, module) {
      "use strict";
      var parent = require_finally();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-keys.js
  var require_object_keys = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-keys.js"(exports, module) {
      "use strict";
      var internalObjectKeys = require_object_keys_internal();
      var enumBugKeys = require_enum_bug_keys();
      module.exports = Object.keys || function keys(O) {
        return internalObjectKeys(O, enumBugKeys);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-define-properties.js
  var require_object_define_properties = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-define-properties.js"(exports) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var V8_PROTOTYPE_DEFINE_BUG = require_v8_prototype_define_bug();
      var definePropertyModule = require_object_define_property();
      var anObject = require_an_object();
      var toIndexedObject = require_to_indexed_object();
      var objectKeys = require_object_keys();
      exports.f = DESCRIPTORS && !V8_PROTOTYPE_DEFINE_BUG ? Object.defineProperties : function defineProperties(O, Properties) {
        anObject(O);
        var props = toIndexedObject(Properties);
        var keys = objectKeys(Properties);
        var length = keys.length;
        var index = 0;
        var key;
        while (length > index) definePropertyModule.f(O, key = keys[index++], props[key]);
        return O;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-create.js
  var require_object_create = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-create.js"(exports, module) {
      "use strict";
      var anObject = require_an_object();
      var definePropertiesModule = require_object_define_properties();
      var enumBugKeys = require_enum_bug_keys();
      var hiddenKeys = require_hidden_keys();
      var html = require_html();
      var documentCreateElement = require_document_create_element();
      var sharedKey = require_shared_key();
      var GT = ">";
      var LT = "<";
      var PROTOTYPE = "prototype";
      var SCRIPT = "script";
      var IE_PROTO = sharedKey("IE_PROTO");
      var EmptyConstructor = function() {
      };
      var scriptTag = function(content) {
        return LT + SCRIPT + GT + content + LT + "/" + SCRIPT + GT;
      };
      var NullProtoObjectViaActiveX = function(activeXDocument2) {
        activeXDocument2.write(scriptTag(""));
        activeXDocument2.close();
        var temp = activeXDocument2.parentWindow.Object;
        activeXDocument2 = null;
        return temp;
      };
      var NullProtoObjectViaIFrame = function() {
        var iframe = documentCreateElement("iframe");
        var JS = "java" + SCRIPT + ":";
        var iframeDocument;
        iframe.style.display = "none";
        html.appendChild(iframe);
        iframe.src = String(JS);
        iframeDocument = iframe.contentWindow.document;
        iframeDocument.open();
        iframeDocument.write(scriptTag("document.F=Object"));
        iframeDocument.close();
        return iframeDocument.F;
      };
      var activeXDocument;
      var NullProtoObject = function() {
        try {
          activeXDocument = new ActiveXObject("htmlfile");
        } catch (error) {
        }
        NullProtoObject = typeof document != "undefined" ? document.domain && activeXDocument ? NullProtoObjectViaActiveX(activeXDocument) : NullProtoObjectViaIFrame() : NullProtoObjectViaActiveX(activeXDocument);
        var length = enumBugKeys.length;
        while (length--) delete NullProtoObject[PROTOTYPE][enumBugKeys[length]];
        return NullProtoObject();
      };
      hiddenKeys[IE_PROTO] = true;
      module.exports = Object.create || function create(O, Properties) {
        var result;
        if (O !== null) {
          EmptyConstructor[PROTOTYPE] = anObject(O);
          result = new EmptyConstructor();
          EmptyConstructor[PROTOTYPE] = null;
          result[IE_PROTO] = O;
        } else result = NullProtoObject();
        return Properties === void 0 ? result : definePropertiesModule.f(result, Properties);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/add-to-unscopables.js
  var require_add_to_unscopables = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/add-to-unscopables.js"(exports, module) {
      "use strict";
      var wellKnownSymbol = require_well_known_symbol();
      var create = require_object_create();
      var defineProperty = require_object_define_property().f;
      var UNSCOPABLES = wellKnownSymbol("unscopables");
      var ArrayPrototype = Array.prototype;
      if (ArrayPrototype[UNSCOPABLES] === void 0) {
        defineProperty(ArrayPrototype, UNSCOPABLES, {
          configurable: true,
          value: create(null)
        });
      }
      module.exports = function(key) {
        ArrayPrototype[UNSCOPABLES][key] = true;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/correct-prototype-getter.js
  var require_correct_prototype_getter = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/correct-prototype-getter.js"(exports, module) {
      "use strict";
      var fails = require_fails();
      module.exports = !fails(function() {
        function F() {
        }
        F.prototype.constructor = null;
        return Object.getPrototypeOf(new F()) !== F.prototype;
      });
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-get-prototype-of.js
  var require_object_get_prototype_of = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-get-prototype-of.js"(exports, module) {
      "use strict";
      var hasOwn = require_has_own_property();
      var isCallable = require_is_callable();
      var toObject = require_to_object();
      var sharedKey = require_shared_key();
      var CORRECT_PROTOTYPE_GETTER = require_correct_prototype_getter();
      var IE_PROTO = sharedKey("IE_PROTO");
      var $Object = Object;
      var ObjectPrototype = $Object.prototype;
      module.exports = CORRECT_PROTOTYPE_GETTER ? $Object.getPrototypeOf : function(O) {
        var object = toObject(O);
        if (hasOwn(object, IE_PROTO)) return object[IE_PROTO];
        var constructor = object.constructor;
        if (isCallable(constructor) && object instanceof constructor) {
          return constructor.prototype;
        }
        return object instanceof $Object ? ObjectPrototype : null;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/iterators-core.js
  var require_iterators_core = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/iterators-core.js"(exports, module) {
      "use strict";
      var fails = require_fails();
      var isCallable = require_is_callable();
      var isObject = require_is_object();
      var create = require_object_create();
      var getPrototypeOf = require_object_get_prototype_of();
      var defineBuiltIn = require_define_built_in();
      var wellKnownSymbol = require_well_known_symbol();
      var IS_PURE = require_is_pure();
      var ITERATOR = wellKnownSymbol("iterator");
      var BUGGY_SAFARI_ITERATORS = false;
      var IteratorPrototype;
      var PrototypeOfArrayIteratorPrototype;
      var arrayIterator;
      if ([].keys) {
        arrayIterator = [].keys();
        if (!("next" in arrayIterator)) BUGGY_SAFARI_ITERATORS = true;
        else {
          PrototypeOfArrayIteratorPrototype = getPrototypeOf(getPrototypeOf(arrayIterator));
          if (PrototypeOfArrayIteratorPrototype !== Object.prototype) IteratorPrototype = PrototypeOfArrayIteratorPrototype;
        }
      }
      var NEW_ITERATOR_PROTOTYPE = !isObject(IteratorPrototype) || fails(function() {
        var test = {};
        return IteratorPrototype[ITERATOR].call(test) !== test;
      });
      if (NEW_ITERATOR_PROTOTYPE) IteratorPrototype = {};
      else if (IS_PURE) IteratorPrototype = create(IteratorPrototype);
      if (!isCallable(IteratorPrototype[ITERATOR])) {
        defineBuiltIn(IteratorPrototype, ITERATOR, function() {
          return this;
        });
      }
      module.exports = {
        IteratorPrototype,
        BUGGY_SAFARI_ITERATORS
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/iterator-create-constructor.js
  var require_iterator_create_constructor = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/iterator-create-constructor.js"(exports, module) {
      "use strict";
      var IteratorPrototype = require_iterators_core().IteratorPrototype;
      var create = require_object_create();
      var createPropertyDescriptor = require_create_property_descriptor();
      var setToStringTag = require_set_to_string_tag();
      var Iterators = require_iterators();
      var returnThis = function() {
        return this;
      };
      module.exports = function(IteratorConstructor, NAME, next, ENUMERABLE_NEXT) {
        var TO_STRING_TAG = NAME + " Iterator";
        IteratorConstructor.prototype = create(IteratorPrototype, { next: createPropertyDescriptor(+!ENUMERABLE_NEXT, next) });
        setToStringTag(IteratorConstructor, TO_STRING_TAG, false, true);
        Iterators[TO_STRING_TAG] = returnThis;
        return IteratorConstructor;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/iterator-define.js
  var require_iterator_define = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/iterator-define.js"(exports, module) {
      "use strict";
      var $ = require_export();
      var call = require_function_call();
      var IS_PURE = require_is_pure();
      var FunctionName = require_function_name();
      var isCallable = require_is_callable();
      var createIteratorConstructor = require_iterator_create_constructor();
      var getPrototypeOf = require_object_get_prototype_of();
      var setPrototypeOf = require_object_set_prototype_of();
      var setToStringTag = require_set_to_string_tag();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var defineBuiltIn = require_define_built_in();
      var wellKnownSymbol = require_well_known_symbol();
      var Iterators = require_iterators();
      var IteratorsCore = require_iterators_core();
      var PROPER_FUNCTION_NAME = FunctionName.PROPER;
      var CONFIGURABLE_FUNCTION_NAME = FunctionName.CONFIGURABLE;
      var IteratorPrototype = IteratorsCore.IteratorPrototype;
      var BUGGY_SAFARI_ITERATORS = IteratorsCore.BUGGY_SAFARI_ITERATORS;
      var ITERATOR = wellKnownSymbol("iterator");
      var KEYS = "keys";
      var VALUES = "values";
      var ENTRIES = "entries";
      var returnThis = function() {
        return this;
      };
      module.exports = function(Iterable, NAME, IteratorConstructor, next, DEFAULT, IS_SET, FORCED) {
        createIteratorConstructor(IteratorConstructor, NAME, next);
        var getIterationMethod = function(KIND) {
          if (KIND === DEFAULT && defaultIterator) return defaultIterator;
          if (!BUGGY_SAFARI_ITERATORS && KIND && KIND in IterablePrototype) return IterablePrototype[KIND];
          switch (KIND) {
            case KEYS:
              return function keys() {
                return new IteratorConstructor(this, KIND);
              };
            case VALUES:
              return function values() {
                return new IteratorConstructor(this, KIND);
              };
            case ENTRIES:
              return function entries() {
                return new IteratorConstructor(this, KIND);
              };
          }
          return function() {
            return new IteratorConstructor(this);
          };
        };
        var TO_STRING_TAG = NAME + " Iterator";
        var INCORRECT_VALUES_NAME = false;
        var IterablePrototype = Iterable.prototype;
        var nativeIterator = IterablePrototype[ITERATOR] || IterablePrototype["@@iterator"] || DEFAULT && IterablePrototype[DEFAULT];
        var defaultIterator = !BUGGY_SAFARI_ITERATORS && nativeIterator || getIterationMethod(DEFAULT);
        var anyNativeIterator = NAME === "Array" ? IterablePrototype.entries || nativeIterator : nativeIterator;
        var CurrentIteratorPrototype, methods, KEY;
        if (anyNativeIterator) {
          CurrentIteratorPrototype = getPrototypeOf(anyNativeIterator.call(new Iterable()));
          if (CurrentIteratorPrototype !== Object.prototype && CurrentIteratorPrototype.next) {
            if (!IS_PURE && getPrototypeOf(CurrentIteratorPrototype) !== IteratorPrototype) {
              if (setPrototypeOf) {
                setPrototypeOf(CurrentIteratorPrototype, IteratorPrototype);
              } else if (!isCallable(CurrentIteratorPrototype[ITERATOR])) {
                defineBuiltIn(CurrentIteratorPrototype, ITERATOR, returnThis);
              }
            }
            setToStringTag(CurrentIteratorPrototype, TO_STRING_TAG, true, true);
            if (IS_PURE) Iterators[TO_STRING_TAG] = returnThis;
          }
        }
        if (PROPER_FUNCTION_NAME && DEFAULT === VALUES && nativeIterator && nativeIterator.name !== VALUES) {
          if (!IS_PURE && CONFIGURABLE_FUNCTION_NAME) {
            createNonEnumerableProperty(IterablePrototype, "name", VALUES);
          } else {
            INCORRECT_VALUES_NAME = true;
            defaultIterator = function values() {
              return call(nativeIterator, this);
            };
          }
        }
        if (DEFAULT) {
          methods = {
            values: getIterationMethod(VALUES),
            keys: IS_SET ? defaultIterator : getIterationMethod(KEYS),
            entries: getIterationMethod(ENTRIES)
          };
          if (FORCED) for (KEY in methods) {
            if (BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME || !(KEY in IterablePrototype)) {
              defineBuiltIn(IterablePrototype, KEY, methods[KEY]);
            }
          }
          else $({ target: NAME, proto: true, forced: BUGGY_SAFARI_ITERATORS || INCORRECT_VALUES_NAME }, methods);
        }
        if ((!IS_PURE || FORCED) && IterablePrototype[ITERATOR] !== defaultIterator) {
          defineBuiltIn(IterablePrototype, ITERATOR, defaultIterator, { name: DEFAULT });
        }
        Iterators[NAME] = defaultIterator;
        return methods;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/create-iter-result-object.js
  var require_create_iter_result_object = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/create-iter-result-object.js"(exports, module) {
      "use strict";
      module.exports = function(value, done) {
        return { value, done };
      };
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.array.iterator.js
  var require_es_array_iterator = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.array.iterator.js"(exports, module) {
      "use strict";
      var toIndexedObject = require_to_indexed_object();
      var addToUnscopables = require_add_to_unscopables();
      var Iterators = require_iterators();
      var InternalStateModule = require_internal_state();
      var defineProperty = require_object_define_property().f;
      var defineIterator = require_iterator_define();
      var createIterResultObject = require_create_iter_result_object();
      var IS_PURE = require_is_pure();
      var DESCRIPTORS = require_descriptors();
      var ARRAY_ITERATOR = "Array Iterator";
      var setInternalState = InternalStateModule.set;
      var getInternalState = InternalStateModule.getterFor(ARRAY_ITERATOR);
      module.exports = defineIterator(Array, "Array", function(iterated, kind) {
        setInternalState(this, {
          type: ARRAY_ITERATOR,
          target: toIndexedObject(iterated),
          // target
          index: 0,
          // next index
          kind
          // kind
        });
      }, function() {
        var state2 = getInternalState(this);
        var target = state2.target;
        var index = state2.index++;
        if (!target || index >= target.length) {
          state2.target = null;
          return createIterResultObject(void 0, true);
        }
        switch (state2.kind) {
          case "keys":
            return createIterResultObject(index, false);
          case "values":
            return createIterResultObject(target[index], false);
        }
        return createIterResultObject([index, target[index]], false);
      }, "values");
      var values = Iterators.Arguments = Iterators.Array;
      addToUnscopables("keys");
      addToUnscopables("values");
      addToUnscopables("entries");
      if (!IS_PURE && DESCRIPTORS && values.name !== "values") try {
        defineProperty(values, "name", { value: "values" });
      } catch (error) {
      }
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.promise.all-settled.js
  var require_es_promise_all_settled = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.promise.all-settled.js"() {
      "use strict";
      var $ = require_export();
      var call = require_function_call();
      var aCallable = require_a_callable();
      var newPromiseCapabilityModule = require_new_promise_capability();
      var perform = require_perform();
      var iterate = require_iterate();
      var PROMISE_STATICS_INCORRECT_ITERATION = require_promise_statics_incorrect_iteration();
      $({ target: "Promise", stat: true, forced: PROMISE_STATICS_INCORRECT_ITERATION }, {
        allSettled: function allSettled(iterable) {
          var C = this;
          var capability = newPromiseCapabilityModule.f(C);
          var resolve = capability.resolve;
          var reject = capability.reject;
          var result = perform(function() {
            var promiseResolve = aCallable(C.resolve);
            var values = [];
            var counter = 0;
            var remaining = 1;
            iterate(iterable, function(promise) {
              var index = counter++;
              var alreadyCalled = false;
              remaining++;
              call(promiseResolve, C, promise).then(function(value) {
                if (alreadyCalled) return;
                alreadyCalled = true;
                values[index] = { status: "fulfilled", value };
                --remaining || resolve(values);
              }, function(error) {
                if (alreadyCalled) return;
                alreadyCalled = true;
                values[index] = { status: "rejected", reason: error };
                --remaining || resolve(values);
              });
            });
            --remaining || resolve(values);
          });
          if (result.error) reject(result.value);
          return capability.promise;
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/internals/to-string.js
  var require_to_string = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/to-string.js"(exports, module) {
      "use strict";
      var classof = require_classof();
      var $String = String;
      module.exports = function(argument) {
        if (classof(argument) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
        return $String(argument);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/string-multibyte.js
  var require_string_multibyte = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/string-multibyte.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var toString = require_to_string();
      var requireObjectCoercible = require_require_object_coercible();
      var charAt = uncurryThis("".charAt);
      var charCodeAt = uncurryThis("".charCodeAt);
      var stringSlice = uncurryThis("".slice);
      var createMethod = function(CONVERT_TO_STRING) {
        return function($this, pos) {
          var S = toString(requireObjectCoercible($this));
          var position = toIntegerOrInfinity(pos);
          var size = S.length;
          var first, second;
          if (position < 0 || position >= size) return CONVERT_TO_STRING ? "" : void 0;
          first = charCodeAt(S, position);
          return first < 55296 || first > 56319 || position + 1 === size || (second = charCodeAt(S, position + 1)) < 56320 || second > 57343 ? CONVERT_TO_STRING ? charAt(S, position) : first : CONVERT_TO_STRING ? stringSlice(S, position, position + 2) : (first - 55296 << 10) + (second - 56320) + 65536;
        };
      };
      module.exports = {
        // `String.prototype.codePointAt` method
        // https://tc39.es/ecma262/#sec-string.prototype.codepointat
        codeAt: createMethod(false),
        // `String.prototype.at` method
        // https://github.com/mathiasbynens/String.prototype.at
        charAt: createMethod(true)
      };
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.string.iterator.js
  var require_es_string_iterator = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.string.iterator.js"() {
      "use strict";
      var charAt = require_string_multibyte().charAt;
      var toString = require_to_string();
      var InternalStateModule = require_internal_state();
      var defineIterator = require_iterator_define();
      var createIterResultObject = require_create_iter_result_object();
      var STRING_ITERATOR = "String Iterator";
      var setInternalState = InternalStateModule.set;
      var getInternalState = InternalStateModule.getterFor(STRING_ITERATOR);
      defineIterator(String, "String", function(iterated) {
        setInternalState(this, {
          type: STRING_ITERATOR,
          string: toString(iterated),
          index: 0
        });
      }, function next() {
        var state2 = getInternalState(this);
        var string = state2.string;
        var index = state2.index;
        var point;
        if (index >= string.length) return createIterResultObject(void 0, true);
        point = charAt(string, index);
        state2.index += point.length;
        return createIterResultObject(point, false);
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/promise/all-settled.js
  var require_all_settled = __commonJS({
    "tizen/legacy/node_modules/core-js/es/promise/all-settled.js"(exports, module) {
      "use strict";
      require_es_array_iterator();
      require_es_object_to_string();
      require_es_promise();
      require_es_promise_all_settled();
      require_es_string_iterator();
      var call = require_function_call();
      var isCallable = require_is_callable();
      var path = require_path();
      var Promise2 = path.Promise;
      var $allSettled = Promise2.allSettled;
      module.exports = function allSettled(iterable) {
        return call($allSettled, isCallable(this) ? this : Promise2, iterable);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/dom-iterables.js
  var require_dom_iterables = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/dom-iterables.js"(exports, module) {
      "use strict";
      module.exports = {
        CSSRuleList: 0,
        CSSStyleDeclaration: 0,
        CSSValueList: 0,
        ClientRectList: 0,
        DOMRectList: 0,
        DOMStringList: 0,
        DOMTokenList: 1,
        DataTransferItemList: 0,
        FileList: 0,
        HTMLAllCollection: 0,
        HTMLCollection: 0,
        HTMLFormElement: 0,
        HTMLSelectElement: 0,
        MediaList: 0,
        MimeTypeArray: 0,
        NamedNodeMap: 0,
        NodeList: 1,
        PaintRequestList: 0,
        Plugin: 0,
        PluginArray: 0,
        SVGLengthList: 0,
        SVGNumberList: 0,
        SVGPathSegList: 0,
        SVGPointList: 0,
        SVGStringList: 0,
        SVGTransformList: 0,
        SourceBufferList: 0,
        StyleSheetList: 0,
        TextTrackCueList: 0,
        TextTrackList: 0,
        TouchList: 0
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/dom-token-list-prototype.js
  var require_dom_token_list_prototype = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/dom-token-list-prototype.js"(exports, module) {
      "use strict";
      var documentCreateElement = require_document_create_element();
      var classList = documentCreateElement("span").classList;
      var DOMTokenListPrototype = classList && classList.constructor && classList.constructor.prototype;
      module.exports = DOMTokenListPrototype === Object.prototype ? void 0 : DOMTokenListPrototype;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/web.dom-collections.iterator.js
  var require_web_dom_collections_iterator = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/web.dom-collections.iterator.js"() {
      "use strict";
      var globalThis2 = require_global_this();
      var DOMIterables = require_dom_iterables();
      var DOMTokenListPrototype = require_dom_token_list_prototype();
      var ArrayIteratorMethods = require_es_array_iterator();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var setToStringTag = require_set_to_string_tag();
      var wellKnownSymbol = require_well_known_symbol();
      var ITERATOR = wellKnownSymbol("iterator");
      var ArrayValues = ArrayIteratorMethods.values;
      var handlePrototype = function(CollectionPrototype, COLLECTION_NAME2) {
        if (CollectionPrototype) {
          if (CollectionPrototype[ITERATOR] !== ArrayValues) try {
            createNonEnumerableProperty(CollectionPrototype, ITERATOR, ArrayValues);
          } catch (error) {
            CollectionPrototype[ITERATOR] = ArrayValues;
          }
          setToStringTag(CollectionPrototype, COLLECTION_NAME2, true);
          if (DOMIterables[COLLECTION_NAME2]) for (var METHOD_NAME in ArrayIteratorMethods) {
            if (CollectionPrototype[METHOD_NAME] !== ArrayIteratorMethods[METHOD_NAME]) try {
              createNonEnumerableProperty(CollectionPrototype, METHOD_NAME, ArrayIteratorMethods[METHOD_NAME]);
            } catch (error) {
              CollectionPrototype[METHOD_NAME] = ArrayIteratorMethods[METHOD_NAME];
            }
          }
        }
      };
      for (COLLECTION_NAME in DOMIterables) {
        handlePrototype(globalThis2[COLLECTION_NAME] && globalThis2[COLLECTION_NAME].prototype, COLLECTION_NAME);
      }
      var COLLECTION_NAME;
      handlePrototype(DOMTokenListPrototype, "DOMTokenList");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/promise/all-settled.js
  var require_all_settled2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/promise/all-settled.js"(exports, module) {
      "use strict";
      var parent = require_all_settled();
      require_web_dom_collections_iterator();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/install-error-cause.js
  var require_install_error_cause = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/install-error-cause.js"(exports, module) {
      "use strict";
      var isObject = require_is_object();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      module.exports = function(O, options) {
        if (isObject(options) && "cause" in options) {
          createNonEnumerableProperty(O, "cause", options.cause);
        }
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/error-stack-clear.js
  var require_error_stack_clear = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/error-stack-clear.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var $Error = Error;
      var replace = uncurryThis("".replace);
      var TEST = (function(arg) {
        return String(new $Error(arg).stack);
      })("zxcasd");
      var V8_OR_CHAKRA_STACK_ENTRY = /\n\s*at [^:]*:[^\n]*/;
      var IS_V8_OR_CHAKRA_STACK = V8_OR_CHAKRA_STACK_ENTRY.test(TEST);
      module.exports = function(stack, dropEntries) {
        if (IS_V8_OR_CHAKRA_STACK && typeof stack == "string" && !$Error.prepareStackTrace) {
          while (dropEntries--) stack = replace(stack, V8_OR_CHAKRA_STACK_ENTRY, "");
        }
        return stack;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/error-stack-installable.js
  var require_error_stack_installable = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/error-stack-installable.js"(exports, module) {
      "use strict";
      var fails = require_fails();
      var createPropertyDescriptor = require_create_property_descriptor();
      module.exports = !fails(function() {
        var error = new Error("a");
        if (!("stack" in error)) return true;
        Object.defineProperty(error, "stack", createPropertyDescriptor(1, 7));
        return error.stack !== 7;
      });
    }
  });

  // tizen/legacy/node_modules/core-js/internals/error-stack-install.js
  var require_error_stack_install = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/error-stack-install.js"(exports, module) {
      "use strict";
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var clearErrorStack = require_error_stack_clear();
      var ERROR_STACK_INSTALLABLE = require_error_stack_installable();
      var captureStackTrace = Error.captureStackTrace;
      module.exports = function(error, C, stack, dropEntries) {
        if (ERROR_STACK_INSTALLABLE) {
          if (captureStackTrace) captureStackTrace(error, C);
          else createNonEnumerableProperty(error, "stack", clearErrorStack(stack, dropEntries));
        }
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/normalize-string-argument.js
  var require_normalize_string_argument = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/normalize-string-argument.js"(exports, module) {
      "use strict";
      var toString = require_to_string();
      module.exports = function(argument, $default) {
        return argument === void 0 ? arguments.length < 2 ? "" : $default : toString(argument);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.aggregate-error.constructor.js
  var require_es_aggregate_error_constructor = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.aggregate-error.constructor.js"() {
      "use strict";
      var $ = require_export();
      var isPrototypeOf = require_object_is_prototype_of();
      var getPrototypeOf = require_object_get_prototype_of();
      var setPrototypeOf = require_object_set_prototype_of();
      var copyConstructorProperties = require_copy_constructor_properties();
      var create = require_object_create();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var createPropertyDescriptor = require_create_property_descriptor();
      var installErrorCause = require_install_error_cause();
      var installErrorStack = require_error_stack_install();
      var iterate = require_iterate();
      var normalizeStringArgument = require_normalize_string_argument();
      var wellKnownSymbol = require_well_known_symbol();
      var TO_STRING_TAG = wellKnownSymbol("toStringTag");
      var $Error = Error;
      var push = [].push;
      var $AggregateError = function AggregateError(errors, message) {
        var isInstance = isPrototypeOf(AggregateErrorPrototype, this);
        var that;
        if (setPrototypeOf) {
          that = setPrototypeOf(new $Error(), isInstance ? getPrototypeOf(this) : AggregateErrorPrototype);
        } else {
          that = isInstance ? this : create(AggregateErrorPrototype);
          createNonEnumerableProperty(that, TO_STRING_TAG, "Error");
        }
        if (message !== void 0) createNonEnumerableProperty(that, "message", normalizeStringArgument(message));
        installErrorStack(that, $AggregateError, that.stack, 1);
        if (arguments.length > 2) installErrorCause(that, arguments[2]);
        var errorsArray = [];
        iterate(errors, push, { that: errorsArray });
        createNonEnumerableProperty(that, "errors", errorsArray);
        return that;
      };
      if (setPrototypeOf) setPrototypeOf($AggregateError, $Error);
      else copyConstructorProperties($AggregateError, $Error, { name: true });
      var AggregateErrorPrototype = $AggregateError.prototype = create($Error.prototype, {
        constructor: createPropertyDescriptor(1, $AggregateError),
        message: createPropertyDescriptor(1, ""),
        name: createPropertyDescriptor(1, "AggregateError")
      });
      $({ global: true, constructor: true, arity: 2 }, {
        AggregateError: $AggregateError
      });
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.aggregate-error.js
  var require_es_aggregate_error = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.aggregate-error.js"() {
      "use strict";
      require_es_aggregate_error_constructor();
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.promise.any.js
  var require_es_promise_any = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.promise.any.js"() {
      "use strict";
      var $ = require_export();
      var call = require_function_call();
      var aCallable = require_a_callable();
      var getBuiltIn = require_get_built_in();
      var newPromiseCapabilityModule = require_new_promise_capability();
      var perform = require_perform();
      var iterate = require_iterate();
      var PROMISE_STATICS_INCORRECT_ITERATION = require_promise_statics_incorrect_iteration();
      var PROMISE_ANY_ERROR = "No one promise resolved";
      $({ target: "Promise", stat: true, forced: PROMISE_STATICS_INCORRECT_ITERATION }, {
        any: function any(iterable) {
          var C = this;
          var AggregateError = getBuiltIn("AggregateError");
          var capability = newPromiseCapabilityModule.f(C);
          var resolve = capability.resolve;
          var reject = capability.reject;
          var result = perform(function() {
            var promiseResolve = aCallable(C.resolve);
            var errors = [];
            var counter = 0;
            var remaining = 1;
            var alreadyResolved = false;
            iterate(iterable, function(promise) {
              var index = counter++;
              var alreadyRejected = false;
              remaining++;
              call(promiseResolve, C, promise).then(function(value) {
                if (alreadyRejected || alreadyResolved) return;
                alreadyResolved = true;
                resolve(value);
              }, function(error) {
                if (alreadyRejected || alreadyResolved) return;
                alreadyRejected = true;
                errors[index] = error;
                --remaining || reject(new AggregateError(errors, PROMISE_ANY_ERROR));
              });
            });
            --remaining || reject(new AggregateError(errors, PROMISE_ANY_ERROR));
          });
          if (result.error) reject(result.value);
          return capability.promise;
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/promise/any.js
  var require_any = __commonJS({
    "tizen/legacy/node_modules/core-js/es/promise/any.js"(exports, module) {
      "use strict";
      require_es_aggregate_error();
      require_es_array_iterator();
      require_es_object_to_string();
      require_es_promise();
      require_es_promise_any();
      require_es_string_iterator();
      var call = require_function_call();
      var isCallable = require_is_callable();
      var path = require_path();
      var Promise2 = path.Promise;
      var $any = Promise2.any;
      module.exports = function any(iterable) {
        return call($any, isCallable(this) ? this : Promise2, iterable);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/stable/promise/any.js
  var require_any2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/promise/any.js"(exports, module) {
      "use strict";
      var parent = require_any();
      require_web_dom_collections_iterator();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/is-array.js
  var require_is_array = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/is-array.js"(exports, module) {
      "use strict";
      var classof = require_classof_raw();
      module.exports = Array.isArray || function isArray(argument) {
        return classof(argument) === "Array";
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/does-not-exceed-safe-integer.js
  var require_does_not_exceed_safe_integer = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/does-not-exceed-safe-integer.js"(exports, module) {
      "use strict";
      var $TypeError = TypeError;
      var MAX_SAFE_INTEGER = 9007199254740991;
      module.exports = function(it) {
        if (it > MAX_SAFE_INTEGER) throw new $TypeError("Maximum allowed index exceeded");
        return it;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/create-property.js
  var require_create_property = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/create-property.js"(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var definePropertyModule = require_object_define_property();
      var createPropertyDescriptor = require_create_property_descriptor();
      module.exports = function(object, key, value) {
        if (DESCRIPTORS) definePropertyModule.f(object, key, createPropertyDescriptor(0, value));
        else object[key] = value;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/flatten-into-array.js
  var require_flatten_into_array = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/flatten-into-array.js"(exports, module) {
      "use strict";
      var isArray = require_is_array();
      var lengthOfArrayLike = require_length_of_array_like();
      var doesNotExceedSafeInteger = require_does_not_exceed_safe_integer();
      var bind = require_function_bind_context();
      var createProperty = require_create_property();
      var flattenIntoArray = function(target, original, source, sourceLen, start, depth, mapper, thisArg) {
        var targetIndex = start;
        var sourceIndex = 0;
        var mapFn = mapper ? bind(mapper, thisArg) : false;
        var element, elementLen;
        while (sourceIndex < sourceLen) {
          if (sourceIndex in source) {
            element = mapFn ? mapFn(source[sourceIndex], sourceIndex, original) : source[sourceIndex];
            if (depth > 0 && isArray(element)) {
              elementLen = lengthOfArrayLike(element);
              targetIndex = flattenIntoArray(target, original, element, elementLen, targetIndex, depth - 1) - 1;
            } else {
              doesNotExceedSafeInteger(targetIndex + 1);
              createProperty(target, targetIndex, element);
            }
            targetIndex++;
          }
          sourceIndex++;
        }
        return targetIndex;
      };
      module.exports = flattenIntoArray;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/array-species-constructor.js
  var require_array_species_constructor = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/array-species-constructor.js"(exports, module) {
      "use strict";
      var isArray = require_is_array();
      var isConstructor = require_is_constructor();
      var isObject = require_is_object();
      var wellKnownSymbol = require_well_known_symbol();
      var SPECIES = wellKnownSymbol("species");
      var $Array = Array;
      module.exports = function(originalArray) {
        var C;
        if (isArray(originalArray)) {
          C = originalArray.constructor;
          if (isConstructor(C) && (C === $Array || isArray(C.prototype))) C = void 0;
          else if (isObject(C)) {
            C = C[SPECIES];
            if (C === null) C = void 0;
          }
        }
        return C === void 0 ? $Array : C;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/array-species-create.js
  var require_array_species_create = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/array-species-create.js"(exports, module) {
      "use strict";
      var arraySpeciesConstructor = require_array_species_constructor();
      module.exports = function(originalArray, length) {
        return new (arraySpeciesConstructor(originalArray))(length === 0 ? 0 : length);
      };
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.array.flat.js
  var require_es_array_flat = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.array.flat.js"() {
      "use strict";
      var $ = require_export();
      var flattenIntoArray = require_flatten_into_array();
      var toObject = require_to_object();
      var lengthOfArrayLike = require_length_of_array_like();
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var arraySpeciesCreate = require_array_species_create();
      $({ target: "Array", proto: true }, {
        flat: function flat() {
          var depthArg = arguments.length ? arguments[0] : void 0;
          var O = toObject(this);
          var sourceLen = lengthOfArrayLike(O);
          var depthNum = depthArg === void 0 ? 1 : toIntegerOrInfinity(depthArg);
          var A = arraySpeciesCreate(O, 0);
          flattenIntoArray(A, O, O, sourceLen, 0, depthNum);
          return A;
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.array.unscopables.flat.js
  var require_es_array_unscopables_flat = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.array.unscopables.flat.js"() {
      "use strict";
      var addToUnscopables = require_add_to_unscopables();
      addToUnscopables("flat");
    }
  });

  // tizen/legacy/node_modules/core-js/es/array/flat.js
  var require_flat = __commonJS({
    "tizen/legacy/node_modules/core-js/es/array/flat.js"(exports, module) {
      "use strict";
      require_es_array_flat();
      require_es_array_unscopables_flat();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("Array", "flat");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/array/flat.js
  var require_flat2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/array/flat.js"(exports, module) {
      "use strict";
      var parent = require_flat();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.array.flat-map.js
  var require_es_array_flat_map = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.array.flat-map.js"() {
      "use strict";
      var $ = require_export();
      var flattenIntoArray = require_flatten_into_array();
      var aCallable = require_a_callable();
      var toObject = require_to_object();
      var lengthOfArrayLike = require_length_of_array_like();
      var arraySpeciesCreate = require_array_species_create();
      $({ target: "Array", proto: true }, {
        flatMap: function flatMap(callbackfn) {
          var O = toObject(this);
          var sourceLen = lengthOfArrayLike(O);
          var A;
          aCallable(callbackfn);
          A = arraySpeciesCreate(O, 0);
          flattenIntoArray(A, O, O, sourceLen, 0, 1, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
          return A;
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.array.unscopables.flat-map.js
  var require_es_array_unscopables_flat_map = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.array.unscopables.flat-map.js"() {
      "use strict";
      var addToUnscopables = require_add_to_unscopables();
      addToUnscopables("flatMap");
    }
  });

  // tizen/legacy/node_modules/core-js/es/array/flat-map.js
  var require_flat_map = __commonJS({
    "tizen/legacy/node_modules/core-js/es/array/flat-map.js"(exports, module) {
      "use strict";
      require_es_array_flat_map();
      require_es_array_unscopables_flat_map();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("Array", "flatMap");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/array/flat-map.js
  var require_flat_map2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/array/flat-map.js"(exports, module) {
      "use strict";
      var parent = require_flat_map();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.array.at.js
  var require_es_array_at = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.array.at.js"() {
      "use strict";
      var $ = require_export();
      var toObject = require_to_object();
      var lengthOfArrayLike = require_length_of_array_like();
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var addToUnscopables = require_add_to_unscopables();
      $({ target: "Array", proto: true }, {
        at: function at(index) {
          var O = toObject(this);
          var len = lengthOfArrayLike(O);
          var relativeIndex = toIntegerOrInfinity(index);
          var k = relativeIndex >= 0 ? relativeIndex : len + relativeIndex;
          return k < 0 || k >= len ? void 0 : O[k];
        }
      });
      addToUnscopables("at");
    }
  });

  // tizen/legacy/node_modules/core-js/es/array/at.js
  var require_at = __commonJS({
    "tizen/legacy/node_modules/core-js/es/array/at.js"(exports, module) {
      "use strict";
      require_es_array_at();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("Array", "at");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/array/at.js
  var require_at2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/array/at.js"(exports, module) {
      "use strict";
      var parent = require_at();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.array.includes.js
  var require_es_array_includes = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.array.includes.js"() {
      "use strict";
      var $ = require_export();
      var $includes = require_array_includes().includes;
      var fails = require_fails();
      var addToUnscopables = require_add_to_unscopables();
      var BROKEN_ON_SPARSE = fails(function() {
        return !Array(1).includes();
      });
      var BROKEN_ON_SPARSE_WITH_FROM_INDEX = fails(function() {
        return [, 1].includes(void 0, 1);
      });
      $({ target: "Array", proto: true, forced: BROKEN_ON_SPARSE || BROKEN_ON_SPARSE_WITH_FROM_INDEX }, {
        includes: function includes(el) {
          return $includes(this, el, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
      addToUnscopables("includes");
    }
  });

  // tizen/legacy/node_modules/core-js/es/array/includes.js
  var require_includes = __commonJS({
    "tizen/legacy/node_modules/core-js/es/array/includes.js"(exports, module) {
      "use strict";
      require_es_array_includes();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("Array", "includes");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/array/includes.js
  var require_includes2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/array/includes.js"(exports, module) {
      "use strict";
      var parent = require_includes();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/array-iteration-from-last.js
  var require_array_iteration_from_last = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/array-iteration-from-last.js"(exports, module) {
      "use strict";
      var bind = require_function_bind_context();
      var IndexedObject = require_indexed_object();
      var toObject = require_to_object();
      var lengthOfArrayLike = require_length_of_array_like();
      var createMethod = function(TYPE) {
        var IS_FIND_LAST_INDEX = TYPE === 1;
        return function($this, callbackfn, that) {
          var O = toObject($this);
          var self2 = IndexedObject(O);
          var index = lengthOfArrayLike(self2);
          var boundFunction = bind(callbackfn, that);
          var value, result;
          while (index-- > 0) {
            value = self2[index];
            result = boundFunction(value, index, O);
            if (result) switch (TYPE) {
              case 0:
                return value;
              // findLast
              case 1:
                return index;
            }
          }
          return IS_FIND_LAST_INDEX ? -1 : void 0;
        };
      };
      module.exports = {
        // `Array.prototype.findLast` method
        // https://github.com/tc39/proposal-array-find-from-last
        findLast: createMethod(0),
        // `Array.prototype.findLastIndex` method
        // https://github.com/tc39/proposal-array-find-from-last
        findLastIndex: createMethod(1)
      };
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.array.find-last.js
  var require_es_array_find_last = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.array.find-last.js"() {
      "use strict";
      var $ = require_export();
      var $findLast = require_array_iteration_from_last().findLast;
      var addToUnscopables = require_add_to_unscopables();
      $({ target: "Array", proto: true }, {
        findLast: function findLast(callbackfn) {
          return $findLast(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
      addToUnscopables("findLast");
    }
  });

  // tizen/legacy/node_modules/core-js/es/array/find-last.js
  var require_find_last = __commonJS({
    "tizen/legacy/node_modules/core-js/es/array/find-last.js"(exports, module) {
      "use strict";
      require_es_array_find_last();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("Array", "findLast");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/array/find-last.js
  var require_find_last2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/array/find-last.js"(exports, module) {
      "use strict";
      module.exports = require_find_last();
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.array.find-last-index.js
  var require_es_array_find_last_index = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.array.find-last-index.js"() {
      "use strict";
      var $ = require_export();
      var $findLastIndex = require_array_iteration_from_last().findLastIndex;
      var addToUnscopables = require_add_to_unscopables();
      $({ target: "Array", proto: true }, {
        findLastIndex: function findLastIndex(callbackfn) {
          return $findLastIndex(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
      addToUnscopables("findLastIndex");
    }
  });

  // tizen/legacy/node_modules/core-js/es/array/find-last-index.js
  var require_find_last_index = __commonJS({
    "tizen/legacy/node_modules/core-js/es/array/find-last-index.js"(exports, module) {
      "use strict";
      require_es_array_find_last_index();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("Array", "findLastIndex");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/array/find-last-index.js
  var require_find_last_index2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/array/find-last-index.js"(exports, module) {
      "use strict";
      module.exports = require_find_last_index();
    }
  });

  // tizen/legacy/node_modules/core-js/es/array/iterator.js
  var require_iterator = __commonJS({
    "tizen/legacy/node_modules/core-js/es/array/iterator.js"(exports, module) {
      "use strict";
      require_es_array_iterator();
      require_es_object_to_string();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("Array", "values");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/array/iterator.js
  var require_iterator2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/array/iterator.js"(exports, module) {
      "use strict";
      var parent = require_iterator();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/delete-property-or-throw.js
  var require_delete_property_or_throw = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/delete-property-or-throw.js"(exports, module) {
      "use strict";
      var tryToString = require_try_to_string();
      var $TypeError = TypeError;
      module.exports = function(O, P) {
        if (!delete O[P]) throw new $TypeError("Cannot delete property " + tryToString(P) + " of " + tryToString(O));
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/array-sort.js
  var require_array_sort = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/array-sort.js"(exports, module) {
      "use strict";
      var arraySlice = require_array_slice();
      var floor = Math.floor;
      var sort = function(array, comparefn) {
        var length = array.length;
        if (length < 8) {
          var i = 1;
          var element, j;
          while (i < length) {
            j = i;
            element = array[i];
            while (j && comparefn(array[j - 1], element) > 0) {
              array[j] = array[--j];
            }
            if (j !== i++) array[j] = element;
          }
        } else {
          var middle = floor(length / 2);
          var left = sort(arraySlice(array, 0, middle), comparefn);
          var right = sort(arraySlice(array, middle), comparefn);
          var llength = left.length;
          var rlength = right.length;
          var lindex = 0;
          var rindex = 0;
          while (lindex < llength || rindex < rlength) {
            array[lindex + rindex] = lindex < llength && rindex < rlength ? comparefn(left[lindex], right[rindex]) <= 0 ? left[lindex++] : right[rindex++] : lindex < llength ? left[lindex++] : right[rindex++];
          }
        }
        return array;
      };
      module.exports = sort;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/array-method-is-strict.js
  var require_array_method_is_strict = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/array-method-is-strict.js"(exports, module) {
      "use strict";
      var fails = require_fails();
      module.exports = function(METHOD_NAME, argument) {
        var method = [][METHOD_NAME];
        return !!method && fails(function() {
          method.call(null, argument || function() {
            return 1;
          }, 1);
        });
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/environment-ff-version.js
  var require_environment_ff_version = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/environment-ff-version.js"(exports, module) {
      "use strict";
      var userAgent = require_environment_user_agent();
      var firefox = userAgent.match(/firefox\/(\d+)/i);
      module.exports = !!firefox && +firefox[1];
    }
  });

  // tizen/legacy/node_modules/core-js/internals/environment-is-ie-or-edge.js
  var require_environment_is_ie_or_edge = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/environment-is-ie-or-edge.js"(exports, module) {
      "use strict";
      var UA = require_environment_user_agent();
      module.exports = /MSIE|Trident/.test(UA);
    }
  });

  // tizen/legacy/node_modules/core-js/internals/environment-webkit-version.js
  var require_environment_webkit_version = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/environment-webkit-version.js"(exports, module) {
      "use strict";
      var userAgent = require_environment_user_agent();
      var webkit = userAgent.match(/AppleWebKit\/(\d+)\./);
      module.exports = !!webkit && +webkit[1];
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.array.sort.js
  var require_es_array_sort = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.array.sort.js"() {
      "use strict";
      var $ = require_export();
      var uncurryThis = require_function_uncurry_this();
      var aCallable = require_a_callable();
      var toObject = require_to_object();
      var lengthOfArrayLike = require_length_of_array_like();
      var deletePropertyOrThrow = require_delete_property_or_throw();
      var toString = require_to_string();
      var fails = require_fails();
      var internalSort = require_array_sort();
      var arrayMethodIsStrict = require_array_method_is_strict();
      var FF = require_environment_ff_version();
      var IE_OR_EDGE = require_environment_is_ie_or_edge();
      var V8 = require_environment_v8_version();
      var WEBKIT = require_environment_webkit_version();
      var test = [];
      var nativeSort = uncurryThis(test.sort);
      var push = uncurryThis(test.push);
      var FAILS_ON_UNDEFINED = fails(function() {
        test.sort(void 0);
      });
      var FAILS_ON_NULL = fails(function() {
        test.sort(null);
      });
      var STRICT_METHOD = arrayMethodIsStrict("sort");
      var STABLE_SORT = !fails(function() {
        if (V8) return V8 < 70;
        if (FF && FF > 3) return;
        if (IE_OR_EDGE) return true;
        if (WEBKIT) return WEBKIT < 603;
        var result = "";
        var code, chr, value, index;
        for (code = 65; code < 76; code++) {
          chr = String.fromCharCode(code);
          switch (code) {
            case 66:
            case 69:
            case 70:
            case 72:
              value = 3;
              break;
            case 68:
            case 71:
              value = 4;
              break;
            default:
              value = 2;
          }
          for (index = 0; index < 47; index++) {
            test.push({ k: chr + index, v: value });
          }
        }
        test.sort(function(a, b) {
          return b.v - a.v;
        });
        for (index = 0; index < test.length; index++) {
          chr = test[index].k.charAt(0);
          if (result.charAt(result.length - 1) !== chr) result += chr;
        }
        return result !== "DGBEFHACIJK";
      });
      var FORCED = FAILS_ON_UNDEFINED || !FAILS_ON_NULL || !STRICT_METHOD || !STABLE_SORT;
      var getSortCompare = function(comparefn) {
        return function(x, y) {
          if (y === void 0) return -1;
          if (x === void 0) return 1;
          if (comparefn !== void 0) return +comparefn(x, y) || 0;
          var xString = toString(x);
          var yString = toString(y);
          return xString === yString ? 0 : xString > yString ? 1 : -1;
        };
      };
      $({ target: "Array", proto: true, forced: FORCED }, {
        sort: function sort(comparefn) {
          if (comparefn !== void 0) aCallable(comparefn);
          var array = toObject(this);
          if (STABLE_SORT) return comparefn === void 0 ? nativeSort(array) : nativeSort(array, comparefn);
          var items = [];
          var arrayLength = lengthOfArrayLike(array);
          var itemsLength, index;
          for (index = 0; index < arrayLength; index++) {
            if (index in array) push(items, array[index]);
          }
          internalSort(items, getSortCompare(comparefn));
          itemsLength = lengthOfArrayLike(items);
          index = 0;
          while (index < itemsLength) array[index] = items[index++];
          while (index < arrayLength) deletePropertyOrThrow(array, index++);
          return array;
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/array/sort.js
  var require_sort = __commonJS({
    "tizen/legacy/node_modules/core-js/es/array/sort.js"(exports, module) {
      "use strict";
      require_es_array_sort();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("Array", "sort");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/array/sort.js
  var require_sort2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/array/sort.js"(exports, module) {
      "use strict";
      var parent = require_sort();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.object.from-entries.js
  var require_es_object_from_entries = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.object.from-entries.js"() {
      "use strict";
      var $ = require_export();
      var iterate = require_iterate();
      var createProperty = require_create_property();
      $({ target: "Object", stat: true }, {
        fromEntries: function fromEntries(iterable) {
          var obj = {};
          iterate(iterable, function(k, v) {
            createProperty(obj, k, v);
          }, { AS_ENTRIES: true });
          return obj;
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/object/from-entries.js
  var require_from_entries = __commonJS({
    "tizen/legacy/node_modules/core-js/es/object/from-entries.js"(exports, module) {
      "use strict";
      require_es_array_iterator();
      require_es_object_from_entries();
      var path = require_path();
      module.exports = path.Object.fromEntries;
    }
  });

  // tizen/legacy/node_modules/core-js/stable/object/from-entries.js
  var require_from_entries2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/object/from-entries.js"(exports, module) {
      "use strict";
      var parent = require_from_entries();
      require_web_dom_collections_iterator();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/object-to-array.js
  var require_object_to_array = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/object-to-array.js"(exports, module) {
      "use strict";
      var DESCRIPTORS = require_descriptors();
      var fails = require_fails();
      var uncurryThis = require_function_uncurry_this();
      var objectGetPrototypeOf = require_object_get_prototype_of();
      var objectKeys = require_object_keys();
      var toIndexedObject = require_to_indexed_object();
      var $propertyIsEnumerable = require_object_property_is_enumerable().f;
      var propertyIsEnumerable = uncurryThis($propertyIsEnumerable);
      var push = uncurryThis([].push);
      var IE_BUG = DESCRIPTORS && fails(function() {
        var O = /* @__PURE__ */ Object.create(null);
        O[2] = 2;
        return !propertyIsEnumerable(O, 2);
      });
      var createMethod = function(TO_ENTRIES) {
        return function(it) {
          var O = toIndexedObject(it);
          var keys = objectKeys(O);
          var IE_WORKAROUND = IE_BUG && objectGetPrototypeOf(O) === null;
          var length = keys.length;
          var i = 0;
          var result = [];
          var key;
          while (length > i) {
            key = keys[i++];
            if (!DESCRIPTORS || (IE_WORKAROUND ? key in O : propertyIsEnumerable(O, key))) {
              push(result, TO_ENTRIES ? [key, O[key]] : O[key]);
            }
          }
          return result;
        };
      };
      module.exports = {
        // `Object.entries` method
        // https://tc39.es/ecma262/#sec-object.entries
        entries: createMethod(true),
        // `Object.values` method
        // https://tc39.es/ecma262/#sec-object.values
        values: createMethod(false)
      };
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.object.entries.js
  var require_es_object_entries = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.object.entries.js"() {
      "use strict";
      var $ = require_export();
      var $entries = require_object_to_array().entries;
      $({ target: "Object", stat: true }, {
        entries: function entries(O) {
          return $entries(O);
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/object/entries.js
  var require_entries = __commonJS({
    "tizen/legacy/node_modules/core-js/es/object/entries.js"(exports, module) {
      "use strict";
      require_es_object_entries();
      var path = require_path();
      module.exports = path.Object.entries;
    }
  });

  // tizen/legacy/node_modules/core-js/stable/object/entries.js
  var require_entries2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/object/entries.js"(exports, module) {
      "use strict";
      var parent = require_entries();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.object.values.js
  var require_es_object_values = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.object.values.js"() {
      "use strict";
      var $ = require_export();
      var $values = require_object_to_array().values;
      $({ target: "Object", stat: true }, {
        values: function values(O) {
          return $values(O);
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/object/values.js
  var require_values = __commonJS({
    "tizen/legacy/node_modules/core-js/es/object/values.js"(exports, module) {
      "use strict";
      require_es_object_values();
      var path = require_path();
      module.exports = path.Object.values;
    }
  });

  // tizen/legacy/node_modules/core-js/stable/object/values.js
  var require_values2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/object/values.js"(exports, module) {
      "use strict";
      var parent = require_values();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.object.has-own.js
  var require_es_object_has_own = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.object.has-own.js"() {
      "use strict";
      var $ = require_export();
      var hasOwn = require_has_own_property();
      $({ target: "Object", stat: true }, {
        hasOwn
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/object/has-own.js
  var require_has_own = __commonJS({
    "tizen/legacy/node_modules/core-js/es/object/has-own.js"(exports, module) {
      "use strict";
      require_es_object_has_own();
      var path = require_path();
      module.exports = path.Object.hasOwn;
    }
  });

  // tizen/legacy/node_modules/core-js/stable/object/has-own.js
  var require_has_own2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/object/has-own.js"(exports, module) {
      "use strict";
      var parent = require_has_own();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.object.get-own-property-descriptors.js
  var require_es_object_get_own_property_descriptors = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.object.get-own-property-descriptors.js"() {
      "use strict";
      var $ = require_export();
      var DESCRIPTORS = require_descriptors();
      var ownKeys = require_own_keys();
      var toIndexedObject = require_to_indexed_object();
      var getOwnPropertyDescriptorModule = require_object_get_own_property_descriptor();
      var createProperty = require_create_property();
      $({ target: "Object", stat: true, sham: !DESCRIPTORS }, {
        getOwnPropertyDescriptors: function getOwnPropertyDescriptors(object) {
          var O = toIndexedObject(object);
          var getOwnPropertyDescriptor = getOwnPropertyDescriptorModule.f;
          var keys = ownKeys(O);
          var result = {};
          var index = 0;
          var key, descriptor;
          while (keys.length > index) {
            descriptor = getOwnPropertyDescriptor(O, key = keys[index++]);
            if (descriptor !== void 0) createProperty(result, key, descriptor);
          }
          return result;
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/object/get-own-property-descriptors.js
  var require_get_own_property_descriptors = __commonJS({
    "tizen/legacy/node_modules/core-js/es/object/get-own-property-descriptors.js"(exports, module) {
      "use strict";
      require_es_object_get_own_property_descriptors();
      var path = require_path();
      module.exports = path.Object.getOwnPropertyDescriptors;
    }
  });

  // tizen/legacy/node_modules/core-js/stable/object/get-own-property-descriptors.js
  var require_get_own_property_descriptors2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/object/get-own-property-descriptors.js"(exports, module) {
      "use strict";
      var parent = require_get_own_property_descriptors();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/string-repeat.js
  var require_string_repeat = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/string-repeat.js"(exports, module) {
      "use strict";
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var toString = require_to_string();
      var requireObjectCoercible = require_require_object_coercible();
      var $RangeError = RangeError;
      var floor = Math.floor;
      module.exports = function repeat(count) {
        var str2 = toString(requireObjectCoercible(this));
        var result = "";
        var n = toIntegerOrInfinity(count);
        if (n < 0 || n === Infinity) throw new $RangeError("Wrong number of repetitions");
        for (; n > 0; (n = floor(n / 2)) && (str2 += str2)) if (n % 2) result += str2;
        return result;
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/string-pad.js
  var require_string_pad = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/string-pad.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var toLength = require_to_length();
      var toString = require_to_string();
      var $repeat = require_string_repeat();
      var requireObjectCoercible = require_require_object_coercible();
      var repeat = uncurryThis($repeat);
      var stringSlice = uncurryThis("".slice);
      var ceil = Math.ceil;
      var createMethod = function(IS_END) {
        return function($this, maxLength, fillString) {
          var S = toString(requireObjectCoercible($this));
          var intMaxLength = toLength(maxLength);
          var stringLength = S.length;
          if (intMaxLength <= stringLength) return S;
          var fillStr = fillString === void 0 ? " " : toString(fillString);
          var fillLen, stringFiller;
          if (fillStr === "") return S;
          fillLen = intMaxLength - stringLength;
          stringFiller = repeat(fillStr, ceil(fillLen / fillStr.length));
          if (stringFiller.length > fillLen) stringFiller = stringSlice(stringFiller, 0, fillLen);
          return IS_END ? S + stringFiller : stringFiller + S;
        };
      };
      module.exports = {
        // `String.prototype.padStart` method
        // https://tc39.es/ecma262/#sec-string.prototype.padstart
        start: createMethod(false),
        // `String.prototype.padEnd` method
        // https://tc39.es/ecma262/#sec-string.prototype.padend
        end: createMethod(true)
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/string-pad-webkit-bug.js
  var require_string_pad_webkit_bug = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/string-pad-webkit-bug.js"(exports, module) {
      "use strict";
      var userAgent = require_environment_user_agent();
      module.exports = /Version\/10(?:\.\d+){1,2}(?: [\w./]+)?(?: Mobile\/\w+)? Safari\//.test(userAgent);
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.string.pad-start.js
  var require_es_string_pad_start = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.string.pad-start.js"() {
      "use strict";
      var $ = require_export();
      var $padStart = require_string_pad().start;
      var WEBKIT_BUG = require_string_pad_webkit_bug();
      $({ target: "String", proto: true, forced: WEBKIT_BUG }, {
        padStart: function padStart(maxLength) {
          return $padStart(this, maxLength, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/string/pad-start.js
  var require_pad_start = __commonJS({
    "tizen/legacy/node_modules/core-js/es/string/pad-start.js"(exports, module) {
      "use strict";
      require_es_string_pad_start();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("String", "padStart");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/string/pad-start.js
  var require_pad_start2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/string/pad-start.js"(exports, module) {
      "use strict";
      var parent = require_pad_start();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.string.pad-end.js
  var require_es_string_pad_end = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.string.pad-end.js"() {
      "use strict";
      var $ = require_export();
      var $padEnd = require_string_pad().end;
      var WEBKIT_BUG = require_string_pad_webkit_bug();
      $({ target: "String", proto: true, forced: WEBKIT_BUG }, {
        padEnd: function padEnd(maxLength) {
          return $padEnd(this, maxLength, arguments.length > 1 ? arguments[1] : void 0);
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/string/pad-end.js
  var require_pad_end = __commonJS({
    "tizen/legacy/node_modules/core-js/es/string/pad-end.js"(exports, module) {
      "use strict";
      require_es_string_pad_end();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("String", "padEnd");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/string/pad-end.js
  var require_pad_end2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/string/pad-end.js"(exports, module) {
      "use strict";
      var parent = require_pad_end();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/whitespaces.js
  var require_whitespaces = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/whitespaces.js"(exports, module) {
      "use strict";
      module.exports = "	\n\v\f\r                　\u2028\u2029\uFEFF";
    }
  });

  // tizen/legacy/node_modules/core-js/internals/string-trim.js
  var require_string_trim = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/string-trim.js"(exports, module) {
      "use strict";
      var uncurryThis = require_function_uncurry_this();
      var requireObjectCoercible = require_require_object_coercible();
      var toString = require_to_string();
      var whitespaces = require_whitespaces();
      var replace = uncurryThis("".replace);
      var ltrim = RegExp("^[" + whitespaces + "]+");
      var rtrim = RegExp("(^|[^" + whitespaces + "])[" + whitespaces + "]+$");
      var createMethod = function(TYPE) {
        return function($this) {
          var string = toString(requireObjectCoercible($this));
          if (TYPE & 1) string = replace(string, ltrim, "");
          if (TYPE & 2) string = replace(string, rtrim, "$1");
          return string;
        };
      };
      module.exports = {
        // `String.prototype.{ trimLeft, trimStart }` methods
        // https://tc39.es/ecma262/#sec-string.prototype.trimstart
        start: createMethod(1),
        // `String.prototype.{ trimRight, trimEnd }` methods
        // https://tc39.es/ecma262/#sec-string.prototype.trimend
        end: createMethod(2),
        // `String.prototype.trim` method
        // https://tc39.es/ecma262/#sec-string.prototype.trim
        trim: createMethod(3)
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/string-trim-forced.js
  var require_string_trim_forced = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/string-trim-forced.js"(exports, module) {
      "use strict";
      var PROPER_FUNCTION_NAME = require_function_name().PROPER;
      var fails = require_fails();
      var whitespaces = require_whitespaces();
      var non = "​᠎";
      module.exports = function(METHOD_NAME) {
        return fails(function() {
          return !!whitespaces[METHOD_NAME]() || non[METHOD_NAME]() !== non || PROPER_FUNCTION_NAME && whitespaces[METHOD_NAME].name !== METHOD_NAME;
        });
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/string-trim-start.js
  var require_string_trim_start = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/string-trim-start.js"(exports, module) {
      "use strict";
      var $trimStart = require_string_trim().start;
      var forcedStringTrimMethod = require_string_trim_forced();
      module.exports = forcedStringTrimMethod("trimStart") ? function trimStart() {
        return $trimStart(this);
      } : "".trimStart;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.string.trim-left.js
  var require_es_string_trim_left = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.string.trim-left.js"() {
      "use strict";
      var $ = require_export();
      var trimStart = require_string_trim_start();
      $({ target: "String", proto: true, name: "trimStart", forced: "".trimLeft !== trimStart }, {
        trimLeft: trimStart
      });
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.string.trim-start.js
  var require_es_string_trim_start = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.string.trim-start.js"() {
      "use strict";
      require_es_string_trim_left();
      var $ = require_export();
      var trimStart = require_string_trim_start();
      $({ target: "String", proto: true, name: "trimStart", forced: "".trimStart !== trimStart }, {
        trimStart
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/string/trim-start.js
  var require_trim_start = __commonJS({
    "tizen/legacy/node_modules/core-js/es/string/trim-start.js"(exports, module) {
      "use strict";
      require_es_string_trim_start();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("String", "trimLeft");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/string/trim-start.js
  var require_trim_start2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/string/trim-start.js"(exports, module) {
      "use strict";
      var parent = require_trim_start();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/string-trim-end.js
  var require_string_trim_end = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/string-trim-end.js"(exports, module) {
      "use strict";
      var $trimEnd = require_string_trim().end;
      var forcedStringTrimMethod = require_string_trim_forced();
      module.exports = forcedStringTrimMethod("trimEnd") ? function trimEnd() {
        return $trimEnd(this);
      } : "".trimEnd;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.string.trim-right.js
  var require_es_string_trim_right = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.string.trim-right.js"() {
      "use strict";
      var $ = require_export();
      var trimEnd = require_string_trim_end();
      $({ target: "String", proto: true, name: "trimEnd", forced: "".trimRight !== trimEnd }, {
        trimRight: trimEnd
      });
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.string.trim-end.js
  var require_es_string_trim_end = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.string.trim-end.js"() {
      "use strict";
      require_es_string_trim_right();
      var $ = require_export();
      var trimEnd = require_string_trim_end();
      $({ target: "String", proto: true, name: "trimEnd", forced: "".trimEnd !== trimEnd }, {
        trimEnd
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/string/trim-end.js
  var require_trim_end = __commonJS({
    "tizen/legacy/node_modules/core-js/es/string/trim-end.js"(exports, module) {
      "use strict";
      require_es_string_trim_end();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("String", "trimRight");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/string/trim-end.js
  var require_trim_end2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/string/trim-end.js"(exports, module) {
      "use strict";
      var parent = require_trim_end();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.string.at-alternative.js
  var require_es_string_at_alternative = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.string.at-alternative.js"() {
      "use strict";
      var $ = require_export();
      var uncurryThis = require_function_uncurry_this();
      var requireObjectCoercible = require_require_object_coercible();
      var toIntegerOrInfinity = require_to_integer_or_infinity();
      var toString = require_to_string();
      var fails = require_fails();
      var charAt = uncurryThis("".charAt);
      var FORCED = fails(function() {
        return "𠮷".at(-2) !== "\uD842";
      });
      $({ target: "String", proto: true, forced: FORCED }, {
        at: function at(index) {
          var S = toString(requireObjectCoercible(this));
          var len = S.length;
          var relativeIndex = toIntegerOrInfinity(index);
          var k = relativeIndex >= 0 ? relativeIndex : len + relativeIndex;
          return k < 0 || k >= len ? void 0 : charAt(S, k);
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/es/string/at.js
  var require_at3 = __commonJS({
    "tizen/legacy/node_modules/core-js/es/string/at.js"(exports, module) {
      "use strict";
      require_es_string_at_alternative();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("String", "at");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/string/at.js
  var require_at4 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/string/at.js"(exports, module) {
      "use strict";
      var parent = require_at3();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.symbol.description.js
  var require_es_symbol_description = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.symbol.description.js"() {
      "use strict";
      var $ = require_export();
      var DESCRIPTORS = require_descriptors();
      var globalThis2 = require_global_this();
      var call = require_function_call();
      var uncurryThis = require_function_uncurry_this();
      var hasOwn = require_has_own_property();
      var isCallable = require_is_callable();
      var isPrototypeOf = require_object_is_prototype_of();
      var toString = require_to_string();
      var defineBuiltInAccessor = require_define_built_in_accessor();
      var copyConstructorProperties = require_copy_constructor_properties();
      var NativeSymbol = globalThis2.Symbol;
      var SymbolPrototype = NativeSymbol && NativeSymbol.prototype;
      if (DESCRIPTORS && isCallable(NativeSymbol) && (!("description" in SymbolPrototype) || // Safari 12 bug
      NativeSymbol().description !== void 0)) {
        EmptyStringDescriptionStore = {};
        SymbolWrapper = function Symbol2() {
          var description = arguments.length < 1 || arguments[0] === void 0 ? void 0 : toString(arguments[0]);
          var result = isPrototypeOf(SymbolPrototype, this) ? new NativeSymbol(description) : description === void 0 ? NativeSymbol() : NativeSymbol(description);
          if (description === "") EmptyStringDescriptionStore[result] = true;
          return result;
        };
        copyConstructorProperties(SymbolWrapper, NativeSymbol);
        nativeFor = SymbolWrapper["for"];
        SymbolWrapper["for"] = { "for": function(key) {
          var stringKey = toString(key);
          var symbol = call(nativeFor, this, stringKey);
          if (stringKey === "") EmptyStringDescriptionStore[symbol] = true;
          return symbol;
        } }["for"];
        SymbolWrapper.prototype = SymbolPrototype;
        SymbolPrototype.constructor = SymbolWrapper;
        NATIVE_SYMBOL = String(NativeSymbol("description detection")) === "Symbol(description detection)";
        thisSymbolValue = uncurryThis(SymbolPrototype.valueOf);
        symbolDescriptiveString = uncurryThis(SymbolPrototype.toString);
        regexp = /^Symbol\((.*)\)[^)]+$/;
        replace = uncurryThis("".replace);
        stringSlice = uncurryThis("".slice);
        defineBuiltInAccessor(SymbolPrototype, "description", {
          configurable: true,
          get: function description() {
            var symbol = thisSymbolValue(this);
            if (hasOwn(EmptyStringDescriptionStore, symbol)) return "";
            var string = symbolDescriptiveString(symbol);
            var desc = NATIVE_SYMBOL ? stringSlice(string, 7, -1) : replace(string, regexp, "$1");
            return desc === "" ? void 0 : desc;
          }
        });
        $({ global: true, constructor: true, forced: true }, {
          Symbol: SymbolWrapper
        });
      }
      var EmptyStringDescriptionStore;
      var SymbolWrapper;
      var nativeFor;
      var NATIVE_SYMBOL;
      var thisSymbolValue;
      var symbolDescriptiveString;
      var regexp;
      var replace;
      var stringSlice;
    }
  });

  // tizen/legacy/node_modules/core-js/es/symbol/description.js
  var require_description = __commonJS({
    "tizen/legacy/node_modules/core-js/es/symbol/description.js"() {
      "use strict";
      require_es_symbol_description();
    }
  });

  // tizen/legacy/node_modules/core-js/stable/symbol/description.js
  var require_description2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/symbol/description.js"(exports, module) {
      "use strict";
      var parent = require_description();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/well-known-symbol-wrapped.js
  var require_well_known_symbol_wrapped = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/well-known-symbol-wrapped.js"(exports) {
      "use strict";
      var wellKnownSymbol = require_well_known_symbol();
      exports.f = wellKnownSymbol;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/well-known-symbol-define.js
  var require_well_known_symbol_define = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/well-known-symbol-define.js"(exports, module) {
      "use strict";
      var path = require_path();
      var hasOwn = require_has_own_property();
      var wrappedWellKnownSymbolModule = require_well_known_symbol_wrapped();
      var defineProperty = require_object_define_property().f;
      module.exports = function(NAME) {
        var Symbol2 = path.Symbol || (path.Symbol = {});
        if (!hasOwn(Symbol2, NAME)) defineProperty(Symbol2, NAME, {
          value: wrappedWellKnownSymbolModule.f(NAME)
        });
      };
    }
  });

  // tizen/legacy/node_modules/core-js/modules/es.symbol.async-iterator.js
  var require_es_symbol_async_iterator = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/es.symbol.async-iterator.js"() {
      "use strict";
      var defineWellKnownSymbol = require_well_known_symbol_define();
      defineWellKnownSymbol("asyncIterator");
    }
  });

  // tizen/legacy/node_modules/core-js/es/symbol/async-iterator.js
  var require_async_iterator = __commonJS({
    "tizen/legacy/node_modules/core-js/es/symbol/async-iterator.js"(exports, module) {
      "use strict";
      require_es_symbol_async_iterator();
      var WrappedWellKnownSymbolModule = require_well_known_symbol_wrapped();
      module.exports = WrappedWellKnownSymbolModule.f("asyncIterator");
    }
  });

  // tizen/legacy/node_modules/core-js/stable/symbol/async-iterator.js
  var require_async_iterator2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/symbol/async-iterator.js"(exports, module) {
      "use strict";
      var parent = require_async_iterator();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/web.queue-microtask.js
  var require_web_queue_microtask = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/web.queue-microtask.js"() {
      "use strict";
      var $ = require_export();
      var globalThis2 = require_global_this();
      var microtask = require_microtask();
      var aCallable = require_a_callable();
      var validateArgumentsLength = require_validate_arguments_length();
      var fails = require_fails();
      var DESCRIPTORS = require_descriptors();
      var WRONG_ARITY = fails(function() {
        return DESCRIPTORS && Object.getOwnPropertyDescriptor(globalThis2, "queueMicrotask").value.length !== 1;
      });
      $({ global: true, enumerable: true, dontCallGetSet: true, forced: WRONG_ARITY }, {
        queueMicrotask: function queueMicrotask(fn) {
          validateArgumentsLength(arguments.length, 1);
          microtask(aCallable(fn));
        }
      });
    }
  });

  // tizen/legacy/node_modules/core-js/web/queue-microtask.js
  var require_queue_microtask = __commonJS({
    "tizen/legacy/node_modules/core-js/web/queue-microtask.js"(exports, module) {
      "use strict";
      require_web_queue_microtask();
      var path = require_path();
      module.exports = path.queueMicrotask;
    }
  });

  // tizen/legacy/node_modules/core-js/stable/queue-microtask.js
  var require_queue_microtask2 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/queue-microtask.js"(exports, module) {
      "use strict";
      var parent = require_queue_microtask();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/internals/array-iteration.js
  var require_array_iteration = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/array-iteration.js"(exports, module) {
      "use strict";
      var bind = require_function_bind_context();
      var IndexedObject = require_indexed_object();
      var toObject = require_to_object();
      var lengthOfArrayLike = require_length_of_array_like();
      var arraySpeciesCreate = require_array_species_create();
      var createProperty = require_create_property();
      var createMethod = function(TYPE) {
        var IS_MAP = TYPE === 1;
        var IS_FILTER = TYPE === 2;
        var IS_SOME = TYPE === 3;
        var IS_EVERY = TYPE === 4;
        var IS_FIND_INDEX = TYPE === 6;
        var IS_FILTER_REJECT = TYPE === 7;
        var NO_HOLES = TYPE === 5 || IS_FIND_INDEX;
        return function($this, callbackfn, that) {
          var O = toObject($this);
          var self2 = IndexedObject(O);
          var length = lengthOfArrayLike(self2);
          var boundFunction = bind(callbackfn, that);
          var index = 0;
          var resIndex = 0;
          var target = IS_MAP ? arraySpeciesCreate($this, length) : IS_FILTER || IS_FILTER_REJECT ? arraySpeciesCreate($this, 0) : void 0;
          var value, result;
          for (; length > index; index++) if (NO_HOLES || index in self2) {
            value = self2[index];
            result = boundFunction(value, index, O);
            if (TYPE) {
              if (IS_MAP) createProperty(target, index, result);
              else if (result) switch (TYPE) {
                case 3:
                  return true;
                // some
                case 5:
                  return value;
                // find
                case 6:
                  return index;
                // findIndex
                case 2:
                  createProperty(target, resIndex++, value);
              }
              else switch (TYPE) {
                case 4:
                  return false;
                // every
                case 7:
                  createProperty(target, resIndex++, value);
              }
            }
          }
          return IS_FIND_INDEX ? -1 : IS_SOME || IS_EVERY ? IS_EVERY : target;
        };
      };
      module.exports = {
        // `Array.prototype.forEach` method
        // https://tc39.es/ecma262/#sec-array.prototype.foreach
        forEach: createMethod(0),
        // `Array.prototype.map` method
        // https://tc39.es/ecma262/#sec-array.prototype.map
        map: createMethod(1),
        // `Array.prototype.filter` method
        // https://tc39.es/ecma262/#sec-array.prototype.filter
        filter: createMethod(2),
        // `Array.prototype.some` method
        // https://tc39.es/ecma262/#sec-array.prototype.some
        some: createMethod(3),
        // `Array.prototype.every` method
        // https://tc39.es/ecma262/#sec-array.prototype.every
        every: createMethod(4),
        // `Array.prototype.find` method
        // https://tc39.es/ecma262/#sec-array.prototype.find
        find: createMethod(5),
        // `Array.prototype.findIndex` method
        // https://tc39.es/ecma262/#sec-array.prototype.findIndex
        findIndex: createMethod(6),
        // `Array.prototype.filterReject` method
        // https://github.com/tc39/proposal-array-filtering
        filterReject: createMethod(7)
      };
    }
  });

  // tizen/legacy/node_modules/core-js/internals/array-for-each.js
  var require_array_for_each = __commonJS({
    "tizen/legacy/node_modules/core-js/internals/array-for-each.js"(exports, module) {
      "use strict";
      var $forEach = require_array_iteration().forEach;
      var arrayMethodIsStrict = require_array_method_is_strict();
      var STRICT_METHOD = arrayMethodIsStrict("forEach");
      module.exports = !STRICT_METHOD ? function forEach(callbackfn) {
        return $forEach(this, callbackfn, arguments.length > 1 ? arguments[1] : void 0);
      } : [].forEach;
    }
  });

  // tizen/legacy/node_modules/core-js/modules/web.dom-collections.for-each.js
  var require_web_dom_collections_for_each = __commonJS({
    "tizen/legacy/node_modules/core-js/modules/web.dom-collections.for-each.js"() {
      "use strict";
      var globalThis2 = require_global_this();
      var DOMIterables = require_dom_iterables();
      var DOMTokenListPrototype = require_dom_token_list_prototype();
      var forEach = require_array_for_each();
      var createNonEnumerableProperty = require_create_non_enumerable_property();
      var handlePrototype = function(CollectionPrototype) {
        if (CollectionPrototype && CollectionPrototype.forEach !== forEach) try {
          createNonEnumerableProperty(CollectionPrototype, "forEach", forEach);
        } catch (error) {
          CollectionPrototype.forEach = forEach;
        }
      };
      for (COLLECTION_NAME in DOMIterables) {
        if (DOMIterables[COLLECTION_NAME]) {
          handlePrototype(globalThis2[COLLECTION_NAME] && globalThis2[COLLECTION_NAME].prototype);
        }
      }
      var COLLECTION_NAME;
      handlePrototype(DOMTokenListPrototype);
    }
  });

  // tizen/legacy/node_modules/core-js/stable/dom-collections/for-each.js
  var require_for_each = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/dom-collections/for-each.js"(exports, module) {
      "use strict";
      require_web_dom_collections_for_each();
      var parent = require_array_for_each();
      module.exports = parent;
    }
  });

  // tizen/legacy/node_modules/core-js/stable/dom-collections/iterator.js
  var require_iterator3 = __commonJS({
    "tizen/legacy/node_modules/core-js/stable/dom-collections/iterator.js"(exports, module) {
      "use strict";
      require_es_object_to_string();
      require_web_dom_collections_iterator();
      var entryUnbind = require_entry_unbind();
      module.exports = entryUnbind("Array", "values");
    }
  });

  // tizen/legacy/runtime/polyfills.js
  var import_global_this = __toESM(require_global_this3(), 1);
  var import_finally = __toESM(require_finally2(), 1);
  var import_all_settled = __toESM(require_all_settled2(), 1);
  var import_any = __toESM(require_any2(), 1);
  var import_flat = __toESM(require_flat2(), 1);
  var import_flat_map = __toESM(require_flat_map2(), 1);
  var import_at = __toESM(require_at2(), 1);
  var import_includes = __toESM(require_includes2(), 1);
  var import_find_last = __toESM(require_find_last2(), 1);
  var import_find_last_index = __toESM(require_find_last_index2(), 1);
  var import_iterator = __toESM(require_iterator2(), 1);
  var import_sort = __toESM(require_sort2(), 1);
  var import_from_entries = __toESM(require_from_entries2(), 1);
  var import_entries = __toESM(require_entries2(), 1);
  var import_values = __toESM(require_values2(), 1);
  var import_has_own = __toESM(require_has_own2(), 1);
  var import_get_own_property_descriptors = __toESM(require_get_own_property_descriptors2(), 1);
  var import_pad_start = __toESM(require_pad_start2(), 1);
  var import_pad_end = __toESM(require_pad_end2(), 1);
  var import_trim_start = __toESM(require_trim_start2(), 1);
  var import_trim_end = __toESM(require_trim_end2(), 1);
  var import_at2 = __toESM(require_at4(), 1);
  var import_description = __toESM(require_description2(), 1);
  var import_async_iterator = __toESM(require_async_iterator2(), 1);
  var import_queue_microtask = __toESM(require_queue_microtask2(), 1);
  var import_for_each = __toESM(require_for_each(), 1);
  var import_iterator2 = __toESM(require_iterator3(), 1);

  // tizen/legacy/node_modules/abortcontroller-polyfill/dist/polyfill-patch-fetch.js
  (function(factory) {
    typeof define === "function" && define.amd ? define(factory) : factory();
  })((function() {
    "use strict";
    function _arrayLikeToArray(r, a) {
      (null == a || a > r.length) && (a = r.length);
      for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
      return n;
    }
    function _assertThisInitialized(e) {
      if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return e;
    }
    function _callSuper(t, o, e) {
      return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
    }
    function _classCallCheck(a, n) {
      if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
    }
    function _defineProperties(e, r) {
      for (var t = 0; t < r.length; t++) {
        var o = r[t];
        o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
      }
    }
    function _createClass(e, r, t) {
      return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
        writable: false
      }), e;
    }
    function _createForOfIteratorHelper(r, e) {
      var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
      if (!t) {
        if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
          t && (r = t);
          var n = 0, F = function() {
          };
          return {
            s: F,
            n: function() {
              return n >= r.length ? {
                done: true
              } : {
                done: false,
                value: r[n++]
              };
            },
            e: function(r2) {
              throw r2;
            },
            f: F
          };
        }
        throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }
      var o, a = true, u = false;
      return {
        s: function() {
          t = t.call(r);
        },
        n: function() {
          var r2 = t.next();
          return a = r2.done, r2;
        },
        e: function(r2) {
          u = true, o = r2;
        },
        f: function() {
          try {
            a || null == t.return || t.return();
          } finally {
            if (u) throw o;
          }
        }
      };
    }
    function _get() {
      return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function(e, t, r) {
        var p = _superPropBase(e, t);
        if (p) {
          var n = Object.getOwnPropertyDescriptor(p, t);
          return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value;
        }
      }, _get.apply(null, arguments);
    }
    function _getPrototypeOf(t) {
      return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t2) {
        return t2.__proto__ || Object.getPrototypeOf(t2);
      }, _getPrototypeOf(t);
    }
    function _inherits(t, e) {
      if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
      t.prototype = Object.create(e && e.prototype, {
        constructor: {
          value: t,
          writable: true,
          configurable: true
        }
      }), Object.defineProperty(t, "prototype", {
        writable: false
      }), e && _setPrototypeOf(t, e);
    }
    function _isNativeReflectConstruct() {
      try {
        var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
        }));
      } catch (t2) {
      }
      return (_isNativeReflectConstruct = function() {
        return !!t;
      })();
    }
    function _possibleConstructorReturn(t, e) {
      if (e && ("object" == typeof e || "function" == typeof e)) return e;
      if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
      return _assertThisInitialized(t);
    }
    function _setPrototypeOf(t, e) {
      return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t2, e2) {
        return t2.__proto__ = e2, t2;
      }, _setPrototypeOf(t, e);
    }
    function _superPropBase(t, o) {
      for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t)); ) ;
      return t;
    }
    function _superPropGet(t, o, e, r) {
      var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e);
      return 2 & r && "function" == typeof p ? function(t2) {
        return p.apply(e, t2);
      } : p;
    }
    function _toPrimitive(t, r) {
      if ("object" != typeof t || !t) return t;
      var e = t[Symbol.toPrimitive];
      if (void 0 !== e) {
        var i = e.call(t, r || "default");
        if ("object" != typeof i) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === r ? String : Number)(t);
    }
    function _toPropertyKey(t) {
      var i = _toPrimitive(t, "string");
      return "symbol" == typeof i ? i : i + "";
    }
    function _unsupportedIterableToArray(r, a) {
      if (r) {
        if ("string" == typeof r) return _arrayLikeToArray(r, a);
        var t = {}.toString.call(r).slice(8, -1);
        return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
      }
    }
    (function(self2) {
      return {
        NativeAbortSignal: self2.AbortSignal,
        NativeAbortController: self2.AbortController
      };
    })(typeof self !== "undefined" ? self : global);
    function createAbortEvent(reason) {
      var event;
      try {
        event = new Event("abort");
      } catch (e) {
        if (typeof document !== "undefined") {
          if (!document.createEvent) {
            event = document.createEventObject();
            event.type = "abort";
          } else {
            event = document.createEvent("Event");
            event.initEvent("abort", false, false);
          }
        } else {
          event = {
            type: "abort",
            bubbles: false,
            cancelable: false
          };
        }
      }
      event.reason = reason;
      return event;
    }
    function normalizeAbortReason(reason) {
      if (reason === void 0) {
        if (typeof document === "undefined") {
          reason = new Error("This operation was aborted");
          reason.name = "AbortError";
        } else {
          try {
            reason = new DOMException("signal is aborted without reason");
            Object.defineProperty(reason, "name", {
              value: "AbortError"
            });
          } catch (err) {
            reason = new Error("This operation was aborted");
            reason.name = "AbortError";
          }
        }
      }
      return reason;
    }
    var Emitter = /* @__PURE__ */ (function() {
      function Emitter2() {
        _classCallCheck(this, Emitter2);
        Object.defineProperty(this, "listeners", {
          value: {},
          writable: true,
          configurable: true
        });
      }
      return _createClass(Emitter2, [{
        key: "addEventListener",
        value: function addEventListener(type, callback, options) {
          if (!(type in this.listeners)) {
            this.listeners[type] = [];
          }
          this.listeners[type].push({
            callback,
            options
          });
        }
      }, {
        key: "removeEventListener",
        value: function removeEventListener(type, callback) {
          if (!(type in this.listeners)) {
            return;
          }
          var stack = this.listeners[type];
          for (var i = 0, l = stack.length; i < l; i++) {
            if (stack[i].callback === callback) {
              stack.splice(i, 1);
              return;
            }
          }
        }
      }, {
        key: "dispatchEvent",
        value: function dispatchEvent(event) {
          var _this = this;
          if (!(event.type in this.listeners)) {
            return;
          }
          var stack = this.listeners[event.type];
          var stackToCall = stack.slice();
          var _loop = function _loop2() {
            var listener = stackToCall[i];
            try {
              listener.callback.call(_this, event);
            } catch (e) {
              Promise.resolve().then(function() {
                throw e;
              });
            }
            if (listener.options && listener.options.once) {
              _this.removeEventListener(event.type, listener.callback);
            }
          };
          for (var i = 0, l = stackToCall.length; i < l; i++) {
            _loop();
          }
          return !event.defaultPrevented;
        }
      }]);
    })();
    var AbortSignal = /* @__PURE__ */ (function(_Emitter) {
      function AbortSignal2() {
        var _this2;
        _classCallCheck(this, AbortSignal2);
        _this2 = _callSuper(this, AbortSignal2);
        if (!_this2.listeners) {
          Emitter.call(_this2);
        }
        Object.defineProperty(_this2, "aborted", {
          value: false,
          writable: true,
          configurable: true
        });
        Object.defineProperty(_this2, "onabort", {
          value: null,
          writable: true,
          configurable: true
        });
        Object.defineProperty(_this2, "reason", {
          value: void 0,
          writable: true,
          configurable: true
        });
        return _this2;
      }
      _inherits(AbortSignal2, _Emitter);
      return _createClass(AbortSignal2, [{
        key: "toString",
        value: function toString() {
          return "[object AbortSignal]";
        }
      }, {
        key: "dispatchEvent",
        value: function dispatchEvent(event) {
          if (event.type === "abort") {
            this.aborted = true;
            if (typeof this.onabort === "function") {
              this.onabort.call(this, event);
            }
          }
          _superPropGet(AbortSignal2, "dispatchEvent", this, 3)([event]);
        }
        /**
         * @see {@link https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/throwIfAborted}
         */
      }, {
        key: "throwIfAborted",
        value: function throwIfAborted() {
          var aborted = this.aborted, _this$reason = this.reason, reason = _this$reason === void 0 ? "Aborted" : _this$reason;
          if (!aborted) return;
          throw reason;
        }
        /**
         * @see {@link https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal/timeout_static}
         * @param {number} time The "active" time in milliseconds before the returned {@link AbortSignal} will abort.
         *                      The value must be within range of 0 and {@link Number.MAX_SAFE_INTEGER}.
         * @returns {AbortSignal} The signal will abort with its {@link AbortSignal.reason} property set to a `TimeoutError` {@link DOMException} on timeout,
         *                        or an `AbortError` {@link DOMException} if the operation was user-triggered.
         */
      }], [{
        key: "timeout",
        value: function timeout(time) {
          var controller = new AbortController2();
          setTimeout(function() {
            return controller.abort(new DOMException("This signal is timeout in ".concat(time, "ms"), "TimeoutError"));
          }, time);
          return controller.signal;
        }
        /**
         * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/any_static}
         * @param {Iterable<AbortSignal>} iterable An {@link Iterable} (such as an {@link Array}) of abort signals.
         * @returns {AbortSignal} - **Already aborted**, if any of the abort signals given is already aborted.
         *                          The returned {@link AbortSignal}'s reason will be already set to the `reason` of the first abort signal that was already aborted.
         *                        - **Asynchronously aborted**, when any abort signal in `iterable` aborts.
         *                          The `reason` will be set to the reason of the first abort signal that is aborted.
         */
      }, {
        key: "any",
        value: function any(iterable) {
          var controller = new AbortController2();
          function abort() {
            controller.abort(this.reason);
            clean();
          }
          function clean() {
            var _iterator = _createForOfIteratorHelper(iterable), _step;
            try {
              for (_iterator.s(); !(_step = _iterator.n()).done; ) {
                var signal2 = _step.value;
                signal2.removeEventListener("abort", abort);
              }
            } catch (err) {
              _iterator.e(err);
            } finally {
              _iterator.f();
            }
          }
          var _iterator2 = _createForOfIteratorHelper(iterable), _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
              var signal = _step2.value;
              if (signal.aborted) {
                controller.abort(signal.reason);
                break;
              } else signal.addEventListener("abort", abort);
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          return controller.signal;
        }
      }]);
    })(Emitter);
    var AbortController2 = /* @__PURE__ */ (function() {
      function AbortController3() {
        _classCallCheck(this, AbortController3);
        Object.defineProperty(this, "signal", {
          value: new AbortSignal(),
          writable: true,
          configurable: true
        });
      }
      return _createClass(AbortController3, [{
        key: "abort",
        value: function abort(reason) {
          var signalReason = normalizeAbortReason(reason);
          var event = createAbortEvent(signalReason);
          this.signal.reason = signalReason;
          this.signal.dispatchEvent(event);
        }
      }, {
        key: "toString",
        value: function toString() {
          return "[object AbortController]";
        }
      }]);
    })();
    if (typeof Symbol !== "undefined" && Symbol.toStringTag) {
      AbortController2.prototype[Symbol.toStringTag] = "AbortController";
      AbortSignal.prototype[Symbol.toStringTag] = "AbortSignal";
    }
    function polyfillNeeded(self2) {
      if (self2.__FORCE_INSTALL_ABORTCONTROLLER_POLYFILL) {
        console.log("__FORCE_INSTALL_ABORTCONTROLLER_POLYFILL=true is set, will force install polyfill");
        return true;
      }
      return typeof self2.Request === "function" && !self2.Request.prototype.hasOwnProperty("signal") || !self2.AbortController;
    }
    function abortableFetchDecorator(patchTargets) {
      if ("function" === typeof patchTargets) {
        patchTargets = {
          fetch: patchTargets
        };
      }
      var _patchTargets = patchTargets, fetch2 = _patchTargets.fetch, _patchTargets$Request = _patchTargets.Request, NativeRequest = _patchTargets$Request === void 0 ? fetch2.Request : _patchTargets$Request, NativeAbortController = _patchTargets.AbortController, _patchTargets$__FORCE = _patchTargets.__FORCE_INSTALL_ABORTCONTROLLER_POLYFILL, __FORCE_INSTALL_ABORTCONTROLLER_POLYFILL = _patchTargets$__FORCE === void 0 ? false : _patchTargets$__FORCE;
      if (!polyfillNeeded({
        fetch: fetch2,
        Request: NativeRequest,
        AbortController: NativeAbortController,
        __FORCE_INSTALL_ABORTCONTROLLER_POLYFILL
      })) {
        return {
          fetch: fetch2,
          Request
        };
      }
      var Request = NativeRequest;
      if (Request && !Request.prototype.hasOwnProperty("signal") || __FORCE_INSTALL_ABORTCONTROLLER_POLYFILL) {
        Request = function Request2(input, init) {
          var signal;
          if (init && init.signal) {
            signal = init.signal;
            delete init.signal;
          }
          var request2 = new NativeRequest(input, init);
          if (signal) {
            Object.defineProperty(request2, "signal", {
              writable: false,
              enumerable: false,
              configurable: true,
              value: signal
            });
          }
          return request2;
        };
        Request.prototype = NativeRequest.prototype;
      }
      var realFetch = fetch2;
      var abortableFetch = function abortableFetch2(input, init) {
        var signal = Request && Request.prototype.isPrototypeOf(input) ? input.signal : init ? init.signal : void 0;
        if (signal) {
          var abortError;
          try {
            abortError = new DOMException("Aborted", "AbortError");
          } catch (err) {
            abortError = new Error("Aborted");
            abortError.name = "AbortError";
          }
          if (signal.aborted) {
            return Promise.reject(abortError);
          }
          var cancellation = new Promise(function(_, reject) {
            signal.addEventListener("abort", function() {
              return reject(abortError);
            }, {
              once: true
            });
          });
          if (init && init.signal) {
            delete init.signal;
          }
          return Promise.race([cancellation, realFetch(input, init)]);
        }
        return realFetch(input, init);
      };
      return {
        fetch: abortableFetch,
        Request
      };
    }
    (function(self2) {
      if (!polyfillNeeded(self2)) {
        return;
      }
      if (!self2.fetch) {
        console.warn("fetch() is not available, cannot install abortcontroller-polyfill");
        return;
      }
      var _abortableFetch = abortableFetchDecorator(self2), fetch2 = _abortableFetch.fetch, Request = _abortableFetch.Request;
      self2.fetch = fetch2;
      self2.Request = Request;
      Object.defineProperty(self2, "AbortController", {
        writable: true,
        enumerable: false,
        configurable: true,
        value: AbortController2
      });
      Object.defineProperty(self2, "AbortSignal", {
        writable: true,
        enumerable: false,
        configurable: true,
        value: AbortSignal
      });
    })(typeof self !== "undefined" ? self : global);
  }));

  // tizen/legacy/runtime/polyfills.js
  (function() {
    "use strict";
    var SP = String.prototype;
    if (!SP.matchAll) {
      Object.defineProperty(SP, "matchAll", { configurable: true, writable: true, value: function(re) {
        var flags = re.flags !== void 0 ? re.flags : (re.global ? "g" : "") + (re.ignoreCase ? "i" : "") + (re.multiline ? "m" : "") + (re.unicode ? "u" : "") + (re.sticky ? "y" : "");
        if (flags.indexOf("g") < 0) throw new TypeError("matchAll vereist een globale RegExp");
        var rx = new RegExp(re.source, flags), str2 = String(this), out = [], m;
        while ((m = rx.exec(str2)) !== null) {
          out.push(m);
          if (m[0] === "") rx.lastIndex++;
        }
        return out[Symbol.iterator]();
      } });
    }
    if (!SP.replaceAll) {
      Object.defineProperty(SP, "replaceAll", { configurable: true, writable: true, value: function(search, repl) {
        if (search instanceof RegExp) return this.replace(search, repl);
        return String(this).replace(new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), repl);
      } });
    }
  })();
  (function() {
    "use strict";
    var w = window;
    var d = document;
    function define2(proto, name, fn) {
      if (!proto || name in proto) return;
      Object.defineProperty(proto, name, { value: fn, writable: true, configurable: true, enumerable: false });
    }
    function toNodes(args) {
      if (args.length === 1) {
        var only = args[0];
        return only instanceof Node ? only : d.createTextNode(String(only));
      }
      var frag = d.createDocumentFragment();
      for (var i = 0; i < args.length; i++) {
        var a = args[i];
        frag.appendChild(a instanceof Node ? a : d.createTextNode(String(a)));
      }
      return frag;
    }
    var parents = [w.Element && Element.prototype, w.Document && Document.prototype, w.DocumentFragment && DocumentFragment.prototype];
    var children = [w.Element && Element.prototype, w.CharacterData && CharacterData.prototype, w.DocumentType && DocumentType.prototype];
    function mixed(list) {
      var flat = [];
      (function add(items) {
        for (var i = 0; i < items.length; i++) {
          var it = items[i];
          if (it == null || it === false) continue;
          if (Array.isArray(it)) add(it);
          else flat.push(it);
        }
      })(list);
      var hasNode = false, hasText = false;
      for (var j = 0; j < flat.length; j++) {
        if (flat[j] instanceof Node) hasNode = true;
        else hasText = true;
      }
      if (!hasNode || !hasText) return flat;
      return flat.map(function(it) {
        if (it instanceof Node) return it;
        var s = d.createElement("span");
        s.textContent = String(it);
        return s;
      });
    }
    w.__zenvioMixed = mixed;
    parents.forEach(function(p) {
      define2(p, "append", function() {
        this.appendChild(toNodes(arguments));
      });
      define2(p, "prepend", function() {
        this.insertBefore(toNodes(arguments), this.firstChild);
      });
      define2(p, "replaceChildren", function() {
        var args = mixed(Array.prototype.slice.call(arguments));
        var nodes = args.length ? toNodes(args) : null;
        while (this.lastChild) this.removeChild(this.lastChild);
        if (nodes) this.appendChild(nodes);
      });
    });
    children.forEach(function(p) {
      define2(p, "remove", function() {
        if (this.parentNode) this.parentNode.removeChild(this);
      });
      define2(p, "before", function() {
        if (this.parentNode) this.parentNode.insertBefore(toNodes(arguments), this);
      });
      define2(p, "after", function() {
        if (this.parentNode) this.parentNode.insertBefore(toNodes(arguments), this.nextSibling);
      });
      define2(p, "replaceWith", function() {
        if (this.parentNode) this.parentNode.replaceChild(toNodes(arguments), this);
      });
    });
    if (w.Element) {
      var EP = Element.prototype;
      if (!EP.matches) EP.matches = EP.webkitMatchesSelector;
      define2(EP, "closest", function(sel) {
        var el = this;
        while (el && el.nodeType === 1) {
          if (el.matches(sel)) return el;
          el = el.parentElement || el.parentNode;
        }
        return null;
      });
      define2(EP, "toggleAttribute", function(name, force) {
        var on = force === void 0 ? !this.hasAttribute(name) : !!force;
        if (on) this.setAttribute(name, "");
        else this.removeAttribute(name);
        return on;
      });
      define2(EP, "scrollTo", function(a, b) {
        if (a && typeof a === "object") {
          if (a.left != null) this.scrollLeft = a.left;
          if (a.top != null) this.scrollTop = a.top;
        } else {
          this.scrollLeft = +a || 0;
          this.scrollTop = +b || 0;
        }
      });
      define2(EP, "scrollBy", function(a, b) {
        if (a && typeof a === "object") {
          this.scrollLeft += +a.left || 0;
          this.scrollTop += +a.top || 0;
        } else {
          this.scrollLeft += +a || 0;
          this.scrollTop += +b || 0;
        }
      });
    }
    if (w.Node && !("isConnected" in Node.prototype)) {
      Object.defineProperty(Node.prototype, "isConnected", {
        configurable: true,
        get: function() {
          return d.documentElement.contains(this);
        }
      });
    }
    if (w.HTMLElement && !("inert" in HTMLElement.prototype)) {
      Object.defineProperty(HTMLElement.prototype, "inert", {
        configurable: true,
        get: function() {
          return this.hasAttribute("inert");
        },
        set: function(v) {
          if (v) this.setAttribute("inert", "");
          else this.removeAttribute("inert");
        }
      });
    }
    if (w.IntersectionObserverEntry && !("isIntersecting" in IntersectionObserverEntry.prototype)) {
      Object.defineProperty(IntersectionObserverEntry.prototype, "isIntersecting", {
        configurable: true,
        get: function() {
          return this.intersectionRatio > 0;
        }
      });
    }
    var NativeET = w["EventTarget"];
    var constructable = false;
    try {
      new NativeET();
      constructable = true;
    } catch (e) {
      constructable = false;
    }
    if (constructable) {
      w.__zenvioEventTarget = NativeET;
    } else {
      var ET = function() {
        Object.defineProperty(this, "__zenvioNode", { value: d.createDocumentFragment() });
      };
      ET.prototype.addEventListener = function(t, l, o) {
        this.__zenvioNode.addEventListener(t, l, o);
      };
      ET.prototype.removeEventListener = function(t, l, o) {
        this.__zenvioNode.removeEventListener(t, l, o);
      };
      ET.prototype.dispatchEvent = function(ev) {
        return this.__zenvioNode.dispatchEvent(ev);
      };
      w.__zenvioEventTarget = ET;
    }
    var c = w.crypto || w.msCrypto;
    if (c && typeof c.randomUUID !== "function" && typeof c.getRandomValues === "function") {
      try {
        c.randomUUID = function() {
          var b = c.getRandomValues(new Uint8Array(16));
          b[6] = b[6] & 15 | 64;
          b[8] = b[8] & 63 | 128;
          var h2 = [];
          for (var i = 0; i < 16; i++) h2.push((b[i] + 256).toString(16).slice(1));
          return h2.slice(0, 4).join("") + "-" + h2.slice(4, 6).join("") + "-" + h2.slice(6, 8).join("") + "-" + h2.slice(8, 10).join("") + "-" + h2.slice(10, 16).join("");
        };
      } catch (e) {
      }
    }
    (function() {
      var queue = [], active = 0, MAX = 6;
      function pump() {
        while (active < MAX && queue.length) {
          var img = queue.shift();
          var src = img.getAttribute("data-zv-src");
          if (!src || !img.isConnected) continue;
          img.removeAttribute("data-zv-src");
          active++;
          var done = function() {
            active--;
            this.removeEventListener("load", done);
            this.removeEventListener("error", done);
            pump();
          };
          img.addEventListener("load", done);
          img.addEventListener("error", done);
          img.src = src;
        }
      }
      function load(img) {
        if (queue.indexOf(img) < 0) {
          queue.push(img);
          pump();
        }
      }
      var io = w.IntersectionObserver ? new w.IntersectionObserver(function(entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting || entries[i].intersectionRatio > 0) {
            io.unobserve(entries[i].target);
            load(entries[i].target);
          }
        }
      }, { rootMargin: "400px 400px" }) : null;
      function scan(node) {
        if (!node || node.nodeType !== 1) return;
        var list = node.matches && node.matches("img[data-zv-src]") ? [node] : [];
        var inner = node.querySelectorAll ? node.querySelectorAll("img[data-zv-src]") : [];
        for (var i = 0; i < inner.length; i++) list.push(inner[i]);
        for (var j = 0; j < list.length; j++) {
          if (io) io.observe(list[j]);
          else load(list[j]);
        }
      }
      function start() {
        scan(d.body);
        new w.MutationObserver(function(muts) {
          for (var i = 0; i < muts.length; i++) for (var k = 0; k < muts[i].addedNodes.length; k++) scan(muts[i].addedNodes[k]);
        }).observe(d.body, { childList: true, subtree: true });
      }
      if (d.body) start();
      else d.addEventListener("DOMContentLoaded", start);
    })();
  })();

  // web/public/js/util.js
  function h(tag, props, ...children) {
    const el = document.createElement(tag);
    if (props) {
      for (const [key, value] of Object.entries(props)) {
        if (value == null || value === false) continue;
        if (key === "class") el.className = value;
        else if (key === "text") el.textContent = value;
        else if (key === "style") el.style.cssText = value;
        else if (key.startsWith("on") && typeof value === "function") el.addEventListener(key.slice(2), value);
        else if (key === "dataset") Object.assign(el.dataset, value);
        else if (value === true) el.setAttribute(key, "");
        else el.setAttribute(key, value);
      }
    }
    append(el, window.__zenvioMixed ? window.__zenvioMixed(children) : children);
    return el;
  }
  function append(el, children) {
    for (const child of children) {
      if (child == null || child === false) continue;
      if (Array.isArray(child)) append(el, child);
      else el.append(child instanceof Node ? child : String(child));
    }
  }
  var PREFIX_KEY = "zenvio.";
  (function migrateLegacyKeys() {
    try {
      if (localStorage.getItem("zenvio.keysMigrated")) return;
      const old = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith("daanio.")) old.push(k);
      }
      for (const k of old) {
        const nk = PREFIX_KEY + k.slice("daanio.".length);
        if (localStorage.getItem(nk) == null) localStorage.setItem(nk, localStorage.getItem(k));
        localStorage.removeItem(k);
      }
      localStorage.setItem("zenvio.keysMigrated", "1");
      if (old.length) {
        try {
          indexedDB.deleteDatabase("daanio");
        } catch (e) {
        }
      }
    } catch (e) {
    }
  })();
  var store = {
    get(key, fallback = null) {
      try {
        const raw = localStorage.getItem(PREFIX_KEY + key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(PREFIX_KEY + key, JSON.stringify(value));
        return true;
      } catch (e) {
        return false;
      }
    },
    remove(key) {
      try {
        localStorage.removeItem(PREFIX_KEY + key);
      } catch (e) {
      }
    }
  };
  var session = {
    get(key, fallback = null) {
      try {
        const raw = sessionStorage.getItem(PREFIX_KEY + key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        if (value == null) sessionStorage.removeItem(PREFIX_KEY + key);
        else sessionStorage.setItem(PREFIX_KEY + key, JSON.stringify(value));
      } catch (e) {
      }
    }
  };
  var dbPromise = null;
  function db() {
    if (!dbPromise) {
      dbPromise = new Promise((resolve) => {
        try {
          const req = indexedDB.open("zenvio", 1);
          req.onupgradeneeded = () => req.result.createObjectStore("content");
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
          req.onblocked = () => resolve(null);
        } catch (e) {
          resolve(null);
        }
      });
    }
    return dbPromise;
  }
  var cache = {
    async get(key) {
      const d = await db();
      if (!d) return null;
      return new Promise((resolve) => {
        try {
          const req = d.transaction("content").objectStore("content").get(key);
          req.onsuccess = () => {
            var _a;
            return resolve((_a = req.result) != null ? _a : null);
          };
          req.onerror = () => resolve(null);
        } catch (e) {
          resolve(null);
        }
      });
    },
    async set(key, value) {
      const d = await db();
      if (!d) return;
      try {
        d.transaction("content", "readwrite").objectStore("content").put(value, key);
      } catch (e) {
      }
    },
    async remove(key) {
      const d = await db();
      if (!d) return;
      try {
        d.transaction("content", "readwrite").objectStore("content").delete(key);
      } catch (e) {
      }
    }
  };
  async function wipeLocalData() {
    for (const area of ["localStorage", "sessionStorage"]) {
      try {
        const s = window[area];
        const keys = [];
        for (let i = 0; i < s.length; i++) {
          const k = s.key(i);
          if (k && k.startsWith("zenvio") && !k.startsWith("zenvio.tvupdate.")) keys.push(k);
        }
        for (const k of keys) s.removeItem(k);
      } catch (e) {
      }
    }
    try {
      const d = await dbPromise;
      d == null ? void 0 : d.close();
    } catch (e) {
    }
    dbPromise = null;
    await new Promise((resolve) => {
      try {
        const req = indexedDB.deleteDatabase("zenvio");
        req.onsuccess = req.onerror = req.onblocked = () => resolve();
      } catch (e) {
        resolve();
      }
    });
  }
  var APP_VERSION = "1.1";
  function platform() {
    const p = typeof window !== "undefined" ? window.ZENVIO_PLATFORM : null;
    return p && typeof p === "object" ? p : null;
  }
  function proxied(url, raw = false) {
    const p = platform();
    if (p && typeof p.proxify === "function") return p.proxify(url, raw);
    return "/proxy?url=" + encodeURIComponent(url) + (raw ? "&raw=1" : "");
  }
  var LoadError = class extends Error {
  };
  async function fetchViaProxy(url, { timeout = 6e4 } = {}) {
    var _a;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    let res;
    try {
      res = await fetch(proxied(url, true), { signal: controller.signal });
    } catch (e) {
      clearTimeout(timer);
      if (e.name === "AbortError") throw new LoadError("De server reageert niet (time-out).");
      throw new LoadError(((_a = platform()) == null ? void 0 : _a.networkErrorMessage) || "Kan de lokale Zenvio-server niet bereiken. Draait start.cmd nog?");
    }
    clearTimeout(timer);
    if (res.status === 502) {
      const detail = (await res.text().catch(() => "")).replace(/^Kan de server niet bereiken:\s*/, "");
      throw new LoadError("Kan de server niet bereiken. Controleer het adres." + (detail ? " (".concat(detail, ")") : ""));
    }
    if (!res.ok) throw new LoadError("De server gaf foutcode ".concat(res.status, "."));
    return res;
  }
  async function fetchJSON(url, opts) {
    const res = await fetchViaProxy(url, opts);
    const text2 = await res.text();
    try {
      return JSON.parse(text2);
    } catch (e) {
      throw new LoadError("Onverwacht antwoord van de server. Controleer het adres en je gegevens.");
    }
  }
  async function fetchMaybeGzipText(url, opts) {
    const res = await fetchViaProxy(url, opts);
    const buf = await res.arrayBuffer();
    const bytes = new Uint8Array(buf);
    if (bytes.length > 2 && bytes[0] === 31 && bytes[1] === 139) {
      if (typeof DecompressionStream === "undefined") throw new LoadError("Deze browser kan geen .gz-bestanden uitpakken.");
      const stream = new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"));
      return await new Response(stream).text();
    }
    return new TextDecoder("utf-8").decode(bytes);
  }
  function formatTime(seconds) {
    const s = Math.max(0, Math.floor(seconds || 0));
    const hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return hh > 0 ? "".concat(hh, ":").concat(pad(mm), ":").concat(pad(ss)) : "".concat(mm, ":").concat(pad(ss));
  }
  function clock(date) {
    return date.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
  }
  function today() {
    const d = /* @__PURE__ */ new Date();
    return "".concat(d.getFullYear(), "-").concat(String(d.getMonth() + 1).padStart(2, "0"), "-").concat(String(d.getDate()).padStart(2, "0"));
  }
  function uuid() {
    if (crypto.randomUUID) return crypto.randomUUID().toUpperCase();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      return (c === "x" ? r : r & 3 | 8).toString(16);
    }).toUpperCase();
  }
  function toISO(ms) {
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) return "1970-01-01T00:00:00Z";
    return d.toISOString().replace(/\.\d{3}Z$/, "Z");
  }
  function isoNow() {
    return toISO(Date.now());
  }
  async function sha256Hex(text2) {
    const bytes = new TextEncoder().encode(text2);
    if (crypto.subtle) {
      try {
        const buf = await crypto.subtle.digest("SHA-256", bytes);
        return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
      } catch (e) {
      }
    }
    return sha256Fallback(bytes);
  }
  function sha256Fallback(bytes) {
    const K = [];
    const H = [];
    let n = 2, found = 0;
    const frac = (x) => (x - Math.floor(x)) * 4294967296 >>> 0;
    while (found < 64) {
      let prime = true;
      for (let f = 2; f * f <= n; f++) if (n % f === 0) {
        prime = false;
        break;
      }
      if (prime) {
        if (found < 8) H[found] = frac(Math.pow(n, 1 / 2));
        K[found] = frac(Math.pow(n, 1 / 3));
        found++;
      }
      n++;
    }
    const len = bytes.length;
    const total = len + 9 + 63 >> 6 << 6;
    const m = new Uint8Array(total);
    m.set(bytes);
    m[len] = 128;
    const bits = len * 8;
    const dv = new DataView(m.buffer);
    dv.setUint32(total - 4, bits >>> 0);
    dv.setUint32(total - 8, Math.floor(bits / 4294967296));
    const w = new Uint32Array(64);
    const rotr = (x, r) => x >>> r | x << 32 - r;
    for (let off = 0; off < total; off += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ w[i - 15] >>> 3;
        const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ w[i - 2] >>> 10;
        w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
      }
      let [a, b, c, d, e, f, g, hh] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = e & f ^ ~e & g;
        const t1 = hh + S1 + ch + K[i] + w[i] >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = a & b ^ a & c ^ b & c;
        const t2 = S0 + maj >>> 0;
        hh = g;
        g = f;
        f = e;
        e = d + t1 >>> 0;
        d = c;
        c = b;
        b = a;
        a = t1 + t2 >>> 0;
      }
      H[0] = H[0] + a >>> 0;
      H[1] = H[1] + b >>> 0;
      H[2] = H[2] + c >>> 0;
      H[3] = H[3] + d >>> 0;
      H[4] = H[4] + e >>> 0;
      H[5] = H[5] + f >>> 0;
      H[6] = H[6] + g >>> 0;
      H[7] = H[7] + hh >>> 0;
    }
    return H.map((x) => x.toString(16).padStart(8, "0")).join("");
  }
  function normalizeTitle(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
  }
  var PREFIX = /^\s*(?:\[[^\]]{1,12}\]|\([^)]{1,12}\)|\|[^|]{1,12}\||[A-Z0-9+]{2,6}\s*[-|:])\s*/;
  var TAIL = /\s*(?:[([](?:[A-Za-z]{2,3}|[A-Za-z0-9+ -]{0,4}(?:4K|HD|SD|UHD|FHD|MULTI|SUB|DUB)[A-Za-z0-9+ -]{0,6})[)\]]|\b(?:4K|UHD|FHD|HD|HEVC)\b|[ᴬ-ᵡ]+)\s*$/;
  var YEAR = /[\s\-.:([]*(?:19|20)\d{2}[)\]]?\s*$/;
  function titleVariants(name) {
    const out = /* @__PURE__ */ new Set();
    let s = String(name || "").trim();
    const add = (v) => {
      const n = normalizeTitle(v);
      if (n.length >= 2) out.add(n);
    };
    add(s);
    for (let i = 0; i < 3; i++) {
      const stripped = s.replace(PREFIX, "");
      if (stripped === s || !stripped.trim()) break;
      s = stripped;
      add(s);
    }
    for (const v of [String(name || "").trim(), s]) {
      let t = v;
      for (let i = 0; i < 4; i++) {
        const next = t.replace(TAIL, "").replace(YEAR, "");
        if (next === t || !next.trim()) break;
        t = next;
        add(t);
      }
    }
    return [...out];
  }
  function titleKey(name) {
    let s = String(name || "").trim();
    const tags = [];
    for (let i = 0; i < 3; i++) {
      const m = PREFIX.exec(s);
      if (!m || !s.slice(m[0].length).trim()) break;
      const tag = m[0].replace(/[\s\-|:[\]()]+/g, " ").trim();
      if (tag) tags.push(tag);
      s = s.slice(m[0].length);
    }
    let year = null;
    for (let i = 0; i < 5; i++) {
      const y = /(?:19|20)\d{2}/.exec((YEAR.exec(s) || [""])[0]);
      if (y && !year) year = y[0];
      const tail = (TAIL.exec(s) || [""])[0];
      const q = /\b(?:4K|UHD|FHD|HD|HEVC)\b/i.exec(tail);
      if (q) tags.push(q[0].toUpperCase());
      const next = s.replace(TAIL, "").replace(YEAR, "");
      if (next === s || !next.trim()) break;
      s = next;
    }
    if (!year) {
      const y = /\((?:19|20)\d{2}\)/.exec(String(name || ""));
      if (y) year = y[0].slice(1, 5);
    }
    return { base: normalizeTitle(s), year, label: [...new Set(tags)].join(" · ") };
  }
  function debounce(fn, ms) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), ms);
    };
  }

  // web/public/js/parsers.js
  var ATTR = /([A-Za-z0-9_-]+)="([^"]*)"/g;
  function attributes(line) {
    const result = {};
    for (const m of line.matchAll(ATTR)) result[m[1].toLowerCase()] = m[2];
    return result;
  }
  function nameFrom(line) {
    const quote = line.lastIndexOf('"');
    const tail = quote >= 0 ? line.slice(quote + 1) : line;
    const comma = tail.indexOf(",");
    return comma < 0 ? "" : tail.slice(comma + 1).trim();
  }
  function isURL(s) {
    try {
      new URL(s);
      return true;
    } catch (e) {
      return false;
    }
  }
  function parseM3U(text2) {
    const content = { live: [], movies: [], series: [], epgURL: null };
    const seen = /* @__PURE__ */ new Set();
    let pending = null;
    let pendingName = "";
    let pendingGroup = null;
    let counter = 0;
    for (const rawLine of text2.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith("#EXTM3U")) {
        const attrs = attributes(line);
        content.epgURL = attrs["url-tvg"] || attrs["x-tvg-url"] || null;
      } else if (line.startsWith("#EXTINF")) {
        pending = attributes(line);
        pendingName = nameFrom(line);
      } else if (line.startsWith("#EXTGRP:")) {
        pendingGroup = line.slice("#EXTGRP:".length);
      } else if (line.startsWith("#")) {
        continue;
      } else if (pending && isURL(line)) {
        counter++;
        const lower = line.toLowerCase();
        const type = lower.includes("/movie/") ? "movie" : lower.includes("/series/") ? "series" : "live";
        const group = pending["group-title"] || pendingGroup || "Overig";
        const name = pendingName || pending["tvg-name"] || "Zender ".concat(counter);
        const id = group + "|" + line;
        const attrs = pending;
        pending = null;
        pendingGroup = null;
        if (seen.has(id)) continue;
        seen.add(id);
        const item = {
          id,
          type,
          name,
          group,
          logo: attrs["tvg-logo"] || null,
          url: line,
          epgID: attrs["tvg-id"] || null
        };
        if (type === "live") content.live.push(item);
        else if (type === "movie") content.movies.push(item);
        else content.series.push(item);
      }
    }
    return content;
  }
  function xmltvDate(s) {
    if (!s) return null;
    const m = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})?\s*([+-]\d{2}):?(\d{2})?/.exec(s.trim());
    if (!m) return null;
    let t = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0));
    if (m[7]) {
      const sign = m[7][0] === "-" ? -1 : 1;
      const offset = sign * (Math.abs(+m[7]) * 60 + +(m[8] || 0));
      t -= offset * 6e4;
    }
    return t;
  }
  function parseXMLTV(text2, channels) {
    const from = Date.now() - 2 * 36e5;
    const to = Date.now() + 36 * 36e5;
    const doc = new DOMParser().parseFromString(text2, "application/xml");
    const result = {};
    const programmes = doc.getElementsByTagName("programme");
    for (let i = 0; i < programmes.length; i++) {
      const p = programmes[i];
      const channel = p.getAttribute("channel");
      if (!channel || !channels.has(channel)) continue;
      const start = xmltvDate(p.getAttribute("start"));
      const end = xmltvDate(p.getAttribute("stop"));
      if (start == null || end == null || end <= from || start >= to) continue;
      const titleEl = p.getElementsByTagName("title")[0];
      const descEl = p.getElementsByTagName("desc")[0];
      (result[channel] || (result[channel] = [])).push({
        title: titleEl ? titleEl.textContent.trim() : "",
        desc: descEl ? descEl.textContent.trim() : null,
        start,
        end
      });
    }
    for (const key of Object.keys(result)) result[key].sort((a, b) => a.start - b.start);
    return result;
  }

  // web/public/js/xtream.js
  var jStr = (v) => v == null ? null : typeof v === "string" ? v : typeof v === "number" || typeof v === "boolean" ? String(v) : null;
  var jText = (v) => {
    const s = jStr(v);
    return s && s.trim() ? s.trim() : null;
  };
  var jInt = (v) => {
    const n = parseInt(jStr(v), 10);
    return Number.isFinite(n) ? n : null;
  };
  var jNum = (v) => {
    const n = parseFloat(jStr(v));
    return Number.isFinite(n) ? n : null;
  };
  var jURL = (v) => {
    const s = jText(v);
    return s && /^https?:\/\//i.test(s) ? s : null;
  };
  function base64(s) {
    if (!s) return s;
    try {
      const bin = atob(s);
      return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
    } catch (e) {
      return s;
    }
  }
  var XtreamClient = class {
    constructor(source) {
      let s = (source.url || "").trim();
      if (!/^http/i.test(s)) s = "http://" + s;
      s = s.replace(/\/+$/, "");
      this.server = s;
      this.username = (source.username || "").trim();
      this.password = (source.password || "").trim();
    }
    apiURL(action, extra = {}) {
      let url;
      try {
        url = new URL(this.server + "/player_api.php");
      } catch (e) {
        throw new LoadError("Ongeldig serveradres.");
      }
      url.searchParams.set("username", this.username);
      url.searchParams.set("password", this.password);
      if (action) url.searchParams.set("action", action);
      for (const [k, v] of Object.entries(extra)) url.searchParams.set(k, v);
      return url.toString();
    }
    fetch(action, extra) {
      return fetchJSON(this.apiURL(action, extra), { timeout: 12e4 });
    }
    async fetchArray(action) {
      const data = await this.fetch(action);
      return Array.isArray(data) ? data.filter((x) => x && typeof x === "object") : [];
    }
    async categories(action) {
      const map = /* @__PURE__ */ new Map();
      for (const c of await this.fetchArray(action)) {
        const id = jStr(c.category_id);
        if (id != null) map.set(id, jText(c.category_name) || "Overig");
      }
      return map;
    }
    async authenticate() {
      let data;
      try {
        data = await this.fetch(null);
      } catch (e) {
        if (e.message.startsWith("Onverwacht")) throw new LoadError("Inloggen mislukt. Controleer server, gebruikersnaam en wachtwoord.");
        throw e;
      }
      if (!data || !data.user_info || jStr(data.user_info.auth) !== "1") {
        throw new LoadError("Inloggen mislukt. Controleer server, gebruikersnaam en wachtwoord.");
      }
    }
    get user() {
      return encodeURIComponent(this.username);
    }
    get pass() {
      return encodeURIComponent(this.password);
    }
    async loadAll() {
      await this.authenticate();
      const [lc, vc, sc, lr, vr, sr] = await Promise.all([
        this.categories("get_live_categories"),
        this.categories("get_vod_categories"),
        this.categories("get_series_categories"),
        this.fetchArray("get_live_streams"),
        this.fetchArray("get_vod_streams"),
        this.fetchArray("get_series")
      ]);
      const group = (d, cats) => {
        const id = jStr(d.category_id);
        return id != null && cats.get(id) || "Overig";
      };
      const { server, user, pass } = this;
      const live = [];
      for (const d of lr) {
        const id = jInt(d.stream_id);
        if (id == null) continue;
        live.push({
          id: "live-".concat(id),
          type: "live",
          name: jText(d.name) || "Zender ".concat(id),
          group: group(d, lc),
          logo: jURL(d.stream_icon),
          url: "".concat(server, "/live/").concat(user, "/").concat(pass, "/").concat(id, ".m3u8"),
          epgID: jText(d.epg_channel_id),
          xid: id
        });
      }
      const movies = [];
      for (const d of vr) {
        const id = jInt(d.stream_id);
        if (id == null) continue;
        const ext = jText(d.container_extension) || "mp4";
        movies.push({
          id: "movie-".concat(id),
          type: "movie",
          name: jText(d.name) || "Film ".concat(id),
          group: group(d, vc),
          logo: jURL(d.stream_icon),
          url: "".concat(server, "/movie/").concat(user, "/").concat(pass, "/").concat(id, ".").concat(ext),
          xid: id,
          plot: jText(d.plot),
          rating: jText(d.rating),
          year: jText(d.year)
        });
      }
      const series = [];
      for (const d of sr) {
        const id = jInt(d.series_id);
        if (id == null) continue;
        const release = jText(d.releaseDate) || jText(d.release_date);
        series.push({
          id: "series-".concat(id),
          type: "series",
          name: jText(d.name) || "Serie ".concat(id),
          group: group(d, sc),
          logo: jURL(d.cover),
          xid: id,
          plot: jText(d.plot),
          rating: jText(d.rating),
          year: release ? release.slice(0, 4) : null
        });
      }
      return { live, movies, series, epgURL: null };
    }
    async episodes(seriesID) {
      var _a, _b;
      const root = await this.fetch("get_series_info", { series_id: String(seriesID) });
      const raw = [];
      const eps = root && root.episodes;
      if (eps && !Array.isArray(eps) && typeof eps === "object") {
        for (const [seasonKey, list] of Object.entries(eps)) {
          if (!Array.isArray(list)) continue;
          for (const e of list) {
            if (e && typeof e === "object") raw.push(e.season == null ? __spreadProps(__spreadValues({}, e), { season: seasonKey }) : e);
          }
        }
      } else if (Array.isArray(eps)) {
        for (const v of eps) {
          if (Array.isArray(v)) raw.push(...v.filter((x) => x && typeof x === "object"));
          else if (v && typeof v === "object") raw.push(v);
        }
      }
      const info = root && root.info || {};
      const { server, user, pass } = this;
      const episodes = [];
      for (const e of raw) {
        const id = jStr(e.id);
        if (id == null) continue;
        const ext = jText(e.container_extension) || "mp4";
        const ei = e.info && typeof e.info === "object" ? e.info : {};
        episodes.push({
          id,
          season: (_a = jInt(e.season)) != null ? _a : 1,
          number: (_b = jInt(e.episode_num)) != null ? _b : 0,
          title: jText(e.title) || "Aflevering",
          plot: jText(ei.plot),
          image: jURL(ei.movie_image),
          duration: jNum(ei.duration_secs),
          url: "".concat(server, "/series/").concat(user, "/").concat(pass, "/").concat(id, ".").concat(ext)
        });
      }
      episodes.sort((a, b) => a.season - b.season || a.number - b.number);
      return { episodes, plot: jText(info.plot), cover: jURL(info.cover) };
    }
    async shortEPG(streamID) {
      const root = await this.fetch("get_short_epg", { stream_id: String(streamID), limit: "6" });
      const listings = root && Array.isArray(root.epg_listings) ? root.epg_listings : [];
      const programs = [];
      for (const e of listings) {
        const start = jNum(e.start_timestamp), stop = jNum(e.stop_timestamp);
        if (start == null || stop == null) continue;
        programs.push({ title: base64(jStr(e.title)) || "", desc: base64(jStr(e.description)), start: start * 1e3, end: stop * 1e3 });
      }
      return programs.sort((a, b) => a.start - b.start);
    }
  };

  // web/public/js/categories.js
  var SORTS = ["playlist", "alpha", "count", "custom"];
  var SORT_LABEL = { playlist: "Zoals playlist", alpha: "A–Z", count: "Meeste titels", custom: "Eigen volgorde" };
  var defaultPrefs = () => ({ sort: "playlist", order: [], hidden: [], merges: [] });
  var strings = (v) => {
    if (!Array.isArray(v)) return [];
    const seen = /* @__PURE__ */ new Set();
    const out = [];
    for (const s of v) if (typeof s === "string" && s && !seen.has(s)) {
      seen.add(s);
      out.push(s);
    }
    return out;
  };
  function normalizePrefs(raw) {
    const p = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    const merges = (Array.isArray(p.merges) ? p.merges : []).filter((m) => m && typeof m.name === "string" && m.name.trim()).map((m) => ({ name: m.name, groups: strings(m.groups) })).filter((m) => m.groups.length);
    return {
      sort: SORTS.includes(p.sort) ? p.sort : "playlist",
      order: strings(p.order),
      hidden: strings(p.hidden),
      merges
    };
  }
  function isDefaultPrefs(p) {
    var _a, _b, _c;
    return !p || (p.sort || "playlist") === "playlist" && !((_a = p.order) == null ? void 0 : _a.length) && !((_b = p.hidden) == null ? void 0 : _b.length) && !((_c = p.merges) == null ? void 0 : _c.length);
  }
  var NL_GROUP = /(?:^|[^A-Za-z0-9])(?:NL|NLD|NETHERLANDS|NEDERLANDS?|DUTCH|HOLLAND|Nederlands?|Dutch)(?=$|[^A-Za-z0-9])/;
  var EN_GROUP = /^[^A-Za-z0-9]*(?:EN|ENG|UK|GB|US|USA)(?=$|[^A-Za-z0-9])|[([|]\s*(?:EN|ENG|UK|GB|US|USA)\s*(?=$|[)\]|])|(?:^|[^A-Za-z0-9])(?:ENGLISH|English)(?=$|[^A-Za-z0-9])/;
  function languageRank(name) {
    const s = String(name || "");
    if (NL_GROUP.test(s)) return 0;
    if (EN_GROUP.test(s)) return 1;
    return 2;
  }
  var ADULT_GROUP = /(?:^|[^A-Za-z0-9])(?:XXX+|ADULTS?(?![\s_-]*SWIM)|ADULTOS|ADULTE|ERWACHSENE|VOLWASSENEN|18\s*\+|\+\s*18|PORN\w*|EROTI\w*|PLAYBOY|HUSTLER|BRAZZERS|PENTHOUSE|DORCEL|REDLIGHT|RED\s+LIGHT|ONLYFANS|SEXY?|HOT\s+GIRLS)(?=$|[^A-Za-z0-9])/i;
  function isAdultGroup(name) {
    return ADULT_GROUP.test(String(name || ""));
  }
  var collator = null;
  var compare = (a, b) => {
    if (!collator) collator = new Intl.Collator(void 0, { sensitivity: "accent", numeric: false });
    return collator.compare(a, b);
  };
  function applyCategoryPrefs(items, prefs) {
    const p = normalizePrefs(prefs);
    const target = /* @__PURE__ */ new Map();
    for (const m of p.merges) for (const g of m.groups) if (!target.has(g)) target.set(g, m.name);
    const byName = /* @__PURE__ */ new Map();
    const groupOf = /* @__PURE__ */ new Map();
    const list = [];
    for (const item of items || []) {
      const g = item.group;
      let name = groupOf.get(g);
      if (name === void 0) {
        name = target.has(g) ? target.get(g) : g;
        groupOf.set(g, name);
        let entry = byName.get(name);
        if (!entry) {
          entry = { name, members: [], items: [], index: list.length };
          byName.set(name, entry);
          list.push(entry);
        }
        entry.members.push(g);
      }
      byName.get(name).items.push(item);
    }
    let sorted = list;
    if (p.sort === "alpha") sorted = list.slice().sort((a, b) => compare(a.name, b.name) || a.index - b.index);
    else if (p.sort === "count") sorted = list.slice().sort((a, b) => b.items.length - a.items.length || a.index - b.index);
    else if (p.sort === "custom") {
      const used = /* @__PURE__ */ new Set();
      sorted = [];
      for (const n of p.order) {
        const e = byName.get(n);
        if (e && !used.has(n)) {
          used.add(n);
          sorted.push(e);
        }
      }
      for (const e of list) if (!used.has(e.name)) sorted.push(e);
    }
    if (p.sort !== "custom") {
      const pos = new Map(sorted.map((e, i) => [e, i]));
      sorted = sorted.slice().sort((a, b) => languageRank(a.name) - languageRank(b.name) || pos.get(a) - pos.get(b));
    }
    const hidden = new Set(p.hidden);
    const itemsByGroup = /* @__PURE__ */ new Map();
    const all = [];
    const groups = [];
    for (const e of sorted) {
      itemsByGroup.set(e.name, e.items);
      const g = { name: e.name, count: e.items.length, members: e.members, hidden: hidden.has(e.name) };
      all.push(g);
      if (!g.hidden) groups.push(g);
    }
    return { groups, itemsByGroup, all, groupOf };
  }
  var SUPERSCRIPT = /[²³¹ʰ-˿ᴬ-ᶿ⁰-₟]+/g;
  var LABEL = /(^|[^0-9A-Za-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC\u{10000}-\u{1000B}\u{1000D}-\u{10026}\u{10028}-\u{1003A}\u{1003C}\u{1003D}\u{1003F}-\u{1004D}\u{10050}-\u{1005D}\u{10080}-\u{100FA}\u{10107}-\u{10133}\u{10140}-\u{10178}\u{1018A}\u{1018B}\u{10280}-\u{1029C}\u{102A0}-\u{102D0}\u{102E1}-\u{102FB}\u{10300}-\u{10323}\u{1032D}-\u{1034A}\u{10350}-\u{10375}\u{10380}-\u{1039D}\u{103A0}-\u{103C3}\u{103C8}-\u{103CF}\u{103D1}-\u{103D5}\u{10400}-\u{1049D}\u{104A0}-\u{104A9}\u{104B0}-\u{104D3}\u{104D8}-\u{104FB}\u{10500}-\u{10527}\u{10530}-\u{10563}\u{10570}-\u{1057A}\u{1057C}-\u{1058A}\u{1058C}-\u{10592}\u{10594}\u{10595}\u{10597}-\u{105A1}\u{105A3}-\u{105B1}\u{105B3}-\u{105B9}\u{105BB}\u{105BC}\u{105C0}-\u{105F3}\u{10600}-\u{10736}\u{10740}-\u{10755}\u{10760}-\u{10767}\u{10780}-\u{10785}\u{10787}-\u{107B0}\u{107B2}-\u{107BF}\u{10800}-\u{10805}\u{10808}\u{1080A}-\u{10835}\u{10837}\u{10838}\u{1083C}\u{1083F}-\u{10855}\u{10858}-\u{10876}\u{10879}-\u{1089E}\u{108A7}-\u{108AF}\u{108E0}-\u{108F2}\u{108F4}\u{108F5}\u{108FB}-\u{1091B}\u{10920}-\u{10939}\u{10940}-\u{10959}\u{10980}-\u{109B7}\u{109BC}-\u{109CF}\u{109D2}-\u{10A00}\u{10A10}-\u{10A13}\u{10A15}-\u{10A17}\u{10A19}-\u{10A35}\u{10A40}-\u{10A48}\u{10A60}-\u{10A7E}\u{10A80}-\u{10A9F}\u{10AC0}-\u{10AC7}\u{10AC9}-\u{10AE4}\u{10AEB}-\u{10AEF}\u{10B00}-\u{10B35}\u{10B40}-\u{10B55}\u{10B58}-\u{10B72}\u{10B78}-\u{10B91}\u{10BA9}-\u{10BAF}\u{10C00}-\u{10C48}\u{10C80}-\u{10CB2}\u{10CC0}-\u{10CF2}\u{10CFA}-\u{10D23}\u{10D30}-\u{10D39}\u{10D40}-\u{10D65}\u{10D6F}-\u{10D85}\u{10E60}-\u{10E7E}\u{10E80}-\u{10EA9}\u{10EB0}\u{10EB1}\u{10EC2}-\u{10EC7}\u{10ED9}-\u{10EEE}\u{10F00}-\u{10F27}\u{10F30}-\u{10F45}\u{10F51}-\u{10F54}\u{10F70}-\u{10F81}\u{10FB0}-\u{10FCB}\u{10FE0}-\u{10FF6}\u{11003}-\u{11037}\u{11052}-\u{1106F}\u{11071}\u{11072}\u{11075}\u{11083}-\u{110AF}\u{110D0}-\u{110E8}\u{110F0}-\u{110F9}\u{11103}-\u{11126}\u{11136}-\u{1113F}\u{11144}\u{11147}\u{11150}-\u{11172}\u{11176}\u{11183}-\u{111B2}\u{111C1}-\u{111C4}\u{111D0}-\u{111DA}\u{111DC}\u{111E1}-\u{111F4}\u{11200}-\u{11211}\u{11213}-\u{1122B}\u{1123F}\u{11240}\u{11280}-\u{11286}\u{11288}\u{1128A}-\u{1128D}\u{1128F}-\u{1129D}\u{1129F}-\u{112A8}\u{112B0}-\u{112DE}\u{112F0}-\u{112F9}\u{11305}-\u{1130C}\u{1130F}\u{11310}\u{11313}-\u{11328}\u{1132A}-\u{11330}\u{11332}\u{11333}\u{11335}-\u{11339}\u{1133D}\u{11350}\u{1135D}-\u{11361}\u{11380}-\u{11389}\u{1138B}\u{1138E}\u{11390}-\u{113B5}\u{113B7}\u{113D1}\u{113D3}\u{11400}-\u{11434}\u{11447}-\u{1144A}\u{11450}-\u{11459}\u{1145F}-\u{11461}\u{11480}-\u{114AF}\u{114C4}\u{114C5}\u{114C7}\u{114D0}-\u{114D9}\u{11580}-\u{115AE}\u{115D8}-\u{115DB}\u{11600}-\u{1162F}\u{11644}\u{11650}-\u{11659}\u{11680}-\u{116AA}\u{116B8}\u{116C0}-\u{116C9}\u{116D0}-\u{116E3}\u{11700}-\u{1171A}\u{11730}-\u{1173B}\u{11740}-\u{11746}\u{11800}-\u{1182B}\u{118A0}-\u{118F2}\u{118FF}-\u{11906}\u{11909}\u{1190C}-\u{11913}\u{11915}\u{11916}\u{11918}-\u{1192F}\u{1193F}\u{11941}\u{11950}-\u{11959}\u{119A0}-\u{119A7}\u{119AA}-\u{119D0}\u{119E1}\u{119E3}\u{11A00}\u{11A0B}-\u{11A32}\u{11A3A}\u{11A50}\u{11A5C}-\u{11A89}\u{11A9D}\u{11AB0}-\u{11AF8}\u{11B0A}\u{11BC0}-\u{11BE0}\u{11BF0}-\u{11BF9}\u{11C00}-\u{11C08}\u{11C0A}-\u{11C2E}\u{11C40}\u{11C50}-\u{11C6C}\u{11C72}-\u{11C8F}\u{11D00}-\u{11D06}\u{11D08}\u{11D09}\u{11D0B}-\u{11D30}\u{11D46}\u{11D50}-\u{11D59}\u{11D60}-\u{11D65}\u{11D67}\u{11D68}\u{11D6A}-\u{11D89}\u{11D98}\u{11DA0}-\u{11DA9}\u{11DB0}-\u{11DDB}\u{11DE0}-\u{11DE9}\u{11DF1}\u{11EE0}-\u{11EF2}\u{11F02}\u{11F04}-\u{11F10}\u{11F12}-\u{11F33}\u{11F50}-\u{11F59}\u{11FB0}\u{11FC0}-\u{11FD4}\u{12000}-\u{12399}\u{12400}-\u{1246F}\u{12475}-\u{12543}\u{12550}-\u{12686}\u{12F90}-\u{12FF0}\u{13000}-\u{1342F}\u{13441}-\u{13446}\u{13460}-\u{143FA}\u{14400}-\u{14646}\u{16100}-\u{1611D}\u{16130}-\u{16139}\u{16800}-\u{16A38}\u{16A40}-\u{16A5E}\u{16A60}-\u{16A69}\u{16A70}-\u{16ABE}\u{16AC0}-\u{16AC9}\u{16AD0}-\u{16AED}\u{16B00}-\u{16B2F}\u{16B40}-\u{16B43}\u{16B50}-\u{16B59}\u{16B5B}-\u{16B61}\u{16B63}-\u{16B77}\u{16B7D}-\u{16B8F}\u{16D40}-\u{16D6C}\u{16D70}-\u{16D79}\u{16E40}-\u{16E96}\u{16EA0}-\u{16EB8}\u{16EBB}-\u{16ED3}\u{16F00}-\u{16F4A}\u{16F50}\u{16F93}-\u{16F9F}\u{16FE0}\u{16FE1}\u{16FE3}\u{16FF2}-\u{16FF6}\u{17000}-\u{18CDA}\u{18CFF}-\u{18D20}\u{18D80}-\u{18DF2}\u{18E00}-\u{19191}\u{191A0}-\u{191D2}\u{1AFF0}-\u{1AFF3}\u{1AFF5}-\u{1AFFB}\u{1AFFD}\u{1AFFE}\u{1B000}-\u{1B128}\u{1B132}\u{1B150}-\u{1B152}\u{1B155}\u{1B164}-\u{1B168}\u{1B170}-\u{1B2FB}\u{1BC00}-\u{1BC6A}\u{1BC70}-\u{1BC7C}\u{1BC80}-\u{1BC88}\u{1BC90}-\u{1BC99}\u{1CCF0}-\u{1CCF9}\u{1D2C0}-\u{1D2D3}\u{1D2E0}-\u{1D2F3}\u{1D360}-\u{1D378}\u{1D400}-\u{1D454}\u{1D456}-\u{1D49C}\u{1D49E}\u{1D49F}\u{1D4A2}\u{1D4A5}\u{1D4A6}\u{1D4A9}-\u{1D4AC}\u{1D4AE}-\u{1D4B9}\u{1D4BB}\u{1D4BD}-\u{1D4C3}\u{1D4C5}-\u{1D505}\u{1D507}-\u{1D50A}\u{1D50D}-\u{1D514}\u{1D516}-\u{1D51C}\u{1D51E}-\u{1D539}\u{1D53B}-\u{1D53E}\u{1D540}-\u{1D544}\u{1D546}\u{1D54A}-\u{1D550}\u{1D552}-\u{1D6A6}\u{1D6A8}-\u{1D6C0}\u{1D6C2}-\u{1D6DA}\u{1D6DC}-\u{1D6FA}\u{1D6FC}-\u{1D714}\u{1D716}-\u{1D734}\u{1D736}-\u{1D74E}\u{1D750}-\u{1D76E}\u{1D770}-\u{1D788}\u{1D78A}-\u{1D7A8}\u{1D7AA}-\u{1D7C2}\u{1D7C4}-\u{1D7CB}\u{1D7CE}-\u{1D7FF}\u{1DF00}-\u{1DF81}\u{1DF90}-\u{1DF96}\u{1DFCD}-\u{1DFFF}\u{1E030}-\u{1E06D}\u{1E100}-\u{1E12C}\u{1E137}-\u{1E13D}\u{1E140}-\u{1E149}\u{1E14E}\u{1E290}-\u{1E2AD}\u{1E2C0}-\u{1E2EB}\u{1E2F0}-\u{1E2F9}\u{1E4D0}-\u{1E4EB}\u{1E4F0}-\u{1E4F9}\u{1E5D0}-\u{1E5ED}\u{1E5F0}-\u{1E5FA}\u{1E6C0}-\u{1E6DE}\u{1E6E0}-\u{1E6E2}\u{1E6E4}\u{1E6E5}\u{1E6E7}-\u{1E6ED}\u{1E6F0}-\u{1E6F4}\u{1E6FE}\u{1E6FF}\u{1E7E0}-\u{1E7E6}\u{1E7E8}-\u{1E7EB}\u{1E7ED}\u{1E7EE}\u{1E7F0}-\u{1E7FE}\u{1E800}-\u{1E8C4}\u{1E8C7}-\u{1E8CF}\u{1E900}-\u{1E943}\u{1E94B}\u{1E950}-\u{1E959}\u{1EC71}-\u{1ECAB}\u{1ECAD}-\u{1ECAF}\u{1ECB1}-\u{1ECB4}\u{1ED01}-\u{1ED2D}\u{1ED2F}-\u{1ED3D}\u{1EE00}-\u{1EE03}\u{1EE05}-\u{1EE1F}\u{1EE21}\u{1EE22}\u{1EE24}\u{1EE27}\u{1EE29}-\u{1EE32}\u{1EE34}-\u{1EE37}\u{1EE39}\u{1EE3B}\u{1EE42}\u{1EE47}\u{1EE49}\u{1EE4B}\u{1EE4D}-\u{1EE4F}\u{1EE51}\u{1EE52}\u{1EE54}\u{1EE57}\u{1EE59}\u{1EE5B}\u{1EE5D}\u{1EE5F}\u{1EE61}\u{1EE62}\u{1EE64}\u{1EE67}-\u{1EE6A}\u{1EE6C}-\u{1EE72}\u{1EE74}-\u{1EE77}\u{1EE79}-\u{1EE7C}\u{1EE7E}\u{1EE80}-\u{1EE89}\u{1EE8B}-\u{1EE9B}\u{1EEA1}-\u{1EEA3}\u{1EEA5}-\u{1EEA9}\u{1EEAB}-\u{1EEBB}\u{1F100}-\u{1F10C}\u{1FBF0}-\u{1FBF9}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B81E}\u{2B820}-\u{2CEAD}\u{2CEB0}-\u{2EBE0}\u{2EBF0}-\u{2EE5D}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}\u{31350}-\u{33479}\u{3D000}-\u{3FC3F}])(?:4K|UHD|FHD|HD|SD|HEVC|H\.?265|3840P|2160P|1080P|720P)(?=$|[^0-9A-Za-z\xAA\xB2\xB3\xB5\xB9\xBA\xBC-\xBE\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0558\u0559\u0560-\u0588\u058B\u058C\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u0660-\u0669\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07C0-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0966-\u096F\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09E6-\u09F1\u09F4-\u09F9\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A66-\u0A6F\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AE6-\u0AEF\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B66-\u0B6F\u0B71-\u0B77\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0BE6-\u0BF2\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C66-\u0C6F\u0C78-\u0C7E\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CE6-\u0CEF\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D58-\u0D61\u0D66-\u0D78\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DE6-\u0DEF\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F20-\u0F33\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F-\u1049\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u1090-\u1099\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A16\u1A20-\u1A54\u1A80-\u1A89\u1A90-\u1A99\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B50-\u1B59\u1B83-\u1BA0\u1BAE-\u1BE5\u1C00-\u1C23\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u208F-\u209F\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DD\uA7E2\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA830-\uA835\uA840-\uA873\uA882-\uA8B3\uA8D0-\uA8D9\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA900-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF-\uA9D9\uA9E0-\uA9E4\uA9E6-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA50-\uAA59\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB6C\uAB6D\uAB70-\uABE2\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC\u{10000}-\u{1000B}\u{1000D}-\u{10026}\u{10028}-\u{1003A}\u{1003C}\u{1003D}\u{1003F}-\u{1004D}\u{10050}-\u{1005D}\u{10080}-\u{100FA}\u{10107}-\u{10133}\u{10140}-\u{10178}\u{1018A}\u{1018B}\u{10280}-\u{1029C}\u{102A0}-\u{102D0}\u{102E1}-\u{102FB}\u{10300}-\u{10323}\u{1032D}-\u{1034A}\u{10350}-\u{10375}\u{10380}-\u{1039D}\u{103A0}-\u{103C3}\u{103C8}-\u{103CF}\u{103D1}-\u{103D5}\u{10400}-\u{1049D}\u{104A0}-\u{104A9}\u{104B0}-\u{104D3}\u{104D8}-\u{104FB}\u{10500}-\u{10527}\u{10530}-\u{10563}\u{10570}-\u{1057A}\u{1057C}-\u{1058A}\u{1058C}-\u{10592}\u{10594}\u{10595}\u{10597}-\u{105A1}\u{105A3}-\u{105B1}\u{105B3}-\u{105B9}\u{105BB}\u{105BC}\u{105C0}-\u{105F3}\u{10600}-\u{10736}\u{10740}-\u{10755}\u{10760}-\u{10767}\u{10780}-\u{10785}\u{10787}-\u{107B0}\u{107B2}-\u{107BF}\u{10800}-\u{10805}\u{10808}\u{1080A}-\u{10835}\u{10837}\u{10838}\u{1083C}\u{1083F}-\u{10855}\u{10858}-\u{10876}\u{10879}-\u{1089E}\u{108A7}-\u{108AF}\u{108E0}-\u{108F2}\u{108F4}\u{108F5}\u{108FB}-\u{1091B}\u{10920}-\u{10939}\u{10940}-\u{10959}\u{10980}-\u{109B7}\u{109BC}-\u{109CF}\u{109D2}-\u{10A00}\u{10A10}-\u{10A13}\u{10A15}-\u{10A17}\u{10A19}-\u{10A35}\u{10A40}-\u{10A48}\u{10A60}-\u{10A7E}\u{10A80}-\u{10A9F}\u{10AC0}-\u{10AC7}\u{10AC9}-\u{10AE4}\u{10AEB}-\u{10AEF}\u{10B00}-\u{10B35}\u{10B40}-\u{10B55}\u{10B58}-\u{10B72}\u{10B78}-\u{10B91}\u{10BA9}-\u{10BAF}\u{10C00}-\u{10C48}\u{10C80}-\u{10CB2}\u{10CC0}-\u{10CF2}\u{10CFA}-\u{10D23}\u{10D30}-\u{10D39}\u{10D40}-\u{10D65}\u{10D6F}-\u{10D85}\u{10E60}-\u{10E7E}\u{10E80}-\u{10EA9}\u{10EB0}\u{10EB1}\u{10EC2}-\u{10EC7}\u{10ED9}-\u{10EEE}\u{10F00}-\u{10F27}\u{10F30}-\u{10F45}\u{10F51}-\u{10F54}\u{10F70}-\u{10F81}\u{10FB0}-\u{10FCB}\u{10FE0}-\u{10FF6}\u{11003}-\u{11037}\u{11052}-\u{1106F}\u{11071}\u{11072}\u{11075}\u{11083}-\u{110AF}\u{110D0}-\u{110E8}\u{110F0}-\u{110F9}\u{11103}-\u{11126}\u{11136}-\u{1113F}\u{11144}\u{11147}\u{11150}-\u{11172}\u{11176}\u{11183}-\u{111B2}\u{111C1}-\u{111C4}\u{111D0}-\u{111DA}\u{111DC}\u{111E1}-\u{111F4}\u{11200}-\u{11211}\u{11213}-\u{1122B}\u{1123F}\u{11240}\u{11280}-\u{11286}\u{11288}\u{1128A}-\u{1128D}\u{1128F}-\u{1129D}\u{1129F}-\u{112A8}\u{112B0}-\u{112DE}\u{112F0}-\u{112F9}\u{11305}-\u{1130C}\u{1130F}\u{11310}\u{11313}-\u{11328}\u{1132A}-\u{11330}\u{11332}\u{11333}\u{11335}-\u{11339}\u{1133D}\u{11350}\u{1135D}-\u{11361}\u{11380}-\u{11389}\u{1138B}\u{1138E}\u{11390}-\u{113B5}\u{113B7}\u{113D1}\u{113D3}\u{11400}-\u{11434}\u{11447}-\u{1144A}\u{11450}-\u{11459}\u{1145F}-\u{11461}\u{11480}-\u{114AF}\u{114C4}\u{114C5}\u{114C7}\u{114D0}-\u{114D9}\u{11580}-\u{115AE}\u{115D8}-\u{115DB}\u{11600}-\u{1162F}\u{11644}\u{11650}-\u{11659}\u{11680}-\u{116AA}\u{116B8}\u{116C0}-\u{116C9}\u{116D0}-\u{116E3}\u{11700}-\u{1171A}\u{11730}-\u{1173B}\u{11740}-\u{11746}\u{11800}-\u{1182B}\u{118A0}-\u{118F2}\u{118FF}-\u{11906}\u{11909}\u{1190C}-\u{11913}\u{11915}\u{11916}\u{11918}-\u{1192F}\u{1193F}\u{11941}\u{11950}-\u{11959}\u{119A0}-\u{119A7}\u{119AA}-\u{119D0}\u{119E1}\u{119E3}\u{11A00}\u{11A0B}-\u{11A32}\u{11A3A}\u{11A50}\u{11A5C}-\u{11A89}\u{11A9D}\u{11AB0}-\u{11AF8}\u{11B0A}\u{11BC0}-\u{11BE0}\u{11BF0}-\u{11BF9}\u{11C00}-\u{11C08}\u{11C0A}-\u{11C2E}\u{11C40}\u{11C50}-\u{11C6C}\u{11C72}-\u{11C8F}\u{11D00}-\u{11D06}\u{11D08}\u{11D09}\u{11D0B}-\u{11D30}\u{11D46}\u{11D50}-\u{11D59}\u{11D60}-\u{11D65}\u{11D67}\u{11D68}\u{11D6A}-\u{11D89}\u{11D98}\u{11DA0}-\u{11DA9}\u{11DB0}-\u{11DDB}\u{11DE0}-\u{11DE9}\u{11DF1}\u{11EE0}-\u{11EF2}\u{11F02}\u{11F04}-\u{11F10}\u{11F12}-\u{11F33}\u{11F50}-\u{11F59}\u{11FB0}\u{11FC0}-\u{11FD4}\u{12000}-\u{12399}\u{12400}-\u{1246F}\u{12475}-\u{12543}\u{12550}-\u{12686}\u{12F90}-\u{12FF0}\u{13000}-\u{1342F}\u{13441}-\u{13446}\u{13460}-\u{143FA}\u{14400}-\u{14646}\u{16100}-\u{1611D}\u{16130}-\u{16139}\u{16800}-\u{16A38}\u{16A40}-\u{16A5E}\u{16A60}-\u{16A69}\u{16A70}-\u{16ABE}\u{16AC0}-\u{16AC9}\u{16AD0}-\u{16AED}\u{16B00}-\u{16B2F}\u{16B40}-\u{16B43}\u{16B50}-\u{16B59}\u{16B5B}-\u{16B61}\u{16B63}-\u{16B77}\u{16B7D}-\u{16B8F}\u{16D40}-\u{16D6C}\u{16D70}-\u{16D79}\u{16E40}-\u{16E96}\u{16EA0}-\u{16EB8}\u{16EBB}-\u{16ED3}\u{16F00}-\u{16F4A}\u{16F50}\u{16F93}-\u{16F9F}\u{16FE0}\u{16FE1}\u{16FE3}\u{16FF2}-\u{16FF6}\u{17000}-\u{18CDA}\u{18CFF}-\u{18D20}\u{18D80}-\u{18DF2}\u{18E00}-\u{19191}\u{191A0}-\u{191D2}\u{1AFF0}-\u{1AFF3}\u{1AFF5}-\u{1AFFB}\u{1AFFD}\u{1AFFE}\u{1B000}-\u{1B128}\u{1B132}\u{1B150}-\u{1B152}\u{1B155}\u{1B164}-\u{1B168}\u{1B170}-\u{1B2FB}\u{1BC00}-\u{1BC6A}\u{1BC70}-\u{1BC7C}\u{1BC80}-\u{1BC88}\u{1BC90}-\u{1BC99}\u{1CCF0}-\u{1CCF9}\u{1D2C0}-\u{1D2D3}\u{1D2E0}-\u{1D2F3}\u{1D360}-\u{1D378}\u{1D400}-\u{1D454}\u{1D456}-\u{1D49C}\u{1D49E}\u{1D49F}\u{1D4A2}\u{1D4A5}\u{1D4A6}\u{1D4A9}-\u{1D4AC}\u{1D4AE}-\u{1D4B9}\u{1D4BB}\u{1D4BD}-\u{1D4C3}\u{1D4C5}-\u{1D505}\u{1D507}-\u{1D50A}\u{1D50D}-\u{1D514}\u{1D516}-\u{1D51C}\u{1D51E}-\u{1D539}\u{1D53B}-\u{1D53E}\u{1D540}-\u{1D544}\u{1D546}\u{1D54A}-\u{1D550}\u{1D552}-\u{1D6A6}\u{1D6A8}-\u{1D6C0}\u{1D6C2}-\u{1D6DA}\u{1D6DC}-\u{1D6FA}\u{1D6FC}-\u{1D714}\u{1D716}-\u{1D734}\u{1D736}-\u{1D74E}\u{1D750}-\u{1D76E}\u{1D770}-\u{1D788}\u{1D78A}-\u{1D7A8}\u{1D7AA}-\u{1D7C2}\u{1D7C4}-\u{1D7CB}\u{1D7CE}-\u{1D7FF}\u{1DF00}-\u{1DF81}\u{1DF90}-\u{1DF96}\u{1DFCD}-\u{1DFFF}\u{1E030}-\u{1E06D}\u{1E100}-\u{1E12C}\u{1E137}-\u{1E13D}\u{1E140}-\u{1E149}\u{1E14E}\u{1E290}-\u{1E2AD}\u{1E2C0}-\u{1E2EB}\u{1E2F0}-\u{1E2F9}\u{1E4D0}-\u{1E4EB}\u{1E4F0}-\u{1E4F9}\u{1E5D0}-\u{1E5ED}\u{1E5F0}-\u{1E5FA}\u{1E6C0}-\u{1E6DE}\u{1E6E0}-\u{1E6E2}\u{1E6E4}\u{1E6E5}\u{1E6E7}-\u{1E6ED}\u{1E6F0}-\u{1E6F4}\u{1E6FE}\u{1E6FF}\u{1E7E0}-\u{1E7E6}\u{1E7E8}-\u{1E7EB}\u{1E7ED}\u{1E7EE}\u{1E7F0}-\u{1E7FE}\u{1E800}-\u{1E8C4}\u{1E8C7}-\u{1E8CF}\u{1E900}-\u{1E943}\u{1E94B}\u{1E950}-\u{1E959}\u{1EC71}-\u{1ECAB}\u{1ECAD}-\u{1ECAF}\u{1ECB1}-\u{1ECB4}\u{1ED01}-\u{1ED2D}\u{1ED2F}-\u{1ED3D}\u{1EE00}-\u{1EE03}\u{1EE05}-\u{1EE1F}\u{1EE21}\u{1EE22}\u{1EE24}\u{1EE27}\u{1EE29}-\u{1EE32}\u{1EE34}-\u{1EE37}\u{1EE39}\u{1EE3B}\u{1EE42}\u{1EE47}\u{1EE49}\u{1EE4B}\u{1EE4D}-\u{1EE4F}\u{1EE51}\u{1EE52}\u{1EE54}\u{1EE57}\u{1EE59}\u{1EE5B}\u{1EE5D}\u{1EE5F}\u{1EE61}\u{1EE62}\u{1EE64}\u{1EE67}-\u{1EE6A}\u{1EE6C}-\u{1EE72}\u{1EE74}-\u{1EE77}\u{1EE79}-\u{1EE7C}\u{1EE7E}\u{1EE80}-\u{1EE89}\u{1EE8B}-\u{1EE9B}\u{1EEA1}-\u{1EEA3}\u{1EEA5}-\u{1EEA9}\u{1EEAB}-\u{1EEBB}\u{1F100}-\u{1F10C}\u{1FBF0}-\u{1FBF9}\u{20000}-\u{2A6DF}\u{2A700}-\u{2B81E}\u{2B820}-\u{2CEAD}\u{2CEB0}-\u{2EBE0}\u{2EBF0}-\u{2EE5D}\u{2F800}-\u{2FA1D}\u{30000}-\u{3134A}\u{31350}-\u{33479}\u{3D000}-\u{3FC3F}])/giu;
  var EMPTY_BRACKETS = /[([{]\s*[)\]}]/g;
  var SEPARATORS = /\s*([-–—|:/])(?:\s*[-–—|:/])+\s*/g;
  var EDGE_SEPARATORS = /^[\s\-–—|:/]+|[\s\-–—|:/]+$/g;
  function baseGroupName(name) {
    let s = String(name || "").replace(SUPERSCRIPT, " ");
    for (let i = 0; i < 3; i++) {
      const before = s;
      s = s.replace(LABEL, "$1").replace(EMPTY_BRACKETS, " ");
      if (s === before) break;
    }
    s = s.replace(SEPARATORS, " $1 ").replace(EDGE_SEPARATORS, "").replace(/\s+/g, " ").trim();
    return s.toLocaleLowerCase();
  }
  function suggestMerges(groupNames) {
    const buckets = /* @__PURE__ */ new Map();
    const order = [];
    for (const g of groupNames || []) {
      if (typeof g !== "string" || !g) continue;
      const key = baseGroupName(g);
      if (!key) continue;
      let b = buckets.get(key);
      if (!b) {
        b = [];
        buckets.set(key, b);
        order.push(key);
      }
      if (!b.includes(g)) b.push(g);
    }
    const out = [];
    for (const key of order) {
      const groups = buckets.get(key);
      if (groups.length < 2) continue;
      const name = groups.reduce((a, b) => b.length < a.length ? b : a);
      out.push({ name, groups });
    }
    return out;
  }

  // web/public/js/state.js
  var AVATARS = ["🦊", "🐼", "🐯", "🐸", "🦁", "🐙", "🐵", "🐨", "🦄", "🐧", "🐶", "🐱", "🐻", "🐰", "🦉", "🐳"];
  var COLORS = ["#FF4D63", "#FF8A3D", "#FFC93D", "#3DDC97", "#3DB8FF", "#7A5CFF", "#C65CFF", "#FF5CB8"];
  var MAX_PROFILES = 8;
  var MAX_HISTORY = 40;
  var MAX_RECENT = 20;
  var EPOCH = "1970-01-01T00:00:00Z";
  var TYPES = /* @__PURE__ */ new Set(["live", "movie", "series"]);
  function cleanURL(s) {
    if (typeof s !== "string") return null;
    s = s.trim();
    if (!/^https?:\/\/\S/i.test(s)) return null;
    return s.replace(/[^A-Za-z0-9\-._~:/?#@!$&'()*+,;=%]/g, (c) => encodeURIComponent(c)).replace(/%(?![0-9A-Fa-f]{2})/g, "%25");
  }
  var text = (v) => v == null ? null : String(v).trim() ? String(v) : null;
  function toMediaItem(item) {
    var _a, _b;
    if (!item || !TYPES.has(item.type) || item.id == null) return null;
    const m = { id: String(item.id), type: item.type, name: String(item.name || ""), group: String(item.group || "") };
    const logo = cleanURL(item.logo);
    if (logo) m.logo = logo;
    const url = cleanURL((_a = item.streamURL) != null ? _a : item.url);
    if (url) m.streamURL = url;
    if (text(item.epgID)) m.epgID = String(item.epgID);
    const xid = (_b = item.xtreamID) != null ? _b : item.xid;
    if (Number.isInteger(xid)) m.xtreamID = xid;
    for (const k of ["plot", "rating", "year"]) if (text(item[k])) m[k] = String(item[k]);
    return m;
  }
  function fromMediaItem(m) {
    return {
      id: m.id,
      type: m.type,
      name: m.name,
      group: m.group,
      logo: m.logo || null,
      url: m.streamURL || null,
      epgID: m.epgID || null,
      xid: Number.isInteger(m.xtreamID) ? m.xtreamID : null,
      plot: m.plot || null,
      rating: m.rating || null,
      year: m.year || null
    };
  }
  function toHistoryEntry(e) {
    if (!e || e.id == null) return null;
    const url = cleanURL(e.url);
    const position = Number(e.position), duration = Number(e.duration);
    if (!url || !Number.isFinite(position) || !Number.isFinite(duration)) return null;
    const out = { id: String(e.id), title: String(e.title || ""), url, position, duration };
    const art = cleanURL(e.artwork);
    if (art) out.artwork = art;
    const t = typeof e.updated === "number" ? e.updated : Date.parse(e.updated);
    out.updated = toISO(Number.isFinite(t) ? t : Date.now());
    return out;
  }
  function keyFor(map, sourceId) {
    var _a;
    if (!map || sourceId == null) return null;
    const up2 = String(sourceId).toUpperCase();
    return (_a = Object.keys(map).find((k) => k.toUpperCase() === up2)) != null ? _a : null;
  }
  function getFor(map, sourceId) {
    const k = keyFor(map, sourceId);
    return k != null && Array.isArray(map[k]) ? map[k] : [];
  }
  function setFor(map, sourceId, list) {
    const k = keyFor(map, sourceId);
    if (k != null && k !== sourceId) delete map[k];
    map[sourceId] = list;
  }
  function deleteFor(map, sourceId) {
    const k = keyFor(map, sourceId);
    if (k != null) delete map[k];
  }
  function getObjFor(map, sourceId) {
    const k = keyFor(map, sourceId);
    const v = k != null ? map[k] : null;
    return v && typeof v === "object" && !Array.isArray(v) ? v : null;
  }
  function normCategoryPrefs(m) {
    const out = {};
    if (!m || typeof m !== "object" || Array.isArray(m)) return out;
    for (const [k, v] of Object.entries(m)) {
      if (!v || typeof v !== "object" || Array.isArray(v)) continue;
      const entry = {};
      for (const t of TYPES) if (v[t] && typeof v[t] === "object") entry[t] = normalizePrefs(v[t]);
      if (Object.keys(entry).length) out[up(k)] = entry;
    }
    return out;
  }
  var MAX_INTRO_SERIES = 200;
  function normIntroSkips(m) {
    const out = {};
    if (!m || typeof m !== "object" || Array.isArray(m)) return out;
    for (const [k, v] of Object.entries(m)) {
      if (!v || typeof v !== "object" || Array.isArray(v)) continue;
      const entry = {};
      for (const [key, e] of Object.entries(v)) {
        if (!key || !e || typeof e !== "object" || Array.isArray(e)) continue;
        const c = e.credits == null || typeof e.credits === "boolean" || e.credits === "" ? NaN : Number(e.credits);
        const credits = Number.isFinite(c) && c > 60 ? Math.round(c) : null;
        const s = e.start == null || e.start === "" ? NaN : Number(e.start), en = e.end == null || e.end === "" ? NaN : Number(e.end);
        let intro = null;
        if (Number.isFinite(s) && Number.isFinite(en)) {
          const start = Math.max(0, Math.round(s)), end = Math.max(0, Math.round(en));
          if (end > start) intro = { start, end, auto: e.auto === true };
        }
        if (!intro && credits == null) continue;
        const out1 = __spreadValues({}, e);
        if (intro) Object.assign(out1, intro);
        else {
          delete out1.start;
          delete out1.end;
        }
        if (credits != null) out1.credits = credits;
        else delete out1.credits;
        entry[key] = out1;
      }
      const keys = Object.keys(entry);
      for (const key of keys.slice(0, Math.max(0, keys.length - MAX_INTRO_SERIES))) delete entry[key];
      if (keys.length) out[up(k)] = entry;
    }
    return out;
  }
  function newProfile(name = "Ik", avatar2 = AVATARS[0], color = COLORS[0]) {
    return { id: uuid(), name, avatar: avatar2, color, pinHash: null, favorites: {}, history: {}, recentChannels: {} };
  }
  function freshDoc() {
    return { version: 1, updatedAt: EPOCH, tmdbKey: "", activeSourceID: null, sources: [], profiles: [newProfile()] };
  }
  var up = (s) => typeof s === "string" ? s.toUpperCase() : s;
  var validISO = (s) => typeof s === "string" && !Number.isNaN(Date.parse(s)) ? s : null;
  function normMap(m, fn, max) {
    const out = {};
    if (!m || typeof m !== "object" || Array.isArray(m)) return out;
    for (const [k, v] of Object.entries(m)) {
      if (!Array.isArray(v)) continue;
      const list = v.map(fn).filter(Boolean);
      out[up(k)] = max ? list.slice(0, max) : list;
    }
    return out;
  }
  function normalizeDoc(raw) {
    var _a, _b;
    const d = raw && typeof raw === "object" ? raw : {};
    const sources = (Array.isArray(d.sources) ? d.sources : []).filter((s) => s && s.id != null && (s.kind === "xtream" || s.kind === "m3u")).map((s) => __spreadProps(__spreadValues({}, s), {
      id: up(String(s.id)),
      name: String(s.name || ""),
      kind: s.kind,
      url: String(s.url || ""),
      username: String(s.username || ""),
      password: String(s.password || ""),
      epgURL: String(s.epgURL || "")
    }));
    let profiles = (Array.isArray(d.profiles) ? d.profiles : []).filter((p) => p && p.id != null).slice(0, MAX_PROFILES).map((p) => __spreadValues(__spreadValues(__spreadProps(__spreadValues({}, p), {
      id: up(String(p.id)),
      name: String(p.name || "Profiel").slice(0, 30),
      avatar: typeof p.avatar === "string" && p.avatar && p.avatar.length <= 8 ? p.avatar : AVATARS[0],
      color: /^#[0-9a-f]{6}$/i.test(p.color || "") ? String(p.color).toUpperCase() : COLORS[0],
      pinHash: typeof p.pinHash === "string" && /^[0-9a-f]{64}$/i.test(p.pinHash) ? p.pinHash.toLowerCase() : null,
      favorites: normMap(p.favorites, toMediaItem),
      history: normMap(p.history, toHistoryEntry, MAX_HISTORY),
      recentChannels: normMap(p.recentChannels, toMediaItem, MAX_RECENT)
    }), p.categoryPrefs != null ? { categoryPrefs: normCategoryPrefs(p.categoryPrefs) } : {}), p.introSkips != null ? { introSkips: normIntroSkips(p.introSkips) } : {}));
    if (!profiles.length) profiles = [newProfile()];
    const active = up(d.activeSourceID);
    return __spreadProps(__spreadValues({}, d), {
      version: 1,
      updatedAt: validISO(d.updatedAt) || EPOCH,
      // tmdbKey wordt niet meer gebruikt (TMDB is weg), maar blijft in het document staan voor oudere apps.
      tmdbKey: typeof d.tmdbKey === "string" ? d.tmdbKey : "",
      activeSourceID: sources.some((s) => s.id === active) ? active : (_b = (_a = sources[0]) == null ? void 0 : _a.id) != null ? _b : null,
      sources,
      profiles
    });
  }
  function fromLegacy() {
    const sources = store.get("sources", null);
    const tmdbKey = store.get("tmdbKey", "");
    if (!Array.isArray(sources) && !tmdbKey) return null;
    const list = Array.isArray(sources) ? sources : [];
    const p = newProfile();
    for (const s of list) {
      if (!s || s.id == null) continue;
      p.favorites[s.id] = store.get("fav." + s.id, []) || [];
      p.history[s.id] = store.get("hist." + s.id, []) || [];
    }
    const doc = normalizeDoc({
      version: 1,
      updatedAt: list.length || tmdbKey ? isoNow() : EPOCH,
      tmdbKey: tmdbKey || "",
      activeSourceID: store.get("activeSource"),
      sources: list,
      profiles: [p]
    });
    for (const s of list) {
      if (s && s.id != null) {
        store.remove("fav." + s.id);
        store.remove("hist." + s.id);
      }
    }
    for (const k of ["sources", "activeSource", "tmdbKey", "tab"]) store.remove(k);
    return doc;
  }
  var State = class extends __zenvioEventTarget {
    constructor() {
      super();
      let d = store.get("doc");
      if (!d) d = fromLegacy() || freshDoc();
      this.doc = normalizeDoc(d);
      this.persist();
      this.profileId = session.get("profile");
      if (!this.profile) this.profileId = null;
    }
    emit(type, detail) {
      this.dispatchEvent(new CustomEvent(type, { detail }));
    }
    get profile() {
      return this.doc.profiles.find((p) => p.id === this.profileId) || null;
    }
    persist() {
      store.set("doc", this.doc);
    }
    /** Lokale wijziging: updatedAt bijwerken, opslaan en (via sync) na 2 s pushen. */
    commit(reason) {
      this.doc.updatedAt = isoNow();
      this.persist();
      this.emit("change", reason);
    }
    /** Vervangt het document door een nieuwere versie uit het account. */
    replace(raw) {
      this.doc = normalizeDoc(raw);
      this.persist();
      if (!this.profile) this.setProfile(null, true);
      this.emit("replaced");
    }
    /** Terug naar een lege start (na uitloggen). */
    reset() {
      this.doc = freshDoc();
      this.persist();
      this.setProfile(null, true);
      this.emit("replaced");
    }
    setProfile(id, silent = false) {
      this.profileId = id;
      session.set("profile", id);
      if (id) store.set("lastProfile", id);
      if (!silent) this.emit("profile");
    }
    addProfile({ name, avatar: avatar2, color, pinHash }) {
      if (this.doc.profiles.length >= MAX_PROFILES) return null;
      const p = newProfile(name, avatar2, color);
      p.pinHash = pinHash || null;
      this.doc.profiles.push(p);
      this.commit("profiles");
      return p;
    }
    updateProfile(id, patch) {
      const p = this.doc.profiles.find((x) => x.id === id);
      if (!p) return;
      Object.assign(p, patch);
      this.commit("profiles");
    }
    deleteProfile(id) {
      if (this.doc.profiles.length <= 1) return;
      this.doc.profiles = this.doc.profiles.filter((p) => p.id !== id);
      if (this.profileId === id) this.setProfile(null, true);
      this.commit("profiles");
    }
  };
  var state = new State();

  // web/public/js/opensubs.js
  var BASE = "https://api.opensubtitles.com/api/v1";
  var CLIENT = "Zenvio v1.1";
  var TOKEN_KEY = "opensubs.token";
  var TOKEN_TTL = 24 * 3600 * 1e3;
  var MAX_RESULTS = 30;
  var LANGUAGES = [
    ["nl", "Nederlands"],
    ["en", "Engels"],
    ["de", "Duits"],
    ["fr", "Frans"],
    ["es", "Spaans"],
    ["it", "Italiaans"],
    ["pt", "Portugees"],
    ["tr", "Turks"],
    ["ar", "Arabisch"],
    ["pl", "Pools"]
  ];
  var LANG_CODES = new Set(LANGUAGES.map(([c]) => c));
  var DEFAULT_LANGUAGES = ["nl", "en"];
  var OpenSubsError = class extends Error {
    constructor(code, message) {
      super(message);
      this.code = code;
    }
  };
  var str = (v) => typeof v === "string" ? v.trim() : "";
  function storedSettings() {
    const o = state.doc.opensubs && typeof state.doc.opensubs === "object" && !Array.isArray(state.doc.opensubs) ? state.doc.opensubs : {};
    const langs = Array.isArray(o.languages) ? o.languages.map((l) => str(l).toLowerCase()).filter(Boolean) : null;
    return __spreadProps(__spreadValues({}, o), { apiKey: str(o.apiKey), username: str(o.username), password: typeof o.password === "string" ? o.password : "", languages: langs != null ? langs : [...DEFAULT_LANGUAGES] });
  }
  function opensubsConfig() {
    const s = storedSettings();
    const languages = [...new Set(s.languages)].filter(Boolean);
    return {
      apiKey: s.apiKey,
      username: s.username,
      password: s.password,
      languages: languages.length ? languages : [...DEFAULT_LANGUAGES]
    };
  }
  if (typeof window !== "undefined") window.ZENVIO_OPENSUBS = () => opensubsConfig();
  function hasKey() {
    return !!opensubsConfig().apiKey;
  }
  var NO_KEY_MESSAGE = "Zonder eigen OpenSubtitles-sleutel kun je geen ondertitels zoeken. Vul hem in bij Instellingen.";
  var lastRequest = 0;
  var lastLogin = 0;
  var loginPromise = null;
  var loginNote = "";
  var wait = (ms) => new Promise((r) => setTimeout(r, ms));
  async function throttle() {
    const gap = Date.now() - lastRequest;
    if (gap < 220) await wait(220 - gap);
    lastRequest = Date.now();
  }
  function headers(apiKey, token, json) {
    const hd = { "Api-Key": apiKey, "X-User-Agent": CLIENT, Accept: "application/json" };
    if (json) hd["Content-Type"] = "application/json";
    if (token) hd.Authorization = "Bearer " + token;
    return hd;
  }
  function tokenFor(cfg2) {
    const t = store.get(TOKEN_KEY);
    if (!t || !t.token || t.u !== cfg2.username || t.k !== cfg2.apiKey) return null;
    if (!(Date.now() - t.at < TOKEN_TTL)) return null;
    return t;
  }
  function clearToken() {
    store.remove(TOKEN_KEY);
  }
  async function doLogin(cfg2) {
    const since = Date.now() - lastLogin;
    if (since < 1e3) await wait(1e3 - since);
    lastLogin = Date.now();
    await throttle();
    let res;
    try {
      res = await fetch(BASE + "/login", { method: "POST", headers: headers(cfg2.apiKey, null, true), body: JSON.stringify({ username: cfg2.username, password: cfg2.password }) });
    } catch (e) {
      throw new OpenSubsError("network", "OpenSubtitles is niet bereikbaar. Controleer je internetverbinding.");
    }
    if (res.status === 401 || res.status === 400) throw new OpenSubsError("login", "Inloggen bij OpenSubtitles mislukt: controleer gebruikersnaam en wachtwoord.");
    if (res.status === 403) throw new OpenSubsError("key", "De OpenSubtitles-sleutel klopt niet. Controleer hem bij Instellingen.");
    if (!res.ok) throw new OpenSubsError("login", "Inloggen bij OpenSubtitles mislukt (foutcode ".concat(res.status, ")."));
    const data = await res.json().catch(() => ({}));
    if (!data.token) throw new OpenSubsError("login", "Inloggen bij OpenSubtitles mislukt.");
    const host = str(data.base_url).replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    const t = { token: data.token, base: host ? "https://".concat(host, "/api/v1") : BASE, u: cfg2.username, k: cfg2.apiKey, at: Date.now(), user: data.user || null };
    store.set(TOKEN_KEY, t);
    return t;
  }
  async function session2(cfg2, fresh = false) {
    if (!cfg2.username || !cfg2.password) return null;
    if (!fresh) {
      const t = tokenFor(cfg2);
      if (t) return t;
    }
    if (!loginPromise) loginPromise = doLogin(cfg2).finally(() => {
      loginPromise = null;
    });
    try {
      const t = await loginPromise;
      loginNote = "";
      return t;
    } catch (e) {
      if (e.code === "key") throw e;
      loginNote = e.message + " Je zoekt nu zonder account (5 per dag).";
      return null;
    }
  }
  function isLoggedIn() {
    const cfg2 = opensubsConfig();
    return !!(cfg2.username && cfg2.password && tokenFor(cfg2));
  }
  async function request(path, { method = "GET", body = null } = {}, retried = false) {
    const cfg2 = opensubsConfig();
    if (!cfg2.apiKey) throw new OpenSubsError("nokey", NO_KEY_MESSAGE);
    const t = await session2(cfg2, retried);
    await throttle();
    let res;
    try {
      res = await fetch((t ? t.base : BASE) + path, { method, headers: headers(cfg2.apiKey, t == null ? void 0 : t.token, !!body), body: body ? JSON.stringify(body) : void 0 });
    } catch (e) {
      throw new OpenSubsError("network", "OpenSubtitles is niet bereikbaar. Controleer je internetverbinding.");
    }
    if (res.status === 401 && t && !retried) {
      clearToken();
      return request(path, { method, body }, true);
    }
    const data = await res.json().catch(() => null);
    if (res.ok) return data || {};
    if (res.status === 403) throw new OpenSubsError("key", "De OpenSubtitles-sleutel klopt niet. Controleer hem bij Instellingen.");
    if (res.status === 406) throw quotaError(data, !!t);
    if (res.status === 429) throw new OpenSubsError("rate", "Even te veel verzoeken bij OpenSubtitles. Probeer het over een paar seconden opnieuw.");
    if (res.status >= 500) throw new OpenSubsError("server", "OpenSubtitles werkt nu even niet. Probeer het later opnieuw.");
    throw new OpenSubsError("http", "OpenSubtitles gaf foutcode ".concat(res.status, "."));
  }
  function quotaError(data, loggedIn) {
    const reset = str(data == null ? void 0 : data.reset_time);
    return new OpenSubsError("quota", "Daglimiet van OpenSubtitles bereikt".concat(reset ? " (nog ".concat(reset, ")") : "", ".") + (loggedIn ? "" : " Met een gratis account krijg je 20 per dag."));
  }
  function buildQuery(params) {
    return Object.keys(params).filter((k) => params[k] != null && params[k] !== "").map((k) => k.toLowerCase()).sort().map((k) => "".concat(k, "=").concat(encodeURIComponent(String(params[k]).toLowerCase()).replace(/%20/g, "+").replace(/%2C/gi, ","))).join("&");
  }
  function mapResult(item) {
    var _a;
    const a = (item == null ? void 0 : item.attributes) || {};
    const file = Array.isArray(a.files) ? a.files[0] : null;
    if (!file || file.file_id == null) return null;
    const f = a.feature_details || {};
    return {
      id: String((_a = item.id) != null ? _a : file.file_id),
      fileId: Number(file.file_id),
      language: str(a.language).toLowerCase(),
      release: str(a.release) || str(file.file_name) || str(f.title) || "Onbekende release",
      downloads: Number(a.download_count) || 0,
      sdh: !!a.hearing_impaired,
      ai: !!(a.ai_translated || a.machine_translated),
      title: str(f.title),
      year: f.year || null
    };
  }
  function sortResults(list, languages) {
    const rank = (l) => {
      const i = languages.indexOf(l);
      return i < 0 ? languages.length : i;
    };
    return [...list].sort((a, b) => rank(a.language) - rank(b.language) || b.downloads - a.downloads);
  }
  async function searchSubtitles(meta, { preferLang = null } = {}) {
    const cfg2 = opensubsConfig();
    const languages = cfg2.languages;
    const langParam = [...languages].sort().join(",");
    const isEp = meta.mediaType === "episode";
    const query = str(meta.title);
    const p = { languages: langParam, type: isEp ? "episode" : "movie" };
    if (isEp) {
      if (query) p.query = query;
      if (meta.season != null) p.season_number = meta.season;
      if (meta.episode != null) p.episode_number = meta.episode;
      if (meta.tmdbId) p.parent_tmdb_id = meta.tmdbId;
    } else {
      if (meta.tmdbId) p.tmdb_id = meta.tmdbId;
      else if (query) p.query = query;
      if (meta.year) p.year = meta.year;
    }
    if (!p.query && !p.tmdb_id && !p.parent_tmdb_id) return [];
    let data = await request("/subtitles?" + buildQuery(p));
    let list = (Array.isArray(data.data) ? data.data : []).map(mapResult).filter(Boolean);
    const narrowed = p.year || p.season_number != null || p.episode_number != null || p.tmdb_id || p.parent_tmdb_id;
    if (!list.length && narrowed && query) {
      data = await request("/subtitles?" + buildQuery({ languages: langParam, query, type: p.type }));
      list = (Array.isArray(data.data) ? data.data : []).map(mapResult).filter(Boolean);
    }
    const order = preferLang ? [preferLang, ...languages.filter((l) => l !== preferLang)] : languages;
    return sortResults(list, order).slice(0, MAX_RESULTS);
  }
  var memory = /* @__PURE__ */ new Map();
  async function downloadSubtitle(fileId) {
    const key = "opensubs.file." + fileId;
    if (memory.has(key)) return memory.get(key);
    const cached = await cache.get(key);
    if (typeof cached === "string" && cached) {
      memory.set(key, cached);
      return cached;
    }
    const data = await request("/download", { method: "POST", body: { file_id: Number(fileId), sub_format: "webvtt" } });
    if (!data.link || Number(data.remaining) < 0) throw quotaError(data, isLoggedIn());
    let text2;
    try {
      const res = await fetch(proxied(data.link, true));
      if (!res.ok) throw new Error(String(res.status));
      text2 = await res.text();
    } catch (e) {
      throw new OpenSubsError("network", "De ondertitel kon niet gedownload worden. Probeer het opnieuw.");
    }
    if (!text2 || !parseSubtitles(text2).length) throw new OpenSubsError("parse", "Deze ondertitel is leeg of onleesbaar. Kies een andere.");
    memory.set(key, text2);
    cache.set(key, text2);
    return text2;
  }
  var langKey = (meta) => "subs.lang." + String(meta.title || "").toLowerCase().replace(/\s+/g, " ").slice(0, 80);
  function rememberedLanguage(meta) {
    return store.get(langKey(meta), null);
  }
  function rememberLanguage(meta, lang) {
    if (meta.title && lang) store.set(langKey(meta), lang);
  }
  var SUPERSCRIPT2 = /[²³¹ʰ-˿ᴬ-ᶿ⁰-₟]+/g;
  var QUALITY = /(^|[\s([{|\-–_.])(?:4K|8K|UHD|FHD|HD|SD|HEVC|H\.?265|H\.?264|x265|x264|HDR10?|HDR|DV|3840p|2160p|1080p|720p|576p|480p)(?=$|[\s)\]}|\-–_.])/gi;
  var PREFIX2 = /^\s*(?:\[[^\]]{1,15}\]|\|[^|]{1,15}\||\((?:[A-Z]{2,4})\)|[A-Z0-9]{2,3}\s*\|\s*|[A-Z]{2,3}\s+[-–]\s+|[A-Z]{2}\s*[-–:]\s*)/;
  var EPISODE = /(?:^|[\s.\-–·|_(])S(\d{1,2})\s*[EA](\d{1,3})(?=$|[\s.\-–·|_)])|(?:^|[\s.\-–·|_(])(\d{1,2})x(\d{2,3})(?=$|[\s.\-–·|_)])/i;
  var MAX_YEAR = (/* @__PURE__ */ new Date()).getFullYear() + 1;
  function cleanTitle(name) {
    var _a, _b;
    let s = String(name || "").replace(SUPERSCRIPT2, " ").replace(/\s+/g, " ").trim();
    let year = null, season = null, episode = null;
    const ep = EPISODE.exec(s);
    if (ep) {
      season = Number((_a = ep[1]) != null ? _a : ep[3]);
      episode = Number((_b = ep[2]) != null ? _b : ep[4]);
      s = s.slice(0, ep.index).trim();
    }
    for (let i = 0; i < 2; i++) s = s.replace(QUALITY, "$1").replace(/\s+/g, " ").trim();
    for (let i = 0; i < 3; i++) {
      const next = s.replace(/^[\s\-–·|:_.]+/, "").replace(PREFIX2, "");
      if (next === s || !next.trim()) break;
      s = next.trim();
    }
    const y = /[([]\s*((?:19|20)\d{2})\s*[)\]]/.exec(s);
    if (y && Number(y[1]) <= MAX_YEAR) {
      year = Number(y[1]);
      s = (s.slice(0, y.index) + " " + s.slice(y.index + y[0].length)).trim();
    } else {
      const t = /(?:^|\s[-–]?\s?)((?:19|20)\d{2})$/.exec(s);
      if (t && Number(t[1]) <= MAX_YEAR && s.slice(0, t.index).trim().length >= 2 && /[-–]\s?\d{4}$/.test(s)) {
        year = Number(t[1]);
        s = s.slice(0, t.index).trim();
      }
    }
    s = s.replace(/[([{]\s*[)\]}]/g, " ").replace(/\s+/g, " ").replace(/^[\s\-–·|:_.]+|[\s\-–·|:_.]+$/g, "").trim();
    return { title: s, year, season, episode };
  }
  function subtitleMeta(req) {
    var _a, _b, _c;
    const c = cleanTitle(req.name || req.title);
    const num = (v) => {
      const n = Number(v);
      return Number.isFinite(n) && n > 0 ? n : null;
    };
    const mediaType = req.isLive || req.mediaType === "live" ? "live" : req.mediaType === "episode" || String(req.id || "").startsWith("ep-") || c.season != null && c.episode != null ? "episode" : "movie";
    return {
      mediaType,
      title: c.title || String(req.title || ""),
      year: (_a = num(req.year)) != null ? _a : c.year,
      season: mediaType === "episode" ? (_b = num(req.season)) != null ? _b : c.season : null,
      episode: mediaType === "episode" ? (_c = num(req.episode)) != null ? _c : c.episode : null,
      tmdbId: num(req.tmdbId)
    };
  }
  function parseTime(t) {
    const m = /^(?:(\d+):)?(\d{1,2}):(\d{1,2})(?:[.,](\d{1,3}))?$/.exec(t.trim());
    if (!m) return NaN;
    return Number(m[1] || 0) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number((m[4] || "0").padEnd(3, "0")) / 1e3;
  }
  function parseSubtitles(text2) {
    const src = String(text2 || "").replace(/^﻿/, "").replace(/\r\n?/g, "\n");
    const blocks = src.split(/\n{2,}/);
    const cues = [];
    for (const block of blocks) {
      const lines = block.split("\n").filter((l, i) => i > 0 || l.trim());
      const at = lines.findIndex((l) => l.includes("-->"));
      if (at < 0) continue;
      if (/^(NOTE|STYLE|REGION)\b/.test(lines[0] || "") && at !== 0) continue;
      const [a, rest] = lines[at].split("-->");
      const start = parseTime(a);
      const end = parseTime(String(rest || "").trim().split(/\s+/)[0] || "");
      if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) continue;
      const body = lines.slice(at + 1).join("\n").trim();
      if (body) cues.push({ start, end, text: body });
    }
    cues.sort((x, y) => x.start - y.start || x.end - y.end);
    return cues;
  }
  function cueHTML(text2) {
    const plain = String(text2).replace(/\{\\[^}]*\}/g, "").replace(/<\/?(?:c|v|lang|ruby|rt|font|span)(?:[.\s][^>]*)?>/gi, "").replace(/<\d{1,2}:\d{2}[^>]*>/g, "");
    return plain.replace(/&(?![a-z]+;|#\d+;)/gi, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/&lt;(\/?)([ibu])&gt;/gi, "<$1$2>").replace(/&lt;[^&]*?&gt;/g, "").replace(/\n/g, "<br>");
  }
  var SIZES = [["s", "Klein"], ["m", "Normaal"], ["l", "Groot"]];
  var BACKGROUNDS = [["none", "Doorzichtig"], ["half", "Half"], ["black", "Zwart"]];
  var subsBg = () => {
    const v = store.get("subs.bg", "none");
    return BACKGROUNDS.some(([k]) => k === v) ? v : "none";
  };
  function createSubtitleOverlay(container, getTime) {
    const el = document.createElement("div");
    el.className = "subs-overlay";
    el.setAttribute("aria-live", "off");
    el.dataset.size = store.get("subs.size", "m");
    el.dataset.bg = subsBg();
    container.append(el);
    let cues = [];
    let offset = 0;
    let visible = true;
    let shownKey = "";
    const tick = () => {
      if (!cues.length || !visible) {
        if (shownKey) {
          el.replaceChildren();
          shownKey = "";
        }
        return;
      }
      let t = NaN;
      try {
        t = Number(getTime());
      } catch (e) {
      }
      if (!Number.isFinite(t)) return;
      t -= offset;
      const active = [];
      for (let i = 0; i < cues.length; i++) {
        const c = cues[i];
        if (c.start > t) break;
        if (c.end > t) active.push(i);
      }
      const key = active.join(",");
      if (key === shownKey) return;
      shownKey = key;
      el.innerHTML = active.map((i) => '<span class="subs-cue">'.concat(cueHTML(cues[i].text), "</span>")).join("<br>");
    };
    const timer = setInterval(tick, 150);
    return {
      el,
      setCues(list) {
        cues = Array.isArray(list) ? list : [];
        shownKey = "-";
        tick();
      },
      clear() {
        cues = [];
        tick();
      },
      get hasCues() {
        return cues.length > 0;
      },
      get offset() {
        return offset;
      },
      setOffset(v) {
        offset = Math.round(v * 10) / 10;
        shownKey = "-";
        tick();
      },
      setSize(sz) {
        el.dataset.size = sz;
        store.set("subs.size", sz);
      },
      get size() {
        return el.dataset.size;
      },
      setBackground(bg) {
        el.dataset.bg = bg;
        store.set("subs.bg", bg);
      },
      get background() {
        return el.dataset.bg;
      },
      setVisible(on) {
        visible = !!on;
        el.hidden = !on;
        tick();
      },
      destroy() {
        clearInterval(timer);
        el.remove();
      }
    };
  }

  // web/public/js/intro.js
  var UNKNOWN_FROM = 5;
  var UNKNOWN_TO = 300;
  var GUESS = 85;
  var LEAD = 5;
  var SHOW_MS = 15e3;
  var LEARN_MS = 2e4;
  var ASK_MS = 4e3;
  var UNDO_MS = 3e3;
  var OWN_SEEK_MS = 2500;
  var JUMP = 2.5;
  var TICK_MS = 250;
  function cleanIntro(e) {
    if (!e || typeof e !== "object") return null;
    const s = Number(e.start), en = Number(e.end);
    if (!Number.isFinite(s) || !Number.isFinite(en)) return null;
    const start = Math.max(0, Math.round(s)), end = Math.max(0, Math.round(en));
    if (end <= start) return null;
    return { start, end, auto: e.auto === true };
  }
  function cleanCredits(v) {
    if (v == null || v === "" || typeof v === "boolean") return null;
    const n = Number(v);
    if (!Number.isFinite(n) || n <= 60) return null;
    return Math.round(n);
  }
  function setupIntro({ data, startAt = null, host, getTime, seek, save, tv = false, canFocus = null, releaseFocus = null }) {
    let entry = cleanIntro(data);
    const resumedPast = !!(entry && Number(startAt) > 5 && Number(startAt) > entry.start);
    let dismissed = false;
    let autoDone = false;
    let visibleMs = 0;
    let lastTick = Date.now();
    let lastPos = null;
    let ownSeekAt = 0;
    let skippedAt = 0;
    let casting = false;
    let note = null;
    let destroyed = false;
    const btn = h("button", { class: "intro-skip", type: "button", text: "Intro overslaan", hidden: true, onclick: () => skip() });
    const noteText = h("span", { class: "intro-note-t" });
    const noteBtn = h("button", { class: "btn small primary intro-note-btn", type: "button", onclick: () => noteAction() });
    const noteEl = h("div", { class: "intro-note", role: "status", hidden: true }, noteText, noteBtn);
    const layer = h("div", { class: "intro-layer" }, noteEl, btn);
    host.append(layer);
    const pos = () => {
      const t = Number(getTime());
      return Number.isFinite(t) ? t : 0;
    };
    const mayFocus = () => tv && (!canFocus || canFocus());
    const ownsFocus = () => layer.contains(document.activeElement);
    function focusEl(el) {
      if (!mayFocus()) return;
      try {
        el.focus({ preventScroll: true });
      } catch (e) {
        el.focus();
      }
    }
    function hideEl(el) {
      if (el.hidden) return;
      const had = el.contains(document.activeElement);
      el.hidden = true;
      if (had) {
        try {
          releaseFocus ? releaseFocus() : document.activeElement.blur();
        } catch (e) {
        }
      }
    }
    function doSeek(t) {
      ownSeekAt = Date.now();
      lastPos = t;
      try {
        seek(Math.max(0, t));
      } catch (e) {
      }
    }
    function store2() {
      if (entry) {
        try {
          save(__spreadValues({}, entry));
        } catch (e) {
          console.warn("Intro opslaan mislukt:", e);
        }
      }
    }
    function showNote(kind) {
      note = { kind, until: Date.now() + (kind === "ask" ? ASK_MS : UNDO_MS) };
      noteText.textContent = kind === "ask" ? "Intro voortaan automatisch overslaan?" : "Intro overgeslagen";
      noteBtn.textContent = kind === "ask" ? "Ja" : "Ongedaan maken";
      noteEl.hidden = casting;
      if (!casting) focusEl(noteBtn);
    }
    function hideNote() {
      note = null;
      hideEl(noteEl);
    }
    function skip() {
      const p = pos();
      if (!entry) {
        const start = Math.max(0, Math.round(p));
        entry = { start, end: start + GUESS, auto: false };
        store2();
      }
      dismissed = true;
      autoDone = true;
      hideEl(btn);
      doSeek(entry.end);
      skippedAt = Date.now();
      if (!entry.auto) showNote("ask");
    }
    function noteAction() {
      if (!note || !entry) return;
      if (note.kind === "ask") {
        entry.auto = true;
        store2();
      } else {
        skippedAt = 0;
        doSeek(entry.start);
      }
      hideNote();
    }
    function learn(p) {
      const end = Math.round(p);
      if (end < entry.start + 10 || end > entry.start + 300 || end === entry.end) return;
      entry.end = end;
      store2();
    }
    function tick() {
      if (destroyed) return;
      const now = Date.now();
      const dt = Math.min(1e3, Math.max(0, now - lastTick));
      lastTick = now;
      const p = pos();
      if (lastPos != null && Math.abs(p - lastPos) > JUMP && now - ownSeekAt > OWN_SEEK_MS) {
        if (entry && skippedAt && now - skippedAt < LEARN_MS) learn(p);
      }
      lastPos = p;
      if (note && now >= note.until) hideNote();
      const autoPending = !!(entry && entry.auto && !autoDone && !resumedPast);
      if (autoPending && !casting && p >= entry.start && p < entry.end - 1) {
        autoDone = true;
        dismissed = true;
        hideEl(btn);
        doSeek(entry.end);
        skippedAt = now;
        showNote("undo");
        return;
      }
      const inWindow = entry ? p >= Math.max(0, entry.start - LEAD) && p < entry.end : p >= UNKNOWN_FROM && p < UNKNOWN_TO;
      const show = !dismissed && !casting && !autoPending && inWindow;
      if (show) {
        visibleMs += dt;
        if (visibleMs >= SHOW_MS) {
          dismissed = true;
          hideEl(btn);
          return;
        }
        if (btn.hidden) {
          btn.hidden = false;
          focusEl(btn);
        }
      } else {
        hideEl(btn);
      }
    }
    const timer = setInterval(tick, TICK_MS);
    return {
      /** Tijdens casten geen knop of meldingen. */
      setCasting(on) {
        casting = !!on;
        if (casting) {
          hideEl(btn);
          hideEl(noteEl);
        } else if (note) noteEl.hidden = false;
      },
      /** Knop of melding heeft de focus (voor afstandsbedieningen). */
      hasFocus: ownsFocus,
      destroy() {
        destroyed = true;
        clearInterval(timer);
        layer.remove();
      }
    };
  }
  var NEXT_BEFORE_END = 40;
  var COUNTDOWN_MS = 1e4;
  var CREDITS_WINDOW = 240;
  var CREDITS_MIN = 60;
  function setupNext({
    host,
    getTime,
    getDuration,
    isPaused = null,
    credits = null,
    autoNext = true,
    ask = false,
    tv = false,
    canFocus = null,
    releaseFocus = null,
    onNext = null,
    onCredits = null
  }) {
    let next = null;
    let known = cleanCredits(credits);
    let cancelled = false;
    let fired = false;
    let holding = false;
    let casting = false;
    let shown = false;
    let leftMs = COUNTDOWN_MS;
    let lastTick = Date.now();
    let destroyed = false;
    const counting = () => autoNext && !ask;
    const eyebrow = h("div", { class: "next-eyebrow" });
    const title = h("div", { class: "next-title" });
    const playBtn = h("button", { class: "btn small primary next-play", type: "button", onclick: () => fire("button") });
    const cancelBtn = h("button", { class: "btn small glass next-cancel", type: "button", text: "Annuleren", onclick: () => cancel() });
    const card2 = h("div", { class: "next-card", role: "status", hidden: true }, eyebrow, title, h("div", { class: "next-actions" }, playBtn, cancelBtn));
    const layer = h("div", { class: "next-layer" }, card2);
    host.append(layer);
    const num = (v) => {
      const n = Number(v);
      return Number.isFinite(n) ? n : 0;
    };
    const pos = () => num(getTime());
    const dur = () => num(getDuration());
    const mayFocus = () => tv && (!canFocus || canFocus());
    function render() {
      const s = Math.max(0, Math.ceil(leftMs / 1e3));
      const eb = ask ? "Kijk je nog?" : counting() ? "Volgende aflevering over ".concat(s, " s") : "Volgende aflevering";
      if (eyebrow.textContent !== eb) eyebrow.textContent = eb;
      const t = next ? next.title : "";
      if (title.textContent !== t) title.textContent = t;
      playBtn.textContent = ask ? "Doorgaan" : "Nu afspelen";
      cancelBtn.hidden = ask;
    }
    function show() {
      if (shown) return;
      shown = true;
      leftMs = COUNTDOWN_MS;
      render();
      card2.hidden = false;
      if (mayFocus()) {
        try {
          playBtn.focus({ preventScroll: true });
        } catch (e) {
          playBtn.focus();
        }
      }
    }
    function hide() {
      if (!shown) return;
      shown = false;
      const had = card2.contains(document.activeElement);
      card2.hidden = true;
      if (had) {
        try {
          releaseFocus ? releaseFocus() : document.activeElement.blur();
        } catch (e) {
        }
      }
    }
    function learn(p, d) {
      if (!(d > 0) || p < CREDITS_MIN || d - p > CREDITS_WINDOW || p > d - 5) return;
      const c = Math.round(p);
      if (c <= CREDITS_MIN || known != null && c >= known) return;
      known = c;
      try {
        onCredits == null ? void 0 : onCredits(c);
      } catch (e) {
        console.warn("Aftiteling opslaan mislukt:", e);
      }
    }
    function fire(kind) {
      if (fired || destroyed || !next) return;
      if (kind === "button") learn(pos(), dur());
      fired = true;
      holding = false;
      hide();
      try {
        onNext == null ? void 0 : onNext(kind);
      } catch (e) {
        console.warn("Volgende aflevering starten mislukt:", e);
      }
    }
    function cancel() {
      cancelled = true;
      hide();
    }
    function tick() {
      if (destroyed) return;
      const now = Date.now();
      const dt = Math.min(1e3, Math.max(0, now - lastTick));
      lastTick = now;
      if (holding && next && !casting) {
        show();
        render();
        return;
      }
      if (fired || cancelled || casting || !next) {
        hide();
        return;
      }
      const d = dur();
      if (!(d > 0) || !Number.isFinite(d)) {
        hide();
        return;
      }
      const at = known != null && known < d ? known : Math.max(0, d - NEXT_BEFORE_END);
      if (pos() < at) {
        hide();
        return;
      }
      show();
      if (counting() && !(isPaused && isPaused())) {
        leftMs -= dt;
        if (leftMs <= 0) {
          fire("auto");
          return;
        }
      }
      render();
    }
    const timer = setInterval(tick, 250);
    return {
      /** De volgende aflevering is bekend: { title } (of null: geen volgende). */
      setNext(info) {
        next = info && info.title ? { title: String(info.title) } : null;
        render();
      },
      hasNext: () => !!next,
      /**
       * Einde van de aflevering: 'next' (volgende start), 'stop' (geannuleerd of automatisch afspelen uit: speler sluiten), 'hold' ("Kijk je nog?"
       * blijft staan) of null (geen volgende: gewoon zoals altijd).
       */
      ended() {
        if (fired) return "next";
        if (!next || destroyed) return null;
        if (cancelled || !autoNext) return "stop";
        if (ask) {
          holding = true;
          show();
          render();
          return "hold";
        }
        fire("end");
        return "next";
      },
      /** De gebruiker stopt de speler zelf: misschien het begin van de aftiteling bijleren. */
      userStop() {
        if (!fired) learn(pos(), dur());
      },
      setCasting(on) {
        casting = !!on;
        if (casting) hide();
      },
      hasFocus: () => card2.contains(document.activeElement),
      /** Kaart in beeld (voor afstandsbedieningen: links/rechts tussen de knoppen). */
      isShown: () => shown,
      element: card2,
      destroy() {
        destroyed = true;
        clearInterval(timer);
        layer.remove();
      }
    };
  }

  // web/public/js/library.js
  var keyMemo = /* @__PURE__ */ new WeakMap();
  function itemKey(item) {
    let k = keyMemo.get(item);
    if (!k) {
      k = titleKey(item.name);
      keyMemo.set(item, k);
    }
    return k;
  }
  var sameYear = (a, b) => !a.year || !b.year || a.year === b.year;
  var CONTENT_KEY = { live: "live", movie: "movies", series: "series" };
  function groupIndex(list) {
    const groups = [];
    const items = /* @__PURE__ */ new Map();
    for (const item of list) {
      let arr = items.get(item.group);
      if (!arr) {
        arr = [];
        items.set(item.group, arr);
        groups.push(item.group);
      }
      arr.push(item);
    }
    return { groups, items };
  }
  var emptyContent = () => ({ live: [], movies: [], series: [], epgURL: null });
  var isEmpty = (c) => !c.live.length && !c.movies.length && !c.series.length;
  var FRESH_MS = 6 * 60 * 60 * 1e3;
  var SOURCE_LABEL = { xtream: "Serverlogin", m3u: "M3U-playlist" };
  var Library = class extends __zenvioEventTarget {
    constructor() {
      super();
      this.activeId = null;
      this.content = emptyContent();
      this.index = { live: groupIndex([]), movie: groupIndex([]), series: groupIndex([]) };
      this.isLoading = false;
      this.favorites = [];
      this.history = [];
      this.recent = [];
      this.epg = /* @__PURE__ */ new Map();
      this.epgInFlight = /* @__PURE__ */ new Set();
      this.epgQueue = [];
      this.epgActive = 0;
      this.titleIndex = null;
      this.loadToken = 0;
      state.addEventListener("replaced", () => this.onDocReplaced());
      state.addEventListener("profile", () => this.loadProfileData());
    }
    emit(type, detail) {
      this.dispatchEvent(new CustomEvent(type, { detail }));
    }
    get sources() {
      return state.doc.sources;
    }
    get activeSource() {
      return this.sources.find((s) => s.id === this.activeId) || null;
    }
    init() {
      var _a;
      const saved = state.doc.activeSourceID;
      const start = this.sources.some((s) => s.id === saved) ? saved : (_a = this.sources[0]) == null ? void 0 : _a.id;
      if (start) this.startWith(start);
    }
    /** 18+-categorieën verbergen (standaard aan, per apparaat). */
    adultFilter() {
      return store.get("adultFilter", true) !== false;
    }
    setAdultFilter(on) {
      if (on) store.remove("adultFilter");
      else store.set("adultFilter", false);
      if (this.rawContent) this.setContent(this.rawContent);
    }
    setContent(content) {
      this.rawContent = content;
      this.adultHidden = 0;
      if (this.adultFilter()) {
        const keep = (list) => {
          const out = list.filter((i) => !isAdultGroup(i.group));
          this.adultHidden += list.length - out.length;
          return out;
        };
        content = __spreadProps(__spreadValues({}, content), { live: keep(content.live), movies: keep(content.movies), series: keep(content.series) });
      }
      this.content = content;
      this.index = { live: groupIndex(content.live), movie: groupIndex(content.movies), series: groupIndex(content.series) };
      this.titleIndex = null;
      this.versionIndex = null;
      this.emit("change");
    }
    /** Favorieten, geschiedenis en recente zenders van het huidige profiel voor de actieve playlist. */
    loadProfileData() {
      const p = state.profile;
      const id = this.activeId;
      this.favorites = p && id ? getFor(p.favorites, id).map(fromMediaItem) : [];
      this.history = p && id ? getFor(p.history, id).map((e) => __spreadValues({}, e)) : [];
      this.recent = p && id ? getFor(p.recentChannels, id).map(fromMediaItem) : [];
      this.emit("favorites");
      this.emit("history");
      this.emit("recent");
    }
    activate(id, content, { remember = false } = {}) {
      this.activeId = id;
      if (state.doc.activeSourceID !== id) {
        state.doc.activeSourceID = id;
        if (remember) state.commit("activeSource");
        else state.persist();
      }
      this.epg = /* @__PURE__ */ new Map();
      this.epgInFlight = /* @__PURE__ */ new Set();
      this.epgQueue = [];
      this.loadProfileData();
      this.setContent(content);
      this.loadXMLTVIfNeeded();
    }
    async startWith(id, opts) {
      this.activate(id, emptyContent(), opts);
      this.isLoading = true;
      this.emit("loading");
      const cached = await cache.get("content." + id);
      if (cached && this.activeId === id && isEmpty(this.content)) {
        this.setContent(cached);
        this.loadXMLTVIfNeeded();
        const age = Date.now() - (Number(cached.savedAt) || 0);
        if (age >= 0 && age < FRESH_MS) {
          this.isLoading = false;
          this.emit("loading");
          return;
        }
      }
      if (this.activeId !== id) return;
      await this.refresh();
    }
    /** Het document is vervangen (account gesynchroniseerd of uitgelogd). */
    onDocReplaced() {
      const wanted = state.doc.activeSourceID;
      if (!this.sources.length) {
        this.clearActive();
        this.emit("sources");
        return;
      }
      if (!this.activeId || !this.sources.some((s) => s.id === this.activeId) || wanted && wanted !== this.activeId) {
        this.activeId = null;
        this.startWith(wanted && this.sources.some((s) => s.id === wanted) ? wanted : this.sources[0].id);
        this.emit("sources");
        return;
      }
      this.loadProfileData();
      this.emit("sources");
    }
    clearActive() {
      this.loadToken++;
      this.activeId = null;
      this.favorites = [];
      this.history = [];
      this.recent = [];
      this.epg = /* @__PURE__ */ new Map();
      this.isLoading = false;
      this.setContent(emptyContent());
      this.emit("loading");
    }
    // ---------- Playlists ----------
    /** Voegt een playlist toe na een geslaagde eerste keer laden. Geeft een foutmelding terug bij problemen. */
    async add(source) {
      try {
        const loaded = await loadContent(source);
        state.doc.sources.push(source);
        state.doc.activeSourceID = source.id;
        state.commit("sources");
        this.activate(source.id, loaded);
        loaded.savedAt = Date.now();
        cache.set("content." + source.id, loaded);
        this.emit("sources");
        return null;
      } catch (e) {
        return describe(e);
      }
    }
    select(id) {
      if (id === this.activeId) return;
      this.startWith(id, { remember: true });
      this.emit("sources");
    }
    remove(id) {
      var _a, _b;
      state.doc.sources = state.doc.sources.filter((s) => s.id !== id);
      for (const p of state.doc.profiles) {
        deleteFor(p.favorites, id);
        deleteFor(p.history, id);
        deleteFor(p.recentChannels, id);
        if (p.categoryPrefs) deleteFor(p.categoryPrefs, id);
        if (p.introSkips) deleteFor(p.introSkips, id);
      }
      if (state.doc.activeSourceID === id) state.doc.activeSourceID = (_b = (_a = state.doc.sources[0]) == null ? void 0 : _a.id) != null ? _b : null;
      state.commit("sources");
      cache.remove("content." + id);
      if (id === this.activeId) {
        if (this.sources.length) {
          this.activeId = null;
          this.startWith(this.sources[0].id);
        } else {
          this.clearActive();
        }
      }
      this.emit("sources");
    }
    async refresh() {
      const source = this.activeSource;
      if (!source) return;
      const token = ++this.loadToken;
      this.isLoading = true;
      this.emit("loading");
      try {
        const loaded = await loadContent(source);
        if (token !== this.loadToken || source.id !== this.activeId) return;
        this.epg = /* @__PURE__ */ new Map();
        this.epgInFlight = /* @__PURE__ */ new Set();
        this.epgQueue = [];
        this.setContent(loaded);
        cache.set("content." + source.id, loaded);
        this.loadXMLTVIfNeeded();
      } catch (e) {
        if (token === this.loadToken && isEmpty(this.content)) this.emit("error", describe(e));
      } finally {
        if (token === this.loadToken) {
          this.isLoading = false;
          this.emit("loading");
        }
      }
    }
    // ---------- Tv-gids ----------
    nowNext(item) {
      const list = this.epg.get(item.id) || item.epgID && this.epg.get(item.epgID) || [];
      const now = Date.now();
      const i = list.findIndex((p) => p.end > now);
      if (i < 0) return {};
      const current2 = list[i].start <= now ? list[i] : null;
      const nextIndex = current2 ? i + 1 : i;
      return { now: current2, next: list[nextIndex] || null };
    }
    /** Haalt voor Xtream-zenders de korte tv-gids op zodra de zender in beeld komt (max. 4 tegelijk). */
    loadEPGIfNeeded(item) {
      const source = this.activeSource;
      if (item.type !== "live" || !source || source.kind !== "xtream" || item.xid == null) return;
      if (this.epg.has(item.id) || this.epgInFlight.has(item.id)) return;
      if (item.epgID && this.epg.has(item.epgID)) return;
      this.epgInFlight.add(item.id);
      this.epgQueue.push(item);
      this.pumpEPG();
    }
    pumpEPG() {
      while (this.epgActive < 4 && this.epgQueue.length) {
        const item = this.epgQueue.shift();
        const source = this.activeSource;
        if (!source) return;
        this.epgActive++;
        new XtreamClient(source).shortEPG(item.xid).catch(() => []).then((list) => {
          this.epgActive--;
          if (source.id !== this.activeId) return;
          this.epg.set(item.id, list);
          this.emit("epg", item.id);
          this.pumpEPG();
        });
      }
    }
    async loadXMLTVIfNeeded() {
      const source = this.activeSource;
      if (!source) return;
      const custom = (source.epgURL || "").trim();
      const url = custom || (source.kind === "m3u" ? this.content.epgURL : null);
      if (!url || !/^https?:\/\//i.test(url)) return;
      const channels = new Set(this.content.live.map((i) => i.epgID).filter(Boolean));
      if (!channels.size) return;
      const id = source.id;
      try {
        const text2 = await fetchMaybeGzipText(url, { timeout: 18e4 });
        if (id !== this.activeId) return;
        const result = parseXMLTV(text2, channels);
        for (const [k, v] of Object.entries(result)) this.epg.set(k, v);
        this.emit("epg", null);
      } catch (e) {
        console.warn("Tv-gids laden mislukt:", e.message);
      }
    }
    // ---------- Series ----------
    async episodes(series) {
      const source = this.activeSource;
      if (!source || source.kind !== "xtream" || series.xid == null) return { episodes: [] };
      const result = await new XtreamClient(source).episodes(series.xid);
      if (source.id === this.activeId) {
        if (!this.episodeCache || this.episodeCache.source !== source.id) this.episodeCache = { source: source.id, map: /* @__PURE__ */ new Map() };
        this.episodeCache.map.set(series.xid, result);
        if (this.episodeCache.map.size > 30) this.episodeCache.map.delete(this.episodeCache.map.keys().next().value);
      }
      return result;
    }
    /** Afleveringenlijst uit het geheugen (of undefined als hij nog niet geladen is). */
    cachedEpisodes(series) {
      const c = this.episodeCache;
      return c && c.source === this.activeId ? c.map.get(series.xid) : void 0;
    }
    // ---------- Volgende aflevering (zie docs/VOLGENDE-AFLEVERING.md) ----------
    /**
     * Het afspeelverzoek voor de volgende aflevering (met nextLabel "S2 A6 · Titel"), of null als er geen is.
     * Serverlogin: volgende in de afleveringslijst (seizoen, aflevering); eventueel eerst ophalen (dan een Promise).
     * M3U: volgende met dezelfde schone serietitel, gesorteerd op seizoen en aflevering.
     */
    nextFor(req) {
      if (!req || req.isLive || !req.introKey || !this.activeSource) return null;
      const source = this.activeSource;
      if (source.kind === "xtream") {
        if (!String(req.id).startsWith("ep-")) return null;
        const series = req.seriesRef || this.seriesForTitle(req.title);
        if (!series || series.xid == null) return null;
        const pick = (result) => {
          if (source.id !== this.activeId) return null;
          const list2 = result && result.episodes || [];
          const id = String(req.id).slice(3);
          const i = list2.findIndex((e2) => String(e2.id) === id);
          const ep = i >= 0 ? list2[i + 1] : null;
          if (!ep || !ep.url) return null;
          const n2 = this.requestForEpisode(ep, series);
          n2.nextLabel = "S".concat(ep.season, " A").concat(ep.number, " · ").concat(ep.title);
          return n2;
        };
        const cached = this.cachedEpisodes(series);
        if (cached) return pick(cached);
        return this.episodes(series).then(pick, () => null);
      }
      const key = req.introKey;
      const cur = this.findItem(req.id);
      const curC = cur ? cleanTitle(cur.name) : null;
      if (!cur || !curC || curC.season == null || curC.episode == null) return null;
      const list = [];
      for (const item of [...this.content.series, ...this.content.movies]) {
        if (!item.url) continue;
        const c = cleanTitle(item.name);
        if (c.season == null || c.episode == null) continue;
        if ((c.title || "").toLowerCase() !== key) continue;
        list.push({ item, season: Number(c.season), episode: Number(c.episode), title: c.title });
      }
      list.sort((a, b) => a.season - b.season || a.episode - b.episode);
      const s = Number(curC.season), e = Number(curC.episode);
      const nx = list.find((x) => x.item.id !== cur.id && (x.season > s || x.season === s && x.episode > e));
      if (!nx) return null;
      const n = this.requestFor(nx.item);
      n.nextLabel = "S".concat(nx.season, " A").concat(nx.episode, " · ").concat(nx.title || nx.item.name);
      return n;
    }
    /** Serie bij een afleveringstitel "Serie · S1 A2 – Titel". */
    seriesForTitle(title) {
      const name = String(title || "").split(" · ")[0];
      return this.content.series.find((s) => s.name === name) || null;
    }
    /** "Volgende aflevering automatisch afspelen": per profiel, alleen op dit apparaat (niet gesynchroniseerd). Standaard aan. */
    autoNext() {
      const p = state.profile;
      return p ? store.get("autoNext." + p.id, true) !== false : true;
    }
    setAutoNext(on) {
      const p = state.profile;
      if (!p) return;
      if (on) store.remove("autoNext." + p.id);
      else store.set("autoNext." + p.id, false);
    }
    // ---------- Profielgegevens opslaan ----------
    writeProfile(field, list, reason) {
      const p = state.profile;
      if (!p || !this.activeId) return false;
      setFor(p[field], this.activeId, list);
      state.commit(reason);
      return true;
    }
    // ---------- Categorieën (per profiel, per playlist, per soort) ----------
    /** De categorievoorkeuren van het huidige profiel voor de actieve playlist (altijd een geldig object). */
    categoryPrefs(type) {
      const p = state.profile;
      const entry = p && this.activeId ? getObjFor(p.categoryPrefs, this.activeId) : null;
      return normalizePrefs(entry == null ? void 0 : entry[type]);
    }
    /** Slaat de voorkeuren op (standaard = weghalen), zodat ze via sync naar het account gaan. */
    setCategoryPrefs(type, prefs) {
      const p = state.profile;
      if (!p || !this.activeId || !CONTENT_KEY[type]) return;
      const next = normalizePrefs(prefs);
      if (!p.categoryPrefs || typeof p.categoryPrefs !== "object") p.categoryPrefs = {};
      let entry = getObjFor(p.categoryPrefs, this.activeId);
      if (isDefaultPrefs(next)) {
        if (entry) delete entry[type];
      } else {
        if (!entry) {
          entry = {};
          setFor(p.categoryPrefs, this.activeId, entry);
        }
        entry[type] = next;
      }
      if (entry && !Object.keys(entry).length) deleteFor(p.categoryPrefs, this.activeId);
      if (!Object.keys(p.categoryPrefs).length) delete p.categoryPrefs;
      state.commit("categoryPrefs");
      this.emit("categories", type);
    }
    /** Groepen zoals ze getoond worden (combineren → sorteren → verbergen). Gecachet per inhoud en voorkeuren. */
    categories(type) {
      var _a;
      const list = this.content[CONTENT_KEY[type]] || [];
      const prefs = this.categoryPrefs(type);
      const key = JSON.stringify(prefs);
      const c = (_a = this.catCache) == null ? void 0 : _a[type];
      if (c && c.list === list && c.key === key) return c.result;
      const result = applyCategoryPrefs(list, prefs);
      (this.catCache || (this.catCache = {}))[type] = { list, key, result };
      return result;
    }
    // ---------- Favorieten ----------
    isFavorite(item) {
      return this.favorites.some((f) => f.id === item.id);
    }
    toggleFavorite(item) {
      if (!this.activeId || !state.profile) return;
      if (this.isFavorite(item)) this.favorites = this.favorites.filter((f) => f.id !== item.id);
      else this.favorites.unshift(item);
      this.writeProfile("favorites", this.favorites.map(toMediaItem).filter(Boolean), "favorites");
      this.emit("favorites", item.id);
    }
    // ---------- Recente zenders ----------
    addRecent(item) {
      if (item.type !== "live" || !this.activeId || !state.profile) return;
      this.recent = [item, ...this.recent.filter((r) => r.id !== item.id)].slice(0, MAX_RECENT);
      this.writeProfile("recentChannels", this.recent.map(toMediaItem).filter(Boolean), "recent");
      this.emit("recent");
    }
    // ---------- Afspelen en verder kijken ----------
    requestFor(item, fromStart = false) {
      const req = this.withStart({
        id: item.id,
        title: item.name,
        url: item.url,
        artwork: item.logo,
        isLive: item.type === "live",
        subtitle: item.group,
        mediaType: item.type === "live" ? "live" : item.type === "movie" ? "movie" : null,
        name: item.name,
        year: item.year || null
      }, fromStart);
      return this.withIntro(req, item.type !== "live" && this.isEpisodeItem(item) ? this.titleSeriesKey(item.name) : "");
    }
    requestForEpisode(ep, series, fromStart = false) {
      const title = "".concat(series.name, " · S").concat(ep.season, " A").concat(ep.number, " – ").concat(ep.title);
      const req = this.withStart({
        id: "ep-" + ep.id,
        title,
        url: ep.url,
        artwork: ep.image || series.logo,
        isLive: false,
        mediaType: "episode",
        name: series.name,
        season: Number(ep.season) || null,
        episode: Number(ep.number) || null
      }, fromStart);
      req.seriesRef = series;
      return this.withIntro(req, this.seriesKey(series));
    }
    requestForEntry(entry) {
      var _a, _b;
      const item = (_a = this.findItem) == null ? void 0 : _a.call(this, entry.id);
      const isEp = String(entry.id).startsWith("ep-");
      const req = this.withStart({
        id: entry.id,
        title: entry.title,
        url: entry.url,
        artwork: entry.artwork,
        isLive: false,
        mediaType: isEp ? "episode" : "movie",
        name: (item == null ? void 0 : item.name) || entry.title,
        year: (item == null ? void 0 : item.year) || null
      }, false);
      let key = "";
      if (isEp) {
        const name = String(entry.title || "").split(" · ")[0];
        const series = this.seriesForTitle(entry.title);
        if (series) req.seriesRef = series;
        key = series ? this.seriesKey(series) : ((_b = this.activeSource) == null ? void 0 : _b.kind) === "xtream" ? "" : this.titleSeriesKey(name);
      } else if (item && item.type !== "live" && this.isEpisodeItem(item)) {
        key = this.titleSeriesKey(item.name);
      }
      return this.withIntro(req, key);
    }
    withStart(req, fromStart) {
      req.startAt = fromStart ? null : this.resumePosition(req.id);
      return req;
    }
    // ---------- Intro overslaan (per profiel, per playlist, per serie; zie docs/INTRO-OVERSLAAN.md) ----------
    /** M3U: een serie-regel of een titel met S01E02 is een aflevering. */
    isEpisodeItem(item) {
      if (item.type === "series") return true;
      const c = cleanTitle(item.name);
      return c.season != null && c.episode != null;
    }
    /** M3U: de schone serietitel in kleine letters. */
    titleSeriesKey(name) {
      return (cleanTitle(name).title || "").toLowerCase();
    }
    /** Serverlogin: series-<series_id>; anders de schone serietitel. */
    seriesKey(series) {
      var _a;
      if (((_a = this.activeSource) == null ? void 0 : _a.kind) === "xtream" && series.xid != null) return "series-" + series.xid;
      return this.titleSeriesKey(series.name);
    }
    /** introKey (leeg = geen aflevering) en de bekende intro-tijden in het afspeelverzoek. */
    withIntro(req, key) {
      req.introKey = req.isLive ? "" : key || "";
      req.intro = req.introKey ? this.introFor(req.introKey) : null;
      return req;
    }
    introMap(create = false) {
      const p = state.profile;
      if (!p || !this.activeId) return null;
      let map = p.introSkips && typeof p.introSkips === "object" ? getObjFor(p.introSkips, this.activeId) : null;
      if (!map && create) {
        if (!p.introSkips || typeof p.introSkips !== "object" || Array.isArray(p.introSkips)) p.introSkips = {};
        map = {};
        setFor(p.introSkips, this.activeId, map);
      }
      return map;
    }
    /**
     * { start, end, auto, credits? } of alleen { credits } (aftiteling bekend, intro niet), of null als er niets bekend is.
     */
    introFor(key) {
      const map = this.introMap();
      const raw = map && key ? map[key] : null;
      if (!raw || typeof raw !== "object") return null;
      const e = cleanIntro(raw);
      const credits = cleanCredits(raw.credits);
      if (!e && credits == null) return null;
      return __spreadValues(__spreadValues({}, e || {}), credits != null ? { credits } : {});
    }
    /**
     * Slaat de intro-tijden en/of het begin van de aftiteling van een serie op (nieuwste achteraan; maximaal 200 per
     * playlist) en synchroniseert. data: { start, end, auto } en/of { credits }; ontbrekende delen blijven zoals ze waren.
     */
    setIntro(key, data) {
      if (!key || !data || typeof data !== "object") return;
      const e = cleanIntro(data);
      const credits = cleanCredits(data.credits);
      if (!e && credits == null) return;
      const map = this.introMap(true);
      if (!map) return;
      const prev = map[key] && typeof map[key] === "object" ? map[key] : {};
      delete map[key];
      const next = __spreadValues({}, prev);
      if (e) Object.assign(next, { start: e.start, end: e.end, auto: e.auto });
      if (credits != null) next.credits = credits;
      map[key] = next;
      const keys = Object.keys(map);
      for (const k of keys.slice(0, Math.max(0, keys.length - MAX_INTRO_SERIES))) delete map[k];
      state.commit("introSkips");
    }
    /** Wist de intro-tijden van het actieve profiel voor de actieve playlist. */
    clearIntros() {
      const p = state.profile;
      if (!p || !this.activeId || !p.introSkips) return;
      deleteFor(p.introSkips, this.activeId);
      if (!Object.keys(p.introSkips).length) delete p.introSkips;
      state.commit("introSkips");
    }
    resumePosition(id) {
      var _a, _b;
      return (_b = (_a = this.history.find((h2) => h2.id === id)) == null ? void 0 : _a.position) != null ? _b : null;
    }
    progress(id) {
      const e = this.history.find((h2) => h2.id === id);
      return e && e.duration > 0 ? Math.min(e.position / e.duration, 1) : null;
    }
    saveProgress(req, position, duration) {
      if (req.isLive || !(duration > 0) || !Number.isFinite(duration) || !this.activeId || !state.profile) return;
      this.history = this.history.filter((h2) => h2.id !== req.id);
      if (position > 30 && position / duration < 0.95) {
        const entry = toHistoryEntry({ id: req.id, title: req.title, url: req.url, artwork: req.artwork, position, duration, updated: isoNow() });
        if (entry) this.history.unshift(entry);
      }
      if (this.history.length > MAX_HISTORY) this.history.length = MAX_HISTORY;
      this.writeProfile("history", this.history, "history");
      this.emit("history");
    }
    removeHistory(id) {
      if (!this.activeId) return;
      this.history = this.history.filter((h2) => h2.id !== id);
      this.writeProfile("history", this.history, "history");
      this.emit("history");
    }
    clearHistory() {
      if (!this.activeId) return;
      this.history = [];
      this.writeProfile("history", this.history, "history");
      this.emit("history");
    }
    /** Zoekt het item (film/serie/zender) bij een id in de geladen playlist. */
    findItem(id) {
      for (const list of [this.content.movies, this.content.series, this.content.live]) {
        const found = list.find((i) => i.id === id);
        if (found) return found;
      }
      return null;
    }
    // ---------- Zoeken ----------
    search(query) {
      const q = query.trim().toLocaleLowerCase("nl");
      if (q.length < 2) return [];
      const results = [];
      for (const list of [this.content.live, this.content.movies, this.content.series]) {
        let count = 0;
        for (const item of list) {
          if (item.name.toLocaleLowerCase("nl").includes(q)) {
            results.push(item);
            if (++count >= 60) break;
          }
        }
      }
      return results;
    }
    // ---------- Versies (4K, NL, EN … van dezelfde titel) ----------
    /** Label van deze versie ("4K · EN", "NL"), of '' als de naam geen voorvoegsel heeft. */
    versionLabel(item) {
      return itemKey(item).label;
    }
    /** Alle versies van deze film/serie in de playlist (inclusief het item zelf), op volgorde in de playlist. */
    versionsOf(item) {
      if (!item || item.type !== "movie" && item.type !== "series") return [item];
      if (!this.versionIndex) {
        const idx = /* @__PURE__ */ new Map();
        for (const list of [this.content.movies, this.content.series]) {
          for (const i of list) {
            const k2 = itemKey(i);
            if (!k2.base) continue;
            const key = i.type + "|" + k2.base;
            const arr = idx.get(key);
            if (arr) arr.push(i);
            else idx.set(key, [i]);
          }
        }
        this.versionIndex = idx;
      }
      const k = itemKey(item);
      const all = this.versionIndex.get(item.type + "|" + k.base) || [item];
      const out = all.filter((i) => i === item || sameYear(itemKey(i), k));
      return out.includes(item) ? out : [item, ...out];
    }
    /** Lijst met maar één kaart per titel (de eerste versie blijft staan); zenders blijven ongemoeid. */
    dedupe(list, seen = /* @__PURE__ */ new Map()) {
      const out = [];
      for (const i of list) {
        if (!i || i.type !== "movie" && i.type !== "series") {
          out.push(i);
          continue;
        }
        const k = itemKey(i);
        if (!k.base) {
          out.push(i);
          continue;
        }
        const key = i.type + "|" + k.base;
        const years = seen.get(key);
        if (years && (years.has("") || !k.year || years.has(k.year))) continue;
        if (years) years.add(k.year || "");
        else seen.set(key, /* @__PURE__ */ new Set([k.year || ""]));
        out.push(i);
      }
      return out;
    }
    /** Zoekt een playlist-titel bij een Ontdek-titel (genormaliseerd, ook zonder voorvoegsel of jaartal). */
    matchTitle(item) {
      if (!this.titleIndex) this.titleIndex = { movie: buildTitleIndex(this.content.movies), tv: buildTitleIndex(this.content.series) };
      const idx = this.titleIndex[item.kind];
      if (!idx) return null;
      const keys = [];
      for (const t of [item.title, item.originalTitle]) {
        keys.push(normalizeTitle(t));
        if (item.year) keys.push(normalizeTitle(t) + item.year);
      }
      for (const k of keys) if (k && idx.exact.has(k)) return idx.exact.get(k);
      for (const k of keys) if (k && idx.loose.has(k)) return idx.loose.get(k);
      return null;
    }
  };
  function buildTitleIndex(list) {
    const exact = /* @__PURE__ */ new Map();
    const loose = /* @__PURE__ */ new Map();
    for (const item of list) {
      const variants = titleVariants(item.name);
      const full = normalizeTitle(item.name);
      if (full && !exact.has(full)) exact.set(full, item);
      for (const v of variants) if (!loose.has(v)) loose.set(v, item);
    }
    return { exact, loose };
  }
  async function loadContent(source) {
    if (source.kind === "xtream") return new XtreamClient(source).loadAll();
    const url = (source.url || "").trim();
    if (!/^https?:\/\/\S+$/i.test(url)) throw new LoadError("Ongeldige URL. Begin met http:// of https://.");
    const res = await fetchViaProxy(url, { timeout: 18e4 });
    const parsed = parseM3U(await res.text());
    if (isEmpty(parsed)) throw new LoadError("De playlist is leeg of kon niet gelezen worden.");
    return parsed;
  }
  function describe(e) {
    if (e instanceof LoadError) return e.message;
    return e && e.message ? "Er ging iets mis: ".concat(e.message) : "Er ging iets mis.";
  }
  var library = new Library();

  // web/public/js/syncbox.js
  var SYNC_ITER = 2e5;
  var SYNC_ALG = "PBKDF2-SHA256/AES-256-GCM";
  var EPOCH2 = "1970-01-01T00:00:00Z";
  var context = (uid) => "zenvio-sync-v1:" + String(uid).toLowerCase();
  function subtle() {
    const s = typeof crypto !== "undefined" && (crypto.subtle || crypto.webkitSubtle);
    if (!s) throw new Error("Dit apparaat kan je gegevens niet versleutelen (geen WebCrypto). Werk je browser of tv bij.");
    return s;
  }
  var enc = (s) => new TextEncoder().encode(s);
  function toB64(bytes) {
    let s = "";
    const u = new Uint8Array(bytes);
    for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
    return btoa(s);
  }
  function fromB64(b64) {
    const s = atob(b64);
    const u = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    return u;
  }
  async function deriveSyncKey(password, uid) {
    const s = subtle();
    const base = await s.importKey("raw", enc(String(password)), { name: "PBKDF2" }, false, ["deriveBits"]);
    const bits = await s.deriveBits({ name: "PBKDF2", hash: { name: "SHA-256" }, salt: enc(context(uid)), iterations: SYNC_ITER }, base, 256);
    return toB64(bits);
  }
  function aesKey(keyB64, usage) {
    return subtle().importKey("raw", fromB64(keyB64), { name: "AES-GCM" }, false, [usage]);
  }
  function isEncrypted(data) {
    return !!(data && typeof data === "object" && data.encrypted && typeof data.encrypted === "object" && typeof data.encrypted.data === "string");
  }
  async function encryptDoc(doc, keyB64, uid) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await aesKey(keyB64, "encrypt");
    const ct = await subtle().encrypt({ name: "AES-GCM", iv, additionalData: enc(context(uid)), tagLength: 128 }, key, enc(JSON.stringify(doc)));
    const out = new Uint8Array(12 + ct.byteLength);
    out.set(iv, 0);
    out.set(new Uint8Array(ct), 12);
    return {
      version: 2,
      updatedAt: EPOCH2,
      encrypted: { v: 1, alg: SYNC_ALG, iter: SYNC_ITER, updatedAt: String(doc.updatedAt || EPOCH2), data: toB64(out) }
    };
  }
  async function decryptDoc(envelope, keyB64, uid) {
    const e = envelope.encrypted;
    if (e.v !== 1 || e.alg !== SYNC_ALG || e.iter !== SYNC_ITER) {
      const err = new Error("onbekend versleutelingsformaat");
      err.code = "format";
      throw err;
    }
    const all = fromB64(e.data);
    if (all.length < 12 + 16) throw new Error("versleutelde gegevens te kort");
    const key = await aesKey(keyB64, "decrypt");
    const pt = await subtle().decrypt({ name: "AES-GCM", iv: all.subarray(0, 12), additionalData: enc(context(uid)), tagLength: 128 }, key, all.subarray(12));
    return JSON.parse(new TextDecoder("utf-8").decode(pt));
  }

  // web/public/js/sync.js
  var cfg = () => window.ZENVIO_CONFIG || {};
  function isConfigured() {
    return !!(String(cfg().supabaseUrl || "").trim() && String(cfg().supabaseAnonKey || "").trim());
  }
  var baseURL = () => String(cfg().supabaseUrl || "").trim().replace(/\/+$/, "");
  var anonKey = () => String(cfg().supabaseAnonKey || "").trim();
  var SyncError = class extends Error {
    constructor(message, code, status) {
      super(message);
      this.code = code;
      this.status = status;
    }
  };
  function dutchError(code, msg, status) {
    const c = String(code || "").toLowerCase();
    const m = String(msg || "").toLowerCase();
    if (c === "invalid_credentials" || c === "invalid_grant" && m.includes("invalid login") || m.includes("invalid login credentials")) return "E-mailadres of wachtwoord klopt niet.";
    if (c === "email_not_confirmed" || m.includes("email not confirmed")) return "Bevestig eerst je e-mailadres via de link in je mail en log daarna in.";
    if (c === "user_already_exists" || c === "email_exists" || m.includes("already registered")) return "Er bestaat al een account met dit e-mailadres. Log in.";
    if (c === "weak_password" || m.includes("password should")) return "Kies een sterker wachtwoord (minstens 6 tekens).";
    if (c.includes("rate_limit") || status === 429) return "Te veel pogingen. Wacht even en probeer het opnieuw.";
    if (c === "email_address_invalid" || c === "validation_failed" || m.includes("unable to validate email")) return "Vul een geldig e-mailadres in.";
    if (c === "signup_disabled") return "Nieuwe accounts maken staat uit op deze server.";
    if (status === 401 || status === 403) return "Geen toegang. Log opnieuw in.";
    return msg ? "Er ging iets mis: ".concat(msg) : "De accountserver gaf foutcode ".concat(status, ".");
  }
  var Sync = class extends __zenvioEventTarget {
    constructor() {
      super();
      const s = store.get("session");
      this.session = s && s.access_token && s.user && s.user.id ? s : null;
      const k = store.get("syncKey");
      this.key = this.session && k && k.uid === this.session.user.id && typeof k.k === "string" ? k.k : null;
      this.freshKey = false;
      this.verified = false;
      if (this.session && !this.key) {
        this.session = null;
        store.remove("session");
        store.set("syncNotice", "Log één keer opnieuw in. Je gegevens worden voortaan versleuteld opgeslagen, zodat niemand anders je serverlogins kan lezen.");
      }
      this.status = { state: "idle", at: null, message: null };
      this.pushTimer = null;
      this.pushing = false;
      this.pushAgain = false;
      this.pulling = null;
      this.refreshing = null;
      state.addEventListener("change", () => this.schedulePush());
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" && this.loggedIn) this.pull();
      });
    }
    emit(type, detail) {
      this.dispatchEvent(new CustomEvent(type, { detail }));
    }
    get loggedIn() {
      return !!(this.session && this.key && isConfigured());
    }
    get email() {
      var _a, _b;
      return ((_b = (_a = this.session) == null ? void 0 : _a.user) == null ? void 0 : _b.email) || "";
    }
    get userId() {
      var _a, _b;
      return ((_b = (_a = this.session) == null ? void 0 : _a.user) == null ? void 0 : _b.id) || null;
    }
    setStatus(s, message = null) {
      this.status = { state: s, at: s === "ok" ? /* @__PURE__ */ new Date() : this.status.at, message };
      this.emit("status", this.status);
    }
    setSession(data) {
      var _a, _b, _c, _d;
      const now = Math.floor(Date.now() / 1e3);
      this.session = {
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: Number(data.expires_at) || now + (Number(data.expires_in) || 3600),
        user: { id: (_a = data.user) == null ? void 0 : _a.id, email: ((_b = data.user) == null ? void 0 : _b.email) || ((_d = (_c = this.session) == null ? void 0 : _c.user) == null ? void 0 : _d.email) || "" }
      };
      store.set("session", this.session);
      this.emit("session");
    }
    clearSession() {
      this.session = null;
      this.key = null;
      this.freshKey = false;
      this.verified = false;
      clearTimeout(this.pushTimer);
      store.remove("session");
      store.remove("syncKey");
      this.setStatus("idle");
      this.emit("session");
    }
    // ---------- HTTP ----------
    async raw(path, { method = "GET", body, token, headers: headers2 = {} } = {}) {
      const h2 = __spreadValues({ apikey: anonKey(), "Content-Type": "application/json" }, headers2);
      if (token) h2.Authorization = "Bearer " + token;
      try {
        return await fetch(baseURL() + path, { method, headers: h2, body: body === void 0 ? void 0 : JSON.stringify(body) });
      } catch (e) {
        throw new SyncError("Geen verbinding met de accountserver. Controleer je internet.", "network", 0);
      }
    }
    async readJSON(res) {
      const t = await res.text().catch(() => "");
      try {
        return t ? JSON.parse(t) : null;
      } catch (e) {
        return null;
      }
    }
    async httpError(res) {
      const j = await this.readJSON(res) || {};
      const code = j.error_code || j.code || j.error;
      const msg = j.msg || j.error_description || j.message || (typeof j.error === "string" ? j.error : "");
      return new SyncError(dutchError(code, msg, res.status), code, res.status);
    }
    /** Verzoek met access token; bij een 401 eerst één keer het token verversen en opnieuw proberen. */
    async authed(path, opts = {}) {
      if (!this.session) throw new SyncError("Niet ingelogd.", "nosession", 401);
      let res = await this.raw(path, __spreadProps(__spreadValues({}, opts), { token: this.session.access_token }));
      if (res.status === 401) {
        await this.refresh();
        res = await this.raw(path, __spreadProps(__spreadValues({}, opts), { token: this.session.access_token }));
      }
      return res;
    }
    refresh() {
      if (this.refreshing) return this.refreshing;
      this.refreshing = (async () => {
        var _a;
        const rt = (_a = this.session) == null ? void 0 : _a.refresh_token;
        if (!rt) {
          this.expire();
          throw new SyncError("Je sessie is verlopen. Log opnieuw in.", "expired", 401);
        }
        const res = await this.raw("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: { refresh_token: rt } });
        if (!res.ok) {
          if (res.status >= 400 && res.status < 500) {
            this.expire();
            throw new SyncError("Je sessie is verlopen. Log opnieuw in.", "expired", res.status);
          }
          throw await this.httpError(res);
        }
        const data = await this.readJSON(res);
        if (!data || !data.access_token) {
          this.expire();
          throw new SyncError("Je sessie is verlopen. Log opnieuw in.", "expired", 401);
        }
        this.setSession(__spreadProps(__spreadValues({}, data), { user: data.user || this.session.user }));
      })().finally(() => {
        this.refreshing = null;
      });
      return this.refreshing;
    }
    expire() {
      this.clearSession();
      this.emit("expired");
    }
    // ---------- Account ----------
    /** Sleutel afleiden en bewaren vóór de sessie actief wordt (zodat er nooit onversleuteld gepusht wordt). */
    async prepareKey(data, password) {
      var _a;
      const uid = (_a = data.user) == null ? void 0 : _a.id;
      if (!uid) throw new SyncError("Onverwacht antwoord van de accountserver.", "unexpected", 0);
      let k;
      try {
        k = await deriveSyncKey(password, uid);
      } catch (e) {
        throw new SyncError(e.message || "Versleutelen is op dit apparaat niet mogelijk.", "crypto", 0);
      }
      this.key = k;
      this.freshKey = true;
      this.verified = false;
      store.set("syncKey", { uid, k });
      store.remove("syncNotice");
    }
    async signIn(email, password) {
      const res = await this.raw("/auth/v1/token?grant_type=password", { method: "POST", body: { email, password } });
      if (!res.ok) throw await this.httpError(res);
      const data = await this.readJSON(res);
      if (!data || !data.access_token) throw new SyncError("Onverwacht antwoord van de accountserver.", "unexpected", res.status);
      await this.prepareKey(data, password);
      this.setSession(data);
      await this.pull();
    }
    /** Geeft { confirm: true } terug als eerst de e-mail bevestigd moet worden. */
    async signUp(email, password) {
      const res = await this.raw("/auth/v1/signup", { method: "POST", body: { email, password } });
      if (!res.ok) throw await this.httpError(res);
      const data = await this.readJSON(res);
      if (data && data.access_token) {
        await this.prepareKey(data, password);
        this.setSession(data);
        await this.pull();
        return { confirm: false };
      }
      return { confirm: true };
    }
    async signOut() {
      var _a;
      const token = (_a = this.session) == null ? void 0 : _a.access_token;
      if (token) {
        try {
          await this.raw("/auth/v1/logout", { method: "POST", token });
        } catch (e) {
        }
      }
      store.remove("syncedUser");
      this.clearSession();
      state.reset();
    }
    /**
     * Verwijdert het account op de server (rpc delete_my_account) en daarna alle lokale Zenvio-gegevens.
     * Faalt het verzoek, dan wordt er niets gewist en komt er een SyncError.
     */
    async deleteAccount() {
      const res = await this.authed("/rest/v1/rpc/delete_my_account", { method: "POST", body: {} });
      if (!res.ok) throw await this.httpError(res);
      clearTimeout(this.pushTimer);
      this.pushAgain = false;
      this.clearSession();
      state.reset();
      await wipeLocalData();
    }
    // ---------- Synchroniseren (last-write-wins op updatedAt) ----------
    /** Ophalen: is de remote nieuwer, dan vervangt die de lokale gegevens; is de remote leeg, dan uploaden. */
    pull() {
      if (!this.loggedIn) return Promise.resolve();
      if (this.pulling) return this.pulling;
      this.pulling = (async () => {
        this.setStatus("syncing");
        try {
          const uid = this.userId;
          const res = await this.authed("/rest/v1/user_state?select=data,updated_at&user_id=eq.".concat(encodeURIComponent(uid)));
          if (!res.ok) throw await this.httpError(res);
          const rows = await this.readJSON(res) || [];
          const row2 = Array.isArray(rows) ? rows[0] : null;
          const knownUser = store.get("syncedUser") === uid;
          let data = row2 && row2.data && typeof row2.data === "object" ? row2.data : null;
          let wasPlain = false;
          if (isEncrypted(data)) {
            try {
              data = await decryptDoc(data, this.key, uid);
            } catch (e) {
              if (e && e.code === "format") {
                this.setStatus("error", "Je gegevens zijn opgeslagen door een nieuwere versie van Zenvio. Werk de app bij om te synchroniseren.");
                return;
              }
              if (!this.freshKey) {
                store.set("syncNotice", "Je wachtwoord is gewijzigd. Log opnieuw in met je nieuwe wachtwoord.");
                this.expire();
                return;
              }
              this.verified = true;
              if (knownUser) {
                this.pulling = null;
                await this.pushNow();
                return;
              }
              this.setStatus("error", "Je opgeslagen gegevens zijn versleuteld met een vorig wachtwoord en kunnen niet worden geopend. Voeg je playlists opnieuw toe; daarna worden ze met je huidige wachtwoord opgeslagen.");
              return;
            }
          } else if (data) {
            wasPlain = true;
          }
          this.verified = true;
          this.freshKey = false;
          const remote = data && Array.isArray(data.profiles) && data.profiles.length ? data : null;
          if (!remote) {
            this.pulling = null;
            await this.pushNow();
            return;
          }
          const rT = Date.parse(remote.updatedAt) || Date.parse(row2.updated_at) || 0;
          const lT = Date.parse(state.doc.updatedAt) || 0;
          if (!knownUser || rT > lT) {
            state.replace(remote);
            store.set("syncedUser", uid);
            this.setStatus("ok");
            if (wasPlain) {
              this.pulling = null;
              await this.pushNow();
            }
          } else if (lT > rT || wasPlain) {
            this.pulling = null;
            await this.pushNow();
          } else {
            store.set("syncedUser", uid);
            this.setStatus("ok");
          }
        } catch (e) {
          this.setStatus("error", e.message || "Synchroniseren mislukt.");
        } finally {
          this.pulling = null;
        }
      })();
      return this.pulling;
    }
    schedulePush() {
      if (!this.loggedIn) return;
      clearTimeout(this.pushTimer);
      this.pushTimer = setTimeout(() => this.pushNow(), 2e3);
    }
    async pushNow() {
      if (!this.loggedIn) return;
      clearTimeout(this.pushTimer);
      if (this.pulling) {
        await this.pulling;
        if (!this.loggedIn) return;
      }
      if (!this.verified) {
        await this.pull();
        return;
      }
      if (this.pushing) {
        this.pushAgain = true;
        return;
      }
      this.pushing = true;
      this.setStatus("syncing");
      try {
        if (state.doc.updatedAt === EPOCH) {
          state.doc.updatedAt = isoNow();
          state.persist();
        }
        const uid = this.userId;
        if (!this.key) throw new SyncError("Log opnieuw in om te synchroniseren.", "nokey", 0);
        const data = await encryptDoc(state.doc, this.key, uid);
        const res = await this.authed("/rest/v1/user_state", {
          method: "POST",
          headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
          body: { user_id: uid, data, updated_at: state.doc.updatedAt }
        });
        if (!res.ok) throw await this.httpError(res);
        store.set("syncedUser", uid);
        this.setStatus("ok");
      } catch (e) {
        this.setStatus("error", e.message || "Synchroniseren mislukt.");
      } finally {
        this.pushing = false;
        if (this.pushAgain) {
          this.pushAgain = false;
          this.schedulePush();
        }
      }
    }
    /** "Nu synchroniseren": eerst ophalen (dat pusht zelf als lokaal nieuwer is). */
    async syncNow() {
      await this.pull();
    }
  };
  var sync = new Sync();

  // web/public/js/cast.js
  var SDK_URL = "https://www.gstatic.com/cv/js/sender/v1/cast_sender.js?loadCastFramework=1";
  var cs = {
    status: "idle",
    // idle | loading | ready | unavailable
    castState: "NO_DEVICES_AVAILABLE",
    context: null,
    player: null,
    controller: null,
    current: null,
    // { req, onProgress, sources, index, ended }
    media: null,
    // chrome.cast.media.Media van het huidige item
    timer: null,
    bar: null,
    error: null,
    lastTime: 0,
    lastDuration: 0
  };
  var defaultProgress = null;
  var listeners = /* @__PURE__ */ new Set();
  var SVG = {
    cast: '<path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><path d="M2 12a9 9 0 0 1 8 8M2 16a5 5 0 0 1 4 4"/><path d="M2 20h.01"/>',
    play: '<path d="M7 4.6v14.8c0 .8.9 1.3 1.6.9l12-7.4c.6-.4.6-1.3 0-1.7l-12-7.4C7.9 3.3 7 3.8 7 4.6z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/>',
    back10: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><text x="12" y="15.5" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" stroke="none">10</text>',
    fwd10: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/><text x="12" y="15.5" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" stroke="none">10</text>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" stroke="none"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>'
  };
  function castIcon(name) {
    const s = h("span", { class: "ico", "aria-hidden": "true" });
    s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'.concat(SVG[name] || "", "</svg>");
    return s;
  }
  function emit() {
    for (const fn of listeners) {
      try {
        fn();
      } catch (e) {
      }
    }
    document.dispatchEvent(new CustomEvent("zenvio:caststate"));
  }
  function onCastChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }
  function castEnvironmentOK() {
    if (typeof window === "undefined") return false;
    if (platform() || window.ZenvioAndroid) return false;
    if (!window.isSecureContext) return false;
    const ua = navigator.userAgent || "";
    if (!/Chrome\/\d+/.test(ua)) return false;
    if (/; wv\)|\bwv\b|OPR\/|SamsungBrowser|Tizen|Web0S|WebOS|SmartTV|Electron|CriOS|CrKey|YaBrowser/i.test(ua)) return false;
    return true;
  }
  function ensureCast() {
    if (cs.status !== "idle") return;
    if (!castEnvironmentOK()) {
      cs.status = "unavailable";
      return;
    }
    if (navigator.onLine === false) {
      window.addEventListener("online", () => ensureCast(), { once: true });
      return;
    }
    cs.status = "loading";
    let settled = false;
    const giveUp = (retry) => {
      if (settled) return;
      settled = true;
      cs.status = retry ? "idle" : "unavailable";
      if (retry) window.addEventListener("online", () => ensureCast(), { once: true });
      emit();
    };
    window.__onGCastApiAvailable = (available) => {
      var _a, _b;
      if (settled) return;
      try {
        if (available && ((_a = window.cast) == null ? void 0 : _a.framework) && ((_b = window.chrome) == null ? void 0 : _b.cast)) {
          settled = true;
          setup();
        } else giveUp(false);
      } catch (e) {
        console.warn("Casten niet beschikbaar:", (e == null ? void 0 : e.message) || e);
        giveUp(false);
      }
    };
    const s = document.createElement("script");
    s.src = SDK_URL;
    s.async = true;
    s.onerror = () => {
      s.remove();
      giveUp(true);
    };
    document.head.append(s);
    setTimeout(() => giveUp(false), 2e4);
  }
  function setup() {
    const fw = window.cast.framework;
    const ctx = fw.CastContext.getInstance();
    ctx.setOptions({
      receiverApplicationId: window.chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID,
      autoJoinPolicy: window.chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED
    });
    cs.context = ctx;
    cs.player = new fw.RemotePlayer();
    cs.controller = new fw.RemotePlayerController(cs.player);
    cs.castState = ctx.getCastState();
    cs.status = "ready";
    ctx.addEventListener(fw.CastContextEventType.CAST_STATE_CHANGED, (e) => {
      cs.castState = e.castState;
      emit();
    });
    ctx.addEventListener(fw.CastContextEventType.SESSION_STATE_CHANGED, onSessionState);
    cs.controller.addEventListener(fw.RemotePlayerEventType.ANY_CHANGE, onRemoteChange);
    emit();
  }
  function castAvailable() {
    return cs.status === "ready" && cs.castState !== "NO_DEVICES_AVAILABLE";
  }
  function castConnected() {
    var _a;
    return cs.status === "ready" && cs.castState === "CONNECTED" && !!((_a = cs.context) == null ? void 0 : _a.getCurrentSession());
  }
  function castingId() {
    return castConnected() && cs.current && !cs.error ? cs.current.req.id : null;
  }
  function castDeviceName() {
    var _a, _b, _c;
    try {
      return ((_c = (_b = (_a = cs.context) == null ? void 0 : _a.getCurrentSession()) == null ? void 0 : _b.getCastDevice()) == null ? void 0 : _c.friendlyName) || "Chromecast";
    } catch (e) {
      return "Chromecast";
    }
  }
  function castLastPosition(id) {
    return cs.current && cs.current.req.id === id ? cs.lastTime : null;
  }
  function setCastProgressHandler(fn) {
    defaultProgress = fn;
  }
  var TYPES2 = {
    m3u8: "application/x-mpegURL",
    m3u: "application/x-mpegURL",
    mp4: "video/mp4",
    m4v: "video/mp4",
    mov: "video/mp4",
    webm: "video/webm",
    mkv: "video/x-matroska",
    ts: "video/mp2t",
    mpd: "application/dash+xml",
    avi: "video/x-msvideo",
    mp3: "audio/mpeg",
    aac: "audio/aac",
    m4a: "audio/mp4"
  };
  function contentTypeFor(url, isLive) {
    if (isHlsURL(url)) return TYPES2.m3u8;
    const ext = extension(url);
    if (TYPES2[ext]) return TYPES2[ext];
    return isLive ? "video/mp2t" : "video/mp4";
  }
  function castSources(req) {
    const list = candidates(req);
    return req.isLive && list.length > 1 ? [...list.slice(1), list[0]] : list;
  }
  function buildLoadRequest(req, url = req.url) {
    const c = window.chrome.cast;
    const info = new c.media.MediaInfo(url, contentTypeFor(url, req.isLive));
    info.contentUrl = url;
    info.streamType = req.isLive ? c.media.StreamType.LIVE : c.media.StreamType.BUFFERED;
    if (isHlsURL(url)) {
      if (c.media.HlsSegmentFormat) info.hlsSegmentFormat = c.media.HlsSegmentFormat.TS;
      if (c.media.HlsVideoSegmentFormat) info.hlsVideoSegmentFormat = c.media.HlsVideoSegmentFormat.MPEG2_TS;
    }
    const Movie = c.media.MovieMediaMetadata || c.media.GenericMediaMetadata;
    const meta = req.isLive ? new c.media.GenericMediaMetadata() : new Movie();
    meta.title = req.title || "";
    if (req.subtitle) meta.subtitle = req.subtitle;
    if (req.artwork && /^https?:\/\//i.test(req.artwork)) meta.images = [new c.Image(req.artwork)];
    info.metadata = meta;
    info.customData = { zenvio: { id: req.id, title: req.title, url: req.url, artwork: req.artwork || null, isLive: !!req.isLive } };
    const load = new c.media.LoadRequest(info);
    load.autoplay = true;
    load.currentTime = !req.isLive && req.startAt > 5 ? req.startAt : 0;
    return load;
  }
  async function castMedia(req, onProgress) {
    const ctx = cs.context;
    if (!ctx || !(req == null ? void 0 : req.url)) return false;
    let session3 = ctx.getCurrentSession();
    if (!session3) {
      try {
        const err = await ctx.requestSession();
        if (err) return false;
      } catch (e) {
        return false;
      }
      session3 = ctx.getCurrentSession();
      if (!session3) return false;
    }
    saveProgress();
    stopTimer();
    cs.current = { req, onProgress: onProgress || defaultProgress, sources: castSources(req), index: 0, ended: false };
    cs.lastTime = !req.isLive && req.startAt > 5 ? req.startAt : 0;
    cs.lastDuration = 0;
    cs.error = null;
    cs.media = null;
    showBar();
    return loadCurrent(session3);
  }
  async function loadCurrent(session3) {
    const c = cs.current;
    if (!c) return false;
    const url = c.sources[c.index];
    let failed = false;
    try {
      const result = await session3.loadMedia(buildLoadRequest(c.req, url));
      if (result) failed = true;
    } catch (e) {
      failed = true;
    }
    if (cs.current !== c) return false;
    if (failed) {
      if (c.index + 1 < c.sources.length) {
        c.index++;
        return loadCurrent(session3);
      }
      showError();
      return false;
    }
    trackMedia(session3);
    startTimer();
    drawBar();
    emit();
    return true;
  }
  function trackMedia(session3) {
    var _a;
    const media = (_a = session3.getMediaSession) == null ? void 0 : _a.call(session3);
    cs.media = media || null;
    if (!media) return;
    const c = cs.current;
    media.addUpdateListener((alive) => {
      var _a2;
      if (alive || cs.current !== c || cs.media !== media) return;
      const reason = media.idleReason;
      if (reason === "FINISHED") {
        if (!c.req.isLive && cs.lastDuration > 0) (_a2 = c.onProgress) == null ? void 0 : _a2.call(c, c.req, cs.lastDuration, cs.lastDuration);
        c.ended = true;
        stopTimer();
        drawBar();
      } else if (reason === "ERROR") {
        if (cs.lastTime < 1 && c.index + 1 < c.sources.length) {
          c.index++;
          loadCurrent(session3);
          return;
        }
        showError();
      }
    });
  }
  function saveProgress() {
    const c = cs.current;
    if (!c || c.ended || c.req.isLive || !c.onProgress) return;
    if (cs.lastDuration > 0 && Number.isFinite(cs.lastTime)) c.onProgress(c.req, cs.lastTime, cs.lastDuration);
  }
  function startTimer() {
    stopTimer();
    cs.timer = setInterval(saveProgress, 1e4);
  }
  function stopTimer() {
    clearInterval(cs.timer);
    cs.timer = null;
  }
  function onRemoteChange(e) {
    const p = cs.player;
    if (!p) return;
    if (p.isMediaLoaded) {
      if (Number.isFinite(p.currentTime) && p.currentTime > 0) cs.lastTime = p.currentTime;
      if (Number.isFinite(p.duration) && p.duration > 0) cs.lastDuration = p.duration;
    }
    if ((e == null ? void 0 : e.field) === "isMediaLoaded" && p.isMediaLoaded && !cs.current) adoptRemote();
    if (cs.bar) drawBarState();
  }
  function adoptRemote() {
    var _a, _b, _c;
    const info = (_a = cs.player) == null ? void 0 : _a.mediaInfo;
    const t = (_b = info == null ? void 0 : info.customData) == null ? void 0 : _b.zenvio;
    if (!t || !t.id) return;
    cs.current = { req: { id: t.id, title: t.title, url: t.url, artwork: t.artwork, isLive: !!t.isLive }, onProgress: defaultProgress, sources: [t.url], index: 0, ended: false };
    const session3 = (_c = cs.context) == null ? void 0 : _c.getCurrentSession();
    if (session3) trackMedia(session3);
    startTimer();
    showBar();
    emit();
  }
  function onSessionState(e) {
    var _a;
    const S = window.cast.framework.SessionState;
    if (e.sessionState === S.SESSION_STARTED || e.sessionState === S.SESSION_RESUMED) {
      showBar();
      if (e.sessionState === S.SESSION_RESUMED && ((_a = cs.player) == null ? void 0 : _a.isMediaLoaded) && !cs.current) adoptRemote();
    } else if (e.sessionState === S.SESSION_ENDED) {
      saveProgress();
      stopTimer();
      const ended = cs.current;
      cs.current = null;
      cs.media = null;
      cs.error = null;
      hideBar();
      document.dispatchEvent(new CustomEvent("zenvio:castended", { detail: ended ? { id: ended.req.id, position: cs.lastTime } : null }));
    }
    emit();
  }
  function stopCasting() {
    var _a;
    saveProgress();
    stopTimer();
    try {
      (_a = cs.context) == null ? void 0 : _a.endCurrentSession(true);
    } catch (e) {
    }
  }
  function openCastDialog() {
    var _a;
    try {
      (_a = cs.context) == null ? void 0 : _a.requestSession().catch(() => {
      });
    } catch (e) {
    }
  }
  function showError() {
    stopTimer();
    cs.error = "De Chromecast kon deze stream niet afspelen. Waarschijnlijk blokkeert de aanbieder afspelen op een Chromecast (CORS), of het formaat wordt niet ondersteund (MKV en losse .ts-streams werken vaak niet). Kijk in de browser verder of gebruik de Zenvio-app op je tv.";
    showBar();
    drawBar();
    emit();
  }
  function showBar() {
    if (!cs.bar) {
      cs.bar = h("div", { class: "cast-bar glass-panel", role: "region", "aria-label": "Casten" });
      document.body.append(cs.bar);
    }
    document.body.classList.add("casting");
    drawBar();
  }
  function hideBar() {
    var _a;
    (_a = cs.bar) == null ? void 0 : _a.remove();
    cs.bar = null;
    document.body.classList.remove("casting");
  }
  function drawBar() {
    const bar = cs.bar;
    if (!bar) return;
    const c = cs.current;
    const device = castDeviceName();
    const roundBtn = (ic, label, onclick, cls = "") => h("button", { class: "cast-btn " + cls, type: "button", title: label, "aria-label": label, onclick }, castIcon(ic));
    const head = h(
      "div",
      { class: "cast-info" },
      h("div", { class: "cast-device" }, castIcon("cast"), h("span", { text: "Speelt af op ".concat(device) })),
      h("div", { class: "cast-title", text: c ? c.req.title : "Verbonden, kies iets om af te spelen" })
    );
    if (cs.error) {
      bar.replaceChildren(
        h("div", { class: "cast-main" }, head, h("p", { class: "cast-error", role: "alert", text: cs.error })),
        h(
          "div",
          { class: "cast-controls" },
          h("button", { class: "btn glass small", type: "button", text: "Stoppen met casten", onclick: stopCasting }),
          roundBtn("close", "Melding sluiten", () => {
            cs.error = null;
            cs.current = null;
            drawBar();
            emit();
          })
        )
      );
      return;
    }
    const live = !!(c == null ? void 0 : c.req.isLive);
    const seek = h("input", { class: "cast-seek", type: "range", min: "0", max: "1000", step: "1", value: "0", "aria-label": "Positie", hidden: live || !c });
    const time = h("span", { class: "cast-time", hidden: live || !c });
    seek.addEventListener("input", () => {
      seek._drag = true;
      if (cs.lastDuration > 0) time.textContent = "".concat(formatTime(seek.value / 1e3 * cs.lastDuration), " / ").concat(formatTime(cs.lastDuration));
    });
    seek.addEventListener("change", () => {
      seek._drag = false;
      if (cs.lastDuration > 0) seekTo(seek.value / 1e3 * cs.lastDuration);
    });
    const playBtn = roundBtn("pause", "Pauzeren", () => {
      var _a;
      return (_a = cs.controller) == null ? void 0 : _a.playOrPause();
    }, "primary");
    bar.replaceChildren(
      h("div", { class: "cast-main" }, head, h("div", { class: "cast-progress" }, seek, time), live && c ? h("span", { class: "live-pill static" }, h("i"), "LIVE") : null),
      h(
        "div",
        { class: "cast-controls" },
        c && !live ? roundBtn("back10", "10 seconden terug", () => seekTo(cs.lastTime - 10)) : null,
        c ? playBtn : null,
        c && !live ? roundBtn("fwd10", "10 seconden vooruit", () => seekTo(cs.lastTime + 10)) : null,
        roundBtn("stop", "Stoppen met casten", stopCasting, "stop")
      )
    );
    bar._els = { seek, time, playBtn };
    drawBarState();
  }
  function drawBarState() {
    var _a, _b;
    const els = (_a = cs.bar) == null ? void 0 : _a._els;
    const p = cs.player;
    if (!els || !p) return;
    const paused = !!p.isPaused || ((_b = cs.current) == null ? void 0 : _b.ended);
    els.playBtn.replaceChildren(castIcon(paused ? "play" : "pause"));
    els.playBtn.title = paused ? "Afspelen" : "Pauzeren";
    els.playBtn.setAttribute("aria-label", els.playBtn.title);
    const d = cs.lastDuration;
    if (!els.seek._drag && d > 0) {
      els.seek.value = String(Math.round(Math.min(cs.lastTime, d) / d * 1e3));
      els.time.textContent = "".concat(formatTime(cs.lastTime), " / ").concat(formatTime(d));
    }
  }
  function seekTo(t) {
    const p = cs.player;
    if (!p || !cs.controller || !(cs.lastDuration > 0)) return;
    const target = Math.max(0, Math.min(t, cs.lastDuration - 1));
    p.currentTime = target;
    cs.controller.seek();
    cs.lastTime = target;
    drawBarState();
  }

  // web/public/js/player.js
  var current = null;
  var ASK_AFTER = 3;
  var lastInputAt = 0;
  if (typeof window !== "undefined") {
    const mark = () => {
      lastInputAt = Date.now();
    };
    window.addEventListener("keydown", mark, true);
    window.addEventListener("pointerdown", mark, true);
  }
  function resolveNext(opts, found) {
    if (!opts || typeof opts.getNext !== "function" || typeof opts.playNext !== "function") return;
    let r = null;
    try {
      r = opts.getNext();
    } catch (e) {
      console.warn("Volgende aflevering zoeken mislukt:", e);
      r = null;
    }
    const done = (n) => {
      if (n && n.url) found(n);
    };
    if (r && typeof r.then === "function") r.then(done, (e) => console.warn("Volgende aflevering zoeken mislukt:", e));
    else done(r);
  }
  function startNext(state2, nreq, kind, duration) {
    var _a, _b, _c;
    if (current !== state2 || !nreq) return;
    const since = state2.openedAt || 0;
    let platformInput = 0;
    try {
      platformInput = Number(((_b = (_a = state2.external) == null ? void 0 : _a.lastInputAt) == null ? void 0 : _b.call(_a)) || 0);
    } catch (e) {
      platformInput = 0;
    }
    const auto = kind !== "button" && !(lastInputAt > since) && !(platformInput > since);
    const chain = auto ? (state2.chain || 0) + 1 : 0;
    closePlayer({ internal: true });
    if (Number.isFinite(duration) && duration > 0) {
      try {
        (_c = state2.onProgress) == null ? void 0 : _c.call(state2, duration, duration);
      } catch (e) {
      }
    }
    state2.opts.playNext(nreq, { chain });
  }
  var LANG_NAME = new Map(LANGUAGES);
  var CC_ICON = '<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M10.5 10.2a2.5 2.5 0 1 0 0 3.6M17.5 10.2a2.5 2.5 0 1 0 0 3.6"/>';
  function moveFocusIn(scope, dir) {
    var _a;
    const all = [...scope.querySelectorAll("button:not([disabled]), input, a[href]")].filter((el) => {
      if (el.closest("[hidden]")) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
    const active = document.activeElement;
    if (!all.includes(active)) {
      (_a = all[0]) == null ? void 0 : _a.focus();
      return;
    }
    const a = active.getBoundingClientRect();
    const ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    let best = null, bestScore = Infinity;
    for (const el of all) {
      if (el === active) continue;
      const r = el.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      let primary, secondary;
      if (dir === "ArrowRight") {
        if (x <= a.right - 1) continue;
        primary = x - a.right;
        secondary = y - ay;
      } else if (dir === "ArrowLeft") {
        if (x >= a.left + 1) continue;
        primary = a.left - x;
        secondary = y - ay;
      } else if (dir === "ArrowDown") {
        if (y <= a.bottom - 1) continue;
        primary = y - a.bottom;
        secondary = x - ax;
      } else {
        if (y >= a.top + 1) continue;
        primary = a.top - y;
        secondary = x - ax;
      }
      const score = primary + Math.abs(secondary) * 2.5;
      if (score < bestScore) {
        bestScore = score;
        best = el;
      }
    }
    if (best) {
      best.focus({ preventScroll: true });
      best.scrollIntoView({ block: "nearest" });
    }
  }
  function setupSubtitles({ meta, host, getTime, video = null, getHls = null, tv = false, onOpenChange = null }) {
    const overlay = createSubtitleOverlay(host, getTime);
    const panel = h("div", { class: "subs-panel", role: "dialog", "aria-label": "Ondertitels", hidden: true });
    host.append(panel);
    const s = {
      open: false,
      casting: false,
      results: null,
      loading: false,
      error: "",
      busyId: null,
      active: { kind: "off", key: "off" },
      query: meta.title,
      cues: [],
      nativeTrack: null
    };
    const preferLang = () => rememberedLanguage(meta);
    const ownCues = () => s.active.kind === "os" || s.active.kind === "file";
    const canOpenFile = !tv && !platform() && !(typeof window !== "undefined" && window.ZenvioAndroid);
    const fileInput = canOpenFile ? h("input", { type: "file", accept: ".srt,.vtt,text/vtt,application/x-subrip", hidden: true, tabindex: "-1", "aria-hidden": "true" }) : null;
    if (fileInput) {
      host.append(fileInput);
      fileInput.addEventListener("change", () => {
        const f = fileInput.files && fileInput.files[0];
        fileInput.value = "";
        if (f) openFile(f);
      });
    }
    function embedded() {
      const out = [];
      const hls = getHls == null ? void 0 : getHls();
      if (hls && Array.isArray(hls.subtitleTracks) && hls.subtitleTracks.length) {
        hls.subtitleTracks.forEach((t, i) => out.push({
          key: "hls" + i,
          label: t.name || LANG_NAME.get(t.lang) || t.lang || "Spoor ".concat(i + 1),
          lang: t.lang,
          select: () => {
            hls.subtitleDisplay = true;
            hls.subtitleTrack = i;
          }
        }));
      } else if (video && video.textTracks) {
        [...video.textTracks].forEach((t, i) => {
          if (t === s.nativeTrack || t.kind !== "subtitles" && t.kind !== "captions") return;
          out.push({
            key: "tt" + i,
            label: t.label || LANG_NAME.get(t.language) || t.language || "Spoor ".concat(i + 1),
            lang: t.language,
            select: () => {
              for (const o of video.textTracks) if (o !== s.nativeTrack) o.mode = o === t ? "showing" : "disabled";
            }
          });
        });
      }
      return out;
    }
    function disableEmbedded() {
      const hls = getHls == null ? void 0 : getHls();
      if (hls) {
        try {
          hls.subtitleTrack = -1;
          hls.subtitleDisplay = false;
        } catch (e) {
        }
      }
      if (video && video.textTracks) {
        for (const o of video.textTracks) if (o !== s.nativeTrack && (o.kind === "subtitles" || o.kind === "captions")) o.mode = "disabled";
      }
    }
    const isVideoFullscreen = () => !!video && (document.fullscreenElement === video || document.webkitFullscreenElement === video || video.webkitDisplayingFullscreen);
    function fillNative() {
      if (!video || typeof video.addTextTrack !== "function" || typeof window.VTTCue !== "function") return;
      if (!s.nativeTrack) {
        s.nativeTrack = video.addTextTrack("subtitles", "OpenSubtitles", "");
        s.nativeTrack.mode = "hidden";
      }
      const t = s.nativeTrack;
      for (const c of [...t.cues || []]) {
        try {
          t.removeCue(c);
        } catch (e) {
        }
      }
      for (const c of ownCues() ? s.cues : []) {
        try {
          t.addCue(new window.VTTCue(c.start + overlay.offset, c.end + overlay.offset, c.text.replace(/\{\\[^}]*\}/g, "")));
        } catch (e) {
        }
      }
      syncNative();
    }
    function syncNative() {
      if (!s.nativeTrack) return;
      s.nativeTrack.mode = isVideoFullscreen() && ownCues() && !s.casting ? "showing" : "hidden";
    }
    const onFs = () => syncNative();
    if (video) {
      document.addEventListener("fullscreenchange", onFs);
      document.addEventListener("webkitfullscreenchange", onFs);
      video.addEventListener("webkitbeginfullscreen", onFs);
      video.addEventListener("webkitendfullscreen", onFs);
    }
    function searchMeta() {
      var _a, _b;
      const q = s.query.trim();
      if (!q || q === meta.title) return meta;
      const c = cleanTitle(q);
      const isEp = c.season != null || meta.mediaType === "episode";
      return { mediaType: isEp ? "episode" : "movie", title: c.title || q, year: c.year, season: (_a = c.season) != null ? _a : meta.season, episode: (_b = c.episode) != null ? _b : meta.episode, tmdbId: null };
    }
    async function search() {
      if (!hasKey()) {
        render();
        return;
      }
      s.loading = true;
      s.error = "";
      s.results = null;
      render();
      try {
        s.results = await searchSubtitles(searchMeta(), { preferLang: preferLang() });
      } catch (e) {
        s.error = e.message || "Zoeken mislukt.";
        s.results = null;
      }
      s.loading = false;
      if (!destroyed) render();
    }
    async function choose(r) {
      if (s.busyId) return;
      s.busyId = r.id;
      s.error = "";
      render();
      try {
        const text2 = await downloadSubtitle(r.fileId);
        if (destroyed) return;
        s.cues = parseSubtitles(text2);
        disableEmbedded();
        s.active = { kind: "os", key: "os-" + r.id };
        overlay.setCues(s.cues);
        fillNative();
        rememberLanguage(meta, r.language);
        s.busyId = null;
        close(true);
      } catch (e) {
        if (destroyed) return;
        s.busyId = null;
        s.error = e.message || "Downloaden mislukt.";
        render();
      }
    }
    async function openFile(file) {
      s.error = "";
      let cues = [];
      try {
        if (file.size > 8 * 1024 * 1024) throw new Error("size");
        cues = parseSubtitles(await file.text());
      } catch (e) {
        cues = [];
      }
      if (destroyed) return;
      if (!cues.length) {
        s.error = "Dit bestand kon niet gelezen worden. Kies een .srt- of .vtt-bestand.";
        render();
        return;
      }
      s.cues = cues;
      s.fileName = file.name;
      disableEmbedded();
      s.active = { kind: "file", key: "file" };
      overlay.setCues(cues);
      fillNative();
      close(true);
    }
    function setOff() {
      disableEmbedded();
      overlay.clear();
      s.active = { kind: "off", key: "off" };
      fillNative();
      render();
    }
    function setEmbedded(t) {
      overlay.clear();
      disableEmbedded();
      try {
        t.select();
      } catch (e) {
      }
      s.active = { kind: "emb", key: t.key };
      fillNative();
      render();
    }
    const item = (key, on, children, onclick, extra = {}) => h("button", __spreadValues({ class: "subs-item" + (on ? " on" : ""), type: "button", "aria-pressed": on ? "true" : "false", dataset: { k: key }, onclick }, extra), children);
    function render() {
      var _a, _b;
      if (!s.open) return;
      const focusKey = panel.contains(document.activeElement) ? document.activeElement.dataset.k : null;
      const kids = [];
      kids.push(h(
        "div",
        { class: "subs-head" },
        h("h3", { text: "Ondertitels" }),
        h("button", { class: "subs-x", type: "button", "aria-label": "Sluiten", title: "Sluiten", dataset: { k: "x" }, text: "×", onclick: () => close(true) })
      ));
      if (s.casting) kids.push(h("p", { class: "subs-note", text: "Ondertitels werken niet tijdens casten" }));
      const top = [item("off", s.active.kind === "off", [h("span", { class: "subs-main", text: "Uit" })], () => setOff(), { class: "subs-item plain" + (s.active.kind === "off" ? " on" : "") })];
      for (const t of embedded()) {
        top.push(item(t.key, s.active.key === t.key, [
          h("span", { class: "subs-lang", text: (t.lang || "··").slice(0, 3).toUpperCase() }),
          h("span", { class: "subs-main", text: t.label }),
          h("span", { class: "subs-meta", text: "In de stream" })
        ], () => setEmbedded(t)));
      }
      if (fileInput) {
        top.push(item("file", s.active.kind === "file", [
          h("span", { class: "subs-main", text: s.active.kind === "file" && s.fileName ? s.fileName : "Ondertitelbestand openen…" }),
          h("span", { class: "subs-meta", text: s.active.kind === "file" ? "Eigen bestand" : ".srt of .vtt" })
        ], () => fileInput.click()));
      }
      kids.push(h("div", { class: "subs-list" }, top));
      kids.push(h("div", { class: "subs-sub", text: "OpenSubtitles" }));
      const input = h("input", {
        class: "input subs-q",
        type: "search",
        value: s.query,
        placeholder: "Titel",
        "aria-label": "Titel om te zoeken",
        dataset: { k: "q" },
        spellcheck: "false",
        autocomplete: "off",
        oninput: (e) => {
          s.query = e.target.value;
        }
      });
      const form = h(
        "form",
        { class: "subs-search", onsubmit: (e) => {
          e.preventDefault();
          s.query = input.value;
          search();
        } },
        input,
        h("button", { class: "btn small", type: "submit", dataset: { k: "go" }, text: "Zoeken", disabled: s.loading || !hasKey() })
      );
      const res = [];
      if (!hasKey()) res.push(h("p", { class: "subs-note", text: NO_KEY_MESSAGE }));
      else if (s.loading) res.push(h("p", { class: "subs-status" }, h("span", { class: "ring small", "aria-hidden": "true" }), "Zoeken…"));
      else if (s.results && !s.results.length) res.push(h("p", { class: "subs-status", text: "Niets gevonden. Pas de titel aan en zoek opnieuw." }));
      if (s.error) res.push(h("p", { class: "subs-error", role: "alert", text: s.error }));
      if (loginNote && hasKey()) res.push(h("p", { class: "subs-status", text: loginNote }));
      if ((_a = s.results) == null ? void 0 : _a.length) {
        res.push(h("div", { class: "subs-list" }, s.results.map((r) => {
          const labels = [r.sdh ? h("span", { class: "subs-tag", text: "SDH" }) : null, r.ai ? h("span", { class: "subs-tag", text: "AI/machine" }) : null];
          return item("os-" + r.id, s.active.key === "os-" + r.id, [
            h("span", { class: "subs-lang", title: LANG_NAME.get(r.language) || r.language, text: (r.language || "??").toUpperCase() }),
            h("span", { class: "subs-main", text: r.release }),
            h("span", { class: "subs-meta" }, s.busyId === r.id ? "Laden…" : "".concat(r.downloads.toLocaleString("nl-NL"), " downloads"), ...labels)
          ], () => choose(r), { title: r.release });
        })));
      }
      if (tv) kids.push(...res, form);
      else kids.push(form, ...res);
      kids.push(h(
        "div",
        { class: "subs-row" },
        h("span", { class: "subs-label", text: "Grootte" }),
        h("div", { class: "segmented subs-seg" }, SIZES.map(([k, label]) => h("button", {
          type: "button",
          class: overlay.size === k ? "active" : "",
          dataset: { k: "size-" + k },
          "aria-pressed": overlay.size === k ? "true" : "false",
          text: label,
          onclick: () => {
            overlay.setSize(k);
            render();
          }
        })))
      ));
      kids.push(h(
        "div",
        { class: "subs-row" },
        h("span", { class: "subs-label", text: "Achtergrond" }),
        h("div", { class: "segmented subs-seg" }, BACKGROUNDS.map(([k, label]) => h("button", {
          type: "button",
          class: overlay.background === k ? "active" : "",
          dataset: { k: "bg-" + k },
          "aria-pressed": overlay.background === k ? "true" : "false",
          text: label,
          onclick: () => {
            overlay.setBackground(k);
            render();
          }
        })))
      ));
      const off = overlay.offset;
      kids.push(h(
        "div",
        { class: "subs-row" },
        h("span", { class: "subs-label", text: "Verschuiving" }),
        h(
          "div",
          { class: "subs-offset" },
          h("button", { class: "btn small", type: "button", dataset: { k: "off-" }, "aria-label": "Ondertitels 0,5 seconde eerder", text: "−", onclick: () => shift(-0.5) }),
          h("span", { class: "subs-offval", text: "".concat(off > 0 ? "+" : off < 0 ? "−" : "").concat(Math.abs(off).toLocaleString("nl-NL", { minimumFractionDigits: 1 }), " s") }),
          h("button", { class: "btn small", type: "button", dataset: { k: "off+" }, "aria-label": "Ondertitels 0,5 seconde later", text: "+", onclick: () => shift(0.5) })
        )
      ));
      kids.push(h("div", { class: "subs-credit" }, tv ? h("span", { text: "Ondertitels van OpenSubtitles.com" }) : h("a", { href: "https://www.opensubtitles.com", target: "_blank", rel: "noopener noreferrer", dataset: { k: "credit" }, text: "Ondertitels van OpenSubtitles.com" })));
      panel.replaceChildren(...kids);
      if (focusKey) (_b = panel.querySelector('[data-k="'.concat(CSS.escape(focusKey), '"]'))) == null ? void 0 : _b.focus({ preventScroll: true });
    }
    function shift(d) {
      overlay.setOffset(overlay.offset + d);
      fillNative();
      render();
    }
    function open() {
      if (s.open) return;
      s.open = true;
      panel.hidden = false;
      render();
      if (s.results == null && !s.loading && hasKey()) search();
      setTimeout(() => {
        if (!s.open) return;
        const first = panel.querySelector(".subs-item.on") || panel.querySelector(".subs-item");
        first == null ? void 0 : first.focus({ preventScroll: true });
      }, 0);
      onOpenChange == null ? void 0 : onOpenChange(true);
    }
    function close(returnFocus = false) {
      if (!s.open) return;
      s.open = false;
      panel.hidden = true;
      onOpenChange == null ? void 0 : onOpenChange(false, returnFocus);
    }
    panel.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close(true);
        return;
      }
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        if (e.target.tagName === "INPUT" && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
          e.stopPropagation();
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        moveFocusIn(panel, e.key);
        return;
      }
      if (e.key === " " || e.key === "Enter" || e.key.length === 1) e.stopPropagation();
    });
    let destroyed = false;
    return {
      isOpen: () => s.open,
      open,
      close,
      toggle: () => s.open ? close(true) : open(),
      /** Voor afstandsbedieningen: focus verplaatsen binnen het paneel. */
      move: (dir) => moveFocusIn(panel, dir),
      setCasting(on) {
        s.casting = !!on;
        overlay.setVisible(!on);
        syncNative();
        render();
      },
      destroy() {
        destroyed = true;
        overlay.destroy();
        panel.remove();
        fileInput == null ? void 0 : fileInput.remove();
        document.removeEventListener("fullscreenchange", onFs);
        document.removeEventListener("webkitfullscreenchange", onFs);
      }
    };
  }
  function isAirPlayBrowser() {
    return typeof window !== "undefined" && !!window.WebKitPlaybackTargetAvailabilityEvent;
  }
  function isHlsURL(url) {
    try {
      return /\.m3u8$/i.test(new URL(url).pathname);
    } catch (e) {
      return /\.m3u8(\?|$)/i.test(url);
    }
  }
  function extension(url) {
    try {
      const m = /\.([a-z0-9]{2,5})$/i.exec(new URL(url).pathname);
      return m ? m[1].toLowerCase() : "";
    } catch (e) {
      return "";
    }
  }
  function candidates(req) {
    const list = [req.url];
    if (req.isLive && !isHlsURL(req.url)) {
      try {
        const u = new URL(req.url);
        const parts = u.pathname.split("/").filter(Boolean);
        const last = parts[parts.length - 1] || "";
        const m = /^(\d+)(\.ts)?$/i.exec(last);
        if (m && parts.length >= 3) {
          const rest = parts[0] === "live" ? parts.slice(1, -1) : parts.slice(-3, -1);
          list.push("".concat(u.origin, "/live/").concat(rest.join("/"), "/").concat(m[1], ".m3u8"));
        }
      } catch (e) {
      }
    }
    return list;
  }
  function isPlayerOpen() {
    const ext = current == null ? void 0 : current.external;
    if (ext && typeof ext.isOpen === "function") {
      let open = true;
      try {
        open = !!ext.isOpen();
      } catch (e) {
      }
      if (!open) {
        try {
          closePlayer({ replaced: true });
        } catch (e) {
          current = null;
        }
      }
    }
    return !!current;
  }
  function openPlayer(req, onProgress, opts = {}) {
    var _a, _b, _c, _d, _e;
    closePlayer({ replaced: true });
    opts = opts || {};
    const chain = Math.max(0, Number(opts.chain) || 0);
    const autoNext = opts.autoNext !== false;
    const ask = chain >= ASK_AFTER;
    const wantsNext = !!req.introKey && !req.isLive && typeof opts.getNext === "function" && typeof opts.playNext === "function";
    const meta = subtitleMeta(req);
    const wantsSubs = meta.mediaType === "movie" || meta.mediaType === "episode";
    const backend = (_a = platform()) == null ? void 0 : _a.player;
    if (backend && typeof backend.open === "function") {
      const ext = { external: backend, opts, chain, onProgress, openedAt: Date.now() };
      current = ext;
      const preq = __spreadProps(__spreadValues(__spreadValues({}, req), meta), { displayTitle: req.title });
      const onIntro = (data) => {
        const key = data && typeof data.introKey === "string" && data.introKey ? data.introKey : req.introKey;
        if (key) library.setIntro(key, data);
      };
      let nextReq = null;
      let nextInfo = null;
      let sync2 = true;
      preq.next = null;
      preq.autoNext = autoNext;
      preq.askStillWatching = ask;
      if (wantsNext) {
        resolveNext(opts, (n) => {
          var _a2, _b2;
          if (current !== ext) return;
          nextReq = n;
          nextInfo = { title: n.nextLabel || n.title };
          if (sync2) {
            preq.next = nextInfo;
            return;
          }
          try {
            (_a2 = ext.next) == null ? void 0 : _a2.setNext(nextInfo);
          } catch (e) {
          }
          try {
            (_b2 = backend.setNext) == null ? void 0 : _b2.call(backend, nextInfo);
          } catch (e) {
          }
        });
      }
      sync2 = false;
      const onNext = (data) => {
        if (current !== ext || !nextReq) return;
        if (data && data.action && data.action !== "next") return;
        startNext(ext, nextReq, data && data.auto === true ? "auto" : "button", 0);
      };
      const onClosed = (reason) => {
        if (current !== ext) return;
        closePlayer(reason === "ended" ? { ended: true } : {});
      };
      try {
        backend.open(preq, onProgress, onClosed, onIntro, onNext, opts);
        const host = typeof backend.container === "function" ? backend.container() : null;
        if (wantsSubs && host && current === ext && typeof backend.currentTime === "function") {
          ext.subs = setupSubtitles({
            meta,
            host,
            getTime: () => backend.currentTime(),
            tv: true,
            onOpenChange: (on) => {
              var _a2;
              try {
                (_a2 = backend.subtitlesOpen) == null ? void 0 : _a2.call(backend, on);
              } catch (e) {
              }
            }
          });
          (_b = backend.setSubtitles) == null ? void 0 : _b.call(backend, ext.subs);
        }
        if (req.introKey && !req.isLive && host && current === ext && typeof backend.currentTime === "function" && typeof backend.seekTo === "function") {
          ext.intro = setupIntro({
            data: req.intro,
            startAt: req.startAt,
            host,
            tv: true,
            getTime: () => backend.currentTime(),
            seek: (t) => backend.seekTo(t),
            save: (e) => library.setIntro(req.introKey, e),
            canFocus: () => {
              var _a2;
              return !((_a2 = ext.subs) == null ? void 0 : _a2.isOpen()) && (typeof backend.overlayFocusAllowed !== "function" || backend.overlayFocusAllowed());
            },
            releaseFocus: () => {
              var _a2;
              try {
                (_a2 = document.activeElement) == null ? void 0 : _a2.blur();
              } catch (e) {
              }
            }
          });
        }
        if (wantsNext && host && current === ext && typeof backend.currentTime === "function" && typeof backend.duration === "function") {
          ext.next = setupNext({
            host,
            tv: true,
            credits: (_c = req.intro) == null ? void 0 : _c.credits,
            autoNext,
            ask,
            getTime: () => backend.currentTime(),
            getDuration: () => backend.duration(),
            isPaused: () => {
              var _a2;
              try {
                return !!((_a2 = backend.paused) == null ? void 0 : _a2.call(backend));
              } catch (e) {
                return false;
              }
            },
            canFocus: () => {
              var _a2;
              return !((_a2 = ext.subs) == null ? void 0 : _a2.isOpen()) && (typeof backend.overlayFocusAllowed !== "function" || backend.overlayFocusAllowed());
            },
            releaseFocus: () => {
              var _a2;
              try {
                (_a2 = document.activeElement) == null ? void 0 : _a2.blur();
              } catch (e) {
              }
            },
            onCredits: (c) => library.setIntro(req.introKey, { credits: c }),
            onNext: (kind) => {
              let d = 0;
              try {
                d = Number(backend.duration()) || 0;
              } catch (e) {
                d = 0;
              }
              startNext(ext, nextReq, kind, d);
            }
          });
          if (nextInfo) ext.next.setNext(nextInfo);
          (_d = backend.setEnded) == null ? void 0 : _d.call(backend, () => {
            if (current !== ext || !ext.next) return false;
            const r = ext.next.ended();
            return r === "next" || r === "hold";
          });
        }
      } catch (e) {
        console.error("Speler kon niet starten:", e);
        if (current === ext) closePlayer();
      }
      return;
    }
    const video = h("video", { controls: true, autoplay: true, playsinline: true, preload: "auto", "x-webkit-airplay": "allow" });
    const svg = (d) => {
      const s = h("span", { class: "ico", "aria-hidden": "true" });
      s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'.concat(d, "</svg>");
      return s;
    };
    const backBtn = h("button", { class: "player-round", title: "Terug (Esc)", "aria-label": "Terug", onclick: () => closePlayer() }, svg('<path d="M19 12H5m6-6-6 6 6 6"/>'));
    const closeBtn = h("button", { class: "player-round", title: "Sluiten (Esc)", "aria-label": "Speler sluiten", onclick: () => closePlayer() }, svg('<path d="M6 6l12 12M18 6 6 18"/>'));
    const castIco = '<path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><path d="M2 12a9 9 0 0 1 8 8M2 16a5 5 0 0 1 4 4"/><path d="M2 20h.01"/>';
    const castBtn = h("button", { class: "player-round", title: "Casten naar Chromecast", "aria-label": "Casten naar Chromecast", hidden: true, onclick: () => startCast() }, svg(castIco));
    const airBtn = h(
      "button",
      {
        class: "player-round",
        title: "AirPlay",
        "aria-label": "AirPlay",
        hidden: true,
        onclick: () => {
          try {
            video.webkitShowPlaybackTargetPicker();
          } catch (e) {
          }
        }
      },
      svg('<path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1"/><path d="m12 15 5 6H7z"/>')
    );
    const title = h(
      "div",
      { class: "ptitle-wrap" },
      h("div", { class: "peyebrow" }, req.isLive ? h("span", { class: "live-pill" }, h("i"), "LIVE") : null, req.subtitle ? h("span", { text: req.subtitle }) : null),
      h("div", { class: "ptitle", text: req.title })
    );
    const loading = h("div", { class: "player-loading" }, h("span", { class: "ring" }));
    const msg = h("div", { class: "player-msg", hidden: true });
    const castNote = h("div", { class: "player-cast-note", hidden: true });
    const ccBtn = wantsSubs ? h("button", { class: "player-round", title: "Ondertitels (C)", "aria-label": "Ondertitels", "aria-haspopup": "dialog", onclick: () => {
      var _a2;
      return (_a2 = state2.subs) == null ? void 0 : _a2.toggle();
    } }, svg(CC_ICON)) : null;
    const root = h(
      "div",
      { class: "player", role: "dialog", "aria-label": "Speler" },
      h("div", { class: "player-bar" }, backBtn, title, h("div", { class: "player-actions" }, ccBtn, airBtn, castBtn, closeBtn)),
      video,
      loading,
      msg,
      castNote
    );
    document.body.append(root);
    const state2 = {
      req,
      root,
      video,
      hls: null,
      timer: null,
      idleTimer: null,
      onProgress,
      sources: candidates(req),
      index: 0,
      started: false,
      slowTimer: null,
      casting: false,
      opts,
      chain,
      openedAt: Date.now()
    };
    current = state2;
    if (wantsSubs) {
      state2.subs = setupSubtitles({
        meta,
        host: root,
        video,
        getHls: () => state2.hls,
        getTime: () => video.currentTime,
        onOpenChange: (on, returnFocus) => {
          ccBtn.classList.toggle("on", on);
          ccBtn.setAttribute("aria-expanded", on ? "true" : "false");
          root.classList.toggle("subs-open", on);
          if (on) root.classList.remove("idle");
          else {
            wake();
            if (returnFocus) ccBtn.focus({ preventScroll: true });
          }
        }
      });
      root.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && state2.subs.isOpen()) {
          e.preventDefault();
          e.stopPropagation();
          state2.subs.close(true);
          return;
        }
        if ((e.key === "c" || e.key === "C") && !e.ctrlKey && !e.metaKey && !e.altKey && e.target.tagName !== "INPUT") {
          e.preventDefault();
          state2.subs.toggle();
        }
      });
    }
    if (req.introKey && !req.isLive) {
      state2.intro = setupIntro({
        data: req.intro,
        startAt: req.startAt,
        host: root,
        tv: !!window.ZenvioAndroid,
        canFocus: () => {
          var _a2;
          return !((_a2 = state2.subs) == null ? void 0 : _a2.isOpen()) && msg.hidden;
        },
        getTime: () => video.currentTime,
        seek: (t) => {
          try {
            video.currentTime = t;
          } catch (e) {
          }
        },
        save: (e) => library.setIntro(req.introKey, e),
        releaseFocus: () => video.focus({ preventScroll: true })
      });
    }
    if (wantsNext) {
      let nextReq = null;
      state2.next = setupNext({
        host: root,
        tv: !!window.ZenvioAndroid,
        credits: (_e = req.intro) == null ? void 0 : _e.credits,
        autoNext,
        ask,
        getTime: () => video.currentTime,
        getDuration: () => video.duration,
        isPaused: () => video.paused,
        canFocus: () => {
          var _a2;
          return !((_a2 = state2.subs) == null ? void 0 : _a2.isOpen()) && msg.hidden;
        },
        releaseFocus: () => video.focus({ preventScroll: true }),
        onCredits: (c) => library.setIntro(req.introKey, { credits: c }),
        onNext: (kind) => startNext(state2, nextReq, kind, video.duration)
      });
      resolveNext(opts, (n) => {
        if (current !== state2) return;
        nextReq = n;
        state2.next.setNext({ title: n.nextLabel || n.title });
      });
      video.addEventListener("ended", () => {
        if (current !== state2 || state2.casting || !state2.next) return;
        if (state2.next.ended() === "stop") closePlayer({ ended: true });
      });
    }
    ensureCast();
    const setCasting = (on) => {
      var _a2, _b2, _c2;
      state2.casting = on;
      (_a2 = state2.subs) == null ? void 0 : _a2.setCasting(on);
      (_b2 = state2.intro) == null ? void 0 : _b2.setCasting(on);
      (_c2 = state2.next) == null ? void 0 : _c2.setCasting(on);
      root.classList.toggle("is-casting", on);
      castNote.hidden = !on;
      if (on) {
        castNote.replaceChildren(svg(castIco), h("div", { class: "t", text: "Speelt af op ".concat(castDeviceName()) }), h("div", { class: "faint", text: "Bedien het afspelen met de balk onderaan." }));
        loading.hidden = true;
        msg.hidden = true;
        clearTimeout(state2.slowTimer);
        try {
          video.pause();
        } catch (e) {
        }
        video.controls = false;
      } else {
        video.controls = true;
      }
    };
    const updateCast = () => {
      var _a2;
      if (current !== state2) return;
      castBtn.hidden = !castAvailable();
      castBtn.classList.toggle("on", castConnected());
      if (state2.casting && !state2.castPending && castingId() !== req.id) {
        const pos = (_a2 = castLastPosition(req.id)) != null ? _a2 : state2.castPos;
        setCasting(false);
        if (!req.isLive && pos > 0) {
          try {
            video.currentTime = pos;
          } catch (e) {
          }
        }
      }
    };
    state2.offCast = onCastChange(updateCast);
    const onCastEnded = (e) => {
      var _a2;
      if (state2.casting && ((_a2 = e.detail) == null ? void 0 : _a2.id) === req.id) state2.castPos = e.detail.position;
    };
    document.addEventListener("zenvio:castended", onCastEnded);
    state2.offCastEnded = () => document.removeEventListener("zenvio:castended", onCastEnded);
    updateCast();
    async function startCast() {
      if (state2.casting && castConnected()) {
        openCastDialog();
        return;
      }
      const pos = Number.isFinite(video.currentTime) && video.currentTime > 5 ? video.currentTime : req.startAt || null;
      const castReq = __spreadProps(__spreadValues({}, req), { startAt: req.isLive ? null : pos });
      const wasPlaying = !video.paused;
      try {
        video.pause();
      } catch (e) {
      }
      if (!req.isLive && state2.started) report();
      state2.castPending = true;
      setCasting(true);
      let ok = false;
      try {
        ok = await castMedia(castReq, (r, p, d) => onProgress == null ? void 0 : onProgress(p, d));
      } finally {
        state2.castPending = false;
      }
      if (current !== state2) return;
      if (ok) {
        setCasting(true);
        return;
      }
      const failedToLoad = castConnected();
      setCasting(false);
      if (!failedToLoad && wasPlaying) video.play().catch(() => {
      });
    }
    if (isAirPlayBrowser()) {
      video.addEventListener("webkitplaybacktargetavailabilitychanged", (e) => {
        airBtn.hidden = e.availability !== "available";
      });
      video.addEventListener("webkitcurrentplaybacktargetiswirelesschanged", () => {
        if (!video.webkitCurrentPlaybackTargetIsWireless || state2.hls) return;
        const original = state2.sources[state2.index];
        if (!original || video.currentSrc === original || video.src === original) return;
        const t = video.currentTime;
        const resume = () => {
          try {
            if (t > 0) video.currentTime = t;
          } catch (e) {
          }
        };
        video.addEventListener("loadedmetadata", resume, { once: true });
        video.src = original;
        video.play().catch(() => {
        });
      });
    }
    const report = () => {
      if (req.isLive || !state2.started || state2.casting) return;
      const d = video.duration, p = video.currentTime;
      if (Number.isFinite(d) && d > 0 && Number.isFinite(p)) onProgress == null ? void 0 : onProgress(p, d);
    };
    state2.report = report;
    state2.timer = setInterval(report, 1e4);
    const showMessage = (heading, text2, extra) => {
      loading.hidden = true;
      msg.replaceChildren(h("h3", { text: heading }), h("p", { text: text2 }), h(
        "div",
        { class: "row" },
        extra,
        h("button", { class: "btn", text: "Stream-URL kopiëren", onclick: async (e) => {
          try {
            await navigator.clipboard.writeText(req.url);
            e.target.textContent = "Gekopieerd";
          } catch (e2) {
            e.target.textContent = "Kopiëren mislukt";
          }
        } }),
        h("button", { class: "btn primary", text: "Sluiten", onclick: () => closePlayer() })
      ));
      msg.hidden = false;
    };
    const unsupported = () => {
      const ext = extension(state2.sources[state2.index] || req.url);
      const fmt = ext ? ".".concat(ext) : "dit";
      showMessage(
        "Dit formaat kan je browser niet afspelen",
        "De browser ondersteunt het ".concat(fmt, "-formaat of de codec van deze stream niet. Vooral MKV, AVI en losse .ts-streams (MPEG-TS) werken vaak niet in een browser. ") + "Probeer het in de Zenvio-app op Apple TV of in een speler zoals VLC."
      );
    };
    const fail = (reason) => {
      if (current !== state2) return;
      if (state2.index + 1 < state2.sources.length) {
        state2.index++;
        load();
        return;
      }
      if (reason === "network") {
        showMessage(
          "Afspelen mislukt",
          "De stream kon niet geladen worden. De server reageert niet of weigert de verbinding (soms mag maar één apparaat tegelijk kijken).",
          h("button", { class: "btn", text: "Opnieuw proberen", onclick: () => {
            msg.hidden = true;
            state2.index = 0;
            load();
          } })
        );
      } else {
        unsupported();
      }
    };
    function teardownSource() {
      if (state2.hls) {
        try {
          state2.hls.destroy();
        } catch (e) {
        }
        state2.hls = null;
      }
      video.removeAttribute("src");
      try {
        video.load();
      } catch (e) {
      }
    }
    function load() {
      teardownSource();
      loading.hidden = false;
      msg.hidden = true;
      const url = state2.sources[state2.index];
      const src = proxied(url);
      clearTimeout(state2.slowTimer);
      state2.slowTimer = setTimeout(() => {
        if (current === state2 && !state2.started && msg.hidden && !state2.casting) {
          showMessage("Het laden duurt lang…", "De stream reageert traag. Je kunt nog even wachten of de speler sluiten.");
        }
      }, 25e3);
      const nativeHls = isAirPlayBrowser() && !!video.canPlayType("application/vnd.apple.mpegurl");
      if (isHlsURL(url) && !nativeHls && window.Hls && window.Hls.isSupported()) {
        const hls = new window.Hls({ enableWorker: true, lowLatencyMode: false, backBufferLength: 60 });
        state2.hls = hls;
        hls.on(window.Hls.Events.ERROR, (_e2, data) => {
          if (!data.fatal) return;
          if (data.type === window.Hls.ErrorTypes.MEDIA_ERROR && !state2.recovered) {
            state2.recovered = true;
            hls.recoverMediaError();
            return;
          }
          fail(data.type === window.Hls.ErrorTypes.NETWORK_ERROR ? "network" : "format");
        });
        hls.loadSource(src);
        hls.attachMedia(video);
      } else if (isHlsURL(url) && !video.canPlayType("application/vnd.apple.mpegurl")) {
        showMessage("HLS niet beschikbaar", "hls.js kon niet geladen worden en deze browser speelt HLS niet zelf af. Herlaad de pagina of probeer een andere browser.");
        return;
      } else {
        video.src = src;
      }
      video.play().catch(() => {
      });
    }
    video.addEventListener("loadedmetadata", () => {
      if (!state2.started && req.startAt && req.startAt > 5 && Number.isFinite(video.duration)) {
        try {
          video.currentTime = req.startAt;
        } catch (e) {
        }
      }
      state2.started = true;
    });
    video.addEventListener("playing", () => {
      var _a2;
      loading.hidden = true;
      if ((_a2 = msg.querySelector("h3")) == null ? void 0 : _a2.textContent.startsWith("Het laden")) msg.hidden = true;
    });
    video.addEventListener("waiting", () => {
      if (!state2.casting) loading.hidden = false;
    });
    video.addEventListener("play", () => {
      if (state2.casting) {
        try {
          video.pause();
        } catch (e) {
        }
      }
    });
    video.addEventListener("canplay", () => {
      loading.hidden = true;
    });
    video.addEventListener("error", () => {
      if (state2.hls) return;
      const err = video.error;
      if (!err) return;
      if (err.code === 2) {
        fail("network");
        return;
      }
      const probe = new AbortController();
      setTimeout(() => probe.abort(), 15e3);
      fetch(proxied(state2.sources[state2.index]), { headers: { Range: "bytes=0-1" }, signal: probe.signal }).then((r) => {
        probe.abort();
        fail(r.ok ? "format" : "network");
      }).catch(() => fail("network"));
    });
    const wake = () => {
      root.classList.remove("idle");
      clearTimeout(state2.idleTimer);
      state2.idleTimer = setTimeout(() => {
        var _a2;
        if (!((_a2 = state2.subs) == null ? void 0 : _a2.isOpen())) root.classList.add("idle");
      }, 3e3);
    };
    root.addEventListener("mousemove", wake);
    root.addEventListener("keydown", wake);
    wake();
    load();
    video.focus();
  }
  function closePlayer(opts) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
    const state2 = current;
    if (!state2) return;
    const o = opts && typeof opts === "object" && !(typeof Event !== "undefined" && opts instanceof Event) ? opts : {};
    if (!o.internal && !o.ended && !o.replaced) {
      try {
        (_a = state2.next) == null ? void 0 : _a.userStop();
      } catch (e) {
      }
    }
    current = null;
    try {
      (_b = state2.subs) == null ? void 0 : _b.destroy();
    } catch (e) {
    }
    try {
      (_c = state2.intro) == null ? void 0 : _c.destroy();
    } catch (e) {
    }
    try {
      (_d = state2.next) == null ? void 0 : _d.destroy();
    } catch (e) {
    }
    if (state2.external) {
      try {
        (_f = (_e = state2.external).setSubtitles) == null ? void 0 : _f.call(_e, null);
      } catch (e) {
      }
      try {
        (_h = (_g = state2.external).setEnded) == null ? void 0 : _h.call(_g, null);
      } catch (e) {
      }
      try {
        state2.external.close();
      } catch (e) {
      }
      if (!o.internal) document.dispatchEvent(new CustomEvent("zenvio:playerclosed"));
      return;
    }
    try {
      state2.report();
    } catch (e) {
    }
    try {
      (_i = state2.offCast) == null ? void 0 : _i.call(state2);
      (_j = state2.offCastEnded) == null ? void 0 : _j.call(state2);
    } catch (e) {
    }
    clearInterval(state2.timer);
    clearTimeout(state2.idleTimer);
    clearTimeout(state2.slowTimer);
    if (state2.hls) {
      try {
        state2.hls.destroy();
      } catch (e) {
      }
    }
    try {
      state2.video.pause();
      state2.video.removeAttribute("src");
      state2.video.load();
    } catch (e) {
    }
    if (!o.internal && document.fullscreenElement) document.exitFullscreen().catch(() => {
    });
    state2.root.remove();
    if (!o.internal) document.dispatchEvent(new CustomEvent("zenvio:playerclosed"));
  }

  // web/public/js/freesources.js
  var FREE_SOURCES = ["trending", "tvmaze", "wikidata"];
  var SOURCE_NAME = { wikidata: "Wikidata", tvmaze: "TVmaze", trending: "Wikipedia" };
  var CACHE_KEY = { wikidata: "discover.wikidata.v1", tvmaze: "discover.tvmaze.v3", trending: "discover.trending.v1" };
  var USER_AGENT = "Zenvio/1.1 (mediaspeler)";
  var SPARQL = "https://query.wikidata.org/sparql";
  async function getJSON(url, { headers: headers2 = {}, timeout = 15e3, fallback = true } = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const res = await fetch(url, { headers: __spreadValues({ Accept: "application/json" }, headers2), signal: controller.signal, credentials: "omit" });
      if (res.ok) return await res.json();
      if (!fallback) throw new Error("HTTP ".concat(res.status));
    } catch (e) {
      if (!fallback) throw e;
    } finally {
      clearTimeout(timer);
    }
    return fetchJSON(url, { timeout: timeout + 5e3 });
  }
  function stripHTML(html) {
    const s = String(html || "");
    if (!s) return "";
    try {
      const doc = new DOMParser().parseFromString(s, "text/html");
      return (doc.body.textContent || "").replace(/\s+/g, " ").trim();
    } catch (e) {
      return s.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    }
  }
  function monthsAgo(months, from = /* @__PURE__ */ new Date()) {
    const d = new Date(from.getFullYear(), from.getMonth() - months, from.getDate());
    const p = (n) => String(n).padStart(2, "0");
    return "".concat(d.getFullYear(), "-").concat(p(d.getMonth() + 1), "-").concat(p(d.getDate()), "T00:00:00Z");
  }
  function wikidataListQuery(now = /* @__PURE__ */ new Date()) {
    const van = monthsAgo(9, now);
    const start = monthsAgo(6, now);
    return 'SELECT ?film (SAMPLE(?l) AS ?label) (MIN(?date) AS ?first) (SAMPLE(?sl) AS ?links) WHERE {\n  ?film wdt:P31 wd:Q11424; wdt:P577 ?date; wikibase:sitelinks ?sl.\n  FILTER(?sl > 5)\n  FILTER(?date >= "'.concat(van, '"^^xsd:dateTime)\n  FILTER NOT EXISTS { ?film wdt:P577 ?old. FILTER(?old < "').concat(start, '"^^xsd:dateTime) }\n  ?film rdfs:label ?l. FILTER(LANG(?l) = "en")\n} GROUP BY ?film\nHAVING (MIN(?date) >= "').concat(start, '"^^xsd:dateTime && MIN(?date) <= NOW())\nORDER BY DESC(?links) LIMIT 60');
  }
  function wikidataDetailQuery(ids) {
    return 'SELECT ?film (SAMPLE(?nl) AS ?nlLabel) (SAMPLE(?d) AS ?desc) (GROUP_CONCAT(DISTINCT ?g; separator=", ") AS ?genres) WHERE {\n  VALUES ?film { '.concat(ids.map((q) => "wd:" + q).join(" "), ' }\n  OPTIONAL { ?film rdfs:label ?nl. FILTER(LANG(?nl) = "nl") }\n  OPTIONAL { ?film schema:description ?d. FILTER(LANG(?d) = "nl") }\n  OPTIONAL { ?film wdt:P136 ?gi. ?gi rdfs:label ?g. FILTER(LANG(?g) = "nl") }\n} GROUP BY ?film');
  }
  function sparql(query, timeout) {
    return getJSON(
      "".concat(SPARQL, "?format=json&query=").concat(encodeURIComponent(query)),
      { headers: { "Api-User-Agent": USER_AGENT, Accept: "application/sparql-results+json" }, timeout, fallback: false }
    );
  }
  var val = (b, k) => b && b[k] && typeof b[k].value === "string" ? b[k].value.trim() : "";
  var qid = (uri) => {
    const m = /(Q\d+)$/.exec(uri || "");
    return m ? m[1] : null;
  };
  var isQTitle = (t) => /^Q\d+/.test(t);
  async function fetchWikidata() {
    var _a, _b;
    const root = await sparql(wikidataListQuery(), 6e4);
    const rows = Array.isArray((_a = root == null ? void 0 : root.results) == null ? void 0 : _a.bindings) ? root.results.bindings : [];
    const films = [];
    const seen = /* @__PURE__ */ new Set();
    for (const b of rows) {
      const id = qid(val(b, "film"));
      if (!id || seen.has(id)) continue;
      seen.add(id);
      films.push({ id, en: val(b, "label"), first: val(b, "first") });
    }
    if (!films.length) throw new Error("Lege lijst");
    const extra = /* @__PURE__ */ new Map();
    try {
      const r2 = await sparql(wikidataDetailQuery(films.map((f) => f.id)), 3e4);
      for (const b of Array.isArray((_b = r2 == null ? void 0 : r2.results) == null ? void 0 : _b.bindings) ? r2.results.bindings : []) {
        const id = qid(val(b, "film"));
        if (id) extra.set(id, { nl: val(b, "nlLabel"), desc: val(b, "desc"), genres: val(b, "genres") });
      }
    } catch (e) {
    }
    const items = [];
    for (const f of films) {
      const x = extra.get(f.id) || {};
      const nl = x.nl && !isQTitle(x.nl) ? x.nl : "";
      const title = (nl || f.en).replace(/\s*\((?:\d{4}|film|\d{4}[- ]film)\)\s*$/i, "").trim();
      if (!title || isQTitle(title)) continue;
      const genres = x.genres ? x.genres.split(",").map((g) => g.trim()).filter(Boolean) : [];
      items.push({
        id: "wikidata-" + f.id,
        wikidata: f.id,
        source: "wikidata",
        kind: "movie",
        rank: items.length + 1,
        title,
        originalTitle: f.en || title,
        year: /^\d{4}/.test(f.first) ? f.first.slice(0, 4) : null,
        overview: x.desc || null,
        poster: null,
        backdrop: null,
        rating: 0,
        genre: genres.length ? genres.slice(0, 2).join(", ") : null
      });
    }
    if (!items.length) throw new Error("Lege lijst");
    return items;
  }
  var SKIP_TYPES = /* @__PURE__ */ new Set(["News", "Talk Show", "Sports", "Game Show"]);
  async function fetchTVMaze(day = today()) {
    var _a, _b;
    const days = [];
    const base = /* @__PURE__ */ new Date(day + "T12:00:00");
    for (let i = 1; i < 7; i++) {
      const t = new Date(base);
      t.setDate(t.getDate() - i);
      days.push(t.toISOString().slice(0, 10));
    }
    const [web, nl] = await Promise.all([
      getJSON("https://api.tvmaze.com/schedule/web?date=".concat(day)),
      getJSON("https://api.tvmaze.com/schedule?country=NL&date=".concat(day))
    ]);
    const week = [];
    for (let i = 0; i < days.length; i += 3) {
      const part = await Promise.all(days.slice(i, i + 3).map((x) => getJSON("https://api.tvmaze.com/schedule/web?date=".concat(x)).catch(() => [])));
      for (const list2 of part) if (Array.isArray(list2)) week.push(...list2);
    }
    const byId = /* @__PURE__ */ new Map();
    const add = (ep, show) => {
      if (!show || show.id == null || !show.name) return;
      if (SKIP_TYPES.has(show.type)) return;
      if (byId.has(show.id)) return;
      byId.set(show.id, { ep, show });
    };
    for (const ep of Array.isArray(web) ? web : []) add(ep, (_a = ep == null ? void 0 : ep._embedded) == null ? void 0 : _a.show);
    for (const ep of Array.isArray(nl) ? nl : []) add(ep, ep == null ? void 0 : ep.show);
    for (const ep of week) add(ep, (_b = ep == null ? void 0 : ep._embedded) == null ? void 0 : _b.show);
    const list = [...byId.values()].sort((a, b) => (Number(b.show.weight) || 0) - (Number(a.show.weight) || 0)).slice(0, 100);
    const items = list.map(({ ep, show }, i) => {
      var _a2;
      const premiered = typeof show.premiered === "string" ? show.premiered : "";
      const rating = Number((_a2 = show.rating) == null ? void 0 : _a2.average) || 0;
      const subtitle = ep && Number.isFinite(ep.season) && Number.isFinite(ep.number) ? "S".concat(ep.season, " A").concat(ep.number) : null;
      return {
        id: "tvmaze-" + show.id,
        source: "tvmaze",
        kind: "tv",
        rank: i + 1,
        title: String(show.name).trim(),
        originalTitle: String(show.name).trim(),
        year: /^\d{4}/.test(premiered) ? premiered.slice(0, 4) : null,
        overview: stripHTML(show.summary) || null,
        // Geen posters: die vallen niet onder de licentie van TVmaze.
        poster: null,
        backdrop: null,
        rating,
        genre: Array.isArray(show.genres) && show.genres.length ? show.genres.slice(0, 3).join(", ") : null,
        subtitle,
        url: typeof show.url === "string" ? show.url : null
      };
    });
    if (!items.length) throw new Error("Lege lijst");
    return items;
  }
  var WM_TOP = "https://wikimedia.org/api/rest_v1/metrics/pageviews/top/en.wikipedia.org/all-access/";
  var WP_API = "https://en.wikipedia.org/w/api.php";
  var IS_FILM = /\bfilm\b/i;
  var IS_SERIES = /\b(?:television|tv|web|streaming|anime|animated)\s+(?:series|miniseries|show|drama|sitcom)\b|\bminiseries\b|\bsitcom\b|\breality (?:show|series|competition)\b|\bdrama series\b/i;
  var NOT_WORK = /\b(?:director|actor|actress|producer|screenwriter|composer|critic|studio|company|franchise|festival|award|character|series of films|film series|filmography|soundtrack|novel|album|song|video game|wrestl|episode)\b/i;
  function wmDay(days, from = /* @__PURE__ */ new Date()) {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() - days);
    const p = (n) => String(n).padStart(2, "0");
    return "".concat(d.getFullYear(), "/").concat(p(d.getMonth() + 1), "/").concat(p(d.getDate()));
  }
  function cleanArticleTitle(t) {
    return String(t || "").replace(/_/g, " ").replace(/\s*\((?:[^()]*\b(?:film|series|miniseries|TV|television)\b[^()]*)\)\s*$/i, "").trim();
  }
  async function fetchTrending(now = /* @__PURE__ */ new Date()) {
    var _a, _b, _c, _d, _e;
    const headers2 = { "Api-User-Agent": USER_AGENT };
    const days = await Promise.all([1, 2, 3].map((n) => getJSON(WM_TOP + wmDay(n, now), { headers: headers2, fallback: false }).catch(() => null)));
    const views = /* @__PURE__ */ new Map();
    for (const d of days) {
      for (const a of ((_b = (_a = d == null ? void 0 : d.items) == null ? void 0 : _a[0]) == null ? void 0 : _b.articles) || []) {
        const t = String(a.article || "");
        if (!t || t === "Main_Page" || /^[A-Za-z ]+:/.test(t) || /^(?:List_of|Deaths_in|\d{4}_in)/.test(t)) continue;
        views.set(t, (views.get(t) || 0) + (Number(a.views) || 0));
      }
    }
    if (!views.size) throw new Error("Geen cijfers");
    const titles = [...views.keys()].sort((a, b) => views.get(b) - views.get(a)).slice(0, 600);
    const info = /* @__PURE__ */ new Map();
    const batches = [];
    for (let i = 0; i < titles.length; i += 50) batches.push(titles.slice(i, i + 50));
    for (let i = 0; i < batches.length; i += 3) {
      const part = await Promise.all(batches.slice(i, i + 3).map((b) => {
        const q = "".concat(WP_API, "?action=query&format=json&formatversion=2&origin=*&prop=pageprops&ppprop=wikibase-shortdesc&titles=").concat(encodeURIComponent(b.map((t) => t.replace(/_/g, " ")).join("|")));
        return getJSON(q, { headers: headers2, fallback: false }).catch(() => null);
      }));
      for (const r of part) {
        for (const n of ((_c = r == null ? void 0 : r.query) == null ? void 0 : _c.normalized) || []) info.set("n:" + n.to, n.from);
        for (const pg of ((_d = r == null ? void 0 : r.query) == null ? void 0 : _d.pages) || []) if (pg == null ? void 0 : pg.title) info.set(pg.title, ((_e = pg.pageprops) == null ? void 0 : _e["wikibase-shortdesc"]) || "");
      }
    }
    const items = [];
    for (const t of titles) {
      const title = t.replace(/_/g, " ");
      const desc = info.get(title) || "";
      if (!desc || NOT_WORK.test(desc)) continue;
      const kind = IS_SERIES.test(desc) || /\b(?:TV|television) series\b/i.test(title) ? "tv" : IS_FILM.test(desc) ? "movie" : null;
      if (!kind) continue;
      const name = cleanArticleTitle(t);
      if (!name) continue;
      const ym = /\b((?:19|20)\d{2})\b/.exec(desc) || /\(((?:19|20)\d{2})\b/.exec(title);
      items.push({
        id: "trending-" + t,
        source: "trending",
        kind,
        rank: items.length + 1,
        title: name,
        originalTitle: name,
        year: ym ? ym[1] : null,
        overview: null,
        poster: null,
        backdrop: null,
        rating: 0,
        genre: null,
        views: views.get(t)
      });
      if (items.length >= 80) break;
    }
    if (!items.length) throw new Error("Lege lijst");
    return items;
  }
  var FETCHERS = { wikidata: () => fetchWikidata(), tvmaze: (day) => fetchTVMaze(day), trending: () => fetchTrending() };
  var mem = {};
  var listeners2 = /* @__PURE__ */ new Set();
  function emit2(k) {
    for (const fn of listeners2) {
      try {
        fn(k);
      } catch (e) {
      }
    }
  }
  async function loadSource(k, day) {
    const stored = await cache.get(CACHE_KEY[k]);
    if (stored && stored.day === day && Array.isArray(stored.items) && stored.items.length) return { items: stored.items };
    try {
      const items = await FETCHERS[k](day);
      cache.set(CACHE_KEY[k], { day, items });
      return { items };
    } catch (e) {
      if (k === "wikidata" && stored && Array.isArray(stored.items) && stored.items.length) return { items: stored.items, old: true };
      return { error: true };
    }
  }
  var retryable = (r) => !!(r && (r.error || r.old));
  function ensure(k, retryFailed) {
    const day = today();
    const cur = mem[k];
    if (cur && cur.day === day && !(retryFailed && cur.result && retryable(cur.result))) return cur.promise;
    const entry = { day, result: cur && cur.day === day ? cur.result : null, promise: null };
    entry.promise = loadSource(k, day).then((r) => {
      var _a;
      if (r.error && ((_a = entry.result) == null ? void 0 : _a.items)) r = entry.result;
      entry.result = r;
      if (mem[k] === entry) emit2(k);
      return r;
    });
    mem[k] = entry;
    return entry.promise;
  }
  var freeSources = {
    /** Alle bronnen; resolve met { wikidata: result, tvmaze: result } zodra alles klaar is. */
    async load({ retryFailed = false } = {}) {
      const list = await Promise.all(FREE_SOURCES.map((k) => ensure(k, retryFailed)));
      return Object.fromEntries(FREE_SOURCES.map((k, i) => [k, list[i]]));
    },
    /** Eén bron (zie result hierboven). */
    get(k, { retryFailed = false } = {}) {
      return ensure(k, retryFailed);
    },
    /** Synchroon: de resultaten van vandaag die al klaar zijn (bronnen die nog laden ontbreken). */
    peek() {
      var _a;
      const day = today();
      const out = {};
      for (const k of FREE_SOURCES) if (((_a = mem[k]) == null ? void 0 : _a.day) === day && mem[k].result) out[k] = mem[k].result;
      return out;
    },
    /** Synchroon: klaar-resultaat van één bron van vandaag, anders null. */
    peekSource(k) {
      var _a;
      return ((_a = mem[k]) == null ? void 0 : _a.day) === today() ? mem[k].result : null;
    },
    /** True als een bron nog niet voor vandaag geladen is. */
    stale() {
      return FREE_SOURCES.some((k) => !mem[k] || mem[k].day !== today());
    },
    hasFailures() {
      const day = today();
      return FREE_SOURCES.some((k) => {
        var _a;
        return ((_a = mem[k]) == null ? void 0 : _a.day) === day && retryable(mem[k].result);
      });
    },
    /** fn(bron) wordt aangeroepen zodra een bron klaar is. Geeft een functie om af te melden. */
    onUpdate(fn) {
      listeners2.add(fn);
      return () => listeners2.delete(fn);
    },
    /** Voor testen: geheugen en opgeslagen kopieën wissen. */
    async reset() {
      mem = {};
      for (const k of FREE_SOURCES) await cache.remove(CACHE_KEY[k]);
    }
  };

  // web/public/js/category-panel.js
  var TYPE_LABEL = { live: "Live tv", movie: "Films", series: "Series" };
  var ITEM_WORD = { live: ["zender", "zenders"], movie: ["film", "films"], series: ["serie", "series"] };
  var ui = null;
  function setupCategoryPanel(deps) {
    ui = deps;
  }
  var plural = (n, one, many) => "".concat(n.toLocaleString("nl-NL"), " ").concat(n === 1 ? one : many);
  function categorySummary(type) {
    const r = library.categories(type);
    const prefs = library.categoryPrefs(type);
    const hidden = r.all.length - r.groups.length;
    const merged = r.all.filter((g) => prefs.merges.some((m) => m.name === g.name)).length;
    return [
      plural(r.all.length, "categorie", "categorieën"),
      SORT_LABEL[prefs.sort],
      hidden ? "".concat(hidden, " verborgen") : null,
      merged ? "".concat(merged, " gecombineerd") : null
    ].filter(Boolean).join(" · ");
  }
  function manageButton(type, { compact = false } = {}) {
    const r = library.categories(type);
    const hidden = r.all.length - r.groups.length;
    return h(
      "button",
      {
        class: "cat-manage-btn" + (compact ? " compact" : ""),
        type: "button",
        title: "Categorieën beheren",
        "aria-label": "Categorieën beheren" + (hidden ? " (".concat(hidden, " verborgen)") : ""),
        onclick: () => openCategoryPanel(type)
      },
      ui.icon("sliders"),
      h("span", { class: "lbl", text: compact ? "Beheren" : "Categorieën beheren" }),
      hidden ? h("span", { class: "cat-manage-hidden", text: "".concat(hidden, " verborgen") }) : null
    );
  }
  function openCategoryPanel(type) {
    if (!ui || !library.activeId || !state.profile) return;
    let prefs = library.categoryPrefs(type);
    let result = library.categories(type);
    const selected = /* @__PURE__ */ new Set();
    const iconCache = {};
    const ic = (n) => (iconCache[n] || (iconCache[n] = ui.icon(n))).cloneNode(true);
    const [one, many] = ITEM_WORD[type];
    const save = (next, { focus } = {}) => {
      library.setCategoryPrefs(type, next);
      prefs = library.categoryPrefs(type);
      result = library.categories(type);
      for (const n of [...selected]) if (!result.itemsByGroup.has(n)) selected.delete(n);
      draw();
      if (focus) {
        const row2 = rowsByName.get(focus.name);
        const el = (row2 == null ? void 0 : row2.querySelector('[data-act="'.concat(focus.act, '"]:not([disabled])'))) || (row2 == null ? void 0 : row2.querySelector('[data-act="up"], [data-act="down"]'));
        el == null ? void 0 : el.focus({ preventScroll: true });
        row2 == null ? void 0 : row2.scrollIntoView({ block: "nearest" });
      }
    };
    const mergeNames = () => new Set(prefs.merges.map((m) => m.name));
    const sortSeg = h(
      "div",
      { class: "segmented cat-sort", role: "radiogroup", "aria-label": "Sorteren" },
      SORTS.map((s) => h("button", {
        type: "button",
        role: "radio",
        dataset: { sort: s },
        text: SORT_LABEL[s],
        onclick: () => {
          if (prefs.sort !== s) save(__spreadProps(__spreadValues({}, prefs), { sort: s }));
        }
      }))
    );
    const search = h("input", { class: "input cat-search", type: "search", placeholder: "Categorie zoeken…", "aria-label": "Categorie zoeken", autocomplete: "off", spellcheck: "false" });
    const stats = h("div", { class: "cat-stats", "aria-live": "polite" });
    const list = h("div", { class: "cat-list", role: "list" });
    const empty = h("p", { class: "faint cat-empty", hidden: true, text: "Geen categorieën gevonden." });
    const selCount = h("span", { class: "cat-sel-count" });
    const combineBtn = h("button", { type: "button", class: "btn primary small", onclick: () => combine() }, ic("merge"), "Combineren");
    const clearSel = h("button", { type: "button", class: "btn glass small", text: "Selectie wissen", onclick: () => {
      selected.clear();
      draw();
    } });
    const selBar = h("div", { class: "cat-selbar", hidden: true }, selCount, h("div", { class: "cat-selbar-actions" }, clearSel, combineBtn));
    const head = h(
      "div",
      { class: "cat-head" },
      h(
        "div",
        { class: "cat-title" },
        h("h2", { text: "Categorieën beheren" }),
        h("p", { class: "faint", text: "".concat(TYPE_LABEL[type], " · profiel ").concat(state.profile.name) })
      ),
      h("button", { type: "button", class: "icon-btn", "aria-label": "Sluiten", title: "Sluiten", onclick: () => modal.close() }, ic("close"))
    );
    const tools = h(
      "div",
      { class: "cat-tools" },
      h("div", { class: "cat-field" }, h("span", { class: "cat-label", text: "Sorteren" }), sortSeg),
      h(
        "div",
        { class: "cat-toolrow" },
        h("div", { class: "cat-search-wrap" }, ic("search"), search),
        h("button", { type: "button", class: "btn glass small", onclick: () => smartMerge() }, ic("sparkle"), "Slim combineren"),
        h("button", { type: "button", class: "btn glass small danger", onclick: () => reset() }, ic("refresh"), "Herstellen")
      ),
      stats
    );
    const modal = ui.openModal([head, tools, h("div", { class: "cat-scroll" }, list, empty), selBar], { panel: true, focus: sortSeg.querySelector("button") });
    let rowsByName = /* @__PURE__ */ new Map();
    function buildRow(g, i, total, merged) {
      const row2 = h("div", { class: "cat-row" + (g.hidden ? " is-hidden" : "") + (merged ? " is-merged" : "") + (selected.has(g.name) ? " is-selected" : ""), role: "listitem" });
      row2._name = g.name;
      row2._key = g.name.toLocaleLowerCase("nl") + (merged ? "\n" + g.members.join("\n").toLocaleLowerCase("nl") : "");
      const grip = h("span", { class: "cat-grip", title: "Sleep om te verplaatsen", "aria-hidden": "true" }, ic("grip"));
      const check = h("input", { type: "checkbox", class: "cat-check", "aria-label": "Selecteer ".concat(g.name), dataset: { act: "select" } });
      check.checked = selected.has(g.name);
      const main = h(
        "div",
        { class: "cat-main" },
        h(
          "div",
          { class: "cat-name" },
          h("span", { class: "n", text: g.name, title: g.name }),
          g.hidden ? h("span", { class: "cat-badge off", text: "verborgen" }) : null
        ),
        merged ? h(
          "div",
          { class: "cat-members", title: g.members.join("\n") },
          h("span", { class: "cat-badge", text: "gecombineerd" }),
          h("span", { class: "m", text: g.members.join(" · ") })
        ) : null
      );
      const count = h("span", { class: "cat-count", title: plural(g.count, one, many), text: g.count.toLocaleString("nl-NL") });
      const actions = h(
        "div",
        { class: "cat-actions" },
        merged ? h("button", { type: "button", class: "btn glass small cat-split", dataset: { act: "split" }, title: "Splitsen in de oorspronkelijke categorieën" }, ic("split"), "Splitsen") : null,
        h("button", { type: "button", class: "cat-icon", dataset: { act: "up" }, "aria-label": "".concat(g.name, " omhoog"), title: "Omhoog", disabled: i === 0 }, ic("arrowUp")),
        h("button", { type: "button", class: "cat-icon", dataset: { act: "down" }, "aria-label": "".concat(g.name, " omlaag"), title: "Omlaag", disabled: i === total - 1 }, ic("arrowDown")),
        h("button", {
          type: "button",
          class: "cat-icon eye" + (g.hidden ? " off" : ""),
          dataset: { act: "hide" },
          "aria-pressed": g.hidden ? "true" : "false",
          "aria-label": g.hidden ? "".concat(g.name, " tonen") : "".concat(g.name, " verbergen"),
          title: g.hidden ? "Tonen" : "Verbergen"
        }, ic(g.hidden ? "eyeOff" : "eye"))
      );
      row2.append(grip, check, main, count, actions);
      return row2;
    }
    function draw() {
      sortSeg.querySelectorAll("button").forEach((b) => {
        const on = b.dataset.sort === prefs.sort;
        b.classList.toggle("active", on);
        b.setAttribute("aria-checked", on ? "true" : "false");
      });
      const mn = mergeNames();
      const frag = document.createDocumentFragment();
      rowsByName = /* @__PURE__ */ new Map();
      result.all.forEach((g, i) => {
        const row2 = buildRow(g, i, result.all.length, mn.has(g.name));
        rowsByName.set(g.name, row2);
        frag.append(row2);
      });
      list.replaceChildren(frag);
      applyFilter();
      const hidden = result.all.length - result.groups.length;
      stats.replaceChildren(...[
        h("span", { text: plural(result.all.length, "categorie", "categorieën") }),
        hidden ? h("span", { class: "cat-stat-hidden", text: "".concat(hidden, " verborgen") }) : null,
        mn.size ? h("span", { text: "".concat(result.all.filter((g) => mn.has(g.name)).length, " gecombineerd") }) : null
      ].filter(Boolean));
      updateSelBar();
    }
    function updateSelBar() {
      selBar.hidden = !selected.size;
      selCount.textContent = "".concat(selected.size, " geselecteerd");
      combineBtn.disabled = selected.size < 2;
      combineBtn.title = selected.size < 2 ? "Selecteer minstens twee categorieën" : "";
    }
    function applyFilter() {
      const q = search.value.trim().toLocaleLowerCase("nl");
      let shown = 0;
      for (const row2 of list.children) {
        const on = !q || row2._key.includes(q);
        row2.hidden = !on;
        if (on) shown++;
      }
      empty.hidden = shown > 0;
      list.classList.toggle("filtered", !!q);
    }
    search.addEventListener("input", debounce(applyFilter, 80));
    const currentOrder = () => result.all.map((g) => g.name);
    const visibleNames = () => [...list.children].filter((r) => !r.hidden).map((r) => r._name);
    function moveTo(name, target, after) {
      if (name === target) return;
      const order = currentOrder().filter((n) => n !== name);
      let i = order.indexOf(target);
      if (i < 0) return;
      if (after) i++;
      order.splice(i, 0, name);
      save(__spreadProps(__spreadValues({}, prefs), { sort: "custom", order }));
    }
    function move(name, dir) {
      const vis = visibleNames();
      const i = vis.indexOf(name);
      const neighbor = vis[i + dir];
      if (i < 0 || neighbor == null) return;
      const order = currentOrder().filter((n) => n !== name);
      let j = order.indexOf(neighbor);
      if (dir > 0) j++;
      order.splice(j, 0, name);
      save(__spreadProps(__spreadValues({}, prefs), { sort: "custom", order }), { focus: { name, act: dir < 0 ? "up" : "down" } });
    }
    function toggleHidden(name) {
      const hidden = prefs.hidden.includes(name) ? prefs.hidden.filter((n) => n !== name) : [...prefs.hidden, name];
      save(__spreadProps(__spreadValues({}, prefs), { hidden }), { focus: { name, act: "hide" } });
    }
    function replaceIn(arr, names, replacement) {
      const set = new Set(names);
      const out = [];
      let done = false;
      for (const n of arr) {
        if (!set.has(n)) {
          if (!replacement.includes(n)) out.push(n);
          continue;
        }
        if (!done) {
          out.push(...replacement);
          done = true;
        }
      }
      return out;
    }
    function withMerges(base, newMerges) {
      let next = __spreadProps(__spreadValues({}, base), { merges: base.merges.slice(), order: base.order.slice(), hidden: base.hidden.slice() });
      for (const nm of newMerges) {
        const members = new Set(nm.groups);
        next.merges = next.merges.map((m) => __spreadProps(__spreadValues({}, m), { groups: m.groups.filter((g) => !members.has(g)) })).filter((m) => m.groups.length);
        next.merges.push({ name: nm.name, groups: nm.groups });
        const replaced = [...nm.replaces];
        if (next.order.length) next.order = replaceIn(next.order, replaced, [nm.name]);
        next.hidden = next.hidden.filter((n) => !replaced.includes(n));
      }
      return next;
    }
    function combine() {
      const picked = result.all.filter((g) => selected.has(g.name));
      if (picked.length < 2) return;
      const oldMerges = prefs.merges.filter((m) => selected.has(m.name));
      const groups = [];
      for (const g of picked) for (const m of g.members) if (!groups.includes(m)) groups.push(m);
      for (const m of oldMerges) for (const g of m.groups) if (!groups.includes(g)) groups.push(g);
      const suggested = picked.map((g) => g.name).reduce((a, b) => b.length < a.length ? b : a);
      askName(suggested, picked.map((g) => g.name), (name) => {
        const base = __spreadProps(__spreadValues({}, prefs), { merges: prefs.merges.filter((m) => !selected.has(m.name)) });
        const next = withMerges(base, [{ name, groups, replaces: picked.map((g) => g.name) }]);
        selected.clear();
        save(next, { focus: { name, act: "split" } });
        ui.toast("".concat(picked.length, ' categorieën gecombineerd tot "').concat(name, '".'));
      });
    }
    function askName(initial, picked, onDone) {
      const input = h("input", { class: "input", type: "text", value: initial, maxlength: "120", autocomplete: "off", spellcheck: "false", "aria-label": "Naam van de gecombineerde categorie" });
      const err = h("div", { class: "error-box", role: "alert", hidden: true });
      const m = ui.openModal(h(
        "form",
        { class: "form", onsubmit: (e) => {
          e.preventDefault();
          const name = input.value.trim();
          if (!name) {
            err.textContent = "Geef de categorie een naam.";
            err.hidden = false;
            input.focus();
            return;
          }
          if (result.itemsByGroup.has(name) && !picked.includes(name)) {
            err.textContent = 'Er is al een categorie "'.concat(name, '". Kies een andere naam.');
            err.hidden = false;
            input.focus();
            return;
          }
          m.close();
          onDone(name);
        } },
        h("h2", { text: "Categorieën combineren" }),
        h("p", { class: "muted", style: "margin:0", text: "".concat(picked.length, " categorieën worden één categorie:") }),
        h("div", { class: "cat-chips" }, picked.map((n) => h("span", { class: "cat-chip", text: n }))),
        h("label", {}, "Naam", input),
        err,
        h(
          "div",
          { class: "actions" },
          h("button", { class: "btn primary", type: "submit" }, ui.icon("merge"), "Combineren"),
          h("button", { class: "btn glass", type: "button", text: "Annuleren", onclick: () => m.close() })
        )
      ), { focus: input });
      setTimeout(() => input.select(), 0);
    }
    function split(name) {
      var _a;
      const parts = ((_a = result.all.find((g) => g.name === name)) == null ? void 0 : _a.members) || [];
      const next = __spreadProps(__spreadValues({}, prefs), { merges: prefs.merges.filter((m) => m.name !== name) });
      if (prefs.order.includes(name)) next.order = replaceIn(prefs.order, [name], parts);
      if (prefs.hidden.includes(name)) next.hidden = [...prefs.hidden.filter((n) => n !== name), ...parts.filter((p) => !prefs.hidden.includes(p))];
      selected.delete(name);
      save(next, { focus: { name: parts[0], act: "select" } });
      ui.toast('"'.concat(name, '" gesplitst in ').concat(plural(parts.length, "categorie", "categorieën"), "."));
    }
    function smartMerge() {
      const mn = mergeNames();
      const candidates2 = [...result.groupOf].filter(([orig, res]) => orig === res && !mn.has(res)).map(([orig]) => orig);
      const suggestions = suggestMerges(candidates2);
      if (!suggestions.length) {
        ui.toast("Geen voorstellen: er zijn geen categorieën die alleen in kwaliteit verschillen.");
        return;
      }
      const chosen = new Set(suggestions.map((_, i) => i));
      const apply = h("button", { class: "btn primary", type: "button", onclick: () => {
        const picked = suggestions.filter((_, i) => chosen.has(i));
        if (!picked.length) return;
        m.close();
        const next = withMerges(prefs, picked.map((s) => ({ name: s.name, groups: s.groups, replaces: s.groups })));
        save(next);
        ui.toast("".concat(plural(picked.length, "combinatie", "combinaties"), " toegepast."));
      } });
      const updateApply = () => {
        apply.replaceChildren(ui.icon("merge"), "Toepassen (".concat(chosen.size, ")"));
        apply.disabled = !chosen.size;
      };
      const rows = suggestions.map((s, i) => {
        const cb = h("input", { type: "checkbox", class: "cat-check", "aria-label": "Combineer tot ".concat(s.name) });
        cb.checked = true;
        cb.addEventListener("change", () => {
          if (cb.checked) chosen.add(i);
          else chosen.delete(i);
          updateApply();
        });
        const count = s.groups.reduce((n, g) => {
          var _a;
          return n + (((_a = result.itemsByGroup.get(g)) == null ? void 0 : _a.length) || 0);
        }, 0);
        return h(
          "label",
          { class: "cat-suggest" },
          cb,
          h(
            "div",
            { class: "cat-main" },
            h("div", { class: "cat-name" }, h("span", { class: "n", text: s.name }), h("span", { class: "cat-count", text: count.toLocaleString("nl-NL") })),
            h("div", { class: "cat-chips" }, s.groups.map((g) => h("span", { class: "cat-chip", text: g })))
          )
        );
      });
      const all = h("button", { type: "button", class: "link-btn", text: "Alles aan/uit", onclick: () => {
        const on = chosen.size !== suggestions.length;
        rows.forEach((r, i) => {
          r.querySelector("input").checked = on;
          if (on) chosen.add(i);
          else chosen.delete(i);
        });
        updateApply();
      } });
      const m = ui.openModal([
        h("h2", {}, "Slim combineren"),
        h("p", { class: "muted", text: "Deze categorieën verschillen alleen in kwaliteit (zoals 4K, HD of ⁴ᴷ). Kies welke je wilt samenvoegen." }),
        h("div", { class: "cat-suggest-head" }, h("span", { class: "faint", text: plural(suggestions.length, "voorstel", "voorstellen") }), all),
        h("div", { class: "cat-suggest-list" }, rows),
        h("div", { class: "actions" }, apply, h("button", { class: "btn glass", type: "button", text: "Annuleren", onclick: () => m.close() }))
      ], { wide: true, focus: apply });
      updateApply();
    }
    async function reset() {
      if (!await ui.confirmDialog("Categorieën herstellen?", "Sortering, eigen volgorde, verborgen en gecombineerde categorieën van ".concat(TYPE_LABEL[type], " gaan terug naar de playlist."), "Herstellen")) return;
      selected.clear();
      search.value = "";
      save(defaultPrefs());
      ui.toast("Categorieën hersteld.");
    }
    list.addEventListener("click", (e) => {
      const el = e.target.closest("[data-act]");
      const row2 = e.target.closest(".cat-row");
      if (!el || !row2) return;
      const name = row2._name;
      const act = el.dataset.act;
      if (act === "select") {
        if (el.checked) selected.add(name);
        else selected.delete(name);
        row2.classList.toggle("is-selected", el.checked);
        updateSelBar();
        return;
      }
      if (act === "up") move(name, -1);
      else if (act === "down") move(name, 1);
      else if (act === "hide") toggleHidden(name);
      else if (act === "split") split(name);
    });
    let dragName = null;
    const clearDrop = () => list.querySelectorAll(".drop-before, .drop-after").forEach((r) => r.classList.remove("drop-before", "drop-after"));
    list.addEventListener("mousedown", (e) => {
      const grip = e.target.closest(".cat-grip");
      if (grip) grip.closest(".cat-row").draggable = true;
    });
    list.addEventListener("mouseup", () => list.querySelectorAll('.cat-row[draggable="true"]').forEach((r) => {
      r.draggable = false;
    }));
    list.addEventListener("dragstart", (e) => {
      var _a, _b;
      const row2 = (_b = (_a = e.target).closest) == null ? void 0 : _b.call(_a, ".cat-row");
      if (!row2 || !row2.draggable) {
        e.preventDefault();
        return;
      }
      dragName = row2._name;
      row2.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
      try {
        e.dataTransfer.setData("text/plain", dragName);
      } catch (e2) {
      }
    });
    list.addEventListener("dragover", (e) => {
      if (dragName == null) return;
      const row2 = e.target.closest(".cat-row");
      if (!row2) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      const r = row2.getBoundingClientRect();
      const after = e.clientY > r.top + r.height / 2;
      if (row2.classList.contains(after ? "drop-after" : "drop-before")) return;
      clearDrop();
      if (row2._name !== dragName) row2.classList.add(after ? "drop-after" : "drop-before");
    });
    list.addEventListener("drop", (e) => {
      if (dragName == null) return;
      e.preventDefault();
      const row2 = e.target.closest(".cat-row");
      const name = dragName;
      const after = row2 == null ? void 0 : row2.classList.contains("drop-after");
      const target = row2 == null ? void 0 : row2._name;
      clearDrop();
      dragName = null;
      if (target != null && target !== name) moveTo(name, target, after);
    });
    list.addEventListener("dragend", () => {
      clearDrop();
      list.querySelectorAll(".dragging").forEach((r) => r.classList.remove("dragging"));
      list.querySelectorAll('.cat-row[draggable="true"]').forEach((r) => {
        r.draggable = false;
      });
      dragName = null;
    });
    draw();
    return modal;
  }

  // web/public/js/app.js
  var TABS = [
    ["home", "Home"],
    ["live", "Live tv"],
    ["movie", "Films"],
    ["series", "Series"],
    ["discover", "Ontdek"],
    ["mylist", "Mijn lijst"]
  ];
  var DISCLAIMER = "Zenvio levert geen zenders, films of series. Gebruik alleen playlists waarvoor je toestemming hebt.";
  var FREE_TITLES = { trending: "Trending in je playlist", wikidata: "Nieuwe films in je playlist", tvmaze: "Nu populaire series in je playlist" };
  var MIN_FREE = 3;
  var app = document.getElementById("app");
  var ui2 = {
    tab: "home",
    liveGroup: null,
    gridGroup: { movie: null, series: null },
    searchQuery: "",
    detail: null,
    savedScroll: 0
  };
  var screen = null;
  var gateName = null;
  var manageReturn = "picker";
  var cleanups = [];
  var gateCleanups = [];
  var mainEl = null;
  var viewEl = null;
  var detailEl = null;
  var headerEl = null;
  var menuEl = null;
  var collageEl = null;
  var liveRows = /* @__PURE__ */ new Map();
  var modalStack = [];
  var tabHistory = [];
  var pinCancel = null;
  var titleInfo = /* @__PURE__ */ new Map();
  var isTV = () => !!window.ZENVIO_PLATFORM;
  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    shuffle: '<path d="M3 7h3.5c2 0 3.2 1 4.3 2.7l2.4 4.6C14.3 16 15.5 17 17.5 17H21M3 17h3.5c1.5 0 2.5-.6 3.4-1.6M14.1 8.6C15 7.6 16 7 17.5 7H21m-3-3 3 3-3 3m0 4 3 3-3 3"/>',
    play: '<path d="M7 4.6v14.8c0 .8.9 1.3 1.6.9l12-7.4c.6-.4.6-1.3 0-1.7l-12-7.4C7.9 3.3 7 3.8 7 4.6z" fill="currentColor" stroke="none"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    heart: '<path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.6-9.2 9-9.2 9z"/>',
    heartFill: '<path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.6-9.2 9-9.2 9z" fill="currentColor"/>',
    chevL: '<path d="m15 5-7 7 7 7"/>',
    chevR: '<path d="m9 5 7 7-7 7"/>',
    chevD: '<path d="m6 9 6 6 6-6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    back: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    settings: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6 6 0 0 1 3.5 5.8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>',
    sync: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    tv: '<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="m8.5 2.5 3.5 3.5 3.5-3.5"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    series: '<rect x="2.5" y="7" width="19" height="13" rx="2"/><path d="M6 3.5h12"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    backspace: '<path d="M21 6H9l-6 6 6 6h12z"/><path d="m12 9.5 5 5M17 9.5l-5 5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
    cloud: '<path d="M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5A4 4 0 0 1 17.5 18z"/>',
    sliders: '<path d="M6 4v5M6 13v7M12 4v2M12 10v10M18 4v9M18 17v3"/><circle cx="6" cy="11" r="2"/><circle cx="12" cy="8" r="2"/><circle cx="18" cy="15" r="2"/>',
    grip: '<circle cx="9" cy="6" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.2" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.2" fill="currentColor" stroke="none"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M10.6 5.6A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.6 3.4M6.6 6.6C4 8.3 2.5 12 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.5 4.6-1.3M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18"/>',
    arrowUp: '<path d="M12 19V5m-6 6 6-6 6 6"/>',
    arrowDown: '<path d="M12 5v14m6-6-6 6-6-6"/>',
    merge: '<path d="M6 4v4a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4M12 14v6"/>',
    split: '<path d="M12 4v6M12 10a6 6 0 0 0-6 6v4M12 10a6 6 0 0 1 6 6v4"/>',
    cast: '<path d="M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><path d="M2 12a9 9 0 0 1 8 8M2 16a5 5 0 0 1 4 4"/><path d="M2 20h.01"/>',
    cc: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M10.5 10.2a2.5 2.5 0 1 0 0 3.6M17.5 10.2a2.5 2.5 0 1 0 0 3.6"/>'
  };
  function icon(name, cls = "") {
    const s = h("span", { class: "ico " + cls, "aria-hidden": "true" });
    s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'.concat(ICONS[name] || "", "</svg>");
    return s;
  }
  function wordmark() {
    const el = h("span", { class: "wordmark", "aria-label": "Zenvio" });
    el.innerHTML = '<svg class="wm-mark" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="tvz-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF3D6E"/><stop offset="1" stop-color="#FF8A3D"/></linearGradient></defs><path d="M6 4.2c0-1.2 1.3-1.9 2.3-1.3l12.4 7.6c1 .6 1 2 0 2.6L8.3 20.7C7.3 21.3 6 20.6 6 19.4z" fill="url(#tvz-g)"/></svg><span class="wm-text" aria-hidden="true">zenvio</span>';
    return el;
  }
  function avatar(p, size = "md") {
    return h("div", { class: "avatar ".concat(size), style: "--c:".concat(p.color), "aria-hidden": "true" }, h("span", { text: p.avatar }));
  }
  function hashHue(s) {
    let x = 0;
    for (let i = 0; i < s.length; i++) x = x * 31 + s.charCodeAt(i) | 0;
    return COLORS[Math.abs(x) % COLORS.length];
  }
  function initials(name) {
    const words = String(name || "").replace(/^[^A-Za-z0-9À-ž]+/, "").split(/\s+/).filter(Boolean);
    return (words.slice(0, 2).map((w) => w[0]).join("") || "·").toUpperCase();
  }
  function placeholder(name, type) {
    return h(
      "div",
      { class: "ph", style: "--c:".concat(hashHue(String(name || type || ""))) },
      icon(type === "live" ? "tv" : type === "series" ? "series" : "film", "ph-ico"),
      h("span", { class: "ph-text", text: initials(name) })
    );
  }
  function image(src, name, type, cls) {
    if (!src) return placeholder(name, type);
    const img = h("img", { "data-zv-src": src, alt: "", loading: "lazy", decoding: "async", referrerpolicy: "no-referrer", class: cls });
    img.addEventListener("error", () => img.replaceWith(placeholder(name, type)), { once: true });
    return img;
  }
  function bgImage(src, onFail) {
    const img = h("img", { src, alt: "", decoding: "async", referrerpolicy: "no-referrer" });
    img.addEventListener("error", () => {
      img.remove();
      onFail == null ? void 0 : onFail();
    }, { once: true });
    img.addEventListener("load", () => img.classList.add("loaded"), { once: true });
    return img;
  }
  function progressBar(value) {
    return h("div", { class: "progress" }, h("i", { style: "width:".concat(Math.round(Math.min(Math.max(value || 0, 0), 1) * 100), "%") }));
  }
  function typeLabel(type) {
    return type === "live" ? "Live" : type === "series" ? "Serie" : "Film";
  }
  function favButton(item, withLabel = false) {
    const btn = h("button", { class: withLabel ? "btn glass" : "fav-btn", dataset: { favId: item.id } });
    btn._favUpdate = () => {
      const on = library.isFavorite(item);
      if (withLabel) btn.replaceChildren(icon(on ? "check" : "plus"), on ? "In Mijn lijst" : "Mijn lijst");
      else {
        btn.replaceChildren(icon(on ? "heartFill" : "heart"));
        btn.classList.toggle("on", on);
      }
      btn.title = on ? "Verwijder uit Mijn lijst" : "Zet in Mijn lijst";
      btn.setAttribute("aria-label", btn.title);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    };
    btn._favUpdate();
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      library.toggleFavorite(item);
    });
    return btn;
  }
  function refreshFavs() {
    document.querySelectorAll("[data-fav-id]").forEach((el) => {
      var _a;
      return (_a = el._favUpdate) == null ? void 0 : _a.call(el);
    });
  }
  function refreshProgress() {
    document.querySelectorAll("[data-progress-id]").forEach((el) => {
      var _a;
      return (_a = el._progressUpdate) == null ? void 0 : _a.call(el);
    });
  }
  function emptyState(iconName, title, text2, action) {
    return h(
      "div",
      { class: "empty" },
      h("div", { class: "empty-icon" }, icon(iconName)),
      h("h3", { text: title }),
      text2 ? h("p", { text: text2 }) : null,
      action ? h("div", { class: "empty-action" }, action) : null
    );
  }
  function toast(text2) {
    document.querySelectorAll(".toast").forEach((t2) => t2.remove());
    const t = h("div", { class: "toast", role: "status", text: text2 });
    document.body.append(t);
    setTimeout(() => t.classList.add("out"), 2300);
    setTimeout(() => t.remove(), 2700);
  }
  function spinnerRing(cls = "") {
    return h("span", { class: "ring " + cls, "aria-hidden": "true" });
  }
  function openModal(content, { onClose, wide = false, panel = false, focus = null } = {}) {
    const opener = document.activeElement;
    const box = h("div", { class: "modal" + (wide ? " wide" : "") + (panel ? " side-panel" : ""), role: "dialog", "aria-modal": "true", tabindex: "-1" }, content);
    const backdrop = h("div", { class: "modal-backdrop" + (panel ? " side" : "") }, box);
    const entry = { el: backdrop, close: () => {
      backdrop.remove();
      modalStack = modalStack.filter((m) => m !== entry);
      onClose == null ? void 0 : onClose();
      if (opener && opener !== document.body && opener.isConnected) opener.focus({ preventScroll: true });
    } };
    backdrop.addEventListener("mousedown", (e) => {
      if (e.target === backdrop) entry.close();
    });
    document.body.append(backdrop);
    modalStack.push(entry);
    setTimeout(() => (focus || box.querySelector("input, button.primary, button") || box).focus(), 0);
    return entry;
  }
  function confirmDialog(title, message, confirmLabel) {
    return new Promise((resolve) => {
      let answered = false;
      const done = (v) => {
        answered = true;
        m.close();
        resolve(v);
      };
      const m = openModal([
        h("h2", { text: title }),
        h("p", { class: "muted", text: message }),
        h(
          "div",
          { class: "actions" },
          h("button", { class: "btn danger-solid", text: confirmLabel, onclick: () => done(true) }),
          h("button", { class: "btn glass", text: "Annuleren", onclick: () => done(false) })
        )
      ], { onClose: () => {
        if (!answered) resolve(false);
      } });
    });
  }
  setupCategoryPanel({ icon, openModal, confirmDialog, toast });
  function alertDialog(title, message) {
    const m = openModal([
      h("h2", { text: title }),
      h("p", { class: "muted", text: message }),
      h("div", { class: "actions" }, h("button", { class: "btn primary", text: "OK", onclick: () => m.close() }))
    ]);
  }
  function chunked(container, items, renderItem, { chunk = 120, root = null } = {}) {
    let i = 0;
    const sentinel = h("div", { class: "sentinel" });
    container.after(sentinel);
    const more = () => {
      const frag = document.createDocumentFragment();
      const end = Math.min(i + chunk, items.length);
      for (; i < end; i++) frag.append(renderItem(items[i]));
      container.append(frag);
      if (i >= items.length) {
        io.disconnect();
        sentinel.remove();
      }
    };
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) more();
    }, { root, rootMargin: "900px" });
    more();
    if (i < items.length) io.observe(sentinel);
    cleanups.push(() => {
      io.disconnect();
      sentinel.remove();
    });
  }
  function play(req, { chain = 0 } = {}) {
    if (!req.url) {
      toast("Geen stream-URL gevonden.");
      return;
    }
    closeMenus();
    const onProgress = (position, duration) => library.saveProgress(req, position, duration);
    if (castConnected()) {
      castMedia(req, (_r, p, d) => onProgress(p, d));
      return;
    }
    openPlayer(req, onProgress, {
      chain,
      autoNext: library.autoNext(),
      getNext: () => library.nextFor(req),
      playNext: (next, o) => play(next, o)
    });
  }
  setCastProgressHandler((req, position, duration) => library.saveProgress(req, position, duration));
  function castButton(getReq) {
    ensureCast();
    return h(
      "button",
      {
        class: "btn glass lg",
        hidden: !castAvailable(),
        dataset: { castBtn: "1" },
        title: "Afspelen op een Chromecast",
        onclick: () => {
          const r = getReq();
          if (r == null ? void 0 : r.url) castMedia(r, (rq, p, d) => library.saveProgress(rq, p, d));
          else toast("Geen stream-URL gevonden.");
        }
      },
      icon("cast"),
      "Casten"
    );
  }
  document.addEventListener("zenvio:caststate", () => {
    const on = castAvailable();
    document.querySelectorAll("[data-cast-btn]").forEach((b) => {
      b.hidden = !on;
    });
  });
  function playLive(item) {
    library.addRecent(item);
    play(library.requestFor(item));
  }
  function openItem(item) {
    if (item.type === "live") playLive(item);
    else openDetail(item);
  }
  function skelCards(n, wide = false) {
    return Array.from({ length: n }, () => h("div", { class: "skel-card" + (wide ? " wide" : "") }, h("div", { class: "skel art" }), h("div", { class: "skel line" }), h("div", { class: "skel line short" })));
  }
  function rowSkeleton(title, wide) {
    return h(
      "section",
      { class: "media-row" },
      h("div", { class: "row-head" }, title ? h("h2", { text: title }) : h("div", { class: "skel line title" })),
      h("div", { class: "row-body" }, h("div", { class: "row-scroller" + (wide ? " wide" : "") }, skelCards(8, wide)))
    );
  }
  function gridSkeleton(n = 18, wide = false) {
    return h("div", { class: "grid" + (wide ? " wide-grid" : "") }, skelCards(n, wide));
  }
  function card(item, { onClick, sub } = {}) {
    const wide = item.type === "live";
    const art = h("div", { class: "art" }, image(item.logo, item.name, item.type, wide ? "contain" : null));
    const heart = h("span", { class: "heart", hidden: !library.isFavorite(item), dataset: { favId: item.id } }, icon("heartFill"));
    heart._favUpdate = () => {
      heart.hidden = !library.isFavorite(item);
    };
    art.append(heart);
    if (wide) art.append(h("span", { class: "live-pill" }, h("i"), "LIVE"));
    if (item.type === "movie") {
      const slot = h("div", { class: "art-progress", dataset: { progressId: item.id } });
      slot._progressUpdate = () => {
        const p = library.progress(item.id);
        slot.replaceChildren(p != null ? progressBar(p) : "");
      };
      slot._progressUpdate();
      art.append(slot);
    }
    const subText = sub != null ? sub : [item.year, item.rating && Number(item.rating) > 0 ? "★ ".concat(Number(item.rating).toFixed(1).replace(/\.0$/, "")) : null].filter(Boolean).join(" · ");
    return h(
      "button",
      { class: "card" + (wide ? " wide" : " poster"), title: item.name, onclick: onClick || (() => openItem(item)) },
      art,
      h("div", { class: "card-title", text: item.name }),
      subText ? h("div", { class: "card-sub", text: subText }) : null
    );
  }
  function channelCard(item) {
    const info = library.nowNext(item);
    return card(item, { sub: info.now ? info.now.title : item.group });
  }
  function historyCard(entry) {
    const art = h(
      "div",
      { class: "art" },
      image(entry.artwork, entry.title, "movie"),
      h("div", { class: "art-progress" }, progressBar(entry.position / entry.duration)),
      h("span", { class: "play-hover" }, icon("play"))
    );
    const left = Math.max(0, entry.duration - entry.position);
    const remove = h("button", {
      class: "card-remove",
      title: "Verwijderen uit Verder kijken",
      "aria-label": "Verwijderen uit Verder kijken",
      tabindex: "-1",
      onclick: (e) => {
        e.stopPropagation();
        library.removeHistory(entry.id);
      }
    }, icon("close"));
    return h(
      "div",
      { class: "card-wrap" },
      h(
        "button",
        { class: "card poster", title: entry.title, onclick: () => play(library.requestForEntry(entry)) },
        art,
        h("div", { class: "card-title", text: entry.title }),
        h("div", { class: "card-sub", text: left > 60 ? "Nog ".concat(Math.round(left / 60), " min") : "Bijna klaar" })
      ),
      remove
    );
  }
  function titleCard(d) {
    const t = String(d.title || "");
    const meta = [d.year, d.genre].filter(Boolean).join(" · ") || (d.kind === "tv" ? "Serie" : "Film");
    return h(
      "div",
      { class: "title-card" + (t.length > 28 ? " long" : t.length > 16 ? " mid" : ""), style: "--c:".concat(hashHue(normalizeTitle(t) || t)) },
      h("span", { class: "tc-kind", text: d.kind === "tv" ? "Serie" : "Film" }),
      h("span", { class: "tc-title", text: t }),
      h("span", { class: "tc-meta", text: meta })
    );
  }
  function titleArt(d, match) {
    const src = match && match.type !== "live" ? match.logo : null;
    if (!src) return titleCard(d);
    const img = h("img", { "data-zv-src": src, alt: "", loading: "lazy", decoding: "async", referrerpolicy: "no-referrer" });
    img.addEventListener("error", () => img.replaceWith(titleCard(d)), { once: true });
    return img;
  }
  function row(title, items, render, { wide = false, more = null, footer = null } = {}) {
    items = library.dedupe(items);
    const scroller = h("div", { class: "row-scroller" + (wide ? " wide" : "") });
    for (const i of items) scroller.append(render(i));
    const step = (dir) => scroller.scrollBy({ left: dir * scroller.clientWidth * 0.85, behavior: "smooth" });
    const left = h("button", { class: "row-arrow left", "aria-label": "Naar links", tabindex: "-1", onclick: () => step(-1) }, icon("chevL"));
    const right = h("button", { class: "row-arrow right", "aria-label": "Naar rechts", tabindex: "-1", onclick: () => step(1) }, icon("chevR"));
    const update = () => {
      left.classList.toggle("off", scroller.scrollLeft <= 4);
      right.classList.toggle("off", scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 4);
    };
    scroller.addEventListener("scroll", debounce(update, 60), { passive: true });
    requestAnimationFrame(update);
    const section = h(
      "section",
      { class: "media-row" },
      h(
        "div",
        { class: "row-head" },
        h("h2", { text: title }),
        more ? h("button", { class: "row-more", onclick: more }, "Alles bekijken", icon("chevR")) : null
      ),
      h("div", { class: "row-body" }, left, scroller, right),
      footer
    );
    section.addEventListener("mouseenter", update);
    return section;
  }
  function clearApp() {
    for (const c of cleanups) c();
    for (const c of gateCleanups) c();
    cleanups = [];
    gateCleanups = [];
    closeMenus();
    for (const m of [...modalStack]) m.close();
    liveRows = /* @__PURE__ */ new Map();
    app.replaceChildren();
    headerEl = mainEl = viewEl = detailEl = collageEl = null;
    ui2.detail = null;
    document.body.classList.remove("hero-page");
  }
  function route() {
    if (isConfigured() && !sync.loggedIn) {
      showLogin();
      return;
    }
    if (!state.profile) {
      showProfiles("pick");
      return;
    }
    showMain();
  }
  function collage() {
    const el = h("div", { class: "collage" });
    collageEl = el;
    fillCollage();
    return el;
  }
  function fillCollage() {
    if (!collageEl || collageEl.childElementCount) return;
    const c = library.content;
    const posters = [...c.movies, ...c.series].filter((i) => i.logo).slice(0, 400);
    if (posters.length < 12) return;
    const pick = seeded(posters, today()).slice(0, 36);
    for (const p of pick) collageEl.append(bgImage(p.logo));
  }
  function gate(content, { wide = false, name } = {}) {
    clearApp();
    screen = "gate";
    gateName = name;
    const bg = h(
      "div",
      { class: "gate-bg", "aria-hidden": "true" },
      collage(),
      h("div", { class: "glow g1" }),
      h("div", { class: "glow g2" }),
      h("div", { class: "glow g3" }),
      h("div", { class: "gate-vignette" })
    );
    app.append(h(
      "div",
      { class: "gate" },
      bg,
      h("header", { class: "gate-top" }, wordmark()),
      h("div", { class: "gate-content" + (wide ? " wide" : "") }, content)
    ));
    window.scrollTo(0, 0);
  }
  function showLogin() {
    let mode = "login";
    let busy = false;
    const email = h("input", { class: "input", type: "email", autocomplete: "email", placeholder: "naam@voorbeeld.nl", required: true, spellcheck: "false", autocapitalize: "off" });
    const pw = h("input", { class: "input", type: "password", autocomplete: "current-password", placeholder: "Minstens 6 tekens", required: true, minlength: "6" });
    const err = h("div", { class: "error-box", role: "alert", hidden: true });
    const info = h("div", { class: "info-box", role: "status", hidden: true });
    const submit = h("button", { class: "btn primary block", type: "submit" });
    const title = h("h1", { class: "auth-title" });
    const sub = h("p", { class: "muted auth-sub" });
    const tabs = h("div", { class: "segmented full", role: "tablist" }, [["login", "Inloggen"], ["signup", "Account maken"]].map(([k, l]) => h("button", { type: "button", role: "tab", text: l, dataset: { mode: k }, onclick: () => setMode(k) })));
    const consentBox = h("input", { type: "checkbox", id: "consent", "aria-describedby": "consent-text" });
    const legalRef = (key, text2) => isTV() ? h("button", { type: "button", class: "link-btn inline", dataset: { legal: key }, text: text2, onclick: () => openLegal(key) }) : h("a", { href: LEGAL[key][1], dataset: { legal: key }, text: text2, onclick: (e) => {
      e.preventDefault();
      openLegal(key);
    } });
    const consent = h(
      "div",
      { class: "consent", hidden: true },
      h(
        "label",
        { class: "consent-label" },
        consentBox,
        h("span", { id: "consent-text" }, "Ik ga akkoord met de ", legalRef("voorwaarden", "gebruiksvoorwaarden"), " en de ", legalRef("privacy", "privacyverklaring"))
      )
    );
    function setMode(k) {
      mode = k;
      tabs.querySelectorAll("button").forEach((b) => {
        b.classList.toggle("active", b.dataset.mode === k);
        b.setAttribute("aria-selected", b.dataset.mode === k);
      });
      title.textContent = k === "login" ? "Welkom terug" : "Maak je account";
      sub.textContent = k === "login" ? "Log in om je playlists en profielen op al je apparaten te gebruiken." : "Eén account voor web en Apple TV. Je playlists, profielen en kijkgeschiedenis worden automatisch gesynchroniseerd.";
      submit.textContent = k === "login" ? "Inloggen" : "Account maken";
      pw.autocomplete = k === "login" ? "current-password" : "new-password";
      consent.hidden = k !== "signup";
      err.hidden = true;
    }
    const form = h(
      "form",
      { class: "form", novalidate: true, onsubmit: async (e) => {
        e.preventDefault();
        if (busy) return;
        err.hidden = true;
        info.hidden = true;
        const em = email.value.trim();
        if (!/^\S+@\S+\.\S+$/.test(em)) {
          err.textContent = "Vul een geldig e-mailadres in.";
          err.hidden = false;
          email.focus();
          return;
        }
        if (pw.value.length < 6) {
          err.textContent = "Het wachtwoord moet minstens 6 tekens hebben.";
          err.hidden = false;
          pw.focus();
          return;
        }
        if (mode === "signup" && !consentBox.checked) {
          err.textContent = "Ga akkoord met de gebruiksvoorwaarden en de privacyverklaring om een account te maken.";
          err.hidden = false;
          consentBox.focus();
          return;
        }
        busy = true;
        submit.disabled = true;
        submit.replaceChildren(spinnerRing("sm"), mode === "login" ? "Inloggen…" : "Account maken…");
        try {
          if (mode === "login") {
            await sync.signIn(em, pw.value);
            route();
            return;
          }
          const r = await sync.signUp(em, pw.value);
          if (r.confirm) {
            setMode("login");
            info.textContent = "Bevestig je e-mail en log daarna in. We hebben een link gestuurd naar " + em + ".";
            info.hidden = false;
            pw.value = "";
          } else {
            route();
            return;
          }
        } catch (ex) {
          err.textContent = ex.message || "Er ging iets mis.";
          err.hidden = false;
        }
        busy = false;
        submit.disabled = false;
        submit.textContent = mode === "login" ? "Inloggen" : "Account maken";
      } },
      h("label", {}, "E-mailadres", email),
      h("label", {}, "Wachtwoord", pw),
      consent,
      err,
      info,
      submit
    );
    gate(h(
      "div",
      { class: "auth-card glass-panel" },
      title,
      sub,
      tabs,
      form,
      h("p", { class: "auth-disclaimer", text: DISCLAIMER })
    ), { name: "login" });
    setMode("login");
    const notice = store.get("syncNotice");
    if (notice) {
      info.textContent = notice;
      info.hidden = false;
    }
    setTimeout(() => email.focus(), 50);
  }
  function showProfiles(mode = "pick") {
    const manage = mode === "manage";
    const grid = h("div", { class: "profile-grid" });
    for (const p of state.doc.profiles) {
      grid.append(h(
        "button",
        {
          class: "profile-tile" + (manage ? " manage" : ""),
          "aria-label": (manage ? "Bewerk " : "") + p.name + (p.pinHash ? " (met pincode)" : ""),
          onclick: () => manage ? editWithPin(p) : pickProfile(p)
        },
        h(
          "div",
          { class: "avatar-wrap" },
          avatar(p, "xl"),
          manage ? h("span", { class: "edit-badge" }, icon("edit")) : null,
          p.pinHash ? h("span", { class: "lock-badge", title: "Pincode" }, icon("lock")) : null
        ),
        h("div", { class: "profile-name", text: p.name })
      ));
    }
    if (state.doc.profiles.length < MAX_PROFILES) {
      grid.append(h(
        "button",
        { class: "profile-tile add", onclick: () => showEditProfile(null) },
        h("div", { class: "avatar-wrap" }, h("div", { class: "avatar xl add-avatar" }, icon("plus"))),
        h("div", { class: "profile-name", text: "Profiel toevoegen" })
      ));
    }
    const actions = h(
      "div",
      { class: "picker-actions" },
      manage ? h("button", { class: "btn primary", text: "Klaar", onclick: doneManage }) : h("button", { class: "btn glass", onclick: () => {
        manageReturn = "picker";
        showProfiles("manage");
      } }, icon("edit"), "Profielen beheren")
    );
    gate(h(
      "div",
      { class: "picker" },
      h("h1", { class: "gate-title", text: manage ? "Profielen beheren" : "Wie kijkt er?" }),
      h("p", { class: "muted center", text: manage ? "Kies een profiel om het te bewerken." : "Kies je profiel om verder te gaan." }),
      grid,
      actions
    ), { wide: true, name: manage ? "manage" : "profiles" });
    setTimeout(() => {
      var _a;
      return (_a = grid.querySelector(".profile-tile")) == null ? void 0 : _a.focus();
    }, 30);
  }
  function doneManage() {
    if (manageReturn === "main" && state.profile) route();
    else showProfiles("pick");
  }
  function showManage(from) {
    manageReturn = from;
    showProfiles("manage");
  }
  function pickProfile(p) {
    if (p.pinHash) showPin(p, () => selectProfile(p), () => showProfiles("pick"));
    else selectProfile(p);
  }
  function editWithPin(p) {
    if (p.pinHash && p.id !== state.profileId) showPin(p, () => showEditProfile(p), () => showProfiles("manage"), { title: "Pincode voor ".concat(p.name), hint: "Voer de pincode in om dit profiel te bewerken." });
    else showEditProfile(p);
  }
  function selectProfile(p) {
    closeDetail(false);
    ui2.tab = "home";
    tabHistory = [];
    state.setProfile(p.id);
    route();
  }
  function showPin(p, onSuccess, onCancel, { title, hint } = {}) {
    let digits = "";
    let busy = false;
    const dots = h("div", { class: "pin-dots", "aria-hidden": "true" }, [0, 1, 2, 3].map(() => h("i")));
    const live = h("div", { class: "sr-only", "aria-live": "polite" });
    const err = h("div", { class: "pin-error", role: "alert" });
    const update = () => {
      [...dots.children].forEach((d, i) => d.classList.toggle("on", i < digits.length));
      live.textContent = "".concat(digits.length, " van 4 cijfers");
    };
    const press = async (k) => {
      if (busy) return;
      if (k === "del") digits = digits.slice(0, -1);
      else if (digits.length < 4) digits += k;
      err.textContent = "";
      update();
      if (digits.length < 4) return;
      busy = true;
      const hash = await sha256Hex("zenvio:" + digits);
      if (hash === p.pinHash) {
        dots.classList.add("ok");
        setTimeout(() => onSuccess(), 180);
      } else {
        dots.classList.add("shake");
        err.textContent = "Onjuiste pincode. Probeer het opnieuw.";
        setTimeout(() => {
          dots.classList.remove("shake");
          digits = "";
          update();
          busy = false;
        }, 500);
      }
    };
    const key = (label, value, cls = "") => h(
      "button",
      { class: "pin-key " + cls, type: "button", "aria-label": value === "del" ? "Wissen" : label, onclick: () => press(value) },
      value === "del" ? icon("backspace") : label
    );
    const pad = h(
      "div",
      { class: "pin-pad" },
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((n) => key(n, n)),
      h("button", { class: "pin-key text", type: "button", text: "Annuleren", onclick: () => onCancel() }),
      key("0", "0"),
      key("", "del", "icon")
    );
    const onKey = (e) => {
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        press(e.key);
      } else if (e.key === "Backspace") {
        e.preventDefault();
        press("del");
      } else if (e.key === "Escape") {
        e.preventDefault();
        onCancel();
      }
    };
    gate(h(
      "div",
      { class: "pin-screen" },
      avatar(p, "xl"),
      h("h1", { class: "gate-title", text: title || p.name }),
      h("p", { class: "muted center", text: hint || "Voer je pincode van 4 cijfers in." }),
      dots,
      err,
      live,
      pad
    ), { name: "pin" });
    document.addEventListener("keydown", onKey);
    pinCancel = onCancel;
    gateCleanups.push(() => {
      document.removeEventListener("keydown", onKey);
      pinCancel = null;
    });
    update();
    setTimeout(() => {
      var _a;
      return (_a = pad.querySelector(".pin-key")) == null ? void 0 : _a.focus();
    }, 30);
  }
  function showEditProfile(p) {
    const isNew = !p;
    const used = new Set(state.doc.profiles.map((x) => x.avatar));
    const usedColors = new Set(state.doc.profiles.map((x) => x.color));
    const draft = {
      name: (p == null ? void 0 : p.name) || "",
      avatar: (p == null ? void 0 : p.avatar) || AVATARS.find((a) => !used.has(a)) || AVATARS[0],
      color: (p == null ? void 0 : p.color) || COLORS.find((c) => !usedColors.has(c)) || COLORS[0]
    };
    let pinAction = "keep";
    const hasPin = !!(p == null ? void 0 : p.pinHash);
    const preview = h("div", { class: "edit-preview" });
    const drawPreview = () => preview.replaceChildren(avatar(__spreadProps(__spreadValues({}, draft), { avatar: draft.avatar }), "xxl"));
    const name = h("input", { class: "input", type: "text", value: draft.name, maxlength: "20", placeholder: "Bijv. Daan", autocomplete: "off", "aria-label": "Naam" });
    name.addEventListener("input", () => {
      draft.name = name.value;
    });
    const emojiGrid = h("div", { class: "emoji-grid", role: "radiogroup", "aria-label": "Avatar" });
    const drawEmoji = () => emojiGrid.replaceChildren(...AVATARS.map((a) => h("button", {
      type: "button",
      class: "emoji-opt" + (a === draft.avatar ? " on" : ""),
      role: "radio",
      "aria-checked": a === draft.avatar ? "true" : "false",
      "aria-label": "Avatar " + a,
      style: "--c:".concat(draft.color),
      onclick: () => {
        draft.avatar = a;
        drawEmoji();
        drawPreview();
      }
    }, a)));
    const swatches = h("div", { class: "swatches", role: "radiogroup", "aria-label": "Kleur" });
    const drawSwatches = () => swatches.replaceChildren(...COLORS.map((c) => h("button", {
      type: "button",
      class: "swatch" + (c === draft.color ? " on" : ""),
      role: "radio",
      "aria-checked": c === draft.color ? "true" : "false",
      "aria-label": "Kleur " + c,
      style: "--c:".concat(c),
      onclick: () => {
        draft.color = c;
        drawSwatches();
        drawEmoji();
        drawPreview();
      }
    })));
    const pinInput = h("input", { class: "input pin-input", type: "password", inputmode: "numeric", pattern: "[0-9]*", maxlength: "4", placeholder: "••••", autocomplete: "new-password", "aria-label": "Nieuwe pincode (4 cijfers)" });
    pinInput.addEventListener("input", () => {
      pinInput.value = pinInput.value.replace(/\D/g, "").slice(0, 4);
    });
    const pinBox = h("div", { class: "pin-box" });
    const drawPin = () => {
      pinBox.replaceChildren();
      if (pinAction === "set") {
        pinBox.append(
          h("p", { class: "muted", text: "Kies 4 cijfers. Bij het kiezen van dit profiel wordt om de pincode gevraagd. Dit is een kinderslot: het houdt anderen uit je profiel, maar beveiligt je gegevens niet." }),
          h("div", { class: "row" }, pinInput, h("button", { type: "button", class: "btn glass small", text: "Annuleren", onclick: () => {
            pinAction = "keep";
            pinInput.value = "";
            drawPin();
          } }))
        );
        setTimeout(() => pinInput.focus(), 0);
      } else if (pinAction === "remove") {
        pinBox.append(
          h("p", { class: "muted", text: "De pincode wordt verwijderd zodra je opslaat." }),
          h("button", { type: "button", class: "btn glass small", text: "Ongedaan maken", onclick: () => {
            pinAction = "keep";
            drawPin();
          } })
        );
      } else if (hasPin) {
        pinBox.append(
          h("div", { class: "pin-state" }, icon("lock"), h("span", { text: "Dit profiel is beveiligd met een pincode." })),
          h(
            "div",
            { class: "row" },
            h("button", { type: "button", class: "btn glass small", text: "Pincode wijzigen", onclick: () => {
              pinAction = "set";
              drawPin();
            } }),
            h("button", { type: "button", class: "btn glass small danger", text: "Pincode verwijderen", onclick: () => {
              pinAction = "remove";
              drawPin();
            } })
          )
        );
      } else {
        pinBox.append(
          h("p", { class: "muted", text: "Optioneel: beveilig dit profiel met een pincode van 4 cijfers." }),
          h("button", { type: "button", class: "btn glass small", onclick: () => {
            pinAction = "set";
            drawPin();
          } }, icon("lock"), "Pincode instellen")
        );
      }
    };
    const err = h("div", { class: "error-box", role: "alert", hidden: true });
    const save = async (e) => {
      e == null ? void 0 : e.preventDefault();
      err.hidden = true;
      const nm = name.value.trim();
      if (!nm) {
        err.textContent = "Geef het profiel een naam.";
        err.hidden = false;
        name.focus();
        return;
      }
      let pinHash = (p == null ? void 0 : p.pinHash) || null;
      if (pinAction === "set") {
        if (!/^\d{4}$/.test(pinInput.value)) {
          err.textContent = "De pincode moet uit 4 cijfers bestaan.";
          err.hidden = false;
          pinInput.focus();
          return;
        }
        pinHash = await sha256Hex("zenvio:" + pinInput.value);
      } else if (pinAction === "remove") pinHash = null;
      if (isNew) {
        if (!state.addProfile({ name: nm, avatar: draft.avatar, color: draft.color, pinHash })) {
          err.textContent = "Je kunt maximaal ".concat(MAX_PROFILES, " profielen hebben.");
          err.hidden = false;
          return;
        }
        toast("Profiel ".concat(nm, " toegevoegd."));
      } else {
        state.updateProfile(p.id, { name: nm, avatar: draft.avatar, color: draft.color, pinHash });
        toast("Profiel opgeslagen.");
      }
      showProfiles("manage");
    };
    const canDelete = !isNew && state.doc.profiles.length > 1;
    const form = h(
      "form",
      { class: "edit-card glass-panel", onsubmit: save },
      h("h1", { class: "gate-title left", text: isNew ? "Profiel toevoegen" : "Profiel bewerken" }),
      h(
        "div",
        { class: "edit-layout" },
        preview,
        h(
          "div",
          { class: "edit-fields" },
          h("label", { class: "field" }, h("span", { text: "Naam" }), name),
          h("div", { class: "field" }, h("span", { text: "Avatar" }), emojiGrid),
          h("div", { class: "field" }, h("span", { text: "Kleur" }), swatches),
          h("div", { class: "field" }, h("span", { text: "Pincode" }), pinBox),
          err,
          h(
            "div",
            { class: "actions" },
            h("button", { class: "btn primary", type: "submit", text: "Opslaan" }),
            h("button", { class: "btn glass", type: "button", text: "Annuleren", onclick: () => showProfiles("manage") }),
            canDelete ? h("button", { class: "btn glass danger push-right", type: "button", onclick: async () => {
              if (await confirmDialog("Profiel verwijderen?", "".concat(p.name, " wordt verwijderd, met alle favorieten, kijkgeschiedenis en recente zenders van dit profiel."), "Verwijderen")) {
                state.deleteProfile(p.id);
                toast("Profiel verwijderd.");
                if (manageReturn === "main" && !state.profile) manageReturn = "picker";
                showProfiles("manage");
              }
            } }, icon("trash"), "Profiel verwijderen") : null
          )
        )
      )
    );
    gate(form, { wide: true, name: "edit" });
    drawPreview();
    drawEmoji();
    drawSwatches();
    drawPin();
    setTimeout(() => name.focus(), 30);
  }
  function showMain() {
    clearApp();
    screen = "main";
    gateName = null;
    headerEl = header();
    viewEl = h("div", { class: "view" });
    mainEl = h("main", { id: "main" }, viewEl);
    app.append(headerEl, mainEl);
    renderView();
    updateLoading();
    onScroll();
  }
  function header() {
    const p = state.profile;
    const hasSources = library.sources.length > 0;
    const tabs = h("nav", { class: "nav-tabs", "aria-label": "Tabbladen", hidden: !hasSources }, TABS.map(([key, label]) => h("button", { class: "tab" + (key === ui2.tab ? " active" : ""), text: label, dataset: { tab: key }, onclick: () => switchTab(key) })));
    const avatarBtn = h(
      "button",
      { class: "avatar-btn", "aria-label": "Profiel ".concat(p.name, ": menu openen"), "aria-haspopup": "menu", onclick: (e) => {
        e.stopPropagation();
        toggleProfileMenu();
      } },
      avatar(p, "sm"),
      icon("chevD", "caret")
    );
    return h(
      "header",
      { class: "topbar" },
      h("button", { class: "brand", "aria-label": "Zenvio, naar Home", onclick: () => switchTab(hasSources ? "home" : "settings") }, wordmark()),
      tabs,
      h(
        "div",
        { class: "nav-right" },
        spinnerRing("sm busy"),
        hasSources ? h("button", { class: "icon-btn" + (ui2.tab === "search" ? " active" : ""), id: "search-btn", "aria-label": "Zoeken", title: "Zoeken", onclick: () => switchTab("search") }, icon("search")) : null,
        avatarBtn
      )
    );
  }
  function onScroll() {
    if (headerEl) headerEl.classList.toggle("scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  function closeMenus() {
    if (menuEl) {
      menuEl.remove();
      menuEl = null;
    }
  }
  function menuItem(ic, label, action, cls = "") {
    return h("button", { class: "menu-item " + cls, role: "menuitem", onclick: () => {
      closeMenus();
      action();
    } }, ic, h("span", { text: label }));
  }
  function toggleProfileMenu() {
    if (menuEl) {
      closeMenus();
      return;
    }
    const p = state.profile;
    const others = state.doc.profiles.filter((o) => o.id !== p.id);
    menuEl = h(
      "div",
      { class: "menu glass-panel", role: "menu" },
      h(
        "div",
        { class: "menu-head" },
        avatar(p, "md"),
        h(
          "div",
          { class: "menu-who" },
          h("div", { class: "t", text: p.name }),
          h("div", { class: "faint", text: sync.loggedIn ? sync.email : "Lokaal op dit apparaat" })
        )
      ),
      others.length ? h("div", { class: "menu-label", text: "Profiel wisselen" }) : null,
      others.map((o) => menuItem(avatar(o, "xs"), o.name, () => switchToProfile(o), o.pinHash ? "locked" : "")),
      library.sources.length > 1 ? [
        h("div", { class: "menu-label", text: "Playlist" }),
        library.sources.map((s) => menuItem(icon(s.id === library.activeId ? "check" : "list"), s.name, () => library.select(s.id), s.id === library.activeId ? "current" : ""))
      ] : null,
      h("div", { class: "menu-sep" }),
      menuItem(icon("users"), "Profielen beheren", () => showManage("main")),
      menuItem(icon("settings"), "Instellingen", () => switchTab("settings")),
      sync.loggedIn ? menuItem(icon("logout"), "Uitloggen", logout) : isConfigured() ? menuItem(icon("user"), "Inloggen", goLogin) : null
    );
    headerEl.append(menuEl);
    setTimeout(() => {
      var _a;
      return (_a = menuEl == null ? void 0 : menuEl.querySelector(".menu-item")) == null ? void 0 : _a.focus();
    }, 0);
  }
  document.addEventListener("mousedown", (e) => {
    if (menuEl && !menuEl.contains(e.target) && !e.target.closest(".avatar-btn")) closeMenus();
  });
  function switchToProfile(o) {
    if (o.pinHash) showPin(o, () => {
      selectProfile(o);
      toast("Je kijkt nu als ".concat(o.name, "."));
    }, () => route());
    else {
      selectProfile(o);
      toast("Je kijkt nu als ".concat(o.name, "."));
    }
  }
  function goLogin() {
    store.remove("localMode");
    route();
  }
  async function logout() {
    if (!await confirmDialog("Uitloggen?", "Je playlists en profielen worden van deze browser verwijderd. Ze blijven veilig in je account staan.", "Uitloggen")) return;
    await sync.signOut();
    ui2.tab = "home";
    route();
  }
  async function deleteAccount() {
    if (!await confirmDialog("Account verwijderen?", "Dit verwijdert je account en alle gegevens definitief. Dit kan niet ongedaan worden gemaakt.", "Account verwijderen")) return;
    const btn = document.getElementById("delete-account-btn");
    if (btn) {
      btn.disabled = true;
      btn.replaceChildren(spinnerRing("sm"), "Bezig…");
    }
    try {
      await sync.deleteAccount();
    } catch (e) {
      if (btn == null ? void 0 : btn.isConnected) {
        btn.disabled = false;
        btn.replaceChildren(icon("trash"), "Account verwijderen");
      }
      alertDialog("Account verwijderen mislukt", (e && e.message ? e.message + " " : "") + "Er is niets gewist. Probeer het later opnieuw.");
      return;
    }
    closeDetail(false);
    ui2.tab = "home";
    tabHistory = [];
    route();
    toast("Je account is verwijderd.");
  }
  var LEGAL = {
    voorwaarden: ["Gebruiksvoorwaarden", "legal/voorwaarden.html"],
    privacy: ["Privacyverklaring", "legal/privacy.html"],
    licenties: ["Licenties", "legal/licenties.html"]
  };
  var legalCache = /* @__PURE__ */ new Map();
  function fetchText(path) {
    return fetch(path).then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.text();
    }).catch(() => new Promise((resolve, reject) => {
      try {
        const x = new XMLHttpRequest();
        x.open("GET", path);
        x.onload = () => (x.status === 200 || x.status === 0) && x.responseText ? resolve(x.responseText) : reject(new Error("leeg"));
        x.onerror = () => reject(new Error("netwerk"));
        x.send();
      } catch (e) {
        reject(e);
      }
    }));
  }
  async function loadLegal(path) {
    if (!legalCache.has(path)) {
      const p = fetchText(path).then((html) => {
        const doc = new DOMParser().parseFromString(html, "text/html");
        const main = doc.querySelector("main") || doc.body;
        main.querySelectorAll("script, style, link, iframe, object").forEach((n) => n.remove());
        return main;
      });
      legalCache.set(path, p);
      p.catch(() => legalCache.delete(path));
    }
    return legalCache.get(path);
  }
  function openLegal(key) {
    const [title, path] = LEGAL[key];
    const body = h("div", { class: "legal-doc" }, h("div", { class: "loading-line" }, spinnerRing("sm"), "Laden…"));
    const closeBtn = h("button", { class: "btn primary", type: "button", text: "Sluiten", onclick: () => m.close() });
    const m = openModal([
      h("h2", { class: "legal-title", text: title }),
      body,
      h(
        "div",
        { class: "actions" },
        closeBtn,
        isTV() ? null : h("a", { class: "btn glass", href: path, target: "_blank", rel: "noopener noreferrer", text: "Openen in nieuw tabblad" })
      )
    ], { wide: true, focus: closeBtn });
    m.el.classList.add("legal-modal");
    m.el.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp" || e.target.tagName === "INPUT") return;
      const dir = e.key === "ArrowDown" ? 1 : -1;
      const max = body.scrollHeight - body.clientHeight;
      if (dir > 0 && body.scrollTop < max - 2 || dir < 0 && body.scrollTop > 2) {
        e.preventDefault();
        e.stopPropagation();
        body.scrollTop = Math.max(0, Math.min(max, body.scrollTop + dir * Math.max(80, body.clientHeight * 0.6)));
      }
    });
    loadLegal(path).then((main) => {
      const node = main.cloneNode(true);
      node.querySelectorAll("a[href]").forEach((a) => {
        if (isTV()) a.replaceWith(document.createTextNode(a.textContent));
        else {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
      });
      body.replaceChildren(...node.childNodes);
    }, () => body.replaceChildren(h("p", { class: "error-box", text: "Deze tekst kon niet geladen worden." })));
    return m;
  }
  function legalButton(key, cls = "btn glass small") {
    return h("button", { class: cls, type: "button", dataset: { legal: key }, onclick: () => openLegal(key) }, LEGAL[key][0]);
  }
  function versionText() {
    var _a, _b;
    let native = "";
    try {
      native = ((_b = (_a = window.ZenvioAndroid) == null ? void 0 : _a.version) == null ? void 0 : _b.call(_a)) || "";
    } catch (e) {
    }
    const tv = window.__ZENVIO_VERSION ? " (tv-versie ".concat(window.__ZENVIO_VERSION, ", ").concat(window.__ZENVIO_VERSION_SOURCE || "ingebouwd", ")") : "";
    return "Zenvio versie ".concat(APP_VERSION) + (native ? " (Android-app ".concat(native, ")") : "") + tv;
  }
  function updateCheckItem() {
    var _a;
    const b = window.ZenvioAndroid;
    if (((_a = window.ZENVIO_PLATFORM) == null ? void 0 : _a.name) !== "android" || !b || typeof b.checkForUpdates !== "function") return null;
    try {
      if (typeof b.canSelfUpdate === "function" && !b.canSelfUpdate()) return null;
    } catch (e) {
      return null;
    }
    return h(
      "div",
      { class: "list-item", id: "update-check" },
      h(
        "div",
        { class: "grow" },
        h("div", { class: "t", text: "Updates" }),
        h("div", { class: "faint", text: "Zenvio zoekt zelf af en toe naar een nieuwe versie." })
      ),
      h(
        "button",
        { class: "btn glass small", type: "button", onclick: () => {
          try {
            b.checkForUpdates();
          } catch (e) {
            toast("Controleren op updates mislukt.");
          }
        } },
        icon("refresh"),
        "Controleren op updates"
      )
    );
  }
  function switchTab(key, fromBack = false) {
    var _a;
    closeDetail(false);
    closeMenus();
    if (!fromBack && key !== ui2.tab) {
      tabHistory.push(ui2.tab);
      if (tabHistory.length > 20) tabHistory.shift();
    }
    ui2.tab = key;
    if (headerEl) {
      headerEl.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === key));
      (_a = headerEl.querySelector("#search-btn")) == null ? void 0 : _a.classList.toggle("active", key === "search");
    }
    renderView();
    window.scrollTo(0, 0);
  }
  function renderView() {
    if (!viewEl) return;
    for (const c of cleanups) c();
    cleanups = [];
    liveRows = /* @__PURE__ */ new Map();
    viewEl.replaceChildren();
    viewEl.className = "view view-" + ui2.tab;
    if (!library.sources.length && ui2.tab !== "settings") {
      document.body.classList.remove("hero-page");
      viewEl.className = "view view-welcome";
      viewEl.append(welcomeView());
      return;
    }
    document.body.classList.toggle("hero-page", ui2.tab === "home");
    const views = { home: homeScreen, discover: discoverScreen, live: liveScreen, movie: () => gridScreen("movie"), series: () => gridScreen("series"), mylist: myListScreen, search: searchScreen, settings: settingsScreen };
    (views[ui2.tab] || homeScreen)(viewEl);
  }
  function updateLoading() {
    const busy = headerEl == null ? void 0 : headerEl.querySelector(".busy");
    if (busy) {
      busy.hidden = !library.isLoading;
      busy.title = "Bezig met vernieuwen…";
    }
    const refreshBtn = document.getElementById("refresh-btn");
    if (refreshBtn) {
      refreshBtn.disabled = library.isLoading;
      refreshBtn.replaceChildren(library.isLoading ? spinnerRing("sm") : icon("refresh"), library.isLoading ? "Bezig met vernieuwen…" : "Playlist en tv-gids vernieuwen");
    }
  }
  function later(fn) {
    setTimeout(() => requestAnimationFrame(() => setTimeout(fn, 0)), 30);
  }
  function playlistLoader() {
    var _a;
    const name = ((_a = library.activeSource) == null ? void 0 : _a.name) || "je playlist";
    const hint = h("p", { class: "faint loader-hint", text: "De eerste keer kan dit even duren. Daarna start Zenvio sneller." });
    const el = h(
      "div",
      { class: "playlist-loader", role: "status", "aria-live": "polite" },
      spinnerRing("lg"),
      h("h2", { text: "Playlist wordt geladen" }),
      h("p", { class: "muted", text: "Zenvio leest ".concat(name, " in: alle zenders, films en series.") }),
      hint
    );
    const t1 = setTimeout(() => {
      hint.textContent = "Een grote playlist, nog even geduld…";
    }, 12e3);
    const t2 = setTimeout(() => {
      hint.textContent = "Duurt het erg lang? Controleer bij Instellingen of de server bereikbaar is.";
    }, 6e4);
    cleanups.push(() => {
      clearTimeout(t1);
      clearTimeout(t2);
    });
    return el;
  }
  function pageHead(title, sub, extra) {
    return h("div", { class: "page-head" }, h("div", {}, h("h1", { text: title }), sub ? h("p", { class: "muted", text: sub }) : null), extra || null);
  }
  function welcomeView() {
    var _a, _b;
    return h(
      "div",
      { class: "welcome" },
      h(
        "div",
        { class: "welcome-copy" },
        h("div", { class: "eyebrow", text: "Hoi ".concat(((_a = state.profile) == null ? void 0 : _a.name) || "") }),
        h("h1", {}, "Al je tv, ", h("span", { class: "grad-text", text: "op één plek." })),
        h("p", { text: "Voeg je eigen playlist toe om te beginnen. Kies een serverlogin (server-adres, gebruikersnaam en wachtwoord) of een M3U-link." }),
        h("p", { class: "faint", text: sync.loggedIn ? "Je playlists worden gesynchroniseerd met je account, zodat ze ook op je Apple TV staan." : ((_b = window.ZENVIO_PLATFORM) == null ? void 0 : _b.welcomeNote) || "Je gegevens blijven in deze browser. Alle verzoeken lopen via de lokale Zenvio-server op je eigen pc." })
      ),
      h("div", { class: "glass-panel form-panel" }, h("h2", { text: "Playlist toevoegen" }), addSourceForm())
    );
  }
  function parseServerLink(text2) {
    let u;
    try {
      u = new URL(String(text2 || "").trim());
    } catch (e) {
      return null;
    }
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    const m = u.pathname.match(/^(.*)\/(get|player_api|xmltv)\.php$/i);
    const username = u.searchParams.get("username");
    const password = u.searchParams.get("password");
    if (!m || !username || !password) return null;
    return { server: u.origin + m[1].replace(/\/+$/, ""), username, password };
  }
  function addSourceForm(onDone) {
    let kind = "xtream";
    let busy = false;
    const input = (placeholder2, type = "text") => h("input", { class: "input", type, placeholder: placeholder2, autocomplete: type === "password" ? "new-password" : "off", spellcheck: "false", autocapitalize: "off" });
    const name = input("Naam (bijv. Thuis)");
    const url = input("Server (http://host:poort)");
    const username = input("Gebruikersnaam");
    const password = input("Wachtwoord", "password");
    const epg = input("Tv-gids URL (optioneel, XMLTV)");
    const userLabel = h("label", {}, "Gebruikersnaam", username);
    const passLabel = h("label", {}, "Wachtwoord", password);
    const urlLabelText = document.createTextNode("Server");
    const error = h("div", { class: "error-box", hidden: true });
    const recognized = h("p", { class: "form-note", hidden: true, text: "Serverlink herkend: server, gebruikersnaam, wachtwoord en tv-gids zijn ingevuld." });
    const submit = h("button", { class: "btn primary block", type: "submit", text: "Opslaan en laden" });
    function applyServerLink() {
      const link = parseServerLink(url.value);
      if (!link) return;
      setKind("xtream");
      url.value = link.server;
      username.value = link.username;
      password.value = link.password;
      if (!epg.value.trim()) {
        epg.value = "".concat(link.server, "/xmltv.php?username=").concat(encodeURIComponent(link.username), "&password=").concat(encodeURIComponent(link.password));
      }
      recognized.hidden = false;
      update();
    }
    url.addEventListener("input", applyServerLink);
    url.addEventListener("change", applyServerLink);
    const seg = h(
      "div",
      { class: "segmented full", role: "group", "aria-label": "Soort playlist" },
      ["xtream", "m3u"].map((k) => h("button", { type: "button", text: SOURCE_LABEL[k], dataset: { kind: k }, onclick: () => setKind(k) }))
    );
    function canSave() {
      if (busy || !url.value.trim()) return false;
      return kind === "m3u" || username.value && password.value;
    }
    function update() {
      submit.disabled = !canSave();
    }
    function setKind(k) {
      kind = k;
      seg.querySelectorAll("button").forEach((b) => b.classList.toggle("active", b.dataset.kind === k));
      url.placeholder = k === "m3u" ? "Playlist-URL (http://…)" : "Server (http://host:poort) of plak je serverlink";
      urlLabelText.textContent = k === "m3u" ? "Playlist-URL" : "Server";
      userLabel.hidden = passLabel.hidden = k === "m3u";
      update();
    }
    const form = h(
      "form",
      { class: "form", onsubmit: async (e) => {
        e.preventDefault();
        if (!canSave()) return;
        busy = true;
        update();
        submit.replaceChildren(spinnerRing("sm"), "Bezig met laden…");
        error.hidden = true;
        const source = {
          id: uuid(),
          name: name.value.trim() || SOURCE_LABEL[kind],
          kind,
          url: url.value.trim(),
          username: kind === "xtream" ? username.value : "",
          password: kind === "xtream" ? password.value : "",
          epgURL: epg.value.trim()
        };
        const message = await library.add(source);
        busy = false;
        submit.textContent = "Opslaan en laden";
        update();
        if (message) {
          error.textContent = message;
          error.hidden = false;
        } else onDone == null ? void 0 : onDone();
      } },
      seg,
      h("label", {}, "Naam", name),
      h("label", {}, urlLabelText, url),
      recognized,
      userLabel,
      passLabel,
      h("label", {}, "Tv-gids (optioneel)", epg),
      error,
      submit,
      h("p", { class: "form-note", text: "Voeg alleen playlists toe waarvoor je toestemming hebt." })
    );
    form.addEventListener("input", update);
    setKind("xtream");
    return form;
  }
  function seeded(list, seedText) {
    let seed = 0;
    for (let i = 0; i < seedText.length; i++) seed = seed * 31 + seedText.charCodeAt(i) >>> 0;
    const rnd = () => {
      seed = seed * 1664525 + 1013904223 >>> 0;
      return seed / 4294967296;
    };
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function ratingText(r) {
    const n = Number(r);
    return n > 0 ? "★ ".concat(n.toFixed(1).replace(/\.0$/, "")) : null;
  }
  function itemSlide(item, eyebrow) {
    const art = titleInfo.get(item.id);
    const isSeries = item.type === "series";
    return {
      key: item.id,
      eyebrow: eyebrow || (isSeries ? "Serie" : "Film"),
      title: item.name,
      meta: [item.year, ratingText(item.rating), item.group].filter(Boolean),
      overview: item.plot || (art == null ? void 0 : art.overview),
      poster: item.logo,
      playLabel: isSeries ? "Afleveringen" : library.resumePosition(item.id) != null ? "Verder kijken" : "Afspelen",
      play: () => isSeries ? openDetail(item) : library.resumePosition(item.id) != null ? play(library.requestFor(item)) : playMovie(item),
      info: () => openDetail(item)
    };
  }
  function historySlide(entry) {
    var _a;
    const item = library.findItem(entry.id);
    const left = Math.max(0, entry.duration - entry.position);
    return {
      key: entry.id,
      eyebrow: "Verder kijken",
      title: entry.title,
      meta: [left > 60 ? "Nog ".concat(Math.round(left / 60), " min") : "Bijna klaar", item == null ? void 0 : item.year, item == null ? void 0 : item.group].filter(Boolean),
      overview: (item == null ? void 0 : item.plot) || ((_a = titleInfo.get(entry.id)) == null ? void 0 : _a.overview),
      poster: entry.artwork,
      progress: entry.duration > 0 ? entry.position / entry.duration : null,
      playLabel: "Verder kijken",
      play: () => play(library.requestForEntry(entry)),
      info: item && item.type !== "live" ? () => openDetail(item) : null
    };
  }
  function liveSlide(item) {
    const info = library.nowNext(item);
    return {
      key: item.id,
      eyebrow: "Live",
      title: item.name,
      meta: [item.group].filter(Boolean),
      overview: info.now ? "Nu: ".concat(info.now.title) : "Kijk nu live mee.",
      logo: item.logo,
      playLabel: "Kijk live",
      play: () => playLive(item),
      info: null
    };
  }
  function localHeroSlides() {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    const push = (s) => {
      if (s && !seen.has(s.key) && out.length < 5) {
        seen.add(s.key);
        out.push(s);
      }
    };
    for (const e of library.history.slice(0, 2)) if (e.artwork) push(historySlide(e));
    for (const f of library.favorites) if (f.type !== "live" && f.logo) push(itemSlide(f));
    const c = library.content;
    for (const list of [c.movies, c.series]) {
      if (out.length >= 5) break;
      const pool = list.slice(0, 600).filter((m) => m.logo);
      const withPlot = pool.filter((m) => m.plot);
      for (const m of seeded(withPlot.length >= 5 ? withPlot : pool, today() + list.length).slice(0, 5)) push(itemSlide(m));
    }
    if (!out.length) {
      const live = [...library.recent, ...library.favorites.filter((f) => f.type === "live"), ...seeded(c.live.slice(0, 300).filter((l) => l.logo), today())];
      for (const l of live) push(liveSlide(l));
    }
    return out;
  }
  function homeScreen(root) {
    const c = library.content;
    const empty = !c.live.length && !c.movies.length && !c.series.length;
    if (empty && library.isLoading) {
      root.append(playlistLoader());
      return;
    }
    const heroWrap = h("div", { class: "hero-wrap" });
    const rows = h("div", { class: "home-rows" });
    root.append(heroWrap, rows);
    drawHero(heroWrap, localHeroSlides());
    const films = freeSources.peekSource("wikidata");
    if (films == null ? void 0 : films.items) later(() => {
      if (heroWrap.isConnected) drawHero(heroWrap, freeHeroSlides(films.items));
    });
    if (library.history.length) rows.append(row("Verder kijken", library.history.slice(0, 20), historyCard));
    if (library.recent.length) rows.append(row("Recent bekeken zenders", library.recent, channelCard, { wide: true, more: () => switchTab("live") }));
    const favs = library.favorites.filter((f) => f.type !== "live");
    if (favs.length) rows.append(row("Mijn lijst", favs.slice(0, 30), (i) => card(i), { more: () => switchTab("mylist") }));
    const favLive = library.favorites.filter((f) => f.type === "live");
    if (favLive.length) rows.append(row("Favoriete zenders", favLive.slice(0, 30), channelCard, { wide: true, more: () => switchTab("mylist") }));
    const popularSlot = h("div");
    rows.append(popularSlot);
    const pick = (cats, n) => {
      const big = cats.groups.filter((g) => g.count >= 4).map((g) => g.name);
      const withArt = big.filter((g) => cats.itemsByGroup.get(g).slice(0, 12).filter((i) => i.logo).length >= 3);
      return [...withArt, ...big.filter((g) => !withArt.includes(g))].slice(0, n);
    };
    const movieCats = library.categories("movie");
    const seriesCats = library.categories("series");
    const movieGroups = pick(movieCats, 3);
    const seriesGroups = pick(seriesCats, 2);
    for (const g of movieGroups) rows.append(row(g, movieCats.itemsByGroup.get(g).slice(0, 24), (i) => card(i), { more: () => {
      ui2.gridGroup.movie = g;
      switchTab("movie");
    } }));
    for (const g of seriesGroups) rows.append(row(g, seriesCats.itemsByGroup.get(g).slice(0, 24), (i) => card(i), { more: () => {
      ui2.gridGroup.series = g;
      switchTab("series");
    } }));
    if (!movieGroups.length && !seriesGroups.length) {
      const liveCats = library.categories("live");
      const liveGroups = liveCats.groups.filter((g) => g.count >= 3).slice(0, 4).map((g) => g.name);
      for (const g of liveGroups) rows.append(row(g, liveCats.itemsByGroup.get(g).slice(0, 24), channelCard, { wide: true, more: () => {
        ui2.liveGroup = g;
        switchTab("live");
      } }));
    }
    if (empty) rows.append(emptyState(
      "tv",
      "Nog niets te zien",
      "Deze playlist kon niet geladen worden of is leeg. Vernieuw hem bij Instellingen.",
      h("button", { class: "btn primary", text: "Naar Instellingen", onclick: () => switchTab("settings") })
    ));
    for (const k of FREE_SOURCES) {
      const slot = h("div", { class: "free-slot", dataset: { source: k } });
      popularSlot.append(slot);
      const draw = (r) => {
        if (!slot.isConnected) return;
        const items = inPlaylist(r);
        slot.replaceChildren(items.length >= MIN_FREE ? row(FREE_TITLES[k], items.slice(0, 30), (i) => card(i), { more: () => switchTab("discover"), footer: creditLine(k) }) : "");
      };
      const ready = freeSources.peekSource(k);
      if (ready) later(() => draw(ready));
      else {
        if (k === "tvmaze") slot.append(rowSkeleton(FREE_TITLES[k]));
        freeSources.get(k).then(draw, () => draw(null));
      }
    }
  }
  function inPlaylist(r) {
    const seen = /* @__PURE__ */ new Set();
    const out = [];
    for (const d of (r == null ? void 0 : r.items) || []) {
      const m = library.matchTitle(d);
      if (m && d.source === "trending" && !/s/.test(d.title.trim()) && !(d.year && String(m.name).includes(d.year))) continue;
      if (m && m.type !== "live" && !seen.has(m.id)) {
        seen.add(m.id);
        out.push(m);
        if (d.overview && !m.plot && !titleInfo.has(m.id)) titleInfo.set(m.id, { overview: d.overview });
      }
    }
    return out;
  }
  function freeHeroSlides(films) {
    const matched = [];
    for (const d of films || []) {
      const m = library.matchTitle(d);
      if (m && m.type !== "live" && m.logo && !matched.some((x) => x.m.id === m.id)) matched.push({ d, m });
    }
    const slides = matched.slice(0, 5).map(({ d, m }) => {
      if (d.overview && !m.plot && !titleInfo.has(m.id)) titleInfo.set(m.id, { overview: d.overview });
      const s = itemSlide(m, "Nieuwe film in je playlist");
      return __spreadProps(__spreadValues({}, s), { key: d.id, title: d.title, meta: [d.year, d.genre].filter(Boolean), overview: m.plot || d.overview, poster: m.logo });
    });
    for (const s of localHeroSlides()) if (slides.length < 5 && !slides.some((x) => x.key === s.key || x.title === s.title)) slides.push(s);
    return slides;
  }
  function newestInPlaylist() {
    var _a;
    const movies = library.content.movies;
    if (((_a = library.activeSource) == null ? void 0 : _a.kind) === "xtream") {
      return movies.filter((m) => Number.isFinite(m.xid)).sort((a, b) => b.xid - a.xid).slice(0, 40);
    }
    return movies.slice(-40).reverse();
  }
  function bestRatedInPlaylist() {
    var _a;
    const out = [];
    for (const i of [...library.content.movies, ...library.content.series]) {
      const r = parseFloat(String((_a = i.rating) != null ? _a : "").replace(",", "."));
      if (Number.isFinite(r) && r > 0) out.push({ i, r });
    }
    out.sort((a, b) => b.r - a.r || (Number(b.i.xid) || 0) - (Number(a.i.xid) || 0));
    return out.slice(0, 40).map((x) => x.i);
  }
  function discoverDetail(root, d) {
    const match = library.matchTitle(d);
    const isSerie = d.kind === "tv";
    const pseudo = {
      id: "discover-" + d.id,
      type: isSerie ? "series" : "movie",
      name: d.title,
      logo: match && match.type !== "live" ? match.logo : null,
      year: d.year,
      rating: d.rating > 0 ? d.rating : null,
      group: d.genre,
      plot: d.overview || "Geen beschrijving beschikbaar."
    };
    const actions = h("div", { class: "actions detail-actions" });
    let extra;
    if (match) {
      if (match.type === "movie") {
        const pos = library.resumePosition(match.id);
        const req = () => {
          const r = library.requestFor(match);
          if (!r.year && d.year) r.year = d.year;
          return r;
        };
        actions.append(
          h("button", { class: "btn primary lg", onclick: () => play(req()) }, icon("play"), pos != null ? "Verder kijken (".concat(formatTime(pos), ")") : "Afspelen"),
          h("button", { class: "btn glass lg", onclick: () => openDetail(match) }, icon("info"), "Details"),
          castButton(req)
        );
      } else {
        actions.append(
          h("button", { class: "btn primary lg", onclick: () => openDetail(match) }, icon("list"), "Afleveringen"),
          h("button", { class: "btn glass lg", onclick: () => openDetail(match) }, icon("info"), "Details")
        );
      }
      extra = h("p", { class: "discover-match" }, h("span", { class: "badge static" }, icon("check"), "In je playlist"), h("span", { class: "faint", text: 'als "'.concat(match.name, '"') }));
    } else {
      actions.append(h("button", { class: "btn primary lg", onclick: () => {
        ui2.searchQuery = d.title;
        switchTab("search");
      } }, icon("search"), "Zoeken in playlist"));
      extra = h("p", { class: "faint", text: "Deze titel staat niet (onder deze naam) in je playlist." });
    }
    const notes = h(
      "div",
      { class: "discover-notes" },
      isSerie && d.subtitle ? h("p", { class: "faint", text: "Vandaag op tv of streaming: aflevering ".concat(d.subtitle) }) : null,
      extra,
      sourcesAttribution([d.source])
    );
    root.append(detailHero(pseudo, actions, notes, { cover: titleArt(d, match) }));
  }
  function creditLine(source) {
    return h("div", { class: "row-credit" }, CREDITS[source]());
  }
  function extLink(href, text2) {
    if (isTV()) return h("span", { text: text2 });
    return h("a", { href, target: "_blank", rel: "noopener noreferrer", text: text2 });
  }
  var CREDITS = {
    trending: () => h(
      "span",
      {},
      "Trends: paginaweergaven van ",
      extLink("https://wikimedia.org/api/rest_v1/", "Wikipedia"),
      " (Wikimedia, ",
      extLink("https://creativecommons.org/publicdomain/zero/1.0/", "CC0"),
      ")."
    ),
    wikidata: () => h(
      "span",
      {},
      "Filmgegevens: ",
      extLink("https://www.wikidata.org", "Wikidata"),
      " (",
      extLink("https://creativecommons.org/publicdomain/zero/1.0/", "CC0"),
      ")."
    ),
    tvmaze: () => h(
      "span",
      {},
      "Seriegegevens: ",
      extLink("https://www.tvmaze.com", "TVmaze.com"),
      ", ",
      extLink("https://creativecommons.org/licenses/by-sa/4.0/", "CC BY-SA 4.0"),
      "."
    ),
    opensubs: () => h("span", {}, "Ondertitels van ", extLink("https://www.opensubtitles.com", "OpenSubtitles.com"), ".")
  };
  function sourcesAttribution(keys) {
    const list = keys.filter((k) => CREDITS[k]);
    if (!list.length) return null;
    return h("div", { class: "attribution sources" }, list.map((k) => h("div", { class: "credit", dataset: { source: k } }, CREDITS[k]())));
  }
  function discoverScreen(root) {
    const surprise = h(
      "button",
      { class: "btn glass surprise-btn", onclick: () => {
        const p = discoverPool("all");
        if (p.length) openDetail(p[Math.floor(Math.random() * p.length)]);
      } },
      icon("shuffle"),
      "Verras me"
    );
    root.append(pageHead("Ontdek", "Wat nu populair en nieuw is in je playlist, tips op basis van wat je kijkt, en eindeloos verder bladeren.", surprise));
    for (const s of becauseYouWatched()) {
      root.append(row(s.title, s.items, (i) => card(i), { more: () => {
        ui2.gridGroup[s.type] = s.group;
        switchTab(s.type);
      } }));
    }
    const slots = {};
    for (const k of ["trending", "tvmaze", "wikidata"]) {
      slots[k] = h("div", { class: "free-slot", dataset: { source: k } }, rowSkeleton(FREE_TITLES[k]));
      root.append(slots[k]);
    }
    const newest = newestInPlaylist();
    if (newest.length) root.append(row("Nieuw in je playlist", newest, (i) => card(i)));
    const best = bestRatedInPlaylist();
    if (best.length) root.append(row("Best beoordeeld in je playlist", best, (i) => card(i)));
    root.append(endlessDiscover());
    const footer = h("div", { class: "free-footer" });
    root.append(footer);
    const shown = /* @__PURE__ */ new Set();
    const draw = (k, r) => {
      var _a;
      if (!slots[k].isConnected) return;
      const items = inPlaylist(r);
      if (items.length >= MIN_FREE) {
        slots[k].replaceChildren(row(FREE_TITLES[k], items.slice(0, 60), (i) => card(i)));
        shown.add(k);
      } else if ((_a = r == null ? void 0 : r.items) == null ? void 0 : _a.length) {
        slots[k].replaceChildren("");
        shown.add(k);
      } else {
        slots[k].replaceChildren(h("p", { class: "faint row-note free-failed", dataset: { source: k }, text: "Kon ".concat(SOURCE_NAME[k], " niet laden.") }));
        shown.delete(k);
      }
      footer.replaceChildren(sourcesAttribution(FREE_SOURCES.filter((x) => shown.has(x))) || "");
    };
    for (const k of FREE_SOURCES) {
      const ready = freeSources.peekSource(k);
      if (ready == null ? void 0 : ready.items) later(() => draw(k, ready));
      if (!ready || ready.error || ready.old) freeSources.get(k, { retryFailed: true }).then((r) => draw(k, r), () => draw(k, null));
    }
  }
  var poolCache = null;
  function discoverPool(kind) {
    const key = [library.activeId, library.content.movies.length, library.content.series.length, kind, today()].join("|");
    if (poolCache && poolCache.key === key) return poolCache.list;
    const out = [];
    const types = kind === "movie" ? ["movie"] : kind === "series" ? ["series"] : ["movie", "series"];
    for (const t of types) {
      const cats = library.categories(t);
      for (const g of cats.groups) for (const i of cats.itemsByGroup.get(g.name) || []) if (i.logo) out.push(i);
    }
    let seed = 0;
    for (let c = 0; c < key.length; c++) seed = seed * 31 + key.charCodeAt(c) >>> 0;
    const rnd = () => {
      seed = seed * 1664525 + 1013904223 >>> 0;
      return seed / 4294967296;
    };
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      const x = out[i];
      out[i] = out[j];
      out[j] = x;
    }
    poolCache = { key, list: out };
    return out;
  }
  function becauseYouWatched() {
    const seeds = [];
    const add = (item, verb) => {
      if (item && (item.type === "movie" || item.type === "series") && item.group && !seeds.some((s) => s.item.id === item.id)) seeds.push({ item, verb });
    };
    for (const e of library.history.slice(0, 15)) {
      add(String(e.id).startsWith("ep-") ? library.seriesForTitle(e.title) : library.findItem(e.id), "keek");
    }
    for (const f of library.favorites) add(library.findItem(f.id), "in je lijst zette");
    const watched = new Set(library.history.map((x) => x.id));
    const rows = [];
    const used = /* @__PURE__ */ new Set();
    for (const { item, verb } of seeds) {
      if (rows.length >= 2) break;
      const type = item.type;
      const cats = library.categories(type);
      const g = cats.groups.find((x) => x.name === item.group || Array.isArray(x.members) && x.members.includes(item.group));
      if (!g || used.has(type + "|" + g.name)) continue;
      const items = (cats.itemsByGroup.get(g.name) || []).filter((i) => i.id !== item.id && !watched.has(i.id));
      const list = [...items.filter((i) => i.logo), ...items.filter((i) => !i.logo)].slice(0, 24);
      if (list.length < 4) continue;
      used.add(type + "|" + g.name);
      rows.push({ title: "Omdat je ".concat(item.name, " ").concat(verb), items: list, type, group: g.name });
    }
    return rows;
  }
  function endlessDiscover() {
    const BATCH = 30;
    const MAX = isTV() ? 600 : 1500;
    let kind = "all", count = 0, pos = 0, seen = /* @__PURE__ */ new Map();
    const grid = h("div", { class: "grid endless-grid" });
    const more = h("button", { class: "btn glass endless-more", onclick: () => fill() }, "Meer laden");
    const note = h("p", { class: "faint endless-done", hidden: true });
    const end = h("div", { class: "endless-end" }, more, note);
    const chips = [["all", "Alles"], ["movie", "Films"], ["series", "Series"]].map(([k, label]) => h("button", {
      class: "chip" + (k === kind ? " active" : ""),
      role: "tab",
      "aria-selected": k === kind ? "true" : "false",
      dataset: { kind: k },
      onclick: () => {
        if (kind === k) return;
        kind = k;
        for (const c of chips) {
          const on = c.dataset.kind === k;
          c.classList.toggle("active", on);
          c.setAttribute("aria-selected", on ? "true" : "false");
        }
        grid.replaceChildren();
        count = 0;
        pos = 0;
        seen = /* @__PURE__ */ new Map();
        fill();
      }
    }, label));
    function fill() {
      const pool = discoverPool(kind);
      const limit = Math.min(pool.length, MAX);
      let added = 0;
      while (added < BATCH && count < limit && pos < pool.length) {
        const i = pool[pos++];
        if (!library.dedupe([i], seen).length) continue;
        grid.append(card(i));
        count++;
        added++;
      }
      const done = count >= limit || pos >= pool.length;
      more.hidden = done;
      note.hidden = !done;
      note.textContent = pool.length ? "Dat was het voor vandaag. Morgen staat hier een nieuwe mix." : "Geen films of series met een poster in je playlist.";
    }
    const section = h(
      "section",
      { class: "endless" },
      h("div", { class: "row-head" }, h("h2", { text: "Blijf ontdekken" })),
      h("div", { class: "chip-bar endless-chips", role: "tablist", "aria-label": "Soort" }, chips),
      grid,
      end
    );
    fill();
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        if (!section.isConnected || more.hidden || !entries.some((e) => e.isIntersecting)) return;
        fill();
        io.unobserve(end);
        requestAnimationFrame(() => {
          if (section.isConnected) io.observe(end);
        });
      }, { rootMargin: "900px 0px" });
      io.observe(end);
      cleanups.push(() => io.disconnect());
    }
    return section;
  }
  function drawHero(wrap, slides) {
    var _a;
    (_a = wrap._stop) == null ? void 0 : _a.call(wrap);
    wrap.replaceChildren();
    if (!slides.length) {
      wrap.append(brandHero());
      return;
    }
    const hero = h("section", { class: "hero", "aria-roledescription": "carrousel", "aria-label": "Uitgelicht" });
    const slideEls = slides.map(heroSlide);
    const dots = h("div", { class: "hero-dots" });
    if (slides.length > 1) slides.forEach((s, i) => dots.append(h("button", { class: "hero-dot", "aria-label": "Toon ".concat(s.title), tabindex: "-1", onclick: () => go(i, true) }, h("i"))));
    hero.append(...slideEls, dots);
    let idx = 0, timer = null;
    function go(i, user) {
      var _a2;
      idx = (i + slides.length) % slides.length;
      slideEls.forEach((el, j) => {
        el.classList.toggle("active", j === idx);
        el.inert = j !== idx;
      });
      [...dots.children].forEach((d, j) => {
        d.classList.toggle("active", j === idx);
      });
      const active = (_a2 = dots.children[idx]) == null ? void 0 : _a2.firstChild;
      if (active) {
        active.style.animation = "none";
        void active.offsetWidth;
        active.style.animation = "";
      }
      if (user) restart();
    }
    function restart() {
      clearInterval(timer);
      if (slides.length > 1) timer = setInterval(() => {
        if (!hero.classList.contains("paused") && !document.hidden) go(idx + 1);
      }, 8e3);
    }
    const pause = (on) => hero.classList.toggle("paused", on);
    hero.addEventListener("mouseenter", () => pause(true));
    hero.addEventListener("mouseleave", () => {
      if (!hero.contains(document.activeElement)) pause(false);
    });
    hero.addEventListener("focusin", () => pause(true));
    hero.addEventListener("focusout", (e) => {
      if (!hero.contains(e.relatedTarget) && !hero.matches(":hover")) pause(false);
    });
    go(0);
    restart();
    wrap._stop = () => clearInterval(timer);
    cleanups.push(() => {
      var _a2;
      return (_a2 = wrap._stop) == null ? void 0 : _a2.call(wrap);
    });
    wrap.append(hero);
  }
  function heroSlide(s) {
    var _a;
    const bg = h("div", { class: "hero-bg" });
    if (s.backdrop) bg.append(bgImage(s.backdrop, () => {
      bg.classList.add("glow-only");
    }));
    else if (s.poster) {
      bg.classList.add("blurred");
      bg.append(bgImage(s.poster, () => bg.classList.add("glow-only")));
    } else bg.classList.add("glow-only");
    let side = null;
    if (!s.backdrop && s.poster) side = h("div", { class: "hero-poster" }, image(s.poster, s.title, "movie"));
    else if (!s.backdrop && s.logo) side = h("div", { class: "hero-logo" }, image(s.logo, s.title, "live"));
    const actions = h(
      "div",
      { class: "hero-actions" },
      s.play ? h("button", { class: "btn primary lg", onclick: s.play }, icon(s.playLabel === "Afleveringen" ? "list" : "play"), s.playLabel || "Afspelen") : null,
      s.info ? h("button", { class: "btn glass lg", onclick: s.info }, icon("info"), "Meer info") : null
    );
    return h(
      "article",
      { class: "hero-slide" },
      bg,
      h("div", { class: "hero-shade" }),
      h(
        "div",
        { class: "hero-inner" },
        h(
          "div",
          { class: "hero-content" },
          h("div", { class: "eyebrow" }, s.eyebrow === "Live" ? h("span", { class: "live-pill static" }, h("i"), "LIVE") : h("span", { text: s.eyebrow })),
          h("h1", { class: "hero-title", text: s.title }),
          ((_a = s.meta) == null ? void 0 : _a.length) ? h("div", { class: "chips" }, s.meta.map((m) => h("span", { class: "chip-meta", text: m }))) : null,
          s.progress != null ? h("div", { class: "hero-progress" }, progressBar(s.progress)) : null,
          s.overview ? h("p", { class: "hero-overview", text: s.overview }) : null,
          actions
        ),
        side
      )
    );
  }
  function brandHero() {
    var _a;
    return h(
      "section",
      { class: "hero brand-hero" },
      h("div", { class: "hero-bg glow-only" }),
      h("div", { class: "hero-shade" }),
      h("div", { class: "hero-inner" }, h(
        "div",
        { class: "hero-content" },
        h("div", { class: "eyebrow", text: "Welkom, ".concat(((_a = state.profile) == null ? void 0 : _a.name) || "") }),
        h("h1", { class: "hero-title" }, "Alles wat je kijkt, ", h("span", { class: "grad-text", text: "op één plek." })),
        h("p", { class: "hero-overview", text: "Live tv, films en series uit je eigen playlist." }),
        h(
          "div",
          { class: "hero-actions" },
          library.content.live.length ? h("button", { class: "btn primary lg", onclick: () => switchTab("live") }, icon("tv"), "Live tv") : null,
          h("button", { class: "btn glass lg", onclick: () => switchTab("settings") }, icon("settings"), "Instellingen")
        )
      ))
    );
  }
  function liveScreen(root) {
    var _a;
    const cats = library.categories("live");
    if (!cats.all.length) {
      root.append(pageHead("Live tv"), library.isLoading ? liveSkeleton() : emptyState("tv", "Geen zenders", "Deze playlist bevat geen live-tv."));
      return;
    }
    if (!cats.groups.length) {
      root.append(pageHead("Live tv"), allHiddenState("live"));
      return;
    }
    const RECENT = "__zenvio_recent__";
    const hasRecent = () => library.recent.length > 0;
    const visible = new Set(cats.groups.map((g) => g.name));
    if (hasRecent()) visible.add(RECENT);
    if (!ui2.liveGroup || !visible.has(ui2.liveGroup)) ui2.liveGroup = hasRecent() ? RECENT : cats.groups[0].name;
    const groups = h("aside", { class: "groups", "aria-label": "Categorieën" });
    const filter = h("input", { class: "input group-filter", type: "search", placeholder: "Categorie zoeken…", "aria-label": "Categorie zoeken" });
    const groupList = h("div", { class: "group-list" });
    groups.append(h("div", { class: "groups-head" }, h("span", {}, "Categorieën ", h("span", { class: "count", text: cats.groups.length })), manageButton("live", { compact: true })), filter, groupList);
    const channels = h("div", { class: "channels" });
    const groupTitle = h("h2", {});
    const groupCount = h("span", { class: "muted" });
    const nowClock = h("span", { class: "clock", text: clock(/* @__PURE__ */ new Date()) });
    const panel = h(
      "section",
      { class: "channels-panel" },
      h(
        "div",
        { class: "channels-head" },
        h("div", { class: "ch-head-title" }, h("span", { class: "live-pill static" }, h("i"), "LIVE"), groupTitle, groupCount),
        h("div", { class: "epg-legend" }, h("span", { text: "Nu" }), h("span", { text: "Straks" }), nowClock)
      ),
      channels
    );
    const drawGroups = () => {
      const q = filter.value.trim().toLocaleLowerCase("nl");
      const recentBtn = hasRecent() && (!q || "recent bekeken".includes(q)) ? [h(
        "button",
        { class: "group-btn recent" + (ui2.liveGroup === RECENT ? " active" : ""), onclick: () => {
          ui2.liveGroup = RECENT;
          drawGroups();
          drawChannels();
        } },
        h("span", { class: "gname", text: "Recent bekeken" }),
        h("span", { class: "count", text: library.recent.length })
      )] : [];
      groupList.replaceChildren(...recentBtn, ...cats.groups.filter((g) => !q || g.name.toLocaleLowerCase("nl").includes(q)).map((g) => h(
        "button",
        { class: "group-btn" + (g.name === ui2.liveGroup ? " active" : ""), title: g.members.length > 1 ? g.members.join("\n") : null, onclick: () => {
          ui2.liveGroup = g.name;
          drawGroups();
          drawChannels();
        } },
        h("span", { class: "gname", text: g.name }),
        h("span", { class: "count", text: g.count })
      )));
    };
    filter.addEventListener("input", debounce(drawGroups, 120));
    let rowObserver = null;
    const drawChannels = () => {
      rowObserver == null ? void 0 : rowObserver.disconnect();
      channels.replaceChildren();
      channels.scrollTop = 0;
      liveRows = /* @__PURE__ */ new Map();
      const scrollRoot = getComputedStyle(channels).overflowY === "visible" ? null : channels;
      const list = ui2.liveGroup === RECENT ? library.recent : cats.itemsByGroup.get(ui2.liveGroup) || [];
      groupTitle.textContent = ui2.liveGroup === RECENT ? "Recent bekeken" : ui2.liveGroup;
      groupCount.textContent = "".concat(list.length, " ").concat(list.length === 1 ? "zender" : "zenders");
      rowObserver = new IntersectionObserver((entries) => {
        for (const e of entries) if (e.isIntersecting) {
          library.loadEPGIfNeeded(e.target._item);
          rowObserver.unobserve(e.target);
        }
      }, { root: scrollRoot, rootMargin: "200px" });
      const wrap = h("div", { class: "channel-list" });
      channels.append(wrap);
      let n = 0;
      chunked(wrap, list, (item) => {
        const r = channelRow(item, ++n);
        rowObserver.observe(r);
        return r;
      }, { chunk: 80, root: scrollRoot });
    };
    cleanups.push(() => rowObserver == null ? void 0 : rowObserver.disconnect());
    root.append(h("div", { class: "live" }, groups, panel));
    drawGroups();
    drawChannels();
    (_a = groupList.querySelector(".group-btn.active")) == null ? void 0 : _a.scrollIntoView({ block: "nearest" });
    const timer = setInterval(() => {
      nowClock.textContent = clock(/* @__PURE__ */ new Date());
      for (const { row: r, item } of liveRows.values()) fillEPG(r, item);
    }, 6e4);
    cleanups.push(() => clearInterval(timer));
  }
  function liveSkeleton() {
    return h(
      "div",
      { class: "live" },
      h("aside", { class: "groups" }, Array.from({ length: 10 }, () => h("div", { class: "skel line", style: "margin:12px 8px" }))),
      h("section", { class: "channels-panel" }, h("div", { class: "channels" }, Array.from({ length: 7 }, () => h("div", { class: "channel skel-row" }, h("div", { class: "skel ch-logo" }), h("div", { class: "skel line" }), h("div", { class: "skel line" })))))
    );
  }
  function channelRow(item, number) {
    const epg = h("div", { class: "ch-epg" });
    const r = h(
      "div",
      {
        class: "channel",
        role: "button",
        tabindex: "0",
        title: item.name,
        onclick: () => playLive(item),
        onkeydown: (e) => {
          if (e.target === r && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            playLive(item);
          }
        }
      },
      h("div", { class: "ch-num", text: number }),
      h("div", { class: "ch-logo" }, image(item.logo, item.name, "live")),
      h("div", { class: "ch-name" }, h("div", { class: "name", text: item.name }), h("div", { class: "ch-play" }, icon("play"), "Afspelen")),
      epg,
      favButton(item)
    );
    r._item = item;
    liveRows.set(item.id, { row: r, item });
    fillEPG(r, item);
    return r;
  }
  function fillEPG(r, item) {
    const info = library.nowNext(item);
    const slot = r.querySelector(".ch-epg");
    const now = info.now;
    const next = info.next;
    const pct = now ? Math.min(Math.max((Date.now() - now.start) / Math.max(now.end - now.start, 1), 0), 1) * 100 : 0;
    slot.replaceChildren(
      now ? h(
        "div",
        { class: "epg-cell now" },
        h("div", { class: "epg-fill", style: "width:".concat(pct.toFixed(1), "%") }),
        h("span", { class: "epg-time", text: "".concat(clock(new Date(now.start)), " – ").concat(clock(new Date(now.end))) }),
        h("span", { class: "epg-title", text: now.title || "Programma" })
      ) : h("div", { class: "epg-cell empty" }, h("span", { class: "epg-title", text: "Geen programma-informatie" })),
      next ? h("div", { class: "epg-cell next" }, h("span", { class: "epg-time", text: clock(new Date(next.start)) }), h("span", { class: "epg-title", text: next.title || "Programma" })) : h("div", { class: "epg-cell next empty" })
    );
  }
  function onEPG(id) {
    if (!liveRows.size) return;
    if (id && liveRows.has(id)) {
      const { row: r, item } = liveRows.get(id);
      fillEPG(r, item);
      return;
    }
    for (const { row: r, item } of liveRows.values()) fillEPG(r, item);
  }
  function gridScreen(type) {
    const cats = library.categories(type);
    const title = type === "movie" ? "Films" : "Series";
    const label = type === "movie" ? "films" : "series";
    const total = type === "movie" ? library.content.movies.length : library.content.series.length;
    if (!cats.all.length) {
      viewEl.append(pageHead(title));
      viewEl.append(library.isLoading ? gridSkeleton() : emptyState(type === "movie" ? "film" : "series", type === "movie" ? "Geen films" : "Geen series", "Deze playlist bevat geen ".concat(label, ".")));
      return;
    }
    if (!cats.groups.length) {
      viewEl.append(pageHead(title), allHiddenState(type));
      return;
    }
    const visible = new Set(cats.groups.map((g) => g.name));
    if (!ui2.gridGroup[type] || !visible.has(ui2.gridGroup[type])) ui2.gridGroup[type] = cats.groups[0].name;
    const bar = h("div", { class: "chip-bar", role: "tablist", "aria-label": "Categorieën" });
    const gridWrap = h("div");
    const drawBar2 = () => bar.replaceChildren(...cats.groups.map((g) => h(
      "button",
      {
        class: "chip" + (g.name === ui2.gridGroup[type] ? " active" : ""),
        role: "tab",
        "aria-selected": g.name === ui2.gridGroup[type] ? "true" : "false",
        title: g.members.length > 1 ? g.members.join("\n") : null,
        onclick: () => {
          ui2.gridGroup[type] = g.name;
          drawBar2();
          drawGrid();
        }
      },
      g.name,
      h("span", { class: "count", text: g.count })
    )));
    let gridCleanupStart = 0;
    const drawGrid = () => {
      for (const c of cleanups.splice(gridCleanupStart)) c();
      gridWrap.replaceChildren();
      const grid = h("div", { class: "grid" });
      gridWrap.append(grid);
      chunked(grid, library.dedupe(cats.itemsByGroup.get(ui2.gridGroup[type]) || []), (item) => card(item), { chunk: 120 });
    };
    viewEl.append(pageHead(title, "".concat(total.toLocaleString("nl-NL"), " ").concat(label, " in ").concat(cats.groups.length, " categorieën")), h("div", { class: "chip-bar-wrap" }, manageButton(type), bar), gridWrap);
    drawBar2();
    gridCleanupStart = cleanups.length;
    drawGrid();
    const active = bar.querySelector(".chip.active");
    if (active) bar.scrollLeft = active.offsetLeft - bar.clientWidth / 2 + active.clientWidth / 2;
  }
  function allHiddenState(type) {
    return emptyState(
      "eyeOff",
      "Alle categorieën zijn verborgen",
      "Zet categorieën weer aan om hier iets te zien. Zoeken vindt de titels wel.",
      h("button", { class: "btn primary", onclick: () => openCategoryPanel(type) }, icon("sliders"), "Categorieën beheren")
    );
  }
  function openDetail(item) {
    if (!mainEl) return;
    closeMenus();
    if (!detailEl) ui2.savedScroll = window.scrollY;
    closeDetail(false);
    viewEl.querySelectorAll(".hero-wrap").forEach((w) => {
      var _a;
      return (_a = w._stop) == null ? void 0 : _a.call(w);
    });
    ui2.detail = item;
    viewEl.hidden = true;
    detailEl = h("div", { class: "detail-view" });
    mainEl.append(detailEl);
    document.body.classList.add("hero-page");
    drawDetail();
    window.scrollTo(0, 0);
  }
  function drawDetail() {
    if (!detailEl || !ui2.detail) return;
    const item = ui2.detail;
    detailEl.replaceChildren();
    if (item.type === "discover") discoverDetail(detailEl, item.d);
    else if (item.type === "series") seriesDetail(detailEl, item);
    else movieDetail(detailEl, item);
    setTimeout(() => {
      var _a;
      return (_a = detailEl == null ? void 0 : detailEl.querySelector(".detail-actions .btn")) == null ? void 0 : _a.focus({ preventScroll: true });
    }, 0);
  }
  function closeDetail(restore) {
    if (!detailEl) return;
    detailEl.remove();
    detailEl = null;
    ui2.detail = null;
    viewEl.hidden = false;
    document.body.classList.toggle("hero-page", ui2.tab === "home");
    if (restore) {
      if (ui2.tab === "home") renderView();
      window.scrollTo(0, ui2.savedScroll);
    }
  }
  function detailHero(item, actions, extra, { cover = null } = {}) {
    const art = titleInfo.get(item.id);
    const bg = h("div", { class: "detail-bg" });
    if (item.logo) {
      bg.classList.add("blurred");
      bg.append(bgImage(item.logo, () => bg.classList.add("glow-only")));
    } else bg.classList.add("glow-only");
    const meta = [typeLabel(item.type), item.year, ratingText(item.rating), item.group].filter(Boolean);
    const plot = item.plot || (art == null ? void 0 : art.overview);
    return h(
      "section",
      { class: "detail-hero" },
      bg,
      h("div", { class: "detail-shade" }),
      h(
        "div",
        { class: "detail-inner" },
        h("button", { class: "back-btn", onclick: () => closeDetail(true) }, icon("back"), "Terug"),
        h(
          "div",
          { class: "detail-grid" },
          h("div", { class: "detail-cover" }, cover || image(item.logo, item.name, item.type)),
          h(
            "div",
            { class: "detail-info" },
            h("h1", { class: "detail-title", text: item.name }),
            h("div", { class: "chips" }, meta.map((m, i) => h("span", { class: "chip-meta" + (i === 0 ? " accent" : ""), text: m }))),
            plot ? h("p", { class: "plot", text: plot }) : null,
            actions,
            extra || null
          )
        )
      )
    );
  }
  var VERSION_LANG = {
    NL: "Nederlands",
    EN: "Engels",
    DE: "Duits",
    FR: "Frans",
    ES: "Spaans",
    IT: "Italiaans",
    TR: "Turks",
    AR: "Arabisch",
    IR: "Perzisch",
    FA: "Perzisch",
    PL: "Pools",
    PT: "Portugees",
    BE: "Vlaams",
    VL: "Vlaams",
    HI: "Hindi",
    RU: "Russisch"
  };
  var VERSION_PROVIDER = {
    "A+": "Apple TV+",
    ATV: "Apple TV+",
    "D+": "Disney+",
    DSNP: "Disney+",
    "P+": "Paramount+",
    PMNT: "Paramount+",
    NF: "Netflix",
    NFLX: "Netflix",
    AMZ: "Prime Video",
    PV: "Prime Video",
    PRIME: "Prime Video",
    HBO: "HBO Max",
    MAX: "HBO Max",
    SHWT: "Showtime",
    SKY: "Sky",
    HULU: "Hulu",
    VDL: "Videoland",
    PCK: "Peacock",
    STARZ: "Starz",
    DWA: "DreamWorks",
    SS: "SkyShowtime"
  };
  var GROUP_PROVIDER = [
    [/NETFLIX/i, "Netflix"],
    [/DISNEY/i, "Disney+"],
    [/APPLE/i, "Apple TV+"],
    [/PRIME|AMAZON/i, "Prime Video"],
    [/HBO|\bMAX\b/i, "HBO Max"],
    [/VIDEOLAND/i, "Videoland"],
    [/PARAMOUNT/i, "Paramount+"],
    [/SKYSHOWTIME/i, "SkyShowtime"],
    [/SHOWTIME/i, "Showtime"],
    [/HULU/i, "Hulu"],
    [/PEACOCK/i, "Peacock"],
    [/NPO/i, "NPO"],
    [/PATHE|PATHÉ/i, "Pathé Thuis"]
  ];
  var SUP = {
    "⁰": "0",
    "¹": "1",
    "²": "2",
    "³": "3",
    "⁴": "4",
    "⁵": "5",
    "⁶": "6",
    "⁷": "7",
    "⁸": "8",
    "⁹": "9",
    "ᴷ": "K",
    "ᴾ": "P",
    "ᵖ": "P",
    "ᴴ": "H",
    "ᴰ": "D",
    "ᵁ": "U",
    "ᴿ": "R",
    "ᴬ": "A",
    "ᵂ": "W",
    "ᶠ": "F",
    "ˢ": "S",
    "ᴱ": "E",
    "ᴺ": "N",
    "ᴼ": "O",
    "ᴸ": "L",
    "ᴮ": "B",
    "ʸ": "Y",
    "ᴵ": "I",
    "ᴳ": "G",
    "ᵀ": "T",
    "ᴹ": "M",
    "ᶜ": "C",
    "ʰ": "H",
    "ᵃ": "A",
    "ᵈ": "D"
  };
  var unsup = (t) => String(t || "").replace(/[⁰¹²³⁴-⁹ᴬ-ᵡᶜᶠʰ-˿]/g, (c) => SUP[c] || c).replace(/\s+/g, " ").trim();
  function versionInfo(v) {
    var _a;
    const tags = (library.versionLabel(v) || "").split(" · ").flatMap((t) => t.split(/\s+/)).filter(Boolean);
    const text2 = unsup(v.name + " " + (v.group || ""));
    const quality = /\b(?:4K|UHD|2160P?|3840P?)\b/i.test(text2) ? "4K" : /\b(?:FHD|1080P?)\b/i.test(text2) ? "Full HD" : /\b(?:HD|720P?)\b/i.test(text2) ? "HD" : "";
    let lang = "", provider = "";
    for (const t of tags) {
      const T = t.toUpperCase();
      if (!lang && VERSION_LANG[T]) lang = VERSION_LANG[T];
      if (!provider && VERSION_PROVIDER[T]) provider = VERSION_PROVIDER[T];
    }
    if (!lang) {
      const m = /^[^A-Za-z]*([A-Z]{2})(?=$|[^A-Za-z])/.exec(unsup(v.group || ""));
      if (m && VERSION_LANG[m[1]]) lang = VERSION_LANG[m[1]];
    }
    if (!provider) {
      for (const [re, name] of GROUP_PROVIDER) if (re.test(v.group || "") || re.test(v.name)) {
        provider = name;
        break;
      }
    }
    const ext = (/\.([a-z0-9]{2,4})(?:$|\?)/i.exec(v.url || "") || [])[1];
    const rating = parseFloat(String((_a = v.rating) != null ? _a : "").replace(",", "."));
    const extras = [];
    if (/BLU-?RAY/i.test(text2)) extras.push("Blu-ray");
    if (/DOLBY|ATMOS/i.test(text2)) extras.push("Dolby");
    if (/MULTI-?SUB/i.test(text2)) extras.push("Meer ondertitels");
    const label = [quality, lang, provider, ...extras].filter(Boolean).join(" · ") || library.versionLabel(v) || "Standaard";
    const details = [unsup(v.group), ext ? ext.toUpperCase() : "", rating > 0 ? "★ " + rating.toFixed(1) : ""].filter(Boolean);
    return { quality, lang, provider, label, details };
  }
  function sortedVersions(item) {
    const q = { "4K": 0, "Full HD": 1, HD: 2, "": 3 };
    const l = (x) => x === "Nederlands" ? 0 : x === "Engels" ? 1 : 2;
    return library.versionsOf(item).map((v, i) => ({ v, i, info: versionInfo(v) })).sort((a, b) => l(a.info.lang) - l(b.info.lang) || q[a.info.quality] - q[b.info.quality] || a.i - b.i);
  }
  function playMovie(item) {
    const list = sortedVersions(item);
    if (list.length < 2) {
      play(library.requestFor(item));
      return;
    }
    let m = null;
    const btns = list.map(({ v, info }) => {
      const pos = library.resumePosition(v.id);
      return h(
        "button",
        { class: "version-opt" + (v.id === item.id ? " current" : ""), onclick: () => {
          m.close();
          play(library.requestFor(v));
        } },
        h("span", { class: "version-main" }, info.label, pos != null ? h("span", { class: "version-resume", text: "Verder vanaf " + formatTime(pos) }) : null),
        h("span", { class: "version-sub faint", text: info.details.join(" · ") })
      );
    });
    m = openModal(
      [h("h2", { text: "Kies een versie" }), h("p", { class: "muted", text: item.name }), h("div", { class: "version-list" }, btns)],
      { focus: btns[0] }
    );
  }
  function versionsBlock(item) {
    const list = sortedVersions(item);
    if (list.length < 2) return null;
    const used = /* @__PURE__ */ new Map();
    const chips = list.slice(0, 12).map(({ v, info }) => {
      let label = info.label;
      const n = (used.get(label) || 0) + 1;
      used.set(label, n);
      if (n > 1) label += " (" + n + ")";
      const on = v.id === item.id;
      return h("button", {
        class: "chip" + (on ? " active" : ""),
        "aria-pressed": on ? "true" : "false",
        title: [v.name, ...info.details].join("\n"),
        onclick: () => {
          if (!on) openDetail(v);
        }
      }, label);
    });
    return h("div", { class: "versions" }, h("span", { class: "versions-label faint", text: list.length + " versies" }), h("div", { class: "versions-list" }, chips));
  }
  function movieDetail(root, item) {
    const position = library.resumePosition(item.id);
    const actions = h("div", { class: "actions detail-actions" });
    if (position != null) {
      actions.append(
        h("button", { class: "btn primary lg", onclick: () => play(library.requestFor(item)) }, icon("play"), "Verder kijken (".concat(formatTime(position), ")")),
        h("button", { class: "btn glass lg", onclick: () => play(library.requestFor(item, true)) }, icon("refresh"), "Vanaf begin")
      );
    } else {
      actions.append(h("button", { class: "btn primary lg", onclick: () => playMovie(item) }, icon("play"), "Afspelen"));
    }
    actions.append(castButton(() => library.requestFor(item)), favButton(item, true));
    const p = library.progress(item.id);
    const prog = p != null ? h("div", { class: "detail-progress" }, progressBar(p), h("span", { class: "faint", text: "".concat(Math.round(p * 100), "% bekeken") })) : null;
    root.append(detailHero(item, actions, h("div", {}, prog, versionsBlock(item))));
  }
  function seriesDetail(root, series) {
    const body = h("div", { class: "detail-body" });
    const actions = h("div", { class: "actions detail-actions" });
    const hero = detailHero(series, actions, versionsBlock(series));
    root.append(hero, body);
    const plotEl = hero.querySelector(".plot");
    const source = library.activeSource;
    if (!source || source.kind !== "xtream" || series.xid == null) {
      if (series.url) {
        const pos = library.resumePosition(series.id);
        actions.append(
          h("button", { class: "btn primary lg", onclick: () => play(library.requestFor(series)) }, icon("play"), pos != null ? "Verder kijken (".concat(formatTime(pos), ")") : "Afspelen"),
          pos != null ? h("button", { class: "btn glass lg", onclick: () => play(library.requestFor(series, true)) }, icon("refresh"), "Vanaf begin") : null,
          castButton(() => library.requestFor(series))
        );
      } else {
        body.append(h("p", { class: "muted", text: "Geen afleveringen gevonden." }));
      }
      actions.append(favButton(series, true));
      return;
    }
    actions.append(favButton(series, true));
    body.append(h("h2", { text: "Afleveringen" }), h("div", { class: "episodes" }, Array.from({ length: 4 }, () => h("div", { class: "episode skel-row" }, h("div", { class: "skel ep-thumb" }), h("div", { class: "skel line" })))));
    const token = {};
    root._token = token;
    library.episodes(series).then((result) => {
      var _a;
      if (root._token !== token || !root.isConnected) return;
      const episodes = result.episodes || [];
      if (!series.plot && result.plot) {
        if (plotEl) plotEl.textContent = result.plot;
        else (_a = hero.querySelector(".chips")) == null ? void 0 : _a.after(h("p", { class: "plot", text: result.plot }));
      }
      body.replaceChildren();
      if (!episodes.length) {
        body.append(emptyState("series", "Geen afleveringen", "Er zijn voor deze serie geen afleveringen gevonden."));
        return;
      }
      const seasons = [...new Set(episodes.map((e) => e.season))].sort((a, b) => a - b);
      const watched = episodes.find((e) => library.progress("ep-" + e.id) != null);
      let season = watched ? watched.season : seasons[0];
      const resume = watched ? h("button", { class: "btn primary lg", onclick: () => play(library.requestForEpisode(watched, series)) }, icon("play"), "Verder: S".concat(watched.season, " A").concat(watched.number)) : h("button", { class: "btn primary lg", onclick: () => play(library.requestForEpisode(episodes[0], series)) }, icon("play"), "Afspelen: S".concat(episodes[0].season, " A").concat(episodes[0].number));
      actions.prepend(resume);
      resume.after(castButton(() => library.requestForEpisode(watched || episodes[0], series)));
      const bar = h("div", { class: "chip-bar" });
      const list = h("div", { class: "episodes" });
      const draw = () => {
        bar.replaceChildren(...seasons.map((n) => h("button", { class: "chip" + (n === season ? " active" : ""), text: "Seizoen ".concat(n), onclick: () => {
          season = n;
          draw();
        } })));
        list.replaceChildren(...episodes.filter((e) => e.season === season).map((e) => episodeRow(e, series)));
      };
      body.append(h("div", { class: "section-head" }, h("h2", { text: "Afleveringen" }), h("span", { class: "muted", text: "".concat(episodes.length, " afleveringen") })), bar, list);
      draw();
    }).catch(() => {
      if (root._token !== token) return;
      body.replaceChildren(h("div", { class: "error-box", text: "Afleveringen konden niet geladen worden." }));
    });
  }
  function episodeRow(ep, series) {
    const key = "ep-" + ep.id;
    const thumb = h("div", { class: "ep-thumb" }, image(ep.image || series.logo, ep.title, "series"), h("span", { class: "play-hover" }, icon("play")));
    const prog = h("div", { class: "ep-progress", dataset: { progressId: key } });
    const extra = h("div", { class: "ep-extra" });
    prog._progressUpdate = () => {
      const p = library.progress(key);
      prog.replaceChildren(p != null ? progressBar(p) : "");
      extra.replaceChildren(p != null ? h("button", { class: "btn glass small", onclick: (e) => {
        e.stopPropagation();
        play(library.requestForEpisode(ep, series, true));
      } }, icon("refresh"), "Vanaf begin") : "");
    };
    thumb.append(prog);
    prog._progressUpdate();
    const r = h(
      "div",
      {
        class: "episode",
        role: "button",
        tabindex: "0",
        onclick: () => play(library.requestForEpisode(ep, series)),
        onkeydown: (e) => {
          if (e.target === r && e.key === "Enter") {
            e.preventDefault();
            play(library.requestForEpisode(ep, series));
          }
        }
      },
      thumb,
      h(
        "div",
        { class: "ep-info" },
        h(
          "div",
          { class: "ep-top" },
          h("span", { class: "ep-num", text: "".concat(ep.number) }),
          h("span", { class: "t", text: ep.title }),
          ep.duration ? h("span", { class: "faint", text: "".concat(Math.round(ep.duration / 60), " min") }) : null
        ),
        ep.plot ? h("div", { class: "p", text: ep.plot }) : null
      ),
      extra
    );
    return r;
  }
  function myListScreen(root) {
    root.append(pageHead("Mijn lijst", "Bewaard door ".concat(state.profile.name)));
    if (!library.history.length && !library.favorites.length) {
      root.append(emptyState(
        "heart",
        "Je lijst is nog leeg",
        'Klik op het hartje of op "Mijn lijst" bij een zender, film of serie om hem toe te voegen. Films en afleveringen die je half hebt gekeken verschijnen hier vanzelf.',
        h("button", { class: "btn primary", onclick: () => switchTab("movie") }, icon("film"), "Films bekijken")
      ));
      return;
    }
    if (library.history.length) root.append(row("Verder kijken", library.history, historyCard));
    for (const [title, type] of [["Zenders", "live"], ["Films", "movie"], ["Series", "series"]]) {
      const items = library.favorites.filter((f) => f.type === type);
      if (!items.length) continue;
      root.append(
        h("div", { class: "section-head" }, h("h2", { text: title }), h("span", { class: "muted", text: items.length })),
        h("div", { class: "grid" + (type === "live" ? " wide-grid" : "") }, items.map((i) => type === "live" ? channelCard(i) : card(i)))
      );
    }
  }
  function searchScreen(root) {
    const input = h("input", { class: "search-input", type: "search", placeholder: "Zoek zenders, films en series", value: ui2.searchQuery, "aria-label": "Zoeken" });
    const results = h("div", { class: "search-results" });
    const run = () => {
      ui2.searchQuery = input.value;
      const q = input.value.trim();
      results.replaceChildren();
      if (q.length < 2) {
        results.append(emptyState("search", "Waar heb je zin in?", "Typ minstens twee tekens om te zoeken in je playlist."));
        return;
      }
      const found = library.search(q);
      if (!found.length) {
        results.append(emptyState("search", "Niets gevonden", 'Geen zenders, films of series met "'.concat(q, '".')));
        return;
      }
      for (const [title, type] of [["Zenders", "live"], ["Films", "movie"], ["Series", "series"]]) {
        const items = library.dedupe(found.filter((i) => i.type === type));
        if (items.length) results.append(
          h("div", { class: "section-head" }, h("h2", { text: title }), h("span", { class: "muted", text: items.length })),
          h("div", { class: "grid" + (type === "live" ? " wide-grid" : "") }, items.map((i) => type === "live" ? channelCard(i) : card(i)))
        );
      }
    };
    input.addEventListener("input", debounce(run, 200));
    root.append(h("div", { class: "search-box" }, icon("search"), input), results);
    run();
    setTimeout(() => input.focus(), 0);
  }
  function syncStatusText() {
    const s = sync.status;
    if (s.state === "syncing") return "Synchroniseren…";
    if (s.state === "error") return "Synchroniseren mislukt: " + (s.message || "onbekende fout");
    if (s.state === "ok" && s.at) return "Gesynchroniseerd om ".concat(clock(s.at));
    return "Nog niet gesynchroniseerd";
  }
  function updateSyncStatus() {
    const el = document.getElementById("sync-status");
    if (!el) return;
    el.textContent = syncStatusText();
    el.className = "sync-status " + sync.status.state;
  }
  function settingsSection(title, iconName, ...children) {
    return h("section", { class: "settings-section" }, h("h2", {}, icon(iconName), title), h("div", { class: "list" }, children));
  }
  function categoriesSettings() {
    if (!library.activeSource) return null;
    const types = ["live", "movie", "series"].filter((t) => library.categories(t).all.length);
    if (!types.length) return null;
    const ic = { live: "tv", movie: "film", series: "series" };
    return settingsSection(
      "Categorieën",
      "sliders",
      types.map((t) => h(
        "div",
        { class: "list-item" },
        h("div", { class: "src-icon" }, icon(ic[t])),
        h("div", { class: "grow" }, h("div", { class: "t", text: TYPE_LABEL[t] }), h("div", { class: "faint", dataset: { catSummary: t }, text: categorySummary(t) })),
        h("button", { class: "btn glass small", "aria-label": "Categorieën van ".concat(TYPE_LABEL[t], " beheren"), onclick: () => openCategoryPanel(t) }, icon("sliders"), "Beheren")
      )),
      h("div", { class: "list-item faint" }, "Per profiel en per playlist (".concat(library.activeSource.name, "). Wordt gesynchroniseerd met je account."))
    );
  }
  function subtitlesSettings() {
    const cur = storedSettings();
    let langs = cur.languages.filter((l) => LANGUAGES.some(([c]) => c === l));
    const field = (label, input) => h("label", { class: "subs-field" }, h("span", { text: label }), input);
    const key = h("input", {
      class: "input",
      type: "password",
      value: cur.apiKey,
      autocomplete: "off",
      spellcheck: "false",
      "aria-label": "OpenSubtitles API-sleutel",
      placeholder: "API-sleutel"
    });
    const user = h("input", { class: "input", type: "text", value: cur.username, autocomplete: "off", spellcheck: "false", autocapitalize: "off", placeholder: "Optioneel", "aria-label": "OpenSubtitles gebruikersnaam" });
    const pass = h("input", { class: "input", type: "password", value: cur.password, autocomplete: "new-password", placeholder: "Optioneel", "aria-label": "OpenSubtitles wachtwoord" });
    const showKey = h("button", { class: "btn glass small", type: "button", text: "Tonen", onclick: () => {
      key.type = key.type === "password" ? "text" : "password";
      showKey.textContent = key.type === "password" ? "Tonen" : "Verbergen";
    } });
    const langBox = h("div", { class: "subs-langs", role: "group", "aria-label": "Voorkeurstalen" });
    const drawLangs = () => {
      langBox.replaceChildren(...LANGUAGES.map(([code, name]) => {
        const i = langs.indexOf(code);
        return h("button", {
          type: "button",
          class: "chip" + (i >= 0 ? " active" : ""),
          "aria-pressed": i >= 0 ? "true" : "false",
          dataset: { lang: code },
          title: i >= 0 ? "Voorkeur ".concat(i + 1, "; klik om weg te halen") : "Klik om toe te voegen",
          onclick: () => {
            var _a;
            langs = i >= 0 ? langs.filter((l) => l !== code) : [...langs, code];
            drawLangs();
            (_a = langBox.querySelector('[data-lang="'.concat(code, '"]'))) == null ? void 0 : _a.focus();
          }
        }, i >= 0 ? h("b", { class: "subs-rank", text: String(i + 1) }) : null, name);
      }));
    };
    drawLangs();
    const form = h(
      "form",
      { class: "subs-settings", onsubmit: (e) => {
        e.preventDefault();
        const prev = state.doc.opensubs && typeof state.doc.opensubs === "object" ? state.doc.opensubs : {};
        state.doc.opensubs = __spreadProps(__spreadValues({}, prev), { apiKey: key.value.trim(), username: user.value.trim(), password: pass.value, languages: langs.length ? langs : ["nl", "en"] });
        if (!langs.length) {
          langs = ["nl", "en"];
          drawLangs();
        }
        state.commit("opensubs");
        toast("Ondertitelinstellingen opgeslagen.");
      } },
      h("p", { class: "muted", style: "margin-top:0", text: "Vul je eigen gratis sleutel in (opensubtitles.com/consumers). Zonder sleutel kun je geen ondertitels zoeken." }),
      field("API-sleutel", h("div", { class: "row" }, key, showKey)),
      h("div", { class: "subs-two" }, field("Gebruikersnaam", user), field("Wachtwoord", pass)),
      h("p", { class: "faint", style: "margin:0", text: "Gratis account: 20 ondertitels per dag in plaats van 5" }),
      h("div", { class: "subs-field" }, h("span", { text: "Voorkeurstalen (volgorde = voorkeur)" }), langBox),
      h("div", {}, h("button", { class: "btn primary small", type: "submit", text: "Opslaan" }))
    );
    return settingsSection("Ondertitels (OpenSubtitles)", "cc", h("div", { class: "list-item" }, h("div", { class: "grow" }, form)));
  }
  function adultFilterSetting() {
    const seg = h("div", { class: "segmented", role: "radiogroup", "aria-label": "18+-inhoud verbergen" });
    const note = h("div", { class: "faint" });
    const draw = () => {
      const on = library.adultFilter();
      note.textContent = "Categorieën voor volwassenen (XXX, 18+, Adult …) worden niet getoond, ook niet bij Zoeken en Ontdek. Alleen op dit apparaat." + (on && library.adultHidden ? " Nu verborgen: ".concat(library.adultHidden.toLocaleString("nl-NL"), " titels/zenders.") : "");
      seg.replaceChildren(...[[true, "Aan"], [false, "Uit"]].map(([v, label]) => h("button", {
        type: "button",
        role: "radio",
        class: on === v ? "active" : "",
        "aria-checked": on === v ? "true" : "false",
        dataset: { adult: v ? "on" : "off" },
        text: label,
        onclick: async () => {
          var _a;
          if (v === on) return;
          if (!v && !await confirmDialog("18+-filter uitzetten?", "Categorieën met inhoud voor volwassenen worden dan weer getoond op dit apparaat.", "Uitzetten")) return;
          library.setAdultFilter(v);
          draw();
          (_a = seg.querySelector('[data-adult="'.concat(v ? "on" : "off", '"]'))) == null ? void 0 : _a.focus();
        }
      })));
    };
    draw();
    return h("div", { class: "list-item", id: "adult-filter-setting" }, h("div", { class: "grow" }, h("div", { class: "t", text: "18+-inhoud verbergen" }), note), seg);
  }
  function autoNextSetting() {
    const seg = h("div", { class: "segmented", role: "radiogroup", "aria-label": "Volgende aflevering automatisch afspelen" });
    const draw = () => {
      const on = library.autoNext();
      seg.replaceChildren(...[[true, "Aan"], [false, "Uit"]].map(([v, label]) => h("button", {
        type: "button",
        role: "radio",
        class: on === v ? "active" : "",
        "aria-checked": on === v ? "true" : "false",
        dataset: { autoNext: v ? "on" : "off" },
        text: label,
        onclick: () => {
          var _a;
          library.setAutoNext(v);
          draw();
          (_a = seg.querySelector('[data-auto-next="'.concat(v ? "on" : "off", '"]'))) == null ? void 0 : _a.focus();
        }
      })));
    };
    draw();
    return h("div", { class: "list-item", id: "auto-next-setting" }, h(
      "div",
      { class: "grow" },
      h("div", { class: "t", text: "Volgende aflevering automatisch afspelen" }),
      h("div", { class: "faint", text: "Start de volgende aflevering na 10 seconden aftellen. Alleen op dit apparaat." })
    ), seg);
  }
  function settingsScreen(root) {
    const c = library.content;
    const p = state.profile;
    let account;
    if (!isConfigured()) {
      account = h("div", { class: "list-item" }, h(
        "div",
        { class: "grow" },
        h("div", { class: "t", text: "Online accounts staan uit: vul config.js in" }),
        h("div", { class: "faint", text: "Vul supabaseUrl en supabaseAnonKey in web/public/js/config.js in om in te loggen en te synchroniseren met je Apple TV. Zie README.md." })
      ));
    } else if (sync.loggedIn) {
      account = [
        h(
          "div",
          { class: "list-item" },
          h("div", { class: "grow" }, h("div", { class: "faint", text: "Ingelogd als" }), h("div", { class: "t", text: sync.email })),
          h("button", { class: "btn glass small", onclick: logout }, icon("logout"), "Uitloggen")
        ),
        h(
          "div",
          { class: "list-item" },
          icon("cloud", "muted-ico"),
          h("div", { class: "grow" }, h("div", { id: "sync-status", class: "sync-status" })),
          h("button", { class: "btn glass small", onclick: () => sync.syncNow() }, icon("sync"), "Nu synchroniseren")
        ),
        h(
          "div",
          { class: "list-item" },
          h(
            "div",
            { class: "grow" },
            h("div", { class: "t", text: "Account verwijderen" }),
            h("div", { class: "faint", text: "Verwijdert je account en alle gegevens op de server en op dit apparaat." })
          ),
          h("button", { class: "btn glass small danger", id: "delete-account-btn", onclick: deleteAccount }, icon("trash"), "Account verwijderen")
        )
      ];
    } else {
      account = h(
        "div",
        { class: "list-item" },
        h(
          "div",
          { class: "grow" },
          h("div", { class: "t", text: "Je gebruikt Zenvio zonder account" }),
          h("div", { class: "faint", text: "Log in om je playlists en profielen ook op je Apple TV en andere browsers te gebruiken." })
        ),
        h("button", { class: "btn primary small", onclick: goLogin }, icon("user"), "Inloggen")
      );
    }
    const list = [];
    for (const s of library.sources) {
      const active = s.id === library.activeId;
      list.push(h(
        "div",
        { class: "list-item" },
        h("div", { class: "src-icon" }, icon(s.kind === "xtream" ? "tv" : "list")),
        h("div", { class: "grow" }, h("div", { class: "t", text: s.name }), h("div", { class: "faint", text: SOURCE_LABEL[s.kind] || s.kind })),
        active ? h("span", { class: "check" }, icon("check"), "Actief") : h("button", { class: "btn glass small", text: "Gebruiken", onclick: () => library.select(s.id) }),
        h("button", { class: "btn glass small danger", "aria-label": "Verwijder ".concat(s.name), onclick: async () => {
          if (await confirmDialog("Playlist verwijderen?", "Favorieten, kijkgeschiedenis en recente zenders van deze playlist worden voor alle profielen verwijderd.", "Verwijder ".concat(s.name))) library.remove(s.id);
        } }, icon("trash"))
      ));
    }
    list.push(h("div", { class: "list-item" }, h("button", { class: "btn glass", onclick: () => {
      const m = openModal([h("h2", { text: "Playlist toevoegen" }), addSourceForm(() => m.close())]);
    } }, icon("plus"), "Playlist toevoegen")));
    root.append(h(
      "div",
      { class: "settings" },
      pageHead("Instellingen"),
      settingsSection("Account", "cloud", account),
      settingsSection(
        "Profiel",
        "user",
        h(
          "div",
          { class: "list-item" },
          avatar(p, "md"),
          h("div", { class: "grow" }, h("div", { class: "t", text: p.name }), h("div", { class: "faint", text: p.pinHash ? "Beveiligd met pincode" : "Geen pincode" })),
          h("button", { class: "btn glass small", onclick: () => showProfiles("pick") }, icon("users"), "Profiel wisselen"),
          h("button", { class: "btn glass small", onclick: () => showManage("main") }, icon("edit"), "Profielen beheren")
        )
      ),
      settingsSection("Playlists", "list", list),
      categoriesSettings(),
      subtitlesSettings(),
      settingsSection(
        "Kijken",
        "play",
        adultFilterSetting(),
        autoNextSetting(),
        h(
          "div",
          { class: "list-item" },
          h(
            "div",
            { class: "grow" },
            h("div", { class: "t", text: "Intro overslaan" }),
            h("div", { class: "faint", text: "Per serie wordt onthouden waar de intro en de aftiteling zitten." })
          ),
          h("button", { class: "btn glass small danger", id: "clear-intros-btn", onclick: async () => {
            if (await confirmDialog("Intro-instellingen wissen?", "De opgeslagen tijden van de intro en de aftiteling van ".concat(p.name, " voor deze playlist worden gewist."), "Wissen")) {
              library.clearIntros();
              toast("Intro-instellingen gewist.");
            }
          } }, icon("trash"), "Intro-instellingen wissen")
        )
      ),
      settingsSection(
        "Gegevens",
        "refresh",
        h("div", { class: "list-item" }, h("button", { class: "btn glass", id: "refresh-btn", onclick: () => library.refresh() })),
        h("div", { class: "list-item" }, h("button", { class: "btn glass danger", onclick: async () => {
          if (await confirmDialog("Kijkgeschiedenis wissen?", 'De lijst "Verder kijken" van '.concat(p.name, " voor deze playlist wordt leeggemaakt."), "Wissen")) {
            library.clearHistory();
            toast("Kijkgeschiedenis gewist.");
          }
        } }, icon("clock"), "Kijkgeschiedenis wissen"))
      ),
      settingsSection(
        "Info",
        "info",
        h("div", { class: "list-item" }, "".concat(c.live.length.toLocaleString("nl-NL"), " zenders · ").concat(c.movies.length.toLocaleString("nl-NL"), " films · ").concat(c.series.length.toLocaleString("nl-NL"), " series")),
        h("div", { class: "list-item faint" }, "Afspelen in de browser: HLS (.m3u8) en MP4 werken het best. MKV, AVI en losse .ts-streams worden vaak niet ondersteund."),
        h("div", { class: "list-item faint" }, "Sneltoetsen: pijltjestoetsen om te navigeren, Enter om te kiezen, Esc om terug te gaan of de speler te sluiten."),
        h("div", { class: "list-item" }, h(
          "div",
          { class: "grow", id: "sources-licenses" },
          h("div", { class: "t", text: "Bronnen en licenties" }),
          sourcesAttribution(["trending", "wikidata", "tvmaze", "opensubs"])
        )),
        h(
          "div",
          { class: "list-item legal-links", id: "legal-links" },
          legalButton("voorwaarden"),
          legalButton("privacy"),
          legalButton("licenties")
        ),
        h("div", { class: "list-item faint", id: "app-version" }, versionText()),
        updateCheckItem()
      )
    ));
    updateLoading();
    updateSyncStatus();
  }
  function isTyping(el) {
    if (!el) return false;
    if (el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable) return true;
    return el.tagName === "INPUT" && !["button", "checkbox", "radio", "submit"].includes(el.type);
  }
  function moveFocus(dir) {
    const scope = modalStack.length ? modalStack[modalStack.length - 1].el : menuEl || document;
    const all = [...scope.querySelectorAll('button:not([disabled]):not([tabindex="-1"]), [role=button], input, select, a[href]')];
    const active = document.activeElement;
    const visible = all.filter((el) => {
      if (el.closest("[hidden], [inert]")) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.bottom > -2e3 && r.top < window.innerHeight + 2e3;
    });
    if (!active || active === document.body || !visible.includes(active)) {
      const first = visible.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top >= 0 && !el.classList.contains("tab");
      }) || visible[0];
      first == null ? void 0 : first.focus();
      return;
    }
    const a = active.getBoundingClientRect();
    const ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    const fromContent = !(headerEl == null ? void 0 : headerEl.contains(active));
    let best = null, bestScore = Infinity;
    for (const el of visible) {
      if (el === active) continue;
      const r = el.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const dx = x - ax, dy = y - ay;
      let primary, secondary;
      if (dir === "ArrowRight") {
        if (x <= a.right) continue;
        primary = x - a.right;
        secondary = dy;
      } else if (dir === "ArrowLeft") {
        if (x >= a.left) continue;
        primary = a.left - x;
        secondary = dy;
      } else if (dir === "ArrowDown") {
        if (y <= a.bottom) continue;
        primary = y - a.bottom;
        secondary = dx;
      } else {
        if (y >= a.top) continue;
        primary = a.top - y;
        secondary = dx;
      }
      let score = primary + Math.abs(secondary) * 2.5;
      if (fromContent && (headerEl == null ? void 0 : headerEl.contains(el))) score += 1e6;
      if (score < bestScore) {
        bestScore = score;
        best = el;
      }
    }
    if (best) {
      best.focus({ preventScroll: true });
      best.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }
  document.addEventListener("keydown", (e) => {
    var _a;
    if (e.key === "Escape") {
      if (isPlayerOpen()) {
        if (!document.fullscreenElement) {
          e.preventDefault();
          closePlayer();
        }
        return;
      }
      if (modalStack.length) {
        modalStack[modalStack.length - 1].close();
        return;
      }
      if (menuEl) {
        closeMenus();
        (_a = headerEl == null ? void 0 : headerEl.querySelector(".avatar-btn")) == null ? void 0 : _a.focus();
        return;
      }
      if (detailEl) {
        closeDetail(true);
        return;
      }
      return;
    }
    if (isPlayerOpen()) return;
    const el = document.activeElement;
    if (e.key === "Enter" && el && el.tagName === "INPUT" && el.type === "checkbox") {
      e.preventDefault();
      el.click();
      return;
    }
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
    if (isTyping(el)) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      if (el.tagName === "SELECT") return;
    }
    e.preventDefault();
    moveFocus(e.key);
  });
  var rerender = debounce(() => {
    var _a;
    if (screen === "gate") {
      fillCollage();
      return;
    }
    if (screen !== "main" || !headerEl) return;
    if (ui2.tab === "search" && ((_a = document.activeElement) == null ? void 0 : _a.type) === "search") {
      document.activeElement.dispatchEvent(new Event("input"));
      return;
    }
    if (detailEl) return;
    const y = window.scrollY;
    renderView();
    if (ui2.tab !== "live") window.scrollTo(0, y);
  }, 60);
  library.addEventListener("change", rerender);
  library.addEventListener("categories", () => {
    if (screen !== "main" || detailEl || isPlayerOpen()) return;
    if (["home", "live", "movie", "series", "settings"].includes(ui2.tab)) rerender();
  });
  library.addEventListener("sources", () => {
    if (screen !== "main" || isPlayerOpen()) return;
    closeDetail(false);
    route();
  });
  library.addEventListener("loading", () => {
    updateLoading();
    if (!library.isLoading) rerender();
  });
  library.addEventListener("error", (e) => {
    if (screen === "main") alertDialog("Er ging iets mis", e.detail);
  });
  library.addEventListener("epg", (e) => onEPG(e.detail));
  library.addEventListener("favorites", () => {
    refreshFavs();
    if (screen === "main" && ui2.tab === "mylist" && !detailEl) renderView();
  });
  library.addEventListener("history", () => {
    var _a, _b;
    refreshProgress();
    if (screen === "main" && ui2.tab === "mylist" && !detailEl && !isPlayerOpen()) renderView();
    if (detailEl && (((_a = ui2.detail) == null ? void 0 : _a.type) === "movie" || ((_b = ui2.detail) == null ? void 0 : _b.type) === "discover") && !isPlayerOpen() && !castConnected()) drawDetail();
  });
  document.addEventListener("zenvio:playerclosed", () => {
    var _a, _b;
    if (screen !== "main" || detailEl) {
      if (detailEl && (((_a = ui2.detail) == null ? void 0 : _a.type) === "movie" || ((_b = ui2.detail) == null ? void 0 : _b.type) === "discover")) drawDetail();
      return;
    }
    if (ui2.tab === "home" || ui2.tab === "mylist") {
      const y = window.scrollY;
      renderView();
      window.scrollTo(0, y);
    }
  });
  document.addEventListener("zenvio:castended", () => {
    var _a, _b;
    if (detailEl && (((_a = ui2.detail) == null ? void 0 : _a.type) === "movie" || ((_b = ui2.detail) == null ? void 0 : _b.type) === "discover") && !isPlayerOpen()) setTimeout(() => drawDetail(), 0);
  });
  state.addEventListener("replaced", () => {
    if (screen === "main") {
      if (isPlayerOpen()) return;
      route();
    } else if (gateName === "profiles") showProfiles("pick");
    else if (gateName === "manage") showProfiles("manage");
  });
  sync.addEventListener("status", updateSyncStatus);
  sync.addEventListener("expired", () => {
    toast(store.get("syncNotice") || "Je sessie is verlopen. Log opnieuw in.");
    if (!isPlayerOpen()) route();
  });
  var freeViewActive = () => screen === "main" && !detailEl && !isPlayerOpen() && (ui2.tab === "discover" || ui2.tab === "home") && library.sources.length > 0;
  setInterval(() => {
    if (freeViewActive() && freeSources.stale()) rerender();
  }, 6e4);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    if (!freeViewActive()) return;
    if (freeSources.stale()) rerender();
    else if (freeSources.hasFailures()) {
      if (ui2.tab === "discover") rerender();
      else freeSources.load({ retryFailed: true }).then(() => {
        if (freeViewActive()) rerender();
      });
    }
  });
  function goBack() {
    var _a;
    if (isPlayerOpen()) {
      closePlayer();
      return true;
    }
    if (modalStack.length) {
      modalStack[modalStack.length - 1].close();
      return true;
    }
    if (menuEl) {
      closeMenus();
      (_a = headerEl == null ? void 0 : headerEl.querySelector(".avatar-btn")) == null ? void 0 : _a.focus();
      return true;
    }
    if (screen === "gate") {
      if (gateName === "pin" && pinCancel) {
        pinCancel();
        return true;
      }
      if (gateName === "edit") {
        showProfiles("manage");
        return true;
      }
      if (gateName === "manage") {
        doneManage();
        return true;
      }
      if (gateName === "profiles" && state.profile) {
        route();
        return true;
      }
      return false;
    }
    if (detailEl) {
      closeDetail(true);
      return true;
    }
    if (screen === "main") {
      while (tabHistory.length) {
        const prev = tabHistory.pop();
        if (prev !== ui2.tab) {
          switchTab(prev, true);
          return true;
        }
      }
      if (ui2.tab !== "home" && library.sources.length) {
        switchTab("home", true);
        return true;
      }
    }
    return false;
  }
  function zapLive(currentId, dir) {
    var _a;
    const item = library.findItem(currentId);
    if (!item || item.type !== "live") return null;
    const cats = library.categories("live");
    const list = cats.itemsByGroup.get((_a = cats.groupOf.get(item.group)) != null ? _a : item.group) || [];
    const i = list.findIndex((x) => x.id === item.id);
    if (i < 0 || list.length < 2) return null;
    const next = list[(i + (dir > 0 ? 1 : -1) + list.length) % list.length];
    playLive(next);
    return next;
  }
  {
    const p = window.ZENVIO_PLATFORM;
    if (p && typeof p.attach === "function") {
      try {
        p.attach({
          back: goBack,
          zap: zapLive,
          confirm: confirmDialog,
          toast,
          tab: (key) => {
            if (screen === "main" && !isPlayerOpen() && (library.sources.length || key === "settings")) switchTab(key);
          },
          isMain: () => screen === "main"
        });
      } catch (e) {
        console.error("Platformkoppeling mislukt:", e);
      }
    }
  }
  library.init();
  route();
  if (app.childElementCount) window.__ZENVIO_BOOT = "klaar";
  if (sync.loggedIn) sync.pull();
})();
if (window.__ZENVIO_BOOT !== 'klaar') window.__ZENVIO_BOOT = 'geladen';
