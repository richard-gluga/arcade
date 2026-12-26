var $h = 0, dl = 1, Zh = 2;
var fl = 0, pl = 1, la = 2, Gn = 3, Tn = 0, Dt = 1, vt = 2, In = 0, Fn = 1, ct = 2, ml = 3, gl = 4, Jh = 5, fi = 100, Kh = 101, jh = 102, Qh = 103,
 eu = 104, tu = 200, nu = 201, iu = 202, su = 203, Io = 204, Do = 205, ru = 206, ou = 207, au = 208, cu = 209, lu = 210, hu = 211, uu = 212,
 du = 213, fu = 214, ha = 0, ua = 1, da = 2, Pi = 3, fa = 4, pa = 5, ma = 6, ga = 7, xl = 0, pu = 1, mu = 2, ii = 0, xa = 1, _a = 2, ya = 3,
 Ps = 4, Ma = 5, va = 6, Ea = 7;
var _l = 300, Hi = 301, Bi = 302, Sa = 303, ba = 304, Or = 306, Hn = 1e3, Qt = 1001, Lo = 1002, en = 1003, gu = 1004;
var zr = 1005;
var wn = 1006, Ta = 1007;
var _i = 1008;
var Dn = 1009, yl = 1010, Ml = 1011, Is = 1012, wa = 1013, yi = 1014, Ln = 1015, gn = 1016, Ra = 1017, Aa = 1018, Ds = 1020, vl = 35902, El = 35899,
 Sl = 1021, bl = 1022, xn = 1023, ps = 1026, Ls = 1027, Ca = 1028, Pa = 1029, Tl = 1030, Ia = 1031;
var Da = 1033, Gr = 33776, kr = 33777, Vr = 33778, Wr = 33779, La = 35840, Ua = 35841, Na = 35842, Fa = 35843, Ha = 36196, Ba = 37492, Oa = 37496,
 za = 37808, Ga = 37809, ka = 37810, Va = 37811, Wa = 37812, Xa = 37813, Ya = 37814, qa = 37815, $a = 37816, Za = 37817, Ja = 37818, Ka = 37819,
 ja = 37820, Qa = 37821, ec = 36492, tc = 36494, nc = 36495, ic = 36283, sc = 36284, rc = 36285, oc = 36286;
var cr = 2300, Uo = 2301, Po = 2302, Qc = 2400, el = 2401, tl = 2402;
var xu = 3200, _u = 3201;
var wl = 0, yu = 1, si = "", bt = "srgb", Ii = "srgb-linear", lr = "linear", dt = "srgb";
var Ai = 7680;
var nl = 519, Mu = 512, vu = 513, Eu = 514, Rl = 515, Su = 516, bu = 517, Tu = 518, wu = 519, No = 35044;
var Al = "300 es", bn = 2e3, hr = 2001;
var jn = class {
  addEventListener(e, t) {
    this._listeners === void 0 && (this._listeners = {});
    let n = this._listeners;
    n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
  }
  hasEventListener(e, t) {
    let n = this._listeners;
    return n === void 0 ? false : n[e] !== void 0 && n[e].indexOf(t) !== -1;
  }
  removeEventListener(e, t) {
    let n = this._listeners;
    if (n === void 0) return;
    let i = n[e];
    if (i !== void 0) {
      let r = i.indexOf(t);
      r !== -1 && i.splice(r, 1);
    }
  }
  dispatchEvent(e) {
    let t = this._listeners;
    if (t === void 0) return;
    let n = t[e.type];
    if (n !== void 0) {
      e.target = this;
      let i = n.slice(0);
      for (let r = 0, o = i.length; r < o; r++) i[r].call(this, e);
      e.target = null;
    }
  }
}, Xt = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15",
 "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d",
 "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45",
 "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d",
 "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75",
 "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d",
 "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5",
 "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd",
 "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5",
 "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed",
 "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], uh = 1234567, sr = Math.PI / 180,
 ms = 180 / Math.PI;
function Nn() {
  let s31 = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Xt[s31 & 255] + Xt[s31 >> 8 & 255] + Xt[s31 >> 16 & 255] + Xt[s31 >> 24 & 255] + "-" + Xt[e & 255] + Xt[e >> 8 & 255] + "-" + Xt[e >> 16 & 15 | 64] + Xt[e >> 24 & 255] + "-" + Xt[t & 63 | 128] + Xt[t >> 8 & 255] + "-" + Xt[t >> 16 & 255] + Xt[t >> 24 & 255] + Xt[n & 255] + Xt[n >> 8 & 255] + Xt[n >> 16 & 255] + Xt[n >> 24 & 255]).toLowerCase();
}
function Qe(s31, e, t) {
  return Math.max(e, Math.min(t, s31));
}
function Cl(s31, e) {
  return (s31 % e + e) % e;
}
function Pd(s31, e, t, n, i) {
  return n + (s31 - e) * (i - n) / (t - e);
}
function Id(s31, e, t) {
  return s31 !== e ? (t - s31) / (e - s31) : 0;
}
function rr(s31, e, t) {
  return (1 - t) * s31 + t * e;
}
function Dd(s31, e, t, n) {
  return rr(s31, e, 1 - Math.exp(-t * n));
}
function Ld(s31, e = 1) {
  return e - Math.abs(Cl(s31, e * 2) - e);
}
function Ud(s31, e, t) {
  return s31 <= e ? 0 : s31 >= t ? 1 : (s31 = (s31 - e) / (t - e), s31 * s31 * (3 - 2 * s31));
}
function Nd(s31, e, t) {
  return s31 <= e ? 0 : s31 >= t ? 1 : (s31 = (s31 - e) / (t - e), s31 * s31 * s31 * (s31 * (s31 * 6 - 15) + 10));
}
function Fd(s31, e) {
  return s31 + Math.floor(Math.random() * (e - s31 + 1));
}
function Hd(s31, e) {
  return s31 + Math.random() * (e - s31);
}
function Bd(s31) {
  return s31 * (0.5 - Math.random());
}
function Od(s31) {
  s31 !== void 0 && (uh = s31);
  let e = uh += 1831565813;
  return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
}
function zd(s31) {
  return s31 * sr;
}
function Gd(s31) {
  return s31 * ms;
}
function kd(s31) {
  return (s31 & s31 - 1) === 0 && s31 !== 0;
}
function Vd(s31) {
  return Math.pow(2, Math.ceil(Math.log(s31) / Math.LN2));
}
function Wd(s31) {
  return Math.pow(2, Math.floor(Math.log(s31) / Math.LN2));
}
function Xd(s31, e, t, n, i) {
  let r = Math.cos, o = Math.sin, a = r(t / 2), l = o(t / 2), c = r((e + n) / 2), h = o((e + n) / 2), p = r((e - n) / 2), u = o((e - n) / 2),
 d = r((n - e) / 2), g = o((n - e) / 2);
  switch (i) {
    case "XYX":
      s31.set(a * h, l * p, l * u, a * c);
      break;
    case "YZY":
      s31.set(l * u, a * h, l * p, a * c);
      break;
    case "ZXZ":
      s31.set(l * p, l * u, a * h, a * c);
      break;
    case "XZX":
      s31.set(a * h, l * g, l * d, a * c);
      break;
    case "YXY":
      s31.set(l * d, a * h, l * g, a * c);
      break;
    case "ZYZ":
      s31.set(l * g, l * d, a * h, a * c);
      break;
    default:
      console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + i);
  }
}
function Sn(s31, e) {
  switch (e.constructor) {
    case Float32Array:
      return s31;
    case Uint32Array:
      return s31 / 4294967295;
    case Uint16Array:
      return s31 / 65535;
    case Uint8Array:
      return s31 / 255;
    case Int32Array:
      return Math.max(s31 / 2147483647, -1);
    case Int16Array:
      return Math.max(s31 / 32767, -1);
    case Int8Array:
      return Math.max(s31 / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function pt(s31, e) {
  switch (e.constructor) {
    case Float32Array:
      return s31;
    case Uint32Array:
      return Math.round(s31 * 4294967295);
    case Uint16Array:
      return Math.round(s31 * 65535);
    case Uint8Array:
      return Math.round(s31 * 255);
    case Int32Array:
      return Math.round(s31 * 2147483647);
    case Int16Array:
      return Math.round(s31 * 32767);
    case Int8Array:
      return Math.round(s31 * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
var ri = { DEG2RAD: sr, RAD2DEG: ms, generateUUID: Nn, clamp: Qe, euclideanModulo: Cl, mapLinear: Pd, inverseLerp: Id, lerp: rr, damp: Dd, pingpong: Ld,
 smoothstep: Ud, smootherstep: Nd, randInt: Fd, randFloat: Hd, randFloatSpread: Bd, seededRandom: Od, degToRad: zd, radToDeg: Gd, isPowerOfTwo: kd,
 ceilPowerOfTwo: Vd, floorPowerOfTwo: Wd, setQuaternionFromProperEuler: Xd, normalize: pt, denormalize: Sn }, ee = class s {
  constructor(e = 0, t = 0) {
    s.prototype.isVector2 = true, this.x = e, this.y = t;
  }
  get width() {
    return this.x;
  }
  set width(e) {
    this.x = e;
  }
  get height() {
    return this.y;
  }
  set height(e) {
    this.y = e;
  }
  set(e, t) {
    return this.x = e, this.y = t, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  applyMatrix3(e) {
    let t = this.x, n = this.y, i = e.elements;
    return this.x = i[0] * t + i[3] * n + i[6], this.y = i[1] * t + i[4] * n + i[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = Qe(this.x, e.x, t.x), this.y = Qe(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = Qe(this.x, e, t), this.y = Qe(this.y, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Qe(n, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y;
  }
  cross(e) {
    return this.x * e.y - this.y * e.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(e) {
    let t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    let n = this.dot(e) / t;
    return Math.acos(Qe(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    let t = this.x - e.x, n = this.y - e.y;
    return t * t + n * n;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this;
  }
  rotateAround(e, t) {
    let n = Math.cos(t), i = Math.sin(t), r = this.x - e.x, o = this.y - e.y;
    return this.x = r * n - o * i + e.x, this.y = r * i + o * n + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}, Qn = class {
  constructor(e = 0, t = 0, n = 0, i = 1) {
    this.isQuaternion = true, this._x = e, this._y = t, this._z = n, this._w = i;
  }
  static slerpFlat(e, t, n, i, r, o, a) {
    let l = n[i + 0], c = n[i + 1], h = n[i + 2], p = n[i + 3], u = r[o + 0], d = r[o + 1], g = r[o + 2], x = r[o + 3];
    if (a === 0) {
      e[t + 0] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = p;
      return;
    }
    if (a === 1) {
      e[t + 0] = u, e[t + 1] = d, e[t + 2] = g, e[t + 3] = x;
      return;
    }
    if (p !== x || l !== u || c !== d || h !== g) {
      let m = 1 - a, f = l * u + c * d + h * g + p * x, _ = f >= 0 ? 1 : -1, M = 1 - f * f;
      if (M > Number.EPSILON) {
        let b = Math.sqrt(M), v = Math.atan2(b, f * _);
        m = Math.sin(m * v) / b, a = Math.sin(a * v) / b;
      }
      let y = a * _;
      if (l = l * m + u * y, c = c * m + d * y, h = h * m + g * y, p = p * m + x * y, m === 1 - a) {
        let b = 1 / Math.sqrt(l * l + c * c + h * h + p * p);
        l *= b, c *= b, h *= b, p *= b;
      }
    }
    e[t] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = p;
  }
  static multiplyQuaternionsFlat(e, t, n, i, r, o) {
    let a = n[i], l = n[i + 1], c = n[i + 2], h = n[i + 3], p = r[o], u = r[o + 1], d = r[o + 2], g = r[o + 3];
    return e[t] = a * g + h * p + l * d - c * u, e[t + 1] = l * g + h * u + c * p - a * d, e[t + 2] = c * g + h * d + a * u - l * p, e[t + 3] = h * g - a * p - l * u - c * d,
 e;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(e) {
    this._w = e, this._onChangeCallback();
  }
  set(e, t, n, i) {
    return this._x = e, this._y = t, this._z = n, this._w = i, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = true) {
    let n = e._x, i = e._y, r = e._z, o = e._order, a = Math.cos, l = Math.sin, c = a(n / 2), h = a(i / 2), p = a(r / 2), u = l(n / 2), d = l(i / 2),
 g = l(r / 2);
    switch (o) {
      case "XYZ":
        this._x = u * h * p + c * d * g, this._y = c * d * p - u * h * g, this._z = c * h * g + u * d * p, this._w = c * h * p - u * d * g;
        break;
      case "YXZ":
        this._x = u * h * p + c * d * g, this._y = c * d * p - u * h * g, this._z = c * h * g - u * d * p, this._w = c * h * p + u * d * g;
        break;
      case "ZXY":
        this._x = u * h * p - c * d * g, this._y = c * d * p + u * h * g, this._z = c * h * g + u * d * p, this._w = c * h * p - u * d * g;
        break;
      case "ZYX":
        this._x = u * h * p - c * d * g, this._y = c * d * p + u * h * g, this._z = c * h * g - u * d * p, this._w = c * h * p + u * d * g;
        break;
      case "YZX":
        this._x = u * h * p + c * d * g, this._y = c * d * p + u * h * g, this._z = c * h * g - u * d * p, this._w = c * h * p - u * d * g;
        break;
      case "XZY":
        this._x = u * h * p - c * d * g, this._y = c * d * p - u * h * g, this._z = c * h * g + u * d * p, this._w = c * h * p + u * d * g;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return t === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    let n = t / 2, i = Math.sin(n);
    return this._x = e.x * i, this._y = e.y * i, this._z = e.z * i, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    let t = e.elements, n = t[0], i = t[4], r = t[8], o = t[1], a = t[5], l = t[9], c = t[2], h = t[6], p = t[10], u = n + a + p;
    if (u > 0) {
      let d = 0.5 / Math.sqrt(u + 1);
      this._w = 0.25 / d, this._x = (h - l) * d, this._y = (r - c) * d, this._z = (o - i) * d;
    } else if (n > a && n > p) {
      let d = 2 * Math.sqrt(1 + n - a - p);
      this._w = (h - l) / d, this._x = 0.25 * d, this._y = (i + o) / d, this._z = (r + c) / d;
    } else if (a > p) {
      let d = 2 * Math.sqrt(1 + a - n - p);
      this._w = (r - c) / d, this._x = (i + o) / d, this._y = 0.25 * d, this._z = (l + h) / d;
    } else {
      let d = 2 * Math.sqrt(1 + p - n - a);
      this._w = (o - i) / d, this._x = (r + c) / d, this._y = (l + h) / d, this._z = 0.25 * d;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(e, t) {
    let n = e.dot(t) + 1;
    return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z,
 this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n),
 this.normalize();
  }
  angleTo(e) {
    return 2 * Math.acos(Math.abs(Qe(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    let n = this.angleTo(e);
    if (n === 0) return this;
    let i = Math.min(1, t / n);
    return this.slerp(e, i), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(e) {
    return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let e = this.length();
    return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e,
 this._w = this._w * e), this._onChangeCallback(), this;
  }
  multiply(e) {
    return this.multiplyQuaternions(this, e);
  }
  premultiply(e) {
    return this.multiplyQuaternions(e, this);
  }
  multiplyQuaternions(e, t) {
    let n = e._x, i = e._y, r = e._z, o = e._w, a = t._x, l = t._y, c = t._z, h = t._w;
    return this._x = n * h + o * a + i * c - r * l, this._y = i * h + o * l + r * a - n * c, this._z = r * h + o * c + n * l - i * a, this._w = o * h - n * a - i * l - r * c,
 this._onChangeCallback(), this;
  }
  slerp(e, t) {
    if (t === 0) return this;
    if (t === 1) return this.copy(e);
    let n = this._x, i = this._y, r = this._z, o = this._w, a = o * e._w + n * e._x + i * e._y + r * e._z;
    if (a < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, a = -a) : this.copy(e), a >= 1) return this._w = o, this._x = n,
 this._y = i, this._z = r, this;
    let l = 1 - a * a;
    if (l <= Number.EPSILON) {
      let d = 1 - t;
      return this._w = d * o + t * this._w, this._x = d * n + t * this._x, this._y = d * i + t * this._y, this._z = d * r + t * this._z, this.normalize(),
 this;
    }
    let c = Math.sqrt(l), h = Math.atan2(c, a), p = Math.sin((1 - t) * h) / c, u = Math.sin(t * h) / c;
    return this._w = o * p + this._w * u, this._x = n * p + this._x * u, this._y = i * p + this._y * u, this._z = r * p + this._z * u, this._onChangeCallback(),
 this;
  }
  slerpQuaternions(e, t, n) {
    return this.copy(e).slerp(t, n);
  }
  random() {
    let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), i = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(i * Math.sin(e), i * Math.cos(e), r * Math.sin(t), r * Math.cos(t));
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
  }
  fromArray(e, t = 0) {
    return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
  }
  fromBufferAttribute(e, t) {
    return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}, P = class s2 {
  constructor(e = 0, t = 0, n = 0) {
    s2.prototype.isVector3 = true, this.x = e, this.y = t, this.z = n;
  }
  set(e, t, n) {
    return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this;
  }
  multiplyVectors(e, t) {
    return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
  }
  applyEuler(e) {
    return this.applyQuaternion(dh.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(dh.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    let t = this.x, n = this.y, i = this.z, r = e.elements;
    return this.x = r[0] * t + r[3] * n + r[6] * i, this.y = r[1] * t + r[4] * n + r[7] * i, this.z = r[2] * t + r[5] * n + r[8] * i, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    let t = this.x, n = this.y, i = this.z, r = e.elements, o = 1 / (r[3] * t + r[7] * n + r[11] * i + r[15]);
    return this.x = (r[0] * t + r[4] * n + r[8] * i + r[12]) * o, this.y = (r[1] * t + r[5] * n + r[9] * i + r[13]) * o, this.z = (r[2] * t + r[6] * n + r[10] * i + r[14]) * o,
 this;
  }
  applyQuaternion(e) {
    let t = this.x, n = this.y, i = this.z, r = e.x, o = e.y, a = e.z, l = e.w, c = 2 * (o * i - a * n), h = 2 * (a * t - r * i), p = 2 * (r * n - o * t);
    return this.x = t + l * c + o * p - a * h, this.y = n + l * h + a * c - r * p, this.z = i + l * p + r * h - o * c, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    let t = this.x, n = this.y, i = this.z, r = e.elements;
    return this.x = r[0] * t + r[4] * n + r[8] * i, this.y = r[1] * t + r[5] * n + r[9] * i, this.z = r[2] * t + r[6] * n + r[10] * i, this.normalize();
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
  }
  clamp(e, t) {
    return this.x = Qe(this.x, e.x, t.x), this.y = Qe(this.y, e.y, t.y), this.z = Qe(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = Qe(this.x, e, t), this.y = Qe(this.y, e, t), this.z = Qe(this.z, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Qe(n, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
  }
  cross(e) {
    return this.crossVectors(this, e);
  }
  crossVectors(e, t) {
    let n = e.x, i = e.y, r = e.z, o = t.x, a = t.y, l = t.z;
    return this.x = i * l - r * a, this.y = r * o - n * l, this.z = n * a - i * o, this;
  }
  projectOnVector(e) {
    let t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    let n = e.dot(this) / t;
    return this.copy(e).multiplyScalar(n);
  }
  projectOnPlane(e) {
    return Tc.copy(this).projectOnVector(e), this.sub(Tc);
  }
  reflect(e) {
    return this.sub(Tc.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    let t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    let n = this.dot(e) / t;
    return Math.acos(Qe(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    let t = this.x - e.x, n = this.y - e.y, i = this.z - e.z;
    return t * t + n * n + i * i;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, n) {
    let i = Math.sin(t) * e;
    return this.x = i * Math.sin(n), this.y = Math.cos(t) * e, this.z = i * Math.cos(n), this;
  }
  setFromCylindrical(e) {
    return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
  }
  setFromCylindricalCoords(e, t, n) {
    return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
  }
  setFromMatrixPosition(e) {
    let t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this;
  }
  setFromMatrixScale(e) {
    let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), i = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = n, this.z = i, this;
  }
  setFromMatrixColumn(e, t) {
    return this.fromArray(e.elements, t * 4);
  }
  setFromMatrix3Column(e, t) {
    return this.fromArray(e.elements, t * 3);
  }
  setFromEuler(e) {
    return this.x = e._x, this.y = e._y, this.z = e._z, this;
  }
  setFromColor(e) {
    return this.x = e.r, this.y = e.g, this.z = e.b, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    let e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
    return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}, Tc = new P(), dh = new Qn(), Ke = class s3 {
  constructor(e, t, n, i, r, o, a, l, c) {
    s3.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, i, r, o, a, l, c);
  }
  set(e, t, n, i, r, o, a, l, c) {
    let h = this.elements;
    return h[0] = e, h[1] = i, h[2] = a, h[3] = t, h[4] = r, h[5] = l, h[6] = n, h[7] = o, h[8] = c, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(e) {
    let t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
  }
  extractBasis(e, t, n) {
    return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(e) {
    let t = e.elements;
    return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    let n = e.elements, i = t.elements, r = this.elements, o = n[0], a = n[3], l = n[6], c = n[1], h = n[4], p = n[7], u = n[2], d = n[5], g = n[8],
 x = i[0], m = i[3], f = i[6], _ = i[1], M = i[4], y = i[7], b = i[2], v = i[5], w = i[8];
    return r[0] = o * x + a * _ + l * b, r[3] = o * m + a * M + l * v, r[6] = o * f + a * y + l * w, r[1] = c * x + h * _ + p * b, r[4] = c * m + h * M + p * v,
 r[7] = c * f + h * y + p * w, r[2] = u * x + d * _ + g * b, r[5] = u * m + d * M + g * v, r[8] = u * f + d * y + g * w, this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    let e = this.elements, t = e[0], n = e[1], i = e[2], r = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8];
    return t * o * h - t * a * c - n * r * h + n * a * l + i * r * c - i * o * l;
  }
  invert() {
    let e = this.elements, t = e[0], n = e[1], i = e[2], r = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8], p = h * o - a * c, u = a * l - h * r,
 d = c * r - o * l, g = t * p + n * u + i * d;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let x = 1 / g;
    return e[0] = p * x, e[1] = (i * c - h * n) * x, e[2] = (a * n - i * o) * x, e[3] = u * x, e[4] = (h * t - i * l) * x, e[5] = (i * r - a * t) * x,
 e[6] = d * x, e[7] = (n * l - c * t) * x, e[8] = (o * t - n * r) * x, this;
  }
  transpose() {
    let e, t = this.elements;
    return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
  }
  getNormalMatrix(e) {
    return this.setFromMatrix4(e).invert().transpose();
  }
  transposeIntoArray(e) {
    let t = this.elements;
    return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
  }
  setUvTransform(e, t, n, i, r, o, a) {
    let l = Math.cos(r), c = Math.sin(r);
    return this.set(n * l, n * c, -n * (l * o + c * a) + o + e, -i * c, i * l, -i * (-c * o + l * a) + a + t, 0, 0, 1), this;
  }
  scale(e, t) {
    return this.premultiply(wc.makeScale(e, t)), this;
  }
  rotate(e) {
    return this.premultiply(wc.makeRotation(-e)), this;
  }
  translate(e, t) {
    return this.premultiply(wc.makeTranslation(e, t)), this;
  }
  makeTranslation(e, t) {
    return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
  }
  makeRotation(e) {
    let t = Math.cos(e), n = Math.sin(e);
    return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
  }
  makeScale(e, t) {
    return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
  }
  equals(e) {
    let t = this.elements, n = e.elements;
    for (let i = 0; i < 9; i++) if (t[i] !== n[i]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
    return this;
  }
  toArray(e = [], t = 0) {
    let n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7],
 e[t + 8] = n[8], e;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}, wc = new Ke();
function Pl(s31) {
  for (let e = s31.length - 1; e >= 0; --e) if (s31[e] >= 65535) return true;
  return false;
}
function ur(s31) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", s31);
}
function Ru() {
  let s31 = ur("canvas");
  return s31.style.display = "block", s31;
}
var fh = {};
function gs(s31) {
  s31 in fh || (fh[s31] = true, console.warn(s31));
}
function Au(s31, e, t) {
  return new Promise(function(n, i) {
    function r() {
      switch (s31.clientWaitSync(e, s31.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case s31.WAIT_FAILED:
          i();
          break;
        case s31.TIMEOUT_EXPIRED:
          setTimeout(r, t);
          break;
        default:
          n();
      }
    }
    setTimeout(r, t);
  });
}
var ph = new Ke().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), mh = new Ke().set(3.2409699,
 -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function Yd() {
  let s31 = { enabled: true, workingColorSpace: Ii, spaces: {}, convert: function(i, r, o) {
    return this.enabled === false || r === o || !r || !o || (this.spaces[r].transfer === dt && (i.r = Kn(i.r), i.g = Kn(i.g), i.b = Kn(i.b)),
 this.spaces[r].primaries !== this.spaces[o].primaries && (i.applyMatrix3(this.spaces[r].toXYZ), i.applyMatrix3(this.spaces[o].fromXYZ)), this.spaces[o].transfer === dt && (i.r = fs(i.r),
 i.g = fs(i.g), i.b = fs(i.b))), i;
  }, workingToColorSpace: function(i, r) {
    return this.convert(i, this.workingColorSpace, r);
  }, colorSpaceToWorking: function(i, r) {
    return this.convert(i, r, this.workingColorSpace);
  }, getPrimaries: function(i) {
    return this.spaces[i].primaries;
  }, getTransfer: function(i) {
    return i === si ? lr : this.spaces[i].transfer;
  }, getToneMappingMode: function(i) {
    return this.spaces[i].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(i, r = this.workingColorSpace) {
    return i.fromArray(this.spaces[r].luminanceCoefficients);
  }, define: function(i) {
    Object.assign(this.spaces, i);
  }, _getMatrix: function(i, r, o) {
    return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ);
  }, _getDrawingBufferColorSpace: function(i) {
    return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(i = this.workingColorSpace) {
    return this.spaces[i].workingColorSpaceConfig.unpackColorSpace;
  }, fromWorkingColorSpace: function(i, r) {
    return gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), s31.workingToColorSpace(i, r);
  }, toWorkingColorSpace: function(i, r) {
    return gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), s31.colorSpaceToWorking(i, r);
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return s31.define({ [Ii]: { primaries: e, whitePoint: n, transfer: lr, toXYZ: ph, fromXYZ: mh, luminanceCoefficients: t, workingColorSpaceConfig: {
 unpackColorSpace: bt }, outputColorSpaceConfig: { drawingBufferColorSpace: bt } }, [bt]: { primaries: e, whitePoint: n, transfer: dt, toXYZ: ph,
 fromXYZ: mh, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: bt } } }), s31;
}
var rt = Yd();
function Kn(s31) {
  return s31 < 0.04045 ? s31 * 0.0773993808 : Math.pow(s31 * 0.9478672986 + 0.0521327014, 2.4);
}
function fs(s31) {
  return s31 < 31308e-7 ? s31 * 12.92 : 1.055 * Math.pow(s31, 0.41666) - 0.055;
}
var Ji, Fo = class {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let n;
    if (e instanceof HTMLCanvasElement) n = e;
    else {
      Ji === void 0 && (Ji = ur("canvas")), Ji.width = e.width, Ji.height = e.height;
      let i = Ji.getContext("2d");
      e instanceof ImageData ? i.putImageData(e, 0, 0) : i.drawImage(e, 0, 0, e.width, e.height), n = Ji;
    }
    return n.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {

      let t = ur("canvas");
      t.width = e.width, t.height = e.height;
      let n = t.getContext("2d");
      n.drawImage(e, 0, 0, e.width, e.height);
      let i = n.getImageData(0, 0, e.width, e.height), r = i.data;
      for (let o = 0; o < r.length; o++) r[o] = Kn(r[o] / 255) * 255;
      return n.putImageData(i, 0, 0), t;
    } else if (e.data) {
      let t = e.data.slice(0);
      for (let n = 0; n < t.length; n++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(Kn(t[n] / 255) * 255) : t[n] = Kn(t[n]);
      return { data: t, width: e.width, height: e.height };
    } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}, qd = 0, xs = class {
  constructor(e = null) {
    this.isSource = true, Object.defineProperty(this, "id", { value: qd++ }), this.uuid = Nn(), this.data = e, this.dataReady = true, this.version = 0;
  }
  getSize(e) {
    let t = this.data;
    return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : t instanceof VideoFrame ? e.set(t.displayHeight,
 t.displayWidth, 0) : t !== null ? e.set(t.width, t.height, t.depth || 0) : e.set(0, 0, 0), e;
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string";
    if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
    let n = { uuid: this.uuid, url: "" }, i = this.data;
    if (i !== null) {
      let r;
      if (Array.isArray(i)) {
        r = [];
        for (let o = 0, a = i.length; o < a; o++) i[o].isDataTexture ? r.push(Rc(i[o].image)) : r.push(Rc(i[o]));
      } else r = Rc(i);
      n.url = r;
    }
    return t || (e.images[this.uuid] = n), n;
  }
};
function Rc(s31) {
  return typeof HTMLImageElement < "u" && s31 instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && s31 instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && s31 instanceof ImageBitmap ? Fo.getDataURL(s31) : s31.data ? {
 data: Array.from(s31.data), width: s31.width, height: s31.height, type: s31.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."),
 {});
}
var $d = 0, Ac = new P(), Kt = class s4 extends jn {
  constructor(e = s4.DEFAULT_IMAGE, t = s4.DEFAULT_MAPPING, n = Qt, i = Qt, r = wn, o = _i, a = xn, l = Dn, c = s4.DEFAULT_ANISOTROPY, h = si) {

    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: $d++ }), this.uuid = Nn(), this.name = "", this.source = new xs(e),
 this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = i, this.magFilter = r, this.minFilter = o, this.anisotropy = c,
 this.format = a, this.internalFormat = null, this.type = l, this.offset = new ee(0, 0), this.repeat = new ee(1, 1), this.center = new ee(0,
 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Ke(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true,
 this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null,
 this.isRenderTargetTexture = false, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0;
  }
  get width() {
    return this.source.getSize(Ac).x;
  }
  get height() {
    return this.source.getSize(Ac).y;
  }
  get depth() {
    return this.source.getSize(Ac).z;
  }
  get image() {
    return this.source.data;
  }
  set image(e = null) {
    this.source.data = e;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel,
 this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format,
 this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center),
 this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps,
 this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace,
 this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)),
 this.needsUpdate = true, this;
  }
  setValues(e) {
    for (let t in e) {
      let n = e[t];
      if (n === void 0) {
        console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);
        continue;
      }
      let i = this[t];
      if (i === void 0) {
        console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      i && n && i.isVector2 && n.isVector2 || i && n && i.isVector3 && n.isVector3 || i && n && i.isMatrix3 && n.isMatrix3 ? i.copy(n) : this[t] = n;
    }
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string";
    if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
    let n = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(e).uuid,
 mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x,
 this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type,
 colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps,
 premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(e) {
    if (this.mapping !== _l) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
      case Hn:
        e.x = e.x - Math.floor(e.x);
        break;
      case Qt:
        e.x = e.x < 0 ? 0 : 1;
        break;
      case Lo:
        Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
        break;
    }
    if (e.y < 0 || e.y > 1) switch (this.wrapT) {
      case Hn:
        e.y = e.y - Math.floor(e.y);
        break;
      case Qt:
        e.y = e.y < 0 ? 0 : 1;
        break;
      case Lo:
        Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
        break;
    }
    return this.flipY && (e.y = 1 - e.y), e;
  }
  set needsUpdate(e) {
    e === true && (this.version++, this.source.needsUpdate = true);
  }
  set needsPMREMUpdate(e) {
    e === true && this.pmremVersion++;
  }
};
Kt.DEFAULT_IMAGE = null;
Kt.DEFAULT_MAPPING = _l;
Kt.DEFAULT_ANISOTROPY = 1;
var mt = class s5 {
  constructor(e = 0, t = 0, n = 0, i = 1) {
    s5.prototype.isVector4 = true, this.x = e, this.y = t, this.z = n, this.w = i;
  }
  get width() {
    return this.z;
  }
  set width(e) {
    this.z = e;
  }
  get height() {
    return this.w;
  }
  set height(e) {
    this.w = e;
  }
  set(e, t, n, i) {
    return this.x = e, this.y = t, this.z = n, this.w = i, this;
  }
  setScalar(e) {
    return this.x = e, this.y = e, this.z = e, this.w = e, this;
  }
  setX(e) {
    return this.x = e, this;
  }
  setY(e) {
    return this.y = e, this;
  }
  setZ(e) {
    return this.z = e, this;
  }
  setW(e) {
    return this.w = e, this;
  }
  setComponent(e, t) {
    switch (e) {
      case 0:
        this.x = t;
        break;
      case 1:
        this.y = t;
        break;
      case 2:
        this.z = t;
        break;
      case 3:
        this.w = t;
        break;
      default:
        throw new Error("index is out of range: " + e);
    }
    return this;
  }
  getComponent(e) {
    switch (e) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + e);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(e) {
    return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
  }
  add(e) {
    return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
  }
  addScalar(e) {
    return this.x += e, this.y += e, this.z += e, this.w += e, this;
  }
  addVectors(e, t) {
    return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
  }
  addScaledVector(e, t) {
    return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
  }
  sub(e) {
    return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
  }
  subScalar(e) {
    return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
  }
  subVectors(e, t) {
    return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
  }
  multiply(e) {
    return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
  }
  multiplyScalar(e) {
    return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
  }
  applyMatrix4(e) {
    let t = this.x, n = this.y, i = this.z, r = this.w, o = e.elements;
    return this.x = o[0] * t + o[4] * n + o[8] * i + o[12] * r, this.y = o[1] * t + o[5] * n + o[9] * i + o[13] * r, this.z = o[2] * t + o[6] * n + o[10] * i + o[14] * r,
 this.w = o[3] * t + o[7] * n + o[11] * i + o[15] * r, this;
  }
  divide(e) {
    return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
  }
  divideScalar(e) {
    return this.multiplyScalar(1 / e);
  }
  setAxisAngleFromQuaternion(e) {
    this.w = 2 * Math.acos(e.w);
    let t = Math.sqrt(1 - e.w * e.w);
    return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
  }
  setAxisAngleFromRotationMatrix(e) {
    let t, n, i, r, l = e.elements, c = l[0], h = l[4], p = l[8], u = l[1], d = l[5], g = l[9], x = l[2], m = l[6], f = l[10];
    if (Math.abs(h - u) < 0.01 && Math.abs(p - x) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + u) < 0.1 && Math.abs(p + x) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(c + d + f - 3) < 0.1) return this.set(1, 0, 0,
 0), this;
      t = Math.PI;
      let M = (c + 1) / 2, y = (d + 1) / 2, b = (f + 1) / 2, v = (h + u) / 4, w = (p + x) / 4, A = (g + m) / 4;
      return M > y && M > b ? M < 0.01 ? (n = 0, i = 0.707106781, r = 0.707106781) : (n = Math.sqrt(M), i = v / n, r = w / n) : y > b ? y < 0.01 ? (n = 0.707106781,
 i = 0, r = 0.707106781) : (i = Math.sqrt(y), n = v / i, r = A / i) : b < 0.01 ? (n = 0.707106781, i = 0.707106781, r = 0) : (r = Math.sqrt(b),
 n = w / r, i = A / r), this.set(n, i, r, t), this;
    }
    let _ = Math.sqrt((m - g) * (m - g) + (p - x) * (p - x) + (u - h) * (u - h));
    return Math.abs(_) < 1e-3 && (_ = 1), this.x = (m - g) / _, this.y = (p - x) / _, this.z = (u - h) / _, this.w = Math.acos((c + d + f - 1) / 2),
 this;
  }
  setFromMatrixPosition(e) {
    let t = e.elements;
    return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
  }
  clamp(e, t) {
    return this.x = Qe(this.x, e.x, t.x), this.y = Qe(this.y, e.y, t.y), this.z = Qe(this.z, e.z, t.z), this.w = Qe(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = Qe(this.x, e, t), this.y = Qe(this.y, e, t), this.z = Qe(this.z, e, t), this.w = Qe(this.w, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Qe(n, e, t));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(e) {
    return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(e) {
    return this.normalize().multiplyScalar(e);
  }
  lerp(e, t) {
    return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
  }
  lerpVectors(e, t, n) {
    return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
  }
  equals(e) {
    return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
  }
  fromArray(e, t = 0) {
    return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
  }
  fromBufferAttribute(e, t) {
    return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}, Ho = class extends jn {
  constructor(e = 1, t = 1, n = {}) {
    super(), n = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: wn, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true,
 resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false }, n), this.isRenderTarget = true, this.width = e,
 this.height = t, this.depth = n.depth, this.scissor = new mt(0, 0, e, t), this.scissorTest = false, this.viewport = new mt(0, 0, e, t);
    let i = { width: e, height: t, depth: n.depth }, r = new Kt(i);
    this.textures = [];
    let o = n.count;
    for (let a = 0; a < o; a++) this.textures[a] = r.clone(), this.textures[a].isRenderTargetTexture = true, this.textures[a].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer,
 this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples,
 this.multiview = n.multiview;
  }
  _setTextureOptions(e = {}) {
    let t = { minFilter: wn, generateMipmaps: false, flipY: false, internalFormat: null };
    e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR),
 e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format),
 e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace),
 e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
    for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(t);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(e) {
    this.textures[0] = e;
  }
  set depthTexture(e) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), e !== null && (e.renderTarget = this), this._depthTexture = e;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(e, t, n = 1) {
    if (this.width !== e || this.height !== t || this.depth !== n) {
      this.width = e, this.height = t, this.depth = n;
      for (let i = 0, r = this.textures.length; i < r; i++) this.textures[i].image.width = e, this.textures[i].image.height = t, this.textures[i].image.depth = n,
 this.textures[i].isArrayTexture = this.textures[i].image.depth > 1;
      this.dispose();
    }
    this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport),
 this.textures.length = 0;
    for (let t = 0, n = e.textures.length; t < n; t++) {
      this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = true, this.textures[t].renderTarget = this;
      let i = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new xs(i);
    }
    return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer,
 e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, qt = class extends Ho {
  constructor(e = 1, t = 1, n = {}) {
    super(e, t, n), this.isWebGLRenderTarget = true;
  }
}, dr = class extends Kt {
  constructor(e = null, t = 1, n = 1, i = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: e, width: t, height: n, depth: i }, this.magFilter = en, this.minFilter = en,
 this.wrapR = Qt, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
};
var Bo = class extends Kt {
  constructor(e = null, t = 1, n = 1, i = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: e, width: t, height: n, depth: i }, this.magFilter = en, this.minFilter = en,
 this.wrapR = Qt, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
};
var Bn = class {
  constructor(e = new P(1 / 0, 1 / 0, 1 / 0), t = new P(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(Mn.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(Mn.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    let n = Mn.copy(t).multiplyScalar(0.5);
    return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
  }
  setFromObject(e, t = false) {
    return this.makeEmpty(), this.expandByObject(e, t);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.min.copy(e.min), this.max.copy(e.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(e) {
    return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
  }
  expandByPoint(e) {
    return this.min.min(e), this.max.max(e), this;
  }
  expandByVector(e) {
    return this.min.sub(e), this.max.add(e), this;
  }
  expandByScalar(e) {
    return this.min.addScalar(-e), this.max.addScalar(e), this;
  }
  expandByObject(e, t = false) {
    e.updateWorldMatrix(false, false);
    let n = e.geometry;
    if (n !== void 0) {
      let r = n.getAttribute("position");
      if (t === true && r !== void 0 && e.isInstancedMesh !== true) for (let o = 0, a = r.count; o < a; o++) e.isMesh === true ? e.getVertexPosition(o,
 Mn) : Mn.fromBufferAttribute(r, o), Mn.applyMatrix4(e.matrixWorld), this.expandByPoint(Mn);
      else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), eo.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(),
 eo.copy(n.boundingBox)), eo.applyMatrix4(e.matrixWorld), this.union(eo);
    }
    let i = e.children;
    for (let r = 0, o = i.length; r < o; r++) this.expandByObject(i[r], t);
    return this;
  }
  containsPoint(e) {
    return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
  }
  containsBox(e) {
    return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
  }
  getParameter(e, t) {
    return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(e) {
    return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
  }
  intersectsSphere(e) {
    return this.clampPoint(e.center, Mn), Mn.distanceToSquared(e.center) <= e.radius * e.radius;
  }
  intersectsPlane(e) {
    let t, n;
    return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x),
 e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y),
 e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z),
 t <= -e.constant && n >= -e.constant;
  }
  intersectsTriangle(e) {
    if (this.isEmpty()) return false;
    this.getCenter(Ys), to.subVectors(this.max, Ys), Ki.subVectors(e.a, Ys), ji.subVectors(e.b, Ys), Qi.subVectors(e.c, Ys), ai.subVectors(ji,
 Ki), ci.subVectors(Qi, ji), bi.subVectors(Ki, Qi);
    let t = [0, -ai.z, ai.y, 0, -ci.z, ci.y, 0, -bi.z, bi.y, ai.z, 0, -ai.x, ci.z, 0, -ci.x, bi.z, 0, -bi.x, -ai.y, ai.x, 0, -ci.y, ci.x, 0,
 -bi.y, bi.x, 0];
    return !Cc(t, Ki, ji, Qi, to) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Cc(t, Ki, ji, Qi, to)) ? false : (no.crossVectors(ai, ci), t = [no.x,
 no.y, no.z], Cc(t, Ki, ji, Qi, to));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, Mn).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(Mn).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (Xn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Xn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e),
 Xn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Xn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Xn[4].set(this.max.x,
 this.min.y, this.min.z).applyMatrix4(e), Xn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Xn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e),
 Xn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Xn), this);
  }
  translate(e) {
    return this.min.add(e), this.max.add(e), this;
  }
  equals(e) {
    return e.min.equals(this.min) && e.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(e) {
    return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
  }
}, Xn = [new P(), new P(), new P(), new P(), new P(), new P(), new P(), new P()], Mn = new P(), eo = new Bn(), Ki = new P(), ji = new P(), Qi = new P(),
 ai = new P(), ci = new P(), bi = new P(), Ys = new P(), to = new P(), no = new P(), Ti = new P();
function Cc(s31, e, t, n, i) {
  for (let r = 0, o = s31.length - 3; r <= o; r += 3) {
    Ti.fromArray(s31, r);
    let a = i.x * Math.abs(Ti.x) + i.y * Math.abs(Ti.y) + i.z * Math.abs(Ti.z), l = e.dot(Ti), c = t.dot(Ti), h = n.dot(Ti);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > a) return false;
  }
  return true;
}
var Zd = new Bn(), qs = new P(), Pc = new P(), On = class {
  constructor(e = new P(), t = -1) {
    this.isSphere = true, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    let n = this.center;
    t !== void 0 ? n.copy(t) : Zd.setFromPoints(e).getCenter(n);
    let i = 0;
    for (let r = 0, o = e.length; r < o; r++) i = Math.max(i, n.distanceToSquared(e[r]));
    return this.radius = Math.sqrt(i), this;
  }
  copy(e) {
    return this.center.copy(e.center), this.radius = e.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(e) {
    return e.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(e) {
    return e.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(e) {
    let t = this.radius + e.radius;
    return e.center.distanceToSquared(this.center) <= t * t;
  }
  intersectsBox(e) {
    return e.intersectsSphere(this);
  }
  intersectsPlane(e) {
    return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(e, t) {
    let n = this.center.distanceToSquared(e);
    return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
  }
  getBoundingBox(e) {
    return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
  }
  applyMatrix4(e) {
    return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
  }
  translate(e) {
    return this.center.add(e), this;
  }
  expandByPoint(e) {
    if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
    qs.subVectors(e, this.center);
    let t = qs.lengthSq();
    if (t > this.radius * this.radius) {
      let n = Math.sqrt(t), i = (n - this.radius) * 0.5;
      this.center.addScaledVector(qs, i / n), this.radius += i;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === true ? this.radius = Math.max(this.radius,
 e.radius) : (Pc.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(qs.copy(e.center).add(Pc)), this.expandByPoint(qs.copy(e.center).sub(Pc))),
 this);
  }
  equals(e) {
    return e.center.equals(this.center) && e.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(e) {
    return this.radius = e.radius, this.center.fromArray(e.center), this;
  }
}, Yn = new P(), Ic = new P(), io = new P(), li = new P(), Dc = new P(), so = new P(), Lc = new P(), Di = class {
  constructor(e = new P(), t = new P(0, 0, -1)) {
    this.origin = e, this.direction = t;
  }
  set(e, t) {
    return this.origin.copy(e), this.direction.copy(t), this;
  }
  copy(e) {
    return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
  }
  at(e, t) {
    return t.copy(this.origin).addScaledVector(this.direction, e);
  }
  lookAt(e) {
    return this.direction.copy(e).sub(this.origin).normalize(), this;
  }
  recast(e) {
    return this.origin.copy(this.at(e, Yn)), this;
  }
  closestPointToPoint(e, t) {
    t.subVectors(e, this.origin);
    let n = t.dot(this.direction);
    return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(e) {
    return Math.sqrt(this.distanceSqToPoint(e));
  }
  distanceSqToPoint(e) {
    let t = Yn.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (Yn.copy(this.origin).addScaledVector(this.direction, t), Yn.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, n, i) {
    Ic.copy(e).add(t).multiplyScalar(0.5), io.copy(t).sub(e).normalize(), li.copy(this.origin).sub(Ic);
    let r = e.distanceTo(t) * 0.5, o = -this.direction.dot(io), a = li.dot(this.direction), l = -li.dot(io), c = li.lengthSq(), h = Math.abs(1 - o * o),
 p, u, d, g;
    if (h > 0) if (p = o * l - a, u = o * a - l, g = r * h, p >= 0) if (u >= -g) if (u <= g) {
      let x = 1 / h;
      p *= x, u *= x, d = p * (p + o * u + 2 * a) + u * (o * p + u + 2 * l) + c;
    } else u = r, p = Math.max(0, -(o * u + a)), d = -p * p + u * (u + 2 * l) + c;
    else u = -r, p = Math.max(0, -(o * u + a)), d = -p * p + u * (u + 2 * l) + c;
    else u <= -g ? (p = Math.max(0, -(-o * r + a)), u = p > 0 ? -r : Math.min(Math.max(-r, -l), r), d = -p * p + u * (u + 2 * l) + c) : u <= g ? (p = 0,
 u = Math.min(Math.max(-r, -l), r), d = u * (u + 2 * l) + c) : (p = Math.max(0, -(o * r + a)), u = p > 0 ? r : Math.min(Math.max(-r, -l), r),
 d = -p * p + u * (u + 2 * l) + c);
    else u = o > 0 ? -r : r, p = Math.max(0, -(o * u + a)), d = -p * p + u * (u + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, p), i && i.copy(Ic).addScaledVector(io, u), d;
  }
  intersectSphere(e, t) {
    Yn.subVectors(e.center, this.origin);
    let n = Yn.dot(this.direction), i = Yn.dot(Yn) - n * n, r = e.radius * e.radius;
    if (i > r) return null;
    let o = Math.sqrt(r - i), a = n - o, l = n + o;
    return l < 0 ? null : a < 0 ? this.at(l, t) : this.at(a, t);
  }
  intersectsSphere(e) {
    return e.radius < 0 ? false : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
  }
  distanceToPlane(e) {
    let t = e.normal.dot(this.direction);
    if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
    let n = -(this.origin.dot(e.normal) + e.constant) / t;
    return n >= 0 ? n : null;
  }
  intersectPlane(e, t) {
    let n = this.distanceToPlane(e);
    return n === null ? null : this.at(n, t);
  }
  intersectsPlane(e) {
    let t = e.distanceToPoint(this.origin);
    return t === 0 || e.normal.dot(this.direction) * t < 0;
  }
  intersectBox(e, t) {
    let n, i, r, o, a, l, c = 1 / this.direction.x, h = 1 / this.direction.y, p = 1 / this.direction.z, u = this.origin;
    return c >= 0 ? (n = (e.min.x - u.x) * c, i = (e.max.x - u.x) * c) : (n = (e.max.x - u.x) * c, i = (e.min.x - u.x) * c), h >= 0 ? (r = (e.min.y - u.y) * h,
 o = (e.max.y - u.y) * h) : (r = (e.max.y - u.y) * h, o = (e.min.y - u.y) * h), n > o || r > i || ((r > n || isNaN(n)) && (n = r), (o < i || isNaN(i)) && (i = o),
 p >= 0 ? (a = (e.min.z - u.z) * p, l = (e.max.z - u.z) * p) : (a = (e.max.z - u.z) * p, l = (e.min.z - u.z) * p), n > l || a > i) || ((a > n || n !== n) && (n = a),
 (l < i || i !== i) && (i = l), i < 0) ? null : this.at(n >= 0 ? n : i, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, Yn) !== null;
  }
  intersectTriangle(e, t, n, i, r) {
    Dc.subVectors(t, e), so.subVectors(n, e), Lc.crossVectors(Dc, so);
    let o = this.direction.dot(Lc), a;
    if (o > 0) {
      if (i) return null;
      a = 1;
    } else if (o < 0) a = -1, o = -o;
    else return null;
    li.subVectors(this.origin, e);
    let l = a * this.direction.dot(so.crossVectors(li, so));
    if (l < 0) return null;
    let c = a * this.direction.dot(Dc.cross(li));
    if (c < 0 || l + c > o) return null;
    let h = -a * li.dot(Lc);
    return h < 0 ? null : this.at(h / o, r);
  }
  applyMatrix4(e) {
    return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
  }
  equals(e) {
    return e.origin.equals(this.origin) && e.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, ut = class s6 {
  constructor(e, t, n, i, r, o, a, l, c, h, p, u, d, g, x, m) {
    s6.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, i, r,
 o, a, l, c, h, p, u, d, g, x, m);
  }
  set(e, t, n, i, r, o, a, l, c, h, p, u, d, g, x, m) {
    let f = this.elements;
    return f[0] = e, f[4] = t, f[8] = n, f[12] = i, f[1] = r, f[5] = o, f[9] = a, f[13] = l, f[2] = c, f[6] = h, f[10] = p, f[14] = u, f[3] = d,
 f[7] = g, f[11] = x, f[15] = m, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new s6().fromArray(this.elements);
  }
  copy(e) {
    let t = this.elements, n = e.elements;
    return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9],
 t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
  }
  copyPosition(e) {
    let t = this.elements, n = e.elements;
    return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
  }
  setFromMatrix3(e) {
    let t = e.elements;
    return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(e, t, n) {
    return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(e, t, n) {
    return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(e) {
    let t = this.elements, n = e.elements, i = 1 / es.setFromMatrixColumn(e, 0).length(), r = 1 / es.setFromMatrixColumn(e, 1).length(), o = 1 / es.setFromMatrixColumn(e,
 2).length();
    return t[0] = n[0] * i, t[1] = n[1] * i, t[2] = n[2] * i, t[3] = 0, t[4] = n[4] * r, t[5] = n[5] * r, t[6] = n[6] * r, t[7] = 0, t[8] = n[8] * o,
 t[9] = n[9] * o, t[10] = n[10] * o, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    let t = this.elements, n = e.x, i = e.y, r = e.z, o = Math.cos(n), a = Math.sin(n), l = Math.cos(i), c = Math.sin(i), h = Math.cos(r), p = Math.sin(r);
    if (e.order === "XYZ") {
      let u = o * h, d = o * p, g = a * h, x = a * p;
      t[0] = l * h, t[4] = -l * p, t[8] = c, t[1] = d + g * c, t[5] = u - x * c, t[9] = -a * l, t[2] = x - u * c, t[6] = g + d * c, t[10] = o * l;
    } else if (e.order === "YXZ") {
      let u = l * h, d = l * p, g = c * h, x = c * p;
      t[0] = u + x * a, t[4] = g * a - d, t[8] = o * c, t[1] = o * p, t[5] = o * h, t[9] = -a, t[2] = d * a - g, t[6] = x + u * a, t[10] = o * l;
    } else if (e.order === "ZXY") {
      let u = l * h, d = l * p, g = c * h, x = c * p;
      t[0] = u - x * a, t[4] = -o * p, t[8] = g + d * a, t[1] = d + g * a, t[5] = o * h, t[9] = x - u * a, t[2] = -o * c, t[6] = a, t[10] = o * l;
    } else if (e.order === "ZYX") {
      let u = o * h, d = o * p, g = a * h, x = a * p;
      t[0] = l * h, t[4] = g * c - d, t[8] = u * c + x, t[1] = l * p, t[5] = x * c + u, t[9] = d * c - g, t[2] = -c, t[6] = a * l, t[10] = o * l;
    } else if (e.order === "YZX") {
      let u = o * l, d = o * c, g = a * l, x = a * c;
      t[0] = l * h, t[4] = x - u * p, t[8] = g * p + d, t[1] = p, t[5] = o * h, t[9] = -a * h, t[2] = -c * h, t[6] = d * p + g, t[10] = u - x * p;
    } else if (e.order === "XZY") {
      let u = o * l, d = o * c, g = a * l, x = a * c;
      t[0] = l * h, t[4] = -p, t[8] = c * h, t[1] = u * p + x, t[5] = o * h, t[9] = d * p - g, t[2] = g * p - d, t[6] = a * h, t[10] = x * p + u;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(Jd, e, Kd);
  }
  lookAt(e, t, n) {
    let i = this.elements;
    return rn.subVectors(e, t), rn.lengthSq() === 0 && (rn.z = 1), rn.normalize(), hi.crossVectors(n, rn), hi.lengthSq() === 0 && (Math.abs(n.z) === 1 ? rn.x += 1e-4 : rn.z += 1e-4,
 rn.normalize(), hi.crossVectors(n, rn)), hi.normalize(), ro.crossVectors(rn, hi), i[0] = hi.x, i[4] = ro.x, i[8] = rn.x, i[1] = hi.y, i[5] = ro.y,
 i[9] = rn.y, i[2] = hi.z, i[6] = ro.z, i[10] = rn.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    let n = e.elements, i = t.elements, r = this.elements, o = n[0], a = n[4], l = n[8], c = n[12], h = n[1], p = n[5], u = n[9], d = n[13],
 g = n[2], x = n[6], m = n[10], f = n[14], _ = n[3], M = n[7], y = n[11], b = n[15], v = i[0], w = i[4], A = i[8], E = i[12], S = i[1], I = i[5],
 L = i[9], U = i[13], F = i[2], B = i[6], k = i[10], q = i[14], G = i[3], ie = i[7], W = i[11], oe = i[15];
    return r[0] = o * v + a * S + l * F + c * G, r[4] = o * w + a * I + l * B + c * ie, r[8] = o * A + a * L + l * k + c * W, r[12] = o * E + a * U + l * q + c * oe,
 r[1] = h * v + p * S + u * F + d * G, r[5] = h * w + p * I + u * B + d * ie, r[9] = h * A + p * L + u * k + d * W, r[13] = h * E + p * U + u * q + d * oe,
 r[2] = g * v + x * S + m * F + f * G, r[6] = g * w + x * I + m * B + f * ie, r[10] = g * A + x * L + m * k + f * W, r[14] = g * E + x * U + m * q + f * oe,
 r[3] = _ * v + M * S + y * F + b * G, r[7] = _ * w + M * I + y * B + b * ie, r[11] = _ * A + M * L + y * k + b * W, r[15] = _ * E + M * U + y * q + b * oe,
 this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e,
 t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    let e = this.elements, t = e[0], n = e[4], i = e[8], r = e[12], o = e[1], a = e[5], l = e[9], c = e[13], h = e[2], p = e[6], u = e[10], d = e[14],
 g = e[3], x = e[7], m = e[11], f = e[15];
    return g * (+r * l * p - i * c * p - r * a * u + n * c * u + i * a * d - n * l * d) + x * (+t * l * d - t * c * u + r * o * u - i * o * d + i * c * h - r * l * h) + m * (+t * c * p - t * a * d - r * o * p + n * o * d + r * a * h - n * c * h) + f * (-i * a * h - t * l * p + t * a * u + i * o * p - n * o * u + n * l * h);
  }
  transpose() {
    let e = this.elements, t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t,
 t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, n) {
    let i = this.elements;
    return e.isVector3 ? (i[12] = e.x, i[13] = e.y, i[14] = e.z) : (i[12] = e, i[13] = t, i[14] = n), this;
  }
  invert() {
    let e = this.elements, t = e[0], n = e[1], i = e[2], r = e[3], o = e[4], a = e[5], l = e[6], c = e[7], h = e[8], p = e[9], u = e[10], d = e[11],
 g = e[12], x = e[13], m = e[14], f = e[15], _ = p * m * c - x * u * c + x * l * d - a * m * d - p * l * f + a * u * f, M = g * u * c - h * m * c - g * l * d + o * m * d + h * l * f - o * u * f,
 y = h * x * c - g * p * c + g * a * d - o * x * d - h * a * f + o * p * f, b = g * p * l - h * x * l - g * a * u + o * x * u + h * a * m - o * p * m,
 v = t * _ + n * M + i * y + r * b;
    if (v === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let w = 1 / v;
    return e[0] = _ * w, e[1] = (x * u * r - p * m * r - x * i * d + n * m * d + p * i * f - n * u * f) * w, e[2] = (a * m * r - x * l * r + x * i * c - n * m * c - a * i * f + n * l * f) * w,
 e[3] = (p * l * r - a * u * r - p * i * c + n * u * c + a * i * d - n * l * d) * w, e[4] = M * w, e[5] = (h * m * r - g * u * r + g * i * d - t * m * d - h * i * f + t * u * f) * w,
 e[6] = (g * l * r - o * m * r - g * i * c + t * m * c + o * i * f - t * l * f) * w, e[7] = (o * u * r - h * l * r + h * i * c - t * u * c - o * i * d + t * l * d) * w,
 e[8] = y * w, e[9] = (g * p * r - h * x * r - g * n * d + t * x * d + h * n * f - t * p * f) * w, e[10] = (o * x * r - g * a * r + g * n * c - t * x * c - o * n * f + t * a * f) * w,
 e[11] = (h * a * r - o * p * r - h * n * c + t * p * c + o * n * d - t * a * d) * w, e[12] = b * w, e[13] = (h * x * i - g * p * i + g * n * u - t * x * u - h * n * m + t * p * m) * w,
 e[14] = (g * a * i - o * x * i - g * n * l + t * x * l + o * n * m - t * a * m) * w, e[15] = (o * p * i - h * a * i + h * n * l - t * p * l - o * n * u + t * a * u) * w,
 this;
  }
  scale(e) {
    let t = this.elements, n = e.x, i = e.y, r = e.z;
    return t[0] *= n, t[4] *= i, t[8] *= r, t[1] *= n, t[5] *= i, t[9] *= r, t[2] *= n, t[6] *= i, t[10] *= r, t[3] *= n, t[7] *= i, t[11] *= r,
 this;
  }
  getMaxScaleOnAxis() {
    let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], i = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, n, i));
  }
  makeTranslation(e, t, n) {
    return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0,
 0, 1), this;
  }
  makeRotationX(e) {
    let t = Math.cos(e), n = Math.sin(e);
    return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(e) {
    let t = Math.cos(e), n = Math.sin(e);
    return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(e) {
    let t = Math.cos(e), n = Math.sin(e);
    return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(e, t) {
    let n = Math.cos(t), i = Math.sin(t), r = 1 - n, o = e.x, a = e.y, l = e.z, c = r * o, h = r * a;
    return this.set(c * o + n, c * a - i * l, c * l + i * a, 0, c * a + i * l, h * a + n, h * l - i * o, 0, c * l - i * a, h * l + i * o, r * l * l + n,
 0, 0, 0, 0, 1), this;
  }
  makeScale(e, t, n) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, n, i, r, o) {
    return this.set(1, n, r, 0, e, 1, o, 0, t, i, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, n) {
    let i = this.elements, r = t._x, o = t._y, a = t._z, l = t._w, c = r + r, h = o + o, p = a + a, u = r * c, d = r * h, g = r * p, x = o * h,
 m = o * p, f = a * p, _ = l * c, M = l * h, y = l * p, b = n.x, v = n.y, w = n.z;
    return i[0] = (1 - (x + f)) * b, i[1] = (d + y) * b, i[2] = (g - M) * b, i[3] = 0, i[4] = (d - y) * v, i[5] = (1 - (u + f)) * v, i[6] = (m + _) * v,
 i[7] = 0, i[8] = (g + M) * w, i[9] = (m - _) * w, i[10] = (1 - (u + x)) * w, i[11] = 0, i[12] = e.x, i[13] = e.y, i[14] = e.z, i[15] = 1, this;
  }
  decompose(e, t, n) {
    let i = this.elements, r = es.set(i[0], i[1], i[2]).length(), o = es.set(i[4], i[5], i[6]).length(), a = es.set(i[8], i[9], i[10]).length();
    this.determinant() < 0 && (r = -r), e.x = i[12], e.y = i[13], e.z = i[14], vn.copy(this);
    let c = 1 / r, h = 1 / o, p = 1 / a;
    return vn.elements[0] *= c, vn.elements[1] *= c, vn.elements[2] *= c, vn.elements[4] *= h, vn.elements[5] *= h, vn.elements[6] *= h, vn.elements[8] *= p,
 vn.elements[9] *= p, vn.elements[10] *= p, t.setFromRotationMatrix(vn), n.x = r, n.y = o, n.z = a, this;
  }
  makePerspective(e, t, n, i, r, o, a = bn, l = false) {
    let c = this.elements, h = 2 * r / (t - e), p = 2 * r / (n - i), u = (t + e) / (t - e), d = (n + i) / (n - i), g, x;
    if (l) g = r / (o - r), x = o * r / (o - r);
    else if (a === bn) g = -(o + r) / (o - r), x = -2 * o * r / (o - r);
    else if (a === hr) g = -o / (o - r), x = -o * r / (o - r);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return c[0] = h, c[4] = 0, c[8] = u, c[12] = 0, c[1] = 0, c[5] = p, c[9] = d, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = g, c[14] = x, c[3] = 0,
 c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  makeOrthographic(e, t, n, i, r, o, a = bn, l = false) {
    let c = this.elements, h = 2 / (t - e), p = 2 / (n - i), u = -(t + e) / (t - e), d = -(n + i) / (n - i), g, x;
    if (l) g = 1 / (o - r), x = o / (o - r);
    else if (a === bn) g = -2 / (o - r), x = -(o + r) / (o - r);
    else if (a === hr) g = -1 / (o - r), x = -r / (o - r);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return c[0] = h, c[4] = 0, c[8] = 0, c[12] = u, c[1] = 0, c[5] = p, c[9] = 0, c[13] = d, c[2] = 0, c[6] = 0, c[10] = g, c[14] = x, c[3] = 0,
 c[7] = 0, c[11] = 0, c[15] = 1, this;
  }
  equals(e) {
    let t = this.elements, n = e.elements;
    for (let i = 0; i < 16; i++) if (t[i] !== n[i]) return false;
    return true;
  }
  fromArray(e, t = 0) {
    for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
    return this;
  }
  toArray(e = [], t = 0) {
    let n = this.elements;
    return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7],
 e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15],
 e;
  }
}, es = new P(), vn = new ut(), Jd = new P(0, 0, 0), Kd = new P(1, 1, 1), hi = new P(), ro = new P(), rn = new P(), gh = new ut(), xh = new Qn(),
 Rn = class s7 {
  constructor(e = 0, t = 0, n = 0, i = s7.DEFAULT_ORDER) {
    this.isEuler = true, this._x = e, this._y = t, this._z = n, this._order = i;
  }
  get x() {
    return this._x;
  }
  set x(e) {
    this._x = e, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(e) {
    this._y = e, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(e) {
    this._z = e, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(e) {
    this._order = e, this._onChangeCallback();
  }
  set(e, t, n, i = this._order) {
    return this._x = e, this._y = t, this._z = n, this._order = i, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, n = true) {
    let i = e.elements, r = i[0], o = i[4], a = i[8], l = i[1], c = i[5], h = i[9], p = i[2], u = i[6], d = i[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(Qe(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-h, d), this._z = Math.atan2(-o, r)) : (this._x = Math.atan2(u,
 c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Qe(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(a, d), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-p,
 r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Qe(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(-p, d), this._z = Math.atan2(-o, c)) : (this._y = 0,
 this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Qe(p, -1, 1)), Math.abs(p) < 0.9999999 ? (this._x = Math.atan2(u, d), this._z = Math.atan2(l, r)) : (this._x = 0,
 this._z = Math.atan2(-o, c));
        break;
      case "YZX":
        this._z = Math.asin(Qe(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-p, r)) : (this._x = 0,
 this._y = Math.atan2(a, d));
        break;
      case "XZY":
        this._z = Math.asin(-Qe(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(u, c), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-h,
 d), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, n === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, n) {
    return gh.makeRotationFromQuaternion(e), this.setFromRotationMatrix(gh, t, n);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return xh.setFromEuler(this), this.setFromQuaternion(xh, e);
  }
  equals(e) {
    return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
  }
  fromArray(e) {
    return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
  }
  _onChange(e) {
    return this._onChangeCallback = e, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
};
Rn.DEFAULT_ORDER = "XYZ";
var _s = class {
  constructor() {
    this.mask = 1;
  }
  set(e) {
    this.mask = (1 << e | 0) >>> 0;
  }
  enable(e) {
    this.mask |= 1 << e | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(e) {
    this.mask ^= 1 << e | 0;
  }
  disable(e) {
    this.mask &= ~(1 << e | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(e) {
    return (this.mask & e.mask) !== 0;
  }
  isEnabled(e) {
    return (this.mask & (1 << e | 0)) !== 0;
  }
}, jd = 0, _h = new P(), ts = new Qn(), qn = new ut(), oo = new P(), $s = new P(), Qd = new P(), ef = new Qn(), yh = new P(1, 0, 0), Mh = new P(0,
 1, 0), vh = new P(0, 0, 1), Eh = { type: "added" }, tf = { type: "removed" }, ns = { type: "childadded", child: null }, Uc = { type: "childremoved",
 child: null }, It = class s8 extends jn {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: jd++ }), this.uuid = Nn(), this.name = "", this.type = "Object3D",
 this.parent = null, this.children = [], this.up = s8.DEFAULT_UP.clone();
    let e = new P(), t = new Rn(), n = new Qn(), i = new P(1, 1, 1);
    function r() {
      n.setFromEuler(t, false);
    }
    function o() {
      t.setFromQuaternion(n, void 0, false);
    }
    t._onChange(r), n._onChange(o), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: e }, rotation: {
 configurable: true, enumerable: true, value: t }, quaternion: { configurable: true, enumerable: true, value: n }, scale: { configurable: true,
 enumerable: true, value: i }, modelViewMatrix: { value: new ut() }, normalMatrix: { value: new Ke() } }), this.matrix = new ut(), this.matrixWorld = new ut(),
 this.matrixAutoUpdate = s8.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = s8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false,
 this.layers = new _s(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0,
 this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(e) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(e) {
    return this.quaternion.premultiply(e), this;
  }
  setRotationFromAxisAngle(e, t) {
    this.quaternion.setFromAxisAngle(e, t);
  }
  setRotationFromEuler(e) {
    this.quaternion.setFromEuler(e, true);
  }
  setRotationFromMatrix(e) {
    this.quaternion.setFromRotationMatrix(e);
  }
  setRotationFromQuaternion(e) {
    this.quaternion.copy(e);
  }
  rotateOnAxis(e, t) {
    return ts.setFromAxisAngle(e, t), this.quaternion.multiply(ts), this;
  }
  rotateOnWorldAxis(e, t) {
    return ts.setFromAxisAngle(e, t), this.quaternion.premultiply(ts), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(yh, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(Mh, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(vh, e);
  }
  translateOnAxis(e, t) {
    return _h.copy(e).applyQuaternion(this.quaternion), this.position.add(_h.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(yh, e);
  }
  translateY(e) {
    return this.translateOnAxis(Mh, e);
  }
  translateZ(e) {
    return this.translateOnAxis(vh, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(qn.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, n) {
    e.isVector3 ? oo.copy(e) : oo.set(e, t, n);
    let i = this.parent;
    this.updateWorldMatrix(true, false), $s.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? qn.lookAt($s, oo, this.up) : qn.lookAt(oo,
 $s, this.up), this.quaternion.setFromRotationMatrix(qn), i && (qn.extractRotation(i.matrixWorld), ts.setFromRotationMatrix(qn), this.quaternion.premultiply(ts.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
      return this;
    }
    return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(),
 e.parent = this, this.children.push(e), e.dispatchEvent(Eh), ns.child = e, this.dispatchEvent(ns), ns.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",
 e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
      return this;
    }
    let t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(tf), Uc.child = e, this.dispatchEvent(Uc), Uc.child = null),
 this;
  }
  removeFromParent() {
    let e = this.parent;
    return e !== null && e.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(e) {
    return this.updateWorldMatrix(true, false), qn.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false),
 qn.multiply(e.parent.matrixWorld)), e.applyMatrix4(qn), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(false,
 true), e.dispatchEvent(Eh), ns.child = e, this.dispatchEvent(ns), ns.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let n = 0, i = this.children.length; n < i; n++) {
      let o = this.children[n].getObjectByProperty(e, t);
      if (o !== void 0) return o;
    }
  }
  getObjectsByProperty(e, t, n = []) {
    this[e] === t && n.push(this);
    let i = this.children;
    for (let r = 0, o = i.length; r < o; r++) i[r].getObjectsByProperty(e, t, n);
    return n;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose($s, e, Qd), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose($s, ef, e), e;
  }
  getWorldDirection(e) {
    this.updateWorldMatrix(true, false);
    let t = this.matrixWorld.elements;
    return e.set(t[8], t[9], t[10]).normalize();
  }
  raycast() {
  }
  traverse(e) {
    e(this);
    let t = this.children;
    for (let n = 0, i = t.length; n < i; n++) t[n].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === false) return;
    e(this);
    let t = this.children;
    for (let n = 0, i = t.length; n < i; n++) t[n].traverseVisible(e);
  }
  traverseAncestors(e) {
    let t = this.parent;
    t !== null && (e(t), t.traverseAncestors(e));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(e) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,
 this.matrix)), this.matrixWorldNeedsUpdate = false, e = true);
    let t = this.children;
    for (let n = 0, i = t.length; n < i; n++) t[n].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t) {
    let n = this.parent;
    if (e === true && n !== null && n.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,
 this.matrix)), t === true) {
      let i = this.children;
      for (let r = 0, o = i.length; r < o; r++) i[r].updateWorldMatrix(false, true);
    }
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string", n = {};
    t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = {
 version: 4.7, type: "Object", generator: "Object3D.toJSON" });
    let i = {};
    i.uuid = this.uuid, i.type = this.type, this.name !== "" && (i.name = this.name), this.castShadow === true && (i.castShadow = true), this.receiveShadow === true && (i.receiveShadow = true),
 this.visible === false && (i.visible = false), this.frustumCulled === false && (i.frustumCulled = false), this.renderOrder !== 0 && (i.renderOrder = this.renderOrder),
 Object.keys(this.userData).length > 0 && (i.userData = this.userData), i.layers = this.layers.mask, i.matrix = this.matrix.toArray(), i.up = this.up.toArray(),
 this.matrixAutoUpdate === false && (i.matrixAutoUpdate = false), this.isInstancedMesh && (i.type = "InstancedMesh", i.count = this.count, i.instanceMatrix = this.instanceMatrix.toJSON(),
 this.instanceColor !== null && (i.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (i.type = "BatchedMesh", i.perObjectFrustumCulled = this.perObjectFrustumCulled,
 i.sortObjects = this.sortObjects, i.drawRanges = this._drawRanges, i.reservedRanges = this._reservedRanges, i.geometryInfo = this._geometryInfo.map((a) => ({
 ...a, boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0, boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0 })),
 i.instanceInfo = this._instanceInfo.map((a) => ({ ...a })), i.availableInstanceIds = this._availableInstanceIds.slice(), i.availableGeometryIds = this._availableGeometryIds.slice(),
 i.nextIndexStart = this._nextIndexStart, i.nextVertexStart = this._nextVertexStart, i.geometryCount = this._geometryCount, i.maxInstanceCount = this._maxInstanceCount,
 i.maxVertexCount = this._maxVertexCount, i.maxIndexCount = this._maxIndexCount, i.geometryInitialized = this._geometryInitialized, i.matricesTexture = this._matricesTexture.toJSON(e),
 i.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (i.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (i.boundingSphere = this.boundingSphere.toJSON()),
 this.boundingBox !== null && (i.boundingBox = this.boundingBox.toJSON()));
    function r(a, l) {
      return a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(e)), l.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? i.background = this.background.toJSON() : this.background.isTexture && (i.background = this.background.toJSON(e).uuid)),
 this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (i.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      i.geometry = r(e.geometries, this.geometry);
      let a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        let l = a.shapes;
        if (Array.isArray(l)) for (let c = 0, h = l.length; c < h; c++) {
          let p = l[c];
          r(e.shapes, p);
        }
        else r(e.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (i.bindMode = this.bindMode, i.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(e.skeletons,
 this.skeleton), i.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      let a = [];
      for (let l = 0, c = this.material.length; l < c; l++) a.push(r(e.materials, this.material[l]));
      i.material = a;
    } else i.material = r(e.materials, this.material);
    if (this.children.length > 0) {
      i.children = [];
      for (let a = 0; a < this.children.length; a++) i.children.push(this.children[a].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      i.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        let l = this.animations[a];
        i.animations.push(r(e.animations, l));
      }
    }
    if (t) {
      let a = o(e.geometries), l = o(e.materials), c = o(e.textures), h = o(e.images), p = o(e.shapes), u = o(e.skeletons), d = o(e.animations),
 g = o(e.nodes);
      a.length > 0 && (n.geometries = a), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h),
 p.length > 0 && (n.shapes = p), u.length > 0 && (n.skeletons = u), d.length > 0 && (n.animations = d), g.length > 0 && (n.nodes = g);
    }
    return n.object = i, n;
    function o(a) {
      let l = [];
      for (let c in a) {
        let h = a[c];
        delete h.metadata, l.push(h);
      }
      return l;
    }
  }
  clone(e) {
    return new this.constructor().copy(this, e);
  }
  copy(e, t = true) {
    if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion),
 this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate,
 this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow,
 this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.animations = e.animations.slice(),
 this.userData = JSON.parse(JSON.stringify(e.userData)), t === true) for (let n = 0; n < e.children.length; n++) {
      let i = e.children[n];
      this.add(i.clone());
    }
    return this;
  }
};
It.DEFAULT_UP = new P(0, 1, 0);
It.DEFAULT_MATRIX_AUTO_UPDATE = true;
It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
var En = new P(), $n = new P(), Nc = new P(), Zn = new P(), is = new P(), ss = new P(), Sh = new P(), Fc = new P(), Hc = new P(), Bc = new P(),
 Oc = new mt(), zc = new mt(), Gc = new mt(), Jn = class s9 {
  constructor(e = new P(), t = new P(), n = new P()) {
    this.a = e, this.b = t, this.c = n;
  }
  static getNormal(e, t, n, i) {
    i.subVectors(n, t), En.subVectors(e, t), i.cross(En);
    let r = i.lengthSq();
    return r > 0 ? i.multiplyScalar(1 / Math.sqrt(r)) : i.set(0, 0, 0);
  }
  static getBarycoord(e, t, n, i, r) {
    En.subVectors(i, t), $n.subVectors(n, t), Nc.subVectors(e, t);
    let o = En.dot(En), a = En.dot($n), l = En.dot(Nc), c = $n.dot($n), h = $n.dot(Nc), p = o * c - a * a;
    if (p === 0) return r.set(0, 0, 0), null;
    let u = 1 / p, d = (c * l - a * h) * u, g = (o * h - a * l) * u;
    return r.set(1 - d - g, g, d);
  }
  static containsPoint(e, t, n, i) {
    return this.getBarycoord(e, t, n, i, Zn) === null ? false : Zn.x >= 0 && Zn.y >= 0 && Zn.x + Zn.y <= 1;
  }
  static getInterpolation(e, t, n, i, r, o, a, l) {
    return this.getBarycoord(e, t, n, i, Zn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0),
 l.addScaledVector(r, Zn.x), l.addScaledVector(o, Zn.y), l.addScaledVector(a, Zn.z), l);
  }
  static getInterpolatedAttribute(e, t, n, i, r, o) {
    return Oc.setScalar(0), zc.setScalar(0), Gc.setScalar(0), Oc.fromBufferAttribute(e, t), zc.fromBufferAttribute(e, n), Gc.fromBufferAttribute(e,
 i), o.setScalar(0), o.addScaledVector(Oc, r.x), o.addScaledVector(zc, r.y), o.addScaledVector(Gc, r.z), o;
  }
  static isFrontFacing(e, t, n, i) {
    return En.subVectors(n, t), $n.subVectors(e, t), En.cross($n).dot(i) < 0;
  }
  set(e, t, n) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
  }
  setFromPointsAndIndices(e, t, n, i) {
    return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[i]), this;
  }
  setFromAttributeAndIndices(e, t, n, i) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, i), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return En.subVectors(this.c, this.b), $n.subVectors(this.a, this.b), En.cross($n).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return s9.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return s9.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, n, i, r) {
    return s9.getInterpolation(e, this.a, this.b, this.c, t, n, i, r);
  }
  containsPoint(e) {
    return s9.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return s9.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    let n = this.a, i = this.b, r = this.c, o, a;
    is.subVectors(i, n), ss.subVectors(r, n), Fc.subVectors(e, n);
    let l = is.dot(Fc), c = ss.dot(Fc);
    if (l <= 0 && c <= 0) return t.copy(n);
    Hc.subVectors(e, i);
    let h = is.dot(Hc), p = ss.dot(Hc);
    if (h >= 0 && p <= h) return t.copy(i);
    let u = l * p - h * c;
    if (u <= 0 && l >= 0 && h <= 0) return o = l / (l - h), t.copy(n).addScaledVector(is, o);
    Bc.subVectors(e, r);
    let d = is.dot(Bc), g = ss.dot(Bc);
    if (g >= 0 && d <= g) return t.copy(r);
    let x = d * c - l * g;
    if (x <= 0 && c >= 0 && g <= 0) return a = c / (c - g), t.copy(n).addScaledVector(ss, a);
    let m = h * g - d * p;
    if (m <= 0 && p - h >= 0 && d - g >= 0) return Sh.subVectors(r, i), a = (p - h) / (p - h + (d - g)), t.copy(i).addScaledVector(Sh, a);
    let f = 1 / (m + x + u);
    return o = x * f, a = u * f, t.copy(n).addScaledVector(is, o).addScaledVector(ss, a);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}, Cu = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244,
 black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352,
 chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723,
 darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999,
 darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495,
 darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265,
 dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671,
 gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740,
 indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885,
 lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323,
 lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753,
 lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322,
 mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154,
 mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685,
 navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130,
 palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035,
 plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187,
 salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061,
 slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888,
 tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 },
 ui = { h: 0, s: 0, l: 0 }, ao = { h: 0, s: 0, l: 0 };
function kc(s31, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? s31 + (e - s31) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? s31 + (e - s31) * 6 * (2 / 3 - t) : s31;
}
var ye = class {
  constructor(e, t, n) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
  }
  set(e, t, n) {
    if (t === void 0 && n === void 0) {
      let i = e;
      i && i.isColor ? this.copy(i) : typeof i == "number" ? this.setHex(i) : typeof i == "string" && this.setStyle(i);
    } else this.setRGB(e, t, n);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = bt) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, rt.colorSpaceToWorking(this,
 t), this;
  }
  setRGB(e, t, n, i = rt.workingColorSpace) {
    return this.r = e, this.g = t, this.b = n, rt.colorSpaceToWorking(this, i), this;
  }
  setHSL(e, t, n, i = rt.workingColorSpace) {
    if (e = Cl(e, 1), t = Qe(t, 0, 1), n = Qe(n, 0, 1), t === 0) this.r = this.g = this.b = n;
    else {
      let r = n <= 0.5 ? n * (1 + t) : n + t - n * t, o = 2 * n - r;
      this.r = kc(o, r, e + 1 / 3), this.g = kc(o, r, e), this.b = kc(o, r, e - 1 / 3);
    }
    return rt.colorSpaceToWorking(this, i), this;
  }
  setStyle(e, t = bt) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
    }
    let i;
    if (i = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let r, o = i[1], a = i[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1],
 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, t);
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setRGB(Math.min(100, parseInt(r[1],
 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, t);
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360,
 parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, t);
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + e);
      }
    } else if (i = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      let r = i[1], o = r.length;
      if (o === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, t);
      if (o === 6) return this.setHex(parseInt(r, 16), t);
      console.warn("THREE.Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = bt) {
    let n = Cu[e.toLowerCase()];
    return n !== void 0 ? this.setHex(n, t) : console.warn("THREE.Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = Kn(e.r), this.g = Kn(e.g), this.b = Kn(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = fs(e.r), this.g = fs(e.g), this.b = fs(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = bt) {
    return rt.workingToColorSpace(Yt.copy(this), e), Math.round(Qe(Yt.r * 255, 0, 255)) * 65536 + Math.round(Qe(Yt.g * 255, 0, 255)) * 256 + Math.round(Qe(Yt.b * 255,
 0, 255));
  }
  getHexString(e = bt) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = rt.workingColorSpace) {
    rt.workingToColorSpace(Yt.copy(this), t);
    let n = Yt.r, i = Yt.g, r = Yt.b, o = Math.max(n, i, r), a = Math.min(n, i, r), l, c, h = (a + o) / 2;
    if (a === o) l = 0, c = 0;
    else {
      let p = o - a;
      switch (c = h <= 0.5 ? p / (o + a) : p / (2 - o - a), o) {
        case n:
          l = (i - r) / p + (i < r ? 6 : 0);
          break;
        case i:
          l = (r - n) / p + 2;
          break;
        case r:
          l = (n - i) / p + 4;
          break;
      }
      l /= 6;
    }
    return e.h = l, e.s = c, e.l = h, e;
  }
  getRGB(e, t = rt.workingColorSpace) {
    return rt.workingToColorSpace(Yt.copy(this), t), e.r = Yt.r, e.g = Yt.g, e.b = Yt.b, e;
  }
  getStyle(e = bt) {
    rt.workingToColorSpace(Yt.copy(this), e);
    let t = Yt.r, n = Yt.g, i = Yt.b;
    return e !== bt ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(i * 255)})`;
  }
  offsetHSL(e, t, n) {
    return this.getHSL(ui), this.setHSL(ui.h + e, ui.s + t, ui.l + n);
  }
  add(e) {
    return this.r += e.r, this.g += e.g, this.b += e.b, this;
  }
  addColors(e, t) {
    return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
  }
  addScalar(e) {
    return this.r += e, this.g += e, this.b += e, this;
  }
  sub(e) {
    return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
  }
  multiply(e) {
    return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
  }
  multiplyScalar(e) {
    return this.r *= e, this.g *= e, this.b *= e, this;
  }
  lerp(e, t) {
    return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
  }
  lerpColors(e, t, n) {
    return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
  }
  lerpHSL(e, t) {
    this.getHSL(ui), e.getHSL(ao);
    let n = rr(ui.h, ao.h, t), i = rr(ui.s, ao.s, t), r = rr(ui.l, ao.l, t);
    return this.setHSL(n, i, r), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    let t = this.r, n = this.g, i = this.b, r = e.elements;
    return this.r = r[0] * t + r[3] * n + r[6] * i, this.g = r[1] * t + r[4] * n + r[7] * i, this.b = r[2] * t + r[5] * n + r[8] * i, this;
  }
  equals(e) {
    return e.r === this.r && e.g === this.g && e.b === this.b;
  }
  fromArray(e, t = 0) {
    return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
  }
  toArray(e = [], t = 0) {
    return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
  }
  fromBufferAttribute(e, t) {
    return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}, Yt = new ye();
ye.NAMES = Cu;
var nf = 0, An = class extends jn {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: nf++ }), this.uuid = Nn(), this.name = "", this.type = "Material",
 this.blending = Fn, this.side = Tn, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = Io,
 this.blendDst = Do, this.blendEquation = fi, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new ye(0,
 0, 0), this.blendAlpha = 0, this.depthFunc = Pi, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = nl,
 this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = Ai, this.stencilZFail = Ai, this.stencilZPass = Ai, this.stencilWrite = false,
 this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null,
 this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false,
 this.premultipliedAlpha = false, this.forceSinglePass = false, this.allowOverride = true, this.visible = true, this.toneMapped = true, this.userData = {
}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(e) {
    this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(e) {
    if (e !== void 0) for (let t in e) {
      let n = e[t];
      if (n === void 0) {
        console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);
        continue;
      }
      let i = this[t];
      if (i === void 0) {
        console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);
        continue;
      }
      i && i.isColor ? i.set(n) : i && i.isVector3 && n && n.isVector3 ? i.copy(n) : this[t] = n;
    }
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string";
    t && (e = { textures: {}, images: {} });
    let n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()),
 this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen),
 this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness),
 this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity),
 this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity),
 this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess),
 this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness),
 this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid),
 this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()),
 this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid),
 this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR),
 this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid),
 this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid),
 this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation),
 this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid),
 this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid),
 this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid,
 n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale),
 this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()),
 this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale,
 n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid),
 this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid),
 this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid),
 this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid,
 this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()),
 this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
 this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid),
 this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid),
 this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid),
 this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()),
 this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation),
 this.blending !== Fn && (n.blending = this.blending), this.side !== Tn && (n.side = this.side), this.vertexColors === true && (n.vertexColors = true),
 this.opacity < 1 && (n.opacity = this.opacity), this.transparent === true && (n.transparent = true), this.blendSrc !== Io && (n.blendSrc = this.blendSrc),
 this.blendDst !== Do && (n.blendDst = this.blendDst), this.blendEquation !== fi && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
 this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha),
 this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
 this.depthFunc !== Pi && (n.depthFunc = this.depthFunc), this.depthTest === false && (n.depthTest = this.depthTest), this.depthWrite === false && (n.depthWrite = this.depthWrite),
 this.colorWrite === false && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask),
 this.stencilFunc !== nl && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask),
 this.stencilFail !== Ai && (n.stencilFail = this.stencilFail), this.stencilZFail !== Ai && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== Ai && (n.stencilZPass = this.stencilZPass),
 this.stencilWrite === true && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation),
 this.polygonOffset === true && (n.polygonOffset = true), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor),
 this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth),
 this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale),
 this.dithering === true && (n.dithering = true), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === true && (n.alphaHash = true),
 this.alphaToCoverage === true && (n.alphaToCoverage = true), this.premultipliedAlpha === true && (n.premultipliedAlpha = true), this.forceSinglePass === true && (n.forceSinglePass = true),
 this.wireframe === true && (n.wireframe = true), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap),
 this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === true && (n.flatShading = true), this.visible === false && (n.visible = false),
 this.toneMapped === false && (n.toneMapped = false), this.fog === false && (n.fog = false), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function i(r) {
      let o = [];
      for (let a in r) {
        let l = r[a];
        delete l.metadata, o.push(l);
      }
      return o;
    }
    if (t) {
      let r = i(e.textures), o = i(e.images);
      r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o);
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent,
 this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha,
 this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc,
 this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc,
 this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail,
 this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
    let t = e.clippingPlanes, n = null;
    if (t !== null) {
      let i = t.length;
      n = new Array(i);
      for (let r = 0; r !== i; ++r) n[r] = t[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide,
 this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor,
 this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage,
 this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.visible = e.visible, this.toneMapped = e.toneMapped,
 this.userData = JSON.parse(JSON.stringify(e.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
}, nt = class extends An {
  constructor(e) {
    super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new ye(16777215), this.map = null, this.lightMap = null,
 this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Rn(),
 this.combine = xl, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round",
 this.wireframeLinejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity,
 this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap,
 this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio,
 this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin,
 this.fog = e.fog, this;
  }
};
var Lt = new P(), co = new ee(), sf = 0, xt = class {
  constructor(e, t, n = false) {
    if (Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: sf++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0,
 this.normalized = n, this.usage = No, this.updateRanges = [], this.gpuType = Ln, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized,
 this.usage = e.usage, this.gpuType = e.gpuType, this;
  }
  copyAt(e, t, n) {
    e *= this.itemSize, n *= t.itemSize;
    for (let i = 0, r = this.itemSize; i < r; i++) this.array[e + i] = t.array[n + i];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) co.fromBufferAttribute(this, t), co.applyMatrix3(e), this.setXY(t, co.x,
 co.y);
    else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) Lt.fromBufferAttribute(this, t), Lt.applyMatrix3(e), this.setXYZ(t,
 Lt.x, Lt.y, Lt.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, n = this.count; t < n; t++) Lt.fromBufferAttribute(this, t), Lt.applyMatrix4(e), this.setXYZ(t, Lt.x, Lt.y, Lt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++) Lt.fromBufferAttribute(this, t), Lt.applyNormalMatrix(e), this.setXYZ(t, Lt.x, Lt.y, Lt.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++) Lt.fromBufferAttribute(this, t), Lt.transformDirection(e), this.setXYZ(t, Lt.x, Lt.y, Lt.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.itemSize + t];
    return this.normalized && (n = Sn(n, this.array)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = pt(n, this.array)), this.array[e * this.itemSize + t] = n, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = Sn(t, this.array)), t;
  }
  setX(e, t) {
    return this.normalized && (t = pt(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = Sn(t, this.array)), t;
  }
  setY(e, t) {
    return this.normalized && (t = pt(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = Sn(t, this.array)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = pt(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = Sn(t, this.array)), t;
  }
  setW(e, t) {
    return this.normalized && (t = pt(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, n) {
    return e *= this.itemSize, this.normalized && (t = pt(t, this.array), n = pt(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n,
 this;
  }
  setXYZ(e, t, n, i) {
    return e *= this.itemSize, this.normalized && (t = pt(t, this.array), n = pt(n, this.array), i = pt(i, this.array)), this.array[e + 0] = t,
 this.array[e + 1] = n, this.array[e + 2] = i, this;
  }
  setXYZW(e, t, n, i, r) {
    return e *= this.itemSize, this.normalized && (t = pt(t, this.array), n = pt(n, this.array), i = pt(i, this.array), r = pt(r, this.array)),
 this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = i, this.array[e + 3] = r, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    let e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return this.name !== "" && (e.name = this.name), this.usage !== No && (e.usage = this.usage), e;
  }
};
var fr = class extends xt {
  constructor(e, t, n) {
    super(new Uint16Array(e), t, n);
  }
};
var pr = class extends xt {
  constructor(e, t, n) {
    super(new Uint32Array(e), t, n);
  }
};
var Ye = class extends xt {
  constructor(e, t, n) {
    super(new Float32Array(e), t, n);
  }
}, rf = 0, pn = new ut(), Vc = new It(), rs = new P(), on = new Bn(), Zs = new Bn(), Ht = new P(), at = class s10 extends jn {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: rf++ }), this.uuid = Nn(), this.name = "", this.type = "BufferGeometry",
 this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [],
 this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (Pl(e) ? pr : fr)(e, 1) : this.index = e, this;
  }
  setIndirect(e) {
    return this.indirect = e, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(e) {
    return this.attributes[e];
  }
  setAttribute(e, t) {
    return this.attributes[e] = t, this;
  }
  deleteAttribute(e) {
    return delete this.attributes[e], this;
  }
  hasAttribute(e) {
    return this.attributes[e] !== void 0;
  }
  addGroup(e, t, n = 0) {
    this.groups.push({ start: e, count: t, materialIndex: n });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(e, t) {
    this.drawRange.start = e, this.drawRange.count = t;
  }
  applyMatrix4(e) {
    let t = this.attributes.position;
    t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = true);
    let n = this.attributes.normal;
    if (n !== void 0) {
      let r = new Ke().getNormalMatrix(e);
      n.applyNormalMatrix(r), n.needsUpdate = true;
    }
    let i = this.attributes.tangent;
    return i !== void 0 && (i.transformDirection(e), i.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(),
 this;
  }
  applyQuaternion(e) {
    return pn.makeRotationFromQuaternion(e), this.applyMatrix4(pn), this;
  }
  rotateX(e) {
    return pn.makeRotationX(e), this.applyMatrix4(pn), this;
  }
  rotateY(e) {
    return pn.makeRotationY(e), this.applyMatrix4(pn), this;
  }
  rotateZ(e) {
    return pn.makeRotationZ(e), this.applyMatrix4(pn), this;
  }
  translate(e, t, n) {
    return pn.makeTranslation(e, t, n), this.applyMatrix4(pn), this;
  }
  scale(e, t, n) {
    return pn.makeScale(e, t, n), this.applyMatrix4(pn), this;
  }
  lookAt(e) {
    return Vc.lookAt(e), Vc.updateMatrix(), this.applyMatrix4(Vc.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(rs).negate(), this.translate(rs.x, rs.y, rs.z), this;
  }
  setFromPoints(e) {
    let t = this.getAttribute("position");
    if (t === void 0) {
      let n = [];
      for (let i = 0, r = e.length; i < r; i++) {
        let o = e[i];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new Ye(n, 3));
    } else {
      let n = Math.min(e.length, t.count);
      for (let i = 0; i < n; i++) {
        let r = e[i];
        t.setXYZ(i, r.x, r.y, r.z || 0);
      }
      e.length > t.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),
 t.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Bn());
    let e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new P(-1 / 0,
 -1 / 0, -1 / 0), new P(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t) for (let n = 0, i = t.length; n < i; n++) {
        let r = t[n];
        on.setFromBufferAttribute(r), this.morphTargetsRelative ? (Ht.addVectors(this.boundingBox.min, on.min), this.boundingBox.expandByPoint(Ht),
 Ht.addVectors(this.boundingBox.max, on.max), this.boundingBox.expandByPoint(Ht)) : (this.boundingBox.expandByPoint(on.min), this.boundingBox.expandByPoint(on.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
 this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new On());
    let e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new P(),
 1 / 0);
      return;
    }
    if (e) {
      let n = this.boundingSphere.center;
      if (on.setFromBufferAttribute(e), t) for (let r = 0, o = t.length; r < o; r++) {
        let a = t[r];
        Zs.setFromBufferAttribute(a), this.morphTargetsRelative ? (Ht.addVectors(on.min, Zs.min), on.expandByPoint(Ht), Ht.addVectors(on.max,
 Zs.max), on.expandByPoint(Ht)) : (on.expandByPoint(Zs.min), on.expandByPoint(Zs.max));
      }
      on.getCenter(n);
      let i = 0;
      for (let r = 0, o = e.count; r < o; r++) Ht.fromBufferAttribute(e, r), i = Math.max(i, n.distanceToSquared(Ht));
      if (t) for (let r = 0, o = t.length; r < o; r++) {
        let a = t[r], l = this.morphTargetsRelative;
        for (let c = 0, h = a.count; c < h; c++) Ht.fromBufferAttribute(a, c), l && (rs.fromBufferAttribute(e, c), Ht.add(rs)), i = Math.max(i,
 n.distanceToSquared(Ht));
      }
      this.boundingSphere.radius = Math.sqrt(i), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
 this);
    }
  }
  computeTangents() {
    let e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    let n = t.position, i = t.normal, r = t.uv;
    this.hasAttribute("tangent") === false && this.setAttribute("tangent", new xt(new Float32Array(4 * n.count), 4));
    let o = this.getAttribute("tangent"), a = [], l = [];
    for (let A = 0; A < n.count; A++) a[A] = new P(), l[A] = new P();
    let c = new P(), h = new P(), p = new P(), u = new ee(), d = new ee(), g = new ee(), x = new P(), m = new P();
    function f(A, E, S) {
      c.fromBufferAttribute(n, A), h.fromBufferAttribute(n, E), p.fromBufferAttribute(n, S), u.fromBufferAttribute(r, A), d.fromBufferAttribute(r,
 E), g.fromBufferAttribute(r, S), h.sub(c), p.sub(c), d.sub(u), g.sub(u);
      let I = 1 / (d.x * g.y - g.x * d.y);
      isFinite(I) && (x.copy(h).multiplyScalar(g.y).addScaledVector(p, -d.y).multiplyScalar(I), m.copy(p).multiplyScalar(d.x).addScaledVector(h,
 -g.x).multiplyScalar(I), a[A].add(x), a[E].add(x), a[S].add(x), l[A].add(m), l[E].add(m), l[S].add(m));
    }
    let _ = this.groups;
    _.length === 0 && (_ = [{ start: 0, count: e.count }]);
    for (let A = 0, E = _.length; A < E; ++A) {
      let S = _[A], I = S.start, L = S.count;
      for (let U = I, F = I + L; U < F; U += 3) f(e.getX(U + 0), e.getX(U + 1), e.getX(U + 2));
    }
    let M = new P(), y = new P(), b = new P(), v = new P();
    function w(A) {
      b.fromBufferAttribute(i, A), v.copy(b);
      let E = a[A];
      M.copy(E), M.sub(b.multiplyScalar(b.dot(E))).normalize(), y.crossVectors(v, E);
      let I = y.dot(l[A]) < 0 ? -1 : 1;
      o.setXYZW(A, M.x, M.y, M.z, I);
    }
    for (let A = 0, E = _.length; A < E; ++A) {
      let S = _[A], I = S.start, L = S.count;
      for (let U = I, F = I + L; U < F; U += 3) w(e.getX(U + 0)), w(e.getX(U + 1)), w(e.getX(U + 2));
    }
  }
  computeVertexNormals() {
    let e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0) n = new xt(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
      else for (let u = 0, d = n.count; u < d; u++) n.setXYZ(u, 0, 0, 0);
      let i = new P(), r = new P(), o = new P(), a = new P(), l = new P(), c = new P(), h = new P(), p = new P();
      if (e) for (let u = 0, d = e.count; u < d; u += 3) {
        let g = e.getX(u + 0), x = e.getX(u + 1), m = e.getX(u + 2);
        i.fromBufferAttribute(t, g), r.fromBufferAttribute(t, x), o.fromBufferAttribute(t, m), h.subVectors(o, r), p.subVectors(i, r), h.cross(p),
 a.fromBufferAttribute(n, g), l.fromBufferAttribute(n, x), c.fromBufferAttribute(n, m), a.add(h), l.add(h), c.add(h), n.setXYZ(g, a.x, a.y, a.z),
 n.setXYZ(x, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
      }
      else for (let u = 0, d = t.count; u < d; u += 3) i.fromBufferAttribute(t, u + 0), r.fromBufferAttribute(t, u + 1), o.fromBufferAttribute(t,
 u + 2), h.subVectors(o, r), p.subVectors(i, r), h.cross(p), n.setXYZ(u + 0, h.x, h.y, h.z), n.setXYZ(u + 1, h.x, h.y, h.z), n.setXYZ(u + 2,
 h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = true;
    }
  }
  normalizeNormals() {
    let e = this.attributes.normal;
    for (let t = 0, n = e.count; t < n; t++) Ht.fromBufferAttribute(e, t), Ht.normalize(), e.setXYZ(t, Ht.x, Ht.y, Ht.z);
  }
  toNonIndexed() {
    function e(a, l) {
      let c = a.array, h = a.itemSize, p = a.normalized, u = new c.constructor(l.length * h), d = 0, g = 0;
      for (let x = 0, m = l.length; x < m; x++) {
        a.isInterleavedBufferAttribute ? d = l[x] * a.data.stride + a.offset : d = l[x] * h;
        for (let f = 0; f < h; f++) u[g++] = c[d++];
      }
      return new xt(u, h, p);
    }
    if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    let t = new s10(), n = this.index.array, i = this.attributes;
    for (let a in i) {
      let l = i[a], c = e(l, n);
      t.setAttribute(a, c);
    }
    let r = this.morphAttributes;
    for (let a in r) {
      let l = [], c = r[a];
      for (let h = 0, p = c.length; h < p; h++) {
        let u = c[h], d = e(u, n);
        l.push(d);
      }
      t.morphAttributes[a] = l;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    let o = this.groups;
    for (let a = 0, l = o.length; a < l; a++) {
      let c = o[a];
      t.addGroup(c.start, c.count, c.materialIndex);
    }
    return t;
  }
  toJSON() {
    let e = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData),
 this.parameters !== void 0) {
      let l = this.parameters;
      for (let c in l) l[c] !== void 0 && (e[c] = l[c]);
      return e;
    }
    e.data = { attributes: {} };
    let t = this.index;
    t !== null && (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
    let n = this.attributes;
    for (let l in n) {
      let c = n[l];
      e.data.attributes[l] = c.toJSON(e.data);
    }
    let i = {}, r = false;
    for (let l in this.morphAttributes) {
      let c = this.morphAttributes[l], h = [];
      for (let p = 0, u = c.length; p < u; p++) {
        let d = c[p];
        h.push(d.toJSON(e.data));
      }
      h.length > 0 && (i[l] = h, r = true);
    }
    r && (e.data.morphAttributes = i, e.data.morphTargetsRelative = this.morphTargetsRelative);
    let o = this.groups;
    o.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(o)));
    let a = this.boundingSphere;
    return a !== null && (e.data.boundingSphere = a.toJSON()), e;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    let t = {};
    this.name = e.name;
    let n = e.index;
    n !== null && this.setIndex(n.clone());
    let i = e.attributes;
    for (let c in i) {
      let h = i[c];
      this.setAttribute(c, h.clone(t));
    }
    let r = e.morphAttributes;
    for (let c in r) {
      let h = [], p = r[c];
      for (let u = 0, d = p.length; u < d; u++) h.push(p[u].clone(t));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    let o = e.groups;
    for (let c = 0, h = o.length; c < h; c++) {
      let p = o[c];
      this.addGroup(p.start, p.count, p.materialIndex);
    }
    let a = e.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    let l = e.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count,
 this.userData = e.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, bh = new ut(), wi = new Di(), lo = new On(), Th = new P(), ho = new P(), uo = new P(), fo = new P(), Wc = new P(), po = new P(), wh = new P(),
 mo = new P(), N = class extends It {
  constructor(e = new at(), t = new nt()) {
    super(), this.isMesh = true, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0,
 this.count = 1, this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({
}, e.morphTargetDictionary)), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      let i = t[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = i.length; r < o; r++) {
          let a = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    let n = this.geometry, i = n.attributes.position, r = n.morphAttributes.position, o = n.morphTargetsRelative;
    t.fromBufferAttribute(i, e);
    let a = this.morphTargetInfluences;
    if (r && a) {
      po.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        let h = a[l], p = r[l];
        h !== 0 && (Wc.fromBufferAttribute(p, e), o ? po.addScaledVector(Wc, h) : po.addScaledVector(Wc.sub(t), h));
      }
      t.add(po);
    }
    return t;
  }
  raycast(e, t) {
    let n = this.geometry, i = this.material, r = this.matrixWorld;
    i !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), lo.copy(n.boundingSphere), lo.applyMatrix4(r), wi.copy(e.ray).recast(e.near),
 !(lo.containsPoint(wi.origin) === false && (wi.intersectSphere(lo, Th) === null || wi.origin.distanceToSquared(Th) > (e.far - e.near) ** 2)) && (bh.copy(r).invert(),
 wi.copy(e.ray).applyMatrix4(bh), !(n.boundingBox !== null && wi.intersectsBox(n.boundingBox) === false) && this._computeIntersections(e, t,
 wi)));
  }
  _computeIntersections(e, t, n) {
    let i, r = this.geometry, o = this.material, a = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, p = r.attributes.normal,
 u = r.groups, d = r.drawRange;
    if (a !== null) if (Array.isArray(o)) for (let g = 0, x = u.length; g < x; g++) {
      let m = u[g], f = o[m.materialIndex], _ = Math.max(m.start, d.start), M = Math.min(a.count, Math.min(m.start + m.count, d.start + d.count));
      for (let y = _, b = M; y < b; y += 3) {
        let v = a.getX(y), w = a.getX(y + 1), A = a.getX(y + 2);
        i = go(this, f, e, n, c, h, p, v, w, A), i && (i.faceIndex = Math.floor(y / 3), i.face.materialIndex = m.materialIndex, t.push(i));
      }
    }
    else {
      let g = Math.max(0, d.start), x = Math.min(a.count, d.start + d.count);
      for (let m = g, f = x; m < f; m += 3) {
        let _ = a.getX(m), M = a.getX(m + 1), y = a.getX(m + 2);
        i = go(this, o, e, n, c, h, p, _, M, y), i && (i.faceIndex = Math.floor(m / 3), t.push(i));
      }
    }
    else if (l !== void 0) if (Array.isArray(o)) for (let g = 0, x = u.length; g < x; g++) {
      let m = u[g], f = o[m.materialIndex], _ = Math.max(m.start, d.start), M = Math.min(l.count, Math.min(m.start + m.count, d.start + d.count));
      for (let y = _, b = M; y < b; y += 3) {
        let v = y, w = y + 1, A = y + 2;
        i = go(this, f, e, n, c, h, p, v, w, A), i && (i.faceIndex = Math.floor(y / 3), i.face.materialIndex = m.materialIndex, t.push(i));
      }
    }
    else {
      let g = Math.max(0, d.start), x = Math.min(l.count, d.start + d.count);
      for (let m = g, f = x; m < f; m += 3) {
        let _ = m, M = m + 1, y = m + 2;
        i = go(this, o, e, n, c, h, p, _, M, y), i && (i.faceIndex = Math.floor(m / 3), t.push(i));
      }
    }
  }
};
function of(s31, e, t, n, i, r, o, a) {
  let l;
  if (e.side === Dt ? l = n.intersectTriangle(o, r, i, true, a) : l = n.intersectTriangle(i, r, o, e.side === Tn, a), l === null) return null;
  mo.copy(a), mo.applyMatrix4(s31.matrixWorld);
  let c = t.ray.origin.distanceTo(mo);
  return c < t.near || c > t.far ? null : { distance: c, point: mo.clone(), object: s31 };
}
function go(s31, e, t, n, i, r, o, a, l, c) {
  s31.getVertexPosition(a, ho), s31.getVertexPosition(l, uo), s31.getVertexPosition(c, fo);
  let h = of(s31, e, t, n, ho, uo, fo, wh);
  if (h) {
    let p = new P();
    Jn.getBarycoord(wh, ho, uo, fo, p), i && (h.uv = Jn.getInterpolatedAttribute(i, a, l, c, p, new ee())), r && (h.uv1 = Jn.getInterpolatedAttribute(r,
 a, l, c, p, new ee())), o && (h.normal = Jn.getInterpolatedAttribute(o, a, l, c, p, new P()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    let u = { a, b: l, c, normal: new P(), materialIndex: 0 };
    Jn.getNormal(ho, uo, fo, u.normal), h.face = u, h.barycoord = p;
  }
  return h;
}
var Cn = class s11 extends at {
  constructor(e = 1, t = 1, n = 1, i = 1, r = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: n, widthSegments: i, heightSegments: r, depthSegments: o };
    let a = this;
    i = Math.floor(i), r = Math.floor(r), o = Math.floor(o);
    let l = [], c = [], h = [], p = [], u = 0, d = 0;
    g("z", "y", "x", -1, -1, n, t, e, o, r, 0), g("z", "y", "x", 1, -1, n, t, -e, o, r, 1), g("x", "z", "y", 1, 1, e, n, t, i, o, 2), g("x",
 "z", "y", 1, -1, e, n, -t, i, o, 3), g("x", "y", "z", 1, -1, e, t, n, i, r, 4), g("x", "y", "z", -1, -1, e, t, -n, i, r, 5), this.setIndex(l),
 this.setAttribute("position", new Ye(c, 3)), this.setAttribute("normal", new Ye(h, 3)), this.setAttribute("uv", new Ye(p, 2));
    function g(x, m, f, _, M, y, b, v, w, A, E) {
      let S = y / w, I = b / A, L = y / 2, U = b / 2, F = v / 2, B = w + 1, k = A + 1, q = 0, G = 0, ie = new P();
      for (let W = 0; W < k; W++) {
        let oe = W * I - U;
        for (let pe = 0; pe < B; pe++) {
          let Fe = pe * S - L;
          ie[x] = Fe * _, ie[m] = oe * M, ie[f] = F, c.push(ie.x, ie.y, ie.z), ie[x] = 0, ie[m] = 0, ie[f] = v > 0 ? 1 : -1, h.push(ie.x, ie.y,
 ie.z), p.push(pe / w), p.push(1 - W / A), q += 1;
        }
      }
      for (let W = 0; W < A; W++) for (let oe = 0; oe < w; oe++) {
        let pe = u + oe + B * W, Fe = u + oe + B * (W + 1), Be = u + (oe + 1) + B * (W + 1), Ge = u + (oe + 1) + B * W;
        l.push(pe, Fe, Ge), l.push(Fe, Be, Ge), G += 6;
      }
      a.addGroup(d, G, E), d += G, u += q;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s11(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
};
function Oi(s31) {
  let e = {};
  for (let t in s31) {
    e[t] = {};
    for (let n in s31[t]) {
      let i = s31[t][n];
      i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion) ? i.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),
 e[t][n] = null) : e[t][n] = i.clone() : Array.isArray(i) ? e[t][n] = i.slice() : e[t][n] = i;
    }
  }
  return e;
}
function $t(s31) {
  let e = {};
  for (let t = 0; t < s31.length; t++) {
    let n = Oi(s31[t]);
    for (let i in n) e[i] = n[i];
  }
  return e;
}
function af(s31) {
  let e = [];
  for (let t = 0; t < s31.length; t++) e.push(s31[t].clone());
  return e;
}
function Il(s31) {
  let e = s31.getRenderTarget();
  return e === null ? s31.outputColorSpace : e.isXRRenderTarget === true ? e.texture.colorSpace : rt.workingColorSpace;
}
var oi = { clone: Oi, merge: $t }, cf = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, lf = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, Pt = class extends An {
  constructor(e) {
    super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = cf,
 this.fragmentShader = lf, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false,
 this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1,
 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Oi(e.uniforms), this.uniformsGroups = af(e.uniformsGroups),
 this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog,
 this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (let i in this.uniforms) {
      let o = this.uniforms[i].value;
      o && o.isTexture ? t.uniforms[i] = { type: "t", value: o.toJSON(e).uuid } : o && o.isColor ? t.uniforms[i] = { type: "c", value: o.getHex() } : o && o.isVector2 ? t.uniforms[i] = {
 type: "v2", value: o.toArray() } : o && o.isVector3 ? t.uniforms[i] = { type: "v3", value: o.toArray() } : o && o.isVector4 ? t.uniforms[i] = {
 type: "v4", value: o.toArray() } : o && o.isMatrix3 ? t.uniforms[i] = { type: "m3", value: o.toArray() } : o && o.isMatrix4 ? t.uniforms[i] = {
 type: "m4", value: o.toArray() } : t.uniforms[i] = { value: o };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader,
 t.lights = this.lights, t.clipping = this.clipping;
    let n = {};
    for (let i in this.extensions) this.extensions[i] === true && (n[i] = true);
    return Object.keys(n).length > 0 && (t.extensions = n), t;
  }
}, mr = class extends It {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new ut(), this.projectionMatrix = new ut(), this.projectionMatrixInverse = new ut(),
 this.coordinateSystem = bn, this._reversedDepth = false;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(e, t) {
    return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse),
 this.coordinateSystem = e.coordinateSystem, this;
  }
  getWorldDirection(e) {
    return super.getWorldDirection(e).negate();
  }
  updateMatrixWorld(e) {
    super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(e, t) {
    super.updateWorldMatrix(e, t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, di = new P(), Rh = new ee(), Ah = new ee(), zt = class extends mr {
  constructor(e = 50, t = 1, n = 0.1, i = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = i, this.focus = 10,
 this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect,
 this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    let t = 0.5 * this.getFilmHeight() / e;
    this.fov = ms * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let e = Math.tan(sr * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return ms * 2 * Math.atan(Math.tan(sr * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, n) {
    di.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(di.x, di.y).multiplyScalar(-e / di.z), di.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
 n.set(di.x, di.y).multiplyScalar(-e / di.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, Rh, Ah), t.subVectors(Ah, Rh);
  }
  setViewOffset(e, t, n, i, r, o) {
    this.aspect = e / t, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
 this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r,
 this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = this.near, t = e * Math.tan(sr * 0.5 * this.fov) / this.zoom, n = 2 * t, i = this.aspect * n, r = -0.5 * i, o = this.view;
    if (this.view !== null && this.view.enabled) {
      let l = o.fullWidth, c = o.fullHeight;
      r += o.offsetX * i / l, t -= o.offsetY * n / c, i *= o.width / l, n *= o.height / c;
    }
    let a = this.filmOffset;
    a !== 0 && (r += e * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + i, t, t - n, e, this.far, this.coordinateSystem,
 this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus,
 t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset,
 t;
  }
}, os = -90, as = 1, Oo = class extends It {
  constructor(e, t, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let i = new zt(os, as, e, t);
    i.layers = this.layers, this.add(i);
    let r = new zt(os, as, e, t);
    r.layers = this.layers, this.add(r);
    let o = new zt(os, as, e, t);
    o.layers = this.layers, this.add(o);
    let a = new zt(os, as, e, t);
    a.layers = this.layers, this.add(a);
    let l = new zt(os, as, e, t);
    l.layers = this.layers, this.add(l);
    let c = new zt(os, as, e, t);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    let e = this.coordinateSystem, t = this.children.concat(), [n, i, r, o, a, l] = t;
    for (let c of t) this.remove(c);
    if (e === bn) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), i.up.set(0, 1, 0), i.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), o.up.set(0,
 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (e === hr) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), i.up.set(0, -1, 0), i.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), o.up.set(0,
 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (let c of t) this.add(c), c.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    let { renderTarget: n, activeMipmapLevel: i } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    let [r, o, a, l, c, h] = this.children, p = e.getRenderTarget(), u = e.getActiveCubeFace(), d = e.getActiveMipmapLevel(), g = e.xr.enabled;
    e.xr.enabled = false;
    let x = n.texture.generateMipmaps;
    n.texture.generateMipmaps = false, e.setRenderTarget(n, 0, i), e.render(t, r), e.setRenderTarget(n, 1, i), e.render(t, o), e.setRenderTarget(n,
 2, i), e.render(t, a), e.setRenderTarget(n, 3, i), e.render(t, l), e.setRenderTarget(n, 4, i), e.render(t, c), n.texture.generateMipmaps = x,
 e.setRenderTarget(n, 5, i), e.render(t, h), e.setRenderTarget(p, u, d), e.xr.enabled = g, n.texture.needsPMREMUpdate = true;
  }
}, gr = class extends Kt {
  constructor(e = [], t = Hi, n, i, r, o, a, l, c, h) {
    super(e, t, n, i, r, o, a, l, c, h), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}, zo = class extends qt {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = true;
    let n = { width: e, height: e, depth: 1 }, i = [n, n, n, n, n, n];
    this.texture = new gr(i), this._setTextureOptions(t), this.texture.isRenderTargetTexture = true;
  }
  fromEquirectangularTexture(e, t) {
    this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter,
 this.texture.magFilter = t.magFilter;
    let n = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, i = new Cn(5, 5, 5), r = new Pt({ name: "CubemapFromEquirect", uniforms: Oi(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader,
 side: Dt, blending: In });
    r.uniforms.tEquirect.value = t;
    let o = new N(i, r), a = t.minFilter;
    return t.minFilter === _i && (t.minFilter = wn), new Oo(1, 10, this).update(e, o), t.minFilter = a, o.geometry.dispose(), o.material.dispose(),
 this;
  }
  clear(e, t = true, n = true, i = true) {
    let r = e.getRenderTarget();
    for (let o = 0; o < 6; o++) e.setRenderTarget(this, o), e.clear(t, n, i);
    e.setRenderTarget(r);
  }
}, fe = class extends It {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
}, hf = { type: "move" }, ys = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new fe(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {
}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new fe(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false,
 this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new P(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new P()),
 this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new fe(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false,
 this._grip.linearVelocity = new P(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new P()), this._grip;
  }
  dispatchEvent(e) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e),
 this;
  }
  connect(e) {
    if (e && e.hand) {
      let t = this._hand;
      if (t) for (let n of e.hand.values()) this._getHandJoint(t, n);
    }
    return this.dispatchEvent({ type: "connected", data: e }), this;
  }
  disconnect(e) {
    return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false),
 this._hand !== null && (this._hand.visible = false), this;
  }
  update(e, t, n) {
    let i = null, r = null, o = null, a = this._targetRay, l = this._grip, c = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (c && e.hand) {
        o = true;
        for (let x of e.hand.values()) {
          let m = t.getJointPose(x, n), f = this._getHandJoint(c, x);
          m !== null && (f.matrix.fromArray(m.transform.matrix), f.matrix.decompose(f.position, f.rotation, f.scale), f.matrixWorldNeedsUpdate = true,
 f.jointRadius = m.radius), f.visible = m !== null;
        }
        let h = c.joints["index-finger-tip"], p = c.joints["thumb-tip"], u = h.position.distanceTo(p.position), d = 0.02, g = 5e-3;
        c.inputState.pinching && u > d + g ? (c.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: e.handedness,
 target: this })) : !c.inputState.pinching && u <= d - g && (c.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness,
 target: this }));
      } else l !== null && e.gripSpace && (r = t.getPose(e.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position,
 l.rotation, l.scale), l.matrixWorldNeedsUpdate = true, r.linearVelocity ? (l.hasLinearVelocity = true, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = false,
 r.angularVelocity ? (l.hasAngularVelocity = true, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = false));
      a !== null && (i = t.getPose(e.targetRaySpace, n), i === null && r !== null && (i = r), i !== null && (a.matrix.fromArray(i.transform.matrix),
 a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = true, i.linearVelocity ? (a.hasLinearVelocity = true, a.linearVelocity.copy(i.linearVelocity)) : a.hasLinearVelocity = false,
 i.angularVelocity ? (a.hasAngularVelocity = true, a.angularVelocity.copy(i.angularVelocity)) : a.hasAngularVelocity = false, this.dispatchEvent(hf)));
    }
    return a !== null && (a.visible = i !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = o !== null), this;
  }
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      let n = new fe();
      n.matrixAutoUpdate = false, n.visible = false, e.joints[t.jointName] = n, e.add(n);
    }
    return e.joints[t.jointName];
  }
}, Ms = class s12 {
  constructor(e, t = 25e-5) {
    this.isFogExp2 = true, this.name = "", this.color = new ye(e), this.density = t;
  }
  clone() {
    return new s12(this.color, this.density);
  }
  toJSON() {
    return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
  }
};
var vs = class extends It {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0,
 this.backgroundIntensity = 1, this.backgroundRotation = new Rn(), this.environmentIntensity = 1, this.environmentRotation = new Rn(), this.overrideMaterial = null,
 typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(e, t) {
    return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()),
 e.fog !== null && (this.fog = e.fog.clone()), this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity,
 this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation),
 e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.matrixAutoUpdate = e.matrixAutoUpdate, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return this.fog !== null && (t.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (t.object.backgroundBlurriness = this.backgroundBlurriness),
 this.backgroundIntensity !== 1 && (t.object.backgroundIntensity = this.backgroundIntensity), t.object.backgroundRotation = this.backgroundRotation.toArray(),
 this.environmentIntensity !== 1 && (t.object.environmentIntensity = this.environmentIntensity), t.object.environmentRotation = this.environmentRotation.toArray(),
 t;
  }
}, Go = class {
  constructor(e, t) {
    this.isInterleavedBuffer = true, this.array = e, this.stride = t, this.count = e !== void 0 ? e.length / t : 0, this.usage = No, this.updateRanges = [],
 this.version = 0, this.uuid = Nn();
  }
  onUploadCallback() {
  }
  set needsUpdate(e) {
    e === true && this.version++;
  }
  setUsage(e) {
    return this.usage = e, this;
  }
  addUpdateRange(e, t) {
    this.updateRanges.push({ start: e, count: t });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(e) {
    return this.array = new e.array.constructor(e.array), this.count = e.count, this.stride = e.stride, this.usage = e.usage, this;
  }
  copyAt(e, t, n) {
    e *= this.stride, n *= t.stride;
    for (let i = 0, r = this.stride; i < r; i++) this.array[e + i] = t.array[n + i];
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  clone(e) {
    e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Nn()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    let t = new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(t, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  toJSON(e) {
    return e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Nn()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))),
 { uuid: this.uuid, buffer: this.array.buffer._uuid, type: this.array.constructor.name, stride: this.stride };
  }
}, Jt = new P(), xr = class s13 {
  constructor(e, t, n, i = false) {
    this.isInterleavedBufferAttribute = true, this.name = "", this.data = e, this.itemSize = t, this.offset = n, this.normalized = i;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(e) {
    this.data.needsUpdate = e;
  }
  applyMatrix4(e) {
    for (let t = 0, n = this.data.count; t < n; t++) Jt.fromBufferAttribute(this, t), Jt.applyMatrix4(e), this.setXYZ(t, Jt.x, Jt.y, Jt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++) Jt.fromBufferAttribute(this, t), Jt.applyNormalMatrix(e), this.setXYZ(t, Jt.x, Jt.y, Jt.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++) Jt.fromBufferAttribute(this, t), Jt.transformDirection(e), this.setXYZ(t, Jt.x, Jt.y, Jt.z);
    return this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.data.stride + this.offset + t];
    return this.normalized && (n = Sn(n, this.array)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = pt(n, this.array)), this.data.array[e * this.data.stride + this.offset + t] = n, this;
  }
  setX(e, t) {
    return this.normalized && (t = pt(t, this.array)), this.data.array[e * this.data.stride + this.offset] = t, this;
  }
  setY(e, t) {
    return this.normalized && (t = pt(t, this.array)), this.data.array[e * this.data.stride + this.offset + 1] = t, this;
  }
  setZ(e, t) {
    return this.normalized && (t = pt(t, this.array)), this.data.array[e * this.data.stride + this.offset + 2] = t, this;
  }
  setW(e, t) {
    return this.normalized && (t = pt(t, this.array)), this.data.array[e * this.data.stride + this.offset + 3] = t, this;
  }
  getX(e) {
    let t = this.data.array[e * this.data.stride + this.offset];
    return this.normalized && (t = Sn(t, this.array)), t;
  }
  getY(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 1];
    return this.normalized && (t = Sn(t, this.array)), t;
  }
  getZ(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 2];
    return this.normalized && (t = Sn(t, this.array)), t;
  }
  getW(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 3];
    return this.normalized && (t = Sn(t, this.array)), t;
  }
  setXY(e, t, n) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = pt(t, this.array), n = pt(n, this.array)), this.data.array[e + 0] = t,
 this.data.array[e + 1] = n, this;
  }
  setXYZ(e, t, n, i) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = pt(t, this.array), n = pt(n, this.array), i = pt(i, this.array)),
 this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = i, this;
  }
  setXYZW(e, t, n, i, r) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = pt(t, this.array), n = pt(n, this.array), i = pt(i, this.array), r = pt(r,
 this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = i, this.data.array[e + 3] = r, this;
  }
  clone(e) {
    if (e === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      let t = [];
      for (let n = 0; n < this.count; n++) {
        let i = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[i + r]);
      }
      return new xt(new this.array.constructor(t), this.itemSize, this.normalized);
    } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)),
 new s13(e.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(e) {
    if (e === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      let t = [];
      for (let n = 0; n < this.count; n++) {
        let i = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[i + r]);
      }
      return { itemSize: this.itemSize, type: this.array.constructor.name, array: t, normalized: this.normalized };
    } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)),
 { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
  }
}, At = class extends An {
  constructor(e) {
    super(), this.isSpriteMaterial = true, this.type = "SpriteMaterial", this.color = new ye(16777215), this.map = null, this.alphaMap = null,
 this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation,
 this.fog = e.fog, this;
  }
}, cs, Js = new P(), ls = new P(), hs = new P(), us = new ee(), Ks = new ee(), Pu = new ut(), xo = new P(), js = new P(), _o = new P(), Ch = new ee(),
 Xc = new ee(), Ph = new ee(), st = class extends It {
  constructor(e = new At()) {
    if (super(), this.isSprite = true, this.type = "Sprite", cs === void 0) {
      cs = new at();
      let t = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]), n = new Go(t, 5);
      cs.setIndex([0, 1, 2, 0, 2, 3]), cs.setAttribute("position", new xr(n, 3, 0, false)), cs.setAttribute("uv", new xr(n, 2, 3, false));
    }
    this.geometry = cs, this.material = e, this.center = new ee(0.5, 0.5), this.count = 1;
  }
  raycast(e, t) {
    e.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), ls.setFromMatrixScale(this.matrixWorld),
 Pu.copy(e.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld), hs.setFromMatrixPosition(this.modelViewMatrix),
 e.camera.isPerspectiveCamera && this.material.sizeAttenuation === false && ls.multiplyScalar(-hs.z);
    let n = this.material.rotation, i, r;
    n !== 0 && (r = Math.cos(n), i = Math.sin(n));
    let o = this.center;
    yo(xo.set(-0.5, -0.5, 0), hs, o, ls, i, r), yo(js.set(0.5, -0.5, 0), hs, o, ls, i, r), yo(_o.set(0.5, 0.5, 0), hs, o, ls, i, r), Ch.set(0,
 0), Xc.set(1, 0), Ph.set(1, 1);
    let a = e.ray.intersectTriangle(xo, js, _o, false, Js);
    if (a === null && (yo(js.set(-0.5, 0.5, 0), hs, o, ls, i, r), Xc.set(0, 1), a = e.ray.intersectTriangle(xo, _o, js, false, Js), a === null)) return;
    let l = e.ray.origin.distanceTo(Js);
    l < e.near || l > e.far || t.push({ distance: l, point: Js.clone(), uv: Jn.getInterpolation(Js, xo, js, _o, Ch, Xc, Ph, new ee()), face: null,
 object: this });
  }
  copy(e, t) {
    return super.copy(e, t), e.center !== void 0 && this.center.copy(e.center), this.material = e.material, this;
  }
};
function yo(s31, e, t, n, i, r) {
  us.subVectors(s31, t).addScalar(0.5).multiply(n), i !== void 0 ? (Ks.x = r * us.x - i * us.y, Ks.y = i * us.x + r * us.y) : Ks.copy(us), s31.copy(e),
 s31.x += Ks.x, s31.y += Ks.y, s31.applyMatrix4(Pu);
}
var ko = class extends Kt {
  constructor(e = null, t = 1, n = 1, i, r, o, a, l, c = en, h = en, p, u) {
    super(null, o, a, l, c, h, i, r, p, u), this.isDataTexture = true, this.image = { data: e, width: t, height: n }, this.generateMipmaps = false,
 this.flipY = false, this.unpackAlignment = 1;
  }
};
var _r = class extends xt {
  constructor(e, t, n, i = 1) {
    super(e, t, n), this.isInstancedBufferAttribute = true, this.meshPerAttribute = i;
  }
  copy(e) {
    return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = true, e;
  }
}, ds = new ut(), Ih = new ut(), Mo = [], Dh = new Bn(), uf = new ut(), Qs = new N(), er = new On(), yr = class extends N {
  constructor(e, t, n) {
    super(e, t), this.isInstancedMesh = true, this.instanceMatrix = new _r(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null,
 this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let i = 0; i < n; i++) this.setMatrixAt(i, uf);
  }
  computeBoundingBox() {
    let e = this.geometry, t = this.count;
    this.boundingBox === null && (this.boundingBox = new Bn()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < t; n++) this.getMatrixAt(n, ds), Dh.copy(e.boundingBox).applyMatrix4(ds), this.boundingBox.union(Dh);
  }
  computeBoundingSphere() {
    let e = this.geometry, t = this.count;
    this.boundingSphere === null && (this.boundingSphere = new On()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < t; n++) this.getMatrixAt(n, ds), er.copy(e.boundingSphere).applyMatrix4(ds), this.boundingSphere.union(er);
  }
  copy(e, t) {
    return super.copy(e, t), this.instanceMatrix.copy(e.instanceMatrix), e.morphTexture !== null && (this.morphTexture = e.morphTexture.clone()),
 e.instanceColor !== null && (this.instanceColor = e.instanceColor.clone()), this.count = e.count, e.boundingBox !== null && (this.boundingBox = e.boundingBox.clone()),
 e.boundingSphere !== null && (this.boundingSphere = e.boundingSphere.clone()), this;
  }
  getColorAt(e, t) {
    t.fromArray(this.instanceColor.array, e * 3);
  }
  getMatrixAt(e, t) {
    t.fromArray(this.instanceMatrix.array, e * 16);
  }
  getMorphAt(e, t) {
    let n = t.morphTargetInfluences, i = this.morphTexture.source.data.data, r = n.length + 1, o = e * r + 1;
    for (let a = 0; a < n.length; a++) n[a] = i[o + a];
  }
  raycast(e, t) {
    let n = this.matrixWorld, i = this.count;
    if (Qs.geometry = this.geometry, Qs.material = this.material, Qs.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(),
 er.copy(this.boundingSphere), er.applyMatrix4(n), e.ray.intersectsSphere(er) !== false)) for (let r = 0; r < i; r++) {
      this.getMatrixAt(r, ds), Ih.multiplyMatrices(n, ds), Qs.matrixWorld = Ih, Qs.raycast(e, Mo);
      for (let o = 0, a = Mo.length; o < a; o++) {
        let l = Mo[o];
        l.instanceId = r, l.object = this, t.push(l);
      }
      Mo.length = 0;
    }
  }
  setColorAt(e, t) {
    this.instanceColor === null && (this.instanceColor = new _r(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array,
 e * 3);
  }
  setMatrixAt(e, t) {
    t.toArray(this.instanceMatrix.array, e * 16);
  }
  setMorphAt(e, t) {
    let n = t.morphTargetInfluences, i = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new ko(new Float32Array(i * this.count), i, this.count, Ca, Ln));
    let r = this.morphTexture.source.data.data, o = 0;
    for (let c = 0; c < n.length; c++) o += n[c];
    let a = this.geometry.morphTargetsRelative ? 1 : 1 - o, l = i * e;
    r[l] = a, r.set(n, l + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
  }
}, Yc = new P(), df = new P(), ff = new Ke(), mn = class {
  constructor(e = new P(1, 0, 0), t = 0) {
    this.isPlane = true, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, n, i) {
    return this.normal.set(e, t, n), this.constant = i, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, n) {
    let i = Yc.subVectors(n, t).cross(df.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(i, e), this;
  }
  copy(e) {
    return this.normal.copy(e.normal), this.constant = e.constant, this;
  }
  normalize() {
    let e = 1 / this.normal.length();
    return this.normal.multiplyScalar(e), this.constant *= e, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(e) {
    return this.normal.dot(e) + this.constant;
  }
  distanceToSphere(e) {
    return this.distanceToPoint(e.center) - e.radius;
  }
  projectPoint(e, t) {
    return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
  }
  intersectLine(e, t) {
    let n = e.delta(Yc), i = this.normal.dot(n);
    if (i === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    let r = -(e.start.dot(this.normal) + this.constant) / i;
    return r < 0 || r > 1 ? null : t.copy(e.start).addScaledVector(n, r);
  }
  intersectsLine(e) {
    let t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
    return t < 0 && n > 0 || n < 0 && t > 0;
  }
  intersectsBox(e) {
    return e.intersectsPlane(this);
  }
  intersectsSphere(e) {
    return e.intersectsPlane(this);
  }
  coplanarPoint(e) {
    return e.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(e, t) {
    let n = t || ff.getNormalMatrix(e), i = this.coplanarPoint(Yc).applyMatrix4(e), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -i.dot(r), this;
  }
  translate(e) {
    return this.constant -= e.dot(this.normal), this;
  }
  equals(e) {
    return e.normal.equals(this.normal) && e.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, Ri = new On(), pf = new ee(0.5, 0.5), vo = new P(), Es = class {
  constructor(e = new mn(), t = new mn(), n = new mn(), i = new mn(), r = new mn(), o = new mn()) {
    this.planes = [e, t, n, i, r, o];
  }
  set(e, t, n, i, r, o) {
    let a = this.planes;
    return a[0].copy(e), a[1].copy(t), a[2].copy(n), a[3].copy(i), a[4].copy(r), a[5].copy(o), this;
  }
  copy(e) {
    let t = this.planes;
    for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
    return this;
  }
  setFromProjectionMatrix(e, t = bn, n = false) {
    let i = this.planes, r = e.elements, o = r[0], a = r[1], l = r[2], c = r[3], h = r[4], p = r[5], u = r[6], d = r[7], g = r[8], x = r[9],
 m = r[10], f = r[11], _ = r[12], M = r[13], y = r[14], b = r[15];
    if (i[0].setComponents(c - o, d - h, f - g, b - _).normalize(), i[1].setComponents(c + o, d + h, f + g, b + _).normalize(), i[2].setComponents(c + a,
 d + p, f + x, b + M).normalize(), i[3].setComponents(c - a, d - p, f - x, b - M).normalize(), n) i[4].setComponents(l, u, m, y).normalize(),
 i[5].setComponents(c - l, d - u, f - m, b - y).normalize();
    else if (i[4].setComponents(c - l, d - u, f - m, b - y).normalize(), t === bn) i[5].setComponents(c + l, d + u, f + m, b + y).normalize();
    else if (t === hr) i[5].setComponents(l, u, m, y).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      let t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(Ri);
  }
  intersectsSprite(e) {
    Ri.center.set(0, 0, 0);
    let t = pf.distanceTo(e.center);
    return Ri.radius = 0.7071067811865476 + t, Ri.applyMatrix4(e.matrixWorld), this.intersectsSphere(Ri);
  }
  intersectsSphere(e) {
    let t = this.planes, n = e.center, i = -e.radius;
    for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(n) < i) return false;
    return true;
  }
  intersectsBox(e) {
    let t = this.planes;
    for (let n = 0; n < 6; n++) {
      let i = t[n];
      if (vo.x = i.normal.x > 0 ? e.max.x : e.min.x, vo.y = i.normal.y > 0 ? e.max.y : e.min.y, vo.z = i.normal.z > 0 ? e.max.z : e.min.z, i.distanceToPoint(vo) < 0) return false;
    }
    return true;
  }
  containsPoint(e) {
    let t = this.planes;
    for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return false;
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var pi = class extends An {
  constructor(e) {
    super(), this.isLineBasicMaterial = true, this.type = "LineBasicMaterial", this.color = new ye(16777215), this.map = null, this.linewidth = 1,
 this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin,
 this.fog = e.fog, this;
  }
}, Vo = new P(), Wo = new P(), Lh = new ut(), tr = new Di(), Eo = new On(), qc = new P(), Uh = new P(), Li = class extends It {
  constructor(e = new at(), t = new pi()) {
    super(), this.isLine = true, this.type = "Line", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0,
 this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  computeLineDistances() {
    let e = this.geometry;
    if (e.index === null) {
      let t = e.attributes.position, n = [0];
      for (let i = 1, r = t.count; i < r; i++) Vo.fromBufferAttribute(t, i - 1), Wo.fromBufferAttribute(t, i), n[i] = n[i - 1], n[i] += Vo.distanceTo(Wo);
      e.setAttribute("lineDistance", new Ye(n, 1));
    } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(e, t) {
    let n = this.geometry, i = this.matrixWorld, r = e.params.Line.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Eo.copy(n.boundingSphere), Eo.applyMatrix4(i), Eo.radius += r, e.ray.intersectsSphere(Eo) === false) return;
    Lh.copy(i).invert(), tr.copy(e.ray).applyMatrix4(Lh);
    let a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = this.isLineSegments ? 2 : 1, h = n.index, u = n.attributes.position;
    if (h !== null) {
      let d = Math.max(0, o.start), g = Math.min(h.count, o.start + o.count);
      for (let x = d, m = g - 1; x < m; x += c) {
        let f = h.getX(x), _ = h.getX(x + 1), M = So(this, e, tr, l, f, _, x);
        M && t.push(M);
      }
      if (this.isLineLoop) {
        let x = h.getX(g - 1), m = h.getX(d), f = So(this, e, tr, l, x, m, g - 1);
        f && t.push(f);
      }
    } else {
      let d = Math.max(0, o.start), g = Math.min(u.count, o.start + o.count);
      for (let x = d, m = g - 1; x < m; x += c) {
        let f = So(this, e, tr, l, x, x + 1, x);
        f && t.push(f);
      }
      if (this.isLineLoop) {
        let x = So(this, e, tr, l, g - 1, d, g - 1);
        x && t.push(x);
      }
    }
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      let i = t[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = i.length; r < o; r++) {
          let a = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
};
function So(s31, e, t, n, i, r, o) {
  let a = s31.geometry.attributes.position;
  if (Vo.fromBufferAttribute(a, i), Wo.fromBufferAttribute(a, r), t.distanceSqToSegment(Vo, Wo, qc, Uh) > n) return;
  qc.applyMatrix4(s31.matrixWorld);
  let c = e.ray.origin.distanceTo(qc);
  if (!(c < e.near || c > e.far)) return { distance: c, point: Uh.clone().applyMatrix4(s31.matrixWorld), index: o, face: null, faceIndex: null,
 barycoord: null, object: s31 };
}
var Nh = new P(), Fh = new P(), Mr = class extends Li {
  constructor(e, t) {
    super(e, t), this.isLineSegments = true, this.type = "LineSegments";
  }
  computeLineDistances() {
    let e = this.geometry;
    if (e.index === null) {
      let t = e.attributes.position, n = [];
      for (let i = 0, r = t.count; i < r; i += 2) Nh.fromBufferAttribute(t, i), Fh.fromBufferAttribute(t, i + 1), n[i] = i === 0 ? 0 : n[i - 1],
 n[i + 1] = n[i] + Nh.distanceTo(Fh);
      e.setAttribute("lineDistance", new Ye(n, 1));
    } else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
};
var ei = class extends An {
  constructor(e) {
    super(), this.isPointsMaterial = true, this.type = "PointsMaterial", this.color = new ye(16777215), this.map = null, this.alphaMap = null,
 this.size = 1, this.sizeAttenuation = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation,
 this.fog = e.fog, this;
  }
}, Hh = new ut(), il = new Di(), bo = new On(), To = new P(), mi = class extends It {
  constructor(e = new at(), t = new ei()) {
    super(), this.isPoints = true, this.type = "Points", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0,
 this.updateMorphTargets();
  }
  copy(e, t) {
    return super.copy(e, t), this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this;
  }
  raycast(e, t) {
    let n = this.geometry, i = this.matrixWorld, r = e.params.Points.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), bo.copy(n.boundingSphere), bo.applyMatrix4(i), bo.radius += r, e.ray.intersectsSphere(bo) === false) return;
    Hh.copy(i).invert(), il.copy(e.ray).applyMatrix4(Hh);
    let a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = a * a, c = n.index, p = n.attributes.position;
    if (c !== null) {
      let u = Math.max(0, o.start), d = Math.min(c.count, o.start + o.count);
      for (let g = u, x = d; g < x; g++) {
        let m = c.getX(g);
        To.fromBufferAttribute(p, m), Bh(To, m, l, i, e, t, this);
      }
    } else {
      let u = Math.max(0, o.start), d = Math.min(p.count, o.start + o.count);
      for (let g = u, x = d; g < x; g++) To.fromBufferAttribute(p, g), Bh(To, g, l, i, e, t, this);
    }
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      let i = t[n[0]];
      if (i !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = i.length; r < o; r++) {
          let a = i[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
};
function Bh(s31, e, t, n, i, r, o) {
  let a = il.distanceSqToPoint(s31);
  if (a < t) {
    let l = new P();
    il.closestPointToPoint(s31, l), l.applyMatrix4(n);
    let c = i.ray.origin.distanceTo(l);
    if (c < i.near || c > i.far) return;
    r.push({ distance: c, distanceToRay: Math.sqrt(a), point: l, index: e, face: null, faceIndex: null, barycoord: null, object: o });
  }
}
var an = class extends Kt {
  constructor(e, t, n, i, r, o, a, l, c) {
    super(e, t, n, i, r, o, a, l, c), this.isCanvasTexture = true, this.needsUpdate = true;
  }
}, vr = class extends Kt {
  constructor(e, t, n = yi, i, r, o, a = en, l = en, c, h = ps, p = 1) {
    if (h !== ps && h !== Ls) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    let u = { width: e, height: t, depth: p };
    super(u, i, r, o, a, l, h, n, c), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new xs(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
  }
}, Er = class extends Kt {
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = true;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
}, Ut = class s14 extends at {
  constructor(e = 1, t = 1, n = 4, i = 8, r = 1) {
    super(), this.type = "CapsuleGeometry", this.parameters = { radius: e, height: t, capSegments: n, radialSegments: i, heightSegments: r },
 t = Math.max(0, t), n = Math.max(1, Math.floor(n)), i = Math.max(3, Math.floor(i)), r = Math.max(1, Math.floor(r));
    let o = [], a = [], l = [], c = [], h = t / 2, p = Math.PI / 2 * e, u = t, d = 2 * p + u, g = n * 2 + r, x = i + 1, m = new P(), f = new P();
    for (let _ = 0; _ <= g; _++) {
      let M = 0, y = 0, b = 0, v = 0;
      if (_ <= n) {
        let E = _ / n, S = E * Math.PI / 2;
        y = -h - e * Math.cos(S), b = e * Math.sin(S), v = -e * Math.cos(S), M = E * p;
      } else if (_ <= n + r) {
        let E = (_ - n) / r;
        y = -h + E * t, b = e, v = 0, M = p + E * u;
      } else {
        let E = (_ - n - r) / n, S = E * Math.PI / 2;
        y = h + e * Math.sin(S), b = e * Math.cos(S), v = e * Math.sin(S), M = p + u + E * p;
      }
      let w = Math.max(0, Math.min(1, M / d)), A = 0;
      _ === 0 ? A = 0.5 / i : _ === g && (A = -0.5 / i);
      for (let E = 0; E <= i; E++) {
        let S = E / i, I = S * Math.PI * 2, L = Math.sin(I), U = Math.cos(I);
        f.x = -b * U, f.y = y, f.z = b * L, a.push(f.x, f.y, f.z), m.set(-b * U, v, b * L), m.normalize(), l.push(m.x, m.y, m.z), c.push(S + A,
 w);
      }
      if (_ > 0) {
        let E = (_ - 1) * x;
        for (let S = 0; S < i; S++) {
          let I = E + S, L = E + S + 1, U = _ * x + S, F = _ * x + S + 1;
          o.push(I, L, U), o.push(L, F, U);
        }
      }
    }
    this.setIndex(o), this.setAttribute("position", new Ye(a, 3)), this.setAttribute("normal", new Ye(l, 3)), this.setAttribute("uv", new Ye(c,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s14(e.radius, e.height, e.capSegments, e.radialSegments, e.heightSegments);
  }
};
var et = class s15 extends at {
  constructor(e = 1, t = 1, n = 1, i = 32, r = 1, o = false, a = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: e, radiusBottom: t, height: n, radialSegments: i, heightSegments: r,
 openEnded: o, thetaStart: a, thetaLength: l };
    let c = this;
    i = Math.floor(i), r = Math.floor(r);
    let h = [], p = [], u = [], d = [], g = 0, x = [], m = n / 2, f = 0;
    _(), o === false && (e > 0 && M(true), t > 0 && M(false)), this.setIndex(h), this.setAttribute("position", new Ye(p, 3)), this.setAttribute("normal",
 new Ye(u, 3)), this.setAttribute("uv", new Ye(d, 2));
    function _() {
      let y = new P(), b = new P(), v = 0, w = (t - e) / n;
      for (let A = 0; A <= r; A++) {
        let E = [], S = A / r, I = S * (t - e) + e;
        for (let L = 0; L <= i; L++) {
          let U = L / i, F = U * l + a, B = Math.sin(F), k = Math.cos(F);
          b.x = I * B, b.y = -S * n + m, b.z = I * k, p.push(b.x, b.y, b.z), y.set(B, w, k).normalize(), u.push(y.x, y.y, y.z), d.push(U, 1 - S),
 E.push(g++);
        }
        x.push(E);
      }
      for (let A = 0; A < i; A++) for (let E = 0; E < r; E++) {
        let S = x[E][A], I = x[E + 1][A], L = x[E + 1][A + 1], U = x[E][A + 1];
        (e > 0 || E !== 0) && (h.push(S, I, U), v += 3), (t > 0 || E !== r - 1) && (h.push(I, L, U), v += 3);
      }
      c.addGroup(f, v, 0), f += v;
    }
    function M(y) {
      let b = g, v = new ee(), w = new P(), A = 0, E = y === true ? e : t, S = y === true ? 1 : -1;
      for (let L = 1; L <= i; L++) p.push(0, m * S, 0), u.push(0, S, 0), d.push(0.5, 0.5), g++;
      let I = g;
      for (let L = 0; L <= i; L++) {
        let F = L / i * l + a, B = Math.cos(F), k = Math.sin(F);
        w.x = E * k, w.y = m * S, w.z = E * B, p.push(w.x, w.y, w.z), u.push(0, S, 0), v.x = B * 0.5 + 0.5, v.y = k * 0.5 * S + 0.5, d.push(v.x,
 v.y), g++;
      }
      for (let L = 0; L < i; L++) {
        let U = b + L, F = I + L;
        y === true ? h.push(F, F + 1, U) : h.push(F + 1, F, U), A += 3;
      }
      c.addGroup(f, A, y === true ? 1 : 2), f += A;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s15(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}, ot = class s16 extends et {
  constructor(e = 1, t = 1, n = 32, i = 1, r = false, o = 0, a = Math.PI * 2) {
    super(0, e, t, n, i, r, o, a), this.type = "ConeGeometry", this.parameters = { radius: e, height: t, radialSegments: n, heightSegments: i,
 openEnded: r, thetaStart: o, thetaLength: a };
  }
  static fromJSON(e) {
    return new s16(e.radius, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}, Ss = class s17 extends at {
  constructor(e = [], t = [], n = 1, i = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: e, indices: t, radius: n, detail: i };
    let r = [], o = [];
    a(i), c(n), h(), this.setAttribute("position", new Ye(r, 3)), this.setAttribute("normal", new Ye(r.slice(), 3)), this.setAttribute("uv",
 new Ye(o, 2)), i === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function a(_) {
      let M = new P(), y = new P(), b = new P();
      for (let v = 0; v < t.length; v += 3) d(t[v + 0], M), d(t[v + 1], y), d(t[v + 2], b), l(M, y, b, _);
    }
    function l(_, M, y, b) {
      let v = b + 1, w = [];
      for (let A = 0; A <= v; A++) {
        w[A] = [];
        let E = _.clone().lerp(y, A / v), S = M.clone().lerp(y, A / v), I = v - A;
        for (let L = 0; L <= I; L++) L === 0 && A === v ? w[A][L] = E : w[A][L] = E.clone().lerp(S, L / I);
      }
      for (let A = 0; A < v; A++) for (let E = 0; E < 2 * (v - A) - 1; E++) {
        let S = Math.floor(E / 2);
        E % 2 === 0 ? (u(w[A][S + 1]), u(w[A + 1][S]), u(w[A][S])) : (u(w[A][S + 1]), u(w[A + 1][S + 1]), u(w[A + 1][S]));
      }
    }
    function c(_) {
      let M = new P();
      for (let y = 0; y < r.length; y += 3) M.x = r[y + 0], M.y = r[y + 1], M.z = r[y + 2], M.normalize().multiplyScalar(_), r[y + 0] = M.x,
 r[y + 1] = M.y, r[y + 2] = M.z;
    }
    function h() {
      let _ = new P();
      for (let M = 0; M < r.length; M += 3) {
        _.x = r[M + 0], _.y = r[M + 1], _.z = r[M + 2];
        let y = m(_) / 2 / Math.PI + 0.5, b = f(_) / Math.PI + 0.5;
        o.push(y, 1 - b);
      }
      g(), p();
    }
    function p() {
      for (let _ = 0; _ < o.length; _ += 6) {
        let M = o[_ + 0], y = o[_ + 2], b = o[_ + 4], v = Math.max(M, y, b), w = Math.min(M, y, b);
        v > 0.9 && w < 0.1 && (M < 0.2 && (o[_ + 0] += 1), y < 0.2 && (o[_ + 2] += 1), b < 0.2 && (o[_ + 4] += 1));
      }
    }
    function u(_) {
      r.push(_.x, _.y, _.z);
    }
    function d(_, M) {
      let y = _ * 3;
      M.x = e[y + 0], M.y = e[y + 1], M.z = e[y + 2];
    }
    function g() {
      let _ = new P(), M = new P(), y = new P(), b = new P(), v = new ee(), w = new ee(), A = new ee();
      for (let E = 0, S = 0; E < r.length; E += 9, S += 6) {
        _.set(r[E + 0], r[E + 1], r[E + 2]), M.set(r[E + 3], r[E + 4], r[E + 5]), y.set(r[E + 6], r[E + 7], r[E + 8]), v.set(o[S + 0], o[S + 1]),
 w.set(o[S + 2], o[S + 3]), A.set(o[S + 4], o[S + 5]), b.copy(_).add(M).add(y).divideScalar(3);
        let I = m(b);
        x(v, S + 0, _, I), x(w, S + 2, M, I), x(A, S + 4, y, I);
      }
    }
    function x(_, M, y, b) {
      b < 0 && _.x === 1 && (o[M] = _.x - 1), y.x === 0 && y.z === 0 && (o[M] = b / 2 / Math.PI + 0.5);
    }
    function m(_) {
      return Math.atan2(_.z, -_.x);
    }
    function f(_) {
      return Math.atan2(-_.y, Math.sqrt(_.x * _.x + _.z * _.z));
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s17(e.vertices, e.indices, e.radius, e.details);
  }
}, ti = class s18 extends Ss {
  constructor(e = 1, t = 0) {
    let n = (1 + Math.sqrt(5)) / 2, i = 1 / n, r = [-1, -1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1, 0, -i,
 -n, 0, -i, n, 0, i, -n, 0, i, n, -i, -n, 0, -i, n, 0, i, -n, 0, i, n, 0, -n, 0, -i, n, 0, -i, -n, 0, i, n, 0, i], o = [3, 11, 7, 3, 7, 15, 3,
 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8, 17, 8, 10, 17, 10, 6, 8, 0, 16, 8, 16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18, 0, 18, 16, 6, 10, 2,
 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3, 13, 18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5, 11, 5, 19, 11, 19,
 7, 19, 5, 14, 19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14, 5, 1, 5, 9];
    super(r, o, e, t), this.type = "DodecahedronGeometry", this.parameters = { radius: e, detail: t };
  }
  static fromJSON(e) {
    return new s18(e.radius, e.detail);
  }
};
var cn = class {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = false, this.cacheArcLengths = null;
  }
  getPoint() {
    console.warn("THREE.Curve: .getPoint() not implemented.");
  }
  getPointAt(e, t) {
    let n = this.getUtoTmapping(e);
    return this.getPoint(n, t);
  }
  getPoints(e = 5) {
    let t = [];
    for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
    return t;
  }
  getSpacedPoints(e = 5) {
    let t = [];
    for (let n = 0; n <= e; n++) t.push(this.getPointAt(n / e));
    return t;
  }
  getLength() {
    let e = this.getLengths();
    return e[e.length - 1];
  }
  getLengths(e = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = false;
    let t = [], n, i = this.getPoint(0), r = 0;
    t.push(0);
    for (let o = 1; o <= e; o++) n = this.getPoint(o / e), r += n.distanceTo(i), t.push(r), i = n;
    return this.cacheArcLengths = t, t;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(e, t = null) {
    let n = this.getLengths(), i = 0, r = n.length, o;
    t ? o = t : o = e * n[r - 1];
    let a = 0, l = r - 1, c;
    for (; a <= l; ) if (i = Math.floor(a + (l - a) / 2), c = n[i] - o, c < 0) a = i + 1;
    else if (c > 0) l = i - 1;
    else {
      l = i;
      break;
    }
    if (i = l, n[i] === o) return i / (r - 1);
    let h = n[i], u = n[i + 1] - h, d = (o - h) / u;
    return (i + d) / (r - 1);
  }
  getTangent(e, t) {
    let i = e - 1e-4, r = e + 1e-4;
    i < 0 && (i = 0), r > 1 && (r = 1);
    let o = this.getPoint(i), a = this.getPoint(r), l = t || (o.isVector2 ? new ee() : new P());
    return l.copy(a).sub(o).normalize(), l;
  }
  getTangentAt(e, t) {
    let n = this.getUtoTmapping(e);
    return this.getTangent(n, t);
  }
  computeFrenetFrames(e, t = false) {
    let n = new P(), i = [], r = [], o = [], a = new P(), l = new ut();
    for (let d = 0; d <= e; d++) {
      let g = d / e;
      i[d] = this.getTangentAt(g, new P());
    }
    r[0] = new P(), o[0] = new P();
    let c = Number.MAX_VALUE, h = Math.abs(i[0].x), p = Math.abs(i[0].y), u = Math.abs(i[0].z);
    h <= c && (c = h, n.set(1, 0, 0)), p <= c && (c = p, n.set(0, 1, 0)), u <= c && n.set(0, 0, 1), a.crossVectors(i[0], n).normalize(), r[0].crossVectors(i[0],
 a), o[0].crossVectors(i[0], r[0]);
    for (let d = 1; d <= e; d++) {
      if (r[d] = r[d - 1].clone(), o[d] = o[d - 1].clone(), a.crossVectors(i[d - 1], i[d]), a.length() > Number.EPSILON) {
        a.normalize();
        let g = Math.acos(Qe(i[d - 1].dot(i[d]), -1, 1));
        r[d].applyMatrix4(l.makeRotationAxis(a, g));
      }
      o[d].crossVectors(i[d], r[d]);
    }
    if (t === true) {
      let d = Math.acos(Qe(r[0].dot(r[e]), -1, 1));
      d /= e, i[0].dot(a.crossVectors(r[0], r[e])) > 0 && (d = -d);
      for (let g = 1; g <= e; g++) r[g].applyMatrix4(l.makeRotationAxis(i[g], d * g)), o[g].crossVectors(i[g], r[g]);
    }
    return { tangents: i, normals: r, binormals: o };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
  toJSON() {
    let e = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
    return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
  }
  fromJSON(e) {
    return this.arcLengthDivisions = e.arcLengthDivisions, this;
  }
}, bs = class extends cn {
  constructor(e = 0, t = 0, n = 1, i = 1, r = 0, o = Math.PI * 2, a = false, l = 0) {
    super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = n, this.yRadius = i, this.aStartAngle = r,
 this.aEndAngle = o, this.aClockwise = a, this.aRotation = l;
  }
  getPoint(e, t = new ee()) {
    let n = t, i = Math.PI * 2, r = this.aEndAngle - this.aStartAngle, o = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += i;
    for (; r > i; ) r -= i;
    r < Number.EPSILON && (o ? r = 0 : r = i), this.aClockwise === true && !o && (r === i ? r = -i : r = r - i);
    let a = this.aStartAngle + e * r, l = this.aX + this.xRadius * Math.cos(a), c = this.aY + this.yRadius * Math.sin(a);
    if (this.aRotation !== 0) {
      let h = Math.cos(this.aRotation), p = Math.sin(this.aRotation), u = l - this.aX, d = c - this.aY;
      l = u * h - d * p + this.aX, c = u * p + d * h + this.aY;
    }
    return n.set(l, c);
  }
  copy(e) {
    return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle,
 this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle,
 e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle,
 this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
  }
}, Xo = class extends bs {
  constructor(e, t, n, i, r, o) {
    super(e, t, n, n, i, r, o), this.isArcCurve = true, this.type = "ArcCurve";
  }
};
function Dl() {
  let s31 = 0, e = 0, t = 0, n = 0;
  function i(r, o, a, l) {
    s31 = r, e = a, t = -3 * r + 3 * o - 2 * a - l, n = 2 * r - 2 * o + a + l;
  }
  return { initCatmullRom: function(r, o, a, l, c) {
    i(o, a, c * (a - r), c * (l - o));
  }, initNonuniformCatmullRom: function(r, o, a, l, c, h, p) {
    let u = (o - r) / c - (a - r) / (c + h) + (a - o) / h, d = (a - o) / h - (l - o) / (h + p) + (l - a) / p;
    u *= h, d *= h, i(o, a, u, d);
  }, calc: function(r) {
    let o = r * r, a = o * r;
    return s31 + e * r + t * o + n * a;
  } };
}
var wo = new P(), $c = new Dl(), Zc = new Dl(), Jc = new Dl(), Ts = class extends cn {
  constructor(e = [], t = false, n = "centripetal", i = 0.5) {
    super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = n, this.tension = i;
  }
  getPoint(e, t = new P()) {
    let n = t, i = this.points, r = i.length, o = (r - (this.closed ? 0 : 1)) * e, a = Math.floor(o), l = o - a;
    this.closed ? a += a > 0 ? 0 : (Math.floor(Math.abs(a) / r) + 1) * r : l === 0 && a === r - 1 && (a = r - 2, l = 1);
    let c, h;
    this.closed || a > 0 ? c = i[(a - 1) % r] : (wo.subVectors(i[0], i[1]).add(i[0]), c = wo);
    let p = i[a % r], u = i[(a + 1) % r];
    if (this.closed || a + 2 < r ? h = i[(a + 2) % r] : (wo.subVectors(i[r - 1], i[r - 2]).add(i[r - 1]), h = wo), this.curveType === "centripetal" || this.curveType === "chordal") {

      let d = this.curveType === "chordal" ? 0.5 : 0.25, g = Math.pow(c.distanceToSquared(p), d), x = Math.pow(p.distanceToSquared(u), d), m = Math.pow(u.distanceToSquared(h),
 d);
      x < 1e-4 && (x = 1), g < 1e-4 && (g = x), m < 1e-4 && (m = x), $c.initNonuniformCatmullRom(c.x, p.x, u.x, h.x, g, x, m), Zc.initNonuniformCatmullRom(c.y,
 p.y, u.y, h.y, g, x, m), Jc.initNonuniformCatmullRom(c.z, p.z, u.z, h.z, g, x, m);
    } else this.curveType === "catmullrom" && ($c.initCatmullRom(c.x, p.x, u.x, h.x, this.tension), Zc.initCatmullRom(c.y, p.y, u.y, h.y, this.tension),
 Jc.initCatmullRom(c.z, p.z, u.z, h.z, this.tension));
    return n.set($c.calc(l), Zc.calc(l), Jc.calc(l)), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let i = e.points[t];
      this.points.push(i.clone());
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
  toJSON() {
    let e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      let i = this.points[t];
      e.points.push(i.toArray());
    }
    return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let i = e.points[t];
      this.points.push(new P().fromArray(i));
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
};
function Oh(s31, e, t, n, i) {
  let r = (n - e) * 0.5, o = (i - t) * 0.5, a = s31 * s31, l = s31 * a;
  return (2 * t - 2 * n + r + o) * l + (-3 * t + 3 * n - 2 * r - o) * a + r * s31 + t;
}
function mf(s31, e) {
  let t = 1 - s31;
  return t * t * e;
}
function gf(s31, e) {
  return 2 * (1 - s31) * s31 * e;
}
function xf(s31, e) {
  return s31 * s31 * e;
}
function or(s31, e, t, n) {
  return mf(s31, e) + gf(s31, t) + xf(s31, n);
}
function _f(s31, e) {
  let t = 1 - s31;
  return t * t * t * e;
}
function yf(s31, e) {
  let t = 1 - s31;
  return 3 * t * t * s31 * e;
}
function Mf(s31, e) {
  return 3 * (1 - s31) * s31 * s31 * e;
}
function vf(s31, e) {
  return s31 * s31 * s31 * e;
}
function ar(s31, e, t, n, i) {
  return _f(s31, e) + yf(s31, t) + Mf(s31, n) + vf(s31, i);
}
var Sr = class extends cn {
  constructor(e = new ee(), t = new ee(), n = new ee(), i = new ee()) {
    super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = i;
  }
  getPoint(e, t = new ee()) {
    let n = t, i = this.v0, r = this.v1, o = this.v2, a = this.v3;
    return n.set(ar(e, i.x, r.x, o.x, a.x), ar(e, i.y, r.y, o.y, a.y)), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}, Yo = class extends cn {
  constructor(e = new P(), t = new P(), n = new P(), i = new P()) {
    super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = i;
  }
  getPoint(e, t = new P()) {
    let n = t, i = this.v0, r = this.v1, o = this.v2, a = this.v3;
    return n.set(ar(e, i.x, r.x, o.x, a.x), ar(e, i.y, r.y, o.y, a.y), ar(e, i.z, r.z, o.z, a.z)), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
  }
}, br = class extends cn {
  constructor(e = new ee(), t = new ee()) {
    super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new ee()) {
    let n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new ee()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}, qo = class extends cn {
  constructor(e = new P(), t = new P()) {
    super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new P()) {
    let n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new P()) {
    return t.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(e, t) {
    return this.getTangent(e, t);
  }
  copy(e) {
    return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}, Tr = class extends cn {
  constructor(e = new ee(), t = new ee(), n = new ee()) {
    super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  getPoint(e, t = new ee()) {
    let n = t, i = this.v0, r = this.v1, o = this.v2;
    return n.set(or(e, i.x, r.x, o.x), or(e, i.y, r.y, o.y)), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}, $o = class extends cn {
  constructor(e = new P(), t = new P(), n = new P()) {
    super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  getPoint(e, t = new P()) {
    let n = t, i = this.v0, r = this.v1, o = this.v2;
    return n.set(or(e, i.x, r.x, o.x), or(e, i.y, r.y, o.y), or(e, i.z, r.z, o.z)), n;
  }
  copy(e) {
    return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
  }
}, wr = class extends cn {
  constructor(e = []) {
    super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = e;
  }
  getPoint(e, t = new ee()) {
    let n = t, i = this.points, r = (i.length - 1) * e, o = Math.floor(r), a = r - o, l = i[o === 0 ? o : o - 1], c = i[o], h = i[o > i.length - 2 ? i.length - 1 : o + 1],
 p = i[o > i.length - 3 ? i.length - 1 : o + 2];
    return n.set(Oh(a, l.x, c.x, h.x, p.x), Oh(a, l.y, c.y, h.y, p.y)), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let i = e.points[t];
      this.points.push(i.clone());
    }
    return this;
  }
  toJSON() {
    let e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      let i = this.points[t];
      e.points.push(i.toArray());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let i = e.points[t];
      this.points.push(new ee().fromArray(i));
    }
    return this;
  }
}, sl = Object.freeze({ __proto__: null, ArcCurve: Xo, CatmullRomCurve3: Ts, CubicBezierCurve: Sr, CubicBezierCurve3: Yo, EllipseCurve: bs, LineCurve: br,
 LineCurve3: qo, QuadraticBezierCurve: Tr, QuadraticBezierCurve3: $o, SplineCurve: wr }), Zo = class extends cn {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = false;
  }
  add(e) {
    this.curves.push(e);
  }
  closePath() {
    let e = this.curves[0].getPoint(0), t = this.curves[this.curves.length - 1].getPoint(1);
    if (!e.equals(t)) {
      let n = e.isVector2 === true ? "LineCurve" : "LineCurve3";
      this.curves.push(new sl[n](t, e));
    }
    return this;
  }
  getPoint(e, t) {
    let n = e * this.getLength(), i = this.getCurveLengths(), r = 0;
    for (; r < i.length; ) {
      if (i[r] >= n) {
        let o = i[r] - n, a = this.curves[r], l = a.getLength(), c = l === 0 ? 0 : 1 - o / l;
        return a.getPointAt(c, t);
      }
      r++;
    }
    return null;
  }
  getLength() {
    let e = this.getCurveLengths();
    return e[e.length - 1];
  }
  updateArcLengths() {
    this.needsUpdate = true, this.cacheLengths = null, this.getCurveLengths();
  }
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
    let e = [], t = 0;
    for (let n = 0, i = this.curves.length; n < i; n++) t += this.curves[n].getLength(), e.push(t);
    return this.cacheLengths = e, e;
  }
  getSpacedPoints(e = 40) {
    let t = [];
    for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
    return this.autoClose && t.push(t[0]), t;
  }
  getPoints(e = 12) {
    let t = [], n;
    for (let i = 0, r = this.curves; i < r.length; i++) {
      let o = r[i], a = o.isEllipseCurve ? e * 2 : o.isLineCurve || o.isLineCurve3 ? 1 : o.isSplineCurve ? e * o.points.length : e, l = o.getPoints(a);
      for (let c = 0; c < l.length; c++) {
        let h = l[c];
        n && n.equals(h) || (t.push(h), n = h);
      }
    }
    return this.autoClose && t.length > 1 && !t[t.length - 1].equals(t[0]) && t.push(t[0]), t;
  }
  copy(e) {
    super.copy(e), this.curves = [];
    for (let t = 0, n = e.curves.length; t < n; t++) {
      let i = e.curves[t];
      this.curves.push(i.clone());
    }
    return this.autoClose = e.autoClose, this;
  }
  toJSON() {
    let e = super.toJSON();
    e.autoClose = this.autoClose, e.curves = [];
    for (let t = 0, n = this.curves.length; t < n; t++) {
      let i = this.curves[t];
      e.curves.push(i.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.autoClose = e.autoClose, this.curves = [];
    for (let t = 0, n = e.curves.length; t < n; t++) {
      let i = e.curves[t];
      this.curves.push(new sl[i.type]().fromJSON(i));
    }
    return this;
  }
}, Rr = class extends Zo {
  constructor(e) {
    super(), this.type = "Path", this.currentPoint = new ee(), e && this.setFromPoints(e);
  }
  setFromPoints(e) {
    this.moveTo(e[0].x, e[0].y);
    for (let t = 1, n = e.length; t < n; t++) this.lineTo(e[t].x, e[t].y);
    return this;
  }
  moveTo(e, t) {
    return this.currentPoint.set(e, t), this;
  }
  lineTo(e, t) {
    let n = new br(this.currentPoint.clone(), new ee(e, t));
    return this.curves.push(n), this.currentPoint.set(e, t), this;
  }
  quadraticCurveTo(e, t, n, i) {
    let r = new Tr(this.currentPoint.clone(), new ee(e, t), new ee(n, i));
    return this.curves.push(r), this.currentPoint.set(n, i), this;
  }
  bezierCurveTo(e, t, n, i, r, o) {
    let a = new Sr(this.currentPoint.clone(), new ee(e, t), new ee(n, i), new ee(r, o));
    return this.curves.push(a), this.currentPoint.set(r, o), this;
  }
  splineThru(e) {
    let t = [this.currentPoint.clone()].concat(e), n = new wr(t);
    return this.curves.push(n), this.currentPoint.copy(e[e.length - 1]), this;
  }
  arc(e, t, n, i, r, o) {
    let a = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(e + a, t + l, n, i, r, o), this;
  }
  absarc(e, t, n, i, r, o) {
    return this.absellipse(e, t, n, n, i, r, o), this;
  }
  ellipse(e, t, n, i, r, o, a, l) {
    let c = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(e + c, t + h, n, i, r, o, a, l), this;
  }
  absellipse(e, t, n, i, r, o, a, l) {
    let c = new bs(e, t, n, i, r, o, a, l);
    if (this.curves.length > 0) {
      let p = c.getPoint(0);
      p.equals(this.currentPoint) || this.lineTo(p.x, p.y);
    }
    this.curves.push(c);
    let h = c.getPoint(1);
    return this.currentPoint.copy(h), this;
  }
  copy(e) {
    return super.copy(e), this.currentPoint.copy(e.currentPoint), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.currentPoint = this.currentPoint.toArray(), e;
  }
  fromJSON(e) {
    return super.fromJSON(e), this.currentPoint.fromArray(e.currentPoint), this;
  }
}, ws = class extends Rr {
  constructor(e) {
    super(e), this.uuid = Nn(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(e) {
    let t = [];
    for (let n = 0, i = this.holes.length; n < i; n++) t[n] = this.holes[n].getPoints(e);
    return t;
  }
  extractPoints(e) {
    return { shape: this.getPoints(e), holes: this.getPointsHoles(e) };
  }
  copy(e) {
    super.copy(e), this.holes = [];
    for (let t = 0, n = e.holes.length; t < n; t++) {
      let i = e.holes[t];
      this.holes.push(i.clone());
    }
    return this;
  }
  toJSON() {
    let e = super.toJSON();
    e.uuid = this.uuid, e.holes = [];
    for (let t = 0, n = this.holes.length; t < n; t++) {
      let i = this.holes[t];
      e.holes.push(i.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.uuid = e.uuid, this.holes = [];
    for (let t = 0, n = e.holes.length; t < n; t++) {
      let i = e.holes[t];
      this.holes.push(new Rr().fromJSON(i));
    }
    return this;
  }
};
function Ef(s31, e, t = 2) {
  let n = e && e.length, i = n ? e[0] * t : s31.length, r = Iu(s31, 0, i, t, true), o = [];
  if (!r || r.next === r.prev) return o;
  let a, l, c;
  if (n && (r = Rf(s31, e, r, t)), s31.length > 80 * t) {
    a = 1 / 0, l = 1 / 0;
    let h = -1 / 0, p = -1 / 0;
    for (let u = t; u < i; u += t) {
      let d = s31[u], g = s31[u + 1];
      d < a && (a = d), g < l && (l = g), d > h && (h = d), g > p && (p = g);
    }
    c = Math.max(h - a, p - l), c = c !== 0 ? 32767 / c : 0;
  }
  return Ar(r, o, t, a, l, c, 0), o;
}
function Iu(s31, e, t, n, i) {
  let r;
  if (i === Bf(s31, e, t, n) > 0) for (let o = e; o < t; o += n) r = zh(o / n | 0, s31[o], s31[o + 1], r);
  else for (let o = t - n; o >= e; o -= n) r = zh(o / n | 0, s31[o], s31[o + 1], r);
  return r && Rs(r, r.next) && (Pr(r), r = r.next), r;
}
function Ui(s31, e) {
  if (!s31) return s31;
  e || (e = s31);
  let t = s31, n;
  do
    if (n = false, !t.steiner && (Rs(t, t.next) || Rt(t.prev, t, t.next) === 0)) {
      if (Pr(t), t = e = t.prev, t === t.next) break;
      n = true;
    } else t = t.next;
  while (n || t !== e);
  return e;
}
function Ar(s31, e, t, n, i, r, o) {
  if (!s31) return;
  !o && r && Df(s31, n, i, r);
  let a = s31;
  for (; s31.prev !== s31.next; ) {
    let l = s31.prev, c = s31.next;
    if (r ? bf(s31, n, i, r) : Sf(s31)) {
      e.push(l.i, s31.i, c.i), Pr(s31), s31 = c.next, a = c.next;
      continue;
    }
    if (s31 = c, s31 === a) {
      o ? o === 1 ? (s31 = Tf(Ui(s31), e), Ar(s31, e, t, n, i, r, 2)) : o === 2 && wf(s31, e, t, n, i, r) : Ar(Ui(s31), e, t, n, i, r, 1);
      break;
    }
  }
}
function Sf(s31) {
  let e = s31.prev, t = s31, n = s31.next;
  if (Rt(e, t, n) >= 0) return false;
  let i = e.x, r = t.x, o = n.x, a = e.y, l = t.y, c = n.y, h = Math.min(i, r, o), p = Math.min(a, l, c), u = Math.max(i, r, o), d = Math.max(a,
 l, c), g = n.next;
  for (; g !== e; ) {
    if (g.x >= h && g.x <= u && g.y >= p && g.y <= d && ir(i, a, r, l, o, c, g.x, g.y) && Rt(g.prev, g, g.next) >= 0) return false;
    g = g.next;
  }
  return true;
}
function bf(s31, e, t, n) {
  let i = s31.prev, r = s31, o = s31.next;
  if (Rt(i, r, o) >= 0) return false;
  let a = i.x, l = r.x, c = o.x, h = i.y, p = r.y, u = o.y, d = Math.min(a, l, c), g = Math.min(h, p, u), x = Math.max(a, l, c), m = Math.max(h,
 p, u), f = rl(d, g, e, t, n), _ = rl(x, m, e, t, n), M = s31.prevZ, y = s31.nextZ;
  for (; M && M.z >= f && y && y.z <= _; ) {
    if (M.x >= d && M.x <= x && M.y >= g && M.y <= m && M !== i && M !== o && ir(a, h, l, p, c, u, M.x, M.y) && Rt(M.prev, M, M.next) >= 0 || (M = M.prevZ,
 y.x >= d && y.x <= x && y.y >= g && y.y <= m && y !== i && y !== o && ir(a, h, l, p, c, u, y.x, y.y) && Rt(y.prev, y, y.next) >= 0)) return false;
    y = y.nextZ;
  }
  for (; M && M.z >= f; ) {
    if (M.x >= d && M.x <= x && M.y >= g && M.y <= m && M !== i && M !== o && ir(a, h, l, p, c, u, M.x, M.y) && Rt(M.prev, M, M.next) >= 0) return false;
    M = M.prevZ;
  }
  for (; y && y.z <= _; ) {
    if (y.x >= d && y.x <= x && y.y >= g && y.y <= m && y !== i && y !== o && ir(a, h, l, p, c, u, y.x, y.y) && Rt(y.prev, y, y.next) >= 0) return false;
    y = y.nextZ;
  }
  return true;
}
function Tf(s31, e) {
  let t = s31;
  do {
    let n = t.prev, i = t.next.next;
    !Rs(n, i) && Lu(n, t, t.next, i) && Cr(n, i) && Cr(i, n) && (e.push(n.i, t.i, i.i), Pr(t), Pr(t.next), t = s31 = i), t = t.next;
  } while (t !== s31);
  return Ui(t);
}
function wf(s31, e, t, n, i, r) {
  let o = s31;
  do {
    let a = o.next.next;
    for (; a !== o.prev; ) {
      if (o.i !== a.i && Nf(o, a)) {
        let l = Uu(o, a);
        o = Ui(o, o.next), l = Ui(l, l.next), Ar(o, e, t, n, i, r, 0), Ar(l, e, t, n, i, r, 0);
        return;
      }
      a = a.next;
    }
    o = o.next;
  } while (o !== s31);
}
function Rf(s31, e, t, n) {
  let i = [];
  for (let r = 0, o = e.length; r < o; r++) {
    let a = e[r] * n, l = r < o - 1 ? e[r + 1] * n : s31.length, c = Iu(s31, a, l, n, false);
    c === c.next && (c.steiner = true), i.push(Uf(c));
  }
  i.sort(Af);
  for (let r = 0; r < i.length; r++) t = Cf(i[r], t);
  return t;
}
function Af(s31, e) {
  let t = s31.x - e.x;
  if (t === 0 && (t = s31.y - e.y, t === 0)) {
    let n = (s31.next.y - s31.y) / (s31.next.x - s31.x), i = (e.next.y - e.y) / (e.next.x - e.x);
    t = n - i;
  }
  return t;
}
function Cf(s31, e) {
  let t = Pf(s31, e);
  if (!t) return e;
  let n = Uu(t, s31);
  return Ui(n, n.next), Ui(t, t.next);
}
function Pf(s31, e) {
  let t = e, n = s31.x, i = s31.y, r = -1 / 0, o;
  if (Rs(s31, t)) return t;
  do {
    if (Rs(s31, t.next)) return t.next;
    if (i <= t.y && i >= t.next.y && t.next.y !== t.y) {
      let p = t.x + (i - t.y) * (t.next.x - t.x) / (t.next.y - t.y);
      if (p <= n && p > r && (r = p, o = t.x < t.next.x ? t : t.next, p === n)) return o;
    }
    t = t.next;
  } while (t !== e);
  if (!o) return null;
  let a = o, l = o.x, c = o.y, h = 1 / 0;
  t = o;
  do {
    if (n >= t.x && t.x >= l && n !== t.x && Du(i < c ? n : r, i, l, c, i < c ? r : n, i, t.x, t.y)) {
      let p = Math.abs(i - t.y) / (n - t.x);
      Cr(t, s31) && (p < h || p === h && (t.x > o.x || t.x === o.x && If(o, t))) && (o = t, h = p);
    }
    t = t.next;
  } while (t !== a);
  return o;
}
function If(s31, e) {
  return Rt(s31.prev, s31, e.prev) < 0 && Rt(e.next, s31, s31.next) < 0;
}
function Df(s31, e, t, n) {
  let i = s31;
  do
    i.z === 0 && (i.z = rl(i.x, i.y, e, t, n)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
  while (i !== s31);
  i.prevZ.nextZ = null, i.prevZ = null, Lf(i);
}
function Lf(s31) {
  let e, t = 1;
  do {
    let n = s31, i;
    s31 = null;
    let r = null;
    for (e = 0; n; ) {
      e++;
      let o = n, a = 0;
      for (let c = 0; c < t && (a++, o = o.nextZ, !!o); c++) ;
      let l = t;
      for (; a > 0 || l > 0 && o; ) a !== 0 && (l === 0 || !o || n.z <= o.z) ? (i = n, n = n.nextZ, a--) : (i = o, o = o.nextZ, l--), r ? r.nextZ = i : s31 = i,
 i.prevZ = r, r = i;
      n = o;
    }
    r.nextZ = null, t *= 2;
  } while (e > 1);
  return s31;
}
function rl(s31, e, t, n, i) {
  return s31 = (s31 - t) * i | 0, e = (e - n) * i | 0, s31 = (s31 | s31 << 8) & 16711935, s31 = (s31 | s31 << 4) & 252645135, s31 = (s31 | s31 << 2) & 858993459,
 s31 = (s31 | s31 << 1) & 1431655765, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765,
 s31 | e << 1;
}
function Uf(s31) {
  let e = s31, t = s31;
  do
    (e.x < t.x || e.x === t.x && e.y < t.y) && (t = e), e = e.next;
  while (e !== s31);
  return t;
}
function Du(s31, e, t, n, i, r, o, a) {
  return (i - o) * (e - a) >= (s31 - o) * (r - a) && (s31 - o) * (n - a) >= (t - o) * (e - a) && (t - o) * (r - a) >= (i - o) * (n - a);
}
function ir(s31, e, t, n, i, r, o, a) {
  return !(s31 === o && e === a) && Du(s31, e, t, n, i, r, o, a);
}
function Nf(s31, e) {
  return s31.next.i !== e.i && s31.prev.i !== e.i && !Ff(s31, e) && (Cr(s31, e) && Cr(e, s31) && Hf(s31, e) && (Rt(s31.prev, s31, e.prev) || Rt(s31,
 e.prev, e)) || Rs(s31, e) && Rt(s31.prev, s31, s31.next) > 0 && Rt(e.prev, e, e.next) > 0);
}
function Rt(s31, e, t) {
  return (e.y - s31.y) * (t.x - e.x) - (e.x - s31.x) * (t.y - e.y);
}
function Rs(s31, e) {
  return s31.x === e.x && s31.y === e.y;
}
function Lu(s31, e, t, n) {
  let i = Ao(Rt(s31, e, t)), r = Ao(Rt(s31, e, n)), o = Ao(Rt(t, n, s31)), a = Ao(Rt(t, n, e));
  return !!(i !== r && o !== a || i === 0 && Ro(s31, t, e) || r === 0 && Ro(s31, n, e) || o === 0 && Ro(t, s31, n) || a === 0 && Ro(t, e, n));
}
function Ro(s31, e, t) {
  return e.x <= Math.max(s31.x, t.x) && e.x >= Math.min(s31.x, t.x) && e.y <= Math.max(s31.y, t.y) && e.y >= Math.min(s31.y, t.y);
}
function Ao(s31) {
  return s31 > 0 ? 1 : s31 < 0 ? -1 : 0;
}
function Ff(s31, e) {
  let t = s31;
  do {
    if (t.i !== s31.i && t.next.i !== s31.i && t.i !== e.i && t.next.i !== e.i && Lu(t, t.next, s31, e)) return true;
    t = t.next;
  } while (t !== s31);
  return false;
}
function Cr(s31, e) {
  return Rt(s31.prev, s31, s31.next) < 0 ? Rt(s31, e, s31.next) >= 0 && Rt(s31, s31.prev, e) >= 0 : Rt(s31, e, s31.prev) < 0 || Rt(s31, s31.next,
 e) < 0;
}
function Hf(s31, e) {
  let t = s31, n = false, i = (s31.x + e.x) / 2, r = (s31.y + e.y) / 2;
  do
    t.y > r != t.next.y > r && t.next.y !== t.y && i < (t.next.x - t.x) * (r - t.y) / (t.next.y - t.y) + t.x && (n = !n), t = t.next;
  while (t !== s31);
  return n;
}
function Uu(s31, e) {
  let t = ol(s31.i, s31.x, s31.y), n = ol(e.i, e.x, e.y), i = s31.next, r = e.prev;
  return s31.next = e, e.prev = s31, t.next = i, i.prev = t, n.next = t, t.prev = n, r.next = n, n.prev = r, n;
}
function zh(s31, e, t, n) {
  let i = ol(s31, e, t);
  return n ? (i.next = n.next, i.prev = n, n.next.prev = i, n.next = i) : (i.prev = i, i.next = i), i;
}
function Pr(s31) {
  s31.next.prev = s31.prev, s31.prev.next = s31.next, s31.prevZ && (s31.prevZ.nextZ = s31.nextZ), s31.nextZ && (s31.nextZ.prevZ = s31.prevZ);
}
function ol(s31, e, t) {
  return { i: s31, x: e, y: t, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: false };
}
function Bf(s31, e, t, n) {
  let i = 0;
  for (let r = e, o = t - n; r < t; r += n) i += (s31[o] - s31[r]) * (s31[r + 1] + s31[o + 1]), o = r;
  return i;
}
var al = class {
  static triangulate(e, t, n = 2) {
    return Ef(e, t, n);
  }
}, Ci = class s19 {
  static area(e) {
    let t = e.length, n = 0;
    for (let i = t - 1, r = 0; r < t; i = r++) n += e[i].x * e[r].y - e[r].x * e[i].y;
    return n * 0.5;
  }
  static isClockWise(e) {
    return s19.area(e) < 0;
  }
  static triangulateShape(e, t) {
    let n = [], i = [], r = [];
    Gh(e), kh(n, e);
    let o = e.length;
    t.forEach(Gh);
    for (let l = 0; l < t.length; l++) i.push(o), o += t[l].length, kh(n, t[l]);
    let a = al.triangulate(n, i);
    for (let l = 0; l < a.length; l += 3) r.push(a.slice(l, l + 3));
    return r;
  }
};
function Gh(s31) {
  let e = s31.length;
  e > 2 && s31[e - 1].equals(s31[0]) && s31.pop();
}
function kh(s31, e) {
  for (let t = 0; t < e.length; t++) s31.push(e[t].x), s31.push(e[t].y);
}
var Ir = class s20 extends at {
  constructor(e = new ws([new ee(0.5, 0.5), new ee(-0.5, 0.5), new ee(-0.5, -0.5), new ee(0.5, -0.5)]), t = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: e, options: t }, e = Array.isArray(e) ? e : [e];
    let n = this, i = [], r = [];
    for (let a = 0, l = e.length; a < l; a++) {
      let c = e[a];
      o(c);
    }
    this.setAttribute("position", new Ye(i, 3)), this.setAttribute("uv", new Ye(r, 2)), this.computeVertexNormals();
    function o(a) {
      let l = [], c = t.curveSegments !== void 0 ? t.curveSegments : 12, h = t.steps !== void 0 ? t.steps : 1, p = t.depth !== void 0 ? t.depth : 1,
 u = t.bevelEnabled !== void 0 ? t.bevelEnabled : true, d = t.bevelThickness !== void 0 ? t.bevelThickness : 0.2, g = t.bevelSize !== void 0 ? t.bevelSize : d - 0.1,
 x = t.bevelOffset !== void 0 ? t.bevelOffset : 0, m = t.bevelSegments !== void 0 ? t.bevelSegments : 3, f = t.extrudePath, _ = t.UVGenerator !== void 0 ? t.UVGenerator : Of,
 M, y = false, b, v, w, A;
      f && (M = f.getSpacedPoints(h), y = true, u = false, b = f.computeFrenetFrames(h, false), v = new P(), w = new P(), A = new P()), u || (m = 0,
 d = 0, g = 0, x = 0);
      let E = a.extractPoints(c), S = E.shape, I = E.holes;
      if (!Ci.isClockWise(S)) {
        S = S.reverse();
        for (let K = 0, te = I.length; K < te; K++) {
          let $ = I[K];
          Ci.isClockWise($) && (I[K] = $.reverse());
        }
      }
      function U(K) {
        let $ = 10000000000000001e-36, j = K[0];
        for (let ce = 1; ce <= K.length; ce++) {
          let ae = ce % K.length, xe = K[ae], $e = xe.x - j.x, qe = xe.y - j.y, C = $e * $e + qe * qe, T = Math.max(Math.abs(xe.x), Math.abs(xe.y),
 Math.abs(j.x), Math.abs(j.y)), V = $ * T * T;
          if (C <= V) {
            K.splice(ae, 1), ce--;
            continue;
          }
          j = xe;
        }
      }
      U(S), I.forEach(U);
      let F = I.length, B = S;
      for (let K = 0; K < F; K++) {
        let te = I[K];
        S = S.concat(te);
      }
      function k(K, te, $) {
        return te || console.error("THREE.ExtrudeGeometry: vec does not exist"), K.clone().addScaledVector(te, $);
      }
      let q = S.length;
      function G(K, te, $) {
        let j, ce, ae, xe = K.x - te.x, $e = K.y - te.y, qe = $.x - K.x, C = $.y - K.y, T = xe * xe + $e * $e, V = xe * C - $e * qe;
        if (Math.abs(V) > Number.EPSILON) {
          let J = Math.sqrt(T), re = Math.sqrt(qe * qe + C * C), Q = te.x - $e / J, De = te.y + xe / J, me = $.x - C / re, Ce = $.y + qe / re,
 Pe = ((me - Q) * C - (Ce - De) * qe) / (xe * C - $e * qe);
          j = Q + xe * Pe - K.x, ce = De + $e * Pe - K.y;
          let le = j * j + ce * ce;
          if (le <= 2) return new ee(j, ce);
          ae = Math.sqrt(le / 2);
        } else {
          let J = false;
          xe > Number.EPSILON ? qe > Number.EPSILON && (J = true) : xe < -Number.EPSILON ? qe < -Number.EPSILON && (J = true) : Math.sign($e) === Math.sign(C) && (J = true),
 J ? (j = -$e, ce = xe, ae = Math.sqrt(T)) : (j = xe, ce = $e, ae = Math.sqrt(T / 2));
        }
        return new ee(j / ae, ce / ae);
      }
      let ie = [];
      for (let K = 0, te = B.length, $ = te - 1, j = K + 1; K < te; K++, $++, j++) $ === te && ($ = 0), j === te && (j = 0), ie[K] = G(B[K],
 B[$], B[j]);
      let W = [], oe, pe = ie.concat();
      for (let K = 0, te = F; K < te; K++) {
        let $ = I[K];
        oe = [];
        for (let j = 0, ce = $.length, ae = ce - 1, xe = j + 1; j < ce; j++, ae++, xe++) ae === ce && (ae = 0), xe === ce && (xe = 0), oe[j] = G($[j],
 $[ae], $[xe]);
        W.push(oe), pe = pe.concat(oe);
      }
      let Fe;
      if (m === 0) Fe = Ci.triangulateShape(B, I);
      else {
        let K = [], te = [];
        for (let $ = 0; $ < m; $++) {
          let j = $ / m, ce = d * Math.cos(j * Math.PI / 2), ae = g * Math.sin(j * Math.PI / 2) + x;
          for (let xe = 0, $e = B.length; xe < $e; xe++) {
            let qe = k(B[xe], ie[xe], ae);
            Le(qe.x, qe.y, -ce), j === 0 && K.push(qe);
          }
          for (let xe = 0, $e = F; xe < $e; xe++) {
            let qe = I[xe];
            oe = W[xe];
            let C = [];
            for (let T = 0, V = qe.length; T < V; T++) {
              let J = k(qe[T], oe[T], ae);
              Le(J.x, J.y, -ce), j === 0 && C.push(J);
            }
            j === 0 && te.push(C);
          }
        }
        Fe = Ci.triangulateShape(K, te);
      }
      let Be = Fe.length, Ge = g + x;
      for (let K = 0; K < q; K++) {
        let te = u ? k(S[K], pe[K], Ge) : S[K];
        y ? (w.copy(b.normals[0]).multiplyScalar(te.x), v.copy(b.binormals[0]).multiplyScalar(te.y), A.copy(M[0]).add(w).add(v), Le(A.x, A.y,
 A.z)) : Le(te.x, te.y, 0);
      }
      for (let K = 1; K <= h; K++) for (let te = 0; te < q; te++) {
        let $ = u ? k(S[te], pe[te], Ge) : S[te];
        y ? (w.copy(b.normals[K]).multiplyScalar($.x), v.copy(b.binormals[K]).multiplyScalar($.y), A.copy(M[K]).add(w).add(v), Le(A.x, A.y, A.z)) : Le($.x,
 $.y, p / h * K);
      }
      for (let K = m - 1; K >= 0; K--) {
        let te = K / m, $ = d * Math.cos(te * Math.PI / 2), j = g * Math.sin(te * Math.PI / 2) + x;
        for (let ce = 0, ae = B.length; ce < ae; ce++) {
          let xe = k(B[ce], ie[ce], j);
          Le(xe.x, xe.y, p + $);
        }
        for (let ce = 0, ae = I.length; ce < ae; ce++) {
          let xe = I[ce];
          oe = W[ce];
          for (let $e = 0, qe = xe.length; $e < qe; $e++) {
            let C = k(xe[$e], oe[$e], j);
            y ? Le(C.x, C.y + M[h - 1].y, M[h - 1].x + $) : Le(C.x, C.y, p + $);
          }
        }
      }
      Z(), se();
      function Z() {
        let K = i.length / 3;
        if (u) {
          let te = 0, $ = q * te;
          for (let j = 0; j < Be; j++) {
            let ce = Fe[j];
            we(ce[2] + $, ce[1] + $, ce[0] + $);
          }
          te = h + m * 2, $ = q * te;
          for (let j = 0; j < Be; j++) {
            let ce = Fe[j];
            we(ce[0] + $, ce[1] + $, ce[2] + $);
          }
        } else {
          for (let te = 0; te < Be; te++) {
            let $ = Fe[te];
            we($[2], $[1], $[0]);
          }
          for (let te = 0; te < Be; te++) {
            let $ = Fe[te];
            we($[0] + q * h, $[1] + q * h, $[2] + q * h);
          }
        }
        n.addGroup(K, i.length / 3 - K, 0);
      }
      function se() {
        let K = i.length / 3, te = 0;
        ge(B, te), te += B.length;
        for (let $ = 0, j = I.length; $ < j; $++) {
          let ce = I[$];
          ge(ce, te), te += ce.length;
        }
        n.addGroup(K, i.length / 3 - K, 1);
      }
      function ge(K, te) {
        let $ = K.length;
        for (; --$ >= 0; ) {
          let j = $, ce = $ - 1;
          ce < 0 && (ce = K.length - 1);
          for (let ae = 0, xe = h + m * 2; ae < xe; ae++) {
            let $e = q * ae, qe = q * (ae + 1), C = te + j + $e, T = te + ce + $e, V = te + ce + qe, J = te + j + qe;
            ke(C, T, V, J);
          }
        }
      }
      function Le(K, te, $) {
        l.push(K), l.push(te), l.push($);
      }
      function we(K, te, $) {
        lt(K), lt(te), lt($);
        let j = i.length / 3, ce = _.generateTopUV(n, i, j - 3, j - 2, j - 1);
        D(ce[0]), D(ce[1]), D(ce[2]);
      }
      function ke(K, te, $, j) {
        lt(K), lt(te), lt(j), lt(te), lt($), lt(j);
        let ce = i.length / 3, ae = _.generateSideWallUV(n, i, ce - 6, ce - 3, ce - 2, ce - 1);
        D(ae[0]), D(ae[1]), D(ae[3]), D(ae[1]), D(ae[2]), D(ae[3]);
      }
      function lt(K) {
        i.push(l[K * 3 + 0]), i.push(l[K * 3 + 1]), i.push(l[K * 3 + 2]);
      }
      function D(K) {
        r.push(K.x), r.push(K.y);
      }
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  toJSON() {
    let e = super.toJSON(), t = this.parameters.shapes, n = this.parameters.options;
    return zf(t, n, e);
  }
  static fromJSON(e, t) {
    let n = [];
    for (let r = 0, o = e.shapes.length; r < o; r++) {
      let a = t[e.shapes[r]];
      n.push(a);
    }
    let i = e.options.extrudePath;
    return i !== void 0 && (e.options.extrudePath = new sl[i.type]().fromJSON(i)), new s20(n, e.options);
  }
}, Of = { generateTopUV: function(s31, e, t, n, i) {
  let r = e[t * 3], o = e[t * 3 + 1], a = e[n * 3], l = e[n * 3 + 1], c = e[i * 3], h = e[i * 3 + 1];
  return [new ee(r, o), new ee(a, l), new ee(c, h)];
}, generateSideWallUV: function(s31, e, t, n, i, r) {
  let o = e[t * 3], a = e[t * 3 + 1], l = e[t * 3 + 2], c = e[n * 3], h = e[n * 3 + 1], p = e[n * 3 + 2], u = e[i * 3], d = e[i * 3 + 1], g = e[i * 3 + 2],
 x = e[r * 3], m = e[r * 3 + 1], f = e[r * 3 + 2];
  return Math.abs(a - h) < Math.abs(o - c) ? [new ee(o, 1 - l), new ee(c, 1 - p), new ee(u, 1 - g), new ee(x, 1 - f)] : [new ee(a, 1 - l), new ee(h,
 1 - p), new ee(d, 1 - g), new ee(m, 1 - f)];
} };
function zf(s31, e, t) {
  if (t.shapes = [], Array.isArray(s31)) for (let n = 0, i = s31.length; n < i; n++) {
    let r = s31[n];
    t.shapes.push(r.uuid);
  }
  else t.shapes.push(s31.uuid);
  return t.options = Object.assign({}, e), e.extrudePath !== void 0 && (t.options.extrudePath = e.extrudePath.toJSON()), t;
}
var Pn = class s21 extends Ss {
  constructor(e = 1, t = 0) {
    let n = (1 + Math.sqrt(5)) / 2, i = [-1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, 0, 0, -1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, n, 0, -1, n, 0, 1, -n,
 0, -1, -n, 0, 1], r = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3,
 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
    super(i, r, e, t), this.type = "IcosahedronGeometry", this.parameters = { radius: e, detail: t };
  }
  static fromJSON(e) {
    return new s21(e.radius, e.detail);
  }
}, Dr = class s22 extends at {
  constructor(e = [new ee(0, -0.5), new ee(0.5, 0), new ee(0, 0.5)], t = 12, n = 0, i = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = { points: e, segments: t, phiStart: n, phiLength: i }, t = Math.floor(t), i = Qe(i,
 0, Math.PI * 2);
    let r = [], o = [], a = [], l = [], c = [], h = 1 / t, p = new P(), u = new ee(), d = new P(), g = new P(), x = new P(), m = 0, f = 0;
    for (let _ = 0; _ <= e.length - 1; _++) switch (_) {
      case 0:
        m = e[_ + 1].x - e[_].x, f = e[_ + 1].y - e[_].y, d.x = f * 1, d.y = -m, d.z = f * 0, x.copy(d), d.normalize(), l.push(d.x, d.y, d.z);
        break;
      case e.length - 1:
        l.push(x.x, x.y, x.z);
        break;
      default:
        m = e[_ + 1].x - e[_].x, f = e[_ + 1].y - e[_].y, d.x = f * 1, d.y = -m, d.z = f * 0, g.copy(d), d.x += x.x, d.y += x.y, d.z += x.z,
 d.normalize(), l.push(d.x, d.y, d.z), x.copy(g);
    }
    for (let _ = 0; _ <= t; _++) {
      let M = n + _ * h * i, y = Math.sin(M), b = Math.cos(M);
      for (let v = 0; v <= e.length - 1; v++) {
        p.x = e[v].x * y, p.y = e[v].y, p.z = e[v].x * b, o.push(p.x, p.y, p.z), u.x = _ / t, u.y = v / (e.length - 1), a.push(u.x, u.y);
        let w = l[3 * v + 0] * y, A = l[3 * v + 1], E = l[3 * v + 0] * b;
        c.push(w, A, E);
      }
    }
    for (let _ = 0; _ < t; _++) for (let M = 0; M < e.length - 1; M++) {
      let y = M + _ * e.length, b = y, v = y + e.length, w = y + e.length + 1, A = y + 1;
      r.push(b, v, A), r.push(w, A, v);
    }
    this.setIndex(r), this.setAttribute("position", new Ye(o, 3)), this.setAttribute("uv", new Ye(a, 2)), this.setAttribute("normal", new Ye(c,
 3));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s22(e.points, e.segments, e.phiStart, e.phiLength);
  }
}, Gt = class s23 extends Ss {
  constructor(e = 1, t = 0) {
    let n = [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], i = [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1,
 4, 2];
    super(n, i, e, t), this.type = "OctahedronGeometry", this.parameters = { radius: e, detail: t };
  }
  static fromJSON(e) {
    return new s23(e.radius, e.detail);
  }
}, zn = class s24 extends at {
  constructor(e = 1, t = 1, n = 1, i = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: n, heightSegments: i };
    let r = e / 2, o = t / 2, a = Math.floor(n), l = Math.floor(i), c = a + 1, h = l + 1, p = e / a, u = t / l, d = [], g = [], x = [], m = [];
    for (let f = 0; f < h; f++) {
      let _ = f * u - o;
      for (let M = 0; M < c; M++) {
        let y = M * p - r;
        g.push(y, -_, 0), x.push(0, 0, 1), m.push(M / a), m.push(1 - f / l);
      }
    }
    for (let f = 0; f < l; f++) for (let _ = 0; _ < a; _++) {
      let M = _ + c * f, y = _ + c * (f + 1), b = _ + 1 + c * (f + 1), v = _ + 1 + c * f;
      d.push(M, y, v), d.push(y, b, v);
    }
    this.setIndex(d), this.setAttribute("position", new Ye(g, 3)), this.setAttribute("normal", new Ye(x, 3)), this.setAttribute("uv", new Ye(m,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s24(e.width, e.height, e.widthSegments, e.heightSegments);
  }
}, ni = class s25 extends at {
  constructor(e = 0.5, t = 1, n = 32, i = 1, r = 0, o = Math.PI * 2) {
    super(), this.type = "RingGeometry", this.parameters = { innerRadius: e, outerRadius: t, thetaSegments: n, phiSegments: i, thetaStart: r,
 thetaLength: o }, n = Math.max(3, n), i = Math.max(1, i);
    let a = [], l = [], c = [], h = [], p = e, u = (t - e) / i, d = new P(), g = new ee();
    for (let x = 0; x <= i; x++) {
      for (let m = 0; m <= n; m++) {
        let f = r + m / n * o;
        d.x = p * Math.cos(f), d.y = p * Math.sin(f), l.push(d.x, d.y, d.z), c.push(0, 0, 1), g.x = (d.x / t + 1) / 2, g.y = (d.y / t + 1) / 2,
 h.push(g.x, g.y);
      }
      p += u;
    }
    for (let x = 0; x < i; x++) {
      let m = x * (n + 1);
      for (let f = 0; f < n; f++) {
        let _ = f + m, M = _, y = _ + n + 1, b = _ + n + 2, v = _ + 1;
        a.push(M, y, v), a.push(y, b, v);
      }
    }
    this.setIndex(a), this.setAttribute("position", new Ye(l, 3)), this.setAttribute("normal", new Ye(c, 3)), this.setAttribute("uv", new Ye(h,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s25(e.innerRadius, e.outerRadius, e.thetaSegments, e.phiSegments, e.thetaStart, e.thetaLength);
  }
};
var Ae = class s26 extends at {
  constructor(e = 1, t = 32, n = 16, i = 0, r = Math.PI * 2, o = 0, a = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: e, widthSegments: t, heightSegments: n, phiStart: i, phiLength: r, thetaStart: o,
 thetaLength: a }, t = Math.max(3, Math.floor(t)), n = Math.max(2, Math.floor(n));
    let l = Math.min(o + a, Math.PI), c = 0, h = [], p = new P(), u = new P(), d = [], g = [], x = [], m = [];
    for (let f = 0; f <= n; f++) {
      let _ = [], M = f / n, y = 0;
      f === 0 && o === 0 ? y = 0.5 / t : f === n && l === Math.PI && (y = -0.5 / t);
      for (let b = 0; b <= t; b++) {
        let v = b / t;
        p.x = -e * Math.cos(i + v * r) * Math.sin(o + M * a), p.y = e * Math.cos(o + M * a), p.z = e * Math.sin(i + v * r) * Math.sin(o + M * a),
 g.push(p.x, p.y, p.z), u.copy(p).normalize(), x.push(u.x, u.y, u.z), m.push(v + y, 1 - M), _.push(c++);
      }
      h.push(_);
    }
    for (let f = 0; f < n; f++) for (let _ = 0; _ < t; _++) {
      let M = h[f][_ + 1], y = h[f][_], b = h[f + 1][_], v = h[f + 1][_ + 1];
      (f !== 0 || o > 0) && d.push(M, y, v), (f !== n - 1 || l < Math.PI) && d.push(y, b, v);
    }
    this.setIndex(d), this.setAttribute("position", new Ye(g, 3)), this.setAttribute("normal", new Ye(x, 3)), this.setAttribute("uv", new Ye(m,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s26(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
  }
};
var yt = class s27 extends at {
  constructor(e = 1, t = 0.4, n = 12, i = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = { radius: e, tube: t, radialSegments: n, tubularSegments: i, arc: r }, n = Math.floor(n),
 i = Math.floor(i);
    let o = [], a = [], l = [], c = [], h = new P(), p = new P(), u = new P();
    for (let d = 0; d <= n; d++) for (let g = 0; g <= i; g++) {
      let x = g / i * r, m = d / n * Math.PI * 2;
      p.x = (e + t * Math.cos(m)) * Math.cos(x), p.y = (e + t * Math.cos(m)) * Math.sin(x), p.z = t * Math.sin(m), a.push(p.x, p.y, p.z), h.x = e * Math.cos(x),
 h.y = e * Math.sin(x), u.subVectors(p, h).normalize(), l.push(u.x, u.y, u.z), c.push(g / i), c.push(d / n);
    }
    for (let d = 1; d <= n; d++) for (let g = 1; g <= i; g++) {
      let x = (i + 1) * d + g - 1, m = (i + 1) * (d - 1) + g - 1, f = (i + 1) * (d - 1) + g, _ = (i + 1) * d + g;
      o.push(x, m, _), o.push(m, f, _);
    }
    this.setIndex(o), this.setAttribute("position", new Ye(a, 3)), this.setAttribute("normal", new Ye(l, 3)), this.setAttribute("uv", new Ye(c,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new s27(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc);
  }
};
var Lr = class extends Pt {
  constructor(e) {
    super(e), this.isRawShaderMaterial = true, this.type = "RawShaderMaterial";
  }
}, Ne = class extends An {
  constructor(e) {
    super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new ye(16777215),
 this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1,
 this.emissive = new ye(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null,
 this.normalMapType = wl, this.normalScale = new ee(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0,
 this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Rn(), this.envMapIntensity = 1,
 this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false,
 this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness,
 this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity,
 this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale,
 this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap,
 this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap,
 this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe,
 this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading,
 this.fog = e.fog, this;
  }
}, Je = class extends Ne {
  constructor(e) {
    super(), this.isMeshPhysicalMaterial = true, this.defines = { STANDARD: "", PHYSICAL: "" }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0,
 this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new ee(1,
 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", { get: function() {
      return Qe(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
    }, set: function(t) {
      this.ior = (1 + 0.4 * t) / (1 - 0.4 * t);
    } }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null,
 this.sheenColor = new ye(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null,
 this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new ye(1, 1, 1), this.specularIntensity = 1,
 this.specularIntensityMap = null, this.specularColor = new ye(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0,
 this._dispersion = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(e);
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(e) {
    this._anisotropy > 0 != e > 0 && this.version++, this._anisotropy = e;
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(e) {
    this._clearcoat > 0 != e > 0 && this.version++, this._clearcoat = e;
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(e) {
    this._iridescence > 0 != e > 0 && this.version++, this._iridescence = e;
  }
  get dispersion() {
    return this._dispersion;
  }
  set dispersion(e) {
    this._dispersion > 0 != e > 0 && this.version++, this._dispersion = e;
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(e) {
    this._sheen > 0 != e > 0 && this.version++, this._sheen = e;
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(e) {
    this._transmission > 0 != e > 0 && this.version++, this._transmission = e;
  }
  copy(e) {
    return super.copy(e), this.defines = { STANDARD: "", PHYSICAL: "" }, this.anisotropy = e.anisotropy, this.anisotropyRotation = e.anisotropyRotation,
 this.anisotropyMap = e.anisotropyMap, this.clearcoat = e.clearcoat, this.clearcoatMap = e.clearcoatMap, this.clearcoatRoughness = e.clearcoatRoughness,
 this.clearcoatRoughnessMap = e.clearcoatRoughnessMap, this.clearcoatNormalMap = e.clearcoatNormalMap, this.clearcoatNormalScale.copy(e.clearcoatNormalScale),
 this.dispersion = e.dispersion, this.ior = e.ior, this.iridescence = e.iridescence, this.iridescenceMap = e.iridescenceMap, this.iridescenceIOR = e.iridescenceIOR,
 this.iridescenceThicknessRange = [...e.iridescenceThicknessRange], this.iridescenceThicknessMap = e.iridescenceThicknessMap, this.sheen = e.sheen,
 this.sheenColor.copy(e.sheenColor), this.sheenColorMap = e.sheenColorMap, this.sheenRoughness = e.sheenRoughness, this.sheenRoughnessMap = e.sheenRoughnessMap,
 this.transmission = e.transmission, this.transmissionMap = e.transmissionMap, this.thickness = e.thickness, this.thicknessMap = e.thicknessMap,
 this.attenuationDistance = e.attenuationDistance, this.attenuationColor.copy(e.attenuationColor), this.specularIntensity = e.specularIntensity,
 this.specularIntensityMap = e.specularIntensityMap, this.specularColor.copy(e.specularColor), this.specularColorMap = e.specularColorMap, this;
  }
};
var Jo = class extends An {
  constructor(e) {
    super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = xu, this.map = null, this.alphaMap = null,
 this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap,
 this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth,
 this;
  }
}, Ko = class extends An {
  constructor(e) {
    super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null,
 this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale,
 this.displacementBias = e.displacementBias, this;
  }
};
function Co(s31, e) {
  return !s31 || s31.constructor === e ? s31 : typeof e.BYTES_PER_ELEMENT == "number" ? new e(s31) : Array.prototype.slice.call(s31);
}
function Gf(s31) {
  return ArrayBuffer.isView(s31) && !(s31 instanceof DataView);
}
var Ni = class {
  constructor(e, t, n, i) {
    this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = i !== void 0 ? i : new t.constructor(n), this.sampleValues = t, this.valueSize = n,
 this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(e) {
    let t = this.parameterPositions, n = this._cachedIndex, i = t[n], r = t[n - 1];
    n: {
      e: {
        let o;
        t: {
          i: if (!(e < i)) {
            for (let a = n + 2; ; ) {
              if (i === void 0) {
                if (e < r) break i;
                return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
              }
              if (n === a) break;
              if (r = i, i = t[++n], e < i) break e;
            }
            o = t.length;
            break t;
          }
          if (!(e >= r)) {
            let a = t[1];
            e < a && (n = 2, r = a);
            for (let l = n - 2; ; ) {
              if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
              if (n === l) break;
              if (i = r, r = t[--n - 1], e >= r) break e;
            }
            o = n, n = 0;
            break t;
          }
          break n;
        }
        for (; n < o; ) {
          let a = n + o >>> 1;
          e < t[a] ? o = a : n = a + 1;
        }
        if (i = t[n], r = t[n - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
        if (i === void 0) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
      }
      this._cachedIndex = n, this.intervalChanged_(n, r, i);
    }
    return this.interpolate_(n, r, e, i);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(e) {
    let t = this.resultBuffer, n = this.sampleValues, i = this.valueSize, r = e * i;
    for (let o = 0; o !== i; ++o) t[o] = n[r + o];
    return t;
  }
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {
  }
}, jo = class extends Ni {
  constructor(e, t, n, i) {
    super(e, t, n, i), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
 endingStart: Qc, endingEnd: Qc };
  }
  intervalChanged_(e, t, n) {
    let i = this.parameterPositions, r = e - 2, o = e + 1, a = i[r], l = i[o];
    if (a === void 0) switch (this.getSettings_().endingStart) {
      case el:
        r = e, a = 2 * t - n;
        break;
      case tl:
        r = i.length - 2, a = t + i[r] - i[r + 1];
        break;
      default:
        r = e, a = n;
    }
    if (l === void 0) switch (this.getSettings_().endingEnd) {
      case el:
        o = e, l = 2 * n - t;
        break;
      case tl:
        o = 1, l = n + i[1] - i[0];
        break;
      default:
        o = e - 1, l = t;
    }
    let c = (n - t) * 0.5, h = this.valueSize;
    this._weightPrev = c / (t - a), this._weightNext = c / (l - n), this._offsetPrev = r * h, this._offsetNext = o * h;
  }
  interpolate_(e, t, n, i) {
    let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = e * a, c = l - a, h = this._offsetPrev, p = this._offsetNext, u = this._weightPrev,
 d = this._weightNext, g = (n - t) / (i - t), x = g * g, m = x * g, f = -u * m + 2 * u * x - u * g, _ = (1 + u) * m + (-1.5 - 2 * u) * x + (-0.5 + u) * g + 1,
 M = (-1 - d) * m + (1.5 + d) * x + 0.5 * g, y = d * m - d * x;
    for (let b = 0; b !== a; ++b) r[b] = f * o[h + b] + _ * o[c + b] + M * o[l + b] + y * o[p + b];
    return r;
  }
}, Qo = class extends Ni {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
  interpolate_(e, t, n, i) {
    let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = e * a, c = l - a, h = (n - t) / (i - t), p = 1 - h;
    for (let u = 0; u !== a; ++u) r[u] = o[c + u] * p + o[l + u] * h;
    return r;
  }
}, ea = class extends Ni {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
  interpolate_(e) {
    return this.copySampleValue_(e - 1);
  }
}, ln = class {
  constructor(e, t, n, i) {
    if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (t === void 0 || t.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
    this.name = e, this.times = Co(t, this.TimeBufferType), this.values = Co(n, this.ValueBufferType), this.setInterpolation(i || this.DefaultInterpolation);
  }
  static toJSON(e) {
    let t = e.constructor, n;
    if (t.toJSON !== this.toJSON) n = t.toJSON(e);
    else {
      n = { name: e.name, times: Co(e.times, Array), values: Co(e.values, Array) };
      let i = e.getInterpolation();
      i !== e.DefaultInterpolation && (n.interpolation = i);
    }
    return n.type = e.ValueTypeName, n;
  }
  InterpolantFactoryMethodDiscrete(e) {
    return new ea(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodLinear(e) {
    return new Qo(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodSmooth(e) {
    return new jo(this.times, this.values, this.getValueSize(), e);
  }
  setInterpolation(e) {
    let t;
    switch (e) {
      case cr:
        t = this.InterpolantFactoryMethodDiscrete;
        break;
      case Uo:
        t = this.InterpolantFactoryMethodLinear;
        break;
      case Po:
        t = this.InterpolantFactoryMethodSmooth;
        break;
    }
    if (t === void 0) {
      let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0) if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
      else throw new Error(n);
      return console.warn("THREE.KeyframeTrack:", n), this;
    }
    return this.createInterpolant = t, this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return cr;
      case this.InterpolantFactoryMethodLinear:
        return Uo;
      case this.InterpolantFactoryMethodSmooth:
        return Po;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(e) {
    if (e !== 0) {
      let t = this.times;
      for (let n = 0, i = t.length; n !== i; ++n) t[n] += e;
    }
    return this;
  }
  scale(e) {
    if (e !== 1) {
      let t = this.times;
      for (let n = 0, i = t.length; n !== i; ++n) t[n] *= e;
    }
    return this;
  }
  trim(e, t) {
    let n = this.times, i = n.length, r = 0, o = i - 1;
    for (; r !== i && n[r] < e; ) ++r;
    for (; o !== -1 && n[o] > t; ) --o;
    if (++o, r !== 0 || o !== i) {
      r >= o && (o = Math.max(o, 1), r = o - 1);
      let a = this.getValueSize();
      this.times = n.slice(r, o), this.values = this.values.slice(r * a, o * a);
    }
    return this;
  }
  validate() {
    let e = true, t = this.getValueSize();
    t - Math.floor(t) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), e = false);
    let n = this.times, i = this.values, r = n.length;
    r === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), e = false);
    let o = null;
    for (let a = 0; a !== r; a++) {
      let l = n[a];
      if (typeof l == "number" && isNaN(l)) {
        console.error("THREE.KeyframeTrack: Time is not a valid number.", this, a, l), e = false;
        break;
      }
      if (o !== null && o > l) {
        console.error("THREE.KeyframeTrack: Out of order keys.", this, a, l, o), e = false;
        break;
      }
      o = l;
    }
    if (i !== void 0 && Gf(i)) for (let a = 0, l = i.length; a !== l; ++a) {
      let c = i[a];
      if (isNaN(c)) {
        console.error("THREE.KeyframeTrack: Value is not a valid number.", this, a, c), e = false;
        break;
      }
    }
    return e;
  }
  optimize() {
    let e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), i = this.getInterpolation() === Po, r = e.length - 1, o = 1;
    for (let a = 1; a < r; ++a) {
      let l = false, c = e[a], h = e[a + 1];
      if (c !== h && (a !== 1 || c !== e[0])) if (i) l = true;
      else {
        let p = a * n, u = p - n, d = p + n;
        for (let g = 0; g !== n; ++g) {
          let x = t[p + g];
          if (x !== t[u + g] || x !== t[d + g]) {
            l = true;
            break;
          }
        }
      }
      if (l) {
        if (a !== o) {
          e[o] = e[a];
          let p = a * n, u = o * n;
          for (let d = 0; d !== n; ++d) t[u + d] = t[p + d];
        }
        ++o;
      }
    }
    if (r > 0) {
      e[o] = e[r];
      for (let a = r * n, l = o * n, c = 0; c !== n; ++c) t[l + c] = t[a + c];
      ++o;
    }
    return o !== e.length ? (this.times = e.slice(0, o), this.values = t.slice(0, o * n)) : (this.times = e, this.values = t), this;
  }
  clone() {
    let e = this.times.slice(), t = this.values.slice(), n = this.constructor, i = new n(this.name, e, t);
    return i.createInterpolant = this.createInterpolant, i;
  }
};
ln.prototype.ValueTypeName = "";
ln.prototype.TimeBufferType = Float32Array;
ln.prototype.ValueBufferType = Float32Array;
ln.prototype.DefaultInterpolation = Uo;
var gi = class extends ln {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
gi.prototype.ValueTypeName = "bool";
gi.prototype.ValueBufferType = Array;
gi.prototype.DefaultInterpolation = cr;
gi.prototype.InterpolantFactoryMethodLinear = void 0;
gi.prototype.InterpolantFactoryMethodSmooth = void 0;
var ta = class extends ln {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
};
ta.prototype.ValueTypeName = "color";
var na = class extends ln {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
};
na.prototype.ValueTypeName = "number";
var ia = class extends Ni {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
  interpolate_(e, t, n, i) {
    let r = this.resultBuffer, o = this.sampleValues, a = this.valueSize, l = (n - t) / (i - t), c = e * a;
    for (let h = c + a; c !== h; c += 4) Qn.slerpFlat(r, 0, o, c - a, o, c, l);
    return r;
  }
}, Ur = class extends ln {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
  InterpolantFactoryMethodLinear(e) {
    return new ia(this.times, this.values, this.getValueSize(), e);
  }
};
Ur.prototype.ValueTypeName = "quaternion";
Ur.prototype.InterpolantFactoryMethodSmooth = void 0;
var xi = class extends ln {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
xi.prototype.ValueTypeName = "string";
xi.prototype.ValueBufferType = Array;
xi.prototype.DefaultInterpolation = cr;
xi.prototype.InterpolantFactoryMethodLinear = void 0;
xi.prototype.InterpolantFactoryMethodSmooth = void 0;
var sa = class extends ln {
  constructor(e, t, n, i) {
    super(e, t, n, i);
  }
};
sa.prototype.ValueTypeName = "vector";
var ra = class {
  constructor(e, t, n) {
    let i = this, r = false, o = 0, a = 0, l, c = [];
    this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this.abortController = new AbortController(), this.itemStart = function(h) {

      a++, r === false && i.onStart !== void 0 && i.onStart(h, o, a), r = true;
    }, this.itemEnd = function(h) {
      o++, i.onProgress !== void 0 && i.onProgress(h, o, a), o === a && (r = false, i.onLoad !== void 0 && i.onLoad());
    }, this.itemError = function(h) {
      i.onError !== void 0 && i.onError(h);
    }, this.resolveURL = function(h) {
      return l ? l(h) : h;
    }, this.setURLModifier = function(h) {
      return l = h, this;
    }, this.addHandler = function(h, p) {
      return c.push(h, p), this;
    }, this.removeHandler = function(h) {
      let p = c.indexOf(h);
      return p !== -1 && c.splice(p, 2), this;
    }, this.getHandler = function(h) {
      for (let p = 0, u = c.length; p < u; p += 2) {
        let d = c[p], g = c[p + 1];
        if (d.global && (d.lastIndex = 0), d.test(h)) return g;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this.abortController = new AbortController(), this;
    };
  }
}, Nu = new ra(), oa = class {
  constructor(e) {
    this.manager = e !== void 0 ? e : Nu, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "",
 this.requestHeader = {};
  }
  load() {
  }
  loadAsync(e, t) {
    let n = this;
    return new Promise(function(i, r) {
      n.load(e, i, t, r);
    });
  }
  parse() {
  }
  setCrossOrigin(e) {
    return this.crossOrigin = e, this;
  }
  setWithCredentials(e) {
    return this.withCredentials = e, this;
  }
  setPath(e) {
    return this.path = e, this;
  }
  setResourcePath(e) {
    return this.resourcePath = e, this;
  }
  setRequestHeader(e) {
    return this.requestHeader = e, this;
  }
  abort() {
    return this;
  }
};
oa.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var As = class extends It {
  constructor(e, t = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new ye(e), this.intensity = t;
  }
  dispose() {
  }
  copy(e, t) {
    return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, this.groundColor !== void 0 && (t.object.groundColor = this.groundColor.getHex()),
 this.distance !== void 0 && (t.object.distance = this.distance), this.angle !== void 0 && (t.object.angle = this.angle), this.decay !== void 0 && (t.object.decay = this.decay),
 this.penumbra !== void 0 && (t.object.penumbra = this.penumbra), this.shadow !== void 0 && (t.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (t.object.target = this.target.uuid),
 t;
  }
}, Nr = class extends As {
  constructor(e, t, n) {
    super(e, n), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(It.DEFAULT_UP), this.updateMatrix(), this.groundColor = new ye(t);
  }
  copy(e, t) {
    return super.copy(e, t), this.groundColor.copy(e.groundColor), this;
  }
}, Kc = new ut(), Vh = new P(), Wh = new P(), aa = class {
  constructor(e) {
    this.camera = e, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new ee(512,
 512), this.mapType = Dn, this.map = null, this.mapPass = null, this.matrix = new ut(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new Es(),
 this._frameExtents = new ee(1, 1), this._viewportCount = 1, this._viewports = [new mt(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e) {
    let t = this.camera, n = this.matrix;
    Vh.setFromMatrixPosition(e.matrixWorld), t.position.copy(Vh), Wh.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(Wh), t.updateMatrixWorld(),
 Kc.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Kc, t.coordinateSystem, t.reversedDepth),
 t.reversedDepth ? n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1) : n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0,
 0, 1), n.multiply(Kc);
  }
  getViewport(e) {
    return this._viewports[e];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(e) {
    return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.autoUpdate = e.autoUpdate,
 this.needsUpdate = e.needsUpdate, this.normalBias = e.normalBias, this.blurSamples = e.blurSamples, this.mapSize.copy(e.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    let e = {};
    return this.intensity !== 1 && (e.intensity = this.intensity), this.bias !== 0 && (e.bias = this.bias), this.normalBias !== 0 && (e.normalBias = this.normalBias),
 this.radius !== 1 && (e.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (e.mapSize = this.mapSize.toArray()), e.camera = this.camera.toJSON(false).object,
 delete e.camera.matrix, e;
  }
};
var Xh = new ut(), nr = new P(), jc = new P(), cl = class extends aa {
  constructor() {
    super(new zt(90, 1, 0.5, 500)), this.isPointLightShadow = true, this._frameExtents = new ee(4, 2), this._viewportCount = 6, this._viewports = [new mt(2,
 1, 1, 1), new mt(0, 1, 1, 1), new mt(3, 1, 1, 1), new mt(1, 1, 1, 1), new mt(3, 0, 1, 1), new mt(1, 0, 1, 1)], this._cubeDirections = [new P(1,
 0, 0), new P(-1, 0, 0), new P(0, 0, 1), new P(0, 0, -1), new P(0, 1, 0), new P(0, -1, 0)], this._cubeUps = [new P(0, 1, 0), new P(0, 1, 0),
 new P(0, 1, 0), new P(0, 1, 0), new P(0, 0, 1), new P(0, 0, -1)];
  }
  updateMatrices(e, t = 0) {
    let n = this.camera, i = this.matrix, r = e.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), nr.setFromMatrixPosition(e.matrixWorld), n.position.copy(nr), jc.copy(n.position),
 jc.add(this._cubeDirections[t]), n.up.copy(this._cubeUps[t]), n.lookAt(jc), n.updateMatrixWorld(), i.makeTranslation(-nr.x, -nr.y, -nr.z), Xh.multiplyMatrices(n.projectionMatrix,
 n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Xh, n.coordinateSystem, n.reversedDepth);
  }
}, Fr = class extends As {
  constructor(e, t, n = 0, i = 2) {
    super(e, t), this.isPointLight = true, this.type = "PointLight", this.distance = n, this.decay = i, this.shadow = new cl();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(e) {
    this.intensity = e / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e, t) {
    return super.copy(e, t), this.distance = e.distance, this.decay = e.decay, this.shadow = e.shadow.clone(), this;
  }
}, Fi = class extends mr {
  constructor(e = -1, t = 1, n = 1, i = -1, r = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t,
 this.top = n, this.bottom = i, this.near = r, this.far = o, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far,
 this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, n, i, r, o) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true,
 this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = i, this.view.width = r, this.view.height = o,
 this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, i = (this.top + this.bottom) / 2,
 r = n - e, o = n + e, a = i + t, l = i - t;
    if (this.view !== null && this.view.enabled) {
      let c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += c * this.view.offsetX, o = r + c * this.view.width, a -= h * this.view.offsetY, l = a - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, o, a, l, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom,
 t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}, ll = class extends aa {
  constructor() {
    super(new Fi(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
}, Cs = class extends As {
  constructor(e, t) {
    super(e, t), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(It.DEFAULT_UP), this.updateMatrix(), this.target = new It(),
 this.shadow = new ll();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e) {
    return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
  }
};
var ca = class extends zt {
  constructor(e = []) {
    super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = e;
  }
}, Hr = class {
  constructor(e = true) {
    this.autoStart = e, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = false;
  }
  start() {
    this.startTime = performance.now(), this.oldTime = this.startTime, this.elapsedTime = 0, this.running = true;
  }
  stop() {
    this.getElapsedTime(), this.running = false, this.autoStart = false;
  }
  getElapsedTime() {
    return this.getDelta(), this.elapsedTime;
  }
  getDelta() {
    let e = 0;
    if (this.autoStart && !this.running) return this.start(), 0;
    if (this.running) {
      let t = performance.now();
      e = (t - this.oldTime) / 1e3, this.oldTime = t, this.elapsedTime += e;
    }
    return e;
  }
};
var Ll = "\\[\\]\\.:\\/", kf = new RegExp("[" + Ll + "]", "g"), Ul = "[^" + Ll + "]", Vf = "[^" + Ll.replace("\\.", "") + "]", Wf = /((?:WC+[\/:])*)/.source.replace("WC",
 Ul), Xf = /(WCOD+)?/.source.replace("WCOD", Vf), Yf = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Ul), qf = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC",
 Ul), $f = new RegExp("^" + Wf + Xf + Yf + qf + "$"), Zf = ["material", "materials", "bones", "map"], hl = class {
  constructor(e, t, n) {
    let i = n || St.parseTrackName(t);
    this._targetGroup = e, this._bindings = e.subscribe_(t, i);
  }
  getValue(e, t) {
    this.bind();
    let n = this._targetGroup.nCachedObjects_, i = this._bindings[n];
    i !== void 0 && i.getValue(e, t);
  }
  setValue(e, t) {
    let n = this._bindings;
    for (let i = this._targetGroup.nCachedObjects_, r = n.length; i !== r; ++i) n[i].setValue(e, t);
  }
  bind() {
    let e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
  }
  unbind() {
    let e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
  }
}, St = class s28 {
  constructor(e, t, n) {
    this.path = t, this.parsedPath = n || s28.parseTrackName(t), this.node = s28.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound,
 this.setValue = this._setValue_unbound;
  }
  static create(e, t, n) {
    return e && e.isAnimationObjectGroup ? new s28.Composite(e, t, n) : new s28(e, t, n);
  }
  static sanitizeNodeName(e) {
    return e.replace(/\s/g, "_").replace(kf, "");
  }
  static parseTrackName(e) {
    let t = $f.exec(e);
    if (t === null) throw new Error("PropertyBinding: Cannot parse trackName: " + e);
    let n = { nodeName: t[2], objectName: t[3], objectIndex: t[4], propertyName: t[5], propertyIndex: t[6] }, i = n.nodeName && n.nodeName.lastIndexOf(".");
    if (i !== void 0 && i !== -1) {
      let r = n.nodeName.substring(i + 1);
      Zf.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, i), n.objectName = r);
    }
    if (n.propertyName === null || n.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + e);
    return n;
  }
  static findNode(e, t) {
    if (t === void 0 || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid) return e;
    if (e.skeleton) {
      let n = e.skeleton.getBoneByName(t);
      if (n !== void 0) return n;
    }
    if (e.children) {
      let n = function(r) {
        for (let o = 0; o < r.length; o++) {
          let a = r[o];
          if (a.name === t || a.uuid === t) return a;
          let l = n(a.children);
          if (l) return l;
        }
        return null;
      }, i = n(e.children);
      if (i) return i;
    }
    return null;
  }
  _getValue_unavailable() {
  }
  _setValue_unavailable() {
  }
  _getValue_direct(e, t) {
    e[t] = this.targetObject[this.propertyName];
  }
  _getValue_array(e, t) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) e[t++] = n[i];
  }
  _getValue_arrayElement(e, t) {
    e[t] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(e, t) {
    this.resolvedProperty.toArray(e, t);
  }
  _setValue_direct(e, t) {
    this.targetObject[this.propertyName] = e[t];
  }
  _setValue_direct_setNeedsUpdate(e, t) {
    this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = true;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
    this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_array(e, t) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) n[i] = e[t++];
  }
  _setValue_array_setNeedsUpdate(e, t) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) n[i] = e[t++];
    this.targetObject.needsUpdate = true;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
    let n = this.resolvedProperty;
    for (let i = 0, r = n.length; i !== r; ++i) n[i] = e[t++];
    this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_arrayElement(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t];
  }
  _setValue_arrayElement_setNeedsUpdate(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = true;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
    this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_fromArray(e, t) {
    this.resolvedProperty.fromArray(e, t);
  }
  _setValue_fromArray_setNeedsUpdate(e, t) {
    this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = true;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
    this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _getValue_unbound(e, t) {
    this.bind(), this.getValue(e, t);
  }
  _setValue_unbound(e, t) {
    this.bind(), this.setValue(e, t);
  }
  bind() {
    let e = this.node, t = this.parsedPath, n = t.objectName, i = t.propertyName, r = t.propertyIndex;
    if (e || (e = s28.findNode(this.rootNode, t.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable,
 !e) {
      console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
      return;
    }
    if (n) {
      let c = t.objectIndex;
      switch (n) {
        case "materials":
          if (!e.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!e.material.materials) {
            console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            return;
          }
          e = e.material.materials;
          break;
        case "bones":
          if (!e.skeleton) {
            console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            return;
          }
          e = e.skeleton.bones;
          for (let h = 0; h < e.length; h++) if (e[h].name === c) {
            c = h;
            break;
          }
          break;
        case "map":
          if ("map" in e) {
            e = e.map;
            break;
          }
          if (!e.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!e.material.map) {
            console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
            return;
          }
          e = e.material.map;
          break;
        default:
          if (e[n] === void 0) {
            console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
            return;
          }
          e = e[n];
      }
      if (c !== void 0) {
        if (e[c] === void 0) {
          console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
          return;
        }
        e = e[c];
      }
    }
    let o = e[i];
    if (o === void 0) {
      let c = t.nodeName;
      console.error("THREE.PropertyBinding: Trying to update property for track: " + c + "." + i + " but it wasn't found.", e);
      return;
    }
    let a = this.Versioning.None;
    this.targetObject = e, e.isMaterial === true ? a = this.Versioning.NeedsUpdate : e.isObject3D === true && (a = this.Versioning.MatrixWorldNeedsUpdate);
    let l = this.BindingType.Direct;
    if (r !== void 0) {
      if (i === "morphTargetInfluences") {
        if (!e.geometry) {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
          return;
        }
        if (!e.geometry.morphAttributes) {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
 this);
          return;
        }
        e.morphTargetDictionary[r] !== void 0 && (r = e.morphTargetDictionary[r]);
      }
      l = this.BindingType.ArrayElement, this.resolvedProperty = o, this.propertyIndex = r;
    } else o.fromArray !== void 0 && o.toArray !== void 0 ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = o) : Array.isArray(o) ? (l = this.BindingType.EntireArray,
 this.resolvedProperty = o) : this.propertyName = i;
    this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][a];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
};
St.Composite = hl;
St.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
St.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
St.prototype.GetterByBindingType = [St.prototype._getValue_direct, St.prototype._getValue_array, St.prototype._getValue_arrayElement, St.prototype._getValue_toArray];
St.prototype.SetterByBindingTypeAndVersioning = [[St.prototype._setValue_direct, St.prototype._setValue_direct_setNeedsUpdate, St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],
 [St.prototype._setValue_array, St.prototype._setValue_array_setNeedsUpdate, St.prototype._setValue_array_setMatrixWorldNeedsUpdate], [St.prototype._setValue_arrayElement,
 St.prototype._setValue_arrayElement_setNeedsUpdate, St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [St.prototype._setValue_fromArray,
 St.prototype._setValue_fromArray_setNeedsUpdate, St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
var c_ = new Float32Array(1);
var Yh = new ut(), Br = class {
  constructor(e, t, n = 0, i = 1 / 0) {
    this.ray = new Di(e, t), this.near = n, this.far = i, this.camera = null, this.layers = new _s(), this.params = { Mesh: {}, Line: { threshold: 1 },
 LOD: {}, Points: { threshold: 1 }, Sprite: {} };
  }
  set(e, t) {
    this.ray.set(e, t);
  }
  setFromCamera(e, t) {
    t.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(e.x, e.y, 0.5).unproject(t).sub(this.ray.origin).normalize(),
 this.camera = t) : t.isOrthographicCamera ? (this.ray.origin.set(e.x, e.y, (t.near + t.far) / (t.near - t.far)).unproject(t), this.ray.direction.set(0,
 0, -1).transformDirection(t.matrixWorld), this.camera = t) : console.error("THREE.Raycaster: Unsupported camera type: " + t.type);
  }
  setFromXRController(e) {
    return Yh.identity().extractRotation(e.matrixWorld), this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(Yh),
 this;
  }
  intersectObject(e, t = true, n = []) {
    return ul(e, this, n, t), n.sort(qh), n;
  }
  intersectObjects(e, t = true, n = []) {
    for (let i = 0, r = e.length; i < r; i++) ul(e[i], this, n, t);
    return n.sort(qh), n;
  }
};
function qh(s31, e) {
  return s31.distance - e.distance;
}
function ul(s31, e, t, n) {
  let i = true;
  if (s31.layers.test(e.layers) && s31.raycast(e, t) === false && (i = false), i === true && n === true) {
    let r = s31.children;
    for (let o = 0, a = r.length; o < a; o++) ul(r[o], e, t, true);
  }
}
function Nl(s31, e, t, n) {
  let i = Jf(n);
  switch (t) {
    case Sl:
      return s31 * e;
    case Ca:
      return s31 * e / i.components * i.byteLength;
    case Pa:
      return s31 * e / i.components * i.byteLength;
    case Tl:
      return s31 * e * 2 / i.components * i.byteLength;
    case Ia:
      return s31 * e * 2 / i.components * i.byteLength;
    case bl:
      return s31 * e * 3 / i.components * i.byteLength;
    case xn:
      return s31 * e * 4 / i.components * i.byteLength;
    case Da:
      return s31 * e * 4 / i.components * i.byteLength;
    case Gr:
    case kr:
      return Math.floor((s31 + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Vr:
    case Wr:
      return Math.floor((s31 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Ua:
    case Fa:
      return Math.max(s31, 16) * Math.max(e, 8) / 4;
    case La:
    case Na:
      return Math.max(s31, 8) * Math.max(e, 8) / 2;
    case Ha:
    case Ba:
      return Math.floor((s31 + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Oa:
      return Math.floor((s31 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case za:
      return Math.floor((s31 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Ga:
      return Math.floor((s31 + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case ka:
      return Math.floor((s31 + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Va:
      return Math.floor((s31 + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Wa:
      return Math.floor((s31 + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case Xa:
      return Math.floor((s31 + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Ya:
      return Math.floor((s31 + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case qa:
      return Math.floor((s31 + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case $a:
      return Math.floor((s31 + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case Za:
      return Math.floor((s31 + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case Ja:
      return Math.floor((s31 + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Ka:
      return Math.floor((s31 + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case ja:
      return Math.floor((s31 + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Qa:
      return Math.floor((s31 + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case ec:
    case tc:
    case nc:
      return Math.ceil(s31 / 4) * Math.ceil(e / 4) * 16;
    case ic:
    case sc:
      return Math.ceil(s31 / 4) * Math.ceil(e / 4) * 8;
    case rc:
    case oc:
      return Math.ceil(s31 / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function Jf(s31) {
  switch (s31) {
    case Dn:
    case yl:
      return { byteLength: 1, components: 1 };
    case Is:
    case Ml:
    case gn:
      return { byteLength: 2, components: 1 };
    case Ra:
    case Aa:
      return { byteLength: 2, components: 4 };
    case yi:
    case wa:
    case Ln:
      return { byteLength: 4, components: 1 };
    case vl:
    case El:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${s31}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "180" } }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "180");
function rd() {
  let s31 = null, e = false, t = null, n = null;
  function i(r, o) {
    t(r, o), n = s31.requestAnimationFrame(i);
  }
  return { start: function() {
    e !== true && t !== null && (n = s31.requestAnimationFrame(i), e = true);
  }, stop: function() {
    s31.cancelAnimationFrame(n), e = false;
  }, setAnimationLoop: function(r) {
    t = r;
  }, setContext: function(r) {
    s31 = r;
  } };
}
function jf(s31) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(a, l) {
    let c = a.array, h = a.usage, p = c.byteLength, u = s31.createBuffer();
    s31.bindBuffer(l, u), s31.bufferData(l, c, h), a.onUploadCallback();
    let d;
    if (c instanceof Float32Array) d = s31.FLOAT;
    else if (typeof Float16Array < "u" && c instanceof Float16Array) d = s31.HALF_FLOAT;
    else if (c instanceof Uint16Array) a.isFloat16BufferAttribute ? d = s31.HALF_FLOAT : d = s31.UNSIGNED_SHORT;
    else if (c instanceof Int16Array) d = s31.SHORT;
    else if (c instanceof Uint32Array) d = s31.UNSIGNED_INT;
    else if (c instanceof Int32Array) d = s31.INT;
    else if (c instanceof Int8Array) d = s31.BYTE;
    else if (c instanceof Uint8Array) d = s31.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) d = s31.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return { buffer: u, type: d, bytesPerElement: c.BYTES_PER_ELEMENT, version: a.version, size: p };
  }
  function n(a, l, c) {
    let h = l.array, p = l.updateRanges;
    if (s31.bindBuffer(c, a), p.length === 0) s31.bufferSubData(c, 0, h);
    else {
      p.sort((d, g) => d.start - g.start);
      let u = 0;
      for (let d = 1; d < p.length; d++) {
        let g = p[u], x = p[d];
        x.start <= g.start + g.count + 1 ? g.count = Math.max(g.count, x.start + x.count - g.start) : (++u, p[u] = x);
      }
      p.length = u + 1;
      for (let d = 0, g = p.length; d < g; d++) {
        let x = p[d];
        s31.bufferSubData(c, x.start * h.BYTES_PER_ELEMENT, h, x.start, x.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function i(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), e.get(a);
  }
  function r(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    let l = e.get(a);
    l && (s31.deleteBuffer(l.buffer), e.delete(a));
  }
  function o(a, l) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      let h = e.get(a);
      (!h || h.version < a.version) && e.set(a, { buffer: a.buffer, type: a.type, bytesPerElement: a.elementSize, version: a.version });
      return;
    }
    let c = e.get(a);
    if (c === void 0) e.set(a, t(a, l));
    else if (c.version < a.version) {
      if (c.size !== a.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, a, l), c.version = a.version;
    }
  }
  return { get: i, remove: r, update: o };
}
var Qf = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, ep = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, tp = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, np = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, ip = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, sp = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, rp = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, op = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, ap = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, cp = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, lp = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, hp = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, up = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, dp = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, fp = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, pp = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, mp = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, gp = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, xp = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, _p = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, yp = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Mp = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, vp = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, Ep = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, Sp = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, bp = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, Tp = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, wp = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Rp = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Ap = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Cp = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Pp = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Ip = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, Dp = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Lp = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, Up = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Np = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, Fp = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Hp = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Bp = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Op = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, zp = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, Gp = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, kp = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Vp = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Wp = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, Xp = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, Yp = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, qp = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, $p = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Zp = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Jp = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, Kp = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, jp = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, Qp = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, em = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, tm = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, nm = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, im = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, sm = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, rm = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, om = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, am = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, cm = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, lm = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, hm = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, um = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, dm = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, fm = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, pm = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, mm = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, gm = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, xm = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, _m = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, ym = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Mm = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, vm = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, Em = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Sm = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, bm = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Tm = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, wm = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Rm = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, Am = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Cm = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Pm = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Im = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Dm = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Lm = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Um = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, Nm = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, Fm = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, Hm = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, Bm = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Om = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, zm = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Gm = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, km = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Vm = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Wm = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Xm = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, Ym = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, qm = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, $m = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Zm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Jm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, Km = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, jm = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Qm = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, e0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, t0 = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, n0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, i0 = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, s0 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, r0 = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, o0 = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, a0 = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, c0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, l0 = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, h0 = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, u0 = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, d0 = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, f0 = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, p0 = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, m0 = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, g0 = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, x0 = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, _0 = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, y0 = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, M0 = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, v0 = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, E0 = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, S0 = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, b0 = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, T0 = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, w0 = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, R0 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, A0 = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, C0 = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, P0 = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, I0 = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, tt = { alphahash_fragment: Qf, alphahash_pars_fragment: ep, alphamap_fragment: tp, alphamap_pars_fragment: np, alphatest_fragment: ip, alphatest_pars_fragment: sp,
 aomap_fragment: rp, aomap_pars_fragment: op, batching_pars_vertex: ap, batching_vertex: cp, begin_vertex: lp, beginnormal_vertex: hp, bsdfs: up,
 iridescence_fragment: dp, bumpmap_pars_fragment: fp, clipping_planes_fragment: pp, clipping_planes_pars_fragment: mp, clipping_planes_pars_vertex: gp,
 clipping_planes_vertex: xp, color_fragment: _p, color_pars_fragment: yp, color_pars_vertex: Mp, color_vertex: vp, common: Ep, cube_uv_reflection_fragment: Sp,
 defaultnormal_vertex: bp, displacementmap_pars_vertex: Tp, displacementmap_vertex: wp, emissivemap_fragment: Rp, emissivemap_pars_fragment: Ap,
 colorspace_fragment: Cp, colorspace_pars_fragment: Pp, envmap_fragment: Ip, envmap_common_pars_fragment: Dp, envmap_pars_fragment: Lp, envmap_pars_vertex: Up,
 envmap_physical_pars_fragment: Xp, envmap_vertex: Np, fog_vertex: Fp, fog_pars_vertex: Hp, fog_fragment: Bp, fog_pars_fragment: Op, gradientmap_pars_fragment: zp,
 lightmap_pars_fragment: Gp, lights_lambert_fragment: kp, lights_lambert_pars_fragment: Vp, lights_pars_begin: Wp, lights_toon_fragment: Yp,
 lights_toon_pars_fragment: qp, lights_phong_fragment: $p, lights_phong_pars_fragment: Zp, lights_physical_fragment: Jp, lights_physical_pars_fragment: Kp,
 lights_fragment_begin: jp, lights_fragment_maps: Qp, lights_fragment_end: em, logdepthbuf_fragment: tm, logdepthbuf_pars_fragment: nm, logdepthbuf_pars_vertex: im,
 logdepthbuf_vertex: sm, map_fragment: rm, map_pars_fragment: om, map_particle_fragment: am, map_particle_pars_fragment: cm, metalnessmap_fragment: lm,
 metalnessmap_pars_fragment: hm, morphinstance_vertex: um, morphcolor_vertex: dm, morphnormal_vertex: fm, morphtarget_pars_vertex: pm, morphtarget_vertex: mm,
 normal_fragment_begin: gm, normal_fragment_maps: xm, normal_pars_fragment: _m, normal_pars_vertex: ym, normal_vertex: Mm, normalmap_pars_fragment: vm,
 clearcoat_normal_fragment_begin: Em, clearcoat_normal_fragment_maps: Sm, clearcoat_pars_fragment: bm, iridescence_pars_fragment: Tm, opaque_fragment: wm,
 packing: Rm, premultiplied_alpha_fragment: Am, project_vertex: Cm, dithering_fragment: Pm, dithering_pars_fragment: Im, roughnessmap_fragment: Dm,
 roughnessmap_pars_fragment: Lm, shadowmap_pars_fragment: Um, shadowmap_pars_vertex: Nm, shadowmap_vertex: Fm, shadowmask_pars_fragment: Hm,
 skinbase_vertex: Bm, skinning_pars_vertex: Om, skinning_vertex: zm, skinnormal_vertex: Gm, specularmap_fragment: km, specularmap_pars_fragment: Vm,
 tonemapping_fragment: Wm, tonemapping_pars_fragment: Xm, transmission_fragment: Ym, transmission_pars_fragment: qm, uv_pars_fragment: $m, uv_pars_vertex: Zm,
 uv_vertex: Jm, worldpos_vertex: Km, background_vert: jm, background_frag: Qm, backgroundCube_vert: e0, backgroundCube_frag: t0, cube_vert: n0,
 cube_frag: i0, depth_vert: s0, depth_frag: r0, distanceRGBA_vert: o0, distanceRGBA_frag: a0, equirect_vert: c0, equirect_frag: l0, linedashed_vert: h0,
 linedashed_frag: u0, meshbasic_vert: d0, meshbasic_frag: f0, meshlambert_vert: p0, meshlambert_frag: m0, meshmatcap_vert: g0, meshmatcap_frag: x0,
 meshnormal_vert: _0, meshnormal_frag: y0, meshphong_vert: M0, meshphong_frag: v0, meshphysical_vert: E0, meshphysical_frag: S0, meshtoon_vert: b0,
 meshtoon_frag: T0, points_vert: w0, points_frag: R0, shadow_vert: A0, shadow_frag: C0, sprite_vert: P0, sprite_frag: I0 }, Me = { common: {
 diffuse: { value: new ye(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Ke() }, alphaMap: { value: null },
 alphaMapTransform: { value: new Ke() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Ke() } },
 envmap: { envMap: { value: null }, envMapRotation: { value: new Ke() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 },
 refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Ke() } }, lightmap: {
 lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Ke() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: {
 value: new Ke() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Ke() }, normalScale: {
 value: new ee(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Ke() }, displacementScale: {
 value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Ke() } }, metalnessmap: {
 metalnessMap: { value: null }, metalnessMapTransform: { value: new Ke() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: {
 value: new Ke() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 },
 fogColor: { value: new ye(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [],
 properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {
}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [],
 properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [],
 properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] },
 spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {
} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {
}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [],
 properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {
}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new ye(16777215) }, opacity: { value: 1 }, size: {
 value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Ke() }, alphaTest: { value: 0 },
 uvTransform: { value: new Ke() } }, sprite: { diffuse: { value: new ye(16777215) }, opacity: { value: 1 }, center: { value: new ee(0.5, 0.5) },
 rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Ke() }, alphaMap: { value: null }, alphaMapTransform: { value: new Ke() },
 alphaTest: { value: 0 } } }, kn = { basic: { uniforms: $t([Me.common, Me.specularmap, Me.envmap, Me.aomap, Me.lightmap, Me.fog]), vertexShader: tt.meshbasic_vert,
 fragmentShader: tt.meshbasic_frag }, lambert: { uniforms: $t([Me.common, Me.specularmap, Me.envmap, Me.aomap, Me.lightmap, Me.emissivemap, Me.bumpmap,
 Me.normalmap, Me.displacementmap, Me.fog, Me.lights, { emissive: { value: new ye(0) } }]), vertexShader: tt.meshlambert_vert, fragmentShader: tt.meshlambert_frag },
 phong: { uniforms: $t([Me.common, Me.specularmap, Me.envmap, Me.aomap, Me.lightmap, Me.emissivemap, Me.bumpmap, Me.normalmap, Me.displacementmap,
 Me.fog, Me.lights, { emissive: { value: new ye(0) }, specular: { value: new ye(1118481) }, shininess: { value: 30 } }]), vertexShader: tt.meshphong_vert,
 fragmentShader: tt.meshphong_frag }, standard: { uniforms: $t([Me.common, Me.envmap, Me.aomap, Me.lightmap, Me.emissivemap, Me.bumpmap, Me.normalmap,
 Me.displacementmap, Me.roughnessmap, Me.metalnessmap, Me.fog, Me.lights, { emissive: { value: new ye(0) }, roughness: { value: 1 }, metalness: {
 value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: tt.meshphysical_vert, fragmentShader: tt.meshphysical_frag }, toon: { uniforms: $t([Me.common,
 Me.aomap, Me.lightmap, Me.emissivemap, Me.bumpmap, Me.normalmap, Me.displacementmap, Me.gradientmap, Me.fog, Me.lights, { emissive: { value: new ye(0) } }]),
 vertexShader: tt.meshtoon_vert, fragmentShader: tt.meshtoon_frag }, matcap: { uniforms: $t([Me.common, Me.bumpmap, Me.normalmap, Me.displacementmap,
 Me.fog, { matcap: { value: null } }]), vertexShader: tt.meshmatcap_vert, fragmentShader: tt.meshmatcap_frag }, points: { uniforms: $t([Me.points,
 Me.fog]), vertexShader: tt.points_vert, fragmentShader: tt.points_frag }, dashed: { uniforms: $t([Me.common, Me.fog, { scale: { value: 1 },
 dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: tt.linedashed_vert, fragmentShader: tt.linedashed_frag }, depth: { uniforms: $t([Me.common,
 Me.displacementmap]), vertexShader: tt.depth_vert, fragmentShader: tt.depth_frag }, normal: { uniforms: $t([Me.common, Me.bumpmap, Me.normalmap,
 Me.displacementmap, { opacity: { value: 1 } }]), vertexShader: tt.meshnormal_vert, fragmentShader: tt.meshnormal_frag }, sprite: { uniforms: $t([Me.sprite,
 Me.fog]), vertexShader: tt.sprite_vert, fragmentShader: tt.sprite_frag }, background: { uniforms: { uvTransform: { value: new Ke() }, t2D: {
 value: null }, backgroundIntensity: { value: 1 } }, vertexShader: tt.background_vert, fragmentShader: tt.background_frag }, backgroundCube: {
 uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: {
 value: new Ke() } }, vertexShader: tt.backgroundCube_vert, fragmentShader: tt.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null },
 tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: tt.cube_vert, fragmentShader: tt.cube_frag }, equirect: { uniforms: { tEquirect: {
 value: null } }, vertexShader: tt.equirect_vert, fragmentShader: tt.equirect_frag }, distanceRGBA: { uniforms: $t([Me.common, Me.displacementmap,
 { referencePosition: { value: new P() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: tt.distanceRGBA_vert, fragmentShader: tt.distanceRGBA_frag },
 shadow: { uniforms: $t([Me.lights, Me.fog, { color: { value: new ye(0) }, opacity: { value: 1 } }]), vertexShader: tt.shadow_vert, fragmentShader: tt.shadow_frag } };
kn.physical = { uniforms: $t([kn.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Ke() },
 clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Ke() }, clearcoatNormalScale: { value: new ee(1, 1) }, clearcoatRoughness: {
 value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Ke() }, dispersion: { value: 0 }, iridescence: {
 value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Ke() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: {
 value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Ke() },
 sheen: { value: 0 }, sheenColor: { value: new ye(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Ke() }, sheenRoughness: {
 value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Ke() }, transmission: { value: 0 }, transmissionMap: {
 value: null }, transmissionMapTransform: { value: new Ke() }, transmissionSamplerSize: { value: new ee() }, transmissionSamplerMap: { value: null },
 thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Ke() }, attenuationDistance: { value: 0 }, attenuationColor: {
 value: new ye(0) }, specularColor: { value: new ye(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Ke() },
 specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Ke() }, anisotropyVector: {
 value: new ee() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Ke() } }]), vertexShader: tt.meshphysical_vert, fragmentShader: tt.meshphysical_frag };
var ac = { r: 0, b: 0, g: 0 }, zi = new Rn(), D0 = new ut();
function L0(s31, e, t, n, i, r, o) {
  let a = new ye(0), l = r === true ? 0 : 1, c, h, p = null, u = 0, d = null;
  function g(M) {
    let y = M.isScene === true ? M.background : null;
    return y && y.isTexture && (y = (M.backgroundBlurriness > 0 ? t : e).get(y)), y;
  }
  function x(M) {
    let y = false, b = g(M);
    b === null ? f(a, l) : b && b.isColor && (f(b, 1), y = true);
    let v = s31.xr.getEnvironmentBlendMode();
    v === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : v === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (s31.autoClear || y) && (n.buffers.depth.setTest(true),
 n.buffers.depth.setMask(true), n.buffers.color.setMask(true), s31.clear(s31.autoClearColor, s31.autoClearDepth, s31.autoClearStencil));
  }
  function m(M, y) {
    let b = g(y);
    b && (b.isCubeTexture || b.mapping === Or) ? (h === void 0 && (h = new N(new Cn(1, 1, 1), new Pt({ name: "BackgroundCubeMaterial", uniforms: Oi(kn.backgroundCube.uniforms),
 vertexShader: kn.backgroundCube.vertexShader, fragmentShader: kn.backgroundCube.fragmentShader, side: Dt, depthTest: false, depthWrite: false,
 fog: false, allowOverride: false })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(v,
 w, A) {
      this.matrixWorld.copyPosition(A.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), i.update(h)), zi.copy(y.backgroundRotation), zi.x *= -1, zi.y *= -1, zi.z *= -1, b.isCubeTexture && b.isRenderTargetTexture === false && (zi.y *= -1,
 zi.z *= -1), h.material.uniforms.envMap.value = b, h.material.uniforms.flipEnvMap.value = b.isCubeTexture && b.isRenderTargetTexture === false ? -1 : 1,
 h.material.uniforms.backgroundBlurriness.value = y.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = y.backgroundIntensity,
 h.material.uniforms.backgroundRotation.value.setFromMatrix4(D0.makeRotationFromEuler(zi)), h.material.toneMapped = rt.getTransfer(b.colorSpace) !== dt,
 (p !== b || u !== b.version || d !== s31.toneMapping) && (h.material.needsUpdate = true, p = b, u = b.version, d = s31.toneMapping), h.layers.enableAll(),
 M.unshift(h, h.geometry, h.material, 0, 0, null)) : b && b.isTexture && (c === void 0 && (c = new N(new zn(2, 2), new Pt({ name: "BackgroundMaterial",
 uniforms: Oi(kn.background.uniforms), vertexShader: kn.background.vertexShader, fragmentShader: kn.background.fragmentShader, side: Tn, depthTest: false,
 depthWrite: false, fog: false, allowOverride: false })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {

      return this.uniforms.t2D.value;
    } }), i.update(c)), c.material.uniforms.t2D.value = b, c.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, c.material.toneMapped = rt.getTransfer(b.colorSpace) !== dt,
 b.matrixAutoUpdate === true && b.updateMatrix(), c.material.uniforms.uvTransform.value.copy(b.matrix), (p !== b || u !== b.version || d !== s31.toneMapping) && (c.material.needsUpdate = true,
 p = b, u = b.version, d = s31.toneMapping), c.layers.enableAll(), M.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function f(M, y) {
    M.getRGB(ac, Il(s31)), n.buffers.color.setClear(ac.r, ac.g, ac.b, y, o);
  }
  function _() {
    h !== void 0 && (h.geometry.dispose(), h.material.dispose(), h = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
  }
  return { getClearColor: function() {
    return a;
  }, setClearColor: function(M, y = 1) {
    a.set(M), l = y, f(a, l);
  }, getClearAlpha: function() {
    return l;
  }, setClearAlpha: function(M) {
    l = M, f(a, l);
  }, render: x, addToRenderList: m, dispose: _ };
}
function U0(s31, e) {
  let t = s31.getParameter(s31.MAX_VERTEX_ATTRIBS), n = {}, i = u(null), r = i, o = false;
  function a(S, I, L, U, F) {
    let B = false, k = p(U, L, I);
    r !== k && (r = k, c(r.object)), B = d(S, U, L, F), B && g(S, U, L, F), F !== null && e.update(F, s31.ELEMENT_ARRAY_BUFFER), (B || o) && (o = false,
 y(S, I, L, U), F !== null && s31.bindBuffer(s31.ELEMENT_ARRAY_BUFFER, e.get(F).buffer));
  }
  function l() {
    return s31.createVertexArray();
  }
  function c(S) {
    return s31.bindVertexArray(S);
  }
  function h(S) {
    return s31.deleteVertexArray(S);
  }
  function p(S, I, L) {
    let U = L.wireframe === true, F = n[S.id];
    F === void 0 && (F = {}, n[S.id] = F);
    let B = F[I.id];
    B === void 0 && (B = {}, F[I.id] = B);
    let k = B[U];
    return k === void 0 && (k = u(l()), B[U] = k), k;
  }
  function u(S) {
    let I = [], L = [], U = [];
    for (let F = 0; F < t; F++) I[F] = 0, L[F] = 0, U[F] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: I, enabledAttributes: L, attributeDivisors: U, object: S, attributes: {
}, index: null };
  }
  function d(S, I, L, U) {
    let F = r.attributes, B = I.attributes, k = 0, q = L.getAttributes();
    for (let G in q) if (q[G].location >= 0) {
      let W = F[G], oe = B[G];
      if (oe === void 0 && (G === "instanceMatrix" && S.instanceMatrix && (oe = S.instanceMatrix), G === "instanceColor" && S.instanceColor && (oe = S.instanceColor)),
 W === void 0 || W.attribute !== oe || oe && W.data !== oe.data) return true;
      k++;
    }
    return r.attributesNum !== k || r.index !== U;
  }
  function g(S, I, L, U) {
    let F = {}, B = I.attributes, k = 0, q = L.getAttributes();
    for (let G in q) if (q[G].location >= 0) {
      let W = B[G];
      W === void 0 && (G === "instanceMatrix" && S.instanceMatrix && (W = S.instanceMatrix), G === "instanceColor" && S.instanceColor && (W = S.instanceColor));
      let oe = {};
      oe.attribute = W, W && W.data && (oe.data = W.data), F[G] = oe, k++;
    }
    r.attributes = F, r.attributesNum = k, r.index = U;
  }
  function x() {
    let S = r.newAttributes;
    for (let I = 0, L = S.length; I < L; I++) S[I] = 0;
  }
  function m(S) {
    f(S, 0);
  }
  function f(S, I) {
    let L = r.newAttributes, U = r.enabledAttributes, F = r.attributeDivisors;
    L[S] = 1, U[S] === 0 && (s31.enableVertexAttribArray(S), U[S] = 1), F[S] !== I && (s31.vertexAttribDivisor(S, I), F[S] = I);
  }
  function _() {
    let S = r.newAttributes, I = r.enabledAttributes;
    for (let L = 0, U = I.length; L < U; L++) I[L] !== S[L] && (s31.disableVertexAttribArray(L), I[L] = 0);
  }
  function M(S, I, L, U, F, B, k) {
    k === true ? s31.vertexAttribIPointer(S, I, L, F, B) : s31.vertexAttribPointer(S, I, L, U, F, B);
  }
  function y(S, I, L, U) {
    x();
    let F = U.attributes, B = L.getAttributes(), k = I.defaultAttributeValues;
    for (let q in B) {
      let G = B[q];
      if (G.location >= 0) {
        let ie = F[q];
        if (ie === void 0 && (q === "instanceMatrix" && S.instanceMatrix && (ie = S.instanceMatrix), q === "instanceColor" && S.instanceColor && (ie = S.instanceColor)),
 ie !== void 0) {
          let W = ie.normalized, oe = ie.itemSize, pe = e.get(ie);
          if (pe === void 0) continue;
          let Fe = pe.buffer, Be = pe.type, Ge = pe.bytesPerElement, Z = Be === s31.INT || Be === s31.UNSIGNED_INT || ie.gpuType === wa;
          if (ie.isInterleavedBufferAttribute) {
            let se = ie.data, ge = se.stride, Le = ie.offset;
            if (se.isInstancedInterleavedBuffer) {
              for (let we = 0; we < G.locationSize; we++) f(G.location + we, se.meshPerAttribute);
              S.isInstancedMesh !== true && U._maxInstanceCount === void 0 && (U._maxInstanceCount = se.meshPerAttribute * se.count);
            } else for (let we = 0; we < G.locationSize; we++) m(G.location + we);
            s31.bindBuffer(s31.ARRAY_BUFFER, Fe);
            for (let we = 0; we < G.locationSize; we++) M(G.location + we, oe / G.locationSize, Be, W, ge * Ge, (Le + oe / G.locationSize * we) * Ge,
 Z);
          } else {
            if (ie.isInstancedBufferAttribute) {
              for (let se = 0; se < G.locationSize; se++) f(G.location + se, ie.meshPerAttribute);
              S.isInstancedMesh !== true && U._maxInstanceCount === void 0 && (U._maxInstanceCount = ie.meshPerAttribute * ie.count);
            } else for (let se = 0; se < G.locationSize; se++) m(G.location + se);
            s31.bindBuffer(s31.ARRAY_BUFFER, Fe);
            for (let se = 0; se < G.locationSize; se++) M(G.location + se, oe / G.locationSize, Be, W, oe * Ge, oe / G.locationSize * se * Ge,
 Z);
          }
        } else if (k !== void 0) {
          let W = k[q];
          if (W !== void 0) switch (W.length) {
            case 2:
              s31.vertexAttrib2fv(G.location, W);
              break;
            case 3:
              s31.vertexAttrib3fv(G.location, W);
              break;
            case 4:
              s31.vertexAttrib4fv(G.location, W);
              break;
            default:
              s31.vertexAttrib1fv(G.location, W);
          }
        }
      }
    }
    _();
  }
  function b() {
    A();
    for (let S in n) {
      let I = n[S];
      for (let L in I) {
        let U = I[L];
        for (let F in U) h(U[F].object), delete U[F];
        delete I[L];
      }
      delete n[S];
    }
  }
  function v(S) {
    if (n[S.id] === void 0) return;
    let I = n[S.id];
    for (let L in I) {
      let U = I[L];
      for (let F in U) h(U[F].object), delete U[F];
      delete I[L];
    }
    delete n[S.id];
  }
  function w(S) {
    for (let I in n) {
      let L = n[I];
      if (L[S.id] === void 0) continue;
      let U = L[S.id];
      for (let F in U) h(U[F].object), delete U[F];
      delete L[S.id];
    }
  }
  function A() {
    E(), o = true, r !== i && (r = i, c(r.object));
  }
  function E() {
    i.geometry = null, i.program = null, i.wireframe = false;
  }
  return { setup: a, reset: A, resetDefaultState: E, dispose: b, releaseStatesOfGeometry: v, releaseStatesOfProgram: w, initAttributes: x, enableAttribute: m,
 disableUnusedAttributes: _ };
}
function N0(s31, e, t) {
  let n;
  function i(c) {
    n = c;
  }
  function r(c, h) {
    s31.drawArrays(n, c, h), t.update(h, n, 1);
  }
  function o(c, h, p) {
    p !== 0 && (s31.drawArraysInstanced(n, c, h, p), t.update(h, n, p));
  }
  function a(c, h, p) {
    if (p === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, p);
    let d = 0;
    for (let g = 0; g < p; g++) d += h[g];
    t.update(d, n, 1);
  }
  function l(c, h, p, u) {
    if (p === 0) return;
    let d = e.get("WEBGL_multi_draw");
    if (d === null) for (let g = 0; g < c.length; g++) o(c[g], h[g], u[g]);
    else {
      d.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, u, 0, p);
      let g = 0;
      for (let x = 0; x < p; x++) g += h[x] * u[x];
      t.update(g, n, 1);
    }
  }
  this.setMode = i, this.render = r, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = l;
}
function F0(s31, e, t, n) {
  let i;
  function r() {
    if (i !== void 0) return i;
    if (e.has("EXT_texture_filter_anisotropic") === true) {
      let w = e.get("EXT_texture_filter_anisotropic");
      i = s31.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else i = 0;
    return i;
  }
  function o(w) {
    return !(w !== xn && n.convert(w) !== s31.getParameter(s31.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(w) {
    let A = w === gn && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(w !== Dn && n.convert(w) !== s31.getParameter(s31.IMPLEMENTATION_COLOR_READ_TYPE) && w !== Ln && !A);
  }
  function l(w) {
    if (w === "highp") {
      if (s31.getShaderPrecisionFormat(s31.VERTEX_SHADER, s31.HIGH_FLOAT).precision > 0 && s31.getShaderPrecisionFormat(s31.FRAGMENT_SHADER,
 s31.HIGH_FLOAT).precision > 0) return "highp";
      w = "mediump";
    }
    return w === "mediump" && s31.getShaderPrecisionFormat(s31.VERTEX_SHADER, s31.MEDIUM_FLOAT).precision > 0 && s31.getShaderPrecisionFormat(s31.FRAGMENT_SHADER,
 s31.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp", h = l(c);
  h !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
  let p = t.logarithmicDepthBuffer === true, u = t.reversedDepthBuffer === true && e.has("EXT_clip_control"), d = s31.getParameter(s31.MAX_TEXTURE_IMAGE_UNITS),
 g = s31.getParameter(s31.MAX_VERTEX_TEXTURE_IMAGE_UNITS), x = s31.getParameter(s31.MAX_TEXTURE_SIZE), m = s31.getParameter(s31.MAX_CUBE_MAP_TEXTURE_SIZE),
 f = s31.getParameter(s31.MAX_VERTEX_ATTRIBS), _ = s31.getParameter(s31.MAX_VERTEX_UNIFORM_VECTORS), M = s31.getParameter(s31.MAX_VARYING_VECTORS),
 y = s31.getParameter(s31.MAX_FRAGMENT_UNIFORM_VECTORS), b = g > 0, v = s31.getParameter(s31.MAX_SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: l, textureFormatReadable: o, textureTypeReadable: a, precision: c, logarithmicDepthBuffer: p,
 reversedDepthBuffer: u, maxTextures: d, maxVertexTextures: g, maxTextureSize: x, maxCubemapSize: m, maxAttributes: f, maxVertexUniforms: _,
 maxVaryings: M, maxFragmentUniforms: y, vertexTextures: b, maxSamples: v };
}
function H0(s31) {
  let e = this, t = null, n = 0, i = false, r = false, o = new mn(), a = new Ke(), l = { value: null, needsUpdate: false };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(p, u) {
    let d = p.length !== 0 || u || n !== 0 || i;
    return i = u, n = p.length, d;
  }, this.beginShadows = function() {
    r = true, h(null);
  }, this.endShadows = function() {
    r = false;
  }, this.setGlobalState = function(p, u) {
    t = h(p, u, 0);
  }, this.setState = function(p, u, d) {
    let g = p.clippingPlanes, x = p.clipIntersection, m = p.clipShadows, f = s31.get(p);
    if (!i || g === null || g.length === 0 || r && !m) r ? h(null) : c();
    else {
      let _ = r ? 0 : n, M = _ * 4, y = f.clippingState || null;
      l.value = y, y = h(g, u, M, d);
      for (let b = 0; b !== M; ++b) y[b] = t[b];
      f.clippingState = y, this.numIntersection = x ? this.numPlanes : 0, this.numPlanes += _;
    }
  };
  function c() {
    l.value !== t && (l.value = t, l.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
  }
  function h(p, u, d, g) {
    let x = p !== null ? p.length : 0, m = null;
    if (x !== 0) {
      if (m = l.value, g !== true || m === null) {
        let f = d + x * 4, _ = u.matrixWorldInverse;
        a.getNormalMatrix(_), (m === null || m.length < f) && (m = new Float32Array(f));
        for (let M = 0, y = d; M !== x; ++M, y += 4) o.copy(p[M]).applyMatrix4(_, a), o.normal.toArray(m, y), m[y + 3] = o.constant;
      }
      l.value = m, l.needsUpdate = true;
    }
    return e.numPlanes = x, e.numIntersection = 0, m;
  }
}
function B0(s31) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(o, a) {
    return a === Sa ? o.mapping = Hi : a === ba && (o.mapping = Bi), o;
  }
  function n(o) {
    if (o && o.isTexture) {
      let a = o.mapping;
      if (a === Sa || a === ba) if (e.has(o)) {
        let l = e.get(o).texture;
        return t(l, o.mapping);
      } else {
        let l = o.image;
        if (l && l.height > 0) {
          let c = new zo(l.height);
          return c.fromEquirectangularTexture(s31, o), e.set(o, c), o.addEventListener("dispose", i), t(c.texture, o.mapping);
        } else return null;
      }
    }
    return o;
  }
  function i(o) {
    let a = o.target;
    a.removeEventListener("dispose", i);
    let l = e.get(a);
    l !== void 0 && (e.delete(a), l.dispose());
  }
  function r() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: n, dispose: r };
}
var Ns = 4, Fu = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Vi = 20, Fl = new Fi(), Hu = new ye(), Hl = null, Bl = 0, Ol = 0, zl = false, ki = (1 + Math.sqrt(5)) / 2,
 Us = 1 / ki, Bu = [new P(-ki, Us, 0), new P(ki, Us, 0), new P(-Us, 0, ki), new P(Us, 0, ki), new P(0, ki, -Us), new P(0, ki, Us), new P(-1,
 1, -1), new P(1, 1, -1), new P(-1, 1, 1), new P(1, 1, 1)], O0 = new P(), Hs = class {
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [],
 this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  fromScene(e, t = 0, n = 0.1, i = 100, r = {}) {
    let { size: o = 256, position: a = O0 } = r;
    Hl = this._renderer.getRenderTarget(), Bl = this._renderer.getActiveCubeFace(), Ol = this._renderer.getActiveMipmapLevel(), zl = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false, this._setSize(o);
    let l = this._allocateTargets();
    return l.depthBuffer = true, this._sceneToCubeUV(e, n, i, l, a), t > 0 && this._blur(l, 0, 0, t), this._applyPMREM(l), this._cleanup(l),
 l;
  }
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Gu(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = zu(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  _setSize(e) {
    this._lodMax = Math.floor(Math.log2(e)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let e = 0; e < this._lodPlanes.length; e++) this._lodPlanes[e].dispose();
  }
  _cleanup(e) {
    this._renderer.setRenderTarget(Hl, Bl, Ol), this._renderer.xr.enabled = zl, e.scissorTest = false, cc(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    e.mapping === Hi || e.mapping === Bi ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4),
 Hl = this._renderer.getRenderTarget(), Bl = this._renderer.getActiveCubeFace(), Ol = this._renderer.getActiveMipmapLevel(), zl = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false;
    let n = t || this._allocateTargets();
    return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    let e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = { magFilter: wn, minFilter: wn, generateMipmaps: false, type: gn,
 format: xn, colorSpace: Ii, depthBuffer: false }, i = Ou(e, t, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Ou(e, t, n);
      let { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = z0(r)), this._blurMaterial = G0(r, e, t);
    }
    return i;
  }
  _compileMaterial(e) {
    let t = new N(this._lodPlanes[0], e);
    this._renderer.compile(t, Fl);
  }
  _sceneToCubeUV(e, t, n, i, r) {
    let l = new zt(90, 1, t, n), c = [1, -1, 1, 1, 1, 1], h = [1, 1, 1, -1, -1, -1], p = this._renderer, u = p.autoClear, d = p.toneMapping;
    p.getClearColor(Hu), p.toneMapping = ii, p.autoClear = false, p.state.buffers.depth.getReversed() && (p.setRenderTarget(i), p.clearDepth(),
 p.setRenderTarget(null));
    let x = new nt({ name: "PMREM.Background", side: Dt, depthWrite: false, depthTest: false }), m = new N(new Cn(), x), f = false, _ = e.background;
    _ ? _.isColor && (x.color.copy(_), e.background = null, f = true) : (x.color.copy(Hu), f = true);
    for (let M = 0; M < 6; M++) {
      let y = M % 3;
      y === 0 ? (l.up.set(0, c[M], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x + h[M], r.y, r.z)) : y === 1 ? (l.up.set(0, 0, c[M]), l.position.set(r.x,
 r.y, r.z), l.lookAt(r.x, r.y + h[M], r.z)) : (l.up.set(0, c[M], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x, r.y, r.z + h[M]));
      let b = this._cubeSize;
      cc(i, y * b, M > 2 ? b : 0, b, b), p.setRenderTarget(i), f && p.render(m, l), p.render(e, l);
    }
    m.geometry.dispose(), m.material.dispose(), p.toneMapping = d, p.autoClear = u, e.background = _;
  }
  _textureToCubeUV(e, t) {
    let n = this._renderer, i = e.mapping === Hi || e.mapping === Bi;
    i ? (this._cubemapMaterial === null && (this._cubemapMaterial = Gu()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === false ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = zu());
    let r = i ? this._cubemapMaterial : this._equirectMaterial, o = new N(this._lodPlanes[0], r), a = r.uniforms;
    a.envMap.value = e;
    let l = this._cubeSize;
    cc(t, 0, 0, 3 * l, 2 * l), n.setRenderTarget(t), n.render(o, Fl);
  }
  _applyPMREM(e) {
    let t = this._renderer, n = t.autoClear;
    t.autoClear = false;
    let i = this._lodPlanes.length;
    for (let r = 1; r < i; r++) {
      let o = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), a = Bu[(i - r - 1) % Bu.length];
      this._blur(e, r - 1, r, o, a);
    }
    t.autoClear = n;
  }
  _blur(e, t, n, i, r) {
    let o = this._pingPongRenderTarget;
    this._halfBlur(e, o, t, n, i, "latitudinal", r), this._halfBlur(o, e, n, n, i, "longitudinal", r);
  }
  _halfBlur(e, t, n, i, r, o, a) {
    let l = this._renderer, c = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
    let h = 3, p = new N(this._lodPlanes[i], c), u = c.uniforms, d = this._sizeLods[n] - 1, g = isFinite(r) ? Math.PI / (2 * d) : 2 * Math.PI / (2 * Vi - 1),
 x = r / g, m = isFinite(r) ? 1 + Math.floor(h * x) : Vi;
    m > Vi && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Vi}`);
    let f = [], _ = 0;
    for (let w = 0; w < Vi; ++w) {
      let A = w / x, E = Math.exp(-A * A / 2);
      f.push(E), w === 0 ? _ += E : w < m && (_ += 2 * E);
    }
    for (let w = 0; w < f.length; w++) f[w] = f[w] / _;
    u.envMap.value = e.texture, u.samples.value = m, u.weights.value = f, u.latitudinal.value = o === "latitudinal", a && (u.poleAxis.value = a);
    let { _lodMax: M } = this;
    u.dTheta.value = g, u.mipInt.value = M - n;
    let y = this._sizeLods[i], b = 3 * y * (i > M - Ns ? i - M + Ns : 0), v = 4 * (this._cubeSize - y);
    cc(t, b, v, 3 * y, 2 * y), l.setRenderTarget(t), l.render(p, Fl);
  }
};
function z0(s31) {
  let e = [], t = [], n = [], i = s31, r = s31 - Ns + 1 + Fu.length;
  for (let o = 0; o < r; o++) {
    let a = Math.pow(2, i);
    t.push(a);
    let l = 1 / a;
    o > s31 - Ns ? l = Fu[o - s31 + Ns - 1] : o === 0 && (l = 0), n.push(l);
    let c = 1 / (a - 2), h = -c, p = 1 + c, u = [h, h, p, h, p, p, h, h, p, p, h, p], d = 6, g = 6, x = 3, m = 2, f = 1, _ = new Float32Array(x * g * d),
 M = new Float32Array(m * g * d), y = new Float32Array(f * g * d);
    for (let v = 0; v < d; v++) {
      let w = v % 3 * 2 / 3 - 1, A = v > 2 ? 0 : -1, E = [w, A, 0, w + 2 / 3, A, 0, w + 2 / 3, A + 1, 0, w, A, 0, w + 2 / 3, A + 1, 0, w, A + 1,
 0];
      _.set(E, x * g * v), M.set(u, m * g * v);
      let S = [v, v, v, v, v, v];
      y.set(S, f * g * v);
    }
    let b = new at();
    b.setAttribute("position", new xt(_, x)), b.setAttribute("uv", new xt(M, m)), b.setAttribute("faceIndex", new xt(y, f)), e.push(b), i > Ns && i--;
  }
  return { lodPlanes: e, sizeLods: t, sigmas: n };
}
function Ou(s31, e, t) {
  let n = new qt(s31, e, t);
  return n.texture.mapping = Or, n.texture.name = "PMREM.cubeUv", n.scissorTest = true, n;
}
function cc(s31, e, t, n, i) {
  s31.viewport.set(e, t, n, i), s31.scissor.set(e, t, n, i);
}
function G0(s31, e, t) {
  let n = new Float32Array(Vi), i = new P(0, 1, 0);
  return new Pt({ name: "SphericalGaussianBlur", defines: { n: Vi, CUBEUV_TEXEL_WIDTH: 1 / e, CUBEUV_TEXEL_HEIGHT: 1 / t, CUBEUV_MAX_MIP: `${s31}.0` },
 uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: n }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: {
 value: 0 }, poleAxis: { value: i } }, vertexShader: Jl(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`, blending: In, depthTest: false, depthWrite: false });
}
function zu() {
  return new Pt({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: Jl(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`, blending: In, depthTest: false, depthWrite: false });
}
function Gu() {
  return new Pt({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: Jl(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: In, depthTest: false, depthWrite: false });
}
function Jl() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
function k0(s31) {
  let e = /* @__PURE__ */ new WeakMap(), t = null;
  function n(a) {
    if (a && a.isTexture) {
      let l = a.mapping, c = l === Sa || l === ba, h = l === Hi || l === Bi;
      if (c || h) {
        let p = e.get(a), u = p !== void 0 ? p.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== u) return t === null && (t = new Hs(s31)), p = c ? t.fromEquirectangular(a, p) : t.fromCubemap(a,
 p), p.texture.pmremVersion = a.pmremVersion, e.set(a, p), p.texture;
        if (p !== void 0) return p.texture;
        {
          let d = a.image;
          return c && d && d.height > 0 || h && d && i(d) ? (t === null && (t = new Hs(s31)), p = c ? t.fromEquirectangular(a) : t.fromCubemap(a),
 p.texture.pmremVersion = a.pmremVersion, e.set(a, p), a.addEventListener("dispose", r), p.texture) : null;
        }
      }
    }
    return a;
  }
  function i(a) {
    let l = 0, c = 6;
    for (let h = 0; h < c; h++) a[h] !== void 0 && l++;
    return l === c;
  }
  function r(a) {
    let l = a.target;
    l.removeEventListener("dispose", r);
    let c = e.get(l);
    c !== void 0 && (e.delete(l), c.dispose());
  }
  function o() {
    e = /* @__PURE__ */ new WeakMap(), t !== null && (t.dispose(), t = null);
  }
  return { get: n, dispose: o };
}
function V0(s31) {
  let e = {};
  function t(n) {
    if (e[n] !== void 0) return e[n];
    let i;
    switch (n) {
      case "WEBGL_depth_texture":
        i = s31.getExtension("WEBGL_depth_texture") || s31.getExtension("MOZ_WEBGL_depth_texture") || s31.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        i = s31.getExtension("EXT_texture_filter_anisotropic") || s31.getExtension("MOZ_EXT_texture_filter_anisotropic") || s31.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        i = s31.getExtension("WEBGL_compressed_texture_s3tc") || s31.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || s31.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        i = s31.getExtension("WEBGL_compressed_texture_pvrtc") || s31.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        i = s31.getExtension(n);
    }
    return e[n] = i, i;
  }
  return { has: function(n) {
    return t(n) !== null;
  }, init: function() {
    t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"),
 t("WEBGL_render_shared_exponent");
  }, get: function(n) {
    let i = t(n);
    return i === null && gs("THREE.WebGLRenderer: " + n + " extension not supported."), i;
  } };
}
function W0(s31, e, t, n) {
  let i = {}, r = /* @__PURE__ */ new WeakMap();
  function o(p) {
    let u = p.target;
    u.index !== null && e.remove(u.index);
    for (let g in u.attributes) e.remove(u.attributes[g]);
    u.removeEventListener("dispose", o), delete i[u.id];
    let d = r.get(u);
    d && (e.remove(d), r.delete(u)), n.releaseStatesOfGeometry(u), u.isInstancedBufferGeometry === true && delete u._maxInstanceCount, t.memory.geometries--;
  }
  function a(p, u) {
    return i[u.id] === true || (u.addEventListener("dispose", o), i[u.id] = true, t.memory.geometries++), u;
  }
  function l(p) {
    let u = p.attributes;
    for (let d in u) e.update(u[d], s31.ARRAY_BUFFER);
  }
  function c(p) {
    let u = [], d = p.index, g = p.attributes.position, x = 0;
    if (d !== null) {
      let _ = d.array;
      x = d.version;
      for (let M = 0, y = _.length; M < y; M += 3) {
        let b = _[M + 0], v = _[M + 1], w = _[M + 2];
        u.push(b, v, v, w, w, b);
      }
    } else if (g !== void 0) {
      let _ = g.array;
      x = g.version;
      for (let M = 0, y = _.length / 3 - 1; M < y; M += 3) {
        let b = M + 0, v = M + 1, w = M + 2;
        u.push(b, v, v, w, w, b);
      }
    } else return;
    let m = new (Pl(u) ? pr : fr)(u, 1);
    m.version = x;
    let f = r.get(p);
    f && e.remove(f), r.set(p, m);
  }
  function h(p) {
    let u = r.get(p);
    if (u) {
      let d = p.index;
      d !== null && u.version < d.version && c(p);
    } else c(p);
    return r.get(p);
  }
  return { get: a, update: l, getWireframeAttribute: h };
}
function X0(s31, e, t) {
  let n;
  function i(u) {
    n = u;
  }
  let r, o;
  function a(u) {
    r = u.type, o = u.bytesPerElement;
  }
  function l(u, d) {
    s31.drawElements(n, d, r, u * o), t.update(d, n, 1);
  }
  function c(u, d, g) {
    g !== 0 && (s31.drawElementsInstanced(n, d, r, u * o, g), t.update(d, n, g));
  }
  function h(u, d, g) {
    if (g === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, d, 0, r, u, 0, g);
    let m = 0;
    for (let f = 0; f < g; f++) m += d[f];
    t.update(m, n, 1);
  }
  function p(u, d, g, x) {
    if (g === 0) return;
    let m = e.get("WEBGL_multi_draw");
    if (m === null) for (let f = 0; f < u.length; f++) c(u[f] / o, d[f], x[f]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, d, 0, r, u, 0, x, 0, g);
      let f = 0;
      for (let _ = 0; _ < g; _++) f += d[_] * x[_];
      t.update(f, n, 1);
    }
  }
  this.setMode = i, this.setIndex = a, this.render = l, this.renderInstances = c, this.renderMultiDraw = h, this.renderMultiDrawInstances = p;
}
function Y0(s31) {
  let e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, o, a) {
    switch (t.calls++, o) {
      case s31.TRIANGLES:
        t.triangles += a * (r / 3);
        break;
      case s31.LINES:
        t.lines += a * (r / 2);
        break;
      case s31.LINE_STRIP:
        t.lines += a * (r - 1);
        break;
      case s31.LINE_LOOP:
        t.lines += a * r;
        break;
      case s31.POINTS:
        t.points += a * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function i() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return { memory: e, render: t, programs: null, autoReset: true, reset: i, update: n };
}
function q0(s31, e, t) {
  let n = /* @__PURE__ */ new WeakMap(), i = new mt();
  function r(o, a, l) {
    let c = o.morphTargetInfluences, h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, p = h !== void 0 ? h.length : 0,
 u = n.get(a);
    if (u === void 0 || u.count !== p) {
      let E = function() {
        w.dispose(), n.delete(a), a.removeEventListener("dispose", E);
      };
      u !== void 0 && u.texture.dispose();
      let d = a.morphAttributes.position !== void 0, g = a.morphAttributes.normal !== void 0, x = a.morphAttributes.color !== void 0, m = a.morphAttributes.position || [],
 f = a.morphAttributes.normal || [], _ = a.morphAttributes.color || [], M = 0;
      d === true && (M = 1), g === true && (M = 2), x === true && (M = 3);
      let y = a.attributes.position.count * M, b = 1;
      y > e.maxTextureSize && (b = Math.ceil(y / e.maxTextureSize), y = e.maxTextureSize);
      let v = new Float32Array(y * b * 4 * p), w = new dr(v, y, b, p);
      w.type = Ln, w.needsUpdate = true;
      let A = M * 4;
      for (let S = 0; S < p; S++) {
        let I = m[S], L = f[S], U = _[S], F = y * b * 4 * S;
        for (let B = 0; B < I.count; B++) {
          let k = B * A;
          d === true && (i.fromBufferAttribute(I, B), v[F + k + 0] = i.x, v[F + k + 1] = i.y, v[F + k + 2] = i.z, v[F + k + 3] = 0), g === true && (i.fromBufferAttribute(L,
 B), v[F + k + 4] = i.x, v[F + k + 5] = i.y, v[F + k + 6] = i.z, v[F + k + 7] = 0), x === true && (i.fromBufferAttribute(U, B), v[F + k + 8] = i.x,
 v[F + k + 9] = i.y, v[F + k + 10] = i.z, v[F + k + 11] = U.itemSize === 4 ? i.w : 1);
        }
      }
      u = { count: p, texture: w, size: new ee(y, b) }, n.set(a, u), a.addEventListener("dispose", E);
    }
    if (o.isInstancedMesh === true && o.morphTexture !== null) l.getUniforms().setValue(s31, "morphTexture", o.morphTexture, t);
    else {
      let d = 0;
      for (let x = 0; x < c.length; x++) d += c[x];
      let g = a.morphTargetsRelative ? 1 : 1 - d;
      l.getUniforms().setValue(s31, "morphTargetBaseInfluence", g), l.getUniforms().setValue(s31, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(s31, "morphTargetsTexture", u.texture, t), l.getUniforms().setValue(s31, "morphTargetsTextureSize", u.size);
  }
  return { update: r };
}
function $0(s31, e, t, n) {
  let i = /* @__PURE__ */ new WeakMap();
  function r(l) {
    let c = n.render.frame, h = l.geometry, p = e.get(l, h);
    if (i.get(p) !== c && (e.update(p), i.set(p, c)), l.isInstancedMesh && (l.hasEventListener("dispose", a) === false && l.addEventListener("dispose",
 a), i.get(l) !== c && (t.update(l.instanceMatrix, s31.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, s31.ARRAY_BUFFER),
 i.set(l, c))), l.isSkinnedMesh) {
      let u = l.skeleton;
      i.get(u) !== c && (u.update(), i.set(u, c));
    }
    return p;
  }
  function o() {
    i = /* @__PURE__ */ new WeakMap();
  }
  function a(l) {
    let c = l.target;
    c.removeEventListener("dispose", a), t.remove(c.instanceMatrix), c.instanceColor !== null && t.remove(c.instanceColor);
  }
  return { update: r, dispose: o };
}
var od = new Kt(), ku = new vr(1, 1), ad = new dr(), cd = new Bo(), ld = new gr(), Vu = [], Wu = [], Xu = new Float32Array(16), Yu = new Float32Array(9),
 qu = new Float32Array(4);
function Bs(s31, e, t) {
  let n = s31[0];
  if (n <= 0 || n > 0) return s31;
  let i = e * t, r = Vu[i];
  if (r === void 0 && (r = new Float32Array(i), Vu[i] = r), e !== 0) {
    n.toArray(r, 0);
    for (let o = 1, a = 0; o !== e; ++o) a += t, s31[o].toArray(r, a);
  }
  return r;
}
function Nt(s31, e) {
  if (s31.length !== e.length) return false;
  for (let t = 0, n = s31.length; t < n; t++) if (s31[t] !== e[t]) return false;
  return true;
}
function Ft(s31, e) {
  for (let t = 0, n = e.length; t < n; t++) s31[t] = e[t];
}
function uc(s31, e) {
  let t = Wu[e];
  t === void 0 && (t = new Int32Array(e), Wu[e] = t);
  for (let n = 0; n !== e; ++n) t[n] = s31.allocateTextureUnit();
  return t;
}
function Z0(s31, e) {
  let t = this.cache;
  t[0] !== e && (s31.uniform1f(this.addr, e), t[0] = e);
}
function J0(s31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (s31.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Nt(t, e)) return;
    s31.uniform2fv(this.addr, e), Ft(t, e);
  }
}
function K0(s31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (s31.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (s31.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g,
 t[2] = e.b);
  else {
    if (Nt(t, e)) return;
    s31.uniform3fv(this.addr, e), Ft(t, e);
  }
}
function j0(s31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (s31.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x,
 t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Nt(t, e)) return;
    s31.uniform4fv(this.addr, e), Ft(t, e);
  }
}
function Q0(s31, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Nt(t, e)) return;
    s31.uniformMatrix2fv(this.addr, false, e), Ft(t, e);
  } else {
    if (Nt(t, n)) return;
    qu.set(n), s31.uniformMatrix2fv(this.addr, false, qu), Ft(t, n);
  }
}
function eg(s31, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Nt(t, e)) return;
    s31.uniformMatrix3fv(this.addr, false, e), Ft(t, e);
  } else {
    if (Nt(t, n)) return;
    Yu.set(n), s31.uniformMatrix3fv(this.addr, false, Yu), Ft(t, n);
  }
}
function tg(s31, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Nt(t, e)) return;
    s31.uniformMatrix4fv(this.addr, false, e), Ft(t, e);
  } else {
    if (Nt(t, n)) return;
    Xu.set(n), s31.uniformMatrix4fv(this.addr, false, Xu), Ft(t, n);
  }
}
function ng(s31, e) {
  let t = this.cache;
  t[0] !== e && (s31.uniform1i(this.addr, e), t[0] = e);
}
function ig(s31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (s31.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Nt(t, e)) return;
    s31.uniform2iv(this.addr, e), Ft(t, e);
  }
}
function sg(s31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (s31.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Nt(t, e)) return;
    s31.uniform3iv(this.addr, e), Ft(t, e);
  }
}
function rg(s31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (s31.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x,
 t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Nt(t, e)) return;
    s31.uniform4iv(this.addr, e), Ft(t, e);
  }
}
function og(s31, e) {
  let t = this.cache;
  t[0] !== e && (s31.uniform1ui(this.addr, e), t[0] = e);
}
function ag(s31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (s31.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Nt(t, e)) return;
    s31.uniform2uiv(this.addr, e), Ft(t, e);
  }
}
function cg(s31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (s31.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Nt(t, e)) return;
    s31.uniform3uiv(this.addr, e), Ft(t, e);
  }
}
function lg(s31, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (s31.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x,
 t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Nt(t, e)) return;
    s31.uniform4uiv(this.addr, e), Ft(t, e);
  }
}
function hg(s31, e, t) {
  let n = this.cache, i = t.allocateTextureUnit();
  n[0] !== i && (s31.uniform1i(this.addr, i), n[0] = i);
  let r;
  this.type === s31.SAMPLER_2D_SHADOW ? (ku.compareFunction = Rl, r = ku) : r = od, t.setTexture2D(e || r, i);
}
function ug(s31, e, t) {
  let n = this.cache, i = t.allocateTextureUnit();
  n[0] !== i && (s31.uniform1i(this.addr, i), n[0] = i), t.setTexture3D(e || cd, i);
}
function dg(s31, e, t) {
  let n = this.cache, i = t.allocateTextureUnit();
  n[0] !== i && (s31.uniform1i(this.addr, i), n[0] = i), t.setTextureCube(e || ld, i);
}
function fg(s31, e, t) {
  let n = this.cache, i = t.allocateTextureUnit();
  n[0] !== i && (s31.uniform1i(this.addr, i), n[0] = i), t.setTexture2DArray(e || ad, i);
}
function pg(s31) {
  switch (s31) {
    case 5126:
      return Z0;
    case 35664:
      return J0;
    case 35665:
      return K0;
    case 35666:
      return j0;
    case 35674:
      return Q0;
    case 35675:
      return eg;
    case 35676:
      return tg;
    case 5124:
    case 35670:
      return ng;
    case 35667:
    case 35671:
      return ig;
    case 35668:
    case 35672:
      return sg;
    case 35669:
    case 35673:
      return rg;
    case 5125:
      return og;
    case 36294:
      return ag;
    case 36295:
      return cg;
    case 36296:
      return lg;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return hg;
    case 35679:
    case 36299:
    case 36307:
      return ug;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return dg;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return fg;
  }
}
function mg(s31, e) {
  s31.uniform1fv(this.addr, e);
}
function gg(s31, e) {
  let t = Bs(e, this.size, 2);
  s31.uniform2fv(this.addr, t);
}
function xg(s31, e) {
  let t = Bs(e, this.size, 3);
  s31.uniform3fv(this.addr, t);
}
function _g(s31, e) {
  let t = Bs(e, this.size, 4);
  s31.uniform4fv(this.addr, t);
}
function yg(s31, e) {
  let t = Bs(e, this.size, 4);
  s31.uniformMatrix2fv(this.addr, false, t);
}
function Mg(s31, e) {
  let t = Bs(e, this.size, 9);
  s31.uniformMatrix3fv(this.addr, false, t);
}
function vg(s31, e) {
  let t = Bs(e, this.size, 16);
  s31.uniformMatrix4fv(this.addr, false, t);
}
function Eg(s31, e) {
  s31.uniform1iv(this.addr, e);
}
function Sg(s31, e) {
  s31.uniform2iv(this.addr, e);
}
function bg(s31, e) {
  s31.uniform3iv(this.addr, e);
}
function Tg(s31, e) {
  s31.uniform4iv(this.addr, e);
}
function wg(s31, e) {
  s31.uniform1uiv(this.addr, e);
}
function Rg(s31, e) {
  s31.uniform2uiv(this.addr, e);
}
function Ag(s31, e) {
  s31.uniform3uiv(this.addr, e);
}
function Cg(s31, e) {
  s31.uniform4uiv(this.addr, e);
}
function Pg(s31, e, t) {
  let n = this.cache, i = e.length, r = uc(t, i);
  Nt(n, r) || (s31.uniform1iv(this.addr, r), Ft(n, r));
  for (let o = 0; o !== i; ++o) t.setTexture2D(e[o] || od, r[o]);
}
function Ig(s31, e, t) {
  let n = this.cache, i = e.length, r = uc(t, i);
  Nt(n, r) || (s31.uniform1iv(this.addr, r), Ft(n, r));
  for (let o = 0; o !== i; ++o) t.setTexture3D(e[o] || cd, r[o]);
}
function Dg(s31, e, t) {
  let n = this.cache, i = e.length, r = uc(t, i);
  Nt(n, r) || (s31.uniform1iv(this.addr, r), Ft(n, r));
  for (let o = 0; o !== i; ++o) t.setTextureCube(e[o] || ld, r[o]);
}
function Lg(s31, e, t) {
  let n = this.cache, i = e.length, r = uc(t, i);
  Nt(n, r) || (s31.uniform1iv(this.addr, r), Ft(n, r));
  for (let o = 0; o !== i; ++o) t.setTexture2DArray(e[o] || ad, r[o]);
}
function Ug(s31) {
  switch (s31) {
    case 5126:
      return mg;
    case 35664:
      return gg;
    case 35665:
      return xg;
    case 35666:
      return _g;
    case 35674:
      return yg;
    case 35675:
      return Mg;
    case 35676:
      return vg;
    case 5124:
    case 35670:
      return Eg;
    case 35667:
    case 35671:
      return Sg;
    case 35668:
    case 35672:
      return bg;
    case 35669:
    case 35673:
      return Tg;
    case 5125:
      return wg;
    case 36294:
      return Rg;
    case 36295:
      return Ag;
    case 36296:
      return Cg;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Pg;
    case 35679:
    case 36299:
    case 36307:
      return Ig;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Dg;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Lg;
  }
}
var kl = class {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = pg(t.type);
  }
}, Vl = class {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = Ug(t.type);
  }
}, Wl = class {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, n) {
    let i = this.seq;
    for (let r = 0, o = i.length; r !== o; ++r) {
      let a = i[r];
      a.setValue(e, t[a.id], n);
    }
  }
}, Gl = /(\w+)(\])?(\[|\.)?/g;
function $u(s31, e) {
  s31.seq.push(e), s31.map[e.id] = e;
}
function Ng(s31, e, t) {
  let n = s31.name, i = n.length;
  for (Gl.lastIndex = 0; ; ) {
    let r = Gl.exec(n), o = Gl.lastIndex, a = r[1], l = r[2] === "]", c = r[3];
    if (l && (a = a | 0), c === void 0 || c === "[" && o + 2 === i) {
      $u(t, c === void 0 ? new kl(a, s31, e) : new Vl(a, s31, e));
      break;
    } else {
      let p = t.map[a];
      p === void 0 && (p = new Wl(a), $u(t, p)), t = p;
    }
  }
}
var Fs = class {
  constructor(e, t) {
    this.seq = [], this.map = {};
    let n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; ++i) {
      let r = e.getActiveUniform(t, i), o = e.getUniformLocation(t, r.name);
      Ng(r, o, this);
    }
  }
  setValue(e, t, n, i) {
    let r = this.map[t];
    r !== void 0 && r.setValue(e, n, i);
  }
  setOptional(e, t, n) {
    let i = t[n];
    i !== void 0 && this.setValue(e, n, i);
  }
  static upload(e, t, n, i) {
    for (let r = 0, o = t.length; r !== o; ++r) {
      let a = t[r], l = n[a.id];
      l.needsUpdate !== false && a.setValue(e, l.value, i);
    }
  }
  static seqWithValue(e, t) {
    let n = [];
    for (let i = 0, r = e.length; i !== r; ++i) {
      let o = e[i];
      o.id in t && n.push(o);
    }
    return n;
  }
};
function Zu(s31, e, t) {
  let n = s31.createShader(e);
  return s31.shaderSource(n, t), s31.compileShader(n), n;
}
var Fg = 37297, Hg = 0;
function Bg(s31, e) {
  let t = s31.split(`
`), n = [], i = Math.max(e - 6, 0), r = Math.min(e + 6, t.length);
  for (let o = i; o < r; o++) {
    let a = o + 1;
    n.push(`${a === e ? ">" : " "} ${a}: ${t[o]}`);
  }
  return n.join(`
`);
}
var Ju = new Ke();
function Og(s31) {
  rt._getMatrix(Ju, rt.workingColorSpace, s31);
  let e = `mat3( ${Ju.elements.map((t) => t.toFixed(4))} )`;
  switch (rt.getTransfer(s31)) {
    case lr:
      return [e, "LinearTransferOETF"];
    case dt:
      return [e, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", s31), [e, "LinearTransferOETF"];
  }
}
function Ku(s31, e, t) {
  let n = s31.getShaderParameter(e, s31.COMPILE_STATUS), r = (s31.getShaderInfoLog(e) || "").trim();
  if (n && r === "") return "";
  let o = /ERROR: 0:(\d+)/.exec(r);
  if (o) {
    let a = parseInt(o[1]);
    return t.toUpperCase() + `

` + r + `

` + Bg(s31.getShaderSource(e), a);
  } else return r;
}
function zg(s31, e) {
  let t = Og(e);
  return [`vec4 ${s31}( vec4 value ) {`, `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`, "}"].join(`
`);
}
function Gg(s31, e) {
  let t;
  switch (e) {
    case xa:
      t = "Linear";
      break;
    case _a:
      t = "Reinhard";
      break;
    case ya:
      t = "Cineon";
      break;
    case Ps:
      t = "ACESFilmic";
      break;
    case va:
      t = "AgX";
      break;
    case Ea:
      t = "Neutral";
      break;
    case Ma:
      t = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), t = "Linear";
  }
  return "vec3 " + s31 + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
var lc = new P();
function kg() {
  rt.getLuminanceCoefficients(lc);
  let s31 = lc.x.toFixed(4), e = lc.y.toFixed(4), t = lc.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${s31}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function Vg(s31) {
  return [s31.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", s31.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Xr).join(`
`);
}
function Wg(s31) {
  let e = [];
  for (let t in s31) {
    let n = s31[t];
    n !== false && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
function Xg(s31, e) {
  let t = {}, n = s31.getProgramParameter(e, s31.ACTIVE_ATTRIBUTES);
  for (let i = 0; i < n; i++) {
    let r = s31.getActiveAttrib(e, i), o = r.name, a = 1;
    r.type === s31.FLOAT_MAT2 && (a = 2), r.type === s31.FLOAT_MAT3 && (a = 3), r.type === s31.FLOAT_MAT4 && (a = 4), t[o] = { type: r.type,
 location: s31.getAttribLocation(e, o), locationSize: a };
  }
  return t;
}
function Xr(s31) {
  return s31 !== "";
}
function ju(s31, e) {
  let t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return s31.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,
 t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,
 e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,
 e.numPointLightShadows);
}
function Qu(s31, e) {
  return s31.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
var Yg = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Xl(s31) {
  return s31.replace(Yg, $g);
}
var qg = /* @__PURE__ */ new Map();
function $g(s31, e) {
  let t = tt[e];
  if (t === void 0) {
    let n = qg.get(e);
    if (n !== void 0) t = tt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, n);
    else throw new Error("Can not resolve #include <" + e + ">");
  }
  return Xl(t);
}
var Zg = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function ed(s31) {
  return s31.replace(Zg, Jg);
}
function Jg(s31, e, t, n) {
  let i = "";
  for (let r = parseInt(e); r < parseInt(t); r++) i += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return i;
}
function td(s31) {
  let e = `precision ${s31.precision} float;
	precision ${s31.precision} int;
	precision ${s31.precision} sampler2D;
	precision ${s31.precision} samplerCube;
	precision ${s31.precision} sampler3D;
	precision ${s31.precision} sampler2DArray;
	precision ${s31.precision} sampler2DShadow;
	precision ${s31.precision} samplerCubeShadow;
	precision ${s31.precision} sampler2DArrayShadow;
	precision ${s31.precision} isampler2D;
	precision ${s31.precision} isampler3D;
	precision ${s31.precision} isamplerCube;
	precision ${s31.precision} isampler2DArray;
	precision ${s31.precision} usampler2D;
	precision ${s31.precision} usampler3D;
	precision ${s31.precision} usamplerCube;
	precision ${s31.precision} usampler2DArray;
	`;
  return s31.precision === "highp" ? e += `
#define HIGH_PRECISION` : s31.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : s31.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
function Kg(s31) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return s31.shadowMapType === pl ? e = "SHADOWMAP_TYPE_PCF" : s31.shadowMapType === la ? e = "SHADOWMAP_TYPE_PCF_SOFT" : s31.shadowMapType === Gn && (e = "SHADOWMAP_TYPE_VSM"),
 e;
}
function jg(s31) {
  let e = "ENVMAP_TYPE_CUBE";
  if (s31.envMap) switch (s31.envMapMode) {
    case Hi:
    case Bi:
      e = "ENVMAP_TYPE_CUBE";
      break;
    case Or:
      e = "ENVMAP_TYPE_CUBE_UV";
      break;
  }
  return e;
}
function Qg(s31) {
  let e = "ENVMAP_MODE_REFLECTION";
  return s31.envMap && s31.envMapMode === Bi && (e = "ENVMAP_MODE_REFRACTION"), e;
}
function ex(s31) {
  let e = "ENVMAP_BLENDING_NONE";
  if (s31.envMap) switch (s31.combine) {
    case xl:
      e = "ENVMAP_BLENDING_MULTIPLY";
      break;
    case pu:
      e = "ENVMAP_BLENDING_MIX";
      break;
    case mu:
      e = "ENVMAP_BLENDING_ADD";
      break;
  }
  return e;
}
function tx(s31) {
  let e = s31.envMapCubeUVHeight;
  if (e === null) return null;
  let t = Math.log2(e) - 2, n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)), texelHeight: n, maxMip: t };
}
function nx(s31, e, t, n) {
  let i = s31.getContext(), r = t.defines, o = t.vertexShader, a = t.fragmentShader, l = Kg(t), c = jg(t), h = Qg(t), p = ex(t), u = tx(t), d = Vg(t),
 g = Wg(r), x = i.createProgram(), m, f, _ = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (m = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g].filter(Xr).join(`
`), m.length > 0 && (m += `
`), f = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g].filter(Xr).join(`
`), f.length > 0 && (f += `
`)) : (m = [td(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
 t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "",
 t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "",
 t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + h : "",
 t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "",
 t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
 t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
 t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
 t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "",
 t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
 t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "",
 t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
 t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "",
 t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "",
 t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "",
 t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "",
 t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "",
 t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "",
 t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "",
 t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "",
 t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "",
 t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "",
 t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "",
 t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "",
 t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "",
 t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === false ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "",
 t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "",
 t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "",
 t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
 t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;",
 "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING",
 "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH",
 "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1",
 "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT",
 "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;",
 "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(Xr).join(`
`), f = [td(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g, t.useFog && t.fog ? "#define USE_FOG" : "",
 t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "",
 t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + c : "", t.envMap ? "#define " + h : "", t.envMap ? "#define " + p : "", u ? "#define CUBEUV_TEXEL_WIDTH " + u.texelWidth : "",
 u ? "#define CUBEUV_TEXEL_HEIGHT " + u.texelHeight : "", u ? "#define CUBEUV_MAX_MIP " + u.maxMip + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "",
 t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
 t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "",
 t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
 t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "",
 t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
 t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
 t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "",
 t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
 t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
 t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor || t.batchingColor ? "#define USE_COLOR" : "",
 t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "",
 t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "",
 t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
 t.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
 t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;",
 "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== ii ? "#define TONE_MAPPING" : "", t.toneMapping !== ii ? tt.tonemapping_pars_fragment : "",
 t.toneMapping !== ii ? Gg("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", tt.colorspace_pars_fragment,
 zg("linearToOutputTexel", t.outputColorSpace), kg(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(Xr).join(`
`)), o = Xl(o), o = ju(o, t), o = Qu(o, t), a = Xl(a), a = ju(a, t), a = Qu(a, t), o = ed(o), a = ed(a), t.isRawShaderMaterial !== true && (_ = `#version 300 es
`, m = [d, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + m, f = ["#define varying in", t.glslVersion === Al ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === Al ? "" : "#define gl_FragColor pc_fragColor",
 "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod",
 "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad",
 "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + f);
  let M = _ + m + o, y = _ + f + a, b = Zu(i, i.VERTEX_SHADER, M), v = Zu(i, i.FRAGMENT_SHADER, y);
  i.attachShader(x, b), i.attachShader(x, v), t.index0AttributeName !== void 0 ? i.bindAttribLocation(x, 0, t.index0AttributeName) : t.morphTargets === true && i.bindAttribLocation(x,
 0, "position"), i.linkProgram(x);
  function w(I) {
    if (s31.debug.checkShaderErrors) {
      let L = i.getProgramInfoLog(x) || "", U = i.getShaderInfoLog(b) || "", F = i.getShaderInfoLog(v) || "", B = L.trim(), k = U.trim(), q = F.trim(),
 G = true, ie = true;
      if (i.getProgramParameter(x, i.LINK_STATUS) === false) if (G = false, typeof s31.debug.onShaderError == "function") s31.debug.onShaderError(i,
 x, b, v);
      else {
        let W = Ku(i, b, "vertex"), oe = Ku(i, v, "fragment");
        console.error("THREE.WebGLProgram: Shader Error " + i.getError() + " - VALIDATE_STATUS " + i.getProgramParameter(x, i.VALIDATE_STATUS) + `

Material Name: ` + I.name + `
Material Type: ` + I.type + `

Program Info Log: ` + B + `
` + W + `
` + oe);
      }
      else B !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", B) : (k === "" || q === "") && (ie = false);
      ie && (I.diagnostics = { runnable: G, programLog: B, vertexShader: { log: k, prefix: m }, fragmentShader: { log: q, prefix: f } });
    }
    i.deleteShader(b), i.deleteShader(v), A = new Fs(i, x), E = Xg(i, x);
  }
  let A;
  this.getUniforms = function() {
    return A === void 0 && w(this), A;
  };
  let E;
  this.getAttributes = function() {
    return E === void 0 && w(this), E;
  };
  let S = t.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return S === false && (S = i.getProgramParameter(x, Fg)), S;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), i.deleteProgram(x), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = Hg++, this.cacheKey = e, this.usedTimes = 1, this.program = x, this.vertexShader = b,
 this.fragmentShader = v, this;
}
var ix = 0, Yl = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e) {
    let t = e.vertexShader, n = e.fragmentShader, i = this._getShaderStage(t), r = this._getShaderStage(n), o = this._getShaderCacheForMaterial(e);
    return o.has(i) === false && (o.add(i), i.usedTimes++), o.has(r) === false && (o.add(r), r.usedTimes++), this;
  }
  remove(e) {
    let t = this.materialCache.get(e);
    for (let n of t) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(e), this;
  }
  getVertexShaderID(e) {
    return this._getShaderStage(e.vertexShader).id;
  }
  getFragmentShaderID(e) {
    return this._getShaderStage(e.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(e) {
    let t = this.materialCache, n = t.get(e);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
  }
  _getShaderStage(e) {
    let t = this.shaderCache, n = t.get(e);
    return n === void 0 && (n = new ql(e), t.set(e, n)), n;
  }
}, ql = class {
  constructor(e) {
    this.id = ix++, this.code = e, this.usedTimes = 0;
  }
};
function sx(s31, e, t, n, i, r, o) {
  let a = new _s(), l = new Yl(), c = /* @__PURE__ */ new Set(), h = [], p = i.logarithmicDepthBuffer, u = i.vertexTextures, d = i.precision,
 g = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert",
 MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap",
 LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function x(E) {
    return c.add(E), E === 0 ? "uv" : `uv${E}`;
  }
  function m(E, S, I, L, U) {
    let F = L.fog, B = U.geometry, k = E.isMeshStandardMaterial ? L.environment : null, q = (E.isMeshStandardMaterial ? t : e).get(E.envMap || k),
 G = q && q.mapping === Or ? q.image.height : null, ie = g[E.type];
    E.precision !== null && (d = i.getMaxPrecision(E.precision), d !== E.precision && console.warn("THREE.WebGLProgram.getParameters:", E.precision,
 "not supported, using", d, "instead."));
    let W = B.morphAttributes.position || B.morphAttributes.normal || B.morphAttributes.color, oe = W !== void 0 ? W.length : 0, pe = 0;
    B.morphAttributes.position !== void 0 && (pe = 1), B.morphAttributes.normal !== void 0 && (pe = 2), B.morphAttributes.color !== void 0 && (pe = 3);
    let Fe, Be, Ge, Z;
    if (ie) {
      let ft = kn[ie];
      Fe = ft.vertexShader, Be = ft.fragmentShader;
    } else Fe = E.vertexShader, Be = E.fragmentShader, l.update(E), Ge = l.getVertexShaderID(E), Z = l.getFragmentShaderID(E);
    let se = s31.getRenderTarget(), ge = s31.state.buffers.depth.getReversed(), Le = U.isInstancedMesh === true, we = U.isBatchedMesh === true,
 ke = !!E.map, lt = !!E.matcap, D = !!q, K = !!E.aoMap, te = !!E.lightMap, $ = !!E.bumpMap, j = !!E.normalMap, ce = !!E.displacementMap, ae = !!E.emissiveMap,
 xe = !!E.metalnessMap, $e = !!E.roughnessMap, qe = E.anisotropy > 0, C = E.clearcoat > 0, T = E.dispersion > 0, V = E.iridescence > 0, J = E.sheen > 0,
 re = E.transmission > 0, Q = qe && !!E.anisotropyMap, De = C && !!E.clearcoatMap, me = C && !!E.clearcoatNormalMap, Ce = C && !!E.clearcoatRoughnessMap,
 Pe = V && !!E.iridescenceMap, le = V && !!E.iridescenceThicknessMap, Se = J && !!E.sheenColorMap, Ve = J && !!E.sheenRoughnessMap, Ue = !!E.specularMap,
 ve = !!E.specularColorMap, je = !!E.specularIntensityMap, H = re && !!E.transmissionMap, de = re && !!E.thicknessMap, _e = !!E.gradientMap,
 Te = !!E.alphaMap, he = E.alphaTest > 0, ne = !!E.alphaHash, Ie = !!E.extensions, Ze = ii;
    E.toneMapped && (se === null || se.isXRRenderTarget === true) && (Ze = s31.toneMapping);
    let Mt = { shaderID: ie, shaderType: E.type, shaderName: E.name, vertexShader: Fe, fragmentShader: Be, defines: E.defines, customVertexShaderID: Ge,
 customFragmentShaderID: Z, isRawShaderMaterial: E.isRawShaderMaterial === true, glslVersion: E.glslVersion, precision: d, batching: we, batchingColor: we && U._colorsTexture !== null,
 instancing: Le, instancingColor: Le && U.instanceColor !== null, instancingMorph: Le && U.morphTexture !== null, supportsVertexTextures: u,
 outputColorSpace: se === null ? s31.outputColorSpace : se.isXRRenderTarget === true ? se.texture.colorSpace : Ii, alphaToCoverage: !!E.alphaToCoverage,
 map: ke, matcap: lt, envMap: D, envMapMode: D && q.mapping, envMapCubeUVHeight: G, aoMap: K, lightMap: te, bumpMap: $, normalMap: j, displacementMap: u && ce,
 emissiveMap: ae, normalMapObjectSpace: j && E.normalMapType === yu, normalMapTangentSpace: j && E.normalMapType === wl, metalnessMap: xe, roughnessMap: $e,
 anisotropy: qe, anisotropyMap: Q, clearcoat: C, clearcoatMap: De, clearcoatNormalMap: me, clearcoatRoughnessMap: Ce, dispersion: T, iridescence: V,
 iridescenceMap: Pe, iridescenceThicknessMap: le, sheen: J, sheenColorMap: Se, sheenRoughnessMap: Ve, specularMap: Ue, specularColorMap: ve,
 specularIntensityMap: je, transmission: re, transmissionMap: H, thicknessMap: de, gradientMap: _e, opaque: E.transparent === false && E.blending === Fn && E.alphaToCoverage === false,
 alphaMap: Te, alphaTest: he, alphaHash: ne, combine: E.combine, mapUv: ke && x(E.map.channel), aoMapUv: K && x(E.aoMap.channel), lightMapUv: te && x(E.lightMap.channel),
 bumpMapUv: $ && x(E.bumpMap.channel), normalMapUv: j && x(E.normalMap.channel), displacementMapUv: ce && x(E.displacementMap.channel), emissiveMapUv: ae && x(E.emissiveMap.channel),
 metalnessMapUv: xe && x(E.metalnessMap.channel), roughnessMapUv: $e && x(E.roughnessMap.channel), anisotropyMapUv: Q && x(E.anisotropyMap.channel),
 clearcoatMapUv: De && x(E.clearcoatMap.channel), clearcoatNormalMapUv: me && x(E.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: Ce && x(E.clearcoatRoughnessMap.channel),
 iridescenceMapUv: Pe && x(E.iridescenceMap.channel), iridescenceThicknessMapUv: le && x(E.iridescenceThicknessMap.channel), sheenColorMapUv: Se && x(E.sheenColorMap.channel),
 sheenRoughnessMapUv: Ve && x(E.sheenRoughnessMap.channel), specularMapUv: Ue && x(E.specularMap.channel), specularColorMapUv: ve && x(E.specularColorMap.channel),
 specularIntensityMapUv: je && x(E.specularIntensityMap.channel), transmissionMapUv: H && x(E.transmissionMap.channel), thicknessMapUv: de && x(E.thicknessMap.channel),
 alphaMapUv: Te && x(E.alphaMap.channel), vertexTangents: !!B.attributes.tangent && (j || qe), vertexColors: E.vertexColors, vertexAlphas: E.vertexColors === true && !!B.attributes.color && B.attributes.color.itemSize === 4,
 pointsUvs: U.isPoints === true && !!B.attributes.uv && (ke || Te), fog: !!F, useFog: E.fog === true, fogExp2: !!F && F.isFogExp2, flatShading: E.flatShading === true && E.wireframe === false,
 sizeAttenuation: E.sizeAttenuation === true, logarithmicDepthBuffer: p, reversedDepthBuffer: ge, skinning: U.isSkinnedMesh === true, morphTargets: B.morphAttributes.position !== void 0,
 morphNormals: B.morphAttributes.normal !== void 0, morphColors: B.morphAttributes.color !== void 0, morphTargetsCount: oe, morphTextureStride: pe,
 numDirLights: S.directional.length, numPointLights: S.point.length, numSpotLights: S.spot.length, numSpotLightMaps: S.spotLightMap.length, numRectAreaLights: S.rectArea.length,
 numHemiLights: S.hemi.length, numDirLightShadows: S.directionalShadowMap.length, numPointLightShadows: S.pointShadowMap.length, numSpotLightShadows: S.spotShadowMap.length,
 numSpotLightShadowsWithMaps: S.numSpotLightShadowsWithMaps, numLightProbes: S.numLightProbes, numClippingPlanes: o.numPlanes, numClipIntersection: o.numIntersection,
 dithering: E.dithering, shadowMapEnabled: s31.shadowMap.enabled && I.length > 0, shadowMapType: s31.shadowMap.type, toneMapping: Ze, decodeVideoTexture: ke && E.map.isVideoTexture === true && rt.getTransfer(E.map.colorSpace) === dt,
 decodeVideoTextureEmissive: ae && E.emissiveMap.isVideoTexture === true && rt.getTransfer(E.emissiveMap.colorSpace) === dt, premultipliedAlpha: E.premultipliedAlpha,
 doubleSided: E.side === vt, flipSided: E.side === Dt, useDepthPacking: E.depthPacking >= 0, depthPacking: E.depthPacking || 0, index0AttributeName: E.index0AttributeName,
 extensionClipCullDistance: Ie && E.extensions.clipCullDistance === true && n.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Ie && E.extensions.multiDraw === true || we) && n.has("WEBGL_multi_draw"),
 rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"), customProgramCacheKey: E.customProgramCacheKey() };
    return Mt.vertexUv1s = c.has(1), Mt.vertexUv2s = c.has(2), Mt.vertexUv3s = c.has(3), c.clear(), Mt;
  }
  function f(E) {
    let S = [];
    if (E.shaderID ? S.push(E.shaderID) : (S.push(E.customVertexShaderID), S.push(E.customFragmentShaderID)), E.defines !== void 0) for (let I in E.defines) S.push(I),
 S.push(E.defines[I]);
    return E.isRawShaderMaterial === false && (_(S, E), M(S, E), S.push(s31.outputColorSpace)), S.push(E.customProgramCacheKey), S.join();
  }
  function _(E, S) {
    E.push(S.precision), E.push(S.outputColorSpace), E.push(S.envMapMode), E.push(S.envMapCubeUVHeight), E.push(S.mapUv), E.push(S.alphaMapUv),
 E.push(S.lightMapUv), E.push(S.aoMapUv), E.push(S.bumpMapUv), E.push(S.normalMapUv), E.push(S.displacementMapUv), E.push(S.emissiveMapUv), E.push(S.metalnessMapUv),
 E.push(S.roughnessMapUv), E.push(S.anisotropyMapUv), E.push(S.clearcoatMapUv), E.push(S.clearcoatNormalMapUv), E.push(S.clearcoatRoughnessMapUv),
 E.push(S.iridescenceMapUv), E.push(S.iridescenceThicknessMapUv), E.push(S.sheenColorMapUv), E.push(S.sheenRoughnessMapUv), E.push(S.specularMapUv),
 E.push(S.specularColorMapUv), E.push(S.specularIntensityMapUv), E.push(S.transmissionMapUv), E.push(S.thicknessMapUv), E.push(S.combine), E.push(S.fogExp2),
 E.push(S.sizeAttenuation), E.push(S.morphTargetsCount), E.push(S.morphAttributeCount), E.push(S.numDirLights), E.push(S.numPointLights), E.push(S.numSpotLights),
 E.push(S.numSpotLightMaps), E.push(S.numHemiLights), E.push(S.numRectAreaLights), E.push(S.numDirLightShadows), E.push(S.numPointLightShadows),
 E.push(S.numSpotLightShadows), E.push(S.numSpotLightShadowsWithMaps), E.push(S.numLightProbes), E.push(S.shadowMapType), E.push(S.toneMapping),
 E.push(S.numClippingPlanes), E.push(S.numClipIntersection), E.push(S.depthPacking);
  }
  function M(E, S) {
    a.disableAll(), S.supportsVertexTextures && a.enable(0), S.instancing && a.enable(1), S.instancingColor && a.enable(2), S.instancingMorph && a.enable(3),
 S.matcap && a.enable(4), S.envMap && a.enable(5), S.normalMapObjectSpace && a.enable(6), S.normalMapTangentSpace && a.enable(7), S.clearcoat && a.enable(8),
 S.iridescence && a.enable(9), S.alphaTest && a.enable(10), S.vertexColors && a.enable(11), S.vertexAlphas && a.enable(12), S.vertexUv1s && a.enable(13),
 S.vertexUv2s && a.enable(14), S.vertexUv3s && a.enable(15), S.vertexTangents && a.enable(16), S.anisotropy && a.enable(17), S.alphaHash && a.enable(18),
 S.batching && a.enable(19), S.dispersion && a.enable(20), S.batchingColor && a.enable(21), S.gradientMap && a.enable(22), E.push(a.mask), a.disableAll(),
 S.fog && a.enable(0), S.useFog && a.enable(1), S.flatShading && a.enable(2), S.logarithmicDepthBuffer && a.enable(3), S.reversedDepthBuffer && a.enable(4),
 S.skinning && a.enable(5), S.morphTargets && a.enable(6), S.morphNormals && a.enable(7), S.morphColors && a.enable(8), S.premultipliedAlpha && a.enable(9),
 S.shadowMapEnabled && a.enable(10), S.doubleSided && a.enable(11), S.flipSided && a.enable(12), S.useDepthPacking && a.enable(13), S.dithering && a.enable(14),
 S.transmission && a.enable(15), S.sheen && a.enable(16), S.opaque && a.enable(17), S.pointsUvs && a.enable(18), S.decodeVideoTexture && a.enable(19),
 S.decodeVideoTextureEmissive && a.enable(20), S.alphaToCoverage && a.enable(21), E.push(a.mask);
  }
  function y(E) {
    let S = g[E.type], I;
    if (S) {
      let L = kn[S];
      I = oi.clone(L.uniforms);
    } else I = E.uniforms;
    return I;
  }
  function b(E, S) {
    let I;
    for (let L = 0, U = h.length; L < U; L++) {
      let F = h[L];
      if (F.cacheKey === S) {
        I = F, ++I.usedTimes;
        break;
      }
    }
    return I === void 0 && (I = new nx(s31, S, E, r), h.push(I)), I;
  }
  function v(E) {
    if (--E.usedTimes === 0) {
      let S = h.indexOf(E);
      h[S] = h[h.length - 1], h.pop(), E.destroy();
    }
  }
  function w(E) {
    l.remove(E);
  }
  function A() {
    l.dispose();
  }
  return { getParameters: m, getProgramCacheKey: f, getUniforms: y, acquireProgram: b, releaseProgram: v, releaseShaderCache: w, programs: h,
 dispose: A };
}
function rx() {
  let s31 = /* @__PURE__ */ new WeakMap();
  function e(o) {
    return s31.has(o);
  }
  function t(o) {
    let a = s31.get(o);
    return a === void 0 && (a = {}, s31.set(o, a)), a;
  }
  function n(o) {
    s31.delete(o);
  }
  function i(o, a, l) {
    s31.get(o)[a] = l;
  }
  function r() {
    s31 = /* @__PURE__ */ new WeakMap();
  }
  return { has: e, get: t, remove: n, update: i, dispose: r };
}
function ox(s31, e) {
  return s31.groupOrder !== e.groupOrder ? s31.groupOrder - e.groupOrder : s31.renderOrder !== e.renderOrder ? s31.renderOrder - e.renderOrder : s31.material.id !== e.material.id ? s31.material.id - e.material.id : s31.z !== e.z ? s31.z - e.z : s31.id - e.id;
}
function nd(s31, e) {
  return s31.groupOrder !== e.groupOrder ? s31.groupOrder - e.groupOrder : s31.renderOrder !== e.renderOrder ? s31.renderOrder - e.renderOrder : s31.z !== e.z ? e.z - s31.z : s31.id - e.id;
}
function id() {
  let s31 = [], e = 0, t = [], n = [], i = [];
  function r() {
    e = 0, t.length = 0, n.length = 0, i.length = 0;
  }
  function o(p, u, d, g, x, m) {
    let f = s31[e];
    return f === void 0 ? (f = { id: p.id, object: p, geometry: u, material: d, groupOrder: g, renderOrder: p.renderOrder, z: x, group: m },
 s31[e] = f) : (f.id = p.id, f.object = p, f.geometry = u, f.material = d, f.groupOrder = g, f.renderOrder = p.renderOrder, f.z = x, f.group = m),
 e++, f;
  }
  function a(p, u, d, g, x, m) {
    let f = o(p, u, d, g, x, m);
    d.transmission > 0 ? n.push(f) : d.transparent === true ? i.push(f) : t.push(f);
  }
  function l(p, u, d, g, x, m) {
    let f = o(p, u, d, g, x, m);
    d.transmission > 0 ? n.unshift(f) : d.transparent === true ? i.unshift(f) : t.unshift(f);
  }
  function c(p, u) {
    t.length > 1 && t.sort(p || ox), n.length > 1 && n.sort(u || nd), i.length > 1 && i.sort(u || nd);
  }
  function h() {
    for (let p = e, u = s31.length; p < u; p++) {
      let d = s31[p];
      if (d.id === null) break;
      d.id = null, d.object = null, d.geometry = null, d.material = null, d.group = null;
    }
  }
  return { opaque: t, transmissive: n, transparent: i, init: r, push: a, unshift: l, finish: h, sort: c };
}
function ax() {
  let s31 = /* @__PURE__ */ new WeakMap();
  function e(n, i) {
    let r = s31.get(n), o;
    return r === void 0 ? (o = new id(), s31.set(n, [o])) : i >= r.length ? (o = new id(), r.push(o)) : o = r[i], o;
  }
  function t() {
    s31 = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: t };
}
function cx() {
  let s31 = {};
  return { get: function(e) {
    if (s31[e.id] !== void 0) return s31[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { direction: new P(), color: new ye() };
        break;
      case "SpotLight":
        t = { position: new P(), direction: new P(), color: new ye(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        t = { position: new P(), color: new ye(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        t = { direction: new P(), skyColor: new ye(), groundColor: new ye() };
        break;
      case "RectAreaLight":
        t = { color: new ye(), position: new P(), halfWidth: new P(), halfHeight: new P() };
        break;
    }
    return s31[e.id] = t, t;
  } };
}
function lx() {
  let s31 = {};
  return { get: function(e) {
    if (s31[e.id] !== void 0) return s31[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ee() };
        break;
      case "SpotLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ee() };
        break;
      case "PointLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ee(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return s31[e.id] = t, t;
  } };
}
var hx = 0;
function ux(s31, e) {
  return (e.castShadow ? 2 : 0) - (s31.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (s31.map ? 1 : 0);
}
function dx(s31) {
  let e = new cx(), t = lx(), n = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1,
 numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [],
 directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [],
 spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [],
 hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let c = 0; c < 9; c++) n.probe.push(new P());
  let i = new P(), r = new ut(), o = new ut();
  function a(c) {
    let h = 0, p = 0, u = 0;
    for (let E = 0; E < 9; E++) n.probe[E].set(0, 0, 0);
    let d = 0, g = 0, x = 0, m = 0, f = 0, _ = 0, M = 0, y = 0, b = 0, v = 0, w = 0;
    c.sort(ux);
    for (let E = 0, S = c.length; E < S; E++) {
      let I = c[E], L = I.color, U = I.intensity, F = I.distance, B = I.shadow && I.shadow.map ? I.shadow.map.texture : null;
      if (I.isAmbientLight) h += L.r * U, p += L.g * U, u += L.b * U;
      else if (I.isLightProbe) {
        for (let k = 0; k < 9; k++) n.probe[k].addScaledVector(I.sh.coefficients[k], U);
        w++;
      } else if (I.isDirectionalLight) {
        let k = e.get(I);
        if (k.color.copy(I.color).multiplyScalar(I.intensity), I.castShadow) {
          let q = I.shadow, G = t.get(I);
          G.shadowIntensity = q.intensity, G.shadowBias = q.bias, G.shadowNormalBias = q.normalBias, G.shadowRadius = q.radius, G.shadowMapSize = q.mapSize,
 n.directionalShadow[d] = G, n.directionalShadowMap[d] = B, n.directionalShadowMatrix[d] = I.shadow.matrix, _++;
        }
        n.directional[d] = k, d++;
      } else if (I.isSpotLight) {
        let k = e.get(I);
        k.position.setFromMatrixPosition(I.matrixWorld), k.color.copy(L).multiplyScalar(U), k.distance = F, k.coneCos = Math.cos(I.angle), k.penumbraCos = Math.cos(I.angle * (1 - I.penumbra)),
 k.decay = I.decay, n.spot[x] = k;
        let q = I.shadow;
        if (I.map && (n.spotLightMap[b] = I.map, b++, q.updateMatrices(I), I.castShadow && v++), n.spotLightMatrix[x] = q.matrix, I.castShadow) {

          let G = t.get(I);
          G.shadowIntensity = q.intensity, G.shadowBias = q.bias, G.shadowNormalBias = q.normalBias, G.shadowRadius = q.radius, G.shadowMapSize = q.mapSize,
 n.spotShadow[x] = G, n.spotShadowMap[x] = B, y++;
        }
        x++;
      } else if (I.isRectAreaLight) {
        let k = e.get(I);
        k.color.copy(L).multiplyScalar(U), k.halfWidth.set(I.width * 0.5, 0, 0), k.halfHeight.set(0, I.height * 0.5, 0), n.rectArea[m] = k, m++;
      } else if (I.isPointLight) {
        let k = e.get(I);
        if (k.color.copy(I.color).multiplyScalar(I.intensity), k.distance = I.distance, k.decay = I.decay, I.castShadow) {
          let q = I.shadow, G = t.get(I);
          G.shadowIntensity = q.intensity, G.shadowBias = q.bias, G.shadowNormalBias = q.normalBias, G.shadowRadius = q.radius, G.shadowMapSize = q.mapSize,
 G.shadowCameraNear = q.camera.near, G.shadowCameraFar = q.camera.far, n.pointShadow[g] = G, n.pointShadowMap[g] = B, n.pointShadowMatrix[g] = I.shadow.matrix,
 M++;
        }
        n.point[g] = k, g++;
      } else if (I.isHemisphereLight) {
        let k = e.get(I);
        k.skyColor.copy(I.color).multiplyScalar(U), k.groundColor.copy(I.groundColor).multiplyScalar(U), n.hemi[f] = k, f++;
      }
    }
    m > 0 && (s31.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = Me.LTC_FLOAT_1, n.rectAreaLTC2 = Me.LTC_FLOAT_2) : (n.rectAreaLTC1 = Me.LTC_HALF_1,
 n.rectAreaLTC2 = Me.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = p, n.ambient[2] = u;
    let A = n.hash;
    (A.directionalLength !== d || A.pointLength !== g || A.spotLength !== x || A.rectAreaLength !== m || A.hemiLength !== f || A.numDirectionalShadows !== _ || A.numPointShadows !== M || A.numSpotShadows !== y || A.numSpotMaps !== b || A.numLightProbes !== w) && (n.directional.length = d,
 n.spot.length = x, n.rectArea.length = m, n.point.length = g, n.hemi.length = f, n.directionalShadow.length = _, n.directionalShadowMap.length = _,
 n.pointShadow.length = M, n.pointShadowMap.length = M, n.spotShadow.length = y, n.spotShadowMap.length = y, n.directionalShadowMatrix.length = _,
 n.pointShadowMatrix.length = M, n.spotLightMatrix.length = y + b - v, n.spotLightMap.length = b, n.numSpotLightShadowsWithMaps = v, n.numLightProbes = w,
 A.directionalLength = d, A.pointLength = g, A.spotLength = x, A.rectAreaLength = m, A.hemiLength = f, A.numDirectionalShadows = _, A.numPointShadows = M,
 A.numSpotShadows = y, A.numSpotMaps = b, A.numLightProbes = w, n.version = hx++);
  }
  function l(c, h) {
    let p = 0, u = 0, d = 0, g = 0, x = 0, m = h.matrixWorldInverse;
    for (let f = 0, _ = c.length; f < _; f++) {
      let M = c[f];
      if (M.isDirectionalLight) {
        let y = n.directional[p];
        y.direction.setFromMatrixPosition(M.matrixWorld), i.setFromMatrixPosition(M.target.matrixWorld), y.direction.sub(i), y.direction.transformDirection(m),
 p++;
      } else if (M.isSpotLight) {
        let y = n.spot[d];
        y.position.setFromMatrixPosition(M.matrixWorld), y.position.applyMatrix4(m), y.direction.setFromMatrixPosition(M.matrixWorld), i.setFromMatrixPosition(M.target.matrixWorld),
 y.direction.sub(i), y.direction.transformDirection(m), d++;
      } else if (M.isRectAreaLight) {
        let y = n.rectArea[g];
        y.position.setFromMatrixPosition(M.matrixWorld), y.position.applyMatrix4(m), o.identity(), r.copy(M.matrixWorld), r.premultiply(m), o.extractRotation(r),
 y.halfWidth.set(M.width * 0.5, 0, 0), y.halfHeight.set(0, M.height * 0.5, 0), y.halfWidth.applyMatrix4(o), y.halfHeight.applyMatrix4(o), g++;
      } else if (M.isPointLight) {
        let y = n.point[u];
        y.position.setFromMatrixPosition(M.matrixWorld), y.position.applyMatrix4(m), u++;
      } else if (M.isHemisphereLight) {
        let y = n.hemi[x];
        y.direction.setFromMatrixPosition(M.matrixWorld), y.direction.transformDirection(m), x++;
      }
    }
  }
  return { setup: a, setupView: l, state: n };
}
function sd(s31) {
  let e = new dx(s31), t = [], n = [];
  function i(h) {
    c.camera = h, t.length = 0, n.length = 0;
  }
  function r(h) {
    t.push(h);
  }
  function o(h) {
    n.push(h);
  }
  function a() {
    e.setup(t);
  }
  function l(h) {
    e.setupView(t, h);
  }
  let c = { lightsArray: t, shadowsArray: n, camera: null, lights: e, transmissionRenderTarget: {} };
  return { init: i, state: c, setupLights: a, setupLightsView: l, pushLight: r, pushShadow: o };
}
function fx(s31) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(i, r = 0) {
    let o = e.get(i), a;
    return o === void 0 ? (a = new sd(s31), e.set(i, [a])) : r >= o.length ? (a = new sd(s31), o.push(a)) : a = o[r], a;
  }
  function n() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: n };
}
var px = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, mx = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function gx(s31, e, t) {
  let n = new Es(), i = new ee(), r = new ee(), o = new mt(), a = new Jo({ depthPacking: _u }), l = new Ko(), c = {}, h = t.maxTextureSize, p = {
 [Tn]: Dt, [Dt]: Tn, [vt]: vt }, u = new Pt({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new ee() },
 radius: { value: 4 } }, vertexShader: px, fragmentShader: mx }), d = u.clone();
  d.defines.HORIZONTAL_PASS = 1;
  let g = new at();
  g.setAttribute("position", new xt(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let x = new N(g, u), m = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = pl;
  let f = this.type;
  this.render = function(v, w, A) {
    if (m.enabled === false || m.autoUpdate === false && m.needsUpdate === false || v.length === 0) return;
    let E = s31.getRenderTarget(), S = s31.getActiveCubeFace(), I = s31.getActiveMipmapLevel(), L = s31.state;
    L.setBlending(In), L.buffers.depth.getReversed() === true ? L.buffers.color.setClear(0, 0, 0, 0) : L.buffers.color.setClear(1, 1, 1, 1),
 L.buffers.depth.setTest(true), L.setScissorTest(false);
    let U = f !== Gn && this.type === Gn, F = f === Gn && this.type !== Gn;
    for (let B = 0, k = v.length; B < k; B++) {
      let q = v[B], G = q.shadow;
      if (G === void 0) {
        console.warn("THREE.WebGLShadowMap:", q, "has no shadow.");
        continue;
      }
      if (G.autoUpdate === false && G.needsUpdate === false) continue;
      i.copy(G.mapSize);
      let ie = G.getFrameExtents();
      if (i.multiply(ie), r.copy(G.mapSize), (i.x > h || i.y > h) && (i.x > h && (r.x = Math.floor(h / ie.x), i.x = r.x * ie.x, G.mapSize.x = r.x),
 i.y > h && (r.y = Math.floor(h / ie.y), i.y = r.y * ie.y, G.mapSize.y = r.y)), G.map === null || U === true || F === true) {
        let oe = this.type !== Gn ? { minFilter: en, magFilter: en } : {};
        G.map !== null && G.map.dispose(), G.map = new qt(i.x, i.y, oe), G.map.texture.name = q.name + ".shadowMap", G.camera.updateProjectionMatrix();
      }
      s31.setRenderTarget(G.map), s31.clear();
      let W = G.getViewportCount();
      for (let oe = 0; oe < W; oe++) {
        let pe = G.getViewport(oe);
        o.set(r.x * pe.x, r.y * pe.y, r.x * pe.z, r.y * pe.w), L.viewport(o), G.updateMatrices(q, oe), n = G.getFrustum(), y(w, A, G.camera,
 q, this.type);
      }
      G.isPointLightShadow !== true && this.type === Gn && _(G, A), G.needsUpdate = false;
    }
    f = this.type, m.needsUpdate = false, s31.setRenderTarget(E, S, I);
  };
  function _(v, w) {
    let A = e.update(x);
    u.defines.VSM_SAMPLES !== v.blurSamples && (u.defines.VSM_SAMPLES = v.blurSamples, d.defines.VSM_SAMPLES = v.blurSamples, u.needsUpdate = true,
 d.needsUpdate = true), v.mapPass === null && (v.mapPass = new qt(i.x, i.y)), u.uniforms.shadow_pass.value = v.map.texture, u.uniforms.resolution.value = v.mapSize,
 u.uniforms.radius.value = v.radius, s31.setRenderTarget(v.mapPass), s31.clear(), s31.renderBufferDirect(w, null, A, u, x, null), d.uniforms.shadow_pass.value = v.mapPass.texture,
 d.uniforms.resolution.value = v.mapSize, d.uniforms.radius.value = v.radius, s31.setRenderTarget(v.map), s31.clear(), s31.renderBufferDirect(w,
 null, A, d, x, null);
  }
  function M(v, w, A, E) {
    let S = null, I = A.isPointLight === true ? v.customDistanceMaterial : v.customDepthMaterial;
    if (I !== void 0) S = I;
    else if (S = A.isPointLight === true ? l : a, s31.localClippingEnabled && w.clipShadows === true && Array.isArray(w.clippingPlanes) && w.clippingPlanes.length !== 0 || w.displacementMap && w.displacementScale !== 0 || w.alphaMap && w.alphaTest > 0 || w.map && w.alphaTest > 0 || w.alphaToCoverage === true) {

      let L = S.uuid, U = w.uuid, F = c[L];
      F === void 0 && (F = {}, c[L] = F);
      let B = F[U];
      B === void 0 && (B = S.clone(), F[U] = B, w.addEventListener("dispose", b)), S = B;
    }
    if (S.visible = w.visible, S.wireframe = w.wireframe, E === Gn ? S.side = w.shadowSide !== null ? w.shadowSide : w.side : S.side = w.shadowSide !== null ? w.shadowSide : p[w.side],
 S.alphaMap = w.alphaMap, S.alphaTest = w.alphaToCoverage === true ? 0.5 : w.alphaTest, S.map = w.map, S.clipShadows = w.clipShadows, S.clippingPlanes = w.clippingPlanes,
 S.clipIntersection = w.clipIntersection, S.displacementMap = w.displacementMap, S.displacementScale = w.displacementScale, S.displacementBias = w.displacementBias,
 S.wireframeLinewidth = w.wireframeLinewidth, S.linewidth = w.linewidth, A.isPointLight === true && S.isMeshDistanceMaterial === true) {
      let L = s31.properties.get(S);
      L.light = A;
    }
    return S;
  }
  function y(v, w, A, E, S) {
    if (v.visible === false) return;
    if (v.layers.test(w.layers) && (v.isMesh || v.isLine || v.isPoints) && (v.castShadow || v.receiveShadow && S === Gn) && (!v.frustumCulled || n.intersectsObject(v))) {

      v.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse, v.matrixWorld);
      let U = e.update(v), F = v.material;
      if (Array.isArray(F)) {
        let B = U.groups;
        for (let k = 0, q = B.length; k < q; k++) {
          let G = B[k], ie = F[G.materialIndex];
          if (ie && ie.visible) {
            let W = M(v, ie, E, S);
            v.onBeforeShadow(s31, v, w, A, U, W, G), s31.renderBufferDirect(A, null, U, W, v, G), v.onAfterShadow(s31, v, w, A, U, W, G);
          }
        }
      } else if (F.visible) {
        let B = M(v, F, E, S);
        v.onBeforeShadow(s31, v, w, A, U, B, null), s31.renderBufferDirect(A, null, U, B, v, null), v.onAfterShadow(s31, v, w, A, U, B, null);
      }
    }
    let L = v.children;
    for (let U = 0, F = L.length; U < F; U++) y(L[U], w, A, E, S);
  }
  function b(v) {
    v.target.removeEventListener("dispose", b);
    for (let A in c) {
      let E = c[A], S = v.target.uuid;
      S in E && (E[S].dispose(), delete E[S]);
    }
  }
}
var xx = { [ha]: ua, [da]: ma, [fa]: ga, [Pi]: pa, [ua]: ha, [ma]: da, [ga]: fa, [pa]: Pi };
function _x(s31, e) {
  function t() {
    let H = false, de = new mt(), _e = null, Te = new mt(0, 0, 0, 0);
    return { setMask: function(he) {
      _e !== he && !H && (s31.colorMask(he, he, he, he), _e = he);
    }, setLocked: function(he) {
      H = he;
    }, setClear: function(he, ne, Ie, Ze, Mt) {
      Mt === true && (he *= Ze, ne *= Ze, Ie *= Ze), de.set(he, ne, Ie, Ze), Te.equals(de) === false && (s31.clearColor(he, ne, Ie, Ze), Te.copy(de));
    }, reset: function() {
      H = false, _e = null, Te.set(-1, 0, 0, 0);
    } };
  }
  function n() {
    let H = false, de = false, _e = null, Te = null, he = null;
    return { setReversed: function(ne) {
      if (de !== ne) {
        let Ie = e.get("EXT_clip_control");
        ne ? Ie.clipControlEXT(Ie.LOWER_LEFT_EXT, Ie.ZERO_TO_ONE_EXT) : Ie.clipControlEXT(Ie.LOWER_LEFT_EXT, Ie.NEGATIVE_ONE_TO_ONE_EXT), de = ne;
        let Ze = he;
        he = null, this.setClear(Ze);
      }
    }, getReversed: function() {
      return de;
    }, setTest: function(ne) {
      ne ? se(s31.DEPTH_TEST) : ge(s31.DEPTH_TEST);
    }, setMask: function(ne) {
      _e !== ne && !H && (s31.depthMask(ne), _e = ne);
    }, setFunc: function(ne) {
      if (de && (ne = xx[ne]), Te !== ne) {
        switch (ne) {
          case ha:
            s31.depthFunc(s31.NEVER);
            break;
          case ua:
            s31.depthFunc(s31.ALWAYS);
            break;
          case da:
            s31.depthFunc(s31.LESS);
            break;
          case Pi:
            s31.depthFunc(s31.LEQUAL);
            break;
          case fa:
            s31.depthFunc(s31.EQUAL);
            break;
          case pa:
            s31.depthFunc(s31.GEQUAL);
            break;
          case ma:
            s31.depthFunc(s31.GREATER);
            break;
          case ga:
            s31.depthFunc(s31.NOTEQUAL);
            break;
          default:
            s31.depthFunc(s31.LEQUAL);
        }
        Te = ne;
      }
    }, setLocked: function(ne) {
      H = ne;
    }, setClear: function(ne) {
      he !== ne && (de && (ne = 1 - ne), s31.clearDepth(ne), he = ne);
    }, reset: function() {
      H = false, _e = null, Te = null, he = null, de = false;
    } };
  }
  function i() {
    let H = false, de = null, _e = null, Te = null, he = null, ne = null, Ie = null, Ze = null, Mt = null;
    return { setTest: function(ft) {
      H || (ft ? se(s31.STENCIL_TEST) : ge(s31.STENCIL_TEST));
    }, setMask: function(ft) {
      de !== ft && !H && (s31.stencilMask(ft), de = ft);
    }, setFunc: function(ft, Wn, Un) {
      (_e !== ft || Te !== Wn || he !== Un) && (s31.stencilFunc(ft, Wn, Un), _e = ft, Te = Wn, he = Un);
    }, setOp: function(ft, Wn, Un) {
      (ne !== ft || Ie !== Wn || Ze !== Un) && (s31.stencilOp(ft, Wn, Un), ne = ft, Ie = Wn, Ze = Un);
    }, setLocked: function(ft) {
      H = ft;
    }, setClear: function(ft) {
      Mt !== ft && (s31.clearStencil(ft), Mt = ft);
    }, reset: function() {
      H = false, de = null, _e = null, Te = null, he = null, ne = null, Ie = null, Ze = null, Mt = null;
    } };
  }
  let r = new t(), o = new n(), a = new i(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), h = {}, p = {}, u = /* @__PURE__ */ new WeakMap(),
 d = [], g = null, x = false, m = null, f = null, _ = null, M = null, y = null, b = null, v = null, w = new ye(0, 0, 0), A = 0, E = false, S = null,
 I = null, L = null, U = null, F = null, B = s31.getParameter(s31.MAX_COMBINED_TEXTURE_IMAGE_UNITS), k = false, q = 0, G = s31.getParameter(s31.VERSION);
  G.indexOf("WebGL") !== -1 ? (q = parseFloat(/^WebGL (\d)/.exec(G)[1]), k = q >= 1) : G.indexOf("OpenGL ES") !== -1 && (q = parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),
 k = q >= 2);
  let ie = null, W = {}, oe = s31.getParameter(s31.SCISSOR_BOX), pe = s31.getParameter(s31.VIEWPORT), Fe = new mt().fromArray(oe), Be = new mt().fromArray(pe);
  function Ge(H, de, _e, Te) {
    let he = new Uint8Array(4), ne = s31.createTexture();
    s31.bindTexture(H, ne), s31.texParameteri(H, s31.TEXTURE_MIN_FILTER, s31.NEAREST), s31.texParameteri(H, s31.TEXTURE_MAG_FILTER, s31.NEAREST);
    for (let Ie = 0; Ie < _e; Ie++) H === s31.TEXTURE_3D || H === s31.TEXTURE_2D_ARRAY ? s31.texImage3D(de, 0, s31.RGBA, 1, 1, Te, 0, s31.RGBA,
 s31.UNSIGNED_BYTE, he) : s31.texImage2D(de + Ie, 0, s31.RGBA, 1, 1, 0, s31.RGBA, s31.UNSIGNED_BYTE, he);
    return ne;
  }
  let Z = {};
  Z[s31.TEXTURE_2D] = Ge(s31.TEXTURE_2D, s31.TEXTURE_2D, 1), Z[s31.TEXTURE_CUBE_MAP] = Ge(s31.TEXTURE_CUBE_MAP, s31.TEXTURE_CUBE_MAP_POSITIVE_X,
 6), Z[s31.TEXTURE_2D_ARRAY] = Ge(s31.TEXTURE_2D_ARRAY, s31.TEXTURE_2D_ARRAY, 1, 1), Z[s31.TEXTURE_3D] = Ge(s31.TEXTURE_3D, s31.TEXTURE_3D, 1,
 1), r.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), se(s31.DEPTH_TEST), o.setFunc(Pi), $(false), j(dl), se(s31.CULL_FACE), K(In);
  function se(H) {
    h[H] !== true && (s31.enable(H), h[H] = true);
  }
  function ge(H) {
    h[H] !== false && (s31.disable(H), h[H] = false);
  }
  function Le(H, de) {
    return p[H] !== de ? (s31.bindFramebuffer(H, de), p[H] = de, H === s31.DRAW_FRAMEBUFFER && (p[s31.FRAMEBUFFER] = de), H === s31.FRAMEBUFFER && (p[s31.DRAW_FRAMEBUFFER] = de),
 true) : false;
  }
  function we(H, de) {
    let _e = d, Te = false;
    if (H) {
      _e = u.get(de), _e === void 0 && (_e = [], u.set(de, _e));
      let he = H.textures;
      if (_e.length !== he.length || _e[0] !== s31.COLOR_ATTACHMENT0) {
        for (let ne = 0, Ie = he.length; ne < Ie; ne++) _e[ne] = s31.COLOR_ATTACHMENT0 + ne;
        _e.length = he.length, Te = true;
      }
    } else _e[0] !== s31.BACK && (_e[0] = s31.BACK, Te = true);
    Te && s31.drawBuffers(_e);
  }
  function ke(H) {
    return g !== H ? (s31.useProgram(H), g = H, true) : false;
  }
  let lt = { [fi]: s31.FUNC_ADD, [Kh]: s31.FUNC_SUBTRACT, [jh]: s31.FUNC_REVERSE_SUBTRACT };
  lt[Qh] = s31.MIN, lt[eu] = s31.MAX;
  let D = { [tu]: s31.ZERO, [nu]: s31.ONE, [iu]: s31.SRC_COLOR, [Io]: s31.SRC_ALPHA, [lu]: s31.SRC_ALPHA_SATURATE, [au]: s31.DST_COLOR, [ru]: s31.DST_ALPHA,
 [su]: s31.ONE_MINUS_SRC_COLOR, [Do]: s31.ONE_MINUS_SRC_ALPHA, [cu]: s31.ONE_MINUS_DST_COLOR, [ou]: s31.ONE_MINUS_DST_ALPHA, [hu]: s31.CONSTANT_COLOR,
 [uu]: s31.ONE_MINUS_CONSTANT_COLOR, [du]: s31.CONSTANT_ALPHA, [fu]: s31.ONE_MINUS_CONSTANT_ALPHA };
  function K(H, de, _e, Te, he, ne, Ie, Ze, Mt, ft) {
    if (H === In) {
      x === true && (ge(s31.BLEND), x = false);
      return;
    }
    if (x === false && (se(s31.BLEND), x = true), H !== Jh) {
      if (H !== m || ft !== E) {
        if ((f !== fi || y !== fi) && (s31.blendEquation(s31.FUNC_ADD), f = fi, y = fi), ft) switch (H) {
          case Fn:
            s31.blendFuncSeparate(s31.ONE, s31.ONE_MINUS_SRC_ALPHA, s31.ONE, s31.ONE_MINUS_SRC_ALPHA);
            break;
          case ct:
            s31.blendFunc(s31.ONE, s31.ONE);
            break;
          case ml:
            s31.blendFuncSeparate(s31.ZERO, s31.ONE_MINUS_SRC_COLOR, s31.ZERO, s31.ONE);
            break;
          case gl:
            s31.blendFuncSeparate(s31.DST_COLOR, s31.ONE_MINUS_SRC_ALPHA, s31.ZERO, s31.ONE);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", H);
            break;
        }
        else switch (H) {
          case Fn:
            s31.blendFuncSeparate(s31.SRC_ALPHA, s31.ONE_MINUS_SRC_ALPHA, s31.ONE, s31.ONE_MINUS_SRC_ALPHA);
            break;
          case ct:
            s31.blendFuncSeparate(s31.SRC_ALPHA, s31.ONE, s31.ONE, s31.ONE);
            break;
          case ml:
            console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case gl:
            console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", H);
            break;
        }
        _ = null, M = null, b = null, v = null, w.set(0, 0, 0), A = 0, m = H, E = ft;
      }
      return;
    }
    he = he || de, ne = ne || _e, Ie = Ie || Te, (de !== f || he !== y) && (s31.blendEquationSeparate(lt[de], lt[he]), f = de, y = he), (_e !== _ || Te !== M || ne !== b || Ie !== v) && (s31.blendFuncSeparate(D[_e],
 D[Te], D[ne], D[Ie]), _ = _e, M = Te, b = ne, v = Ie), (Ze.equals(w) === false || Mt !== A) && (s31.blendColor(Ze.r, Ze.g, Ze.b, Mt), w.copy(Ze),
 A = Mt), m = H, E = false;
  }
  function te(H, de) {
    H.side === vt ? ge(s31.CULL_FACE) : se(s31.CULL_FACE);
    let _e = H.side === Dt;
    de && (_e = !_e), $(_e), H.blending === Fn && H.transparent === false ? K(In) : K(H.blending, H.blendEquation, H.blendSrc, H.blendDst, H.blendEquationAlpha,
 H.blendSrcAlpha, H.blendDstAlpha, H.blendColor, H.blendAlpha, H.premultipliedAlpha), o.setFunc(H.depthFunc), o.setTest(H.depthTest), o.setMask(H.depthWrite),
 r.setMask(H.colorWrite);
    let Te = H.stencilWrite;
    a.setTest(Te), Te && (a.setMask(H.stencilWriteMask), a.setFunc(H.stencilFunc, H.stencilRef, H.stencilFuncMask), a.setOp(H.stencilFail, H.stencilZFail,
 H.stencilZPass)), ae(H.polygonOffset, H.polygonOffsetFactor, H.polygonOffsetUnits), H.alphaToCoverage === true ? se(s31.SAMPLE_ALPHA_TO_COVERAGE) : ge(s31.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function $(H) {
    S !== H && (H ? s31.frontFace(s31.CW) : s31.frontFace(s31.CCW), S = H);
  }
  function j(H) {
    H !== $h ? (se(s31.CULL_FACE), H !== I && (H === dl ? s31.cullFace(s31.BACK) : H === Zh ? s31.cullFace(s31.FRONT) : s31.cullFace(s31.FRONT_AND_BACK))) : ge(s31.CULL_FACE),
 I = H;
  }
  function ce(H) {
    H !== L && (k && s31.lineWidth(H), L = H);
  }
  function ae(H, de, _e) {
    H ? (se(s31.POLYGON_OFFSET_FILL), (U !== de || F !== _e) && (s31.polygonOffset(de, _e), U = de, F = _e)) : ge(s31.POLYGON_OFFSET_FILL);
  }
  function xe(H) {
    H ? se(s31.SCISSOR_TEST) : ge(s31.SCISSOR_TEST);
  }
  function $e(H) {
    H === void 0 && (H = s31.TEXTURE0 + B - 1), ie !== H && (s31.activeTexture(H), ie = H);
  }
  function qe(H, de, _e) {
    _e === void 0 && (ie === null ? _e = s31.TEXTURE0 + B - 1 : _e = ie);
    let Te = W[_e];
    Te === void 0 && (Te = { type: void 0, texture: void 0 }, W[_e] = Te), (Te.type !== H || Te.texture !== de) && (ie !== _e && (s31.activeTexture(_e),
 ie = _e), s31.bindTexture(H, de || Z[H]), Te.type = H, Te.texture = de);
  }
  function C() {
    let H = W[ie];
    H !== void 0 && H.type !== void 0 && (s31.bindTexture(H.type, null), H.type = void 0, H.texture = void 0);
  }
  function T() {
    try {
      s31.compressedTexImage2D(...arguments);
    } catch (H) {
      console.error("THREE.WebGLState:", H);
    }
  }
  function V() {
    try {
      s31.compressedTexImage3D(...arguments);
    } catch (H) {
      console.error("THREE.WebGLState:", H);
    }
  }
  function J() {
    try {
      s31.texSubImage2D(...arguments);
    } catch (H) {
      console.error("THREE.WebGLState:", H);
    }
  }
  function re() {
    try {
      s31.texSubImage3D(...arguments);
    } catch (H) {
      console.error("THREE.WebGLState:", H);
    }
  }
  function Q() {
    try {
      s31.compressedTexSubImage2D(...arguments);
    } catch (H) {
      console.error("THREE.WebGLState:", H);
    }
  }
  function De() {
    try {
      s31.compressedTexSubImage3D(...arguments);
    } catch (H) {
      console.error("THREE.WebGLState:", H);
    }
  }
  function me() {
    try {
      s31.texStorage2D(...arguments);
    } catch (H) {
      console.error("THREE.WebGLState:", H);
    }
  }
  function Ce() {
    try {
      s31.texStorage3D(...arguments);
    } catch (H) {
      console.error("THREE.WebGLState:", H);
    }
  }
  function Pe() {
    try {
      s31.texImage2D(...arguments);
    } catch (H) {
      console.error("THREE.WebGLState:", H);
    }
  }
  function le() {
    try {
      s31.texImage3D(...arguments);
    } catch (H) {
      console.error("THREE.WebGLState:", H);
    }
  }
  function Se(H) {
    Fe.equals(H) === false && (s31.scissor(H.x, H.y, H.z, H.w), Fe.copy(H));
  }
  function Ve(H) {
    Be.equals(H) === false && (s31.viewport(H.x, H.y, H.z, H.w), Be.copy(H));
  }
  function Ue(H, de) {
    let _e = c.get(de);
    _e === void 0 && (_e = /* @__PURE__ */ new WeakMap(), c.set(de, _e));
    let Te = _e.get(H);
    Te === void 0 && (Te = s31.getUniformBlockIndex(de, H.name), _e.set(H, Te));
  }
  function ve(H, de) {
    let Te = c.get(de).get(H);
    l.get(de) !== Te && (s31.uniformBlockBinding(de, Te, H.__bindingPointIndex), l.set(de, Te));
  }
  function je() {
    s31.disable(s31.BLEND), s31.disable(s31.CULL_FACE), s31.disable(s31.DEPTH_TEST), s31.disable(s31.POLYGON_OFFSET_FILL), s31.disable(s31.SCISSOR_TEST),
 s31.disable(s31.STENCIL_TEST), s31.disable(s31.SAMPLE_ALPHA_TO_COVERAGE), s31.blendEquation(s31.FUNC_ADD), s31.blendFunc(s31.ONE, s31.ZERO),
 s31.blendFuncSeparate(s31.ONE, s31.ZERO, s31.ONE, s31.ZERO), s31.blendColor(0, 0, 0, 0), s31.colorMask(true, true, true, true), s31.clearColor(0,
 0, 0, 0), s31.depthMask(true), s31.depthFunc(s31.LESS), o.setReversed(false), s31.clearDepth(1), s31.stencilMask(4294967295), s31.stencilFunc(s31.ALWAYS,
 0, 4294967295), s31.stencilOp(s31.KEEP, s31.KEEP, s31.KEEP), s31.clearStencil(0), s31.cullFace(s31.BACK), s31.frontFace(s31.CCW), s31.polygonOffset(0,
 0), s31.activeTexture(s31.TEXTURE0), s31.bindFramebuffer(s31.FRAMEBUFFER, null), s31.bindFramebuffer(s31.DRAW_FRAMEBUFFER, null), s31.bindFramebuffer(s31.READ_FRAMEBUFFER,
 null), s31.useProgram(null), s31.lineWidth(1), s31.scissor(0, 0, s31.canvas.width, s31.canvas.height), s31.viewport(0, 0, s31.canvas.width,
 s31.canvas.height), h = {}, ie = null, W = {}, p = {}, u = /* @__PURE__ */ new WeakMap(), d = [], g = null, x = false, m = null, f = null, _ = null,
 M = null, y = null, b = null, v = null, w = new ye(0, 0, 0), A = 0, E = false, S = null, I = null, L = null, U = null, F = null, Fe.set(0, 0,
 s31.canvas.width, s31.canvas.height), Be.set(0, 0, s31.canvas.width, s31.canvas.height), r.reset(), o.reset(), a.reset();
  }
  return { buffers: { color: r, depth: o, stencil: a }, enable: se, disable: ge, bindFramebuffer: Le, drawBuffers: we, useProgram: ke, setBlending: K,
 setMaterial: te, setFlipSided: $, setCullFace: j, setLineWidth: ce, setPolygonOffset: ae, setScissorTest: xe, activeTexture: $e, bindTexture: qe,
 unbindTexture: C, compressedTexImage2D: T, compressedTexImage3D: V, texImage2D: Pe, texImage3D: le, updateUBOMapping: Ue, uniformBlockBinding: ve,
 texStorage2D: me, texStorage3D: Ce, texSubImage2D: J, texSubImage3D: re, compressedTexSubImage2D: Q, compressedTexSubImage3D: De, scissor: Se,
 viewport: Ve, reset: je };
}
function yx(s31, e, t, n, i, r, o) {
  let a = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent),
 c = new ee(), h = /* @__PURE__ */ new WeakMap(), p, u = /* @__PURE__ */ new WeakMap(), d = false;
  try {
    d = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(C, T) {
    return d ? new OffscreenCanvas(C, T) : ur("canvas");
  }
  function x(C, T, V) {
    let J = 1, re = qe(C);
    if ((re.width > V || re.height > V) && (J = V / Math.max(re.width, re.height)), J < 1) if (typeof HTMLImageElement < "u" && C instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && C instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && C instanceof ImageBitmap || typeof VideoFrame < "u" && C instanceof VideoFrame) {

      let Q = Math.floor(J * re.width), De = Math.floor(J * re.height);
      p === void 0 && (p = g(Q, De));
      let me = T ? g(Q, De) : p;
      return me.width = Q, me.height = De, me.getContext("2d").drawImage(C, 0, 0, Q, De), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + re.width + "x" + re.height + ") to (" + Q + "x" + De + ")."),
 me;
    } else return "data" in C && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + re.width + "x" + re.height + ")."),
 C;
    return C;
  }
  function m(C) {
    return C.generateMipmaps;
  }
  function f(C) {
    s31.generateMipmap(C);
  }
  function _(C) {
    return C.isWebGLCubeRenderTarget ? s31.TEXTURE_CUBE_MAP : C.isWebGL3DRenderTarget ? s31.TEXTURE_3D : C.isWebGLArrayRenderTarget || C.isCompressedArrayTexture ? s31.TEXTURE_2D_ARRAY : s31.TEXTURE_2D;
  }
  function M(C, T, V, J, re = false) {
    if (C !== null) {
      if (s31[C] !== void 0) return s31[C];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + C + "'");
    }
    let Q = T;
    if (T === s31.RED && (V === s31.FLOAT && (Q = s31.R32F), V === s31.HALF_FLOAT && (Q = s31.R16F), V === s31.UNSIGNED_BYTE && (Q = s31.R8)),
 T === s31.RED_INTEGER && (V === s31.UNSIGNED_BYTE && (Q = s31.R8UI), V === s31.UNSIGNED_SHORT && (Q = s31.R16UI), V === s31.UNSIGNED_INT && (Q = s31.R32UI),
 V === s31.BYTE && (Q = s31.R8I), V === s31.SHORT && (Q = s31.R16I), V === s31.INT && (Q = s31.R32I)), T === s31.RG && (V === s31.FLOAT && (Q = s31.RG32F),
 V === s31.HALF_FLOAT && (Q = s31.RG16F), V === s31.UNSIGNED_BYTE && (Q = s31.RG8)), T === s31.RG_INTEGER && (V === s31.UNSIGNED_BYTE && (Q = s31.RG8UI),
 V === s31.UNSIGNED_SHORT && (Q = s31.RG16UI), V === s31.UNSIGNED_INT && (Q = s31.RG32UI), V === s31.BYTE && (Q = s31.RG8I), V === s31.SHORT && (Q = s31.RG16I),
 V === s31.INT && (Q = s31.RG32I)), T === s31.RGB_INTEGER && (V === s31.UNSIGNED_BYTE && (Q = s31.RGB8UI), V === s31.UNSIGNED_SHORT && (Q = s31.RGB16UI),
 V === s31.UNSIGNED_INT && (Q = s31.RGB32UI), V === s31.BYTE && (Q = s31.RGB8I), V === s31.SHORT && (Q = s31.RGB16I), V === s31.INT && (Q = s31.RGB32I)),
 T === s31.RGBA_INTEGER && (V === s31.UNSIGNED_BYTE && (Q = s31.RGBA8UI), V === s31.UNSIGNED_SHORT && (Q = s31.RGBA16UI), V === s31.UNSIGNED_INT && (Q = s31.RGBA32UI),
 V === s31.BYTE && (Q = s31.RGBA8I), V === s31.SHORT && (Q = s31.RGBA16I), V === s31.INT && (Q = s31.RGBA32I)), T === s31.RGB && (V === s31.UNSIGNED_INT_5_9_9_9_REV && (Q = s31.RGB9_E5),
 V === s31.UNSIGNED_INT_10F_11F_11F_REV && (Q = s31.R11F_G11F_B10F)), T === s31.RGBA) {
      let De = re ? lr : rt.getTransfer(J);
      V === s31.FLOAT && (Q = s31.RGBA32F), V === s31.HALF_FLOAT && (Q = s31.RGBA16F), V === s31.UNSIGNED_BYTE && (Q = De === dt ? s31.SRGB8_ALPHA8 : s31.RGBA8),
 V === s31.UNSIGNED_SHORT_4_4_4_4 && (Q = s31.RGBA4), V === s31.UNSIGNED_SHORT_5_5_5_1 && (Q = s31.RGB5_A1);
    }
    return (Q === s31.R16F || Q === s31.R32F || Q === s31.RG16F || Q === s31.RG32F || Q === s31.RGBA16F || Q === s31.RGBA32F) && e.get("EXT_color_buffer_float"),
 Q;
  }
  function y(C, T) {
    let V;
    return C ? T === null || T === yi || T === Ds ? V = s31.DEPTH24_STENCIL8 : T === Ln ? V = s31.DEPTH32F_STENCIL8 : T === Is && (V = s31.DEPTH24_STENCIL8,
 console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : T === null || T === yi || T === Ds ? V = s31.DEPTH_COMPONENT24 : T === Ln ? V = s31.DEPTH_COMPONENT32F : T === Is && (V = s31.DEPTH_COMPONENT16),
 V;
  }
  function b(C, T) {
    return m(C) === true || C.isFramebufferTexture && C.minFilter !== en && C.minFilter !== wn ? Math.log2(Math.max(T.width, T.height)) + 1 : C.mipmaps !== void 0 && C.mipmaps.length > 0 ? C.mipmaps.length : C.isCompressedTexture && Array.isArray(C.image) ? T.mipmaps.length : 1;
  }
  function v(C) {
    let T = C.target;
    T.removeEventListener("dispose", v), A(T), T.isVideoTexture && h.delete(T);
  }
  function w(C) {
    let T = C.target;
    T.removeEventListener("dispose", w), S(T);
  }
  function A(C) {
    let T = n.get(C);
    if (T.__webglInit === void 0) return;
    let V = C.source, J = u.get(V);
    if (J) {
      let re = J[T.__cacheKey];
      re.usedTimes--, re.usedTimes === 0 && E(C), Object.keys(J).length === 0 && u.delete(V);
    }
    n.remove(C);
  }
  function E(C) {
    let T = n.get(C);
    s31.deleteTexture(T.__webglTexture);
    let V = C.source, J = u.get(V);
    delete J[T.__cacheKey], o.memory.textures--;
  }
  function S(C) {
    let T = n.get(C);
    if (C.depthTexture && (C.depthTexture.dispose(), n.remove(C.depthTexture)), C.isWebGLCubeRenderTarget) for (let J = 0; J < 6; J++) {
      if (Array.isArray(T.__webglFramebuffer[J])) for (let re = 0; re < T.__webglFramebuffer[J].length; re++) s31.deleteFramebuffer(T.__webglFramebuffer[J][re]);
      else s31.deleteFramebuffer(T.__webglFramebuffer[J]);
      T.__webglDepthbuffer && s31.deleteRenderbuffer(T.__webglDepthbuffer[J]);
    }
    else {
      if (Array.isArray(T.__webglFramebuffer)) for (let J = 0; J < T.__webglFramebuffer.length; J++) s31.deleteFramebuffer(T.__webglFramebuffer[J]);
      else s31.deleteFramebuffer(T.__webglFramebuffer);
      if (T.__webglDepthbuffer && s31.deleteRenderbuffer(T.__webglDepthbuffer), T.__webglMultisampledFramebuffer && s31.deleteFramebuffer(T.__webglMultisampledFramebuffer),
 T.__webglColorRenderbuffer) for (let J = 0; J < T.__webglColorRenderbuffer.length; J++) T.__webglColorRenderbuffer[J] && s31.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);
      T.__webglDepthRenderbuffer && s31.deleteRenderbuffer(T.__webglDepthRenderbuffer);
    }
    let V = C.textures;
    for (let J = 0, re = V.length; J < re; J++) {
      let Q = n.get(V[J]);
      Q.__webglTexture && (s31.deleteTexture(Q.__webglTexture), o.memory.textures--), n.remove(V[J]);
    }
    n.remove(C);
  }
  let I = 0;
  function L() {
    I = 0;
  }
  function U() {
    let C = I;
    return C >= i.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + C + " texture units while this GPU supports only " + i.maxTextures),
 I += 1, C;
  }
  function F(C) {
    let T = [];
    return T.push(C.wrapS), T.push(C.wrapT), T.push(C.wrapR || 0), T.push(C.magFilter), T.push(C.minFilter), T.push(C.anisotropy), T.push(C.internalFormat),
 T.push(C.format), T.push(C.type), T.push(C.generateMipmaps), T.push(C.premultiplyAlpha), T.push(C.flipY), T.push(C.unpackAlignment), T.push(C.colorSpace),
 T.join();
  }
  function B(C, T) {
    let V = n.get(C);
    if (C.isVideoTexture && xe(C), C.isRenderTargetTexture === false && C.isExternalTexture !== true && C.version > 0 && V.__version !== C.version) {

      let J = C.image;
      if (J === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (J.complete === false) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        Z(V, C, T);
        return;
      }
    } else C.isExternalTexture && (V.__webglTexture = C.sourceTexture ? C.sourceTexture : null);
    t.bindTexture(s31.TEXTURE_2D, V.__webglTexture, s31.TEXTURE0 + T);
  }
  function k(C, T) {
    let V = n.get(C);
    if (C.isRenderTargetTexture === false && C.version > 0 && V.__version !== C.version) {
      Z(V, C, T);
      return;
    }
    t.bindTexture(s31.TEXTURE_2D_ARRAY, V.__webglTexture, s31.TEXTURE0 + T);
  }
  function q(C, T) {
    let V = n.get(C);
    if (C.isRenderTargetTexture === false && C.version > 0 && V.__version !== C.version) {
      Z(V, C, T);
      return;
    }
    t.bindTexture(s31.TEXTURE_3D, V.__webglTexture, s31.TEXTURE0 + T);
  }
  function G(C, T) {
    let V = n.get(C);
    if (C.version > 0 && V.__version !== C.version) {
      se(V, C, T);
      return;
    }
    t.bindTexture(s31.TEXTURE_CUBE_MAP, V.__webglTexture, s31.TEXTURE0 + T);
  }
  let ie = { [Hn]: s31.REPEAT, [Qt]: s31.CLAMP_TO_EDGE, [Lo]: s31.MIRRORED_REPEAT }, W = { [en]: s31.NEAREST, [gu]: s31.NEAREST_MIPMAP_NEAREST,
 [zr]: s31.NEAREST_MIPMAP_LINEAR, [wn]: s31.LINEAR, [Ta]: s31.LINEAR_MIPMAP_NEAREST, [_i]: s31.LINEAR_MIPMAP_LINEAR }, oe = { [Mu]: s31.NEVER,
 [wu]: s31.ALWAYS, [vu]: s31.LESS, [Rl]: s31.LEQUAL, [Eu]: s31.EQUAL, [Tu]: s31.GEQUAL, [Su]: s31.GREATER, [bu]: s31.NOTEQUAL };
  function pe(C, T) {
    if (T.type === Ln && e.has("OES_texture_float_linear") === false && (T.magFilter === wn || T.magFilter === Ta || T.magFilter === zr || T.magFilter === _i || T.minFilter === wn || T.minFilter === Ta || T.minFilter === zr || T.minFilter === _i) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),
 s31.texParameteri(C, s31.TEXTURE_WRAP_S, ie[T.wrapS]), s31.texParameteri(C, s31.TEXTURE_WRAP_T, ie[T.wrapT]), (C === s31.TEXTURE_3D || C === s31.TEXTURE_2D_ARRAY) && s31.texParameteri(C,
 s31.TEXTURE_WRAP_R, ie[T.wrapR]), s31.texParameteri(C, s31.TEXTURE_MAG_FILTER, W[T.magFilter]), s31.texParameteri(C, s31.TEXTURE_MIN_FILTER,
 W[T.minFilter]), T.compareFunction && (s31.texParameteri(C, s31.TEXTURE_COMPARE_MODE, s31.COMPARE_REF_TO_TEXTURE), s31.texParameteri(C, s31.TEXTURE_COMPARE_FUNC,
 oe[T.compareFunction])), e.has("EXT_texture_filter_anisotropic") === true) {
      if (T.magFilter === en || T.minFilter !== zr && T.minFilter !== _i || T.type === Ln && e.has("OES_texture_float_linear") === false) return;
      if (T.anisotropy > 1 || n.get(T).__currentAnisotropy) {
        let V = e.get("EXT_texture_filter_anisotropic");
        s31.texParameterf(C, V.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(T.anisotropy, i.getMaxAnisotropy())), n.get(T).__currentAnisotropy = T.anisotropy;
      }
    }
  }
  function Fe(C, T) {
    let V = false;
    C.__webglInit === void 0 && (C.__webglInit = true, T.addEventListener("dispose", v));
    let J = T.source, re = u.get(J);
    re === void 0 && (re = {}, u.set(J, re));
    let Q = F(T);
    if (Q !== C.__cacheKey) {
      re[Q] === void 0 && (re[Q] = { texture: s31.createTexture(), usedTimes: 0 }, o.memory.textures++, V = true), re[Q].usedTimes++;
      let De = re[C.__cacheKey];
      De !== void 0 && (re[C.__cacheKey].usedTimes--, De.usedTimes === 0 && E(T)), C.__cacheKey = Q, C.__webglTexture = re[Q].texture;
    }
    return V;
  }
  function Be(C, T, V) {
    return Math.floor(Math.floor(C / V) / T);
  }
  function Ge(C, T, V, J) {
    let Q = C.updateRanges;
    if (Q.length === 0) t.texSubImage2D(s31.TEXTURE_2D, 0, 0, 0, T.width, T.height, V, J, T.data);
    else {
      Q.sort((le, Se) => le.start - Se.start);
      let De = 0;
      for (let le = 1; le < Q.length; le++) {
        let Se = Q[De], Ve = Q[le], Ue = Se.start + Se.count, ve = Be(Ve.start, T.width, 4), je = Be(Se.start, T.width, 4);
        Ve.start <= Ue + 1 && ve === je && Be(Ve.start + Ve.count - 1, T.width, 4) === ve ? Se.count = Math.max(Se.count, Ve.start + Ve.count - Se.start) : (++De,
 Q[De] = Ve);
      }
      Q.length = De + 1;
      let me = s31.getParameter(s31.UNPACK_ROW_LENGTH), Ce = s31.getParameter(s31.UNPACK_SKIP_PIXELS), Pe = s31.getParameter(s31.UNPACK_SKIP_ROWS);
      s31.pixelStorei(s31.UNPACK_ROW_LENGTH, T.width);
      for (let le = 0, Se = Q.length; le < Se; le++) {
        let Ve = Q[le], Ue = Math.floor(Ve.start / 4), ve = Math.ceil(Ve.count / 4), je = Ue % T.width, H = Math.floor(Ue / T.width), de = ve,
 _e = 1;
        s31.pixelStorei(s31.UNPACK_SKIP_PIXELS, je), s31.pixelStorei(s31.UNPACK_SKIP_ROWS, H), t.texSubImage2D(s31.TEXTURE_2D, 0, je, H, de,
 _e, V, J, T.data);
      }
      C.clearUpdateRanges(), s31.pixelStorei(s31.UNPACK_ROW_LENGTH, me), s31.pixelStorei(s31.UNPACK_SKIP_PIXELS, Ce), s31.pixelStorei(s31.UNPACK_SKIP_ROWS,
 Pe);
    }
  }
  function Z(C, T, V) {
    let J = s31.TEXTURE_2D;
    (T.isDataArrayTexture || T.isCompressedArrayTexture) && (J = s31.TEXTURE_2D_ARRAY), T.isData3DTexture && (J = s31.TEXTURE_3D);
    let re = Fe(C, T), Q = T.source;
    t.bindTexture(J, C.__webglTexture, s31.TEXTURE0 + V);
    let De = n.get(Q);
    if (Q.version !== De.__version || re === true) {
      t.activeTexture(s31.TEXTURE0 + V);
      let me = rt.getPrimaries(rt.workingColorSpace), Ce = T.colorSpace === si ? null : rt.getPrimaries(T.colorSpace), Pe = T.colorSpace === si || me === Ce ? s31.NONE : s31.BROWSER_DEFAULT_WEBGL;
      s31.pixelStorei(s31.UNPACK_FLIP_Y_WEBGL, T.flipY), s31.pixelStorei(s31.UNPACK_PREMULTIPLY_ALPHA_WEBGL, T.premultiplyAlpha), s31.pixelStorei(s31.UNPACK_ALIGNMENT,
 T.unpackAlignment), s31.pixelStorei(s31.UNPACK_COLORSPACE_CONVERSION_WEBGL, Pe);
      let le = x(T.image, false, i.maxTextureSize);
      le = $e(T, le);
      let Se = r.convert(T.format, T.colorSpace), Ve = r.convert(T.type), Ue = M(T.internalFormat, Se, Ve, T.colorSpace, T.isVideoTexture);
      pe(J, T);
      let ve, je = T.mipmaps, H = T.isVideoTexture !== true, de = De.__version === void 0 || re === true, _e = Q.dataReady, Te = b(T, le);
      if (T.isDepthTexture) Ue = y(T.format === Ls, T.type), de && (H ? t.texStorage2D(s31.TEXTURE_2D, 1, Ue, le.width, le.height) : t.texImage2D(s31.TEXTURE_2D,
 0, Ue, le.width, le.height, 0, Se, Ve, null));
      else if (T.isDataTexture) if (je.length > 0) {
        H && de && t.texStorage2D(s31.TEXTURE_2D, Te, Ue, je[0].width, je[0].height);
        for (let he = 0, ne = je.length; he < ne; he++) ve = je[he], H ? _e && t.texSubImage2D(s31.TEXTURE_2D, he, 0, 0, ve.width, ve.height,
 Se, Ve, ve.data) : t.texImage2D(s31.TEXTURE_2D, he, Ue, ve.width, ve.height, 0, Se, Ve, ve.data);
        T.generateMipmaps = false;
      } else H ? (de && t.texStorage2D(s31.TEXTURE_2D, Te, Ue, le.width, le.height), _e && Ge(T, le, Se, Ve)) : t.texImage2D(s31.TEXTURE_2D,
 0, Ue, le.width, le.height, 0, Se, Ve, le.data);
      else if (T.isCompressedTexture) if (T.isCompressedArrayTexture) {
        H && de && t.texStorage3D(s31.TEXTURE_2D_ARRAY, Te, Ue, je[0].width, je[0].height, le.depth);
        for (let he = 0, ne = je.length; he < ne; he++) if (ve = je[he], T.format !== xn) if (Se !== null) if (H) {
          if (_e) if (T.layerUpdates.size > 0) {
            let Ie = Nl(ve.width, ve.height, T.format, T.type);
            for (let Ze of T.layerUpdates) {
              let Mt = ve.data.subarray(Ze * Ie / ve.data.BYTES_PER_ELEMENT, (Ze + 1) * Ie / ve.data.BYTES_PER_ELEMENT);
              t.compressedTexSubImage3D(s31.TEXTURE_2D_ARRAY, he, 0, 0, Ze, ve.width, ve.height, 1, Se, Mt);
            }
            T.clearLayerUpdates();
          } else t.compressedTexSubImage3D(s31.TEXTURE_2D_ARRAY, he, 0, 0, 0, ve.width, ve.height, le.depth, Se, ve.data);
        } else t.compressedTexImage3D(s31.TEXTURE_2D_ARRAY, he, Ue, ve.width, ve.height, le.depth, 0, ve.data, 0, 0);
        else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else H ? _e && t.texSubImage3D(s31.TEXTURE_2D_ARRAY, he, 0, 0, 0, ve.width, ve.height, le.depth, Se, Ve, ve.data) : t.texImage3D(s31.TEXTURE_2D_ARRAY,
 he, Ue, ve.width, ve.height, le.depth, 0, Se, Ve, ve.data);
      } else {
        H && de && t.texStorage2D(s31.TEXTURE_2D, Te, Ue, je[0].width, je[0].height);
        for (let he = 0, ne = je.length; he < ne; he++) ve = je[he], T.format !== xn ? Se !== null ? H ? _e && t.compressedTexSubImage2D(s31.TEXTURE_2D,
 he, 0, 0, ve.width, ve.height, Se, ve.data) : t.compressedTexImage2D(s31.TEXTURE_2D, he, Ue, ve.width, ve.height, 0, ve.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : H ? _e && t.texSubImage2D(s31.TEXTURE_2D,
 he, 0, 0, ve.width, ve.height, Se, Ve, ve.data) : t.texImage2D(s31.TEXTURE_2D, he, Ue, ve.width, ve.height, 0, Se, Ve, ve.data);
      }
      else if (T.isDataArrayTexture) if (H) {
        if (de && t.texStorage3D(s31.TEXTURE_2D_ARRAY, Te, Ue, le.width, le.height, le.depth), _e) if (T.layerUpdates.size > 0) {
          let he = Nl(le.width, le.height, T.format, T.type);
          for (let ne of T.layerUpdates) {
            let Ie = le.data.subarray(ne * he / le.data.BYTES_PER_ELEMENT, (ne + 1) * he / le.data.BYTES_PER_ELEMENT);
            t.texSubImage3D(s31.TEXTURE_2D_ARRAY, 0, 0, 0, ne, le.width, le.height, 1, Se, Ve, Ie);
          }
          T.clearLayerUpdates();
        } else t.texSubImage3D(s31.TEXTURE_2D_ARRAY, 0, 0, 0, 0, le.width, le.height, le.depth, Se, Ve, le.data);
      } else t.texImage3D(s31.TEXTURE_2D_ARRAY, 0, Ue, le.width, le.height, le.depth, 0, Se, Ve, le.data);
      else if (T.isData3DTexture) H ? (de && t.texStorage3D(s31.TEXTURE_3D, Te, Ue, le.width, le.height, le.depth), _e && t.texSubImage3D(s31.TEXTURE_3D,
 0, 0, 0, 0, le.width, le.height, le.depth, Se, Ve, le.data)) : t.texImage3D(s31.TEXTURE_3D, 0, Ue, le.width, le.height, le.depth, 0, Se, Ve,
 le.data);
      else if (T.isFramebufferTexture) {
        if (de) if (H) t.texStorage2D(s31.TEXTURE_2D, Te, Ue, le.width, le.height);
        else {
          let he = le.width, ne = le.height;
          for (let Ie = 0; Ie < Te; Ie++) t.texImage2D(s31.TEXTURE_2D, Ie, Ue, he, ne, 0, Se, Ve, null), he >>= 1, ne >>= 1;
        }
      } else if (je.length > 0) {
        if (H && de) {
          let he = qe(je[0]);
          t.texStorage2D(s31.TEXTURE_2D, Te, Ue, he.width, he.height);
        }
        for (let he = 0, ne = je.length; he < ne; he++) ve = je[he], H ? _e && t.texSubImage2D(s31.TEXTURE_2D, he, 0, 0, Se, Ve, ve) : t.texImage2D(s31.TEXTURE_2D,
 he, Ue, Se, Ve, ve);
        T.generateMipmaps = false;
      } else if (H) {
        if (de) {
          let he = qe(le);
          t.texStorage2D(s31.TEXTURE_2D, Te, Ue, he.width, he.height);
        }
        _e && t.texSubImage2D(s31.TEXTURE_2D, 0, 0, 0, Se, Ve, le);
      } else t.texImage2D(s31.TEXTURE_2D, 0, Ue, Se, Ve, le);
      m(T) && f(J), De.__version = Q.version, T.onUpdate && T.onUpdate(T);
    }
    C.__version = T.version;
  }
  function se(C, T, V) {
    if (T.image.length !== 6) return;
    let J = Fe(C, T), re = T.source;
    t.bindTexture(s31.TEXTURE_CUBE_MAP, C.__webglTexture, s31.TEXTURE0 + V);
    let Q = n.get(re);
    if (re.version !== Q.__version || J === true) {
      t.activeTexture(s31.TEXTURE0 + V);
      let De = rt.getPrimaries(rt.workingColorSpace), me = T.colorSpace === si ? null : rt.getPrimaries(T.colorSpace), Ce = T.colorSpace === si || De === me ? s31.NONE : s31.BROWSER_DEFAULT_WEBGL;
      s31.pixelStorei(s31.UNPACK_FLIP_Y_WEBGL, T.flipY), s31.pixelStorei(s31.UNPACK_PREMULTIPLY_ALPHA_WEBGL, T.premultiplyAlpha), s31.pixelStorei(s31.UNPACK_ALIGNMENT,
 T.unpackAlignment), s31.pixelStorei(s31.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ce);
      let Pe = T.isCompressedTexture || T.image[0].isCompressedTexture, le = T.image[0] && T.image[0].isDataTexture, Se = [];
      for (let ne = 0; ne < 6; ne++) !Pe && !le ? Se[ne] = x(T.image[ne], true, i.maxCubemapSize) : Se[ne] = le ? T.image[ne].image : T.image[ne],
 Se[ne] = $e(T, Se[ne]);
      let Ve = Se[0], Ue = r.convert(T.format, T.colorSpace), ve = r.convert(T.type), je = M(T.internalFormat, Ue, ve, T.colorSpace), H = T.isVideoTexture !== true,
 de = Q.__version === void 0 || J === true, _e = re.dataReady, Te = b(T, Ve);
      pe(s31.TEXTURE_CUBE_MAP, T);
      let he;
      if (Pe) {
        H && de && t.texStorage2D(s31.TEXTURE_CUBE_MAP, Te, je, Ve.width, Ve.height);
        for (let ne = 0; ne < 6; ne++) {
          he = Se[ne].mipmaps;
          for (let Ie = 0; Ie < he.length; Ie++) {
            let Ze = he[Ie];
            T.format !== xn ? Ue !== null ? H ? _e && t.compressedTexSubImage2D(s31.TEXTURE_CUBE_MAP_POSITIVE_X + ne, Ie, 0, 0, Ze.width, Ze.height,
 Ue, Ze.data) : t.compressedTexImage2D(s31.TEXTURE_CUBE_MAP_POSITIVE_X + ne, Ie, je, Ze.width, Ze.height, 0, Ze.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : H ? _e && t.texSubImage2D(s31.TEXTURE_CUBE_MAP_POSITIVE_X + ne,
 Ie, 0, 0, Ze.width, Ze.height, Ue, ve, Ze.data) : t.texImage2D(s31.TEXTURE_CUBE_MAP_POSITIVE_X + ne, Ie, je, Ze.width, Ze.height, 0, Ue, ve,
 Ze.data);
          }
        }
      } else {
        if (he = T.mipmaps, H && de) {
          he.length > 0 && Te++;
          let ne = qe(Se[0]);
          t.texStorage2D(s31.TEXTURE_CUBE_MAP, Te, je, ne.width, ne.height);
        }
        for (let ne = 0; ne < 6; ne++) if (le) {
          H ? _e && t.texSubImage2D(s31.TEXTURE_CUBE_MAP_POSITIVE_X + ne, 0, 0, 0, Se[ne].width, Se[ne].height, Ue, ve, Se[ne].data) : t.texImage2D(s31.TEXTURE_CUBE_MAP_POSITIVE_X + ne,
 0, je, Se[ne].width, Se[ne].height, 0, Ue, ve, Se[ne].data);
          for (let Ie = 0; Ie < he.length; Ie++) {
            let Mt = he[Ie].image[ne].image;
            H ? _e && t.texSubImage2D(s31.TEXTURE_CUBE_MAP_POSITIVE_X + ne, Ie + 1, 0, 0, Mt.width, Mt.height, Ue, ve, Mt.data) : t.texImage2D(s31.TEXTURE_CUBE_MAP_POSITIVE_X + ne,
 Ie + 1, je, Mt.width, Mt.height, 0, Ue, ve, Mt.data);
          }
        } else {
          H ? _e && t.texSubImage2D(s31.TEXTURE_CUBE_MAP_POSITIVE_X + ne, 0, 0, 0, Ue, ve, Se[ne]) : t.texImage2D(s31.TEXTURE_CUBE_MAP_POSITIVE_X + ne,
 0, je, Ue, ve, Se[ne]);
          for (let Ie = 0; Ie < he.length; Ie++) {
            let Ze = he[Ie];
            H ? _e && t.texSubImage2D(s31.TEXTURE_CUBE_MAP_POSITIVE_X + ne, Ie + 1, 0, 0, Ue, ve, Ze.image[ne]) : t.texImage2D(s31.TEXTURE_CUBE_MAP_POSITIVE_X + ne,
 Ie + 1, je, Ue, ve, Ze.image[ne]);
          }
        }
      }
      m(T) && f(s31.TEXTURE_CUBE_MAP), Q.__version = re.version, T.onUpdate && T.onUpdate(T);
    }
    C.__version = T.version;
  }
  function ge(C, T, V, J, re, Q) {
    let De = r.convert(V.format, V.colorSpace), me = r.convert(V.type), Ce = M(V.internalFormat, De, me, V.colorSpace), Pe = n.get(T), le = n.get(V);
    if (le.__renderTarget = T, !Pe.__hasExternalTextures) {
      let Se = Math.max(1, T.width >> Q), Ve = Math.max(1, T.height >> Q);
      re === s31.TEXTURE_3D || re === s31.TEXTURE_2D_ARRAY ? t.texImage3D(re, Q, Ce, Se, Ve, T.depth, 0, De, me, null) : t.texImage2D(re, Q,
 Ce, Se, Ve, 0, De, me, null);
    }
    t.bindFramebuffer(s31.FRAMEBUFFER, C), ae(T) ? a.framebufferTexture2DMultisampleEXT(s31.FRAMEBUFFER, J, re, le.__webglTexture, 0, ce(T)) : (re === s31.TEXTURE_2D || re >= s31.TEXTURE_CUBE_MAP_POSITIVE_X && re <= s31.TEXTURE_CUBE_MAP_NEGATIVE_Z) && s31.framebufferTexture2D(s31.FRAMEBUFFER,
 J, re, le.__webglTexture, Q), t.bindFramebuffer(s31.FRAMEBUFFER, null);
  }
  function Le(C, T, V) {
    if (s31.bindRenderbuffer(s31.RENDERBUFFER, C), T.depthBuffer) {
      let J = T.depthTexture, re = J && J.isDepthTexture ? J.type : null, Q = y(T.stencilBuffer, re), De = T.stencilBuffer ? s31.DEPTH_STENCIL_ATTACHMENT : s31.DEPTH_ATTACHMENT,
 me = ce(T);
      ae(T) ? a.renderbufferStorageMultisampleEXT(s31.RENDERBUFFER, me, Q, T.width, T.height) : V ? s31.renderbufferStorageMultisample(s31.RENDERBUFFER,
 me, Q, T.width, T.height) : s31.renderbufferStorage(s31.RENDERBUFFER, Q, T.width, T.height), s31.framebufferRenderbuffer(s31.FRAMEBUFFER, De,
 s31.RENDERBUFFER, C);
    } else {
      let J = T.textures;
      for (let re = 0; re < J.length; re++) {
        let Q = J[re], De = r.convert(Q.format, Q.colorSpace), me = r.convert(Q.type), Ce = M(Q.internalFormat, De, me, Q.colorSpace), Pe = ce(T);
        V && ae(T) === false ? s31.renderbufferStorageMultisample(s31.RENDERBUFFER, Pe, Ce, T.width, T.height) : ae(T) ? a.renderbufferStorageMultisampleEXT(s31.RENDERBUFFER,
 Pe, Ce, T.width, T.height) : s31.renderbufferStorage(s31.RENDERBUFFER, Ce, T.width, T.height);
      }
    }
    s31.bindRenderbuffer(s31.RENDERBUFFER, null);
  }
  function we(C, T) {
    if (T && T.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (t.bindFramebuffer(s31.FRAMEBUFFER, C), !(T.depthTexture && T.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    let J = n.get(T.depthTexture);
    J.__renderTarget = T, (!J.__webglTexture || T.depthTexture.image.width !== T.width || T.depthTexture.image.height !== T.height) && (T.depthTexture.image.width = T.width,
 T.depthTexture.image.height = T.height, T.depthTexture.needsUpdate = true), B(T.depthTexture, 0);
    let re = J.__webglTexture, Q = ce(T);
    if (T.depthTexture.format === ps) ae(T) ? a.framebufferTexture2DMultisampleEXT(s31.FRAMEBUFFER, s31.DEPTH_ATTACHMENT, s31.TEXTURE_2D, re,
 0, Q) : s31.framebufferTexture2D(s31.FRAMEBUFFER, s31.DEPTH_ATTACHMENT, s31.TEXTURE_2D, re, 0);
    else if (T.depthTexture.format === Ls) ae(T) ? a.framebufferTexture2DMultisampleEXT(s31.FRAMEBUFFER, s31.DEPTH_STENCIL_ATTACHMENT, s31.TEXTURE_2D,
 re, 0, Q) : s31.framebufferTexture2D(s31.FRAMEBUFFER, s31.DEPTH_STENCIL_ATTACHMENT, s31.TEXTURE_2D, re, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function ke(C) {
    let T = n.get(C), V = C.isWebGLCubeRenderTarget === true;
    if (T.__boundDepthTexture !== C.depthTexture) {
      let J = C.depthTexture;
      if (T.__depthDisposeCallback && T.__depthDisposeCallback(), J) {
        let re = () => {
          delete T.__boundDepthTexture, delete T.__depthDisposeCallback, J.removeEventListener("dispose", re);
        };
        J.addEventListener("dispose", re), T.__depthDisposeCallback = re;
      }
      T.__boundDepthTexture = J;
    }
    if (C.depthTexture && !T.__autoAllocateDepthBuffer) {
      if (V) throw new Error("target.depthTexture not supported in Cube render targets");
      let J = C.texture.mipmaps;
      J && J.length > 0 ? we(T.__webglFramebuffer[0], C) : we(T.__webglFramebuffer, C);
    } else if (V) {
      T.__webglDepthbuffer = [];
      for (let J = 0; J < 6; J++) if (t.bindFramebuffer(s31.FRAMEBUFFER, T.__webglFramebuffer[J]), T.__webglDepthbuffer[J] === void 0) T.__webglDepthbuffer[J] = s31.createRenderbuffer(),
 Le(T.__webglDepthbuffer[J], C, false);
      else {
        let re = C.stencilBuffer ? s31.DEPTH_STENCIL_ATTACHMENT : s31.DEPTH_ATTACHMENT, Q = T.__webglDepthbuffer[J];
        s31.bindRenderbuffer(s31.RENDERBUFFER, Q), s31.framebufferRenderbuffer(s31.FRAMEBUFFER, re, s31.RENDERBUFFER, Q);
      }
    } else {
      let J = C.texture.mipmaps;
      if (J && J.length > 0 ? t.bindFramebuffer(s31.FRAMEBUFFER, T.__webglFramebuffer[0]) : t.bindFramebuffer(s31.FRAMEBUFFER, T.__webglFramebuffer),
 T.__webglDepthbuffer === void 0) T.__webglDepthbuffer = s31.createRenderbuffer(), Le(T.__webglDepthbuffer, C, false);
      else {
        let re = C.stencilBuffer ? s31.DEPTH_STENCIL_ATTACHMENT : s31.DEPTH_ATTACHMENT, Q = T.__webglDepthbuffer;
        s31.bindRenderbuffer(s31.RENDERBUFFER, Q), s31.framebufferRenderbuffer(s31.FRAMEBUFFER, re, s31.RENDERBUFFER, Q);
      }
    }
    t.bindFramebuffer(s31.FRAMEBUFFER, null);
  }
  function lt(C, T, V) {
    let J = n.get(C);
    T !== void 0 && ge(J.__webglFramebuffer, C, C.texture, s31.COLOR_ATTACHMENT0, s31.TEXTURE_2D, 0), V !== void 0 && ke(C);
  }
  function D(C) {
    let T = C.texture, V = n.get(C), J = n.get(T);
    C.addEventListener("dispose", w);
    let re = C.textures, Q = C.isWebGLCubeRenderTarget === true, De = re.length > 1;
    if (De || (J.__webglTexture === void 0 && (J.__webglTexture = s31.createTexture()), J.__version = T.version, o.memory.textures++), Q) {
      V.__webglFramebuffer = [];
      for (let me = 0; me < 6; me++) if (T.mipmaps && T.mipmaps.length > 0) {
        V.__webglFramebuffer[me] = [];
        for (let Ce = 0; Ce < T.mipmaps.length; Ce++) V.__webglFramebuffer[me][Ce] = s31.createFramebuffer();
      } else V.__webglFramebuffer[me] = s31.createFramebuffer();
    } else {
      if (T.mipmaps && T.mipmaps.length > 0) {
        V.__webglFramebuffer = [];
        for (let me = 0; me < T.mipmaps.length; me++) V.__webglFramebuffer[me] = s31.createFramebuffer();
      } else V.__webglFramebuffer = s31.createFramebuffer();
      if (De) for (let me = 0, Ce = re.length; me < Ce; me++) {
        let Pe = n.get(re[me]);
        Pe.__webglTexture === void 0 && (Pe.__webglTexture = s31.createTexture(), o.memory.textures++);
      }
      if (C.samples > 0 && ae(C) === false) {
        V.__webglMultisampledFramebuffer = s31.createFramebuffer(), V.__webglColorRenderbuffer = [], t.bindFramebuffer(s31.FRAMEBUFFER, V.__webglMultisampledFramebuffer);
        for (let me = 0; me < re.length; me++) {
          let Ce = re[me];
          V.__webglColorRenderbuffer[me] = s31.createRenderbuffer(), s31.bindRenderbuffer(s31.RENDERBUFFER, V.__webglColorRenderbuffer[me]);
          let Pe = r.convert(Ce.format, Ce.colorSpace), le = r.convert(Ce.type), Se = M(Ce.internalFormat, Pe, le, Ce.colorSpace, C.isXRRenderTarget === true),
 Ve = ce(C);
          s31.renderbufferStorageMultisample(s31.RENDERBUFFER, Ve, Se, C.width, C.height), s31.framebufferRenderbuffer(s31.FRAMEBUFFER, s31.COLOR_ATTACHMENT0 + me,
 s31.RENDERBUFFER, V.__webglColorRenderbuffer[me]);
        }
        s31.bindRenderbuffer(s31.RENDERBUFFER, null), C.depthBuffer && (V.__webglDepthRenderbuffer = s31.createRenderbuffer(), Le(V.__webglDepthRenderbuffer,
 C, true)), t.bindFramebuffer(s31.FRAMEBUFFER, null);
      }
    }
    if (Q) {
      t.bindTexture(s31.TEXTURE_CUBE_MAP, J.__webglTexture), pe(s31.TEXTURE_CUBE_MAP, T);
      for (let me = 0; me < 6; me++) if (T.mipmaps && T.mipmaps.length > 0) for (let Ce = 0; Ce < T.mipmaps.length; Ce++) ge(V.__webglFramebuffer[me][Ce],
 C, T, s31.COLOR_ATTACHMENT0, s31.TEXTURE_CUBE_MAP_POSITIVE_X + me, Ce);
      else ge(V.__webglFramebuffer[me], C, T, s31.COLOR_ATTACHMENT0, s31.TEXTURE_CUBE_MAP_POSITIVE_X + me, 0);
      m(T) && f(s31.TEXTURE_CUBE_MAP), t.unbindTexture();
    } else if (De) {
      for (let me = 0, Ce = re.length; me < Ce; me++) {
        let Pe = re[me], le = n.get(Pe), Se = s31.TEXTURE_2D;
        (C.isWebGL3DRenderTarget || C.isWebGLArrayRenderTarget) && (Se = C.isWebGL3DRenderTarget ? s31.TEXTURE_3D : s31.TEXTURE_2D_ARRAY), t.bindTexture(Se,
 le.__webglTexture), pe(Se, Pe), ge(V.__webglFramebuffer, C, Pe, s31.COLOR_ATTACHMENT0 + me, Se, 0), m(Pe) && f(Se);
      }
      t.unbindTexture();
    } else {
      let me = s31.TEXTURE_2D;
      if ((C.isWebGL3DRenderTarget || C.isWebGLArrayRenderTarget) && (me = C.isWebGL3DRenderTarget ? s31.TEXTURE_3D : s31.TEXTURE_2D_ARRAY),
 t.bindTexture(me, J.__webglTexture), pe(me, T), T.mipmaps && T.mipmaps.length > 0) for (let Ce = 0; Ce < T.mipmaps.length; Ce++) ge(V.__webglFramebuffer[Ce],
 C, T, s31.COLOR_ATTACHMENT0, me, Ce);
      else ge(V.__webglFramebuffer, C, T, s31.COLOR_ATTACHMENT0, me, 0);
      m(T) && f(me), t.unbindTexture();
    }
    C.depthBuffer && ke(C);
  }
  function K(C) {
    let T = C.textures;
    for (let V = 0, J = T.length; V < J; V++) {
      let re = T[V];
      if (m(re)) {
        let Q = _(C), De = n.get(re).__webglTexture;
        t.bindTexture(Q, De), f(Q), t.unbindTexture();
      }
    }
  }
  let te = [], $ = [];
  function j(C) {
    if (C.samples > 0) {
      if (ae(C) === false) {
        let T = C.textures, V = C.width, J = C.height, re = s31.COLOR_BUFFER_BIT, Q = C.stencilBuffer ? s31.DEPTH_STENCIL_ATTACHMENT : s31.DEPTH_ATTACHMENT,
 De = n.get(C), me = T.length > 1;
        if (me) for (let Pe = 0; Pe < T.length; Pe++) t.bindFramebuffer(s31.FRAMEBUFFER, De.__webglMultisampledFramebuffer), s31.framebufferRenderbuffer(s31.FRAMEBUFFER,
 s31.COLOR_ATTACHMENT0 + Pe, s31.RENDERBUFFER, null), t.bindFramebuffer(s31.FRAMEBUFFER, De.__webglFramebuffer), s31.framebufferTexture2D(s31.DRAW_FRAMEBUFFER,
 s31.COLOR_ATTACHMENT0 + Pe, s31.TEXTURE_2D, null, 0);
        t.bindFramebuffer(s31.READ_FRAMEBUFFER, De.__webglMultisampledFramebuffer);
        let Ce = C.texture.mipmaps;
        Ce && Ce.length > 0 ? t.bindFramebuffer(s31.DRAW_FRAMEBUFFER, De.__webglFramebuffer[0]) : t.bindFramebuffer(s31.DRAW_FRAMEBUFFER, De.__webglFramebuffer);
        for (let Pe = 0; Pe < T.length; Pe++) {
          if (C.resolveDepthBuffer && (C.depthBuffer && (re |= s31.DEPTH_BUFFER_BIT), C.stencilBuffer && C.resolveStencilBuffer && (re |= s31.STENCIL_BUFFER_BIT)),
 me) {
            s31.framebufferRenderbuffer(s31.READ_FRAMEBUFFER, s31.COLOR_ATTACHMENT0, s31.RENDERBUFFER, De.__webglColorRenderbuffer[Pe]);
            let le = n.get(T[Pe]).__webglTexture;
            s31.framebufferTexture2D(s31.DRAW_FRAMEBUFFER, s31.COLOR_ATTACHMENT0, s31.TEXTURE_2D, le, 0);
          }
          s31.blitFramebuffer(0, 0, V, J, 0, 0, V, J, re, s31.NEAREST), l === true && (te.length = 0, $.length = 0, te.push(s31.COLOR_ATTACHMENT0 + Pe),
 C.depthBuffer && C.resolveDepthBuffer === false && (te.push(Q), $.push(Q), s31.invalidateFramebuffer(s31.DRAW_FRAMEBUFFER, $)), s31.invalidateFramebuffer(s31.READ_FRAMEBUFFER,
 te));
        }
        if (t.bindFramebuffer(s31.READ_FRAMEBUFFER, null), t.bindFramebuffer(s31.DRAW_FRAMEBUFFER, null), me) for (let Pe = 0; Pe < T.length;
 Pe++) {
          t.bindFramebuffer(s31.FRAMEBUFFER, De.__webglMultisampledFramebuffer), s31.framebufferRenderbuffer(s31.FRAMEBUFFER, s31.COLOR_ATTACHMENT0 + Pe,
 s31.RENDERBUFFER, De.__webglColorRenderbuffer[Pe]);
          let le = n.get(T[Pe]).__webglTexture;
          t.bindFramebuffer(s31.FRAMEBUFFER, De.__webglFramebuffer), s31.framebufferTexture2D(s31.DRAW_FRAMEBUFFER, s31.COLOR_ATTACHMENT0 + Pe,
 s31.TEXTURE_2D, le, 0);
        }
        t.bindFramebuffer(s31.DRAW_FRAMEBUFFER, De.__webglMultisampledFramebuffer);
      } else if (C.depthBuffer && C.resolveDepthBuffer === false && l) {
        let T = C.stencilBuffer ? s31.DEPTH_STENCIL_ATTACHMENT : s31.DEPTH_ATTACHMENT;
        s31.invalidateFramebuffer(s31.DRAW_FRAMEBUFFER, [T]);
      }
    }
  }
  function ce(C) {
    return Math.min(i.maxSamples, C.samples);
  }
  function ae(C) {
    let T = n.get(C);
    return C.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === true && T.__useRenderToTexture !== false;
  }
  function xe(C) {
    let T = o.render.frame;
    h.get(C) !== T && (h.set(C, T), C.update());
  }
  function $e(C, T) {
    let V = C.colorSpace, J = C.format, re = C.type;
    return C.isCompressedTexture === true || C.isVideoTexture === true || V !== Ii && V !== si && (rt.getTransfer(V) === dt ? (J !== xn || re !== Dn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:",
 V)), T;
  }
  function qe(C) {
    return typeof HTMLImageElement < "u" && C instanceof HTMLImageElement ? (c.width = C.naturalWidth || C.width, c.height = C.naturalHeight || C.height) : typeof VideoFrame < "u" && C instanceof VideoFrame ? (c.width = C.displayWidth,
 c.height = C.displayHeight) : (c.width = C.width, c.height = C.height), c;
  }
  this.allocateTextureUnit = U, this.resetTextureUnits = L, this.setTexture2D = B, this.setTexture2DArray = k, this.setTexture3D = q, this.setTextureCube = G,
 this.rebindTextures = lt, this.setupRenderTarget = D, this.updateRenderTargetMipmap = K, this.updateMultisampleRenderTarget = j, this.setupDepthRenderbuffer = ke,
 this.setupFrameBufferTexture = ge, this.useMultisampledRTT = ae;
}
function Mx(s31, e) {
  function t(n, i = si) {
    let r, o = rt.getTransfer(i);
    if (n === Dn) return s31.UNSIGNED_BYTE;
    if (n === Ra) return s31.UNSIGNED_SHORT_4_4_4_4;
    if (n === Aa) return s31.UNSIGNED_SHORT_5_5_5_1;
    if (n === vl) return s31.UNSIGNED_INT_5_9_9_9_REV;
    if (n === El) return s31.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === yl) return s31.BYTE;
    if (n === Ml) return s31.SHORT;
    if (n === Is) return s31.UNSIGNED_SHORT;
    if (n === wa) return s31.INT;
    if (n === yi) return s31.UNSIGNED_INT;
    if (n === Ln) return s31.FLOAT;
    if (n === gn) return s31.HALF_FLOAT;
    if (n === Sl) return s31.ALPHA;
    if (n === bl) return s31.RGB;
    if (n === xn) return s31.RGBA;
    if (n === ps) return s31.DEPTH_COMPONENT;
    if (n === Ls) return s31.DEPTH_STENCIL;
    if (n === Ca) return s31.RED;
    if (n === Pa) return s31.RED_INTEGER;
    if (n === Tl) return s31.RG;
    if (n === Ia) return s31.RG_INTEGER;
    if (n === Da) return s31.RGBA_INTEGER;
    if (n === Gr || n === kr || n === Vr || n === Wr) if (o === dt) if (r = e.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
      if (n === Gr) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (n === kr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (n === Vr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (n === Wr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (r = e.get("WEBGL_compressed_texture_s3tc"), r !== null) {
      if (n === Gr) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (n === kr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (n === Vr) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (n === Wr) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (n === La || n === Ua || n === Na || n === Fa) if (r = e.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
      if (n === La) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (n === Ua) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (n === Na) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (n === Fa) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (n === Ha || n === Ba || n === Oa) if (r = e.get("WEBGL_compressed_texture_etc"), r !== null) {
      if (n === Ha || n === Ba) return o === dt ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
      if (n === Oa) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
    } else return null;
    if (n === za || n === Ga || n === ka || n === Va || n === Wa || n === Xa || n === Ya || n === qa || n === $a || n === Za || n === Ja || n === Ka || n === ja || n === Qa) if (r = e.get("WEBGL_compressed_texture_astc"),
 r !== null) {
      if (n === za) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (n === Ga) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (n === ka) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (n === Va) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (n === Wa) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (n === Xa) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (n === Ya) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (n === qa) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (n === $a) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (n === Za) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (n === Ja) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (n === Ka) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (n === ja) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (n === Qa) return o === dt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (n === ec || n === tc || n === nc) if (r = e.get("EXT_texture_compression_bptc"), r !== null) {
      if (n === ec) return o === dt ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (n === tc) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (n === nc) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (n === ic || n === sc || n === rc || n === oc) if (r = e.get("EXT_texture_compression_rgtc"), r !== null) {
      if (n === ic) return r.COMPRESSED_RED_RGTC1_EXT;
      if (n === sc) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (n === rc) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (n === oc) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return n === Ds ? s31.UNSIGNED_INT_24_8 : s31[n] !== void 0 ? s31[n] : null;
  }
  return { convert: t };
}
var vx = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Ex = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`, $l = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t) {
    if (this.texture === null) {
      let n = new Er(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      let t = e.cameras[0].viewport, n = new Pt({ vertexShader: vx, fragmentShader: Ex, uniforms: { depthColor: { value: this.texture }, depthWidth: {
 value: t.z }, depthHeight: { value: t.w } } });
      this.mesh = new N(new zn(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}, Zl = class extends jn {
  constructor(e, t) {
    super();
    let n = this, i = null, r = 1, o = null, a = "local-floor", l = 1, c = null, h = null, p = null, u = null, d = null, g = null, x = typeof XRWebGLBinding < "u",
 m = new $l(), f = {}, _ = t.getContextAttributes(), M = null, y = null, b = [], v = [], w = new ee(), A = null, E = new zt();
    E.viewport = new mt();
    let S = new zt();
    S.viewport = new mt();
    let I = [E, S], L = new ca(), U = null, F = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(Z) {
      let se = b[Z];
      return se === void 0 && (se = new ys(), b[Z] = se), se.getTargetRaySpace();
    }, this.getControllerGrip = function(Z) {
      let se = b[Z];
      return se === void 0 && (se = new ys(), b[Z] = se), se.getGripSpace();
    }, this.getHand = function(Z) {
      let se = b[Z];
      return se === void 0 && (se = new ys(), b[Z] = se), se.getHandSpace();
    };
    function B(Z) {
      let se = v.indexOf(Z.inputSource);
      if (se === -1) return;
      let ge = b[se];
      ge !== void 0 && (ge.update(Z.inputSource, Z.frame, c || o), ge.dispatchEvent({ type: Z.type, data: Z.inputSource }));
    }
    function k() {
      i.removeEventListener("select", B), i.removeEventListener("selectstart", B), i.removeEventListener("selectend", B), i.removeEventListener("squeeze",
 B), i.removeEventListener("squeezestart", B), i.removeEventListener("squeezeend", B), i.removeEventListener("end", k), i.removeEventListener("inputsourceschange",
 q);
      for (let Z = 0; Z < b.length; Z++) {
        let se = v[Z];
        se !== null && (v[Z] = null, b[Z].disconnect(se));
      }
      U = null, F = null, m.reset();
      for (let Z in f) delete f[Z];
      e.setRenderTarget(M), d = null, u = null, p = null, i = null, y = null, Ge.stop(), n.isPresenting = false, e.setPixelRatio(A), e.setSize(w.width,
 w.height, false), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(Z) {
      r = Z, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(Z) {
      a = Z, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || o;
    }, this.setReferenceSpace = function(Z) {
      c = Z;
    }, this.getBaseLayer = function() {
      return u !== null ? u : d;
    }, this.getBinding = function() {
      return p === null && x && (p = new XRWebGLBinding(i, t)), p;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return i;
    }, this.setSession = async function(Z) {
      if (i = Z, i !== null) {
        if (M = e.getRenderTarget(), i.addEventListener("select", B), i.addEventListener("selectstart", B), i.addEventListener("selectend", B),
 i.addEventListener("squeeze", B), i.addEventListener("squeezestart", B), i.addEventListener("squeezeend", B), i.addEventListener("end", k),
 i.addEventListener("inputsourceschange", q), _.xrCompatible !== true && await t.makeXRCompatible(), A = e.getPixelRatio(), e.getSize(w), x && "createProjectionLayer" in XRWebGLBinding.prototype) {

          let ge = null, Le = null, we = null;
          _.depth && (we = _.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, ge = _.stencil ? Ls : ps, Le = _.stencil ? Ds : yi);
          let ke = { colorFormat: t.RGBA8, depthFormat: we, scaleFactor: r };
          p = this.getBinding(), u = p.createProjectionLayer(ke), i.updateRenderState({ layers: [u] }), e.setPixelRatio(1), e.setSize(u.textureWidth,
 u.textureHeight, false), y = new qt(u.textureWidth, u.textureHeight, { format: xn, type: Dn, depthTexture: new vr(u.textureWidth, u.textureHeight,
 Le, void 0, void 0, void 0, void 0, void 0, void 0, ge), stencilBuffer: _.stencil, colorSpace: e.outputColorSpace, samples: _.antialias ? 4 : 0,
 resolveDepthBuffer: u.ignoreDepthValues === false, resolveStencilBuffer: u.ignoreDepthValues === false });
        } else {
          let ge = { antialias: _.antialias, alpha: true, depth: _.depth, stencil: _.stencil, framebufferScaleFactor: r };
          d = new XRWebGLLayer(i, t, ge), i.updateRenderState({ baseLayer: d }), e.setPixelRatio(1), e.setSize(d.framebufferWidth, d.framebufferHeight,
 false), y = new qt(d.framebufferWidth, d.framebufferHeight, { format: xn, type: Dn, colorSpace: e.outputColorSpace, stencilBuffer: _.stencil,
 resolveDepthBuffer: d.ignoreDepthValues === false, resolveStencilBuffer: d.ignoreDepthValues === false });
        }
        y.isXRRenderTarget = true, this.setFoveation(l), c = null, o = await i.requestReferenceSpace(a), Ge.setContext(i), Ge.start(), n.isPresenting = true,
 n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (i !== null) return i.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return m.getDepthTexture();
    };
    function q(Z) {
      for (let se = 0; se < Z.removed.length; se++) {
        let ge = Z.removed[se], Le = v.indexOf(ge);
        Le >= 0 && (v[Le] = null, b[Le].disconnect(ge));
      }
      for (let se = 0; se < Z.added.length; se++) {
        let ge = Z.added[se], Le = v.indexOf(ge);
        if (Le === -1) {
          for (let ke = 0; ke < b.length; ke++) if (ke >= v.length) {
            v.push(ge), Le = ke;
            break;
          } else if (v[ke] === null) {
            v[ke] = ge, Le = ke;
            break;
          }
          if (Le === -1) break;
        }
        let we = b[Le];
        we && we.connect(ge);
      }
    }
    let G = new P(), ie = new P();
    function W(Z, se, ge) {
      G.setFromMatrixPosition(se.matrixWorld), ie.setFromMatrixPosition(ge.matrixWorld);
      let Le = G.distanceTo(ie), we = se.projectionMatrix.elements, ke = ge.projectionMatrix.elements, lt = we[14] / (we[10] - 1), D = we[14] / (we[10] + 1),
 K = (we[9] + 1) / we[5], te = (we[9] - 1) / we[5], $ = (we[8] - 1) / we[0], j = (ke[8] + 1) / ke[0], ce = lt * $, ae = lt * j, xe = Le / (-$ + j),
 $e = xe * -$;
      if (se.matrixWorld.decompose(Z.position, Z.quaternion, Z.scale), Z.translateX($e), Z.translateZ(xe), Z.matrixWorld.compose(Z.position,
 Z.quaternion, Z.scale), Z.matrixWorldInverse.copy(Z.matrixWorld).invert(), we[10] === -1) Z.projectionMatrix.copy(se.projectionMatrix), Z.projectionMatrixInverse.copy(se.projectionMatrixInverse);
      else {
        let qe = lt + xe, C = D + xe, T = ce - $e, V = ae + (Le - $e), J = K * D / C * qe, re = te * D / C * qe;
        Z.projectionMatrix.makePerspective(T, V, J, re, qe, C), Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert();
      }
    }
    function oe(Z, se) {
      se === null ? Z.matrixWorld.copy(Z.matrix) : Z.matrixWorld.multiplyMatrices(se.matrixWorld, Z.matrix), Z.matrixWorldInverse.copy(Z.matrixWorld).invert();
    }
    this.updateCamera = function(Z) {
      if (i === null) return;
      let se = Z.near, ge = Z.far;
      m.texture !== null && (m.depthNear > 0 && (se = m.depthNear), m.depthFar > 0 && (ge = m.depthFar)), L.near = S.near = E.near = se, L.far = S.far = E.far = ge,
 (U !== L.near || F !== L.far) && (i.updateRenderState({ depthNear: L.near, depthFar: L.far }), U = L.near, F = L.far), L.layers.mask = Z.layers.mask | 6,
 E.layers.mask = L.layers.mask & 3, S.layers.mask = L.layers.mask & 5;
      let Le = Z.parent, we = L.cameras;
      oe(L, Le);
      for (let ke = 0; ke < we.length; ke++) oe(we[ke], Le);
      we.length === 2 ? W(L, E, S) : L.projectionMatrix.copy(E.projectionMatrix), pe(Z, L, Le);
    };
    function pe(Z, se, ge) {
      ge === null ? Z.matrix.copy(se.matrixWorld) : (Z.matrix.copy(ge.matrixWorld), Z.matrix.invert(), Z.matrix.multiply(se.matrixWorld)), Z.matrix.decompose(Z.position,
 Z.quaternion, Z.scale), Z.updateMatrixWorld(true), Z.projectionMatrix.copy(se.projectionMatrix), Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),
 Z.isPerspectiveCamera && (Z.fov = ms * 2 * Math.atan(1 / Z.projectionMatrix.elements[5]), Z.zoom = 1);
    }
    this.getCamera = function() {
      return L;
    }, this.getFoveation = function() {
      if (!(u === null && d === null)) return l;
    }, this.setFoveation = function(Z) {
      l = Z, u !== null && (u.fixedFoveation = Z), d !== null && d.fixedFoveation !== void 0 && (d.fixedFoveation = Z);
    }, this.hasDepthSensing = function() {
      return m.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return m.getMesh(L);
    }, this.getCameraTexture = function(Z) {
      return f[Z];
    };
    let Fe = null;
    function Be(Z, se) {
      if (h = se.getViewerPose(c || o), g = se, h !== null) {
        let ge = h.views;
        d !== null && (e.setRenderTargetFramebuffer(y, d.framebuffer), e.setRenderTarget(y));
        let Le = false;
        ge.length !== L.cameras.length && (L.cameras.length = 0, Le = true);
        for (let D = 0; D < ge.length; D++) {
          let K = ge[D], te = null;
          if (d !== null) te = d.getViewport(K);
          else {
            let j = p.getViewSubImage(u, K);
            te = j.viewport, D === 0 && (e.setRenderTargetTextures(y, j.colorTexture, j.depthStencilTexture), e.setRenderTarget(y));
          }
          let $ = I[D];
          $ === void 0 && ($ = new zt(), $.layers.enable(D), $.viewport = new mt(), I[D] = $), $.matrix.fromArray(K.transform.matrix), $.matrix.decompose($.position,
 $.quaternion, $.scale), $.projectionMatrix.fromArray(K.projectionMatrix), $.projectionMatrixInverse.copy($.projectionMatrix).invert(), $.viewport.set(te.x,
 te.y, te.width, te.height), D === 0 && (L.matrix.copy($.matrix), L.matrix.decompose(L.position, L.quaternion, L.scale)), Le === true && L.cameras.push($);
        }
        let we = i.enabledFeatures;
        if (we && we.includes("depth-sensing") && i.depthUsage == "gpu-optimized" && x) {
          p = n.getBinding();
          let D = p.getDepthInformation(ge[0]);
          D && D.isValid && D.texture && m.init(D, i.renderState);
        }
        if (we && we.includes("camera-access") && x) {
          e.state.unbindTexture(), p = n.getBinding();
          for (let D = 0; D < ge.length; D++) {
            let K = ge[D].camera;
            if (K) {
              let te = f[K];
              te || (te = new Er(), f[K] = te);
              let $ = p.getCameraImage(K);
              te.sourceTexture = $;
            }
          }
        }
      }
      for (let ge = 0; ge < b.length; ge++) {
        let Le = v[ge], we = b[ge];
        Le !== null && we !== void 0 && we.update(Le, se, c || o);
      }
      Fe && Fe(Z, se), se.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: se }), g = null;
    }
    let Ge = new rd();
    Ge.setAnimationLoop(Be), this.setAnimationLoop = function(Z) {
      Fe = Z;
    }, this.dispose = function() {
    };
  }
}, Gi = new Rn(), Sx = new ut();
function bx(s31, e) {
  function t(m, f) {
    m.matrixAutoUpdate === true && m.updateMatrix(), f.value.copy(m.matrix);
  }
  function n(m, f) {
    f.color.getRGB(m.fogColor.value, Il(s31)), f.isFog ? (m.fogNear.value = f.near, m.fogFar.value = f.far) : f.isFogExp2 && (m.fogDensity.value = f.density);
  }
  function i(m, f, _, M, y) {
    f.isMeshBasicMaterial || f.isMeshLambertMaterial ? r(m, f) : f.isMeshToonMaterial ? (r(m, f), p(m, f)) : f.isMeshPhongMaterial ? (r(m, f),
 h(m, f)) : f.isMeshStandardMaterial ? (r(m, f), u(m, f), f.isMeshPhysicalMaterial && d(m, f, y)) : f.isMeshMatcapMaterial ? (r(m, f), g(m, f)) : f.isMeshDepthMaterial ? r(m,
 f) : f.isMeshDistanceMaterial ? (r(m, f), x(m, f)) : f.isMeshNormalMaterial ? r(m, f) : f.isLineBasicMaterial ? (o(m, f), f.isLineDashedMaterial && a(m,
 f)) : f.isPointsMaterial ? l(m, f, _, M) : f.isSpriteMaterial ? c(m, f) : f.isShadowMaterial ? (m.color.value.copy(f.color), m.opacity.value = f.opacity) : f.isShaderMaterial && (f.uniformsNeedUpdate = false);
  }
  function r(m, f) {
    m.opacity.value = f.opacity, f.color && m.diffuse.value.copy(f.color), f.emissive && m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),
 f.map && (m.map.value = f.map, t(f.map, m.mapTransform)), f.alphaMap && (m.alphaMap.value = f.alphaMap, t(f.alphaMap, m.alphaMapTransform)),
 f.bumpMap && (m.bumpMap.value = f.bumpMap, t(f.bumpMap, m.bumpMapTransform), m.bumpScale.value = f.bumpScale, f.side === Dt && (m.bumpScale.value *= -1)),
 f.normalMap && (m.normalMap.value = f.normalMap, t(f.normalMap, m.normalMapTransform), m.normalScale.value.copy(f.normalScale), f.side === Dt && m.normalScale.value.negate()),
 f.displacementMap && (m.displacementMap.value = f.displacementMap, t(f.displacementMap, m.displacementMapTransform), m.displacementScale.value = f.displacementScale,
 m.displacementBias.value = f.displacementBias), f.emissiveMap && (m.emissiveMap.value = f.emissiveMap, t(f.emissiveMap, m.emissiveMapTransform)),
 f.specularMap && (m.specularMap.value = f.specularMap, t(f.specularMap, m.specularMapTransform)), f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest);
    let _ = e.get(f), M = _.envMap, y = _.envMapRotation;
    M && (m.envMap.value = M, Gi.copy(y), Gi.x *= -1, Gi.y *= -1, Gi.z *= -1, M.isCubeTexture && M.isRenderTargetTexture === false && (Gi.y *= -1,
 Gi.z *= -1), m.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(Gi)), m.flipEnvMap.value = M.isCubeTexture && M.isRenderTargetTexture === false ? -1 : 1,
 m.reflectivity.value = f.reflectivity, m.ior.value = f.ior, m.refractionRatio.value = f.refractionRatio), f.lightMap && (m.lightMap.value = f.lightMap,
 m.lightMapIntensity.value = f.lightMapIntensity, t(f.lightMap, m.lightMapTransform)), f.aoMap && (m.aoMap.value = f.aoMap, m.aoMapIntensity.value = f.aoMapIntensity,
 t(f.aoMap, m.aoMapTransform));
  }
  function o(m, f) {
    m.diffuse.value.copy(f.color), m.opacity.value = f.opacity, f.map && (m.map.value = f.map, t(f.map, m.mapTransform));
  }
  function a(m, f) {
    m.dashSize.value = f.dashSize, m.totalSize.value = f.dashSize + f.gapSize, m.scale.value = f.scale;
  }
  function l(m, f, _, M) {
    m.diffuse.value.copy(f.color), m.opacity.value = f.opacity, m.size.value = f.size * _, m.scale.value = M * 0.5, f.map && (m.map.value = f.map,
 t(f.map, m.uvTransform)), f.alphaMap && (m.alphaMap.value = f.alphaMap, t(f.alphaMap, m.alphaMapTransform)), f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest);
  }
  function c(m, f) {
    m.diffuse.value.copy(f.color), m.opacity.value = f.opacity, m.rotation.value = f.rotation, f.map && (m.map.value = f.map, t(f.map, m.mapTransform)),
 f.alphaMap && (m.alphaMap.value = f.alphaMap, t(f.alphaMap, m.alphaMapTransform)), f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest);
  }
  function h(m, f) {
    m.specular.value.copy(f.specular), m.shininess.value = Math.max(f.shininess, 1e-4);
  }
  function p(m, f) {
    f.gradientMap && (m.gradientMap.value = f.gradientMap);
  }
  function u(m, f) {
    m.metalness.value = f.metalness, f.metalnessMap && (m.metalnessMap.value = f.metalnessMap, t(f.metalnessMap, m.metalnessMapTransform)), m.roughness.value = f.roughness,
 f.roughnessMap && (m.roughnessMap.value = f.roughnessMap, t(f.roughnessMap, m.roughnessMapTransform)), f.envMap && (m.envMapIntensity.value = f.envMapIntensity);
  }
  function d(m, f, _) {
    m.ior.value = f.ior, f.sheen > 0 && (m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen), m.sheenRoughness.value = f.sheenRoughness,
 f.sheenColorMap && (m.sheenColorMap.value = f.sheenColorMap, t(f.sheenColorMap, m.sheenColorMapTransform)), f.sheenRoughnessMap && (m.sheenRoughnessMap.value = f.sheenRoughnessMap,
 t(f.sheenRoughnessMap, m.sheenRoughnessMapTransform))), f.clearcoat > 0 && (m.clearcoat.value = f.clearcoat, m.clearcoatRoughness.value = f.clearcoatRoughness,
 f.clearcoatMap && (m.clearcoatMap.value = f.clearcoatMap, t(f.clearcoatMap, m.clearcoatMapTransform)), f.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = f.clearcoatRoughnessMap,
 t(f.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), f.clearcoatNormalMap && (m.clearcoatNormalMap.value = f.clearcoatNormalMap, t(f.clearcoatNormalMap,
 m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale), f.side === Dt && m.clearcoatNormalScale.value.negate())),
 f.dispersion > 0 && (m.dispersion.value = f.dispersion), f.iridescence > 0 && (m.iridescence.value = f.iridescence, m.iridescenceIOR.value = f.iridescenceIOR,
 m.iridescenceThicknessMinimum.value = f.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = f.iridescenceThicknessRange[1],
 f.iridescenceMap && (m.iridescenceMap.value = f.iridescenceMap, t(f.iridescenceMap, m.iridescenceMapTransform)), f.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = f.iridescenceThicknessMap,
 t(f.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), f.transmission > 0 && (m.transmission.value = f.transmission, m.transmissionSamplerMap.value = _.texture,
 m.transmissionSamplerSize.value.set(_.width, _.height), f.transmissionMap && (m.transmissionMap.value = f.transmissionMap, t(f.transmissionMap,
 m.transmissionMapTransform)), m.thickness.value = f.thickness, f.thicknessMap && (m.thicknessMap.value = f.thicknessMap, t(f.thicknessMap, m.thicknessMapTransform)),
 m.attenuationDistance.value = f.attenuationDistance, m.attenuationColor.value.copy(f.attenuationColor)), f.anisotropy > 0 && (m.anisotropyVector.value.set(f.anisotropy * Math.cos(f.anisotropyRotation),
 f.anisotropy * Math.sin(f.anisotropyRotation)), f.anisotropyMap && (m.anisotropyMap.value = f.anisotropyMap, t(f.anisotropyMap, m.anisotropyMapTransform))),
 m.specularIntensity.value = f.specularIntensity, m.specularColor.value.copy(f.specularColor), f.specularColorMap && (m.specularColorMap.value = f.specularColorMap,
 t(f.specularColorMap, m.specularColorMapTransform)), f.specularIntensityMap && (m.specularIntensityMap.value = f.specularIntensityMap, t(f.specularIntensityMap,
 m.specularIntensityMapTransform));
  }
  function g(m, f) {
    f.matcap && (m.matcap.value = f.matcap);
  }
  function x(m, f) {
    let _ = e.get(f).light;
    m.referencePosition.value.setFromMatrixPosition(_.matrixWorld), m.nearDistance.value = _.shadow.camera.near, m.farDistance.value = _.shadow.camera.far;
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: i };
}
function Tx(s31, e, t, n) {
  let i = {}, r = {}, o = [], a = s31.getParameter(s31.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(_, M) {
    let y = M.program;
    n.uniformBlockBinding(_, y);
  }
  function c(_, M) {
    let y = i[_.id];
    y === void 0 && (g(_), y = h(_), i[_.id] = y, _.addEventListener("dispose", m));
    let b = M.program;
    n.updateUBOMapping(_, b);
    let v = e.render.frame;
    r[_.id] !== v && (u(_), r[_.id] = v);
  }
  function h(_) {
    let M = p();
    _.__bindingPointIndex = M;
    let y = s31.createBuffer(), b = _.__size, v = _.usage;
    return s31.bindBuffer(s31.UNIFORM_BUFFER, y), s31.bufferData(s31.UNIFORM_BUFFER, b, v), s31.bindBuffer(s31.UNIFORM_BUFFER, null), s31.bindBufferBase(s31.UNIFORM_BUFFER,
 M, y), y;
  }
  function p() {
    for (let _ = 0; _ < a; _++) if (o.indexOf(_) === -1) return o.push(_), _;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function u(_) {
    let M = i[_.id], y = _.uniforms, b = _.__cache;
    s31.bindBuffer(s31.UNIFORM_BUFFER, M);
    for (let v = 0, w = y.length; v < w; v++) {
      let A = Array.isArray(y[v]) ? y[v] : [y[v]];
      for (let E = 0, S = A.length; E < S; E++) {
        let I = A[E];
        if (d(I, v, E, b) === true) {
          let L = I.__offset, U = Array.isArray(I.value) ? I.value : [I.value], F = 0;
          for (let B = 0; B < U.length; B++) {
            let k = U[B], q = x(k);
            typeof k == "number" || typeof k == "boolean" ? (I.__data[0] = k, s31.bufferSubData(s31.UNIFORM_BUFFER, L + F, I.__data)) : k.isMatrix3 ? (I.__data[0] = k.elements[0],
 I.__data[1] = k.elements[1], I.__data[2] = k.elements[2], I.__data[3] = 0, I.__data[4] = k.elements[3], I.__data[5] = k.elements[4], I.__data[6] = k.elements[5],
 I.__data[7] = 0, I.__data[8] = k.elements[6], I.__data[9] = k.elements[7], I.__data[10] = k.elements[8], I.__data[11] = 0) : (k.toArray(I.__data,
 F), F += q.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          s31.bufferSubData(s31.UNIFORM_BUFFER, L, I.__data);
        }
      }
    }
    s31.bindBuffer(s31.UNIFORM_BUFFER, null);
  }
  function d(_, M, y, b) {
    let v = _.value, w = M + "_" + y;
    if (b[w] === void 0) return typeof v == "number" || typeof v == "boolean" ? b[w] = v : b[w] = v.clone(), true;
    {
      let A = b[w];
      if (typeof v == "number" || typeof v == "boolean") {
        if (A !== v) return b[w] = v, true;
      } else if (A.equals(v) === false) return A.copy(v), true;
    }
    return false;
  }
  function g(_) {
    let M = _.uniforms, y = 0, b = 16;
    for (let w = 0, A = M.length; w < A; w++) {
      let E = Array.isArray(M[w]) ? M[w] : [M[w]];
      for (let S = 0, I = E.length; S < I; S++) {
        let L = E[S], U = Array.isArray(L.value) ? L.value : [L.value];
        for (let F = 0, B = U.length; F < B; F++) {
          let k = U[F], q = x(k), G = y % b, ie = G % q.boundary, W = G + ie;
          y += ie, W !== 0 && b - W < q.storage && (y += b - W), L.__data = new Float32Array(q.storage / Float32Array.BYTES_PER_ELEMENT), L.__offset = y,
 y += q.storage;
        }
      }
    }
    let v = y % b;
    return v > 0 && (y += b - v), _.__size = y, _.__cache = {}, this;
  }
  function x(_) {
    let M = { boundary: 0, storage: 0 };
    return typeof _ == "number" || typeof _ == "boolean" ? (M.boundary = 4, M.storage = 4) : _.isVector2 ? (M.boundary = 8, M.storage = 8) : _.isVector3 || _.isColor ? (M.boundary = 16,
 M.storage = 12) : _.isVector4 ? (M.boundary = 16, M.storage = 16) : _.isMatrix3 ? (M.boundary = 48, M.storage = 48) : _.isMatrix4 ? (M.boundary = 64,
 M.storage = 64) : _.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",
 _), M;
  }
  function m(_) {
    let M = _.target;
    M.removeEventListener("dispose", m);
    let y = o.indexOf(M.__bindingPointIndex);
    o.splice(y, 1), s31.deleteBuffer(i[M.id]), delete i[M.id], delete r[M.id];
  }
  function f() {
    for (let _ in i) s31.deleteBuffer(i[_]);
    o = [], i = {}, r = {};
  }
  return { bind: l, update: c, dispose: f };
}
var hc = class {
  constructor(e = {}) {
    let { canvas: t = Ru(), context: n = null, depth: i = true, stencil: r = false, alpha: o = false, antialias: a = false, premultipliedAlpha: l = true,
 preserveDrawingBuffer: c = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: p = false, reversedDepthBuffer: u = false } = e;
    this.isWebGLRenderer = true;
    let d;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      d = n.getContextAttributes().alpha;
    } else d = o;
    let g = new Uint32Array(4), x = new Int32Array(4), m = null, f = null, _ = [], M = [];
    this.domElement = t, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true,
 this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = ii, this.toneMappingExposure = 1,
 this.transmissionResolutionScale = 1;
    let y = this, b = false;
    this._outputColorSpace = bt;
    let v = 0, w = 0, A = null, E = -1, S = null, I = new mt(), L = new mt(), U = null, F = new ye(0), B = 0, k = t.width, q = t.height, G = 1,
 ie = null, W = null, oe = new mt(0, 0, k, q), pe = new mt(0, 0, k, q), Fe = false, Be = new Es(), Ge = false, Z = false, se = new ut(), ge = new P(),
 Le = new mt(), we = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, ke = false;
    function lt() {
      return A === null ? G : 1;
    }
    let D = n;
    function K(R, O) {
      return t.getContext(R, O);
    }
    try {
      let R = { alpha: true, depth: i, stencil: r, antialias: a, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: p };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${"180"}`), t.addEventListener("webglcontextlost", _e, false), t.addEventListener("webglcontextrestored",
 Te, false), t.addEventListener("webglcontextcreationerror", he, false), D === null) {
        let O = "webgl2";
        if (D = K(O, R), D === null) throw K(O) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (R) {
      throw console.error("THREE.WebGLRenderer: " + R.message), R;
    }
    let te, $, j, ce, ae, xe, $e, qe, C, T, V, J, re, Q, De, me, Ce, Pe, le, Se, Ve, Ue, ve, je;
    function H() {
      te = new V0(D), te.init(), Ue = new Mx(D, te), $ = new F0(D, te, e, Ue), j = new _x(D, te), $.reversedDepthBuffer && u && j.buffers.depth.setReversed(true),
 ce = new Y0(D), ae = new rx(), xe = new yx(D, te, j, ae, $, Ue, ce), $e = new B0(y), qe = new k0(y), C = new jf(D), ve = new U0(D, C), T = new W0(D,
 C, ce, ve), V = new $0(D, T, C, ce), le = new q0(D, $, xe), me = new H0(ae), J = new sx(y, $e, qe, te, $, ve, me), re = new bx(y, ae), Q = new ax(),
 De = new fx(te), Pe = new L0(y, $e, qe, j, V, d, l), Ce = new gx(y, V, $), je = new Tx(D, ce, $, j), Se = new N0(D, te, ce), Ve = new X0(D,
 te, ce), ce.programs = J.programs, y.capabilities = $, y.extensions = te, y.properties = ae, y.renderLists = Q, y.shadowMap = Ce, y.state = j,
 y.info = ce;
    }
    H();
    let de = new Zl(y, D);
    this.xr = de, this.getContext = function() {
      return D;
    }, this.getContextAttributes = function() {
      return D.getContextAttributes();
    }, this.forceContextLoss = function() {
      let R = te.get("WEBGL_lose_context");
      R && R.loseContext();
    }, this.forceContextRestore = function() {
      let R = te.get("WEBGL_lose_context");
      R && R.restoreContext();
    }, this.getPixelRatio = function() {
      return G;
    }, this.setPixelRatio = function(R) {
      R !== void 0 && (G = R, this.setSize(k, q, false));
    }, this.getSize = function(R) {
      return R.set(k, q);
    }, this.setSize = function(R, O, X = true) {
      if (de.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      k = R, q = O, t.width = Math.floor(R * G), t.height = Math.floor(O * G), X === true && (t.style.width = R + "px", t.style.height = O + "px"),
 this.setViewport(0, 0, R, O);
    }, this.getDrawingBufferSize = function(R) {
      return R.set(k * G, q * G).floor();
    }, this.setDrawingBufferSize = function(R, O, X) {
      k = R, q = O, G = X, t.width = Math.floor(R * X), t.height = Math.floor(O * X), this.setViewport(0, 0, R, O);
    }, this.getCurrentViewport = function(R) {
      return R.copy(I);
    }, this.getViewport = function(R) {
      return R.copy(oe);
    }, this.setViewport = function(R, O, X, Y) {
      R.isVector4 ? oe.set(R.x, R.y, R.z, R.w) : oe.set(R, O, X, Y), j.viewport(I.copy(oe).multiplyScalar(G).round());
    }, this.getScissor = function(R) {
      return R.copy(pe);
    }, this.setScissor = function(R, O, X, Y) {
      R.isVector4 ? pe.set(R.x, R.y, R.z, R.w) : pe.set(R, O, X, Y), j.scissor(L.copy(pe).multiplyScalar(G).round());
    }, this.getScissorTest = function() {
      return Fe;
    }, this.setScissorTest = function(R) {
      j.setScissorTest(Fe = R);
    }, this.setOpaqueSort = function(R) {
      ie = R;
    }, this.setTransparentSort = function(R) {
      W = R;
    }, this.getClearColor = function(R) {
      return R.copy(Pe.getClearColor());
    }, this.setClearColor = function() {
      Pe.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Pe.getClearAlpha();
    }, this.setClearAlpha = function() {
      Pe.setClearAlpha(...arguments);
    }, this.clear = function(R = true, O = true, X = true) {
      let Y = 0;
      if (R) {
        let z = false;
        if (A !== null) {
          let ue = A.texture.format;
          z = ue === Da || ue === Ia || ue === Pa;
        }
        if (z) {
          let ue = A.texture.type, Ee = ue === Dn || ue === yi || ue === Is || ue === Ds || ue === Ra || ue === Aa, Re = Pe.getClearColor(),
 be = Pe.getClearAlpha(), ze = Re.r, We = Re.g, He = Re.b;
          Ee ? (g[0] = ze, g[1] = We, g[2] = He, g[3] = be, D.clearBufferuiv(D.COLOR, 0, g)) : (x[0] = ze, x[1] = We, x[2] = He, x[3] = be, D.clearBufferiv(D.COLOR,
 0, x));
        } else Y |= D.COLOR_BUFFER_BIT;
      }
      O && (Y |= D.DEPTH_BUFFER_BIT), X && (Y |= D.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), D.clear(Y);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", _e, false), t.removeEventListener("webglcontextrestored", Te, false), t.removeEventListener("webglcontextcreationerror",
 he, false), Pe.dispose(), Q.dispose(), De.dispose(), ae.dispose(), $e.dispose(), qe.dispose(), V.dispose(), ve.dispose(), je.dispose(), J.dispose(),
 de.dispose(), de.removeEventListener("sessionstart", Un), de.removeEventListener("sessionend", rh), Ei.stop();
    };
    function _e(R) {
      R.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), b = true;
    }
    function Te() {
      console.log("THREE.WebGLRenderer: Context Restored."), b = false;
      let R = ce.autoReset, O = Ce.enabled, X = Ce.autoUpdate, Y = Ce.needsUpdate, z = Ce.type;
      H(), ce.autoReset = R, Ce.enabled = O, Ce.autoUpdate = X, Ce.needsUpdate = Y, Ce.type = z;
    }
    function he(R) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", R.statusMessage);
    }
    function ne(R) {
      let O = R.target;
      O.removeEventListener("dispose", ne), Ie(O);
    }
    function Ie(R) {
      Ze(R), ae.remove(R);
    }
    function Ze(R) {
      let O = ae.get(R).programs;
      O !== void 0 && (O.forEach(function(X) {
        J.releaseProgram(X);
      }), R.isShaderMaterial && J.releaseShaderCache(R));
    }
    this.renderBufferDirect = function(R, O, X, Y, z, ue) {
      O === null && (O = we);
      let Ee = z.isMesh && z.matrixWorld.determinant() < 0, Re = bd(R, O, X, Y, z);
      j.setMaterial(Y, Ee);
      let be = X.index, ze = 1;
      if (Y.wireframe === true) {
        if (be = T.getWireframeAttribute(X), be === void 0) return;
        ze = 2;
      }
      let We = X.drawRange, He = X.attributes.position, it = We.start * ze, gt = (We.start + We.count) * ze;
      ue !== null && (it = Math.max(it, ue.start * ze), gt = Math.min(gt, (ue.start + ue.count) * ze)), be !== null ? (it = Math.max(it, 0),
 gt = Math.min(gt, be.count)) : He != null && (it = Math.max(it, 0), gt = Math.min(gt, He.count));
      let Ct = gt - it;
      if (Ct < 0 || Ct === 1 / 0) return;
      ve.setup(z, Y, Re, X, be);
      let Et, _t = Se;
      if (be !== null && (Et = C.get(be), _t = Ve, _t.setIndex(Et)), z.isMesh) Y.wireframe === true ? (j.setLineWidth(Y.wireframeLinewidth * lt()),
 _t.setMode(D.LINES)) : _t.setMode(D.TRIANGLES);
      else if (z.isLine) {
        let Oe = Y.linewidth;
        Oe === void 0 && (Oe = 1), j.setLineWidth(Oe * lt()), z.isLineSegments ? _t.setMode(D.LINES) : z.isLineLoop ? _t.setMode(D.LINE_LOOP) : _t.setMode(D.LINE_STRIP);
      } else z.isPoints ? _t.setMode(D.POINTS) : z.isSprite && _t.setMode(D.TRIANGLES);
      if (z.isBatchedMesh) if (z._multiDrawInstances !== null) gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),
 _t.renderMultiDrawInstances(z._multiDrawStarts, z._multiDrawCounts, z._multiDrawCount, z._multiDrawInstances);
      else if (te.get("WEBGL_multi_draw")) _t.renderMultiDraw(z._multiDrawStarts, z._multiDrawCounts, z._multiDrawCount);
      else {
        let Oe = z._multiDrawStarts, Tt = z._multiDrawCounts, ht = z._multiDrawCount, nn = be ? C.get(be).bytesPerElement : 1, Zi = ae.get(Y).currentProgram.getUniforms();
        for (let sn = 0; sn < ht; sn++) Zi.setValue(D, "_gl_DrawID", sn), _t.render(Oe[sn] / nn, Tt[sn]);
      }
      else if (z.isInstancedMesh) _t.renderInstances(it, Ct, z.count);
      else if (X.isInstancedBufferGeometry) {
        let Oe = X._maxInstanceCount !== void 0 ? X._maxInstanceCount : 1 / 0, Tt = Math.min(X.instanceCount, Oe);
        _t.renderInstances(it, Ct, Tt);
      } else _t.render(it, Ct);
    };
    function Mt(R, O, X) {
      R.transparent === true && R.side === vt && R.forceSinglePass === false ? (R.side = Dt, R.needsUpdate = true, Qr(R, O, X), R.side = Tn,
 R.needsUpdate = true, Qr(R, O, X), R.side = vt) : Qr(R, O, X);
    }
    this.compile = function(R, O, X = null) {
      X === null && (X = R), f = De.get(X), f.init(O), M.push(f), X.traverseVisible(function(z) {
        z.isLight && z.layers.test(O.layers) && (f.pushLight(z), z.castShadow && f.pushShadow(z));
      }), R !== X && R.traverseVisible(function(z) {
        z.isLight && z.layers.test(O.layers) && (f.pushLight(z), z.castShadow && f.pushShadow(z));
      }), f.setupLights();
      let Y = /* @__PURE__ */ new Set();
      return R.traverse(function(z) {
        if (!(z.isMesh || z.isPoints || z.isLine || z.isSprite)) return;
        let ue = z.material;
        if (ue) if (Array.isArray(ue)) for (let Ee = 0; Ee < ue.length; Ee++) {
          let Re = ue[Ee];
          Mt(Re, X, z), Y.add(Re);
        }
        else Mt(ue, X, z), Y.add(ue);
      }), f = M.pop(), Y;
    }, this.compileAsync = function(R, O, X = null) {
      let Y = this.compile(R, O, X);
      return new Promise((z) => {
        function ue() {
          if (Y.forEach(function(Ee) {
            ae.get(Ee).currentProgram.isReady() && Y.delete(Ee);
          }), Y.size === 0) {
            z(R);
            return;
          }
          setTimeout(ue, 10);
        }
        te.get("KHR_parallel_shader_compile") !== null ? ue() : setTimeout(ue, 10);
      });
    };
    let ft = null;
    function Wn(R) {
      ft && ft(R);
    }
    function Un() {
      Ei.stop();
    }
    function rh() {
      Ei.start();
    }
    let Ei = new rd();
    Ei.setAnimationLoop(Wn), typeof self < "u" && Ei.setContext(self), this.setAnimationLoop = function(R) {
      ft = R, de.setAnimationLoop(R), R === null ? Ei.stop() : Ei.start();
    }, de.addEventListener("sessionstart", Un), de.addEventListener("sessionend", rh), this.render = function(R, O) {
      if (O !== void 0 && O.isCamera !== true) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (b === true) return;
      if (R.matrixWorldAutoUpdate === true && R.updateMatrixWorld(), O.parent === null && O.matrixWorldAutoUpdate === true && O.updateMatrixWorld(),
 de.enabled === true && de.isPresenting === true && (de.cameraAutoUpdate === true && de.updateCamera(O), O = de.getCamera()), R.isScene === true && R.onBeforeRender(y,
 R, O, A), f = De.get(R, M.length), f.init(O), M.push(f), se.multiplyMatrices(O.projectionMatrix, O.matrixWorldInverse), Be.setFromProjectionMatrix(se,
 bn, O.reversedDepth), Z = this.localClippingEnabled, Ge = me.init(this.clippingPlanes, Z), m = Q.get(R, _.length), m.init(), _.push(m), de.enabled === true && de.isPresenting === true) {

        let ue = y.xr.getDepthSensingMesh();
        ue !== null && Sc(ue, O, -1 / 0, y.sortObjects);
      }
      Sc(R, O, 0, y.sortObjects), m.finish(), y.sortObjects === true && m.sort(ie, W), ke = de.enabled === false || de.isPresenting === false || de.hasDepthSensing() === false,
 ke && Pe.addToRenderList(m, R), this.info.render.frame++, Ge === true && me.beginShadows();
      let X = f.state.shadowsArray;
      Ce.render(X, R, O), Ge === true && me.endShadows(), this.info.autoReset === true && this.info.reset();
      let Y = m.opaque, z = m.transmissive;
      if (f.setupLights(), O.isArrayCamera) {
        let ue = O.cameras;
        if (z.length > 0) for (let Ee = 0, Re = ue.length; Ee < Re; Ee++) {
          let be = ue[Ee];
          ah(Y, z, R, be);
        }
        ke && Pe.render(R);
        for (let Ee = 0, Re = ue.length; Ee < Re; Ee++) {
          let be = ue[Ee];
          oh(m, R, be, be.viewport);
        }
      } else z.length > 0 && ah(Y, z, R, O), ke && Pe.render(R), oh(m, R, O);
      A !== null && w === 0 && (xe.updateMultisampleRenderTarget(A), xe.updateRenderTargetMipmap(A)), R.isScene === true && R.onAfterRender(y,
 R, O), ve.resetDefaultState(), E = -1, S = null, M.pop(), M.length > 0 ? (f = M[M.length - 1], Ge === true && me.setGlobalState(y.clippingPlanes,
 f.state.camera)) : f = null, _.pop(), _.length > 0 ? m = _[_.length - 1] : m = null;
    };
    function Sc(R, O, X, Y) {
      if (R.visible === false) return;
      if (R.layers.test(O.layers)) {
        if (R.isGroup) X = R.renderOrder;
        else if (R.isLOD) R.autoUpdate === true && R.update(O);
        else if (R.isLight) f.pushLight(R), R.castShadow && f.pushShadow(R);
        else if (R.isSprite) {
          if (!R.frustumCulled || Be.intersectsSprite(R)) {
            Y && Le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(se);
            let Ee = V.update(R), Re = R.material;
            Re.visible && m.push(R, Ee, Re, X, Le.z, null);
          }
        } else if ((R.isMesh || R.isLine || R.isPoints) && (!R.frustumCulled || Be.intersectsObject(R))) {
          let Ee = V.update(R), Re = R.material;
          if (Y && (R.boundingSphere !== void 0 ? (R.boundingSphere === null && R.computeBoundingSphere(), Le.copy(R.boundingSphere.center)) : (Ee.boundingSphere === null && Ee.computeBoundingSphere(),
 Le.copy(Ee.boundingSphere.center)), Le.applyMatrix4(R.matrixWorld).applyMatrix4(se)), Array.isArray(Re)) {
            let be = Ee.groups;
            for (let ze = 0, We = be.length; ze < We; ze++) {
              let He = be[ze], it = Re[He.materialIndex];
              it && it.visible && m.push(R, Ee, it, X, Le.z, He);
            }
          } else Re.visible && m.push(R, Ee, Re, X, Le.z, null);
        }
      }
      let ue = R.children;
      for (let Ee = 0, Re = ue.length; Ee < Re; Ee++) Sc(ue[Ee], O, X, Y);
    }
    function oh(R, O, X, Y) {
      let z = R.opaque, ue = R.transmissive, Ee = R.transparent;
      f.setupLightsView(X), Ge === true && me.setGlobalState(y.clippingPlanes, X), Y && j.viewport(I.copy(Y)), z.length > 0 && jr(z, O, X), ue.length > 0 && jr(ue,
 O, X), Ee.length > 0 && jr(Ee, O, X), j.buffers.depth.setTest(true), j.buffers.depth.setMask(true), j.buffers.color.setMask(true), j.setPolygonOffset(false);
    }
    function ah(R, O, X, Y) {
      if ((X.isScene === true ? X.overrideMaterial : null) !== null) return;
      f.state.transmissionRenderTarget[Y.id] === void 0 && (f.state.transmissionRenderTarget[Y.id] = new qt(1, 1, { generateMipmaps: true, type: te.has("EXT_color_buffer_half_float") || te.has("EXT_color_buffer_float") ? gn : Dn,
 minFilter: _i, samples: 4, stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: rt.workingColorSpace }));
      let ue = f.state.transmissionRenderTarget[Y.id], Ee = Y.viewport || I;
      ue.setSize(Ee.z * y.transmissionResolutionScale, Ee.w * y.transmissionResolutionScale);
      let Re = y.getRenderTarget(), be = y.getActiveCubeFace(), ze = y.getActiveMipmapLevel();
      y.setRenderTarget(ue), y.getClearColor(F), B = y.getClearAlpha(), B < 1 && y.setClearColor(16777215, 0.5), y.clear(), ke && Pe.render(X);
      let We = y.toneMapping;
      y.toneMapping = ii;
      let He = Y.viewport;
      if (Y.viewport !== void 0 && (Y.viewport = void 0), f.setupLightsView(Y), Ge === true && me.setGlobalState(y.clippingPlanes, Y), jr(R,
 X, Y), xe.updateMultisampleRenderTarget(ue), xe.updateRenderTargetMipmap(ue), te.has("WEBGL_multisampled_render_to_texture") === false) {
        let it = false;
        for (let gt = 0, Ct = O.length; gt < Ct; gt++) {
          let Et = O[gt], _t = Et.object, Oe = Et.geometry, Tt = Et.material, ht = Et.group;
          if (Tt.side === vt && _t.layers.test(Y.layers)) {
            let nn = Tt.side;
            Tt.side = Dt, Tt.needsUpdate = true, ch(_t, X, Y, Oe, Tt, ht), Tt.side = nn, Tt.needsUpdate = true, it = true;
          }
        }
        it === true && (xe.updateMultisampleRenderTarget(ue), xe.updateRenderTargetMipmap(ue));
      }
      y.setRenderTarget(Re, be, ze), y.setClearColor(F, B), He !== void 0 && (Y.viewport = He), y.toneMapping = We;
    }
    function jr(R, O, X) {
      let Y = O.isScene === true ? O.overrideMaterial : null;
      for (let z = 0, ue = R.length; z < ue; z++) {
        let Ee = R[z], Re = Ee.object, be = Ee.geometry, ze = Ee.group, We = Ee.material;
        We.allowOverride === true && Y !== null && (We = Y), Re.layers.test(X.layers) && ch(Re, O, X, be, We, ze);
      }
    }
    function ch(R, O, X, Y, z, ue) {
      R.onBeforeRender(y, O, X, Y, z, ue), R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse, R.matrixWorld), R.normalMatrix.getNormalMatrix(R.modelViewMatrix),
 z.onBeforeRender(y, O, X, Y, R, ue), z.transparent === true && z.side === vt && z.forceSinglePass === false ? (z.side = Dt, z.needsUpdate = true,
 y.renderBufferDirect(X, O, Y, z, R, ue), z.side = Tn, z.needsUpdate = true, y.renderBufferDirect(X, O, Y, z, R, ue), z.side = vt) : y.renderBufferDirect(X,
 O, Y, z, R, ue), R.onAfterRender(y, O, X, Y, z, ue);
    }
    function Qr(R, O, X) {
      O.isScene !== true && (O = we);
      let Y = ae.get(R), z = f.state.lights, ue = f.state.shadowsArray, Ee = z.state.version, Re = J.getParameters(R, z.state, ue, O, X), be = J.getProgramCacheKey(Re),
 ze = Y.programs;
      Y.environment = R.isMeshStandardMaterial ? O.environment : null, Y.fog = O.fog, Y.envMap = (R.isMeshStandardMaterial ? qe : $e).get(R.envMap || Y.environment),
 Y.envMapRotation = Y.environment !== null && R.envMap === null ? O.environmentRotation : R.envMapRotation, ze === void 0 && (R.addEventListener("dispose",
 ne), ze = /* @__PURE__ */ new Map(), Y.programs = ze);
      let We = ze.get(be);
      if (We !== void 0) {
        if (Y.currentProgram === We && Y.lightsStateVersion === Ee) return hh(R, Re), We;
      } else Re.uniforms = J.getUniforms(R), R.onBeforeCompile(Re, y), We = J.acquireProgram(Re, be), ze.set(be, We), Y.uniforms = Re.uniforms;
      let He = Y.uniforms;
      return (!R.isShaderMaterial && !R.isRawShaderMaterial || R.clipping === true) && (He.clippingPlanes = me.uniform), hh(R, Re), Y.needsLights = wd(R),
 Y.lightsStateVersion = Ee, Y.needsLights && (He.ambientLightColor.value = z.state.ambient, He.lightProbe.value = z.state.probe, He.directionalLights.value = z.state.directional,
 He.directionalLightShadows.value = z.state.directionalShadow, He.spotLights.value = z.state.spot, He.spotLightShadows.value = z.state.spotShadow,
 He.rectAreaLights.value = z.state.rectArea, He.ltc_1.value = z.state.rectAreaLTC1, He.ltc_2.value = z.state.rectAreaLTC2, He.pointLights.value = z.state.point,
 He.pointLightShadows.value = z.state.pointShadow, He.hemisphereLights.value = z.state.hemi, He.directionalShadowMap.value = z.state.directionalShadowMap,
 He.directionalShadowMatrix.value = z.state.directionalShadowMatrix, He.spotShadowMap.value = z.state.spotShadowMap, He.spotLightMatrix.value = z.state.spotLightMatrix,
 He.spotLightMap.value = z.state.spotLightMap, He.pointShadowMap.value = z.state.pointShadowMap, He.pointShadowMatrix.value = z.state.pointShadowMatrix),
 Y.currentProgram = We, Y.uniformsList = null, We;
    }
    function lh(R) {
      if (R.uniformsList === null) {
        let O = R.currentProgram.getUniforms();
        R.uniformsList = Fs.seqWithValue(O.seq, R.uniforms);
      }
      return R.uniformsList;
    }
    function hh(R, O) {
      let X = ae.get(R);
      X.outputColorSpace = O.outputColorSpace, X.batching = O.batching, X.batchingColor = O.batchingColor, X.instancing = O.instancing, X.instancingColor = O.instancingColor,
 X.instancingMorph = O.instancingMorph, X.skinning = O.skinning, X.morphTargets = O.morphTargets, X.morphNormals = O.morphNormals, X.morphColors = O.morphColors,
 X.morphTargetsCount = O.morphTargetsCount, X.numClippingPlanes = O.numClippingPlanes, X.numIntersection = O.numClipIntersection, X.vertexAlphas = O.vertexAlphas,
 X.vertexTangents = O.vertexTangents, X.toneMapping = O.toneMapping;
    }
    function bd(R, O, X, Y, z) {
      O.isScene !== true && (O = we), xe.resetTextureUnits();
      let ue = O.fog, Ee = Y.isMeshStandardMaterial ? O.environment : null, Re = A === null ? y.outputColorSpace : A.isXRRenderTarget === true ? A.texture.colorSpace : Ii,
 be = (Y.isMeshStandardMaterial ? qe : $e).get(Y.envMap || Ee), ze = Y.vertexColors === true && !!X.attributes.color && X.attributes.color.itemSize === 4,
 We = !!X.attributes.tangent && (!!Y.normalMap || Y.anisotropy > 0), He = !!X.morphAttributes.position, it = !!X.morphAttributes.normal, gt = !!X.morphAttributes.color,
 Ct = ii;
      Y.toneMapped && (A === null || A.isXRRenderTarget === true) && (Ct = y.toneMapping);
      let Et = X.morphAttributes.position || X.morphAttributes.normal || X.morphAttributes.color, _t = Et !== void 0 ? Et.length : 0, Oe = ae.get(Y),
 Tt = f.state.lights;
      if (Ge === true && (Z === true || R !== S)) {
        let Zt = R === S && Y.id === E;
        me.setState(Y, R, Zt);
      }
      let ht = false;
      Y.version === Oe.__version ? (Oe.needsLights && Oe.lightsStateVersion !== Tt.state.version || Oe.outputColorSpace !== Re || z.isBatchedMesh && Oe.batching === false || !z.isBatchedMesh && Oe.batching === true || z.isBatchedMesh && Oe.batchingColor === true && z.colorTexture === null || z.isBatchedMesh && Oe.batchingColor === false && z.colorTexture !== null || z.isInstancedMesh && Oe.instancing === false || !z.isInstancedMesh && Oe.instancing === true || z.isSkinnedMesh && Oe.skinning === false || !z.isSkinnedMesh && Oe.skinning === true || z.isInstancedMesh && Oe.instancingColor === true && z.instanceColor === null || z.isInstancedMesh && Oe.instancingColor === false && z.instanceColor !== null || z.isInstancedMesh && Oe.instancingMorph === true && z.morphTexture === null || z.isInstancedMesh && Oe.instancingMorph === false && z.morphTexture !== null || Oe.envMap !== be || Y.fog === true && Oe.fog !== ue || Oe.numClippingPlanes !== void 0 && (Oe.numClippingPlanes !== me.numPlanes || Oe.numIntersection !== me.numIntersection) || Oe.vertexAlphas !== ze || Oe.vertexTangents !== We || Oe.morphTargets !== He || Oe.morphNormals !== it || Oe.morphColors !== gt || Oe.toneMapping !== Ct || Oe.morphTargetsCount !== _t) && (ht = true) : (ht = true,
 Oe.__version = Y.version);
      let nn = Oe.currentProgram;
      ht === true && (nn = Qr(Y, O, z));
      let Zi = false, sn = false, Xs = false, wt = nn.getUniforms(), dn = Oe.uniforms;
      if (j.useProgram(nn.program) && (Zi = true, sn = true, Xs = true), Y.id !== E && (E = Y.id, sn = true), Zi || S !== R) {
        j.buffers.depth.getReversed() && R.reversedDepth !== true && (R._reversedDepth = true, R.updateProjectionMatrix()), wt.setValue(D, "projectionMatrix",
 R.projectionMatrix), wt.setValue(D, "viewMatrix", R.matrixWorldInverse);
        let jt = wt.map.cameraPosition;
        jt !== void 0 && jt.setValue(D, ge.setFromMatrixPosition(R.matrixWorld)), $.logarithmicDepthBuffer && wt.setValue(D, "logDepthBufFC",
 2 / (Math.log(R.far + 1) / Math.LN2)), (Y.isMeshPhongMaterial || Y.isMeshToonMaterial || Y.isMeshLambertMaterial || Y.isMeshBasicMaterial || Y.isMeshStandardMaterial || Y.isShaderMaterial) && wt.setValue(D,
 "isOrthographic", R.isOrthographicCamera === true), S !== R && (S = R, sn = true, Xs = true);
      }
      if (z.isSkinnedMesh) {
        wt.setOptional(D, z, "bindMatrix"), wt.setOptional(D, z, "bindMatrixInverse");
        let Zt = z.skeleton;
        Zt && (Zt.boneTexture === null && Zt.computeBoneTexture(), wt.setValue(D, "boneTexture", Zt.boneTexture, xe));
      }
      z.isBatchedMesh && (wt.setOptional(D, z, "batchingTexture"), wt.setValue(D, "batchingTexture", z._matricesTexture, xe), wt.setOptional(D,
 z, "batchingIdTexture"), wt.setValue(D, "batchingIdTexture", z._indirectTexture, xe), wt.setOptional(D, z, "batchingColorTexture"), z._colorsTexture !== null && wt.setValue(D,
 "batchingColorTexture", z._colorsTexture, xe));
      let fn = X.morphAttributes;
      if ((fn.position !== void 0 || fn.normal !== void 0 || fn.color !== void 0) && le.update(z, X, nn), (sn || Oe.receiveShadow !== z.receiveShadow) && (Oe.receiveShadow = z.receiveShadow,
 wt.setValue(D, "receiveShadow", z.receiveShadow)), Y.isMeshGouraudMaterial && Y.envMap !== null && (dn.envMap.value = be, dn.flipEnvMap.value = be.isCubeTexture && be.isRenderTargetTexture === false ? -1 : 1),
 Y.isMeshStandardMaterial && Y.envMap === null && O.environment !== null && (dn.envMapIntensity.value = O.environmentIntensity), sn && (wt.setValue(D,
 "toneMappingExposure", y.toneMappingExposure), Oe.needsLights && Td(dn, Xs), ue && Y.fog === true && re.refreshFogUniforms(dn, ue), re.refreshMaterialUniforms(dn,
 Y, G, q, f.state.transmissionRenderTarget[R.id]), Fs.upload(D, lh(Oe), dn, xe)), Y.isShaderMaterial && Y.uniformsNeedUpdate === true && (Fs.upload(D,
 lh(Oe), dn, xe), Y.uniformsNeedUpdate = false), Y.isSpriteMaterial && wt.setValue(D, "center", z.center), wt.setValue(D, "modelViewMatrix",
 z.modelViewMatrix), wt.setValue(D, "normalMatrix", z.normalMatrix), wt.setValue(D, "modelMatrix", z.matrixWorld), Y.isShaderMaterial || Y.isRawShaderMaterial) {

        let Zt = Y.uniformsGroups;
        for (let jt = 0, bc = Zt.length; jt < bc; jt++) {
          let Si = Zt[jt];
          je.update(Si, nn), je.bind(Si, nn);
        }
      }
      return nn;
    }
    function Td(R, O) {
      R.ambientLightColor.needsUpdate = O, R.lightProbe.needsUpdate = O, R.directionalLights.needsUpdate = O, R.directionalLightShadows.needsUpdate = O,
 R.pointLights.needsUpdate = O, R.pointLightShadows.needsUpdate = O, R.spotLights.needsUpdate = O, R.spotLightShadows.needsUpdate = O, R.rectAreaLights.needsUpdate = O,
 R.hemisphereLights.needsUpdate = O;
    }
    function wd(R) {
      return R.isMeshLambertMaterial || R.isMeshToonMaterial || R.isMeshPhongMaterial || R.isMeshStandardMaterial || R.isShadowMaterial || R.isShaderMaterial && R.lights === true;
    }
    this.getActiveCubeFace = function() {
      return v;
    }, this.getActiveMipmapLevel = function() {
      return w;
    }, this.getRenderTarget = function() {
      return A;
    }, this.setRenderTargetTextures = function(R, O, X) {
      let Y = ae.get(R);
      Y.__autoAllocateDepthBuffer = R.resolveDepthBuffer === false, Y.__autoAllocateDepthBuffer === false && (Y.__useRenderToTexture = false),
 ae.get(R.texture).__webglTexture = O, ae.get(R.depthTexture).__webglTexture = Y.__autoAllocateDepthBuffer ? void 0 : X, Y.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(R, O) {
      let X = ae.get(R);
      X.__webglFramebuffer = O, X.__useDefaultFramebuffer = O === void 0;
    };
    let Rd = D.createFramebuffer();
    this.setRenderTarget = function(R, O = 0, X = 0) {
      A = R, v = O, w = X;
      let Y = true, z = null, ue = false, Ee = false;
      if (R) {
        let be = ae.get(R);
        if (be.__useDefaultFramebuffer !== void 0) j.bindFramebuffer(D.FRAMEBUFFER, null), Y = false;
        else if (be.__webglFramebuffer === void 0) xe.setupRenderTarget(R);
        else if (be.__hasExternalTextures) xe.rebindTextures(R, ae.get(R.texture).__webglTexture, ae.get(R.depthTexture).__webglTexture);
        else if (R.depthBuffer) {
          let He = R.depthTexture;
          if (be.__boundDepthTexture !== He) {
            if (He !== null && ae.has(He) && (R.width !== He.image.width || R.height !== He.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            xe.setupDepthRenderbuffer(R);
          }
        }
        let ze = R.texture;
        (ze.isData3DTexture || ze.isDataArrayTexture || ze.isCompressedArrayTexture) && (Ee = true);
        let We = ae.get(R).__webglFramebuffer;
        R.isWebGLCubeRenderTarget ? (Array.isArray(We[O]) ? z = We[O][X] : z = We[O], ue = true) : R.samples > 0 && xe.useMultisampledRTT(R) === false ? z = ae.get(R).__webglMultisampledFramebuffer : Array.isArray(We) ? z = We[X] : z = We,
 I.copy(R.viewport), L.copy(R.scissor), U = R.scissorTest;
      } else I.copy(oe).multiplyScalar(G).floor(), L.copy(pe).multiplyScalar(G).floor(), U = Fe;
      if (X !== 0 && (z = Rd), j.bindFramebuffer(D.FRAMEBUFFER, z) && Y && j.drawBuffers(R, z), j.viewport(I), j.scissor(L), j.setScissorTest(U),
 ue) {
        let be = ae.get(R.texture);
        D.framebufferTexture2D(D.FRAMEBUFFER, D.COLOR_ATTACHMENT0, D.TEXTURE_CUBE_MAP_POSITIVE_X + O, be.__webglTexture, X);
      } else if (Ee) {
        let be = O;
        for (let ze = 0; ze < R.textures.length; ze++) {
          let We = ae.get(R.textures[ze]);
          D.framebufferTextureLayer(D.FRAMEBUFFER, D.COLOR_ATTACHMENT0 + ze, We.__webglTexture, X, be);
        }
      } else if (R !== null && X !== 0) {
        let be = ae.get(R.texture);
        D.framebufferTexture2D(D.FRAMEBUFFER, D.COLOR_ATTACHMENT0, D.TEXTURE_2D, be.__webglTexture, X);
      }
      E = -1;
    }, this.readRenderTargetPixels = function(R, O, X, Y, z, ue, Ee, Re = 0) {
      if (!(R && R.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let be = ae.get(R).__webglFramebuffer;
      if (R.isWebGLCubeRenderTarget && Ee !== void 0 && (be = be[Ee]), be) {
        j.bindFramebuffer(D.FRAMEBUFFER, be);
        try {
          let ze = R.textures[Re], We = ze.format, He = ze.type;
          if (!$.textureFormatReadable(We)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!$.textureTypeReadable(He)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          O >= 0 && O <= R.width - Y && X >= 0 && X <= R.height - z && (R.textures.length > 1 && D.readBuffer(D.COLOR_ATTACHMENT0 + Re), D.readPixels(O,
 X, Y, z, Ue.convert(We), Ue.convert(He), ue));
        } finally {
          let ze = A !== null ? ae.get(A).__webglFramebuffer : null;
          j.bindFramebuffer(D.FRAMEBUFFER, ze);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(R, O, X, Y, z, ue, Ee, Re = 0) {
      if (!(R && R.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let be = ae.get(R).__webglFramebuffer;
      if (R.isWebGLCubeRenderTarget && Ee !== void 0 && (be = be[Ee]), be) if (O >= 0 && O <= R.width - Y && X >= 0 && X <= R.height - z) {
        j.bindFramebuffer(D.FRAMEBUFFER, be);
        let ze = R.textures[Re], We = ze.format, He = ze.type;
        if (!$.textureFormatReadable(We)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!$.textureTypeReadable(He)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        let it = D.createBuffer();
        D.bindBuffer(D.PIXEL_PACK_BUFFER, it), D.bufferData(D.PIXEL_PACK_BUFFER, ue.byteLength, D.STREAM_READ), R.textures.length > 1 && D.readBuffer(D.COLOR_ATTACHMENT0 + Re),
 D.readPixels(O, X, Y, z, Ue.convert(We), Ue.convert(He), 0);
        let gt = A !== null ? ae.get(A).__webglFramebuffer : null;
        j.bindFramebuffer(D.FRAMEBUFFER, gt);
        let Ct = D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return D.flush(), await Au(D, Ct, 4), D.bindBuffer(D.PIXEL_PACK_BUFFER, it), D.getBufferSubData(D.PIXEL_PACK_BUFFER, 0, ue), D.deleteBuffer(it),
 D.deleteSync(Ct), ue;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(R, O = null, X = 0) {
      let Y = Math.pow(2, -X), z = Math.floor(R.image.width * Y), ue = Math.floor(R.image.height * Y), Ee = O !== null ? O.x : 0, Re = O !== null ? O.y : 0;
      xe.setTexture2D(R, 0), D.copyTexSubImage2D(D.TEXTURE_2D, X, 0, 0, Ee, Re, z, ue), j.unbindTexture();
    };
    let Ad = D.createFramebuffer(), Cd = D.createFramebuffer();
    this.copyTextureToTexture = function(R, O, X = null, Y = null, z = 0, ue = null) {
      ue === null && (z !== 0 ? (gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),
 ue = z, z = 0) : ue = 0);
      let Ee, Re, be, ze, We, He, it, gt, Ct, Et = R.isCompressedTexture ? R.mipmaps[ue] : R.image;
      if (X !== null) Ee = X.max.x - X.min.x, Re = X.max.y - X.min.y, be = X.isBox3 ? X.max.z - X.min.z : 1, ze = X.min.x, We = X.min.y, He = X.isBox3 ? X.min.z : 0;
      else {
        let fn = Math.pow(2, -z);
        Ee = Math.floor(Et.width * fn), Re = Math.floor(Et.height * fn), R.isDataArrayTexture ? be = Et.depth : R.isData3DTexture ? be = Math.floor(Et.depth * fn) : be = 1,
 ze = 0, We = 0, He = 0;
      }
      Y !== null ? (it = Y.x, gt = Y.y, Ct = Y.z) : (it = 0, gt = 0, Ct = 0);
      let _t = Ue.convert(O.format), Oe = Ue.convert(O.type), Tt;
      O.isData3DTexture ? (xe.setTexture3D(O, 0), Tt = D.TEXTURE_3D) : O.isDataArrayTexture || O.isCompressedArrayTexture ? (xe.setTexture2DArray(O,
 0), Tt = D.TEXTURE_2D_ARRAY) : (xe.setTexture2D(O, 0), Tt = D.TEXTURE_2D), D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL, O.flipY), D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
 O.premultiplyAlpha), D.pixelStorei(D.UNPACK_ALIGNMENT, O.unpackAlignment);
      let ht = D.getParameter(D.UNPACK_ROW_LENGTH), nn = D.getParameter(D.UNPACK_IMAGE_HEIGHT), Zi = D.getParameter(D.UNPACK_SKIP_PIXELS), sn = D.getParameter(D.UNPACK_SKIP_ROWS),
 Xs = D.getParameter(D.UNPACK_SKIP_IMAGES);
      D.pixelStorei(D.UNPACK_ROW_LENGTH, Et.width), D.pixelStorei(D.UNPACK_IMAGE_HEIGHT, Et.height), D.pixelStorei(D.UNPACK_SKIP_PIXELS, ze),
 D.pixelStorei(D.UNPACK_SKIP_ROWS, We), D.pixelStorei(D.UNPACK_SKIP_IMAGES, He);
      let wt = R.isDataArrayTexture || R.isData3DTexture, dn = O.isDataArrayTexture || O.isData3DTexture;
      if (R.isDepthTexture) {
        let fn = ae.get(R), Zt = ae.get(O), jt = ae.get(fn.__renderTarget), bc = ae.get(Zt.__renderTarget);
        j.bindFramebuffer(D.READ_FRAMEBUFFER, jt.__webglFramebuffer), j.bindFramebuffer(D.DRAW_FRAMEBUFFER, bc.__webglFramebuffer);
        for (let Si = 0; Si < be; Si++) wt && (D.framebufferTextureLayer(D.READ_FRAMEBUFFER, D.COLOR_ATTACHMENT0, ae.get(R).__webglTexture, z,
 He + Si), D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER, D.COLOR_ATTACHMENT0, ae.get(O).__webglTexture, ue, Ct + Si)), D.blitFramebuffer(ze,
 We, Ee, Re, it, gt, Ee, Re, D.DEPTH_BUFFER_BIT, D.NEAREST);
        j.bindFramebuffer(D.READ_FRAMEBUFFER, null), j.bindFramebuffer(D.DRAW_FRAMEBUFFER, null);
      } else if (z !== 0 || R.isRenderTargetTexture || ae.has(R)) {
        let fn = ae.get(R), Zt = ae.get(O);
        j.bindFramebuffer(D.READ_FRAMEBUFFER, Ad), j.bindFramebuffer(D.DRAW_FRAMEBUFFER, Cd);
        for (let jt = 0; jt < be; jt++) wt ? D.framebufferTextureLayer(D.READ_FRAMEBUFFER, D.COLOR_ATTACHMENT0, fn.__webglTexture, z, He + jt) : D.framebufferTexture2D(D.READ_FRAMEBUFFER,
 D.COLOR_ATTACHMENT0, D.TEXTURE_2D, fn.__webglTexture, z), dn ? D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER, D.COLOR_ATTACHMENT0, Zt.__webglTexture,
 ue, Ct + jt) : D.framebufferTexture2D(D.DRAW_FRAMEBUFFER, D.COLOR_ATTACHMENT0, D.TEXTURE_2D, Zt.__webglTexture, ue), z !== 0 ? D.blitFramebuffer(ze,
 We, Ee, Re, it, gt, Ee, Re, D.COLOR_BUFFER_BIT, D.NEAREST) : dn ? D.copyTexSubImage3D(Tt, ue, it, gt, Ct + jt, ze, We, Ee, Re) : D.copyTexSubImage2D(Tt,
 ue, it, gt, ze, We, Ee, Re);
        j.bindFramebuffer(D.READ_FRAMEBUFFER, null), j.bindFramebuffer(D.DRAW_FRAMEBUFFER, null);
      } else dn ? R.isDataTexture || R.isData3DTexture ? D.texSubImage3D(Tt, ue, it, gt, Ct, Ee, Re, be, _t, Oe, Et.data) : O.isCompressedArrayTexture ? D.compressedTexSubImage3D(Tt,
 ue, it, gt, Ct, Ee, Re, be, _t, Et.data) : D.texSubImage3D(Tt, ue, it, gt, Ct, Ee, Re, be, _t, Oe, Et) : R.isDataTexture ? D.texSubImage2D(D.TEXTURE_2D,
 ue, it, gt, Ee, Re, _t, Oe, Et.data) : R.isCompressedTexture ? D.compressedTexSubImage2D(D.TEXTURE_2D, ue, it, gt, Et.width, Et.height, _t,
 Et.data) : D.texSubImage2D(D.TEXTURE_2D, ue, it, gt, Ee, Re, _t, Oe, Et);
      D.pixelStorei(D.UNPACK_ROW_LENGTH, ht), D.pixelStorei(D.UNPACK_IMAGE_HEIGHT, nn), D.pixelStorei(D.UNPACK_SKIP_PIXELS, Zi), D.pixelStorei(D.UNPACK_SKIP_ROWS,
 sn), D.pixelStorei(D.UNPACK_SKIP_IMAGES, Xs), ue === 0 && O.generateMipmaps && D.generateMipmap(Tt), j.unbindTexture();
    }, this.initRenderTarget = function(R) {
      ae.get(R).__webglFramebuffer === void 0 && xe.setupRenderTarget(R);
    }, this.initTexture = function(R) {
      R.isCubeTexture ? xe.setTextureCube(R, 0) : R.isData3DTexture ? xe.setTexture3D(R, 0) : R.isDataArrayTexture || R.isCompressedArrayTexture ? xe.setTexture2DArray(R,
 0) : xe.setTexture2D(R, 0), j.unbindTexture();
    }, this.resetState = function() {
      v = 0, w = 0, A = null, j.reset(), ve.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return bn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    let t = this.getContext();
    t.drawingBufferColorSpace = rt._getDrawingBufferColorSpace(e), t.unpackColorSpace = rt._getUnpackColorSpace();
  }
};
var zs = { name: "CopyShader", uniforms: { tDiffuse: { value: null }, opacity: { value: 1 } }, vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`, fragmentShader: `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}` };
var hn = class {
  constructor() {
    this.isPass = true, this.enabled = true, this.needsSwap = true, this.clear = false, this.renderToScreen = false;
  }
  setSize() {
  }
  render() {
    console.error("THREE.Pass: .render() must be implemented in derived pass.");
  }
  dispose() {
  }
}, wx = new Fi(-1, 1, 1, -1, 0, 1), Kl = class extends at {
  constructor() {
    super(), this.setAttribute("position", new Ye([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new Ye([0, 2, 0, 0, 2, 0], 2));
  }
}, Rx = new Kl(), Mi = class {
  constructor(e) {
    this._mesh = new N(Rx, e);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(e) {
    e.render(this._mesh, wx);
  }
  get material() {
    return this._mesh.material;
  }
  set material(e) {
    this._mesh.material = e;
  }
};
var dc = class extends hn {
  constructor(e, t = "tDiffuse") {
    super(), this.textureID = t, this.uniforms = null, this.material = null, e instanceof Pt ? (this.uniforms = e.uniforms, this.material = e) : e && (this.uniforms = oi.clone(e.uniforms),
 this.material = new Pt({ name: e.name !== void 0 ? e.name : "unspecified", defines: Object.assign({}, e.defines), uniforms: this.uniforms, vertexShader: e.vertexShader,
 fragmentShader: e.fragmentShader })), this._fsQuad = new Mi(this.material);
  }
  render(e, t, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this._fsQuad.material = this.material, this.renderToScreen ? (e.setRenderTarget(null),
 this._fsQuad.render(e)) : (e.setRenderTarget(t), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this._fsQuad.render(e));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
};
var Yr = class extends hn {
  constructor(e, t) {
    super(), this.scene = e, this.camera = t, this.clear = true, this.needsSwap = false, this.inverse = false;
  }
  render(e, t, n) {
    let i = e.getContext(), r = e.state;
    r.buffers.color.setMask(false), r.buffers.depth.setMask(false), r.buffers.color.setLocked(true), r.buffers.depth.setLocked(true);
    let o, a;
    this.inverse ? (o = 0, a = 1) : (o = 1, a = 0), r.buffers.stencil.setTest(true), r.buffers.stencil.setOp(i.REPLACE, i.REPLACE, i.REPLACE),
 r.buffers.stencil.setFunc(i.ALWAYS, o, 4294967295), r.buffers.stencil.setClear(a), r.buffers.stencil.setLocked(true), e.setRenderTarget(n),
 this.clear && e.clear(), e.render(this.scene, this.camera), e.setRenderTarget(t), this.clear && e.clear(), e.render(this.scene, this.camera),
 r.buffers.color.setLocked(false), r.buffers.depth.setLocked(false), r.buffers.color.setMask(true), r.buffers.depth.setMask(true), r.buffers.stencil.setLocked(false),
 r.buffers.stencil.setFunc(i.EQUAL, 1, 4294967295), r.buffers.stencil.setOp(i.KEEP, i.KEEP, i.KEEP), r.buffers.stencil.setLocked(true);
  }
}, fc = class extends hn {
  constructor() {
    super(), this.needsSwap = false;
  }
  render(e) {
    e.state.buffers.stencil.setLocked(false), e.state.buffers.stencil.setTest(false);
  }
};
var pc = class {
  constructor(e, t) {
    if (this.renderer = e, this._pixelRatio = e.getPixelRatio(), t === void 0) {
      let n = e.getSize(new ee());
      this._width = n.width, this._height = n.height, t = new qt(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: gn }),
 t.texture.name = "EffectComposer.rt1";
    } else this._width = t.width, this._height = t.height;
    this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1,
 this.readBuffer = this.renderTarget2, this.renderToScreen = true, this.passes = [], this.copyPass = new dc(zs), this.copyPass.material.blending = In,
 this.clock = new Hr();
  }
  swapBuffers() {
    let e = this.readBuffer;
    this.readBuffer = this.writeBuffer, this.writeBuffer = e;
  }
  addPass(e) {
    this.passes.push(e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  insertPass(e, t) {
    this.passes.splice(t, 0, e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  removePass(e) {
    let t = this.passes.indexOf(e);
    t !== -1 && this.passes.splice(t, 1);
  }
  isLastEnabledPass(e) {
    for (let t = e + 1; t < this.passes.length; t++) if (this.passes[t].enabled) return false;
    return true;
  }
  render(e) {
    e === void 0 && (e = this.clock.getDelta());
    let t = this.renderer.getRenderTarget(), n = false;
    for (let i = 0, r = this.passes.length; i < r; i++) {
      let o = this.passes[i];
      if (o.enabled !== false) {
        if (o.renderToScreen = this.renderToScreen && this.isLastEnabledPass(i), o.render(this.renderer, this.writeBuffer, this.readBuffer, e,
 n), o.needsSwap) {
          if (n) {
            let a = this.renderer.getContext(), l = this.renderer.state.buffers.stencil;
            l.setFunc(a.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, e), l.setFunc(a.EQUAL,
 1, 4294967295);
          }
          this.swapBuffers();
        }
        Yr !== void 0 && (o instanceof Yr ? n = true : o instanceof fc && (n = false));
      }
    }
    this.renderer.setRenderTarget(t);
  }
  reset(e) {
    if (e === void 0) {
      let t = this.renderer.getSize(new ee());
      this._pixelRatio = this.renderer.getPixelRatio(), this._width = t.width, this._height = t.height, e = this.renderTarget1.clone(), e.setSize(this._width * this._pixelRatio,
 this._height * this._pixelRatio);
    }
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.writeBuffer = this.renderTarget1,
 this.readBuffer = this.renderTarget2;
  }
  setSize(e, t) {
    this._width = e, this._height = t;
    let n = this._width * this._pixelRatio, i = this._height * this._pixelRatio;
    this.renderTarget1.setSize(n, i), this.renderTarget2.setSize(n, i);
    for (let r = 0; r < this.passes.length; r++) this.passes[r].setSize(n, i);
  }
  setPixelRatio(e) {
    this._pixelRatio = e, this.setSize(this._width, this._height);
  }
  dispose() {
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
  }
};
var mc = class extends hn {
  constructor(e, t, n = null, i = null, r = null) {
    super(), this.scene = e, this.camera = t, this.overrideMaterial = n, this.clearColor = i, this.clearAlpha = r, this.clear = true, this.clearDepth = false,
 this.needsSwap = false, this._oldClearColor = new ye();
  }
  render(e, t, n) {
    let i = e.autoClear;
    e.autoClear = false;
    let r, o;
    this.overrideMaterial !== null && (o = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (e.getClearColor(this._oldClearColor),
 e.setClearColor(this.clearColor, e.getClearAlpha())), this.clearAlpha !== null && (r = e.getClearAlpha(), e.setClearAlpha(this.clearAlpha)),
 this.clearDepth == true && e.clearDepth(), e.setRenderTarget(this.renderToScreen ? null : n), this.clear === true && e.clear(e.autoClearColor,
 e.autoClearDepth, e.autoClearStencil), e.render(this.scene, this.camera), this.clearColor !== null && e.setClearColor(this._oldClearColor),
 this.clearAlpha !== null && e.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = o), e.autoClear = i;
  }
};
var hd = { name: "LuminosityHighPassShader", uniforms: { tDiffuse: { value: null }, luminosityThreshold: { value: 1 }, smoothWidth: { value: 1 },
 defaultColor: { value: new ye(0) }, defaultOpacity: { value: 0 } }, vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`, fragmentShader: `

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}` };
var Gs = class s29 extends hn {
  constructor(e, t = 1, n, i) {
    super(), this.strength = t, this.radius = n, this.threshold = i, this.resolution = e !== void 0 ? new ee(e.x, e.y) : new ee(256, 256), this.clearColor = new ye(0,
 0, 0), this.needsSwap = false, this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new qt(r, o, { type: gn }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = false;
    for (let h = 0; h < this.nMips; h++) {
      let p = new qt(r, o, { type: gn });
      p.texture.name = "UnrealBloomPass.h" + h, p.texture.generateMipmaps = false, this.renderTargetsHorizontal.push(p);
      let u = new qt(r, o, { type: gn });
      u.texture.name = "UnrealBloomPass.v" + h, u.texture.generateMipmaps = false, this.renderTargetsVertical.push(u), r = Math.round(r / 2),
 o = Math.round(o / 2);
    }
    let a = hd;
    this.highPassUniforms = oi.clone(a.uniforms), this.highPassUniforms.luminosityThreshold.value = i, this.highPassUniforms.smoothWidth.value = 0.01,
 this.materialHighPassFilter = new Pt({ uniforms: this.highPassUniforms, vertexShader: a.vertexShader, fragmentShader: a.fragmentShader }), this.separableBlurMaterials = [];
    let l = [3, 5, 7, 9, 11];
    r = Math.round(this.resolution.x / 2), o = Math.round(this.resolution.y / 2);
    for (let h = 0; h < this.nMips; h++) this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])), this.separableBlurMaterials[h].uniforms.invSize.value = new ee(1 / r,
 1 / o), r = Math.round(r / 2), o = Math.round(o / 2);
    this.compositeMaterial = this._getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture,
 this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture,
 this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture,
 this.compositeMaterial.uniforms.bloomStrength.value = t, this.compositeMaterial.uniforms.bloomRadius.value = 0.1;
    let c = [1, 0.8, 0.6, 0.4, 0.2];
    this.compositeMaterial.uniforms.bloomFactors.value = c, this.bloomTintColors = [new P(1, 1, 1), new P(1, 1, 1), new P(1, 1, 1), new P(1,
 1, 1), new P(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, this.copyUniforms = oi.clone(zs.uniforms),
 this.blendMaterial = new Pt({ uniforms: this.copyUniforms, vertexShader: zs.vertexShader, fragmentShader: zs.fragmentShader, blending: ct, depthTest: false,
 depthWrite: false, transparent: true }), this._oldClearColor = new ye(), this._oldClearAlpha = 1, this._basic = new nt(), this._fsQuad = new Mi(null);
  }
  dispose() {
    for (let e = 0; e < this.renderTargetsHorizontal.length; e++) this.renderTargetsHorizontal[e].dispose();
    for (let e = 0; e < this.renderTargetsVertical.length; e++) this.renderTargetsVertical[e].dispose();
    this.renderTargetBright.dispose();
    for (let e = 0; e < this.separableBlurMaterials.length; e++) this.separableBlurMaterials[e].dispose();
    this.compositeMaterial.dispose(), this.blendMaterial.dispose(), this._basic.dispose(), this._fsQuad.dispose();
  }
  setSize(e, t) {
    let n = Math.round(e / 2), i = Math.round(t / 2);
    this.renderTargetBright.setSize(n, i);
    for (let r = 0; r < this.nMips; r++) this.renderTargetsHorizontal[r].setSize(n, i), this.renderTargetsVertical[r].setSize(n, i), this.separableBlurMaterials[r].uniforms.invSize.value = new ee(1 / n,
 1 / i), n = Math.round(n / 2), i = Math.round(i / 2);
  }
  render(e, t, n, i, r) {
    e.getClearColor(this._oldClearColor), this._oldClearAlpha = e.getClearAlpha();
    let o = e.autoClear;
    e.autoClear = false, e.setClearColor(this.clearColor, 0), r && e.state.buffers.stencil.setTest(false), this.renderToScreen && (this._fsQuad.material = this._basic,
 this._basic.map = n.texture, e.setRenderTarget(null), e.clear(), this._fsQuad.render(e)), this.highPassUniforms.tDiffuse.value = n.texture,
 this.highPassUniforms.luminosityThreshold.value = this.threshold, this._fsQuad.material = this.materialHighPassFilter, e.setRenderTarget(this.renderTargetBright),
 e.clear(), this._fsQuad.render(e);
    let a = this.renderTargetBright;
    for (let l = 0; l < this.nMips; l++) this._fsQuad.material = this.separableBlurMaterials[l], this.separableBlurMaterials[l].uniforms.colorTexture.value = a.texture,
 this.separableBlurMaterials[l].uniforms.direction.value = s29.BlurDirectionX, e.setRenderTarget(this.renderTargetsHorizontal[l]), e.clear(),
 this._fsQuad.render(e), this.separableBlurMaterials[l].uniforms.colorTexture.value = this.renderTargetsHorizontal[l].texture, this.separableBlurMaterials[l].uniforms.direction.value = s29.BlurDirectionY,
 e.setRenderTarget(this.renderTargetsVertical[l]), e.clear(), this._fsQuad.render(e), a = this.renderTargetsVertical[l];
    this._fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius,
 this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, e.setRenderTarget(this.renderTargetsHorizontal[0]), e.clear(),
 this._fsQuad.render(e), this._fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture,
 r && e.state.buffers.stencil.setTest(true), this.renderToScreen ? (e.setRenderTarget(null), this._fsQuad.render(e)) : (e.setRenderTarget(n),
 this._fsQuad.render(e)), e.setClearColor(this._oldClearColor, this._oldClearAlpha), e.autoClear = o;
  }
  _getSeparableBlurMaterial(e) {
    let t = [];
    for (let n = 0; n < e; n++) t.push(0.39894 * Math.exp(-0.5 * n * n / (e * e)) / e);
    return new Pt({ defines: { KERNEL_RADIUS: e }, uniforms: { colorTexture: { value: null }, invSize: { value: new ee(0.5, 0.5) }, direction: {
 value: new ee(0.5, 0.5) }, gaussianCoefficients: { value: t } }, vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`, fragmentShader: `#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}` });
  }
  _getCompositeMaterial(e) {
    return new Pt({ defines: { NUM_MIPS: e }, uniforms: { blurTexture1: { value: null }, blurTexture2: { value: null }, blurTexture3: { value: null },
 blurTexture4: { value: null }, blurTexture5: { value: null }, bloomStrength: { value: 1 }, bloomFactors: { value: null }, bloomTintColors: {
 value: null }, bloomRadius: { value: 0 } }, vertexShader: `varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`, fragmentShader: `varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}` });
  }
};
Gs.BlurDirectionX = new ee(1, 0);
Gs.BlurDirectionY = new ee(0, 1);
var qr = { name: "OutputShader", uniforms: { tDiffuse: { value: null }, toneMappingExposure: { value: 1 } }, vertexShader: `
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`, fragmentShader: `

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}` };
var gc = class extends hn {
  constructor() {
    super(), this.uniforms = oi.clone(qr.uniforms), this.material = new Lr({ name: qr.name, uniforms: this.uniforms, vertexShader: qr.vertexShader,
 fragmentShader: qr.fragmentShader }), this._fsQuad = new Mi(this.material), this._outputColorSpace = null, this._toneMapping = null;
  }
  render(e, t, n) {
    this.uniforms.tDiffuse.value = n.texture, this.uniforms.toneMappingExposure.value = e.toneMappingExposure, (this._outputColorSpace !== e.outputColorSpace || this._toneMapping !== e.toneMapping) && (this._outputColorSpace = e.outputColorSpace,
 this._toneMapping = e.toneMapping, this.material.defines = {}, rt.getTransfer(this._outputColorSpace) === dt && (this.material.defines.SRGB_TRANSFER = ""),
 this._toneMapping === xa ? this.material.defines.LINEAR_TONE_MAPPING = "" : this._toneMapping === _a ? this.material.defines.REINHARD_TONE_MAPPING = "" : this._toneMapping === ya ? this.material.defines.CINEON_TONE_MAPPING = "" : this._toneMapping === Ps ? this.material.defines.ACES_FILMIC_TONE_MAPPING = "" : this._toneMapping === va ? this.material.defines.AGX_TONE_MAPPING = "" : this._toneMapping === Ea ? this.material.defines.NEUTRAL_TONE_MAPPING = "" : this._toneMapping === Ma && (this.material.defines.CUSTOM_TONE_MAPPING = ""),
 this.material.needsUpdate = true), this.renderToScreen === true ? (e.setRenderTarget(null), this._fsQuad.render(e)) : (e.setRenderTarget(t),
 this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this._fsQuad.render(e));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
};
import { PART_CATALOG as jl, OUTFIT_CATALOG as kx } from "./genetics.js";
var Ax = Object.freeze(["lineage", "expedition", "sandbox"]), Cx = Object.freeze(["m_filter", "m_proboscis", "m_beak", "m_molar", "m_maw", "m_fang",
 "m_mandible", "m_tusk", "m_syrinx", "l_flagella", "l_jet", "l_reptile", "l_sprinter", "l_pillar", "l_insect", "g_claw", "g_pincer", "g_suction",
 "g_feather", "g_hand", "w_horn", "w_poison", "w_shell", "w_mace", "w_quill", "w_spark", "s_beady", "s_stalk", "s_compound", "s_crest", "s_vocal",
 "s_frill", "f_glide", "f_insect", "f_pinion", "f_fin"]), Mv = Object.freeze(["m_filter", "m_proboscis", "m_maw", "l_flagella", "l_jet", "w_quill",
 "s_beady"]), Px = Object.freeze(["t_leaf_crown", "t_bone_helm", "t_shaman_mask", "t_sun_crest", "t_pelt_pauldron", "t_shell_armor", "t_totem_pack",
 "t_spirit_lantern", "t_war_paint", "t_coral_charm", "t_chitin_guard", "t_sage_cloak"]), Ix = Object.freeze(["hull", "dome", "spire", "arch",
 "column", "turret", "wheel", "tread", "pontoon", "sail", "rotor", "wing", "thruster", "saucer", "cockpit", "beacon"]), Dx = Object.freeze(["smooth",
 "spots", "stripes", "scales", "carapace", "biolum"]), Lx = Object.freeze(["herbivore", "omnivore", "carnivore"]), Ux = Object.freeze(["", "herbivore",
 "omnivore", "carnivore"]), Nx = Object.freeze(["", "social", "adaptable", "predator"]), Fx = Object.freeze(["", "friendly", "industrious", "aggressive"]),
 Hx = Object.freeze(["", "cultural", "economic", "military"]), Bx = Object.freeze(["", "ecologist", "bard", "diplomat", "shaman", "wanderer",
 "trader", "knight", "zealot", "warrior"]), Ox = Object.freeze(["cell", "creature", "tribal", "building", "vehicle", "ufo"]), zx = Object.freeze(["active",
 "allied", "extinct", "conquered"]), Gx = Object.freeze(["spice", "flora", "herbivore", "carnivore", "tool"]);
var vv = Object.freeze(["score", "eras", "terraformed", "expeditions"]), Ev = Object.freeze(["totalScore", "erasCleared", "worldsTerraformed",
 "expeditionsCleared", "speciesAllied", "speciesHunted", "tribesUnited", "citiesUnified", "ascensions", "creationsSaved"]), Sv = Object.freeze(["x",
 "y", "z", "r"]), bv = Object.freeze(["id", "bone", "u", "v", "rx", "ry", "rz", "s", "m"]), Tv = Object.freeze(["id", "bone", "s"]), wv = Object.freeze(["kind",
 "x", "y", "z", "rx", "ry", "rz", "sx", "sy", "sz", "c", "m"]), Rv = Object.freeze(["prefix", "suffix", "diet", "c0", "c1", "c2", "pattern",
 "spine", "parts", "outfit", "cityBlocks", "vehicleBlocks", "ufoBlocks"]), Av = Object.freeze(["id", "status", "rel", "hp", "x", "y", "z", "spec"]),
 Cv = Object.freeze(["star", "planet", "tScore", "temp", "atmo", "flora", "fauna", "colonies", "spice", "owner"]), Pv = Object.freeze(["id",
 "rel", "allied", "war", "systems"]), Iv = Object.freeze(["kind", "code", "qty"]), Dv = Object.freeze(["seed", "stage", "moltTier", "brainTier",
 "totemCount", "citiesOwned", "driveRank", "dna", "food", "money", "energy", "hull", "starIdx", "planetIdx", "cellTrait", "creatureTrait", "tribalTrait",
 "civTrait", "archetype", "staffCharges", "ascended", "runScore", "species", "rivals", "planetDeltas", "empires", "cargo"]), Lv = Object.freeze(["slot",
 "kind", "prefix", "suffix", "c0", "c1", "c2", "pattern", "spine", "parts", "outfit", "blocks"]), Uv = Object.freeze(["id", "cleared", "bestScore",
 "stars"]), Nv = Object.freeze(["version", "mode", "unlockedStage", "unlockedParts", "activeExpedition", "lineage", "expeditions", "sporepedia",
 "stats", "records"]), Fv = new Set(Ax), Hv = new Set(Cx), Bv = new Set(Px), Ov = new Set(Ix), zv = new Set(Dx), Gv = new Set(Lx), kv = new Set(Ux),
 Vv = new Set(Nx), Wv = new Set(Fx), Xv = new Set(Hx), Yv = new Set(Bx), qv = new Set(Ox), $v = new Set(zx), Zv = new Set(Gx);
function $r() {
  return { prefix: 0, suffix: 3, diet: "omnivore", c0: 2282478, c1: 959977, c2: 16707722, pattern: "spots", spine: [{ x: 0, y: 0, z: -420, r: 190 },
 { x: 0, y: 20, z: 0, r: 280 }, { x: 0, y: 0, z: 420, r: 220 }], parts: [{ id: "m_proboscis", bone: 2, u: 0, v: 900, rx: 0, ry: 0, rz: 0, s: 100,
 m: false }, { id: "s_beady", bone: 2, u: 420, v: 460, rx: 0, ry: 20, rz: 0, s: 95, m: true }, { id: "l_flagella", bone: 0, u: 260, v: -850,
 rx: 0, ry: 180, rz: 0, s: 105, m: true }], outfit: [], cityBlocks: [{ kind: "column", x: 0, y: 120, z: 0, rx: 0, ry: 0, rz: 0, sx: 140, sy: 180,
 sz: 140, c: 0, m: false }, { kind: "dome", x: 0, y: 280, z: 0, rx: 0, ry: 0, rz: 0, sx: 150, sy: 120, sz: 150, c: 1, m: false }, { kind: "spire",
 x: 0, y: 420, z: 0, rx: 0, ry: 0, rz: 0, sx: 45, sy: 140, sz: 45, c: 2, m: false }], vehicleBlocks: [{ kind: "hull", x: 0, y: 90, z: 0, rx: 0,
 ry: 0, rz: 0, sx: 110, sy: 70, sz: 210, c: 0, m: false }, { kind: "cockpit", x: 0, y: 150, z: 30, rx: 0, ry: 0, rz: 0, sx: 85, sy: 60, sz: 110,
 c: 1, m: false }, { kind: "wheel", x: 115, y: 55, z: 100, rx: 0, ry: 0, rz: 0, sx: 55, sy: 55, sz: 55, c: 2, m: true }, { kind: "wheel", x: 115,
 y: 55, z: -100, rx: 0, ry: 0, rz: 0, sx: 55, sy: 55, sz: 55, c: 2, m: true }, { kind: "turret", x: 0, y: 195, z: -30, rx: 0, ry: 0, rz: 0, sx: 50,
 sy: 45, sz: 85, c: 2, m: false }], ufoBlocks: [{ kind: "saucer", x: 0, y: 100, z: 0, rx: 0, ry: 0, rz: 0, sx: 240, sy: 55, sz: 240, c: 0, m: false },
 { kind: "dome", x: 0, y: 145, z: 0, rx: 0, ry: 0, rz: 0, sx: 120, sy: 90, sz: 120, c: 1, m: false }, { kind: "thruster", x: 120, y: 90, z: -110,
 rx: 0, ry: 0, rz: 0, sx: 45, sy: 45, sz: 80, c: 2, m: true }, { kind: "beacon", x: 0, y: 55, z: 0, rx: 180, ry: 0, rz: 0, sx: 60, sy: 40, sz: 60,
 c: 2, m: false }] };
}
var Zr = new P();
function _n(s31, e, t, n, i, r) {
  let o = 2 * Math.PI * i / 4, a = Math.max(r - 2 * i, 0), l = Math.PI / 4;
  Zr.copy(e), Zr[n] = 0, Zr.normalize();
  let c = 0.5 * o / (o + a), h = 1 - Zr.angleTo(s31) / l;
  return Math.sign(Zr[t]) === 1 ? h * c : a / (o + a) + c + c * (1 - h);
}
var xc = class s30 extends Cn {
  constructor(e = 1, t = 1, n = 1, i = 2, r = 0.1) {
    let o = i * 2 + 1;
    if (r = Math.min(e / 2, t / 2, n / 2, r), super(1, 1, 1, o, o, o), this.type = "RoundedBoxGeometry", this.parameters = { width: e, height: t,
 depth: n, segments: i, radius: r }, o === 1) return;
    let a = this.toNonIndexed();
    this.index = null, this.attributes.position = a.attributes.position, this.attributes.normal = a.attributes.normal, this.attributes.uv = a.attributes.uv;
    let l = new P(), c = new P(), h = new P(e, t, n).divideScalar(2).subScalar(r), p = this.attributes.position.array, u = this.attributes.normal.array,
 d = this.attributes.uv.array, g = p.length / 6, x = new P(), m = 0.5 / o;
    for (let f = 0, _ = 0; f < p.length; f += 3, _ += 2) switch (l.fromArray(p, f), c.copy(l), c.x -= Math.sign(c.x) * m, c.y -= Math.sign(c.y) * m,
 c.z -= Math.sign(c.z) * m, c.normalize(), p[f + 0] = h.x * Math.sign(l.x) + c.x * r, p[f + 1] = h.y * Math.sign(l.y) + c.y * r, p[f + 2] = h.z * Math.sign(l.z) + c.z * r,
 u[f + 0] = c.x, u[f + 1] = c.y, u[f + 2] = c.z, Math.floor(f / g)) {
      case 0:
        x.set(1, 0, 0), d[_ + 0] = _n(x, c, "z", "y", r, n), d[_ + 1] = 1 - _n(x, c, "y", "z", r, t);
        break;
      case 1:
        x.set(-1, 0, 0), d[_ + 0] = 1 - _n(x, c, "z", "y", r, n), d[_ + 1] = 1 - _n(x, c, "y", "z", r, t);
        break;
      case 2:
        x.set(0, 1, 0), d[_ + 0] = 1 - _n(x, c, "x", "z", r, e), d[_ + 1] = _n(x, c, "z", "x", r, n);
        break;
      case 3:
        x.set(0, -1, 0), d[_ + 0] = 1 - _n(x, c, "x", "z", r, e), d[_ + 1] = 1 - _n(x, c, "z", "x", r, n);
        break;
      case 4:
        x.set(0, 0, 1), d[_ + 0] = 1 - _n(x, c, "x", "y", r, e), d[_ + 1] = 1 - _n(x, c, "y", "x", r, t);
        break;
      case 5:
        x.set(0, 0, -1), d[_ + 0] = _n(x, c, "x", "y", r, e), d[_ + 1] = 1 - _n(x, c, "y", "x", r, t);
        break;
    }
  }
  static fromJSON(e) {
    return new s30(e.width, e.height, e.depth, e.segments, e.radius);
  }
};
function Vn(s31, e) {
  let t = Math.sin(s31 * 127.1 + e * 311.7) * 43758.5453123;
  return t - Math.floor(t);
}
function ks(s31, e) {
  let t = Math.floor(s31), n = Math.floor(e), i = s31 - t, r = e - n, o = i * i * (3 - 2 * i), a = r * r * (3 - 2 * r), l = Vn(t, n), c = Vn(t + 1,
 n), h = Vn(t, n + 1), p = Vn(t + 1, n + 1);
  return l + (c - l) * o + (h - l) * a + (l - c - h + p) * o * a;
}
function Wi(s31, e, t = 4) {
  let n = 0, i = 0.52, r = 1, o = 0;
  for (let a = 0; a < t; a++) n += i * ks(s31 * r, e * r), o += i, i *= 0.5, r *= 2.05;
  return n / (o || 1);
}
function ud(s31, e, t = 4) {
  let n = 0, i = 0.55, r = 1, o = 1;
  for (let a = 0; a < t; a++) {
    let l = 1 - Math.abs(ks(s31 * r, e * r) * 2 - 1);
    l = l * l * o, o = Math.max(0.2, Math.min(1, l * 1.8)), n += l * i, r *= 2.09, i *= 0.48;
  }
  return n;
}
function yn(s31, e, t, { repeatX: n = 1, repeatY: i = 1, srgb: r = true, clamp: o = false } = {}) {
  let a = document.createElement("canvas");
  a.width = s31, a.height = e;
  let l = a.getContext("2d");
  t(l, s31, e);
  let c = new an(a);
  return c.wrapS = o ? Qt : Hn, c.wrapT = o ? Qt : Hn, c.repeat.set(n, i), r && (c.colorSpace = bt), c.anisotropy = 4, c;
}
var _c = null;
function un() {
  if (_c) return _c;
  let s31 = yn(128, 128, (x, m, f) => {
    let _ = x.createRadialGradient(m / 2, f / 2, 0, m / 2, f / 2, m / 2);
    _.addColorStop(0, "rgba(255, 255, 255, 1.0)"), _.addColorStop(0.18, "rgba(255, 252, 240, 0.85)"), _.addColorStop(0.45, "rgba(200, 235, 255, 0.32)"),
 _.addColorStop(0.75, "rgba(120, 190, 255, 0.08)"), _.addColorStop(1, "rgba(0, 0, 0, 0.0)"), x.fillStyle = _, x.fillRect(0, 0, m, f);
  }, { clamp: true }), e = yn(256, 256, (x, m, f) => {
    let _ = x.createImageData(m, f), M = _.data;
    for (let y = 0; y < f; y++) {
      let b = (y / f - 0.5) * 2;
      for (let v = 0; v < m; v++) {
        let w = (v / m - 0.5) * 2, A = Math.max(0, 1 - Math.hypot(w, b)), E = Wi(v * 0.03 + 4.1, y * 0.03 + 8.7, 4), S = Math.pow(A, 1.85) * Math.pow(E,
 1.5) * 255, I = (y * m + v) * 4;
        M[I] = 255, M[I + 1] = 255, M[I + 2] = 255, M[I + 3] = Math.min(255, Math.max(0, Math.floor(S * 1.45)));
      }
    }
    x.putImageData(_, 0, 0);
  }, { clamp: true }), t = yn(256, 256, (x, m, f) => {
    let _ = x.createImageData(m, f), M = _.data;
    for (let y = 0; y < f; y++) {
      let b = y / f * Math.PI * 2;
      for (let v = 0; v < m; v++) {
        let w = v / m * Math.PI * 2, A = Math.cos(w) * 2.2 + 7, E = Math.sin(w) * 2.2 + 7, S = Math.cos(b) * 2.2 + 3, I = Math.sin(b) * 2.2 + 3,
 L = Wi(A + S * 0.65, E + I * 0.65, 3), U = ks(A * 4.5 + I, E * 4.5 + S), F = Math.max(150, Math.min(255, Math.floor(195 + (L - 0.5) * 75 + (U - 0.5) * 44))),
 B = (y * m + v) * 4;
        M[B] = F, M[B + 1] = Math.min(255, F + 4), M[B + 2] = Math.max(140, F - 5), M[B + 3] = 255;
      }
    }
    x.putImageData(_, 0, 0);
  }, { repeatX: 16, repeatY: 10 }), n = yn(256, 256, (x, m, f) => {
    let _ = x.createImageData(m, f), M = _.data;
    for (let y = 0; y < f; y++) {
      let b = y / f * Math.PI * 2;
      for (let v = 0; v < m; v++) {
        let w = v / m * Math.PI * 2, A = Math.cos(w) * 2.5 + 2, E = Math.sin(w) * 2.5 + 2, S = Math.cos(b) * 2.5 + 5, I = ud(A + S * 0.7, E + Math.sin(b) * 2.5,
 3), L = ks(A * 6, E * 6 + S * 3), U = Math.max(0, Math.min(255, Math.floor(95 + I * 115 + (L - 0.5) * 50))), F = (y * m + v) * 4;
        M[F] = U, M[F + 1] = U, M[F + 2] = U, M[F + 3] = 255;
      }
    }
    x.putImageData(_, 0, 0);
  }, { repeatX: 18, repeatY: 12, srgb: false }), i = yn(256, 256, (x, m, f) => {
    let _ = x.createImageData(m, f), M = _.data;
    for (let y = 0; y < f; y++) {
      let b = y / f * Math.PI * 2;
      for (let v = 0; v < m; v++) {
        let w = v / m * Math.PI * 2, A = Math.sin(w * 3 + Math.cos(b * 2) * 1.6) * 0.5 + 0.5, E = Math.cos(b * 4 - Math.sin(w * 3) * 1.5) * 0.5 + 0.5,
 S = Math.sin((w + b) * 5) * 0.5 + 0.5, I = Math.pow(1 - Math.abs(A - E), 4) * 0.75 + Math.pow(S, 5) * 0.25, L = (y * m + v) * 4;
        M[L] = Math.min(255, Math.floor(40 + I * 190)), M[L + 1] = Math.min(255, Math.floor(155 + I * 100)), M[L + 2] = Math.min(255, Math.floor(205 + I * 50)),
 M[L + 3] = 255;
      }
    }
    x.putImageData(_, 0, 0);
  }, { repeatX: 10, repeatY: 6 }), r = yn(128, 128, (x, m, f) => {
    let _ = x.createImageData(m, f), M = _.data;
    for (let y = 0; y < f; y++) {
      let b = y / f * Math.PI * 2;
      for (let v = 0; v < m; v++) {
        let w = v / m * Math.PI * 2, A = Math.sin(w * 5 + Math.cos(b * 4) * 1.4) * 0.5 + Math.cos(b * 6 - Math.sin(w * 5) * 1.3) * 0.5, E = Math.max(0,
 Math.min(255, Math.floor(128 + A * 72))), S = (y * m + v) * 4;
        M[S] = E, M[S + 1] = E, M[S + 2] = E, M[S + 3] = 255;
      }
    }
    x.putImageData(_, 0, 0);
  }, { repeatX: 14, repeatY: 9, srgb: false }), o = yn(256, 256, (x, m, f) => {
    let _ = x.createImageData(m, f), M = _.data;
    for (let y = 0; y < f; y++) for (let b = 0; b < m; b++) {
      let v = b / 12 % 1 - 0.5, w = (y / 12 + Math.floor(b / 12) % 2 * 0.5) % 1 - 0.5, A = Math.max(0, 1 - Math.hypot(v, w) * 2.05), E = ks(b * 0.25,
 y * 0.25), S = Math.max(0, Math.min(255, Math.floor(90 + A * 115 + E * 35))), I = (y * m + b) * 4;
      M[I] = S, M[I + 1] = S, M[I + 2] = S, M[I + 3] = 255;
    }
    x.putImageData(_, 0, 0);
  }, { repeatX: 5, repeatY: 3, srgb: false }), a = yn(128, 128, (x, m, f) => {
    let _ = m / 2, M = f / 2;
    x.fillStyle = "#ffffff", x.fillRect(0, 0, m, f);
    let y = x.createRadialGradient(_, M, 8, _, M, 58);
    y.addColorStop(0, "#0f172a"), y.addColorStop(0.28, "#0f172a"), y.addColorStop(0.32, "#f59e0b"), y.addColorStop(0.68, "#d97706"), y.addColorStop(0.86,
 "#451a03"), y.addColorStop(0.9, "#f8fafc"), y.addColorStop(1, "#e2e8f0"), x.fillStyle = y, x.fillRect(0, 0, m, f), x.strokeStyle = "rgba(254, 240, 138, 0.42)",
 x.lineWidth = 1.4;
    for (let b = 0; b < 42; b++) {
      let v = b / 42 * Math.PI * 2;
      x.beginPath(), x.moveTo(_ + Math.cos(v) * 19, M + Math.sin(v) * 19), x.lineTo(_ + Math.cos(v + 0.04) * 48, M + Math.sin(v + 0.04) * 48),
 x.stroke();
    }
  }, { clamp: true }), l = yn(256, 256, (x, m, f) => {
    x.fillStyle = "#dbe4ee", x.fillRect(0, 0, m, f), x.strokeStyle = "rgba(15, 23, 42, 0.42)", x.lineWidth = 2;
    for (let _ = 0; _ < f; _ += 32) {
      x.beginPath(), x.moveTo(0, _), x.lineTo(m, _), x.stroke();
      let M = _ / 32 % 2 * 32;
      for (let y = M; y < m; y += 64) x.fillStyle = (y + _) % 96 === 0 ? "rgba(255,255,255,0.2)" : "rgba(51,65,85,0.12)", x.fillRect(y + 2, _ + 2,
 60, 28), x.strokeRect(y, _, 64, 32);
    }
  }, { repeatX: 2, repeatY: 2 }), c = yn(128, 128, (x, m, f) => {
    x.fillStyle = "#000000", x.fillRect(0, 0, m, f);
    for (let _ = 10; _ < f - 10; _ += 16) for (let M = 8; M < m - 8; M += 14) Vn(M, _) > 0.28 && (x.fillStyle = Vn(M + 3, _) > 0.5 ? "#fde047" : "#38bdf8",
 x.fillRect(M, _, 8, 9));
  }, { repeatX: 2, repeatY: 2 }), h = yn(128, 128, (x, m, f) => {
    x.fillStyle = "#c28538", x.fillRect(0, 0, m, f);
    for (let _ = 0; _ < 420; _++) {
      let M = Vn(_, 4) * m, y = Vn(_, 17) * f;
      x.strokeStyle = _ % 2 === 0 ? "rgba(254, 240, 188, 0.34)" : "rgba(78, 42, 12, 0.38)", x.lineWidth = 2, x.beginPath(), x.moveTo(M, y), x.lineTo(M + (Vn(_,
 9) - 0.5) * 7, y + 14), x.stroke();
    }
  }, { repeatX: 3, repeatY: 2 }), p = yn(128, 128, (x, m, f) => {
    x.fillStyle = "#6b4423", x.fillRect(0, 0, m, f);
    for (let _ = 0; _ < m; _ += 3) {
      let M = Vn(_, 21);
      x.fillStyle = M > 0.5 ? "rgba(255,230,200,0.12)" : "rgba(30,15,5,0.26)", x.fillRect(_, 0, 2, f);
    }
  }, { repeatX: 2, repeatY: 2 }), u = (() => {
    let x = new Ae(1, 16, 12), m = x.attributes.position;
    for (let f = 0; f < m.count; f++) {
      let _ = m.getX(f), M = m.getY(f), y = m.getZ(f), b = 1 + 0.15 * Math.sin(_ * 3.2 + M * 2.4) + 0.12 * Math.cos(y * 3.4 - _ * 2.1) + 0.09 * (ks(_ * 1.8 + 4.2,
 y * 1.8 + M * 1.5) - 0.5), v = M < -0.2 ? 0.76 : 1;
      m.setXYZ(f, _ * b, M * b * v * 0.86, y * b);
    }
    return x.computeVertexNormals(), x;
  })(), d = (() => {
    let x = new Pn(1, 2), m = x.attributes.position;
    for (let f = 0; f < m.count; f++) {
      let _ = m.getX(f), M = m.getY(f), y = m.getZ(f), b = 0.76 + 0.36 * ud(_ * 1.5 + 2.3, M * 1.5 + y * 1.4, 3);
      m.setXYZ(f, _ * b, M * b * 0.84, y * b);
    }
    return x.computeVertexNormals(), x;
  })(), g = new xc(1, 1, 1, 3, 0.12);
  return _c = { textures: { glowSprite: s31, nebulaCloud: e, terrainDetail: t, terrainBump: n, waterCaustics: i, waterBump: r, skinBump: o, eyeIris: a,
 hullPanels: l, cityWindowsEmissive: c, thatch: h, bark: p }, geometries: { foliageCanopyGeo: u, boulderGeo: d, roundBoxGeo: g } }, _c;
}
var yc = 185e-5;
function tn(s31) {
  return new ye(typeof s31 == "number" ? s31 : 2282478);
}
function kt(s31, e = 1) {
  let t = Math.round(s31.r * 255), n = Math.round(s31.g * 255), i = Math.round(s31.b * 255);
  return e < 1 ? `rgba(${t},${n},${i},${e})` : `rgb(${t},${n},${i})`;
}
var Xi = /* @__PURE__ */ new Map();
function Vx(s31, e, t, n) {
  let i = `${s31}:${e}:${t}:${n}`;
  if (Xi.has(i)) return Xi.get(i);
  let r = tn(e), o = tn(t), a = tn(n), l = o.clone().multiplyScalar(0.55), c = a.clone().lerp(new ye(16776171), 0.35), h = 512, p = 512, u = document.createElement("canvas");
  u.width = h, u.height = p;
  let d = u.getContext("2d"), g = d.createLinearGradient(0, 0, 0, p);
  g.addColorStop(0, kt(l)), g.addColorStop(0.22, kt(o)), g.addColorStop(0.56, kt(r)), g.addColorStop(0.84, kt(c)), g.addColorStop(1, kt(c)),
 d.fillStyle = g, d.fillRect(0, 0, h, p);
  for (let _ = 0; _ < 180; _++) {
    let M = _ * 137.5 % h, y = _ * 93.1 % (p * 0.78), b = 14 + _ % 5 * 9, v = d.createRadialGradient(M, y, 0, M, y, b), w = _ % 2 === 0 ? o : r;
    v.addColorStop(0, kt(w, 0.16)), v.addColorStop(1, kt(w, 0)), d.fillStyle = v, d.beginPath(), d.arc(M, y, b, 0, Math.PI * 2), d.fill();
  }
  let x = null;
  if (s31 === "spots") for (let _ = 0; _ < 8; _++) for (let M = 0; M < 10; M++) {
    let y = 26 + _ * 46;
    if (y > p * 0.76) continue;
    let b = (M * 52 + _ % 2 * 26) % h, v = 11 + (_ + M) % 3 * 4.5;
    d.fillStyle = kt(l, 0.78), d.beginPath(), d.ellipse(b, y, v * 1.15, v * 0.92, (_ - M) * 0.2, 0, Math.PI * 2), d.fill(), d.fillStyle = kt(a,
 0.85), d.beginPath(), d.ellipse(b, y, v * 0.56, v * 0.45, (_ - M) * 0.2, 0, Math.PI * 2), d.fill();
  }
  else if (s31 === "stripes") for (let _ = 0; _ < 14; _++) {
    let M = _ / 14 * h + 16;
    d.fillStyle = kt(l, 0.75), d.beginPath(), d.moveTo(M - 11, 0), d.quadraticCurveTo(M + 14, p * 0.34, M - 3, p * 0.72), d.quadraticCurveTo(M - 16,
 p * 0.36, M + 6, 0), d.fill(), d.strokeStyle = kt(a, 0.45), d.lineWidth = 2.5, d.stroke();
  }
  else if (s31 === "scales") for (let _ = 0; _ < p * 0.82; _ += 20) {
    let M = _ / 20 % 2 * 16;
    for (let y = -16; y < h + 16; y += 32) d.strokeStyle = kt(l, 0.55), d.lineWidth = 2.2, d.beginPath(), d.arc(y + M, _, 16, 0.15 * Math.PI,
 0.85 * Math.PI), d.stroke(), d.fillStyle = kt(a, 0.16), d.beginPath(), d.arc(y + M, _ + 5, 6, 0, Math.PI * 2), d.fill();
  }
  else if (s31 === "carapace") for (let _ = 0; _ < h; _ += 48) d.fillStyle = kt(l, 0.48), d.fillRect(_, 0, 6, p * 0.62), d.fillStyle = kt(a,
 0.22), d.fillRect(_ + 8, 8, 34, p * 0.46);
  else if (s31 === "biolum") {
    let _ = document.createElement("canvas");
    _.width = 256, _.height = 256;
    let M = _.getContext("2d");
    M.fillStyle = "#000000", M.fillRect(0, 0, 256, 256);
    for (let [y, b] of [[d, 1], [M, 0.5]]) {
      y.strokeStyle = kt(a, 0.85), y.lineWidth = 3 * b;
      for (let v = 0; v < 5; v++) {
        y.beginPath();
        for (let w = 0; w <= h * b; w += 12 * b) {
          let A = (55 + v * 45 + Math.sin(w * 0.04 + v) * 18) * b;
          w === 0 ? y.moveTo(w, A) : y.lineTo(w, A);
        }
        y.stroke();
      }
      for (let v = 0; v < 36; v++) {
        let w = v * 79 % h * b, A = (28 + v * 53 % (p * 0.68)) * b, E = y.createRadialGradient(w, A, 0, w, A, 10 * b);
        E.addColorStop(0, "#ffffff"), E.addColorStop(0.45, kt(a, 0.95)), E.addColorStop(1, "rgba(0,0,0,0)"), y.fillStyle = E, y.beginPath(),
 y.arc(w, A, 10 * b, 0, Math.PI * 2), y.fill();
      }
    }
    x = new an(_), x.wrapS = Hn, x.wrapT = Qt, x.colorSpace = bt;
  }
  let m = new an(u);
  if (m.wrapS = Hn, m.wrapT = Qt, m.colorSpace = bt, m.anisotropy = 4, Xi.size > 72) {
    let _ = Xi.keys().next().value, M = Xi.get(_);
    M?.map?.dispose(), M?.emissiveTex?.dispose(), Xi.delete(_);
  }
  let f = { map: m, emissiveTex: x };
  return Xi.set(i, f), f;
}
function Wx(s31, e, t) {
  if (t >= 1) return s31;
  let n = (1 - t * t) ** 2;
  return s31 + e * n;
}
function Xx(s31, e, t, n) {
  let i = new Ts(s31, false, "catmullrom", 0.45), r = 54, o = 28, a = [], l = [], c = [], h = i.computeFrenetFrames(r, false), p = (g) => {
    let x = g * (e.length - 1), m = Math.min(e.length - 1, Math.max(0, Math.floor(x))), f = Math.min(e.length - 1, m + 1), _ = x - m, M = _ * _ * (3 - 2 * _),
 y = e[m] * (1 - M) + e[f] * M;
    if (g < 0.11) {
      let b = g / 0.11;
      y *= Math.sqrt(Math.max(0.015, 1 - (1 - b) * (1 - b)));
    } else if (g > 0.89) {
      let b = (1 - g) / 0.11;
      y *= Math.sqrt(Math.max(0.015, 1 - (1 - b) * (1 - b)));
    }
    return y;
  };
  for (let g = 0; g <= r; g++) {
    let x = g / r, m = i.getPointAt(x), f = h.tangents[g], _ = Math.abs(f.y) > 0.94 ? new P(1, 0, 0) : new P(0, 1, 0), M = new P().crossVectors(_,
 f).normalize(), y = new P().crossVectors(f, M).normalize(), b = p(x);
    for (let v = 0; v <= o; v++) {
      let w = v / o * Math.PI * 2, A = Math.cos(w), E = Math.sin(w), S = new P().addScaledVector(M, A).addScaledVector(y, E), I = b;
      if (n) I *= 1 + 0.04 * (Wi(x * 4.5 + 1.2, A * 1.5 + E * 1.5, 2) - 0.5);
      else {
        let B = E > 0.55 ? Math.pow((E - 0.55) / 0.45, 2) * 0.08 * Math.sin(x * Math.PI * 10) * 0.4 + (E > 0.7 ? 0.045 : 0) : 0, k = E < -0.35 ? -0.05 * Math.pow((-E - 0.35) / 0.65,
 1.5) : 0;
        I *= 1 + B + k;
      }
      for (let B of t) {
        let k = (x - B.t) * 4.2, q = S.distanceTo(B.dir) * 1.08;
        I = Wx(I, B.bulge, Math.hypot(k, q));
      }
      let L = m.x + S.x * I, U = m.y + S.y * I * (n ? 0.82 : 0.96), F = m.z + S.z * I;
      a.push(L, U, F), l.push(x * 1.6, (E + 1) * 0.5);
    }
  }
  let u = o + 1;
  for (let g = 0; g < r; g++) for (let x = 0; x < o; x++) {
    let m = g * u + x, f = (g + 1) * u + x, _ = (g + 1) * u + x + 1, M = g * u + x + 1;
    c.push(m, f, M, f, _, M);
  }
  let d = new at();
  return d.setAttribute("position", new Ye(a, 3)), d.setAttribute("uv", new Ye(l, 2)), d.setIndex(c), d.computeVertexNormals(), { geom: d, curve: i };
}
function Yx(s31, e, t, n, i, r) {
  let o = new fe(), a = new fe(), l = new fe();
  if (o.add(a, l), s31 === "beak") {
    let c = new N(new Ae(0.14, 14, 10), e);
    c.scale.set(1.05, 0.82, 0.85), c.position.set(0, 0.03, 0.05);
    let h = new N(new ot(0.135, 0.46, 16), i);
    h.rotation.x = Math.PI * 0.54, h.scale.set(0.88, 1, 0.72), h.position.set(0, 0.03, 0.24);
    let p = new N(new ot(0.105, 0.36, 14), i);
    p.rotation.x = Math.PI * 0.47, p.scale.set(0.82, 1, 0.62), p.position.set(0, -0.04, 0.19), a.add(c, h), l.add(p);
  } else if (s31 === "proboscis" || s31 === "syrinx") {
    let c = new N(new Ae(0.14, 14, 12), e);
    c.scale.set(1, 0.85, 1.1);
    let h = new N(new et(0.052, 0.115, 0.46, 16), t);
    h.rotation.x = Math.PI / 2, h.position.z = 0.23;
    let p = new N(new yt(0.068, 0.024, 10, 18), n);
    if (p.position.z = 0.45, a.add(c, h, p), s31 === "syrinx") for (let u of [-1, 1]) {
      let d = new N(new et(0.032, 0.05, 0.26, 12), i);
      d.rotation.x = Math.PI / 2, d.rotation.z = u * 0.3, d.position.set(u * 0.11, 0.03, 0.18), a.add(d);
    }
  } else if (s31 === "filter") {
    let c = new N(new yt(0.14, 0.04, 10, 18), e);
    c.position.z = 0.1, a.add(c);
    for (let h = -4; h <= 4; h++) {
      let p = new N(new Ut(0.012, 0.2, 4, 8), n);
      p.rotation.x = Math.PI / 2.2, p.rotation.y = h * 0.08, p.position.set(h * 0.032, -0.02, 0.19), l.add(p);
    }
  } else if (s31 === "mandible") {
    let c = new N(new Ae(0.15, 14, 10), e);
    c.scale.set(1.1, 0.65, 1), a.add(c);
    for (let h of [-1, 1]) {
      let p = new N(new ot(0.055, 0.36, 10), i);
      p.rotation.x = Math.PI * 0.5, p.rotation.y = -h * 0.34, p.position.set(h * 0.13, -0.02, 0.2), l.add(p);
    }
  } else {
    let c = new N(new Ae(0.18, 16, 12), e);
    c.scale.set(1.02, 0.58, 1.48), c.position.set(0, 0.055, 0.14);
    let h = new N(new Ae(0.145, 12, 8), r);
    h.scale.set(0.92, 0.26, 1.28), h.position.set(0, 0.015, 0.14), a.add(c, h);
    for (let u of [-1, 1]) {
      let d = new N(new Ae(0.028, 8, 6), i);
      d.position.set(u * 0.075, 0.095, 0.31), a.add(d);
    }
    let p = new N(new Ae(0.155, 16, 12), t);
    if (p.scale.set(0.92, 0.44, 1.35), p.position.set(0, -0.05, 0.13), l.add(p), s31 === "fang") for (let u of [-1, 1]) {
      let d = new N(new ot(0.034, 0.24, 10), n);
      d.rotation.x = Math.PI * 0.94, d.position.set(u * 0.1, -0.06, 0.26), a.add(d);
    }
    else if (s31 === "tusk") for (let u of [-1, 1]) {
      let d = new N(new ot(0.038, 0.28, 10), n);
      d.rotation.x = -Math.PI * 0.28, d.rotation.z = -u * 0.22, d.position.set(u * 0.13, 0.04, 0.24), l.add(d);
    }
    else for (let u = -2; u <= 2; u++) {
      if (u === 0) continue;
      let d = new N(new ot(0.024, 0.095, 8), n);
      d.rotation.x = Math.PI, d.position.set(u * 0.042, -0.02, 0.25 - Math.abs(u) * 0.02), a.add(d);
    }
  }
  return o.userData = { kind: "mouth", upperJaw: a, lowerJaw: l }, o;
}
function qx(s31, e, t, n) {
  let { textures: i } = un(), r = new fe(), o = r;
  if (s31 === "eye_stalk") {
    let a = new N(new Ae(0.075, 10, 8), e), l = new N(new Ut(0.038, 0.26, 6, 12), e);
    l.rotation.z = -0.32, l.position.set(0.06, 0.15, 0), r.add(a, l), o = new fe(), o.position.set(0.12, 0.3, 0.02), r.add(o);
  }
  if (s31 === "eye_compound") {
    let a = new N(new Pn(0.138, 2), new Je({ color: n, roughness: 0.15, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.08 })), l = new N(new yt(0.132,
 0.028, 8, 18), t);
    a.position.z = 0.02, o.add(l, a);
  } else {
    let l = new N(new Ae(0.14364, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.38), e);
    l.rotation.x = -0.72, o.add(l);
    let c = new Je({ map: i.eyeIris, roughness: 0.05, metalness: 0.02, clearcoat: 1, clearcoatRoughness: 0.03 }), h = new N(new Ae(0.126, 20,
 16), c);
    h.rotation.y = -Math.PI / 2, o.add(h);
    let p = new nt({ color: 16777215 }), u = new N(new Ae(0.126 * 0.17, 8, 6), p);
    u.position.set(0.126 * 0.24, 0.126 * 0.28, 0.126 * 0.92);
    let d = new N(new Ae(0.126 * 0.085, 6, 6), p);
    d.position.set(-0.126 * 0.18, -0.126 * 0.16, 0.126 * 0.95), o.add(u, d);
  }
  return r.userData = { kind: "eye", head: o }, r;
}
var $x = new P(0, 1, 0);
function Mc(s31, e, t, n, i) {
  let r = new P().subVectors(e, s31), o = Math.max(0.02, r.length()), a = new N(new et(n, t, o, 14), i);
  return a.position.copy(s31).add(e).multiplyScalar(0.5), a.quaternion.setFromUnitVectors($x, r.normalize()), a;
}
function Zx(s31, e, t, n, i, r) {
  let o = new fe(), a = s31 === "pillar_leg", l = s31 === "sprinter_leg", c = s31 === "insect_leg", h = Math.max(0.32, r * 0.54), p = Math.max(0.34,
 r * 0.56), u = a ? 0.15 : c ? 0.056 : 0.108, d = new P(0, 0, 0), g = new P(e * (c ? 0.24 : 0.12), -h * 0.88, l ? -0.11 : 0.04), x = new N(new Ae(u * 1.3,
 14, 12), t);
  x.scale.set(0.95, 1.15, 1.18);
  let m = Mc(d, g, u * 1.12, u * 0.86, t);
  o.add(x, m);
  let f = new fe();
  f.position.copy(g), o.add(f);
  let _ = new N(new Ae(u * 0.9, 12, 10), n), M = new P(0, -p * 0.92, l ? 0.1 : 0.04), y = Mc(d, M, u * 0.84, u * 0.64, n);
  f.add(_, y);
  let b = new fe();
  b.position.copy(M), f.add(b);
  let v = new N(new Ae(u * 0.66, 10, 8), n);
  if (b.add(v), c) {
    let L = new N(new ot(u * 0.72, 0.22, 10), i);
    L.rotation.x = Math.PI * 0.78, L.position.set(0, -0.04, 0.06), b.add(L);
  } else {
    let L = new N(new Ae(u * 1.12, 14, 10), n);
    L.scale.set(1.12, 0.5, 1.48), L.position.set(0, -0.02, 0.05), b.add(L);
    for (let U = -1; U <= 1; U++) {
      let F = new N(new ot(a ? 0.042 : 0.028, a ? 0.09 : 0.14, 10), i);
      F.rotation.x = Math.PI * 0.48, F.rotation.y = U * 0.22, F.position.set(U * u * 0.75, -0.03, u * 1.45), b.add(F);
    }
  }
  let w = Math.max(0.18, Math.hypot(g.y, g.z)), A = Math.max(0.18, Math.hypot(M.y, M.z)), E = Math.atan2(g.z, -g.y), S = Math.atan2(M.z, -M.y),
 I = -Math.max(0.34, r - 0.035);
  return o.userData = { kind: "leg", sideSign: e, kneePivot: f, footPivot: b, shape: s31, isDigitigrade: l || c, L1: w, L2: A, restA1: E, restA2: S,
 groundY: I }, o;
}
function Jx(s31, e, t, n, i, r = "") {
  let o = new fe(), a = new P(0, 0, 0), l = new P(e * 0.22, -0.17, 0.05), c = new P(e * 0.05, -0.06, 0.24), h = new N(new Ae(0.095, 12, 10),
 t), p = Mc(a, l, 0.076, 0.062, t);
  o.add(h, p);
  let u = new fe();
  u.position.copy(l), o.add(u);
  let d = new N(new Ae(0.064, 10, 8), n), g = Mc(a, c, 0.06, 0.048, n), x = new N(new Ae(0.055, 10, 8), n);
  if (x.scale.set(1.1, 0.72, 1.2), x.position.copy(c), u.add(d, g, x), s31 === "pincer_arm") {
    let f = new N(new ot(0.055, 0.32, 10), i);
    f.rotation.x = Math.PI * 0.68, f.position.set(c.x, c.y - 0.06, c.z + 0.12), u.add(f);
  } else if (s31 === "feather_arm") for (let f = 0; f < 4; f++) {
    let _ = new N(new ot(0.032, 0.26, 8), n);
    _.rotation.x = -Math.PI * 0.35, _.position.set(c.x * (0.4 + f * 0.2), -0.04 - f * 0.02, 0.06 + f * 0.04), u.add(_);
  }
  else for (let f = -1; f <= 1; f++) {
    let _ = new N(new Ut(0.015, 0.08, 4, 8), i);
    _.rotation.x = Math.PI * 0.44, _.rotation.y = f * 0.24, _.position.set(c.x + f * 0.036, c.y - 0.015, c.z + 0.065), u.add(_);
  }
  let m = new fe();
  if (m.position.copy(c), u.add(m), r && e > 0) {
    let f = new Ne({ color: 7877903, roughness: 0.78 });
    if (r === "hunter") {
      let _ = new N(new et(0.018, 0.018, 1.15, 8), f);
      _.rotation.x = Math.PI * 0.42;
      let M = new N(new ot(0.048, 0.22, 6), new Ne({ color: 14870768, metalness: 0.65, roughness: 0.25 }));
      M.rotation.x = Math.PI * 0.42, M.position.set(0, 0.14, 0.56), m.add(_, M);
    } else if (r === "musician") {
      let _ = new N(new et(0.018, 0.015, 0.36, 8), f), M = new N(new Ae(0.095, 12, 10), new Ne({ color: 16096779, roughness: 0.35 }));
      M.position.y = 0.2, m.add(_, M);
    }
  }
  return o.userData = { kind: "arm", sideSign: e, elbow: u, toolSocket: m, shape: s31 }, o;
}
function Kx(s31, e, t, n, i) {
  let r = new fe(), o = e;
  if (s31 === "wing_pinion") {
    let a = new N(new Ut(0.032, 0.42, 6, 10), t);
    a.rotation.z = -o * Math.PI * 0.44, a.position.set(o * 0.24, 0.06, 0.04), r.add(a);
    for (let l = 0; l < 7; l++) {
      let c = l / 6, h = new N(new Ut(0.036, 0.38 - c * 0.12, 4, 10), l % 2 === 0 ? n : i);
      h.scale.set(0.35, 1, 1.45), h.rotation.z = -o * (0.65 + c * 0.62), h.rotation.y = o * (-0.12 - c * 0.18), h.position.set(o * (0.22 + c * 0.48),
 0.05 - c * 0.04, -0.04 - c * 0.14), r.add(h);
    }
  } else if (s31 === "wing_insect") {
    let a = new Je({ color: i.color, transparent: true, opacity: 0.58, roughness: 0.08, metalness: 0.25, clearcoat: 1, side: vt });
    for (let l = 0; l < 2; l++) {
      let c = l === 0 ? 0.82 : 0.64, h = new N(new Ae(0.5, 16, 10), a);
      h.scale.set(c, 0.03, l === 0 ? 0.26 : 0.22), h.position.set(o * c * 0.48, 0.06, l === 0 ? 0.08 : -0.14), h.rotation.y = o * (l === 0 ? 0.14 : -0.22),
 r.add(h);
    }
  } else {
    let a = s31 === "fin" ? 0.42 : 0.84, l = new at(), c = new Float32Array([0, 0, 0.14, o * a * 0.52, 0.15, 0.24, o * a, 0.06, -0.06, o * a * 0.66,
 -0.05, -0.36, o * a * 0.32, -0.04, -0.32, 0, -0.02, -0.24]);
    l.setAttribute("position", new xt(c, 3)), l.setIndex([0, 1, 5, 1, 4, 5, 1, 2, 3, 1, 3, 4]), l.computeVertexNormals();
    let h = new N(l, new Je({ color: n.color, roughness: 0.36, clearcoat: 0.35, side: vt })), p = new N(new Ut(0.022, a * 0.88, 6, 10), t);
    p.rotation.z = -o * Math.PI * 0.46, p.position.set(o * a * 0.46, 0.07, 0.05), r.add(h, p);
  }
  return r.userData = { kind: "wing", sideSign: e, shape: s31 }, r;
}
function jx(s31, e, t, n, i) {
  let r = new fe();
  if (s31 === "flagella") {
    for (let o = 0; o < 6; o++) {
      let a = new N(new Ut(0.056 - o * 7e-3, 0.1, 6, 10), o % 2 === 0 ? t : n);
      a.scale.set(0.62, 1.25, 1), a.rotation.x = Math.PI / 2, a.position.set(Math.sin(o * 0.85) * 0.025, 0, -0.05 - o * 0.11), r.add(a);
    }
    r.userData = { kind: "tail_whip" };
  } else if (s31 === "jet") {
    let o = new N(new et(0.075, 0.125, 0.26, 16), e);
    o.rotation.x = Math.PI / 2;
    let a = new N(new yt(0.072, 0.02, 8, 16), n);
    a.position.z = -0.13, r.add(o, a);
  } else if (s31 === "horn" || s31 === "quill") {
    let o = s31 === "horn" ? 0.42 : 0.26, a = new N(new yt(s31 === "horn" ? 0.078 : 0.045, 0.022, 8, 14), t);
    a.rotation.x = Math.PI / 2;
    let l = new N(new ot(s31 === "horn" ? 0.08 : 0.046, o, 14), i);
    l.position.y = o * 0.48, l.rotation.x = s31 === "horn" ? 0.22 : -0.18, r.add(a, l);
  } else if (s31 === "mace") {
    let o = new N(new Ae(0.16, 14, 12), i);
    o.scale.set(1.25, 0.85, 1.15), r.add(o);
    for (let a = 0; a < 4; a++) {
      let l = a / 4 * Math.PI * 2, c = new N(new ot(0.045, 0.16, 8), i);
      c.rotation.z = -Math.cos(l) * Math.PI * 0.5, c.rotation.x = Math.sin(l) * Math.PI * 0.5, c.position.set(Math.cos(l) * 0.19, 0, Math.sin(l) * 0.19),
 r.add(c);
    }
  } else if (s31 === "shell") for (let o = -1; o <= 1; o++) {
    let a = new N(new Ae(0.18 - Math.abs(o) * 0.02, 14, 10), i);
    a.scale.set(1.15, 0.34, 0.95), a.position.set(0, Math.abs(o) * -0.02, o * 0.15), r.add(a);
  }
  else if (s31 === "crest" || s31 === "frill") for (let o = -3; o <= 3; o++) {
    let a = new N(new Ut(0.024, 0.24 - Math.abs(o) * 0.025, 6, 10), o % 2 === 0 ? n : t);
    a.rotation.z = o * 0.22, a.rotation.x = -0.25, a.position.set(o * 0.045, 0.14, -Math.abs(o) * 0.015), r.add(a);
  }
  else {
    let o = new N(new Ae(0.13, 16, 12), new Je({ color: n.color, emissive: n.color, emissiveIntensity: s31 === "spark" ? 0.85 : 0.35, roughness: 0.15,
 clearcoat: 0.9 }));
    r.add(o);
  }
  return r;
}
function Qx(s31, e, t, n) {
  let i = new fe();
  if (s31 === "t_bone_helm") {
    let r = new N(new Ae(0.24, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), e), o = new N(new yt(0.23, 0.028, 8, 18), n);
    o.rotation.x = Math.PI / 2, i.add(r, o);
    for (let a of [-1, 1]) {
      let l = new N(new ot(0.055, 0.32, 10), e);
      l.position.set(a * 0.23, 0.16, 0.02), l.rotation.z = -a * 0.58, i.add(l);
    }
  } else if (s31 === "t_sun_crest" || s31 === "t_shaman_mask" || s31 === "t_leaf_crown") {
    let r = new N(new yt(0.21, 0.032, 10, 20), t);
    r.rotation.x = Math.PI / 2, i.add(r);
    for (let o = -3; o <= 3; o++) {
      let a = new N(new Ut(0.024, 0.22 - Math.abs(o) * 0.02, 4, 8), o % 2 === 0 ? t : e);
      a.position.set(o * 0.06, 0.16, -0.04), a.rotation.z = -o * 0.16, i.add(a);
    }
  } else if (s31 === "t_spirit_lantern") {
    let r = new N(new Gt(0.14, 0), new Ne({ color: 16707722, emissive: 16096779, emissiveIntensity: 1.4 }));
    r.position.set(0, 0.18, -0.14), i.add(r);
  } else {
    let r = new N(new et(0.25, 0.33, 0.22, 16, 1, true), t);
    i.add(r);
  }
  return i;
}
function Bt(s31, e = {}) {
  let t = s31 || $r(), n = !!e.isCell, i = e.heldTool || "", { textures: r } = un(), o = new fe(), a = new fe();
  o.add(a);
  let l = t.spine?.length >= 2 ? t.spine : $r().spine, c = l.map((W) => new P(W.x * yc, W.y * yc, W.z * yc)), h = l.map((W) => Math.max(0.085,
 W.r * yc)), p = 1 / 0, u = false;
  for (let W = 0; W < c.length; W++) p = Math.min(p, c[W].y - h[W]);
  for (let W of t.parts || []) jl[W.id]?.isLeg && !n && (u = true);
  let d = n ? -c[Math.floor(c.length / 2)].y : u ? Math.max(0.46, 0.74 - p) : Math.max(0.05, -p + 0.04);
  for (let W of c) W.y += d;
  let g = [];
  for (let W of t.parts || []) {
    let oe = jl[W.id];
    if (!oe || !oe.isLeg && !oe.isArm) continue;
    let pe = Math.max(0.08, Math.min(0.92, W.bone / Math.max(1, c.length - 1))), Fe = W.u / 1e3 * Math.PI * 0.55, Be = oe.isLeg ? -0.52 : -0.14;
    g.push({ t: pe, dir: new P(Math.sin(Fe + 0.7), Be, 0).normalize(), bulge: oe.isLeg ? 0.12 : 0.08 }), W.m && g.push({ t: pe, dir: new P(-Math.sin(Fe + 0.7),
 Be, 0).normalize(), bulge: oe.isLeg ? 0.12 : 0.08 });
  }
  let { geom: x, curve: m } = Xx(c, h, g, n), { map: f, emissiveTex: _ } = Vx(t.pattern || "spots", t.c0, t.c1, t.c2), M = t.pattern === "scales" || t.pattern === "carapace" || t.pattern === "biolum",
 y = n ? new Je({ map: f, bumpMap: r.skinBump, bumpScale: 0.012, roughness: 0.12, metalness: 0.04, clearcoat: 1, clearcoatRoughness: 0.08, transparent: true,
 opacity: 0.84, emissive: tn(t.c0).lerp(tn(t.c2), 0.5), emissiveIntensity: 0.34 }) : new Je({ map: f, bumpMap: r.skinBump, bumpScale: t.pattern === "scales" ? 0.032 : 0.018,
 roughness: M ? 0.28 : 0.52, metalness: t.pattern === "carapace" ? 0.22 : 0.04, clearcoat: M ? 0.68 : 0.24, clearcoatRoughness: 0.24, sheen: M ? 0.1 : 0.45,
 sheenColor: tn(t.c2), emissiveMap: _ || null, emissive: _ ? new ye(16777215) : tn(t.c2), emissiveIntensity: _ ? 1.15 : 0.02 }), b = new Je({
 color: tn(t.c0), bumpMap: r.skinBump, bumpScale: 0.014, roughness: 0.42, clearcoat: 0.25 }), v = new Je({ color: tn(t.c1), bumpMap: r.skinBump,
 bumpScale: 0.014, roughness: 0.36, clearcoat: 0.35 }), w = new Je({ color: tn(t.c2), roughness: 0.26, clearcoat: 0.45, emissive: tn(t.c2), emissiveIntensity: t.pattern === "biolum" || n ? 0.55 : 0.1 }),
 A = new Je({ color: 16710119, roughness: 0.22, clearcoat: 0.65 }), E = new Je({ color: new ye(14268811).lerp(tn(t.c2), 0.25), roughness: 0.24,
 metalness: 0.08, clearcoat: 0.78 }), S = new Ne({ color: 12458077, roughness: 0.45 }), I = new Ne({ color: 16096779, roughness: 0.26, metalness: 0.72 }),
 L = new Ne({ map: r.bark, roughness: 0.82 }), U = 1 / 0, F = -1 / 0;
  for (let W of c) W.z < U && (U = W.z), W.z > F && (F = W.z);
  let B = Math.max(0.35, F - U), k = { uSpineYaw: { value: 0 }, uSpineWave: { value: 0 }, uSpineWaveAmp: { value: 0 }, uSpinePitch: { value: 0 },
 uZMin: { value: U }, uZSpan: { value: B } };
  y.onBeforeCompile = (W) => {
    Object.assign(W.uniforms, k), W.vertexShader = W.vertexShader.replace("#include <common>", `#include <common>
         uniform float uSpineYaw;
         uniform float uSpineWave;
         uniform float uSpineWaveAmp;
         uniform float uSpinePitch;
         uniform float uZMin;
         uniform float uZSpan;`).replace("#include <begin_vertex>", `#include <begin_vertex>
         float sNorm = clamp((transformed.z - uZMin) / uZSpan, 0.0, 1.0);
         float fromPelvis = sNorm - 0.42;
         float bendX = uSpineYaw * fromPelvis * abs(fromPelvis) * 1.55
                     + sin(sNorm * 5.4 - uSpineWave) * uSpineWaveAmp * (0.32 + abs(fromPelvis));
         float archY = uSpinePitch * max(0.0, fromPelvis) * fromPelvis * 0.85;
         transformed.x += bendX;
         transformed.y += archY;`);
  };
  let q = new N(x, y);
  if (q.castShadow = !n, q.receiveShadow = !n, q.userData = { partRole: "torso" }, a.add(q), n) {
    let W = m.getPointAt(0.52), oe = h[Math.floor(h.length / 2)], pe = new N(new Ae(oe * 0.44, 18, 14), new Je({ color: tn(t.c2), emissive: tn(t.c2),
 emissiveIntensity: 0.85, roughness: 0.2 }));
    pe.position.copy(W), a.add(pe);
    for (let Fe = 0; Fe < 4; Fe++) {
      let Be = 0.22 + Fe * 0.19, Ge = m.getPointAt(Be), Z = new N(new Ut(oe * 0.12, oe * 0.16, 6, 10), v);
      Z.position.set(Ge.x + (Fe % 2 === 0 ? 1 : -1) * oe * 0.34, Ge.y, Ge.z), Z.rotation.set(Fe, Fe * 0.7, 0.5), a.add(Z);
    }
  }
  let G = { legs: [], arms: [], wings: [], mouths: [], eyes: [], whips: [], toolSockets: [], attachments: [], spineFlex: { uniforms: k, zMin: U,
 zSpan: B } };
  if (t.parts?.forEach((W, oe) => {
    let pe = jl[W.id];
    if (!pe || n && pe.isLeg) return;
    let Fe = Math.max(0, Math.min(c.length - 1, W.bone | 0)), Be = c.length > 1 ? Fe / (c.length - 1) : 0.5, Ge = Math.max(0.03, Math.min(0.97,
 Be + W.v / 1e3 * 0.28)), Z = m.getPointAt(Ge), se = m.getTangentAt(Ge), ge = h[Fe], Le = (W.s || 100) / 100, we = W.m ? [1, -1] : [0];
    for (let ke of we) {
      let lt = ke === 0 ? 1 : ke, D = ke === 0 ? 0 : Math.max(0.22, Math.abs(W.u) / 1e3), K = new fe(), te = false;
      if (pe.category === "mouth") {
        let $ = m.getPointAt(0.98), j = m.getTangentAt(0.96);
        K.position.copy($).addScaledVector(j, ge * 0.48), K.lookAt($.clone().add(j));
        let ce = Yx(pe.shape, b, v, A, E, S);
        K.add(ce), G.mouths.push(ce);
      } else if (pe.category === "sense" && pe.shape.startsWith("eye_")) {
        K.position.set(Z.x + ke * ge * (0.64 * D + 0.24), Z.y + ge * 0.48, Z.z + Math.max(0.18, se.z) * ge * 0.56), K.rotation.y = ke * 0.52;
        let $ = qx(pe.shape, b, v, t.c2);
        K.add($), G.eyes.push($);
      } else if (pe.isLeg) {
        let $ = 0.48 + D * 0.54, j = new P(Z.x + lt * ge * $, Z.y - ge * 0.28, Z.z);
        K.position.copy(j);
        let ce = Zx(pe.shape, lt, y, v, E, Math.max(0.4, j.y));
        ce.userData.phaseOffset = G.legs.length % 2 * Math.PI + Fe * 0.65, K.add(ce), G.legs.push(ce);
      } else if (pe.isArm) {
        let $ = 0.52 + D * 0.54;
        K.position.set(Z.x + lt * ge * $, Z.y + ge * 0.05, Z.z + 0.05);
        let j = Jx(pe.shape, lt, y, v, E, i);
        K.add(j), G.arms.push(j), G.toolSockets.push(j.userData.toolSocket);
      } else if (pe.category === "wing") {
        let $ = 0.46 + D * 0.48;
        K.position.set(Z.x + lt * ge * $, Z.y + ge * 0.42, Z.z);
        let j = Kx(pe.shape, lt, b, v, w);
        K.add(j), G.wings.push(j);
      } else {
        if ((W.v < -500 || Fe === 0) && (pe.shape === "flagella" || pe.shape === "jet" || pe.shape === "mace")) {
          let ce = m.getPointAt(0.02);
          K.position.set(ce.x + ke * ge * 0.34, ce.y, ce.z - ge * 0.48), K.rotation.y = ke * -0.18, Math.abs((W.ry || 0) - 180) < 25 && (te = true);
        } else K.position.set(Z.x + ke * ge * 0.74, Z.y + (ke === 0 ? ge * 0.82 : ge * 0.25), Z.z);
        let j = jx(pe.shape, b, v, w, E);
        K.add(j), j.userData.kind === "tail_whip" && G.whips.push(j);
      }
      if (K.scale.setScalar(Le), K.rotation.x += ri.degToRad(W.rx || 0), te || (K.rotation.y += ri.degToRad((W.ry || 0) * (ke < 0 ? -1 : 1))),
 K.rotation.z += ri.degToRad((W.rz || 0) * (ke < 0 ? -1 : 1)), K.traverse(($) => {
        $.isMesh && ($.castShadow = !n, $.receiveShadow = !n, $.userData.partIndex = oe);
      }), e.showHandles && e.selectedPartIndex === oe) {
        let $ = new N(new yt(Math.max(0.11, ge * 0.48), 0.015, 8, 24), new nt({ color: 16436245, transparent: true, opacity: 0.85, depthTest: false }));
        $.rotation.x = Math.PI / 2, $.userData.partIndex = oe, K.add($);
      }
      G.attachments.push({ holder: K, sNorm: Math.max(0, Math.min(1, (K.position.z - U) / B)), baseX: K.position.x, baseY: K.position.y, baseZ: K.position.z,
 baseRotX: K.rotation.x, baseRotY: K.rotation.y, isLeg: !!pe.isLeg }), a.add(K);
    }
  }), !n && Array.isArray(t.outfit)) for (let W of t.outfit) {
    if (!kx[W.id]) continue;
    let oe = Math.max(0, Math.min(c.length - 1, W.bone | 0)), pe = c[oe], Fe = h[oe], Be = Qx(W.id, E, I, L);
    Be.position.set(pe.x, pe.y + Fe * 0.75, pe.z), Be.scale.setScalar((W.s || 100) / 100 * (Fe / 0.35)), Be.traverse((Ge) => {
      Ge.isMesh && (Ge.castShadow = true);
    }), a.add(Be);
  }
  let ie = [];
  if (e.showHandles) {
    let W = e.selectedVertebra ?? -1;
    c.forEach((oe, pe) => {
      let Be = pe === W ? new N(new yt(h[pe] * 1.03, 0.015, 8, 32), new nt({ color: 16436245, transparent: true, opacity: 0.78, depthTest: true })) : new N(new Ae(0.036,
 10, 8), new nt({ color: 3718648, transparent: true, opacity: 0.52, depthTest: false }));
      Be.position.copy(oe);
      let Ge = new N(new Ae(0.12, 8, 6), new nt({ visible: false }));
      Ge.position.copy(oe), Ge.userData = { vertebraIndex: pe }, Be.userData = { vertebraIndex: pe }, o.add(Be, Ge), ie.push(Be, Ge);
    });
  }
  return o.userData = { bodyGroup: a, torsoMesh: q, animParts: G, editorHandles: ie, spinePts: c, radii: h, liftY: d }, o;
}
function Yi(s31, e, t) {
  return s31 < e ? e : s31 > t ? t : s31;
}
function dd(s31, e, t, n, i = false) {
  let r = Math.abs(s31 - e) + 0.025, o = (s31 + e) * 0.992, a = Math.hypot(t, n) || r, l = Yi(a, r, o), c = Math.atan2(t, -n), h = Yi((s31 * s31 + l * l - e * e) / (2 * s31 * l),
 -1, 1), p = Yi((s31 * s31 + e * e - l * l) / (2 * s31 * e), -1, 1), u = Math.acos(h), d = Math.PI - Math.acos(p), g = i ? -1 : 1, x = c + g * u,
 m = -g * d;
  return { thighPitch: x, kneeRelPitch: m };
}
function Ot(s31, e = {}) {
  if (!s31?.userData?.animParts || !s31?.userData?.bodyGroup) return;
  let { bodyGroup: t, animParts: n } = s31.userData, i = e.time || 0, r = Yi(e.speedNorm || 0, 0, 1.5), o = Yi(e.turnLean || 0, -0.48, 0.48),
 a = Yi(e.headYaw || 0, -0.65, 0.65), l = e.action || "", c = Yi(e.actionProg || 0, 0, 1), h = !!e.isCell, p = !!e.isGliding, u = 1.35 + r * 0.95,
 d = n.legs.length, g = 0;
  if (h || d === 0) {
    let m = 0.06 + r * 0.14;
    t.rotation.y = Math.sin(i * 5.2) * m * 0.45 + o * 0.25, t.position.y = Math.sin(i * 2.8) * 0.035, t.rotation.x = 0, t.rotation.z = Math.cos(i * 5.2) * m * 0.28 + o * 0.78;
  } else {
    let m = Math.abs(Math.sin(i * u * Math.PI * 2)), f = p ? 0.04 : (m - 0.45) * 0.075 * Math.min(1, r * 1.2), _ = Math.sin(i * 2.4) * 0.018;
    g = f + _, t.position.y = g, t.rotation.x = (p ? -0.14 : r * 0.065) + (l === "charge" ? 0.22 : l === "sing" ? -0.15 : 0), t.rotation.z = Math.sin(i * u * Math.PI * 2) * 0.042 * r + o * 0.85,
 t.rotation.y = l === "dance" ? Math.sin(i * 8.5) * 0.34 : a * 0.16;
  }
  if (l === "pose" || l === "charm") {
    let m = Math.sin(c * Math.PI);
    t.rotation.x = -0.22 * m, g += 0.12 * m, t.position.y = g;
  }
  if (n.spineFlex) {
    let { uniforms: m, zSpan: f } = n.spineFlex, _ = h ? o * 0.42 : a * 0.42 - o * 0.28 + (l === "dance" ? Math.sin(i * 8.5) * 0.22 : 0), M = i * (h ? 7.5 : u * Math.PI * 2),
 y = h ? 0.045 + r * 0.075 : r * 0.032 + (l === "sing" || l === "charm" ? 0.025 : 0), b = l === "sing" || l === "pose" ? 0.22 : l === "bite" || l === "charge" ? -0.16 * Math.sin(c * Math.PI) : Math.sin(i * 2.4) * 0.025;
    m.uSpineYaw.value = _, m.uSpineWave.value = M, m.uSpineWaveAmp.value = y, m.uSpinePitch.value = b;
    for (let v of n.attachments) {
      let w = v.sNorm, A = w - 0.42, E = Math.abs(A), S = _ * A * E * 1.55 + Math.sin(w * 5.4 - M) * y * (0.32 + E), I = b * Math.max(0, A) * A * 0.85,
 L = 0.04, U = Math.min(1, w + L), F = U - 0.42, B = _ * F * Math.abs(F) * 1.55 + Math.sin(U * 5.4 - M) * y * (0.32 + Math.abs(F)), k = Math.atan2(B - S,
 L * f);
      v.holder.position.x = v.baseX + (v.isLeg ? S * 0.45 : S), v.holder.position.y = v.baseY + (v.isLeg ? 0 : I), v.isLeg || (v.holder.rotation.y = v.baseRotY + k * 0.72,
 v.holder.rotation.x = v.baseRotX - (A > 0 ? b * A * 0.55 : 0));
    }
  }
  for (let m = 0; m < d; m++) {
    let f = n.legs[m], _ = f.userData, M = _.L1 || 0.36, y = _.L2 || 0.38, b = _.restA1 || 0, v = _.restA2 || 0, w = _.groundY ?? -0.62;
    if (p) {
      f.rotation.x = 0.52, _.kneePivot.rotation.x = 0.78, _.footPivot.rotation.x = -0.38;
      continue;
    }
    if (l === "dance") {
      let k = Math.sin(i * 9.2 + m * Math.PI), q = Math.max(0, k) * 0.22, G = dd(M, y, k * 0.14, w - g + q, _.isDigitigrade);
      f.rotation.x = -(G.thighPitch - b), _.kneePivot.rotation.x = -(G.kneeRelPitch - (v - b)), _.footPivot.rotation.x = -(f.rotation.x + _.kneePivot.rotation.x);
      continue;
    }
    let E = ((i * u * Math.PI * 2 + (_.phaseOffset || 0)) / (Math.PI * 2) % 1 + 1) % 1, S = (M + y) * 0.54 * Math.min(1.15, r * 1.1), I = (M + y) * 0.28 * Math.min(1.1,
 r * 1.15), L = 0, U = w - g, F = 0;
    if (r < 0.03) L = 0, U = w - g;
    else if (E <= 0.56) {
      let k = E / 0.56;
      L = S * (0.5 - k), U = w - g;
    } else {
      let k = (E - 0.56) / 0.44, q = k * k * (3 - 2 * k);
      L = S * (-0.5 + q), U = w - g + Math.sin(k * Math.PI) * I, F = Math.sin(k * Math.PI) * 0.28;
    }
    let B = dd(M, y, L, U, _.isDigitigrade);
    f.rotation.x = -(B.thighPitch - b), _.kneePivot.rotation.x = -(B.kneeRelPitch - (v - b)), _.footPivot.rotation.x = -(f.rotation.x + _.kneePivot.rotation.x) + F;
  }
  let x = u * Math.PI * 2;
  for (let m = 0; m < n.arms.length; m++) {
    let f = n.arms[m], _ = f.userData.sideSign || 1;
    if (l === "strike" || l === "bite") {
      let M = Math.sin(c * Math.PI);
      f.rotation.x = -M * 1.15, f.rotation.y = -_ * M * 0.68, f.rotation.z = 0;
    } else l === "dance" || l === "sing" || l === "charm" || l === "pose" ? (f.rotation.z = _ * (0.52 + Math.sin(i * 8.5 + m) * 0.42), f.rotation.x = -0.55,
 f.rotation.y = 0) : p ? (f.rotation.z = _ * 0.38, f.rotation.x = -0.25, f.rotation.y = 0) : (f.rotation.x = Math.sin(i * x + m * Math.PI) * 0.32 * r,
 f.rotation.y = 0, f.rotation.z = 0);
  }
  for (let m of n.wings) {
    let f = m.userData.sideSign || 1, _ = p || l === "pose" || l === "dance" || h, M = _ ? 0.62 : 0.12 + r * 0.16, y = _ ? 11.5 : 3.2;
    m.rotation.z = f * (Math.sin(i * y) * M + (_ ? 0.16 : -0.24));
  }
  for (let m of n.mouths) {
    let { upperJaw: f, lowerJaw: _ } = m.userData, M = 0.04 + Math.max(0, Math.sin(i * 2.2)) * 0.03;
    l === "bite" || l === "spit" ? M = Math.sin(c * Math.PI) * 0.58 : l === "sing" && (M = 0.24 + Math.abs(Math.sin(i * 14)) * 0.34), f.rotation.x = -M * 0.55,
 _.rotation.x = M;
  }
  for (let m of n.eyes) m.userData?.head && (m.userData.head.rotation.y = a * 0.45);
  for (let m of n.whips) m.rotation.y = Math.sin(i * 12.5) * (0.32 + r * 0.38) - o * 0.8;
}
var Vs = 46e-4;
function e_(s31, e) {
  switch (s31) {
    case "dome":
      return new Ae(0.5, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.58);
    case "spire":
      return new ot(0.42, 1.08, 18);
    case "column":
      return new et(0.42, 0.48, 1, 20);
    case "arch":
      return new yt(0.42, 0.14, 12, 24, Math.PI);
    case "saucer": {
      let t = [new ee(0, -0.16), new ee(0.32, -0.14), new ee(0.52, -0.02), new ee(0.54, 0.03), new ee(0.34, 0.14), new ee(0, 0.18)];
      return new Dr(t, 32);
    }
    case "wheel": {
      let t = new et(0.5, 0.5, 0.38, 20);
      return t.rotateZ(Math.PI / 2), t;
    }
    case "rotor":
      return new Cn(1.55, 0.05, 0.16);
    case "wing":
    case "sail": {
      let t = new ws();
      t.moveTo(0, -0.45), t.lineTo(0.55, -0.15), t.lineTo(0.38, 0.45), t.lineTo(0, 0.35), t.closePath();
      let n = new Ir(t, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 2 });
      return n.rotateX(Math.PI / 2), n;
    }
    case "thruster":
    case "turret": {
      let t = new et(0.26, 0.42, 1, 16);
      return t.rotateX(Math.PI / 2), t;
    }
    case "beacon":
      return new Gt(0.46, 1);
    case "cockpit":
    case "pontoon": {
      let t = new Ut(0.36, 0.48, 8, 16);
      return t.rotateX(Math.PI / 2), t;
    }
    default:
      return e;
  }
}
var Ql = /* @__PURE__ */ new Map();
function fd(s31, e) {
  return Ql.has(s31) || Ql.set(s31, e_(s31, e)), Ql.get(s31);
}
function vi(s31, e = [3718648, 165063, 16707722], t = {}) {
  let n = s31?.length ? s31 : $r().ufoBlocks, { textures: i, geometries: r } = un(), o = new fe(), a = !!t.isCity, l = !!t.isUfo, c = !!t.isAirVehicle,
 h = new Je({ color: e[0], map: i.hullPanels, bumpMap: i.hullPanels, bumpScale: 0.025, emissiveMap: a ? i.cityWindowsEmissive : null, emissive: a ? new ye(16774084) : new ye(0),
 emissiveIntensity: a ? 0.95 : 0, roughness: 0.3, metalness: 0.48, clearcoat: 0.35 }), p = new Je({ color: e[1], map: i.hullPanels, roughness: 0.24,
 metalness: 0.62, clearcoat: 0.55 }), u = new Je({ color: e[2], roughness: 0.16, metalness: 0.3, emissive: new ye(e[2]), emissiveIntensity: 0.78,
 clearcoat: 0.8 }), d = new Je({ color: 12248829, roughness: 0.05, metalness: 0.12, clearcoat: 1, transparent: true, opacity: 0.74 }), g = new Ne({
 color: 1976635, roughness: 0.85, metalness: 0.1 }), x = [h, p, u], m = [];
  if (a) {
    let f = new N(new et(1.38, 1.52, 0.18, 28), new Ne({ color: 4674921, map: i.hullPanels, bumpMap: i.terrainBump, bumpScale: 0.04, roughness: 0.72 }));
    f.position.y = 0.08, f.receiveShadow = true, f.castShadow = true, o.add(f);
    let _ = new N(new et(1.34, 1.38, 0.34, 24, 1, true), p);
    _.position.y = 0.22, _.castShadow = true, o.add(_);
    for (let M = 0; M < 6; M++) {
      let y = M / 6 * Math.PI * 2, b = new N(new et(0.16, 0.19, 0.48, 12), h);
      if (b.position.set(Math.cos(y) * 1.32, 0.28, Math.sin(y) * 1.32), b.castShadow = true, o.add(b), M % 2 === 0) {
        let v = new N(new et(0.24, 0.28, 0.72, 14), h);
        v.position.set(Math.cos(y + 0.5) * 0.78, 0.42, Math.sin(y + 0.5) * 0.78), v.castShadow = true;
        let w = new N(new Ae(0.25, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), u);
        w.position.set(Math.cos(y + 0.5) * 0.78, 0.78, Math.sin(y + 0.5) * 0.78), o.add(v, w);
      }
    }
  }
  if (n.forEach((f, _) => {
    let M = c && (f.kind === "wheel" || f.kind === "tread") ? "wing" : f.kind;
    if (c && (f.kind === "wheel" || f.kind === "tread") && f.z > 0) return;
    let y = f.m && Math.abs(f.x) > 4 ? [1, -1] : [1];
    for (let b of y) {
      let v = x[f.c % 3];
      M === "cockpit" ? v = d : (M === "wheel" || M === "tread") && (v = g);
      let w = new N(fd(M, r.roundBoxGeo), v);
      if (w.position.set(b * f.x * Vs, f.y * Vs + (a ? 0.14 : 0), f.z * Vs), c && M === "wing") w.scale.set(b * 0.95, 0.35, 1.05), w.position.y += 0.22;
      else {
        let A = f.sx ?? f.s ?? 100, E = f.sy ?? f.s ?? 85, S = f.sz ?? f.s ?? 100;
        w.scale.set(Math.max(0.08, A * Vs * 2), Math.max(0.08, E * Vs * 2), Math.max(0.08, S * Vs * 2));
      }
      if (w.rotation.set(ri.degToRad(f.rx || 0), ri.degToRad((f.ry || 0) * b), ri.degToRad((f.rz || 0) * b)), w.castShadow = true, w.receiveShadow = true,
 w.userData = { blockIndex: _, kind: M }, o.add(w), typeof t.selectedBlockIndex == "number" && t.selectedBlockIndex === _) {
        let A = new N(new yt(0.68, 0.045, 8, 28), new nt({ color: 16436245, transparent: true, opacity: 0.9 }));
        A.rotation.x = Math.PI / 2, w.add(A);
      }
      if (M === "wheel") {
        let A = new N(new et(0.26, 0.26, 0.42, 12), u);
        A.rotation.z = Math.PI / 2, w.add(A);
      } else if (M === "thruster") {
        let A = new N(new ot(0.22, 0.72, 12), new nt({ color: 3718648, transparent: true, opacity: 0.85 }));
        A.rotation.x = -Math.PI / 2, A.position.z = -0.75, w.add(A);
      }
      (M === "rotor" || M === "beacon") && m.push(w);
    }
  }), l) {
    let f = new fe();
    f.position.y = 0.46;
    let _ = new N(new yt(1.18, 0.032, 12, 48), u);
    _.rotation.x = Math.PI / 2, f.add(_);
    for (let y = 0; y < 6; y++) {
      let b = y / 6 * Math.PI * 2, v = new N(new Ae(0.065, 10, 8), new nt({ color: 6809849 }));
      v.position.set(Math.cos(b) * 1.18, 0, Math.sin(b) * 1.18), f.add(v);
    }
    o.add(f), m.push(f);
    for (let y of [-1, 1]) {
      let b = new N(fd("wing", r.roundBoxGeo), p);
      b.scale.set(y * 1.15, 0.5, 1.25), b.position.set(y * 0.88, 0.46, -0.12), b.castShadow = true, o.add(b);
    }
    let M = new st(new At({ map: i.glowSprite, color: 3718648, blending: ct, transparent: true, opacity: 0.68 }));
    M.scale.set(2.5, 2.5, 1), M.position.y = 0.34, o.add(M);
  }
  return o.userData = { spinners: m }, o;
}
function eh(s31 = 16096779) {
  let { textures: e } = un(), t = new fe(), n = new N(new et(0.76, 0.86, 0.12, 18), new Ne({ color: 5722958, bumpMap: e.terrainBump, bumpScale: 0.04,
 roughness: 0.88 }));
  n.position.y = 0.06, n.receiveShadow = true;
  let i = new N(new et(0.5, 0.62, 0.54, 16), new Ne({ map: e.bark, bumpMap: e.bark, bumpScale: 0.03, roughness: 0.84 }));
  i.position.y = 0.34, i.castShadow = true, i.receiveShadow = true;
  let r = new N(new ot(0.76, 0.48, 18), new Ne({ map: e.thatch, bumpMap: e.thatch, bumpScale: 0.045, roughness: 0.8 }));
  r.position.y = 0.74, r.castShadow = true;
  let o = new N(new ot(0.5, 0.44, 16), new Ne({ map: e.thatch, bumpMap: e.thatch, bumpScale: 0.04, roughness: 0.78 }));
  o.position.y = 1.02, o.castShadow = true;
  let a = new N(new Ut(0.13, 0.16, 4, 8), new Ne({ color: 16707722, emissive: 16347926, emissiveIntensity: 1.15 }));
  a.position.set(0, 0.24, 0.54);
  let l = new N(new Gt(0.13, 0), new Ne({ color: s31, emissive: s31, emissiveIntensity: 0.65, roughness: 0.25 }));
  l.position.y = 1.3;
  let c = new fe();
  c.position.set(0, 0.05, 1.05);
  let h = new Ne({ color: 7893356, roughness: 0.88 });
  for (let d = 0; d < 7; d++) {
    let g = d / 7 * Math.PI * 2, x = new N(new ti(0.065, 0), h);
    x.position.set(Math.cos(g) * 0.22, 0.03, Math.sin(g) * 0.22), c.add(x);
  }
  let p = new N(new ot(0.13, 0.34, 8), new nt({ color: 16486972 }));
  p.position.y = 0.18;
  let u = new st(new At({ map: e.glowSprite, color: 16347926, blending: ct, transparent: true, opacity: 0.8 }));
  return u.scale.set(0.95, 0.95, 1), u.position.y = 0.24, c.add(p, u), t.add(n, i, r, o, a, l, c), t;
}
function pd(s31 = 1, e = [2282478, 16436245, 3462041, 16347926, 11032055]) {
  let { textures: t } = un(), n = new fe(), i = new Ne({ map: t.bark, bumpMap: t.bark, bumpScale: 0.035, roughness: 0.72 }), r = new N(new et(0.28,
 0.34, 0.26, 14), i);
  r.position.y = 0.13, r.castShadow = true, n.add(r);
  let o = new Ne({ color: 16707722, emissive: 16096779, emissiveIntensity: 1.1 }), a = Math.max(0, Math.min(5, s31));
  for (let l = 0; l < a; l++) {
    let c = e[l % e.length], h = new Je({ color: c, bumpMap: t.bark, bumpScale: 0.02, roughness: 0.42, clearcoat: 0.3 }), p = 0.44 + l * 0.38,
 u = new N(new et(0.19, 0.21, 0.36, 14), h);
    u.position.y = p, u.castShadow = true;
    let d = new N(new Cn(0.74, 0.1, 0.08), i);
    d.position.y = p + 0.04, d.castShadow = true;
    let g = new N(new ot(0.065, 0.18, 8), i);
    g.rotation.x = Math.PI / 2, g.position.set(0, p - 0.02, 0.22);
    let x = new N(new Ae(0.032, 8, 6), o);
    x.position.set(-0.075, p + 0.06, 0.18);
    let m = x.clone();
    m.position.x = 0.075, n.add(u, d, g, x, m);
  }
  return n;
}
function md(s31, e = 1e-4) {
  e = Math.max(e, Number.EPSILON);
  let t = {}, n = s31.getIndex(), i = s31.getAttribute("position"), r = n ? n.count : i.count, o = 0, a = Object.keys(s31.attributes), l = {
}, c = {}, h = [], p = ["getX", "getY", "getZ", "getW"], u = ["setX", "setY", "setZ", "setW"];
  for (let _ = 0, M = a.length; _ < M; _++) {
    let y = a[_], b = s31.attributes[y];
    l[y] = new b.constructor(new b.array.constructor(b.count * b.itemSize), b.itemSize, b.normalized);
    let v = s31.morphAttributes[y];
    v && (c[y] || (c[y] = []), v.forEach((w, A) => {
      let E = new w.array.constructor(w.count * w.itemSize);
      c[y][A] = new w.constructor(E, w.itemSize, w.normalized);
    }));
  }
  let d = e * 0.5, g = Math.log10(1 / e), x = Math.pow(10, g), m = d * x;
  for (let _ = 0; _ < r; _++) {
    let M = n ? n.getX(_) : _, y = "";
    for (let b = 0, v = a.length; b < v; b++) {
      let w = a[b], A = s31.getAttribute(w), E = A.itemSize;
      for (let S = 0; S < E; S++) y += `${~~(A[p[S]](M) * x + m)},`;
    }
    if (y in t) h.push(t[y]);
    else {
      for (let b = 0, v = a.length; b < v; b++) {
        let w = a[b], A = s31.getAttribute(w), E = s31.morphAttributes[w], S = A.itemSize, I = l[w], L = c[w];
        for (let U = 0; U < S; U++) {
          let F = p[U], B = u[U];
          if (I[B](o, A[F](M)), E) for (let k = 0, q = E.length; k < q; k++) L[k][B](o, E[k][F](M));
        }
      }
      t[y] = o, h.push(o), o++;
    }
  }
  let f = s31.clone();
  for (let _ in s31.attributes) {
    let M = l[_];
    if (f.setAttribute(_, new M.constructor(M.array.slice(0, o * M.itemSize), M.itemSize, M.normalized)), _ in c) for (let y = 0; y < c[_].length;
 y++) {
      let b = c[_][y];
      f.morphAttributes[_][y] = new b.constructor(b.array.slice(0, o * b.itemSize), b.itemSize, b.normalized);
    }
  }
  return f.setIndex(h), f;
}
import { PLANET_RADIUS as $i, samplePlanetSurface as th, tangentBasis as t_, projectTangent as n_, mulberry32 as i_ } from "./planet.js";
var s_ = `
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`, r_ = `
  uniform vec3 uColor;
  uniform vec3 uHorizonColor;
  uniform float uIntensity;
  uniform float uPlanetRadius;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float viewDot = max(0.0, dot(-vNormalW, viewDir));
    float camAlt = max(0.0, (length(cameraPosition) - uPlanetRadius) / uPlanetRadius);
    float nearFade = smoothstep(0.05, 0.42, camAlt);
    float rim = pow(max(0.0, 1.0 - viewDot * 1.18), 3.4) * smoothstep(0.02, 0.34, viewDot);
    float glow = rim * uIntensity * (1.35 + nearFade * 1.25);
    vec3 col = mix(uHorizonColor, uColor, clamp(viewDot * 1.85, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(glow, 0.0, 0.68));
  }
`, qi = new P(), gd = new P(), nh = new P(), xd = new P(), _d = new ut();
function Vt(s31, e, t, n = $i, i = 0) {
  let r = n_(t, e), o = n + i;
  qi.set(e.x, e.y, e.z).normalize(), s31.position.set(qi.x * o, qi.y * o, qi.z * o), gd.set(r.x, r.y, r.z).normalize(), nh.crossVectors(qi, gd).normalize(),
 xd.crossVectors(nh, qi).normalize(), _d.makeBasis(nh, qi, xd), s31.quaternion.setFromRotationMatrix(_d);
}
function Xe(s31, e, t = 0, n = $i, i = 0) {
  let { east: r, north: o } = t_(e), a = Math.cos(t), l = Math.sin(t);
  Vt(s31, e, { x: o.x * a + r.x * l, y: o.y * a + r.y * l, z: o.z * a + r.z * l }, n, i);
}
var vc = class {
  constructor(e = {}) {
    this.isSoftwareGl = !!e.isSoftwareGl, this.group = new fe(), this.currentKey = "";
    let { textures: t, geometries: n } = un();
    this.textures = t, this.geometries = n;
    let i = this.isSoftwareGl ? 22 : 36, r = new Pn(1, i);
    r.deleteAttribute("normal"), r.deleteAttribute("uv"), this.unitSphere = md(r, 1e-4), r.dispose();
    let o = this.unitSphere.attributes.position, a = o.count;
    this.baseNormals = new Float32Array(o.array);
    for (let h = 0; h < a; h++) {
      let p = this.baseNormals[h * 3], u = this.baseNormals[h * 3 + 1], d = this.baseNormals[h * 3 + 2], g = 1 / (Math.hypot(p, u, d) || 1);
      this.baseNormals[h * 3] = p * g, this.baseNormals[h * 3 + 1] = u * g, this.baseNormals[h * 3 + 2] = d * g;
    }
    this.isOceanVertex = new Uint8Array(a), this.terrainGeo = this.unitSphere.clone(), this.terrainGeo.setAttribute("color", new xt(new Float32Array(a * 3),
 3)), this.terrainShaderUniforms = { uTime: { value: 0 }, uSeaRadius: { value: $i }, uHasOcean: { value: 1 }, uMicroDetail: { value: this.isSoftwareGl ? 0 : 1 },
 uDetailMap: { value: t.terrainDetail } }, this.terrainMat = new Ne({ vertexColors: true, roughness: 0.82, metalness: 0.02 }), this.terrainMat.onBeforeCompile = (h) => {

      h.uniforms.uTime = this.terrainShaderUniforms.uTime, h.uniforms.uSeaRadius = this.terrainShaderUniforms.uSeaRadius, h.uniforms.uHasOcean = this.terrainShaderUniforms.uHasOcean,
 h.uniforms.uMicroDetail = this.terrainShaderUniforms.uMicroDetail, h.uniforms.uDetailMap = this.terrainShaderUniforms.uDetailMap, h.vertexShader = h.vertexShader.replace("#include <common>",
 `#include <common>
           varying vec3 vPlanetPos;
           varying vec3 vTriNormal;`).replace("#include <begin_vertex>", `#include <begin_vertex>
           vPlanetPos = position;
           vTriNormal = normalize(normal);`), h.fragmentShader = h.fragmentShader.replace("#include <common>", `#include <common>
           uniform float uTime;
           uniform float uSeaRadius;
           uniform float uHasOcean;
           uniform float uMicroDetail;
           uniform sampler2D uDetailMap;
           varying vec3 vPlanetPos;
           varying vec3 vTriNormal;

           float sampleTriplanarDetail(vec3 p, vec3 n, float scale) {
             vec3 w = pow(abs(n), vec3(4.0));
             w /= (w.x + w.y + w.z + 1e-4);
             float tx = texture2D(uDetailMap, p.yz * scale).g;
             float ty = texture2D(uDetailMap, p.xz * scale).g;
             float tz = texture2D(uDetailMap, p.xy * scale).g;
             return tx * w.x + ty * w.y + tz * w.z;
           }`).replace("#include <color_fragment>", `#include <color_fragment>
           // Fast hardware-filtered triplanar turf/soil/stone texture works cleanly on both GPU & Software GL!
           float tdCoarse = sampleTriplanarDetail(vPlanetPos, vTriNormal, 0.34);
           float tdFine = sampleTriplanarDetail(vPlanetPos, vTriNormal, 1.35);
           float grain = (tdCoarse - 0.5) * 0.28 + (tdFine - 0.5) * 0.24;
           diffuseColor.rgb *= clamp(1.0 + grain, 0.72, 1.32);
           diffuseColor.rgb += vec3(0.03, 0.035, 0.01) * (tdFine - 0.5);

           // Animated white seafoam shoreline surf lapping the coast!
           if (uHasOcean > 0.5) {
             float alt = length(vPlanetPos) - uSeaRadius;
             float wavePhase = sin(vPlanetPos.x * 2.2 + vPlanetPos.z * 2.2 + vPlanetPos.y * 1.9);
             float waveShift = sin(uTime * 2.4 + wavePhase * 3.1) * 0.022;
             float shoreBand = 1.0 - smoothstep(0.0, 0.115, abs(alt - 0.025 + waveShift));
             float innerRipple = 1.0 - smoothstep(0.0, 0.045, abs(alt + 0.055 - waveShift * 0.8));
             float foam = clamp(shoreBand * (0.68 + 0.32 * tdFine) + innerRipple * 0.42, 0.0, 0.88);
             diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.94, 0.98, 1.0), foam);
           }`).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
           if (uMicroDetail > 0.5) {
             float d0 = sampleTriplanarDetail(vPlanetPos, vTriNormal, 1.45);
             float dx = sampleTriplanarDetail(vPlanetPos + vec3(0.045, 0.0, 0.0), vTriNormal, 1.45) - d0;
             float dy = sampleTriplanarDetail(vPlanetPos + vec3(0.0, 0.045, 0.0), vTriNormal, 1.45) - d0;
             float dz = sampleTriplanarDetail(vPlanetPos + vec3(0.0, 0.0, 0.045), vTriNormal, 1.45) - d0;
             normal = normalize(normal - vec3(dx, dy, dz) * 1.65);
           }`);
    }, this.terrainMesh = new N(this.terrainGeo, this.terrainMat), this.terrainMesh.receiveShadow = true, this.terrainMesh.castShadow = false,
 this.terrainMesh.userData = { pickKind: "terrain" }, this.group.add(this.terrainMesh), this.oceanCaustics = t.waterCaustics.clone(), this.oceanCaustics.needsUpdate = true,
 this.oceanCaustics.repeat.set(16, 10), this.oceanMat = new Je({ color: 165063, map: this.oceanCaustics, bumpMap: t.waterBump, bumpScale: 0.055,
 roughness: 0.08, metalness: 0.1, clearcoat: 0.95, clearcoatRoughness: 0.08, transparent: true, opacity: 0.76 }), this.oceanMesh = new N(new Ae($i,
 96, 72), this.oceanMat), this.oceanMesh.receiveShadow = true, this.oceanMesh.userData = { pickKind: "ocean" }, this.group.add(this.oceanMesh),
 this.cloudGroup = new fe(), this.group.add(this.cloudGroup);
    let l = new Ne({ color: 16777215, emissive: 14742270, emissiveIntensity: 0.15, roughness: 0.92, metalness: 0 });
    for (let h = 0; h < 16; h++) {
      let p = new fe(), u = [[0, 0.18, 0, 1.35, 0.44, 1.05], [-0.95, 0.02, 0.18, 1.05, 0.34, 0.85], [0.98, 0.04, -0.14, 1.1, 0.36, 0.88], [-0.42,
 0.1, -0.45, 0.88, 0.32, 0.78], [0.45, 0.08, 0.46, 0.84, 0.3, 0.74]];
      for (let [m, f, _, M, y, b] of u) {
        let v = new N(n.foliageCanopyGeo, l);
        v.scale.set(M, y, b), v.position.set(m, f, _), p.add(v);
      }
      let d = h / 16 * Math.PI * 2, g = Math.sin(h * 2.37) * 0.66, x = Math.sqrt(1 - g * g);
      p.scale.setScalar(1.85), Xe(p, { x: Math.cos(d) * x, y: g, z: Math.sin(d) * x }, h * 0.7, $i, 7.2 + h % 3 * 0.75), this.cloudGroup.add(p);
    }
    this.atmoUniforms = { uColor: { value: new ye(959977) }, uHorizonColor: { value: new ye(8246268) }, uIntensity: { value: 0.85 }, uPlanetRadius: {
 value: $i } };
    let c = new Pt({ uniforms: this.atmoUniforms, vertexShader: s_, fragmentShader: r_, transparent: true, blending: ct, side: Dt, depthWrite: false });
    this.atmoMesh = new N(new Ae($i * 1.16, 96, 64), c), this.group.add(this.atmoMesh), this.floraGroup = new fe(), this.group.add(this.floraGroup),
 this.grassTuftGeo = (() => {
      let h = [], p = [], u = [];
      for (let g = 0; g < 5; g++) {
        let x = g / 5 * Math.PI * 2 + 0.25, m = g % 2 * 0.05, f = Math.cos(x + 1.1) * m, _ = Math.sin(x + 1.1) * m, M = Math.cos(x) * 0.085,
 y = Math.sin(x) * 0.085, b = f - Math.sin(x) * 0.095, v = _ + Math.cos(x) * 0.095, w = h.length / 3;
        h.push(f - M * 0.48, 0, _ - y * 0.48, f + M * 0.48, 0, _ + y * 0.48, b, 0.32 + g % 3 * 0.07, v), p.push(0, 1, 0, 0, 1, 0, 0, 1, 0), u.push(w,
 w + 1, w + 2);
      }
      let d = new at();
      return d.setAttribute("position", new Ye(h, 3)), d.setAttribute("normal", new Ye(p, 3)), d.setIndex(u), d;
    })(), this.grassMat = new Ne({ color: 4906624, roughness: 0.65, side: vt });
  }
  updateSpec(e = {}) {
    let t = e.seed || 104729, n = e.tScore ?? 3, i = e.temp ?? 0, r = e.atmo ?? 50, o = e.flora ?? 7, a = `${t}:${n}:${Math.round(i / 2)}:${Math.round(r / 2)}:${o}`;
    if (a === this.currentKey) return;
    this.currentKey = a;
    let l = this.terrainGeo.attributes.position, c = this.terrainGeo.attributes.color, h = l.count;
    for (let m = 0; m < h; m++) {
      let f = this.baseNormals[m * 3], _ = this.baseNormals[m * 3 + 1], M = this.baseNormals[m * 3 + 2], y = th(f, _, M, { seed: t, tScore: n,
 temp: i, atmo: r });
      l.setXYZ(m, f * y.radius, _ * y.radius, M * y.radius), c.setXYZ(m, y.color[0], y.color[1], y.color[2]), this.isOceanVertex[m] = y.isOcean ? 1 : 0;
    }
    l.needsUpdate = true, this.terrainGeo.computeVertexNormals();
    let p = this.terrainGeo.attributes.normal, u = i > 42 ? 0.48 : 0.39, d = i > 42 ? 0.27 : 0.38, g = i > 42 ? 0.2 : 0.4;
    for (let m = 0; m < h; m++) {
      if (this.isOceanVertex[m]) continue;
      let f = this.baseNormals[m * 3], _ = this.baseNormals[m * 3 + 1], M = this.baseNormals[m * 3 + 2], y = p.getX(m), b = p.getY(m), v = p.getZ(m),
 A = 1 - Math.max(0, Math.min(1, f * y + _ * b + M * v));
      if (A > 0.055) {
        let E = Math.min(0.88, (A - 0.055) * 4.4), S = c.getX(m), I = c.getY(m), L = c.getZ(m);
        c.setXYZ(m, S * (1 - E) + u * E, I * (1 - E) + d * E, L * (1 - E) + g * E);
      }
    }
    c.needsUpdate = true;
    let x = r >= 12 && i <= 78;
    this.oceanMesh.visible = x, this.terrainShaderUniforms.uHasOcean.value = x && i <= 62 && i >= -52 ? 1 : 0, i > 62 ? (this.oceanMat.color.setHex(16347926),
 this.oceanMat.emissive.setHex(12730636), this.oceanMat.emissiveIntensity = 0.45, this.oceanMat.opacity = 0.92) : i < -52 ? (this.oceanMat.color.setHex(14742270),
 this.oceanMat.emissive.setHex(0), this.oceanMat.emissiveIntensity = 0, this.oceanMat.opacity = 0.92) : (this.oceanMat.color.setHex(n >= 2 ? 165063 : 889992),
 this.oceanMat.emissive.setHex(223649), this.oceanMat.emissiveIntensity = 0.16, this.oceanMat.opacity = 0.74), this.cloudGroup.visible = r >= 22 && n >= 1,
 n === 0 ? (this.atmoUniforms.uColor.value.setHex(i > 35 ? 16347926 : i < -30 ? 6333946 : 14251782), this.atmoUniforms.uHorizonColor.value.setHex(i > 35 ? 16628340 : 12248829),
 this.atmoUniforms.uIntensity.value = Math.max(0.22, r / 100)) : (this.atmoUniforms.uColor.value.setHex(n >= 2 ? 165063 : 1357990), this.atmoUniforms.uHorizonColor.value.setHex(n >= 2 ? 8246268 : 10090212),
 this.atmoUniforms.uIntensity.value = 0.65 + n * 0.08), this._rebuildFlora(t, n, i, r, o);
  }
  _rebuildFlora(e, t, n, i, r) {
    for (; this.floraGroup.children.length; ) this.floraGroup.remove(this.floraGroup.children[0]);
    let o = i_(e ^ 668265261), a = new Ne({ map: this.textures.bark, roughness: 0.86 }), l = new Ne({ color: 9200185, map: this.textures.bark,
 roughness: 0.82 }), c = new Ne({ color: 1006669, bumpMap: this.textures.terrainBump, bumpScale: 0.035, roughness: 0.78 }), h = [new Ne({ color: 1409085,
 bumpMap: this.textures.terrainBump, bumpScale: 0.03, roughness: 0.72 }), new Ne({ color: 1483594, bumpMap: this.textures.terrainBump, bumpScale: 0.03,
 roughness: 0.7 }), new Ne({ color: 889992, bumpMap: this.textures.terrainBump, bumpScale: 0.03, roughness: 0.72 })], p = [new Ne({ color: 4906624,
 bumpMap: this.textures.terrainBump, bumpScale: 0.025, roughness: 0.66 }), new Ne({ color: 8702998, bumpMap: this.textures.terrainBump, bumpScale: 0.025,
 roughness: 0.68 }), new Ne({ color: 3003583, bumpMap: this.textures.terrainBump, bumpScale: 0.025, roughness: 0.66 })], u = new Ne({ color: 413243,
 bumpMap: this.textures.terrainBump, bumpScale: 0.03, roughness: 0.8 }), d = new Ne({ color: 366185, bumpMap: this.textures.terrainBump, bumpScale: 0.025,
 roughness: 0.74 }), g = [new Ne({ color: 16020150, emissive: 14362487, emissiveIntensity: 0.2, roughness: 0.4 }), new Ne({ color: 16436245,
 emissive: 13273604, emissiveIntensity: 0.2, roughness: 0.4 }), new Ne({ color: 3718648, emissive: 165063, emissiveIntensity: 0.2, roughness: 0.4 })],
 x = new Ne({ color: n > 40 ? 8138002 : 6583435, bumpMap: this.textures.terrainBump, bumpScale: 0.06, roughness: 0.88 }), m = new Je({ color: n > 35 ? 16486972 : 12616956,
 emissive: n > 35 ? 15357964 : 9647082, emissiveIntensity: 0.6, roughness: 0.12, clearcoat: 1 }), f = new Ae(0.24, 10, 6);
    f.scale(1.85, 0.14, 0.44);
    let _ = this.isSoftwareGl ? t >= 3 ? 240 : t === 2 ? 150 : 75 : t >= 3 ? 440 : t === 2 ? 260 : t === 1 ? 110 : 85, M = 0, y = 0;
    for (; M < _ && y < 1300; ) {
      y++;
      let b = o() * 1.66 - 0.83, v = o() * Math.PI * 2, w = Math.sqrt(Math.max(0, 1 - b * b)), A = { x: Math.cos(v) * w, y: b, z: Math.sin(v) * w },
 E = th(A.x, A.y, A.z, { seed: e, tScore: t, temp: n, atmo: i });
      if (E.isOcean || E.aboveSea > 0.58) continue;
      let S = new fe(), I = o();
      if (t >= 1 && r > 0 && I < 0.78) if (E.isCoast && t >= 2) {
        let U = new N(new et(0.048, 0.078, 0.42, 8), l);
        U.position.set(0.02, 0.2, 0), U.rotation.z = -0.12, U.castShadow = true;
        let F = new N(new et(0.036, 0.05, 0.42, 8), l);
        F.position.set(0.09, 0.58, 0), F.rotation.z = -0.24, F.castShadow = true, S.add(U, F);
        let B = new P(0.14, 0.78, 0), k = p[M % p.length];
        for (let q = 0; q < 7; q++) {
          let G = q / 7 * Math.PI * 2, ie = new fe();
          ie.position.copy(B), ie.rotation.y = G;
          let W = new N(f, q % 2 === 0 ? k : h[0]);
          W.position.set(0.28, -0.04, 0), W.rotation.z = -0.42, W.castShadow = true, ie.add(W), S.add(ie);
        }
      } else if (E.aboveSea > 0.25) {
        let U = new N(new et(0.032, 0.1, 0.72, 8), a);
        U.position.y = 0.34, U.rotation.z = (o() - 0.5) * 0.08, U.castShadow = true, S.add(U);
        for (let F = 0; F < 5; F++) {
          let B = new N(new ot(0.42 - F * 0.068, 0.3 - F * 0.028, 7), F >= 3 ? d : u);
          B.position.set((F % 2 === 0 ? 1 : -1) * 0.02, 0.38 + F * 0.17, 0), B.rotation.y = F * 0.85, B.rotation.z = (F % 2 === 0 ? 1 : -1) * 0.05,
 B.scale.set(1.08, 1, 0.94), B.castShadow = true, S.add(B);
        }
      } else if (I > 0.58) {
        let U = h[M % h.length];
        for (let B = 0; B < 7; B++) {
          let k = B / 7 * Math.PI * 2, q = new N(f, B % 2 === 0 ? U : p[M % p.length]);
          q.scale.set(0.65, 0.8, 0.72), q.position.set(Math.cos(k) * 0.16, 0.13, Math.sin(k) * 0.16), q.rotation.y = -k, q.rotation.z = -0.35,
 q.castShadow = true, S.add(q);
        }
        let F = g[M % g.length];
        for (let B = 0; B < 4; B++) {
          let k = B / 4 * Math.PI * 2 + 0.4, q = new N(new ti(0.048, 0), F);
          q.position.set(Math.cos(k) * 0.12, 0.22, Math.sin(k) * 0.12), S.add(q);
        }
      } else {
        let U = new N(new ot(0.17, 0.22, 8), a);
        U.position.y = 0.08;
        let F = new N(new et(0.072, 0.13, 0.48, 9), a);
        F.position.set(0.01, 0.24, 0), F.rotation.z = -0.08, F.castShadow = true, S.add(U, F);
        let B = [{ x: 0.11, y: 0.52, z: 0.04, rz: -0.62, rx: 0.18, len: 0.34 }, { x: -0.1, y: 0.54, z: -0.05, rz: 0.56, rx: -0.22, len: 0.32 },
 { x: 0.02, y: 0.58, z: 0.09, rz: 0.14, rx: 0.52, len: 0.3 }];
        for (let q of B) {
          let G = new N(new et(0.026, 0.055, q.len, 7), a);
          G.position.set(q.x, q.y, q.z), G.rotation.set(q.rx, 0, q.rz), G.castShadow = true, S.add(G);
        }
        let k = [[-0.16, 0.64, -0.08, 0.32, 0.21, 0.3, c], [0.2, 0.63, 0.07, 0.31, 0.2, 0.29, h[M % h.length]], [0.03, 0.68, 0.18, 0.28, 0.19,
 0.28, h[(M + 1) % h.length]], [-0.04, 0.76, 0.02, 0.34, 0.22, 0.32, p[M % p.length]], [0.12, 0.79, -0.06, 0.25, 0.17, 0.24, p[(M + 2) % p.length]]];
        for (let [q, G, ie, W, oe, pe, Fe] of k) {
          let Be = new N(this.geometries.foliageCanopyGeo, Fe);
          Be.scale.set(W, oe, pe), Be.position.set(q, G, ie), Be.rotation.y = q * 4, Be.castShadow = true, S.add(Be);
        }
      }
      else if (I < 0.92) {
        let U = new N(this.geometries.boulderGeo, x);
        U.scale.set(0.3, 0.21, 0.25), U.position.y = 0.1, U.castShadow = true;
        let F = new N(this.geometries.boulderGeo, x);
        F.scale.set(0.18, 0.14, 0.16), F.position.set(0.2, 0.06, 0.12), F.rotation.y = 1.2, F.castShadow = true, S.add(U, F);
      } else for (let U = 0; U < 3; U++) {
        let F = new N(new Gt(0.12, 0), m);
        F.scale.set(0.65, 1.85 - U * 0.3, 0.65), F.position.set((U - 1) * 0.09, 0.16, U % 2 * 0.06), F.rotation.z = (U - 1) * 0.28, S.add(F);
      }
      let L = 1.85 + o() * 1.4;
      S.scale.setScalar(L), Xe(S, A, o() * Math.PI * 2, E.radius, -0.04), this.floraGroup.add(S), M++;
    }
    if (t >= 2 && r > 0) {
      let b = this.isSoftwareGl ? t >= 3 ? 750 : 350 : t >= 3 ? 4200 : 1800, v = new yr(this.grassTuftGeo, this.grassMat, b), w = new It(), A = new ye(),
 E = 0, S = 0;
      for (; E < b && S < 9500; ) {
        S++;
        let I = o() * 1.56 - 0.78, L = o() * Math.PI * 2, U = Math.sqrt(Math.max(0, 1 - I * I)), F = { x: Math.cos(L) * U, y: I, z: Math.sin(L) * U },
 B = th(F.x, F.y, F.z, { seed: e, tScore: t, temp: n, atmo: i });
        B.isOcean || B.isCoast || B.aboveSea > 0.42 || B.biome === "tundra" || (Xe(w, F, o() * Math.PI * 2, B.radius, -0.01), w.scale.setScalar(1.05 + o() * 1.15),
 w.updateMatrix(), v.setMatrixAt(E, w.matrix), A.setHSL(0.28 + (o() - 0.5) * 0.08, 0.65, 0.4 + o() * 0.16), v.setColorAt(E, A), E++);
      }
      v.count = E, v.instanceMatrix.needsUpdate = true, v.instanceColor && (v.instanceColor.needsUpdate = true), this.floraGroup.add(v);
    }
  }
  tick(e) {
    this.terrainShaderUniforms.uTime.value += e, this.cloudGroup.visible && (this.cloudGroup.rotation.y += e * 0.02), this.oceanMesh.visible && (this.oceanCaustics.offset.x = (this.oceanCaustics.offset.x + e * 0.014) % 1,
 this.oceanCaustics.offset.y = (this.oceanCaustics.offset.y + e * 9e-3) % 1, this.textures.waterBump.offset.x = (this.textures.waterBump.offset.x - e * 0.022) % 1);
  }
};
import { SPICE_TYPES as yd, ALIEN_EMPIRES as Md } from "./planet.js";
var Ec = class {
  constructor() {
    this.galaxyGroup = new fe(), this.systemGroup = new fe(), this.starMeshes = [], this.planetMeshes = [], this.loadedSeed = 0;
    let { textures: e } = un();
    this.textures = e;
    let t = 3e3, n = new Float32Array(t * 3), i = new Float32Array(t * 3);
    for (let c = 0; c < t; c++) {
      let h = c % 3, p = 3.5 + Math.pow(c / t, 0.72) * 112, u = (Math.sin(c * 19.73) + Math.cos(c * 31.17)) * 0.36, d = h * (Math.PI * 2 / 3) + (1 - p / 115) * 4.35 + u;
      n[c * 3] = Math.cos(d) * p, n[c * 3 + 1] = Math.sin(c * 7.31) * (2.2 + (1 - p / 120) * 4.5), n[c * 3 + 2] = Math.sin(d) * p;
      let g = new ye().setHSL(0.54 + (1 - p / 115) * 0.3 + c % 5 * 0.02, 0.75, 0.65 + c % 3 * 0.1);
      i[c * 3] = g.r, i[c * 3 + 1] = g.g, i[c * 3 + 2] = g.b;
    }
    let r = new at();
    r.setAttribute("position", new xt(n, 3)), r.setAttribute("color", new xt(i, 3));
    let o = new ei({ size: 0.72, map: e.glowSprite, vertexColors: true, transparent: true, opacity: 0.82, blending: ct, depthWrite: false });
    this.bgPoints = new mi(r, o), this.galaxyGroup.add(this.bgPoints), this.nebulaGroup = new fe();
    let a = [440020, 9133302, 15485081, 3900150, 16096779], l = new zn(1, 1);
    for (let c = 0; c < 42; c++) {
      let h = c % 3, p = c / 42, u = 7 + p * 86, d = h * (Math.PI * 2 / 3) + (1 - u / 100) * 4.1 + Math.sin(c * 3.1) * 0.25, g = p < 0.22 ? 16096779 : a[c % 4],
 x = new N(l, new nt({ map: e.nebulaCloud, color: g, transparent: true, opacity: p < 0.25 ? 0.3 : 0.2, blending: ct, depthWrite: false, side: vt }));
      x.rotation.x = -Math.PI / 2 + Math.sin(c) * 0.12, x.rotation.z = c * 0.9;
      let m = 24 + (1 - p) * 18;
      x.scale.set(m, m, 1), x.position.set(Math.cos(d) * u, (c % 3 - 1) * 1.1, Math.sin(d) * u), this.nebulaGroup.add(x);
    }
    this.galaxyGroup.add(this.nebulaGroup), this.coreGlow = new N(new Ae(2.8, 24, 18), new nt({ color: 16777215 })), this.coreSprite = new st(new At({
 map: e.glowSprite, color: 15772668, blending: ct, transparent: true, opacity: 0.95, depthWrite: false })), this.coreSprite.scale.set(26, 26,
 1), this.coreHalo = new N(new ni(4.2, 8.8, 64), new nt({ map: e.nebulaCloud, color: 15235577, side: vt, transparent: true, opacity: 0.75, blending: ct,
 depthWrite: false })), this.coreHalo.rotation.x = -Math.PI / 2, this.galaxyGroup.add(this.coreGlow, this.coreSprite, this.coreHalo), this.rangeRing = new N(new ni(0.985,
 1, 96), new nt({ color: 3718648, side: vt, transparent: true, opacity: 0.52, blending: ct, depthWrite: false })), this.rangeRing.rotation.x = -Math.PI / 2,
 this.galaxyGroup.add(this.rangeRing), this.hyperlaneHolder = new fe(), this.galaxyGroup.add(this.hyperlaneHolder), this.starHolder = new fe(),
 this.galaxyGroup.add(this.starHolder);
  }
  buildGalaxy(e, t, n = []) {
    if (this.loadedSeed !== t) {
      for (this.loadedSeed = t; this.starHolder.children.length; ) this.starHolder.remove(this.starHolder.children[0]);
      this.starMeshes = [];
      let r = new Ae(0.85, 16, 12);
      for (let o of e) {
        let a = new fe();
        a.position.set(o.x, o.y, o.z);
        let l = new N(r, new nt({ color: 16777215 }));
        l.scale.setScalar(o.isCore ? 1.8 : o.isHome ? 1.15 : 0.78), l.userData = { pickKind: "star", starIndex: o.index }, a.add(l);
        let c = new st(new At({ map: this.textures.glowSprite, color: o.color, blending: ct, transparent: true, opacity: 0.92, depthWrite: false })),
 h = o.isCore ? 12 : o.isHome ? 7.2 : 5.2;
        c.scale.set(h, h, 1), a.add(c);
        let p = new At({ map: this.textures.glowSprite, color: 16777215, blending: ct, transparent: true, opacity: 0, depthWrite: false }), u = new st(p);
        u.scale.set(9.5, 9.5, 1), a.add(u);
        let d = new nt({ color: 16777215, side: vt, transparent: true, opacity: 0.45, depthWrite: false }), g = new N(new ni(1.85, 2.05, 32),
 d);
        g.rotation.x = -Math.PI / 2, a.add(g), a.userData = { star: o, ringMat: d, auraMat: p, starMesh: l }, this.starHolder.add(a), this.starMeshes.push(l);
      }
    }
    let i = /* @__PURE__ */ new Map();
    for (let r of n) r.owner === 1 && i.set(r.star, 1);
    for (let r of this.starHolder.children) {
      let o = r.userData.star, a = i.get(o.index) || o.baseOwner, { ringMat: l, auraMat: c } = r.userData;
      if (a === 1) l.color.setHex(2282478), l.opacity = 0.85, c.color.setHex(440020), c.opacity = 0.34;
      else if (a >= 2) {
        let h = Md.find((u) => u.id === a), p = h ? h.color : 9741240;
        l.color.setHex(p), l.opacity = 0.5, c.color.setHex(p), c.opacity = 0.24;
      } else l.opacity = 0, c.opacity = 0;
    }
  }
  updatePlayerStar(e, t, n) {
    let i = e[t] || e[0];
    if (!i) return;
    this.rangeRing.position.set(i.x, i.y - 0.2, i.z), this.rangeRing.scale.setScalar(n);
    let r = `${t}:${n}:${e.length}`;
    if (this._laneKey !== r) {
      for (this._laneKey = r; this.hyperlaneHolder.children.length; ) this.hyperlaneHolder.remove(this.hyperlaneHolder.children[0]);
      let o = [];
      for (let a of e) {
        if (a.index === t) continue;
        Math.hypot(a.x - i.x, a.y - i.y, a.z - i.z) <= n + 0.5 && o.push(i.x, i.y, i.z, a.x, a.y, a.z);
      }
      if (o.length) {
        let a = new at();
        a.setAttribute("position", new Ye(o, 3));
        let l = new Mr(a, new pi({ color: 3718648, transparent: true, opacity: 0.32, blending: ct }));
        this.hyperlaneHolder.add(l);
      }
    }
  }
  buildSolarSystem(e, t = []) {
    for (; this.systemGroup.children.length; ) this.systemGroup.remove(this.systemGroup.children[0]);
    if (this.planetMeshes = [], !e) return;
    let n = e.isCore ? 4.8 : 3.4, i = new N(new Ae(n, 32, 24), new nt({ color: 16776171 })), r = new st(new At({ map: this.textures.glowSprite,
 color: e.color, blending: ct, transparent: true, opacity: 0.96, depthWrite: false }));
    r.scale.set(n * 6.2, n * 6.2, 1), this.systemGroup.add(i, r);
    let o = new Fr(e.color, 4.2, 220, 0.35);
    this.systemGroup.add(o);
    for (let a of e.planets) {
      let l = t.find((_) => _.star === e.index && _.planet === a.planet), c = l ? l.tScore : a.baseTScore, h = l ? l.owner : a.baseOwner, p = yd[a.spiceCode] || yd[0],
 u = new N(new ni(a.orbitRadius - 0.04, a.orbitRadius + 0.04, 96), new nt({ color: 3718648, side: vt, transparent: true, opacity: 0.22 }));
      u.rotation.x = -Math.PI / 2, this.systemGroup.add(u);
      let d = c >= 3 ? 1096065 : c === 2 ? 959977 : c === 1 ? 14251782 : a.baseTemp > 35 ? 15357964 : a.baseTemp < -35 ? 12248829 : 9741240,
 g = new fe(), x = new N(new Ae(1.5, 28, 22), new Je({ color: d, map: this.textures.terrainDetail, bumpMap: this.textures.terrainBump, bumpScale: 0.06,
 roughness: c >= 2 ? 0.38 : 0.72, clearcoat: c >= 2 ? 0.55 : 0.05 }));
      x.userData = { pickKind: "planet", planetIndex: a.planet, starIndex: e.index }, g.add(x);
      let m = new st(new At({ map: this.textures.glowSprite, color: c >= 1 ? 3718648 : p.color, blending: ct, transparent: true, opacity: c >= 1 ? 0.55 : 0.3,
 depthWrite: false }));
      m.scale.set(4.8, 4.8, 1), g.add(m);
      let f = new N(new ni(2, a.planet >= 2 ? 2.85 : 2.18, 48), new nt({ color: p.color, side: vt, transparent: true, opacity: a.planet >= 2 ? 0.58 : 0.75 }));
      if (f.rotation.x = Math.PI * 0.41, g.add(f), h >= 1) {
        let _ = h === 1 ? 2282478 : Md.find((y) => y.id === h)?.color || 16436245, M = new N(new Gt(0.36, 0), new nt({ color: _ }));
        M.position.y = 2.45, g.add(M);
      }
      g.userData = { orbitRadius: a.orbitRadius, orbitSpeed: a.orbitSpeed, phase: a.planet * 1.7, sphere: x }, this.systemGroup.add(g), this.planetMeshes.push(x);
    }
  }
  tick(e) {
    this.coreHalo.rotation.z = e * 0.25, this.nebulaGroup.rotation.y = e * 5e-3, this.bgPoints.rotation.y = e * 5e-3;
    for (let t of this.systemGroup.children) if (t.userData?.orbitRadius) {
      let n = e * t.userData.orbitSpeed + t.userData.phase;
      t.position.set(Math.cos(n) * t.userData.orbitRadius, 0, Math.sin(n) * t.userData.orbitRadius), t.userData.sphere && (t.userData.sphere.rotation.y = e * 0.6);
    }
  }
};
import { PLANET_RADIUS as Wt, samplePlanetSurface as Jr, findLandSpots as vd, normalize3 as Kr, cross3 as o_, greatCircleDistance as Ws, tangentBasis as Ed,
 projectTangent as ih, rotateTangent as sh, SPICE_TYPES as a_ } from "./planet.js";
var Sd = class {
  constructor(e) {
    this.canvas = e, this.webglOk = false, this.isSoftwareGl = false, this.width = window.innerWidth || 1280, this.height = window.innerHeight || 800,
 this.scene = new vs(), this.scene.background = new ye(264470), this.camera = new zt(48, this.width / this.height, 0.12, 960), this.raycaster = new Br(),
 this.ndc = new ee(), this.camYaw = 0, this.camPitch = 0.23, this.camZoom = 1;
    try {
      this.renderer = new hc({ canvas: e, antialias: true, powerPreference: "high-performance" });
      let r = this.renderer.getContext(), o = r.getExtension("WEBGL_debug_renderer_info"), a = o ? r.getParameter(o.UNMASKED_RENDERER_WEBGL) : "";
      this.isSoftwareGl = /SwiftShader|llvmpipe|Software/i.test(String(a)), this.renderer.outputColorSpace = bt, this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,
 2)), this.renderer.setSize(this.width, this.height, false), this.renderer.toneMapping = Ps, this.renderer.toneMappingExposure = 1.1, this.renderer.shadowMap.enabled = true,
 this.renderer.shadowMap.type = this.isSoftwareGl ? fl : la, this.webglOk = true;
    } catch {
      this.renderer = null, this.webglOk = false;
    }
    let { textures: t, geometries: n } = un();
    if (this.textures = t, this.geometries = n, this.renderer) try {
      let r = new Hs(this.renderer), o = new vs(), a = document.createElement("canvas");
      a.width = 128, a.height = 64;
      let l = a.getContext("2d"), c = l.createLinearGradient(0, 0, 0, 64);
      c.addColorStop(0, "#1d4ed8"), c.addColorStop(0.38, "#38bdf8"), c.addColorStop(0.49, "#fef3c7"), c.addColorStop(0.55, "#10b981"), c.addColorStop(1,
 "#0f172a"), l.fillStyle = c, l.fillRect(0, 0, 128, 64);
      let h = new an(a);
      h.colorSpace = bt, o.add(new N(new Ae(40, 24, 16), new nt({ map: h, side: Dt }))), this.scene.environment = r.fromScene(o, 0.035).texture,
 this.scene.environmentIntensity = 0.72, r.dispose();
    } catch {
    }
    this.hemiLight = new Nr(12314367, 1980975, 1.05), this.sunLight = new Cs(16774624, 2.55), this.sunLight.position.set(42, 54, 38), this.sunLight.castShadow = true;
    let i = this.isSoftwareGl ? 512 : 2048;
    if (this.sunLight.shadow.mapSize.set(i, i), this.sunLight.shadow.camera.near = 2, this.sunLight.shadow.camera.far = 110, this.sunLight.shadow.camera.left = -16,
 this.sunLight.shadow.camera.right = 16, this.sunLight.shadow.camera.top = 16, this.sunLight.shadow.camera.bottom = -16, this.sunLight.shadow.bias = -5e-4,
 this.sunLight.shadow.normalBias = 0.035, this.scene.add(this.hemiLight, this.sunLight, this.sunLight.target), this.rimLight = new Cs(6809849,
 0.75), this.rimLight.position.set(-36, 22, -28), this.scene.add(this.rimLight), this.composer = null, this.renderer && !this.isSoftwareGl) try {

      this.composer = new pc(this.renderer), this.renderPass = new mc(this.scene, this.camera), this.bloomPass = new Gs(new ee(this.width, this.height),
 0.26, 0.48, 0.84), this.outputPass = new gc(), this.composer.addPass(this.renderPass), this.composer.addPass(this.bloomPass), this.composer.addPass(this.outputPass);
    } catch {
      this.composer = null;
    }
    this.skyDome = this._buildCosmicSkyDome(), this.surfaceSky = this._buildSurfaceAtmosphereDome(), this.surfaceSky.visible = false, this.surfaceFog = new Ms(10147573,
 85e-4), this.scene.add(this.skyDome, this.surfaceSky), this.globe = new vc({ isSoftwareGl: this.isSoftwareGl }), this.galaxy = new Ec(), this.tidepoolRoot = new fe(),
 this.globeRoot = new fe(), this.globeRoot.add(this.globe.group), this.globeActors = new fe(), this.globeRoot.add(this.globeActors), this.editorRoot = new fe(),
 this.titleActors = new fe(), this.scene.add(this.tidepoolRoot, this.globeRoot, this.galaxy.galaxyGroup, this.galaxy.systemGroup, this.editorRoot,
 this.titleActors), this._initTidepoolBackdrop(), this._initEditorStage(), this.rigCache = /* @__PURE__ */ new Map(), this.badgeCache = /* @__PURE__ */ new Map(),
 this.sharedMatCache = /* @__PURE__ */ new Map(), this.frameDisposables = [], this._initSharedPool(), this.editorSubjectKey = "", this.editorRig = null,
 this.editorTurnOrigin = 0, this.lastRenderTime = 0, this.titleSpeciesKey = "", this.lastGlobeUp = { x: 0, y: 0, z: 1 }, this.globeCamFwd = {
 x: 0, y: 1, z: 0 }, this.smoothedCamTarget = new P(), this.smoothedCamPos = new P(), this.smoothedCellCam = new P(0, 15.5, 5), this.camSnapNext = true;
  }
  _initSharedPool() {
    this.sharedGeo = { unitTorus: new yt(1, 0.045, 8, 32), thinTorus: new yt(1, 0.028, 6, 28), arcTorus: new yt(1, 0.048, 8, 28, Math.PI * 1.4),
 unitOcta: new Gt(1, 0), unitIcosa: new Pn(1, 1), openCone: new ot(1, 1, 16, 1, true), kelpFrond: new ot(0.48, 2.8, 6), compassArrow: new ot(0.28,
 0.75, 6), spitGlob: new Ae(0.18, 10, 8), berrySphere: new Ae(0.085, 8, 6), geyserCrater: new ot(0.58, 0.38, 14, 1, true), satCylinder: new et(0.14,
 0.19, 0.55, 10), satDome: new Ae(0.22, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55) }, this.sharedStdMat = { geyserRock: new Ne({ color: 7877903,
 bumpMap: this.textures.terrainBump, bumpScale: 0.06, roughness: 0.88 }), groveLeaf: new Ne({ color: 1483594, roughness: 0.62 }), groveTrunk: new Ne({
 color: 6044193, roughness: 0.88 }), fruitRuby: new Je({ color: 16007006, emissive: 14753096, emissiveIntensity: 0.28, roughness: 0.2, clearcoat: 0.85 }),
 carcassMeat: new Je({ color: 12456508, roughness: 0.38, clearcoat: 0.6 }), carcassBone: new Ne({ color: 16708551, roughness: 0.42 }), factorySteel: new Ne({
 color: 4674921, metalness: 0.65, roughness: 0.38 }), festivalGold: new Je({ color: 16020150, emissive: 14362487, emissiveIntensity: 0.25, roughness: 0.25,
 clearcoat: 0.7 }), turretBase: new Ne({ color: 1976635, metalness: 0.7, roughness: 0.35 }) };
  }
  _getBasicMat(e, t = 1, n = false, i = false, r = false) {
    let o = Math.round(Math.max(0, Math.min(1, t)) * 20), a = `b:${e}:${o}:${n ? 1 : 0}:${i ? 1 : 0}:${r ? 1 : 0}`;
    if (!this.sharedMatCache.has(a)) {
      if (this.sharedMatCache.size > 320) {
        let l = this.sharedMatCache.keys().next().value;
        this.sharedMatCache.get(l)?.dispose(), this.sharedMatCache.delete(l);
      }
      this.sharedMatCache.set(a, new nt({ color: e, transparent: o < 20 || n, opacity: o / 20, blending: n ? ct : Fn, wireframe: i, side: r ? vt : Tn,
 depthWrite: !(o < 20 || n) }));
    }
    return this.sharedMatCache.get(a);
  }
  _getLineMat(e, t = 1) {
    let n = Math.round(Math.max(0, Math.min(1, t)) * 20), i = `l:${e}:${n}`;
    return this.sharedMatCache.has(i) || this.sharedMatCache.set(i, new pi({ color: e, transparent: n < 20, opacity: n / 20 })), this.sharedMatCache.get(i);
  }
  _getSpriteMat(e, t, n = 1, i = true) {
    let r = Math.round(Math.max(0, Math.min(1, n)) * 20), o = `s:${e}:${t}:${r}:${i ? 1 : 0}`;
    if (!this.sharedMatCache.has(o)) {
      let a = e === "nebula" ? this.textures.nebulaCloud : this.textures.glowSprite;
      this.sharedMatCache.set(o, new At({ map: a, color: t, blending: i ? ct : Fn, transparent: true, opacity: r / 20, depthWrite: false }));
    }
    return this.sharedMatCache.get(o);
  }
  _disposeFrameGeometries() {
    if (this.frameDisposables.length) {
      for (let e of this.frameDisposables) e.dispose();
      this.frameDisposables.length = 0;
    }
  }
  resetEditorTurnOrigin() {
    this.editorTurnOrigin = this.lastRenderTime || 0;
  }
  resetGlobeCameraForStage(e, t) {
    this.camYaw = 0, this.camPitch = e === 2 ? 0.23 : e === 3 ? 0.46 : e === 4 ? 0.56 : 0.46, this.camZoom = 1, this.camSnapNext = true;
    let n = e === 2 ? t?.player?.pos : e === 3 ? t?.homePos : e === 4 ? t?.cities?.[0]?.pos : t?.ufo?.pos;
    if (n) {
      this.lastGlobeUp = Kr(n);
      let i = t?.player?.fwd || t?.ufo?.fwd || Ed(n).north;
      this.globeCamFwd = sh(ih(i, n), n, e === 2 ? -0.16 : 0);
    }
  }
  getControlBasis() {
    let e = Kr(this.lastGlobeUp || { x: 0, y: 0, z: 1 }), t = ih(this.globeCamFwd || { x: 0, y: 1, z: 0 }, e), n = Kr(o_(t, e));
    return { camFwd: t, camRight: n, camYaw: this.camYaw };
  }
  _buildCosmicSkyDome() {
    let e = new fe(), t = 1400, n = new Float32Array(t * 3), i = new Float32Array(t * 3);
    for (let a = 0; a < t; a++) {
      let l = Math.sin(a * 12.9898) * 43758.5453 % 1, c = Math.abs(l) * 2 - 1, h = a * 2.39996 % (Math.PI * 2), p = Math.sqrt(Math.max(0, 1 - c * c)),
 u = 430;
      n[a * 3] = Math.cos(h) * p * u, n[a * 3 + 1] = c * u, n[a * 3 + 2] = Math.sin(h) * p * u;
      let d = new ye().setHSL(0.55 + a % 7 * 0.04, 0.55, 0.78);
      i[a * 3] = d.r, i[a * 3 + 1] = d.g, i[a * 3 + 2] = d.b;
    }
    let r = new at();
    r.setAttribute("position", new xt(n, 3)), r.setAttribute("color", new xt(i, 3));
    let o = new mi(r, new ei({ size: 2.6, map: this.textures.glowSprite, vertexColors: true, transparent: true, opacity: 0.78, blending: ct,
 depthWrite: false }));
    return e.add(o), e;
  }
  _buildSurfaceAtmosphereDome() {
    let e = new fe(), t = document.createElement("canvas");
    t.width = 64, t.height = 256;
    let n = t.getContext("2d"), i = n.createLinearGradient(0, 0, 0, 256);
    i.addColorStop(0, "#0a4887"), i.addColorStop(0.24, "#1b78c7"), i.addColorStop(0.42, "#64bdf2"), i.addColorStop(0.49, "#d6f1ff"), i.addColorStop(0.52,
 "#fef5d4"), i.addColorStop(0.58, "#8ecfed"), i.addColorStop(1, "#5aa5cc"), n.fillStyle = i, n.fillRect(0, 0, 64, 256);
    let r = new an(t);
    r.colorSpace = bt;
    let o = new N(new Ae(240, 40, 28), new nt({ map: r, side: Dt, depthWrite: false, fog: false }));
    o.renderOrder = -10, e.add(o);
    let a = new st(new At({ map: this.textures.glowSprite, color: 16774084, blending: ct, transparent: true, opacity: 0.92, depthWrite: false,
 fog: false }));
    a.scale.set(44, 44, 1), a.position.set(88, 112, 66), e.add(a);
    let l = new N(new Ae(5.5, 16, 12), new nt({ color: 16777215, fog: false, depthWrite: false }));
    return l.position.copy(a.position), e.add(l), e;
  }
  _initTidepoolBackdrop() {
    this.tideCausticTex = this.textures.waterCaustics.clone(), this.tideCausticTex.needsUpdate = true, this.tideCausticTex.repeat.set(7, 7),
 this.tideCausticVeilTex = this.textures.waterCaustics.clone(), this.tideCausticVeilTex.needsUpdate = true, this.tideCausticVeilTex.repeat.set(4.5,
 4.9);
    let e = new zn(240, 240, 64, 64);
    e.rotateX(-Math.PI / 2);
    let t = e.attributes.position, n = new Float32Array(t.count * 3), i = new ye(1007222), r = new ye(4857108), o = new ye(1446458), a = new ye(669740),
 l = new ye(542270), c = new ye(134426), h = new ye(), p = new ye();
    for (let v = 0; v < t.count; v++) {
      let w = t.getX(v), A = t.getZ(v), E = Wi(w * 0.038 + 11.3, A * 0.038 + 7.9, 3), S = Math.sin(w * 0.07 + A * 0.05) * 0.3, I = (E - 0.5) * 4.5 + S;
      t.setY(v, -8.2 + I);
      let L = Math.hypot(w, A), U = 1 - Math.min(1, Math.max(0, (L - 20) / 22));
      w >= 0 && A < 0 ? p.copy(r) : w >= 0 && A >= 0 ? p.copy(o) : w < 0 && A >= 0 ? p.copy(a) : p.copy(l), p.lerp(i, U);
      let F = Math.max(0, Math.min(1, (I + 2.25) / 4.5));
      h.copy(c).lerp(p, 0.35 + F * 0.65), n[v * 3] = h.r, n[v * 3 + 1] = h.g, n[v * 3 + 2] = h.b;
    }
    e.setAttribute("color", new xt(n, 3)), e.computeVertexNormals();
    let u = new N(e, new Ne({ vertexColors: true, bumpMap: this.textures.terrainBump, bumpScale: 0.25, emissiveMap: this.tideCausticTex, emissive: new ye(959977),
 emissiveIntensity: 0.19, roughness: 0.85 }));
    this.tidepoolRoot.add(u);
    let d = new N(new zn(230, 230), new nt({ map: this.tideCausticVeilTex, color: 3718648, transparent: true, opacity: 0.09, blending: ct, depthWrite: false }));
    d.rotation.x = -Math.PI / 2, d.position.y = -5.6, this.tidepoolRoot.add(d), this.reefProps = new fe();
    let g = [16007006, 12616956, 16486972, 3003583, 16020150, 3718648], x = new Ne({ color: 732740, bumpMap: this.textures.terrainBump, bumpScale: 0.15,
 roughness: 0.9 }), m = new Je({ color: 1096065, emissive: 292951, emissiveIntensity: 0.22, roughness: 0.4, transparent: true, opacity: 0.82,
 side: vt });
    for (let v = 0; v < 96; v++) {
      let w = 5.8 + Math.sqrt(v / 96) * 82, A = v * 2.39996, E = Math.cos(A) * w, S = Math.sin(A) * w, I = g[v % g.length], L = new fe(), U = -8 + (Wi(E * 0.038 + 11.3,
 S * 0.038 + 7.9, 3) - 0.5) * 4.2;
      L.position.set(E, U, S);
      let F = new N(this.geometries.boulderGeo, x);
      F.scale.set(1.85 + v % 3 * 0.4, 0.85, 1.55 + v % 2 * 0.4), L.add(F);
      let B = new Je({ color: I, emissive: I, emissiveIntensity: 0.32, roughness: 0.38, clearcoat: 0.4 }), k = new nt({ color: 16710083 }), q = v % 3;
      if (q === 0) {
        let G = new N(new et(0.13, 0.22, 1.2, 8), B);
        G.position.y = 0.7, L.add(G);
        for (let ie = 0; ie < 4; ie++) {
          let W = ie / 4 * Math.PI * 2 + v * 0.5, oe = new N(new et(0.065, 0.12, 1.15, 8), B);
          oe.position.set(Math.cos(W) * 0.42, 1.45, Math.sin(W) * 0.42), oe.rotation.z = -Math.cos(W) * 0.58, oe.rotation.x = Math.sin(W) * 0.58;
          let pe = new N(new Ae(0.085, 8, 6), k);
          pe.position.y = 0.58, oe.add(pe), L.add(oe);
        }
      } else if (q === 1) for (let G = 0; G < 4; G++) {
        let ie = G / 4 * Math.PI * 2, W = 1.1 + G % 2 * 0.55, oe = new N(new et(0.22, 0.16, W, 12, 1, true), B);
        oe.position.set(Math.cos(ie) * 0.48, 0.45 + W * 0.5, Math.sin(ie) * 0.48), oe.rotation.z = -Math.cos(ie) * 0.18, oe.rotation.x = Math.sin(ie) * 0.18;
        let pe = new N(new yt(0.22, 0.035, 8, 14), B);
        pe.rotation.x = Math.PI / 2, pe.position.y = W * 0.5, oe.add(pe), L.add(oe);
      }
      else {
        let G = new N(this.geometries.foliageCanopyGeo, B);
        G.scale.set(0.95, 0.72, 0.95), G.position.y = 0.72, L.add(G);
        for (let ie = 0; ie < 3; ie++) {
          let W = new N(new ot(0.22, 2.6 - ie * 0.4, 5), m);
          W.scale.set(1, 1, 0.22), W.position.set((ie - 1) * 0.65, 1.6, 0.35), W.rotation.z = (ie - 1) * 0.22, L.add(W);
        }
      }
      if (v % 2 === 0) {
        let G = new st(new At({ map: this.textures.glowSprite, color: I, blending: ct, transparent: true, opacity: 0.28, depthWrite: false }));
        G.scale.set(3.8, 3.8, 1), G.position.y = 1.2, L.add(G);
      }
      this.reefProps.add(L);
    }
    this.tidepoolRoot.add(this.reefProps);
    let f = 380, _ = new Float32Array(f * 3), M = new Float32Array(f * 3);
    for (let v = 0; v < f; v++) {
      _[v * 3] = Math.sin(v * 17.3) * 43758.5 % 1 * 180 - 90, _[v * 3 + 1] = -5.5 + v % 10 * 0.62, _[v * 3 + 2] = Math.cos(v * 23.7) * 23421.1 % 1 * 180 - 90;
      let w = new ye(v % 3 === 0 ? 6809849 : v % 3 === 1 ? 8843180 : 16707722);
      M[v * 3] = w.r, M[v * 3 + 1] = w.g, M[v * 3 + 2] = w.b;
    }
    let y = new at();
    y.setAttribute("position", new xt(_, 3)), y.setAttribute("color", new xt(M, 3)), this.planktonPoints = new mi(y, new ei({ size: 0.52, map: this.textures.glowSprite,
 vertexColors: true, transparent: true, opacity: 0.72, blending: ct, depthWrite: false })), this.tidepoolRoot.add(this.planktonPoints), this.deepShadows = new fe();
    let b = new nt({ color: 204851, transparent: true, opacity: 0.58 });
    for (let v = 0; v < 5; v++) {
      let w = new fe(), A = new N(new Ut(1.6, 5.5, 6, 12), b);
      A.rotation.x = Math.PI / 2;
      let E = new N(new Ae(3.8, 12, 8), b);
      E.scale.set(1.2, 0.08, 0.55), w.add(A, E), w.rotation.y = v * 1.25, w.position.set(Math.cos(v * 1.3) * 18, -5.2 - v % 2 * 1.1, Math.sin(v * 1.3) * 18),
 this.deepShadows.add(w);
    }
    this.tidepoolRoot.add(this.deepShadows), this.cellActors = new fe(), this.tidepoolRoot.add(this.cellActors);
  }
  _initEditorStage() {
    let e = new N(new et(2.6, 2.95, 0.22, 48), new Ne({ color: 988970, map: this.textures.hullPanels, roughness: 0.4, metalness: 0.65 }));
    e.position.y = -0.24, e.receiveShadow = true;
    let t = new N(new et(1.85, 1.98, 0.16, 48), new Je({ color: 1976635, map: this.textures.terrainDetail, roughness: 0.28, metalness: 0.45,
 clearcoat: 0.45 }));
    t.position.y = -0.08, t.receiveShadow = true;
    let n = new N(new yt(1.9, 0.038, 12, 64), new Ne({ color: 16096779, roughness: 0.22, metalness: 0.85 }));
    n.rotation.x = Math.PI / 2, n.position.y = 0;
    let i = new N(new yt(2.35, 0.02, 8, 64), new nt({ color: 3718648, transparent: true, opacity: 0.72 }));
    i.rotation.x = Math.PI / 2, i.position.y = -0.11;
    let r = document.createElement("canvas");
    r.width = 64, r.height = 128;
    let o = r.getContext("2d"), a = o.createLinearGradient(0, 0, 0, 128);
    a.addColorStop(0, "#071124"), a.addColorStop(0.48, "#0f2942"), a.addColorStop(0.72, "#134e5e"), a.addColorStop(1, "#06101e"), o.fillStyle = a,
 o.fillRect(0, 0, 64, 128);
    let l = new an(r);
    l.colorSpace = bt;
    let c = new N(new Ae(24, 32, 20), new nt({ map: l, side: Dt })), h = new fe();
    for (let p = 0; p < 8; p++) {
      let u = p / 8 * Math.PI * 2, d = new st(new At({ map: this.textures.glowSprite, color: p % 2 === 0 ? 2282478 : 3462041, blending: ct, transparent: true,
 opacity: 0.45 }));
      d.scale.set(1.6, 1.6, 1), d.position.set(Math.cos(u) * 6.5, 1.4 + Math.sin(p * 1.7) * 0.8, Math.sin(u) * 6.5), h.add(d);
    }
    this.editorPedestal = new fe(), this.editorPedestal.add(c, e, t, n, i, h), this.editorHoloRing = i, this.editorPillars = h, this.editorRoot.add(this.editorPedestal),
 this.editorSubjectHolder = new fe(), this.editorRoot.add(this.editorSubjectHolder);
  }
  resize() {
    if (this.width = Math.max(1, window.innerWidth || 1280), this.height = Math.max(1, window.innerHeight || 800), this.camera.aspect = this.width / this.height,
 this.camera.updateProjectionMatrix(), this.renderer) {
      let e = Math.min(window.devicePixelRatio || 1, 2);
      this.renderer.setPixelRatio(e), this.renderer.setSize(this.width, this.height, false), this.composer && (this.composer.setPixelRatio(e),
 this.composer.setSize(this.width, this.height));
    }
  }
  adjustOrbit(e = 0, t = 0, n = 0) {
    this.camYaw += e, e !== 0 && this.lastGlobeUp && (this.globeCamFwd = sh(this.globeCamFwd, this.lastGlobeUp, e)), this.camPitch = Math.max(0.04,
 Math.min(1.3, this.camPitch + t)), this.camZoom = Math.max(0.42, Math.min(2.55, this.camZoom + n));
  }
  steerCameraFollow(e = 0) {
    e !== 0 && this.lastGlobeUp && (this.globeCamFwd = sh(this.globeCamFwd, this.lastGlobeUp, e));
  }
  _speciesHash(e, t = "") {
    return JSON.stringify(e) + ":" + t;
  }
  _setExclusiveScene(e) {
    let t = e === "title" || e === "creature" || e === "tribal" || e === "civ" || e === "space_surface", n = e === "creature" || e === "tribal";
    this.surfaceSky.visible = n, this.skyDome.visible = t && !n || e === "space_system", this.tidepoolRoot.visible = e === "cell", this.globeRoot.visible = t,
 this.titleActors.visible = e === "title", this.titleHero && (this.titleHero.visible = e === "title"), this.globeActors.visible = e === "creature" || e === "tribal" || e === "civ" || e === "space_surface",
 this.galaxy.galaxyGroup.visible = e === "space_galaxy", this.galaxy.systemGroup.visible = e === "space_system", this.editorRoot.visible = e === "editor";
  }
  _aimShadowSun(e, t, n = 15) {
    this.sunLight.target.position.copy(e), this.sunLight.position.copy(e).add(t);
    let i = this.sunLight.shadow.camera;
    i.right !== n && (i.left = -n, i.right = n, i.top = n, i.bottom = -n, i.updateProjectionMatrix()), this.sunLight.target.updateMatrixWorld();
  }
  pick(e, t, n) {
    let i = this.canvas.getBoundingClientRect();
    if (this.ndc.x = (e - i.left) / Math.max(1, i.width) * 2 - 1, this.ndc.y = -((t - i.top) / Math.max(1, i.height)) * 2 + 1, this.raycaster.setFromCamera(this.ndc,
 this.camera), n === "editor" && this.editorRig) {
      let a = this.editorRig.userData?.editorHandles || [];
      if (a.length) {
        let c = this.raycaster.intersectObjects(a, false);
        if (c.length) return { kind: "vertebra", index: c[0].object.userData.vertebraIndex };
      }
      let l = this.raycaster.intersectObject(this.editorRig, true);
      if (l.length) {
        let c = l[0].object;
        for (; c && c !== this.editorRig; ) {
          if (typeof c.userData?.partIndex == "number") return { kind: "part", index: c.userData.partIndex, point: l[0].point };
          if (typeof c.userData?.blockIndex == "number") return { kind: "block", index: c.userData.blockIndex, point: l[0].point };
          c = c.parent;
        }
        return { kind: "body", point: l[0].point };
      }
      return null;
    }
    if (n === "space_galaxy") {
      let a = this.raycaster.intersectObjects(this.galaxy.starMeshes, false);
      return a.length ? { kind: "star", starIndex: a[0].object.userData.starIndex } : null;
    }
    if (n === "space_system") {
      let a = this.raycaster.intersectObjects(this.galaxy.planetMeshes, false);
      return a.length ? { kind: "planet", starIndex: a[0].object.userData.starIndex, planetIndex: a[0].object.userData.planetIndex } : null;
    }
    if (n === "cell") {
      let a = new mn(new P(0, 1, 0), 0), l = new P();
      return this.raycaster.ray.intersectPlane(a, l) ? { kind: "cell_plane", x: l.x, z: l.z } : null;
    }
    let r = this.raycaster.intersectObjects(this.globeActors.children, true);
    for (let a of r) {
      let l = a.object;
      for (; l && l !== this.globeActors; ) {
        if (l.userData?.entityKind) return { kind: l.userData.entityKind, id: l.userData.entityId, unitPos: a.point.clone().normalize() };
        l = l.parent;
      }
    }
    let o = this.raycaster.intersectObjects([this.globe.terrainMesh, this.globe.oceanMesh], false);
    if (o.length) {
      let a = o[0].point.clone().normalize();
      return { kind: "globe_point", unitPos: { x: a.x, y: a.y, z: a.z } };
    }
    return null;
  }
  _clearGroup(e) {
    for (; e.children.length; ) e.remove(e.children[0]);
  }
  _getCachedRig(e, t) {
    if (!this.rigCache.has(e)) {
      if (this.rigCache.size > 160) {
        let n = this.rigCache.keys().next().value;
        this.rigCache.delete(n);
      }
      this.rigCache.set(e, t());
    }
    return this.rigCache.get(e);
  }
  render(e, t = 0.016) {
    if (!this.renderer || !e) return;
    this._disposeFrameGeometries();
    let n = e.time || 0;
    this.lastRenderTime = n, e.screen === "title" ? this._renderTitle(e, n, t) : e.editorOpen ? this._renderEditor(e, n) : e.stage === 1 ? this._renderCellStage(e,
 n, t) : e.stage === 2 ? this._renderCreatureStage(e, n, t) : e.stage === 3 ? this._renderTribalStage(e, n, t) : e.stage === 4 ? this._renderCivStage(e,
 n, t) : this._renderSpaceStage(e, n, t), this.composer ? this.composer.render() : this.renderer.render(this.scene, this.camera);
  }
  _renderTitle(e, t, n) {
    this._setExclusiveScene("title"), this.scene.background.setHex(264471), this.scene.fog = null, this.globe.updateSpec({ seed: e.seed || 104729,
 tScore: 3, temp: 0, atmo: 50, flora: 7 }), this.globe.group.rotation.y = t * 0.075, this.globe.tick(n), this._aimShadowSun(new P(0, 12, 18),
 new P(32, 42, 28), 32);
    let i = this._speciesHash(e.species, `title_v3_${e.seed}`);
    if (i !== this.titleSpeciesKey) {
      this.titleSpeciesKey = i, this._clearGroup(this.titleActors);
      let r = structuredClone(e.species);
      r.parts.some((l) => l.id.startsWith("l_") && l.id !== "l_flagella" && l.id !== "l_jet") || (r.spine = [{ x: 0, y: 120, z: -480, r: 125 },
 { x: 0, y: 230, z: -180, r: 235 }, { x: 0, y: 350, z: 90, r: 250 }, { x: 0, y: 510, z: 310, r: 195 }, { x: 0, y: 630, z: 500, r: 205 }], r.parts = r.parts.filter((l) => l.id !== "l_flagella" && l.id !== "l_jet").map((l) => ({
 ...l, bone: l.bone >= 2 ? 4 : l.bone })), r.parts.push({ id: "l_sprinter", bone: 1, u: 520, v: -80, rx: 0, ry: 0, rz: 0, s: 112, m: true },
 { id: "g_claw", bone: 2, u: 540, v: 90, rx: 0, ry: 12, rz: 0, s: 100, m: true }, { id: "f_pinion", bone: 2, u: 350, v: 220, rx: 0, ry: 0, rz: 0,
 s: 105, m: true }, { id: "s_crest", bone: 4, u: 0, v: 260, rx: -18, ry: 0, rz: 0, s: 108, m: false }));
      let o = Bt(r, { isCell: false });
      o.scale.setScalar(2.15), this.titleHero = o, this.titleHeroSpot = vd(e.seed || 104729, 1, 0.3, false, 101)[0] || { x: 0.22, y: 0.48, z: 0.85,
 radius: Wt + 0.8 };
      let a = vi(e.species.ufoBlocks, [e.species.c0, e.species.c1, e.species.c2], { isUfo: true });
      a.scale.setScalar(1.85), this.titleUfo = a, this.titleActors.add(o, a);
    }
    if (this.titleHero) {
      let r = { x: 0.14, y: 0.56, z: 0.8165 }, o = this.globe.group.rotation.y, a = Math.cos(-o), l = Math.sin(-o), c = r.x * a + r.z * l, h = -r.x * l + r.z * a,
 p = Jr(c, r.y, h, { seed: e.seed || 104729, tScore: 3, temp: 0, atmo: 50 });
      Xe(this.titleHero, r, -0.55, Math.max(Wt + 0.15, p.radius), 0), Ot(this.titleHero, { time: t, speedNorm: 0.78 });
    }
    if (this.titleUfo && (this.titleUfo.position.set(Math.cos(t * 0.42 + 0.7) * (Wt + 8.5), 25.5 + Math.sin(t * 0.85) * 3, Math.sin(t * 0.42 + 0.7) * (Wt + 8.5)),
 this.titleUfo.rotation.y = -t * 0.42 - 0.7, this.titleUfo.userData?.spinners)) for (let r of this.titleUfo.userData.spinners) r.rotation.y = t * 3.5;
    this.camera.up.set(0, 1, 0), this.camera.position.set(7.2, 38, 91.5), this.camera.lookAt(-5.4, 12.6, 0);
  }
  _renderEditor(e, t) {
    this._setExclusiveScene("editor"), this.scene.background.setHex(463652), this.scene.fog = null, this._aimShadowSun(new P(0, 0.7, 0), new P(6,
 11, 7), 4.5), this.editorHoloRing.rotation.z = t * 0.25, this.editorPillars.rotation.y = t * 0.08;
    let n = e.editor, i = this._speciesHash(e.species, `${n.kind}:${n.showHandles}:${n.selectedVertebra}:${n.selectedIndex}`);
    if (i !== this.editorSubjectKey) {
      if (this.editorSubjectKey = i, this._clearGroup(this.editorSubjectHolder), n.kind === "cell" || n.kind === "creature" || n.kind === "tribal") {

        let x = n.kind === "tribal" ? e.species : { ...e.species, outfit: [] };
        this.editorRig = Bt(x, { isCell: n.kind === "cell", showHandles: true, selectedVertebra: n.selectedVertebra, selectedPartIndex: n.selectedIndex,
 heldTool: n.kind === "tribal" ? "hunter" : "" }), n.kind === "cell" && (this.editorRig.position.y = 0.82);
      } else {
        let x = n.kind === "building" ? e.species.cityBlocks : n.kind === "vehicle" ? e.species.vehicleBlocks : e.species.ufoBlocks;
        this.editorRig = vi(x, [e.species.c0, e.species.c1, e.species.c2], { isUfo: n.kind === "ufo", isCity: n.kind === "building", selectedBlockIndex: n.selectedIndex });
      }
      this.editorSubjectHolder.add(this.editorRig);
    }
    if (this.editorRig?.userData?.bodyGroup) Ot(this.editorRig, { time: t, speedNorm: n.testAnim === "walk" ? 0.95 : 0.08, action: n.testAnim !== "walk" && n.testAnim !== "idle" ? n.testAnim : "",
 actionProg: t * 1.4 % 1, isCell: n.kind === "cell" });
    else if (this.editorRig?.userData?.spinners) for (let x of this.editorRig.userData.spinners) x.rotation.y = t * 3.5;
    let r = this.camera.aspect < 0.85, o = this.width >= 900, a = r ? 1 + (0.85 - this.camera.aspect) * 1.45 : 1, l = n.kind === "creature" || n.kind === "tribal",
 h = (n.kind === "building" ? 5.35 : l ? 5.95 : 4.05) * this.camZoom * a, p = Math.max(0, t - (this.editorTurnOrigin || 0)), u = n.turntable ? 0.58 + p * 0.36 + this.camYaw : this.camYaw + 0.58,
 d = o ? l ? -0.68 : -0.45 : 0, g = r ? l ? 0.72 : 0.38 : l ? 1.08 : 0.68;
    this.camera.up.set(0, 1, 0), this.camera.position.set(d + Math.sin(u) * Math.cos(this.camPitch * 0.62) * h, g + 0.18 + Math.sin(this.camPitch * 0.62) * h * 0.68,
 Math.cos(u) * Math.cos(this.camPitch * 0.62) * h), this.camera.lookAt(d, g, 0);
  }
  _renderCellStage(e, t, n) {
    this._setExclusiveScene("cell"), this.scene.background.setHex(204078), this.tideFog || (this.tideFog = new Ms(204078, 0.017)), this.scene.fog = this.tideFog;
    let i = e.sim;
    if (!i) return;
    this.tideCausticTex.offset.x = (this.tideCausticTex.offset.x + n * 0.022) % 1, this.tideCausticTex.offset.y = (this.tideCausticTex.offset.y + n * 0.015) % 1,
 this.tideCausticVeilTex && (this.tideCausticVeilTex.offset.x = (this.tideCausticVeilTex.offset.x - n * 0.018) % 1, this.tideCausticVeilTex.offset.y = (this.tideCausticVeilTex.offset.y + n * 0.012) % 1),
 this.planktonPoints.rotation.y = t * 0.025, this.deepShadows.rotation.y = t * 0.04, this._clearGroup(this.cellActors);
    let r = this._getCachedRig(this._speciesHash(e.species, "cell_player_v2"), () => Bt(e.species, { isCell: true }));
    if (r.position.set(i.player.x, 0, i.player.z), r.rotation.y = i.player.heading, r.scale.setScalar(i.player.radius * 1.38), Ot(r, { time: t,
 speedNorm: i.player.speedNorm, turnLean: i.player.turnLean || 0, isCell: true }), this.cellActors.add(r), i.player.speedNorm > 0.15) for (let u = 1;
 u <= 3; u++) {
      let d = new st(this._getSpriteMat("glow", 6809849, 0.36 / u, true)), g = i.player.radius * (0.85 + u * 0.55);
      d.position.set(i.player.x - Math.sin(i.player.heading) * g + Math.sin(t * 9 + u) * 0.12, -0.1, i.player.z - Math.cos(i.player.heading) * g + Math.cos(t * 9 + u) * 0.12),
 d.scale.setScalar(0.55 - u * 0.1), this.cellActors.add(d);
    }
    let o = i.player.stealthed ? 3462041 : i.player.frenzyTimer > 0 ? 16436245 : e.species.c0, a = new st(this._getSpriteMat("glow", o, i.player.stealthed ? 0.55 : 0.36,
 true));
    if (a.scale.setScalar(i.player.radius * 4.4), a.position.set(i.player.x, -0.3, i.player.z), this.cellActors.add(a), i.player.vortexTimer > 0) {

      let u = new fe();
      u.position.set(i.player.x, 0.04, i.player.z);
      for (let d = 0; d < 3; d++) {
        let g = i.player.radius * (1.5 + d * 0.95), x = new N(this.sharedGeo.arcTorus, this._getBasicMat(3462041, 0.55 - d * 0.12, true));
        x.scale.set(g, g, 1), x.rotation.x = Math.PI / 2, x.rotation.z = -t * (6.5 - d * 1.2) + d * 2.1, u.add(x);
      }
      this.cellActors.add(u);
    }
    let l = 34 + i.moltTier * 8, c = (u, d, g = 6) => Math.hypot(u - i.player.x, d - i.player.z) <= l + g;
    if (i.sanctuaries) {
      this.kelpDomeMat || (this.kelpDomeMat = new Je({ color: 1096065, emissive: 366185, emissiveIntensity: 0.35, transparent: true, opacity: 0.52,
 roughness: 0.3, side: vt }));
      for (let u of i.sanctuaries) {
        if (!c(u.x, u.z, u.radius + 4)) continue;
        let d = new fe();
        d.position.set(u.x, -0.35, u.z);
        let g = new N(this.sharedGeo.thinTorus, this._getBasicMat(3462041, 0.42, true));
        g.scale.set(u.radius, u.radius, 1), g.rotation.x = Math.PI / 2, d.add(g);
        for (let x = 0; x < 6; x++) {
          let m = x / 6 * Math.PI * 2 + Math.sin(t * 1.4 + u.id) * 0.15, f = new N(this.sharedGeo.kelpFrond, this.kelpDomeMat);
          f.scale.set(1.2, 1, 0.25), f.position.set(Math.cos(m) * (u.radius * 0.72), -0.4, Math.sin(m) * (u.radius * 0.72)), f.rotation.z = Math.cos(m) * 0.35,
 f.rotation.x = -Math.sin(m) * 0.35, d.add(f);
        }
        this.cellActors.add(d);
      }
    }
    if (i.vents) {
      this.ventRockMat || (this.ventRockMat = new Ne({ color: 2692884, emissive: 10105874, emissiveIntensity: 0.35, roughness: 0.88 }));
      for (let u of i.vents) {
        if (!c(u.x, u.z, 8)) continue;
        let d = new fe();
        d.position.set(u.x, -1.2, u.z);
        let g = new N(this.sharedGeo.openCone, this.ventRockMat);
        g.scale.set(u.radius * 0.85, 2.6, u.radius * 0.85), d.add(g);
        let x = new st(this._getSpriteMat("glow", u.erupting ? 16707722 : 16347926, u.erupting ? 0.95 : 0.58, true));
        x.scale.setScalar(u.erupting ? u.radius * 3.2 : u.radius * 1.8), x.position.y = 0.8, d.add(x), this.cellActors.add(d);
      }
    }
    if (i.whirlpools) for (let u of i.whirlpools) {
      if (!c(u.x, u.z, u.radius + 4)) continue;
      let d = new fe();
      d.position.set(u.x, -0.35, u.z);
      for (let g = 0; g < 3; g++) {
        let x = u.radius * (0.35 + g * 0.3), m = new N(this.sharedGeo.arcTorus, this._getBasicMat(3718648, 0.48 - g * 0.08, true));
        m.scale.set(x, x, 1), m.rotation.x = Math.PI / 2, m.rotation.z = t * (3.6 - g * 0.7) * u.spin + g * 1.8, d.add(m);
      }
      this.cellActors.add(d);
    }
    if (i.toxinClouds) for (let u of i.toxinClouds) {
      if (!c(u.x, u.z, u.radius + 4)) continue;
      let d = new st(this._getSpriteMat("nebula", 8702998, 0.42 + Math.sin(t * 2 + u.id) * 0.08, true));
      d.scale.setScalar(u.radius * 2.5), d.position.set(u.x, -0.4, u.z), this.cellActors.add(d);
    }
    if (!this.plantProto) {
      this.plantMat = new Je({ color: 4906624, emissive: 2278750, emissiveIntensity: 0.65, roughness: 0.2, clearcoat: 0.9 }), this.meatMat = new Je({
 color: 16478597, emissive: 14753096, emissiveIntensity: 0.45, roughness: 0.25, clearcoat: 0.95 }), this.enzymeMat = new Je({ color: 16707722,
 emissive: 16096779, emissiveIntensity: 0.95, roughness: 0.1, clearcoat: 1 }), this.mutagenMat = new Je({ color: 15772668, emissive: 12592851,
 emissiveIntensity: 0.9, roughness: 0.12, clearcoat: 1 }), this.meteorMat = new Je({ color: 14202110, emissive: 9647082, emissiveIntensity: 0.95,
 roughness: 0.1, clearcoat: 1 }), this.plantProto = new fe();
      let u = new N(new Gt(0.22, 1), this.plantMat);
      this.plantProto.add(u);
      for (let f = 0; f < 4; f++) {
        let _ = new N(new ot(0.07, 0.34, 6), this.plantMat), M = f / 4 * Math.PI * 2;
        _.position.set(Math.cos(M) * 0.2, 0, Math.sin(M) * 0.2), _.rotation.z = -Math.cos(M) * Math.PI * 0.5, _.rotation.x = Math.sin(M) * Math.PI * 0.5,
 this.plantProto.add(_);
      }
      let d = new st(new At({ map: this.textures.glowSprite, color: 4906624, blending: ct, transparent: true, opacity: 0.52, depthWrite: false }));
      d.scale.set(1.15, 1.15, 1), this.plantProto.add(d), this.meatProto = new fe();
      for (let f = 0; f < 3; f++) {
        let _ = new N(new Ae(0.16 - f * 0.02, 12, 10), this.meatMat), M = f / 3 * Math.PI * 2;
        _.position.set(Math.cos(M) * 0.11, 0, Math.sin(M) * 0.11), this.meatProto.add(_);
      }
      this.enzymeProto = new fe(), this.enzymeProto.add(new N(new ti(0.28, 0), this.enzymeMat));
      let g = new st(new At({ map: this.textures.glowSprite, color: 16436245, blending: ct, transparent: true, opacity: 0.82, depthWrite: false }));
      g.scale.set(1.8, 1.8, 1), this.enzymeProto.add(g), this.mutagenProto = new fe(), this.mutagenProto.add(new N(new Gt(0.3, 0), this.mutagenMat));
      let x = new st(new At({ map: this.textures.glowSprite, color: 15235577, blending: ct, transparent: true, opacity: 0.82, depthWrite: false }));
      x.scale.set(1.8, 1.8, 1), this.mutagenProto.add(x), this.meteorProto = new fe();
      for (let f = 0; f < 4; f++) {
        let _ = new N(new Gt(0.56 - f * 0.09, 0), this.meteorMat);
        _.scale.set(0.75, 1.45, 0.75), _.rotation.set(f * 0.6, f * 1.1, f * 0.4), this.meteorProto.add(_);
      }
      let m = new st(new At({ map: this.textures.glowSprite, color: 12616956, blending: ct, transparent: true, opacity: 0.85, depthWrite: false }));
      m.scale.set(2.9, 2.9, 1), this.meteorProto.add(m);
    }
    for (let u of i.foods) {
      if (!c(u.x, u.z, 2)) continue;
      let d = u.kind === "enzyme" ? this.enzymeProto.clone() : u.kind === "mutagen" ? this.mutagenProto.clone() : u.kind === "meteor" ? this.meteorProto.clone() : u.kind === "meat" ? this.meatProto.clone() : this.plantProto.clone();
      d.position.set(u.x, Math.sin(t * 2 + u.id) * 0.12, u.z), d.rotation.y = t * 0.9 + u.id, this.cellActors.add(d);
    }
    if (i.geodes) for (let u of i.geodes) {
      if (u.respawnTimer > 0 || !c(u.x, u.z, 4)) continue;
      let d = this.meteorProto.clone(), g = 0.78 + u.hp / u.maxHp * 0.35 + (u.hitFlash > 0 ? 0.2 : 0);
      d.scale.setScalar(g), d.position.set(u.x, 0, u.z), d.rotation.y = t * 0.45 + u.id, this.cellActors.add(d);
    }
    if (i.projectiles?.length) for (let u of i.projectiles) {
      if (!c(u.x, u.z, 3)) continue;
      let d = new st(this._getSpriteMat("glow", u.color || 4906624, 0.95, true));
      d.scale.setScalar(u.owner === "boss" ? 1.35 : 0.95), d.position.set(u.x, 0.1, u.z), this.cellActors.add(d);
    }
    if (i.mate) {
      let u = this._getCachedRig(this._speciesHash(i.mate.species, "cell_mate_consort"), () => Bt(i.mate.species, { isCell: true }));
      u.position.set(i.mate.x, 0, i.mate.z), u.rotation.y = i.mate.heading, u.scale.setScalar(i.mate.radius * 1.38), Ot(u, { time: t * 1.15,
 speedNorm: 0.85, isCell: true }), this.cellActors.add(u);
      let d = new N(this.sharedGeo.unitTorus, this._getBasicMat(16020150, 0.85, false));
      d.scale.set(i.mate.radius * 1.45, i.mate.radius * 1.45, 1), d.rotation.x = Math.PI / 2, d.position.set(i.mate.x, -0.15, i.mate.z), this.cellActors.add(d);
      let g = this._getStatusBadge("cell_mate", "💖 Consort Mate", "Swim together to Evolve!", 1, "#f472b6");
      g.scale.set(2.8, 0.82, 1), g.position.set(i.mate.x, 1.3, i.mate.z - 0.9), this.cellActors.add(g);
    }
    for (let u of i.rivals) {
      if (!c(u.x, u.z, 4)) continue;
      let d = this._getCachedRig(`cell_riv_v3_${u.id}_${u.tier}`, () => Bt(u.species, { isCell: true }));
      d.position.set(u.x, 0, u.z), d.rotation.y = u.heading, d.scale.setScalar(u.radius * 1.38), Ot(d, { time: t + u.id, speedNorm: u.stunTimer > 0 ? 0.05 : 0.72,
 isCell: true }), this.cellActors.add(d);
      let g = u.radius > i.player.radius * 1.12 && u.role === "predator", x = i.player.radius >= u.radius * 0.94 && i.stats.diet !== "herbivore",
 m = u.stunTimer > 0 ? 16707722 : g ? 16007006 : x ? 4906624 : 3718648, f = new N(this.sharedGeo.thinTorus, this._getBasicMat(m, u.stunTimer > 0 ? 0.9 : 0.34,
 false));
      f.scale.set(u.radius * 1.25, u.radius * 1.25, 1), f.rotation.x = Math.PI / 2, f.position.set(u.x, -0.25, u.z), this.cellActors.add(f);
    }
    if (i.boss) {
      let u = i.boss;
      if (c(u.x, u.z, 8)) {
        let d = this._getCachedRig(`cell_boss_${u.bossTier}`, () => Bt(u.species, { isCell: true }));
        d.position.set(u.x, 0, u.z), d.rotation.y = u.heading || 0, d.scale.setScalar(u.radius * 1.38), Ot(d, { time: t * 0.85, speedNorm: 0.75,
 isCell: true }), this.cellActors.add(d);
        let g = this._getStatusBadge(`cboss_${u.bossTier}`, `👑 ${u.title}`, `Apex Boss · HP ${Math.max(0, Math.round(u.hp))}/${u.maxHp}`, u.hp / Math.max(1,
 u.maxHp), "#f43f5e");
        g.scale.set(3.2, 0.94, 1), g.position.set(u.x, 1.5, u.z - u.radius * 1.1), this.cellActors.add(g);
      } else {
        let d = Math.atan2(u.x - i.player.x, u.z - i.player.z), g = new N(this.sharedGeo.compassArrow, this._getBasicMat(16007006, 1, false));
        g.rotation.x = Math.PI / 2, g.rotation.z = -d, g.position.set(i.player.x + Math.sin(d) * (i.player.radius * 2.4 + 1.8), 0.2, i.player.z + Math.cos(d) * (i.player.radius * 2.4 + 1.8)),
 this.cellActors.add(g);
      }
    }
    if (i.vfx?.length) for (let u of i.vfx) {
      let d = Math.min(1, u.age / Math.max(0.01, u.life)), g = 1 - d;
      if (u.kind === "leech_beam" && typeof u.tx == "number") {
        let x = [new P(u.x, 0.15, u.z), new P((u.x + u.tx) * 0.5, 0.55, (u.z + u.tz) * 0.5), new P(u.tx, 0.15, u.tz)], m = new at().setFromPoints(x);
        this.frameDisposables.push(m);
        let f = new Li(m, this._getLineMat(u.color || 16020150, g));
        this.cellActors.add(f);
      } else if (u.kind === "emp_blast" || u.kind === "crunch_bite") {
        let x = u.radius || 2.4;
        for (let f = 0; f < 2; f++) {
          let _ = Math.max(0.25, (0.35 + d * x) * (1 - f * 0.28)), M = new N(this.sharedGeo.unitTorus, this._getBasicMat(u.color || 16707722,
 g * (0.9 - f * 0.25), true));
          M.scale.set(_, _, 1), M.rotation.x = Math.PI / 2, M.position.set(u.x, 0.08 + f * 0.05, u.z), this.cellActors.add(M);
        }
        let m = new st(this._getSpriteMat("glow", u.color || 16707722, g * 0.65, true));
        m.scale.setScalar((0.8 + d * x) * 1.9), m.position.set(u.x, 0.05, u.z), this.cellActors.add(m);
      } else {
        let x = u.kind === "mate_call" ? 4.8 : u.kind === "boost_ring" ? 2.6 : 1.4, m = 0.35 + d * x, f = new N(this.sharedGeo.unitTorus, this._getBasicMat(u.color || 3718648,
 g * 0.88, true));
        f.scale.set(m, m, 1), f.rotation.x = Math.PI / 2, f.position.set(u.x, 0.06, u.z), this.cellActors.add(f);
      }
    }
    let h = (19.5 + i.moltTier * 4.2) * this.camZoom, p = new P(i.player.x, h, i.player.z + h * 0.32);
    this.camSnapNext || this.smoothedCellCam.distanceTo(p) > 25 ? (this.smoothedCellCam.copy(p), this.camSnapNext = false) : this.smoothedCellCam.lerp(p,
 Math.min(1, 1 - Math.exp(-12 * n))), this.camera.up.set(0, 1, 0), this.camera.position.copy(this.smoothedCellCam), this.camera.lookAt(this.smoothedCellCam.x,
 0, this.smoothedCellCam.z - h * 0.32);
  }
  _positionGlobeCamera(e, t, n = 15, i = 0.016, r = {}) {
    let { surfRFn: o = null, targetOffset: a = 0.92, useSurfaceSky: l = false, fogDensity: c = 0 } = r;
    l && c > 0 ? (this.surfaceFog.density = c, this.scene.fog = this.surfaceFog) : this.scene.fog = null;
    let h = Kr(e);
    this.lastGlobeUp = h, this.globeCamFwd = ih(this.globeCamFwd, h);
    let { east: p, north: u } = Ed(h), g = (o ? o(h) : Wt) + a, x = new P(h.x * g, h.y * g, h.z * g), m = new P(h.x * 26 + p.x * 16 + u.x * 12,
 h.y * 26 + p.y * 16 + u.y * 12, h.z * 26 + p.z * 16 + u.z * 12);
    this._aimShadowSun(x, m, n);
    let f = t * this.camZoom, _ = -this.globeCamFwd.x, M = -this.globeCamFwd.y, y = -this.globeCamFwd.z, b = Math.sin(this.camPitch) * f, v = Math.cos(this.camPitch) * f,
 w = new P(x.x + h.x * b + _ * v, x.y + h.y * b + M * v, x.z + h.z * b + y * v);
    if (o) {
      let E = w.length() || 1, S = { x: w.x / E, y: w.y / E, z: w.z / E }, I = o(S) + 0.62;
      E < I && w.multiplyScalar(I / E);
    }
    if (this.camSnapNext || this.smoothedCamTarget.distanceTo(x) > 45) this.smoothedCamTarget.copy(x), this.smoothedCamPos.copy(w), this.camSnapNext = false;
    else {
      let E = Math.min(1, 1 - Math.exp(-15 * i));
      this.smoothedCamTarget.lerp(x, E), this.smoothedCamPos.lerp(w, E);
    }
    let A = this.smoothedCamTarget.clone().normalize();
    l && this.surfaceSky && (Xe(this.surfaceSky, { x: A.x, y: A.y, z: A.z }, 0, 0, 0), this.surfaceSky.position.copy(this.smoothedCamTarget)),
 this.camera.position.copy(this.smoothedCamPos), this.camera.up.copy(A), this.camera.lookAt(this.smoothedCamTarget);
  }
  _getStatusBadge(e, t, n, i = 0.5, r = "#38bdf8", o = false) {
    let a = Math.round(Math.max(0, Math.min(1, i)) * 20), l = `${e}:${o ? "c" : "f"}:${t}:${n}:${a}:${r}`;
    if (!this.badgeCache.has(l)) {
      if (this.badgeCache.size > 96) {
        let d = this.badgeCache.keys().next().value;
        this.badgeCache.get(d)?.map?.dispose(), this.badgeCache.get(d)?.dispose(), this.badgeCache.delete(d);
      }
      let h = document.createElement("canvas");
      if (o) {
        h.width = 184, h.height = 42;
        let d = h.getContext("2d");
        d.fillStyle = "rgba(7, 16, 33, 0.68)", d.strokeStyle = r, d.lineWidth = 1.8, d.beginPath(), d.roundRect(3, 3, 178, 36, 13), d.fill(),
 d.stroke(), d.fillStyle = "#f8fafc", d.font = "600 15px system-ui, -apple-system, sans-serif", d.textAlign = "center", d.fillText(t.slice(0,
 17), 92, 21), d.fillStyle = "rgba(148, 163, 184, 0.25)", d.fillRect(22, 29, 140, 4), d.fillStyle = r, d.fillRect(22, 29, Math.round(140 * (a / 20)),
 4);
      } else {
        h.width = 240, h.height = 68;
        let d = h.getContext("2d");
        d.fillStyle = "rgba(7, 16, 33, 0.78)", d.strokeStyle = r, d.lineWidth = 2.2, d.beginPath(), d.roundRect(3, 3, 234, 62, 16), d.fill(),
 d.stroke(), d.fillStyle = "#f8fafc", d.font = "bold 19px system-ui, -apple-system, sans-serif", d.textAlign = "center", d.fillText(t.slice(0,
 20), 120, 26), d.fillStyle = r, d.font = "600 14px system-ui, -apple-system, sans-serif", d.fillText(n.slice(0, 28), 120, 45), d.fillStyle = "rgba(148, 163, 184, 0.25)",
 d.fillRect(26, 53, 188, 5), d.fillStyle = r, d.fillRect(26, 53, Math.round(188 * (a / 20)), 5);
      }
      let p = new an(h);
      p.colorSpace = bt;
      let u = new At({ map: p, transparent: true, opacity: o ? 0.82 : 0.96, depthWrite: false });
      this.badgeCache.set(l, u);
    }
    let c = new st(this.badgeCache.get(l));
    return o ? c.scale.set(1.18, 0.27, 1) : c.scale.set(1.72, 0.49, 1), c;
  }
  _addSelectionRing(e, t, n, i, r = 1) {
    let o = new fe(), a = 1 + Math.sin(i * 5.5) * 0.08, l = 0.92 * r * a, c = new N(this.sharedGeo.unitTorus, this._getBasicMat(n, 0.88, true));
    c.scale.set(l, l, 1), c.rotation.x = Math.PI / 2, c.position.y = 0.09, o.add(c);
    let h = new N(this.sharedGeo.unitOcta, this._getBasicMat(n, 1, false));
    h.scale.setScalar(0.14 * r), h.position.y = 1.92 * r + Math.sin(i * 4.5) * 0.12, h.rotation.y = i * 2.4, o.add(h), Xe(o, e, 0, t, 0), this.globeActors.add(o);
  }
  _renderGlobeVfx(e, t) {
    if (e?.length) for (let n of e) {
      let i = Math.min(1, n.age / Math.max(0.01, n.life)), r = 1 - i;
      if (n.kind === "social_wave" || n.kind === "waypoint_ring" || n.kind === "dust_ring") {
        let o = new fe(), a = n.kind === "social_wave" ? 2 : 1;
        for (let l = 0; l < a; l++) {
          let c = Math.max(0, Math.min(1, i * 1.15 - l * 0.22)), h = 0.35 + c * (n.kind === "social_wave" ? 2.4 : 1.35), p = new N(this.sharedGeo.unitTorus,
 this._getBasicMat(n.color || 3718648, (1 - c) * 0.85, true));
          p.scale.set(h, h, 1), p.rotation.x = Math.PI / 2, p.position.y = 0.15 + (n.kind === "social_wave" ? c * 0.85 : 0), o.add(p);
        }
        Xe(o, n.pos, 0, t(n.pos), 0), this.globeActors.add(o);
      } else if (n.kind === "combat_burst") {
        let o = new fe(), a = new N(this.sharedGeo.unitIcosa, this._getBasicMat(n.color || 16007006, r * 0.9, true, true));
        a.scale.setScalar(0.35 + i * 1.35), a.position.y = 0.55, a.rotation.set(i * 4, i * 5, 0), o.add(a), Xe(o, n.pos, 0, t(n.pos), 0), this.globeActors.add(o);
      } else if (n.kind === "ally_firework") {
        let o = new fe(), a = this._getSpriteMat("glow", n.color || 3462041, r, true);
        for (let l = 0; l < 8; l++) {
          let c = l / 8 * Math.PI * 2, h = new st(a);
          h.scale.setScalar(0.65 * r + 0.2), h.position.set(Math.cos(c) * i * 1.8, 0.6 + Math.sin(i * Math.PI) * 1.6 + l % 2 * 0.3, Math.sin(c) * i * 1.8),
 o.add(h);
        }
        Xe(o, n.pos, 0, t(n.pos), 0), this.globeActors.add(o);
      } else if ((n.kind === "arc_bolt" || n.kind === "duet_arc") && n.from && n.to) {
        let o = [];
        for (let p = 0; p <= 12; p++) {
          let u = p / 12, d = Kr({ x: n.from.x * (1 - u) + n.to.x * u, y: n.from.y * (1 - u) + n.to.y * u, z: n.from.z * (1 - u) + n.to.z * u }),
 g = Math.sin(u * Math.PI) * (n.kind === "duet_arc" ? 1.85 : 1.25), x = t(d) + 0.65 + g;
          o.push(new P(d.x * x, d.y * x, d.z * x));
        }
        let a = new at().setFromPoints(o);
        this.frameDisposables.push(a);
        let l = new Li(a, this._getLineMat(n.color || 3718648, r * 0.9));
        this.globeActors.add(l);
        let c = Math.min(12, Math.floor(i * 12)), h = new st(this._getSpriteMat("glow", n.color || 16777215, 0.95, true));
        h.position.copy(o[c]), h.scale.setScalar(n.kind === "duet_arc" ? 1.35 : 1.15), this.globeActors.add(h);
      }
    }
  }
  _buildWovenNest() {
    let e = new fe(), t = new Ne({ map: this.textures.thatch, bumpMap: this.textures.thatch, bumpScale: 0.04, roughness: 0.88 }), n = new N(new yt(0.95,
 0.2, 10, 24), t);
    n.rotation.x = Math.PI / 2, n.position.y = 0.1, n.castShadow = true, n.receiveShadow = true;
    let i = new N(new et(0.9, 0.95, 0.08, 20), new Ne({ color: 7877903, roughness: 0.92 }));
    i.position.y = 0.04, e.add(n, i);
    let r = new Je({ color: 16708551, roughness: 0.3, clearcoat: 0.5 });
    for (let o = 0; o < 3; o++) {
      let a = o / 3 * Math.PI * 2, l = new N(new Ae(0.14, 12, 10), r);
      l.scale.set(0.85, 1.25, 0.85), l.position.set(Math.cos(a) * 0.26, 0.18, Math.sin(a) * 0.26), l.castShadow = true, e.add(l);
    }
    return e;
  }
  _buildFossilSite() {
    if (!this.fossilProto) {
      let e = new fe(), t = new Je({ color: 16710083, roughness: 0.35, clearcoat: 0.3 }), n = new yt(0.28, 0.042, 8, 16, Math.PI);
      for (let r = -1; r <= 1; r++) {
        let o = new N(n, t);
        o.position.set(0, 0.04, r * 0.16), o.castShadow = true, e.add(o);
      }
      let i = new st(this._getSpriteMat("glow", 16436245, 0.62, true));
      i.scale.set(1.15, 1.15, 1), i.position.y = 0.28, e.add(i), this.fossilProto = e;
    }
    return this.fossilProto.clone();
  }
  _buildFruitGroveProp() {
    if (!this.fruitGroveProto) {
      let e = new fe(), t = new N(new et(0.08, 0.14, 0.42, 8), this.sharedStdMat.groveTrunk);
      t.position.y = 0.18, t.castShadow = true, e.add(t);
      let n = new N(this.geometries.foliageCanopyGeo, this.sharedStdMat.groveLeaf);
      n.scale.set(0.5, 0.42, 0.5), n.position.y = 0.46, n.castShadow = true, e.add(n);
      for (let r = 0; r < 5; r++) {
        let o = new N(this.sharedGeo.berrySphere, this.sharedStdMat.fruitRuby), a = r / 5 * Math.PI * 2;
        o.position.set(Math.cos(a) * 0.3, 0.45 + r % 2 * 0.1, Math.sin(a) * 0.3), e.add(o);
      }
      let i = new st(this._getSpriteMat("glow", 4906624, 0.32, true));
      i.scale.set(1.05, 1.05, 1), i.position.y = 0.48, e.add(i), this.fruitGroveProto = e;
    }
    return this.fruitGroveProto.clone();
  }
  _buildCarcassProp() {
    if (!this.carcassProto) {
      let e = new fe(), t = new N(new Ae(0.24, 12, 10), this.sharedStdMat.carcassMeat);
      t.scale.set(1.35, 0.72, 0.92), t.position.y = 0.13, t.castShadow = true, e.add(t);
      let n = new yt(0.18, 0.03, 6, 12, Math.PI);
      for (let r = -1; r <= 1; r += 2) {
        let o = new N(n, this.sharedStdMat.carcassBone);
        o.position.set(0, 0.12, r * 0.1), e.add(o);
      }
      let i = new st(this._getSpriteMat("glow", 16007006, 0.3, true));
      i.scale.set(0.95, 0.95, 1), i.position.y = 0.26, e.add(i), this.carcassProto = e;
    }
    return this.carcassProto.clone();
  }
  _buildDefenseTurret(e) {
    let t = new fe(), n = new N(this.sharedGeo.satCylinder, this.sharedStdMat.turretBase);
    n.scale.set(1.6, 1.1, 1.6), n.position.y = 0.28, n.castShadow = true;
    let i = new N(this.sharedGeo.satDome, this._getBasicMat(e, 0.95, false));
    i.scale.set(1.2, 1.2, 1.2), i.position.y = 0.56;
    let r = new st(this._getSpriteMat("glow", e, 0.75, true));
    return r.scale.set(1.1, 1.1, 1), r.position.y = 0.85, t.add(n, i, r), t;
  }
  _buildSpiceGeyser(e, t, n) {
    let i = new fe(), r = new N(this.sharedGeo.geyserCrater, this.sharedStdMat.geyserRock);
    r.position.y = 0.18, i.add(r);
    let o = e ? 2282478 : 16436245;
    for (let a = 0; a < 3; a++) {
      let l = (t * 0.9 + a * 0.33 + n * 0.17) % 1, c = new st(this._getSpriteMat("glow", o, (1 - l) * 0.85, true)), h = 0.55 + l * 1.1;
      c.scale.set(h, h * 1.35, 1), c.position.y = 0.35 + l * 1.65, i.add(c);
    }
    return i;
  }
  _renderCreatureStage(e, t, n) {
    this._setExclusiveScene("creature"), this.scene.background.setHex(264984), this.globe.group.rotation.set(0, 0, 0), this.globe.updateSpec({
 seed: e.seed, tScore: 3, temp: 0, atmo: 50, flora: 7 }), this.globe.tick(n);
    let i = e.sim;
    if (!i) return;
    this._clearGroup(this.globeActors);
    let r = { seed: e.seed, tScore: 3, temp: 0, atmo: 50 }, o = (c) => Math.max(Wt, Jr(c.x, c.y, c.z, r).radius), a = this._getCachedRig("home_woven_nest",
 () => this._buildWovenNest());
    if (Xe(a, i.nestPos, 0, o(i.nestPos), 0), this.globeActors.add(a), i.nestMate) {
      let c = this._getCachedRig(this._speciesHash(e.species, "creature_nest_mate_v3"), () => Bt(e.species, { isCell: false }));
      Object.assign(c.userData, { entityKind: "nest_mate", entityId: 0 });
      let h = o(i.nestMate.pos);
      if (i.nestMate.fwd ? Vt(c, i.nestMate.pos, i.nestMate.fwd, h, 0) : Xe(c, i.nestMate.pos, 0, h, 0), c.scale.setScalar(0.7), Ot(c, { time: t * 1.05 + 1.2,
 speedNorm: i.nestMate.speedNorm || 0.1, action: "charm", actionProg: t * 0.9 % 1 }), this.globeActors.add(c), this._addSelectionRing(i.nestMate.pos,
 h, 16020150, t, 0.58), Ws(i.player.pos, i.nestMate.pos) < 0.18) {
        let p = this._getStatusBadge("cr_nest_mate", "💖 Nest Mate", "Mate & Evolve [M]", 1, "#f472b6");
        Xe(p, i.nestMate.pos, 0, h, 2.25), this.globeActors.add(p);
      }
    }
    let l = this._getCachedRig(this._speciesHash(e.species, "creature_player_v3"), () => Bt(e.species, { isCell: false }));
    if (i.player.fwd ? Vt(l, i.player.pos, i.player.fwd, o(i.player.pos), i.player.jumpY || 0) : Xe(l, i.player.pos, i.player.heading, o(i.player.pos),
 i.player.jumpY || 0), l.scale.setScalar(0.75), Ot(l, { time: t, speedNorm: i.player.speedNorm, turnLean: i.player.turnLean || 0, headYaw: i.player.headYaw || 0,
 action: i.player.action, actionProg: i.player.actionProg, isGliding: i.player.jumpY > 0.1 }), this.globeActors.add(l), i.player.targetPos && this._addSelectionRing(i.player.targetPos,
 o(i.player.targetPos), 3718648, t, 0.52), i.packmates.forEach((c, h) => {
      let p = this._getCachedRig(`ally_pack_v3_${h}_${c.spec}`, () => Bt(c.species, { isCell: false }));
      c.fwd ? Vt(p, c.pos, c.fwd, o(c.pos), 0) : Xe(p, c.pos, c.heading || 0, o(c.pos), 0), p.scale.setScalar(0.6), Ot(p, { time: t + h, speedNorm: c.speedNorm ?? i.player.speedNorm * 0.9 }),
 this.globeActors.add(p);
    }), i.fruits) for (let c of i.fruits) {
      if (!c.available) continue;
      let h = this._getCachedRig(`cr_fruit_${c.id}`, () => this._buildFruitGroveProp());
      h.userData = { entityKind: "fruit_grove", entityId: c.id }, Xe(h, c.pos, c.id, o(c.pos), 0), this.globeActors.add(h);
    }
    if (i.carcasses) for (let c of i.carcasses) {
      if (!c.available) continue;
      let h = this._getCachedRig(`cr_carcass_${c.id}`, () => this._buildCarcassProp());
      h.userData = { entityKind: "carcass", entityId: c.id }, Xe(h, c.pos, c.id, o(c.pos), 0), this.globeActors.add(h);
    }
    for (let c of i.bones) {
      if (c.taken) continue;
      let h = this._getCachedRig(`cr_fossil_${c.id}`, () => this._buildFossilSite());
      h.userData = { entityKind: "bone", entityId: c.id }, Xe(h, c.pos, c.id, o(c.pos), 0), this.globeActors.add(h);
    }
    if (i.projectiles?.length) for (let c of i.projectiles) {
      let h = new fe(), p = new N(this.sharedGeo.spitGlob, this._getBasicMat(c.color || 11032055, 0.95, false)), u = new st(this._getSpriteMat("glow",
 c.color || 11032055, 0.85, true));
      u.scale.set(1.15, 1.15, 1), h.add(p, u), Xe(h, c.pos, 0, o(c.pos), 0.72), this.globeActors.add(h);
    }
    for (let c of i.rivals) {
      if (c.status === "extinct") continue;
      if (c.nestPos) {
        let g = this._getCachedRig(`riv_nest_${c.id}`, () => this._buildWovenNest());
        g.scale.setScalar(0.82), Xe(g, c.nestPos, c.id, o(c.nestPos), 0), this.globeActors.add(g);
      }
      c.herd && c.herd.forEach((g, x) => {
        let m = this._getCachedRig(`crea_herd_v3_${c.id}_${x}_${c.spec}`, () => Bt(c.species, { isCell: false }));
        Object.assign(m.userData, { entityKind: "rival_creature", entityId: c.id });
        let f = o(g.pos);
        g.fwd ? Vt(m, g.pos, g.fwd, f, 0) : Xe(m, g.pos, x, f, 0), m.scale.setScalar(0.58), Ot(m, { time: t + c.id + x * 1.4, speedNorm: g.speedNorm ?? 0.32,
 action: c.status === "allied" ? "dance" : "", actionProg: t * 1.4 % 1 }), this.globeActors.add(m);
      });
      let h = this._getCachedRig(`crea_riv_v3_${c.id}_${c.spec}`, () => Bt(c.species, { isCell: false }));
      Object.assign(h.userData, { entityKind: "rival_creature", entityId: c.id });
      let p = o(c.pos);
      c.fwd ? Vt(h, c.pos, c.fwd, p, 0) : Xe(h, c.pos, c.heading || 0, p, 0), h.scale.setScalar(0.74), Ot(h, { time: t + c.id, speedNorm: c.stunTimer > 0 ? 0.02 : c.speedNorm ?? 0.35,
 action: c.stunTimer > 0 ? "" : c.action || (c.status === "allied" ? "dance" : ""), actionProg: t * 1.6 % 1 }), this.globeActors.add(h);
      let u = c.id === i.selectedRivalId, d = Ws(i.player.pos, c.pos);
      if (u && d < 0.42 && this._addSelectionRing(c.pos, p, i.stance === "social" ? 3718648 : 16007006, t, 0.78), u && d < 0.34 || d < 0.24) {

        let g = c.stunTimer > 0 ? "#fef08a" : c.status === "allied" ? "#34d399" : c.rel < -20 ? "#fb7185" : "#38bdf8", x = c.stunTimer > 0 ? "⚡ Stunned!" : c.status === "allied" ? "★ Allied Pack" : i.stance === "social" ? `♪ Call: ${c.desiredMove.toUpperCase()}` : `HP ${c.hp}/${c.maxHp}`,
 m = c.status === "allied" ? 1 : i.stance === "social" ? (c.rel + 100) / 200 : c.hp / Math.max(1, c.maxHp), f = !u && d > 0.14, _ = this._getStatusBadge(`cr_${c.id}`,
 c.name, x, m, g, f);
        Xe(_, c.pos, 0, p, f ? 2.15 : 2.3), this.globeActors.add(_);
      }
    }
    if (i.epic && i.epic.hp > 0) {
      let c = this._getCachedRig("creature_epic_boss_v3", () => Bt(i.epic.species, { isCell: false }));
      Object.assign(c.userData, { entityKind: "epic", entityId: 99 });
      let h = o(i.epic.pos);
      if (i.epic.fwd ? Vt(c, i.epic.pos, i.epic.fwd, h, 0) : Xe(c, i.epic.pos, i.epic.heading, h, 0), c.scale.setScalar(2.6), Ot(c, { time: t * 0.55,
 speedNorm: 0.65 }), this.globeActors.add(c), Ws(i.player.pos, i.epic.pos) < 0.36) {
        let p = this._getStatusBadge("cr_epic", `👑 ${i.epic.name}`, `Titan · HP ${i.epic.hp}/${i.epic.maxHp}`, i.epic.hp / i.epic.maxHp, "#ef4444");
        Xe(p, i.epic.pos, 0, h, 4.8), this.globeActors.add(p);
      }
    }
    this._renderGlobeVfx(i.vfx, o), this._positionGlobeCamera(i.player.pos, 5.6, 15, n, { surfRFn: o, targetOffset: 0.92 + (i.player.jumpY || 0) * 0.65,
 useSurfaceSky: true, fogDensity: 85e-4 });
  }
  _renderTribalStage(e, t, n) {
    this._setExclusiveScene("tribal"), this.scene.background.setHex(264984), this.globe.group.rotation.set(0, 0, 0), this.globe.updateSpec({
 seed: e.seed, tScore: 3, temp: 0, atmo: 50, flora: 7 }), this.globe.tick(n);
    let i = e.sim;
    if (!i) return;
    this._clearGroup(this.globeActors);
    let r = { seed: e.seed, tScore: 3, temp: 0, atmo: 50 }, o = (h) => Math.max(Wt, Jr(h.x, h.y, h.z, r).radius), a = i.cameraFocus || i.homePos,
 l = this._getCachedRig("player_hut_v2", () => eh(2282478));
    Xe(l, i.homePos, 0, o(i.homePos), 0), this.globeActors.add(l);
    let c = this._getCachedRig(`tribal_totem_${i.totemCount}`, () => pd(i.totemCount));
    Xe(c, i.totemPos, 0, o(i.totemPos), 0), this.globeActors.add(c), i.villagers.forEach((h, p) => {
      let u = this._getCachedRig(`villager_v3_${p}_${h.role}_${this._speciesHash(e.species, "tr")}`, () => Bt(e.species, { isCell: false, heldTool: h.role }));
      Object.assign(u.userData, { entityKind: "villager", entityId: h.id }), h.fwd ? Vt(u, h.pos, h.fwd, o(h.pos), 0) : Xe(u, h.pos, h.heading,
 o(h.pos), 0), u.scale.setScalar(0.58), Ot(u, { time: t + p, speedNorm: h.moving ? 0.92 : 0.12, action: h.role === "musician" && !h.moving ? "sing" : h.fighting ? "strike" : "",
 actionProg: t * 2 % 1 }), this.globeActors.add(u);
    }), i.raiders?.length && i.raiders.forEach((h, p) => {
      let u = this._getCachedRig(`tribal_raider_${h.tribeId}_${p}`, () => Bt(h.species, { isCell: false, heldTool: "hunter" }));
      Object.assign(u.userData, { entityKind: "raider", entityId: h.id });
      let d = o(h.pos);
      h.fwd ? Vt(u, h.pos, h.fwd, d, 0) : Xe(u, h.pos, p, d, 0), u.scale.setScalar(0.62), Ot(u, { time: t * 1.2 + p, speedNorm: 0.95, action: Ws(h.pos,
 i.homePos) < 0.06 ? "strike" : "", actionProg: t * 2.5 % 1 }), this.globeActors.add(u), this._addSelectionRing(h.pos, d, 15680580, t, 0.55);
    }), i.beasts && i.beasts.forEach((h, p) => {
      let u = this._getCachedRig(`tribal_beast_${p}`, () => Bt(h.species, { isCell: false }));
      h.fwd ? Vt(u, h.pos, h.fwd, o(h.pos), 0) : Xe(u, h.pos, p, o(h.pos), 0), u.scale.setScalar(0.52), Ot(u, { time: t + p * 0.7, speedNorm: 0.48 }),
 this.globeActors.add(u);
    });
    for (let h of i.foodNodes) {
      if (h.amount <= 0) continue;
      let p = this._getCachedRig(`tribal_grove_${h.id}`, () => this._buildFruitGroveProp());
      p.userData = { entityKind: "food_node", entityId: h.id }, Xe(p, h.pos, h.id, o(h.pos), 0), this.globeActors.add(p);
    }
    for (let h of i.tribes) {
      let p = this._getCachedRig(`tribe_hut_v2_${h.id}_${h.status}`, () => eh(h.status === "allied" ? 3462041 : h.status === "conquered" ? 3718648 : 16347926));
      Object.assign(p.userData, { entityKind: "rival_tribe", entityId: h.id });
      let u = o(h.pos);
      Xe(p, h.pos, h.id, u, 0), this.globeActors.add(p), h.members && h.members.forEach((x, m) => {
        let f = h.status === "allied" ? "musician" : m === 0 ? "hunter" : "forager", _ = this._getCachedRig(`riv_villager_${h.id}_${m}_${h.status}`,
 () => Bt(h.species, { isCell: false, heldTool: f }));
        Object.assign(_.userData, { entityKind: "rival_tribe", entityId: h.id });
        let M = o(x.pos);
        x.fwd ? Vt(_, x.pos, x.fwd, M, 0) : Xe(_, x.pos, m, M, 0), _.scale.setScalar(0.54), Ot(_, { time: t + h.id + m, speedNorm: h.status === "conquered" ? 0.15 : 0.45,
 action: h.status === "allied" ? "dance" : "", actionProg: t * 1.5 % 1 }), this.globeActors.add(_);
      });
      let d = h.id === i.selectedTribeId && h.status === "active", g = Ws(a, h.pos);
      if (d && this._addSelectionRing(h.pos, u, 16436245, t, 1.05), d || g < 0.75) {
        let x = h.status === "allied" ? "#34d399" : h.status === "conquered" ? "#38bdf8" : "#fb923c", m = h.status === "active" ? `Rel ${h.rel} · HP ${h.hp}` : h.status.toUpperCase(),
 f = !d && g > 0.34, _ = this._getStatusBadge(`tr_${h.id}`, h.name, m, h.hp / Math.max(1, h.maxHp), x, f);
        Xe(_, h.pos, 0, u, 2.05), this.globeActors.add(_);
      }
    }
    this._renderGlobeVfx(i.vfx, o), this._positionGlobeCamera(a, 15.5, 22, n, { surfRFn: o, targetOffset: 0.9, useSurfaceSky: true, fogDensity: 42e-4 });
  }
  _renderCivStage(e, t, n) {
    this._setExclusiveScene("civ"), this.scene.background.setHex(264728), this.globe.group.rotation.set(0, 0, 0), this.globe.updateSpec({ seed: e.seed,
 tScore: 3, temp: 0, atmo: 50, flora: 7 }), this.globe.tick(n);
    let i = e.sim;
    if (!i) return;
    this._clearGroup(this.globeActors);
    let r = { seed: e.seed, tScore: 3, temp: 0, atmo: 50 }, o = (l) => Math.max(Wt, Jr(l.x, l.y, l.z, r).radius), a = i.cameraFocus || i.cities[0].pos;
    for (let l of i.cities) {
      let c = l.owner === 1 ? [e.species.c0, e.species.c1, e.species.c2] : [l.color, 3359061, 16707722], h = l.owner === 1 ? e.species.cityBlocks : l.cityBlocks || e.species.cityBlocks,
 p = this._getCachedRig(`city_v3_${l.id}_${l.owner}_${this._speciesHash(h)}`, () => vi(h, c, { isCity: true }));
      Object.assign(p.userData, { entityKind: "city", entityId: l.id });
      let u = o(l.pos);
      Xe(p, l.pos, l.id, u, 0), p.scale.setScalar(1.38), this.globeActors.add(p);
      let d = `city_sat_${l.id}_${l.factories}_${l.entertainment}`, g = this._getCachedRig(d, () => {
        let f = new fe(), _ = Math.min(5, l.factories || 0), M = Math.min(5, l.entertainment || 0);
        for (let y = 0; y < _; y++) {
          let b = y / Math.max(1, _ + M) * Math.PI * 2, v = new N(this.sharedGeo.satCylinder, this.sharedStdMat.factorySteel);
          v.position.set(Math.cos(b) * 1.15, 0.28, Math.sin(b) * 1.15), v.castShadow = true, f.add(v);
        }
        for (let y = 0; y < M; y++) {
          let b = (_ + y) / Math.max(1, _ + M) * Math.PI * 2, v = new N(this.sharedGeo.satDome, this.sharedStdMat.festivalGold);
          v.position.set(Math.cos(b) * 1.15, 0.05, Math.sin(b) * 1.15), v.castShadow = true, f.add(v);
        }
        return f;
      });
      Xe(g, l.pos, l.id, u, 0), this.globeActors.add(g);
      let x = l.id === i.selectedCityId, m = Ws(a, l.pos);
      if (x && this._addSelectionRing(l.pos, u, l.owner === 1 ? 3718648 : 16436245, t, 1.55), x || m < 1.15) {
        let f = l.underSiegeTimer > 0 ? "#ef4444" : l.owner === 1 ? "#38bdf8" : "#facc15", _ = l.owner === 1 ? l.underSiegeTimer > 0 ? `⚔️ Under Siege! HP ${Math.round(l.hp)}` : `★ Yours · ${l.factories}F/${l.entertainment}E` : `Trd ${l.tradeProgress}% · Clt ${l.cultureProgress}% · HP ${Math.round(l.hp)}`,
 M = !x && m > 0.55, y = this._getStatusBadge(`ct_${l.id}`, l.name, _, l.hp / Math.max(1, l.maxHp), f, M);
        y.scale.multiplyScalar(1.18), Xe(y, l.pos, 0, u, 2.7), this.globeActors.add(y);
      }
    }
    for (let l of i.geysers) {
      let c = this._buildSpiceGeyser(l.owner === 1, t, l.id);
      c.userData = { entityKind: "geyser", entityId: l.id }, Xe(c, l.pos, l.id, o(l.pos), 0), this.globeActors.add(c);
    }
    for (let l of i.vehicles) {
      let c = l.owner === 1 ? [e.species.c0, e.species.c1, e.species.c2] : [l.color, 1976635, 16557477], h = l.domain === "air", p = l.owner === 1 ? e.species.vehicleBlocks : l.blocks || e.species.vehicleBlocks,
 u = this._getCachedRig(`veh_v4_${l.id}_${l.owner}_${l.domain}_${this._speciesHash(p)}`, () => vi(p, c, { isAirVehicle: h }));
      Object.assign(u.userData, { entityKind: "vehicle", entityId: l.id });
      let d = l.onWater ? Wt + 0.06 : o(l.pos), g = h ? 1.85 : l.onWater ? 0.16 : 0.12;
      if (l.fwd ? Vt(u, l.pos, l.fwd, d, g) : Xe(u, l.pos, l.heading, d, g), u.scale.setScalar(0.88), this.globeActors.add(u), l.onWater && !h) {

        let x = new fe(), m = new N(this.sharedGeo.thinTorus, this._getBasicMat(6809849, 0.65, true)), f = 0.68 + Math.sin(t * 7 + l.id) * 0.08;
        m.scale.set(f, f * 1.35, 1), m.rotation.x = Math.PI / 2, x.add(m), l.fwd ? Vt(x, l.pos, l.fwd, Wt + 0.05, 0.03) : Xe(x, l.pos, 0, Wt + 0.05,
 0.03), this.globeActors.add(x);
      }
    }
    this._renderGlobeVfx(i.vfx, o), this._positionGlobeCamera(a, 31.5, 32, n, { surfRFn: o, targetOffset: 1.1 });
  }
  _renderSpaceStage(e, t, n) {
    let i = e.sim;
    if (!i) return;
    if (i.zoomMode === "galaxy") {
      this._setExclusiveScene("space_galaxy"), this.scene.background.setHex(132626), this.scene.fog = null, this.galaxy.buildGalaxy(i.stars,
 e.seed, i.planetDeltas), this.galaxy.updatePlayerStar(i.stars, i.starIdx, i.jumpRadius), this.galaxy.tick(t);
      let g = i.stars[i.starIdx] || i.stars[0], x = g.x * 0.38 + (i.panX || 0), m = g.z * 0.38 + (i.panZ || 0), f = 62 * this.camZoom;
      this.camera.up.set(0, 1, 0), this.camera.position.set(x + Math.sin(this.camYaw) * f * 0.65, f * 0.82, m + Math.cos(this.camYaw) * f * 0.65),
 this.camera.lookAt(x, 0, m);
      return;
    }
    if (i.zoomMode === "system") {
      this._setExclusiveScene("space_system"), this.scene.background.setHex(198678), this.scene.fog = null;
      let g = i.stars[i.starIdx];
      this.galaxy.buildSolarSystem(g, i.planetDeltas), this.galaxy.tick(t);
      let x = (i.panX || 0) * 0.5, m = (i.panZ || 0) * 0.5, f = 42 * this.camZoom;
      this.camera.up.set(0, 1, 0), this.camera.position.set(x + Math.sin(this.camYaw) * f * 0.72, f * 0.68, m + Math.cos(this.camYaw) * f * 0.72),
 this.camera.lookAt(x, 0, m);
      return;
    }
    this._setExclusiveScene("space_surface"), this.scene.background.setHex(198678), this.globe.group.rotation.set(0, 0, 0);
    let r = i.activePlanetState;
    this.globe.updateSpec(r), this.globe.tick(n), this._clearGroup(this.globeActors);
    let o = (g) => Math.max(Wt, Jr(g.x, g.y, g.z, r).radius), a = this._getCachedRig(this._speciesHash(e.species.ufoBlocks, `ufo_v3_${e.species.c0}_${e.species.c1}_${e.species.c2}`),
 () => vi(e.species.ufoBlocks, [e.species.c0, e.species.c1, e.species.c2], { isUfo: true })), l = new fe();
    if (a.rotation.set(i.ufo.pitchTilt || 0, 0, i.ufo.bank || 0), l.add(a), i.ufo.fwd ? Vt(l, i.ufo.pos, i.ufo.fwd, Wt, 5.2 + Math.sin(t * 3) * 0.24) : Xe(l,
 i.ufo.pos, i.ufo.heading, Wt, 5.2 + Math.sin(t * 3) * 0.24), a.userData?.spinners) for (let g of a.userData.spinners) g.rotation.y = t * 4;
    if (this.globeActors.add(l), i.ufo.targetPos && this._addSelectionRing(i.ufo.targetPos, o(i.ufo.targetPos), 3718648, t, 0.75), i.ufo.beamColor) {

      let g = new fe(), x = new N(this.sharedGeo.openCone, this._getBasicMat(i.ufo.beamColor, 0.42, true, false, true));
      x.scale.set(1.15, 3.8, 1.15);
      let m = new st(this._getSpriteMat("glow", i.ufo.beamColor, 0.9, true));
      m.scale.set(3.4, 3.4, 1), m.position.y = -1.7, g.add(x, m), Xe(g, i.ufo.pos, 0, Wt, 1.8), this.globeActors.add(g);
    }
    i.surfaceLife?.length && i.surfaceLife.forEach((g, x) => {
      let m = this._getCachedRig(`space_life_${g.id}`, () => Bt(g.species, { isCell: false })), f = o(g.pos);
      g.fwd ? Vt(m, g.pos, g.fwd, f, 0) : Xe(m, g.pos, x, f, 0), m.scale.setScalar(0.68), Ot(m, { time: t + x * 1.1, speedNorm: g.speedNorm || 0.35 }),
 this.globeActors.add(m);
    });
    let c = r.colonies || 0, h = c > 0 ? vd(r.seed, Math.max(4, c), 0.32, true, 505) : [], p = i.planetDefense?.cityBlocks || e.species.cityBlocks,
 u = r.owner === 1 ? e.species.cityBlocks : p, d = r.owner === 1 ? e.species.c0 : i.planetDefense?.color || 16347926;
    for (let g = 0; g < c; g++) {
      let x = h[g], m = a_[r.spiceCode || 0], f = this._getCachedRig(`space_col_v4_${r.star}_${r.planet}_${g}_${r.owner}_${this._speciesHash(u)}`,
 () => vi(u, [d, 1976635, m.color], { isCity: true })), _ = o(x);
      if (Xe(f, x, g, _, 0), f.scale.setScalar(1.38), this.globeActors.add(f), g === 0 && i.planetDefense && r.owner >= 2) {
        let M = i.planetDefense, y = this._getStatusBadge(`sp_def_${M.key}`, `${r.name} Grid`, `Shield ${M.hp}/${M.maxHp}`, M.hp / Math.max(1,
 M.maxHp), "#f43f5e");
        y.scale.multiplyScalar(1.3), Xe(y, x, 0, _, 3.1), this.globeActors.add(y);
      }
    }
    if (i.planetDefense && r.owner >= 2) {
      let g = i.planetDefense;
      if (g.turrets && g.turrets.forEach((x) => {
        let m = this._getCachedRig(`sp_turret_${g.owner}_${x.id}`, () => this._buildDefenseTurret(g.color || 16007006));
        Xe(m, x.pos, x.id, o(x.pos), 0), this.globeActors.add(m);
      }), g.interceptor) {
        let x = g.interceptor, m = this._getCachedRig(`sp_int_${g.key}`, () => vi(x.ufoBlocks, [g.color || 16007006, 988970, 16707722], { isUfo: true }));
        m.scale.setScalar(0.95), x.fwd ? Vt(m, x.pos, x.fwd, Wt, 4.6 + Math.cos(t * 3.4) * 0.22) : Xe(m, x.pos, 0, Wt, 4.6), this.globeActors.add(m);
      }
    }
    this._renderGlobeVfx(i.vfx, o), this._positionGlobeCamera(i.ufo.pos, 26.5, 30, n, { surfRFn: o, targetOffset: 2.2 });
  }
};
export { Sd as PrimordiaRenderer };
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
