var kh = 0, uc = 1, Gh = 2;
var dc = 1, oa = 2, Cn = 3, kn = 0, Ut = 1, cn = 2, Mn = 0, yi = 1, Pi = 2, fc = 3, pc = 4, Vh = 5, ti = 100, Hh = 101, Wh = 102, Xh = 103, Yh = 104,
 qh = 200, Zh = 201, Jh = 202, $h = 203, Ro = 204, Po = 205, Kh = 206, Qh = 207, jh = 208, eu = 209, tu = 210, nu = 211, iu = 212, su = 213,
 ru = 214, aa = 0, la = 1, ca = 2, vi = 3, ha = 4, ua = 5, da = 6, fa = 7, pa = 0, ou = 1, au = 2, Sn = 0, ma = 1, ga = 2, xa = 3, ws = 4, _a = 5,
 ya = 6, va = 7;
var mc = 300, Ii = 301, Di = 302, Ma = 303, Sa = 304, zr = 306, Mi = 1e3, mn = 1001, Io = 1002, Xt = 1003, lu = 1004;
var kr = 1005;
var xn = 1006, ba = 1007;
var ai = 1008;
var en = 1009, gc = 1010, xc = 1011, Ts = 1012, wa = 1013, li = 1014, bn = 1015, hn = 1016, Ta = 1017, Ea = 1018, Es = 1020, _c = 35902, yc = 35899,
 vc = 1021, Mc = 1022, qt = 1023, ls = 1026, As = 1027, Aa = 1028, Ca = 1029, Sc = 1030, Ra = 1031;
var Pa = 1033, Gr = 33776, Vr = 33777, Hr = 33778, Wr = 33779, Ia = 35840, Da = 35841, La = 35842, Ua = 35843, Na = 36196, Fa = 37492, Oa = 37496,
 Ba = 37808, za = 37809, ka = 37810, Ga = 37811, Va = 37812, Ha = 37813, Wa = 37814, Xa = 37815, Ya = 37816, qa = 37817, Za = 37818, Ja = 37819,
 $a = 37820, Ka = 37821, Qa = 36492, ja = 36494, el = 36495, tl = 36283, nl = 36284, il = 36285, sl = 36286;
var or = 2300, Do = 2301, Co = 2302, jl = 2400, ec = 2401, tc = 2402;
var cu = 3200, hu = 3201;
var rl = 0, uu = 1, qn = "", Dt = "srgb", Si = "srgb-linear", ar = "linear", rt = "srgb";
var xi = 7680;
var nc = 519, du = 512, fu = 513, pu = 514, bc = 515, mu = 516, gu = 517, xu = 518, _u = 519, Lo = 35044, wc = 35048;
var Tc = "300 es", gn = 2e3, lr = 2001;
var Gn = class {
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
    let s = n[e];
    if (s !== void 0) {
      let r = s.indexOf(t);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(e) {
    let t = this._listeners;
    if (t === void 0) return;
    let n = t[e.type];
    if (n !== void 0) {
      e.target = this;
      let s = n.slice(0);
      for (let r = 0, a = s.length; r < a; r++) s[r].call(this, e);
      e.target = null;
    }
  }
}, Ft = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15",
 "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d",
 "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45",
 "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d",
 "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75",
 "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d",
 "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5",
 "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd",
 "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5",
 "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed",
 "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"];
var bl = Math.PI / 180, cr = 180 / Math.PI;
function Bn() {
  let i28 = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Ft[i28 & 255] + Ft[i28 >> 8 & 255] + Ft[i28 >> 16 & 255] + Ft[i28 >> 24 & 255] + "-" + Ft[e & 255] + Ft[e >> 8 & 255] + "-" + Ft[e >> 16 & 15 | 64] + Ft[e >> 24 & 255] + "-" + Ft[t & 63 | 128] + Ft[t >> 8 & 255] + "-" + Ft[t >> 16 & 255] + Ft[t >> 24 & 255] + Ft[n & 255] + Ft[n >> 8 & 255] + Ft[n >> 16 & 255] + Ft[n >> 24 & 255]).toLowerCase();
}
function et(i28, e, t) {
  return Math.max(e, Math.min(t, i28));
}
function zd(i28, e) {
  return (i28 % e + e) % e;
}
function wl(i28, e, t) {
  return (1 - t) * i28 + t * e;
}
function Tn(i28, e) {
  switch (e.constructor) {
    case Float32Array:
      return i28;
    case Uint32Array:
      return i28 / 4294967295;
    case Uint16Array:
      return i28 / 65535;
    case Uint8Array:
      return i28 / 255;
    case Int32Array:
      return Math.max(i28 / 2147483647, -1);
    case Int16Array:
      return Math.max(i28 / 32767, -1);
    case Int8Array:
      return Math.max(i28 / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function ht(i28, e) {
  switch (e.constructor) {
    case Float32Array:
      return i28;
    case Uint32Array:
      return Math.round(i28 * 4294967295);
    case Uint16Array:
      return Math.round(i28 * 65535);
    case Uint8Array:
      return Math.round(i28 * 255);
    case Int32Array:
      return Math.round(i28 * 2147483647);
    case Int16Array:
      return Math.round(i28 * 32767);
    case Int8Array:
      return Math.round(i28 * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
var oe = class i {
  constructor(e = 0, t = 0) {
    i.prototype.isVector2 = true, this.x = e, this.y = t;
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
    let t = this.x, n = this.y, s = e.elements;
    return this.x = s[0] * t + s[3] * n + s[6], this.y = s[1] * t + s[4] * n + s[7], this;
  }
  min(e) {
    return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
  }
  max(e) {
    return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
  }
  clamp(e, t) {
    return this.x = et(this.x, e.x, t.x), this.y = et(this.y, e.y, t.y), this;
  }
  clampScalar(e, t) {
    return this.x = et(this.x, e, t), this.y = et(this.y, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(et(n, e, t));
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
    return Math.acos(et(n, -1, 1));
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
    let n = Math.cos(t), s = Math.sin(t), r = this.x - e.x, a = this.y - e.y;
    return this.x = r * n - a * s + e.x, this.y = r * s + a * n + e.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}, _n = class {
  constructor(e = 0, t = 0, n = 0, s = 1) {
    this.isQuaternion = true, this._x = e, this._y = t, this._z = n, this._w = s;
  }
  static slerpFlat(e, t, n, s, r, a, o) {
    let l = n[s + 0], c = n[s + 1], u = n[s + 2], h = n[s + 3], d = r[a + 0], f = r[a + 1], p = r[a + 2], x = r[a + 3];
    if (o === 0) {
      e[t + 0] = l, e[t + 1] = c, e[t + 2] = u, e[t + 3] = h;
      return;
    }
    if (o === 1) {
      e[t + 0] = d, e[t + 1] = f, e[t + 2] = p, e[t + 3] = x;
      return;
    }
    if (h !== x || l !== d || c !== f || u !== p) {
      let g = 1 - o, m = l * d + c * f + u * p + h * x, S = m >= 0 ? 1 : -1, b = 1 - m * m;
      if (b > Number.EPSILON) {
        let P = Math.sqrt(b), A = Math.atan2(P, m * S);
        g = Math.sin(g * A) / P, o = Math.sin(o * A) / P;
      }
      let v = o * S;
      if (l = l * g + d * v, c = c * g + f * v, u = u * g + p * v, h = h * g + x * v, g === 1 - o) {
        let P = 1 / Math.sqrt(l * l + c * c + u * u + h * h);
        l *= P, c *= P, u *= P, h *= P;
      }
    }
    e[t] = l, e[t + 1] = c, e[t + 2] = u, e[t + 3] = h;
  }
  static multiplyQuaternionsFlat(e, t, n, s, r, a) {
    let o = n[s], l = n[s + 1], c = n[s + 2], u = n[s + 3], h = r[a], d = r[a + 1], f = r[a + 2], p = r[a + 3];
    return e[t] = o * p + u * h + l * f - c * d, e[t + 1] = l * p + u * d + c * h - o * f, e[t + 2] = c * p + u * f + o * d - l * h, e[t + 3] = u * p - o * h - l * d - c * f,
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
  set(e, t, n, s) {
    return this._x = e, this._y = t, this._z = n, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(e) {
    return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
  }
  setFromEuler(e, t = true) {
    let n = e._x, s = e._y, r = e._z, a = e._order, o = Math.cos, l = Math.sin, c = o(n / 2), u = o(s / 2), h = o(r / 2), d = l(n / 2), f = l(s / 2),
 p = l(r / 2);
    switch (a) {
      case "XYZ":
        this._x = d * u * h + c * f * p, this._y = c * f * h - d * u * p, this._z = c * u * p + d * f * h, this._w = c * u * h - d * f * p;
        break;
      case "YXZ":
        this._x = d * u * h + c * f * p, this._y = c * f * h - d * u * p, this._z = c * u * p - d * f * h, this._w = c * u * h + d * f * p;
        break;
      case "ZXY":
        this._x = d * u * h - c * f * p, this._y = c * f * h + d * u * p, this._z = c * u * p + d * f * h, this._w = c * u * h - d * f * p;
        break;
      case "ZYX":
        this._x = d * u * h - c * f * p, this._y = c * f * h + d * u * p, this._z = c * u * p - d * f * h, this._w = c * u * h + d * f * p;
        break;
      case "YZX":
        this._x = d * u * h + c * f * p, this._y = c * f * h + d * u * p, this._z = c * u * p - d * f * h, this._w = c * u * h - d * f * p;
        break;
      case "XZY":
        this._x = d * u * h - c * f * p, this._y = c * f * h - d * u * p, this._z = c * u * p + d * f * h, this._w = c * u * h + d * f * p;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return t === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(e, t) {
    let n = t / 2, s = Math.sin(n);
    return this._x = e.x * s, this._y = e.y * s, this._z = e.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e) {
    let t = e.elements, n = t[0], s = t[4], r = t[8], a = t[1], o = t[5], l = t[9], c = t[2], u = t[6], h = t[10], d = n + o + h;
    if (d > 0) {
      let f = 0.5 / Math.sqrt(d + 1);
      this._w = 0.25 / f, this._x = (u - l) * f, this._y = (r - c) * f, this._z = (a - s) * f;
    } else if (n > o && n > h) {
      let f = 2 * Math.sqrt(1 + n - o - h);
      this._w = (u - l) / f, this._x = 0.25 * f, this._y = (s + a) / f, this._z = (r + c) / f;
    } else if (o > h) {
      let f = 2 * Math.sqrt(1 + o - n - h);
      this._w = (r - c) / f, this._x = (s + a) / f, this._y = 0.25 * f, this._z = (l + u) / f;
    } else {
      let f = 2 * Math.sqrt(1 + h - n - o);
      this._w = (a - s) / f, this._x = (r + c) / f, this._y = (l + u) / f, this._z = 0.25 * f;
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
    return 2 * Math.acos(Math.abs(et(this.dot(e), -1, 1)));
  }
  rotateTowards(e, t) {
    let n = this.angleTo(e);
    if (n === 0) return this;
    let s = Math.min(1, t / n);
    return this.slerp(e, s), this;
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
    let n = e._x, s = e._y, r = e._z, a = e._w, o = t._x, l = t._y, c = t._z, u = t._w;
    return this._x = n * u + a * o + s * c - r * l, this._y = s * u + a * l + r * o - n * c, this._z = r * u + a * c + n * l - s * o, this._w = a * u - n * o - s * l - r * c,
 this._onChangeCallback(), this;
  }
  slerp(e, t) {
    if (t === 0) return this;
    if (t === 1) return this.copy(e);
    let n = this._x, s = this._y, r = this._z, a = this._w, o = a * e._w + n * e._x + s * e._y + r * e._z;
    if (o < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, o = -o) : this.copy(e), o >= 1) return this._w = a, this._x = n,
 this._y = s, this._z = r, this;
    let l = 1 - o * o;
    if (l <= Number.EPSILON) {
      let f = 1 - t;
      return this._w = f * a + t * this._w, this._x = f * n + t * this._x, this._y = f * s + t * this._y, this._z = f * r + t * this._z, this.normalize(),
 this;
    }
    let c = Math.sqrt(l), u = Math.atan2(c, o), h = Math.sin((1 - t) * u) / c, d = Math.sin(t * u) / c;
    return this._w = a * h + this._w * d, this._x = n * h + this._x * d, this._y = s * h + this._y * d, this._z = r * h + this._z * d, this._onChangeCallback(),
 this;
  }
  slerpQuaternions(e, t, n) {
    return this.copy(e).slerp(t, n);
  }
  random() {
    let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(s * Math.sin(e), s * Math.cos(e), r * Math.sin(t), r * Math.cos(t));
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
}, F = class i2 {
  constructor(e = 0, t = 0, n = 0) {
    i2.prototype.isVector3 = true, this.x = e, this.y = t, this.z = n;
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
    return this.applyQuaternion(lh.setFromEuler(e));
  }
  applyAxisAngle(e, t) {
    return this.applyQuaternion(lh.setFromAxisAngle(e, t));
  }
  applyMatrix3(e) {
    let t = this.x, n = this.y, s = this.z, r = e.elements;
    return this.x = r[0] * t + r[3] * n + r[6] * s, this.y = r[1] * t + r[4] * n + r[7] * s, this.z = r[2] * t + r[5] * n + r[8] * s, this;
  }
  applyNormalMatrix(e) {
    return this.applyMatrix3(e).normalize();
  }
  applyMatrix4(e) {
    let t = this.x, n = this.y, s = this.z, r = e.elements, a = 1 / (r[3] * t + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * t + r[4] * n + r[8] * s + r[12]) * a, this.y = (r[1] * t + r[5] * n + r[9] * s + r[13]) * a, this.z = (r[2] * t + r[6] * n + r[10] * s + r[14]) * a,
 this;
  }
  applyQuaternion(e) {
    let t = this.x, n = this.y, s = this.z, r = e.x, a = e.y, o = e.z, l = e.w, c = 2 * (a * s - o * n), u = 2 * (o * t - r * s), h = 2 * (r * n - a * t);
    return this.x = t + l * c + a * h - o * u, this.y = n + l * u + o * c - r * h, this.z = s + l * h + r * u - a * c, this;
  }
  project(e) {
    return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
  }
  unproject(e) {
    return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
  }
  transformDirection(e) {
    let t = this.x, n = this.y, s = this.z, r = e.elements;
    return this.x = r[0] * t + r[4] * n + r[8] * s, this.y = r[1] * t + r[5] * n + r[9] * s, this.z = r[2] * t + r[6] * n + r[10] * s, this.normalize();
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
    return this.x = et(this.x, e.x, t.x), this.y = et(this.y, e.y, t.y), this.z = et(this.z, e.z, t.z), this;
  }
  clampScalar(e, t) {
    return this.x = et(this.x, e, t), this.y = et(this.y, e, t), this.z = et(this.z, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(et(n, e, t));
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
    let n = e.x, s = e.y, r = e.z, a = t.x, o = t.y, l = t.z;
    return this.x = s * l - r * o, this.y = r * a - n * l, this.z = n * o - s * a, this;
  }
  projectOnVector(e) {
    let t = e.lengthSq();
    if (t === 0) return this.set(0, 0, 0);
    let n = e.dot(this) / t;
    return this.copy(e).multiplyScalar(n);
  }
  projectOnPlane(e) {
    return Tl.copy(this).projectOnVector(e), this.sub(Tl);
  }
  reflect(e) {
    return this.sub(Tl.copy(e).multiplyScalar(2 * this.dot(e)));
  }
  angleTo(e) {
    let t = Math.sqrt(this.lengthSq() * e.lengthSq());
    if (t === 0) return Math.PI / 2;
    let n = this.dot(e) / t;
    return Math.acos(et(n, -1, 1));
  }
  distanceTo(e) {
    return Math.sqrt(this.distanceToSquared(e));
  }
  distanceToSquared(e) {
    let t = this.x - e.x, n = this.y - e.y, s = this.z - e.z;
    return t * t + n * n + s * s;
  }
  manhattanDistanceTo(e) {
    return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
  }
  setFromSpherical(e) {
    return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
  }
  setFromSphericalCoords(e, t, n) {
    let s = Math.sin(t) * e;
    return this.x = s * Math.sin(n), this.y = Math.cos(t) * e, this.z = s * Math.cos(n), this;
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
    let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), s = this.setFromMatrixColumn(e, 2).length();
    return this.x = t, this.y = n, this.z = s, this;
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
}, Tl = new F(), lh = new _n(), Je = class i3 {
  constructor(e, t, n, s, r, a, o, l, c) {
    i3.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, s, r, a, o, l, c);
  }
  set(e, t, n, s, r, a, o, l, c) {
    let u = this.elements;
    return u[0] = e, u[1] = s, u[2] = o, u[3] = t, u[4] = r, u[5] = l, u[6] = n, u[7] = a, u[8] = c, this;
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
    let n = e.elements, s = t.elements, r = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], u = n[4], h = n[7], d = n[2], f = n[5], p = n[8],
 x = s[0], g = s[3], m = s[6], S = s[1], b = s[4], v = s[7], P = s[2], A = s[5], R = s[8];
    return r[0] = a * x + o * S + l * P, r[3] = a * g + o * b + l * A, r[6] = a * m + o * v + l * R, r[1] = c * x + u * S + h * P, r[4] = c * g + u * b + h * A,
 r[7] = c * m + u * v + h * R, r[2] = d * x + f * S + p * P, r[5] = d * g + f * b + p * A, r[8] = d * m + f * v + p * R, this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
  }
  determinant() {
    let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], u = e[8];
    return t * a * u - t * o * c - n * r * u + n * o * l + s * r * c - s * a * l;
  }
  invert() {
    let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], u = e[8], h = u * a - o * c, d = o * l - u * r,
 f = c * r - a * l, p = t * h + n * d + s * f;
    if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let x = 1 / p;
    return e[0] = h * x, e[1] = (s * c - u * n) * x, e[2] = (o * n - s * a) * x, e[3] = d * x, e[4] = (u * t - s * l) * x, e[5] = (s * r - o * t) * x,
 e[6] = f * x, e[7] = (n * l - c * t) * x, e[8] = (a * t - n * r) * x, this;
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
  setUvTransform(e, t, n, s, r, a, o) {
    let l = Math.cos(r), c = Math.sin(r);
    return this.set(n * l, n * c, -n * (l * a + c * o) + a + e, -s * c, s * l, -s * (-c * a + l * o) + o + t, 0, 0, 1), this;
  }
  scale(e, t) {
    return this.premultiply(El.makeScale(e, t)), this;
  }
  rotate(e) {
    return this.premultiply(El.makeRotation(-e)), this;
  }
  translate(e, t) {
    return this.premultiply(El.makeTranslation(e, t)), this;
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
    for (let s = 0; s < 9; s++) if (t[s] !== n[s]) return false;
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
}, El = new Je();
function Ec(i28) {
  for (let e = i28.length - 1; e >= 0; --e) if (i28[e] >= 65535) return true;
  return false;
}
function hr(i28) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i28);
}
function yu() {
  let i28 = hr("canvas");
  return i28.style.display = "block", i28;
}
var ch = {};
function cs(i28) {
  i28 in ch || (ch[i28] = true, console.warn(i28));
}
function vu(i28, e, t) {
  return new Promise(function(n, s) {
    function r() {
      switch (i28.clientWaitSync(e, i28.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i28.WAIT_FAILED:
          s();
          break;
        case i28.TIMEOUT_EXPIRED:
          setTimeout(r, t);
          break;
        default:
          n();
      }
    }
    setTimeout(r, t);
  });
}
var hh = new Je().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), uh = new Je().set(3.2409699,
 -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function kd() {
  let i28 = { enabled: true, workingColorSpace: Si, spaces: {}, convert: function(s, r, a) {
    return this.enabled === false || r === a || !r || !a || (this.spaces[r].transfer === rt && (s.r = zn(s.r), s.g = zn(s.g), s.b = zn(s.b)),
 this.spaces[r].primaries !== this.spaces[a].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === rt && (s.r = as(s.r),
 s.g = as(s.g), s.b = as(s.b))), s;
  }, workingToColorSpace: function(s, r) {
    return this.convert(s, this.workingColorSpace, r);
  }, colorSpaceToWorking: function(s, r) {
    return this.convert(s, r, this.workingColorSpace);
  }, getPrimaries: function(s) {
    return this.spaces[s].primaries;
  }, getTransfer: function(s) {
    return s === qn ? ar : this.spaces[s].transfer;
  }, getToneMappingMode: function(s) {
    return this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard";
  }, getLuminanceCoefficients: function(s, r = this.workingColorSpace) {
    return s.fromArray(this.spaces[r].luminanceCoefficients);
  }, define: function(s) {
    Object.assign(this.spaces, s);
  }, _getMatrix: function(s, r, a) {
    return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ);
  }, _getDrawingBufferColorSpace: function(s) {
    return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
  }, _getUnpackColorSpace: function(s = this.workingColorSpace) {
    return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
  }, fromWorkingColorSpace: function(s, r) {
    return cs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), i28.workingToColorSpace(s, r);
  }, toWorkingColorSpace: function(s, r) {
    return cs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), i28.colorSpaceToWorking(s, r);
  } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i28.define({ [Si]: { primaries: e, whitePoint: n, transfer: ar, toXYZ: hh, fromXYZ: uh, luminanceCoefficients: t, workingColorSpaceConfig: {
 unpackColorSpace: Dt }, outputColorSpaceConfig: { drawingBufferColorSpace: Dt } }, [Dt]: { primaries: e, whitePoint: n, transfer: rt, toXYZ: hh,
 fromXYZ: uh, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: Dt } } }), i28;
}
var nt = kd();
function zn(i28) {
  return i28 < 0.04045 ? i28 * 0.0773993808 : Math.pow(i28 * 0.9478672986 + 0.0521327014, 2.4);
}
function as(i28) {
  return i28 < 31308e-7 ? i28 * 12.92 : 1.055 * Math.pow(i28, 0.41666) - 0.055;
}
var Wi, Uo = class {
  static getDataURL(e, t = "image/png") {
    if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
    let n;
    if (e instanceof HTMLCanvasElement) n = e;
    else {
      Wi === void 0 && (Wi = hr("canvas")), Wi.width = e.width, Wi.height = e.height;
      let s = Wi.getContext("2d");
      e instanceof ImageData ? s.putImageData(e, 0, 0) : s.drawImage(e, 0, 0, e.width, e.height), n = Wi;
    }
    return n.toDataURL(t);
  }
  static sRGBToLinear(e) {
    if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {

      let t = hr("canvas");
      t.width = e.width, t.height = e.height;
      let n = t.getContext("2d");
      n.drawImage(e, 0, 0, e.width, e.height);
      let s = n.getImageData(0, 0, e.width, e.height), r = s.data;
      for (let a = 0; a < r.length; a++) r[a] = zn(r[a] / 255) * 255;
      return n.putImageData(s, 0, 0), t;
    } else if (e.data) {
      let t = e.data.slice(0);
      for (let n = 0; n < t.length; n++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(zn(t[n] / 255) * 255) : t[n] = zn(t[n]);
      return { data: t, width: e.width, height: e.height };
    } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
  }
}, Gd = 0, hs = class {
  constructor(e = null) {
    this.isSource = true, Object.defineProperty(this, "id", { value: Gd++ }), this.uuid = Bn(), this.data = e, this.dataReady = true, this.version = 0;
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
    let n = { uuid: this.uuid, url: "" }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let a = 0, o = s.length; a < o; a++) s[a].isDataTexture ? r.push(Al(s[a].image)) : r.push(Al(s[a]));
      } else r = Al(s);
      n.url = r;
    }
    return t || (e.images[this.uuid] = n), n;
  }
};
function Al(i28) {
  return typeof HTMLImageElement < "u" && i28 instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i28 instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i28 instanceof ImageBitmap ? Uo.getDataURL(i28) : i28.data ? {
 data: Array.from(i28.data), width: i28.width, height: i28.height, type: i28.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."),
 {});
}
var Vd = 0, Cl = new F(), Vt = class i4 extends Gn {
  constructor(e = i4.DEFAULT_IMAGE, t = i4.DEFAULT_MAPPING, n = mn, s = mn, r = xn, a = ai, o = qt, l = en, c = i4.DEFAULT_ANISOTROPY, u = qn) {

    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: Vd++ }), this.uuid = Bn(), this.name = "", this.source = new hs(e),
 this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = a, this.anisotropy = c,
 this.format = o, this.internalFormat = null, this.type = l, this.offset = new oe(0, 0), this.repeat = new oe(1, 1), this.center = new oe(0,
 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new Je(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true,
 this.unpackAlignment = 4, this.colorSpace = u, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null,
 this.isRenderTargetTexture = false, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0;
  }
  get width() {
    return this.source.getSize(Cl).x;
  }
  get height() {
    return this.source.getSize(Cl).y;
  }
  get depth() {
    return this.source.getSize(Cl).z;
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
      let s = this[t];
      if (s === void 0) {
        console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);
        continue;
      }
      s && n && s.isVector2 && n.isVector2 || s && n && s.isVector3 && n.isVector3 || s && n && s.isMatrix3 && n.isMatrix3 ? s.copy(n) : this[t] = n;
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
    if (this.mapping !== mc) return e;
    if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
      case Mi:
        e.x = e.x - Math.floor(e.x);
        break;
      case mn:
        e.x = e.x < 0 ? 0 : 1;
        break;
      case Io:
        Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
        break;
    }
    if (e.y < 0 || e.y > 1) switch (this.wrapT) {
      case Mi:
        e.y = e.y - Math.floor(e.y);
        break;
      case mn:
        e.y = e.y < 0 ? 0 : 1;
        break;
      case Io:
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
Vt.DEFAULT_IMAGE = null;
Vt.DEFAULT_MAPPING = mc;
Vt.DEFAULT_ANISOTROPY = 1;
var at = class i5 {
  constructor(e = 0, t = 0, n = 0, s = 1) {
    i5.prototype.isVector4 = true, this.x = e, this.y = t, this.z = n, this.w = s;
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
  set(e, t, n, s) {
    return this.x = e, this.y = t, this.z = n, this.w = s, this;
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
    let t = this.x, n = this.y, s = this.z, r = this.w, a = e.elements;
    return this.x = a[0] * t + a[4] * n + a[8] * s + a[12] * r, this.y = a[1] * t + a[5] * n + a[9] * s + a[13] * r, this.z = a[2] * t + a[6] * n + a[10] * s + a[14] * r,
 this.w = a[3] * t + a[7] * n + a[11] * s + a[15] * r, this;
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
    let t, n, s, r, l = e.elements, c = l[0], u = l[4], h = l[8], d = l[1], f = l[5], p = l[9], x = l[2], g = l[6], m = l[10];
    if (Math.abs(u - d) < 0.01 && Math.abs(h - x) < 0.01 && Math.abs(p - g) < 0.01) {
      if (Math.abs(u + d) < 0.1 && Math.abs(h + x) < 0.1 && Math.abs(p + g) < 0.1 && Math.abs(c + f + m - 3) < 0.1) return this.set(1, 0, 0,
 0), this;
      t = Math.PI;
      let b = (c + 1) / 2, v = (f + 1) / 2, P = (m + 1) / 2, A = (u + d) / 4, R = (h + x) / 4, L = (p + g) / 4;
      return b > v && b > P ? b < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(b), s = A / n, r = R / n) : v > P ? v < 0.01 ? (n = 0.707106781,
 s = 0, r = 0.707106781) : (s = Math.sqrt(v), n = A / s, r = L / s) : P < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(P),
 n = R / r, s = L / r), this.set(n, s, r, t), this;
    }
    let S = Math.sqrt((g - p) * (g - p) + (h - x) * (h - x) + (d - u) * (d - u));
    return Math.abs(S) < 1e-3 && (S = 1), this.x = (g - p) / S, this.y = (h - x) / S, this.z = (d - u) / S, this.w = Math.acos((c + f + m - 1) / 2),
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
    return this.x = et(this.x, e.x, t.x), this.y = et(this.y, e.y, t.y), this.z = et(this.z, e.z, t.z), this.w = et(this.w, e.w, t.w), this;
  }
  clampScalar(e, t) {
    return this.x = et(this.x, e, t), this.y = et(this.y, e, t), this.z = et(this.z, e, t), this.w = et(this.w, e, t), this;
  }
  clampLength(e, t) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(et(n, e, t));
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
}, No = class extends Gn {
  constructor(e = 1, t = 1, n = {}) {
    super(), n = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: xn, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true,
 resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false }, n), this.isRenderTarget = true, this.width = e,
 this.height = t, this.depth = n.depth, this.scissor = new at(0, 0, e, t), this.scissorTest = false, this.viewport = new at(0, 0, e, t);
    let s = { width: e, height: t, depth: n.depth }, r = new Vt(s);
    this.textures = [];
    let a = n.count;
    for (let o = 0; o < a; o++) this.textures[o] = r.clone(), this.textures[o].isRenderTargetTexture = true, this.textures[o].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer,
 this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples,
 this.multiview = n.multiview;
  }
  _setTextureOptions(e = {}) {
    let t = { minFilter: xn, generateMipmaps: false, flipY: false, internalFormat: null };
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
      for (let s = 0, r = this.textures.length; s < r; s++) this.textures[s].image.width = e, this.textures[s].image.height = t, this.textures[s].image.depth = n,
 this.textures[s].isArrayTexture = this.textures[s].image.depth > 1;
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
      let s = Object.assign({}, e.textures[t].image);
      this.textures[t].source = new hs(s);
    }
    return this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer,
 e.depthTexture !== null && (this.depthTexture = e.depthTexture.clone()), this.samples = e.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, It = class extends No {
  constructor(e = 1, t = 1, n = {}) {
    super(e, t, n), this.isWebGLRenderTarget = true;
  }
}, ur = class extends Vt {
  constructor(e = null, t = 1, n = 1, s = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: e, width: t, height: n, depth: s }, this.magFilter = Xt, this.minFilter = Xt,
 this.wrapR = mn, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(e) {
    this.layerUpdates.add(e);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
};
var Fo = class extends Vt {
  constructor(e = null, t = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: e, width: t, height: n, depth: s }, this.magFilter = Xt, this.minFilter = Xt,
 this.wrapR = mn, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
};
var En = class {
  constructor(e = new F(1 / 0, 1 / 0, 1 / 0), t = new F(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = e, this.max = t;
  }
  set(e, t) {
    return this.min.copy(e), this.max.copy(t), this;
  }
  setFromArray(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(dn.fromArray(e, t));
    return this;
  }
  setFromBufferAttribute(e) {
    this.makeEmpty();
    for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(dn.fromBufferAttribute(e, t));
    return this;
  }
  setFromPoints(e) {
    this.makeEmpty();
    for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
    return this;
  }
  setFromCenterAndSize(e, t) {
    let n = dn.copy(t).multiplyScalar(0.5);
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
      if (t === true && r !== void 0 && e.isInstancedMesh !== true) for (let a = 0, o = r.count; a < o; a++) e.isMesh === true ? e.getVertexPosition(a,
 dn) : dn.fromBufferAttribute(r, a), dn.applyMatrix4(e.matrixWorld), this.expandByPoint(dn);
      else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), eo.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(),
 eo.copy(n.boundingBox)), eo.applyMatrix4(e.matrixWorld), this.union(eo);
    }
    let s = e.children;
    for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], t);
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
    return this.clampPoint(e.center, dn), dn.distanceToSquared(e.center) <= e.radius * e.radius;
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
    this.getCenter(Ys), to.subVectors(this.max, Ys), Xi.subVectors(e.a, Ys), Yi.subVectors(e.b, Ys), qi.subVectors(e.c, Ys), Jn.subVectors(Yi,
 Xi), $n.subVectors(qi, Yi), fi.subVectors(Xi, qi);
    let t = [0, -Jn.z, Jn.y, 0, -$n.z, $n.y, 0, -fi.z, fi.y, Jn.z, 0, -Jn.x, $n.z, 0, -$n.x, fi.z, 0, -fi.x, -Jn.y, Jn.x, 0, -$n.y, $n.x, 0,
 -fi.y, fi.x, 0];
    return !Rl(t, Xi, Yi, qi, to) || (t = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Rl(t, Xi, Yi, qi, to)) ? false : (no.crossVectors(Jn, $n), t = [no.x,
 no.y, no.z], Rl(t, Xi, Yi, qi, to));
  }
  clampPoint(e, t) {
    return t.copy(e).clamp(this.min, this.max);
  }
  distanceToPoint(e) {
    return this.clampPoint(e, dn).distanceTo(e);
  }
  getBoundingSphere(e) {
    return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(dn).length() * 0.5), e;
  }
  intersect(e) {
    return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(e) {
    return this.min.min(e.min), this.max.max(e.max), this;
  }
  applyMatrix4(e) {
    return this.isEmpty() ? this : (Dn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), Dn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e),
 Dn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), Dn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), Dn[4].set(this.max.x,
 this.min.y, this.min.z).applyMatrix4(e), Dn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), Dn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e),
 Dn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(Dn), this);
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
}, Dn = [new F(), new F(), new F(), new F(), new F(), new F(), new F(), new F()], dn = new F(), eo = new En(), Xi = new F(), Yi = new F(), qi = new F(),
 Jn = new F(), $n = new F(), fi = new F(), Ys = new F(), to = new F(), no = new F(), pi = new F();
function Rl(i28, e, t, n, s) {
  for (let r = 0, a = i28.length - 3; r <= a; r += 3) {
    pi.fromArray(i28, r);
    let o = s.x * Math.abs(pi.x) + s.y * Math.abs(pi.y) + s.z * Math.abs(pi.z), l = e.dot(pi), c = t.dot(pi), u = n.dot(pi);
    if (Math.max(-Math.max(l, c, u), Math.min(l, c, u)) > o) return false;
  }
  return true;
}
var Hd = new En(), qs = new F(), Pl = new F(), Vn = class {
  constructor(e = new F(), t = -1) {
    this.isSphere = true, this.center = e, this.radius = t;
  }
  set(e, t) {
    return this.center.copy(e), this.radius = t, this;
  }
  setFromPoints(e, t) {
    let n = this.center;
    t !== void 0 ? n.copy(t) : Hd.setFromPoints(e).getCenter(n);
    let s = 0;
    for (let r = 0, a = e.length; r < a; r++) s = Math.max(s, n.distanceToSquared(e[r]));
    return this.radius = Math.sqrt(s), this;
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
      let n = Math.sqrt(t), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(qs, s / n), this.radius += s;
    }
    return this;
  }
  union(e) {
    return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === true ? this.radius = Math.max(this.radius,
 e.radius) : (Pl.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(qs.copy(e.center).add(Pl)), this.expandByPoint(qs.copy(e.center).sub(Pl))),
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
}, Ln = new F(), Il = new F(), io = new F(), Kn = new F(), Dl = new F(), so = new F(), Ll = new F(), us = class {
  constructor(e = new F(), t = new F(0, 0, -1)) {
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
    return this.origin.copy(this.at(e, Ln)), this;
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
    let t = Ln.subVectors(e, this.origin).dot(this.direction);
    return t < 0 ? this.origin.distanceToSquared(e) : (Ln.copy(this.origin).addScaledVector(this.direction, t), Ln.distanceToSquared(e));
  }
  distanceSqToSegment(e, t, n, s) {
    Il.copy(e).add(t).multiplyScalar(0.5), io.copy(t).sub(e).normalize(), Kn.copy(this.origin).sub(Il);
    let r = e.distanceTo(t) * 0.5, a = -this.direction.dot(io), o = Kn.dot(this.direction), l = -Kn.dot(io), c = Kn.lengthSq(), u = Math.abs(1 - a * a),
 h, d, f, p;
    if (u > 0) if (h = a * l - o, d = a * o - l, p = r * u, h >= 0) if (d >= -p) if (d <= p) {
      let x = 1 / u;
      h *= x, d *= x, f = h * (h + a * d + 2 * o) + d * (a * h + d + 2 * l) + c;
    } else d = r, h = Math.max(0, -(a * d + o)), f = -h * h + d * (d + 2 * l) + c;
    else d = -r, h = Math.max(0, -(a * d + o)), f = -h * h + d * (d + 2 * l) + c;
    else d <= -p ? (h = Math.max(0, -(-a * r + o)), d = h > 0 ? -r : Math.min(Math.max(-r, -l), r), f = -h * h + d * (d + 2 * l) + c) : d <= p ? (h = 0,
 d = Math.min(Math.max(-r, -l), r), f = d * (d + 2 * l) + c) : (h = Math.max(0, -(a * r + o)), d = h > 0 ? r : Math.min(Math.max(-r, -l), r),
 f = -h * h + d * (d + 2 * l) + c);
    else d = a > 0 ? -r : r, h = Math.max(0, -(a * d + o)), f = -h * h + d * (d + 2 * l) + c;
    return n && n.copy(this.origin).addScaledVector(this.direction, h), s && s.copy(Il).addScaledVector(io, d), f;
  }
  intersectSphere(e, t) {
    Ln.subVectors(e.center, this.origin);
    let n = Ln.dot(this.direction), s = Ln.dot(Ln) - n * n, r = e.radius * e.radius;
    if (s > r) return null;
    let a = Math.sqrt(r - s), o = n - a, l = n + a;
    return l < 0 ? null : o < 0 ? this.at(l, t) : this.at(o, t);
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
    let n, s, r, a, o, l, c = 1 / this.direction.x, u = 1 / this.direction.y, h = 1 / this.direction.z, d = this.origin;
    return c >= 0 ? (n = (e.min.x - d.x) * c, s = (e.max.x - d.x) * c) : (n = (e.max.x - d.x) * c, s = (e.min.x - d.x) * c), u >= 0 ? (r = (e.min.y - d.y) * u,
 a = (e.max.y - d.y) * u) : (r = (e.max.y - d.y) * u, a = (e.min.y - d.y) * u), n > a || r > s || ((r > n || isNaN(n)) && (n = r), (a < s || isNaN(s)) && (s = a),
 h >= 0 ? (o = (e.min.z - d.z) * h, l = (e.max.z - d.z) * h) : (o = (e.max.z - d.z) * h, l = (e.min.z - d.z) * h), n > l || o > s) || ((o > n || n !== n) && (n = o),
 (l < s || s !== s) && (s = l), s < 0) ? null : this.at(n >= 0 ? n : s, t);
  }
  intersectsBox(e) {
    return this.intersectBox(e, Ln) !== null;
  }
  intersectTriangle(e, t, n, s, r) {
    Dl.subVectors(t, e), so.subVectors(n, e), Ll.crossVectors(Dl, so);
    let a = this.direction.dot(Ll), o;
    if (a > 0) {
      if (s) return null;
      o = 1;
    } else if (a < 0) o = -1, a = -a;
    else return null;
    Kn.subVectors(this.origin, e);
    let l = o * this.direction.dot(so.crossVectors(Kn, so));
    if (l < 0) return null;
    let c = o * this.direction.dot(Dl.cross(Kn));
    if (c < 0 || l + c > a) return null;
    let u = -o * Kn.dot(Ll);
    return u < 0 ? null : this.at(u / a, r);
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
}, lt = class i6 {
  constructor(e, t, n, s, r, a, o, l, c, u, h, d, f, p, x, g) {
    i6.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, s, r,
 a, o, l, c, u, h, d, f, p, x, g);
  }
  set(e, t, n, s, r, a, o, l, c, u, h, d, f, p, x, g) {
    let m = this.elements;
    return m[0] = e, m[4] = t, m[8] = n, m[12] = s, m[1] = r, m[5] = a, m[9] = o, m[13] = l, m[2] = c, m[6] = u, m[10] = h, m[14] = d, m[3] = f,
 m[7] = p, m[11] = x, m[15] = g, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new i6().fromArray(this.elements);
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
    let t = this.elements, n = e.elements, s = 1 / Zi.setFromMatrixColumn(e, 0).length(), r = 1 / Zi.setFromMatrixColumn(e, 1).length(), a = 1 / Zi.setFromMatrixColumn(e,
 2).length();
    return t[0] = n[0] * s, t[1] = n[1] * s, t[2] = n[2] * s, t[3] = 0, t[4] = n[4] * r, t[5] = n[5] * r, t[6] = n[6] * r, t[7] = 0, t[8] = n[8] * a,
 t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromEuler(e) {
    let t = this.elements, n = e.x, s = e.y, r = e.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(s), c = Math.sin(s), u = Math.cos(r), h = Math.sin(r);
    if (e.order === "XYZ") {
      let d = a * u, f = a * h, p = o * u, x = o * h;
      t[0] = l * u, t[4] = -l * h, t[8] = c, t[1] = f + p * c, t[5] = d - x * c, t[9] = -o * l, t[2] = x - d * c, t[6] = p + f * c, t[10] = a * l;
    } else if (e.order === "YXZ") {
      let d = l * u, f = l * h, p = c * u, x = c * h;
      t[0] = d + x * o, t[4] = p * o - f, t[8] = a * c, t[1] = a * h, t[5] = a * u, t[9] = -o, t[2] = f * o - p, t[6] = x + d * o, t[10] = a * l;
    } else if (e.order === "ZXY") {
      let d = l * u, f = l * h, p = c * u, x = c * h;
      t[0] = d - x * o, t[4] = -a * h, t[8] = p + f * o, t[1] = f + p * o, t[5] = a * u, t[9] = x - d * o, t[2] = -a * c, t[6] = o, t[10] = a * l;
    } else if (e.order === "ZYX") {
      let d = a * u, f = a * h, p = o * u, x = o * h;
      t[0] = l * u, t[4] = p * c - f, t[8] = d * c + x, t[1] = l * h, t[5] = x * c + d, t[9] = f * c - p, t[2] = -c, t[6] = o * l, t[10] = a * l;
    } else if (e.order === "YZX") {
      let d = a * l, f = a * c, p = o * l, x = o * c;
      t[0] = l * u, t[4] = x - d * h, t[8] = p * h + f, t[1] = h, t[5] = a * u, t[9] = -o * u, t[2] = -c * u, t[6] = f * h + p, t[10] = d - x * h;
    } else if (e.order === "XZY") {
      let d = a * l, f = a * c, p = o * l, x = o * c;
      t[0] = l * u, t[4] = -h, t[8] = c * u, t[1] = d * h + x, t[5] = a * u, t[9] = f * h - p, t[2] = p * h - f, t[6] = o * u, t[10] = x * h + d;
    }
    return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
  }
  makeRotationFromQuaternion(e) {
    return this.compose(Wd, e, Xd);
  }
  lookAt(e, t, n) {
    let s = this.elements;
    return $t.subVectors(e, t), $t.lengthSq() === 0 && ($t.z = 1), $t.normalize(), Qn.crossVectors(n, $t), Qn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? $t.x += 1e-4 : $t.z += 1e-4,
 $t.normalize(), Qn.crossVectors(n, $t)), Qn.normalize(), ro.crossVectors($t, Qn), s[0] = Qn.x, s[4] = ro.x, s[8] = $t.x, s[1] = Qn.y, s[5] = ro.y,
 s[9] = $t.y, s[2] = Qn.z, s[6] = ro.z, s[10] = $t.z, this;
  }
  multiply(e) {
    return this.multiplyMatrices(this, e);
  }
  premultiply(e) {
    return this.multiplyMatrices(e, this);
  }
  multiplyMatrices(e, t) {
    let n = e.elements, s = t.elements, r = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], u = n[1], h = n[5], d = n[9], f = n[13],
 p = n[2], x = n[6], g = n[10], m = n[14], S = n[3], b = n[7], v = n[11], P = n[15], A = s[0], R = s[4], L = s[8], T = s[12], w = s[1], U = s[5],
 B = s[9], V = s[13], H = s[2], Z = s[6], Y = s[10], D = s[14], I = s[3], W = s[7], ee = s[11], Q = s[15];
    return r[0] = a * A + o * w + l * H + c * I, r[4] = a * R + o * U + l * Z + c * W, r[8] = a * L + o * B + l * Y + c * ee, r[12] = a * T + o * V + l * D + c * Q,
 r[1] = u * A + h * w + d * H + f * I, r[5] = u * R + h * U + d * Z + f * W, r[9] = u * L + h * B + d * Y + f * ee, r[13] = u * T + h * V + d * D + f * Q,
 r[2] = p * A + x * w + g * H + m * I, r[6] = p * R + x * U + g * Z + m * W, r[10] = p * L + x * B + g * Y + m * ee, r[14] = p * T + x * V + g * D + m * Q,
 r[3] = S * A + b * w + v * H + P * I, r[7] = S * R + b * U + v * Z + P * W, r[11] = S * L + b * B + v * Y + P * ee, r[15] = S * T + b * V + v * D + P * Q,
 this;
  }
  multiplyScalar(e) {
    let t = this.elements;
    return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e,
 t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
  }
  determinant() {
    let e = this.elements, t = e[0], n = e[4], s = e[8], r = e[12], a = e[1], o = e[5], l = e[9], c = e[13], u = e[2], h = e[6], d = e[10], f = e[14],
 p = e[3], x = e[7], g = e[11], m = e[15];
    return p * (+r * l * h - s * c * h - r * o * d + n * c * d + s * o * f - n * l * f) + x * (+t * l * f - t * c * d + r * a * d - s * a * f + s * c * u - r * l * u) + g * (+t * c * h - t * o * f - r * a * h + n * a * f + r * o * u - n * c * u) + m * (-s * o * u - t * l * h + t * o * d + s * a * h - n * a * d + n * l * u);
  }
  transpose() {
    let e = this.elements, t;
    return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t,
 t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
  }
  setPosition(e, t, n) {
    let s = this.elements;
    return e.isVector3 ? (s[12] = e.x, s[13] = e.y, s[14] = e.z) : (s[12] = e, s[13] = t, s[14] = n), this;
  }
  invert() {
    let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], u = e[8], h = e[9], d = e[10], f = e[11],
 p = e[12], x = e[13], g = e[14], m = e[15], S = h * g * c - x * d * c + x * l * f - o * g * f - h * l * m + o * d * m, b = p * d * c - u * g * c - p * l * f + a * g * f + u * l * m - a * d * m,
 v = u * x * c - p * h * c + p * o * f - a * x * f - u * o * m + a * h * m, P = p * h * l - u * x * l - p * o * d + a * x * d + u * o * g - a * h * g,
 A = t * S + n * b + s * v + r * P;
    if (A === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let R = 1 / A;
    return e[0] = S * R, e[1] = (x * d * r - h * g * r - x * s * f + n * g * f + h * s * m - n * d * m) * R, e[2] = (o * g * r - x * l * r + x * s * c - n * g * c - o * s * m + n * l * m) * R,
 e[3] = (h * l * r - o * d * r - h * s * c + n * d * c + o * s * f - n * l * f) * R, e[4] = b * R, e[5] = (u * g * r - p * d * r + p * s * f - t * g * f - u * s * m + t * d * m) * R,
 e[6] = (p * l * r - a * g * r - p * s * c + t * g * c + a * s * m - t * l * m) * R, e[7] = (a * d * r - u * l * r + u * s * c - t * d * c - a * s * f + t * l * f) * R,
 e[8] = v * R, e[9] = (p * h * r - u * x * r - p * n * f + t * x * f + u * n * m - t * h * m) * R, e[10] = (a * x * r - p * o * r + p * n * c - t * x * c - a * n * m + t * o * m) * R,
 e[11] = (u * o * r - a * h * r - u * n * c + t * h * c + a * n * f - t * o * f) * R, e[12] = P * R, e[13] = (u * x * s - p * h * s + p * n * d - t * x * d - u * n * g + t * h * g) * R,
 e[14] = (p * o * s - a * x * s - p * n * l + t * x * l + a * n * g - t * o * g) * R, e[15] = (a * h * s - u * o * s + u * n * l - t * h * l - a * n * d + t * o * d) * R,
 this;
  }
  scale(e) {
    let t = this.elements, n = e.x, s = e.y, r = e.z;
    return t[0] *= n, t[4] *= s, t[8] *= r, t[1] *= n, t[5] *= s, t[9] *= r, t[2] *= n, t[6] *= s, t[10] *= r, t[3] *= n, t[7] *= s, t[11] *= r,
 this;
  }
  getMaxScaleOnAxis() {
    let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], s = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
    return Math.sqrt(Math.max(t, n, s));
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
    let n = Math.cos(t), s = Math.sin(t), r = 1 - n, a = e.x, o = e.y, l = e.z, c = r * a, u = r * o;
    return this.set(c * a + n, c * o - s * l, c * l + s * o, 0, c * o + s * l, u * o + n, u * l - s * a, 0, c * l - s * o, u * l + s * a, r * l * l + n,
 0, 0, 0, 0, 1), this;
  }
  makeScale(e, t, n) {
    return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
  }
  makeShear(e, t, n, s, r, a) {
    return this.set(1, n, r, 0, e, 1, a, 0, t, s, 1, 0, 0, 0, 0, 1), this;
  }
  compose(e, t, n) {
    let s = this.elements, r = t._x, a = t._y, o = t._z, l = t._w, c = r + r, u = a + a, h = o + o, d = r * c, f = r * u, p = r * h, x = a * u,
 g = a * h, m = o * h, S = l * c, b = l * u, v = l * h, P = n.x, A = n.y, R = n.z;
    return s[0] = (1 - (x + m)) * P, s[1] = (f + v) * P, s[2] = (p - b) * P, s[3] = 0, s[4] = (f - v) * A, s[5] = (1 - (d + m)) * A, s[6] = (g + S) * A,
 s[7] = 0, s[8] = (p + b) * R, s[9] = (g - S) * R, s[10] = (1 - (d + x)) * R, s[11] = 0, s[12] = e.x, s[13] = e.y, s[14] = e.z, s[15] = 1, this;
  }
  decompose(e, t, n) {
    let s = this.elements, r = Zi.set(s[0], s[1], s[2]).length(), a = Zi.set(s[4], s[5], s[6]).length(), o = Zi.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), e.x = s[12], e.y = s[13], e.z = s[14], fn.copy(this);
    let c = 1 / r, u = 1 / a, h = 1 / o;
    return fn.elements[0] *= c, fn.elements[1] *= c, fn.elements[2] *= c, fn.elements[4] *= u, fn.elements[5] *= u, fn.elements[6] *= u, fn.elements[8] *= h,
 fn.elements[9] *= h, fn.elements[10] *= h, t.setFromRotationMatrix(fn), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(e, t, n, s, r, a, o = gn, l = false) {
    let c = this.elements, u = 2 * r / (t - e), h = 2 * r / (n - s), d = (t + e) / (t - e), f = (n + s) / (n - s), p, x;
    if (l) p = r / (a - r), x = a * r / (a - r);
    else if (o === gn) p = -(a + r) / (a - r), x = -2 * a * r / (a - r);
    else if (o === lr) p = -a / (a - r), x = -a * r / (a - r);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return c[0] = u, c[4] = 0, c[8] = d, c[12] = 0, c[1] = 0, c[5] = h, c[9] = f, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = p, c[14] = x, c[3] = 0,
 c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  makeOrthographic(e, t, n, s, r, a, o = gn, l = false) {
    let c = this.elements, u = 2 / (t - e), h = 2 / (n - s), d = -(t + e) / (t - e), f = -(n + s) / (n - s), p, x;
    if (l) p = 1 / (a - r), x = a / (a - r);
    else if (o === gn) p = -2 / (a - r), x = -(a + r) / (a - r);
    else if (o === lr) p = -1 / (a - r), x = -r / (a - r);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return c[0] = u, c[4] = 0, c[8] = 0, c[12] = d, c[1] = 0, c[5] = h, c[9] = 0, c[13] = f, c[2] = 0, c[6] = 0, c[10] = p, c[14] = x, c[3] = 0,
 c[7] = 0, c[11] = 0, c[15] = 1, this;
  }
  equals(e) {
    let t = this.elements, n = e.elements;
    for (let s = 0; s < 16; s++) if (t[s] !== n[s]) return false;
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
}, Zi = new F(), fn = new lt(), Wd = new F(0, 0, 0), Xd = new F(1, 1, 1), Qn = new F(), ro = new F(), $t = new F(), dh = new lt(), fh = new _n(),
 an = class i7 {
  constructor(e = 0, t = 0, n = 0, s = i7.DEFAULT_ORDER) {
    this.isEuler = true, this._x = e, this._y = t, this._z = n, this._order = s;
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
  set(e, t, n, s = this._order) {
    return this._x = e, this._y = t, this._z = n, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(e) {
    return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(e, t = this._order, n = true) {
    let s = e.elements, r = s[0], a = s[4], o = s[8], l = s[1], c = s[5], u = s[9], h = s[2], d = s[6], f = s[10];
    switch (t) {
      case "XYZ":
        this._y = Math.asin(et(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-u, f), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(d,
 c), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-et(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-h,
 r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(et(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._y = Math.atan2(-h, f), this._z = Math.atan2(-a, c)) : (this._y = 0,
 this._z = Math.atan2(l, r));
        break;
      case "ZYX":
        this._y = Math.asin(-et(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(l, r)) : (this._x = 0,
 this._z = Math.atan2(-a, c));
        break;
      case "YZX":
        this._z = Math.asin(et(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-u, c), this._y = Math.atan2(-h, r)) : (this._x = 0,
 this._y = Math.atan2(o, f));
        break;
      case "XZY":
        this._z = Math.asin(-et(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-u,
 f), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
    }
    return this._order = t, n === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(e, t, n) {
    return dh.makeRotationFromQuaternion(e), this.setFromRotationMatrix(dh, t, n);
  }
  setFromVector3(e, t = this._order) {
    return this.set(e.x, e.y, e.z, t);
  }
  reorder(e) {
    return fh.setFromEuler(this), this.setFromQuaternion(fh, e);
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
an.DEFAULT_ORDER = "XYZ";
var ds = class {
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
}, Yd = 0, ph = new F(), Ji = new _n(), Un = new lt(), oo = new F(), Zs = new F(), qd = new F(), Zd = new _n(), mh = new F(1, 0, 0), gh = new F(0,
 1, 0), xh = new F(0, 0, 1), _h = { type: "added" }, Jd = { type: "removed" }, $i = { type: "childadded", child: null }, Ul = { type: "childremoved",
 child: null }, gt = class i8 extends Gn {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: Yd++ }), this.uuid = Bn(), this.name = "", this.type = "Object3D",
 this.parent = null, this.children = [], this.up = i8.DEFAULT_UP.clone();
    let e = new F(), t = new an(), n = new _n(), s = new F(1, 1, 1);
    function r() {
      n.setFromEuler(t, false);
    }
    function a() {
      t.setFromQuaternion(n, void 0, false);
    }
    t._onChange(r), n._onChange(a), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: e }, rotation: {
 configurable: true, enumerable: true, value: t }, quaternion: { configurable: true, enumerable: true, value: n }, scale: { configurable: true,
 enumerable: true, value: s }, modelViewMatrix: { value: new lt() }, normalMatrix: { value: new Je() } }), this.matrix = new lt(), this.matrixWorld = new lt(),
 this.matrixAutoUpdate = i8.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = i8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false,
 this.layers = new ds(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0,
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
    return Ji.setFromAxisAngle(e, t), this.quaternion.multiply(Ji), this;
  }
  rotateOnWorldAxis(e, t) {
    return Ji.setFromAxisAngle(e, t), this.quaternion.premultiply(Ji), this;
  }
  rotateX(e) {
    return this.rotateOnAxis(mh, e);
  }
  rotateY(e) {
    return this.rotateOnAxis(gh, e);
  }
  rotateZ(e) {
    return this.rotateOnAxis(xh, e);
  }
  translateOnAxis(e, t) {
    return ph.copy(e).applyQuaternion(this.quaternion), this.position.add(ph.multiplyScalar(t)), this;
  }
  translateX(e) {
    return this.translateOnAxis(mh, e);
  }
  translateY(e) {
    return this.translateOnAxis(gh, e);
  }
  translateZ(e) {
    return this.translateOnAxis(xh, e);
  }
  localToWorld(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(e) {
    return this.updateWorldMatrix(true, false), e.applyMatrix4(Un.copy(this.matrixWorld).invert());
  }
  lookAt(e, t, n) {
    e.isVector3 ? oo.copy(e) : oo.set(e, t, n);
    let s = this.parent;
    this.updateWorldMatrix(true, false), Zs.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Un.lookAt(Zs, oo, this.up) : Un.lookAt(oo,
 Zs, this.up), this.quaternion.setFromRotationMatrix(Un), s && (Un.extractRotation(s.matrixWorld), Ji.setFromRotationMatrix(Un), this.quaternion.premultiply(Ji.invert()));
  }
  add(e) {
    if (arguments.length > 1) {
      for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
      return this;
    }
    return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(),
 e.parent = this, this.children.push(e), e.dispatchEvent(_h), $i.child = e, this.dispatchEvent($i), $i.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",
 e), this);
  }
  remove(e) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
      return this;
    }
    let t = this.children.indexOf(e);
    return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(Jd), Ul.child = e, this.dispatchEvent(Ul), Ul.child = null),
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
    return this.updateWorldMatrix(true, false), Un.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false),
 Un.multiply(e.parent.matrixWorld)), e.applyMatrix4(Un), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(false,
 true), e.dispatchEvent(_h), $i.child = e, this.dispatchEvent($i), $i.child = null, this;
  }
  getObjectById(e) {
    return this.getObjectByProperty("id", e);
  }
  getObjectByName(e) {
    return this.getObjectByProperty("name", e);
  }
  getObjectByProperty(e, t) {
    if (this[e] === t) return this;
    for (let n = 0, s = this.children.length; n < s; n++) {
      let a = this.children[n].getObjectByProperty(e, t);
      if (a !== void 0) return a;
    }
  }
  getObjectsByProperty(e, t, n = []) {
    this[e] === t && n.push(this);
    let s = this.children;
    for (let r = 0, a = s.length; r < a; r++) s[r].getObjectsByProperty(e, t, n);
    return n;
  }
  getWorldPosition(e) {
    return this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Zs, e, qd), e;
  }
  getWorldScale(e) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Zs, Zd, e), e;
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
    for (let n = 0, s = t.length; n < s; n++) t[n].traverse(e);
  }
  traverseVisible(e) {
    if (this.visible === false) return;
    e(this);
    let t = this.children;
    for (let n = 0, s = t.length; n < s; n++) t[n].traverseVisible(e);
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
    for (let n = 0, s = t.length; n < s; n++) t[n].updateMatrixWorld(e);
  }
  updateWorldMatrix(e, t) {
    let n = this.parent;
    if (e === true && n !== null && n.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,
 this.matrix)), t === true) {
      let s = this.children;
      for (let r = 0, a = s.length; r < a; r++) s[r].updateWorldMatrix(false, true);
    }
  }
  toJSON(e) {
    let t = e === void 0 || typeof e == "string", n = {};
    t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = {
 version: 4.7, type: "Object", generator: "Object3D.toJSON" });
    let s = {};
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === true && (s.castShadow = true), this.receiveShadow === true && (s.receiveShadow = true),
 this.visible === false && (s.visible = false), this.frustumCulled === false && (s.frustumCulled = false), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder),
 Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(),
 this.matrixAutoUpdate === false && (s.matrixAutoUpdate = false), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(),
 this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled,
 s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.geometryInfo = this._geometryInfo.map((o) => ({
 ...o, boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0, boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0 })),
 s.instanceInfo = this._instanceInfo.map((o) => ({ ...o })), s.availableInstanceIds = this._availableInstanceIds.slice(), s.availableGeometryIds = this._availableGeometryIds.slice(),
 s.nextIndexStart = this._nextIndexStart, s.nextVertexStart = this._nextVertexStart, s.geometryCount = this._geometryCount, s.maxInstanceCount = this._maxInstanceCount,
 s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.matricesTexture = this._matricesTexture.toJSON(e),
 s.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()),
 this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON()));
    function r(o, l) {
      return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(e)), l.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(e).uuid)),
 this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (s.environment = this.environment.toJSON(e).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(e.geometries, this.geometry);
      let o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        let l = o.shapes;
        if (Array.isArray(l)) for (let c = 0, u = l.length; c < u; c++) {
          let h = l[c];
          r(e.shapes, h);
        }
        else r(e.shapes, l);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(e.skeletons,
 this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      let o = [];
      for (let l = 0, c = this.material.length; l < c; l++) o.push(r(e.materials, this.material[l]));
      s.material = o;
    } else s.material = r(e.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let o = 0; o < this.children.length; o++) s.children.push(this.children[o].toJSON(e).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        let l = this.animations[o];
        s.animations.push(r(e.animations, l));
      }
    }
    if (t) {
      let o = a(e.geometries), l = a(e.materials), c = a(e.textures), u = a(e.images), h = a(e.shapes), d = a(e.skeletons), f = a(e.animations),
 p = a(e.nodes);
      o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), u.length > 0 && (n.images = u),
 h.length > 0 && (n.shapes = h), d.length > 0 && (n.skeletons = d), f.length > 0 && (n.animations = f), p.length > 0 && (n.nodes = p);
    }
    return n.object = s, n;
    function a(o) {
      let l = [];
      for (let c in o) {
        let u = o[c];
        delete u.metadata, l.push(u);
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
      let s = e.children[n];
      this.add(s.clone());
    }
    return this;
  }
};
gt.DEFAULT_UP = new F(0, 1, 0);
gt.DEFAULT_MATRIX_AUTO_UPDATE = true;
gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
var pn = new F(), Nn = new F(), Nl = new F(), Fn = new F(), Ki = new F(), Qi = new F(), yh = new F(), Fl = new F(), Ol = new F(), Bl = new F(),
 zl = new at(), kl = new at(), Gl = new at(), On = class i9 {
  constructor(e = new F(), t = new F(), n = new F()) {
    this.a = e, this.b = t, this.c = n;
  }
  static getNormal(e, t, n, s) {
    s.subVectors(n, t), pn.subVectors(e, t), s.cross(pn);
    let r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  static getBarycoord(e, t, n, s, r) {
    pn.subVectors(s, t), Nn.subVectors(n, t), Nl.subVectors(e, t);
    let a = pn.dot(pn), o = pn.dot(Nn), l = pn.dot(Nl), c = Nn.dot(Nn), u = Nn.dot(Nl), h = a * c - o * o;
    if (h === 0) return r.set(0, 0, 0), null;
    let d = 1 / h, f = (c * l - o * u) * d, p = (a * u - o * l) * d;
    return r.set(1 - f - p, p, f);
  }
  static containsPoint(e, t, n, s) {
    return this.getBarycoord(e, t, n, s, Fn) === null ? false : Fn.x >= 0 && Fn.y >= 0 && Fn.x + Fn.y <= 1;
  }
  static getInterpolation(e, t, n, s, r, a, o, l) {
    return this.getBarycoord(e, t, n, s, Fn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0),
 l.addScaledVector(r, Fn.x), l.addScaledVector(a, Fn.y), l.addScaledVector(o, Fn.z), l);
  }
  static getInterpolatedAttribute(e, t, n, s, r, a) {
    return zl.setScalar(0), kl.setScalar(0), Gl.setScalar(0), zl.fromBufferAttribute(e, t), kl.fromBufferAttribute(e, n), Gl.fromBufferAttribute(e,
 s), a.setScalar(0), a.addScaledVector(zl, r.x), a.addScaledVector(kl, r.y), a.addScaledVector(Gl, r.z), a;
  }
  static isFrontFacing(e, t, n, s) {
    return pn.subVectors(n, t), Nn.subVectors(e, t), pn.cross(Nn).dot(s) < 0;
  }
  set(e, t, n) {
    return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
  }
  setFromPointsAndIndices(e, t, n, s) {
    return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[s]), this;
  }
  setFromAttributeAndIndices(e, t, n, s) {
    return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, s), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(e) {
    return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
  }
  getArea() {
    return pn.subVectors(this.c, this.b), Nn.subVectors(this.a, this.b), pn.cross(Nn).length() * 0.5;
  }
  getMidpoint(e) {
    return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(e) {
    return i9.getNormal(this.a, this.b, this.c, e);
  }
  getPlane(e) {
    return e.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(e, t) {
    return i9.getBarycoord(e, this.a, this.b, this.c, t);
  }
  getInterpolation(e, t, n, s, r) {
    return i9.getInterpolation(e, this.a, this.b, this.c, t, n, s, r);
  }
  containsPoint(e) {
    return i9.containsPoint(e, this.a, this.b, this.c);
  }
  isFrontFacing(e) {
    return i9.isFrontFacing(this.a, this.b, this.c, e);
  }
  intersectsBox(e) {
    return e.intersectsTriangle(this);
  }
  closestPointToPoint(e, t) {
    let n = this.a, s = this.b, r = this.c, a, o;
    Ki.subVectors(s, n), Qi.subVectors(r, n), Fl.subVectors(e, n);
    let l = Ki.dot(Fl), c = Qi.dot(Fl);
    if (l <= 0 && c <= 0) return t.copy(n);
    Ol.subVectors(e, s);
    let u = Ki.dot(Ol), h = Qi.dot(Ol);
    if (u >= 0 && h <= u) return t.copy(s);
    let d = l * h - u * c;
    if (d <= 0 && l >= 0 && u <= 0) return a = l / (l - u), t.copy(n).addScaledVector(Ki, a);
    Bl.subVectors(e, r);
    let f = Ki.dot(Bl), p = Qi.dot(Bl);
    if (p >= 0 && f <= p) return t.copy(r);
    let x = f * c - l * p;
    if (x <= 0 && c >= 0 && p <= 0) return o = c / (c - p), t.copy(n).addScaledVector(Qi, o);
    let g = u * p - f * h;
    if (g <= 0 && h - u >= 0 && f - p >= 0) return yh.subVectors(r, s), o = (h - u) / (h - u + (f - p)), t.copy(s).addScaledVector(yh, o);
    let m = 1 / (g + x + d);
    return a = x * m, o = d * m, t.copy(n).addScaledVector(Ki, a).addScaledVector(Qi, o);
  }
  equals(e) {
    return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
  }
}, Mu = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244,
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
 jn = { h: 0, s: 0, l: 0 }, ao = { h: 0, s: 0, l: 0 };
function Vl(i28, e, t) {
  return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i28 + (e - i28) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i28 + (e - i28) * 6 * (2 / 3 - t) : i28;
}
var Fe = class {
  constructor(e, t, n) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
  }
  set(e, t, n) {
    if (t === void 0 && n === void 0) {
      let s = e;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else this.setRGB(e, t, n);
    return this;
  }
  setScalar(e) {
    return this.r = e, this.g = e, this.b = e, this;
  }
  setHex(e, t = Dt) {
    return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, nt.colorSpaceToWorking(this,
 t), this;
  }
  setRGB(e, t, n, s = nt.workingColorSpace) {
    return this.r = e, this.g = t, this.b = n, nt.colorSpaceToWorking(this, s), this;
  }
  setHSL(e, t, n, s = nt.workingColorSpace) {
    if (e = zd(e, 1), t = et(t, 0, 1), n = et(n, 0, 1), t === 0) this.r = this.g = this.b = n;
    else {
      let r = n <= 0.5 ? n * (1 + t) : n + t - n * t, a = 2 * n - r;
      this.r = Vl(a, r, e + 1 / 3), this.g = Vl(a, r, e), this.b = Vl(a, r, e - 1 / 3);
    }
    return nt.colorSpaceToWorking(this, s), this;
  }
  setStyle(e, t = Dt) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(e)) {
      let r, a = s[1], o = s[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1],
 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, t);
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(100, parseInt(r[1],
 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, t);
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360,
 parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, t);
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + e);
      }
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(e)) {
      let r = s[1], a = r.length;
      if (a === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, t);
      if (a === 6) return this.setHex(parseInt(r, 16), t);
      console.warn("THREE.Color: Invalid hex color " + e);
    } else if (e && e.length > 0) return this.setColorName(e, t);
    return this;
  }
  setColorName(e, t = Dt) {
    let n = Mu[e.toLowerCase()];
    return n !== void 0 ? this.setHex(n, t) : console.warn("THREE.Color: Unknown color " + e), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(e) {
    return this.r = e.r, this.g = e.g, this.b = e.b, this;
  }
  copySRGBToLinear(e) {
    return this.r = zn(e.r), this.g = zn(e.g), this.b = zn(e.b), this;
  }
  copyLinearToSRGB(e) {
    return this.r = as(e.r), this.g = as(e.g), this.b = as(e.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(e = Dt) {
    return nt.workingToColorSpace(Ot.copy(this), e), Math.round(et(Ot.r * 255, 0, 255)) * 65536 + Math.round(et(Ot.g * 255, 0, 255)) * 256 + Math.round(et(Ot.b * 255,
 0, 255));
  }
  getHexString(e = Dt) {
    return ("000000" + this.getHex(e).toString(16)).slice(-6);
  }
  getHSL(e, t = nt.workingColorSpace) {
    nt.workingToColorSpace(Ot.copy(this), t);
    let n = Ot.r, s = Ot.g, r = Ot.b, a = Math.max(n, s, r), o = Math.min(n, s, r), l, c, u = (o + a) / 2;
    if (o === a) l = 0, c = 0;
    else {
      let h = a - o;
      switch (c = u <= 0.5 ? h / (a + o) : h / (2 - a - o), a) {
        case n:
          l = (s - r) / h + (s < r ? 6 : 0);
          break;
        case s:
          l = (r - n) / h + 2;
          break;
        case r:
          l = (n - s) / h + 4;
          break;
      }
      l /= 6;
    }
    return e.h = l, e.s = c, e.l = u, e;
  }
  getRGB(e, t = nt.workingColorSpace) {
    return nt.workingToColorSpace(Ot.copy(this), t), e.r = Ot.r, e.g = Ot.g, e.b = Ot.b, e;
  }
  getStyle(e = Dt) {
    nt.workingToColorSpace(Ot.copy(this), e);
    let t = Ot.r, n = Ot.g, s = Ot.b;
    return e !== Dt ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(e, t, n) {
    return this.getHSL(jn), this.setHSL(jn.h + e, jn.s + t, jn.l + n);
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
    this.getHSL(jn), e.getHSL(ao);
    let n = wl(jn.h, ao.h, t), s = wl(jn.s, ao.s, t), r = wl(jn.l, ao.l, t);
    return this.setHSL(n, s, r), this;
  }
  setFromVector3(e) {
    return this.r = e.x, this.g = e.y, this.b = e.z, this;
  }
  applyMatrix3(e) {
    let t = this.r, n = this.g, s = this.b, r = e.elements;
    return this.r = r[0] * t + r[3] * n + r[6] * s, this.g = r[1] * t + r[4] * n + r[7] * s, this.b = r[2] * t + r[5] * n + r[8] * s, this;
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
}, Ot = new Fe();
Fe.NAMES = Mu;
var $d = 0, yn = class extends Gn {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: $d++ }), this.uuid = Bn(), this.name = "", this.type = "Material",
 this.blending = yi, this.side = kn, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = Ro,
 this.blendDst = Po, this.blendEquation = ti, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Fe(0,
 0, 0), this.blendAlpha = 0, this.depthFunc = vi, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = nc,
 this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = xi, this.stencilZFail = xi, this.stencilZPass = xi, this.stencilWrite = false,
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
      let s = this[t];
      if (s === void 0) {
        console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);
        continue;
      }
      s && s.isColor ? s.set(n) : s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[t] = n;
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
 this.blending !== yi && (n.blending = this.blending), this.side !== kn && (n.side = this.side), this.vertexColors === true && (n.vertexColors = true),
 this.opacity < 1 && (n.opacity = this.opacity), this.transparent === true && (n.transparent = true), this.blendSrc !== Ro && (n.blendSrc = this.blendSrc),
 this.blendDst !== Po && (n.blendDst = this.blendDst), this.blendEquation !== ti && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
 this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha),
 this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
 this.depthFunc !== vi && (n.depthFunc = this.depthFunc), this.depthTest === false && (n.depthTest = this.depthTest), this.depthWrite === false && (n.depthWrite = this.depthWrite),
 this.colorWrite === false && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask),
 this.stencilFunc !== nc && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask),
 this.stencilFail !== xi && (n.stencilFail = this.stencilFail), this.stencilZFail !== xi && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== xi && (n.stencilZPass = this.stencilZPass),
 this.stencilWrite === true && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation),
 this.polygonOffset === true && (n.polygonOffset = true), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor),
 this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth),
 this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale),
 this.dithering === true && (n.dithering = true), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === true && (n.alphaHash = true),
 this.alphaToCoverage === true && (n.alphaToCoverage = true), this.premultipliedAlpha === true && (n.premultipliedAlpha = true), this.forceSinglePass === true && (n.forceSinglePass = true),
 this.wireframe === true && (n.wireframe = true), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap),
 this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === true && (n.flatShading = true), this.visible === false && (n.visible = false),
 this.toneMapped === false && (n.toneMapped = false), this.fog === false && (n.fog = false), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function s(r) {
      let a = [];
      for (let o in r) {
        let l = r[o];
        delete l.metadata, a.push(l);
      }
      return a;
    }
    if (t) {
      let r = s(e.textures), a = s(e.images);
      r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a);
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
      let s = t.length;
      n = new Array(s);
      for (let r = 0; r !== s; ++r) n[r] = t[r].clone();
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
}, bt = class extends yn {
  constructor(e) {
    super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new Fe(16777215), this.map = null, this.lightMap = null,
 this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new an(),
 this.combine = pa, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round",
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
var St = new F(), lo = new oe(), Kd = 0, Lt = class {
  constructor(e, t, n = false) {
    if (Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: Kd++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0,
 this.normalized = n, this.usage = Lo, this.updateRanges = [], this.gpuType = bn, this.version = 0;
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
    for (let s = 0, r = this.itemSize; s < r; s++) this.array[e + s] = t.array[n + s];
    return this;
  }
  copyArray(e) {
    return this.array.set(e), this;
  }
  applyMatrix3(e) {
    if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) lo.fromBufferAttribute(this, t), lo.applyMatrix3(e), this.setXY(t, lo.x,
 lo.y);
    else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) St.fromBufferAttribute(this, t), St.applyMatrix3(e), this.setXYZ(t,
 St.x, St.y, St.z);
    return this;
  }
  applyMatrix4(e) {
    for (let t = 0, n = this.count; t < n; t++) St.fromBufferAttribute(this, t), St.applyMatrix4(e), this.setXYZ(t, St.x, St.y, St.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++) St.fromBufferAttribute(this, t), St.applyNormalMatrix(e), this.setXYZ(t, St.x, St.y, St.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++) St.fromBufferAttribute(this, t), St.transformDirection(e), this.setXYZ(t, St.x, St.y, St.z);
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.itemSize + t];
    return this.normalized && (n = Tn(n, this.array)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = ht(n, this.array)), this.array[e * this.itemSize + t] = n, this;
  }
  getX(e) {
    let t = this.array[e * this.itemSize];
    return this.normalized && (t = Tn(t, this.array)), t;
  }
  setX(e, t) {
    return this.normalized && (t = ht(t, this.array)), this.array[e * this.itemSize] = t, this;
  }
  getY(e) {
    let t = this.array[e * this.itemSize + 1];
    return this.normalized && (t = Tn(t, this.array)), t;
  }
  setY(e, t) {
    return this.normalized && (t = ht(t, this.array)), this.array[e * this.itemSize + 1] = t, this;
  }
  getZ(e) {
    let t = this.array[e * this.itemSize + 2];
    return this.normalized && (t = Tn(t, this.array)), t;
  }
  setZ(e, t) {
    return this.normalized && (t = ht(t, this.array)), this.array[e * this.itemSize + 2] = t, this;
  }
  getW(e) {
    let t = this.array[e * this.itemSize + 3];
    return this.normalized && (t = Tn(t, this.array)), t;
  }
  setW(e, t) {
    return this.normalized && (t = ht(t, this.array)), this.array[e * this.itemSize + 3] = t, this;
  }
  setXY(e, t, n) {
    return e *= this.itemSize, this.normalized && (t = ht(t, this.array), n = ht(n, this.array)), this.array[e + 0] = t, this.array[e + 1] = n,
 this;
  }
  setXYZ(e, t, n, s) {
    return e *= this.itemSize, this.normalized && (t = ht(t, this.array), n = ht(n, this.array), s = ht(s, this.array)), this.array[e + 0] = t,
 this.array[e + 1] = n, this.array[e + 2] = s, this;
  }
  setXYZW(e, t, n, s, r) {
    return e *= this.itemSize, this.normalized && (t = ht(t, this.array), n = ht(n, this.array), s = ht(s, this.array), r = ht(r, this.array)),
 this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = s, this.array[e + 3] = r, this;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    let e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return this.name !== "" && (e.name = this.name), this.usage !== Lo && (e.usage = this.usage), e;
  }
};
var dr = class extends Lt {
  constructor(e, t, n) {
    super(new Uint16Array(e), t, n);
  }
};
var fr = class extends Lt {
  constructor(e, t, n) {
    super(new Uint32Array(e), t, n);
  }
};
var it = class extends Lt {
  constructor(e, t, n) {
    super(new Float32Array(e), t, n);
  }
}, Qd = 0, rn = new lt(), Hl = new gt(), ji = new F(), Kt = new En(), Js = new En(), Rt = new F(), Mt = class i10 extends Gn {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: Qd++ }), this.uuid = Bn(), this.name = "", this.type = "BufferGeometry",
 this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [],
 this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(e) {
    return Array.isArray(e) ? this.index = new (Ec(e) ? fr : dr)(e, 1) : this.index = e, this;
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
      let r = new Je().getNormalMatrix(e);
      n.applyNormalMatrix(r), n.needsUpdate = true;
    }
    let s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(e), s.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(),
 this;
  }
  applyQuaternion(e) {
    return rn.makeRotationFromQuaternion(e), this.applyMatrix4(rn), this;
  }
  rotateX(e) {
    return rn.makeRotationX(e), this.applyMatrix4(rn), this;
  }
  rotateY(e) {
    return rn.makeRotationY(e), this.applyMatrix4(rn), this;
  }
  rotateZ(e) {
    return rn.makeRotationZ(e), this.applyMatrix4(rn), this;
  }
  translate(e, t, n) {
    return rn.makeTranslation(e, t, n), this.applyMatrix4(rn), this;
  }
  scale(e, t, n) {
    return rn.makeScale(e, t, n), this.applyMatrix4(rn), this;
  }
  lookAt(e) {
    return Hl.lookAt(e), Hl.updateMatrix(), this.applyMatrix4(Hl.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(ji).negate(), this.translate(ji.x, ji.y, ji.z), this;
  }
  setFromPoints(e) {
    let t = this.getAttribute("position");
    if (t === void 0) {
      let n = [];
      for (let s = 0, r = e.length; s < r; s++) {
        let a = e[s];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new it(n, 3));
    } else {
      let n = Math.min(e.length, t.count);
      for (let s = 0; s < n; s++) {
        let r = e[s];
        t.setXYZ(s, r.x, r.y, r.z || 0);
      }
      e.length > t.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),
 t.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new En());
    let e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new F(-1 / 0,
 -1 / 0, -1 / 0), new F(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (e !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(e), t) for (let n = 0, s = t.length; n < s; n++) {
        let r = t[n];
        Kt.setFromBufferAttribute(r), this.morphTargetsRelative ? (Rt.addVectors(this.boundingBox.min, Kt.min), this.boundingBox.expandByPoint(Rt),
 Rt.addVectors(this.boundingBox.max, Kt.max), this.boundingBox.expandByPoint(Rt)) : (this.boundingBox.expandByPoint(Kt.min), this.boundingBox.expandByPoint(Kt.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
 this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Vn());
    let e = this.attributes.position, t = this.morphAttributes.position;
    if (e && e.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new F(),
 1 / 0);
      return;
    }
    if (e) {
      let n = this.boundingSphere.center;
      if (Kt.setFromBufferAttribute(e), t) for (let r = 0, a = t.length; r < a; r++) {
        let o = t[r];
        Js.setFromBufferAttribute(o), this.morphTargetsRelative ? (Rt.addVectors(Kt.min, Js.min), Kt.expandByPoint(Rt), Rt.addVectors(Kt.max,
 Js.max), Kt.expandByPoint(Rt)) : (Kt.expandByPoint(Js.min), Kt.expandByPoint(Js.max));
      }
      Kt.getCenter(n);
      let s = 0;
      for (let r = 0, a = e.count; r < a; r++) Rt.fromBufferAttribute(e, r), s = Math.max(s, n.distanceToSquared(Rt));
      if (t) for (let r = 0, a = t.length; r < a; r++) {
        let o = t[r], l = this.morphTargetsRelative;
        for (let c = 0, u = o.count; c < u; c++) Rt.fromBufferAttribute(o, c), l && (ji.fromBufferAttribute(e, c), Rt.add(ji)), s = Math.max(s,
 n.distanceToSquared(Rt));
      }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
 this);
    }
  }
  computeTangents() {
    let e = this.index, t = this.attributes;
    if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    let n = t.position, s = t.normal, r = t.uv;
    this.hasAttribute("tangent") === false && this.setAttribute("tangent", new Lt(new Float32Array(4 * n.count), 4));
    let a = this.getAttribute("tangent"), o = [], l = [];
    for (let L = 0; L < n.count; L++) o[L] = new F(), l[L] = new F();
    let c = new F(), u = new F(), h = new F(), d = new oe(), f = new oe(), p = new oe(), x = new F(), g = new F();
    function m(L, T, w) {
      c.fromBufferAttribute(n, L), u.fromBufferAttribute(n, T), h.fromBufferAttribute(n, w), d.fromBufferAttribute(r, L), f.fromBufferAttribute(r,
 T), p.fromBufferAttribute(r, w), u.sub(c), h.sub(c), f.sub(d), p.sub(d);
      let U = 1 / (f.x * p.y - p.x * f.y);
      isFinite(U) && (x.copy(u).multiplyScalar(p.y).addScaledVector(h, -f.y).multiplyScalar(U), g.copy(h).multiplyScalar(f.x).addScaledVector(u,
 -p.x).multiplyScalar(U), o[L].add(x), o[T].add(x), o[w].add(x), l[L].add(g), l[T].add(g), l[w].add(g));
    }
    let S = this.groups;
    S.length === 0 && (S = [{ start: 0, count: e.count }]);
    for (let L = 0, T = S.length; L < T; ++L) {
      let w = S[L], U = w.start, B = w.count;
      for (let V = U, H = U + B; V < H; V += 3) m(e.getX(V + 0), e.getX(V + 1), e.getX(V + 2));
    }
    let b = new F(), v = new F(), P = new F(), A = new F();
    function R(L) {
      P.fromBufferAttribute(s, L), A.copy(P);
      let T = o[L];
      b.copy(T), b.sub(P.multiplyScalar(P.dot(T))).normalize(), v.crossVectors(A, T);
      let U = v.dot(l[L]) < 0 ? -1 : 1;
      a.setXYZW(L, b.x, b.y, b.z, U);
    }
    for (let L = 0, T = S.length; L < T; ++L) {
      let w = S[L], U = w.start, B = w.count;
      for (let V = U, H = U + B; V < H; V += 3) R(e.getX(V + 0)), R(e.getX(V + 1)), R(e.getX(V + 2));
    }
  }
  computeVertexNormals() {
    let e = this.index, t = this.getAttribute("position");
    if (t !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0) n = new Lt(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
      else for (let d = 0, f = n.count; d < f; d++) n.setXYZ(d, 0, 0, 0);
      let s = new F(), r = new F(), a = new F(), o = new F(), l = new F(), c = new F(), u = new F(), h = new F();
      if (e) for (let d = 0, f = e.count; d < f; d += 3) {
        let p = e.getX(d + 0), x = e.getX(d + 1), g = e.getX(d + 2);
        s.fromBufferAttribute(t, p), r.fromBufferAttribute(t, x), a.fromBufferAttribute(t, g), u.subVectors(a, r), h.subVectors(s, r), u.cross(h),
 o.fromBufferAttribute(n, p), l.fromBufferAttribute(n, x), c.fromBufferAttribute(n, g), o.add(u), l.add(u), c.add(u), n.setXYZ(p, o.x, o.y, o.z),
 n.setXYZ(x, l.x, l.y, l.z), n.setXYZ(g, c.x, c.y, c.z);
      }
      else for (let d = 0, f = t.count; d < f; d += 3) s.fromBufferAttribute(t, d + 0), r.fromBufferAttribute(t, d + 1), a.fromBufferAttribute(t,
 d + 2), u.subVectors(a, r), h.subVectors(s, r), u.cross(h), n.setXYZ(d + 0, u.x, u.y, u.z), n.setXYZ(d + 1, u.x, u.y, u.z), n.setXYZ(d + 2,
 u.x, u.y, u.z);
      this.normalizeNormals(), n.needsUpdate = true;
    }
  }
  normalizeNormals() {
    let e = this.attributes.normal;
    for (let t = 0, n = e.count; t < n; t++) Rt.fromBufferAttribute(e, t), Rt.normalize(), e.setXYZ(t, Rt.x, Rt.y, Rt.z);
  }
  toNonIndexed() {
    function e(o, l) {
      let c = o.array, u = o.itemSize, h = o.normalized, d = new c.constructor(l.length * u), f = 0, p = 0;
      for (let x = 0, g = l.length; x < g; x++) {
        o.isInterleavedBufferAttribute ? f = l[x] * o.data.stride + o.offset : f = l[x] * u;
        for (let m = 0; m < u; m++) d[p++] = c[f++];
      }
      return new Lt(d, u, h);
    }
    if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    let t = new i10(), n = this.index.array, s = this.attributes;
    for (let o in s) {
      let l = s[o], c = e(l, n);
      t.setAttribute(o, c);
    }
    let r = this.morphAttributes;
    for (let o in r) {
      let l = [], c = r[o];
      for (let u = 0, h = c.length; u < h; u++) {
        let d = c[u], f = e(d, n);
        l.push(f);
      }
      t.morphAttributes[o] = l;
    }
    t.morphTargetsRelative = this.morphTargetsRelative;
    let a = this.groups;
    for (let o = 0, l = a.length; o < l; o++) {
      let c = a[o];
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
    let s = {}, r = false;
    for (let l in this.morphAttributes) {
      let c = this.morphAttributes[l], u = [];
      for (let h = 0, d = c.length; h < d; h++) {
        let f = c[h];
        u.push(f.toJSON(e.data));
      }
      u.length > 0 && (s[l] = u, r = true);
    }
    r && (e.data.morphAttributes = s, e.data.morphTargetsRelative = this.morphTargetsRelative);
    let a = this.groups;
    a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
    let o = this.boundingSphere;
    return o !== null && (e.data.boundingSphere = o.toJSON()), e;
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
    let s = e.attributes;
    for (let c in s) {
      let u = s[c];
      this.setAttribute(c, u.clone(t));
    }
    let r = e.morphAttributes;
    for (let c in r) {
      let u = [], h = r[c];
      for (let d = 0, f = h.length; d < f; d++) u.push(h[d].clone(t));
      this.morphAttributes[c] = u;
    }
    this.morphTargetsRelative = e.morphTargetsRelative;
    let a = e.groups;
    for (let c = 0, u = a.length; c < u; c++) {
      let h = a[c];
      this.addGroup(h.start, h.count, h.materialIndex);
    }
    let o = e.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    let l = e.boundingSphere;
    return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count,
 this.userData = e.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, vh = new lt(), mi = new us(), co = new Vn(), Mh = new F(), ho = new F(), uo = new F(), fo = new F(), Wl = new F(), po = new F(), Sh = new F(),
 mo = new F(), Ze = class extends gt {
  constructor(e = new Mt(), t = new bt()) {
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
      let s = t[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          let o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(e, t) {
    let n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, a = n.morphTargetsRelative;
    t.fromBufferAttribute(s, e);
    let o = this.morphTargetInfluences;
    if (r && o) {
      po.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        let u = o[l], h = r[l];
        u !== 0 && (Wl.fromBufferAttribute(h, e), a ? po.addScaledVector(Wl, u) : po.addScaledVector(Wl.sub(t), u));
      }
      t.add(po);
    }
    return t;
  }
  raycast(e, t) {
    let n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), co.copy(n.boundingSphere), co.applyMatrix4(r), mi.copy(e.ray).recast(e.near),
 !(co.containsPoint(mi.origin) === false && (mi.intersectSphere(co, Mh) === null || mi.origin.distanceToSquared(Mh) > (e.far - e.near) ** 2)) && (vh.copy(r).invert(),
 mi.copy(e.ray).applyMatrix4(vh), !(n.boundingBox !== null && mi.intersectsBox(n.boundingBox) === false) && this._computeIntersections(e, t,
 mi)));
  }
  _computeIntersections(e, t, n) {
    let s, r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, u = r.attributes.uv1, h = r.attributes.normal,
 d = r.groups, f = r.drawRange;
    if (o !== null) if (Array.isArray(a)) for (let p = 0, x = d.length; p < x; p++) {
      let g = d[p], m = a[g.materialIndex], S = Math.max(g.start, f.start), b = Math.min(o.count, Math.min(g.start + g.count, f.start + f.count));
      for (let v = S, P = b; v < P; v += 3) {
        let A = o.getX(v), R = o.getX(v + 1), L = o.getX(v + 2);
        s = go(this, m, e, n, c, u, h, A, R, L), s && (s.faceIndex = Math.floor(v / 3), s.face.materialIndex = g.materialIndex, t.push(s));
      }
    }
    else {
      let p = Math.max(0, f.start), x = Math.min(o.count, f.start + f.count);
      for (let g = p, m = x; g < m; g += 3) {
        let S = o.getX(g), b = o.getX(g + 1), v = o.getX(g + 2);
        s = go(this, a, e, n, c, u, h, S, b, v), s && (s.faceIndex = Math.floor(g / 3), t.push(s));
      }
    }
    else if (l !== void 0) if (Array.isArray(a)) for (let p = 0, x = d.length; p < x; p++) {
      let g = d[p], m = a[g.materialIndex], S = Math.max(g.start, f.start), b = Math.min(l.count, Math.min(g.start + g.count, f.start + f.count));
      for (let v = S, P = b; v < P; v += 3) {
        let A = v, R = v + 1, L = v + 2;
        s = go(this, m, e, n, c, u, h, A, R, L), s && (s.faceIndex = Math.floor(v / 3), s.face.materialIndex = g.materialIndex, t.push(s));
      }
    }
    else {
      let p = Math.max(0, f.start), x = Math.min(l.count, f.start + f.count);
      for (let g = p, m = x; g < m; g += 3) {
        let S = g, b = g + 1, v = g + 2;
        s = go(this, a, e, n, c, u, h, S, b, v), s && (s.faceIndex = Math.floor(g / 3), t.push(s));
      }
    }
  }
};
function jd(i28, e, t, n, s, r, a, o) {
  let l;
  if (e.side === Ut ? l = n.intersectTriangle(a, r, s, true, o) : l = n.intersectTriangle(s, r, a, e.side === kn, o), l === null) return null;
  mo.copy(o), mo.applyMatrix4(i28.matrixWorld);
  let c = t.ray.origin.distanceTo(mo);
  return c < t.near || c > t.far ? null : { distance: c, point: mo.clone(), object: i28 };
}
function go(i28, e, t, n, s, r, a, o, l, c) {
  i28.getVertexPosition(o, ho), i28.getVertexPosition(l, uo), i28.getVertexPosition(c, fo);
  let u = jd(i28, e, t, n, ho, uo, fo, Sh);
  if (u) {
    let h = new F();
    On.getBarycoord(Sh, ho, uo, fo, h), s && (u.uv = On.getInterpolatedAttribute(s, o, l, c, h, new oe())), r && (u.uv1 = On.getInterpolatedAttribute(r,
 o, l, c, h, new oe())), a && (u.normal = On.getInterpolatedAttribute(a, o, l, c, h, new F()), u.normal.dot(n.direction) > 0 && u.normal.multiplyScalar(-1));
    let d = { a: o, b: l, c, normal: new F(), materialIndex: 0 };
    On.getNormal(ho, uo, fo, d.normal), u.face = d, u.barycoord = h;
  }
  return u;
}
var Yt = class i11 extends Mt {
  constructor(e = 1, t = 1, n = 1, s = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: n, widthSegments: s, heightSegments: r, depthSegments: a };
    let o = this;
    s = Math.floor(s), r = Math.floor(r), a = Math.floor(a);
    let l = [], c = [], u = [], h = [], d = 0, f = 0;
    p("z", "y", "x", -1, -1, n, t, e, a, r, 0), p("z", "y", "x", 1, -1, n, t, -e, a, r, 1), p("x", "z", "y", 1, 1, e, n, t, s, a, 2), p("x",
 "z", "y", 1, -1, e, n, -t, s, a, 3), p("x", "y", "z", 1, -1, e, t, n, s, r, 4), p("x", "y", "z", -1, -1, e, t, -n, s, r, 5), this.setIndex(l),
 this.setAttribute("position", new it(c, 3)), this.setAttribute("normal", new it(u, 3)), this.setAttribute("uv", new it(h, 2));
    function p(x, g, m, S, b, v, P, A, R, L, T) {
      let w = v / R, U = P / L, B = v / 2, V = P / 2, H = A / 2, Z = R + 1, Y = L + 1, D = 0, I = 0, W = new F();
      for (let ee = 0; ee < Y; ee++) {
        let Q = ee * U - V;
        for (let Me = 0; Me < Z; Me++) {
          let Ue = Me * w - B;
          W[x] = Ue * S, W[g] = Q * b, W[m] = H, c.push(W.x, W.y, W.z), W[x] = 0, W[g] = 0, W[m] = A > 0 ? 1 : -1, u.push(W.x, W.y, W.z), h.push(Me / R),
 h.push(1 - ee / L), D += 1;
        }
      }
      for (let ee = 0; ee < L; ee++) for (let Q = 0; Q < R; Q++) {
        let Me = d + Q + Z * ee, Ue = d + Q + Z * (ee + 1), ke = d + (Q + 1) + Z * (ee + 1), Ae = d + (Q + 1) + Z * ee;
        l.push(Me, Ue, Ae), l.push(Ue, ke, Ae), I += 6;
      }
      o.addGroup(f, I, T), f += I, d += D;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i11(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
  }
};
function Li(i28) {
  let e = {};
  for (let t in i28) {
    e[t] = {};
    for (let n in i28[t]) {
      let s = i28[t][n];
      s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),
 e[t][n] = null) : e[t][n] = s.clone() : Array.isArray(s) ? e[t][n] = s.slice() : e[t][n] = s;
    }
  }
  return e;
}
function Bt(i28) {
  let e = {};
  for (let t = 0; t < i28.length; t++) {
    let n = Li(i28[t]);
    for (let s in n) e[s] = n[s];
  }
  return e;
}
function ef(i28) {
  let e = [];
  for (let t = 0; t < i28.length; t++) e.push(i28[t].clone());
  return e;
}
function Ac(i28) {
  let e = i28.getRenderTarget();
  return e === null ? i28.outputColorSpace : e.isXRRenderTarget === true ? e.texture.colorSpace : nt.workingColorSpace;
}
var Zn = { clone: Li, merge: Bt }, tf = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, nf = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, wt = class extends yn {
  constructor(e) {
    super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = tf,
 this.fragmentShader = nf, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false,
 this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1,
 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e !== void 0 && this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Li(e.uniforms), this.uniformsGroups = ef(e.uniformsGroups),
 this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog,
 this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    t.glslVersion = this.glslVersion, t.uniforms = {};
    for (let s in this.uniforms) {
      let a = this.uniforms[s].value;
      a && a.isTexture ? t.uniforms[s] = { type: "t", value: a.toJSON(e).uuid } : a && a.isColor ? t.uniforms[s] = { type: "c", value: a.getHex() } : a && a.isVector2 ? t.uniforms[s] = {
 type: "v2", value: a.toArray() } : a && a.isVector3 ? t.uniforms[s] = { type: "v3", value: a.toArray() } : a && a.isVector4 ? t.uniforms[s] = {
 type: "v4", value: a.toArray() } : a && a.isMatrix3 ? t.uniforms[s] = { type: "m3", value: a.toArray() } : a && a.isMatrix4 ? t.uniforms[s] = {
 type: "m4", value: a.toArray() } : t.uniforms[s] = { value: a };
    }
    Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader,
 t.lights = this.lights, t.clipping = this.clipping;
    let n = {};
    for (let s in this.extensions) this.extensions[s] === true && (n[s] = true);
    return Object.keys(n).length > 0 && (t.extensions = n), t;
  }
}, pr = class extends gt {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new lt(), this.projectionMatrix = new lt(), this.projectionMatrixInverse = new lt(),
 this.coordinateSystem = gn, this._reversedDepth = false;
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
}, ei = new F(), bh = new oe(), wh = new oe(), Pt = class extends pr {
  constructor(e = 50, t = 1, n = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = s, this.focus = 10,
 this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect,
 this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
  }
  setFocalLength(e) {
    let t = 0.5 * this.getFilmHeight() / e;
    this.fov = cr * 2 * Math.atan(t), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let e = Math.tan(bl * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / e;
  }
  getEffectiveFOV() {
    return cr * 2 * Math.atan(Math.tan(bl * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(e, t, n) {
    ei.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(ei.x, ei.y).multiplyScalar(-e / ei.z), ei.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
 n.set(ei.x, ei.y).multiplyScalar(-e / ei.z);
  }
  getViewSize(e, t) {
    return this.getViewBounds(e, bh, wh), t.subVectors(wh, bh);
  }
  setViewOffset(e, t, n, s, r, a) {
    this.aspect = e / t, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
 this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r,
 this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = this.near, t = e * Math.tan(bl * 0.5 * this.fov) / this.zoom, n = 2 * t, s = this.aspect * n, r = -0.5 * s, a = this.view;
    if (this.view !== null && this.view.enabled) {
      let l = a.fullWidth, c = a.fullHeight;
      r += a.offsetX * s / l, t -= a.offsetY * n / c, s *= a.width / l, n *= a.height / c;
    }
    let o = this.filmOffset;
    o !== 0 && (r += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, t, t - n, e, this.far, this.coordinateSystem,
 this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus,
 t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset,
 t;
  }
}, es = -90, ts = 1, Oo = class extends gt {
  constructor(e, t, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let s = new Pt(es, ts, e, t);
    s.layers = this.layers, this.add(s);
    let r = new Pt(es, ts, e, t);
    r.layers = this.layers, this.add(r);
    let a = new Pt(es, ts, e, t);
    a.layers = this.layers, this.add(a);
    let o = new Pt(es, ts, e, t);
    o.layers = this.layers, this.add(o);
    let l = new Pt(es, ts, e, t);
    l.layers = this.layers, this.add(l);
    let c = new Pt(es, ts, e, t);
    c.layers = this.layers, this.add(c);
  }
  updateCoordinateSystem() {
    let e = this.coordinateSystem, t = this.children.concat(), [n, s, r, a, o, l] = t;
    for (let c of t) this.remove(c);
    if (e === gn) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0,
 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
    else if (e === lr) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0,
 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
    for (let c of t) this.add(c), c.updateMatrixWorld();
  }
  update(e, t) {
    this.parent === null && this.updateMatrixWorld();
    let { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
    let [r, a, o, l, c, u] = this.children, h = e.getRenderTarget(), d = e.getActiveCubeFace(), f = e.getActiveMipmapLevel(), p = e.xr.enabled;
    e.xr.enabled = false;
    let x = n.texture.generateMipmaps;
    n.texture.generateMipmaps = false, e.setRenderTarget(n, 0, s), e.render(t, r), e.setRenderTarget(n, 1, s), e.render(t, a), e.setRenderTarget(n,
 2, s), e.render(t, o), e.setRenderTarget(n, 3, s), e.render(t, l), e.setRenderTarget(n, 4, s), e.render(t, c), n.texture.generateMipmaps = x,
 e.setRenderTarget(n, 5, s), e.render(t, u), e.setRenderTarget(h, d, f), e.xr.enabled = p, n.texture.needsPMREMUpdate = true;
  }
}, mr = class extends Vt {
  constructor(e = [], t = Ii, n, s, r, a, o, l, c, u) {
    super(e, t, n, s, r, a, o, l, c, u), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(e) {
    this.image = e;
  }
}, Bo = class extends It {
  constructor(e = 1, t = {}) {
    super(e, e, t), this.isWebGLCubeRenderTarget = true;
    let n = { width: e, height: e, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new mr(s), this._setTextureOptions(t), this.texture.isRenderTargetTexture = true;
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
			` }, s = new Yt(5, 5, 5), r = new wt({ name: "CubemapFromEquirect", uniforms: Li(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader,
 side: Ut, blending: Mn });
    r.uniforms.tEquirect.value = t;
    let a = new Ze(s, r), o = t.minFilter;
    return t.minFilter === ai && (t.minFilter = xn), new Oo(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(),
 this;
  }
  clear(e, t = true, n = true, s = true) {
    let r = e.getRenderTarget();
    for (let a = 0; a < 6; a++) e.setRenderTarget(this, a), e.clear(t, n, s);
    e.setRenderTarget(r);
  }
}, le = class extends gt {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
}, sf = { type: "move" }, fs = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new le(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {
}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new le(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false,
 this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new F(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new F()),
 this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new le(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false,
 this._grip.linearVelocity = new F(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new F()), this._grip;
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
    let s = null, r = null, a = null, o = this._targetRay, l = this._grip, c = this._hand;
    if (e && t.session.visibilityState !== "visible-blurred") {
      if (c && e.hand) {
        a = true;
        for (let x of e.hand.values()) {
          let g = t.getJointPose(x, n), m = this._getHandJoint(c, x);
          g !== null && (m.matrix.fromArray(g.transform.matrix), m.matrix.decompose(m.position, m.rotation, m.scale), m.matrixWorldNeedsUpdate = true,
 m.jointRadius = g.radius), m.visible = g !== null;
        }
        let u = c.joints["index-finger-tip"], h = c.joints["thumb-tip"], d = u.position.distanceTo(h.position), f = 0.02, p = 5e-3;
        c.inputState.pinching && d > f + p ? (c.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: e.handedness,
 target: this })) : !c.inputState.pinching && d <= f - p && (c.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness,
 target: this }));
      } else l !== null && e.gripSpace && (r = t.getPose(e.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position,
 l.rotation, l.scale), l.matrixWorldNeedsUpdate = true, r.linearVelocity ? (l.hasLinearVelocity = true, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = false,
 r.angularVelocity ? (l.hasAngularVelocity = true, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = false));
      o !== null && (s = t.getPose(e.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (o.matrix.fromArray(s.transform.matrix),
 o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = true, s.linearVelocity ? (o.hasLinearVelocity = true, o.linearVelocity.copy(s.linearVelocity)) : o.hasLinearVelocity = false,
 s.angularVelocity ? (o.hasAngularVelocity = true, o.angularVelocity.copy(s.angularVelocity)) : o.hasAngularVelocity = false, this.dispatchEvent(sf)));
    }
    return o !== null && (o.visible = s !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
  }
  _getHandJoint(e, t) {
    if (e.joints[t.jointName] === void 0) {
      let n = new le();
      n.matrixAutoUpdate = false, n.visible = false, e.joints[t.jointName] = n, e.add(n);
    }
    return e.joints[t.jointName];
  }
}, gr = class i12 {
  constructor(e, t = 25e-5) {
    this.isFogExp2 = true, this.name = "", this.color = new Fe(e), this.density = t;
  }
  clone() {
    return new i12(this.color, this.density);
  }
  toJSON() {
    return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
  }
};
var Hn = class extends gt {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0,
 this.backgroundIntensity = 1, this.backgroundRotation = new an(), this.environmentIntensity = 1, this.environmentRotation = new an(), this.overrideMaterial = null,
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
}, zo = class {
  constructor(e, t) {
    this.isInterleavedBuffer = true, this.array = e, this.stride = t, this.count = e !== void 0 ? e.length / t : 0, this.usage = Lo, this.updateRanges = [],
 this.version = 0, this.uuid = Bn();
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
    for (let s = 0, r = this.stride; s < r; s++) this.array[e + s] = t.array[n + s];
    return this;
  }
  set(e, t = 0) {
    return this.array.set(e, t), this;
  }
  clone(e) {
    e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Bn()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    let t = new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(t, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(e) {
    return this.onUploadCallback = e, this;
  }
  toJSON(e) {
    return e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Bn()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))),
 { uuid: this.uuid, buffer: this.array.buffer._uuid, type: this.array.constructor.name, stride: this.stride };
  }
}, Gt = new F(), xr = class i13 {
  constructor(e, t, n, s = false) {
    this.isInterleavedBufferAttribute = true, this.name = "", this.data = e, this.itemSize = t, this.offset = n, this.normalized = s;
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
    for (let t = 0, n = this.data.count; t < n; t++) Gt.fromBufferAttribute(this, t), Gt.applyMatrix4(e), this.setXYZ(t, Gt.x, Gt.y, Gt.z);
    return this;
  }
  applyNormalMatrix(e) {
    for (let t = 0, n = this.count; t < n; t++) Gt.fromBufferAttribute(this, t), Gt.applyNormalMatrix(e), this.setXYZ(t, Gt.x, Gt.y, Gt.z);
    return this;
  }
  transformDirection(e) {
    for (let t = 0, n = this.count; t < n; t++) Gt.fromBufferAttribute(this, t), Gt.transformDirection(e), this.setXYZ(t, Gt.x, Gt.y, Gt.z);
    return this;
  }
  getComponent(e, t) {
    let n = this.array[e * this.data.stride + this.offset + t];
    return this.normalized && (n = Tn(n, this.array)), n;
  }
  setComponent(e, t, n) {
    return this.normalized && (n = ht(n, this.array)), this.data.array[e * this.data.stride + this.offset + t] = n, this;
  }
  setX(e, t) {
    return this.normalized && (t = ht(t, this.array)), this.data.array[e * this.data.stride + this.offset] = t, this;
  }
  setY(e, t) {
    return this.normalized && (t = ht(t, this.array)), this.data.array[e * this.data.stride + this.offset + 1] = t, this;
  }
  setZ(e, t) {
    return this.normalized && (t = ht(t, this.array)), this.data.array[e * this.data.stride + this.offset + 2] = t, this;
  }
  setW(e, t) {
    return this.normalized && (t = ht(t, this.array)), this.data.array[e * this.data.stride + this.offset + 3] = t, this;
  }
  getX(e) {
    let t = this.data.array[e * this.data.stride + this.offset];
    return this.normalized && (t = Tn(t, this.array)), t;
  }
  getY(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 1];
    return this.normalized && (t = Tn(t, this.array)), t;
  }
  getZ(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 2];
    return this.normalized && (t = Tn(t, this.array)), t;
  }
  getW(e) {
    let t = this.data.array[e * this.data.stride + this.offset + 3];
    return this.normalized && (t = Tn(t, this.array)), t;
  }
  setXY(e, t, n) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = ht(t, this.array), n = ht(n, this.array)), this.data.array[e + 0] = t,
 this.data.array[e + 1] = n, this;
  }
  setXYZ(e, t, n, s) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = ht(t, this.array), n = ht(n, this.array), s = ht(s, this.array)),
 this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = s, this;
  }
  setXYZW(e, t, n, s, r) {
    return e = e * this.data.stride + this.offset, this.normalized && (t = ht(t, this.array), n = ht(n, this.array), s = ht(s, this.array), r = ht(r,
 this.array)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = s, this.data.array[e + 3] = r, this;
  }
  clone(e) {
    if (e === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      let t = [];
      for (let n = 0; n < this.count; n++) {
        let s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
      }
      return new Lt(new this.array.constructor(t), this.itemSize, this.normalized);
    } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)),
 new i13(e.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(e) {
    if (e === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      let t = [];
      for (let n = 0; n < this.count; n++) {
        let s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
      }
      return { itemSize: this.itemSize, type: this.array.constructor.name, array: t, normalized: this.normalized };
    } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)),
 { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
  }
}, ps = class extends yn {
  constructor(e) {
    super(), this.isSpriteMaterial = true, this.type = "SpriteMaterial", this.color = new Fe(16777215), this.map = null, this.alphaMap = null,
 this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation,
 this.fog = e.fog, this;
  }
}, ns, $s = new F(), is = new F(), ss = new F(), rs = new oe(), Ks = new oe(), Su = new lt(), xo = new F(), Qs = new F(), _o = new F(), Th = new oe(),
 Xl = new oe(), Eh = new oe(), _r = class extends gt {
  constructor(e = new ps()) {
    if (super(), this.isSprite = true, this.type = "Sprite", ns === void 0) {
      ns = new Mt();
      let t = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]), n = new zo(t, 5);
      ns.setIndex([0, 1, 2, 0, 2, 3]), ns.setAttribute("position", new xr(n, 3, 0, false)), ns.setAttribute("uv", new xr(n, 2, 3, false));
    }
    this.geometry = ns, this.material = e, this.center = new oe(0.5, 0.5), this.count = 1;
  }
  raycast(e, t) {
    e.camera === null && console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), is.setFromMatrixScale(this.matrixWorld),
 Su.copy(e.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld), ss.setFromMatrixPosition(this.modelViewMatrix),
 e.camera.isPerspectiveCamera && this.material.sizeAttenuation === false && is.multiplyScalar(-ss.z);
    let n = this.material.rotation, s, r;
    n !== 0 && (r = Math.cos(n), s = Math.sin(n));
    let a = this.center;
    yo(xo.set(-0.5, -0.5, 0), ss, a, is, s, r), yo(Qs.set(0.5, -0.5, 0), ss, a, is, s, r), yo(_o.set(0.5, 0.5, 0), ss, a, is, s, r), Th.set(0,
 0), Xl.set(1, 0), Eh.set(1, 1);
    let o = e.ray.intersectTriangle(xo, Qs, _o, false, $s);
    if (o === null && (yo(Qs.set(-0.5, 0.5, 0), ss, a, is, s, r), Xl.set(0, 1), o = e.ray.intersectTriangle(xo, _o, Qs, false, $s), o === null)) return;
    let l = e.ray.origin.distanceTo($s);
    l < e.near || l > e.far || t.push({ distance: l, point: $s.clone(), uv: On.getInterpolation($s, xo, Qs, _o, Th, Xl, Eh, new oe()), face: null,
 object: this });
  }
  copy(e, t) {
    return super.copy(e, t), e.center !== void 0 && this.center.copy(e.center), this.material = e.material, this;
  }
};
function yo(i28, e, t, n, s, r) {
  rs.subVectors(i28, t).addScalar(0.5).multiply(n), s !== void 0 ? (Ks.x = r * rs.x - s * rs.y, Ks.y = s * rs.x + r * rs.y) : Ks.copy(rs), i28.copy(e),
 i28.x += Ks.x, i28.y += Ks.y, i28.applyMatrix4(Su);
}
var ko = class extends Vt {
  constructor(e = null, t = 1, n = 1, s, r, a, o, l, c = Xt, u = Xt, h, d) {
    super(null, a, o, l, c, u, s, r, h, d), this.isDataTexture = true, this.image = { data: e, width: t, height: n }, this.generateMipmaps = false,
 this.flipY = false, this.unpackAlignment = 1;
  }
};
var yr = class extends Lt {
  constructor(e, t, n, s = 1) {
    super(e, t, n), this.isInstancedBufferAttribute = true, this.meshPerAttribute = s;
  }
  copy(e) {
    return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = true, e;
  }
}, os = new lt(), Ah = new lt(), vo = [], Ch = new En(), rf = new lt(), js = new Ze(), er = new Vn(), Tt = class extends Ze {
  constructor(e, t, n) {
    super(e, t), this.isInstancedMesh = true, this.instanceMatrix = new yr(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null,
 this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < n; s++) this.setMatrixAt(s, rf);
  }
  computeBoundingBox() {
    let e = this.geometry, t = this.count;
    this.boundingBox === null && (this.boundingBox = new En()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < t; n++) this.getMatrixAt(n, os), Ch.copy(e.boundingBox).applyMatrix4(os), this.boundingBox.union(Ch);
  }
  computeBoundingSphere() {
    let e = this.geometry, t = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Vn()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < t; n++) this.getMatrixAt(n, os), er.copy(e.boundingSphere).applyMatrix4(os), this.boundingSphere.union(er);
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
    let n = t.morphTargetInfluences, s = this.morphTexture.source.data.data, r = n.length + 1, a = e * r + 1;
    for (let o = 0; o < n.length; o++) n[o] = s[a + o];
  }
  raycast(e, t) {
    let n = this.matrixWorld, s = this.count;
    if (js.geometry = this.geometry, js.material = this.material, js.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(),
 er.copy(this.boundingSphere), er.applyMatrix4(n), e.ray.intersectsSphere(er) !== false)) for (let r = 0; r < s; r++) {
      this.getMatrixAt(r, os), Ah.multiplyMatrices(n, os), js.matrixWorld = Ah, js.raycast(e, vo);
      for (let a = 0, o = vo.length; a < o; a++) {
        let l = vo[a];
        l.instanceId = r, l.object = this, t.push(l);
      }
      vo.length = 0;
    }
  }
  setColorAt(e, t) {
    this.instanceColor === null && (this.instanceColor = new yr(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array,
 e * 3);
  }
  setMatrixAt(e, t) {
    t.toArray(this.instanceMatrix.array, e * 16);
  }
  setMorphAt(e, t) {
    let n = t.morphTargetInfluences, s = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new ko(new Float32Array(s * this.count), s, this.count, Aa, bn));
    let r = this.morphTexture.source.data.data, a = 0;
    for (let c = 0; c < n.length; c++) a += n[c];
    let o = this.geometry.morphTargetsRelative ? 1 : 1 - a, l = s * e;
    r[l] = o, r.set(n, l + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
  }
}, Yl = new F(), of = new F(), af = new Je(), on = class {
  constructor(e = new F(1, 0, 0), t = 0) {
    this.isPlane = true, this.normal = e, this.constant = t;
  }
  set(e, t) {
    return this.normal.copy(e), this.constant = t, this;
  }
  setComponents(e, t, n, s) {
    return this.normal.set(e, t, n), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(e, t) {
    return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
  }
  setFromCoplanarPoints(e, t, n) {
    let s = Yl.subVectors(n, t).cross(of.subVectors(e, t)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, e), this;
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
    let n = e.delta(Yl), s = this.normal.dot(n);
    if (s === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
    let r = -(e.start.dot(this.normal) + this.constant) / s;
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
    let n = t || af.getNormalMatrix(e), s = this.coplanarPoint(Yl).applyMatrix4(e), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -s.dot(r), this;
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
}, gi = new Vn(), lf = new oe(0.5, 0.5), Mo = new F(), ms = class {
  constructor(e = new on(), t = new on(), n = new on(), s = new on(), r = new on(), a = new on()) {
    this.planes = [e, t, n, s, r, a];
  }
  set(e, t, n, s, r, a) {
    let o = this.planes;
    return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(s), o[4].copy(r), o[5].copy(a), this;
  }
  copy(e) {
    let t = this.planes;
    for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
    return this;
  }
  setFromProjectionMatrix(e, t = gn, n = false) {
    let s = this.planes, r = e.elements, a = r[0], o = r[1], l = r[2], c = r[3], u = r[4], h = r[5], d = r[6], f = r[7], p = r[8], x = r[9],
 g = r[10], m = r[11], S = r[12], b = r[13], v = r[14], P = r[15];
    if (s[0].setComponents(c - a, f - u, m - p, P - S).normalize(), s[1].setComponents(c + a, f + u, m + p, P + S).normalize(), s[2].setComponents(c + o,
 f + h, m + x, P + b).normalize(), s[3].setComponents(c - o, f - h, m - x, P - b).normalize(), n) s[4].setComponents(l, d, g, v).normalize(),
 s[5].setComponents(c - l, f - d, m - g, P - v).normalize();
    else if (s[4].setComponents(c - l, f - d, m - g, P - v).normalize(), t === gn) s[5].setComponents(c + l, f + d, m + g, P + v).normalize();
    else if (t === lr) s[5].setComponents(l, d, g, v).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
    return this;
  }
  intersectsObject(e) {
    if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
    else {
      let t = e.geometry;
      t.boundingSphere === null && t.computeBoundingSphere(), gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
    }
    return this.intersectsSphere(gi);
  }
  intersectsSprite(e) {
    gi.center.set(0, 0, 0);
    let t = lf.distanceTo(e.center);
    return gi.radius = 0.7071067811865476 + t, gi.applyMatrix4(e.matrixWorld), this.intersectsSphere(gi);
  }
  intersectsSphere(e) {
    let t = this.planes, n = e.center, s = -e.radius;
    for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(n) < s) return false;
    return true;
  }
  intersectsBox(e) {
    let t = this.planes;
    for (let n = 0; n < 6; n++) {
      let s = t[n];
      if (Mo.x = s.normal.x > 0 ? e.max.x : e.min.x, Mo.y = s.normal.y > 0 ? e.max.y : e.min.y, Mo.z = s.normal.z > 0 ? e.max.z : e.min.z, s.distanceToPoint(Mo) < 0) return false;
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
var gs = class extends yn {
  constructor(e) {
    super(), this.isLineBasicMaterial = true, this.type = "LineBasicMaterial", this.color = new Fe(16777215), this.map = null, this.linewidth = 1,
 this.linecap = "round", this.linejoin = "round", this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin,
 this.fog = e.fog, this;
  }
}, Go = new F(), Vo = new F(), Rh = new lt(), tr = new us(), So = new Vn(), ql = new F(), Ph = new F(), vr = class extends gt {
  constructor(e = new Mt(), t = new gs()) {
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
      for (let s = 1, r = t.count; s < r; s++) Go.fromBufferAttribute(t, s - 1), Vo.fromBufferAttribute(t, s), n[s] = n[s - 1], n[s] += Go.distanceTo(Vo);
      e.setAttribute("lineDistance", new it(n, 1));
    } else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
    return this;
  }
  raycast(e, t) {
    let n = this.geometry, s = this.matrixWorld, r = e.params.Line.threshold, a = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), So.copy(n.boundingSphere), So.applyMatrix4(s), So.radius += r, e.ray.intersectsSphere(So) === false) return;
    Rh.copy(s).invert(), tr.copy(e.ray).applyMatrix4(Rh);
    let o = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), l = o * o, c = this.isLineSegments ? 2 : 1, u = n.index, d = n.attributes.position;
    if (u !== null) {
      let f = Math.max(0, a.start), p = Math.min(u.count, a.start + a.count);
      for (let x = f, g = p - 1; x < g; x += c) {
        let m = u.getX(x), S = u.getX(x + 1), b = bo(this, e, tr, l, m, S, x);
        b && t.push(b);
      }
      if (this.isLineLoop) {
        let x = u.getX(p - 1), g = u.getX(f), m = bo(this, e, tr, l, x, g, p - 1);
        m && t.push(m);
      }
    } else {
      let f = Math.max(0, a.start), p = Math.min(d.count, a.start + a.count);
      for (let x = f, g = p - 1; x < g; x += c) {
        let m = bo(this, e, tr, l, x, x + 1, x);
        m && t.push(m);
      }
      if (this.isLineLoop) {
        let x = bo(this, e, tr, l, p - 1, f, p - 1);
        x && t.push(x);
      }
    }
  }
  updateMorphTargets() {
    let t = this.geometry.morphAttributes, n = Object.keys(t);
    if (n.length > 0) {
      let s = t[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          let o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
};
function bo(i28, e, t, n, s, r, a) {
  let o = i28.geometry.attributes.position;
  if (Go.fromBufferAttribute(o, s), Vo.fromBufferAttribute(o, r), t.distanceSqToSegment(Go, Vo, ql, Ph) > n) return;
  ql.applyMatrix4(i28.matrixWorld);
  let c = e.ray.origin.distanceTo(ql);
  if (!(c < e.near || c > e.far)) return { distance: c, point: Ph.clone().applyMatrix4(i28.matrixWorld), index: a, face: null, faceIndex: null,
 barycoord: null, object: i28 };
}
var bi = class extends Vt {
  constructor(e, t, n, s, r, a, o, l, c) {
    super(e, t, n, s, r, a, o, l, c), this.isCanvasTexture = true, this.needsUpdate = true;
  }
}, Mr = class extends Vt {
  constructor(e, t, n = li, s, r, a, o = Xt, l = Xt, c, u = ls, h = 1) {
    if (u !== ls && u !== As) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    let d = { width: e, height: t, depth: h };
    super(d, s, r, a, o, l, u, n, c), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(e) {
    return super.copy(e), this.source = new hs(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return this.compareFunction !== null && (t.compareFunction = this.compareFunction), t;
  }
}, Sr = class extends Vt {
  constructor(e = null) {
    super(), this.sourceTexture = e, this.isExternalTexture = true;
  }
  copy(e) {
    return super.copy(e), this.sourceTexture = e.sourceTexture, this;
  }
};
var Ht = class i14 extends Mt {
  constructor(e = 1, t = 1, n = 1, s = 32, r = 1, a = false, o = 0, l = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: e, radiusBottom: t, height: n, radialSegments: s, heightSegments: r,
 openEnded: a, thetaStart: o, thetaLength: l };
    let c = this;
    s = Math.floor(s), r = Math.floor(r);
    let u = [], h = [], d = [], f = [], p = 0, x = [], g = n / 2, m = 0;
    S(), a === false && (e > 0 && b(true), t > 0 && b(false)), this.setIndex(u), this.setAttribute("position", new it(h, 3)), this.setAttribute("normal",
 new it(d, 3)), this.setAttribute("uv", new it(f, 2));
    function S() {
      let v = new F(), P = new F(), A = 0, R = (t - e) / n;
      for (let L = 0; L <= r; L++) {
        let T = [], w = L / r, U = w * (t - e) + e;
        for (let B = 0; B <= s; B++) {
          let V = B / s, H = V * l + o, Z = Math.sin(H), Y = Math.cos(H);
          P.x = U * Z, P.y = -w * n + g, P.z = U * Y, h.push(P.x, P.y, P.z), v.set(Z, R, Y).normalize(), d.push(v.x, v.y, v.z), f.push(V, 1 - w),
 T.push(p++);
        }
        x.push(T);
      }
      for (let L = 0; L < s; L++) for (let T = 0; T < r; T++) {
        let w = x[T][L], U = x[T + 1][L], B = x[T + 1][L + 1], V = x[T][L + 1];
        (e > 0 || T !== 0) && (u.push(w, U, V), A += 3), (t > 0 || T !== r - 1) && (u.push(U, B, V), A += 3);
      }
      c.addGroup(m, A, 0), m += A;
    }
    function b(v) {
      let P = p, A = new oe(), R = new F(), L = 0, T = v === true ? e : t, w = v === true ? 1 : -1;
      for (let B = 1; B <= s; B++) h.push(0, g * w, 0), d.push(0, w, 0), f.push(0.5, 0.5), p++;
      let U = p;
      for (let B = 0; B <= s; B++) {
        let H = B / s * l + o, Z = Math.cos(H), Y = Math.sin(H);
        R.x = T * Y, R.y = g * w, R.z = T * Z, h.push(R.x, R.y, R.z), d.push(0, w, 0), A.x = Z * 0.5 + 0.5, A.y = Y * 0.5 * w + 0.5, f.push(A.x,
 A.y), p++;
      }
      for (let B = 0; B < s; B++) {
        let V = P + B, H = U + B;
        v === true ? u.push(H, H + 1, V) : u.push(H + 1, H, V), L += 3;
      }
      c.addGroup(m, L, v === true ? 1 : 2), m += L;
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i14(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}, An = class i15 extends Ht {
  constructor(e = 1, t = 1, n = 32, s = 1, r = false, a = 0, o = Math.PI * 2) {
    super(0, e, t, n, s, r, a, o), this.type = "ConeGeometry", this.parameters = { radius: e, height: t, radialSegments: n, heightSegments: s,
 openEnded: r, thetaStart: a, thetaLength: o };
  }
  static fromJSON(e) {
    return new i15(e.radius, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
  }
}, xs = class i16 extends Mt {
  constructor(e = [], t = [], n = 1, s = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: e, indices: t, radius: n, detail: s };
    let r = [], a = [];
    o(s), c(n), u(), this.setAttribute("position", new it(r, 3)), this.setAttribute("normal", new it(r.slice(), 3)), this.setAttribute("uv",
 new it(a, 2)), s === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function o(S) {
      let b = new F(), v = new F(), P = new F();
      for (let A = 0; A < t.length; A += 3) f(t[A + 0], b), f(t[A + 1], v), f(t[A + 2], P), l(b, v, P, S);
    }
    function l(S, b, v, P) {
      let A = P + 1, R = [];
      for (let L = 0; L <= A; L++) {
        R[L] = [];
        let T = S.clone().lerp(v, L / A), w = b.clone().lerp(v, L / A), U = A - L;
        for (let B = 0; B <= U; B++) B === 0 && L === A ? R[L][B] = T : R[L][B] = T.clone().lerp(w, B / U);
      }
      for (let L = 0; L < A; L++) for (let T = 0; T < 2 * (A - L) - 1; T++) {
        let w = Math.floor(T / 2);
        T % 2 === 0 ? (d(R[L][w + 1]), d(R[L + 1][w]), d(R[L][w])) : (d(R[L][w + 1]), d(R[L + 1][w + 1]), d(R[L + 1][w]));
      }
    }
    function c(S) {
      let b = new F();
      for (let v = 0; v < r.length; v += 3) b.x = r[v + 0], b.y = r[v + 1], b.z = r[v + 2], b.normalize().multiplyScalar(S), r[v + 0] = b.x,
 r[v + 1] = b.y, r[v + 2] = b.z;
    }
    function u() {
      let S = new F();
      for (let b = 0; b < r.length; b += 3) {
        S.x = r[b + 0], S.y = r[b + 1], S.z = r[b + 2];
        let v = g(S) / 2 / Math.PI + 0.5, P = m(S) / Math.PI + 0.5;
        a.push(v, 1 - P);
      }
      p(), h();
    }
    function h() {
      for (let S = 0; S < a.length; S += 6) {
        let b = a[S + 0], v = a[S + 2], P = a[S + 4], A = Math.max(b, v, P), R = Math.min(b, v, P);
        A > 0.9 && R < 0.1 && (b < 0.2 && (a[S + 0] += 1), v < 0.2 && (a[S + 2] += 1), P < 0.2 && (a[S + 4] += 1));
      }
    }
    function d(S) {
      r.push(S.x, S.y, S.z);
    }
    function f(S, b) {
      let v = S * 3;
      b.x = e[v + 0], b.y = e[v + 1], b.z = e[v + 2];
    }
    function p() {
      let S = new F(), b = new F(), v = new F(), P = new F(), A = new oe(), R = new oe(), L = new oe();
      for (let T = 0, w = 0; T < r.length; T += 9, w += 6) {
        S.set(r[T + 0], r[T + 1], r[T + 2]), b.set(r[T + 3], r[T + 4], r[T + 5]), v.set(r[T + 6], r[T + 7], r[T + 8]), A.set(a[w + 0], a[w + 1]),
 R.set(a[w + 2], a[w + 3]), L.set(a[w + 4], a[w + 5]), P.copy(S).add(b).add(v).divideScalar(3);
        let U = g(P);
        x(A, w + 0, S, U), x(R, w + 2, b, U), x(L, w + 4, v, U);
      }
    }
    function x(S, b, v, P) {
      P < 0 && S.x === 1 && (a[b] = S.x - 1), v.x === 0 && v.z === 0 && (a[b] = P / 2 / Math.PI + 0.5);
    }
    function g(S) {
      return Math.atan2(S.z, -S.x);
    }
    function m(S) {
      return Math.atan2(-S.y, Math.sqrt(S.x * S.x + S.z * S.z));
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i16(e.vertices, e.indices, e.radius, e.details);
  }
}, ni = class i17 extends xs {
  constructor(e = 1, t = 0) {
    let n = (1 + Math.sqrt(5)) / 2, s = 1 / n, r = [-1, -1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1, 0, -s,
 -n, 0, -s, n, 0, s, -n, 0, s, n, -s, -n, 0, -s, n, 0, s, -n, 0, s, n, 0, -n, 0, -s, n, 0, -s, -n, 0, s, n, 0, s], a = [3, 11, 7, 3, 7, 15, 3,
 15, 13, 7, 19, 17, 7, 17, 6, 7, 6, 15, 17, 4, 8, 17, 8, 10, 17, 10, 6, 8, 0, 16, 8, 16, 2, 8, 2, 10, 0, 12, 1, 0, 1, 18, 0, 18, 16, 6, 10, 2,
 6, 2, 13, 6, 13, 15, 2, 16, 18, 2, 18, 3, 2, 3, 13, 18, 1, 9, 18, 9, 11, 18, 11, 3, 4, 14, 12, 4, 12, 0, 4, 0, 8, 11, 9, 5, 11, 5, 19, 11, 19,
 7, 19, 5, 14, 19, 14, 4, 19, 4, 17, 1, 12, 14, 1, 14, 5, 1, 5, 9];
    super(r, a, e, t), this.type = "DodecahedronGeometry", this.parameters = { radius: e, detail: t };
  }
  static fromJSON(e) {
    return new i17(e.radius, e.detail);
  }
};
var Qt = class {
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
    let t = [], n, s = this.getPoint(0), r = 0;
    t.push(0);
    for (let a = 1; a <= e; a++) n = this.getPoint(a / e), r += n.distanceTo(s), t.push(r), s = n;
    return this.cacheArcLengths = t, t;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(e, t = null) {
    let n = this.getLengths(), s = 0, r = n.length, a;
    t ? a = t : a = e * n[r - 1];
    let o = 0, l = r - 1, c;
    for (; o <= l; ) if (s = Math.floor(o + (l - o) / 2), c = n[s] - a, c < 0) o = s + 1;
    else if (c > 0) l = s - 1;
    else {
      l = s;
      break;
    }
    if (s = l, n[s] === a) return s / (r - 1);
    let u = n[s], d = n[s + 1] - u, f = (a - u) / d;
    return (s + f) / (r - 1);
  }
  getTangent(e, t) {
    let s = e - 1e-4, r = e + 1e-4;
    s < 0 && (s = 0), r > 1 && (r = 1);
    let a = this.getPoint(s), o = this.getPoint(r), l = t || (a.isVector2 ? new oe() : new F());
    return l.copy(o).sub(a).normalize(), l;
  }
  getTangentAt(e, t) {
    let n = this.getUtoTmapping(e);
    return this.getTangent(n, t);
  }
  computeFrenetFrames(e, t = false) {
    let n = new F(), s = [], r = [], a = [], o = new F(), l = new lt();
    for (let f = 0; f <= e; f++) {
      let p = f / e;
      s[f] = this.getTangentAt(p, new F());
    }
    r[0] = new F(), a[0] = new F();
    let c = Number.MAX_VALUE, u = Math.abs(s[0].x), h = Math.abs(s[0].y), d = Math.abs(s[0].z);
    u <= c && (c = u, n.set(1, 0, 0)), h <= c && (c = h, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), o.crossVectors(s[0], n).normalize(), r[0].crossVectors(s[0],
 o), a[0].crossVectors(s[0], r[0]);
    for (let f = 1; f <= e; f++) {
      if (r[f] = r[f - 1].clone(), a[f] = a[f - 1].clone(), o.crossVectors(s[f - 1], s[f]), o.length() > Number.EPSILON) {
        o.normalize();
        let p = Math.acos(et(s[f - 1].dot(s[f]), -1, 1));
        r[f].applyMatrix4(l.makeRotationAxis(o, p));
      }
      a[f].crossVectors(s[f], r[f]);
    }
    if (t === true) {
      let f = Math.acos(et(r[0].dot(r[e]), -1, 1));
      f /= e, s[0].dot(o.crossVectors(r[0], r[e])) > 0 && (f = -f);
      for (let p = 1; p <= e; p++) r[p].applyMatrix4(l.makeRotationAxis(s[p], f * p)), a[p].crossVectors(s[p], r[p]);
    }
    return { tangents: s, normals: r, binormals: a };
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
}, _s = class extends Qt {
  constructor(e = 0, t = 0, n = 1, s = 1, r = 0, a = Math.PI * 2, o = false, l = 0) {
    super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = n, this.yRadius = s, this.aStartAngle = r,
 this.aEndAngle = a, this.aClockwise = o, this.aRotation = l;
  }
  getPoint(e, t = new oe()) {
    let n = t, s = Math.PI * 2, r = this.aEndAngle - this.aStartAngle, a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += s;
    for (; r > s; ) r -= s;
    r < Number.EPSILON && (a ? r = 0 : r = s), this.aClockwise === true && !a && (r === s ? r = -s : r = r - s);
    let o = this.aStartAngle + e * r, l = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      let u = Math.cos(this.aRotation), h = Math.sin(this.aRotation), d = l - this.aX, f = c - this.aY;
      l = d * u - f * h + this.aX, c = d * h + f * u + this.aY;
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
}, Ho = class extends _s {
  constructor(e, t, n, s, r, a) {
    super(e, t, n, n, s, r, a), this.isArcCurve = true, this.type = "ArcCurve";
  }
};
function Cc() {
  let i28 = 0, e = 0, t = 0, n = 0;
  function s(r, a, o, l) {
    i28 = r, e = o, t = -3 * r + 3 * a - 2 * o - l, n = 2 * r - 2 * a + o + l;
  }
  return { initCatmullRom: function(r, a, o, l, c) {
    s(a, o, c * (o - r), c * (l - a));
  }, initNonuniformCatmullRom: function(r, a, o, l, c, u, h) {
    let d = (a - r) / c - (o - r) / (c + u) + (o - a) / u, f = (o - a) / u - (l - a) / (u + h) + (l - o) / h;
    d *= u, f *= u, s(a, o, d, f);
  }, calc: function(r) {
    let a = r * r, o = a * r;
    return i28 + e * r + t * a + n * o;
  } };
}
var wo = new F(), Zl = new Cc(), Jl = new Cc(), $l = new Cc(), Wo = class extends Qt {
  constructor(e = [], t = false, n = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = n, this.tension = s;
  }
  getPoint(e, t = new F()) {
    let n = t, s = this.points, r = s.length, a = (r - (this.closed ? 0 : 1)) * e, o = Math.floor(a), l = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : l === 0 && o === r - 1 && (o = r - 2, l = 1);
    let c, u;
    this.closed || o > 0 ? c = s[(o - 1) % r] : (wo.subVectors(s[0], s[1]).add(s[0]), c = wo);
    let h = s[o % r], d = s[(o + 1) % r];
    if (this.closed || o + 2 < r ? u = s[(o + 2) % r] : (wo.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), u = wo), this.curveType === "centripetal" || this.curveType === "chordal") {

      let f = this.curveType === "chordal" ? 0.5 : 0.25, p = Math.pow(c.distanceToSquared(h), f), x = Math.pow(h.distanceToSquared(d), f), g = Math.pow(d.distanceToSquared(u),
 f);
      x < 1e-4 && (x = 1), p < 1e-4 && (p = x), g < 1e-4 && (g = x), Zl.initNonuniformCatmullRom(c.x, h.x, d.x, u.x, p, x, g), Jl.initNonuniformCatmullRom(c.y,
 h.y, d.y, u.y, p, x, g), $l.initNonuniformCatmullRom(c.z, h.z, d.z, u.z, p, x, g);
    } else this.curveType === "catmullrom" && (Zl.initCatmullRom(c.x, h.x, d.x, u.x, this.tension), Jl.initCatmullRom(c.y, h.y, d.y, u.y, this.tension),
 $l.initCatmullRom(c.z, h.z, d.z, u.z, this.tension));
    return n.set(Zl.calc(l), Jl.calc(l), $l.calc(l)), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let s = e.points[t];
      this.points.push(s.clone());
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
  toJSON() {
    let e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      let s = this.points[t];
      e.points.push(s.toArray());
    }
    return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let s = e.points[t];
      this.points.push(new F().fromArray(s));
    }
    return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
  }
};
function Ih(i28, e, t, n, s) {
  let r = (n - e) * 0.5, a = (s - t) * 0.5, o = i28 * i28, l = i28 * o;
  return (2 * t - 2 * n + r + a) * l + (-3 * t + 3 * n - 2 * r - a) * o + r * i28 + t;
}
function cf(i28, e) {
  let t = 1 - i28;
  return t * t * e;
}
function hf(i28, e) {
  return 2 * (1 - i28) * i28 * e;
}
function uf(i28, e) {
  return i28 * i28 * e;
}
function sr(i28, e, t, n) {
  return cf(i28, e) + hf(i28, t) + uf(i28, n);
}
function df(i28, e) {
  let t = 1 - i28;
  return t * t * t * e;
}
function ff(i28, e) {
  let t = 1 - i28;
  return 3 * t * t * i28 * e;
}
function pf(i28, e) {
  return 3 * (1 - i28) * i28 * i28 * e;
}
function mf(i28, e) {
  return i28 * i28 * i28 * e;
}
function rr(i28, e, t, n, s) {
  return df(i28, e) + ff(i28, t) + pf(i28, n) + mf(i28, s);
}
var br = class extends Qt {
  constructor(e = new oe(), t = new oe(), n = new oe(), s = new oe()) {
    super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = s;
  }
  getPoint(e, t = new oe()) {
    let n = t, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(rr(e, s.x, r.x, a.x, o.x), rr(e, s.y, r.y, a.y, o.y)), n;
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
}, Xo = class extends Qt {
  constructor(e = new F(), t = new F(), n = new F(), s = new F()) {
    super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = s;
  }
  getPoint(e, t = new F()) {
    let n = t, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(rr(e, s.x, r.x, a.x, o.x), rr(e, s.y, r.y, a.y, o.y), rr(e, s.z, r.z, a.z, o.z)), n;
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
}, wr = class extends Qt {
  constructor(e = new oe(), t = new oe()) {
    super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new oe()) {
    let n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new oe()) {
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
}, ys = class extends Qt {
  constructor(e = new F(), t = new F()) {
    super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = e, this.v2 = t;
  }
  getPoint(e, t = new F()) {
    let n = t;
    return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
  }
  getPointAt(e, t) {
    return this.getPoint(e, t);
  }
  getTangent(e, t = new F()) {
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
}, Tr = class extends Qt {
  constructor(e = new oe(), t = new oe(), n = new oe()) {
    super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  getPoint(e, t = new oe()) {
    let n = t, s = this.v0, r = this.v1, a = this.v2;
    return n.set(sr(e, s.x, r.x, a.x), sr(e, s.y, r.y, a.y)), n;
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
}, Er = class extends Qt {
  constructor(e = new F(), t = new F(), n = new F()) {
    super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n;
  }
  getPoint(e, t = new F()) {
    let n = t, s = this.v0, r = this.v1, a = this.v2;
    return n.set(sr(e, s.x, r.x, a.x), sr(e, s.y, r.y, a.y), sr(e, s.z, r.z, a.z)), n;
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
}, Ar = class extends Qt {
  constructor(e = []) {
    super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = e;
  }
  getPoint(e, t = new oe()) {
    let n = t, s = this.points, r = (s.length - 1) * e, a = Math.floor(r), o = r - a, l = s[a === 0 ? a : a - 1], c = s[a], u = s[a > s.length - 2 ? s.length - 1 : a + 1],
 h = s[a > s.length - 3 ? s.length - 1 : a + 2];
    return n.set(Ih(o, l.x, c.x, u.x, h.x), Ih(o, l.y, c.y, u.y, h.y)), n;
  }
  copy(e) {
    super.copy(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let s = e.points[t];
      this.points.push(s.clone());
    }
    return this;
  }
  toJSON() {
    let e = super.toJSON();
    e.points = [];
    for (let t = 0, n = this.points.length; t < n; t++) {
      let s = this.points[t];
      e.points.push(s.toArray());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.points = [];
    for (let t = 0, n = e.points.length; t < n; t++) {
      let s = e.points[t];
      this.points.push(new oe().fromArray(s));
    }
    return this;
  }
}, Yo = Object.freeze({ __proto__: null, ArcCurve: Ho, CatmullRomCurve3: Wo, CubicBezierCurve: br, CubicBezierCurve3: Xo, EllipseCurve: _s, LineCurve: wr,
 LineCurve3: ys, QuadraticBezierCurve: Tr, QuadraticBezierCurve3: Er, SplineCurve: Ar }), qo = class extends Qt {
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
      this.curves.push(new Yo[n](t, e));
    }
    return this;
  }
  getPoint(e, t) {
    let n = e * this.getLength(), s = this.getCurveLengths(), r = 0;
    for (; r < s.length; ) {
      if (s[r] >= n) {
        let a = s[r] - n, o = this.curves[r], l = o.getLength(), c = l === 0 ? 0 : 1 - a / l;
        return o.getPointAt(c, t);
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
    for (let n = 0, s = this.curves.length; n < s; n++) t += this.curves[n].getLength(), e.push(t);
    return this.cacheLengths = e, e;
  }
  getSpacedPoints(e = 40) {
    let t = [];
    for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
    return this.autoClose && t.push(t[0]), t;
  }
  getPoints(e = 12) {
    let t = [], n;
    for (let s = 0, r = this.curves; s < r.length; s++) {
      let a = r[s], o = a.isEllipseCurve ? e * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? e * a.points.length : e, l = a.getPoints(o);
      for (let c = 0; c < l.length; c++) {
        let u = l[c];
        n && n.equals(u) || (t.push(u), n = u);
      }
    }
    return this.autoClose && t.length > 1 && !t[t.length - 1].equals(t[0]) && t.push(t[0]), t;
  }
  copy(e) {
    super.copy(e), this.curves = [];
    for (let t = 0, n = e.curves.length; t < n; t++) {
      let s = e.curves[t];
      this.curves.push(s.clone());
    }
    return this.autoClose = e.autoClose, this;
  }
  toJSON() {
    let e = super.toJSON();
    e.autoClose = this.autoClose, e.curves = [];
    for (let t = 0, n = this.curves.length; t < n; t++) {
      let s = this.curves[t];
      e.curves.push(s.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.autoClose = e.autoClose, this.curves = [];
    for (let t = 0, n = e.curves.length; t < n; t++) {
      let s = e.curves[t];
      this.curves.push(new Yo[s.type]().fromJSON(s));
    }
    return this;
  }
}, ii = class extends qo {
  constructor(e) {
    super(), this.type = "Path", this.currentPoint = new oe(), e && this.setFromPoints(e);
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
    let n = new wr(this.currentPoint.clone(), new oe(e, t));
    return this.curves.push(n), this.currentPoint.set(e, t), this;
  }
  quadraticCurveTo(e, t, n, s) {
    let r = new Tr(this.currentPoint.clone(), new oe(e, t), new oe(n, s));
    return this.curves.push(r), this.currentPoint.set(n, s), this;
  }
  bezierCurveTo(e, t, n, s, r, a) {
    let o = new br(this.currentPoint.clone(), new oe(e, t), new oe(n, s), new oe(r, a));
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(e) {
    let t = [this.currentPoint.clone()].concat(e), n = new Ar(t);
    return this.curves.push(n), this.currentPoint.copy(e[e.length - 1]), this;
  }
  arc(e, t, n, s, r, a) {
    let o = this.currentPoint.x, l = this.currentPoint.y;
    return this.absarc(e + o, t + l, n, s, r, a), this;
  }
  absarc(e, t, n, s, r, a) {
    return this.absellipse(e, t, n, n, s, r, a), this;
  }
  ellipse(e, t, n, s, r, a, o, l) {
    let c = this.currentPoint.x, u = this.currentPoint.y;
    return this.absellipse(e + c, t + u, n, s, r, a, o, l), this;
  }
  absellipse(e, t, n, s, r, a, o, l) {
    let c = new _s(e, t, n, s, r, a, o, l);
    if (this.curves.length > 0) {
      let h = c.getPoint(0);
      h.equals(this.currentPoint) || this.lineTo(h.x, h.y);
    }
    this.curves.push(c);
    let u = c.getPoint(1);
    return this.currentPoint.copy(u), this;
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
}, wi = class extends ii {
  constructor(e) {
    super(e), this.uuid = Bn(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(e) {
    let t = [];
    for (let n = 0, s = this.holes.length; n < s; n++) t[n] = this.holes[n].getPoints(e);
    return t;
  }
  extractPoints(e) {
    return { shape: this.getPoints(e), holes: this.getPointsHoles(e) };
  }
  copy(e) {
    super.copy(e), this.holes = [];
    for (let t = 0, n = e.holes.length; t < n; t++) {
      let s = e.holes[t];
      this.holes.push(s.clone());
    }
    return this;
  }
  toJSON() {
    let e = super.toJSON();
    e.uuid = this.uuid, e.holes = [];
    for (let t = 0, n = this.holes.length; t < n; t++) {
      let s = this.holes[t];
      e.holes.push(s.toJSON());
    }
    return e;
  }
  fromJSON(e) {
    super.fromJSON(e), this.uuid = e.uuid, this.holes = [];
    for (let t = 0, n = e.holes.length; t < n; t++) {
      let s = e.holes[t];
      this.holes.push(new ii().fromJSON(s));
    }
    return this;
  }
};
function gf(i28, e, t = 2) {
  let n = e && e.length, s = n ? e[0] * t : i28.length, r = bu(i28, 0, s, t, true), a = [];
  if (!r || r.next === r.prev) return a;
  let o, l, c;
  if (n && (r = Mf(i28, e, r, t)), i28.length > 80 * t) {
    o = 1 / 0, l = 1 / 0;
    let u = -1 / 0, h = -1 / 0;
    for (let d = t; d < s; d += t) {
      let f = i28[d], p = i28[d + 1];
      f < o && (o = f), p < l && (l = p), f > u && (u = f), p > h && (h = p);
    }
    c = Math.max(u - o, h - l), c = c !== 0 ? 32767 / c : 0;
  }
  return Cr(r, a, t, o, l, c, 0), a;
}
function bu(i28, e, t, n, s) {
  let r;
  if (s === Df(i28, e, t, n) > 0) for (let a = e; a < t; a += n) r = Dh(a / n | 0, i28[a], i28[a + 1], r);
  else for (let a = t - n; a >= e; a -= n) r = Dh(a / n | 0, i28[a], i28[a + 1], r);
  return r && vs(r, r.next) && (Pr(r), r = r.next), r;
}
function Ti(i28, e) {
  if (!i28) return i28;
  e || (e = i28);
  let t = i28, n;
  do
    if (n = false, !t.steiner && (vs(t, t.next) || yt(t.prev, t, t.next) === 0)) {
      if (Pr(t), t = e = t.prev, t === t.next) break;
      n = true;
    } else t = t.next;
  while (n || t !== e);
  return e;
}
function Cr(i28, e, t, n, s, r, a) {
  if (!i28) return;
  !a && r && Ef(i28, n, s, r);
  let o = i28;
  for (; i28.prev !== i28.next; ) {
    let l = i28.prev, c = i28.next;
    if (r ? _f(i28, n, s, r) : xf(i28)) {
      e.push(l.i, i28.i, c.i), Pr(i28), i28 = c.next, o = c.next;
      continue;
    }
    if (i28 = c, i28 === o) {
      a ? a === 1 ? (i28 = yf(Ti(i28), e), Cr(i28, e, t, n, s, r, 2)) : a === 2 && vf(i28, e, t, n, s, r) : Cr(Ti(i28), e, t, n, s, r, 1);
      break;
    }
  }
}
function xf(i28) {
  let e = i28.prev, t = i28, n = i28.next;
  if (yt(e, t, n) >= 0) return false;
  let s = e.x, r = t.x, a = n.x, o = e.y, l = t.y, c = n.y, u = Math.min(s, r, a), h = Math.min(o, l, c), d = Math.max(s, r, a), f = Math.max(o,
 l, c), p = n.next;
  for (; p !== e; ) {
    if (p.x >= u && p.x <= d && p.y >= h && p.y <= f && ir(s, o, r, l, a, c, p.x, p.y) && yt(p.prev, p, p.next) >= 0) return false;
    p = p.next;
  }
  return true;
}
function _f(i28, e, t, n) {
  let s = i28.prev, r = i28, a = i28.next;
  if (yt(s, r, a) >= 0) return false;
  let o = s.x, l = r.x, c = a.x, u = s.y, h = r.y, d = a.y, f = Math.min(o, l, c), p = Math.min(u, h, d), x = Math.max(o, l, c), g = Math.max(u,
 h, d), m = ic(f, p, e, t, n), S = ic(x, g, e, t, n), b = i28.prevZ, v = i28.nextZ;
  for (; b && b.z >= m && v && v.z <= S; ) {
    if (b.x >= f && b.x <= x && b.y >= p && b.y <= g && b !== s && b !== a && ir(o, u, l, h, c, d, b.x, b.y) && yt(b.prev, b, b.next) >= 0 || (b = b.prevZ,
 v.x >= f && v.x <= x && v.y >= p && v.y <= g && v !== s && v !== a && ir(o, u, l, h, c, d, v.x, v.y) && yt(v.prev, v, v.next) >= 0)) return false;
    v = v.nextZ;
  }
  for (; b && b.z >= m; ) {
    if (b.x >= f && b.x <= x && b.y >= p && b.y <= g && b !== s && b !== a && ir(o, u, l, h, c, d, b.x, b.y) && yt(b.prev, b, b.next) >= 0) return false;
    b = b.prevZ;
  }
  for (; v && v.z <= S; ) {
    if (v.x >= f && v.x <= x && v.y >= p && v.y <= g && v !== s && v !== a && ir(o, u, l, h, c, d, v.x, v.y) && yt(v.prev, v, v.next) >= 0) return false;
    v = v.nextZ;
  }
  return true;
}
function yf(i28, e) {
  let t = i28;
  do {
    let n = t.prev, s = t.next.next;
    !vs(n, s) && Tu(n, t, t.next, s) && Rr(n, s) && Rr(s, n) && (e.push(n.i, t.i, s.i), Pr(t), Pr(t.next), t = i28 = s), t = t.next;
  } while (t !== i28);
  return Ti(t);
}
function vf(i28, e, t, n, s, r) {
  let a = i28;
  do {
    let o = a.next.next;
    for (; o !== a.prev; ) {
      if (a.i !== o.i && Rf(a, o)) {
        let l = Eu(a, o);
        a = Ti(a, a.next), l = Ti(l, l.next), Cr(a, e, t, n, s, r, 0), Cr(l, e, t, n, s, r, 0);
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== i28);
}
function Mf(i28, e, t, n) {
  let s = [];
  for (let r = 0, a = e.length; r < a; r++) {
    let o = e[r] * n, l = r < a - 1 ? e[r + 1] * n : i28.length, c = bu(i28, o, l, n, false);
    c === c.next && (c.steiner = true), s.push(Cf(c));
  }
  s.sort(Sf);
  for (let r = 0; r < s.length; r++) t = bf(s[r], t);
  return t;
}
function Sf(i28, e) {
  let t = i28.x - e.x;
  if (t === 0 && (t = i28.y - e.y, t === 0)) {
    let n = (i28.next.y - i28.y) / (i28.next.x - i28.x), s = (e.next.y - e.y) / (e.next.x - e.x);
    t = n - s;
  }
  return t;
}
function bf(i28, e) {
  let t = wf(i28, e);
  if (!t) return e;
  let n = Eu(t, i28);
  return Ti(n, n.next), Ti(t, t.next);
}
function wf(i28, e) {
  let t = e, n = i28.x, s = i28.y, r = -1 / 0, a;
  if (vs(i28, t)) return t;
  do {
    if (vs(i28, t.next)) return t.next;
    if (s <= t.y && s >= t.next.y && t.next.y !== t.y) {
      let h = t.x + (s - t.y) * (t.next.x - t.x) / (t.next.y - t.y);
      if (h <= n && h > r && (r = h, a = t.x < t.next.x ? t : t.next, h === n)) return a;
    }
    t = t.next;
  } while (t !== e);
  if (!a) return null;
  let o = a, l = a.x, c = a.y, u = 1 / 0;
  t = a;
  do {
    if (n >= t.x && t.x >= l && n !== t.x && wu(s < c ? n : r, s, l, c, s < c ? r : n, s, t.x, t.y)) {
      let h = Math.abs(s - t.y) / (n - t.x);
      Rr(t, i28) && (h < u || h === u && (t.x > a.x || t.x === a.x && Tf(a, t))) && (a = t, u = h);
    }
    t = t.next;
  } while (t !== o);
  return a;
}
function Tf(i28, e) {
  return yt(i28.prev, i28, e.prev) < 0 && yt(e.next, i28, i28.next) < 0;
}
function Ef(i28, e, t, n) {
  let s = i28;
  do
    s.z === 0 && (s.z = ic(s.x, s.y, e, t, n)), s.prevZ = s.prev, s.nextZ = s.next, s = s.next;
  while (s !== i28);
  s.prevZ.nextZ = null, s.prevZ = null, Af(s);
}
function Af(i28) {
  let e, t = 1;
  do {
    let n = i28, s;
    i28 = null;
    let r = null;
    for (e = 0; n; ) {
      e++;
      let a = n, o = 0;
      for (let c = 0; c < t && (o++, a = a.nextZ, !!a); c++) ;
      let l = t;
      for (; o > 0 || l > 0 && a; ) o !== 0 && (l === 0 || !a || n.z <= a.z) ? (s = n, n = n.nextZ, o--) : (s = a, a = a.nextZ, l--), r ? r.nextZ = s : i28 = s,
 s.prevZ = r, r = s;
      n = a;
    }
    r.nextZ = null, t *= 2;
  } while (e > 1);
  return i28;
}
function ic(i28, e, t, n, s) {
  return i28 = (i28 - t) * s | 0, e = (e - n) * s | 0, i28 = (i28 | i28 << 8) & 16711935, i28 = (i28 | i28 << 4) & 252645135, i28 = (i28 | i28 << 2) & 858993459,
 i28 = (i28 | i28 << 1) & 1431655765, e = (e | e << 8) & 16711935, e = (e | e << 4) & 252645135, e = (e | e << 2) & 858993459, e = (e | e << 1) & 1431655765,
 i28 | e << 1;
}
function Cf(i28) {
  let e = i28, t = i28;
  do
    (e.x < t.x || e.x === t.x && e.y < t.y) && (t = e), e = e.next;
  while (e !== i28);
  return t;
}
function wu(i28, e, t, n, s, r, a, o) {
  return (s - a) * (e - o) >= (i28 - a) * (r - o) && (i28 - a) * (n - o) >= (t - a) * (e - o) && (t - a) * (r - o) >= (s - a) * (n - o);
}
function ir(i28, e, t, n, s, r, a, o) {
  return !(i28 === a && e === o) && wu(i28, e, t, n, s, r, a, o);
}
function Rf(i28, e) {
  return i28.next.i !== e.i && i28.prev.i !== e.i && !Pf(i28, e) && (Rr(i28, e) && Rr(e, i28) && If(i28, e) && (yt(i28.prev, i28, e.prev) || yt(i28,
 e.prev, e)) || vs(i28, e) && yt(i28.prev, i28, i28.next) > 0 && yt(e.prev, e, e.next) > 0);
}
function yt(i28, e, t) {
  return (e.y - i28.y) * (t.x - e.x) - (e.x - i28.x) * (t.y - e.y);
}
function vs(i28, e) {
  return i28.x === e.x && i28.y === e.y;
}
function Tu(i28, e, t, n) {
  let s = Eo(yt(i28, e, t)), r = Eo(yt(i28, e, n)), a = Eo(yt(t, n, i28)), o = Eo(yt(t, n, e));
  return !!(s !== r && a !== o || s === 0 && To(i28, t, e) || r === 0 && To(i28, n, e) || a === 0 && To(t, i28, n) || o === 0 && To(t, e, n));
}
function To(i28, e, t) {
  return e.x <= Math.max(i28.x, t.x) && e.x >= Math.min(i28.x, t.x) && e.y <= Math.max(i28.y, t.y) && e.y >= Math.min(i28.y, t.y);
}
function Eo(i28) {
  return i28 > 0 ? 1 : i28 < 0 ? -1 : 0;
}
function Pf(i28, e) {
  let t = i28;
  do {
    if (t.i !== i28.i && t.next.i !== i28.i && t.i !== e.i && t.next.i !== e.i && Tu(t, t.next, i28, e)) return true;
    t = t.next;
  } while (t !== i28);
  return false;
}
function Rr(i28, e) {
  return yt(i28.prev, i28, i28.next) < 0 ? yt(i28, e, i28.next) >= 0 && yt(i28, i28.prev, e) >= 0 : yt(i28, e, i28.prev) < 0 || yt(i28, i28.next,
 e) < 0;
}
function If(i28, e) {
  let t = i28, n = false, s = (i28.x + e.x) / 2, r = (i28.y + e.y) / 2;
  do
    t.y > r != t.next.y > r && t.next.y !== t.y && s < (t.next.x - t.x) * (r - t.y) / (t.next.y - t.y) + t.x && (n = !n), t = t.next;
  while (t !== i28);
  return n;
}
function Eu(i28, e) {
  let t = sc(i28.i, i28.x, i28.y), n = sc(e.i, e.x, e.y), s = i28.next, r = e.prev;
  return i28.next = e, e.prev = i28, t.next = s, s.prev = t, n.next = t, t.prev = n, r.next = n, n.prev = r, n;
}
function Dh(i28, e, t, n) {
  let s = sc(i28, e, t);
  return n ? (s.next = n.next, s.prev = n, n.next.prev = s, n.next = s) : (s.prev = s, s.next = s), s;
}
function Pr(i28) {
  i28.next.prev = i28.prev, i28.prev.next = i28.next, i28.prevZ && (i28.prevZ.nextZ = i28.nextZ), i28.nextZ && (i28.nextZ.prevZ = i28.prevZ);
}
function sc(i28, e, t) {
  return { i: i28, x: e, y: t, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: false };
}
function Df(i28, e, t, n) {
  let s = 0;
  for (let r = e, a = t - n; r < t; r += n) s += (i28[a] - i28[r]) * (i28[r + 1] + i28[a + 1]), a = r;
  return s;
}
var rc = class {
  static triangulate(e, t, n = 2) {
    return gf(e, t, n);
  }
}, _i = class i18 {
  static area(e) {
    let t = e.length, n = 0;
    for (let s = t - 1, r = 0; r < t; s = r++) n += e[s].x * e[r].y - e[r].x * e[s].y;
    return n * 0.5;
  }
  static isClockWise(e) {
    return i18.area(e) < 0;
  }
  static triangulateShape(e, t) {
    let n = [], s = [], r = [];
    Lh(e), Uh(n, e);
    let a = e.length;
    t.forEach(Lh);
    for (let l = 0; l < t.length; l++) s.push(a), a += t[l].length, Uh(n, t[l]);
    let o = rc.triangulate(n, s);
    for (let l = 0; l < o.length; l += 3) r.push(o.slice(l, l + 3));
    return r;
  }
};
function Lh(i28) {
  let e = i28.length;
  e > 2 && i28[e - 1].equals(i28[0]) && i28.pop();
}
function Uh(i28, e) {
  for (let t = 0; t < e.length; t++) i28.push(e[t].x), i28.push(e[t].y);
}
var Ms = class i19 extends Mt {
  constructor(e = new wi([new oe(0.5, 0.5), new oe(-0.5, 0.5), new oe(-0.5, -0.5), new oe(0.5, -0.5)]), t = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: e, options: t }, e = Array.isArray(e) ? e : [e];
    let n = this, s = [], r = [];
    for (let o = 0, l = e.length; o < l; o++) {
      let c = e[o];
      a(c);
    }
    this.setAttribute("position", new it(s, 3)), this.setAttribute("uv", new it(r, 2)), this.computeVertexNormals();
    function a(o) {
      let l = [], c = t.curveSegments !== void 0 ? t.curveSegments : 12, u = t.steps !== void 0 ? t.steps : 1, h = t.depth !== void 0 ? t.depth : 1,
 d = t.bevelEnabled !== void 0 ? t.bevelEnabled : true, f = t.bevelThickness !== void 0 ? t.bevelThickness : 0.2, p = t.bevelSize !== void 0 ? t.bevelSize : f - 0.1,
 x = t.bevelOffset !== void 0 ? t.bevelOffset : 0, g = t.bevelSegments !== void 0 ? t.bevelSegments : 3, m = t.extrudePath, S = t.UVGenerator !== void 0 ? t.UVGenerator : Lf,
 b, v = false, P, A, R, L;
      m && (b = m.getSpacedPoints(u), v = true, d = false, P = m.computeFrenetFrames(u, false), A = new F(), R = new F(), L = new F()), d || (g = 0,
 f = 0, p = 0, x = 0);
      let T = o.extractPoints(c), w = T.shape, U = T.holes;
      if (!_i.isClockWise(w)) {
        w = w.reverse();
        for (let se = 0, ne = U.length; se < ne; se++) {
          let j = U[se];
          _i.isClockWise(j) && (U[se] = j.reverse());
        }
      }
      function V(se) {
        let j = 10000000000000001e-36, te = se[0];
        for (let xe = 1; xe <= se.length; xe++) {
          let ce = xe % se.length, me = se[ce], Ve = me.x - te.x, He = me.y - te.y, C = Ve * Ve + He * He, M = Math.max(Math.abs(me.x), Math.abs(me.y),
 Math.abs(te.x), Math.abs(te.y)), G = j * M * M;
          if (C <= G) {
            se.splice(ce, 1), xe--;
            continue;
          }
          te = me;
        }
      }
      V(w), U.forEach(V);
      let H = U.length, Z = w;
      for (let se = 0; se < H; se++) {
        let ne = U[se];
        w = w.concat(ne);
      }
      function Y(se, ne, j) {
        return ne || console.error("THREE.ExtrudeGeometry: vec does not exist"), se.clone().addScaledVector(ne, j);
      }
      let D = w.length;
      function I(se, ne, j) {
        let te, xe, ce, me = se.x - ne.x, Ve = se.y - ne.y, He = j.x - se.x, C = j.y - se.y, M = me * me + Ve * Ve, G = me * C - Ve * He;
        if (Math.abs(G) > Number.EPSILON) {
          let $ = Math.sqrt(M), ae = Math.sqrt(He * He + C * C), K = ne.x - Ve / $, Ce = ne.y + me / $, fe = j.x - C / ae, Pe = j.y + He / ae,
 Ie = ((fe - K) * C - (Pe - Ce) * He) / (me * C - Ve * He);
          te = K + me * Ie - se.x, xe = Ce + Ve * Ie - se.y;
          let he = te * te + xe * xe;
          if (he <= 2) return new oe(te, xe);
          ce = Math.sqrt(he / 2);
        } else {
          let $ = false;
          me > Number.EPSILON ? He > Number.EPSILON && ($ = true) : me < -Number.EPSILON ? He < -Number.EPSILON && ($ = true) : Math.sign(Ve) === Math.sign(C) && ($ = true),
 $ ? (te = -Ve, xe = me, ce = Math.sqrt(M)) : (te = me, xe = Ve, ce = Math.sqrt(M / 2));
        }
        return new oe(te / ce, xe / ce);
      }
      let W = [];
      for (let se = 0, ne = Z.length, j = ne - 1, te = se + 1; se < ne; se++, j++, te++) j === ne && (j = 0), te === ne && (te = 0), W[se] = I(Z[se],
 Z[j], Z[te]);
      let ee = [], Q, Me = W.concat();
      for (let se = 0, ne = H; se < ne; se++) {
        let j = U[se];
        Q = [];
        for (let te = 0, xe = j.length, ce = xe - 1, me = te + 1; te < xe; te++, ce++, me++) ce === xe && (ce = 0), me === xe && (me = 0), Q[te] = I(j[te],
 j[ce], j[me]);
        ee.push(Q), Me = Me.concat(Q);
      }
      let Ue;
      if (g === 0) Ue = _i.triangulateShape(Z, U);
      else {
        let se = [], ne = [];
        for (let j = 0; j < g; j++) {
          let te = j / g, xe = f * Math.cos(te * Math.PI / 2), ce = p * Math.sin(te * Math.PI / 2) + x;
          for (let me = 0, Ve = Z.length; me < Ve; me++) {
            let He = Y(Z[me], W[me], ce);
            Se(He.x, He.y, -xe), te === 0 && se.push(He);
          }
          for (let me = 0, Ve = H; me < Ve; me++) {
            let He = U[me];
            Q = ee[me];
            let C = [];
            for (let M = 0, G = He.length; M < G; M++) {
              let $ = Y(He[M], Q[M], ce);
              Se($.x, $.y, -xe), te === 0 && C.push($);
            }
            te === 0 && ne.push(C);
          }
        }
        Ue = _i.triangulateShape(se, ne);
      }
      let ke = Ue.length, Ae = p + x;
      for (let se = 0; se < D; se++) {
        let ne = d ? Y(w[se], Me[se], Ae) : w[se];
        v ? (R.copy(P.normals[0]).multiplyScalar(ne.x), A.copy(P.binormals[0]).multiplyScalar(ne.y), L.copy(b[0]).add(R).add(A), Se(L.x, L.y,
 L.z)) : Se(ne.x, ne.y, 0);
      }
      for (let se = 1; se <= u; se++) for (let ne = 0; ne < D; ne++) {
        let j = d ? Y(w[ne], Me[ne], Ae) : w[ne];
        v ? (R.copy(P.normals[se]).multiplyScalar(j.x), A.copy(P.binormals[se]).multiplyScalar(j.y), L.copy(b[se]).add(R).add(A), Se(L.x, L.y,
 L.z)) : Se(j.x, j.y, h / u * se);
      }
      for (let se = g - 1; se >= 0; se--) {
        let ne = se / g, j = f * Math.cos(ne * Math.PI / 2), te = p * Math.sin(ne * Math.PI / 2) + x;
        for (let xe = 0, ce = Z.length; xe < ce; xe++) {
          let me = Y(Z[xe], W[xe], te);
          Se(me.x, me.y, h + j);
        }
        for (let xe = 0, ce = U.length; xe < ce; xe++) {
          let me = U[xe];
          Q = ee[xe];
          for (let Ve = 0, He = me.length; Ve < He; Ve++) {
            let C = Y(me[Ve], Q[Ve], te);
            v ? Se(C.x, C.y + b[u - 1].y, b[u - 1].x + j) : Se(C.x, C.y, h + j);
          }
        }
      }
      J(), ie();
      function J() {
        let se = s.length / 3;
        if (d) {
          let ne = 0, j = D * ne;
          for (let te = 0; te < ke; te++) {
            let xe = Ue[te];
            ge(xe[2] + j, xe[1] + j, xe[0] + j);
          }
          ne = u + g * 2, j = D * ne;
          for (let te = 0; te < ke; te++) {
            let xe = Ue[te];
            ge(xe[0] + j, xe[1] + j, xe[2] + j);
          }
        } else {
          for (let ne = 0; ne < ke; ne++) {
            let j = Ue[ne];
            ge(j[2], j[1], j[0]);
          }
          for (let ne = 0; ne < ke; ne++) {
            let j = Ue[ne];
            ge(j[0] + D * u, j[1] + D * u, j[2] + D * u);
          }
        }
        n.addGroup(se, s.length / 3 - se, 0);
      }
      function ie() {
        let se = s.length / 3, ne = 0;
        ye(Z, ne), ne += Z.length;
        for (let j = 0, te = U.length; j < te; j++) {
          let xe = U[j];
          ye(xe, ne), ne += xe.length;
        }
        n.addGroup(se, s.length / 3 - se, 1);
      }
      function ye(se, ne) {
        let j = se.length;
        for (; --j >= 0; ) {
          let te = j, xe = j - 1;
          xe < 0 && (xe = se.length - 1);
          for (let ce = 0, me = u + g * 2; ce < me; ce++) {
            let Ve = D * ce, He = D * (ce + 1), C = ne + te + Ve, M = ne + xe + Ve, G = ne + xe + He, $ = ne + te + He;
            Oe(C, M, G, $);
          }
        }
      }
      function Se(se, ne, j) {
        l.push(se), l.push(ne), l.push(j);
      }
      function ge(se, ne, j) {
        je(se), je(ne), je(j);
        let te = s.length / 3, xe = S.generateTopUV(n, s, te - 3, te - 2, te - 1);
        N(xe[0]), N(xe[1]), N(xe[2]);
      }
      function Oe(se, ne, j, te) {
        je(se), je(ne), je(te), je(ne), je(j), je(te);
        let xe = s.length / 3, ce = S.generateSideWallUV(n, s, xe - 6, xe - 3, xe - 2, xe - 1);
        N(ce[0]), N(ce[1]), N(ce[3]), N(ce[1]), N(ce[2]), N(ce[3]);
      }
      function je(se) {
        s.push(l[se * 3 + 0]), s.push(l[se * 3 + 1]), s.push(l[se * 3 + 2]);
      }
      function N(se) {
        r.push(se.x), r.push(se.y);
      }
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  toJSON() {
    let e = super.toJSON(), t = this.parameters.shapes, n = this.parameters.options;
    return Uf(t, n, e);
  }
  static fromJSON(e, t) {
    let n = [];
    for (let r = 0, a = e.shapes.length; r < a; r++) {
      let o = t[e.shapes[r]];
      n.push(o);
    }
    let s = e.options.extrudePath;
    return s !== void 0 && (e.options.extrudePath = new Yo[s.type]().fromJSON(s)), new i19(n, e.options);
  }
}, Lf = { generateTopUV: function(i28, e, t, n, s) {
  let r = e[t * 3], a = e[t * 3 + 1], o = e[n * 3], l = e[n * 3 + 1], c = e[s * 3], u = e[s * 3 + 1];
  return [new oe(r, a), new oe(o, l), new oe(c, u)];
}, generateSideWallUV: function(i28, e, t, n, s, r) {
  let a = e[t * 3], o = e[t * 3 + 1], l = e[t * 3 + 2], c = e[n * 3], u = e[n * 3 + 1], h = e[n * 3 + 2], d = e[s * 3], f = e[s * 3 + 1], p = e[s * 3 + 2],
 x = e[r * 3], g = e[r * 3 + 1], m = e[r * 3 + 2];
  return Math.abs(o - u) < Math.abs(a - c) ? [new oe(a, 1 - l), new oe(c, 1 - h), new oe(d, 1 - p), new oe(x, 1 - m)] : [new oe(o, 1 - l), new oe(u,
 1 - h), new oe(f, 1 - p), new oe(g, 1 - m)];
} };
function Uf(i28, e, t) {
  if (t.shapes = [], Array.isArray(i28)) for (let n = 0, s = i28.length; n < s; n++) {
    let r = i28[n];
    t.shapes.push(r.uuid);
  }
  else t.shapes.push(i28.uuid);
  return t.options = Object.assign({}, e), e.extrudePath !== void 0 && (t.options.extrudePath = e.extrudePath.toJSON()), t;
}
var Ss = class i20 extends xs {
  constructor(e = 1, t = 0) {
    let n = (1 + Math.sqrt(5)) / 2, s = [-1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, 0, 0, -1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, n, 0, -1, n, 0, 1, -n,
 0, -1, -n, 0, 1], r = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3,
 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
    super(s, r, e, t), this.type = "IcosahedronGeometry", this.parameters = { radius: e, detail: t };
  }
  static fromJSON(e) {
    return new i20(e.radius, e.detail);
  }
};
var Ei = class i21 extends xs {
  constructor(e = 1, t = 0) {
    let n = [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], s = [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1,
 4, 2];
    super(n, s, e, t), this.type = "OctahedronGeometry", this.parameters = { radius: e, detail: t };
  }
  static fromJSON(e) {
    return new i21(e.radius, e.detail);
  }
}, Wn = class i22 extends Mt {
  constructor(e = 1, t = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: n, heightSegments: s };
    let r = e / 2, a = t / 2, o = Math.floor(n), l = Math.floor(s), c = o + 1, u = l + 1, h = e / o, d = t / l, f = [], p = [], x = [], g = [];
    for (let m = 0; m < u; m++) {
      let S = m * d - a;
      for (let b = 0; b < c; b++) {
        let v = b * h - r;
        p.push(v, -S, 0), x.push(0, 0, 1), g.push(b / o), g.push(1 - m / l);
      }
    }
    for (let m = 0; m < l; m++) for (let S = 0; S < o; S++) {
      let b = S + c * m, v = S + c * (m + 1), P = S + 1 + c * (m + 1), A = S + 1 + c * m;
      f.push(b, v, A), f.push(v, P, A);
    }
    this.setIndex(f), this.setAttribute("position", new it(p, 3)), this.setAttribute("normal", new it(x, 3)), this.setAttribute("uv", new it(g,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i22(e.width, e.height, e.widthSegments, e.heightSegments);
  }
};
var vn = class i23 extends Mt {
  constructor(e = 1, t = 32, n = 16, s = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: e, widthSegments: t, heightSegments: n, phiStart: s, phiLength: r, thetaStart: a,
 thetaLength: o }, t = Math.max(3, Math.floor(t)), n = Math.max(2, Math.floor(n));
    let l = Math.min(a + o, Math.PI), c = 0, u = [], h = new F(), d = new F(), f = [], p = [], x = [], g = [];
    for (let m = 0; m <= n; m++) {
      let S = [], b = m / n, v = 0;
      m === 0 && a === 0 ? v = 0.5 / t : m === n && l === Math.PI && (v = -0.5 / t);
      for (let P = 0; P <= t; P++) {
        let A = P / t;
        h.x = -e * Math.cos(s + A * r) * Math.sin(a + b * o), h.y = e * Math.cos(a + b * o), h.z = e * Math.sin(s + A * r) * Math.sin(a + b * o),
 p.push(h.x, h.y, h.z), d.copy(h).normalize(), x.push(d.x, d.y, d.z), g.push(A + v, 1 - b), S.push(c++);
      }
      u.push(S);
    }
    for (let m = 0; m < n; m++) for (let S = 0; S < t; S++) {
      let b = u[m][S + 1], v = u[m][S], P = u[m + 1][S], A = u[m + 1][S + 1];
      (m !== 0 || a > 0) && f.push(b, v, A), (m !== n - 1 || l < Math.PI) && f.push(v, P, A);
    }
    this.setIndex(f), this.setAttribute("position", new it(p, 3)), this.setAttribute("normal", new it(x, 3)), this.setAttribute("uv", new it(g,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i23(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
  }
};
var ln = class i24 extends Mt {
  constructor(e = 1, t = 0.4, n = 12, s = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = { radius: e, tube: t, radialSegments: n, tubularSegments: s, arc: r }, n = Math.floor(n),
 s = Math.floor(s);
    let a = [], o = [], l = [], c = [], u = new F(), h = new F(), d = new F();
    for (let f = 0; f <= n; f++) for (let p = 0; p <= s; p++) {
      let x = p / s * r, g = f / n * Math.PI * 2;
      h.x = (e + t * Math.cos(g)) * Math.cos(x), h.y = (e + t * Math.cos(g)) * Math.sin(x), h.z = t * Math.sin(g), o.push(h.x, h.y, h.z), u.x = e * Math.cos(x),
 u.y = e * Math.sin(x), d.subVectors(h, u).normalize(), l.push(d.x, d.y, d.z), c.push(p / s), c.push(f / n);
    }
    for (let f = 1; f <= n; f++) for (let p = 1; p <= s; p++) {
      let x = (s + 1) * f + p - 1, g = (s + 1) * (f - 1) + p - 1, m = (s + 1) * (f - 1) + p, S = (s + 1) * f + p;
      a.push(x, g, S), a.push(g, m, S);
    }
    this.setIndex(a), this.setAttribute("position", new it(o, 3)), this.setAttribute("normal", new it(l, 3)), this.setAttribute("uv", new it(c,
 2));
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  static fromJSON(e) {
    return new i24(e.radius, e.tube, e.radialSegments, e.tubularSegments, e.arc);
  }
};
var bs = class i25 extends Mt {
  constructor(e = new Er(new F(-1, -1, 0), new F(-1, 1, 0), new F(1, 1, 0)), t = 64, n = 1, s = 8, r = false) {
    super(), this.type = "TubeGeometry", this.parameters = { path: e, tubularSegments: t, radius: n, radialSegments: s, closed: r };
    let a = e.computeFrenetFrames(t, r);
    this.tangents = a.tangents, this.normals = a.normals, this.binormals = a.binormals;
    let o = new F(), l = new F(), c = new oe(), u = new F(), h = [], d = [], f = [], p = [];
    x(), this.setIndex(p), this.setAttribute("position", new it(h, 3)), this.setAttribute("normal", new it(d, 3)), this.setAttribute("uv", new it(f,
 2));
    function x() {
      for (let b = 0; b < t; b++) g(b);
      g(r === false ? t : 0), S(), m();
    }
    function g(b) {
      u = e.getPointAt(b / t, u);
      let v = a.normals[b], P = a.binormals[b];
      for (let A = 0; A <= s; A++) {
        let R = A / s * Math.PI * 2, L = Math.sin(R), T = -Math.cos(R);
        l.x = T * v.x + L * P.x, l.y = T * v.y + L * P.y, l.z = T * v.z + L * P.z, l.normalize(), d.push(l.x, l.y, l.z), o.x = u.x + n * l.x,
 o.y = u.y + n * l.y, o.z = u.z + n * l.z, h.push(o.x, o.y, o.z);
      }
    }
    function m() {
      for (let b = 1; b <= t; b++) for (let v = 1; v <= s; v++) {
        let P = (s + 1) * (b - 1) + (v - 1), A = (s + 1) * b + (v - 1), R = (s + 1) * b + v, L = (s + 1) * (b - 1) + v;
        p.push(P, A, L), p.push(A, R, L);
      }
    }
    function S() {
      for (let b = 0; b <= t; b++) for (let v = 0; v <= s; v++) c.x = b / t, c.y = v / s, f.push(c.x, c.y);
    }
  }
  copy(e) {
    return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
  }
  toJSON() {
    let e = super.toJSON();
    return e.path = this.parameters.path.toJSON(), e;
  }
  static fromJSON(e) {
    return new i25(new Yo[e.path.type]().fromJSON(e.path), e.tubularSegments, e.radius, e.radialSegments, e.closed);
  }
};
var Ir = class extends wt {
  constructor(e) {
    super(e), this.isRawShaderMaterial = true, this.type = "RawShaderMaterial";
  }
}, $e = class extends yn {
  constructor(e) {
    super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new Fe(16777215),
 this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1,
 this.emissive = new Fe(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null,
 this.normalMapType = rl, this.normalScale = new oe(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0,
 this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new an(), this.envMapIntensity = 1,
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
}, Dr = class extends $e {
  constructor(e) {
    super(), this.isMeshPhysicalMaterial = true, this.defines = { STANDARD: "", PHYSICAL: "" }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0,
 this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new oe(1,
 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", { get: function() {
      return et(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
    }, set: function(t) {
      this.ior = (1 + 0.4 * t) / (1 - 0.4 * t);
    } }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null,
 this.sheenColor = new Fe(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null,
 this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new Fe(1, 1, 1), this.specularIntensity = 1,
 this.specularIntensityMap = null, this.specularColor = new Fe(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0,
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
var Lr = class extends yn {
  constructor(e) {
    super(), this.isMeshLambertMaterial = true, this.type = "MeshLambertMaterial", this.color = new Fe(16777215), this.map = null, this.lightMap = null,
 this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Fe(0), this.emissiveIntensity = 1, this.emissiveMap = null,
 this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = rl, this.normalScale = new oe(1, 1), this.displacementMap = null,
 this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new an(),
 this.combine = pa, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round",
 this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity,
 this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity,
 this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale),
 this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.specularMap = e.specularMap,
 this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity,
 this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap,
 this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
  }
}, Zo = class extends yn {
  constructor(e) {
    super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = cu, this.map = null, this.alphaMap = null,
 this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap,
 this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth,
 this;
  }
}, Jo = class extends yn {
  constructor(e) {
    super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null,
 this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
  }
  copy(e) {
    return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale,
 this.displacementBias = e.displacementBias, this;
  }
};
function Ao(i28, e) {
  return !i28 || i28.constructor === e ? i28 : typeof e.BYTES_PER_ELEMENT == "number" ? new e(i28) : Array.prototype.slice.call(i28);
}
function Nf(i28) {
  return ArrayBuffer.isView(i28) && !(i28 instanceof DataView);
}
var Ai = class {
  constructor(e, t, n, s) {
    this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = s !== void 0 ? s : new t.constructor(n), this.sampleValues = t, this.valueSize = n,
 this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(e) {
    let t = this.parameterPositions, n = this._cachedIndex, s = t[n], r = t[n - 1];
    n: {
      e: {
        let a;
        t: {
          i: if (!(e < s)) {
            for (let o = n + 2; ; ) {
              if (s === void 0) {
                if (e < r) break i;
                return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
              }
              if (n === o) break;
              if (r = s, s = t[++n], e < s) break e;
            }
            a = t.length;
            break t;
          }
          if (!(e >= r)) {
            let o = t[1];
            e < o && (n = 2, r = o);
            for (let l = n - 2; ; ) {
              if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
              if (n === l) break;
              if (s = r, r = t[--n - 1], e >= r) break e;
            }
            a = n, n = 0;
            break t;
          }
          break n;
        }
        for (; n < a; ) {
          let o = n + a >>> 1;
          e < t[o] ? a = o : n = o + 1;
        }
        if (s = t[n], r = t[n - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
        if (s === void 0) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
      }
      this._cachedIndex = n, this.intervalChanged_(n, r, s);
    }
    return this.interpolate_(n, r, e, s);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(e) {
    let t = this.resultBuffer, n = this.sampleValues, s = this.valueSize, r = e * s;
    for (let a = 0; a !== s; ++a) t[a] = n[r + a];
    return t;
  }
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {
  }
}, $o = class extends Ai {
  constructor(e, t, n, s) {
    super(e, t, n, s), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
 endingStart: jl, endingEnd: jl };
  }
  intervalChanged_(e, t, n) {
    let s = this.parameterPositions, r = e - 2, a = e + 1, o = s[r], l = s[a];
    if (o === void 0) switch (this.getSettings_().endingStart) {
      case ec:
        r = e, o = 2 * t - n;
        break;
      case tc:
        r = s.length - 2, o = t + s[r] - s[r + 1];
        break;
      default:
        r = e, o = n;
    }
    if (l === void 0) switch (this.getSettings_().endingEnd) {
      case ec:
        a = e, l = 2 * n - t;
        break;
      case tc:
        a = 1, l = n + s[1] - s[0];
        break;
      default:
        a = e - 1, l = t;
    }
    let c = (n - t) * 0.5, u = this.valueSize;
    this._weightPrev = c / (t - o), this._weightNext = c / (l - n), this._offsetPrev = r * u, this._offsetNext = a * u;
  }
  interpolate_(e, t, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, u = this._offsetPrev, h = this._offsetNext, d = this._weightPrev,
 f = this._weightNext, p = (n - t) / (s - t), x = p * p, g = x * p, m = -d * g + 2 * d * x - d * p, S = (1 + d) * g + (-1.5 - 2 * d) * x + (-0.5 + d) * p + 1,
 b = (-1 - f) * g + (1.5 + f) * x + 0.5 * p, v = f * g - f * x;
    for (let P = 0; P !== o; ++P) r[P] = m * a[u + P] + S * a[c + P] + b * a[l + P] + v * a[h + P];
    return r;
  }
}, Ko = class extends Ai {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  interpolate_(e, t, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, u = (n - t) / (s - t), h = 1 - u;
    for (let d = 0; d !== o; ++d) r[d] = a[c + d] * h + a[l + d] * u;
    return r;
  }
}, Qo = class extends Ai {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  interpolate_(e) {
    return this.copySampleValue_(e - 1);
  }
}, jt = class {
  constructor(e, t, n, s) {
    if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (t === void 0 || t.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
    this.name = e, this.times = Ao(t, this.TimeBufferType), this.values = Ao(n, this.ValueBufferType), this.setInterpolation(s || this.DefaultInterpolation);
  }
  static toJSON(e) {
    let t = e.constructor, n;
    if (t.toJSON !== this.toJSON) n = t.toJSON(e);
    else {
      n = { name: e.name, times: Ao(e.times, Array), values: Ao(e.values, Array) };
      let s = e.getInterpolation();
      s !== e.DefaultInterpolation && (n.interpolation = s);
    }
    return n.type = e.ValueTypeName, n;
  }
  InterpolantFactoryMethodDiscrete(e) {
    return new Qo(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodLinear(e) {
    return new Ko(this.times, this.values, this.getValueSize(), e);
  }
  InterpolantFactoryMethodSmooth(e) {
    return new $o(this.times, this.values, this.getValueSize(), e);
  }
  setInterpolation(e) {
    let t;
    switch (e) {
      case or:
        t = this.InterpolantFactoryMethodDiscrete;
        break;
      case Do:
        t = this.InterpolantFactoryMethodLinear;
        break;
      case Co:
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
        return or;
      case this.InterpolantFactoryMethodLinear:
        return Do;
      case this.InterpolantFactoryMethodSmooth:
        return Co;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(e) {
    if (e !== 0) {
      let t = this.times;
      for (let n = 0, s = t.length; n !== s; ++n) t[n] += e;
    }
    return this;
  }
  scale(e) {
    if (e !== 1) {
      let t = this.times;
      for (let n = 0, s = t.length; n !== s; ++n) t[n] *= e;
    }
    return this;
  }
  trim(e, t) {
    let n = this.times, s = n.length, r = 0, a = s - 1;
    for (; r !== s && n[r] < e; ) ++r;
    for (; a !== -1 && n[a] > t; ) --a;
    if (++a, r !== 0 || a !== s) {
      r >= a && (a = Math.max(a, 1), r = a - 1);
      let o = this.getValueSize();
      this.times = n.slice(r, a), this.values = this.values.slice(r * o, a * o);
    }
    return this;
  }
  validate() {
    let e = true, t = this.getValueSize();
    t - Math.floor(t) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), e = false);
    let n = this.times, s = this.values, r = n.length;
    r === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), e = false);
    let a = null;
    for (let o = 0; o !== r; o++) {
      let l = n[o];
      if (typeof l == "number" && isNaN(l)) {
        console.error("THREE.KeyframeTrack: Time is not a valid number.", this, o, l), e = false;
        break;
      }
      if (a !== null && a > l) {
        console.error("THREE.KeyframeTrack: Out of order keys.", this, o, l, a), e = false;
        break;
      }
      a = l;
    }
    if (s !== void 0 && Nf(s)) for (let o = 0, l = s.length; o !== l; ++o) {
      let c = s[o];
      if (isNaN(c)) {
        console.error("THREE.KeyframeTrack: Value is not a valid number.", this, o, c), e = false;
        break;
      }
    }
    return e;
  }
  optimize() {
    let e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), s = this.getInterpolation() === Co, r = e.length - 1, a = 1;
    for (let o = 1; o < r; ++o) {
      let l = false, c = e[o], u = e[o + 1];
      if (c !== u && (o !== 1 || c !== e[0])) if (s) l = true;
      else {
        let h = o * n, d = h - n, f = h + n;
        for (let p = 0; p !== n; ++p) {
          let x = t[h + p];
          if (x !== t[d + p] || x !== t[f + p]) {
            l = true;
            break;
          }
        }
      }
      if (l) {
        if (o !== a) {
          e[a] = e[o];
          let h = o * n, d = a * n;
          for (let f = 0; f !== n; ++f) t[d + f] = t[h + f];
        }
        ++a;
      }
    }
    if (r > 0) {
      e[a] = e[r];
      for (let o = r * n, l = a * n, c = 0; c !== n; ++c) t[l + c] = t[o + c];
      ++a;
    }
    return a !== e.length ? (this.times = e.slice(0, a), this.values = t.slice(0, a * n)) : (this.times = e, this.values = t), this;
  }
  clone() {
    let e = this.times.slice(), t = this.values.slice(), n = this.constructor, s = new n(this.name, e, t);
    return s.createInterpolant = this.createInterpolant, s;
  }
};
jt.prototype.ValueTypeName = "";
jt.prototype.TimeBufferType = Float32Array;
jt.prototype.ValueBufferType = Float32Array;
jt.prototype.DefaultInterpolation = Do;
var si = class extends jt {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
si.prototype.ValueTypeName = "bool";
si.prototype.ValueBufferType = Array;
si.prototype.DefaultInterpolation = or;
si.prototype.InterpolantFactoryMethodLinear = void 0;
si.prototype.InterpolantFactoryMethodSmooth = void 0;
var jo = class extends jt {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
};
jo.prototype.ValueTypeName = "color";
var ea = class extends jt {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
};
ea.prototype.ValueTypeName = "number";
var ta = class extends Ai {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  interpolate_(e, t, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = (n - t) / (s - t), c = e * o;
    for (let u = c + o; c !== u; c += 4) _n.slerpFlat(r, 0, a, c - o, a, c, l);
    return r;
  }
}, Ur = class extends jt {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
  InterpolantFactoryMethodLinear(e) {
    return new ta(this.times, this.values, this.getValueSize(), e);
  }
};
Ur.prototype.ValueTypeName = "quaternion";
Ur.prototype.InterpolantFactoryMethodSmooth = void 0;
var ri = class extends jt {
  constructor(e, t, n) {
    super(e, t, n);
  }
};
ri.prototype.ValueTypeName = "string";
ri.prototype.ValueBufferType = Array;
ri.prototype.DefaultInterpolation = or;
ri.prototype.InterpolantFactoryMethodLinear = void 0;
ri.prototype.InterpolantFactoryMethodSmooth = void 0;
var na = class extends jt {
  constructor(e, t, n, s) {
    super(e, t, n, s);
  }
};
na.prototype.ValueTypeName = "vector";
var ia = class {
  constructor(e, t, n) {
    let s = this, r = false, a = 0, o = 0, l, c = [];
    this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this.abortController = new AbortController(), this.itemStart = function(u) {

      o++, r === false && s.onStart !== void 0 && s.onStart(u, a, o), r = true;
    }, this.itemEnd = function(u) {
      a++, s.onProgress !== void 0 && s.onProgress(u, a, o), a === o && (r = false, s.onLoad !== void 0 && s.onLoad());
    }, this.itemError = function(u) {
      s.onError !== void 0 && s.onError(u);
    }, this.resolveURL = function(u) {
      return l ? l(u) : u;
    }, this.setURLModifier = function(u) {
      return l = u, this;
    }, this.addHandler = function(u, h) {
      return c.push(u, h), this;
    }, this.removeHandler = function(u) {
      let h = c.indexOf(u);
      return h !== -1 && c.splice(h, 2), this;
    }, this.getHandler = function(u) {
      for (let h = 0, d = c.length; h < d; h += 2) {
        let f = c[h], p = c[h + 1];
        if (f.global && (f.lastIndex = 0), f.test(u)) return p;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this.abortController = new AbortController(), this;
    };
  }
}, Au = new ia(), sa = class {
  constructor(e) {
    this.manager = e !== void 0 ? e : Au, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "",
 this.requestHeader = {};
  }
  load() {
  }
  loadAsync(e, t) {
    let n = this;
    return new Promise(function(s, r) {
      n.load(e, s, t, r);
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
sa.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var Ci = class extends gt {
  constructor(e, t = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new Fe(e), this.intensity = t;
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
}, Ri = class extends Ci {
  constructor(e, t, n) {
    super(e, n), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(gt.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Fe(t);
  }
  copy(e, t) {
    return super.copy(e, t), this.groundColor.copy(e.groundColor), this;
  }
}, Kl = new lt(), Nh = new F(), Fh = new F(), Nr = class {
  constructor(e) {
    this.camera = e, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new oe(512,
 512), this.mapType = en, this.map = null, this.mapPass = null, this.matrix = new lt(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new ms(),
 this._frameExtents = new oe(1, 1), this._viewportCount = 1, this._viewports = [new at(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(e) {
    let t = this.camera, n = this.matrix;
    Nh.setFromMatrixPosition(e.matrixWorld), t.position.copy(Nh), Fh.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(Fh), t.updateMatrixWorld(),
 Kl.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Kl, t.coordinateSystem, t.reversedDepth),
 t.reversedDepth ? n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1) : n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0,
 0, 1), n.multiply(Kl);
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
}, oc = class extends Nr {
  constructor() {
    super(new Pt(50, 1, 0.5, 500)), this.isSpotLightShadow = true, this.focus = 1, this.aspect = 1;
  }
  updateMatrices(e) {
    let t = this.camera, n = cr * 2 * e.angle * this.focus, s = this.mapSize.width / this.mapSize.height * this.aspect, r = e.distance || t.far;
    (n !== t.fov || s !== t.aspect || r !== t.far) && (t.fov = n, t.aspect = s, t.far = r, t.updateProjectionMatrix()), super.updateMatrices(e);
  }
  copy(e) {
    return super.copy(e), this.focus = e.focus, this;
  }
}, Fr = class extends Ci {
  constructor(e, t, n = 0, s = Math.PI / 3, r = 0, a = 2) {
    super(e, t), this.isSpotLight = true, this.type = "SpotLight", this.position.copy(gt.DEFAULT_UP), this.updateMatrix(), this.target = new gt(),
 this.distance = n, this.angle = s, this.penumbra = r, this.decay = a, this.map = null, this.shadow = new oc();
  }
  get power() {
    return this.intensity * Math.PI;
  }
  set power(e) {
    this.intensity = e / Math.PI;
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e, t) {
    return super.copy(e, t), this.distance = e.distance, this.angle = e.angle, this.penumbra = e.penumbra, this.decay = e.decay, this.target = e.target.clone(),
 this.shadow = e.shadow.clone(), this;
  }
}, Oh = new lt(), nr = new F(), Ql = new F(), ac = class extends Nr {
  constructor() {
    super(new Pt(90, 1, 0.5, 500)), this.isPointLightShadow = true, this._frameExtents = new oe(4, 2), this._viewportCount = 6, this._viewports = [new at(2,
 1, 1, 1), new at(0, 1, 1, 1), new at(3, 1, 1, 1), new at(1, 1, 1, 1), new at(3, 0, 1, 1), new at(1, 0, 1, 1)], this._cubeDirections = [new F(1,
 0, 0), new F(-1, 0, 0), new F(0, 0, 1), new F(0, 0, -1), new F(0, 1, 0), new F(0, -1, 0)], this._cubeUps = [new F(0, 1, 0), new F(0, 1, 0),
 new F(0, 1, 0), new F(0, 1, 0), new F(0, 0, 1), new F(0, 0, -1)];
  }
  updateMatrices(e, t = 0) {
    let n = this.camera, s = this.matrix, r = e.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), nr.setFromMatrixPosition(e.matrixWorld), n.position.copy(nr), Ql.copy(n.position),
 Ql.add(this._cubeDirections[t]), n.up.copy(this._cubeUps[t]), n.lookAt(Ql), n.updateMatrixWorld(), s.makeTranslation(-nr.x, -nr.y, -nr.z), Oh.multiplyMatrices(n.projectionMatrix,
 n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Oh, n.coordinateSystem, n.reversedDepth);
  }
}, oi = class extends Ci {
  constructor(e, t, n = 0, s = 2) {
    super(e, t), this.isPointLight = true, this.type = "PointLight", this.distance = n, this.decay = s, this.shadow = new ac();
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
}, Xn = class extends pr {
  constructor(e = -1, t = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t,
 this.top = n, this.bottom = s, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(e, t) {
    return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far,
 this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
  }
  setViewOffset(e, t, n, s, r, a) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true,
 this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a,
 this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2,
 r = n - e, a = n + e, o = s + t, l = s - t;
    if (this.view !== null && this.view.enabled) {
      let c = (this.right - this.left) / this.view.fullWidth / this.zoom, u = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += c * this.view.offsetX, a = r + c * this.view.width, o -= u * this.view.offsetY, l = o - u * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, a, o, l, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(e) {
    let t = super.toJSON(e);
    return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom,
 t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
  }
}, lc = class extends Nr {
  constructor() {
    super(new Xn(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
}, Yn = class extends Ci {
  constructor(e, t) {
    super(e, t), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(gt.DEFAULT_UP), this.updateMatrix(), this.target = new gt(),
 this.shadow = new lc();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(e) {
    return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
  }
};
var ra = class extends Pt {
  constructor(e = []) {
    super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = e;
  }
}, Or = class {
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
var Rc = "\\[\\]\\.:\\/", Ff = new RegExp("[" + Rc + "]", "g"), Pc = "[^" + Rc + "]", Of = "[^" + Rc.replace("\\.", "") + "]", Bf = /((?:WC+[\/:])*)/.source.replace("WC",
 Pc), zf = /(WCOD+)?/.source.replace("WCOD", Of), kf = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", Pc), Gf = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC",
 Pc), Vf = new RegExp("^" + Bf + zf + kf + Gf + "$"), Hf = ["material", "materials", "bones", "map"], cc = class {
  constructor(e, t, n) {
    let s = n || mt.parseTrackName(t);
    this._targetGroup = e, this._bindings = e.subscribe_(t, s);
  }
  getValue(e, t) {
    this.bind();
    let n = this._targetGroup.nCachedObjects_, s = this._bindings[n];
    s !== void 0 && s.getValue(e, t);
  }
  setValue(e, t) {
    let n = this._bindings;
    for (let s = this._targetGroup.nCachedObjects_, r = n.length; s !== r; ++s) n[s].setValue(e, t);
  }
  bind() {
    let e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
  }
  unbind() {
    let e = this._bindings;
    for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
  }
}, mt = class i26 {
  constructor(e, t, n) {
    this.path = t, this.parsedPath = n || i26.parseTrackName(t), this.node = i26.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound,
 this.setValue = this._setValue_unbound;
  }
  static create(e, t, n) {
    return e && e.isAnimationObjectGroup ? new i26.Composite(e, t, n) : new i26(e, t, n);
  }
  static sanitizeNodeName(e) {
    return e.replace(/\s/g, "_").replace(Ff, "");
  }
  static parseTrackName(e) {
    let t = Vf.exec(e);
    if (t === null) throw new Error("PropertyBinding: Cannot parse trackName: " + e);
    let n = { nodeName: t[2], objectName: t[3], objectIndex: t[4], propertyName: t[5], propertyIndex: t[6] }, s = n.nodeName && n.nodeName.lastIndexOf(".");
    if (s !== void 0 && s !== -1) {
      let r = n.nodeName.substring(s + 1);
      Hf.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, s), n.objectName = r);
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
        for (let a = 0; a < r.length; a++) {
          let o = r[a];
          if (o.name === t || o.uuid === t) return o;
          let l = n(o.children);
          if (l) return l;
        }
        return null;
      }, s = n(e.children);
      if (s) return s;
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
    for (let s = 0, r = n.length; s !== r; ++s) e[t++] = n[s];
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
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
  }
  _setValue_array_setNeedsUpdate(e, t) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
    this.targetObject.needsUpdate = true;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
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
    let e = this.node, t = this.parsedPath, n = t.objectName, s = t.propertyName, r = t.propertyIndex;
    if (e || (e = i26.findNode(this.rootNode, t.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable,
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
          for (let u = 0; u < e.length; u++) if (e[u].name === c) {
            c = u;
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
    let a = e[s];
    if (a === void 0) {
      let c = t.nodeName;
      console.error("THREE.PropertyBinding: Trying to update property for track: " + c + "." + s + " but it wasn't found.", e);
      return;
    }
    let o = this.Versioning.None;
    this.targetObject = e, e.isMaterial === true ? o = this.Versioning.NeedsUpdate : e.isObject3D === true && (o = this.Versioning.MatrixWorldNeedsUpdate);
    let l = this.BindingType.Direct;
    if (r !== void 0) {
      if (s === "morphTargetInfluences") {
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
      l = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = r;
    } else a.fromArray !== void 0 && a.toArray !== void 0 ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (l = this.BindingType.EntireArray,
 this.resolvedProperty = a) : this.propertyName = s;
    this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][o];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
};
mt.Composite = cc;
mt.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
mt.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
mt.prototype.GetterByBindingType = [mt.prototype._getValue_direct, mt.prototype._getValue_array, mt.prototype._getValue_arrayElement, mt.prototype._getValue_toArray];
mt.prototype.SetterByBindingTypeAndVersioning = [[mt.prototype._setValue_direct, mt.prototype._setValue_direct_setNeedsUpdate, mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],
 [mt.prototype._setValue_array, mt.prototype._setValue_array_setNeedsUpdate, mt.prototype._setValue_array_setMatrixWorldNeedsUpdate], [mt.prototype._setValue_arrayElement,
 mt.prototype._setValue_arrayElement_setNeedsUpdate, mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [mt.prototype._setValue_fromArray,
 mt.prototype._setValue_fromArray_setNeedsUpdate, mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
var Lx = new Float32Array(1);
var Bh = new lt(), Br = class {
  constructor(e, t, n = 0, s = 1 / 0) {
    this.ray = new us(e, t), this.near = n, this.far = s, this.camera = null, this.layers = new ds(), this.params = { Mesh: {}, Line: { threshold: 1 },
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
    return Bh.identity().extractRotation(e.matrixWorld), this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(Bh),
 this;
  }
  intersectObject(e, t = true, n = []) {
    return hc(e, this, n, t), n.sort(zh), n;
  }
  intersectObjects(e, t = true, n = []) {
    for (let s = 0, r = e.length; s < r; s++) hc(e[s], this, n, t);
    return n.sort(zh), n;
  }
};
function zh(i28, e) {
  return i28.distance - e.distance;
}
function hc(i28, e, t, n) {
  let s = true;
  if (i28.layers.test(e.layers) && i28.raycast(e, t) === false && (s = false), s === true && n === true) {
    let r = i28.children;
    for (let a = 0, o = r.length; a < o; a++) hc(r[a], e, t, true);
  }
}
function Ic(i28, e, t, n) {
  let s = Wf(n);
  switch (t) {
    case vc:
      return i28 * e;
    case Aa:
      return i28 * e / s.components * s.byteLength;
    case Ca:
      return i28 * e / s.components * s.byteLength;
    case Sc:
      return i28 * e * 2 / s.components * s.byteLength;
    case Ra:
      return i28 * e * 2 / s.components * s.byteLength;
    case Mc:
      return i28 * e * 3 / s.components * s.byteLength;
    case qt:
      return i28 * e * 4 / s.components * s.byteLength;
    case Pa:
      return i28 * e * 4 / s.components * s.byteLength;
    case Gr:
    case Vr:
      return Math.floor((i28 + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Hr:
    case Wr:
      return Math.floor((i28 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Da:
    case Ua:
      return Math.max(i28, 16) * Math.max(e, 8) / 4;
    case Ia:
    case La:
      return Math.max(i28, 8) * Math.max(e, 8) / 2;
    case Na:
    case Fa:
      return Math.floor((i28 + 3) / 4) * Math.floor((e + 3) / 4) * 8;
    case Oa:
      return Math.floor((i28 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case Ba:
      return Math.floor((i28 + 3) / 4) * Math.floor((e + 3) / 4) * 16;
    case za:
      return Math.floor((i28 + 4) / 5) * Math.floor((e + 3) / 4) * 16;
    case ka:
      return Math.floor((i28 + 4) / 5) * Math.floor((e + 4) / 5) * 16;
    case Ga:
      return Math.floor((i28 + 5) / 6) * Math.floor((e + 4) / 5) * 16;
    case Va:
      return Math.floor((i28 + 5) / 6) * Math.floor((e + 5) / 6) * 16;
    case Ha:
      return Math.floor((i28 + 7) / 8) * Math.floor((e + 4) / 5) * 16;
    case Wa:
      return Math.floor((i28 + 7) / 8) * Math.floor((e + 5) / 6) * 16;
    case Xa:
      return Math.floor((i28 + 7) / 8) * Math.floor((e + 7) / 8) * 16;
    case Ya:
      return Math.floor((i28 + 9) / 10) * Math.floor((e + 4) / 5) * 16;
    case qa:
      return Math.floor((i28 + 9) / 10) * Math.floor((e + 5) / 6) * 16;
    case Za:
      return Math.floor((i28 + 9) / 10) * Math.floor((e + 7) / 8) * 16;
    case Ja:
      return Math.floor((i28 + 9) / 10) * Math.floor((e + 9) / 10) * 16;
    case $a:
      return Math.floor((i28 + 11) / 12) * Math.floor((e + 9) / 10) * 16;
    case Ka:
      return Math.floor((i28 + 11) / 12) * Math.floor((e + 11) / 12) * 16;
    case Qa:
    case ja:
    case el:
      return Math.ceil(i28 / 4) * Math.ceil(e / 4) * 16;
    case tl:
    case nl:
      return Math.ceil(i28 / 4) * Math.ceil(e / 4) * 8;
    case il:
    case sl:
      return Math.ceil(i28 / 4) * Math.ceil(e / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${t} format.`);
}
function Wf(i28) {
  switch (i28) {
    case en:
    case gc:
      return { byteLength: 1, components: 1 };
    case Ts:
    case xc:
    case hn:
      return { byteLength: 2, components: 1 };
    case Ta:
    case Ea:
      return { byteLength: 2, components: 4 };
    case li:
    case wa:
    case bn:
      return { byteLength: 4, components: 1 };
    case _c:
    case yc:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i28}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "180" } }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "180");
function Ku() {
  let i28 = null, e = false, t = null, n = null;
  function s(r, a) {
    t(r, a), n = i28.requestAnimationFrame(s);
  }
  return { start: function() {
    e !== true && t !== null && (n = i28.requestAnimationFrame(s), e = true);
  }, stop: function() {
    i28.cancelAnimationFrame(n), e = false;
  }, setAnimationLoop: function(r) {
    t = r;
  }, setContext: function(r) {
    i28 = r;
  } };
}
function Yf(i28) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(o, l) {
    let c = o.array, u = o.usage, h = c.byteLength, d = i28.createBuffer();
    i28.bindBuffer(l, d), i28.bufferData(l, c, u), o.onUploadCallback();
    let f;
    if (c instanceof Float32Array) f = i28.FLOAT;
    else if (typeof Float16Array < "u" && c instanceof Float16Array) f = i28.HALF_FLOAT;
    else if (c instanceof Uint16Array) o.isFloat16BufferAttribute ? f = i28.HALF_FLOAT : f = i28.UNSIGNED_SHORT;
    else if (c instanceof Int16Array) f = i28.SHORT;
    else if (c instanceof Uint32Array) f = i28.UNSIGNED_INT;
    else if (c instanceof Int32Array) f = i28.INT;
    else if (c instanceof Int8Array) f = i28.BYTE;
    else if (c instanceof Uint8Array) f = i28.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) f = i28.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + c);
    return { buffer: d, type: f, bytesPerElement: c.BYTES_PER_ELEMENT, version: o.version, size: h };
  }
  function n(o, l, c) {
    let u = l.array, h = l.updateRanges;
    if (i28.bindBuffer(c, o), h.length === 0) i28.bufferSubData(c, 0, u);
    else {
      h.sort((f, p) => f.start - p.start);
      let d = 0;
      for (let f = 1; f < h.length; f++) {
        let p = h[d], x = h[f];
        x.start <= p.start + p.count + 1 ? p.count = Math.max(p.count, x.start + x.count - p.start) : (++d, h[d] = x);
      }
      h.length = d + 1;
      for (let f = 0, p = h.length; f < p; f++) {
        let x = h[f];
        i28.bufferSubData(c, x.start * u.BYTES_PER_ELEMENT, u, x.start, x.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function s(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), e.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    let l = e.get(o);
    l && (i28.deleteBuffer(l.buffer), e.delete(o));
  }
  function a(o, l) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      let u = e.get(o);
      (!u || u.version < o.version) && e.set(o, { buffer: o.buffer, type: o.type, bytesPerElement: o.elementSize, version: o.version });
      return;
    }
    let c = e.get(o);
    if (c === void 0) e.set(o, t(o, l));
    else if (c.version < o.version) {
      if (c.size !== o.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(c.buffer, o, l), c.version = o.version;
    }
  }
  return { get: s, remove: r, update: a };
}
var qf = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Zf = `#ifdef USE_ALPHAHASH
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
#endif`, Jf = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, $f = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Kf = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, Qf = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, jf = `#ifdef USE_AOMAP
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
#endif`, ep = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, tp = `#ifdef USE_BATCHING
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
#endif`, np = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, ip = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, sp = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, rp = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, op = `#ifdef USE_IRIDESCENCE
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
#endif`, ap = `#ifdef USE_BUMPMAP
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
#endif`, lp = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, cp = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, hp = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, up = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, dp = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, fp = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, pp = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, mp = `#if defined( USE_COLOR_ALPHA )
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
#endif`, gp = `#define PI 3.141592653589793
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
} // validated`, xp = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, _p = `vec3 transformedNormal = objectNormal;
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
#endif`, yp = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, vp = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Mp = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Sp = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, bp = "gl_FragColor = linearToOutputTexel( gl_FragColor );", wp = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Tp = `#ifdef USE_ENVMAP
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
#endif`, Ep = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Ap = `#ifdef USE_ENVMAP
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
#endif`, Cp = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Rp = `#ifdef USE_ENVMAP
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
#endif`, Pp = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Ip = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Dp = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Lp = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Up = `#ifdef USE_GRADIENTMAP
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
}`, Np = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Fp = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Op = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Bp = `uniform bool receiveShadow;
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
#endif`, zp = `#ifdef USE_ENVMAP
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
#endif`, kp = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Gp = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Vp = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Hp = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Wp = `PhysicalMaterial material;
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
#endif`, Xp = `struct PhysicalMaterial {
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
}`, Yp = `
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
#endif`, qp = `#if defined( RE_IndirectDiffuse )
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
#endif`, Zp = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Jp = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, $p = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Kp = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Qp = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, jp = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, e0 = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, t0 = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, n0 = `#if defined( USE_POINTS_UV )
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
#endif`, i0 = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, s0 = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, r0 = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, o0 = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, a0 = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, l0 = `#ifdef USE_MORPHTARGETS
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
#endif`, c0 = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, h0 = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, u0 = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, d0 = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, f0 = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, p0 = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, m0 = `#ifdef USE_NORMALMAP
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
#endif`, g0 = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, x0 = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, _0 = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, y0 = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, v0 = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, M0 = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, S0 = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, b0 = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, w0 = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, T0 = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, E0 = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, A0 = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, C0 = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, R0 = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, P0 = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, I0 = `float getShadowMask() {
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
}`, D0 = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, L0 = `#ifdef USE_SKINNING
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
#endif`, U0 = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, N0 = `#ifdef USE_SKINNING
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
#endif`, F0 = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, O0 = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, B0 = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, z0 = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, k0 = `#ifdef USE_TRANSMISSION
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
#endif`, G0 = `#ifdef USE_TRANSMISSION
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
#endif`, V0 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, H0 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, W0 = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, X0 = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, Y0 = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, q0 = `uniform sampler2D t2D;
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
}`, Z0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, J0 = `#ifdef ENVMAP_TYPE_CUBE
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
}`, $0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, K0 = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Q0 = `#include <common>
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
}`, j0 = `#if DEPTH_PACKING == 3200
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
}`, em = `#define DISTANCE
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
}`, tm = `#define DISTANCE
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
}`, nm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, im = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, sm = `uniform float scale;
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
}`, rm = `uniform vec3 diffuse;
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
}`, om = `#include <common>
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
}`, am = `uniform vec3 diffuse;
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
}`, lm = `#define LAMBERT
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
}`, cm = `#define LAMBERT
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
}`, hm = `#define MATCAP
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
}`, um = `#define MATCAP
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
}`, dm = `#define NORMAL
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
}`, fm = `#define NORMAL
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
}`, pm = `#define PHONG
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
}`, mm = `#define PHONG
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
}`, gm = `#define STANDARD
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
}`, xm = `#define STANDARD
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
}`, _m = `#define TOON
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
}`, ym = `#define TOON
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
}`, vm = `uniform float size;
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
}`, Mm = `uniform vec3 diffuse;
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
}`, Sm = `#include <common>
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
}`, bm = `uniform vec3 color;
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
}`, wm = `uniform float rotation;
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
}`, Tm = `uniform vec3 diffuse;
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
}`, Qe = { alphahash_fragment: qf, alphahash_pars_fragment: Zf, alphamap_fragment: Jf, alphamap_pars_fragment: $f, alphatest_fragment: Kf, alphatest_pars_fragment: Qf,
 aomap_fragment: jf, aomap_pars_fragment: ep, batching_pars_vertex: tp, batching_vertex: np, begin_vertex: ip, beginnormal_vertex: sp, bsdfs: rp,
 iridescence_fragment: op, bumpmap_pars_fragment: ap, clipping_planes_fragment: lp, clipping_planes_pars_fragment: cp, clipping_planes_pars_vertex: hp,
 clipping_planes_vertex: up, color_fragment: dp, color_pars_fragment: fp, color_pars_vertex: pp, color_vertex: mp, common: gp, cube_uv_reflection_fragment: xp,
 defaultnormal_vertex: _p, displacementmap_pars_vertex: yp, displacementmap_vertex: vp, emissivemap_fragment: Mp, emissivemap_pars_fragment: Sp,
 colorspace_fragment: bp, colorspace_pars_fragment: wp, envmap_fragment: Tp, envmap_common_pars_fragment: Ep, envmap_pars_fragment: Ap, envmap_pars_vertex: Cp,
 envmap_physical_pars_fragment: zp, envmap_vertex: Rp, fog_vertex: Pp, fog_pars_vertex: Ip, fog_fragment: Dp, fog_pars_fragment: Lp, gradientmap_pars_fragment: Up,
 lightmap_pars_fragment: Np, lights_lambert_fragment: Fp, lights_lambert_pars_fragment: Op, lights_pars_begin: Bp, lights_toon_fragment: kp,
 lights_toon_pars_fragment: Gp, lights_phong_fragment: Vp, lights_phong_pars_fragment: Hp, lights_physical_fragment: Wp, lights_physical_pars_fragment: Xp,
 lights_fragment_begin: Yp, lights_fragment_maps: qp, lights_fragment_end: Zp, logdepthbuf_fragment: Jp, logdepthbuf_pars_fragment: $p, logdepthbuf_pars_vertex: Kp,
 logdepthbuf_vertex: Qp, map_fragment: jp, map_pars_fragment: e0, map_particle_fragment: t0, map_particle_pars_fragment: n0, metalnessmap_fragment: i0,
 metalnessmap_pars_fragment: s0, morphinstance_vertex: r0, morphcolor_vertex: o0, morphnormal_vertex: a0, morphtarget_pars_vertex: l0, morphtarget_vertex: c0,
 normal_fragment_begin: h0, normal_fragment_maps: u0, normal_pars_fragment: d0, normal_pars_vertex: f0, normal_vertex: p0, normalmap_pars_fragment: m0,
 clearcoat_normal_fragment_begin: g0, clearcoat_normal_fragment_maps: x0, clearcoat_pars_fragment: _0, iridescence_pars_fragment: y0, opaque_fragment: v0,
 packing: M0, premultiplied_alpha_fragment: S0, project_vertex: b0, dithering_fragment: w0, dithering_pars_fragment: T0, roughnessmap_fragment: E0,
 roughnessmap_pars_fragment: A0, shadowmap_pars_fragment: C0, shadowmap_pars_vertex: R0, shadowmap_vertex: P0, shadowmask_pars_fragment: I0,
 skinbase_vertex: D0, skinning_pars_vertex: L0, skinning_vertex: U0, skinnormal_vertex: N0, specularmap_fragment: F0, specularmap_pars_fragment: O0,
 tonemapping_fragment: B0, tonemapping_pars_fragment: z0, transmission_fragment: k0, transmission_pars_fragment: G0, uv_pars_fragment: V0, uv_pars_vertex: H0,
 uv_vertex: W0, worldpos_vertex: X0, background_vert: Y0, background_frag: q0, backgroundCube_vert: Z0, backgroundCube_frag: J0, cube_vert: $0,
 cube_frag: K0, depth_vert: Q0, depth_frag: j0, distanceRGBA_vert: em, distanceRGBA_frag: tm, equirect_vert: nm, equirect_frag: im, linedashed_vert: sm,
 linedashed_frag: rm, meshbasic_vert: om, meshbasic_frag: am, meshlambert_vert: lm, meshlambert_frag: cm, meshmatcap_vert: hm, meshmatcap_frag: um,
 meshnormal_vert: dm, meshnormal_frag: fm, meshphong_vert: pm, meshphong_frag: mm, meshphysical_vert: gm, meshphysical_frag: xm, meshtoon_vert: _m,
 meshtoon_frag: ym, points_vert: vm, points_frag: Mm, shadow_vert: Sm, shadow_frag: bm, sprite_vert: wm, sprite_frag: Tm }, ve = { common: {
 diffuse: { value: new Fe(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new Je() }, alphaMap: { value: null },
 alphaMapTransform: { value: new Je() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Je() } },
 envmap: { envMap: { value: null }, envMapRotation: { value: new Je() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 },
 refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new Je() } }, lightmap: {
 lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new Je() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: {
 value: new Je() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new Je() }, normalScale: {
 value: new oe(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new Je() }, displacementScale: {
 value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Je() } }, metalnessmap: {
 metalnessMap: { value: null }, metalnessMapTransform: { value: new Je() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: {
 value: new Je() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 },
 fogColor: { value: new Fe(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [],
 properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {
}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [],
 properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [],
 properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] },
 spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {
} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {
}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [],
 properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {
}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new Fe(16777215) }, opacity: { value: 1 }, size: {
 value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new Je() }, alphaTest: { value: 0 },
 uvTransform: { value: new Je() } }, sprite: { diffuse: { value: new Fe(16777215) }, opacity: { value: 1 }, center: { value: new oe(0.5, 0.5) },
 rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new Je() }, alphaMap: { value: null }, alphaMapTransform: { value: new Je() },
 alphaTest: { value: 0 } } }, Rn = { basic: { uniforms: Bt([ve.common, ve.specularmap, ve.envmap, ve.aomap, ve.lightmap, ve.fog]), vertexShader: Qe.meshbasic_vert,
 fragmentShader: Qe.meshbasic_frag }, lambert: { uniforms: Bt([ve.common, ve.specularmap, ve.envmap, ve.aomap, ve.lightmap, ve.emissivemap, ve.bumpmap,
 ve.normalmap, ve.displacementmap, ve.fog, ve.lights, { emissive: { value: new Fe(0) } }]), vertexShader: Qe.meshlambert_vert, fragmentShader: Qe.meshlambert_frag },
 phong: { uniforms: Bt([ve.common, ve.specularmap, ve.envmap, ve.aomap, ve.lightmap, ve.emissivemap, ve.bumpmap, ve.normalmap, ve.displacementmap,
 ve.fog, ve.lights, { emissive: { value: new Fe(0) }, specular: { value: new Fe(1118481) }, shininess: { value: 30 } }]), vertexShader: Qe.meshphong_vert,
 fragmentShader: Qe.meshphong_frag }, standard: { uniforms: Bt([ve.common, ve.envmap, ve.aomap, ve.lightmap, ve.emissivemap, ve.bumpmap, ve.normalmap,
 ve.displacementmap, ve.roughnessmap, ve.metalnessmap, ve.fog, ve.lights, { emissive: { value: new Fe(0) }, roughness: { value: 1 }, metalness: {
 value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: Qe.meshphysical_vert, fragmentShader: Qe.meshphysical_frag }, toon: { uniforms: Bt([ve.common,
 ve.aomap, ve.lightmap, ve.emissivemap, ve.bumpmap, ve.normalmap, ve.displacementmap, ve.gradientmap, ve.fog, ve.lights, { emissive: { value: new Fe(0) } }]),
 vertexShader: Qe.meshtoon_vert, fragmentShader: Qe.meshtoon_frag }, matcap: { uniforms: Bt([ve.common, ve.bumpmap, ve.normalmap, ve.displacementmap,
 ve.fog, { matcap: { value: null } }]), vertexShader: Qe.meshmatcap_vert, fragmentShader: Qe.meshmatcap_frag }, points: { uniforms: Bt([ve.points,
 ve.fog]), vertexShader: Qe.points_vert, fragmentShader: Qe.points_frag }, dashed: { uniforms: Bt([ve.common, ve.fog, { scale: { value: 1 },
 dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: Qe.linedashed_vert, fragmentShader: Qe.linedashed_frag }, depth: { uniforms: Bt([ve.common,
 ve.displacementmap]), vertexShader: Qe.depth_vert, fragmentShader: Qe.depth_frag }, normal: { uniforms: Bt([ve.common, ve.bumpmap, ve.normalmap,
 ve.displacementmap, { opacity: { value: 1 } }]), vertexShader: Qe.meshnormal_vert, fragmentShader: Qe.meshnormal_frag }, sprite: { uniforms: Bt([ve.sprite,
 ve.fog]), vertexShader: Qe.sprite_vert, fragmentShader: Qe.sprite_frag }, background: { uniforms: { uvTransform: { value: new Je() }, t2D: {
 value: null }, backgroundIntensity: { value: 1 } }, vertexShader: Qe.background_vert, fragmentShader: Qe.background_frag }, backgroundCube: {
 uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: {
 value: new Je() } }, vertexShader: Qe.backgroundCube_vert, fragmentShader: Qe.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null },
 tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: Qe.cube_vert, fragmentShader: Qe.cube_frag }, equirect: { uniforms: { tEquirect: {
 value: null } }, vertexShader: Qe.equirect_vert, fragmentShader: Qe.equirect_frag }, distanceRGBA: { uniforms: Bt([ve.common, ve.displacementmap,
 { referencePosition: { value: new F() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: Qe.distanceRGBA_vert, fragmentShader: Qe.distanceRGBA_frag },
 shadow: { uniforms: Bt([ve.lights, ve.fog, { color: { value: new Fe(0) }, opacity: { value: 1 } }]), vertexShader: Qe.shadow_vert, fragmentShader: Qe.shadow_frag } };
Rn.physical = { uniforms: Bt([Rn.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new Je() },
 clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new Je() }, clearcoatNormalScale: { value: new oe(1, 1) }, clearcoatRoughness: {
 value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new Je() }, dispersion: { value: 0 }, iridescence: {
 value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new Je() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: {
 value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new Je() },
 sheen: { value: 0 }, sheenColor: { value: new Fe(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new Je() }, sheenRoughness: {
 value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new Je() }, transmission: { value: 0 }, transmissionMap: {
 value: null }, transmissionMapTransform: { value: new Je() }, transmissionSamplerSize: { value: new oe() }, transmissionSamplerMap: { value: null },
 thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new Je() }, attenuationDistance: { value: 0 }, attenuationColor: {
 value: new Fe(0) }, specularColor: { value: new Fe(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new Je() },
 specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new Je() }, anisotropyVector: {
 value: new oe() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new Je() } }]), vertexShader: Qe.meshphysical_vert, fragmentShader: Qe.meshphysical_frag };
var ol = { r: 0, b: 0, g: 0 }, Ui = new an(), Em = new lt();
function Am(i28, e, t, n, s, r, a) {
  let o = new Fe(0), l = r === true ? 0 : 1, c, u, h = null, d = 0, f = null;
  function p(b) {
    let v = b.isScene === true ? b.background : null;
    return v && v.isTexture && (v = (b.backgroundBlurriness > 0 ? t : e).get(v)), v;
  }
  function x(b) {
    let v = false, P = p(b);
    P === null ? m(o, l) : P && P.isColor && (m(P, 1), v = true);
    let A = i28.xr.getEnvironmentBlendMode();
    A === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : A === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (i28.autoClear || v) && (n.buffers.depth.setTest(true),
 n.buffers.depth.setMask(true), n.buffers.color.setMask(true), i28.clear(i28.autoClearColor, i28.autoClearDepth, i28.autoClearStencil));
  }
  function g(b, v) {
    let P = p(v);
    P && (P.isCubeTexture || P.mapping === zr) ? (u === void 0 && (u = new Ze(new Yt(1, 1, 1), new wt({ name: "BackgroundCubeMaterial", uniforms: Li(Rn.backgroundCube.uniforms),
 vertexShader: Rn.backgroundCube.vertexShader, fragmentShader: Rn.backgroundCube.fragmentShader, side: Ut, depthTest: false, depthWrite: false,
 fog: false, allowOverride: false })), u.geometry.deleteAttribute("normal"), u.geometry.deleteAttribute("uv"), u.onBeforeRender = function(A,
 R, L) {
      this.matrixWorld.copyPosition(L.matrixWorld);
    }, Object.defineProperty(u.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), s.update(u)), Ui.copy(v.backgroundRotation), Ui.x *= -1, Ui.y *= -1, Ui.z *= -1, P.isCubeTexture && P.isRenderTargetTexture === false && (Ui.y *= -1,
 Ui.z *= -1), u.material.uniforms.envMap.value = P, u.material.uniforms.flipEnvMap.value = P.isCubeTexture && P.isRenderTargetTexture === false ? -1 : 1,
 u.material.uniforms.backgroundBlurriness.value = v.backgroundBlurriness, u.material.uniforms.backgroundIntensity.value = v.backgroundIntensity,
 u.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(Ui)), u.material.toneMapped = nt.getTransfer(P.colorSpace) !== rt,
 (h !== P || d !== P.version || f !== i28.toneMapping) && (u.material.needsUpdate = true, h = P, d = P.version, f = i28.toneMapping), u.layers.enableAll(),
 b.unshift(u, u.geometry, u.material, 0, 0, null)) : P && P.isTexture && (c === void 0 && (c = new Ze(new Wn(2, 2), new wt({ name: "BackgroundMaterial",
 uniforms: Li(Rn.background.uniforms), vertexShader: Rn.background.vertexShader, fragmentShader: Rn.background.fragmentShader, side: kn, depthTest: false,
 depthWrite: false, fog: false, allowOverride: false })), c.geometry.deleteAttribute("normal"), Object.defineProperty(c.material, "map", { get: function() {

      return this.uniforms.t2D.value;
    } }), s.update(c)), c.material.uniforms.t2D.value = P, c.material.uniforms.backgroundIntensity.value = v.backgroundIntensity, c.material.toneMapped = nt.getTransfer(P.colorSpace) !== rt,
 P.matrixAutoUpdate === true && P.updateMatrix(), c.material.uniforms.uvTransform.value.copy(P.matrix), (h !== P || d !== P.version || f !== i28.toneMapping) && (c.material.needsUpdate = true,
 h = P, d = P.version, f = i28.toneMapping), c.layers.enableAll(), b.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function m(b, v) {
    b.getRGB(ol, Ac(i28)), n.buffers.color.setClear(ol.r, ol.g, ol.b, v, a);
  }
  function S() {
    u !== void 0 && (u.geometry.dispose(), u.material.dispose(), u = void 0), c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0);
  }
  return { getClearColor: function() {
    return o;
  }, setClearColor: function(b, v = 1) {
    o.set(b), l = v, m(o, l);
  }, getClearAlpha: function() {
    return l;
  }, setClearAlpha: function(b) {
    l = b, m(o, l);
  }, render: x, addToRenderList: g, dispose: S };
}
function Cm(i28, e) {
  let t = i28.getParameter(i28.MAX_VERTEX_ATTRIBS), n = {}, s = d(null), r = s, a = false;
  function o(w, U, B, V, H) {
    let Z = false, Y = h(V, B, U);
    r !== Y && (r = Y, c(r.object)), Z = f(w, V, B, H), Z && p(w, V, B, H), H !== null && e.update(H, i28.ELEMENT_ARRAY_BUFFER), (Z || a) && (a = false,
 v(w, U, B, V), H !== null && i28.bindBuffer(i28.ELEMENT_ARRAY_BUFFER, e.get(H).buffer));
  }
  function l() {
    return i28.createVertexArray();
  }
  function c(w) {
    return i28.bindVertexArray(w);
  }
  function u(w) {
    return i28.deleteVertexArray(w);
  }
  function h(w, U, B) {
    let V = B.wireframe === true, H = n[w.id];
    H === void 0 && (H = {}, n[w.id] = H);
    let Z = H[U.id];
    Z === void 0 && (Z = {}, H[U.id] = Z);
    let Y = Z[V];
    return Y === void 0 && (Y = d(l()), Z[V] = Y), Y;
  }
  function d(w) {
    let U = [], B = [], V = [];
    for (let H = 0; H < t; H++) U[H] = 0, B[H] = 0, V[H] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: U, enabledAttributes: B, attributeDivisors: V, object: w, attributes: {
}, index: null };
  }
  function f(w, U, B, V) {
    let H = r.attributes, Z = U.attributes, Y = 0, D = B.getAttributes();
    for (let I in D) if (D[I].location >= 0) {
      let ee = H[I], Q = Z[I];
      if (Q === void 0 && (I === "instanceMatrix" && w.instanceMatrix && (Q = w.instanceMatrix), I === "instanceColor" && w.instanceColor && (Q = w.instanceColor)),
 ee === void 0 || ee.attribute !== Q || Q && ee.data !== Q.data) return true;
      Y++;
    }
    return r.attributesNum !== Y || r.index !== V;
  }
  function p(w, U, B, V) {
    let H = {}, Z = U.attributes, Y = 0, D = B.getAttributes();
    for (let I in D) if (D[I].location >= 0) {
      let ee = Z[I];
      ee === void 0 && (I === "instanceMatrix" && w.instanceMatrix && (ee = w.instanceMatrix), I === "instanceColor" && w.instanceColor && (ee = w.instanceColor));
      let Q = {};
      Q.attribute = ee, ee && ee.data && (Q.data = ee.data), H[I] = Q, Y++;
    }
    r.attributes = H, r.attributesNum = Y, r.index = V;
  }
  function x() {
    let w = r.newAttributes;
    for (let U = 0, B = w.length; U < B; U++) w[U] = 0;
  }
  function g(w) {
    m(w, 0);
  }
  function m(w, U) {
    let B = r.newAttributes, V = r.enabledAttributes, H = r.attributeDivisors;
    B[w] = 1, V[w] === 0 && (i28.enableVertexAttribArray(w), V[w] = 1), H[w] !== U && (i28.vertexAttribDivisor(w, U), H[w] = U);
  }
  function S() {
    let w = r.newAttributes, U = r.enabledAttributes;
    for (let B = 0, V = U.length; B < V; B++) U[B] !== w[B] && (i28.disableVertexAttribArray(B), U[B] = 0);
  }
  function b(w, U, B, V, H, Z, Y) {
    Y === true ? i28.vertexAttribIPointer(w, U, B, H, Z) : i28.vertexAttribPointer(w, U, B, V, H, Z);
  }
  function v(w, U, B, V) {
    x();
    let H = V.attributes, Z = B.getAttributes(), Y = U.defaultAttributeValues;
    for (let D in Z) {
      let I = Z[D];
      if (I.location >= 0) {
        let W = H[D];
        if (W === void 0 && (D === "instanceMatrix" && w.instanceMatrix && (W = w.instanceMatrix), D === "instanceColor" && w.instanceColor && (W = w.instanceColor)),
 W !== void 0) {
          let ee = W.normalized, Q = W.itemSize, Me = e.get(W);
          if (Me === void 0) continue;
          let Ue = Me.buffer, ke = Me.type, Ae = Me.bytesPerElement, J = ke === i28.INT || ke === i28.UNSIGNED_INT || W.gpuType === wa;
          if (W.isInterleavedBufferAttribute) {
            let ie = W.data, ye = ie.stride, Se = W.offset;
            if (ie.isInstancedInterleavedBuffer) {
              for (let ge = 0; ge < I.locationSize; ge++) m(I.location + ge, ie.meshPerAttribute);
              w.isInstancedMesh !== true && V._maxInstanceCount === void 0 && (V._maxInstanceCount = ie.meshPerAttribute * ie.count);
            } else for (let ge = 0; ge < I.locationSize; ge++) g(I.location + ge);
            i28.bindBuffer(i28.ARRAY_BUFFER, Ue);
            for (let ge = 0; ge < I.locationSize; ge++) b(I.location + ge, Q / I.locationSize, ke, ee, ye * Ae, (Se + Q / I.locationSize * ge) * Ae,
 J);
          } else {
            if (W.isInstancedBufferAttribute) {
              for (let ie = 0; ie < I.locationSize; ie++) m(I.location + ie, W.meshPerAttribute);
              w.isInstancedMesh !== true && V._maxInstanceCount === void 0 && (V._maxInstanceCount = W.meshPerAttribute * W.count);
            } else for (let ie = 0; ie < I.locationSize; ie++) g(I.location + ie);
            i28.bindBuffer(i28.ARRAY_BUFFER, Ue);
            for (let ie = 0; ie < I.locationSize; ie++) b(I.location + ie, Q / I.locationSize, ke, ee, Q * Ae, Q / I.locationSize * ie * Ae,
 J);
          }
        } else if (Y !== void 0) {
          let ee = Y[D];
          if (ee !== void 0) switch (ee.length) {
            case 2:
              i28.vertexAttrib2fv(I.location, ee);
              break;
            case 3:
              i28.vertexAttrib3fv(I.location, ee);
              break;
            case 4:
              i28.vertexAttrib4fv(I.location, ee);
              break;
            default:
              i28.vertexAttrib1fv(I.location, ee);
          }
        }
      }
    }
    S();
  }
  function P() {
    L();
    for (let w in n) {
      let U = n[w];
      for (let B in U) {
        let V = U[B];
        for (let H in V) u(V[H].object), delete V[H];
        delete U[B];
      }
      delete n[w];
    }
  }
  function A(w) {
    if (n[w.id] === void 0) return;
    let U = n[w.id];
    for (let B in U) {
      let V = U[B];
      for (let H in V) u(V[H].object), delete V[H];
      delete U[B];
    }
    delete n[w.id];
  }
  function R(w) {
    for (let U in n) {
      let B = n[U];
      if (B[w.id] === void 0) continue;
      let V = B[w.id];
      for (let H in V) u(V[H].object), delete V[H];
      delete B[w.id];
    }
  }
  function L() {
    T(), a = true, r !== s && (r = s, c(r.object));
  }
  function T() {
    s.geometry = null, s.program = null, s.wireframe = false;
  }
  return { setup: o, reset: L, resetDefaultState: T, dispose: P, releaseStatesOfGeometry: A, releaseStatesOfProgram: R, initAttributes: x, enableAttribute: g,
 disableUnusedAttributes: S };
}
function Rm(i28, e, t) {
  let n;
  function s(c) {
    n = c;
  }
  function r(c, u) {
    i28.drawArrays(n, c, u), t.update(u, n, 1);
  }
  function a(c, u, h) {
    h !== 0 && (i28.drawArraysInstanced(n, c, u, h), t.update(u, n, h));
  }
  function o(c, u, h) {
    if (h === 0) return;
    e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, u, 0, h);
    let f = 0;
    for (let p = 0; p < h; p++) f += u[p];
    t.update(f, n, 1);
  }
  function l(c, u, h, d) {
    if (h === 0) return;
    let f = e.get("WEBGL_multi_draw");
    if (f === null) for (let p = 0; p < c.length; p++) a(c[p], u[p], d[p]);
    else {
      f.multiDrawArraysInstancedWEBGL(n, c, 0, u, 0, d, 0, h);
      let p = 0;
      for (let x = 0; x < h; x++) p += u[x] * d[x];
      t.update(p, n, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = l;
}
function Pm(i28, e, t, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (e.has("EXT_texture_filter_anisotropic") === true) {
      let R = e.get("EXT_texture_filter_anisotropic");
      s = i28.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function a(R) {
    return !(R !== qt && n.convert(R) !== i28.getParameter(i28.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(R) {
    let L = R === hn && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
    return !(R !== en && n.convert(R) !== i28.getParameter(i28.IMPLEMENTATION_COLOR_READ_TYPE) && R !== bn && !L);
  }
  function l(R) {
    if (R === "highp") {
      if (i28.getShaderPrecisionFormat(i28.VERTEX_SHADER, i28.HIGH_FLOAT).precision > 0 && i28.getShaderPrecisionFormat(i28.FRAGMENT_SHADER,
 i28.HIGH_FLOAT).precision > 0) return "highp";
      R = "mediump";
    }
    return R === "mediump" && i28.getShaderPrecisionFormat(i28.VERTEX_SHADER, i28.MEDIUM_FLOAT).precision > 0 && i28.getShaderPrecisionFormat(i28.FRAGMENT_SHADER,
 i28.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let c = t.precision !== void 0 ? t.precision : "highp", u = l(c);
  u !== c && (console.warn("THREE.WebGLRenderer:", c, "not supported, using", u, "instead."), c = u);
  let h = t.logarithmicDepthBuffer === true, d = t.reversedDepthBuffer === true && e.has("EXT_clip_control"), f = i28.getParameter(i28.MAX_TEXTURE_IMAGE_UNITS),
 p = i28.getParameter(i28.MAX_VERTEX_TEXTURE_IMAGE_UNITS), x = i28.getParameter(i28.MAX_TEXTURE_SIZE), g = i28.getParameter(i28.MAX_CUBE_MAP_TEXTURE_SIZE),
 m = i28.getParameter(i28.MAX_VERTEX_ATTRIBS), S = i28.getParameter(i28.MAX_VERTEX_UNIFORM_VECTORS), b = i28.getParameter(i28.MAX_VARYING_VECTORS),
 v = i28.getParameter(i28.MAX_FRAGMENT_UNIFORM_VECTORS), P = p > 0, A = i28.getParameter(i28.MAX_SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: l, textureFormatReadable: a, textureTypeReadable: o, precision: c, logarithmicDepthBuffer: h,
 reversedDepthBuffer: d, maxTextures: f, maxVertexTextures: p, maxTextureSize: x, maxCubemapSize: g, maxAttributes: m, maxVertexUniforms: S,
 maxVaryings: b, maxFragmentUniforms: v, vertexTextures: P, maxSamples: A };
}
function Im(i28) {
  let e = this, t = null, n = 0, s = false, r = false, a = new on(), o = new Je(), l = { value: null, needsUpdate: false };
  this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(h, d) {
    let f = h.length !== 0 || d || n !== 0 || s;
    return s = d, n = h.length, f;
  }, this.beginShadows = function() {
    r = true, u(null);
  }, this.endShadows = function() {
    r = false;
  }, this.setGlobalState = function(h, d) {
    t = u(h, d, 0);
  }, this.setState = function(h, d, f) {
    let p = h.clippingPlanes, x = h.clipIntersection, g = h.clipShadows, m = i28.get(h);
    if (!s || p === null || p.length === 0 || r && !g) r ? u(null) : c();
    else {
      let S = r ? 0 : n, b = S * 4, v = m.clippingState || null;
      l.value = v, v = u(p, d, b, f);
      for (let P = 0; P !== b; ++P) v[P] = t[P];
      m.clippingState = v, this.numIntersection = x ? this.numPlanes : 0, this.numPlanes += S;
    }
  };
  function c() {
    l.value !== t && (l.value = t, l.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
  }
  function u(h, d, f, p) {
    let x = h !== null ? h.length : 0, g = null;
    if (x !== 0) {
      if (g = l.value, p !== true || g === null) {
        let m = f + x * 4, S = d.matrixWorldInverse;
        o.getNormalMatrix(S), (g === null || g.length < m) && (g = new Float32Array(m));
        for (let b = 0, v = f; b !== x; ++b, v += 4) a.copy(h[b]).applyMatrix4(S, o), a.normal.toArray(g, v), g[v + 3] = a.constant;
      }
      l.value = g, l.needsUpdate = true;
    }
    return e.numPlanes = x, e.numIntersection = 0, g;
  }
}
function Dm(i28) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(a, o) {
    return o === Ma ? a.mapping = Ii : o === Sa && (a.mapping = Di), a;
  }
  function n(a) {
    if (a && a.isTexture) {
      let o = a.mapping;
      if (o === Ma || o === Sa) if (e.has(a)) {
        let l = e.get(a).texture;
        return t(l, a.mapping);
      } else {
        let l = a.image;
        if (l && l.height > 0) {
          let c = new Bo(l.height);
          return c.fromEquirectangularTexture(i28, a), e.set(a, c), a.addEventListener("dispose", s), t(c.texture, a.mapping);
        } else return null;
      }
    }
    return a;
  }
  function s(a) {
    let o = a.target;
    o.removeEventListener("dispose", s);
    let l = e.get(o);
    l !== void 0 && (e.delete(o), l.dispose());
  }
  function r() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: n, dispose: r };
}
var Rs = 4, Cu = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Oi = 20, Dc = new Xn(), Ru = new Fe(), Lc = null, Uc = 0, Nc = 0, Fc = false, Fi = (1 + Math.sqrt(5)) / 2,
 Cs = 1 / Fi, Pu = [new F(-Fi, Cs, 0), new F(Fi, Cs, 0), new F(-Cs, 0, Fi), new F(Cs, 0, Fi), new F(0, Fi, -Cs), new F(0, Fi, Cs), new F(-1,
 1, -1), new F(1, 1, -1), new F(-1, 1, 1), new F(1, 1, 1)], Lm = new F(), Is = class {
  constructor(e) {
    this._renderer = e, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [],
 this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  fromScene(e, t = 0, n = 0.1, s = 100, r = {}) {
    let { size: a = 256, position: o = Lm } = r;
    Lc = this._renderer.getRenderTarget(), Uc = this._renderer.getActiveCubeFace(), Nc = this._renderer.getActiveMipmapLevel(), Fc = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false, this._setSize(a);
    let l = this._allocateTargets();
    return l.depthBuffer = true, this._sceneToCubeUV(e, n, s, l, o), t > 0 && this._blur(l, 0, 0, t), this._applyPMREM(l), this._cleanup(l),
 l;
  }
  fromEquirectangular(e, t = null) {
    return this._fromTexture(e, t);
  }
  fromCubemap(e, t = null) {
    return this._fromTexture(e, t);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Lu(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Du(), this._compileMaterial(this._equirectMaterial));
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
    this._renderer.setRenderTarget(Lc, Uc, Nc), this._renderer.xr.enabled = Fc, e.scissorTest = false, al(e, 0, 0, e.width, e.height);
  }
  _fromTexture(e, t) {
    e.mapping === Ii || e.mapping === Di ? this._setSize(e.image.length === 0 ? 16 : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4),
 Lc = this._renderer.getRenderTarget(), Uc = this._renderer.getActiveCubeFace(), Nc = this._renderer.getActiveMipmapLevel(), Fc = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false;
    let n = t || this._allocateTargets();
    return this._textureToCubeUV(e, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    let e = 3 * Math.max(this._cubeSize, 112), t = 4 * this._cubeSize, n = { magFilter: xn, minFilter: xn, generateMipmaps: false, type: hn,
 format: qt, colorSpace: Si, depthBuffer: false }, s = Iu(e, t, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== e || this._pingPongRenderTarget.height !== t) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Iu(e, t, n);
      let { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Um(r)), this._blurMaterial = Nm(r, e, t);
    }
    return s;
  }
  _compileMaterial(e) {
    let t = new Ze(this._lodPlanes[0], e);
    this._renderer.compile(t, Dc);
  }
  _sceneToCubeUV(e, t, n, s, r) {
    let l = new Pt(90, 1, t, n), c = [1, -1, 1, 1, 1, 1], u = [1, 1, 1, -1, -1, -1], h = this._renderer, d = h.autoClear, f = h.toneMapping;
    h.getClearColor(Ru), h.toneMapping = Sn, h.autoClear = false, h.state.buffers.depth.getReversed() && (h.setRenderTarget(s), h.clearDepth(),
 h.setRenderTarget(null));
    let x = new bt({ name: "PMREM.Background", side: Ut, depthWrite: false, depthTest: false }), g = new Ze(new Yt(), x), m = false, S = e.background;
    S ? S.isColor && (x.color.copy(S), e.background = null, m = true) : (x.color.copy(Ru), m = true);
    for (let b = 0; b < 6; b++) {
      let v = b % 3;
      v === 0 ? (l.up.set(0, c[b], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x + u[b], r.y, r.z)) : v === 1 ? (l.up.set(0, 0, c[b]), l.position.set(r.x,
 r.y, r.z), l.lookAt(r.x, r.y + u[b], r.z)) : (l.up.set(0, c[b], 0), l.position.set(r.x, r.y, r.z), l.lookAt(r.x, r.y, r.z + u[b]));
      let P = this._cubeSize;
      al(s, v * P, b > 2 ? P : 0, P, P), h.setRenderTarget(s), m && h.render(g, l), h.render(e, l);
    }
    g.geometry.dispose(), g.material.dispose(), h.toneMapping = f, h.autoClear = d, e.background = S;
  }
  _textureToCubeUV(e, t) {
    let n = this._renderer, s = e.mapping === Ii || e.mapping === Di;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = Lu()), this._cubemapMaterial.uniforms.flipEnvMap.value = e.isRenderTargetTexture === false ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Du());
    let r = s ? this._cubemapMaterial : this._equirectMaterial, a = new Ze(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = e;
    let l = this._cubeSize;
    al(t, 0, 0, 3 * l, 2 * l), n.setRenderTarget(t), n.render(a, Dc);
  }
  _applyPMREM(e) {
    let t = this._renderer, n = t.autoClear;
    t.autoClear = false;
    let s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      let a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = Pu[(s - r - 1) % Pu.length];
      this._blur(e, r - 1, r, a, o);
    }
    t.autoClear = n;
  }
  _blur(e, t, n, s, r) {
    let a = this._pingPongRenderTarget;
    this._halfBlur(e, a, t, n, s, "latitudinal", r), this._halfBlur(a, e, n, n, s, "longitudinal", r);
  }
  _halfBlur(e, t, n, s, r, a, o) {
    let l = this._renderer, c = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
    let u = 3, h = new Ze(this._lodPlanes[s], c), d = c.uniforms, f = this._sizeLods[n] - 1, p = isFinite(r) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * Oi - 1),
 x = r / p, g = isFinite(r) ? 1 + Math.floor(u * x) : Oi;
    g > Oi && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Oi}`);
    let m = [], S = 0;
    for (let R = 0; R < Oi; ++R) {
      let L = R / x, T = Math.exp(-L * L / 2);
      m.push(T), R === 0 ? S += T : R < g && (S += 2 * T);
    }
    for (let R = 0; R < m.length; R++) m[R] = m[R] / S;
    d.envMap.value = e.texture, d.samples.value = g, d.weights.value = m, d.latitudinal.value = a === "latitudinal", o && (d.poleAxis.value = o);
    let { _lodMax: b } = this;
    d.dTheta.value = p, d.mipInt.value = b - n;
    let v = this._sizeLods[s], P = 3 * v * (s > b - Rs ? s - b + Rs : 0), A = 4 * (this._cubeSize - v);
    al(t, P, A, 3 * v, 2 * v), l.setRenderTarget(t), l.render(h, Dc);
  }
};
function Um(i28) {
  let e = [], t = [], n = [], s = i28, r = i28 - Rs + 1 + Cu.length;
  for (let a = 0; a < r; a++) {
    let o = Math.pow(2, s);
    t.push(o);
    let l = 1 / o;
    a > i28 - Rs ? l = Cu[a - i28 + Rs - 1] : a === 0 && (l = 0), n.push(l);
    let c = 1 / (o - 2), u = -c, h = 1 + c, d = [u, u, h, u, h, h, u, u, h, h, u, h], f = 6, p = 6, x = 3, g = 2, m = 1, S = new Float32Array(x * p * f),
 b = new Float32Array(g * p * f), v = new Float32Array(m * p * f);
    for (let A = 0; A < f; A++) {
      let R = A % 3 * 2 / 3 - 1, L = A > 2 ? 0 : -1, T = [R, L, 0, R + 2 / 3, L, 0, R + 2 / 3, L + 1, 0, R, L, 0, R + 2 / 3, L + 1, 0, R, L + 1,
 0];
      S.set(T, x * p * A), b.set(d, g * p * A);
      let w = [A, A, A, A, A, A];
      v.set(w, m * p * A);
    }
    let P = new Mt();
    P.setAttribute("position", new Lt(S, x)), P.setAttribute("uv", new Lt(b, g)), P.setAttribute("faceIndex", new Lt(v, m)), e.push(P), s > Rs && s--;
  }
  return { lodPlanes: e, sizeLods: t, sigmas: n };
}
function Iu(i28, e, t) {
  let n = new It(i28, e, t);
  return n.texture.mapping = zr, n.texture.name = "PMREM.cubeUv", n.scissorTest = true, n;
}
function al(i28, e, t, n, s) {
  i28.viewport.set(e, t, n, s), i28.scissor.set(e, t, n, s);
}
function Nm(i28, e, t) {
  let n = new Float32Array(Oi), s = new F(0, 1, 0);
  return new wt({ name: "SphericalGaussianBlur", defines: { n: Oi, CUBEUV_TEXEL_WIDTH: 1 / e, CUBEUV_TEXEL_HEIGHT: 1 / t, CUBEUV_MAX_MIP: `${i28}.0` },
 uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: n }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: {
 value: 0 }, poleAxis: { value: s } }, vertexShader: Yc(), fragmentShader: `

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
		`, blending: Mn, depthTest: false, depthWrite: false });
}
function Du() {
  return new wt({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: Yc(), fragmentShader: `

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
		`, blending: Mn, depthTest: false, depthWrite: false });
}
function Lu() {
  return new wt({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: Yc(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: Mn, depthTest: false, depthWrite: false });
}
function Yc() {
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
function Fm(i28) {
  let e = /* @__PURE__ */ new WeakMap(), t = null;
  function n(o) {
    if (o && o.isTexture) {
      let l = o.mapping, c = l === Ma || l === Sa, u = l === Ii || l === Di;
      if (c || u) {
        let h = e.get(o), d = h !== void 0 ? h.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== d) return t === null && (t = new Is(i28)), h = c ? t.fromEquirectangular(o, h) : t.fromCubemap(o,
 h), h.texture.pmremVersion = o.pmremVersion, e.set(o, h), h.texture;
        if (h !== void 0) return h.texture;
        {
          let f = o.image;
          return c && f && f.height > 0 || u && f && s(f) ? (t === null && (t = new Is(i28)), h = c ? t.fromEquirectangular(o) : t.fromCubemap(o),
 h.texture.pmremVersion = o.pmremVersion, e.set(o, h), o.addEventListener("dispose", r), h.texture) : null;
        }
      }
    }
    return o;
  }
  function s(o) {
    let l = 0, c = 6;
    for (let u = 0; u < c; u++) o[u] !== void 0 && l++;
    return l === c;
  }
  function r(o) {
    let l = o.target;
    l.removeEventListener("dispose", r);
    let c = e.get(l);
    c !== void 0 && (e.delete(l), c.dispose());
  }
  function a() {
    e = /* @__PURE__ */ new WeakMap(), t !== null && (t.dispose(), t = null);
  }
  return { get: n, dispose: a };
}
function Om(i28) {
  let e = {};
  function t(n) {
    if (e[n] !== void 0) return e[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s = i28.getExtension("WEBGL_depth_texture") || i28.getExtension("MOZ_WEBGL_depth_texture") || i28.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s = i28.getExtension("EXT_texture_filter_anisotropic") || i28.getExtension("MOZ_EXT_texture_filter_anisotropic") || i28.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s = i28.getExtension("WEBGL_compressed_texture_s3tc") || i28.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i28.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s = i28.getExtension("WEBGL_compressed_texture_pvrtc") || i28.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i28.getExtension(n);
    }
    return e[n] = s, s;
  }
  return { has: function(n) {
    return t(n) !== null;
  }, init: function() {
    t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"),
 t("WEBGL_render_shared_exponent");
  }, get: function(n) {
    let s = t(n);
    return s === null && cs("THREE.WebGLRenderer: " + n + " extension not supported."), s;
  } };
}
function Bm(i28, e, t, n) {
  let s = {}, r = /* @__PURE__ */ new WeakMap();
  function a(h) {
    let d = h.target;
    d.index !== null && e.remove(d.index);
    for (let p in d.attributes) e.remove(d.attributes[p]);
    d.removeEventListener("dispose", a), delete s[d.id];
    let f = r.get(d);
    f && (e.remove(f), r.delete(d)), n.releaseStatesOfGeometry(d), d.isInstancedBufferGeometry === true && delete d._maxInstanceCount, t.memory.geometries--;
  }
  function o(h, d) {
    return s[d.id] === true || (d.addEventListener("dispose", a), s[d.id] = true, t.memory.geometries++), d;
  }
  function l(h) {
    let d = h.attributes;
    for (let f in d) e.update(d[f], i28.ARRAY_BUFFER);
  }
  function c(h) {
    let d = [], f = h.index, p = h.attributes.position, x = 0;
    if (f !== null) {
      let S = f.array;
      x = f.version;
      for (let b = 0, v = S.length; b < v; b += 3) {
        let P = S[b + 0], A = S[b + 1], R = S[b + 2];
        d.push(P, A, A, R, R, P);
      }
    } else if (p !== void 0) {
      let S = p.array;
      x = p.version;
      for (let b = 0, v = S.length / 3 - 1; b < v; b += 3) {
        let P = b + 0, A = b + 1, R = b + 2;
        d.push(P, A, A, R, R, P);
      }
    } else return;
    let g = new (Ec(d) ? fr : dr)(d, 1);
    g.version = x;
    let m = r.get(h);
    m && e.remove(m), r.set(h, g);
  }
  function u(h) {
    let d = r.get(h);
    if (d) {
      let f = h.index;
      f !== null && d.version < f.version && c(h);
    } else c(h);
    return r.get(h);
  }
  return { get: o, update: l, getWireframeAttribute: u };
}
function zm(i28, e, t) {
  let n;
  function s(d) {
    n = d;
  }
  let r, a;
  function o(d) {
    r = d.type, a = d.bytesPerElement;
  }
  function l(d, f) {
    i28.drawElements(n, f, r, d * a), t.update(f, n, 1);
  }
  function c(d, f, p) {
    p !== 0 && (i28.drawElementsInstanced(n, f, r, d * a, p), t.update(f, n, p));
  }
  function u(d, f, p) {
    if (p === 0) return;
    e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, r, d, 0, p);
    let g = 0;
    for (let m = 0; m < p; m++) g += f[m];
    t.update(g, n, 1);
  }
  function h(d, f, p, x) {
    if (p === 0) return;
    let g = e.get("WEBGL_multi_draw");
    if (g === null) for (let m = 0; m < d.length; m++) c(d[m] / a, f[m], x[m]);
    else {
      g.multiDrawElementsInstancedWEBGL(n, f, 0, r, d, 0, x, 0, p);
      let m = 0;
      for (let S = 0; S < p; S++) m += f[S] * x[S];
      t.update(m, n, 1);
    }
  }
  this.setMode = s, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = u, this.renderMultiDrawInstances = h;
}
function km(i28) {
  let e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, a, o) {
    switch (t.calls++, a) {
      case i28.TRIANGLES:
        t.triangles += o * (r / 3);
        break;
      case i28.LINES:
        t.lines += o * (r / 2);
        break;
      case i28.LINE_STRIP:
        t.lines += o * (r - 1);
        break;
      case i28.LINE_LOOP:
        t.lines += o * r;
        break;
      case i28.POINTS:
        t.points += o * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function s() {
    t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
  }
  return { memory: e, render: t, programs: null, autoReset: true, reset: s, update: n };
}
function Gm(i28, e, t) {
  let n = /* @__PURE__ */ new WeakMap(), s = new at();
  function r(a, o, l) {
    let c = a.morphTargetInfluences, u = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, h = u !== void 0 ? u.length : 0,
 d = n.get(o);
    if (d === void 0 || d.count !== h) {
      let T = function() {
        R.dispose(), n.delete(o), o.removeEventListener("dispose", T);
      };
      d !== void 0 && d.texture.dispose();
      let f = o.morphAttributes.position !== void 0, p = o.morphAttributes.normal !== void 0, x = o.morphAttributes.color !== void 0, g = o.morphAttributes.position || [],
 m = o.morphAttributes.normal || [], S = o.morphAttributes.color || [], b = 0;
      f === true && (b = 1), p === true && (b = 2), x === true && (b = 3);
      let v = o.attributes.position.count * b, P = 1;
      v > e.maxTextureSize && (P = Math.ceil(v / e.maxTextureSize), v = e.maxTextureSize);
      let A = new Float32Array(v * P * 4 * h), R = new ur(A, v, P, h);
      R.type = bn, R.needsUpdate = true;
      let L = b * 4;
      for (let w = 0; w < h; w++) {
        let U = g[w], B = m[w], V = S[w], H = v * P * 4 * w;
        for (let Z = 0; Z < U.count; Z++) {
          let Y = Z * L;
          f === true && (s.fromBufferAttribute(U, Z), A[H + Y + 0] = s.x, A[H + Y + 1] = s.y, A[H + Y + 2] = s.z, A[H + Y + 3] = 0), p === true && (s.fromBufferAttribute(B,
 Z), A[H + Y + 4] = s.x, A[H + Y + 5] = s.y, A[H + Y + 6] = s.z, A[H + Y + 7] = 0), x === true && (s.fromBufferAttribute(V, Z), A[H + Y + 8] = s.x,
 A[H + Y + 9] = s.y, A[H + Y + 10] = s.z, A[H + Y + 11] = V.itemSize === 4 ? s.w : 1);
        }
      }
      d = { count: h, texture: R, size: new oe(v, P) }, n.set(o, d), o.addEventListener("dispose", T);
    }
    if (a.isInstancedMesh === true && a.morphTexture !== null) l.getUniforms().setValue(i28, "morphTexture", a.morphTexture, t);
    else {
      let f = 0;
      for (let x = 0; x < c.length; x++) f += c[x];
      let p = o.morphTargetsRelative ? 1 : 1 - f;
      l.getUniforms().setValue(i28, "morphTargetBaseInfluence", p), l.getUniforms().setValue(i28, "morphTargetInfluences", c);
    }
    l.getUniforms().setValue(i28, "morphTargetsTexture", d.texture, t), l.getUniforms().setValue(i28, "morphTargetsTextureSize", d.size);
  }
  return { update: r };
}
function Vm(i28, e, t, n) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(l) {
    let c = n.render.frame, u = l.geometry, h = e.get(l, u);
    if (s.get(h) !== c && (e.update(h), s.set(h, c)), l.isInstancedMesh && (l.hasEventListener("dispose", o) === false && l.addEventListener("dispose",
 o), s.get(l) !== c && (t.update(l.instanceMatrix, i28.ARRAY_BUFFER), l.instanceColor !== null && t.update(l.instanceColor, i28.ARRAY_BUFFER),
 s.set(l, c))), l.isSkinnedMesh) {
      let d = l.skeleton;
      s.get(d) !== c && (d.update(), s.set(d, c));
    }
    return h;
  }
  function a() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function o(l) {
    let c = l.target;
    c.removeEventListener("dispose", o), t.remove(c.instanceMatrix), c.instanceColor !== null && t.remove(c.instanceColor);
  }
  return { update: r, dispose: a };
}
var Qu = new Vt(), Uu = new Mr(1, 1), ju = new ur(), ed = new Fo(), td = new mr(), Nu = [], Fu = [], Ou = new Float32Array(16), Bu = new Float32Array(9),
 zu = new Float32Array(4);
function Ds(i28, e, t) {
  let n = i28[0];
  if (n <= 0 || n > 0) return i28;
  let s = e * t, r = Nu[s];
  if (r === void 0 && (r = new Float32Array(s), Nu[s] = r), e !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== e; ++a) o += t, i28[a].toArray(r, o);
  }
  return r;
}
function Et(i28, e) {
  if (i28.length !== e.length) return false;
  for (let t = 0, n = i28.length; t < n; t++) if (i28[t] !== e[t]) return false;
  return true;
}
function At(i28, e) {
  for (let t = 0, n = e.length; t < n; t++) i28[t] = e[t];
}
function hl(i28, e) {
  let t = Fu[e];
  t === void 0 && (t = new Int32Array(e), Fu[e] = t);
  for (let n = 0; n !== e; ++n) t[n] = i28.allocateTextureUnit();
  return t;
}
function Hm(i28, e) {
  let t = this.cache;
  t[0] !== e && (i28.uniform1f(this.addr, e), t[0] = e);
}
function Wm(i28, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i28.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Et(t, e)) return;
    i28.uniform2fv(this.addr, e), At(t, e);
  }
}
function Xm(i28, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i28.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i28.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g,
 t[2] = e.b);
  else {
    if (Et(t, e)) return;
    i28.uniform3fv(this.addr, e), At(t, e);
  }
}
function Ym(i28, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i28.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x,
 t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Et(t, e)) return;
    i28.uniform4fv(this.addr, e), At(t, e);
  }
}
function qm(i28, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Et(t, e)) return;
    i28.uniformMatrix2fv(this.addr, false, e), At(t, e);
  } else {
    if (Et(t, n)) return;
    zu.set(n), i28.uniformMatrix2fv(this.addr, false, zu), At(t, n);
  }
}
function Zm(i28, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Et(t, e)) return;
    i28.uniformMatrix3fv(this.addr, false, e), At(t, e);
  } else {
    if (Et(t, n)) return;
    Bu.set(n), i28.uniformMatrix3fv(this.addr, false, Bu), At(t, n);
  }
}
function Jm(i28, e) {
  let t = this.cache, n = e.elements;
  if (n === void 0) {
    if (Et(t, e)) return;
    i28.uniformMatrix4fv(this.addr, false, e), At(t, e);
  } else {
    if (Et(t, n)) return;
    Ou.set(n), i28.uniformMatrix4fv(this.addr, false, Ou), At(t, n);
  }
}
function $m(i28, e) {
  let t = this.cache;
  t[0] !== e && (i28.uniform1i(this.addr, e), t[0] = e);
}
function Km(i28, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i28.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Et(t, e)) return;
    i28.uniform2iv(this.addr, e), At(t, e);
  }
}
function Qm(i28, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i28.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Et(t, e)) return;
    i28.uniform3iv(this.addr, e), At(t, e);
  }
}
function jm(i28, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i28.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x,
 t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Et(t, e)) return;
    i28.uniform4iv(this.addr, e), At(t, e);
  }
}
function eg(i28, e) {
  let t = this.cache;
  t[0] !== e && (i28.uniform1ui(this.addr, e), t[0] = e);
}
function tg(i28, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i28.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
  else {
    if (Et(t, e)) return;
    i28.uniform2uiv(this.addr, e), At(t, e);
  }
}
function ng(i28, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i28.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
  else {
    if (Et(t, e)) return;
    i28.uniform3uiv(this.addr, e), At(t, e);
  }
}
function ig(i28, e) {
  let t = this.cache;
  if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i28.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x,
 t[1] = e.y, t[2] = e.z, t[3] = e.w);
  else {
    if (Et(t, e)) return;
    i28.uniform4uiv(this.addr, e), At(t, e);
  }
}
function sg(i28, e, t) {
  let n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i28.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i28.SAMPLER_2D_SHADOW ? (Uu.compareFunction = bc, r = Uu) : r = Qu, t.setTexture2D(e || r, s);
}
function rg(i28, e, t) {
  let n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i28.uniform1i(this.addr, s), n[0] = s), t.setTexture3D(e || ed, s);
}
function og(i28, e, t) {
  let n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i28.uniform1i(this.addr, s), n[0] = s), t.setTextureCube(e || td, s);
}
function ag(i28, e, t) {
  let n = this.cache, s = t.allocateTextureUnit();
  n[0] !== s && (i28.uniform1i(this.addr, s), n[0] = s), t.setTexture2DArray(e || ju, s);
}
function lg(i28) {
  switch (i28) {
    case 5126:
      return Hm;
    case 35664:
      return Wm;
    case 35665:
      return Xm;
    case 35666:
      return Ym;
    case 35674:
      return qm;
    case 35675:
      return Zm;
    case 35676:
      return Jm;
    case 5124:
    case 35670:
      return $m;
    case 35667:
    case 35671:
      return Km;
    case 35668:
    case 35672:
      return Qm;
    case 35669:
    case 35673:
      return jm;
    case 5125:
      return eg;
    case 36294:
      return tg;
    case 36295:
      return ng;
    case 36296:
      return ig;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return sg;
    case 35679:
    case 36299:
    case 36307:
      return rg;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return og;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return ag;
  }
}
function cg(i28, e) {
  i28.uniform1fv(this.addr, e);
}
function hg(i28, e) {
  let t = Ds(e, this.size, 2);
  i28.uniform2fv(this.addr, t);
}
function ug(i28, e) {
  let t = Ds(e, this.size, 3);
  i28.uniform3fv(this.addr, t);
}
function dg(i28, e) {
  let t = Ds(e, this.size, 4);
  i28.uniform4fv(this.addr, t);
}
function fg(i28, e) {
  let t = Ds(e, this.size, 4);
  i28.uniformMatrix2fv(this.addr, false, t);
}
function pg(i28, e) {
  let t = Ds(e, this.size, 9);
  i28.uniformMatrix3fv(this.addr, false, t);
}
function mg(i28, e) {
  let t = Ds(e, this.size, 16);
  i28.uniformMatrix4fv(this.addr, false, t);
}
function gg(i28, e) {
  i28.uniform1iv(this.addr, e);
}
function xg(i28, e) {
  i28.uniform2iv(this.addr, e);
}
function _g(i28, e) {
  i28.uniform3iv(this.addr, e);
}
function yg(i28, e) {
  i28.uniform4iv(this.addr, e);
}
function vg(i28, e) {
  i28.uniform1uiv(this.addr, e);
}
function Mg(i28, e) {
  i28.uniform2uiv(this.addr, e);
}
function Sg(i28, e) {
  i28.uniform3uiv(this.addr, e);
}
function bg(i28, e) {
  i28.uniform4uiv(this.addr, e);
}
function wg(i28, e, t) {
  let n = this.cache, s = e.length, r = hl(t, s);
  Et(n, r) || (i28.uniform1iv(this.addr, r), At(n, r));
  for (let a = 0; a !== s; ++a) t.setTexture2D(e[a] || Qu, r[a]);
}
function Tg(i28, e, t) {
  let n = this.cache, s = e.length, r = hl(t, s);
  Et(n, r) || (i28.uniform1iv(this.addr, r), At(n, r));
  for (let a = 0; a !== s; ++a) t.setTexture3D(e[a] || ed, r[a]);
}
function Eg(i28, e, t) {
  let n = this.cache, s = e.length, r = hl(t, s);
  Et(n, r) || (i28.uniform1iv(this.addr, r), At(n, r));
  for (let a = 0; a !== s; ++a) t.setTextureCube(e[a] || td, r[a]);
}
function Ag(i28, e, t) {
  let n = this.cache, s = e.length, r = hl(t, s);
  Et(n, r) || (i28.uniform1iv(this.addr, r), At(n, r));
  for (let a = 0; a !== s; ++a) t.setTexture2DArray(e[a] || ju, r[a]);
}
function Cg(i28) {
  switch (i28) {
    case 5126:
      return cg;
    case 35664:
      return hg;
    case 35665:
      return ug;
    case 35666:
      return dg;
    case 35674:
      return fg;
    case 35675:
      return pg;
    case 35676:
      return mg;
    case 5124:
    case 35670:
      return gg;
    case 35667:
    case 35671:
      return xg;
    case 35668:
    case 35672:
      return _g;
    case 35669:
    case 35673:
      return yg;
    case 5125:
      return vg;
    case 36294:
      return Mg;
    case 36295:
      return Sg;
    case 36296:
      return bg;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return wg;
    case 35679:
    case 36299:
    case 36307:
      return Tg;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Eg;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Ag;
  }
}
var Bc = class {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = lg(t.type);
  }
}, zc = class {
  constructor(e, t, n) {
    this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = Cg(t.type);
  }
}, kc = class {
  constructor(e) {
    this.id = e, this.seq = [], this.map = {};
  }
  setValue(e, t, n) {
    let s = this.seq;
    for (let r = 0, a = s.length; r !== a; ++r) {
      let o = s[r];
      o.setValue(e, t[o.id], n);
    }
  }
}, Oc = /(\w+)(\])?(\[|\.)?/g;
function ku(i28, e) {
  i28.seq.push(e), i28.map[e.id] = e;
}
function Rg(i28, e, t) {
  let n = i28.name, s = n.length;
  for (Oc.lastIndex = 0; ; ) {
    let r = Oc.exec(n), a = Oc.lastIndex, o = r[1], l = r[2] === "]", c = r[3];
    if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === s) {
      ku(t, c === void 0 ? new Bc(o, i28, e) : new zc(o, i28, e));
      break;
    } else {
      let h = t.map[o];
      h === void 0 && (h = new kc(o), ku(t, h)), t = h;
    }
  }
}
var Ps = class {
  constructor(e, t) {
    this.seq = [], this.map = {};
    let n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      let r = e.getActiveUniform(t, s), a = e.getUniformLocation(t, r.name);
      Rg(r, a, this);
    }
  }
  setValue(e, t, n, s) {
    let r = this.map[t];
    r !== void 0 && r.setValue(e, n, s);
  }
  setOptional(e, t, n) {
    let s = t[n];
    s !== void 0 && this.setValue(e, n, s);
  }
  static upload(e, t, n, s) {
    for (let r = 0, a = t.length; r !== a; ++r) {
      let o = t[r], l = n[o.id];
      l.needsUpdate !== false && o.setValue(e, l.value, s);
    }
  }
  static seqWithValue(e, t) {
    let n = [];
    for (let s = 0, r = e.length; s !== r; ++s) {
      let a = e[s];
      a.id in t && n.push(a);
    }
    return n;
  }
};
function Gu(i28, e, t) {
  let n = i28.createShader(e);
  return i28.shaderSource(n, t), i28.compileShader(n), n;
}
var Pg = 37297, Ig = 0;
function Dg(i28, e) {
  let t = i28.split(`
`), n = [], s = Math.max(e - 6, 0), r = Math.min(e + 6, t.length);
  for (let a = s; a < r; a++) {
    let o = a + 1;
    n.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
  }
  return n.join(`
`);
}
var Vu = new Je();
function Lg(i28) {
  nt._getMatrix(Vu, nt.workingColorSpace, i28);
  let e = `mat3( ${Vu.elements.map((t) => t.toFixed(4))} )`;
  switch (nt.getTransfer(i28)) {
    case ar:
      return [e, "LinearTransferOETF"];
    case rt:
      return [e, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i28), [e, "LinearTransferOETF"];
  }
}
function Hu(i28, e, t) {
  let n = i28.getShaderParameter(e, i28.COMPILE_STATUS), r = (i28.getShaderInfoLog(e) || "").trim();
  if (n && r === "") return "";
  let a = /ERROR: 0:(\d+)/.exec(r);
  if (a) {
    let o = parseInt(a[1]);
    return t.toUpperCase() + `

` + r + `

` + Dg(i28.getShaderSource(e), o);
  } else return r;
}
function Ug(i28, e) {
  let t = Lg(e);
  return [`vec4 ${i28}( vec4 value ) {`, `	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`, "}"].join(`
`);
}
function Ng(i28, e) {
  let t;
  switch (e) {
    case ma:
      t = "Linear";
      break;
    case ga:
      t = "Reinhard";
      break;
    case xa:
      t = "Cineon";
      break;
    case ws:
      t = "ACESFilmic";
      break;
    case ya:
      t = "AgX";
      break;
    case va:
      t = "Neutral";
      break;
    case _a:
      t = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", e), t = "Linear";
  }
  return "vec3 " + i28 + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
}
var ll = new F();
function Fg() {
  nt.getLuminanceCoefficients(ll);
  let i28 = ll.x.toFixed(4), e = ll.y.toFixed(4), t = ll.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i28}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function Og(i28) {
  return [i28.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i28.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Xr).join(`
`);
}
function Bg(i28) {
  let e = [];
  for (let t in i28) {
    let n = i28[t];
    n !== false && e.push("#define " + t + " " + n);
  }
  return e.join(`
`);
}
function zg(i28, e) {
  let t = {}, n = i28.getProgramParameter(e, i28.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    let r = i28.getActiveAttrib(e, s), a = r.name, o = 1;
    r.type === i28.FLOAT_MAT2 && (o = 2), r.type === i28.FLOAT_MAT3 && (o = 3), r.type === i28.FLOAT_MAT4 && (o = 4), t[a] = { type: r.type,
 location: i28.getAttribLocation(e, a), locationSize: o };
  }
  return t;
}
function Xr(i28) {
  return i28 !== "";
}
function Wu(i28, e) {
  let t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
  return i28.replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,
 t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,
 e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,
 e.numPointLightShadows);
}
function Xu(i28, e) {
  return i28.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
}
var kg = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Gc(i28) {
  return i28.replace(kg, Vg);
}
var Gg = /* @__PURE__ */ new Map();
function Vg(i28, e) {
  let t = Qe[e];
  if (t === void 0) {
    let n = Gg.get(e);
    if (n !== void 0) t = Qe[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', e, n);
    else throw new Error("Can not resolve #include <" + e + ">");
  }
  return Gc(t);
}
var Hg = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Yu(i28) {
  return i28.replace(Hg, Wg);
}
function Wg(i28, e, t, n) {
  let s = "";
  for (let r = parseInt(e); r < parseInt(t); r++) s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function qu(i28) {
  let e = `precision ${i28.precision} float;
	precision ${i28.precision} int;
	precision ${i28.precision} sampler2D;
	precision ${i28.precision} samplerCube;
	precision ${i28.precision} sampler3D;
	precision ${i28.precision} sampler2DArray;
	precision ${i28.precision} sampler2DShadow;
	precision ${i28.precision} samplerCubeShadow;
	precision ${i28.precision} sampler2DArrayShadow;
	precision ${i28.precision} isampler2D;
	precision ${i28.precision} isampler3D;
	precision ${i28.precision} isamplerCube;
	precision ${i28.precision} isampler2DArray;
	precision ${i28.precision} usampler2D;
	precision ${i28.precision} usampler3D;
	precision ${i28.precision} usamplerCube;
	precision ${i28.precision} usampler2DArray;
	`;
  return i28.precision === "highp" ? e += `
#define HIGH_PRECISION` : i28.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : i28.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
}
function Xg(i28) {
  let e = "SHADOWMAP_TYPE_BASIC";
  return i28.shadowMapType === dc ? e = "SHADOWMAP_TYPE_PCF" : i28.shadowMapType === oa ? e = "SHADOWMAP_TYPE_PCF_SOFT" : i28.shadowMapType === Cn && (e = "SHADOWMAP_TYPE_VSM"),
 e;
}
function Yg(i28) {
  let e = "ENVMAP_TYPE_CUBE";
  if (i28.envMap) switch (i28.envMapMode) {
    case Ii:
    case Di:
      e = "ENVMAP_TYPE_CUBE";
      break;
    case zr:
      e = "ENVMAP_TYPE_CUBE_UV";
      break;
  }
  return e;
}
function qg(i28) {
  let e = "ENVMAP_MODE_REFLECTION";
  return i28.envMap && i28.envMapMode === Di && (e = "ENVMAP_MODE_REFRACTION"), e;
}
function Zg(i28) {
  let e = "ENVMAP_BLENDING_NONE";
  if (i28.envMap) switch (i28.combine) {
    case pa:
      e = "ENVMAP_BLENDING_MULTIPLY";
      break;
    case ou:
      e = "ENVMAP_BLENDING_MIX";
      break;
    case au:
      e = "ENVMAP_BLENDING_ADD";
      break;
  }
  return e;
}
function Jg(i28) {
  let e = i28.envMapCubeUVHeight;
  if (e === null) return null;
  let t = Math.log2(e) - 2, n = 1 / e;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, t), 112)), texelHeight: n, maxMip: t };
}
function $g(i28, e, t, n) {
  let s = i28.getContext(), r = t.defines, a = t.vertexShader, o = t.fragmentShader, l = Xg(t), c = Yg(t), u = qg(t), h = Zg(t), d = Jg(t), f = Og(t),
 p = Bg(r), x = s.createProgram(), g, m, S = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
  t.isRawShaderMaterial ? (g = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, p].filter(Xr).join(`
`), g.length > 0 && (g += `
`), m = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, p].filter(Xr).join(`
`), m.length > 0 && (m += `
`)) : (g = [qu(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, p, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
 t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "",
 t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "",
 t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + u : "",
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
`), m = [qu(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, p, t.useFog && t.fog ? "#define USE_FOG" : "",
 t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "",
 t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + c : "", t.envMap ? "#define " + u : "", t.envMap ? "#define " + h : "", d ? "#define CUBEUV_TEXEL_WIDTH " + d.texelWidth : "",
 d ? "#define CUBEUV_TEXEL_HEIGHT " + d.texelHeight : "", d ? "#define CUBEUV_MAX_MIP " + d.maxMip + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "",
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
 "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== Sn ? "#define TONE_MAPPING" : "", t.toneMapping !== Sn ? Qe.tonemapping_pars_fragment : "",
 t.toneMapping !== Sn ? Ng("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", Qe.colorspace_pars_fragment,
 Ug("linearToOutputTexel", t.outputColorSpace), Fg(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(Xr).join(`
`)), a = Gc(a), a = Wu(a, t), a = Xu(a, t), o = Gc(o), o = Wu(o, t), o = Xu(o, t), a = Yu(a), o = Yu(o), t.isRawShaderMaterial !== true && (S = `#version 300 es
`, g = [f, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + g, m = ["#define varying in", t.glslVersion === Tc ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === Tc ? "" : "#define gl_FragColor pc_fragColor",
 "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod",
 "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad",
 "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + m);
  let b = S + g + a, v = S + m + o, P = Gu(s, s.VERTEX_SHADER, b), A = Gu(s, s.FRAGMENT_SHADER, v);
  s.attachShader(x, P), s.attachShader(x, A), t.index0AttributeName !== void 0 ? s.bindAttribLocation(x, 0, t.index0AttributeName) : t.morphTargets === true && s.bindAttribLocation(x,
 0, "position"), s.linkProgram(x);
  function R(U) {
    if (i28.debug.checkShaderErrors) {
      let B = s.getProgramInfoLog(x) || "", V = s.getShaderInfoLog(P) || "", H = s.getShaderInfoLog(A) || "", Z = B.trim(), Y = V.trim(), D = H.trim(),
 I = true, W = true;
      if (s.getProgramParameter(x, s.LINK_STATUS) === false) if (I = false, typeof i28.debug.onShaderError == "function") i28.debug.onShaderError(s,
 x, P, A);
      else {
        let ee = Hu(s, P, "vertex"), Q = Hu(s, A, "fragment");
        console.error("THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(x, s.VALIDATE_STATUS) + `

Material Name: ` + U.name + `
Material Type: ` + U.type + `

Program Info Log: ` + Z + `
` + ee + `
` + Q);
      }
      else Z !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", Z) : (Y === "" || D === "") && (W = false);
      W && (U.diagnostics = { runnable: I, programLog: Z, vertexShader: { log: Y, prefix: g }, fragmentShader: { log: D, prefix: m } });
    }
    s.deleteShader(P), s.deleteShader(A), L = new Ps(s, x), T = zg(s, x);
  }
  let L;
  this.getUniforms = function() {
    return L === void 0 && R(this), L;
  };
  let T;
  this.getAttributes = function() {
    return T === void 0 && R(this), T;
  };
  let w = t.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return w === false && (w = s.getProgramParameter(x, Pg)), w;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(x), this.program = void 0;
  }, this.type = t.shaderType, this.name = t.shaderName, this.id = Ig++, this.cacheKey = e, this.usedTimes = 1, this.program = x, this.vertexShader = P,
 this.fragmentShader = A, this;
}
var Kg = 0, Vc = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(e) {
    let t = e.vertexShader, n = e.fragmentShader, s = this._getShaderStage(t), r = this._getShaderStage(n), a = this._getShaderCacheForMaterial(e);
    return a.has(s) === false && (a.add(s), s.usedTimes++), a.has(r) === false && (a.add(r), r.usedTimes++), this;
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
    return n === void 0 && (n = new Hc(e), t.set(e, n)), n;
  }
}, Hc = class {
  constructor(e) {
    this.id = Kg++, this.code = e, this.usedTimes = 0;
  }
};
function Qg(i28, e, t, n, s, r, a) {
  let o = new ds(), l = new Vc(), c = /* @__PURE__ */ new Set(), u = [], h = s.logarithmicDepthBuffer, d = s.vertexTextures, f = s.precision,
 p = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert",
 MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap",
 LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function x(T) {
    return c.add(T), T === 0 ? "uv" : `uv${T}`;
  }
  function g(T, w, U, B, V) {
    let H = B.fog, Z = V.geometry, Y = T.isMeshStandardMaterial ? B.environment : null, D = (T.isMeshStandardMaterial ? t : e).get(T.envMap || Y),
 I = D && D.mapping === zr ? D.image.height : null, W = p[T.type];
    T.precision !== null && (f = s.getMaxPrecision(T.precision), f !== T.precision && console.warn("THREE.WebGLProgram.getParameters:", T.precision,
 "not supported, using", f, "instead."));
    let ee = Z.morphAttributes.position || Z.morphAttributes.normal || Z.morphAttributes.color, Q = ee !== void 0 ? ee.length : 0, Me = 0;
    Z.morphAttributes.position !== void 0 && (Me = 1), Z.morphAttributes.normal !== void 0 && (Me = 2), Z.morphAttributes.color !== void 0 && (Me = 3);
    let Ue, ke, Ae, J;
    if (W) {
      let ot = Rn[W];
      Ue = ot.vertexShader, ke = ot.fragmentShader;
    } else Ue = T.vertexShader, ke = T.fragmentShader, l.update(T), Ae = l.getVertexShaderID(T), J = l.getFragmentShaderID(T);
    let ie = i28.getRenderTarget(), ye = i28.state.buffers.depth.getReversed(), Se = V.isInstancedMesh === true, ge = V.isBatchedMesh === true,
 Oe = !!T.map, je = !!T.matcap, N = !!D, se = !!T.aoMap, ne = !!T.lightMap, j = !!T.bumpMap, te = !!T.normalMap, xe = !!T.displacementMap, ce = !!T.emissiveMap,
 me = !!T.metalnessMap, Ve = !!T.roughnessMap, He = T.anisotropy > 0, C = T.clearcoat > 0, M = T.dispersion > 0, G = T.iridescence > 0, $ = T.sheen > 0,
 ae = T.transmission > 0, K = He && !!T.anisotropyMap, Ce = C && !!T.clearcoatMap, fe = C && !!T.clearcoatNormalMap, Pe = C && !!T.clearcoatRoughnessMap,
 Ie = G && !!T.iridescenceMap, he = G && !!T.iridescenceThicknessMap, Te = $ && !!T.sheenColorMap, We = $ && !!T.sheenRoughnessMap, Ne = !!T.specularMap,
 be = !!T.specularColorMap, Ke = !!T.specularIntensityMap, O = ae && !!T.transmissionMap, pe = ae && !!T.thicknessMap, _e = !!T.gradientMap,
 Re = !!T.alphaMap, ue = T.alphaTest > 0, re = !!T.alphaHash, Le = !!T.extensions, qe = Sn;
    T.toneMapped && (ie === null || ie.isXRRenderTarget === true) && (qe = i28.toneMapping);
    let ft = { shaderID: W, shaderType: T.type, shaderName: T.name, vertexShader: Ue, fragmentShader: ke, defines: T.defines, customVertexShaderID: Ae,
 customFragmentShaderID: J, isRawShaderMaterial: T.isRawShaderMaterial === true, glslVersion: T.glslVersion, precision: f, batching: ge, batchingColor: ge && V._colorsTexture !== null,
 instancing: Se, instancingColor: Se && V.instanceColor !== null, instancingMorph: Se && V.morphTexture !== null, supportsVertexTextures: d,
 outputColorSpace: ie === null ? i28.outputColorSpace : ie.isXRRenderTarget === true ? ie.texture.colorSpace : Si, alphaToCoverage: !!T.alphaToCoverage,
 map: Oe, matcap: je, envMap: N, envMapMode: N && D.mapping, envMapCubeUVHeight: I, aoMap: se, lightMap: ne, bumpMap: j, normalMap: te, displacementMap: d && xe,
 emissiveMap: ce, normalMapObjectSpace: te && T.normalMapType === uu, normalMapTangentSpace: te && T.normalMapType === rl, metalnessMap: me,
 roughnessMap: Ve, anisotropy: He, anisotropyMap: K, clearcoat: C, clearcoatMap: Ce, clearcoatNormalMap: fe, clearcoatRoughnessMap: Pe, dispersion: M,
 iridescence: G, iridescenceMap: Ie, iridescenceThicknessMap: he, sheen: $, sheenColorMap: Te, sheenRoughnessMap: We, specularMap: Ne, specularColorMap: be,
 specularIntensityMap: Ke, transmission: ae, transmissionMap: O, thicknessMap: pe, gradientMap: _e, opaque: T.transparent === false && T.blending === yi && T.alphaToCoverage === false,
 alphaMap: Re, alphaTest: ue, alphaHash: re, combine: T.combine, mapUv: Oe && x(T.map.channel), aoMapUv: se && x(T.aoMap.channel), lightMapUv: ne && x(T.lightMap.channel),
 bumpMapUv: j && x(T.bumpMap.channel), normalMapUv: te && x(T.normalMap.channel), displacementMapUv: xe && x(T.displacementMap.channel), emissiveMapUv: ce && x(T.emissiveMap.channel),
 metalnessMapUv: me && x(T.metalnessMap.channel), roughnessMapUv: Ve && x(T.roughnessMap.channel), anisotropyMapUv: K && x(T.anisotropyMap.channel),
 clearcoatMapUv: Ce && x(T.clearcoatMap.channel), clearcoatNormalMapUv: fe && x(T.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: Pe && x(T.clearcoatRoughnessMap.channel),
 iridescenceMapUv: Ie && x(T.iridescenceMap.channel), iridescenceThicknessMapUv: he && x(T.iridescenceThicknessMap.channel), sheenColorMapUv: Te && x(T.sheenColorMap.channel),
 sheenRoughnessMapUv: We && x(T.sheenRoughnessMap.channel), specularMapUv: Ne && x(T.specularMap.channel), specularColorMapUv: be && x(T.specularColorMap.channel),
 specularIntensityMapUv: Ke && x(T.specularIntensityMap.channel), transmissionMapUv: O && x(T.transmissionMap.channel), thicknessMapUv: pe && x(T.thicknessMap.channel),
 alphaMapUv: Re && x(T.alphaMap.channel), vertexTangents: !!Z.attributes.tangent && (te || He), vertexColors: T.vertexColors, vertexAlphas: T.vertexColors === true && !!Z.attributes.color && Z.attributes.color.itemSize === 4,
 pointsUvs: V.isPoints === true && !!Z.attributes.uv && (Oe || Re), fog: !!H, useFog: T.fog === true, fogExp2: !!H && H.isFogExp2, flatShading: T.flatShading === true && T.wireframe === false,
 sizeAttenuation: T.sizeAttenuation === true, logarithmicDepthBuffer: h, reversedDepthBuffer: ye, skinning: V.isSkinnedMesh === true, morphTargets: Z.morphAttributes.position !== void 0,
 morphNormals: Z.morphAttributes.normal !== void 0, morphColors: Z.morphAttributes.color !== void 0, morphTargetsCount: Q, morphTextureStride: Me,
 numDirLights: w.directional.length, numPointLights: w.point.length, numSpotLights: w.spot.length, numSpotLightMaps: w.spotLightMap.length, numRectAreaLights: w.rectArea.length,
 numHemiLights: w.hemi.length, numDirLightShadows: w.directionalShadowMap.length, numPointLightShadows: w.pointShadowMap.length, numSpotLightShadows: w.spotShadowMap.length,
 numSpotLightShadowsWithMaps: w.numSpotLightShadowsWithMaps, numLightProbes: w.numLightProbes, numClippingPlanes: a.numPlanes, numClipIntersection: a.numIntersection,
 dithering: T.dithering, shadowMapEnabled: i28.shadowMap.enabled && U.length > 0, shadowMapType: i28.shadowMap.type, toneMapping: qe, decodeVideoTexture: Oe && T.map.isVideoTexture === true && nt.getTransfer(T.map.colorSpace) === rt,
 decodeVideoTextureEmissive: ce && T.emissiveMap.isVideoTexture === true && nt.getTransfer(T.emissiveMap.colorSpace) === rt, premultipliedAlpha: T.premultipliedAlpha,
 doubleSided: T.side === cn, flipSided: T.side === Ut, useDepthPacking: T.depthPacking >= 0, depthPacking: T.depthPacking || 0, index0AttributeName: T.index0AttributeName,
 extensionClipCullDistance: Le && T.extensions.clipCullDistance === true && n.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Le && T.extensions.multiDraw === true || ge) && n.has("WEBGL_multi_draw"),
 rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"), customProgramCacheKey: T.customProgramCacheKey() };
    return ft.vertexUv1s = c.has(1), ft.vertexUv2s = c.has(2), ft.vertexUv3s = c.has(3), c.clear(), ft;
  }
  function m(T) {
    let w = [];
    if (T.shaderID ? w.push(T.shaderID) : (w.push(T.customVertexShaderID), w.push(T.customFragmentShaderID)), T.defines !== void 0) for (let U in T.defines) w.push(U),
 w.push(T.defines[U]);
    return T.isRawShaderMaterial === false && (S(w, T), b(w, T), w.push(i28.outputColorSpace)), w.push(T.customProgramCacheKey), w.join();
  }
  function S(T, w) {
    T.push(w.precision), T.push(w.outputColorSpace), T.push(w.envMapMode), T.push(w.envMapCubeUVHeight), T.push(w.mapUv), T.push(w.alphaMapUv),
 T.push(w.lightMapUv), T.push(w.aoMapUv), T.push(w.bumpMapUv), T.push(w.normalMapUv), T.push(w.displacementMapUv), T.push(w.emissiveMapUv), T.push(w.metalnessMapUv),
 T.push(w.roughnessMapUv), T.push(w.anisotropyMapUv), T.push(w.clearcoatMapUv), T.push(w.clearcoatNormalMapUv), T.push(w.clearcoatRoughnessMapUv),
 T.push(w.iridescenceMapUv), T.push(w.iridescenceThicknessMapUv), T.push(w.sheenColorMapUv), T.push(w.sheenRoughnessMapUv), T.push(w.specularMapUv),
 T.push(w.specularColorMapUv), T.push(w.specularIntensityMapUv), T.push(w.transmissionMapUv), T.push(w.thicknessMapUv), T.push(w.combine), T.push(w.fogExp2),
 T.push(w.sizeAttenuation), T.push(w.morphTargetsCount), T.push(w.morphAttributeCount), T.push(w.numDirLights), T.push(w.numPointLights), T.push(w.numSpotLights),
 T.push(w.numSpotLightMaps), T.push(w.numHemiLights), T.push(w.numRectAreaLights), T.push(w.numDirLightShadows), T.push(w.numPointLightShadows),
 T.push(w.numSpotLightShadows), T.push(w.numSpotLightShadowsWithMaps), T.push(w.numLightProbes), T.push(w.shadowMapType), T.push(w.toneMapping),
 T.push(w.numClippingPlanes), T.push(w.numClipIntersection), T.push(w.depthPacking);
  }
  function b(T, w) {
    o.disableAll(), w.supportsVertexTextures && o.enable(0), w.instancing && o.enable(1), w.instancingColor && o.enable(2), w.instancingMorph && o.enable(3),
 w.matcap && o.enable(4), w.envMap && o.enable(5), w.normalMapObjectSpace && o.enable(6), w.normalMapTangentSpace && o.enable(7), w.clearcoat && o.enable(8),
 w.iridescence && o.enable(9), w.alphaTest && o.enable(10), w.vertexColors && o.enable(11), w.vertexAlphas && o.enable(12), w.vertexUv1s && o.enable(13),
 w.vertexUv2s && o.enable(14), w.vertexUv3s && o.enable(15), w.vertexTangents && o.enable(16), w.anisotropy && o.enable(17), w.alphaHash && o.enable(18),
 w.batching && o.enable(19), w.dispersion && o.enable(20), w.batchingColor && o.enable(21), w.gradientMap && o.enable(22), T.push(o.mask), o.disableAll(),
 w.fog && o.enable(0), w.useFog && o.enable(1), w.flatShading && o.enable(2), w.logarithmicDepthBuffer && o.enable(3), w.reversedDepthBuffer && o.enable(4),
 w.skinning && o.enable(5), w.morphTargets && o.enable(6), w.morphNormals && o.enable(7), w.morphColors && o.enable(8), w.premultipliedAlpha && o.enable(9),
 w.shadowMapEnabled && o.enable(10), w.doubleSided && o.enable(11), w.flipSided && o.enable(12), w.useDepthPacking && o.enable(13), w.dithering && o.enable(14),
 w.transmission && o.enable(15), w.sheen && o.enable(16), w.opaque && o.enable(17), w.pointsUvs && o.enable(18), w.decodeVideoTexture && o.enable(19),
 w.decodeVideoTextureEmissive && o.enable(20), w.alphaToCoverage && o.enable(21), T.push(o.mask);
  }
  function v(T) {
    let w = p[T.type], U;
    if (w) {
      let B = Rn[w];
      U = Zn.clone(B.uniforms);
    } else U = T.uniforms;
    return U;
  }
  function P(T, w) {
    let U;
    for (let B = 0, V = u.length; B < V; B++) {
      let H = u[B];
      if (H.cacheKey === w) {
        U = H, ++U.usedTimes;
        break;
      }
    }
    return U === void 0 && (U = new $g(i28, w, T, r), u.push(U)), U;
  }
  function A(T) {
    if (--T.usedTimes === 0) {
      let w = u.indexOf(T);
      u[w] = u[u.length - 1], u.pop(), T.destroy();
    }
  }
  function R(T) {
    l.remove(T);
  }
  function L() {
    l.dispose();
  }
  return { getParameters: g, getProgramCacheKey: m, getUniforms: v, acquireProgram: P, releaseProgram: A, releaseShaderCache: R, programs: u,
 dispose: L };
}
function jg() {
  let i28 = /* @__PURE__ */ new WeakMap();
  function e(a) {
    return i28.has(a);
  }
  function t(a) {
    let o = i28.get(a);
    return o === void 0 && (o = {}, i28.set(a, o)), o;
  }
  function n(a) {
    i28.delete(a);
  }
  function s(a, o, l) {
    i28.get(a)[o] = l;
  }
  function r() {
    i28 = /* @__PURE__ */ new WeakMap();
  }
  return { has: e, get: t, remove: n, update: s, dispose: r };
}
function ex(i28, e) {
  return i28.groupOrder !== e.groupOrder ? i28.groupOrder - e.groupOrder : i28.renderOrder !== e.renderOrder ? i28.renderOrder - e.renderOrder : i28.material.id !== e.material.id ? i28.material.id - e.material.id : i28.z !== e.z ? i28.z - e.z : i28.id - e.id;
}
function Zu(i28, e) {
  return i28.groupOrder !== e.groupOrder ? i28.groupOrder - e.groupOrder : i28.renderOrder !== e.renderOrder ? i28.renderOrder - e.renderOrder : i28.z !== e.z ? e.z - i28.z : i28.id - e.id;
}
function Ju() {
  let i28 = [], e = 0, t = [], n = [], s = [];
  function r() {
    e = 0, t.length = 0, n.length = 0, s.length = 0;
  }
  function a(h, d, f, p, x, g) {
    let m = i28[e];
    return m === void 0 ? (m = { id: h.id, object: h, geometry: d, material: f, groupOrder: p, renderOrder: h.renderOrder, z: x, group: g },
 i28[e] = m) : (m.id = h.id, m.object = h, m.geometry = d, m.material = f, m.groupOrder = p, m.renderOrder = h.renderOrder, m.z = x, m.group = g),
 e++, m;
  }
  function o(h, d, f, p, x, g) {
    let m = a(h, d, f, p, x, g);
    f.transmission > 0 ? n.push(m) : f.transparent === true ? s.push(m) : t.push(m);
  }
  function l(h, d, f, p, x, g) {
    let m = a(h, d, f, p, x, g);
    f.transmission > 0 ? n.unshift(m) : f.transparent === true ? s.unshift(m) : t.unshift(m);
  }
  function c(h, d) {
    t.length > 1 && t.sort(h || ex), n.length > 1 && n.sort(d || Zu), s.length > 1 && s.sort(d || Zu);
  }
  function u() {
    for (let h = e, d = i28.length; h < d; h++) {
      let f = i28[h];
      if (f.id === null) break;
      f.id = null, f.object = null, f.geometry = null, f.material = null, f.group = null;
    }
  }
  return { opaque: t, transmissive: n, transparent: s, init: r, push: o, unshift: l, finish: u, sort: c };
}
function tx() {
  let i28 = /* @__PURE__ */ new WeakMap();
  function e(n, s) {
    let r = i28.get(n), a;
    return r === void 0 ? (a = new Ju(), i28.set(n, [a])) : s >= r.length ? (a = new Ju(), r.push(a)) : a = r[s], a;
  }
  function t() {
    i28 = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: t };
}
function nx() {
  let i28 = {};
  return { get: function(e) {
    if (i28[e.id] !== void 0) return i28[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { direction: new F(), color: new Fe() };
        break;
      case "SpotLight":
        t = { position: new F(), direction: new F(), color: new Fe(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        t = { position: new F(), color: new Fe(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        t = { direction: new F(), skyColor: new Fe(), groundColor: new Fe() };
        break;
      case "RectAreaLight":
        t = { color: new Fe(), position: new F(), halfWidth: new F(), halfHeight: new F() };
        break;
    }
    return i28[e.id] = t, t;
  } };
}
function ix() {
  let i28 = {};
  return { get: function(e) {
    if (i28[e.id] !== void 0) return i28[e.id];
    let t;
    switch (e.type) {
      case "DirectionalLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new oe() };
        break;
      case "SpotLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new oe() };
        break;
      case "PointLight":
        t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new oe(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return i28[e.id] = t, t;
  } };
}
var sx = 0;
function rx(i28, e) {
  return (e.castShadow ? 2 : 0) - (i28.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i28.map ? 1 : 0);
}
function ox(i28) {
  let e = new nx(), t = ix(), n = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1,
 numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [],
 directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [],
 spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [],
 hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let c = 0; c < 9; c++) n.probe.push(new F());
  let s = new F(), r = new lt(), a = new lt();
  function o(c) {
    let u = 0, h = 0, d = 0;
    for (let T = 0; T < 9; T++) n.probe[T].set(0, 0, 0);
    let f = 0, p = 0, x = 0, g = 0, m = 0, S = 0, b = 0, v = 0, P = 0, A = 0, R = 0;
    c.sort(rx);
    for (let T = 0, w = c.length; T < w; T++) {
      let U = c[T], B = U.color, V = U.intensity, H = U.distance, Z = U.shadow && U.shadow.map ? U.shadow.map.texture : null;
      if (U.isAmbientLight) u += B.r * V, h += B.g * V, d += B.b * V;
      else if (U.isLightProbe) {
        for (let Y = 0; Y < 9; Y++) n.probe[Y].addScaledVector(U.sh.coefficients[Y], V);
        R++;
      } else if (U.isDirectionalLight) {
        let Y = e.get(U);
        if (Y.color.copy(U.color).multiplyScalar(U.intensity), U.castShadow) {
          let D = U.shadow, I = t.get(U);
          I.shadowIntensity = D.intensity, I.shadowBias = D.bias, I.shadowNormalBias = D.normalBias, I.shadowRadius = D.radius, I.shadowMapSize = D.mapSize,
 n.directionalShadow[f] = I, n.directionalShadowMap[f] = Z, n.directionalShadowMatrix[f] = U.shadow.matrix, S++;
        }
        n.directional[f] = Y, f++;
      } else if (U.isSpotLight) {
        let Y = e.get(U);
        Y.position.setFromMatrixPosition(U.matrixWorld), Y.color.copy(B).multiplyScalar(V), Y.distance = H, Y.coneCos = Math.cos(U.angle), Y.penumbraCos = Math.cos(U.angle * (1 - U.penumbra)),
 Y.decay = U.decay, n.spot[x] = Y;
        let D = U.shadow;
        if (U.map && (n.spotLightMap[P] = U.map, P++, D.updateMatrices(U), U.castShadow && A++), n.spotLightMatrix[x] = D.matrix, U.castShadow) {

          let I = t.get(U);
          I.shadowIntensity = D.intensity, I.shadowBias = D.bias, I.shadowNormalBias = D.normalBias, I.shadowRadius = D.radius, I.shadowMapSize = D.mapSize,
 n.spotShadow[x] = I, n.spotShadowMap[x] = Z, v++;
        }
        x++;
      } else if (U.isRectAreaLight) {
        let Y = e.get(U);
        Y.color.copy(B).multiplyScalar(V), Y.halfWidth.set(U.width * 0.5, 0, 0), Y.halfHeight.set(0, U.height * 0.5, 0), n.rectArea[g] = Y, g++;
      } else if (U.isPointLight) {
        let Y = e.get(U);
        if (Y.color.copy(U.color).multiplyScalar(U.intensity), Y.distance = U.distance, Y.decay = U.decay, U.castShadow) {
          let D = U.shadow, I = t.get(U);
          I.shadowIntensity = D.intensity, I.shadowBias = D.bias, I.shadowNormalBias = D.normalBias, I.shadowRadius = D.radius, I.shadowMapSize = D.mapSize,
 I.shadowCameraNear = D.camera.near, I.shadowCameraFar = D.camera.far, n.pointShadow[p] = I, n.pointShadowMap[p] = Z, n.pointShadowMatrix[p] = U.shadow.matrix,
 b++;
        }
        n.point[p] = Y, p++;
      } else if (U.isHemisphereLight) {
        let Y = e.get(U);
        Y.skyColor.copy(U.color).multiplyScalar(V), Y.groundColor.copy(U.groundColor).multiplyScalar(V), n.hemi[m] = Y, m++;
      }
    }
    g > 0 && (i28.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = ve.LTC_FLOAT_1, n.rectAreaLTC2 = ve.LTC_FLOAT_2) : (n.rectAreaLTC1 = ve.LTC_HALF_1,
 n.rectAreaLTC2 = ve.LTC_HALF_2)), n.ambient[0] = u, n.ambient[1] = h, n.ambient[2] = d;
    let L = n.hash;
    (L.directionalLength !== f || L.pointLength !== p || L.spotLength !== x || L.rectAreaLength !== g || L.hemiLength !== m || L.numDirectionalShadows !== S || L.numPointShadows !== b || L.numSpotShadows !== v || L.numSpotMaps !== P || L.numLightProbes !== R) && (n.directional.length = f,
 n.spot.length = x, n.rectArea.length = g, n.point.length = p, n.hemi.length = m, n.directionalShadow.length = S, n.directionalShadowMap.length = S,
 n.pointShadow.length = b, n.pointShadowMap.length = b, n.spotShadow.length = v, n.spotShadowMap.length = v, n.directionalShadowMatrix.length = S,
 n.pointShadowMatrix.length = b, n.spotLightMatrix.length = v + P - A, n.spotLightMap.length = P, n.numSpotLightShadowsWithMaps = A, n.numLightProbes = R,
 L.directionalLength = f, L.pointLength = p, L.spotLength = x, L.rectAreaLength = g, L.hemiLength = m, L.numDirectionalShadows = S, L.numPointShadows = b,
 L.numSpotShadows = v, L.numSpotMaps = P, L.numLightProbes = R, n.version = sx++);
  }
  function l(c, u) {
    let h = 0, d = 0, f = 0, p = 0, x = 0, g = u.matrixWorldInverse;
    for (let m = 0, S = c.length; m < S; m++) {
      let b = c[m];
      if (b.isDirectionalLight) {
        let v = n.directional[h];
        v.direction.setFromMatrixPosition(b.matrixWorld), s.setFromMatrixPosition(b.target.matrixWorld), v.direction.sub(s), v.direction.transformDirection(g),
 h++;
      } else if (b.isSpotLight) {
        let v = n.spot[f];
        v.position.setFromMatrixPosition(b.matrixWorld), v.position.applyMatrix4(g), v.direction.setFromMatrixPosition(b.matrixWorld), s.setFromMatrixPosition(b.target.matrixWorld),
 v.direction.sub(s), v.direction.transformDirection(g), f++;
      } else if (b.isRectAreaLight) {
        let v = n.rectArea[p];
        v.position.setFromMatrixPosition(b.matrixWorld), v.position.applyMatrix4(g), a.identity(), r.copy(b.matrixWorld), r.premultiply(g), a.extractRotation(r),
 v.halfWidth.set(b.width * 0.5, 0, 0), v.halfHeight.set(0, b.height * 0.5, 0), v.halfWidth.applyMatrix4(a), v.halfHeight.applyMatrix4(a), p++;
      } else if (b.isPointLight) {
        let v = n.point[d];
        v.position.setFromMatrixPosition(b.matrixWorld), v.position.applyMatrix4(g), d++;
      } else if (b.isHemisphereLight) {
        let v = n.hemi[x];
        v.direction.setFromMatrixPosition(b.matrixWorld), v.direction.transformDirection(g), x++;
      }
    }
  }
  return { setup: o, setupView: l, state: n };
}
function $u(i28) {
  let e = new ox(i28), t = [], n = [];
  function s(u) {
    c.camera = u, t.length = 0, n.length = 0;
  }
  function r(u) {
    t.push(u);
  }
  function a(u) {
    n.push(u);
  }
  function o() {
    e.setup(t);
  }
  function l(u) {
    e.setupView(t, u);
  }
  let c = { lightsArray: t, shadowsArray: n, camera: null, lights: e, transmissionRenderTarget: {} };
  return { init: s, state: c, setupLights: o, setupLightsView: l, pushLight: r, pushShadow: a };
}
function ax(i28) {
  let e = /* @__PURE__ */ new WeakMap();
  function t(s, r = 0) {
    let a = e.get(s), o;
    return a === void 0 ? (o = new $u(i28), e.set(s, [o])) : r >= a.length ? (o = new $u(i28), a.push(o)) : o = a[r], o;
  }
  function n() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: n };
}
var lx = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, cx = `uniform sampler2D shadow_pass;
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
function hx(i28, e, t) {
  let n = new ms(), s = new oe(), r = new oe(), a = new at(), o = new Zo({ depthPacking: hu }), l = new Jo(), c = {}, u = t.maxTextureSize, h = {
 [kn]: Ut, [Ut]: kn, [cn]: cn }, d = new wt({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new oe() },
 radius: { value: 4 } }, vertexShader: lx, fragmentShader: cx }), f = d.clone();
  f.defines.HORIZONTAL_PASS = 1;
  let p = new Mt();
  p.setAttribute("position", new Lt(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let x = new Ze(p, d), g = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = dc;
  let m = this.type;
  this.render = function(A, R, L) {
    if (g.enabled === false || g.autoUpdate === false && g.needsUpdate === false || A.length === 0) return;
    let T = i28.getRenderTarget(), w = i28.getActiveCubeFace(), U = i28.getActiveMipmapLevel(), B = i28.state;
    B.setBlending(Mn), B.buffers.depth.getReversed() === true ? B.buffers.color.setClear(0, 0, 0, 0) : B.buffers.color.setClear(1, 1, 1, 1),
 B.buffers.depth.setTest(true), B.setScissorTest(false);
    let V = m !== Cn && this.type === Cn, H = m === Cn && this.type !== Cn;
    for (let Z = 0, Y = A.length; Z < Y; Z++) {
      let D = A[Z], I = D.shadow;
      if (I === void 0) {
        console.warn("THREE.WebGLShadowMap:", D, "has no shadow.");
        continue;
      }
      if (I.autoUpdate === false && I.needsUpdate === false) continue;
      s.copy(I.mapSize);
      let W = I.getFrameExtents();
      if (s.multiply(W), r.copy(I.mapSize), (s.x > u || s.y > u) && (s.x > u && (r.x = Math.floor(u / W.x), s.x = r.x * W.x, I.mapSize.x = r.x),
 s.y > u && (r.y = Math.floor(u / W.y), s.y = r.y * W.y, I.mapSize.y = r.y)), I.map === null || V === true || H === true) {
        let Q = this.type !== Cn ? { minFilter: Xt, magFilter: Xt } : {};
        I.map !== null && I.map.dispose(), I.map = new It(s.x, s.y, Q), I.map.texture.name = D.name + ".shadowMap", I.camera.updateProjectionMatrix();
      }
      i28.setRenderTarget(I.map), i28.clear();
      let ee = I.getViewportCount();
      for (let Q = 0; Q < ee; Q++) {
        let Me = I.getViewport(Q);
        a.set(r.x * Me.x, r.y * Me.y, r.x * Me.z, r.y * Me.w), B.viewport(a), I.updateMatrices(D, Q), n = I.getFrustum(), v(R, L, I.camera, D,
 this.type);
      }
      I.isPointLightShadow !== true && this.type === Cn && S(I, L), I.needsUpdate = false;
    }
    m = this.type, g.needsUpdate = false, i28.setRenderTarget(T, w, U);
  };
  function S(A, R) {
    let L = e.update(x);
    d.defines.VSM_SAMPLES !== A.blurSamples && (d.defines.VSM_SAMPLES = A.blurSamples, f.defines.VSM_SAMPLES = A.blurSamples, d.needsUpdate = true,
 f.needsUpdate = true), A.mapPass === null && (A.mapPass = new It(s.x, s.y)), d.uniforms.shadow_pass.value = A.map.texture, d.uniforms.resolution.value = A.mapSize,
 d.uniforms.radius.value = A.radius, i28.setRenderTarget(A.mapPass), i28.clear(), i28.renderBufferDirect(R, null, L, d, x, null), f.uniforms.shadow_pass.value = A.mapPass.texture,
 f.uniforms.resolution.value = A.mapSize, f.uniforms.radius.value = A.radius, i28.setRenderTarget(A.map), i28.clear(), i28.renderBufferDirect(R,
 null, L, f, x, null);
  }
  function b(A, R, L, T) {
    let w = null, U = L.isPointLight === true ? A.customDistanceMaterial : A.customDepthMaterial;
    if (U !== void 0) w = U;
    else if (w = L.isPointLight === true ? l : o, i28.localClippingEnabled && R.clipShadows === true && Array.isArray(R.clippingPlanes) && R.clippingPlanes.length !== 0 || R.displacementMap && R.displacementScale !== 0 || R.alphaMap && R.alphaTest > 0 || R.map && R.alphaTest > 0 || R.alphaToCoverage === true) {

      let B = w.uuid, V = R.uuid, H = c[B];
      H === void 0 && (H = {}, c[B] = H);
      let Z = H[V];
      Z === void 0 && (Z = w.clone(), H[V] = Z, R.addEventListener("dispose", P)), w = Z;
    }
    if (w.visible = R.visible, w.wireframe = R.wireframe, T === Cn ? w.side = R.shadowSide !== null ? R.shadowSide : R.side : w.side = R.shadowSide !== null ? R.shadowSide : h[R.side],
 w.alphaMap = R.alphaMap, w.alphaTest = R.alphaToCoverage === true ? 0.5 : R.alphaTest, w.map = R.map, w.clipShadows = R.clipShadows, w.clippingPlanes = R.clippingPlanes,
 w.clipIntersection = R.clipIntersection, w.displacementMap = R.displacementMap, w.displacementScale = R.displacementScale, w.displacementBias = R.displacementBias,
 w.wireframeLinewidth = R.wireframeLinewidth, w.linewidth = R.linewidth, L.isPointLight === true && w.isMeshDistanceMaterial === true) {
      let B = i28.properties.get(w);
      B.light = L;
    }
    return w;
  }
  function v(A, R, L, T, w) {
    if (A.visible === false) return;
    if (A.layers.test(R.layers) && (A.isMesh || A.isLine || A.isPoints) && (A.castShadow || A.receiveShadow && w === Cn) && (!A.frustumCulled || n.intersectsObject(A))) {

      A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse, A.matrixWorld);
      let V = e.update(A), H = A.material;
      if (Array.isArray(H)) {
        let Z = V.groups;
        for (let Y = 0, D = Z.length; Y < D; Y++) {
          let I = Z[Y], W = H[I.materialIndex];
          if (W && W.visible) {
            let ee = b(A, W, T, w);
            A.onBeforeShadow(i28, A, R, L, V, ee, I), i28.renderBufferDirect(L, null, V, ee, A, I), A.onAfterShadow(i28, A, R, L, V, ee, I);
          }
        }
      } else if (H.visible) {
        let Z = b(A, H, T, w);
        A.onBeforeShadow(i28, A, R, L, V, Z, null), i28.renderBufferDirect(L, null, V, Z, A, null), A.onAfterShadow(i28, A, R, L, V, Z, null);
      }
    }
    let B = A.children;
    for (let V = 0, H = B.length; V < H; V++) v(B[V], R, L, T, w);
  }
  function P(A) {
    A.target.removeEventListener("dispose", P);
    for (let L in c) {
      let T = c[L], w = A.target.uuid;
      w in T && (T[w].dispose(), delete T[w]);
    }
  }
}
var ux = { [aa]: la, [ca]: da, [ha]: fa, [vi]: ua, [la]: aa, [da]: ca, [fa]: ha, [ua]: vi };
function dx(i28, e) {
  function t() {
    let O = false, pe = new at(), _e = null, Re = new at(0, 0, 0, 0);
    return { setMask: function(ue) {
      _e !== ue && !O && (i28.colorMask(ue, ue, ue, ue), _e = ue);
    }, setLocked: function(ue) {
      O = ue;
    }, setClear: function(ue, re, Le, qe, ft) {
      ft === true && (ue *= qe, re *= qe, Le *= qe), pe.set(ue, re, Le, qe), Re.equals(pe) === false && (i28.clearColor(ue, re, Le, qe), Re.copy(pe));
    }, reset: function() {
      O = false, _e = null, Re.set(-1, 0, 0, 0);
    } };
  }
  function n() {
    let O = false, pe = false, _e = null, Re = null, ue = null;
    return { setReversed: function(re) {
      if (pe !== re) {
        let Le = e.get("EXT_clip_control");
        re ? Le.clipControlEXT(Le.LOWER_LEFT_EXT, Le.ZERO_TO_ONE_EXT) : Le.clipControlEXT(Le.LOWER_LEFT_EXT, Le.NEGATIVE_ONE_TO_ONE_EXT), pe = re;
        let qe = ue;
        ue = null, this.setClear(qe);
      }
    }, getReversed: function() {
      return pe;
    }, setTest: function(re) {
      re ? ie(i28.DEPTH_TEST) : ye(i28.DEPTH_TEST);
    }, setMask: function(re) {
      _e !== re && !O && (i28.depthMask(re), _e = re);
    }, setFunc: function(re) {
      if (pe && (re = ux[re]), Re !== re) {
        switch (re) {
          case aa:
            i28.depthFunc(i28.NEVER);
            break;
          case la:
            i28.depthFunc(i28.ALWAYS);
            break;
          case ca:
            i28.depthFunc(i28.LESS);
            break;
          case vi:
            i28.depthFunc(i28.LEQUAL);
            break;
          case ha:
            i28.depthFunc(i28.EQUAL);
            break;
          case ua:
            i28.depthFunc(i28.GEQUAL);
            break;
          case da:
            i28.depthFunc(i28.GREATER);
            break;
          case fa:
            i28.depthFunc(i28.NOTEQUAL);
            break;
          default:
            i28.depthFunc(i28.LEQUAL);
        }
        Re = re;
      }
    }, setLocked: function(re) {
      O = re;
    }, setClear: function(re) {
      ue !== re && (pe && (re = 1 - re), i28.clearDepth(re), ue = re);
    }, reset: function() {
      O = false, _e = null, Re = null, ue = null, pe = false;
    } };
  }
  function s() {
    let O = false, pe = null, _e = null, Re = null, ue = null, re = null, Le = null, qe = null, ft = null;
    return { setTest: function(ot) {
      O || (ot ? ie(i28.STENCIL_TEST) : ye(i28.STENCIL_TEST));
    }, setMask: function(ot) {
      pe !== ot && !O && (i28.stencilMask(ot), pe = ot);
    }, setFunc: function(ot, In, wn) {
      (_e !== ot || Re !== In || ue !== wn) && (i28.stencilFunc(ot, In, wn), _e = ot, Re = In, ue = wn);
    }, setOp: function(ot, In, wn) {
      (re !== ot || Le !== In || qe !== wn) && (i28.stencilOp(ot, In, wn), re = ot, Le = In, qe = wn);
    }, setLocked: function(ot) {
      O = ot;
    }, setClear: function(ot) {
      ft !== ot && (i28.clearStencil(ot), ft = ot);
    }, reset: function() {
      O = false, pe = null, _e = null, Re = null, ue = null, re = null, Le = null, qe = null, ft = null;
    } };
  }
  let r = new t(), a = new n(), o = new s(), l = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), u = {}, h = {}, d = /* @__PURE__ */ new WeakMap(),
 f = [], p = null, x = false, g = null, m = null, S = null, b = null, v = null, P = null, A = null, R = new Fe(0, 0, 0), L = 0, T = false, w = null,
 U = null, B = null, V = null, H = null, Z = i28.getParameter(i28.MAX_COMBINED_TEXTURE_IMAGE_UNITS), Y = false, D = 0, I = i28.getParameter(i28.VERSION);
  I.indexOf("WebGL") !== -1 ? (D = parseFloat(/^WebGL (\d)/.exec(I)[1]), Y = D >= 1) : I.indexOf("OpenGL ES") !== -1 && (D = parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),
 Y = D >= 2);
  let W = null, ee = {}, Q = i28.getParameter(i28.SCISSOR_BOX), Me = i28.getParameter(i28.VIEWPORT), Ue = new at().fromArray(Q), ke = new at().fromArray(Me);
  function Ae(O, pe, _e, Re) {
    let ue = new Uint8Array(4), re = i28.createTexture();
    i28.bindTexture(O, re), i28.texParameteri(O, i28.TEXTURE_MIN_FILTER, i28.NEAREST), i28.texParameteri(O, i28.TEXTURE_MAG_FILTER, i28.NEAREST);
    for (let Le = 0; Le < _e; Le++) O === i28.TEXTURE_3D || O === i28.TEXTURE_2D_ARRAY ? i28.texImage3D(pe, 0, i28.RGBA, 1, 1, Re, 0, i28.RGBA,
 i28.UNSIGNED_BYTE, ue) : i28.texImage2D(pe + Le, 0, i28.RGBA, 1, 1, 0, i28.RGBA, i28.UNSIGNED_BYTE, ue);
    return re;
  }
  let J = {};
  J[i28.TEXTURE_2D] = Ae(i28.TEXTURE_2D, i28.TEXTURE_2D, 1), J[i28.TEXTURE_CUBE_MAP] = Ae(i28.TEXTURE_CUBE_MAP, i28.TEXTURE_CUBE_MAP_POSITIVE_X,
 6), J[i28.TEXTURE_2D_ARRAY] = Ae(i28.TEXTURE_2D_ARRAY, i28.TEXTURE_2D_ARRAY, 1, 1), J[i28.TEXTURE_3D] = Ae(i28.TEXTURE_3D, i28.TEXTURE_3D, 1,
 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), ie(i28.DEPTH_TEST), a.setFunc(vi), j(false), te(uc), ie(i28.CULL_FACE), se(Mn);
  function ie(O) {
    u[O] !== true && (i28.enable(O), u[O] = true);
  }
  function ye(O) {
    u[O] !== false && (i28.disable(O), u[O] = false);
  }
  function Se(O, pe) {
    return h[O] !== pe ? (i28.bindFramebuffer(O, pe), h[O] = pe, O === i28.DRAW_FRAMEBUFFER && (h[i28.FRAMEBUFFER] = pe), O === i28.FRAMEBUFFER && (h[i28.DRAW_FRAMEBUFFER] = pe),
 true) : false;
  }
  function ge(O, pe) {
    let _e = f, Re = false;
    if (O) {
      _e = d.get(pe), _e === void 0 && (_e = [], d.set(pe, _e));
      let ue = O.textures;
      if (_e.length !== ue.length || _e[0] !== i28.COLOR_ATTACHMENT0) {
        for (let re = 0, Le = ue.length; re < Le; re++) _e[re] = i28.COLOR_ATTACHMENT0 + re;
        _e.length = ue.length, Re = true;
      }
    } else _e[0] !== i28.BACK && (_e[0] = i28.BACK, Re = true);
    Re && i28.drawBuffers(_e);
  }
  function Oe(O) {
    return p !== O ? (i28.useProgram(O), p = O, true) : false;
  }
  let je = { [ti]: i28.FUNC_ADD, [Hh]: i28.FUNC_SUBTRACT, [Wh]: i28.FUNC_REVERSE_SUBTRACT };
  je[Xh] = i28.MIN, je[Yh] = i28.MAX;
  let N = { [qh]: i28.ZERO, [Zh]: i28.ONE, [Jh]: i28.SRC_COLOR, [Ro]: i28.SRC_ALPHA, [tu]: i28.SRC_ALPHA_SATURATE, [jh]: i28.DST_COLOR, [Kh]: i28.DST_ALPHA,
 [$h]: i28.ONE_MINUS_SRC_COLOR, [Po]: i28.ONE_MINUS_SRC_ALPHA, [eu]: i28.ONE_MINUS_DST_COLOR, [Qh]: i28.ONE_MINUS_DST_ALPHA, [nu]: i28.CONSTANT_COLOR,
 [iu]: i28.ONE_MINUS_CONSTANT_COLOR, [su]: i28.CONSTANT_ALPHA, [ru]: i28.ONE_MINUS_CONSTANT_ALPHA };
  function se(O, pe, _e, Re, ue, re, Le, qe, ft, ot) {
    if (O === Mn) {
      x === true && (ye(i28.BLEND), x = false);
      return;
    }
    if (x === false && (ie(i28.BLEND), x = true), O !== Vh) {
      if (O !== g || ot !== T) {
        if ((m !== ti || v !== ti) && (i28.blendEquation(i28.FUNC_ADD), m = ti, v = ti), ot) switch (O) {
          case yi:
            i28.blendFuncSeparate(i28.ONE, i28.ONE_MINUS_SRC_ALPHA, i28.ONE, i28.ONE_MINUS_SRC_ALPHA);
            break;
          case Pi:
            i28.blendFunc(i28.ONE, i28.ONE);
            break;
          case fc:
            i28.blendFuncSeparate(i28.ZERO, i28.ONE_MINUS_SRC_COLOR, i28.ZERO, i28.ONE);
            break;
          case pc:
            i28.blendFuncSeparate(i28.DST_COLOR, i28.ONE_MINUS_SRC_ALPHA, i28.ZERO, i28.ONE);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", O);
            break;
        }
        else switch (O) {
          case yi:
            i28.blendFuncSeparate(i28.SRC_ALPHA, i28.ONE_MINUS_SRC_ALPHA, i28.ONE, i28.ONE_MINUS_SRC_ALPHA);
            break;
          case Pi:
            i28.blendFuncSeparate(i28.SRC_ALPHA, i28.ONE, i28.ONE, i28.ONE);
            break;
          case fc:
            console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case pc:
            console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", O);
            break;
        }
        S = null, b = null, P = null, A = null, R.set(0, 0, 0), L = 0, g = O, T = ot;
      }
      return;
    }
    ue = ue || pe, re = re || _e, Le = Le || Re, (pe !== m || ue !== v) && (i28.blendEquationSeparate(je[pe], je[ue]), m = pe, v = ue), (_e !== S || Re !== b || re !== P || Le !== A) && (i28.blendFuncSeparate(N[_e],
 N[Re], N[re], N[Le]), S = _e, b = Re, P = re, A = Le), (qe.equals(R) === false || ft !== L) && (i28.blendColor(qe.r, qe.g, qe.b, ft), R.copy(qe),
 L = ft), g = O, T = false;
  }
  function ne(O, pe) {
    O.side === cn ? ye(i28.CULL_FACE) : ie(i28.CULL_FACE);
    let _e = O.side === Ut;
    pe && (_e = !_e), j(_e), O.blending === yi && O.transparent === false ? se(Mn) : se(O.blending, O.blendEquation, O.blendSrc, O.blendDst,
 O.blendEquationAlpha, O.blendSrcAlpha, O.blendDstAlpha, O.blendColor, O.blendAlpha, O.premultipliedAlpha), a.setFunc(O.depthFunc), a.setTest(O.depthTest),
 a.setMask(O.depthWrite), r.setMask(O.colorWrite);
    let Re = O.stencilWrite;
    o.setTest(Re), Re && (o.setMask(O.stencilWriteMask), o.setFunc(O.stencilFunc, O.stencilRef, O.stencilFuncMask), o.setOp(O.stencilFail, O.stencilZFail,
 O.stencilZPass)), ce(O.polygonOffset, O.polygonOffsetFactor, O.polygonOffsetUnits), O.alphaToCoverage === true ? ie(i28.SAMPLE_ALPHA_TO_COVERAGE) : ye(i28.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function j(O) {
    w !== O && (O ? i28.frontFace(i28.CW) : i28.frontFace(i28.CCW), w = O);
  }
  function te(O) {
    O !== kh ? (ie(i28.CULL_FACE), O !== U && (O === uc ? i28.cullFace(i28.BACK) : O === Gh ? i28.cullFace(i28.FRONT) : i28.cullFace(i28.FRONT_AND_BACK))) : ye(i28.CULL_FACE),
 U = O;
  }
  function xe(O) {
    O !== B && (Y && i28.lineWidth(O), B = O);
  }
  function ce(O, pe, _e) {
    O ? (ie(i28.POLYGON_OFFSET_FILL), (V !== pe || H !== _e) && (i28.polygonOffset(pe, _e), V = pe, H = _e)) : ye(i28.POLYGON_OFFSET_FILL);
  }
  function me(O) {
    O ? ie(i28.SCISSOR_TEST) : ye(i28.SCISSOR_TEST);
  }
  function Ve(O) {
    O === void 0 && (O = i28.TEXTURE0 + Z - 1), W !== O && (i28.activeTexture(O), W = O);
  }
  function He(O, pe, _e) {
    _e === void 0 && (W === null ? _e = i28.TEXTURE0 + Z - 1 : _e = W);
    let Re = ee[_e];
    Re === void 0 && (Re = { type: void 0, texture: void 0 }, ee[_e] = Re), (Re.type !== O || Re.texture !== pe) && (W !== _e && (i28.activeTexture(_e),
 W = _e), i28.bindTexture(O, pe || J[O]), Re.type = O, Re.texture = pe);
  }
  function C() {
    let O = ee[W];
    O !== void 0 && O.type !== void 0 && (i28.bindTexture(O.type, null), O.type = void 0, O.texture = void 0);
  }
  function M() {
    try {
      i28.compressedTexImage2D(...arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function G() {
    try {
      i28.compressedTexImage3D(...arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function $() {
    try {
      i28.texSubImage2D(...arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function ae() {
    try {
      i28.texSubImage3D(...arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function K() {
    try {
      i28.compressedTexSubImage2D(...arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function Ce() {
    try {
      i28.compressedTexSubImage3D(...arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function fe() {
    try {
      i28.texStorage2D(...arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function Pe() {
    try {
      i28.texStorage3D(...arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function Ie() {
    try {
      i28.texImage2D(...arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function he() {
    try {
      i28.texImage3D(...arguments);
    } catch (O) {
      console.error("THREE.WebGLState:", O);
    }
  }
  function Te(O) {
    Ue.equals(O) === false && (i28.scissor(O.x, O.y, O.z, O.w), Ue.copy(O));
  }
  function We(O) {
    ke.equals(O) === false && (i28.viewport(O.x, O.y, O.z, O.w), ke.copy(O));
  }
  function Ne(O, pe) {
    let _e = c.get(pe);
    _e === void 0 && (_e = /* @__PURE__ */ new WeakMap(), c.set(pe, _e));
    let Re = _e.get(O);
    Re === void 0 && (Re = i28.getUniformBlockIndex(pe, O.name), _e.set(O, Re));
  }
  function be(O, pe) {
    let Re = c.get(pe).get(O);
    l.get(pe) !== Re && (i28.uniformBlockBinding(pe, Re, O.__bindingPointIndex), l.set(pe, Re));
  }
  function Ke() {
    i28.disable(i28.BLEND), i28.disable(i28.CULL_FACE), i28.disable(i28.DEPTH_TEST), i28.disable(i28.POLYGON_OFFSET_FILL), i28.disable(i28.SCISSOR_TEST),
 i28.disable(i28.STENCIL_TEST), i28.disable(i28.SAMPLE_ALPHA_TO_COVERAGE), i28.blendEquation(i28.FUNC_ADD), i28.blendFunc(i28.ONE, i28.ZERO),
 i28.blendFuncSeparate(i28.ONE, i28.ZERO, i28.ONE, i28.ZERO), i28.blendColor(0, 0, 0, 0), i28.colorMask(true, true, true, true), i28.clearColor(0,
 0, 0, 0), i28.depthMask(true), i28.depthFunc(i28.LESS), a.setReversed(false), i28.clearDepth(1), i28.stencilMask(4294967295), i28.stencilFunc(i28.ALWAYS,
 0, 4294967295), i28.stencilOp(i28.KEEP, i28.KEEP, i28.KEEP), i28.clearStencil(0), i28.cullFace(i28.BACK), i28.frontFace(i28.CCW), i28.polygonOffset(0,
 0), i28.activeTexture(i28.TEXTURE0), i28.bindFramebuffer(i28.FRAMEBUFFER, null), i28.bindFramebuffer(i28.DRAW_FRAMEBUFFER, null), i28.bindFramebuffer(i28.READ_FRAMEBUFFER,
 null), i28.useProgram(null), i28.lineWidth(1), i28.scissor(0, 0, i28.canvas.width, i28.canvas.height), i28.viewport(0, 0, i28.canvas.width,
 i28.canvas.height), u = {}, W = null, ee = {}, h = {}, d = /* @__PURE__ */ new WeakMap(), f = [], p = null, x = false, g = null, m = null, S = null,
 b = null, v = null, P = null, A = null, R = new Fe(0, 0, 0), L = 0, T = false, w = null, U = null, B = null, V = null, H = null, Ue.set(0, 0,
 i28.canvas.width, i28.canvas.height), ke.set(0, 0, i28.canvas.width, i28.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return { buffers: { color: r, depth: a, stencil: o }, enable: ie, disable: ye, bindFramebuffer: Se, drawBuffers: ge, useProgram: Oe, setBlending: se,
 setMaterial: ne, setFlipSided: j, setCullFace: te, setLineWidth: xe, setPolygonOffset: ce, setScissorTest: me, activeTexture: Ve, bindTexture: He,
 unbindTexture: C, compressedTexImage2D: M, compressedTexImage3D: G, texImage2D: Ie, texImage3D: he, updateUBOMapping: Ne, uniformBlockBinding: be,
 texStorage2D: fe, texStorage3D: Pe, texSubImage2D: $, texSubImage3D: ae, compressedTexSubImage2D: K, compressedTexSubImage3D: Ce, scissor: Te,
 viewport: We, reset: Ke };
}
function fx(i28, e, t, n, s, r, a) {
  let o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent),
 c = new oe(), u = /* @__PURE__ */ new WeakMap(), h, d = /* @__PURE__ */ new WeakMap(), f = false;
  try {
    f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function p(C, M) {
    return f ? new OffscreenCanvas(C, M) : hr("canvas");
  }
  function x(C, M, G) {
    let $ = 1, ae = He(C);
    if ((ae.width > G || ae.height > G) && ($ = G / Math.max(ae.width, ae.height)), $ < 1) if (typeof HTMLImageElement < "u" && C instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && C instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && C instanceof ImageBitmap || typeof VideoFrame < "u" && C instanceof VideoFrame) {

      let K = Math.floor($ * ae.width), Ce = Math.floor($ * ae.height);
      h === void 0 && (h = p(K, Ce));
      let fe = M ? p(K, Ce) : h;
      return fe.width = K, fe.height = Ce, fe.getContext("2d").drawImage(C, 0, 0, K, Ce), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + ae.width + "x" + ae.height + ") to (" + K + "x" + Ce + ")."),
 fe;
    } else return "data" in C && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + ae.width + "x" + ae.height + ")."),
 C;
    return C;
  }
  function g(C) {
    return C.generateMipmaps;
  }
  function m(C) {
    i28.generateMipmap(C);
  }
  function S(C) {
    return C.isWebGLCubeRenderTarget ? i28.TEXTURE_CUBE_MAP : C.isWebGL3DRenderTarget ? i28.TEXTURE_3D : C.isWebGLArrayRenderTarget || C.isCompressedArrayTexture ? i28.TEXTURE_2D_ARRAY : i28.TEXTURE_2D;
  }
  function b(C, M, G, $, ae = false) {
    if (C !== null) {
      if (i28[C] !== void 0) return i28[C];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + C + "'");
    }
    let K = M;
    if (M === i28.RED && (G === i28.FLOAT && (K = i28.R32F), G === i28.HALF_FLOAT && (K = i28.R16F), G === i28.UNSIGNED_BYTE && (K = i28.R8)),
 M === i28.RED_INTEGER && (G === i28.UNSIGNED_BYTE && (K = i28.R8UI), G === i28.UNSIGNED_SHORT && (K = i28.R16UI), G === i28.UNSIGNED_INT && (K = i28.R32UI),
 G === i28.BYTE && (K = i28.R8I), G === i28.SHORT && (K = i28.R16I), G === i28.INT && (K = i28.R32I)), M === i28.RG && (G === i28.FLOAT && (K = i28.RG32F),
 G === i28.HALF_FLOAT && (K = i28.RG16F), G === i28.UNSIGNED_BYTE && (K = i28.RG8)), M === i28.RG_INTEGER && (G === i28.UNSIGNED_BYTE && (K = i28.RG8UI),
 G === i28.UNSIGNED_SHORT && (K = i28.RG16UI), G === i28.UNSIGNED_INT && (K = i28.RG32UI), G === i28.BYTE && (K = i28.RG8I), G === i28.SHORT && (K = i28.RG16I),
 G === i28.INT && (K = i28.RG32I)), M === i28.RGB_INTEGER && (G === i28.UNSIGNED_BYTE && (K = i28.RGB8UI), G === i28.UNSIGNED_SHORT && (K = i28.RGB16UI),
 G === i28.UNSIGNED_INT && (K = i28.RGB32UI), G === i28.BYTE && (K = i28.RGB8I), G === i28.SHORT && (K = i28.RGB16I), G === i28.INT && (K = i28.RGB32I)),
 M === i28.RGBA_INTEGER && (G === i28.UNSIGNED_BYTE && (K = i28.RGBA8UI), G === i28.UNSIGNED_SHORT && (K = i28.RGBA16UI), G === i28.UNSIGNED_INT && (K = i28.RGBA32UI),
 G === i28.BYTE && (K = i28.RGBA8I), G === i28.SHORT && (K = i28.RGBA16I), G === i28.INT && (K = i28.RGBA32I)), M === i28.RGB && (G === i28.UNSIGNED_INT_5_9_9_9_REV && (K = i28.RGB9_E5),
 G === i28.UNSIGNED_INT_10F_11F_11F_REV && (K = i28.R11F_G11F_B10F)), M === i28.RGBA) {
      let Ce = ae ? ar : nt.getTransfer($);
      G === i28.FLOAT && (K = i28.RGBA32F), G === i28.HALF_FLOAT && (K = i28.RGBA16F), G === i28.UNSIGNED_BYTE && (K = Ce === rt ? i28.SRGB8_ALPHA8 : i28.RGBA8),
 G === i28.UNSIGNED_SHORT_4_4_4_4 && (K = i28.RGBA4), G === i28.UNSIGNED_SHORT_5_5_5_1 && (K = i28.RGB5_A1);
    }
    return (K === i28.R16F || K === i28.R32F || K === i28.RG16F || K === i28.RG32F || K === i28.RGBA16F || K === i28.RGBA32F) && e.get("EXT_color_buffer_float"),
 K;
  }
  function v(C, M) {
    let G;
    return C ? M === null || M === li || M === Es ? G = i28.DEPTH24_STENCIL8 : M === bn ? G = i28.DEPTH32F_STENCIL8 : M === Ts && (G = i28.DEPTH24_STENCIL8,
 console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : M === null || M === li || M === Es ? G = i28.DEPTH_COMPONENT24 : M === bn ? G = i28.DEPTH_COMPONENT32F : M === Ts && (G = i28.DEPTH_COMPONENT16),
 G;
  }
  function P(C, M) {
    return g(C) === true || C.isFramebufferTexture && C.minFilter !== Xt && C.minFilter !== xn ? Math.log2(Math.max(M.width, M.height)) + 1 : C.mipmaps !== void 0 && C.mipmaps.length > 0 ? C.mipmaps.length : C.isCompressedTexture && Array.isArray(C.image) ? M.mipmaps.length : 1;
  }
  function A(C) {
    let M = C.target;
    M.removeEventListener("dispose", A), L(M), M.isVideoTexture && u.delete(M);
  }
  function R(C) {
    let M = C.target;
    M.removeEventListener("dispose", R), w(M);
  }
  function L(C) {
    let M = n.get(C);
    if (M.__webglInit === void 0) return;
    let G = C.source, $ = d.get(G);
    if ($) {
      let ae = $[M.__cacheKey];
      ae.usedTimes--, ae.usedTimes === 0 && T(C), Object.keys($).length === 0 && d.delete(G);
    }
    n.remove(C);
  }
  function T(C) {
    let M = n.get(C);
    i28.deleteTexture(M.__webglTexture);
    let G = C.source, $ = d.get(G);
    delete $[M.__cacheKey], a.memory.textures--;
  }
  function w(C) {
    let M = n.get(C);
    if (C.depthTexture && (C.depthTexture.dispose(), n.remove(C.depthTexture)), C.isWebGLCubeRenderTarget) for (let $ = 0; $ < 6; $++) {
      if (Array.isArray(M.__webglFramebuffer[$])) for (let ae = 0; ae < M.__webglFramebuffer[$].length; ae++) i28.deleteFramebuffer(M.__webglFramebuffer[$][ae]);
      else i28.deleteFramebuffer(M.__webglFramebuffer[$]);
      M.__webglDepthbuffer && i28.deleteRenderbuffer(M.__webglDepthbuffer[$]);
    }
    else {
      if (Array.isArray(M.__webglFramebuffer)) for (let $ = 0; $ < M.__webglFramebuffer.length; $++) i28.deleteFramebuffer(M.__webglFramebuffer[$]);
      else i28.deleteFramebuffer(M.__webglFramebuffer);
      if (M.__webglDepthbuffer && i28.deleteRenderbuffer(M.__webglDepthbuffer), M.__webglMultisampledFramebuffer && i28.deleteFramebuffer(M.__webglMultisampledFramebuffer),
 M.__webglColorRenderbuffer) for (let $ = 0; $ < M.__webglColorRenderbuffer.length; $++) M.__webglColorRenderbuffer[$] && i28.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);
      M.__webglDepthRenderbuffer && i28.deleteRenderbuffer(M.__webglDepthRenderbuffer);
    }
    let G = C.textures;
    for (let $ = 0, ae = G.length; $ < ae; $++) {
      let K = n.get(G[$]);
      K.__webglTexture && (i28.deleteTexture(K.__webglTexture), a.memory.textures--), n.remove(G[$]);
    }
    n.remove(C);
  }
  let U = 0;
  function B() {
    U = 0;
  }
  function V() {
    let C = U;
    return C >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + C + " texture units while this GPU supports only " + s.maxTextures),
 U += 1, C;
  }
  function H(C) {
    let M = [];
    return M.push(C.wrapS), M.push(C.wrapT), M.push(C.wrapR || 0), M.push(C.magFilter), M.push(C.minFilter), M.push(C.anisotropy), M.push(C.internalFormat),
 M.push(C.format), M.push(C.type), M.push(C.generateMipmaps), M.push(C.premultiplyAlpha), M.push(C.flipY), M.push(C.unpackAlignment), M.push(C.colorSpace),
 M.join();
  }
  function Z(C, M) {
    let G = n.get(C);
    if (C.isVideoTexture && me(C), C.isRenderTargetTexture === false && C.isExternalTexture !== true && C.version > 0 && G.__version !== C.version) {

      let $ = C.image;
      if ($ === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if ($.complete === false) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        J(G, C, M);
        return;
      }
    } else C.isExternalTexture && (G.__webglTexture = C.sourceTexture ? C.sourceTexture : null);
    t.bindTexture(i28.TEXTURE_2D, G.__webglTexture, i28.TEXTURE0 + M);
  }
  function Y(C, M) {
    let G = n.get(C);
    if (C.isRenderTargetTexture === false && C.version > 0 && G.__version !== C.version) {
      J(G, C, M);
      return;
    }
    t.bindTexture(i28.TEXTURE_2D_ARRAY, G.__webglTexture, i28.TEXTURE0 + M);
  }
  function D(C, M) {
    let G = n.get(C);
    if (C.isRenderTargetTexture === false && C.version > 0 && G.__version !== C.version) {
      J(G, C, M);
      return;
    }
    t.bindTexture(i28.TEXTURE_3D, G.__webglTexture, i28.TEXTURE0 + M);
  }
  function I(C, M) {
    let G = n.get(C);
    if (C.version > 0 && G.__version !== C.version) {
      ie(G, C, M);
      return;
    }
    t.bindTexture(i28.TEXTURE_CUBE_MAP, G.__webglTexture, i28.TEXTURE0 + M);
  }
  let W = { [Mi]: i28.REPEAT, [mn]: i28.CLAMP_TO_EDGE, [Io]: i28.MIRRORED_REPEAT }, ee = { [Xt]: i28.NEAREST, [lu]: i28.NEAREST_MIPMAP_NEAREST,
 [kr]: i28.NEAREST_MIPMAP_LINEAR, [xn]: i28.LINEAR, [ba]: i28.LINEAR_MIPMAP_NEAREST, [ai]: i28.LINEAR_MIPMAP_LINEAR }, Q = { [du]: i28.NEVER,
 [_u]: i28.ALWAYS, [fu]: i28.LESS, [bc]: i28.LEQUAL, [pu]: i28.EQUAL, [xu]: i28.GEQUAL, [mu]: i28.GREATER, [gu]: i28.NOTEQUAL };
  function Me(C, M) {
    if (M.type === bn && e.has("OES_texture_float_linear") === false && (M.magFilter === xn || M.magFilter === ba || M.magFilter === kr || M.magFilter === ai || M.minFilter === xn || M.minFilter === ba || M.minFilter === kr || M.minFilter === ai) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),
 i28.texParameteri(C, i28.TEXTURE_WRAP_S, W[M.wrapS]), i28.texParameteri(C, i28.TEXTURE_WRAP_T, W[M.wrapT]), (C === i28.TEXTURE_3D || C === i28.TEXTURE_2D_ARRAY) && i28.texParameteri(C,
 i28.TEXTURE_WRAP_R, W[M.wrapR]), i28.texParameteri(C, i28.TEXTURE_MAG_FILTER, ee[M.magFilter]), i28.texParameteri(C, i28.TEXTURE_MIN_FILTER,
 ee[M.minFilter]), M.compareFunction && (i28.texParameteri(C, i28.TEXTURE_COMPARE_MODE, i28.COMPARE_REF_TO_TEXTURE), i28.texParameteri(C, i28.TEXTURE_COMPARE_FUNC,
 Q[M.compareFunction])), e.has("EXT_texture_filter_anisotropic") === true) {
      if (M.magFilter === Xt || M.minFilter !== kr && M.minFilter !== ai || M.type === bn && e.has("OES_texture_float_linear") === false) return;
      if (M.anisotropy > 1 || n.get(M).__currentAnisotropy) {
        let G = e.get("EXT_texture_filter_anisotropic");
        i28.texParameterf(C, G.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(M.anisotropy, s.getMaxAnisotropy())), n.get(M).__currentAnisotropy = M.anisotropy;
      }
    }
  }
  function Ue(C, M) {
    let G = false;
    C.__webglInit === void 0 && (C.__webglInit = true, M.addEventListener("dispose", A));
    let $ = M.source, ae = d.get($);
    ae === void 0 && (ae = {}, d.set($, ae));
    let K = H(M);
    if (K !== C.__cacheKey) {
      ae[K] === void 0 && (ae[K] = { texture: i28.createTexture(), usedTimes: 0 }, a.memory.textures++, G = true), ae[K].usedTimes++;
      let Ce = ae[C.__cacheKey];
      Ce !== void 0 && (ae[C.__cacheKey].usedTimes--, Ce.usedTimes === 0 && T(M)), C.__cacheKey = K, C.__webglTexture = ae[K].texture;
    }
    return G;
  }
  function ke(C, M, G) {
    return Math.floor(Math.floor(C / G) / M);
  }
  function Ae(C, M, G, $) {
    let K = C.updateRanges;
    if (K.length === 0) t.texSubImage2D(i28.TEXTURE_2D, 0, 0, 0, M.width, M.height, G, $, M.data);
    else {
      K.sort((he, Te) => he.start - Te.start);
      let Ce = 0;
      for (let he = 1; he < K.length; he++) {
        let Te = K[Ce], We = K[he], Ne = Te.start + Te.count, be = ke(We.start, M.width, 4), Ke = ke(Te.start, M.width, 4);
        We.start <= Ne + 1 && be === Ke && ke(We.start + We.count - 1, M.width, 4) === be ? Te.count = Math.max(Te.count, We.start + We.count - Te.start) : (++Ce,
 K[Ce] = We);
      }
      K.length = Ce + 1;
      let fe = i28.getParameter(i28.UNPACK_ROW_LENGTH), Pe = i28.getParameter(i28.UNPACK_SKIP_PIXELS), Ie = i28.getParameter(i28.UNPACK_SKIP_ROWS);
      i28.pixelStorei(i28.UNPACK_ROW_LENGTH, M.width);
      for (let he = 0, Te = K.length; he < Te; he++) {
        let We = K[he], Ne = Math.floor(We.start / 4), be = Math.ceil(We.count / 4), Ke = Ne % M.width, O = Math.floor(Ne / M.width), pe = be,
 _e = 1;
        i28.pixelStorei(i28.UNPACK_SKIP_PIXELS, Ke), i28.pixelStorei(i28.UNPACK_SKIP_ROWS, O), t.texSubImage2D(i28.TEXTURE_2D, 0, Ke, O, pe,
 _e, G, $, M.data);
      }
      C.clearUpdateRanges(), i28.pixelStorei(i28.UNPACK_ROW_LENGTH, fe), i28.pixelStorei(i28.UNPACK_SKIP_PIXELS, Pe), i28.pixelStorei(i28.UNPACK_SKIP_ROWS,
 Ie);
    }
  }
  function J(C, M, G) {
    let $ = i28.TEXTURE_2D;
    (M.isDataArrayTexture || M.isCompressedArrayTexture) && ($ = i28.TEXTURE_2D_ARRAY), M.isData3DTexture && ($ = i28.TEXTURE_3D);
    let ae = Ue(C, M), K = M.source;
    t.bindTexture($, C.__webglTexture, i28.TEXTURE0 + G);
    let Ce = n.get(K);
    if (K.version !== Ce.__version || ae === true) {
      t.activeTexture(i28.TEXTURE0 + G);
      let fe = nt.getPrimaries(nt.workingColorSpace), Pe = M.colorSpace === qn ? null : nt.getPrimaries(M.colorSpace), Ie = M.colorSpace === qn || fe === Pe ? i28.NONE : i28.BROWSER_DEFAULT_WEBGL;
      i28.pixelStorei(i28.UNPACK_FLIP_Y_WEBGL, M.flipY), i28.pixelStorei(i28.UNPACK_PREMULTIPLY_ALPHA_WEBGL, M.premultiplyAlpha), i28.pixelStorei(i28.UNPACK_ALIGNMENT,
 M.unpackAlignment), i28.pixelStorei(i28.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ie);
      let he = x(M.image, false, s.maxTextureSize);
      he = Ve(M, he);
      let Te = r.convert(M.format, M.colorSpace), We = r.convert(M.type), Ne = b(M.internalFormat, Te, We, M.colorSpace, M.isVideoTexture);
      Me($, M);
      let be, Ke = M.mipmaps, O = M.isVideoTexture !== true, pe = Ce.__version === void 0 || ae === true, _e = K.dataReady, Re = P(M, he);
      if (M.isDepthTexture) Ne = v(M.format === As, M.type), pe && (O ? t.texStorage2D(i28.TEXTURE_2D, 1, Ne, he.width, he.height) : t.texImage2D(i28.TEXTURE_2D,
 0, Ne, he.width, he.height, 0, Te, We, null));
      else if (M.isDataTexture) if (Ke.length > 0) {
        O && pe && t.texStorage2D(i28.TEXTURE_2D, Re, Ne, Ke[0].width, Ke[0].height);
        for (let ue = 0, re = Ke.length; ue < re; ue++) be = Ke[ue], O ? _e && t.texSubImage2D(i28.TEXTURE_2D, ue, 0, 0, be.width, be.height,
 Te, We, be.data) : t.texImage2D(i28.TEXTURE_2D, ue, Ne, be.width, be.height, 0, Te, We, be.data);
        M.generateMipmaps = false;
      } else O ? (pe && t.texStorage2D(i28.TEXTURE_2D, Re, Ne, he.width, he.height), _e && Ae(M, he, Te, We)) : t.texImage2D(i28.TEXTURE_2D,
 0, Ne, he.width, he.height, 0, Te, We, he.data);
      else if (M.isCompressedTexture) if (M.isCompressedArrayTexture) {
        O && pe && t.texStorage3D(i28.TEXTURE_2D_ARRAY, Re, Ne, Ke[0].width, Ke[0].height, he.depth);
        for (let ue = 0, re = Ke.length; ue < re; ue++) if (be = Ke[ue], M.format !== qt) if (Te !== null) if (O) {
          if (_e) if (M.layerUpdates.size > 0) {
            let Le = Ic(be.width, be.height, M.format, M.type);
            for (let qe of M.layerUpdates) {
              let ft = be.data.subarray(qe * Le / be.data.BYTES_PER_ELEMENT, (qe + 1) * Le / be.data.BYTES_PER_ELEMENT);
              t.compressedTexSubImage3D(i28.TEXTURE_2D_ARRAY, ue, 0, 0, qe, be.width, be.height, 1, Te, ft);
            }
            M.clearLayerUpdates();
          } else t.compressedTexSubImage3D(i28.TEXTURE_2D_ARRAY, ue, 0, 0, 0, be.width, be.height, he.depth, Te, be.data);
        } else t.compressedTexImage3D(i28.TEXTURE_2D_ARRAY, ue, Ne, be.width, be.height, he.depth, 0, be.data, 0, 0);
        else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else O ? _e && t.texSubImage3D(i28.TEXTURE_2D_ARRAY, ue, 0, 0, 0, be.width, be.height, he.depth, Te, We, be.data) : t.texImage3D(i28.TEXTURE_2D_ARRAY,
 ue, Ne, be.width, be.height, he.depth, 0, Te, We, be.data);
      } else {
        O && pe && t.texStorage2D(i28.TEXTURE_2D, Re, Ne, Ke[0].width, Ke[0].height);
        for (let ue = 0, re = Ke.length; ue < re; ue++) be = Ke[ue], M.format !== qt ? Te !== null ? O ? _e && t.compressedTexSubImage2D(i28.TEXTURE_2D,
 ue, 0, 0, be.width, be.height, Te, be.data) : t.compressedTexImage2D(i28.TEXTURE_2D, ue, Ne, be.width, be.height, 0, be.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : O ? _e && t.texSubImage2D(i28.TEXTURE_2D,
 ue, 0, 0, be.width, be.height, Te, We, be.data) : t.texImage2D(i28.TEXTURE_2D, ue, Ne, be.width, be.height, 0, Te, We, be.data);
      }
      else if (M.isDataArrayTexture) if (O) {
        if (pe && t.texStorage3D(i28.TEXTURE_2D_ARRAY, Re, Ne, he.width, he.height, he.depth), _e) if (M.layerUpdates.size > 0) {
          let ue = Ic(he.width, he.height, M.format, M.type);
          for (let re of M.layerUpdates) {
            let Le = he.data.subarray(re * ue / he.data.BYTES_PER_ELEMENT, (re + 1) * ue / he.data.BYTES_PER_ELEMENT);
            t.texSubImage3D(i28.TEXTURE_2D_ARRAY, 0, 0, 0, re, he.width, he.height, 1, Te, We, Le);
          }
          M.clearLayerUpdates();
        } else t.texSubImage3D(i28.TEXTURE_2D_ARRAY, 0, 0, 0, 0, he.width, he.height, he.depth, Te, We, he.data);
      } else t.texImage3D(i28.TEXTURE_2D_ARRAY, 0, Ne, he.width, he.height, he.depth, 0, Te, We, he.data);
      else if (M.isData3DTexture) O ? (pe && t.texStorage3D(i28.TEXTURE_3D, Re, Ne, he.width, he.height, he.depth), _e && t.texSubImage3D(i28.TEXTURE_3D,
 0, 0, 0, 0, he.width, he.height, he.depth, Te, We, he.data)) : t.texImage3D(i28.TEXTURE_3D, 0, Ne, he.width, he.height, he.depth, 0, Te, We,
 he.data);
      else if (M.isFramebufferTexture) {
        if (pe) if (O) t.texStorage2D(i28.TEXTURE_2D, Re, Ne, he.width, he.height);
        else {
          let ue = he.width, re = he.height;
          for (let Le = 0; Le < Re; Le++) t.texImage2D(i28.TEXTURE_2D, Le, Ne, ue, re, 0, Te, We, null), ue >>= 1, re >>= 1;
        }
      } else if (Ke.length > 0) {
        if (O && pe) {
          let ue = He(Ke[0]);
          t.texStorage2D(i28.TEXTURE_2D, Re, Ne, ue.width, ue.height);
        }
        for (let ue = 0, re = Ke.length; ue < re; ue++) be = Ke[ue], O ? _e && t.texSubImage2D(i28.TEXTURE_2D, ue, 0, 0, Te, We, be) : t.texImage2D(i28.TEXTURE_2D,
 ue, Ne, Te, We, be);
        M.generateMipmaps = false;
      } else if (O) {
        if (pe) {
          let ue = He(he);
          t.texStorage2D(i28.TEXTURE_2D, Re, Ne, ue.width, ue.height);
        }
        _e && t.texSubImage2D(i28.TEXTURE_2D, 0, 0, 0, Te, We, he);
      } else t.texImage2D(i28.TEXTURE_2D, 0, Ne, Te, We, he);
      g(M) && m($), Ce.__version = K.version, M.onUpdate && M.onUpdate(M);
    }
    C.__version = M.version;
  }
  function ie(C, M, G) {
    if (M.image.length !== 6) return;
    let $ = Ue(C, M), ae = M.source;
    t.bindTexture(i28.TEXTURE_CUBE_MAP, C.__webglTexture, i28.TEXTURE0 + G);
    let K = n.get(ae);
    if (ae.version !== K.__version || $ === true) {
      t.activeTexture(i28.TEXTURE0 + G);
      let Ce = nt.getPrimaries(nt.workingColorSpace), fe = M.colorSpace === qn ? null : nt.getPrimaries(M.colorSpace), Pe = M.colorSpace === qn || Ce === fe ? i28.NONE : i28.BROWSER_DEFAULT_WEBGL;
      i28.pixelStorei(i28.UNPACK_FLIP_Y_WEBGL, M.flipY), i28.pixelStorei(i28.UNPACK_PREMULTIPLY_ALPHA_WEBGL, M.premultiplyAlpha), i28.pixelStorei(i28.UNPACK_ALIGNMENT,
 M.unpackAlignment), i28.pixelStorei(i28.UNPACK_COLORSPACE_CONVERSION_WEBGL, Pe);
      let Ie = M.isCompressedTexture || M.image[0].isCompressedTexture, he = M.image[0] && M.image[0].isDataTexture, Te = [];
      for (let re = 0; re < 6; re++) !Ie && !he ? Te[re] = x(M.image[re], true, s.maxCubemapSize) : Te[re] = he ? M.image[re].image : M.image[re],
 Te[re] = Ve(M, Te[re]);
      let We = Te[0], Ne = r.convert(M.format, M.colorSpace), be = r.convert(M.type), Ke = b(M.internalFormat, Ne, be, M.colorSpace), O = M.isVideoTexture !== true,
 pe = K.__version === void 0 || $ === true, _e = ae.dataReady, Re = P(M, We);
      Me(i28.TEXTURE_CUBE_MAP, M);
      let ue;
      if (Ie) {
        O && pe && t.texStorage2D(i28.TEXTURE_CUBE_MAP, Re, Ke, We.width, We.height);
        for (let re = 0; re < 6; re++) {
          ue = Te[re].mipmaps;
          for (let Le = 0; Le < ue.length; Le++) {
            let qe = ue[Le];
            M.format !== qt ? Ne !== null ? O ? _e && t.compressedTexSubImage2D(i28.TEXTURE_CUBE_MAP_POSITIVE_X + re, Le, 0, 0, qe.width, qe.height,
 Ne, qe.data) : t.compressedTexImage2D(i28.TEXTURE_CUBE_MAP_POSITIVE_X + re, Le, Ke, qe.width, qe.height, 0, qe.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : O ? _e && t.texSubImage2D(i28.TEXTURE_CUBE_MAP_POSITIVE_X + re,
 Le, 0, 0, qe.width, qe.height, Ne, be, qe.data) : t.texImage2D(i28.TEXTURE_CUBE_MAP_POSITIVE_X + re, Le, Ke, qe.width, qe.height, 0, Ne, be,
 qe.data);
          }
        }
      } else {
        if (ue = M.mipmaps, O && pe) {
          ue.length > 0 && Re++;
          let re = He(Te[0]);
          t.texStorage2D(i28.TEXTURE_CUBE_MAP, Re, Ke, re.width, re.height);
        }
        for (let re = 0; re < 6; re++) if (he) {
          O ? _e && t.texSubImage2D(i28.TEXTURE_CUBE_MAP_POSITIVE_X + re, 0, 0, 0, Te[re].width, Te[re].height, Ne, be, Te[re].data) : t.texImage2D(i28.TEXTURE_CUBE_MAP_POSITIVE_X + re,
 0, Ke, Te[re].width, Te[re].height, 0, Ne, be, Te[re].data);
          for (let Le = 0; Le < ue.length; Le++) {
            let ft = ue[Le].image[re].image;
            O ? _e && t.texSubImage2D(i28.TEXTURE_CUBE_MAP_POSITIVE_X + re, Le + 1, 0, 0, ft.width, ft.height, Ne, be, ft.data) : t.texImage2D(i28.TEXTURE_CUBE_MAP_POSITIVE_X + re,
 Le + 1, Ke, ft.width, ft.height, 0, Ne, be, ft.data);
          }
        } else {
          O ? _e && t.texSubImage2D(i28.TEXTURE_CUBE_MAP_POSITIVE_X + re, 0, 0, 0, Ne, be, Te[re]) : t.texImage2D(i28.TEXTURE_CUBE_MAP_POSITIVE_X + re,
 0, Ke, Ne, be, Te[re]);
          for (let Le = 0; Le < ue.length; Le++) {
            let qe = ue[Le];
            O ? _e && t.texSubImage2D(i28.TEXTURE_CUBE_MAP_POSITIVE_X + re, Le + 1, 0, 0, Ne, be, qe.image[re]) : t.texImage2D(i28.TEXTURE_CUBE_MAP_POSITIVE_X + re,
 Le + 1, Ke, Ne, be, qe.image[re]);
          }
        }
      }
      g(M) && m(i28.TEXTURE_CUBE_MAP), K.__version = ae.version, M.onUpdate && M.onUpdate(M);
    }
    C.__version = M.version;
  }
  function ye(C, M, G, $, ae, K) {
    let Ce = r.convert(G.format, G.colorSpace), fe = r.convert(G.type), Pe = b(G.internalFormat, Ce, fe, G.colorSpace), Ie = n.get(M), he = n.get(G);
    if (he.__renderTarget = M, !Ie.__hasExternalTextures) {
      let Te = Math.max(1, M.width >> K), We = Math.max(1, M.height >> K);
      ae === i28.TEXTURE_3D || ae === i28.TEXTURE_2D_ARRAY ? t.texImage3D(ae, K, Pe, Te, We, M.depth, 0, Ce, fe, null) : t.texImage2D(ae, K,
 Pe, Te, We, 0, Ce, fe, null);
    }
    t.bindFramebuffer(i28.FRAMEBUFFER, C), ce(M) ? o.framebufferTexture2DMultisampleEXT(i28.FRAMEBUFFER, $, ae, he.__webglTexture, 0, xe(M)) : (ae === i28.TEXTURE_2D || ae >= i28.TEXTURE_CUBE_MAP_POSITIVE_X && ae <= i28.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i28.framebufferTexture2D(i28.FRAMEBUFFER,
 $, ae, he.__webglTexture, K), t.bindFramebuffer(i28.FRAMEBUFFER, null);
  }
  function Se(C, M, G) {
    if (i28.bindRenderbuffer(i28.RENDERBUFFER, C), M.depthBuffer) {
      let $ = M.depthTexture, ae = $ && $.isDepthTexture ? $.type : null, K = v(M.stencilBuffer, ae), Ce = M.stencilBuffer ? i28.DEPTH_STENCIL_ATTACHMENT : i28.DEPTH_ATTACHMENT,
 fe = xe(M);
      ce(M) ? o.renderbufferStorageMultisampleEXT(i28.RENDERBUFFER, fe, K, M.width, M.height) : G ? i28.renderbufferStorageMultisample(i28.RENDERBUFFER,
 fe, K, M.width, M.height) : i28.renderbufferStorage(i28.RENDERBUFFER, K, M.width, M.height), i28.framebufferRenderbuffer(i28.FRAMEBUFFER, Ce,
 i28.RENDERBUFFER, C);
    } else {
      let $ = M.textures;
      for (let ae = 0; ae < $.length; ae++) {
        let K = $[ae], Ce = r.convert(K.format, K.colorSpace), fe = r.convert(K.type), Pe = b(K.internalFormat, Ce, fe, K.colorSpace), Ie = xe(M);
        G && ce(M) === false ? i28.renderbufferStorageMultisample(i28.RENDERBUFFER, Ie, Pe, M.width, M.height) : ce(M) ? o.renderbufferStorageMultisampleEXT(i28.RENDERBUFFER,
 Ie, Pe, M.width, M.height) : i28.renderbufferStorage(i28.RENDERBUFFER, Pe, M.width, M.height);
      }
    }
    i28.bindRenderbuffer(i28.RENDERBUFFER, null);
  }
  function ge(C, M) {
    if (M && M.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (t.bindFramebuffer(i28.FRAMEBUFFER, C), !(M.depthTexture && M.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    let $ = n.get(M.depthTexture);
    $.__renderTarget = M, (!$.__webglTexture || M.depthTexture.image.width !== M.width || M.depthTexture.image.height !== M.height) && (M.depthTexture.image.width = M.width,
 M.depthTexture.image.height = M.height, M.depthTexture.needsUpdate = true), Z(M.depthTexture, 0);
    let ae = $.__webglTexture, K = xe(M);
    if (M.depthTexture.format === ls) ce(M) ? o.framebufferTexture2DMultisampleEXT(i28.FRAMEBUFFER, i28.DEPTH_ATTACHMENT, i28.TEXTURE_2D, ae,
 0, K) : i28.framebufferTexture2D(i28.FRAMEBUFFER, i28.DEPTH_ATTACHMENT, i28.TEXTURE_2D, ae, 0);
    else if (M.depthTexture.format === As) ce(M) ? o.framebufferTexture2DMultisampleEXT(i28.FRAMEBUFFER, i28.DEPTH_STENCIL_ATTACHMENT, i28.TEXTURE_2D,
 ae, 0, K) : i28.framebufferTexture2D(i28.FRAMEBUFFER, i28.DEPTH_STENCIL_ATTACHMENT, i28.TEXTURE_2D, ae, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function Oe(C) {
    let M = n.get(C), G = C.isWebGLCubeRenderTarget === true;
    if (M.__boundDepthTexture !== C.depthTexture) {
      let $ = C.depthTexture;
      if (M.__depthDisposeCallback && M.__depthDisposeCallback(), $) {
        let ae = () => {
          delete M.__boundDepthTexture, delete M.__depthDisposeCallback, $.removeEventListener("dispose", ae);
        };
        $.addEventListener("dispose", ae), M.__depthDisposeCallback = ae;
      }
      M.__boundDepthTexture = $;
    }
    if (C.depthTexture && !M.__autoAllocateDepthBuffer) {
      if (G) throw new Error("target.depthTexture not supported in Cube render targets");
      let $ = C.texture.mipmaps;
      $ && $.length > 0 ? ge(M.__webglFramebuffer[0], C) : ge(M.__webglFramebuffer, C);
    } else if (G) {
      M.__webglDepthbuffer = [];
      for (let $ = 0; $ < 6; $++) if (t.bindFramebuffer(i28.FRAMEBUFFER, M.__webglFramebuffer[$]), M.__webglDepthbuffer[$] === void 0) M.__webglDepthbuffer[$] = i28.createRenderbuffer(),
 Se(M.__webglDepthbuffer[$], C, false);
      else {
        let ae = C.stencilBuffer ? i28.DEPTH_STENCIL_ATTACHMENT : i28.DEPTH_ATTACHMENT, K = M.__webglDepthbuffer[$];
        i28.bindRenderbuffer(i28.RENDERBUFFER, K), i28.framebufferRenderbuffer(i28.FRAMEBUFFER, ae, i28.RENDERBUFFER, K);
      }
    } else {
      let $ = C.texture.mipmaps;
      if ($ && $.length > 0 ? t.bindFramebuffer(i28.FRAMEBUFFER, M.__webglFramebuffer[0]) : t.bindFramebuffer(i28.FRAMEBUFFER, M.__webglFramebuffer),
 M.__webglDepthbuffer === void 0) M.__webglDepthbuffer = i28.createRenderbuffer(), Se(M.__webglDepthbuffer, C, false);
      else {
        let ae = C.stencilBuffer ? i28.DEPTH_STENCIL_ATTACHMENT : i28.DEPTH_ATTACHMENT, K = M.__webglDepthbuffer;
        i28.bindRenderbuffer(i28.RENDERBUFFER, K), i28.framebufferRenderbuffer(i28.FRAMEBUFFER, ae, i28.RENDERBUFFER, K);
      }
    }
    t.bindFramebuffer(i28.FRAMEBUFFER, null);
  }
  function je(C, M, G) {
    let $ = n.get(C);
    M !== void 0 && ye($.__webglFramebuffer, C, C.texture, i28.COLOR_ATTACHMENT0, i28.TEXTURE_2D, 0), G !== void 0 && Oe(C);
  }
  function N(C) {
    let M = C.texture, G = n.get(C), $ = n.get(M);
    C.addEventListener("dispose", R);
    let ae = C.textures, K = C.isWebGLCubeRenderTarget === true, Ce = ae.length > 1;
    if (Ce || ($.__webglTexture === void 0 && ($.__webglTexture = i28.createTexture()), $.__version = M.version, a.memory.textures++), K) {
      G.__webglFramebuffer = [];
      for (let fe = 0; fe < 6; fe++) if (M.mipmaps && M.mipmaps.length > 0) {
        G.__webglFramebuffer[fe] = [];
        for (let Pe = 0; Pe < M.mipmaps.length; Pe++) G.__webglFramebuffer[fe][Pe] = i28.createFramebuffer();
      } else G.__webglFramebuffer[fe] = i28.createFramebuffer();
    } else {
      if (M.mipmaps && M.mipmaps.length > 0) {
        G.__webglFramebuffer = [];
        for (let fe = 0; fe < M.mipmaps.length; fe++) G.__webglFramebuffer[fe] = i28.createFramebuffer();
      } else G.__webglFramebuffer = i28.createFramebuffer();
      if (Ce) for (let fe = 0, Pe = ae.length; fe < Pe; fe++) {
        let Ie = n.get(ae[fe]);
        Ie.__webglTexture === void 0 && (Ie.__webglTexture = i28.createTexture(), a.memory.textures++);
      }
      if (C.samples > 0 && ce(C) === false) {
        G.__webglMultisampledFramebuffer = i28.createFramebuffer(), G.__webglColorRenderbuffer = [], t.bindFramebuffer(i28.FRAMEBUFFER, G.__webglMultisampledFramebuffer);
        for (let fe = 0; fe < ae.length; fe++) {
          let Pe = ae[fe];
          G.__webglColorRenderbuffer[fe] = i28.createRenderbuffer(), i28.bindRenderbuffer(i28.RENDERBUFFER, G.__webglColorRenderbuffer[fe]);
          let Ie = r.convert(Pe.format, Pe.colorSpace), he = r.convert(Pe.type), Te = b(Pe.internalFormat, Ie, he, Pe.colorSpace, C.isXRRenderTarget === true),
 We = xe(C);
          i28.renderbufferStorageMultisample(i28.RENDERBUFFER, We, Te, C.width, C.height), i28.framebufferRenderbuffer(i28.FRAMEBUFFER, i28.COLOR_ATTACHMENT0 + fe,
 i28.RENDERBUFFER, G.__webglColorRenderbuffer[fe]);
        }
        i28.bindRenderbuffer(i28.RENDERBUFFER, null), C.depthBuffer && (G.__webglDepthRenderbuffer = i28.createRenderbuffer(), Se(G.__webglDepthRenderbuffer,
 C, true)), t.bindFramebuffer(i28.FRAMEBUFFER, null);
      }
    }
    if (K) {
      t.bindTexture(i28.TEXTURE_CUBE_MAP, $.__webglTexture), Me(i28.TEXTURE_CUBE_MAP, M);
      for (let fe = 0; fe < 6; fe++) if (M.mipmaps && M.mipmaps.length > 0) for (let Pe = 0; Pe < M.mipmaps.length; Pe++) ye(G.__webglFramebuffer[fe][Pe],
 C, M, i28.COLOR_ATTACHMENT0, i28.TEXTURE_CUBE_MAP_POSITIVE_X + fe, Pe);
      else ye(G.__webglFramebuffer[fe], C, M, i28.COLOR_ATTACHMENT0, i28.TEXTURE_CUBE_MAP_POSITIVE_X + fe, 0);
      g(M) && m(i28.TEXTURE_CUBE_MAP), t.unbindTexture();
    } else if (Ce) {
      for (let fe = 0, Pe = ae.length; fe < Pe; fe++) {
        let Ie = ae[fe], he = n.get(Ie), Te = i28.TEXTURE_2D;
        (C.isWebGL3DRenderTarget || C.isWebGLArrayRenderTarget) && (Te = C.isWebGL3DRenderTarget ? i28.TEXTURE_3D : i28.TEXTURE_2D_ARRAY), t.bindTexture(Te,
 he.__webglTexture), Me(Te, Ie), ye(G.__webglFramebuffer, C, Ie, i28.COLOR_ATTACHMENT0 + fe, Te, 0), g(Ie) && m(Te);
      }
      t.unbindTexture();
    } else {
      let fe = i28.TEXTURE_2D;
      if ((C.isWebGL3DRenderTarget || C.isWebGLArrayRenderTarget) && (fe = C.isWebGL3DRenderTarget ? i28.TEXTURE_3D : i28.TEXTURE_2D_ARRAY),
 t.bindTexture(fe, $.__webglTexture), Me(fe, M), M.mipmaps && M.mipmaps.length > 0) for (let Pe = 0; Pe < M.mipmaps.length; Pe++) ye(G.__webglFramebuffer[Pe],
 C, M, i28.COLOR_ATTACHMENT0, fe, Pe);
      else ye(G.__webglFramebuffer, C, M, i28.COLOR_ATTACHMENT0, fe, 0);
      g(M) && m(fe), t.unbindTexture();
    }
    C.depthBuffer && Oe(C);
  }
  function se(C) {
    let M = C.textures;
    for (let G = 0, $ = M.length; G < $; G++) {
      let ae = M[G];
      if (g(ae)) {
        let K = S(C), Ce = n.get(ae).__webglTexture;
        t.bindTexture(K, Ce), m(K), t.unbindTexture();
      }
    }
  }
  let ne = [], j = [];
  function te(C) {
    if (C.samples > 0) {
      if (ce(C) === false) {
        let M = C.textures, G = C.width, $ = C.height, ae = i28.COLOR_BUFFER_BIT, K = C.stencilBuffer ? i28.DEPTH_STENCIL_ATTACHMENT : i28.DEPTH_ATTACHMENT,
 Ce = n.get(C), fe = M.length > 1;
        if (fe) for (let Ie = 0; Ie < M.length; Ie++) t.bindFramebuffer(i28.FRAMEBUFFER, Ce.__webglMultisampledFramebuffer), i28.framebufferRenderbuffer(i28.FRAMEBUFFER,
 i28.COLOR_ATTACHMENT0 + Ie, i28.RENDERBUFFER, null), t.bindFramebuffer(i28.FRAMEBUFFER, Ce.__webglFramebuffer), i28.framebufferTexture2D(i28.DRAW_FRAMEBUFFER,
 i28.COLOR_ATTACHMENT0 + Ie, i28.TEXTURE_2D, null, 0);
        t.bindFramebuffer(i28.READ_FRAMEBUFFER, Ce.__webglMultisampledFramebuffer);
        let Pe = C.texture.mipmaps;
        Pe && Pe.length > 0 ? t.bindFramebuffer(i28.DRAW_FRAMEBUFFER, Ce.__webglFramebuffer[0]) : t.bindFramebuffer(i28.DRAW_FRAMEBUFFER, Ce.__webglFramebuffer);
        for (let Ie = 0; Ie < M.length; Ie++) {
          if (C.resolveDepthBuffer && (C.depthBuffer && (ae |= i28.DEPTH_BUFFER_BIT), C.stencilBuffer && C.resolveStencilBuffer && (ae |= i28.STENCIL_BUFFER_BIT)),
 fe) {
            i28.framebufferRenderbuffer(i28.READ_FRAMEBUFFER, i28.COLOR_ATTACHMENT0, i28.RENDERBUFFER, Ce.__webglColorRenderbuffer[Ie]);
            let he = n.get(M[Ie]).__webglTexture;
            i28.framebufferTexture2D(i28.DRAW_FRAMEBUFFER, i28.COLOR_ATTACHMENT0, i28.TEXTURE_2D, he, 0);
          }
          i28.blitFramebuffer(0, 0, G, $, 0, 0, G, $, ae, i28.NEAREST), l === true && (ne.length = 0, j.length = 0, ne.push(i28.COLOR_ATTACHMENT0 + Ie),
 C.depthBuffer && C.resolveDepthBuffer === false && (ne.push(K), j.push(K), i28.invalidateFramebuffer(i28.DRAW_FRAMEBUFFER, j)), i28.invalidateFramebuffer(i28.READ_FRAMEBUFFER,
 ne));
        }
        if (t.bindFramebuffer(i28.READ_FRAMEBUFFER, null), t.bindFramebuffer(i28.DRAW_FRAMEBUFFER, null), fe) for (let Ie = 0; Ie < M.length;
 Ie++) {
          t.bindFramebuffer(i28.FRAMEBUFFER, Ce.__webglMultisampledFramebuffer), i28.framebufferRenderbuffer(i28.FRAMEBUFFER, i28.COLOR_ATTACHMENT0 + Ie,
 i28.RENDERBUFFER, Ce.__webglColorRenderbuffer[Ie]);
          let he = n.get(M[Ie]).__webglTexture;
          t.bindFramebuffer(i28.FRAMEBUFFER, Ce.__webglFramebuffer), i28.framebufferTexture2D(i28.DRAW_FRAMEBUFFER, i28.COLOR_ATTACHMENT0 + Ie,
 i28.TEXTURE_2D, he, 0);
        }
        t.bindFramebuffer(i28.DRAW_FRAMEBUFFER, Ce.__webglMultisampledFramebuffer);
      } else if (C.depthBuffer && C.resolveDepthBuffer === false && l) {
        let M = C.stencilBuffer ? i28.DEPTH_STENCIL_ATTACHMENT : i28.DEPTH_ATTACHMENT;
        i28.invalidateFramebuffer(i28.DRAW_FRAMEBUFFER, [M]);
      }
    }
  }
  function xe(C) {
    return Math.min(s.maxSamples, C.samples);
  }
  function ce(C) {
    let M = n.get(C);
    return C.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === true && M.__useRenderToTexture !== false;
  }
  function me(C) {
    let M = a.render.frame;
    u.get(C) !== M && (u.set(C, M), C.update());
  }
  function Ve(C, M) {
    let G = C.colorSpace, $ = C.format, ae = C.type;
    return C.isCompressedTexture === true || C.isVideoTexture === true || G !== Si && G !== qn && (nt.getTransfer(G) === rt ? ($ !== qt || ae !== en) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:",
 G)), M;
  }
  function He(C) {
    return typeof HTMLImageElement < "u" && C instanceof HTMLImageElement ? (c.width = C.naturalWidth || C.width, c.height = C.naturalHeight || C.height) : typeof VideoFrame < "u" && C instanceof VideoFrame ? (c.width = C.displayWidth,
 c.height = C.displayHeight) : (c.width = C.width, c.height = C.height), c;
  }
  this.allocateTextureUnit = V, this.resetTextureUnits = B, this.setTexture2D = Z, this.setTexture2DArray = Y, this.setTexture3D = D, this.setTextureCube = I,
 this.rebindTextures = je, this.setupRenderTarget = N, this.updateRenderTargetMipmap = se, this.updateMultisampleRenderTarget = te, this.setupDepthRenderbuffer = Oe,
 this.setupFrameBufferTexture = ye, this.useMultisampledRTT = ce;
}
function px(i28, e) {
  function t(n, s = qn) {
    let r, a = nt.getTransfer(s);
    if (n === en) return i28.UNSIGNED_BYTE;
    if (n === Ta) return i28.UNSIGNED_SHORT_4_4_4_4;
    if (n === Ea) return i28.UNSIGNED_SHORT_5_5_5_1;
    if (n === _c) return i28.UNSIGNED_INT_5_9_9_9_REV;
    if (n === yc) return i28.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === gc) return i28.BYTE;
    if (n === xc) return i28.SHORT;
    if (n === Ts) return i28.UNSIGNED_SHORT;
    if (n === wa) return i28.INT;
    if (n === li) return i28.UNSIGNED_INT;
    if (n === bn) return i28.FLOAT;
    if (n === hn) return i28.HALF_FLOAT;
    if (n === vc) return i28.ALPHA;
    if (n === Mc) return i28.RGB;
    if (n === qt) return i28.RGBA;
    if (n === ls) return i28.DEPTH_COMPONENT;
    if (n === As) return i28.DEPTH_STENCIL;
    if (n === Aa) return i28.RED;
    if (n === Ca) return i28.RED_INTEGER;
    if (n === Sc) return i28.RG;
    if (n === Ra) return i28.RG_INTEGER;
    if (n === Pa) return i28.RGBA_INTEGER;
    if (n === Gr || n === Vr || n === Hr || n === Wr) if (a === rt) if (r = e.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
      if (n === Gr) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (n === Vr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (n === Hr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (n === Wr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (r = e.get("WEBGL_compressed_texture_s3tc"), r !== null) {
      if (n === Gr) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (n === Vr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (n === Hr) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (n === Wr) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (n === Ia || n === Da || n === La || n === Ua) if (r = e.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
      if (n === Ia) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (n === Da) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (n === La) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (n === Ua) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (n === Na || n === Fa || n === Oa) if (r = e.get("WEBGL_compressed_texture_etc"), r !== null) {
      if (n === Na || n === Fa) return a === rt ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
      if (n === Oa) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
    } else return null;
    if (n === Ba || n === za || n === ka || n === Ga || n === Va || n === Ha || n === Wa || n === Xa || n === Ya || n === qa || n === Za || n === Ja || n === $a || n === Ka) if (r = e.get("WEBGL_compressed_texture_astc"),
 r !== null) {
      if (n === Ba) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (n === za) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (n === ka) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (n === Ga) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (n === Va) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (n === Ha) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (n === Wa) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (n === Xa) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (n === Ya) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (n === qa) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (n === Za) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (n === Ja) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (n === $a) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (n === Ka) return a === rt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (n === Qa || n === ja || n === el) if (r = e.get("EXT_texture_compression_bptc"), r !== null) {
      if (n === Qa) return a === rt ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (n === ja) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (n === el) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (n === tl || n === nl || n === il || n === sl) if (r = e.get("EXT_texture_compression_rgtc"), r !== null) {
      if (n === tl) return r.COMPRESSED_RED_RGTC1_EXT;
      if (n === nl) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (n === il) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (n === sl) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return n === Es ? i28.UNSIGNED_INT_24_8 : i28[n] !== void 0 ? i28[n] : null;
  }
  return { convert: t };
}
var mx = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, gx = `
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

}`, Wc = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(e, t) {
    if (this.texture === null) {
      let n = new Sr(e.texture);
      (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
    }
  }
  getMesh(e) {
    if (this.texture !== null && this.mesh === null) {
      let t = e.cameras[0].viewport, n = new wt({ vertexShader: mx, fragmentShader: gx, uniforms: { depthColor: { value: this.texture }, depthWidth: {
 value: t.z }, depthHeight: { value: t.w } } });
      this.mesh = new Ze(new Wn(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}, Xc = class extends Gn {
  constructor(e, t) {
    super();
    let n = this, s = null, r = 1, a = null, o = "local-floor", l = 1, c = null, u = null, h = null, d = null, f = null, p = null, x = typeof XRWebGLBinding < "u",
 g = new Wc(), m = {}, S = t.getContextAttributes(), b = null, v = null, P = [], A = [], R = new oe(), L = null, T = new Pt();
    T.viewport = new at();
    let w = new Pt();
    w.viewport = new at();
    let U = [T, w], B = new ra(), V = null, H = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(J) {
      let ie = P[J];
      return ie === void 0 && (ie = new fs(), P[J] = ie), ie.getTargetRaySpace();
    }, this.getControllerGrip = function(J) {
      let ie = P[J];
      return ie === void 0 && (ie = new fs(), P[J] = ie), ie.getGripSpace();
    }, this.getHand = function(J) {
      let ie = P[J];
      return ie === void 0 && (ie = new fs(), P[J] = ie), ie.getHandSpace();
    };
    function Z(J) {
      let ie = A.indexOf(J.inputSource);
      if (ie === -1) return;
      let ye = P[ie];
      ye !== void 0 && (ye.update(J.inputSource, J.frame, c || a), ye.dispatchEvent({ type: J.type, data: J.inputSource }));
    }
    function Y() {
      s.removeEventListener("select", Z), s.removeEventListener("selectstart", Z), s.removeEventListener("selectend", Z), s.removeEventListener("squeeze",
 Z), s.removeEventListener("squeezestart", Z), s.removeEventListener("squeezeend", Z), s.removeEventListener("end", Y), s.removeEventListener("inputsourceschange",
 D);
      for (let J = 0; J < P.length; J++) {
        let ie = A[J];
        ie !== null && (A[J] = null, P[J].disconnect(ie));
      }
      V = null, H = null, g.reset();
      for (let J in m) delete m[J];
      e.setRenderTarget(b), f = null, d = null, h = null, s = null, v = null, Ae.stop(), n.isPresenting = false, e.setPixelRatio(L), e.setSize(R.width,
 R.height, false), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(J) {
      r = J, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(J) {
      o = J, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return c || a;
    }, this.setReferenceSpace = function(J) {
      c = J;
    }, this.getBaseLayer = function() {
      return d !== null ? d : f;
    }, this.getBinding = function() {
      return h === null && x && (h = new XRWebGLBinding(s, t)), h;
    }, this.getFrame = function() {
      return p;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(J) {
      if (s = J, s !== null) {
        if (b = e.getRenderTarget(), s.addEventListener("select", Z), s.addEventListener("selectstart", Z), s.addEventListener("selectend", Z),
 s.addEventListener("squeeze", Z), s.addEventListener("squeezestart", Z), s.addEventListener("squeezeend", Z), s.addEventListener("end", Y),
 s.addEventListener("inputsourceschange", D), S.xrCompatible !== true && await t.makeXRCompatible(), L = e.getPixelRatio(), e.getSize(R), x && "createProjectionLayer" in XRWebGLBinding.prototype) {

          let ye = null, Se = null, ge = null;
          S.depth && (ge = S.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, ye = S.stencil ? As : ls, Se = S.stencil ? Es : li);
          let Oe = { colorFormat: t.RGBA8, depthFormat: ge, scaleFactor: r };
          h = this.getBinding(), d = h.createProjectionLayer(Oe), s.updateRenderState({ layers: [d] }), e.setPixelRatio(1), e.setSize(d.textureWidth,
 d.textureHeight, false), v = new It(d.textureWidth, d.textureHeight, { format: qt, type: en, depthTexture: new Mr(d.textureWidth, d.textureHeight,
 Se, void 0, void 0, void 0, void 0, void 0, void 0, ye), stencilBuffer: S.stencil, colorSpace: e.outputColorSpace, samples: S.antialias ? 4 : 0,
 resolveDepthBuffer: d.ignoreDepthValues === false, resolveStencilBuffer: d.ignoreDepthValues === false });
        } else {
          let ye = { antialias: S.antialias, alpha: true, depth: S.depth, stencil: S.stencil, framebufferScaleFactor: r };
          f = new XRWebGLLayer(s, t, ye), s.updateRenderState({ baseLayer: f }), e.setPixelRatio(1), e.setSize(f.framebufferWidth, f.framebufferHeight,
 false), v = new It(f.framebufferWidth, f.framebufferHeight, { format: qt, type: en, colorSpace: e.outputColorSpace, stencilBuffer: S.stencil,
 resolveDepthBuffer: f.ignoreDepthValues === false, resolveStencilBuffer: f.ignoreDepthValues === false });
        }
        v.isXRRenderTarget = true, this.setFoveation(l), c = null, a = await s.requestReferenceSpace(o), Ae.setContext(s), Ae.start(), n.isPresenting = true,
 n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null) return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return g.getDepthTexture();
    };
    function D(J) {
      for (let ie = 0; ie < J.removed.length; ie++) {
        let ye = J.removed[ie], Se = A.indexOf(ye);
        Se >= 0 && (A[Se] = null, P[Se].disconnect(ye));
      }
      for (let ie = 0; ie < J.added.length; ie++) {
        let ye = J.added[ie], Se = A.indexOf(ye);
        if (Se === -1) {
          for (let Oe = 0; Oe < P.length; Oe++) if (Oe >= A.length) {
            A.push(ye), Se = Oe;
            break;
          } else if (A[Oe] === null) {
            A[Oe] = ye, Se = Oe;
            break;
          }
          if (Se === -1) break;
        }
        let ge = P[Se];
        ge && ge.connect(ye);
      }
    }
    let I = new F(), W = new F();
    function ee(J, ie, ye) {
      I.setFromMatrixPosition(ie.matrixWorld), W.setFromMatrixPosition(ye.matrixWorld);
      let Se = I.distanceTo(W), ge = ie.projectionMatrix.elements, Oe = ye.projectionMatrix.elements, je = ge[14] / (ge[10] - 1), N = ge[14] / (ge[10] + 1),
 se = (ge[9] + 1) / ge[5], ne = (ge[9] - 1) / ge[5], j = (ge[8] - 1) / ge[0], te = (Oe[8] + 1) / Oe[0], xe = je * j, ce = je * te, me = Se / (-j + te),
 Ve = me * -j;
      if (ie.matrixWorld.decompose(J.position, J.quaternion, J.scale), J.translateX(Ve), J.translateZ(me), J.matrixWorld.compose(J.position,
 J.quaternion, J.scale), J.matrixWorldInverse.copy(J.matrixWorld).invert(), ge[10] === -1) J.projectionMatrix.copy(ie.projectionMatrix), J.projectionMatrixInverse.copy(ie.projectionMatrixInverse);
      else {
        let He = je + me, C = N + me, M = xe - Ve, G = ce + (Se - Ve), $ = se * N / C * He, ae = ne * N / C * He;
        J.projectionMatrix.makePerspective(M, G, $, ae, He, C), J.projectionMatrixInverse.copy(J.projectionMatrix).invert();
      }
    }
    function Q(J, ie) {
      ie === null ? J.matrixWorld.copy(J.matrix) : J.matrixWorld.multiplyMatrices(ie.matrixWorld, J.matrix), J.matrixWorldInverse.copy(J.matrixWorld).invert();
    }
    this.updateCamera = function(J) {
      if (s === null) return;
      let ie = J.near, ye = J.far;
      g.texture !== null && (g.depthNear > 0 && (ie = g.depthNear), g.depthFar > 0 && (ye = g.depthFar)), B.near = w.near = T.near = ie, B.far = w.far = T.far = ye,
 (V !== B.near || H !== B.far) && (s.updateRenderState({ depthNear: B.near, depthFar: B.far }), V = B.near, H = B.far), B.layers.mask = J.layers.mask | 6,
 T.layers.mask = B.layers.mask & 3, w.layers.mask = B.layers.mask & 5;
      let Se = J.parent, ge = B.cameras;
      Q(B, Se);
      for (let Oe = 0; Oe < ge.length; Oe++) Q(ge[Oe], Se);
      ge.length === 2 ? ee(B, T, w) : B.projectionMatrix.copy(T.projectionMatrix), Me(J, B, Se);
    };
    function Me(J, ie, ye) {
      ye === null ? J.matrix.copy(ie.matrixWorld) : (J.matrix.copy(ye.matrixWorld), J.matrix.invert(), J.matrix.multiply(ie.matrixWorld)), J.matrix.decompose(J.position,
 J.quaternion, J.scale), J.updateMatrixWorld(true), J.projectionMatrix.copy(ie.projectionMatrix), J.projectionMatrixInverse.copy(ie.projectionMatrixInverse),
 J.isPerspectiveCamera && (J.fov = cr * 2 * Math.atan(1 / J.projectionMatrix.elements[5]), J.zoom = 1);
    }
    this.getCamera = function() {
      return B;
    }, this.getFoveation = function() {
      if (!(d === null && f === null)) return l;
    }, this.setFoveation = function(J) {
      l = J, d !== null && (d.fixedFoveation = J), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = J);
    }, this.hasDepthSensing = function() {
      return g.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return g.getMesh(B);
    }, this.getCameraTexture = function(J) {
      return m[J];
    };
    let Ue = null;
    function ke(J, ie) {
      if (u = ie.getViewerPose(c || a), p = ie, u !== null) {
        let ye = u.views;
        f !== null && (e.setRenderTargetFramebuffer(v, f.framebuffer), e.setRenderTarget(v));
        let Se = false;
        ye.length !== B.cameras.length && (B.cameras.length = 0, Se = true);
        for (let N = 0; N < ye.length; N++) {
          let se = ye[N], ne = null;
          if (f !== null) ne = f.getViewport(se);
          else {
            let te = h.getViewSubImage(d, se);
            ne = te.viewport, N === 0 && (e.setRenderTargetTextures(v, te.colorTexture, te.depthStencilTexture), e.setRenderTarget(v));
          }
          let j = U[N];
          j === void 0 && (j = new Pt(), j.layers.enable(N), j.viewport = new at(), U[N] = j), j.matrix.fromArray(se.transform.matrix), j.matrix.decompose(j.position,
 j.quaternion, j.scale), j.projectionMatrix.fromArray(se.projectionMatrix), j.projectionMatrixInverse.copy(j.projectionMatrix).invert(), j.viewport.set(ne.x,
 ne.y, ne.width, ne.height), N === 0 && (B.matrix.copy(j.matrix), B.matrix.decompose(B.position, B.quaternion, B.scale)), Se === true && B.cameras.push(j);
        }
        let ge = s.enabledFeatures;
        if (ge && ge.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && x) {
          h = n.getBinding();
          let N = h.getDepthInformation(ye[0]);
          N && N.isValid && N.texture && g.init(N, s.renderState);
        }
        if (ge && ge.includes("camera-access") && x) {
          e.state.unbindTexture(), h = n.getBinding();
          for (let N = 0; N < ye.length; N++) {
            let se = ye[N].camera;
            if (se) {
              let ne = m[se];
              ne || (ne = new Sr(), m[se] = ne);
              let j = h.getCameraImage(se);
              ne.sourceTexture = j;
            }
          }
        }
      }
      for (let ye = 0; ye < P.length; ye++) {
        let Se = A[ye], ge = P[ye];
        Se !== null && ge !== void 0 && ge.update(Se, ie, c || a);
      }
      Ue && Ue(J, ie), ie.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: ie }), p = null;
    }
    let Ae = new Ku();
    Ae.setAnimationLoop(ke), this.setAnimationLoop = function(J) {
      Ue = J;
    }, this.dispose = function() {
    };
  }
}, Ni = new an(), xx = new lt();
function _x(i28, e) {
  function t(g, m) {
    g.matrixAutoUpdate === true && g.updateMatrix(), m.value.copy(g.matrix);
  }
  function n(g, m) {
    m.color.getRGB(g.fogColor.value, Ac(i28)), m.isFog ? (g.fogNear.value = m.near, g.fogFar.value = m.far) : m.isFogExp2 && (g.fogDensity.value = m.density);
  }
  function s(g, m, S, b, v) {
    m.isMeshBasicMaterial || m.isMeshLambertMaterial ? r(g, m) : m.isMeshToonMaterial ? (r(g, m), h(g, m)) : m.isMeshPhongMaterial ? (r(g, m),
 u(g, m)) : m.isMeshStandardMaterial ? (r(g, m), d(g, m), m.isMeshPhysicalMaterial && f(g, m, v)) : m.isMeshMatcapMaterial ? (r(g, m), p(g, m)) : m.isMeshDepthMaterial ? r(g,
 m) : m.isMeshDistanceMaterial ? (r(g, m), x(g, m)) : m.isMeshNormalMaterial ? r(g, m) : m.isLineBasicMaterial ? (a(g, m), m.isLineDashedMaterial && o(g,
 m)) : m.isPointsMaterial ? l(g, m, S, b) : m.isSpriteMaterial ? c(g, m) : m.isShadowMaterial ? (g.color.value.copy(m.color), g.opacity.value = m.opacity) : m.isShaderMaterial && (m.uniformsNeedUpdate = false);
  }
  function r(g, m) {
    g.opacity.value = m.opacity, m.color && g.diffuse.value.copy(m.color), m.emissive && g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),
 m.map && (g.map.value = m.map, t(m.map, g.mapTransform)), m.alphaMap && (g.alphaMap.value = m.alphaMap, t(m.alphaMap, g.alphaMapTransform)),
 m.bumpMap && (g.bumpMap.value = m.bumpMap, t(m.bumpMap, g.bumpMapTransform), g.bumpScale.value = m.bumpScale, m.side === Ut && (g.bumpScale.value *= -1)),
 m.normalMap && (g.normalMap.value = m.normalMap, t(m.normalMap, g.normalMapTransform), g.normalScale.value.copy(m.normalScale), m.side === Ut && g.normalScale.value.negate()),
 m.displacementMap && (g.displacementMap.value = m.displacementMap, t(m.displacementMap, g.displacementMapTransform), g.displacementScale.value = m.displacementScale,
 g.displacementBias.value = m.displacementBias), m.emissiveMap && (g.emissiveMap.value = m.emissiveMap, t(m.emissiveMap, g.emissiveMapTransform)),
 m.specularMap && (g.specularMap.value = m.specularMap, t(m.specularMap, g.specularMapTransform)), m.alphaTest > 0 && (g.alphaTest.value = m.alphaTest);
    let S = e.get(m), b = S.envMap, v = S.envMapRotation;
    b && (g.envMap.value = b, Ni.copy(v), Ni.x *= -1, Ni.y *= -1, Ni.z *= -1, b.isCubeTexture && b.isRenderTargetTexture === false && (Ni.y *= -1,
 Ni.z *= -1), g.envMapRotation.value.setFromMatrix4(xx.makeRotationFromEuler(Ni)), g.flipEnvMap.value = b.isCubeTexture && b.isRenderTargetTexture === false ? -1 : 1,
 g.reflectivity.value = m.reflectivity, g.ior.value = m.ior, g.refractionRatio.value = m.refractionRatio), m.lightMap && (g.lightMap.value = m.lightMap,
 g.lightMapIntensity.value = m.lightMapIntensity, t(m.lightMap, g.lightMapTransform)), m.aoMap && (g.aoMap.value = m.aoMap, g.aoMapIntensity.value = m.aoMapIntensity,
 t(m.aoMap, g.aoMapTransform));
  }
  function a(g, m) {
    g.diffuse.value.copy(m.color), g.opacity.value = m.opacity, m.map && (g.map.value = m.map, t(m.map, g.mapTransform));
  }
  function o(g, m) {
    g.dashSize.value = m.dashSize, g.totalSize.value = m.dashSize + m.gapSize, g.scale.value = m.scale;
  }
  function l(g, m, S, b) {
    g.diffuse.value.copy(m.color), g.opacity.value = m.opacity, g.size.value = m.size * S, g.scale.value = b * 0.5, m.map && (g.map.value = m.map,
 t(m.map, g.uvTransform)), m.alphaMap && (g.alphaMap.value = m.alphaMap, t(m.alphaMap, g.alphaMapTransform)), m.alphaTest > 0 && (g.alphaTest.value = m.alphaTest);
  }
  function c(g, m) {
    g.diffuse.value.copy(m.color), g.opacity.value = m.opacity, g.rotation.value = m.rotation, m.map && (g.map.value = m.map, t(m.map, g.mapTransform)),
 m.alphaMap && (g.alphaMap.value = m.alphaMap, t(m.alphaMap, g.alphaMapTransform)), m.alphaTest > 0 && (g.alphaTest.value = m.alphaTest);
  }
  function u(g, m) {
    g.specular.value.copy(m.specular), g.shininess.value = Math.max(m.shininess, 1e-4);
  }
  function h(g, m) {
    m.gradientMap && (g.gradientMap.value = m.gradientMap);
  }
  function d(g, m) {
    g.metalness.value = m.metalness, m.metalnessMap && (g.metalnessMap.value = m.metalnessMap, t(m.metalnessMap, g.metalnessMapTransform)), g.roughness.value = m.roughness,
 m.roughnessMap && (g.roughnessMap.value = m.roughnessMap, t(m.roughnessMap, g.roughnessMapTransform)), m.envMap && (g.envMapIntensity.value = m.envMapIntensity);
  }
  function f(g, m, S) {
    g.ior.value = m.ior, m.sheen > 0 && (g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen), g.sheenRoughness.value = m.sheenRoughness,
 m.sheenColorMap && (g.sheenColorMap.value = m.sheenColorMap, t(m.sheenColorMap, g.sheenColorMapTransform)), m.sheenRoughnessMap && (g.sheenRoughnessMap.value = m.sheenRoughnessMap,
 t(m.sheenRoughnessMap, g.sheenRoughnessMapTransform))), m.clearcoat > 0 && (g.clearcoat.value = m.clearcoat, g.clearcoatRoughness.value = m.clearcoatRoughness,
 m.clearcoatMap && (g.clearcoatMap.value = m.clearcoatMap, t(m.clearcoatMap, g.clearcoatMapTransform)), m.clearcoatRoughnessMap && (g.clearcoatRoughnessMap.value = m.clearcoatRoughnessMap,
 t(m.clearcoatRoughnessMap, g.clearcoatRoughnessMapTransform)), m.clearcoatNormalMap && (g.clearcoatNormalMap.value = m.clearcoatNormalMap, t(m.clearcoatNormalMap,
 g.clearcoatNormalMapTransform), g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale), m.side === Ut && g.clearcoatNormalScale.value.negate())),
 m.dispersion > 0 && (g.dispersion.value = m.dispersion), m.iridescence > 0 && (g.iridescence.value = m.iridescence, g.iridescenceIOR.value = m.iridescenceIOR,
 g.iridescenceThicknessMinimum.value = m.iridescenceThicknessRange[0], g.iridescenceThicknessMaximum.value = m.iridescenceThicknessRange[1],
 m.iridescenceMap && (g.iridescenceMap.value = m.iridescenceMap, t(m.iridescenceMap, g.iridescenceMapTransform)), m.iridescenceThicknessMap && (g.iridescenceThicknessMap.value = m.iridescenceThicknessMap,
 t(m.iridescenceThicknessMap, g.iridescenceThicknessMapTransform))), m.transmission > 0 && (g.transmission.value = m.transmission, g.transmissionSamplerMap.value = S.texture,
 g.transmissionSamplerSize.value.set(S.width, S.height), m.transmissionMap && (g.transmissionMap.value = m.transmissionMap, t(m.transmissionMap,
 g.transmissionMapTransform)), g.thickness.value = m.thickness, m.thicknessMap && (g.thicknessMap.value = m.thicknessMap, t(m.thicknessMap, g.thicknessMapTransform)),
 g.attenuationDistance.value = m.attenuationDistance, g.attenuationColor.value.copy(m.attenuationColor)), m.anisotropy > 0 && (g.anisotropyVector.value.set(m.anisotropy * Math.cos(m.anisotropyRotation),
 m.anisotropy * Math.sin(m.anisotropyRotation)), m.anisotropyMap && (g.anisotropyMap.value = m.anisotropyMap, t(m.anisotropyMap, g.anisotropyMapTransform))),
 g.specularIntensity.value = m.specularIntensity, g.specularColor.value.copy(m.specularColor), m.specularColorMap && (g.specularColorMap.value = m.specularColorMap,
 t(m.specularColorMap, g.specularColorMapTransform)), m.specularIntensityMap && (g.specularIntensityMap.value = m.specularIntensityMap, t(m.specularIntensityMap,
 g.specularIntensityMapTransform));
  }
  function p(g, m) {
    m.matcap && (g.matcap.value = m.matcap);
  }
  function x(g, m) {
    let S = e.get(m).light;
    g.referencePosition.value.setFromMatrixPosition(S.matrixWorld), g.nearDistance.value = S.shadow.camera.near, g.farDistance.value = S.shadow.camera.far;
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: s };
}
function yx(i28, e, t, n) {
  let s = {}, r = {}, a = [], o = i28.getParameter(i28.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(S, b) {
    let v = b.program;
    n.uniformBlockBinding(S, v);
  }
  function c(S, b) {
    let v = s[S.id];
    v === void 0 && (p(S), v = u(S), s[S.id] = v, S.addEventListener("dispose", g));
    let P = b.program;
    n.updateUBOMapping(S, P);
    let A = e.render.frame;
    r[S.id] !== A && (d(S), r[S.id] = A);
  }
  function u(S) {
    let b = h();
    S.__bindingPointIndex = b;
    let v = i28.createBuffer(), P = S.__size, A = S.usage;
    return i28.bindBuffer(i28.UNIFORM_BUFFER, v), i28.bufferData(i28.UNIFORM_BUFFER, P, A), i28.bindBuffer(i28.UNIFORM_BUFFER, null), i28.bindBufferBase(i28.UNIFORM_BUFFER,
 b, v), v;
  }
  function h() {
    for (let S = 0; S < o; S++) if (a.indexOf(S) === -1) return a.push(S), S;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function d(S) {
    let b = s[S.id], v = S.uniforms, P = S.__cache;
    i28.bindBuffer(i28.UNIFORM_BUFFER, b);
    for (let A = 0, R = v.length; A < R; A++) {
      let L = Array.isArray(v[A]) ? v[A] : [v[A]];
      for (let T = 0, w = L.length; T < w; T++) {
        let U = L[T];
        if (f(U, A, T, P) === true) {
          let B = U.__offset, V = Array.isArray(U.value) ? U.value : [U.value], H = 0;
          for (let Z = 0; Z < V.length; Z++) {
            let Y = V[Z], D = x(Y);
            typeof Y == "number" || typeof Y == "boolean" ? (U.__data[0] = Y, i28.bufferSubData(i28.UNIFORM_BUFFER, B + H, U.__data)) : Y.isMatrix3 ? (U.__data[0] = Y.elements[0],
 U.__data[1] = Y.elements[1], U.__data[2] = Y.elements[2], U.__data[3] = 0, U.__data[4] = Y.elements[3], U.__data[5] = Y.elements[4], U.__data[6] = Y.elements[5],
 U.__data[7] = 0, U.__data[8] = Y.elements[6], U.__data[9] = Y.elements[7], U.__data[10] = Y.elements[8], U.__data[11] = 0) : (Y.toArray(U.__data,
 H), H += D.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i28.bufferSubData(i28.UNIFORM_BUFFER, B, U.__data);
        }
      }
    }
    i28.bindBuffer(i28.UNIFORM_BUFFER, null);
  }
  function f(S, b, v, P) {
    let A = S.value, R = b + "_" + v;
    if (P[R] === void 0) return typeof A == "number" || typeof A == "boolean" ? P[R] = A : P[R] = A.clone(), true;
    {
      let L = P[R];
      if (typeof A == "number" || typeof A == "boolean") {
        if (L !== A) return P[R] = A, true;
      } else if (L.equals(A) === false) return L.copy(A), true;
    }
    return false;
  }
  function p(S) {
    let b = S.uniforms, v = 0, P = 16;
    for (let R = 0, L = b.length; R < L; R++) {
      let T = Array.isArray(b[R]) ? b[R] : [b[R]];
      for (let w = 0, U = T.length; w < U; w++) {
        let B = T[w], V = Array.isArray(B.value) ? B.value : [B.value];
        for (let H = 0, Z = V.length; H < Z; H++) {
          let Y = V[H], D = x(Y), I = v % P, W = I % D.boundary, ee = I + W;
          v += W, ee !== 0 && P - ee < D.storage && (v += P - ee), B.__data = new Float32Array(D.storage / Float32Array.BYTES_PER_ELEMENT), B.__offset = v,
 v += D.storage;
        }
      }
    }
    let A = v % P;
    return A > 0 && (v += P - A), S.__size = v, S.__cache = {}, this;
  }
  function x(S) {
    let b = { boundary: 0, storage: 0 };
    return typeof S == "number" || typeof S == "boolean" ? (b.boundary = 4, b.storage = 4) : S.isVector2 ? (b.boundary = 8, b.storage = 8) : S.isVector3 || S.isColor ? (b.boundary = 16,
 b.storage = 12) : S.isVector4 ? (b.boundary = 16, b.storage = 16) : S.isMatrix3 ? (b.boundary = 48, b.storage = 48) : S.isMatrix4 ? (b.boundary = 64,
 b.storage = 64) : S.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",
 S), b;
  }
  function g(S) {
    let b = S.target;
    b.removeEventListener("dispose", g);
    let v = a.indexOf(b.__bindingPointIndex);
    a.splice(v, 1), i28.deleteBuffer(s[b.id]), delete s[b.id], delete r[b.id];
  }
  function m() {
    for (let S in s) i28.deleteBuffer(s[S]);
    a = [], s = {}, r = {};
  }
  return { bind: l, update: c, dispose: m };
}
var cl = class {
  constructor(e = {}) {
    let { canvas: t = yu(), context: n = null, depth: s = true, stencil: r = false, alpha: a = false, antialias: o = false, premultipliedAlpha: l = true,
 preserveDrawingBuffer: c = false, powerPreference: u = "default", failIfMajorPerformanceCaveat: h = false, reversedDepthBuffer: d = false } = e;
    this.isWebGLRenderer = true;
    let f;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      f = n.getContextAttributes().alpha;
    } else f = a;
    let p = new Uint32Array(4), x = new Int32Array(4), g = null, m = null, S = [], b = [];
    this.domElement = t, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true,
 this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = Sn, this.toneMappingExposure = 1,
 this.transmissionResolutionScale = 1;
    let v = this, P = false;
    this._outputColorSpace = Dt;
    let A = 0, R = 0, L = null, T = -1, w = null, U = new at(), B = new at(), V = null, H = new Fe(0), Z = 0, Y = t.width, D = t.height, I = 1,
 W = null, ee = null, Q = new at(0, 0, Y, D), Me = new at(0, 0, Y, D), Ue = false, ke = new ms(), Ae = false, J = false, ie = new lt(), ye = new F(),
 Se = new at(), ge = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, Oe = false;
    function je() {
      return L === null ? I : 1;
    }
    let N = n;
    function se(E, z) {
      return t.getContext(E, z);
    }
    try {
      let E = { alpha: true, depth: s, stencil: r, antialias: o, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: u, failIfMajorPerformanceCaveat: h };
      if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${"180"}`), t.addEventListener("webglcontextlost", _e, false), t.addEventListener("webglcontextrestored",
 Re, false), t.addEventListener("webglcontextcreationerror", ue, false), N === null) {
        let z = "webgl2";
        if (N = se(z, E), N === null) throw se(z) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (E) {
      throw console.error("THREE.WebGLRenderer: " + E.message), E;
    }
    let ne, j, te, xe, ce, me, Ve, He, C, M, G, $, ae, K, Ce, fe, Pe, Ie, he, Te, We, Ne, be, Ke;
    function O() {
      ne = new Om(N), ne.init(), Ne = new px(N, ne), j = new Pm(N, ne, e, Ne), te = new dx(N, ne), j.reversedDepthBuffer && d && te.buffers.depth.setReversed(true),
 xe = new km(N), ce = new jg(), me = new fx(N, ne, te, ce, j, Ne, xe), Ve = new Dm(v), He = new Fm(v), C = new Yf(N), be = new Cm(N, C), M = new Bm(N,
 C, xe, be), G = new Vm(N, M, C, xe), he = new Gm(N, j, me), fe = new Im(ce), $ = new Qg(v, Ve, He, ne, j, be, fe), ae = new _x(v, ce), K = new tx(),
 Ce = new ax(ne), Ie = new Am(v, Ve, He, te, G, f, l), Pe = new hx(v, G, j), Ke = new yx(N, xe, j, te), Te = new Rm(N, ne, xe), We = new zm(N,
 ne, xe), xe.programs = $.programs, v.capabilities = j, v.extensions = ne, v.properties = ce, v.renderLists = K, v.shadowMap = Pe, v.state = te,
 v.info = xe;
    }
    O();
    let pe = new Xc(v, N);
    this.xr = pe, this.getContext = function() {
      return N;
    }, this.getContextAttributes = function() {
      return N.getContextAttributes();
    }, this.forceContextLoss = function() {
      let E = ne.get("WEBGL_lose_context");
      E && E.loseContext();
    }, this.forceContextRestore = function() {
      let E = ne.get("WEBGL_lose_context");
      E && E.restoreContext();
    }, this.getPixelRatio = function() {
      return I;
    }, this.setPixelRatio = function(E) {
      E !== void 0 && (I = E, this.setSize(Y, D, false));
    }, this.getSize = function(E) {
      return E.set(Y, D);
    }, this.setSize = function(E, z, X = true) {
      if (pe.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      Y = E, D = z, t.width = Math.floor(E * I), t.height = Math.floor(z * I), X === true && (t.style.width = E + "px", t.style.height = z + "px"),
 this.setViewport(0, 0, E, z);
    }, this.getDrawingBufferSize = function(E) {
      return E.set(Y * I, D * I).floor();
    }, this.setDrawingBufferSize = function(E, z, X) {
      Y = E, D = z, I = X, t.width = Math.floor(E * X), t.height = Math.floor(z * X), this.setViewport(0, 0, E, z);
    }, this.getCurrentViewport = function(E) {
      return E.copy(U);
    }, this.getViewport = function(E) {
      return E.copy(Q);
    }, this.setViewport = function(E, z, X, q) {
      E.isVector4 ? Q.set(E.x, E.y, E.z, E.w) : Q.set(E, z, X, q), te.viewport(U.copy(Q).multiplyScalar(I).round());
    }, this.getScissor = function(E) {
      return E.copy(Me);
    }, this.setScissor = function(E, z, X, q) {
      E.isVector4 ? Me.set(E.x, E.y, E.z, E.w) : Me.set(E, z, X, q), te.scissor(B.copy(Me).multiplyScalar(I).round());
    }, this.getScissorTest = function() {
      return Ue;
    }, this.setScissorTest = function(E) {
      te.setScissorTest(Ue = E);
    }, this.setOpaqueSort = function(E) {
      W = E;
    }, this.setTransparentSort = function(E) {
      ee = E;
    }, this.getClearColor = function(E) {
      return E.copy(Ie.getClearColor());
    }, this.setClearColor = function() {
      Ie.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return Ie.getClearAlpha();
    }, this.setClearAlpha = function() {
      Ie.setClearAlpha(...arguments);
    }, this.clear = function(E = true, z = true, X = true) {
      let q = 0;
      if (E) {
        let k = false;
        if (L !== null) {
          let de = L.texture.format;
          k = de === Pa || de === Ra || de === Ca;
        }
        if (k) {
          let de = L.texture.type, we = de === en || de === li || de === Ts || de === Es || de === Ta || de === Ea, De = Ie.getClearColor(),
 Ee = Ie.getClearAlpha(), Ge = De.r, Xe = De.g, Be = De.b;
          we ? (p[0] = Ge, p[1] = Xe, p[2] = Be, p[3] = Ee, N.clearBufferuiv(N.COLOR, 0, p)) : (x[0] = Ge, x[1] = Xe, x[2] = Be, x[3] = Ee, N.clearBufferiv(N.COLOR,
 0, x));
        } else q |= N.COLOR_BUFFER_BIT;
      }
      z && (q |= N.DEPTH_BUFFER_BIT), X && (q |= N.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), N.clear(q);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.dispose = function() {
      t.removeEventListener("webglcontextlost", _e, false), t.removeEventListener("webglcontextrestored", Re, false), t.removeEventListener("webglcontextcreationerror",
 ue, false), Ie.dispose(), K.dispose(), Ce.dispose(), ce.dispose(), Ve.dispose(), He.dispose(), G.dispose(), be.dispose(), Ke.dispose(), $.dispose(),
 pe.dispose(), pe.removeEventListener("sessionstart", wn), pe.removeEventListener("sessionend", nh), ui.stop();
    };
    function _e(E) {
      E.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), P = true;
    }
    function Re() {
      console.log("THREE.WebGLRenderer: Context Restored."), P = false;
      let E = xe.autoReset, z = Pe.enabled, X = Pe.autoUpdate, q = Pe.needsUpdate, k = Pe.type;
      O(), xe.autoReset = E, Pe.enabled = z, Pe.autoUpdate = X, Pe.needsUpdate = q, Pe.type = k;
    }
    function ue(E) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", E.statusMessage);
    }
    function re(E) {
      let z = E.target;
      z.removeEventListener("dispose", re), Le(z);
    }
    function Le(E) {
      qe(E), ce.remove(E);
    }
    function qe(E) {
      let z = ce.get(E).programs;
      z !== void 0 && (z.forEach(function(X) {
        $.releaseProgram(X);
      }), E.isShaderMaterial && $.releaseShaderCache(E));
    }
    this.renderBufferDirect = function(E, z, X, q, k, de) {
      z === null && (z = ge);
      let we = k.isMesh && k.matrixWorld.determinant() < 0, De = Ld(E, z, X, q, k);
      te.setMaterial(q, we);
      let Ee = X.index, Ge = 1;
      if (q.wireframe === true) {
        if (Ee = M.getWireframeAttribute(X), Ee === void 0) return;
        Ge = 2;
      }
      let Xe = X.drawRange, Be = X.attributes.position, tt = Xe.start * Ge, ct = (Xe.start + Xe.count) * Ge;
      de !== null && (tt = Math.max(tt, de.start * Ge), ct = Math.min(ct, (de.start + de.count) * Ge)), Ee !== null ? (tt = Math.max(tt, 0),
 ct = Math.min(ct, Ee.count)) : Be != null && (tt = Math.max(tt, 0), ct = Math.min(ct, Be.count));
      let vt = ct - tt;
      if (vt < 0 || vt === 1 / 0) return;
      be.setup(k, q, De, X, Ee);
      let pt, ut = Te;
      if (Ee !== null && (pt = C.get(Ee), ut = We, ut.setIndex(pt)), k.isMesh) q.wireframe === true ? (te.setLineWidth(q.wireframeLinewidth * je()),
 ut.setMode(N.LINES)) : ut.setMode(N.TRIANGLES);
      else if (k.isLine) {
        let ze = q.linewidth;
        ze === void 0 && (ze = 1), te.setLineWidth(ze * je()), k.isLineSegments ? ut.setMode(N.LINES) : k.isLineLoop ? ut.setMode(N.LINE_LOOP) : ut.setMode(N.LINE_STRIP);
      } else k.isPoints ? ut.setMode(N.POINTS) : k.isSprite && ut.setMode(N.TRIANGLES);
      if (k.isBatchedMesh) if (k._multiDrawInstances !== null) cs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),
 ut.renderMultiDrawInstances(k._multiDrawStarts, k._multiDrawCounts, k._multiDrawCount, k._multiDrawInstances);
      else if (ne.get("WEBGL_multi_draw")) ut.renderMultiDraw(k._multiDrawStarts, k._multiDrawCounts, k._multiDrawCount);
      else {
        let ze = k._multiDrawStarts, xt = k._multiDrawCounts, st = k._multiDrawCount, Zt = Ee ? C.get(Ee).bytesPerElement : 1, Hi = ce.get(q).currentProgram.getUniforms();
        for (let Jt = 0; Jt < st; Jt++) Hi.setValue(N, "_gl_DrawID", Jt), ut.render(ze[Jt] / Zt, xt[Jt]);
      }
      else if (k.isInstancedMesh) ut.renderInstances(tt, vt, k.count);
      else if (X.isInstancedBufferGeometry) {
        let ze = X._maxInstanceCount !== void 0 ? X._maxInstanceCount : 1 / 0, xt = Math.min(X.instanceCount, ze);
        ut.renderInstances(tt, vt, xt);
      } else ut.render(tt, vt);
    };
    function ft(E, z, X) {
      E.transparent === true && E.side === cn && E.forceSinglePass === false ? (E.side = Ut, E.needsUpdate = true, jr(E, z, X), E.side = kn,
 E.needsUpdate = true, jr(E, z, X), E.side = cn) : jr(E, z, X);
    }
    this.compile = function(E, z, X = null) {
      X === null && (X = E), m = Ce.get(X), m.init(z), b.push(m), X.traverseVisible(function(k) {
        k.isLight && k.layers.test(z.layers) && (m.pushLight(k), k.castShadow && m.pushShadow(k));
      }), E !== X && E.traverseVisible(function(k) {
        k.isLight && k.layers.test(z.layers) && (m.pushLight(k), k.castShadow && m.pushShadow(k));
      }), m.setupLights();
      let q = /* @__PURE__ */ new Set();
      return E.traverse(function(k) {
        if (!(k.isMesh || k.isPoints || k.isLine || k.isSprite)) return;
        let de = k.material;
        if (de) if (Array.isArray(de)) for (let we = 0; we < de.length; we++) {
          let De = de[we];
          ft(De, X, k), q.add(De);
        }
        else ft(de, X, k), q.add(de);
      }), m = b.pop(), q;
    }, this.compileAsync = function(E, z, X = null) {
      let q = this.compile(E, z, X);
      return new Promise((k) => {
        function de() {
          if (q.forEach(function(we) {
            ce.get(we).currentProgram.isReady() && q.delete(we);
          }), q.size === 0) {
            k(E);
            return;
          }
          setTimeout(de, 10);
        }
        ne.get("KHR_parallel_shader_compile") !== null ? de() : setTimeout(de, 10);
      });
    };
    let ot = null;
    function In(E) {
      ot && ot(E);
    }
    function wn() {
      ui.stop();
    }
    function nh() {
      ui.start();
    }
    let ui = new Ku();
    ui.setAnimationLoop(In), typeof self < "u" && ui.setContext(self), this.setAnimationLoop = function(E) {
      ot = E, pe.setAnimationLoop(E), E === null ? ui.stop() : ui.start();
    }, pe.addEventListener("sessionstart", wn), pe.addEventListener("sessionend", nh), this.render = function(E, z) {
      if (z !== void 0 && z.isCamera !== true) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (P === true) return;
      if (E.matrixWorldAutoUpdate === true && E.updateMatrixWorld(), z.parent === null && z.matrixWorldAutoUpdate === true && z.updateMatrixWorld(),
 pe.enabled === true && pe.isPresenting === true && (pe.cameraAutoUpdate === true && pe.updateCamera(z), z = pe.getCamera()), E.isScene === true && E.onBeforeRender(v,
 E, z, L), m = Ce.get(E, b.length), m.init(z), b.push(m), ie.multiplyMatrices(z.projectionMatrix, z.matrixWorldInverse), ke.setFromProjectionMatrix(ie,
 gn, z.reversedDepth), J = this.localClippingEnabled, Ae = fe.init(this.clippingPlanes, J), g = K.get(E, S.length), g.init(), S.push(g), pe.enabled === true && pe.isPresenting === true) {

        let de = v.xr.getDepthSensingMesh();
        de !== null && Ml(de, z, -1 / 0, v.sortObjects);
      }
      Ml(E, z, 0, v.sortObjects), g.finish(), v.sortObjects === true && g.sort(W, ee), Oe = pe.enabled === false || pe.isPresenting === false || pe.hasDepthSensing() === false,
 Oe && Ie.addToRenderList(g, E), this.info.render.frame++, Ae === true && fe.beginShadows();
      let X = m.state.shadowsArray;
      Pe.render(X, E, z), Ae === true && fe.endShadows(), this.info.autoReset === true && this.info.reset();
      let q = g.opaque, k = g.transmissive;
      if (m.setupLights(), z.isArrayCamera) {
        let de = z.cameras;
        if (k.length > 0) for (let we = 0, De = de.length; we < De; we++) {
          let Ee = de[we];
          sh(q, k, E, Ee);
        }
        Oe && Ie.render(E);
        for (let we = 0, De = de.length; we < De; we++) {
          let Ee = de[we];
          ih(g, E, Ee, Ee.viewport);
        }
      } else k.length > 0 && sh(q, k, E, z), Oe && Ie.render(E), ih(g, E, z);
      L !== null && R === 0 && (me.updateMultisampleRenderTarget(L), me.updateRenderTargetMipmap(L)), E.isScene === true && E.onAfterRender(v,
 E, z), be.resetDefaultState(), T = -1, w = null, b.pop(), b.length > 0 ? (m = b[b.length - 1], Ae === true && fe.setGlobalState(v.clippingPlanes,
 m.state.camera)) : m = null, S.pop(), S.length > 0 ? g = S[S.length - 1] : g = null;
    };
    function Ml(E, z, X, q) {
      if (E.visible === false) return;
      if (E.layers.test(z.layers)) {
        if (E.isGroup) X = E.renderOrder;
        else if (E.isLOD) E.autoUpdate === true && E.update(z);
        else if (E.isLight) m.pushLight(E), E.castShadow && m.pushShadow(E);
        else if (E.isSprite) {
          if (!E.frustumCulled || ke.intersectsSprite(E)) {
            q && Se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ie);
            let we = G.update(E), De = E.material;
            De.visible && g.push(E, we, De, X, Se.z, null);
          }
        } else if ((E.isMesh || E.isLine || E.isPoints) && (!E.frustumCulled || ke.intersectsObject(E))) {
          let we = G.update(E), De = E.material;
          if (q && (E.boundingSphere !== void 0 ? (E.boundingSphere === null && E.computeBoundingSphere(), Se.copy(E.boundingSphere.center)) : (we.boundingSphere === null && we.computeBoundingSphere(),
 Se.copy(we.boundingSphere.center)), Se.applyMatrix4(E.matrixWorld).applyMatrix4(ie)), Array.isArray(De)) {
            let Ee = we.groups;
            for (let Ge = 0, Xe = Ee.length; Ge < Xe; Ge++) {
              let Be = Ee[Ge], tt = De[Be.materialIndex];
              tt && tt.visible && g.push(E, we, tt, X, Se.z, Be);
            }
          } else De.visible && g.push(E, we, De, X, Se.z, null);
        }
      }
      let de = E.children;
      for (let we = 0, De = de.length; we < De; we++) Ml(de[we], z, X, q);
    }
    function ih(E, z, X, q) {
      let k = E.opaque, de = E.transmissive, we = E.transparent;
      m.setupLightsView(X), Ae === true && fe.setGlobalState(v.clippingPlanes, X), q && te.viewport(U.copy(q)), k.length > 0 && Qr(k, z, X),
 de.length > 0 && Qr(de, z, X), we.length > 0 && Qr(we, z, X), te.buffers.depth.setTest(true), te.buffers.depth.setMask(true), te.buffers.color.setMask(true),
 te.setPolygonOffset(false);
    }
    function sh(E, z, X, q) {
      if ((X.isScene === true ? X.overrideMaterial : null) !== null) return;
      m.state.transmissionRenderTarget[q.id] === void 0 && (m.state.transmissionRenderTarget[q.id] = new It(1, 1, { generateMipmaps: true, type: ne.has("EXT_color_buffer_half_float") || ne.has("EXT_color_buffer_float") ? hn : en,
 minFilter: ai, samples: 4, stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, colorSpace: nt.workingColorSpace }));
      let de = m.state.transmissionRenderTarget[q.id], we = q.viewport || U;
      de.setSize(we.z * v.transmissionResolutionScale, we.w * v.transmissionResolutionScale);
      let De = v.getRenderTarget(), Ee = v.getActiveCubeFace(), Ge = v.getActiveMipmapLevel();
      v.setRenderTarget(de), v.getClearColor(H), Z = v.getClearAlpha(), Z < 1 && v.setClearColor(16777215, 0.5), v.clear(), Oe && Ie.render(X);
      let Xe = v.toneMapping;
      v.toneMapping = Sn;
      let Be = q.viewport;
      if (q.viewport !== void 0 && (q.viewport = void 0), m.setupLightsView(q), Ae === true && fe.setGlobalState(v.clippingPlanes, q), Qr(E,
 X, q), me.updateMultisampleRenderTarget(de), me.updateRenderTargetMipmap(de), ne.has("WEBGL_multisampled_render_to_texture") === false) {
        let tt = false;
        for (let ct = 0, vt = z.length; ct < vt; ct++) {
          let pt = z[ct], ut = pt.object, ze = pt.geometry, xt = pt.material, st = pt.group;
          if (xt.side === cn && ut.layers.test(q.layers)) {
            let Zt = xt.side;
            xt.side = Ut, xt.needsUpdate = true, rh(ut, X, q, ze, xt, st), xt.side = Zt, xt.needsUpdate = true, tt = true;
          }
        }
        tt === true && (me.updateMultisampleRenderTarget(de), me.updateRenderTargetMipmap(de));
      }
      v.setRenderTarget(De, Ee, Ge), v.setClearColor(H, Z), Be !== void 0 && (q.viewport = Be), v.toneMapping = Xe;
    }
    function Qr(E, z, X) {
      let q = z.isScene === true ? z.overrideMaterial : null;
      for (let k = 0, de = E.length; k < de; k++) {
        let we = E[k], De = we.object, Ee = we.geometry, Ge = we.group, Xe = we.material;
        Xe.allowOverride === true && q !== null && (Xe = q), De.layers.test(X.layers) && rh(De, z, X, Ee, Xe, Ge);
      }
    }
    function rh(E, z, X, q, k, de) {
      E.onBeforeRender(v, z, X, q, k, de), E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse, E.matrixWorld), E.normalMatrix.getNormalMatrix(E.modelViewMatrix),
 k.onBeforeRender(v, z, X, q, E, de), k.transparent === true && k.side === cn && k.forceSinglePass === false ? (k.side = Ut, k.needsUpdate = true,
 v.renderBufferDirect(X, z, q, k, E, de), k.side = kn, k.needsUpdate = true, v.renderBufferDirect(X, z, q, k, E, de), k.side = cn) : v.renderBufferDirect(X,
 z, q, k, E, de), E.onAfterRender(v, z, X, q, k, de);
    }
    function jr(E, z, X) {
      z.isScene !== true && (z = ge);
      let q = ce.get(E), k = m.state.lights, de = m.state.shadowsArray, we = k.state.version, De = $.getParameters(E, k.state, de, z, X), Ee = $.getProgramCacheKey(De),
 Ge = q.programs;
      q.environment = E.isMeshStandardMaterial ? z.environment : null, q.fog = z.fog, q.envMap = (E.isMeshStandardMaterial ? He : Ve).get(E.envMap || q.environment),
 q.envMapRotation = q.environment !== null && E.envMap === null ? z.environmentRotation : E.envMapRotation, Ge === void 0 && (E.addEventListener("dispose",
 re), Ge = /* @__PURE__ */ new Map(), q.programs = Ge);
      let Xe = Ge.get(Ee);
      if (Xe !== void 0) {
        if (q.currentProgram === Xe && q.lightsStateVersion === we) return ah(E, De), Xe;
      } else De.uniforms = $.getUniforms(E), E.onBeforeCompile(De, v), Xe = $.acquireProgram(De, Ee), Ge.set(Ee, Xe), q.uniforms = De.uniforms;
      let Be = q.uniforms;
      return (!E.isShaderMaterial && !E.isRawShaderMaterial || E.clipping === true) && (Be.clippingPlanes = fe.uniform), ah(E, De), q.needsLights = Nd(E),
 q.lightsStateVersion = we, q.needsLights && (Be.ambientLightColor.value = k.state.ambient, Be.lightProbe.value = k.state.probe, Be.directionalLights.value = k.state.directional,
 Be.directionalLightShadows.value = k.state.directionalShadow, Be.spotLights.value = k.state.spot, Be.spotLightShadows.value = k.state.spotShadow,
 Be.rectAreaLights.value = k.state.rectArea, Be.ltc_1.value = k.state.rectAreaLTC1, Be.ltc_2.value = k.state.rectAreaLTC2, Be.pointLights.value = k.state.point,
 Be.pointLightShadows.value = k.state.pointShadow, Be.hemisphereLights.value = k.state.hemi, Be.directionalShadowMap.value = k.state.directionalShadowMap,
 Be.directionalShadowMatrix.value = k.state.directionalShadowMatrix, Be.spotShadowMap.value = k.state.spotShadowMap, Be.spotLightMatrix.value = k.state.spotLightMatrix,
 Be.spotLightMap.value = k.state.spotLightMap, Be.pointShadowMap.value = k.state.pointShadowMap, Be.pointShadowMatrix.value = k.state.pointShadowMatrix),
 q.currentProgram = Xe, q.uniformsList = null, Xe;
    }
    function oh(E) {
      if (E.uniformsList === null) {
        let z = E.currentProgram.getUniforms();
        E.uniformsList = Ps.seqWithValue(z.seq, E.uniforms);
      }
      return E.uniformsList;
    }
    function ah(E, z) {
      let X = ce.get(E);
      X.outputColorSpace = z.outputColorSpace, X.batching = z.batching, X.batchingColor = z.batchingColor, X.instancing = z.instancing, X.instancingColor = z.instancingColor,
 X.instancingMorph = z.instancingMorph, X.skinning = z.skinning, X.morphTargets = z.morphTargets, X.morphNormals = z.morphNormals, X.morphColors = z.morphColors,
 X.morphTargetsCount = z.morphTargetsCount, X.numClippingPlanes = z.numClippingPlanes, X.numIntersection = z.numClipIntersection, X.vertexAlphas = z.vertexAlphas,
 X.vertexTangents = z.vertexTangents, X.toneMapping = z.toneMapping;
    }
    function Ld(E, z, X, q, k) {
      z.isScene !== true && (z = ge), me.resetTextureUnits();
      let de = z.fog, we = q.isMeshStandardMaterial ? z.environment : null, De = L === null ? v.outputColorSpace : L.isXRRenderTarget === true ? L.texture.colorSpace : Si,
 Ee = (q.isMeshStandardMaterial ? He : Ve).get(q.envMap || we), Ge = q.vertexColors === true && !!X.attributes.color && X.attributes.color.itemSize === 4,
 Xe = !!X.attributes.tangent && (!!q.normalMap || q.anisotropy > 0), Be = !!X.morphAttributes.position, tt = !!X.morphAttributes.normal, ct = !!X.morphAttributes.color,
 vt = Sn;
      q.toneMapped && (L === null || L.isXRRenderTarget === true) && (vt = v.toneMapping);
      let pt = X.morphAttributes.position || X.morphAttributes.normal || X.morphAttributes.color, ut = pt !== void 0 ? pt.length : 0, ze = ce.get(q),
 xt = m.state.lights;
      if (Ae === true && (J === true || E !== w)) {
        let kt = E === w && q.id === T;
        fe.setState(q, E, kt);
      }
      let st = false;
      q.version === ze.__version ? (ze.needsLights && ze.lightsStateVersion !== xt.state.version || ze.outputColorSpace !== De || k.isBatchedMesh && ze.batching === false || !k.isBatchedMesh && ze.batching === true || k.isBatchedMesh && ze.batchingColor === true && k.colorTexture === null || k.isBatchedMesh && ze.batchingColor === false && k.colorTexture !== null || k.isInstancedMesh && ze.instancing === false || !k.isInstancedMesh && ze.instancing === true || k.isSkinnedMesh && ze.skinning === false || !k.isSkinnedMesh && ze.skinning === true || k.isInstancedMesh && ze.instancingColor === true && k.instanceColor === null || k.isInstancedMesh && ze.instancingColor === false && k.instanceColor !== null || k.isInstancedMesh && ze.instancingMorph === true && k.morphTexture === null || k.isInstancedMesh && ze.instancingMorph === false && k.morphTexture !== null || ze.envMap !== Ee || q.fog === true && ze.fog !== de || ze.numClippingPlanes !== void 0 && (ze.numClippingPlanes !== fe.numPlanes || ze.numIntersection !== fe.numIntersection) || ze.vertexAlphas !== Ge || ze.vertexTangents !== Xe || ze.morphTargets !== Be || ze.morphNormals !== tt || ze.morphColors !== ct || ze.toneMapping !== vt || ze.morphTargetsCount !== ut) && (st = true) : (st = true,
 ze.__version = q.version);
      let Zt = ze.currentProgram;
      st === true && (Zt = jr(q, z, k));
      let Hi = false, Jt = false, Xs = false, _t = Zt.getUniforms(), nn = ze.uniforms;
      if (te.useProgram(Zt.program) && (Hi = true, Jt = true, Xs = true), q.id !== T && (T = q.id, Jt = true), Hi || w !== E) {
        te.buffers.depth.getReversed() && E.reversedDepth !== true && (E._reversedDepth = true, E.updateProjectionMatrix()), _t.setValue(N, "projectionMatrix",
 E.projectionMatrix), _t.setValue(N, "viewMatrix", E.matrixWorldInverse);
        let Wt = _t.map.cameraPosition;
        Wt !== void 0 && Wt.setValue(N, ye.setFromMatrixPosition(E.matrixWorld)), j.logarithmicDepthBuffer && _t.setValue(N, "logDepthBufFC",
 2 / (Math.log(E.far + 1) / Math.LN2)), (q.isMeshPhongMaterial || q.isMeshToonMaterial || q.isMeshLambertMaterial || q.isMeshBasicMaterial || q.isMeshStandardMaterial || q.isShaderMaterial) && _t.setValue(N,
 "isOrthographic", E.isOrthographicCamera === true), w !== E && (w = E, Jt = true, Xs = true);
      }
      if (k.isSkinnedMesh) {
        _t.setOptional(N, k, "bindMatrix"), _t.setOptional(N, k, "bindMatrixInverse");
        let kt = k.skeleton;
        kt && (kt.boneTexture === null && kt.computeBoneTexture(), _t.setValue(N, "boneTexture", kt.boneTexture, me));
      }
      k.isBatchedMesh && (_t.setOptional(N, k, "batchingTexture"), _t.setValue(N, "batchingTexture", k._matricesTexture, me), _t.setOptional(N,
 k, "batchingIdTexture"), _t.setValue(N, "batchingIdTexture", k._indirectTexture, me), _t.setOptional(N, k, "batchingColorTexture"), k._colorsTexture !== null && _t.setValue(N,
 "batchingColorTexture", k._colorsTexture, me));
      let sn = X.morphAttributes;
      if ((sn.position !== void 0 || sn.normal !== void 0 || sn.color !== void 0) && he.update(k, X, Zt), (Jt || ze.receiveShadow !== k.receiveShadow) && (ze.receiveShadow = k.receiveShadow,
 _t.setValue(N, "receiveShadow", k.receiveShadow)), q.isMeshGouraudMaterial && q.envMap !== null && (nn.envMap.value = Ee, nn.flipEnvMap.value = Ee.isCubeTexture && Ee.isRenderTargetTexture === false ? -1 : 1),
 q.isMeshStandardMaterial && q.envMap === null && z.environment !== null && (nn.envMapIntensity.value = z.environmentIntensity), Jt && (_t.setValue(N,
 "toneMappingExposure", v.toneMappingExposure), ze.needsLights && Ud(nn, Xs), de && q.fog === true && ae.refreshFogUniforms(nn, de), ae.refreshMaterialUniforms(nn,
 q, I, D, m.state.transmissionRenderTarget[E.id]), Ps.upload(N, oh(ze), nn, me)), q.isShaderMaterial && q.uniformsNeedUpdate === true && (Ps.upload(N,
 oh(ze), nn, me), q.uniformsNeedUpdate = false), q.isSpriteMaterial && _t.setValue(N, "center", k.center), _t.setValue(N, "modelViewMatrix",
 k.modelViewMatrix), _t.setValue(N, "normalMatrix", k.normalMatrix), _t.setValue(N, "modelMatrix", k.matrixWorld), q.isShaderMaterial || q.isRawShaderMaterial) {

        let kt = q.uniformsGroups;
        for (let Wt = 0, Sl = kt.length; Wt < Sl; Wt++) {
          let di = kt[Wt];
          Ke.update(di, Zt), Ke.bind(di, Zt);
        }
      }
      return Zt;
    }
    function Ud(E, z) {
      E.ambientLightColor.needsUpdate = z, E.lightProbe.needsUpdate = z, E.directionalLights.needsUpdate = z, E.directionalLightShadows.needsUpdate = z,
 E.pointLights.needsUpdate = z, E.pointLightShadows.needsUpdate = z, E.spotLights.needsUpdate = z, E.spotLightShadows.needsUpdate = z, E.rectAreaLights.needsUpdate = z,
 E.hemisphereLights.needsUpdate = z;
    }
    function Nd(E) {
      return E.isMeshLambertMaterial || E.isMeshToonMaterial || E.isMeshPhongMaterial || E.isMeshStandardMaterial || E.isShadowMaterial || E.isShaderMaterial && E.lights === true;
    }
    this.getActiveCubeFace = function() {
      return A;
    }, this.getActiveMipmapLevel = function() {
      return R;
    }, this.getRenderTarget = function() {
      return L;
    }, this.setRenderTargetTextures = function(E, z, X) {
      let q = ce.get(E);
      q.__autoAllocateDepthBuffer = E.resolveDepthBuffer === false, q.__autoAllocateDepthBuffer === false && (q.__useRenderToTexture = false),
 ce.get(E.texture).__webglTexture = z, ce.get(E.depthTexture).__webglTexture = q.__autoAllocateDepthBuffer ? void 0 : X, q.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(E, z) {
      let X = ce.get(E);
      X.__webglFramebuffer = z, X.__useDefaultFramebuffer = z === void 0;
    };
    let Fd = N.createFramebuffer();
    this.setRenderTarget = function(E, z = 0, X = 0) {
      L = E, A = z, R = X;
      let q = true, k = null, de = false, we = false;
      if (E) {
        let Ee = ce.get(E);
        if (Ee.__useDefaultFramebuffer !== void 0) te.bindFramebuffer(N.FRAMEBUFFER, null), q = false;
        else if (Ee.__webglFramebuffer === void 0) me.setupRenderTarget(E);
        else if (Ee.__hasExternalTextures) me.rebindTextures(E, ce.get(E.texture).__webglTexture, ce.get(E.depthTexture).__webglTexture);
        else if (E.depthBuffer) {
          let Be = E.depthTexture;
          if (Ee.__boundDepthTexture !== Be) {
            if (Be !== null && ce.has(Be) && (E.width !== Be.image.width || E.height !== Be.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            me.setupDepthRenderbuffer(E);
          }
        }
        let Ge = E.texture;
        (Ge.isData3DTexture || Ge.isDataArrayTexture || Ge.isCompressedArrayTexture) && (we = true);
        let Xe = ce.get(E).__webglFramebuffer;
        E.isWebGLCubeRenderTarget ? (Array.isArray(Xe[z]) ? k = Xe[z][X] : k = Xe[z], de = true) : E.samples > 0 && me.useMultisampledRTT(E) === false ? k = ce.get(E).__webglMultisampledFramebuffer : Array.isArray(Xe) ? k = Xe[X] : k = Xe,
 U.copy(E.viewport), B.copy(E.scissor), V = E.scissorTest;
      } else U.copy(Q).multiplyScalar(I).floor(), B.copy(Me).multiplyScalar(I).floor(), V = Ue;
      if (X !== 0 && (k = Fd), te.bindFramebuffer(N.FRAMEBUFFER, k) && q && te.drawBuffers(E, k), te.viewport(U), te.scissor(B), te.setScissorTest(V),
 de) {
        let Ee = ce.get(E.texture);
        N.framebufferTexture2D(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_CUBE_MAP_POSITIVE_X + z, Ee.__webglTexture, X);
      } else if (we) {
        let Ee = z;
        for (let Ge = 0; Ge < E.textures.length; Ge++) {
          let Xe = ce.get(E.textures[Ge]);
          N.framebufferTextureLayer(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0 + Ge, Xe.__webglTexture, X, Ee);
        }
      } else if (E !== null && X !== 0) {
        let Ee = ce.get(E.texture);
        N.framebufferTexture2D(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_2D, Ee.__webglTexture, X);
      }
      T = -1;
    }, this.readRenderTargetPixels = function(E, z, X, q, k, de, we, De = 0) {
      if (!(E && E.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Ee = ce.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && we !== void 0 && (Ee = Ee[we]), Ee) {
        te.bindFramebuffer(N.FRAMEBUFFER, Ee);
        try {
          let Ge = E.textures[De], Xe = Ge.format, Be = Ge.type;
          if (!j.textureFormatReadable(Xe)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!j.textureTypeReadable(Be)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          z >= 0 && z <= E.width - q && X >= 0 && X <= E.height - k && (E.textures.length > 1 && N.readBuffer(N.COLOR_ATTACHMENT0 + De), N.readPixels(z,
 X, q, k, Ne.convert(Xe), Ne.convert(Be), de));
        } finally {
          let Ge = L !== null ? ce.get(L).__webglFramebuffer : null;
          te.bindFramebuffer(N.FRAMEBUFFER, Ge);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(E, z, X, q, k, de, we, De = 0) {
      if (!(E && E.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Ee = ce.get(E).__webglFramebuffer;
      if (E.isWebGLCubeRenderTarget && we !== void 0 && (Ee = Ee[we]), Ee) if (z >= 0 && z <= E.width - q && X >= 0 && X <= E.height - k) {
        te.bindFramebuffer(N.FRAMEBUFFER, Ee);
        let Ge = E.textures[De], Xe = Ge.format, Be = Ge.type;
        if (!j.textureFormatReadable(Xe)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!j.textureTypeReadable(Be)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        let tt = N.createBuffer();
        N.bindBuffer(N.PIXEL_PACK_BUFFER, tt), N.bufferData(N.PIXEL_PACK_BUFFER, de.byteLength, N.STREAM_READ), E.textures.length > 1 && N.readBuffer(N.COLOR_ATTACHMENT0 + De),
 N.readPixels(z, X, q, k, Ne.convert(Xe), Ne.convert(Be), 0);
        let ct = L !== null ? ce.get(L).__webglFramebuffer : null;
        te.bindFramebuffer(N.FRAMEBUFFER, ct);
        let vt = N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return N.flush(), await vu(N, vt, 4), N.bindBuffer(N.PIXEL_PACK_BUFFER, tt), N.getBufferSubData(N.PIXEL_PACK_BUFFER, 0, de), N.deleteBuffer(tt),
 N.deleteSync(vt), de;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(E, z = null, X = 0) {
      let q = Math.pow(2, -X), k = Math.floor(E.image.width * q), de = Math.floor(E.image.height * q), we = z !== null ? z.x : 0, De = z !== null ? z.y : 0;
      me.setTexture2D(E, 0), N.copyTexSubImage2D(N.TEXTURE_2D, X, 0, 0, we, De, k, de), te.unbindTexture();
    };
    let Od = N.createFramebuffer(), Bd = N.createFramebuffer();
    this.copyTextureToTexture = function(E, z, X = null, q = null, k = 0, de = null) {
      de === null && (k !== 0 ? (cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),
 de = k, k = 0) : de = 0);
      let we, De, Ee, Ge, Xe, Be, tt, ct, vt, pt = E.isCompressedTexture ? E.mipmaps[de] : E.image;
      if (X !== null) we = X.max.x - X.min.x, De = X.max.y - X.min.y, Ee = X.isBox3 ? X.max.z - X.min.z : 1, Ge = X.min.x, Xe = X.min.y, Be = X.isBox3 ? X.min.z : 0;
      else {
        let sn = Math.pow(2, -k);
        we = Math.floor(pt.width * sn), De = Math.floor(pt.height * sn), E.isDataArrayTexture ? Ee = pt.depth : E.isData3DTexture ? Ee = Math.floor(pt.depth * sn) : Ee = 1,
 Ge = 0, Xe = 0, Be = 0;
      }
      q !== null ? (tt = q.x, ct = q.y, vt = q.z) : (tt = 0, ct = 0, vt = 0);
      let ut = Ne.convert(z.format), ze = Ne.convert(z.type), xt;
      z.isData3DTexture ? (me.setTexture3D(z, 0), xt = N.TEXTURE_3D) : z.isDataArrayTexture || z.isCompressedArrayTexture ? (me.setTexture2DArray(z,
 0), xt = N.TEXTURE_2D_ARRAY) : (me.setTexture2D(z, 0), xt = N.TEXTURE_2D), N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL, z.flipY), N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
 z.premultiplyAlpha), N.pixelStorei(N.UNPACK_ALIGNMENT, z.unpackAlignment);
      let st = N.getParameter(N.UNPACK_ROW_LENGTH), Zt = N.getParameter(N.UNPACK_IMAGE_HEIGHT), Hi = N.getParameter(N.UNPACK_SKIP_PIXELS), Jt = N.getParameter(N.UNPACK_SKIP_ROWS),
 Xs = N.getParameter(N.UNPACK_SKIP_IMAGES);
      N.pixelStorei(N.UNPACK_ROW_LENGTH, pt.width), N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, pt.height), N.pixelStorei(N.UNPACK_SKIP_PIXELS, Ge),
 N.pixelStorei(N.UNPACK_SKIP_ROWS, Xe), N.pixelStorei(N.UNPACK_SKIP_IMAGES, Be);
      let _t = E.isDataArrayTexture || E.isData3DTexture, nn = z.isDataArrayTexture || z.isData3DTexture;
      if (E.isDepthTexture) {
        let sn = ce.get(E), kt = ce.get(z), Wt = ce.get(sn.__renderTarget), Sl = ce.get(kt.__renderTarget);
        te.bindFramebuffer(N.READ_FRAMEBUFFER, Wt.__webglFramebuffer), te.bindFramebuffer(N.DRAW_FRAMEBUFFER, Sl.__webglFramebuffer);
        for (let di = 0; di < Ee; di++) _t && (N.framebufferTextureLayer(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, ce.get(E).__webglTexture, k,
 Be + di), N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, ce.get(z).__webglTexture, de, vt + di)), N.blitFramebuffer(Ge,
 Xe, we, De, tt, ct, we, De, N.DEPTH_BUFFER_BIT, N.NEAREST);
        te.bindFramebuffer(N.READ_FRAMEBUFFER, null), te.bindFramebuffer(N.DRAW_FRAMEBUFFER, null);
      } else if (k !== 0 || E.isRenderTargetTexture || ce.has(E)) {
        let sn = ce.get(E), kt = ce.get(z);
        te.bindFramebuffer(N.READ_FRAMEBUFFER, Od), te.bindFramebuffer(N.DRAW_FRAMEBUFFER, Bd);
        for (let Wt = 0; Wt < Ee; Wt++) _t ? N.framebufferTextureLayer(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, sn.__webglTexture, k, Be + Wt) : N.framebufferTexture2D(N.READ_FRAMEBUFFER,
 N.COLOR_ATTACHMENT0, N.TEXTURE_2D, sn.__webglTexture, k), nn ? N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, kt.__webglTexture,
 de, vt + Wt) : N.framebufferTexture2D(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_2D, kt.__webglTexture, de), k !== 0 ? N.blitFramebuffer(Ge,
 Xe, we, De, tt, ct, we, De, N.COLOR_BUFFER_BIT, N.NEAREST) : nn ? N.copyTexSubImage3D(xt, de, tt, ct, vt + Wt, Ge, Xe, we, De) : N.copyTexSubImage2D(xt,
 de, tt, ct, Ge, Xe, we, De);
        te.bindFramebuffer(N.READ_FRAMEBUFFER, null), te.bindFramebuffer(N.DRAW_FRAMEBUFFER, null);
      } else nn ? E.isDataTexture || E.isData3DTexture ? N.texSubImage3D(xt, de, tt, ct, vt, we, De, Ee, ut, ze, pt.data) : z.isCompressedArrayTexture ? N.compressedTexSubImage3D(xt,
 de, tt, ct, vt, we, De, Ee, ut, pt.data) : N.texSubImage3D(xt, de, tt, ct, vt, we, De, Ee, ut, ze, pt) : E.isDataTexture ? N.texSubImage2D(N.TEXTURE_2D,
 de, tt, ct, we, De, ut, ze, pt.data) : E.isCompressedTexture ? N.compressedTexSubImage2D(N.TEXTURE_2D, de, tt, ct, pt.width, pt.height, ut,
 pt.data) : N.texSubImage2D(N.TEXTURE_2D, de, tt, ct, we, De, ut, ze, pt);
      N.pixelStorei(N.UNPACK_ROW_LENGTH, st), N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, Zt), N.pixelStorei(N.UNPACK_SKIP_PIXELS, Hi), N.pixelStorei(N.UNPACK_SKIP_ROWS,
 Jt), N.pixelStorei(N.UNPACK_SKIP_IMAGES, Xs), de === 0 && z.generateMipmaps && N.generateMipmap(xt), te.unbindTexture();
    }, this.initRenderTarget = function(E) {
      ce.get(E).__webglFramebuffer === void 0 && me.setupRenderTarget(E);
    }, this.initTexture = function(E) {
      E.isCubeTexture ? me.setTextureCube(E, 0) : E.isData3DTexture ? me.setTexture3D(E, 0) : E.isDataArrayTexture || E.isCompressedArrayTexture ? me.setTexture2DArray(E,
 0) : me.setTexture2D(E, 0), te.unbindTexture();
    }, this.resetState = function() {
      A = 0, R = 0, L = null, te.reset(), be.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return gn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e;
    let t = this.getContext();
    t.drawingBufferColorSpace = nt._getDrawingBufferColorSpace(e), t.unpackColorSpace = nt._getUnpackColorSpace();
  }
};
var Ls = { name: "CopyShader", uniforms: { tDiffuse: { value: null }, opacity: { value: 1 } }, vertexShader: `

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
var tn = class {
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
}, vx = new Xn(-1, 1, 1, -1, 0, 1), Zc = class extends Mt {
  constructor() {
    super(), this.setAttribute("position", new it([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new it([0, 2, 0, 0, 2, 0], 2));
  }
}, Mx = new Zc(), ci = class {
  constructor(e) {
    this._mesh = new Ze(Mx, e);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(e) {
    e.render(this._mesh, vx);
  }
  get material() {
    return this._mesh.material;
  }
  set material(e) {
    this._mesh.material = e;
  }
};
var Us = class extends tn {
  constructor(e, t = "tDiffuse") {
    super(), this.textureID = t, this.uniforms = null, this.material = null, e instanceof wt ? (this.uniforms = e.uniforms, this.material = e) : e && (this.uniforms = Zn.clone(e.uniforms),
 this.material = new wt({ name: e.name !== void 0 ? e.name : "unspecified", defines: Object.assign({}, e.defines), uniforms: this.uniforms, vertexShader: e.vertexShader,
 fragmentShader: e.fragmentShader })), this._fsQuad = new ci(this.material);
  }
  render(e, t, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this._fsQuad.material = this.material, this.renderToScreen ? (e.setRenderTarget(null),
 this._fsQuad.render(e)) : (e.setRenderTarget(t), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this._fsQuad.render(e));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
};
var Yr = class extends tn {
  constructor(e, t) {
    super(), this.scene = e, this.camera = t, this.clear = true, this.needsSwap = false, this.inverse = false;
  }
  render(e, t, n) {
    let s = e.getContext(), r = e.state;
    r.buffers.color.setMask(false), r.buffers.depth.setMask(false), r.buffers.color.setLocked(true), r.buffers.depth.setLocked(true);
    let a, o;
    this.inverse ? (a = 0, o = 1) : (a = 1, o = 0), r.buffers.stencil.setTest(true), r.buffers.stencil.setOp(s.REPLACE, s.REPLACE, s.REPLACE),
 r.buffers.stencil.setFunc(s.ALWAYS, a, 4294967295), r.buffers.stencil.setClear(o), r.buffers.stencil.setLocked(true), e.setRenderTarget(n),
 this.clear && e.clear(), e.render(this.scene, this.camera), e.setRenderTarget(t), this.clear && e.clear(), e.render(this.scene, this.camera),
 r.buffers.color.setLocked(false), r.buffers.depth.setLocked(false), r.buffers.color.setMask(true), r.buffers.depth.setMask(true), r.buffers.stencil.setLocked(false),
 r.buffers.stencil.setFunc(s.EQUAL, 1, 4294967295), r.buffers.stencil.setOp(s.KEEP, s.KEEP, s.KEEP), r.buffers.stencil.setLocked(true);
  }
}, ul = class extends tn {
  constructor() {
    super(), this.needsSwap = false;
  }
  render(e) {
    e.state.buffers.stencil.setLocked(false), e.state.buffers.stencil.setTest(false);
  }
};
var dl = class {
  constructor(e, t) {
    if (this.renderer = e, this._pixelRatio = e.getPixelRatio(), t === void 0) {
      let n = e.getSize(new oe());
      this._width = n.width, this._height = n.height, t = new It(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: hn }),
 t.texture.name = "EffectComposer.rt1";
    } else this._width = t.width, this._height = t.height;
    this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1,
 this.readBuffer = this.renderTarget2, this.renderToScreen = true, this.passes = [], this.copyPass = new Us(Ls), this.copyPass.material.blending = Mn,
 this.clock = new Or();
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
    for (let s = 0, r = this.passes.length; s < r; s++) {
      let a = this.passes[s];
      if (a.enabled !== false) {
        if (a.renderToScreen = this.renderToScreen && this.isLastEnabledPass(s), a.render(this.renderer, this.writeBuffer, this.readBuffer, e,
 n), a.needsSwap) {
          if (n) {
            let o = this.renderer.getContext(), l = this.renderer.state.buffers.stencil;
            l.setFunc(o.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, e), l.setFunc(o.EQUAL,
 1, 4294967295);
          }
          this.swapBuffers();
        }
        Yr !== void 0 && (a instanceof Yr ? n = true : a instanceof ul && (n = false));
      }
    }
    this.renderer.setRenderTarget(t);
  }
  reset(e) {
    if (e === void 0) {
      let t = this.renderer.getSize(new oe());
      this._pixelRatio = this.renderer.getPixelRatio(), this._width = t.width, this._height = t.height, e = this.renderTarget1.clone(), e.setSize(this._width * this._pixelRatio,
 this._height * this._pixelRatio);
    }
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.writeBuffer = this.renderTarget1,
 this.readBuffer = this.renderTarget2;
  }
  setSize(e, t) {
    this._width = e, this._height = t;
    let n = this._width * this._pixelRatio, s = this._height * this._pixelRatio;
    this.renderTarget1.setSize(n, s), this.renderTarget2.setSize(n, s);
    for (let r = 0; r < this.passes.length; r++) this.passes[r].setSize(n, s);
  }
  setPixelRatio(e) {
    this._pixelRatio = e, this.setSize(this._width, this._height);
  }
  dispose() {
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
  }
};
var fl = class extends tn {
  constructor(e, t, n = null, s = null, r = null) {
    super(), this.scene = e, this.camera = t, this.overrideMaterial = n, this.clearColor = s, this.clearAlpha = r, this.clear = true, this.clearDepth = false,
 this.needsSwap = false, this._oldClearColor = new Fe();
  }
  render(e, t, n) {
    let s = e.autoClear;
    e.autoClear = false;
    let r, a;
    this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (e.getClearColor(this._oldClearColor),
 e.setClearColor(this.clearColor, e.getClearAlpha())), this.clearAlpha !== null && (r = e.getClearAlpha(), e.setClearAlpha(this.clearAlpha)),
 this.clearDepth == true && e.clearDepth(), e.setRenderTarget(this.renderToScreen ? null : n), this.clear === true && e.clear(e.autoClearColor,
 e.autoClearDepth, e.autoClearStencil), e.render(this.scene, this.camera), this.clearColor !== null && e.setClearColor(this._oldClearColor),
 this.clearAlpha !== null && e.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), e.autoClear = s;
  }
};
var nd = { name: "LuminosityHighPassShader", uniforms: { tDiffuse: { value: null }, luminosityThreshold: { value: 1 }, smoothWidth: { value: 1 },
 defaultColor: { value: new Fe(0) }, defaultOpacity: { value: 0 } }, vertexShader: `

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
var Ns = class i27 extends tn {
  constructor(e, t = 1, n, s) {
    super(), this.strength = t, this.radius = n, this.threshold = s, this.resolution = e !== void 0 ? new oe(e.x, e.y) : new oe(256, 256), this.clearColor = new Fe(0,
 0, 0), this.needsSwap = false, this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new It(r, a, { type: hn }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = false;
    for (let u = 0; u < this.nMips; u++) {
      let h = new It(r, a, { type: hn });
      h.texture.name = "UnrealBloomPass.h" + u, h.texture.generateMipmaps = false, this.renderTargetsHorizontal.push(h);
      let d = new It(r, a, { type: hn });
      d.texture.name = "UnrealBloomPass.v" + u, d.texture.generateMipmaps = false, this.renderTargetsVertical.push(d), r = Math.round(r / 2),
 a = Math.round(a / 2);
    }
    let o = nd;
    this.highPassUniforms = Zn.clone(o.uniforms), this.highPassUniforms.luminosityThreshold.value = s, this.highPassUniforms.smoothWidth.value = 0.01,
 this.materialHighPassFilter = new wt({ uniforms: this.highPassUniforms, vertexShader: o.vertexShader, fragmentShader: o.fragmentShader }), this.separableBlurMaterials = [];
    let l = [3, 5, 7, 9, 11];
    r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    for (let u = 0; u < this.nMips; u++) this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])), this.separableBlurMaterials[u].uniforms.invSize.value = new oe(1 / r,
 1 / a), r = Math.round(r / 2), a = Math.round(a / 2);
    this.compositeMaterial = this._getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture,
 this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture,
 this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture,
 this.compositeMaterial.uniforms.bloomStrength.value = t, this.compositeMaterial.uniforms.bloomRadius.value = 0.1;
    let c = [1, 0.8, 0.6, 0.4, 0.2];
    this.compositeMaterial.uniforms.bloomFactors.value = c, this.bloomTintColors = [new F(1, 1, 1), new F(1, 1, 1), new F(1, 1, 1), new F(1,
 1, 1), new F(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, this.copyUniforms = Zn.clone(Ls.uniforms),
 this.blendMaterial = new wt({ uniforms: this.copyUniforms, vertexShader: Ls.vertexShader, fragmentShader: Ls.fragmentShader, blending: Pi, depthTest: false,
 depthWrite: false, transparent: true }), this._oldClearColor = new Fe(), this._oldClearAlpha = 1, this._basic = new bt(), this._fsQuad = new ci(null);
  }
  dispose() {
    for (let e = 0; e < this.renderTargetsHorizontal.length; e++) this.renderTargetsHorizontal[e].dispose();
    for (let e = 0; e < this.renderTargetsVertical.length; e++) this.renderTargetsVertical[e].dispose();
    this.renderTargetBright.dispose();
    for (let e = 0; e < this.separableBlurMaterials.length; e++) this.separableBlurMaterials[e].dispose();
    this.compositeMaterial.dispose(), this.blendMaterial.dispose(), this._basic.dispose(), this._fsQuad.dispose();
  }
  setSize(e, t) {
    let n = Math.round(e / 2), s = Math.round(t / 2);
    this.renderTargetBright.setSize(n, s);
    for (let r = 0; r < this.nMips; r++) this.renderTargetsHorizontal[r].setSize(n, s), this.renderTargetsVertical[r].setSize(n, s), this.separableBlurMaterials[r].uniforms.invSize.value = new oe(1 / n,
 1 / s), n = Math.round(n / 2), s = Math.round(s / 2);
  }
  render(e, t, n, s, r) {
    e.getClearColor(this._oldClearColor), this._oldClearAlpha = e.getClearAlpha();
    let a = e.autoClear;
    e.autoClear = false, e.setClearColor(this.clearColor, 0), r && e.state.buffers.stencil.setTest(false), this.renderToScreen && (this._fsQuad.material = this._basic,
 this._basic.map = n.texture, e.setRenderTarget(null), e.clear(), this._fsQuad.render(e)), this.highPassUniforms.tDiffuse.value = n.texture,
 this.highPassUniforms.luminosityThreshold.value = this.threshold, this._fsQuad.material = this.materialHighPassFilter, e.setRenderTarget(this.renderTargetBright),
 e.clear(), this._fsQuad.render(e);
    let o = this.renderTargetBright;
    for (let l = 0; l < this.nMips; l++) this._fsQuad.material = this.separableBlurMaterials[l], this.separableBlurMaterials[l].uniforms.colorTexture.value = o.texture,
 this.separableBlurMaterials[l].uniforms.direction.value = i27.BlurDirectionX, e.setRenderTarget(this.renderTargetsHorizontal[l]), e.clear(),
 this._fsQuad.render(e), this.separableBlurMaterials[l].uniforms.colorTexture.value = this.renderTargetsHorizontal[l].texture, this.separableBlurMaterials[l].uniforms.direction.value = i27.BlurDirectionY,
 e.setRenderTarget(this.renderTargetsVertical[l]), e.clear(), this._fsQuad.render(e), o = this.renderTargetsVertical[l];
    this._fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius,
 this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, e.setRenderTarget(this.renderTargetsHorizontal[0]), e.clear(),
 this._fsQuad.render(e), this._fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture,
 r && e.state.buffers.stencil.setTest(true), this.renderToScreen ? (e.setRenderTarget(null), this._fsQuad.render(e)) : (e.setRenderTarget(n),
 this._fsQuad.render(e)), e.setClearColor(this._oldClearColor, this._oldClearAlpha), e.autoClear = a;
  }
  _getSeparableBlurMaterial(e) {
    let t = [];
    for (let n = 0; n < e; n++) t.push(0.39894 * Math.exp(-0.5 * n * n / (e * e)) / e);
    return new wt({ defines: { KERNEL_RADIUS: e }, uniforms: { colorTexture: { value: null }, invSize: { value: new oe(0.5, 0.5) }, direction: {
 value: new oe(0.5, 0.5) }, gaussianCoefficients: { value: t } }, vertexShader: `varying vec2 vUv;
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
    return new wt({ defines: { NUM_MIPS: e }, uniforms: { blurTexture1: { value: null }, blurTexture2: { value: null }, blurTexture3: { value: null },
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
Ns.BlurDirectionX = new oe(1, 0);
Ns.BlurDirectionY = new oe(0, 1);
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
var pl = class extends tn {
  constructor() {
    super(), this.uniforms = Zn.clone(qr.uniforms), this.material = new Ir({ name: qr.name, uniforms: this.uniforms, vertexShader: qr.vertexShader,
 fragmentShader: qr.fragmentShader }), this._fsQuad = new ci(this.material), this._outputColorSpace = null, this._toneMapping = null;
  }
  render(e, t, n) {
    this.uniforms.tDiffuse.value = n.texture, this.uniforms.toneMappingExposure.value = e.toneMappingExposure, (this._outputColorSpace !== e.outputColorSpace || this._toneMapping !== e.toneMapping) && (this._outputColorSpace = e.outputColorSpace,
 this._toneMapping = e.toneMapping, this.material.defines = {}, nt.getTransfer(this._outputColorSpace) === rt && (this.material.defines.SRGB_TRANSFER = ""),
 this._toneMapping === ma ? this.material.defines.LINEAR_TONE_MAPPING = "" : this._toneMapping === ga ? this.material.defines.REINHARD_TONE_MAPPING = "" : this._toneMapping === xa ? this.material.defines.CINEON_TONE_MAPPING = "" : this._toneMapping === ws ? this.material.defines.ACES_FILMIC_TONE_MAPPING = "" : this._toneMapping === ya ? this.material.defines.AGX_TONE_MAPPING = "" : this._toneMapping === va ? this.material.defines.NEUTRAL_TONE_MAPPING = "" : this._toneMapping === _a && (this.material.defines.CUSTOM_TONE_MAPPING = ""),
 this.material.needsUpdate = true), this.renderToScreen === true ? (e.setRenderTarget(null), this._fsQuad.render(e)) : (e.setRenderTarget(t),
 this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this._fsQuad.render(e));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
};
var id = { name: "FXAAShader", uniforms: { tDiffuse: { value: null }, resolution: { value: new oe(1 / 1024, 1 / 512) } }, vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`, fragmentShader: `

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}` };
var ml = class extends Hn {
  constructor() {
    super();
    let e = new Yt();
    e.deleteAttribute("uv");
    let t = new $e({ side: Ut }), n = new $e(), s = new oi(16777215, 900, 28, 2);
    s.position.set(0.418, 16.199, 0.3), this.add(s);
    let r = new Ze(e, t);
    r.position.set(-0.757, 13.219, 0.717), r.scale.set(31.713, 28.305, 28.591), this.add(r);
    let a = new Tt(e, n, 6), o = new gt();
    o.position.set(-10.906, 2.009, 1.846), o.rotation.set(0, -0.195, 0), o.scale.set(2.328, 7.905, 4.651), o.updateMatrix(), a.setMatrixAt(0,
 o.matrix), o.position.set(-5.607, -0.754, -0.758), o.rotation.set(0, 0.994, 0), o.scale.set(1.97, 1.534, 3.955), o.updateMatrix(), a.setMatrixAt(1,
 o.matrix), o.position.set(6.167, 0.857, 7.803), o.rotation.set(0, 0.561, 0), o.scale.set(3.927, 6.285, 3.687), o.updateMatrix(), a.setMatrixAt(2,
 o.matrix), o.position.set(-2.017, 0.018, 6.124), o.rotation.set(0, 0.333, 0), o.scale.set(2.002, 4.566, 2.064), o.updateMatrix(), a.setMatrixAt(3,
 o.matrix), o.position.set(2.291, -0.756, -2.621), o.rotation.set(0, -0.286, 0), o.scale.set(1.546, 1.552, 1.496), o.updateMatrix(), a.setMatrixAt(4,
 o.matrix), o.position.set(-2.193, -0.369, -5.547), o.rotation.set(0, 0.516, 0), o.scale.set(3.875, 3.487, 2.986), o.updateMatrix(), a.setMatrixAt(5,
 o.matrix), this.add(a);
    let l = new Ze(e, Fs(50));
    l.position.set(-16.116, 14.37, 8.208), l.scale.set(0.1, 2.428, 2.739), this.add(l);
    let c = new Ze(e, Fs(50));
    c.position.set(-16.109, 18.021, -8.207), c.scale.set(0.1, 2.425, 2.751), this.add(c);
    let u = new Ze(e, Fs(17));
    u.position.set(14.904, 12.198, -1.832), u.scale.set(0.15, 4.265, 6.331), this.add(u);
    let h = new Ze(e, Fs(43));
    h.position.set(-0.462, 8.89, 14.52), h.scale.set(4.38, 5.441, 0.088), this.add(h);
    let d = new Ze(e, Fs(20));
    d.position.set(3.235, 11.486, -12.541), d.scale.set(2.5, 2, 0.1), this.add(d);
    let f = new Ze(e, Fs(100));
    f.position.set(0, 20, 0), f.scale.set(1, 0.1, 1), this.add(f);
  }
  dispose() {
    let e = /* @__PURE__ */ new Set();
    this.traverse((t) => {
      t.isMesh && (e.add(t.geometry), e.add(t.material));
    });
    for (let t of e) t.dispose();
  }
};
function Fs(i28) {
  return new Lr({ color: 0, emissive: 16777215, emissiveIntensity: i28 });
}
import { WORLD_SIZE as Ye } from "./progress.js";
import { DIR_DX as ks, DIR_DY as Gs, ENTITIES as zt, FLUIDS as Tx, ITEMS as yl, entitySize as Pn } from "./catalog.js";
import { BIOME as dt, ORE_NONE as eh, ORE_IRON as Vs, ORE_COPPER as vl, ORE_COAL as Kr, ORE_STONE as Hs, ORE_OIL as ki, ORE_TO_ITEM as Rd, PROP_TREE as Pd,
 PROP_ROCK as Ex, POLLUTION_CHUNK as Gi, POLLUTION_W as Ws, tileIdx as hi, inBounds as Vi } from "./world.js";
import { canPlace as Id, daylightFactor as Ax, entityAt as Cx } from "./sim.js";
import { createSpriteAtlas as Rx } from "./sprites.js";
function Os(i28) {
  let e = i28 >>> 0;
  return () => (e = Math.imul(e, 1664525) + 1013904223 >>> 0, e / 4294967296);
}
function Ct(i28, e = i28) {
  let t = document.createElement("canvas");
  return t.width = i28, t.height = e, t;
}
function Nt(i28, e, { srgb: t = true, repeatX: n = 1, repeatY: s = 1, clamp: r = false } = {}) {
  let a = new bi(i28);
  return t && (a.colorSpace = Dt), a.wrapS = r ? mn : Mi, a.wrapT = r ? mn : Mi, a.repeat.set(n, s), e && (a.anisotropy = Math.min(8, e.capabilities.getMaxAnisotropy())),
 a;
}
function sd(i28, e = false) {
  let t = e ? 256 : 512, n = Os(90127), s = Ct(t), r = Ct(t), a = Ct(t), o = s.getContext("2d"), l = r.getContext("2d"), c = a.getContext("2d");
  o.fillStyle = "#cac3b8", o.fillRect(0, 0, t, t), l.fillStyle = "#808080", l.fillRect(0, 0, t, t), c.fillStyle = "#e4e4e4", c.fillRect(0, 0,
 t, t);
  let u = (h, d, f, p, x) => {
    for (let g of [-t, 0, t]) for (let m of [-t, 0, t]) d + g + p < 0 || d + g - p > t || f + m + p < 0 || f + m - p > t || (h.save(), h.translate(d + g,
 f + m), x(h), h.restore());
  };
  for (let h = 0; h < 48; h++) {
    let d = h / 48 * t;
    o.strokeStyle = h % 2 === 0 ? "rgba(255,248,236,0.065)" : "rgba(65,55,45,0.065)", l.strokeStyle = h % 2 === 0 ? "rgba(175,175,175,0.12)" : "rgba(85,85,85,0.12)",
 o.lineWidth = 3.5, l.lineWidth = 4, o.beginPath(), l.beginPath();
    for (let f = 0; f <= t; f += 16) {
      let p = d + Math.sin(f / t * Math.PI * 4 + h * 0.7) * 5;
      f === 0 ? (o.moveTo(f, p), l.moveTo(f, p)) : (o.lineTo(f, p), l.lineTo(f, p));
    }
    o.stroke(), l.stroke();
  }
  for (let h = 0; h < 160; h++) {
    let d = n() * t, f = n() * t, p = 6 + n() * 20, x = 4 + n() * 14, g = n() * Math.PI, m = n() > 0.48;
    u(o, d, f, p + 4, (S) => {
      S.rotate(g);
      let b = S.createRadialGradient(0, 0, 1, 0, 0, p);
      b.addColorStop(0, m ? "rgba(128,118,106,0.22)" : "rgba(246,240,230,0.20)"), b.addColorStop(1, "rgba(190,182,170,0)"), S.fillStyle = b,
 S.scale(1, x / p), S.beginPath(), S.arc(0, 0, p, 0, Math.PI * 2), S.fill();
    }), u(l, d, f, p + 4, (S) => {
      S.rotate(g), S.fillStyle = m ? "rgba(92,92,92,0.18)" : "rgba(165,165,165,0.18)", S.scale(1, x / p), S.beginPath(), S.arc(0, 0, p * 0.8,
 0, Math.PI * 2), S.fill();
    });
  }
  for (let h = 0; h < 2200; h++) {
    let d = n() * t, f = n() * t, p = 0.8 + n() * 2.6, x = n() > 0.44, g = n() * Math.PI;
    u(o, d, f, 5, (m) => {
      m.rotate(g), m.fillStyle = x ? "rgba(255,252,245,0.32)" : "rgba(82,74,64,0.30)", m.fillRect(-p, -p * 0.7, p * 2, p * 1.4);
    }), u(l, d, f, 5, (m) => {
      m.rotate(g), m.fillStyle = x ? "rgba(232,232,232,0.5)" : "rgba(38,38,38,0.45)", m.fillRect(-p, -p * 0.7, p * 2, p * 1.4);
    }), u(c, d, f, 5, (m) => {
      m.fillStyle = x ? "#949494" : "#f4f4f4", m.fillRect(-p, -p, p * 2, p * 2);
    });
  }
  o.strokeStyle = "rgba(58,50,42,0.28)", l.strokeStyle = "rgba(18,18,18,0.62)", o.lineWidth = 1.1, l.lineWidth = 1.4;
  for (let h = 0; h < 55; h++) {
    let d = n() * t, f = n() * t, p = n() * Math.PI * 2;
    o.beginPath(), o.moveTo(d, f), l.beginPath(), l.moveTo(d, f);
    for (let x = 0; x < 5; x++) p += (n() - 0.5) * 1.1, d += Math.cos(p) * (7 + n() * 14), f += Math.sin(p) * (7 + n() * 14), o.lineTo(d, f),
 l.lineTo(d, f);
    o.stroke(), l.stroke();
  }
  return { map: Nt(s, i28, { srgb: true, repeatX: 44, repeatY: 44 }), bumpMap: Nt(r, i28, { srgb: false, repeatX: 44, repeatY: 44 }), roughnessMap: Nt(a,
 i28, { srgb: false, repeatX: 44, repeatY: 44 }) };
}
function rd(i28, e = false) {
  let t = e ? 256 : 512, n = Os(44119), s = Ct(t), r = Ct(t), a = Ct(t), o = s.getContext("2d"), l = r.getContext("2d"), c = a.getContext("2d");
  o.fillStyle = "#262523", o.fillRect(0, 0, t, t), l.fillStyle = "#181818", l.fillRect(0, 0, t, t), c.fillStyle = "#c8c8c8", c.fillRect(0, 0,
 t, t), o.fillStyle = "#4a4d52", o.fillRect(4, 4, t - 8, t - 8), l.fillStyle = "#b0b0b0", l.fillRect(4, 4, t - 8, t - 8), c.fillStyle = "#585858",
 c.fillRect(4, 4, t - 8, t - 8);
  let u = 2, h = 2, d = 16, f = (t - d * 2) / u, p = (t - d * 2) / h;
  for (let x = 0; x < h; x++) for (let g = 0; g < u; g++) {
    let m = d + g * f, S = d + x * p, b = 114 + Math.floor(n() * 14);
    o.fillStyle = `rgb(${b + 3},${b + 1},${b - 3})`, o.fillRect(m + 4, S + 4, f - 8, p - 8), o.strokeStyle = "rgba(235,230,220,0.24)", o.lineWidth = 2,
 o.strokeRect(m + 5, S + 5, f - 10, p - 10), l.fillStyle = "#d4d4d4", l.fillRect(m + 5, S + 5, f - 10, p - 10), c.fillStyle = "#828282", c.fillRect(m + 4,
 S + 4, f - 8, p - 8);
    for (let [v, P] of [[m + 16, S + 16], [m + f - 22, S + 16], [m + 16, S + p - 22], [m + f - 22, S + p - 22]]) o.fillStyle = "#34363a", o.fillRect(v,
 P, 6, 6), l.fillStyle = "#404040", l.fillRect(v, P, 6, 6);
  }
  for (let x = 0; x < 650; x++) {
    let g = n() * t, m = n() * t;
    o.fillStyle = n() > 0.5 ? "rgba(25,24,22,0.16)" : "rgba(240,236,228,0.12)", o.fillRect(g, m, 2.5, 2.5);
  }
  return { map: Nt(s, i28, { srgb: true, repeatX: 1, repeatY: 1 }), bumpMap: Nt(r, i28, { srgb: false, repeatX: 1, repeatY: 1 }), roughnessMap: Nt(a,
 i28, { srgb: false, repeatX: 1, repeatY: 1 }) };
}
function od(i28, e = false) {
  let t = e ? 256 : 512, n = Os(77331), s = Ct(t), r = Ct(t), a = Ct(t), o = s.getContext("2d"), l = r.getContext("2d"), c = a.getContext("2d");
  o.fillStyle = "#d8dce0", o.fillRect(0, 0, t, t), l.fillStyle = "#8c8c8c", l.fillRect(0, 0, t, t), c.fillStyle = "#626262", c.fillRect(0, 0,
 t, t);
  for (let h = 0; h < 1200; h++) {
    let d = n() * t, f = n() * t, p = 12 + n() * 64;
    o.fillStyle = n() > 0.5 ? "rgba(255,255,255,0.13)" : "rgba(28,32,38,0.15)", o.fillRect(f, d, p, 1.2), c.fillStyle = n() > 0.5 ? "#424242" : "#8c8c8c",
 c.fillRect(f, d, p, 1.5);
  }
  let u = t / 2;
  for (let h = 0; h < 2; h++) for (let d = 0; d < 2; d++) {
    let f = d * u, p = h * u;
    if (o.strokeStyle = "rgba(20,23,28,0.68)", o.lineWidth = 4, o.strokeRect(f + 2, p + 2, u - 4, u - 4), o.strokeStyle = "rgba(255,255,255,0.25)",
 o.lineWidth = 2, o.strokeRect(f + 5, p + 5, u - 10, u - 10), l.strokeStyle = "#181818", l.lineWidth = 5, l.strokeRect(f + 2, p + 2, u - 4, u - 4),
 l.strokeStyle = "#d8d8d8", l.lineWidth = 2, l.strokeRect(f + 6, p + 6, u - 12, u - 12), (d + h) % 2 === 1) for (let x = 0; x < 5; x++) {
      let g = p + u * 0.3 + x * (u * 0.085), m = f + u * 0.24, S = u * 0.52;
      o.fillStyle = "rgba(22,25,30,0.62)", o.fillRect(m, g, S, 4), o.fillStyle = "rgba(255,255,255,0.22)", o.fillRect(m, g + 4, S, 2), l.fillStyle = "#141414",
 l.fillRect(m, g, S, 4), l.fillStyle = "#ececec", l.fillRect(m, g + 4, S, 2.5);
    }
    for (let x = 18; x < u - 12; x += 30) for (let [g, m] of [[f + x, p + 13], [f + x, p + u - 13], [f + 13, p + x], [f + u - 13, p + x]]) o.fillStyle = "rgba(30,34,40,0.45)",
 o.beginPath(), o.arc(g + 1, m + 1, 3.4, 0, Math.PI * 2), o.fill(), o.fillStyle = "#eef2f7", o.beginPath(), o.arc(g, m, 2.8, 0, Math.PI * 2),
 o.fill(), l.fillStyle = "#ffffff", l.beginPath(), l.arc(g, m, 3.5, 0, Math.PI * 2), l.fill();
  }
  for (let h = 0; h < 75; h++) {
    let d = n() * t, f = n() * t, p = 8 + n() * 26, x = o.createRadialGradient(d, f, 2, d, f, p);
    x.addColorStop(0, "rgba(84,52,28,0.19)"), x.addColorStop(1, "rgba(84,52,28,0)"), o.fillStyle = x, o.beginPath(), o.arc(d, f, p, 0, Math.PI * 2),
 o.fill(), c.fillStyle = "rgba(220,220,220,0.26)", c.beginPath(), c.arc(d, f, p, 0, Math.PI * 2), c.fill();
  }
  return { map: Nt(s, i28, { srgb: true }), bumpMap: Nt(r, i28, { srgb: false }), roughnessMap: Nt(a, i28, { srgb: false }) };
}
function ad(i28) {
  let t = Os(55121), n = Ct(256), s = Ct(256), r = n.getContext("2d"), a = s.getContext("2d");
  r.fillStyle = "#2d2823", r.fillRect(0, 0, 256, 256), a.fillStyle = "#141414", a.fillRect(0, 0, 256, 256);
  let o = 8, l = 4, c = 256 / o, u = 256 / l;
  for (let h = 0; h < o; h++) {
    let d = h % 2 * (u / 2);
    for (let f = -1; f <= l; f++) {
      let p = f * u + d, x = h * c, g = 132 + Math.floor(t() * 42), m = Math.floor(t() * 16);
      r.fillStyle = `rgb(${g + 14 + m},${g + 3},${g - 14})`, r.fillRect(p + 2.5, x + 2.5, u - 5, c - 5), r.fillStyle = "rgba(255,245,228,0.18)",
 r.fillRect(p + 3, x + 3, u - 6, 3), a.fillStyle = "#dcdcdc", a.fillRect(p + 2.5, x + 2.5, u - 5, c - 5);
    }
  }
  return { map: Nt(n, i28, { srgb: true, repeatX: 2, repeatY: 2 }), bumpMap: Nt(s, i28, { srgb: false, repeatX: 2, repeatY: 2 }) };
}
function ld(i28) {
  let t = Os(8821), n = Ct(128), s = n.getContext("2d");
  s.fillStyle = "#e8ac2c", s.fillRect(0, 0, 128, 128), s.fillStyle = "#1b1a18";
  for (let r = -128; r < 256; r += 32) s.beginPath(), s.moveTo(r, 0), s.lineTo(r + 16, 0), s.lineTo(r + 16 - 128, 128), s.lineTo(r - 128, 128),
 s.closePath(), s.fill();
  for (let r = 0; r < 90; r++) s.fillStyle = t() > 0.5 ? "rgba(210,215,220,0.22)" : "rgba(20,20,20,0.22)", s.fillRect(t() * 128, t() * 128, 2 + t() * 6,
 1.5);
  return Nt(n, i28, { srgb: true, repeatX: 2, repeatY: 1 });
}
function gl(i28, e) {
  let n = Ct(256), s = Ct(256), r = n.getContext("2d"), a = s.getContext("2d");
  r.fillStyle = "#1f2227", r.fillRect(0, 0, 256, 256), a.fillStyle = "#585858", a.fillRect(0, 0, 256, 256);
  for (let l of [6, 234]) {
    r.fillStyle = "#474e58", r.fillRect(l, 0, 16, 256), a.fillStyle = "#b8b8b8", a.fillRect(l, 0, 16, 256);
    for (let c = 0; c < 256; c += 16) r.fillStyle = "#181a1e", r.fillRect(l + 2, c + 11, 12, 5), a.fillStyle = "#202020", a.fillRect(l + 2, c + 11,
 12, 5);
  }
  for (let l = 0; l < 256; l += 16) r.fillStyle = "#2d323a", r.fillRect(24, l + 2, 208, 11), r.fillStyle = "#3c434e", r.fillRect(24, l + 2, 208,
 3), a.fillStyle = "#bcbcbc", a.fillRect(24, l + 2, 208, 11), a.fillStyle = "#1e1e1e", a.fillRect(24, l + 13, 208, 3);
  r.fillStyle = "#14161a", r.fillRect(256 / 2 - 5, 0, 10, 256), a.fillStyle = "#181818", a.fillRect(256 / 2 - 5, 0, 10, 256);
  let o = (l, c, u, h) => {
    l.strokeStyle = u, l.lineWidth = h, l.lineCap = "butt", l.lineJoin = "miter", l.beginPath(), l.moveTo(56, c + 20), l.lineTo(256 / 2, c - 16),
 l.lineTo(200, c + 20), l.stroke();
  };
  for (let l of [42, 128, 214]) o(r, l + 3, "rgba(10,12,14,0.75)", 16), o(r, l, e, 12), o(a, l, "#ffffff", 13);
  return { map: Nt(n, i28, { srgb: true }), bumpMap: Nt(s, i28, { srgb: false }) };
}
function cd(i28) {
  let t = Ct(256), n = t.getContext("2d"), s = n.createLinearGradient(0, 0, 256, 256);
  s.addColorStop(0, "#0b254d"), s.addColorStop(0.5, "#17488a"), s.addColorStop(1, "#091d3d"), n.fillStyle = s, n.fillRect(0, 0, 256, 256);
  let r = 64;
  n.strokeStyle = "#9ac4ec", n.lineWidth = 3.5;
  for (let a = 0; a <= 256; a += r) n.beginPath(), n.moveTo(a, 0), n.lineTo(a, 256), n.moveTo(0, a), n.lineTo(256, a), n.stroke();
  n.fillStyle = "#d4e8ff";
  for (let a = 0; a <= 256; a += r) for (let o = 0; o <= 256; o += r) n.beginPath(), n.moveTo(o, a - 6), n.lineTo(o + 6, a), n.lineTo(o, a + 6),
 n.lineTo(o - 6, a), n.closePath(), n.fill();
  n.strokeStyle = "rgba(170,218,255,0.28)", n.lineWidth = 1.2;
  for (let a = 8; a < 256; a += 8) n.beginPath(), n.moveTo(a, 0), n.lineTo(a, 256), n.stroke();
  return Nt(t, i28, { srgb: true });
}
function hd(i28) {
  let t = Os(31415), n = Ct(256), s = n.getContext("2d");
  s.fillStyle = "#808080", s.fillRect(0, 0, 256, 256);
  let r = Ct(256), a = r.getContext("2d");
  a.fillStyle = "#1b5d78", a.fillRect(0, 0, 256, 256);
  for (let d = 0; d < 200; d++) {
    let f = t() * 256, p = t() * 256, x = 12 + t() * 32, g = 4 + t() * 9;
    for (let m of [-256, 0, 256]) {
      s.save(), s.translate(f + m, p), s.scale(1, g / x);
      let S = s.createRadialGradient(0, 0, 1, 0, 0, x);
      S.addColorStop(0, "rgba(255,255,255,0.44)"), S.addColorStop(1, "rgba(128,128,128,0)"), s.fillStyle = S, s.beginPath(), s.arc(0, 0, x, 0,
 Math.PI * 2), s.fill(), s.restore(), a.save(), a.translate(f + m, p), a.scale(1, g / x), a.strokeStyle = "rgba(125,225,255,0.11)", a.lineWidth = 1.6,
 a.beginPath(), a.arc(0, 0, x * 0.72, 0, Math.PI * 2), a.stroke(), a.restore();
    }
  }
  let o = Ct(128), l = o.getContext("2d");
  for (let [d, f, p, x] of [[64, 64, 56, 0.72], [48, 56, 38, 0.45], [80, 58, 36, 0.45], [62, 46, 34, 0.42]]) {
    let g = l.createRadialGradient(d, f, 3, d, f, p);
    g.addColorStop(0, `rgba(255,255,255,${x})`), g.addColorStop(0.45, `rgba(235,235,235,${x * 0.58})`), g.addColorStop(1, "rgba(180,180,180,0)"),
 l.fillStyle = g, l.beginPath(), l.arc(d, f, p, 0, Math.PI * 2), l.fill();
  }
  let c = Ct(128), u = c.getContext("2d"), h = u.createRadialGradient(64, 64, 24, 64, 64, 62);
  return h.addColorStop(0, "rgba(255,255,255,0)"), h.addColorStop(0.68, "rgba(255,230,170,0.85)"), h.addColorStop(0.86, "rgba(255,140,40,0.45)"),
 h.addColorStop(1, "rgba(255,90,20,0)"), u.fillStyle = h, u.fillRect(0, 0, 128, 128), { waterMap: Nt(r, i28, { srgb: true, repeatX: 22, repeatY: 22 }),
 waterBump: Nt(n, i28, { srgb: false, repeatX: 26, repeatY: 26 }), puffTex: new bi(o), ringTex: new bi(c) };
}
import { DIR_DX as Jc, DIR_DY as $c, ENTITIES as Bs, ITEMS as $r, RECIPES as ud, entitySize as Sx } from "./catalog.js";
import { entityAt as Zr, ROCKET_PARTS_REQUIRED as bx } from "./sim.js";
function Bi(i28) {
  let e = i28 % (Math.PI * 2);
  return e > Math.PI && (e -= Math.PI * 2), e < -Math.PI && (e += Math.PI * 2), e;
}
function un(i28, e, t) {
  return i28 + Bi(e - i28) * t;
}
function xl(i28 = true, e = 0.13, t = 0.87, n = 20) {
  let s = new Mt(), r = [], a = [], o = [], l = [];
  for (let c = 0; c <= n; c++) {
    let u = c / n, h = u * (Math.PI * 0.5), d = Math.sin(h), f = Math.cos(h);
    for (let p = 0; p <= 1; p++) {
      let x = i28 ? p === 0 ? e : t : p === 0 ? t : e, g = i28 ? x * d : -x * d, m = x * f;
      r.push(g, 0, m), a.push(0, 1, 0), o.push(p, u);
    }
  }
  for (let c = 0; c < n; c++) {
    let u = c * 2, h = u + 1, d = u + 2, f = u + 3;
    i28 ? l.push(u, d, h, h, d, f) : l.push(u, h, d, h, f, d);
  }
  return s.setAttribute("position", new it(r, 3)), s.setAttribute("normal", new it(a, 3)), s.setAttribute("uv", new it(o, 2)), s.setIndex(l),
 s;
}
var y = { box: new Yt(1, 1, 1), cyl: new Ht(0.5, 0.5, 1, 18), cyl8: new Ht(0.5, 0.5, 1, 8), cyl6: new Ht(0.5, 0.5, 1, 6), cone: new An(0.5, 1,
 16), sphere: new vn(0.5, 18, 14), dome: new vn(0.5, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), torus: new ln(0.36, 0.08, 10, 24), ring: new ln(0.45,
 0.032, 8, 28), rock: new ni(0.5, 0), octa: new Ei(0.5, 0), curveFromLeft: xl(true, 0.13, 0.87, 20), curveFromRight: xl(false, 0.13, 0.87, 20),
 curveBedLeft: xl(true, 0.1, 0.9, 16), curveBedRight: xl(false, 0.1, 0.9, 16), railInnerL: (() => {
  let i28 = new ln(0.12, 0.045, 8, 14, Math.PI / 2);
  return i28.rotateX(Math.PI / 2), i28;
})(), railOuterL: (() => {
  let i28 = new ln(0.88, 0.048, 8, 20, Math.PI / 2);
  return i28.rotateX(Math.PI / 2), i28;
})(), railInnerR: (() => {
  let i28 = new ln(0.12, 0.045, 8, 14, Math.PI / 2);
  return i28.rotateX(Math.PI / 2), i28.rotateY(-Math.PI / 2), i28;
})(), railOuterR: (() => {
  let i28 = new ln(0.88, 0.048, 8, 20, Math.PI / 2);
  return i28.rotateX(Math.PI / 2), i28.rotateY(-Math.PI / 2), i28;
})() };
function Kc(i28 = 0.42, e = 0.14, t = 0.1, n = 12) {
  let s = new wi(), r = i28 * 0.78, a = n * 4;
  for (let c = 0; c < a; c++) {
    let u = c / a * Math.PI * 2, h = c % 4, d = h === 0 || h === 1 ? i28 : r, f = Math.cos(u) * d, p = Math.sin(u) * d;
    c === 0 ? s.moveTo(f, p) : s.lineTo(f, p);
  }
  s.closePath();
  let o = new ii();
  o.absarc(0, 0, e, 0, Math.PI * 2, true), s.holes.push(o);
  let l = new Ms(s, { depth: t, bevelEnabled: true, bevelThickness: 0.016, bevelSize: 0.014, bevelSegments: 1 });
  return l.rotateX(-Math.PI / 2), l.center(), l;
}
function wx(i28 = 0.52, e = 0.09, t = 6) {
  let n = new wi();
  n.absarc(0, 0, i28, 0, Math.PI * 2, false);
  let s = i28 * 0.76, r = i28 * 0.24;
  for (let o = 0; o < t; o++) {
    let l = o / t * Math.PI * 2 + 0.14, c = (o + 1) / t * Math.PI * 2 - 0.14, u = new ii();
    u.moveTo(Math.cos(l) * r, Math.sin(l) * r), u.absarc(0, 0, s, l, c, false), u.absarc(0, 0, r, c, l, true), u.closePath(), n.holes.push(u);
  }
  let a = new Ms(n, { depth: e, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.012, bevelSegments: 1 });
  return a.center(), a;
}
var dd = Kc(0.42, 0.13, 0.1, 12), fd = Kc(0.3, 0.09, 0.09, 9), Jr = Kc(0.21, 0.07, 0.08, 8), _l = wx(0.52, 0.08, 6);
function Qc(i28, e) {
  if (!i28?.grid) return "straight";
  let t = e.d & 3, n = (l, c, u) => {
    let h = Zr(i28, l, c);
    if (!h || h === e) return false;
    let d = Bs[h.t]?.kind;
    return d === "belt" || d === "splitter" ? (h.d & 3) === u : d === "ug_belt" ? h.r === "out" && (h.d & 3) === u : false;
  };
  if (n(e.x - Jc[t], e.y - $c[t], t)) return "straight";
  let s = t + 3 & 3, r = t + 1 & 3, a = n(e.x + Jc[s], e.y + $c[s], r), o = n(e.x + Jc[r], e.y + $c[r], s);
  return a && !o ? "from_left" : o && !a ? "from_right" : "straight";
}
function pd(i28, e = false) {
  let t = od(i28, e), n = ad(i28), s = ld(i28), r = cd(i28), a = gl(i28, "#f0b629"), o = gl(i28, "#e24232"), l = gl(i28, "#2c9ef0"), c = (d,
 f = 0.78, p = 0.35, x = true) => new $e({ color: d, metalness: f, roughness: p, map: x ? t.map : null, bumpMap: x ? t.bumpMap : null, bumpScale: x ? 0.025 : 0,
 roughnessMap: x ? t.roughnessMap : null }), u = (d, f = 2.6) => new $e({ color: d, emissive: d, emissiveIntensity: f, roughness: 0.2, metalness: 0.1,
 toneMapped: false }), h = {};
  for (let [d, f] of [[1, a], [2, o], [3, l]]) h[d] = new $e({ map: f.map, bumpMap: f.bumpMap, bumpScale: 0.032, roughness: 0.62, metalness: 0.26 });
  return { steelTex: t, beltTreads: { 1: a, 2: o, 3: l }, beltMats: h, aoShadow: new bt({ color: "#070605", transparent: true, opacity: 0.46,
 depthWrite: false }), cavityDark: new bt({ color: "#090a0d" }), plinth: c("#383633", 0.28, 0.8, true), darkSteel: c("#262b31", 0.85, 0.36, true),
 midSteel: c("#5e6975", 0.83, 0.32, true), lightSteel: c("#9aa7b6", 0.87, 0.25, true), chrome: new $e({ color: "#e6eef7", metalness: 0.96, roughness: 0.1 }),
 castIron: c("#3b3835", 0.74, 0.52, true), rustIron: c("#8c4929", 0.66, 0.54, true), copper: c("#dc7638", 0.91, 0.22, false), brass: c("#dfa93e",
 0.89, 0.24, false), gold: c("#f4c648", 0.92, 0.18, false), wood: new $e({ color: "#7d532d", roughness: 0.82, metalness: 0.06 }), bark: new $e({
 color: "#49321f", roughness: 0.9, metalness: 0.04 }), foliage1: new $e({ color: "#45592e", roughness: 0.8, metalness: 0.04, flatShading: true }),
 foliage2: new $e({ color: "#5f632f", roughness: 0.8, metalness: 0.04, flatShading: true }), foliage3: new $e({ color: "#394d32", roughness: 0.82,
 metalness: 0.04, flatShading: true }), scrubMat: new $e({ color: "#6b653c", roughness: 0.88, metalness: 0.03, flatShading: true }), pebbleMat: new $e({
 color: "#6e6659", roughness: 0.88, metalness: 0.08, flatShading: true }), boulder: new $e({ color: "#787164", bumpMap: t.bumpMap, bumpScale: 0.03,
 roughness: 0.84, metalness: 0.12, flatShading: true }), masonry: new $e({ color: "#b2a490", map: n.map, bumpMap: n.bumpMap, bumpScale: 0.048,
 roughness: 0.83, metalness: 0.08 }), hazard: new $e({ map: s, roughness: 0.42, metalness: 0.36 }), solar: new $e({ map: r, metalness: 0.72,
 roughness: 0.14 }), glassDome: new Dr({ color: "#9ce8ff", transparent: true, opacity: 0.36, roughness: 0.06, metalness: 0.15, clearcoat: 1 }),
 glassTube: new $e({ color: "#d4ecfa", transparent: true, opacity: 0.44, roughness: 0.1, metalness: 0.22 }), yellowPaint: c("#e6ad2c", 0.6, 0.33,
 true), redPaint: c("#d13d2f", 0.6, 0.33, true), bluePaint: c("#2b7fc9", 0.64, 0.31, true), violetPaint: c("#8d4bc9", 0.62, 0.33, true), chemGreen: c("#377560",
 0.64, 0.35, true), oliveArmor: c("#636e4f", 0.66, 0.4, true), suitOrange: c("#de6a24", 0.52, 0.34, true), suitDark: c("#252930", 0.82, 0.36,
 true), rocketWhite: c("#eef3f8", 0.46, 0.22, false), oreIron: new $e({ color: "#6488a8", bumpMap: t.bumpMap, bumpScale: 0.045, metalness: 0.56,
 roughness: 0.38, flatShading: true }), oreCopper: new $e({ color: "#d46226", bumpMap: t.bumpMap, bumpScale: 0.045, metalness: 0.52, roughness: 0.4,
 flatShading: true }), oreCoal: new $e({ color: "#17191e", bumpMap: t.bumpMap, bumpScale: 0.035, metalness: 0.3, roughness: 0.28, flatShading: true }),
 oreStone: new $e({ color: "#b5aa8e", bumpMap: t.bumpMap, bumpScale: 0.045, metalness: 0.08, roughness: 0.82, flatShading: true }), crudeTar: new $e({
 color: "#0c0912", metalness: 0.88, roughness: 0.05 }), hiveFlesh: new $e({ color: "#5c1f36", bumpMap: n.bumpMap, bumpScale: 0.05, roughness: 0.56,
 metalness: 0.14, flatShading: true }), hiveCreep: new $e({ color: "#381524", roughness: 0.85, metalness: 0.08 }), crawlerChitin: new $e({ color: "#943224",
 roughness: 0.36, metalness: 0.34, flatShading: true }), spitterChitin: new $e({ color: "#628f24", roughness: 0.36, metalness: 0.3, flatShading: true }),
 behemothChitin: new $e({ color: "#62227a", roughness: 0.28, metalness: 0.46, flatShading: true }), rotorBlur: new bt({ color: "#7ceaff", transparent: true,
 opacity: 0.36, depthWrite: false, side: cn }), searchlightCone: new bt({ color: "#7ceaff", transparent: true, opacity: 0.13, depthWrite: false,
 blending: Pi }), moltenFire: u("#ff6a18", 3.1), moltenCore: u("#ffe278", 3.6), plasmaCyan: u("#3ee8ff", 3), cyanSoft: u("#2cc8eb", 1.05), visorCyan: u("#3ad8ff",
 1.25), locatorRing: new bt({ color: "#d9962b", transparent: true, opacity: 0.16, depthWrite: false }), weldArc: u("#70f0ff", 4.2), laserRed: u("#ff2a2a",
 3.3), laserCore: u("#ffd6d6", 3.8), rubyLens: u("#ff2a2a", 1.6), lampGlow: u("#ffe588", 2.8), hiveGlow: u("#ff6e38", 2.3), acidGlow: u("#a8ff30",
 2.7), ledGreen: u("#3dff5a", 2.4), ledAmber: u("#ffad29", 2), ledRed: u("#ff2e26", 2.6), vials: { sci_red: u("#ff382e", 2.5), sci_green: u("#39f04e",
 2.5), sci_gray: u("#b5c4d6", 1.8), sci_blue: u("#2bb0ff", 2.6), sci_gold: u("#ffd038", 2.7) }, fluids: { water: u("#2ea4ff", 1.5), steam: u("#eef8ff",
 1.6), crude_oil: new $e({ color: "#1b1424", roughness: 0.1, metalness: 0.8 }), petrol_gas: u("#d94ce0", 2), sulfuric_acid: u("#d4f52c", 2.1) },
 pcbGreen: c("#268f32", 0.38, 0.34, false), pcbRed: c("#bd2b24", 0.38, 0.34, false), pcbBlue: c("#1e5ec2", 0.42, 0.32, false), polymerWhite: new $e({
 color: "#eaedf2", roughness: 0.24, metalness: 0.1 }), sulfurYellow: new $e({ color: "#e8d427", roughness: 0.42, metalness: 0.1, flatShading: true }) };
}
function _(i28, e, t, n, s, r, a = 1, o = 1, l = 1, c = 0, u = 0, h = 0, d = true) {
  let f = new Ze(e, t);
  return f.position.set(n, s, r), f.scale.set(a, o, l), (c || u || h) && f.rotation.set(c, u, h), f.castShadow = d, f.receiveShadow = true, i28.add(f),
 f;
}
function zi(i28, e) {
  let t = new le();
  if (i28 === "iron_plate" || i28 === "copper_plate" || i28 === "plastic_bar") {
    let n = i28 === "copper_plate" ? e.copper : i28 === "plastic_bar" ? e.polymerWhite : e.lightSteel;
    _(t, y.box, n, 0, 0.032, 0.02, 0.27, 0.042, 0.2, 0, 0.1, 0, false), _(t, y.box, n, 0, 0.072, -0.015, 0.26, 0.042, 0.19, 0, -0.07, 0, false),
 _(t, y.box, e.darkSteel, 0, 0.055, 0, 0.04, 0.092, 0.21, 0, 0, 0, false);
  } else if (i28 === "steel_plate") _(t, y.box, e.midSteel, 0, 0.028, 0, 0.31, 0.032, 0.17, 0, 0.18, 0, false), _(t, y.box, e.chrome, 0, 0.075,
 0, 0.31, 0.062, 0.05, 0, 0.18, 0, false), _(t, y.box, e.chrome, 0, 0.122, 0, 0.31, 0.032, 0.17, 0, 0.18, 0, false);
  else if (i28 === "stone_brick") _(t, y.box, e.masonry, -0.03, 0.05, 0.03, 0.24, 0.08, 0.13, 0, 0.12, 0, false), _(t, y.box, e.masonry, 0.03,
 0.11, -0.02, 0.24, 0.08, 0.13, 0, -0.1, 0, false);
  else if (i28 === "iron_gear") _(t, Jr, e.chrome, 0, 0.065, 0, 0.78, 0.78, 0.78, 0, 0, 0, false);
  else if (i28 === "iron_stick") _(t, y.cyl, e.lightSteel, -0.04, 0.05, 0, 0.05, 0.28, 0.05, 0, 0.2, Math.PI / 2, false), _(t, y.cyl, e.chrome,
 0.04, 0.07, 0.03, 0.05, 0.28, 0.05, 0, -0.15, Math.PI / 2, false);
  else if (i28 === "pipe") _(t, y.cyl, e.midSteel, 0, 0.08, 0, 0.15, 0.28, 0.15, 0, 0.3, Math.PI / 2, false), _(t, y.cyl, e.lightSteel, -0.12,
 0.08, -0.04, 0.19, 0.04, 0.19, 0, 0.3, Math.PI / 2, false), _(t, y.cyl, e.lightSteel, 0.12, 0.08, 0.04, 0.19, 0.04, 0.19, 0, 0.3, Math.PI / 2,
 false);
  else if (i28 === "copper_cable") _(t, y.cyl, e.wood, 0, 0.08, 0, 0.22, 0.03, 0.22, 0, 0, 0, false), _(t, y.cyl, e.copper, 0, 0.095, 0, 0.2,
 0.11, 0.2, 0, 0, 0, false), _(t, y.cyl, e.wood, 0, 0.155, 0, 0.22, 0.03, 0.22, 0, 0, 0, false);
  else if (i28 === "green_circuit" || i28 === "red_circuit" || i28 === "blue_circuit" || i28 === "rocket_control") {
    let n = i28 === "red_circuit" ? e.pcbRed : i28 === "blue_circuit" ? e.pcbBlue : i28 === "rocket_control" ? e.darkSteel : e.pcbGreen;
    _(t, y.box, n, 0, 0.035, 0, 0.28, 0.035, 0.23, 0, 0, 0, false), _(t, y.box, e.darkSteel, -0.03, 0.068, -0.02, 0.12, 0.042, 0.11, 0, 0, 0,
 false), _(t, y.cyl, e.copper, 0.08, 0.068, -0.04, 0.05, 0.06, 0.05, 0, 0, 0, false), _(t, y.box, e.gold, 0, 0.042, 0.1, 0.24, 0.026, 0.035,
 0, 0, 0, false), i28 === "rocket_control" && _(t, y.sphere, e.plasmaCyan, -0.03, 0.095, -0.02, 0.07, 0.04, 0.07, 0, 0, 0, false);
  } else if (i28.startsWith("sci_")) {
    let n = e.vials[i28] || e.vials.sci_red;
    _(t, y.cone, n, 0, 0.095, 0, 0.24, 0.18, 0.24, 0, 0, 0, false), _(t, y.cyl, e.glassTube, 0, 0.2, 0, 0.085, 0.09, 0.085, 0, 0, 0, false),
 _(t, y.cyl, e.brass, 0, 0.25, 0, 0.1, 0.03, 0.1, 0, 0, 0, false);
  } else if (i28 === "iron_ore" || i28 === "copper_ore" || i28 === "coal" || i28 === "stone" || i28 === "sulfur") {
    let n = { iron_ore: e.oreIron, copper_ore: e.oreCopper, coal: e.oreCoal, stone: e.oreStone, sulfur: e.sulfurYellow }[i28];
    _(t, y.rock, n, -0.05, 0.07, 0.02, 0.18, 0.15, 0.18, 0.3, 0.5, 0, false), _(t, y.octa, n, 0.06, 0.09, -0.03, 0.15, 0.17, 0.15, 0.2, 1.1,
 0, false), _(t, y.rock, n, 0.01, 0.05, 0.07, 0.12, 0.1, 0.12, 0.7, 0.2, 0, false);
  } else if (i28 === "timber") _(t, y.cyl8, e.wood, 0, 0.05, -0.045, 0.09, 0.27, 0.09, 0, 0, Math.PI / 2, false), _(t, y.cyl8, e.wood, 0, 0.05,
 0.045, 0.09, 0.27, 0.09, 0, 0, Math.PI / 2, false), _(t, y.cyl8, e.wood, 0, 0.115, 0, 0.085, 0.26, 0.085, 0, 0, Math.PI / 2, false);
  else if (i28 === "battery") _(t, y.cyl, e.darkSteel, 0, 0.1, 0, 0.19, 0.2, 0.19, 0, 0, 0, false), _(t, y.cyl, e.copper, 0, 0.17, 0, 0.195,
 0.05, 0.195, 0, 0, 0, false), _(t, y.cyl, e.plasmaCyan, 0, 0.09, 0, 0.2, 0.08, 0.2, 0, 0, 0, false);
  else if (i28 === "ammo_std" || i28 === "ammo_ap") {
    _(t, y.box, e.darkSteel, 0, 0.07, 0, 0.18, 0.12, 0.12, 0, 0, 0, false), _(t, y.box, i28 === "ammo_ap" ? e.redPaint : e.brass, 0, 0.145, 0,
 0.16, 0.05, 0.1, 0, 0, 0, false);
    for (let n of [-0.05, 0, 0.05]) _(t, y.cone, e.copper, n, 0.185, 0, 0.04, 0.05, 0.04, 0, 0, 0, false);
  } else if (i28 === "engine_unit" || i28 === "electric_engine") _(t, y.box, i28 === "electric_engine" ? e.redPaint : e.castIron, 0, 0.08, 0,
 0.22, 0.14, 0.18, 0, 0, 0, false), _(t, y.cyl, e.chrome, -0.05, 0.16, 0, 0.09, 0.08, 0.09, 0, 0, 0, false), _(t, y.cyl, e.copper, 0.06, 0.15,
 0, 0.09, 0.07, 0.09, 0, 0, 0, false);
  else if (i28 === "rocket_fuel" || i28 === "solid_fuel") _(t, y.cyl8, i28 === "rocket_fuel" ? e.yellowPaint : e.darkSteel, 0, 0.1, 0, 0.19,
 0.2, 0.19, 0, 0, 0, false), _(t, y.cyl, e.moltenFire, 0, 0.1, 0, 0.2, 0.05, 0.2, 0, 0, 0, false);
  else if (i28 === "low_density") _(t, y.box, e.brass, 0, 0.055, 0, 0.29, 0.07, 0.22, 0, 0, 0, false), _(t, y.box, e.copper, 0, 0.105, 0, 0.22,
 0.035, 0.15, 0, 0, 0, false);
  else if (i28 === "satellite") _(t, y.cyl, e.gold, 0, 0.12, 0, 0.15, 0.2, 0.15, 0, 0, 0, false), _(t, y.box, e.solar, -0.18, 0.13, 0, 0.19,
 0.02, 0.12, 0.25, 0, 0, false), _(t, y.box, e.solar, 0.18, 0.13, 0, 0.19, 0.02, 0.12, 0.25, 0, 0, false);
  else if (i28 === "drone_bot") {
    _(t, y.cyl8, e.darkSteel, 0, 0.1, 0, 0.16, 0.08, 0.16, 0, 0, 0, false), _(t, y.sphere, e.plasmaCyan, 0, 0.15, 0, 0.11, 0.07, 0.11, 0, 0,
 0, false);
    for (let [n, s] of [[-0.11, -0.11], [0.11, -0.11], [-0.11, 0.11], [0.11, 0.11]]) _(t, y.box, e.lightSteel, n * 0.55, 0.1, s * 0.55, 0.16,
 0.022, 0.03, 0, Math.atan2(n, s), 0, false), _(t, y.ring, e.chrome, n, 0.12, s, 0.16, 0.16, 0.16, Math.PI / 2, 0, 0, false);
  } else if (i28 === "mod_speed" || i28 === "mod_prod" || i28 === "mod_eff") {
    let n = i28 === "mod_speed" ? e.bluePaint : i28 === "mod_prod" ? e.redPaint : e.pcbGreen, s = i28 === "mod_speed" ? e.plasmaCyan : i28 === "mod_prod" ? e.moltenCore : e.ledGreen;
    _(t, y.box, n, 0, 0.07, 0, 0.25, 0.1, 0.22, 0, 0, 0, false), _(t, y.box, e.darkSteel, 0, 0.125, -0.02, 0.19, 0.03, 0.14, 0, 0, 0, false);
    for (let r of [-0.055, 0, 0.055]) _(t, y.box, s, r, 0.145, -0.02, 0.032, 0.024, 0.1, 0, 0, 0, false);
    _(t, y.box, e.gold, 0, 0.035, 0.11, 0.2, 0.03, 0.035, 0, 0, 0, false);
  } else if (i28 === "artillery_shell") _(t, y.cyl, e.brass, 0, 0.07, 0, 0.13, 0.14, 0.13, 0, 0, 0, false), _(t, y.cyl, e.darkSteel, 0, 0.16,
 0, 0.125, 0.08, 0.125, 0, 0, 0, false), _(t, y.cone, e.suitOrange, 0, 0.24, 0, 0.125, 0.11, 0.125, 0, 0, 0, false);
  else {
    let n = $r[i28]?.color || "#9aa7b5", s = new $e({ color: n, metalness: 0.68, roughness: 0.32 });
    _(t, y.box, s, 0, 0.075, 0, 0.22, 0.14, 0.22, 0, 0, 0, false), _(t, y.box, e.hazard, 0, 0.15, 0, 0.18, 0.025, 0.18, 0, 0, 0, false);
  }
  return t;
}
function md(i28) {
  let e = new le();
  _(e, y.cyl, i28.aoShadow, 0, 8e-3, 0, 1.85, 0.01, 2.05, 0, 0, 0, false);
  let t = [];
  for (let a of [-1, 1]) for (let o of [-0.58, 0, 0.58]) {
    _(e, y.box, i28.darkSteel, a * 0.44, 0.28, o, 0.34, 0.07, 0.09, 0, 0, -a * 0.3);
    let l = new le();
    l.position.set(a * 0.65, 0.21, o), e.add(l), _(l, y.cyl, i28.castIron, 0, 0, 0, 0.42, 0.2, 0.42, 0, 0, Math.PI / 2), _(l, y.cyl8, i28.brass,
 a * 0.105, 0, 0, 0.22, 0.03, 0.22, 0, 0, Math.PI / 2), t.push(l);
  }
  _(e, y.box, i28.darkSteel, 0, 0.3, 0, 0.96, 0.2, 1.66), _(e, y.box, i28.suitOrange, 0, 0.46, -0.04, 0.92, 0.22, 1.42), _(e, y.box, i28.suitOrange,
 0, 0.43, 0.68, 0.84, 0.16, 0.36, 0.26, 0, 0), _(e, y.box, i28.hazard, 0, 0.26, 0.86, 1.04, 0.12, 0.12);
  for (let a of [-0.3, 0.3]) _(e, y.cyl, i28.chrome, a, 0.42, 0.86, 0.14, 0.08, 0.14, Math.PI / 2, 0, 0), _(e, y.sphere, i28.lampGlow, a, 0.42,
 0.9, 0.12, 0.12, 0.08, 0, 0, 0, false);
  _(e, y.box, i28.visorCyan, 0, 0.62, 0.22, 0.72, 0.2, 0.56, -0.22, 0, 0, false), _(e, y.box, i28.darkSteel, 0, 0.73, -0.02, 0.78, 0.06, 0.62),
 _(e, y.box, i28.castIron, 0, 0.56, -0.62, 0.54, 0.22, 0.34);
  for (let a of [-0.28, 0.28]) _(e, y.cyl, i28.chrome, a, 0.68, -0.76, 0.08, 0.38, 0.08, -0.28, 0, 0);
  let n = new le();
  n.position.set(0, 0.78, -0.04), e.add(n), _(n, y.cyl, i28.brass, 0, 0.02, 0, 0.46, 0.06, 0.46), _(n, y.box, i28.oliveArmor, 0, 0.14, -0.04,
 0.4, 0.2, 0.44), _(n, y.box, i28.brass, 0.24, 0.14, -0.04, 0.14, 0.16, 0.26);
  let s = new le();
  n.add(s);
  for (let a of [-0.09, 0.09]) _(s, y.cyl, i28.chrome, a, 0.15, 0.42, 0.065, 0.58, 0.065, Math.PI / 2, 0, 0), _(s, y.cyl, i28.darkSteel, a, 0.15,
 0.68, 0.09, 0.1, 0.09, Math.PI / 2, 0, 0);
  let r = _(s, y.cone, i28.moltenCore, 0, 0.15, 0.88, 0.28, 0.42, 0.28, Math.PI / 2, 0, 0, false);
  return r.visible = false, { group: e, wheels: t, turret: n, barrels: s, muzzleFlash: r };
}
function gd(i28) {
  let e = new le();
  _(e, y.cyl, i28.aoShadow, 0, 8e-3, 0, 2.25, 0.01, 2.25, 0, 0, 0, false);
  let t = [], n = [0.56, 0, -0.56];
  for (let l = 0; l < 3; l++) for (let c of [-1, 1]) {
    let u = new le();
    u.position.set(c * 0.34, 0.96, n[l] * 0.45), u.rotation.y = -c * n[l] * 0.55, e.add(u);
    let h = new le();
    u.add(h), _(h, y.box, i28.darkSteel, c * 0.32, 0.18, 0, 0.64, 0.11, 0.11, 0, 0, c * 0.48), _(h, y.cyl, i28.chrome, c * 0.28, 0.26, 0.05,
 0.055, 0.48, 0.055, 0, 0, c * 0.48 - Math.PI / 2), _(h, y.sphere, i28.suitOrange, c * 0.6, 0.34, 0, 0.2, 0.2, 0.2), _(h, y.cyl8, i28.midSteel,
 c * 0.82, -0.28, 0, 0.11, 1.32, 0.11, 0, 0, -c * 0.32), _(h, y.box, i28.hazard, c * 0.94, -0.68, 0, 0.13, 0.16, 0.13, 0, 0, -c * 0.32), _(h,
 y.cone, i28.darkSteel, c * 1.02, -0.9, 0, 0.14, 0.2, 0.14, Math.PI, 0, 0), t.push({ yawPivot: u, liftPivot: h, baseYaw: u.rotation.y, side: c,
 trip: (l + (c > 0 ? 1 : 0)) % 2 });
  }
  let s = new le();
  s.position.set(0, 1.06, 0), e.add(s), _(s, y.cyl8, i28.darkSteel, 0, -0.08, 0, 0.96, 0.22, 0.96), _(s, y.cyl8, i28.bluePaint, 0, 0.14, 0, 1.12,
 0.3, 1.18), _(s, y.dome, i28.midSteel, 0, 0.28, 0, 0.96, 0.42, 1.02);
  for (let l of [-0.22, -0.08, 0.08, 0.22]) _(s, y.sphere, i28.plasmaCyan, l, 0.18, 0.56, 0.09, 0.09, 0.09, 0, 0, 0, false);
  _(s, y.cyl, i28.cyanSoft, 0, 0.18, -0.58, 0.28, 0.16, 0.28, Math.PI / 2, 0, 0, false), _(s, y.cyl, i28.chrome, -0.26, 0.58, -0.34, 0.03, 0.48,
 0.03), _(s, y.sphere, i28.ledGreen, -0.26, 0.84, -0.34, 0.07, 0.07, 0.07, 0, 0, 0, false);
  let r = new le();
  r.position.set(0, 0.44, 0), s.add(r), _(r, y.cyl, i28.brass, 0, 0.02, 0, 0.48, 0.06, 0.48), _(r, y.box, i28.darkSteel, 0, 0.12, 0, 0.54, 0.18,
 0.42);
  let a = new le();
  r.add(a);
  for (let l of [-0.22, 0.22]) _(a, y.cyl, i28.chrome, l, 0.12, 0.38, 0.09, 0.56, 0.09, Math.PI / 2, 0, 0), _(a, y.cyl, i28.copper, l, 0.12,
 0.48, 0.13, 0.08, 0.13, Math.PI / 2, 0, 0), _(a, y.sphere, i28.plasmaCyan, l, 0.12, 0.68, 0.11, 0.11, 0.11, 0, 0, 0, false);
  let o = _(a, y.sphere, i28.plasmaCyan, 0, 0.12, 0.82, 0.34, 0.34, 0.44, 0, 0, 0, false);
  return o.visible = false, { group: e, pod: s, legs: t, turret: r, barrels: a, muzzleFlash: o };
}
function zs(i28, e) {
  let t = Bs[i28.t], { w: n, h: s } = Sx(i28.t, i28.d), r = new le(), a = {};
  r.userData = { type: i28.t, dir: i28.d, parts: a, spawnScale: 0.01 };
  let o = t.kind, l = t.tier === 3 ? e.bluePaint : t.tier === 2 ? e.redPaint : e.yellowPaint, c = (h, d, f = 0.12, p = 0.04, x = r) => {
    _(x, y.box, e.aoShadow, 0, 5e-3, 0, h + 0.18, 0.01, d + 0.18, 0, 0, 0, false), _(x, y.box, e.plinth, 0, f * 0.5, 0, h - p, f, d - p), _(x,
 y.box, e.darkSteel, 0, f + 0.02, 0, h - p - 0.08, 0.04, d - p - 0.08);
    let g = (h - p) * 0.5 - 0.08, m = (d - p) * 0.5 - 0.08;
    for (let [S, b] of [[-g, -m], [g, -m], [-g, m], [g, m]]) _(x, y.box, e.midSteel, S, f + 0.03, b, 0.12, 0.06, 0.12, 0, 0, 0, false);
  }, u = (h, d, f, p = r) => {
    _(p, y.cyl8, e.darkSteel, h, d, f, 0.1, 0.14, 0.1), a.led = _(p, y.sphere, e.ledAmber, h, d + 0.1, f, 0.12, 0.12, 0.12, 0, 0, 0, false);
  };
  if (o === "belt" || o === "ug_belt") {
    let h = new le();
    h.rotation.y = -i28.d * (Math.PI / 2), r.add(h), a.inner = h;
    let d = e.beltMats[t.tier || 1], f = new le();
    h.add(f), a.gStraight = f, _(f, y.box, e.aoShadow, 0, 4e-3, 0, 0.96, 8e-3, 1, 0, 0, 0, false), _(f, y.box, e.darkSteel, 0, 0.05, 0, 0.86,
 0.095, 1, 0, 0, 0, false);
    for (let p of [-1, 1]) {
      _(f, y.box, e.midSteel, p * 0.42, 0.11, 0, 0.075, 0.125, 1), _(f, y.box, l, p * 0.44, 0.155, 0, 0.038, 0.038, 0.98, 0, 0, 0, false);
      for (let x of [-0.36, 0, 0.36]) _(f, y.cyl, e.lightSteel, p * 0.46, 0.09, x, 0.05, 0.04, 0.05, 0, 0, Math.PI / 2, false);
    }
    if (_(f, y.cyl, e.chrome, 0, 0.095, -0.46, 0.07, 0.76, 0.07, 0, 0, Math.PI / 2, false), _(f, y.cyl, e.chrome, 0, 0.095, 0.46, 0.07, 0.76,
 0.07, 0, 0, Math.PI / 2, false), _(f, y.box, d, 0, 0.108, 0, 0.74, 0.025, 1, 0, 0, 0, false), o === "belt") {
      let p = new le();
      p.visible = false, h.add(p), a.gLeft = p, _(p, y.curveBedLeft, e.darkSteel, -0.5, 0.06, -0.5, 1, 1, 1, 0, 0, 0, false), _(p, y.curveFromLeft,
 d, -0.5, 0.108, -0.5, 1, 1, 1, 0, 0, 0, false), _(p, y.railInnerL, e.midSteel, -0.5, 0.12, -0.5), _(p, y.railOuterL, e.midSteel, -0.5, 0.12,
 -0.5), _(p, y.railOuterL, l, -0.5, 0.16, -0.5, 1, 1, 0.6, 0, 0, 0, false);
      let x = new le();
      x.visible = false, h.add(x), a.gRight = x, _(x, y.curveBedRight, e.darkSteel, 0.5, 0.06, -0.5, 1, 1, 1, 0, 0, 0, false), _(x, y.curveFromRight,
 d, 0.5, 0.108, -0.5, 1, 1, 1, 0, 0, 0, false), _(x, y.railInnerR, e.midSteel, 0.5, 0.12, -0.5), _(x, y.railOuterR, e.midSteel, 0.5, 0.12, -0.5),
 _(x, y.railOuterR, l, 0.5, 0.16, -0.5, 1, 1, 0.6, 0, 0, 0, false);
    } else {
      let p = new le();
      h.add(p), a.hood = p, _(p, y.box, e.midSteel, 0, 0.3, -0.22, 0.88, 0.38, 0.54), _(p, y.cyl, e.lightSteel, 0, 0.48, -0.22, 0.84, 0.54, 0.32,
 Math.PI / 2, 0, 0), _(p, y.box, l, 0, 0.62, -0.22, 0.56, 0.05, 0.46), _(p, y.box, e.hazard, 0, 0.43, 0.05, 0.88, 0.12, 0.06), _(p, y.box, e.cavityDark,
 0, 0.24, 0.04, 0.68, 0.26, 0.05, 0, 0, 0, false);
    }
    return r;
  }
  if (o === "splitter") {
    let h = new le();
    h.rotation.y = -i28.d * (Math.PI / 2), r.add(h), a.inner = h;
    let d = e.beltMats[t.tier || 1];
    for (let f of [-0.5, 0.5]) _(h, y.box, e.darkSteel, f, 0.05, 0, 0.86, 0.095, 1, 0, 0, 0, false), _(h, y.box, d, f, 0.108, 0, 0.74, 0.025,
 1, 0, 0, 0, false), _(h, y.cyl, e.chrome, f, 0.095, -0.46, 0.07, 0.76, 0.07, 0, 0, Math.PI / 2, false), _(h, y.cyl, e.chrome, f, 0.095, 0.46,
 0.07, 0.76, 0.07, 0, 0, Math.PI / 2, false);
    return _(h, y.box, e.midSteel, -0.92, 0.26, 0, 0.12, 0.42, 0.68), _(h, y.box, e.midSteel, 0.92, 0.26, 0, 0.12, 0.42, 0.68), _(h, y.box, e.darkSteel,
 0, 0.34, 0, 1.92, 0.24, 0.54), _(h, y.box, l, 0, 0.47, 0, 1.82, 0.05, 0.42), _(h, y.box, e.hazard, 0, 0.32, 0.28, 0.68, 0.14, 0.04), _(h, y.box,
 e.hazard, 0, 0.32, -0.28, 0.68, 0.14, 0.04), a.gear1 = _(h, Jr, e.brass, -0.45, 0.52, 0, 0.95, 0.95, 0.95), a.gear2 = _(h, Jr, e.chrome, 0.45,
 0.52, 0, 0.95, 0.95, 0.95), a.diverter = _(h, y.box, e.yellowPaint, 0, 0.2, 0, 0.18, 0.12, 0.64), r;
  }
  if (o === "inserter") {
    let h = { ins_burner: e.castIron, ins_basic: e.yellowPaint, ins_long: e.redPaint, ins_fast: e.bluePaint, ins_filter: e.violetPaint }[i28.t] || e.yellowPaint;
    c(0.74, 0.74, 0.08, 0.02);
    let d = new le();
    d.rotation.y = -i28.d * (Math.PI / 2), r.add(d), a.inner = d, _(d, y.box, e.hazard, 0, 0.095, -0.34, 0.28, 0.03, 0.1, 0, 0, 0, false), _(d,
 y.box, e.brass, 0, 0.095, 0.34, 0.2, 0.025, 0.08, 0, 0, 0, false), _(r, y.cyl, e.darkSteel, 0, 0.13, 0, 0.52, 0.12, 0.52), _(r, y.cyl, e.brass,
 0, 0.19, 0, 0.38, 0.04, 0.38);
    let f = new le();
    f.position.set(0, 0.22, 0), r.add(f), a.swivel = f, _(f, y.box, h, 0, 0.09, 0, 0.28, 0.18, 0.32), _(f, y.box, e.darkSteel, 0, 0.1, 0.19,
 0.24, 0.15, 0.14), i28.t === "ins_burner" && (_(f, y.cyl8, e.darkSteel, -0.13, 0.28, 0.12, 0.09, 0.28, 0.09), _(f, y.box, e.moltenFire, 0, 0.08,
 0.265, 0.14, 0.08, 0.02, 0, 0, 0, false));
    let p = t.reach === 2 ? 1.65 : 1, x = new le();
    x.position.set(0, 0.16, 0), f.add(x), a.arm1 = x, _(x, y.box, h, -0.06, 0.28 * p, 0, 0.055, 0.56 * p, 0.13), _(x, y.box, h, 0.06, 0.28 * p,
 0, 0.055, 0.56 * p, 0.13), _(x, y.cyl, e.darkSteel, 0, 0.15 * p, 0.09, 0.085, 0.26 * p, 0.085), _(x, y.cyl, e.chrome, 0, 0.32 * p, 0.09, 0.055,
 0.3 * p, 0.055);
    let g = new le();
    g.position.set(0, 0.54 * p, 0), x.add(g), a.arm2 = g, _(g, y.cyl, e.brass, 0, 0, 0, 0.18, 0.2, 0.18, 0, 0, Math.PI / 2), _(g, y.box, h, 0,
 0, -0.28 * p, 0.13, 0.12, 0.56 * p), _(g, y.cyl, e.chrome, 0, 0.08, -0.24 * p, 0.05, 0.42 * p, 0.05, Math.PI / 2, 0, 0);
    let m = new le();
    return m.position.set(0, -0.04, -0.56 * p), g.add(m), a.claw = m, _(m, y.box, e.darkSteel, 0, 0.02, 0, 0.22, 0.08, 0.1), a.jawL = _(m, y.box,
 e.chrome, -0.1, -0.02, -0.09, 0.045, 0.09, 0.2), a.jawR = _(m, y.box, e.chrome, 0.1, -0.02, -0.09, 0.045, 0.09, 0.2), r;
  }
  if (o === "pipe" || o === "ug_pipe") {
    c(0.56, 0.56, 0.05, 0.02), _(r, y.sphere, e.midSteel, 0, 0.29, 0, 0.44, 0.44, 0.44), _(r, y.cyl, e.brass, 0, 0.47, 0, 0.26, 0.05, 0.26),
 a.sight = _(r, y.cyl, e.glassTube, 0, 0.5, 0, 0.22, 0.06, 0.22, 0, 0, 0, false);
    let h = (d, f, p) => {
      let x = new le();
      return r.add(x), _(x, y.cyl, e.midSteel, d, 0.29, f, 0.3, 0.48, 0.3, p ? 0 : Math.PI / 2, 0, p ? Math.PI / 2 : 0), _(x, y.cyl, e.lightSteel,
 d * 1.65, 0.29, f * 1.65, 0.38, 0.06, 0.38, p ? 0 : Math.PI / 2, 0, p ? Math.PI / 2 : 0), x;
    };
    if (a.armN = h(0, -0.27, false), a.armS = h(0, 0.27, false), a.armE = h(0.27, 0, true), a.armW = h(-0.27, 0, true), o === "ug_pipe") {
      let d = new le();
      d.rotation.y = -i28.d * (Math.PI / 2), r.add(d), _(d, y.cyl, e.hazard, 0, 0.16, 0, 0.54, 0.16, 0.54), _(d, y.cyl, e.darkSteel, 0, 0.28,
 -0.26, 0.34, 0.38, 0.34, Math.PI / 4, 0, 0);
    }
    return r;
  }
  if (o === "chest") {
    if (i28.t === "wreck_pod") {
      _(r, y.rock, e.boulder, -1.15, 0.12, 0.72, 0.58, 0.34, 0.48, 0.2, 0.8, 0), _(r, y.rock, e.boulder, 1.18, 0.1, -0.68, 0.52, 0.3, 0.44, 0.5,
 0.3, 0);
      let p = new le();
      return p.rotation.set(0.14, -0.32, -0.24), p.position.set(0, 0.36, 0), r.add(p), _(p, y.cyl, e.midSteel, 0, 0, 0, 1.38, 2.45, 1.18, 0,
 0, Math.PI / 2), _(p, y.cyl, e.darkSteel, -0.45, 0, 0, 1.44, 0.22, 1.24, 0, 0, Math.PI / 2), _(p, y.cyl, e.darkSteel, 0.55, 0, 0, 1.44, 0.22,
 1.24, 0, 0, Math.PI / 2), _(p, y.cone, e.suitOrange, 1.32, 0, 0, 1.28, 0.92, 1.1, 0, 0, -Math.PI / 2), _(p, y.cone, e.castIron, -1.38, 0, 0,
 0.92, 0.58, 0.92, 0, 0, Math.PI / 2), _(p, y.box, e.hazard, 0.12, 0.6, 0, 1.52, 0.12, 0.48), _(p, y.cyl, e.cyanSoft, -0.15, 0.54, 0.32, 0.26,
 0.14, 0.26, 0.4, 0, 0, false), _(p, y.box, e.solar, -0.35, 0.48, -0.95, 1.05, 0.05, 0.72, 0.42, 0.25, -0.15), _(p, y.box, e.solar, 0.35, 0.25,
 0.92, 0.65, 0.05, 0.48, -0.5, -0.2, 0.2), a.led = _(p, y.sphere, e.ledRed, 0.75, 0.66, 0, 0.16, 0.16, 0.16, 0, 0, 0, false), r;
    }
    let h = i28.t === "chest_provider", d = i28.t === "chest_requester", f = i28.t === "chest_wood" ? e.wood : i28.t === "chest_iron" ? e.lightSteel : h ? e.redPaint : d ? e.bluePaint : e.midSteel;
    c(0.86, 0.86, 0.08), _(r, y.box, f, 0, 0.35, 0, 0.76, 0.5, 0.7);
    for (let p of [-0.28, 0.28]) _(r, y.box, e.darkSteel, p, 0.36, 0, 0.07, 0.52, 0.73);
    return _(r, y.box, e.midSteel, 0, 0.62, 0, 0.8, 0.09, 0.74), _(r, y.box, e.brass, 0, 0.46, 0.37, 0.18, 0.14, 0.05), (h || d) && (_(r, y.ring,
 h ? e.ledAmber : e.plasmaCyan, 0, 0.68, 0, 0.72, 0.72, 0.72, Math.PI / 2, 0, 0, false), _(r, y.cyl, e.chrome, 0.26, 0.78, -0.22, 0.04, 0.24,
 0.04), a.led = _(r, y.sphere, h ? e.ledAmber : e.plasmaCyan, 0.26, 0.92, -0.22, 0.11, 0.11, 0.11, 0, 0, 0, false)), r;
  }
  if (o === "roboport") {
    c(n, s, 0.14), _(r, y.cyl8, e.darkSteel, 0, 0.34, 0, 2.58, 0.42, 2.58), _(r, y.box, e.hazard, 0, 0.56, 0, 1.92, 0.06, 1.92), _(r, y.cyl,
 e.cavityDark, 0, 0.6, 0, 1.28, 0.06, 1.28, 0, 0, 0, false), a.bayRing = _(r, y.ring, e.plasmaCyan, 0, 0.64, 0, 1.38, 1.38, 1.38, Math.PI / 2,
 0, 0, false);
    for (let [d, f] of [[-1.02, -1.02], [1.02, -1.02], [-1.02, 1.02], [1.02, 1.02]]) _(r, y.box, e.suitOrange, d, 1.02, f, 0.28, 1.32, 0.28),
 _(r, y.cyl, e.copper, d * 0.82, 1.68, f * 0.82, 0.24, 0.26, 0.24), _(r, y.sphere, e.plasmaCyan, d * 0.82, 1.88, f * 0.82, 0.2, 0.2, 0.2, 0,
 0, 0, false);
    _(r, y.cyl, e.midSteel, 0, 1.55, -0.92, 0.22, 1.85, 0.22);
    let h = new le();
    return h.position.set(0, 2.52, -0.92), r.add(h), a.dish = h, _(h, y.box, e.lightSteel, 0, 0, 0, 1.35, 0.14, 0.2), _(h, y.sphere, e.ledAmber,
 -0.68, 0, 0, 0.16, 0.16, 0.16, 0, 0, 0, false), _(h, y.sphere, e.plasmaCyan, 0.68, 0, 0, 0.16, 0.16, 0.16, 0, 0, 0, false), u(1.18, 0.72, 1.18),
 r;
  }
  if (o === "beacon") {
    c(n, s, 0.14), _(r, y.cyl8, e.darkSteel, 0, 0.3, 0, 2.66, 0.34, 2.66), _(r, y.cyl, e.cavityDark, 0, 0.48, 0, 1.88, 0.06, 1.88, 0, 0, 0, false);
    for (let h = 0; h < 8; h++) {
      let d = h / 8 * Math.PI * 2;
      _(r, y.box, e.copper, Math.cos(d) * 0.72, 0.5, Math.sin(d) * 0.72, 0.12, 0.08, 0.72, 0, -d, 0);
    }
    for (let [h, d] of [[-0.98, -0.98], [0.98, -0.98], [-0.98, 0.98], [0.98, 0.98]]) _(r, y.cyl, e.midSteel, h, 0.88, d, 0.34, 0.82, 0.34), _(r,
 y.torus, e.copper, h, 1.05, d, 0.62, 0.62, 0.8, Math.PI / 2, 0, 0), _(r, y.sphere, e.cyanSoft, h, 1.36, d, 0.2, 0.2, 0.2, 0, 0, 0, false);
    return _(r, y.cyl, e.copper, 0, 0.92, 0, 0.44, 0.88, 0.44), a.core = _(r, y.octa, e.plasmaCyan, 0, 1.72, 0, 0.58, 0.78, 0.58, 0, 0, 0, false),
 a.ring1 = _(r, y.torus, e.plasmaCyan, 0, 1.72, 0, 1.65, 1.65, 0.9, Math.PI / 2, 0.32, 0, false), a.ring2 = _(r, y.ring, e.weldArc, 0, 1.72,
 0, 2.05, 2.05, 1, 0.45, 0, 0.35, false), u(1.18, 0.62, 1.18), r;
  }
  if (o === "drill") {
    let h = i28.t === "drill_elec";
    c(n, s, 0.1);
    let d = new le();
    if (d.rotation.y = -i28.d * (Math.PI / 2), r.add(d), a.inner = d, h) {
      for (let [m, S] of [[-1.28, -1.28], [1.28, -1.28], [-1.28, 1.28], [1.28, 1.28]]) _(d, y.box, e.darkSteel, m, 0.72, S, 0.22, 1.32, 0.22),
 _(d, y.box, e.hazard, m, 0.2, S, 0.26, 0.2, 0.26);
      _(d, y.box, e.bluePaint, -1.28, 1.32, 0, 0.24, 0.2, 2.78), _(d, y.box, e.bluePaint, 1.28, 1.32, 0, 0.24, 0.2, 2.78), _(d, y.box, e.midSteel,
 0, 1.28, 1.28, 2.6, 0.16, 0.2), _(d, y.box, e.darkSteel, -1.05, 0.55, 1.28 - 0.1, 0.52, 0.72, 0.42);
      let p = new le();
      p.position.set(0, 1.18, 0), d.add(p), a.carriage = p, _(p, y.box, e.yellowPaint, 0, 0.14, 0, 2.52, 0.16, 0.34);
      let x = new le();
      p.add(x), a.drillHead = x, _(x, y.box, e.bluePaint, 0, -0.18, 0, 0.96, 0.44, 0.86), _(x, y.cyl, e.chrome, -0.3, -0.35, 0, 0.12, 0.85, 0.12),
 _(x, y.cyl, e.chrome, 0.3, -0.35, 0, 0.12, 0.85, 0.12);
      let g = new le();
      g.position.set(0, -0.78, 0), x.add(g), a.auger = g, _(g, dd, e.brass, 0, 0.14, 0, 1.35, 1.35, 1.35);
      for (let m = 0; m < 3; m++) {
        let S = m / 3 * Math.PI * 2;
        _(g, y.cone, e.chrome, Math.cos(S) * 0.28, -0.1, Math.sin(S) * 0.28, 0.44, 0.56, 0.44, Math.PI, 0, 0);
      }
      _(d, y.box, e.midSteel, 0, 0.28, -1.32, 0.68, 0.34, 0.42), _(d, y.box, e.hazard, 0, 0.46, -1.32, 0.72, 0.06, 0.44), u(1.28, 1.48, -1.28);
    } else {
      for (let [g, m] of [[-0.78, -0.78], [0.78, -0.78], [-0.78, 0.78], [0.78, 0.78]]) _(d, y.box, e.castIron, g, 0.58, m, 0.18, 1.05, 0.18);
      _(d, y.box, e.rustIron, 0, 1.04, 0, 1.68, 0.16, 1.68), _(d, y.box, e.castIron, -0.42, 0.46, 0.42, 0.68, 0.62, 0.68), a.fire = _(d, y.box,
 e.moltenFire, -0.42, 0.34, 0.77, 0.42, 0.24, 0.04, 0, 0, 0, false), _(d, y.cyl, e.darkSteel, -0.58, 1.22, 0.52, 0.22, 1.15, 0.22), a.flywheel = _(d,
 _l, e.brass, 0.86, 0.72, 0.15, 0.95, 0.95, 0.95, 0, Math.PI / 2, 0);
      let p = new le();
      p.position.set(0.12, 0.78, -0.12), d.add(p), a.drillHead = p, _(p, y.cyl, e.chrome, 0, 0.08, 0, 0.18, 0.62, 0.18);
      let x = new le();
      x.position.set(0, -0.34, 0), p.add(x), a.auger = x, _(x, fd, e.lightSteel, 0, 0.1, 0, 1.2, 1.2, 1.2), _(x, y.cone, e.midSteel, 0, -0.14,
 0, 0.56, 0.58, 0.56, Math.PI, 0, 0), _(d, y.box, e.hazard, 0, 0.24, -0.86, 0.52, 0.26, 0.32), u(0.78, 1.18, -0.78);
    }
    return r;
  }
  if (o === "furnace") {
    c(n, s, 0.11);
    let h = new le();
    if (h.rotation.y = -i28.d * (Math.PI / 2), r.add(h), a.inner = h, i28.t === "furnace_stone") _(h, y.cyl8, e.masonry, 0, 0.48, 0, 1.74, 0.72,
 1.74), _(h, y.cyl8, e.masonry, 0, 1.02, 0, 1.46, 0.56, 1.46), _(h, y.cyl, e.darkSteel, 0, 0.36, 0, 1.8, 0.09, 1.8), _(h, y.cyl, e.darkSteel,
 0, 0.86, 0, 1.54, 0.09, 1.54), _(h, y.cyl, e.castIron, 0, 1.52, -0.1, 0.62, 0.58, 0.62), _(h, y.torus, e.darkSteel, 0, 1.78, -0.1, 0.92, 0.92,
 1, Math.PI / 2, 0, 0), _(h, y.box, e.masonry, 0, 0.4, 0.74, 0.84, 0.56, 0.28), _(h, y.box, e.cavityDark, 0, 0.34, 0.86, 0.58, 0.38, 0.08, 0,
 0, 0, false), a.fire = _(h, y.box, e.moltenFire, 0, 0.32, 0.88, 0.52, 0.3, 0.08, 0, 0, 0, false);
    else if (i28.t === "furnace_steel") _(h, y.cyl, e.midSteel, -0.22, 0.94, -0.12, 1.32, 1.68, 1.32), _(h, y.torus, e.rustIron, -0.22, 0.62,
 -0.12, 2.05, 2.05, 1.4, Math.PI / 2, 0, 0), _(h, y.cyl, e.rustIron, 0.58, 0.88, -0.38, 0.54, 1.52, 0.54), _(h, y.dome, e.rustIron, 0.58, 1.64,
 -0.38, 0.54, 0.36, 0.54), _(h, y.cyl, e.lightSteel, 0.18, 1.58, -0.25, 0.18, 0.85, 0.18, 0, 0.35, Math.PI / 2), _(h, y.box, e.darkSteel, -0.15,
 0.26, 0.66, 0.78, 0.24, 0.42), a.fire = _(h, y.box, e.moltenCore, -0.15, 0.36, 0.68, 0.62, 0.18, 0.34, 0, 0, 0, false);
    else {
      _(h, y.box, e.bluePaint, 0, 0.54, 0, 2.68, 0.88, 2.68), _(h, y.box, e.darkSteel, 0, 1.18, -0.88, 2.42, 0.52, 0.68);
      for (let d = -0.95; d <= 0.95; d += 0.38) _(h, y.box, e.midSteel, d, 0.75, -1.28, 0.08, 0.75, 0.18);
      _(h, y.box, e.castIron, 0, 1.02, 0.26, 2.18, 0.22, 1.24), _(h, y.box, e.cavityDark, 0, 1.12, 0.26, 1.92, 0.06, 0.98, 0, 0, 0, false), a.fire = _(h,
 y.box, e.moltenCore, 0, 1.14, 0.26, 1.86, 0.07, 0.92, 0, 0, 0, false);
      for (let d of [-0.62, 0, 0.62]) _(h, y.box, e.copper, d, 1.42, -0.22, 0.2, 0.1, 0.96), _(h, y.cyl, e.darkSteel, d, 1.34, 0.26, 0.28, 0.48,
 0.28);
    }
    return u(n * 0.5 - 0.24, 1.14, s * 0.5 - 0.24, h), r;
  }
  if (o === "assembler") {
    c(n, s, 0.12);
    let h = new le();
    h.rotation.y = -i28.d * (Math.PI / 2), r.add(h), a.inner = h;
    let d = i28.t === "asm_3" ? e.yellowPaint : i28.t === "asm_2" ? e.bluePaint : e.midSteel;
    _(h, y.box, d, 0, 0.42, 0, 2.72, 0.62, 2.72), _(h, y.box, e.hazard, 0, 0.28, -1.36, 0.96, 0.22, 0.08), _(h, y.box, e.darkSteel, 0, 0.74,
 0, 2.18, 0.06, 2.18), _(h, y.cyl, e.castIron, 0.15, 0.8, 0.1, 1.08, 0.08, 1.08), _(h, y.ring, e.brass, 0.15, 0.85, 0.1, 1.12, 1.12, 1.12, Math.PI / 2,
 0, 0);
    let f = new le();
    f.position.set(0.15, 0.85, 0.1), h.add(f), a.workAnchor = f;
    for (let [g, m] of [[-1.16, -1.16], [1.16, -1.16], [-1.16, 1.16], [1.16, 1.16]]) _(h, y.box, e.darkSteel, g, 0.98, m, 0.32, 1.08, 0.32),
 _(h, y.box, d, g, 1.52, m, 0.38, 0.1, 0.38);
    _(h, y.box, e.midSteel, -1.16, 1.46, 0, 0.22, 0.16, 2.1), _(h, y.box, e.midSteel, 1.16, 1.46, 0, 0.22, 0.16, 2.1), a.gear1 = _(h, dd, e.brass,
 -0.68, 0.86, -0.48, 1.05, 1.05, 1.05), a.gear2 = _(h, fd, e.chrome, -0.68, 0.86, 0.22, 1.1, 1.1, 1.1), a.gear3 = _(h, Jr, e.copper, -0.18, 0.87,
 -0.68, 1.15, 1.15, 1.15);
    let p = new le();
    p.position.set(0, 1.44, 0), h.add(p), a.welderBridge = p, _(p, y.box, d, 0, 0.06, 0, 2.48, 0.14, 0.28);
    let x = new le();
    return x.position.set(0.15, -0.05, 0), p.add(x), a.stamper = x, _(x, y.box, e.yellowPaint, 0, -0.06, 0, 0.34, 0.22, 0.34), _(x, y.cyl, e.chrome,
 0, -0.28, 0, 0.14, 0.36, 0.14), _(x, y.cone, e.copper, 0, -0.48, 0, 0.16, 0.14, 0.16, Math.PI, 0, 0), a.weldArc = _(x, y.sphere, e.weldArc,
 0, -0.55, 0, 0.22, 0.22, 0.22, 0, 0, 0, false), a.weldArc.visible = false, u(1.16, 1.62, 1.16, h), r;
  }
  if (o === "offshore") {
    let h = new le();
    return h.rotation.y = -i28.d * (Math.PI / 2), r.add(h), a.inner = h, _(h, y.box, e.plinth, 0, 0.06, 0.18, 0.86, 0.12, 1.22), _(h, y.cyl,
 e.darkSteel, -0.32, -0.12, 0.65, 0.12, 0.44, 0.12), _(h, y.cyl, e.darkSteel, 0.32, -0.12, 0.65, 0.12, 0.44, 0.12), _(h, y.box, e.bluePaint,
 0, 0.38, -0.04, 0.68, 0.52, 0.68), _(h, y.cyl, e.midSteel, 0, 0.32, 0.46, 0.28, 0.56, 0.28, Math.PI / 2, 0, 0), _(h, y.cyl, e.midSteel, 0, 0.1,
 0.68, 0.3, 0.52, 0.3), _(h, y.cyl, e.lightSteel, 0, 0.29, -0.42, 0.34, 0.22, 0.34, Math.PI / 2, 0, 0), a.gear1 = _(h, _l, e.brass, 0, 0.7, -0.04,
 0.68, 0.68, 0.68, Math.PI / 2, 0, 0), r;
  }
  if (o === "boiler") {
    c(n, s, 0.1);
    let h = new le();
    h.rotation.y = -i28.d * (Math.PI / 2), r.add(h), a.inner = h, _(h, y.box, e.masonry, -0.52, 0.34, 0, 0.34, 0.48, 1.52), _(h, y.box, e.masonry,
 0.52, 0.34, 0, 0.34, 0.48, 1.52), _(h, y.cyl, e.castIron, 0, 0.8, -0.06, 1.2, 1.72, 1.2, 0, 0, Math.PI / 2);
    for (let d of [-0.58, 0, 0.58]) _(h, y.cyl, e.copper, d, 0.8, -0.06, 1.25, 0.1, 1.25, 0, 0, Math.PI / 2);
    return _(h, y.cyl, e.brass, 0.15, 1.46, -0.06, 0.44, 0.32, 0.44), _(h, y.cyl, e.chrome, 0.15, 1.66, 0.14, 0.18, 0.05, 0.18, Math.PI / 2,
 0, 0), _(h, y.cyl, e.fluids.water, 0.45, 0.82, 0.56, 0.09, 0.48, 0.09, 0, 0, 0, false), _(h, y.cyl, e.darkSteel, -0.56, 1.52, -0.52, 0.32, 1.12,
 0.32), a.fire = _(h, y.box, e.moltenFire, 0, 0.26, 0.74, 0.8, 0.26, 0.14, 0, 0, 0, false), u(0.76, 0.94, 0.76, h), r;
  }
  if (o === "generator") {
    let h = new le();
    h.rotation.y = -i28.d * (Math.PI / 2), r.add(h), a.inner = h, c(t.w, t.h, 0.12, 0.04, h), _(h, y.box, e.darkSteel, 0, 0.3, 0, 2.74, 0.38,
 1.7), _(h, y.cyl, e.midSteel, -0.88, 0.82, 0, 1.22, 0.68, 1.22, 0, 0, Math.PI / 2), a.rotor = _(h, y.cyl8, e.copper, -0.88, 0.82, 0, 1.04, 0.84,
 1.04, 0, 0, Math.PI / 2), a.flywheel = _(h, _l, e.brass, -0.28, 0.86, 0, 1.38, 1.38, 1.38, 0, Math.PI / 2, 0);
    for (let [d, f] of [[1, -0.44], [2, 0.44]]) _(h, y.cyl, e.castIron, 0.82, 0.76, f, 0.62, 1.06, 0.62, 0, 0, Math.PI / 2), _(h, y.cyl, e.brass,
 0.82, 1.12, f, 0.2, 0.18, 0.2), a["piston" + d] = _(h, y.cyl, e.chrome, 0.1, 0.76, f, 0.15, 0.88, 0.15, 0, 0, Math.PI / 2), _(h, y.cyl, e.lightSteel,
 1.06, 1.34, f, 0.24, 0.68, 0.24);
    return u(t.w * 0.5 - 0.24, 0.88, t.h * 0.5 - 0.24, h), r;
  }
  if (o === "tank") {
    c(n, s, 0.11);
    for (let [h, d] of [[-0.95, -0.95], [0.95, -0.95], [-0.95, 0.95], [0.95, 0.95]]) _(r, y.cyl, e.darkSteel, h, 0.65, d, 0.22, 1.1, 0.22);
    return _(r, y.cyl, e.lightSteel, 0, 0.96, 0, 2.38, 1.36, 2.38), _(r, y.dome, e.midSteel, 0, 1.62, 0, 2.38, 0.86, 2.38), _(r, y.torus, e.darkSteel,
 0, 0.96, 0, 3.36, 3.36, 1.1, Math.PI / 2, 0, 0), a.sight = _(r, y.box, e.glassTube, 0, 0.96, 1.21, 0.3, 1.08, 0.09, 0, 0, 0, false), r;
  }
  if (o === "pole") {
    let h = i28.t === "substation", d = i28.t === "pole_steel";
    if (c(n * 0.76, s * 0.76, 0.08), h) {
      _(r, y.box, e.bluePaint, 0, 0.56, 0, 1.38, 0.92, 1.38);
      for (let f of [-0.72, 0.72]) _(r, y.box, e.midSteel, f, 0.56, 0, 0.08, 0.74, 1.05);
      for (let [f, p] of [[-0.42, -0.42], [0.42, -0.42], [-0.42, 0.42], [0.42, 0.42]]) _(r, y.cyl, e.ceramic || e.lightSteel, f, 1.36, p, 0.18,
 0.76, 0.18), _(r, y.sphere, e.plasmaCyan, f, 1.8, p, 0.18, 0.18, 0.18, 0, 0, 0, false);
    } else {
      let f = d ? e.lightSteel : e.wood, p = d ? 2.18 : 1.86;
      _(r, y.cyl8, f, 0, p * 0.5, 0, d ? 0.24 : 0.19, p, d ? 0.24 : 0.19), d && _(r, y.box, e.darkSteel, 0, 0.95, 0, 0.3, 0.08, 0.3), _(r, y.box,
 f, 0, p - 0.15, 0, 0.98, 0.1, 0.12), _(r, y.box, e.darkSteel, -0.22, p - 0.32, 0, 0.38, 0.05, 0.05, 0, 0, 0.65), _(r, y.box, e.darkSteel, 0.22,
 p - 0.32, 0, 0.38, 0.05, 0.05, 0, 0, -0.65), _(r, y.cyl, e.chrome, -0.42, p - 0.04, 0, 0.1, 0.14, 0.1), _(r, y.cyl, e.chrome, 0.42, p - 0.04,
 0, 0.1, 0.14, 0.1), _(r, y.sphere, e.plasmaCyan, -0.42, p + 0.05, 0, 0.12, 0.12, 0.12, 0, 0, 0, false), _(r, y.sphere, e.plasmaCyan, 0.42, p + 0.05,
 0, 0.12, 0.12, 0.12, 0, 0, 0, false);
    }
    return r;
  }
  if (o === "solar") {
    c(n, s, 0.08);
    for (let h of [-0.84, 0, 0.84]) _(r, y.cyl8, e.midSteel, -0.88, 0.3, h, 0.11, 0.46, 0.11), _(r, y.cyl8, e.midSteel, 0.88, 0.3, h, 0.11, 0.46,
 0.11), _(r, y.box, e.lightSteel, 0, 0.5, h, 2.7, 0.06, 0.8, 0.36, 0, 0), _(r, y.box, e.solar, 0, 0.53, h, 2.58, 0.03, 0.72, 0.36, 0, 0);
    return _(r, y.box, e.darkSteel, 0, 0.24, -1.25, 0.65, 0.3, 0.28), r;
  }
  if (o === "accumulator") {
    c(n, s, 0.1), _(r, y.box, e.darkSteel, 0, 0.28, 0, 1.76, 0.36, 1.76);
    for (let [h, d] of [[-0.48, -0.48], [0.48, -0.48], [-0.48, 0.48], [0.48, 0.48]]) {
      _(r, y.cyl, e.midSteel, h, 0.94, d, 0.36, 1.08, 0.36);
      for (let f of [0.75, 1.05, 1.35]) _(r, y.torus, e.chrome, h, f, d, 0.64, 0.64, 0.64, Math.PI / 2, 0, 0);
      _(r, y.sphere, e.copper, h, 1.52, d, 0.24, 0.24, 0.24);
    }
    return a.arc = _(r, y.ring, e.plasmaCyan, 0, 1.54, 0, 1.38, 1.38, 1.38, Math.PI / 2, 0, 0, false), r;
  }
  if (o === "lamp") return c(0.64, 0.64, 0.08), _(r, y.cyl8, e.darkSteel, 0, 0.7, 0, 0.14, 1.28, 0.14), _(r, y.cone, e.midSteel, 0, 1.4, 0, 0.48,
 0.18, 0.48), a.bulb = _(r, y.sphere, e.lampGlow, 0, 1.28, 0, 0.28, 0.28, 0.28, 0, 0, 0, false), r;
  if (o === "pumpjack") {
    c(n, s, 0.1);
    let h = new le();
    h.rotation.y = -i28.d * (Math.PI / 2), r.add(h), a.inner = h, _(h, y.box, e.oliveArmor, 0, 0.32, 0, 1.35, 0.42, 2.35), _(h, y.box, e.darkSteel,
 -0.24, 0.96, 0, 0.14, 1.18, 0.42, 0, 0, -0.14), _(h, y.box, e.darkSteel, 0.24, 0.96, 0, 0.14, 1.18, 0.42, 0, 0, 0.14), a.flywheel = _(h, _l,
 e.brass, 0.78, 0.56, -0.58, 0.95, 0.95, 0.95, 0, Math.PI / 2, 0), _(h, y.cyl, e.castIron, 0, 0.36, 1.05, 0.34, 0.52, 0.34), _(h, y.cyl, e.lightSteel,
 0, 0.29, -1.25, 0.34, 0.26, 0.34, Math.PI / 2, 0, 0), a.suckerRod = _(h, y.cyl, e.chrome, 0, 0.95, 1.05, 0.08, 1.05, 0.08);
    let d = new le();
    return d.position.set(0, 1.54, 0), h.add(d), a.beam = d, _(d, y.box, e.yellowPaint, 0, 0, 0, 0.26, 0.26, 2.22), _(d, y.cyl, e.yellowPaint,
 0, -0.12, 1.08, 0.36, 0.76, 0.62, 0, 0, Math.PI / 2), _(d, y.box, e.castIron, 0, -0.16, -1.02, 0.52, 0.52, 0.44), u(1.18, 0.62, 1.18, h), r;
  }
  if (o === "refinery") {
    c(n, s, 0.14);
    let h = new le();
    h.rotation.y = -i28.d * (Math.PI / 2), r.add(h), a.inner = h, _(h, y.box, e.castIron, -0.4, 0.46, 0.4, 2.45, 0.64, 2.25), _(h, y.cyl, e.rustIron,
 -1.05, 1.68, -0.85, 0.94, 3.05, 0.94), _(h, y.cyl, e.midSteel, 0.15, 1.48, -0.85, 0.86, 2.65, 0.86);
    for (let d of [1.4, 2.3]) _(h, y.torus, e.lightSteel, -1.05, d, -0.85, 1.46, 1.46, 1.1, Math.PI / 2, 0, 0);
    return _(h, y.cyl, e.copper, -0.45, 2.75, -0.85, 0.22, 1.25, 0.22, 0, 0, Math.PI / 2), _(h, y.sphere, e.lightSteel, 1.08, 1.08, 0.78, 1.52,
 1.52, 1.52), _(h, y.torus, e.hazard, 1.08, 1.08, 0.78, 2.18, 2.18, 0.8, Math.PI / 2, 0, 0), _(h, y.cyl, e.darkSteel, 1.36, 2.02, -1.28, 0.24,
 3.75, 0.24), a.flare = _(h, y.cone, e.moltenFire, 1.36, 4.12, -1.28, 0.5, 0.82, 0.5, 0, 0, 0, false), u(1.68, 0.96, 1.68, h), r;
  }
  if (o === "chem") {
    c(n, s, 0.12);
    let h = new le();
    h.rotation.y = -i28.d * (Math.PI / 2), r.add(h), a.inner = h, _(h, y.box, e.chemGreen, 0, 0.44, -0.56, 2.48, 0.64, 1.18);
    for (let [d, f] of [[1, -0.68], [2, 0.68]]) _(h, y.cyl, e.darkSteel, f, 0.25, 0.46, 1.08, 0.22, 1.08), _(h, y.cyl, e.darkSteel, f, 1.54,
 0.46, 1.08, 0.16, 1.08), a["vat" + d] = _(h, y.cyl, e.fluids.petrol_gas, f, 0.9, 0.46, 0.88, 1.06, 0.88, 0, 0, 0, false), a["imp" + d] = _(h,
 Jr, e.chrome, f, 0.75, 0.46, 1.25, 1.25, 1.25), _(h, y.cyl, e.glassTube, f, 0.9, 0.46, 0.98, 1.2, 0.98, 0, 0, 0, false);
    return _(h, y.cyl, e.copper, 0, 1.38, 0.46, 0.2, 1.38, 0.2, 0, 0, Math.PI / 2), u(1.16, 0.86, 1.16, h), r;
  }
  if (o === "lab") {
    c(n, s, 0.14), _(r, y.cyl8, e.darkSteel, 0, 0.36, 0, 2.7, 0.46, 2.7);
    for (let h = 0; h < 6; h++) {
      let d = h / 6 * Math.PI * 2;
      _(r, y.cyl, e.copper, Math.cos(d) * 0.98, 0.7, Math.sin(d) * 0.98, 0.22, 0.52, 0.22);
    }
    a.core = _(r, y.octa, e.plasmaCyan, 0, 1.08, 0, 0.62, 0.62, 0.62, 0, 0, 0, false), a.ring1 = _(r, y.ring, e.plasmaCyan, 0, 1.08, 0, 1.7,
 1.7, 1.7, 0.5, 0, 0, false), a.ring2 = _(r, y.ring, e.plasmaCyan, 0, 1.08, 0, 1.38, 1.38, 1.38, 0, 0, 0.7, false), _(r, y.dome, e.glassDome,
 0, 0.56, 0, 2.5, 2.46, 2.5, 0, 0, 0, false);
    for (let h = 0; h < 3; h++) _(r, y.torus, e.midSteel, 0, 0.58, 0, 3.48, 3.42, 0.45, 0, h / 3 * Math.PI, 0, false);
    return _(r, y.torus, e.midSteel, 0, 0.58, 0, 3.48, 3.48, 1.2, Math.PI / 2, 0, 0), u(1.18, 0.68, 1.18), r;
  }
  if (o === "radar") {
    c(n, s, 0.12), _(r, y.cyl8, e.oliveArmor, 0, 0.76, 0, 1.18, 1.3, 1.18);
    for (let [d, f] of [[-0.75, -0.75], [0.75, -0.75], [-0.75, 0.75], [0.75, 0.75]]) _(r, y.box, e.darkSteel, d, 0.65, f, 0.16, 1.12, 0.16, f * 0.25,
 0, -d * 0.25);
    let h = new le();
    return h.position.set(0, 1.62, 0), r.add(h), a.dish = h, _(h, y.dome, e.lightSteel, 0, 0, 0.15, 2.05, 0.94, 2.05, -Math.PI * 0.62, 0, 0),
 _(h, y.cyl, e.brass, 0, 0.28, 0.58, 0.12, 0.68, 0.12, Math.PI / 3, 0, 0), _(h, y.sphere, e.plasmaCyan, 0, 0.52, 0.85, 0.16, 0.16, 0.16, 0, 0,
 0, false), r;
  }
  if (o === "wall" || o === "gate") {
    if (o === "gate") c(0.96, 0.96, 0.08), _(r, y.box, e.midSteel, -0.4, 0.5, 0, 0.18, 0.88, 0.82), _(r, y.box, e.midSteel, 0.4, 0.5, 0, 0.18,
 0.88, 0.82), a.door = _(r, y.box, e.hazard, 0, 0.44, 0, 0.64, 0.72, 0.44);
    else {
      c(0.94, 0.94, 0.07), _(r, y.box, e.masonry, 0, 0.48, 0, 0.84, 0.84, 0.84), _(r, y.box, e.darkSteel, 0, 0.92, 0, 0.78, 0.07, 0.78);
      for (let [h, d] of [[-0.24, -0.24], [0.24, -0.24], [-0.24, 0.24], [0.24, 0.24]]) _(r, y.box, e.masonry, h, 1.01, d, 0.24, 0.14, 0.24);
      a.wallE = _(r, y.box, e.masonry, 0.45, 0.48, 0, 0.28, 0.8, 0.68), a.wallS = _(r, y.box, e.masonry, 0, 0.48, 0.45, 0.68, 0.8, 0.28), a.wallE.visible = false,
 a.wallS.visible = false;
    }
    return r;
  }
  if (o === "turret_gun" || o === "turret_laser") {
    let h = o === "turret_laser";
    c(n, s, 0.14), _(r, y.cyl8, e.darkSteel, 0, 0.34, 0, 1.72, 0.4, 1.72);
    for (let p = 0; p < 4; p++) {
      let x = p / 4 * Math.PI * 2 + Math.PI / 4;
      _(r, y.box, e.midSteel, Math.cos(x) * 0.72, 0.3, Math.sin(x) * 0.72, 0.36, 0.34, 0.26, 0, -x, 0.35);
    }
    _(r, y.cyl, e.brass, 0, 0.56, 0, 1.24, 0.08, 1.24);
    let d = new le();
    d.position.set(0, 0.62, 0), r.add(d), a.turretHead = d, _(d, y.box, e.darkSteel, -0.08, 0.22, -0.38, 0.78, 0.44, 0.14), _(d, y.box, e.darkSteel,
 -0.08, 0.22, 0.38, 0.78, 0.44, 0.14), _(d, y.box, h ? e.redPaint : e.oliveArmor, -0.12, 0.26, 0, 0.88, 0.46, 0.62), _(d, y.box, e.lightSteel,
 -0.16, 0.51, 0, 0.58, 0.07, 0.48);
    let f = new le();
    if (d.add(f), a.barrels = f, h) {
      _(d, y.cyl, e.cyanSoft, -0.14, 0.28, -0.48, 0.16, 0.52, 0.16, 0, 0, Math.PI / 2, false), _(d, y.cyl, e.cyanSoft, -0.14, 0.28, 0.48, 0.16,
 0.52, 0.16, 0, 0, Math.PI / 2, false), _(f, y.cyl, e.chrome, 0.5, 0.28, 0, 0.24, 0.78, 0.24, 0, 0, Math.PI / 2);
      for (let p of [0.28, 0.48, 0.68]) _(f, y.cyl, e.copper, p, 0.28, 0, 0.32, 0.07, 0.32, 0, 0, Math.PI / 2);
      a.lens = _(f, y.octa, e.rubyLens, 0.92, 0.28, 0, 0.24, 0.24, 0.24, 0, 0, 0, false);
    } else {
      _(d, y.cyl, e.brass, -0.1, 0.26, 0.54, 0.38, 0.28, 0.38, Math.PI / 2, 0, 0);
      for (let p of [-0.16, 0.16]) _(f, y.cyl, e.darkSteel, 0.44, 0.28, p, 0.2, 0.52, 0.2, 0, 0, Math.PI / 2), _(f, y.cyl, e.chrome, 0.68, 0.28,
 p, 0.12, 0.88, 0.12, 0, 0, Math.PI / 2), _(f, y.cyl, e.darkSteel, 1.08, 0.28, p, 0.17, 0.16, 0.17, 0, 0, Math.PI / 2);
      a.muzzle = _(f, y.cone, e.moltenCore, 1.32, 0.28, 0, 0.36, 0.48, 0.36, 0, 0, -Math.PI / 2, false), a.muzzle.visible = false;
    }
    return r;
  }
  if (o === "turret_flame") {
    c(n, s, 0.14), _(r, y.cyl8, e.darkSteel, 0, 0.34, 0, 1.74, 0.4, 1.74), _(r, y.box, e.hazard, 0, 0.55, 0, 1.28, 0.05, 1.28);
    for (let [f, p, x] of [[0, -0.84, false], [0, 0.84, false], [0.84, 0, true], [-0.84, 0, true]]) _(r, y.cyl, e.midSteel, f, 0.29, p, 0.3,
 0.28, 0.3, x ? 0 : Math.PI / 2, 0, x ? Math.PI / 2 : 0);
    let h = new le();
    h.position.set(0, 0.6, 0), r.add(h), a.turretHead = h, _(h, y.box, e.suitOrange, -0.14, 0.26, 0, 0.84, 0.42, 0.56);
    for (let f of [-0.46, 0.46]) _(h, y.cyl, e.redPaint, -0.16, 0.28, f, 0.34, 0.78, 0.34, 0, 0, Math.PI / 2), _(h, y.cyl, e.brass, 0.24, 0.28,
 f, 0.18, 0.1, 0.18, 0, 0, Math.PI / 2);
    let d = new le();
    return h.add(d), a.barrels = d, _(d, y.cyl, e.castIron, 0.52, 0.28, 0, 0.22, 0.74, 0.22, 0, 0, Math.PI / 2), _(d, y.cyl, e.copper, 0.88,
 0.28, 0, 0.28, 0.18, 0.28, 0, 0, Math.PI / 2), a.pilot = _(d, y.cone, e.moltenFire, 1.12, 0.28, 0, 0.22, 0.32, 0.22, 0, 0, -Math.PI / 2, false),
 r;
  }
  if (o === "turret_artillery") {
    c(n, s, 0.18), _(r, y.cyl8, e.darkSteel, 0, 0.42, 0, 2.66, 0.5, 2.66);
    for (let p = 0; p < 4; p++) {
      let x = p / 4 * Math.PI * 2 + Math.PI / 4;
      _(r, y.box, e.hazard, Math.cos(x) * 1.18, 0.3, Math.sin(x) * 1.18, 0.48, 0.32, 0.36, 0, -x, 0.38);
    }
    _(r, y.cyl, e.brass, 0, 0.7, 0, 1.88, 0.1, 1.88);
    let h = new le();
    h.position.set(0, 0.76, 0), r.add(h), a.turretHead = h, _(h, y.box, e.oliveArmor, -0.26, 0.42, 0, 1.48, 0.76, 1.24), _(h, y.box, e.darkSteel,
 -0.32, 0.84, 0, 1.12, 0.12, 0.96), _(h, y.cyl, e.brass, -0.28, 0.44, 0.72, 0.22, 0.62, 0.22, 0, 0, Math.PI / 2), _(h, y.cone, e.suitOrange,
 0.08, 0.44, 0.72, 0.21, 0.22, 0.21, 0, 0, -Math.PI / 2);
    let d = new le();
    d.position.set(0.18, 0.52, 0), d.rotation.z = 0.42, h.add(d), _(d, y.cyl, e.chrome, 0.36, 0.18, -0.22, 0.14, 0.86, 0.14, 0, 0, Math.PI / 2),
 _(d, y.cyl, e.chrome, 0.36, 0.18, 0.22, 0.14, 0.86, 0.14, 0, 0, Math.PI / 2);
    let f = new le();
    return d.add(f), a.barrels = f, _(f, y.cyl, e.castIron, 0.32, 0, 0, 0.4, 0.88, 0.4, 0, 0, Math.PI / 2), _(f, y.cyl, e.midSteel, 1.22, 0,
 0, 0.26, 1.65, 0.26, 0, 0, Math.PI / 2), _(f, y.box, e.darkSteel, 2.08, 0, 0, 0.32, 0.38, 0.44), a.muzzle = _(f, y.cone, e.moltenCore, 2.52,
 0, 0, 0.68, 0.88, 0.68, 0, 0, -Math.PI / 2, false), a.muzzle.visible = false, u(-0.85, 0.96, -0.52, h), r;
  }
  if (o === "vehicle") {
    let h = new le();
    if (h.rotation.y = Math.PI - i28.d * (Math.PI / 2), r.add(h), a.inner = h, i28.t === "spider_mech") {
      let d = gd(e);
      h.add(d.group), a.turretHead = d.turret;
    } else {
      let d = md(e);
      h.add(d.group), a.turretHead = d.turret;
    }
    return r;
  }
  if (o === "silo") {
    c(n, s, 0.22), _(r, y.box, e.midSteel, 0, 0.44, -1.94, 4.74, 0.46, 0.76), _(r, y.box, e.midSteel, 0, 0.44, 1.94, 4.74, 0.46, 0.76), _(r,
 y.box, e.midSteel, -1.94, 0.44, 0, 0.76, 0.46, 3.22), _(r, y.box, e.midSteel, 1.94, 0.44, 0, 0.76, 0.46, 3.22), _(r, y.box, e.hazard, 0, 0.68,
 1.94, 4.44, 0.08, 0.44), _(r, y.box, e.hazard, 0, 0.68, -1.94, 4.44, 0.08, 0.44), _(r, y.cyl, e.cavityDark, 0, 0.24, 0, 2.92, 0.08, 2.92, 0,
 0, 0, false), _(r, y.torus, e.darkSteel, 0, 0.32, 0, 4.15, 4.15, 1.3, Math.PI / 2, 0, 0), a.clamps = [], a.strobes = [];
    for (let [d, f] of [[-1.42, -1.42], [1.42, -1.42], [-1.42, 1.42], [1.42, 1.42]]) {
      _(r, y.box, e.redPaint, d, 1.6, f, 0.3, 2.55, 0.3);
      let p = new le();
      p.position.set(d, 2.25, f), p.rotation.y = Math.atan2(-d, -f), r.add(p), _(p, y.box, e.lightSteel, 0, 0, 0.42, 0.14, 0.12, 0.68), a.clamps.push(p),
 a.strobes.push(_(r, y.sphere, e.lampGlow, d, 2.92, f, 0.22, 0.22, 0.22, 0, 0, 0, false));
    }
    let h = new le();
    r.add(h), a.rocket = h, _(h, y.cyl, e.rocketWhite, 0, 1.18, 0, 0.98, 2.02, 0.98), _(h, y.cyl, e.suitOrange, 0, 1.88, 0, 1, 0.56, 1), _(h,
 y.cone, e.rocketWhite, 0, 2.74, 0, 0.98, 1.16, 0.98);
    for (let d = 0; d < 4; d++) {
      let f = d / 4 * Math.PI * 2;
      _(h, y.cyl, e.rocketWhite, Math.cos(f) * 0.6, 0.74, Math.sin(f) * 0.6, 0.35, 1.28, 0.35), _(h, y.cone, e.suitOrange, Math.cos(f) * 0.6,
 1.52, Math.sin(f) * 0.6, 0.35, 0.34, 0.35);
    }
    return a.plume = _(h, y.cone, e.moltenCore, 0, -0.68, 0, 1.52, 1.95, 1.52, Math.PI, 0, 0, false), a.plume.visible = false, u(2.15, 0.78,
 2.15), r;
  }
  return c(n, s, 0.12), _(r, y.box, e.midSteel, 0, 0.45, 0, n * 0.8, 0.65, s * 0.8), r;
}
function jc(i28, e, t, n, s, r = 1 / 60) {
  let a = Bs[i28.t], o = e.userData.parts, l = a.kind;
  if (e.userData.spawnScale < 1) {
    e.userData.spawnScale = Math.min(1, e.userData.spawnScale + r * 6.5);
    let c = e.userData.spawnScale, u = 1 - Math.pow(1 - c, 3), h = c < 1 ? 1 + Math.sin(c * Math.PI) * 0.08 : 1;
    e.scale.set(u * h, u / h, u * h);
  }
  if (o.inner) {
    let c = l === "vehicle" ? Math.PI - i28.d * (Math.PI / 2) : -i28.d * (Math.PI / 2);
    e.userData.rotInit ? (e.userData.dir = i28.d, o.inner.rotation.y = un(o.inner.rotation.y, c, Math.min(1, r * 18))) : (e.userData.rotInit = true,
 e.userData.dir = i28.d, o.inner.rotation.y = c);
  }
  if (o.led && i28.t !== "wreck_pod" ? o.led.material = i28.status === "working" ? t.ledGreen : i28.status === "no_power" || i28.status === "no_fuel" ? t.ledRed : t.ledAmber : i28.t === "wreck_pod" && o.led && (o.led.visible = Math.sin(s * 6.5) > -0.2),
 l === "belt") {
    let c = Qc(n, i28);
    e.userData.curve !== c && (e.userData.curve = c, o.gStraight.visible = c === "straight", o.gLeft.visible = c === "from_left", o.gRight.visible = c === "from_right");
  } else l === "ug_belt" && o.hood && (o.hood.rotation.y = i28.r === "out" ? Math.PI : 0);
  if (l === "splitter" && (o.gear1 && (o.gear1.rotation.y = s * 4.5), o.gear2 && (o.gear2.rotation.y = -s * 4.5), o.diverter && (o.diverter.position.x = i28.splitterToggle?.[0] ? 0.22 : -0.22)),
 l === "inserter") {
    let c = o.inner ? o.inner.rotation.y : -i28.d * (Math.PI / 2), u = i28.armT, h = u * u * (3 - 2 * u);
    o.swivel.rotation.y = c + Math.PI * (1 - h);
    let d = Math.sin(h * Math.PI);
    o.arm1.rotation.x = -0.92 + d * 0.67, o.arm2.rotation.x = 0.18 + d * 0.1, o.claw.rotation.x = -(o.arm1.rotation.x + o.arm2.rotation.x);
    let f = i28.held ? 0.085 : 0.135;
    if (o.jawL && (o.jawL.position.x = -f), o.jawR && (o.jawR.position.x = f), o.claw.userData.heldId !== i28.held && (o.claw.userData.heldMesh && (o.claw.remove(o.claw.userData.heldMesh),
 o.claw.userData.heldMesh = null), o.claw.userData.heldId = i28.held, i28.held)) {
      let p = zi(i28.held, t);
      p.position.set(0, -0.1, -0.09), o.claw.add(p), o.claw.userData.heldMesh = p;
    }
  }
  if (l === "pipe" || l === "ug_pipe") {
    let c = (u, h) => !!(Zr(n, u, h) && Bs[Zr(n, u, h).t]?.fluidCap > 0);
    o.armN.visible = c(i28.x, i28.y - 1), o.armE.visible = c(i28.x + 1, i28.y), o.armS.visible = c(i28.x, i28.y + 1), o.armW.visible = c(i28.x - 1,
 i28.y), o.sight.material = i28.fluid && i28.fluidAmt > 0.5 && t.fluids[i28.fluid] ? t.fluids[i28.fluid] : t.glassTube;
  }
  if (l === "tank" && o.sight && (o.sight.material = i28.fluid && i28.fluidAmt > 1 && t.fluids[i28.fluid] ? t.fluids[i28.fluid] : t.glassTube),
 l === "drill" && (i28.active && (o.auger.rotation.y = i28.animPhase * 4.8, o.carriage ? (o.carriage.position.z = Math.sin(i28.animPhase * 0.85) * 0.62,
 o.drillHead.position.x = Math.cos(i28.animPhase * 1.35) * 0.52, o.drillHead.position.y = Math.sin(i28.animPhase * 9) * 0.03) : (o.drillHead.position.y = 0.78 + Math.sin(i28.animPhase * 5.5) * 0.09,
 o.flywheel && (o.flywheel.rotation.z = i28.animPhase * 4.2))), o.fire && (o.fire.visible = i28.active)), (l === "furnace" || l === "boiler") && o.fire && (o.fire.visible = i28.active),
 l === "assembler") {
    let c = i28.r && ud[i28.r]?.out ? Object.keys(ud[i28.r].out)[0] : "";
    if (o.workAnchor && o.workAnchor.userData.itemId !== c) {
      for (; o.workAnchor.children.length; ) o.workAnchor.remove(o.workAnchor.children[0]);
      if (o.workAnchor.userData.itemId = c, c && $r[c]) {
        let u = zi(c, t);
        u.scale.setScalar(1.85), o.workAnchor.add(u);
      }
    }
    if (o.workAnchor && i28.active) {
      let u = 0.45 + 0.55 * Math.min(1, i28.progress || 0);
      o.workAnchor.scale.setScalar(u), o.workAnchor.rotation.y = i28.animPhase * 0.8;
    }
    o.gear1.rotation.y = i28.animPhase * 1.8, o.gear2.rotation.y = -i28.animPhase * 2.4, o.gear3.rotation.y = i28.animPhase * 3.1, o.welderBridge && (o.welderBridge.position.z = i28.active ? Math.sin(i28.animPhase * 2.7) * 0.48 : 0,
 o.stamper.position.x = 0.15 + (i28.active ? Math.cos(i28.animPhase * 3.9) * 0.36 : 0), o.stamper.position.y = -0.05 + (i28.active ? Math.sin(i28.animPhase * 7.5) * 0.1 : 0)),
 o.weldArc && (o.weldArc.visible = i28.active && Math.sin(s * 38 + i28.id * 3) > 0.1);
  }
  if (l === "offshore" && o.gear1 && (o.gear1.rotation.z = i28.animPhase * 3.2), l === "generator") {
    o.rotor && (o.rotor.rotation.x = i28.animPhase * 4.2), o.flywheel && (o.flywheel.rotation.z = i28.animPhase * 4.2);
    let c = Math.sin(i28.animPhase * 4.2) * 0.24;
    o.piston1 && (o.piston1.position.x = 0.1 + c), o.piston2 && (o.piston2.position.x = 0.1 - c);
  }
  if (l === "accumulator" && o.arc && (o.arc.visible = i28.fuelKj > 50, o.arc.rotation.z = s * 3.2), l === "lamp" && o.bulb && (o.bulb.material = i28.active && i28.powerSat > 0.2 ? t.lampGlow : t.midSteel),
 l === "pumpjack" && o.beam) {
    let c = Math.sin(i28.animPhase * 2.4) * 0.28;
    o.beam.rotation.x = c, o.suckerRod && (o.suckerRod.position.y = 0.95 - c * 0.95), o.flywheel && i28.active && (o.flywheel.rotation.z = i28.animPhase * 3.6);
  }
  if (l === "refinery" && o.flare && (o.flare.visible = i28.active, i28.active)) {
    let c = 0.85 + Math.sin(s * 24 + i28.id) * 0.22;
    o.flare.scale.set(0.5 * c, 0.82 * c, 0.5 * c);
  }
  if (l === "chem" && (o.vat1 && i28.fluid && t.fluids[i28.fluid] && (o.vat1.material = t.fluids[i28.fluid]), o.vat2 && i28.fluid3 && t.fluids[i28.fluid3] && (o.vat2.material = t.fluids[i28.fluid3]),
 i28.active && (o.imp1 && (o.imp1.rotation.y = s * 5), o.imp2 && (o.imp2.rotation.y = -s * 5))), l === "lab" && (o.core.visible = i28.active,
 o.ring1.visible = i28.active, o.ring2.visible = i28.active, i28.active && (o.core.rotation.y = s * 3.4, o.ring1.rotation.z = s * 2.6, o.ring2.rotation.x = s * 3.1)),
 (l === "radar" || l === "roboport") && o.dish && (o.dish.rotation.y = i28.animPhase), l === "roboport" && o.bayRing && (o.bayRing.visible = i28.active,
 o.bayRing.rotation.z = s * 1.4), l === "beacon" && (o.core && (o.core.visible = true, o.core.position.y = 1.72 + Math.sin(s * 3.5 + i28.id) * 0.08,
 o.core.rotation.y = s * (i28.active ? 4.2 : 0.8)), o.ring1 && (o.ring1.visible = i28.active, o.ring1.rotation.z = s * 3.6, o.ring1.rotation.x = Math.PI / 2 + Math.sin(s * 2.1) * 0.28),
 o.ring2 && (o.ring2.visible = i28.active, o.ring2.rotation.y = -s * 4.8)), l === "wall" ? (o.wallE.visible = Zr(n, i28.x + 1, i28.y)?.t === "wall",
 o.wallS.visible = Zr(n, i28.x, i28.y + 1)?.t === "wall") : l === "gate" && o.door && (o.door.position.y = 0.44 - i28.gateOpen * 0.64), l.startsWith("turret_") && o.turretHead && (e.userData.turretInit ? o.turretHead.rotation.y = un(o.turretHead.rotation.y,
 -i28.angle, Math.min(1, r * 18)) : (e.userData.turretInit = true, o.turretHead.rotation.y = -i28.angle), o.barrels)) if (l === "turret_artillery") {

    let c = i28.animPhase || 0;
    o.barrels.position.x = -c * 0.58, o.muzzle && (o.muzzle.visible = c > 0.72, o.muzzle.rotation.x = s * 22);
  } else {
    let c = 1 / Math.max(1, a.fireRate || 4), u = i28.fireCd > 0 ? Math.max(0, i28.fireCd / c) : 0;
    if (o.barrels.position.x = -u * 0.16, o.muzzle && (o.muzzle.visible = u > 0.62, o.muzzle.rotation.x = s * 25), o.pilot) {
      o.pilot.visible = (i28.fluidAmt || 0) > 0.5;
      let h = 0.8 + Math.sin(s * 34 + i28.id) * 0.25;
      o.pilot.scale.set(0.22 * h, (i28.active ? 0.62 : 0.28) * h, 0.22 * h);
    }
  }
  if (l === "silo" && o.rocket) {
    let c = Math.min(1, i28.rocketParts / bx), u = i28.rocketLaunching || 0, h = u > 0 ? Math.min(1, u / 1.1) : 0;
    if (o.clamps) for (let p of o.clamps) p.rotation.x = -h * 0.68;
    if (o.strobes) {
      let p = u > 0 && Math.sin(s * 24) > 0 ? t.ledRed : t.lampGlow;
      for (let x of o.strobes) x.material = p;
    }
    let d = Math.max(0, u - 1.35), f = d > 0 ? Math.pow(d, 2.35) * 1.45 : u > 0 ? Math.sin(s * 48) * 0.03 : 0;
    if (o.rocket.visible = c > 0 || u > 0, o.rocket.position.y = -1.9 * (1 - c) + f, o.plume.visible = u > 0.35, o.plume.visible) {
      let p = 0.85 + Math.min(0.65, u * 0.3) + Math.sin(s * 42) * 0.14;
      o.plume.scale.set(1.52 * p, 2.15 * p, 1.52 * p);
    }
  }
}
function xd(i28) {
  let e = new le();
  _(e, y.cyl, i28.aoShadow, 0, 8e-3, 0, 0.76, 0.01, 0.76, 0, 0, 0, false), _(e, y.ring, i28.locatorRing, 0, 0.014, 0, 0.82, 0.82, 0.82, Math.PI / 2,
 0, 0, false);
  let t = new le();
  e.add(t);
  let n = new le();
  t.add(n), _(n, y.box, i28.darkSteel, 0, 0.54, 0, 0.4, 0.11, 0.28);
  let s = (x) => {
    let g = new le();
    g.position.set(x, 0.5, 0), n.add(g), _(g, y.cyl8, i28.suitDark, 0, -0.12, 0, 0.16, 0.24, 0.17), _(g, y.sphere, i28.suitOrange, 0, -0.24,
 0.03, 0.16, 0.14, 0.16);
    let m = new le();
    return m.position.set(0, -0.25, 0), g.add(m), _(m, y.cyl8, i28.midSteel, 0, -0.12, 0, 0.15, 0.22, 0.16), _(m, y.box, i28.darkSteel, 0, -0.22,
 0.04, 0.17, 0.09, 0.25), { hip: g, shin: m };
  }, r = s(-0.14), a = s(0.14), o = new le();
  o.position.set(0, 0.52, 0), t.add(o);
  let l = new le();
  o.add(l), _(l, y.cyl8, i28.suitOrange, 0, 0.24, 0, 0.46, 0.36, 0.34), _(l, y.box, i28.midSteel, 0, 0.26, 0.15, 0.28, 0.22, 0.08), _(l, y.cyl,
 i28.plasmaCyan, 0, 0.26, 0.195, 0.11, 0.03, 0.11, Math.PI / 2, 0, 0, false), _(l, y.torus, i28.darkSteel, 0, 0.42, 0, 0.68, 0.62, 0.85, Math.PI / 2,
 0, 0), _(l, y.box, i28.darkSteel, 0, 0.24, -0.22, 0.34, 0.36, 0.16), _(l, y.cyl, i28.copper, -0.1, 0.26, -0.31, 0.11, 0.32, 0.11), _(l, y.cyl,
 i28.copper, 0.1, 0.26, -0.31, 0.11, 0.32, 0.11), _(l, y.cyl, i28.chrome, 0.14, 0.56, -0.22, 0.025, 0.34, 0.025), _(l, y.sphere, i28.ledGreen,
 0.14, 0.74, -0.22, 0.06, 0.06, 0.06, 0, 0, 0, false);
  let c = new le();
  c.position.set(0, 0.56, 0), l.add(c), _(c, y.sphere, i28.lightSteel, 0, 0.04, 0, 0.36, 0.36, 0.38), _(c, y.box, i28.suitOrange, 0, 0.15, 0.04,
 0.26, 0.08, 0.28), _(c, y.sphere, i28.visorCyan, 0, 0.03, 0.08, 0.3, 0.19, 0.28, 0, 0, 0, false), _(c, y.cyl, i28.brass, -0.18, 0.05, 0.06,
 0.06, 0.1, 0.06, Math.PI / 2, 0, 0, false), _(c, y.cyl, i28.brass, 0.18, 0.05, 0.06, 0.06, 0.1, 0.06, Math.PI / 2, 0, 0, false);
  let u = new le();
  u.position.set(0.25, 0.35, 0.02), l.add(u), _(u, y.sphere, i28.suitOrange, 0, 0.02, 0, 0.19, 0.19, 0.2), _(u, y.cyl8, i28.suitDark, 0, -0.12,
 0.06, 0.11, 0.24, 0.11, 0.42, 0, 0), _(u, y.box, i28.suitOrange, 0, -0.21, 0.17, 0.12, 0.12, 0.18, 0.25, 0, 0);
  let h = new le();
  h.position.set(-0.25, 0.35, 0.03), l.add(h), _(h, y.sphere, i28.suitOrange, 0, 0.02, 0, 0.19, 0.19, 0.2), _(h, y.cyl8, i28.suitOrange, 0.05,
 -0.09, 0.12, 0.12, 0.26, 0.12, Math.PI / 2.25, 0, -0.18);
  let d = new le();
  d.position.set(0.1, 0, 0), h.add(d), _(d, y.box, i28.darkSteel, 0, -0.1, 0.32, 0.088, 0.13, 0.46), _(d, y.box, i28.midSteel, 0, -0.13, 0.44,
 0.098, 0.09, 0.2), _(d, y.box, i28.visorCyan, 0, -0.02, 0.28, 0.05, 0.045, 0.09, 0, 0, 0, false), _(d, y.cyl, i28.chrome, 0, -0.085, 0.6, 0.048,
 0.22, 0.048, Math.PI / 2, 0, 0);
  let f = new le();
  f.position.set(0, -0.085, 0.74), f.visible = false, d.add(f), _(f, y.cone, i28.moltenCore, 0, 0, 0.1, 0.22, 0.36, 0.22, Math.PI / 2, 0, 0,
 false), _(f, y.sphere, i28.moltenFire, 0, 0, 0.02, 0.24, 0.24, 0.24, 0, 0, 0, false);
  let p = new le();
  return p.position.set(0.1, 0, 0), p.visible = false, h.add(p), _(p, y.box, i28.yellowPaint, 0, -0.1, 0.29, 0.13, 0.14, 0.32), _(p, y.cyl, i28.copper,
 0, -0.1, 0.49, 0.09, 0.16, 0.09, Math.PI / 2, 0, 0), _(p, y.sphere, i28.weldArc, 0, -0.1, 0.6, 0.11, 0.11, 0.11, 0, 0, 0, false), e.userData = {
 body: t, lowerBody: n, upperBody: o, torso: l, head: c, legL: a, legR: r, armL: u, armR: h, carbine: d, cutter: p, muzzleFlash: f, visAimYaw: 0,
 visLegYaw: 0, actionBlend: 0, yawInit: false }, e;
}
function _d(i28, e, t, n = 1 / 60) {
  let s = i28.userData;
  i28.position.set(e.x, 0, e.y), i28.rotation.y = 0;
  let r = e.moveBlend ?? 0, a = e.aimYaw ?? 0, o = r > 0.04 ? e.moveYaw ?? a : a, l = 1, c = o;
  if (r > 0.04) {
    let g = Bi(a - o);
    Math.abs(g) > 1.95 && (c = Bi(o + Math.PI), l = -1);
  }
  s.yawInit ? (s.visAimYaw = un(s.visAimYaw, a, Math.min(1, n * 26)), s.visLegYaw = un(s.visLegYaw, c, Math.min(1, n * 16))) : (s.yawInit = true,
 s.visAimYaw = a, s.visLegYaw = c), s.lowerBody.rotation.y = s.visLegYaw, s.upperBody.rotation.y = s.visAimYaw;
  let u = e.walkPhase * l, h = Math.sin(u) * r, d = Math.cos(u) * r;
  s.legL.hip.rotation.x = h * 0.54, s.legL.shin.rotation.x = Math.max(0, -d * 0.5) * r, s.legR.hip.rotation.x = -h * 0.54, s.legR.shin.rotation.x = Math.max(0,
 d * 0.5) * r, s.body.position.y = Math.abs(h) * 0.036 + Math.sin(t * 2.8) * 0.011;
  let f = !!e.mining, p = f || (e.aimHold || 0) > 0;
  s.actionBlend += ((p ? 1 : 0) - s.actionBlend) * Math.min(1, n * 16);
  let x = s.actionBlend;
  if (s.torso.rotation.y = h * 0.06 * (1 - x * 0.7), s.torso.rotation.x = r * 0.06 * l + x * 0.04, s.head.rotation.x = -x * 0.04, s.cutter.visible = f,
 s.carbine.visible = !f, s.armL.rotation.x = -h * 0.44 * (1 - x) - 0.88 * x, s.armL.rotation.y = -0.6 * x, s.armL.rotation.z = -0.14 * x, f) {

    let g = Math.sin(t * 32) * 0.05;
    s.armR.rotation.x = -0.06 + g, s.armR.rotation.y = 0, s.muzzleFlash.visible = false;
  } else {
    let g = e.fireCd > 0 ? Math.min(1, e.fireCd * 5.5) : 0;
    s.armR.rotation.x = 0.22 * (1 - x) - g * 0.24, s.armR.rotation.y = 0.14 * (1 - x), s.carbine.position.z = -g * 0.07, s.muzzleFlash.visible = (e.muzzleTimer || 0) > 0,
 s.muzzleFlash.visible && (s.muzzleFlash.rotation.z = t * 42);
  }
}
function yd(i28) {
  let e = md(i28);
  return e.group.userData = { ...e, visBodyYaw: 0, visAimYaw: 0, yawInit: false }, e.group;
}
function vd(i28, e, t, n = 1 / 60) {
  let s = i28.userData;
  i28.position.set(e.x, 0, e.y);
  let r = e.moveBlend ?? 0, a = r > 0.04 ? e.moveYaw ?? s.visBodyYaw : s.visBodyYaw, o = e.aimYaw ?? a;
  s.yawInit ? (s.visBodyYaw = un(s.visBodyYaw, a, Math.min(1, n * 11)), s.visAimYaw = un(s.visAimYaw, o, Math.min(1, n * 24))) : (s.yawInit = true,
 s.visBodyYaw = a, s.visAimYaw = o), i28.rotation.y = s.visBodyYaw, i28.rotation.x = -r * 0.03 + Math.sin(e.walkPhase * 2) * 0.012 * r, s.turret.rotation.y = Bi(s.visAimYaw - s.visBodyYaw);
  for (let c of s.wheels) c.rotation.x = e.walkPhase * 1.4;
  let l = e.fireCd > 0 ? Math.min(1, e.fireCd * 7.5) : 0;
  s.barrels.position.z = -l * 0.12, s.muzzleFlash.visible = (e.muzzleTimer || 0) > 0, s.muzzleFlash.visible && (s.muzzleFlash.rotation.y = t * 35);
}
function Md(i28) {
  let e = gd(i28);
  return e.group.userData = { ...e, visBodyYaw: 0, visAimYaw: 0, yawInit: false }, e.group;
}
function Sd(i28, e, t, n = 1 / 60) {
  let s = i28.userData;
  i28.position.set(e.x, 0, e.y);
  let r = e.moveBlend ?? 0, a = r > 0.04 ? e.moveYaw ?? s.visBodyYaw : s.visBodyYaw, o = e.aimYaw ?? a;
  s.yawInit ? (s.visBodyYaw = un(s.visBodyYaw, a, Math.min(1, n * 12)), s.visAimYaw = un(s.visAimYaw, o, Math.min(1, n * 26))) : (s.yawInit = true,
 s.visBodyYaw = a, s.visAimYaw = o), i28.rotation.y = s.visBodyYaw, s.pod.position.y = 1.06 + Math.sin(t * 2.8) * 0.03 + Math.abs(Math.sin(e.walkPhase)) * 0.05 * r,
 s.turret.rotation.y = Bi(s.visAimYaw - s.visBodyYaw);
  for (let c of s.legs) {
    let u = e.walkPhase * 0.9 + (c.trip ? Math.PI : 0), h = Math.sin(u) * 0.34 * r, d = Math.max(0, Math.cos(u)) * 0.28 * r;
    c.yawPivot.rotation.y = c.baseYaw + h * c.side, c.liftPivot.rotation.z = d * c.side;
  }
  let l = e.fireCd > 0 ? Math.min(1, e.fireCd * 8) : 0;
  s.barrels.position.z = -l * 0.1, s.muzzleFlash.visible = (e.muzzleTimer || 0) > 0;
}
function bd(i28) {
  let e = new le(), t = new le();
  e.add(t), _(t, y.cyl8, i28.darkSteel, 0, 0, 0, 0.3, 0.14, 0.34, 0, 0, 0, false), _(t, y.box, i28.suitOrange, 0, 0.04, 0, 0.24, 0.08, 0.28,
 0, 0, 0, false), _(t, y.sphere, i28.plasmaCyan, 0, 0.09, 0.04, 0.18, 0.1, 0.18, 0, 0, 0, false);
  let n = _(t, y.sphere, i28.ledAmber, 0, 0.06, -0.18, 0.07, 0.07, 0.07, 0, 0, 0, false), s = [];
  for (let [l, c] of [[-0.26, -0.26], [0.26, -0.26], [-0.26, 0.26], [0.26, 0.26]]) {
    _(t, y.box, i28.midSteel, l * 0.52, 0.01, c * 0.52, 0.32, 0.032, 0.045, 0, Math.atan2(l, c), 0, false), _(t, y.cyl, i28.chrome, l, 0.02,
 c, 0.09, 0.09, 0.09, 0, 0, 0, false), _(t, y.cyl, i28.rotorBlur, l, 0.065, c, 0.28, 8e-3, 0.28, 0, 0, 0, false);
    let u = new le();
    u.position.set(l, 0.07, c), t.add(u), _(u, y.box, i28.lightSteel, 0, 0, 0, 0.27, 0.01, 0.032, 0, 0, 0, false), s.push(u);
  }
  let r = _(t, y.cone, i28.searchlightCone, 0, -0.78, 0, 0.72, 1.45, 0.72, 0, 0, 0, false), a = new le();
  a.position.set(0, -0.18, 0), t.add(a);
  let o = _(t, y.cyl, i28.weldArc, 0, -0.72, 0, 0.065, 1.42, 0.065, 0, 0, 0, false);
  return o.visible = false, e.userData = { body: t, rotors: s, tailLed: n, searchCone: r, cargoAnchor: a, weldBeam: o, heldItemId: "" }, e;
}
function wd(i28, e, t, n) {
  let s = e.userData, r = Math.sin(n * 7.5 + i28.id) * 0.06;
  e.position.set(i28.x, (i28.z || 1.8) + r, i28.y), e.rotation.y = i28.yaw || 0;
  let a = Math.hypot(i28.vx || 0, i28.vy || 0);
  s.body.rotation.x = Math.min(0.28, a * 0.024);
  for (let c = 0; c < s.rotors.length; c++) s.rotors[c].rotation.y = (i28.rotorPhase || 0) * (c % 2 === 0 ? 1 : -1);
  let o = i28.state === "working";
  if (s.weldBeam.visible = o, o) {
    let c = 0.7 + Math.sin(n * 48 + i28.id) * 0.35;
    s.weldBeam.scale.set(0.065 * c, Math.max(0.6, (i28.z || 1.4) - 0.15), 0.065 * c), s.weldBeam.position.y = -s.weldBeam.scale.y * 0.5;
  }
  let l = i28.carryItem || "";
  if (s.heldItemId !== l) {
    for (; s.cargoAnchor.children.length; ) s.cargoAnchor.remove(s.cargoAnchor.children[0]);
    if (s.heldItemId = l, l && $r[l]) {
      let c = zi(l, t);
      c.scale.setScalar(1.25), s.cargoAnchor.add(c);
    }
  }
}
function Td(i28) {
  let e = new le();
  return _(e, y.cyl, i28.hiveCreep, 0, 0.02, 0, 3.1, 0.04, 2.85, 0, 0.3, 0, false), _(e, y.dome, i28.hiveFlesh, 0, 0, 0, 2.35, 1.55, 2.05), _(e,
 y.cone, i28.hiveFlesh, -0.45, 0.78, 0.25, 0.85, 1.15, 0.85, 0.15, 0, 0.18), _(e, y.cone, i28.hiveFlesh, 0.55, 0.68, -0.28, 0.76, 0.98, 0.76,
 -0.12, 0, -0.2), _(e, y.sphere, i28.hiveGlow, -0.48, 1.28, 0.28, 0.32, 0.22, 0.32, 0, 0, 0, false), _(e, y.sphere, i28.hiveGlow, 0.58, 1.12,
 -0.3, 0.28, 0.2, 0.28, 0, 0, 0, false), _(e, y.sphere, i28.acidGlow, 0.12, 0.55, 0.68, 0.38, 0.3, 0.38, 0, 0, 0, false), _(e, y.sphere, i28.hiveGlow,
 -0.68, 0.38, -0.48, 0.34, 0.26, 0.34, 0, 0, 0, false), e;
}
function Ed(i28, e) {
  let t = new le(), n = i28.kind === "spitter", s = i28.tier >= 3 ? e.behemothChitin : n ? e.spitterChitin : e.crawlerChitin, r = i28.tier >= 3 ? e.plasmaCyan : n ? e.acidGlow : e.hiveGlow,
 a = i28.tier >= 3 ? 1.62 : i28.tier >= 2 ? 1.34 : 1;
  _(t, y.cyl, e.aoShadow, 0, 8e-3, 0, 0.72 * a, 0.01, 0.82 * a, 0, 0, 0, false);
  let o = new le();
  t.add(o), _(o, y.sphere, s, 0, 0.28 * a, 0.06 * a, 0.36 * a, 0.28 * a, 0.38 * a);
  let l = _(o, y.sphere, s, 0, 0.32 * a, -0.26 * a, 0.44 * a, 0.34 * a, 0.52 * a);
  _(o, y.sphere, r, 0, 0.4 * a, -0.28 * a, 0.28 * a, 0.22 * a, 0.34 * a, 0, 0, 0, false), _(o, y.octa, s, 0, 0.26 * a, 0.28 * a, 0.28 * a, 0.22 * a,
 0.28 * a), _(o, y.sphere, r, -0.08 * a, 0.3 * a, 0.36 * a, 0.07 * a, 0.07 * a, 0.07 * a, 0, 0, 0, false), _(o, y.sphere, r, 0.08 * a, 0.3 * a,
 0.36 * a, 0.07 * a, 0.07 * a, 0.07 * a, 0, 0, 0, false);
  let c = _(o, y.cone, e.chrome, -0.1 * a, 0.22 * a, 0.42 * a, 0.07 * a, 0.2 * a, 0.07 * a, Math.PI / 2, 0, -0.25), u = _(o, y.cone, e.chrome,
 0.1 * a, 0.22 * a, 0.42 * a, 0.07 * a, 0.2 * a, 0.07 * a, Math.PI / 2, 0, 0.25), h = [], d = [0.16, -0.02, -0.2];
  for (let f = 0; f < 3; f++) for (let p of [-1, 1]) {
    let x = new le();
    x.position.set(p * 0.15 * a, 0.24 * a, d[f] * a), t.add(x), _(x, y.box, e.darkSteel, p * 0.14 * a, 0.06 * a, 0, 0.26 * a, 0.055 * a, 0.055 * a,
 0, 0, p * 0.42), _(x, y.cone, s, p * 0.28 * a, -0.08 * a, 0, 0.06 * a, 0.28 * a, 0.06 * a, 0, 0, p * 0.22 + Math.PI), h.push({ pivot: x, side: p,
 trip: (f + (p > 0 ? 1 : 0)) % 2 });
  }
  return t.userData = { body: o, abdomen: l, jawL: c, jawR: u, legs: h, sc: a }, t;
}
function Ad(i28, e, t = 1 / 60) {
  let n = e.userData, s = i28.phase * 1.45, r = i28.attacking ? 0.18 : 1;
  e.position.set(i28.x, Math.abs(Math.sin(s)) * 0.04 * r, i28.y);
  let a = i28.faceYaw ?? Math.atan2(i28.targetX - i28.x, i28.targetY - i28.y);
  if (n.yawInit ? e.rotation.y = un(e.rotation.y, a, Math.min(1, t * 16)) : (n.yawInit = true, e.rotation.y = a), n?.legs) {
    for (let h of n.legs) {
      let d = s + (h.trip ? Math.PI : 0);
      h.pivot.rotation.y = Math.sin(d) * 0.42 * r * h.side, h.pivot.rotation.z = Math.max(0, Math.cos(d)) * 0.28 * r * h.side;
    }
    let o = 1 + Math.sin(s * 0.8) * 0.08;
    n.abdomen.scale.set(0.44 * n.sc * o, 0.34 * n.sc * o, 0.52 * n.sc);
    let l = Math.max(0, i28.lungeTimer || 0) / 0.24, c = Math.sin(l * Math.PI) * 0.24 * n.sc;
    n.body.position.z = c, n.body.rotation.x = -c * 0.35;
    let u = l > 0.1 ? 0.42 : i28.atkCd > 0.45 ? 0.25 : 0;
    n.jawL.rotation.y = u, n.jawR.rotation.y = -u;
  }
}
function Cd(i28, e, t, n = null) {
  let c = new It(720, 648, { format: qt, type: en }), u = new Hn();
  n && (u.environment = n, u.environmentIntensity = 1.95), u.add(new Ri("#fff8eb", "#5c4e3e", 2));
  let h = new Yn("#fff4de", 3.9);
  h.position.set(-4, 8, 6), u.add(h);
  let d = new Yn("#ffd7a8", 1.9);
  d.position.set(5, 5, 4), u.add(d);
  let f = new Yn("#8ad4ff", 2.5);
  f.position.set(3, 4, -6), u.add(f);
  let p = new Xn(-1, 1, 1, -1, 0.1, 30), x = i28.getRenderTarget(), g = i28.getClearAlpha(), m = i28.getClearColor(new Fe()), S = i28.toneMapping,
 b = i28.getScissorTest();
  i28.toneMapping = Sn, i28.setRenderTarget(c), i28.setScissorTest(false), i28.setClearColor("#000000", 0), i28.clear(), i28.setScissorTest(true);
  let v = { grid: [] }, P = [];
  for (let L of Object.keys($r)) {
    let T = $r[L], w = new le(), U = 0.55, B = 0.12;
    if (T.placeEntity && Bs[T.placeEntity]) {
      let I = Bs[T.placeEntity], W = { t: T.placeEntity, x: 0, y: 0, d: 1, r: T.placeEntity === "silo" ? "rocket_part" : "", status: "working",
 active: true, powerSat: 1, fuelKj: 2500, rocketParts: 16, rocketLaunching: 0, animPhase: 0.6, angle: -0.4, armT: 0.45, held: "", fluid: "water",
 fluidAmt: 100 }, ee = zs(W, e);
      ee.userData.spawnScale = 1, ee.scale.set(1, 1, 1), jc(W, ee, e, v, 1.2, 0.016), w.add(ee);
      let Q = Math.max(I.w, I.h);
      I.kind === "inserter" ? (U = 0.52, B = 0.42) : I.kind === "pole" ? (U = 0.92, B = 0.88) : I.kind === "turret_artillery" ? (U = 1.95, B = 0.85) : I.kind === "roboport" || I.kind === "beacon" ? (U = 1.72,
 B = 0.88) : I.kind === "vehicle" ? (U = T.placeEntity === "spider_mech" ? 1.38 : 1.18, B = T.placeEntity === "spider_mech" ? 0.68 : 0.42) : (U = Q * 0.56 + 0.14,
 B = Q >= 4 ? 1.05 : Q >= 3 ? 0.62 : 0.36);
    } else if (!L.startsWith("sci_") && !["repair_pack", "med_ration", "grenade"].includes(L)) {
      let I = zi(L, e);
      I.scale.setScalar(2.85), w.add(I), U = 0.42, B = 0.18;
    } else continue;
    let V = P.length;
    if (V >= 90) break;
    let H = V % 10, Z = Math.floor(V / 10);
    P.push({ id: L, col: H, row: Z }), u.add(w), p.left = -U, p.right = U, p.top = U, p.bottom = -U, p.position.set(U * 1.35, B + U * 1.45, U * 1.55),
 p.lookAt(0, B, 0), p.updateProjectionMatrix();
    let Y = H * 72, D = Z * 72;
    i28.setViewport(Y, D, 72, 72), i28.setScissor(Y, D, 72, 72), i28.render(u, p), u.remove(w);
  }
  let A = new Uint8Array(720 * 648 * 4);
  i28.readRenderTargetPixels(c, 0, 0, 720, 648, A);
  let R = new Uint8Array(256);
  for (let L = 0; L < 256; L++) {
    let T = L / 255, w = T <= 31308e-7 ? T * 12.92 : 1.055 * Math.pow(T, 1 / 2.2) - 0.055;
    R[L] = Math.max(0, Math.min(255, Math.round(w * 255)));
  }
  for (let { id: L, col: T, row: w } of P) {
    let U = document.createElement("canvas");
    U.width = 72, U.height = 72;
    let B = U.getContext("2d"), V = B.createImageData(72, 72), H = V.data, Z = T * 72, Y = w * 72;
    for (let D = 0; D < 72; D++) {
      let I = Y + (71 - D);
      for (let W = 0; W < 72; W++) {
        let ee = (I * 720 + Z + W) * 4, Q = (D * 72 + W) * 4, Me = A[ee + 3];
        Me > 0 && (H[Q] = R[A[ee]], H[Q + 1] = R[A[ee + 1]], H[Q + 2] = R[A[ee + 2]], H[Q + 3] = Me);
      }
    }
    B.putImageData(V, 0, 0), t.icons[L] = U, t.iconUrls && delete t.iconUrls[L];
  }
  i28.setScissorTest(b), i28.setViewport(0, 0, i28.domElement.width / i28.getPixelRatio(), i28.domElement.height / i28.getPixelRatio()), i28.toneMapping = S,
 i28.setRenderTarget(x), i28.setClearColor(m, g), c.dispose();
}
var Px = 19.2, Ix = 14, th = 480;
var Dd = class {
  constructor(e) {
    this.canvas = e, this.kind = "webgl2", this.atlas = Rx(), this.camX = 80, this.camY = 80, this.zoom = 1, this.targetZoom = 1, this.camYaw = 0,
 this.targetCamYaw = 0, this.camPitch = 1, this.targetCamPitch = 1, this.panOffX = 0, this.panOffY = 0, this.prevPlayerFireCd = 0, this.altMode = true,
 this.showGrid = false, this.showPollution = false, this.showFlow = false, this.camShake = 0, this.launchLookY = 0, this.width = 1280, this.height = 720,
 this.dpr = Math.min(2, window.devicePixelRatio || 1), this.time = 0, this.gpu = new cl({ canvas: e, antialias: false, alpha: false, powerPreference: "high-performance" }),
 e.dataset.renderer = "webgl2", this.gpu.outputColorSpace = Dt, this.gpu.toneMapping = ws, this.gpu.toneMappingExposure = 1.16;
    let t = this.gpu.getContext(), n = t.getExtension("WEBGL_debug_renderer_info"), s = n ? String(t.getParameter(n.UNMASKED_RENDERER_WEBGL)) : "";
    this.software = /swiftshader|llvmpipe|software/i.test(s), this.fullPost = !this.software || !!globalThis.__IRONWORKS_CINEMATIC_3D, this.gpu.shadowMap.enabled = this.fullPost,
 this.gpu.shadowMap.type = oa, this.overlay = document.createElement("canvas"), this.overlay.className = "ironworks-overlay-canvas", this.overlay.setAttribute("aria-hidden",
 "true"), this.overlay.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;", e.parentElement && e.after(this.overlay),
 this.octx = this.overlay.getContext("2d"), this.scene = new Hn(), this.scene.background = new Fe("#14110e"), this.scene.fog = new gr("#1c1814",
 82e-4);
    let r = new Is(this.gpu);
    this.envRT = r.fromScene(new ml(), 0.04), this.scene.environment = this.envRT.texture, this.scene.environmentIntensity = 0.8, r.dispose(),
 this.camera = new Pt(26, 16 / 9, 1, 180), this.raycaster = new Br(), this.groundPlane = new on(new F(0, 1, 0), 0), this.tmpVec = new F(), this.tmpNdc = new oe(),
 this.dummy = new gt(), this.hemiLight = new Ri("#ffeed6", "#3d3124", 0.65), this.scene.add(this.hemiLight), this.sunLight = new Yn("#fff1d6",
 2.55), this.sunLight.castShadow = this.fullPost, this.sunLight.shadow.mapSize.set(this.fullPost ? 2048 : 512, this.fullPost ? 2048 : 512), this.sunLight.shadow.camera.near = 2,
 this.sunLight.shadow.camera.far = 95;
    let a = 22;
    this.sunLight.shadow.camera.left = -a, this.sunLight.shadow.camera.right = a, this.sunLight.shadow.camera.top = a, this.sunLight.shadow.camera.bottom = -a,
 this.sunLight.shadow.bias = -5e-4, this.scene.add(this.sunLight), this.scene.add(this.sunLight.target), this.headlamp = new Fr("#ffebc2", 0,
 17, Math.PI * 0.35, 0.52, 1.15), this.scene.add(this.headlamp), this.scene.add(this.headlamp.target), this.mineLight = new oi("#52e8ff", 0,
 8, 1.4), this.scene.add(this.mineLight), this.pointPool = [];
    let o = this.software && !this.fullPost ? 2 : 8;
    for (let f = 0; f < o; f++) {
      let p = new oi("#ffdca0", 0, 11, 1.5);
      this.scene.add(p), this.pointPool.push(p);
    }
    this.mats = pd(this.gpu, this.software && !this.fullPost), this.soilPBR = sd(this.gpu, this.software && !this.fullPost), this.pavedPBR = rd(this.gpu,
 this.software && !this.fullPost), this.vfxTex = hd(this.gpu), Cd(this.gpu, this.mats, this.atlas, this.envRT.texture), this.worldGroup = new le(),
 this.entityGroup = new le(), this.beltItemGroup = new le(), this.unitGroup = new le(), this.vfxGroup = new le(), this.wireGroup = new le(),
 this.scene.add(this.worldGroup, this.entityGroup, this.beltItemGroup, this.unitGroup, this.vfxGroup, this.wireGroup), this.engineerRig = xd(this.mats),
 this.roverRig = yd(this.mats), this.roverRig.visible = false, this.spiderRig = Md(this.mats), this.spiderRig.visible = false, this.unitGroup.add(this.engineerRig,
 this.roverRig, this.spiderRig), this.droneGroup = new le(), this.droneMeshes = /* @__PURE__ */ new Map(), this.queuedGhostGroup = new le(),
 this.queuedGhostMeshes = /* @__PURE__ */ new Map(), this.ghostMatQueued = new bt({ color: "#3ee8ff", transparent: true, opacity: 0.34, depthWrite: false,
 toneMapped: false }), this.beaconArcGroup = new le(), this.beaconArcMat = new gs({ color: "#5ef2ff", transparent: true, opacity: 0.85 }), this.firePoolGroup = new le(),
 this.scene.add(this.droneGroup, this.queuedGhostGroup, this.beaconArcGroup, this.firePoolGroup), this.builtSeed = -1, this.initialSyncSeed = -1,
 this.terrainMesh = null, this.waterMesh = null, this.pavedMesh = null, this.scatterMeshes = [], this.lastBiomeHash = void 0, this.lastOreHash = -1,
 this.lastPropCount = -1, this.oreMeshes = [], this.propMeshes = [], this.treeCrownData = null, this.entityMeshes = /* @__PURE__ */ new Map(),
 this.hiveMeshes = /* @__PURE__ */ new Map(), this.enemyMeshes = /* @__PURE__ */ new Map(), this.wireMesh = null, this.lastWireHash = -1, this.beltPool = /* @__PURE__ */ new Map(),
 this.flyingItems = [], this.prevMineProg = 0;
    let l = new Ei(0.085, 0), c = new bt({ color: "#ffffff", toneMapped: false });
    this.particleIM = new Tt(l, c, th), this.particleIM.instanceMatrix.setUsage(wc), this.particleIM.frustumCulled = false, this.tmpColor = new Fe("#ffffff");
    for (let f = 0; f < th; f++) this.particleIM.setColorAt(f, this.tmpColor);
    this.vfxGroup.add(this.particleIM), this.particles3D = [], this.smokeSprites = [], this.smokeMatProto = new ps({ map: this.vfxTex.puffTex,
 transparent: true, opacity: 0.42, depthWrite: false }), this.ringMeshes = [], this.mineBeamGroup = new le(), this.mineBeamGroup.visible = false;
    let u = new Ze(new Ht(0.032, 0.045, 1, 8), this.mats.weldArc);
    u.rotation.x = Math.PI / 2, u.position.z = 0.5;
    let h = new Ze(new Ht(0.085, 0.12, 1, 8), new bt({ color: "#ffae38", transparent: true, opacity: 0.42, depthWrite: false, toneMapped: false }));
    h.rotation.x = Math.PI / 2, h.position.z = 0.5;
    let d = new Ze(new vn(0.18, 10, 10), this.mats.moltenCore);
    this.mineBeamGroup.add(u, h), this.mineHitSphere = d, this.mineHitSphere.visible = false, this.vfxGroup.add(this.mineBeamGroup, this.mineHitSphere),
 this.projGroup = new le(), this.vfxGroup.add(this.projGroup), this.ghostGroup = new le(), this.ghostGroup.visible = false, this.ghostKey = "",
 this.ghostMatOk = new bt({ color: "#52ff7a", transparent: true, opacity: 0.46, depthWrite: false, toneMapped: false }), this.ghostMatBad = new bt({
 color: "#ff4238", transparent: true, opacity: 0.46, depthWrite: false, toneMapped: false }), this.scene.add(this.ghostGroup), this.composer = null,
 this.bloomPass = null, this.fxaaPass = null, this.fullPost && (this.composer = new dl(this.gpu), this.composer.addPass(new fl(this.scene, this.camera)),
 this.bloomPass = new Ns(new oe(this.width, this.height), 0.5, 0.42, 1.18), this.composer.addPass(this.bloomPass), this.composer.addPass(new pl()),
 this.fxaaPass = new Us(id), this.composer.addPass(this.fxaaPass)), this.mapCanvas = document.createElement("canvas"), this.mapCanvas.width = Ye,
 this.mapCanvas.height = Ye, this.mapCtx = this.mapCanvas.getContext("2d"), this.mapImg = this.mapCtx.createImageData(Ye, Ye), this.mapDirtyTick = -999,
 this.orePatchLabels = [], this.resize();
  }
  resize() {
    this.dpr = this.software ? 1 : Math.min(2, window.devicePixelRatio || 1);
    let e = this.canvas.getBoundingClientRect();
    this.width = Math.max(320, Math.round(e.width || window.innerWidth)), this.height = Math.max(240, Math.round(e.height || window.innerHeight)),
 this.gpu.setPixelRatio(this.dpr), this.gpu.setSize(this.width, this.height, false), this.overlay.width = Math.round(this.width * this.dpr),
 this.overlay.height = Math.round(this.height * this.dpr), this.camera.aspect = this.width / this.height, this.camera.updateProjectionMatrix(),
 this.composer && (this.composer.setPixelRatio(this.dpr), this.composer.setSize(this.width, this.height), this.fxaaPass && this.fxaaPass.material.uniforms.resolution.value.set(1 / (this.width * this.dpr),
 1 / (this.height * this.dpr)));
  }
  orbitBy(e) {
    this.targetCamYaw += e;
  }
  snapOrbitStep(e = 1) {
    let t = Math.PI / 4, n = Math.round(this.targetCamYaw / t) * t;
    this.targetCamYaw = n + (e >= 0 ? t : -t);
  }
  tiltBy(e) {
    this.targetCamPitch = Math.max(0.72, Math.min(1.28, this.targetCamPitch + e));
  }
  panByScreen(e, t) {
    let n = 24 / Math.max(0.45, this.zoom) / Math.max(320, this.width), s = -e * n, r = -t * n, a = Math.cos(this.camYaw), o = Math.sin(this.camYaw);
    this.panOffX = Math.max(-18, Math.min(18, this.panOffX + s * a + r * o)), this.panOffY = Math.max(-18, Math.min(18, this.panOffY - s * o + r * a));
  }
  zoomAtScreen(e, t = null, n = null) {
    let s = this.targetZoom, r = Math.max(0.45, Math.min(2.4, s * e));
    if (t != null && n != null && Math.abs(r - s) > 1e-3) {
      let a = this.screenToWorld(t, n), o = (1 - s / r) * 0.35;
      this.panOffX = Math.max(-14, Math.min(14, this.panOffX + (a.wx - this.camX) * o)), this.panOffY = Math.max(-14, Math.min(14, this.panOffY + (a.wy - this.camY) * o));
    }
    this.targetZoom = r;
  }
  resetCamera() {
    this.camYaw = Bi(this.camYaw), this.targetCamYaw = 0, this.targetCamPitch = 1, this.targetZoom = 1, this.panOffX = 0, this.panOffY = 0;
  }
  updateCameraTransform() {
    let e = 1 / Math.max(0.38, this.zoom), t = this.zoom >= 1 ? 1 - Math.min(0.22, (this.zoom - 1) * 0.16) : 1 + (1 - this.zoom) * 0.22, n = this.camPitch * t,
 s = Px * e * n, r = Ix * e * (2 - Math.min(1.32, n)), a = this.camShake > 2e-3 ? Math.sin(this.time * 53) * this.camShake : 0, o = this.camShake > 2e-3 ? Math.cos(this.time * 47) * this.camShake : 0;
    this.camera.position.set(this.camX + Math.sin(this.camYaw) * r + a, s, this.camY + Math.cos(this.camYaw) * r + o), this.camera.lookAt(this.camX + a * 0.5,
 this.launchLookY, this.camY + o * 0.5), this.camera.updateMatrixWorld();
  }
  screenToWorld(e, t) {
    this.updateCameraTransform(), this.tmpNdc.set(e / this.width * 2 - 1, -(t / this.height) * 2 + 1), this.raycaster.setFromCamera(this.tmpNdc,
 this.camera);
    let n = this.raycaster.ray.intersectPlane(this.groundPlane, this.tmpVec);
    return n ? { wx: n.x, wy: n.z } : { wx: this.camX, wy: this.camY };
  }
  worldToScreen(e, t, n = 0) {
    return this.tmpVec.set(e, n, t).project(this.camera), { sx: (this.tmpVec.x * 0.5 + 0.5) * this.width, sy: (-this.tmpVec.y * 0.5 + 0.5) * this.height };
  }
  buildStaticWorld(e) {
    let t = e.world;
    for (this.builtSeed = t.seed; this.worldGroup.children.length; ) this.worldGroup.children.pop().geometry?.dispose?.();
    this.oreMeshes.length = 0, this.propMeshes.length = 0, this.scatterMeshes.length = 0, this.treeCrownData = null, this.lastOreHash = -1, this.lastPropCount = -1,
 this.computeOrePatchLabels(t);
    let n = new Wn(Ye, Ye, Ye, Ye);
    n.rotateX(-Math.PI / 2), n.translate(Ye / 2, 0, Ye / 2);
    let s = n.attributes.position, r = s.count, a = new Float32Array(r * 3), o = (x) => {
      let g = new Fe(x);
      return [g.r, g.g, g.b];
    }, l = { [dt.WATER]: o("#133242"), [dt.SAND]: o("#99805b"), [dt.STEPPE]: o("#7b6043"), [dt.DESERT]: o("#8c5b3d"), [dt.GRASS]: o("#4d5d34"),
 [dt.GRAVEL]: o("#5a574f"), [dt.PAVED]: o("#66625b") }, c = { [Vs]: o("#2c3e50"), [vl]: o("#5e2b16"), [Kr]: o("#14151a"), [Hs]: o("#78705c"),
 [ki]: o("#120c18") }, u = o("#246275"), h = Ye + 1;
    for (let x = 0; x < h; x++) for (let g = 0; g < h; g++) {
      let m = x * h + g, S = 0, b = 0, v = 0, P = 0, A = 0, R = 0;
      for (let V = -1; V <= 0; V++) for (let H = -1; H <= 0; H++) {
        let Z = g + H, Y = x + V;
        if (Vi(Z, Y)) {
          let D = hi(Z, Y), I = t.biome[D], W = l[I] || l[dt.STEPPE], ee = t.oreType[D];
          if (ee && t.oreAmount[D] > 0 && I !== dt.WATER && c[ee]) {
            let Q = c[ee];
            W = [W[0] * 0.35 + Q[0] * 0.65, W[1] * 0.35 + Q[1] * 0.65, W[2] * 0.35 + Q[2] * 0.65], A += 0.022;
          }
          S += W[0], b += W[1], v += W[2], I === dt.WATER && P++, R++;
        }
      }
      S /= R, b /= R, v /= R;
      let L = g - 83.2, T = x - 79.8, w = Math.hypot(L * 0.75, T), U = 0;
      if (w < 3.4 && P === 0) {
        let V = Math.max(0, 1 - w / 3.4);
        S *= 1 - V * 0.62, b *= 1 - V * 0.64, v *= 1 - V * 0.6, U = w < 1.8 ? -0.07 * (1 - w / 1.8) : 0.045 * Math.sin(V * Math.PI);
      }
      let B = 0;
      if (P === R) B = -0.44;
      else if (P > 0) {
        let V = P / R;
        B = -0.15 - 0.25 * V, S = S * (1 - V * 0.45) + u[0] * (V * 0.45), b = b * (1 - V * 0.45) + u[1] * (V * 0.45), v = v * (1 - V * 0.45) + u[2] * (V * 0.45);
      } else B = Math.sin(g * 0.33 + x * 0.27) * 0.026 + Math.cos(g * 0.14 - x * 0.19) * 0.022 + A + U;
      s.setY(m, B), a[m * 3] = S, a[m * 3 + 1] = b, a[m * 3 + 2] = v;
    }
    n.setAttribute("color", new Lt(a, 3)), n.computeVertexNormals();
    let d = new $e({ vertexColors: true, map: this.soilPBR.map, bumpMap: this.soilPBR.bumpMap, bumpScale: 0.068, roughnessMap: this.soilPBR.roughnessMap,
 roughness: 0.9, metalness: 0.05 });
    this.terrainMesh = new Ze(n, d), this.terrainMesh.receiveShadow = true, this.worldGroup.add(this.terrainMesh);
    let f = new Wn(Ye, Ye);
    f.rotateX(-Math.PI / 2), f.translate(Ye / 2, -0.085, Ye / 2);
    let p = new $e({ color: "#226d8c", map: this.vfxTex.waterMap, bumpMap: this.vfxTex.waterBump, bumpScale: 0.06, roughness: 0.1, metalness: 0.56 });
    this.waterMesh = new Ze(f, p), this.waterMesh.receiveShadow = true, this.worldGroup.add(this.waterMesh), this.buildAmbientGroundScatter(e);
  }
  buildAmbientGroundScatter(e) {
    let t = e.world, n = [], s = [];
    for (let r = 2; r < Ye - 2; r++) for (let a = 2; a < Ye - 2; a++) {
      let o = hi(a, r), l = t.biome[o];
      if (l === dt.WATER || l === dt.PAVED || t.oreType[o] !== eh && t.oreAmount[o] > 0 || e.grid[o]) continue;
      let c = (a * 73856093 ^ r * 19349663 ^ t.seed) >>> 0;
      (c & 7) === 0 ? n.push({ x: a + 0.2 + (c >> 4 & 15) / 25, z: r + 0.2 + (c >> 8 & 15) / 25, r: (c & 31) * 0.2, s: 0.65 + (c >> 3 & 7) * 0.09 }) : (c & 15) === 3 && (l === dt.GRASS || l === dt.STEPPE) && s.push({
 x: a + 0.2 + (c >> 5 & 15) / 25, z: r + 0.2 + (c >> 9 & 15) / 25, r: (c & 31) * 0.2, s: 0.7 + (c >> 4 & 7) * 0.08 });
    }
    if (n.length) {
      let r = new ni(0.11, 0), a = new Tt(r, this.mats.pebbleMat, n.length);
      a.receiveShadow = true, n.forEach((o, l) => {
        this.dummy.position.set(o.x, 0.03, o.z), this.dummy.rotation.set(o.r * 0.3, o.r, 0), this.dummy.scale.set(o.s * 1.3, o.s * 0.55, o.s),
 this.dummy.updateMatrix(), a.setMatrixAt(l, this.dummy.matrix);
      }), a.instanceMatrix.needsUpdate = true, this.scatterMeshes.push(a), this.worldGroup.add(a);
    }
    if (s.length) {
      let r = new An(0.14, 0.26, 5), a = new Tt(r, this.mats.scrubMat, s.length * 2);
      a.receiveShadow = true;
      let o = 0;
      for (let l of s) for (let [c, u, h] of [[-0.05, 0.03, 0.22], [0.06, -0.04, -0.24]]) this.dummy.position.set(l.x + c, 0.11 * l.s, l.z + u),
 this.dummy.rotation.set(h * 0.5, l.r, h), this.dummy.scale.setScalar(l.s), this.dummy.updateMatrix(), a.setMatrixAt(o++, this.dummy.matrix);
      a.instanceMatrix.needsUpdate = true, this.scatterMeshes.push(a), this.worldGroup.add(a);
    }
  }
  computeOrePatchLabels(e) {
    this.orePatchLabels = [];
    let t = new Uint8Array(Ye * Ye);
    for (let n = 2; n < Ye - 2; n++) for (let s = 2; s < Ye - 2; s++) {
      let r = hi(s, n), a = e.oreType[r];
      if (!a || t[r] || e.oreAmount[r] <= 0 || e.biome[r] === dt.WATER) continue;
      let o = 0, l = 0, c = 0, u = 0, h = [r];
      for (t[r] = 1; h.length; ) {
        let d = h.pop(), f = d % Ye, p = Math.floor(d / Ye);
        o += f, l += p, c++, u += e.oreAmount[d];
        for (let [x, g] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-2, 0], [2, 0], [0, -2], [0, 2]]) {
          let m = f + x, S = p + g;
          if (!Vi(m, S)) continue;
          let b = hi(m, S);
          !t[b] && e.oreType[b] === a && e.oreAmount[b] > 0 && (t[b] = 1, h.push(b));
        }
      }
      (c >= 4 || a === ki) && this.orePatchLabels.push({ ot: a, x: o / c + 0.5, y: l / c + 0.5, totalAmt: u });
    }
  }
  syncWorldInstancedLayers(e) {
    let t = e.world, n = 0;
    for (let a = 0; a < t.biome.length; a += 3) n = n * 31 + t.biome[a] | 0;
    if (this.lastBiomeHash !== n) {
      let a = this.lastBiomeHash;
      this.lastBiomeHash = n, a !== void 0 && this.buildStaticWorld(e), this.pavedMesh && (this.worldGroup.remove(this.pavedMesh), this.pavedMesh.geometry.dispose(),
 this.pavedMesh = null);
      let o = [];
      for (let l = 0; l < t.biome.length; l++) t.biome[l] === dt.PAVED && o.push(l);
      if (o.length > 0) {
        let l = new Yt(0.99, 0.065, 0.99), c = new $e({ map: this.pavedPBR.map, bumpMap: this.pavedPBR.bumpMap, bumpScale: 0.038, roughnessMap: this.pavedPBR.roughnessMap,
 roughness: 0.68, metalness: 0.28 }), u = new Tt(l, c, o.length);
        u.receiveShadow = true, o.forEach((h, d) => {
          this.dummy.position.set(h % Ye + 0.5, 0.028, Math.floor(h / Ye) + 0.5), this.dummy.rotation.set(0, 0, 0), this.dummy.scale.set(1, 1,
 1), this.dummy.updateMatrix(), u.setMatrixAt(d, this.dummy.matrix);
        }), u.instanceMatrix.needsUpdate = true, this.pavedMesh = u, this.worldGroup.add(u);
      }
    }
    let s = 0;
    for (let a = 0; a < t.oreType.length; a++) t.oreType[a] !== eh && t.oreAmount[a] > 0 && t.biome[a] !== dt.WATER && s++;
    if (s !== this.lastOreHash) {
      this.lastOreHash = s;
      for (let h of this.oreMeshes) this.worldGroup.remove(h), h.geometry.dispose();
      this.oreMeshes.length = 0;
      let a = { [Vs]: [], [vl]: [], [Kr]: [], [Hs]: [], [ki]: [] };
      for (let h = 0; h < t.oreType.length; h++) {
        let d = t.oreType[h];
        d !== eh && t.oreAmount[h] > 0 && t.biome[h] !== dt.WATER && a[d]?.push(h);
      }
      let o = new An(0.18, 0.42, 6);
      o.translate(0, 0.14, 0);
      let l = new Ss(0.21, 1), c = l.attributes.position;
      for (let h = 0; h < c.count; h++) {
        let d = c.getX(h), f = c.getY(h), p = c.getZ(h), x = 0.76 + 0.38 * Math.abs(Math.sin(d * 12.3 + f * 8.1 + p * 14.7));
        c.setXYZ(h, d * x, Math.max(-0.04, f * x * 0.76), p * x);
      }
      l.computeVertexNormals();
      let u = { [Vs]: this.mats.oreIron, [vl]: this.mats.oreCopper, [Kr]: this.mats.oreCoal, [Hs]: this.mats.oreStone };
      for (let h of [Vs, vl, Kr, Hs]) {
        let d = a[h];
        if (!d.length) continue;
        let f = new Tt(l.clone(), u[h], d.length * 4), p = new Tt(o.clone(), u[h], d.length * 2);
        f.castShadow = p.castShadow = this.fullPost, f.receiveShadow = p.receiveShadow = true;
        let x = 0, g = 0;
        for (let m of d) {
          let S = m % Ye, b = Math.floor(m / Ye), v = Math.max(0.38, Math.min(1.15, t.oreAmount[m] / Math.max(1, t.oreBaseAmount[m])));
          for (let P = 0; P < 4; P++) {
            let A = P * 1.57 + m % 11 * 0.55, R = 0.16 + P % 2 * 0.13, L = (0.72 + (m + P) % 4 * 0.16) * v;
            this.dummy.position.set(S + 0.5 + Math.cos(A) * R, 0.06 * L, b + 0.5 + Math.sin(A) * R), this.dummy.rotation.set(A * 0.35, A, P * 0.3),
 this.dummy.scale.set(L * 1.18, L * 0.8, L), this.dummy.updateMatrix(), f.setMatrixAt(x++, this.dummy.matrix);
          }
          for (let P = 0; P < 2; P++) {
            let A = P * 3.1 + m % 7 * 0.8, R = (0.78 + P * 0.22) * v;
            this.dummy.position.set(S + 0.5 + (P - 0.5) * 0.18, 0.02, b + 0.5 + Math.sin(A) * 0.14), this.dummy.rotation.set(P ? 0.24 : -0.2,
 A, P ? -0.18 : 0.22), this.dummy.scale.set(R, R * (h === Kr || h === Hs ? 0.72 : 1.12), R), this.dummy.updateMatrix(), p.setMatrixAt(g++, this.dummy.matrix);
          }
        }
        f.instanceMatrix.needsUpdate = p.instanceMatrix.needsUpdate = true, this.oreMeshes.push(f, p), this.worldGroup.add(f, p);
      }
      if (a[ki].length) {
        let h = new Ht(0.62, 0.7, 0.05, 18), d = new ln(0.64, 0.08, 8, 18);
        d.rotateX(Math.PI / 2);
        let f = new Tt(h, this.mats.crudeTar, a[ki].length), p = new Tt(d, this.mats.pebbleMat, a[ki].length);
        a[ki].forEach((x, g) => {
          let m = x % Ye + 0.5, S = Math.floor(x / Ye) + 0.5;
          this.dummy.position.set(m, 0.026, S), this.dummy.rotation.set(0, x * 0.5, 0), this.dummy.scale.set(1.16, 1, 0.94), this.dummy.updateMatrix(),
 f.setMatrixAt(g, this.dummy.matrix), p.setMatrixAt(g, this.dummy.matrix);
        }), f.instanceMatrix.needsUpdate = p.instanceMatrix.needsUpdate = true, this.oreMeshes.push(f, p), this.worldGroup.add(f, p);
      }
    }
    let r = 0;
    for (let a = 0; a < t.propType.length; a++) t.propType[a] !== 0 && r++;
    if (r !== this.lastPropCount) {
      this.lastPropCount = r;
      for (let l of this.propMeshes) this.worldGroup.remove(l), l.geometry.dispose();
      this.propMeshes.length = 0, this.treeCrownData = null;
      let a = [], o = [];
      for (let l = 0; l < t.propType.length; l++) t.propType[l] === Pd ? a.push(l) : t.propType[l] === Ex && o.push(l);
      if (a.length) {
        let l = new Ht(0.08, 0.17, 0.92, 7), c = new ni(0.48, 1), u = new Tt(l, this.mats.bark, a.length), h = new Tt(c, this.mats.foliage1,
 a.length), d = new Tt(c.clone(), this.mats.foliage2, a.length), f = new Tt(c.clone(), this.mats.foliage3, a.length);
        u.castShadow = h.castShadow = d.castShadow = f.castShadow = this.fullPost, h.receiveShadow = d.receiveShadow = f.receiveShadow = true,
 a.forEach((p, x) => {
          let g = p % Ye + 0.5, m = Math.floor(p / Ye) + 0.5, S = 0.84 + t.variant[p] % 4 * 0.13;
          this.dummy.position.set(g, 0.44 * S, m), this.dummy.rotation.set(0.04, p * 0.7, -0.03), this.dummy.scale.setScalar(S), this.dummy.updateMatrix(),
 u.setMatrixAt(x, this.dummy.matrix), this.dummy.position.set(g - 0.1, 0.96 * S, m + 0.06), this.dummy.scale.set(S * 1.12, S * 0.82, S * 1.08),
 this.dummy.updateMatrix(), h.setMatrixAt(x, this.dummy.matrix), this.dummy.position.set(g + 0.16, 1.24 * S, m - 0.1), this.dummy.scale.set(S * 0.84,
 S * 0.74, S * 0.84), this.dummy.updateMatrix(), d.setMatrixAt(x, this.dummy.matrix), this.dummy.position.set(g - 0.04, 1.46 * S, m - 0.02),
 this.dummy.scale.set(S * 0.58, S * 0.56, S * 0.58), this.dummy.updateMatrix(), f.setMatrixAt(x, this.dummy.matrix);
        }), u.instanceMatrix.needsUpdate = h.instanceMatrix.needsUpdate = d.instanceMatrix.needsUpdate = f.instanceMatrix.needsUpdate = true,
 this.propMeshes.push(u, h, d, f), this.treeCrownData = { crowns3: f, trees: a, world: t }, this.worldGroup.add(u, h, d, f);
      }
      if (o.length) {
        let l = new Ss(0.46, 1), c = l.attributes.position;
        for (let h = 0; h < c.count; h++) {
          let d = c.getX(h), f = c.getY(h), p = c.getZ(h), x = 0.8 + 0.3 * Math.abs(Math.cos(d * 7.1 + f * 5.3 + p * 9.7));
          c.setXYZ(h, d * x, Math.max(-0.1, f * x * 0.78), p * x);
        }
        l.computeVertexNormals();
        let u = new Tt(l, this.mats.boulder, o.length);
        u.castShadow = this.fullPost, u.receiveShadow = true, o.forEach((h, d) => {
          this.dummy.position.set(h % Ye + 0.5, 0.24, Math.floor(h / Ye) + 0.5), this.dummy.rotation.set(h * 0.2, h * 0.9, 0), this.dummy.scale.set(1.15,
 0.82, 0.98), this.dummy.updateMatrix(), u.setMatrixAt(d, this.dummy.matrix);
        }), u.instanceMatrix.needsUpdate = true, this.propMeshes.push(u), this.worldGroup.add(u);
      }
    }
  }
  emitParticle3D(e, t, n, s, r, a, o, l = 1, c = 0.5, u = 11) {
    this.particles3D.length >= th || (this.tmpColor.set(o), this.particles3D.push({ x: e, y: t, z: n, vx: s, vy: r, vz: a, life: c, maxLife: c,
 size: l, r: this.tmpColor.r, g: this.tmpColor.g, b: this.tmpColor.b, grav: u }));
  }
  spawnSparkBurst(e, t, n, s = 8, r = "#ffcb52", a = 3.6) {
    let o = this.software && !this.fullPost ? Math.ceil(s * 0.4) : s;
    for (let l = 0; l < o; l++) {
      let c = Math.random() * Math.PI * 2, u = (0.4 + Math.random() * 0.8) * a;
      this.emitParticle3D(e, t, n, Math.cos(c) * u, 1.8 + Math.random() * 3.2, Math.sin(c) * u, r, 0.55 + Math.random() * 0.5, 0.32 + Math.random() * 0.26,
 13.5);
    }
  }
  spawnShockwaveRing(e, t, n = 4.5, s = "#ffaa38") {
    let r = new Wn(1, 1);
    r.rotateX(-Math.PI / 2);
    let a = new bt({ map: this.vfxTex.ringTex, color: s, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false }), o = new Ze(r,
 a);
    o.position.set(e, 0.06, t), this.vfxGroup.add(o), this.ringMeshes.push({ mesh: o, life: 0.42, maxLife: 0.42, maxScale: n });
  }
  spawnHarvestArc(e, t, n) {
    if (this.flyingItems.length > 18 || !yl[e]) return;
    let s = zi(e, this.mats);
    s.scale.setScalar(1.35), s.position.set(t, 0.35, n), this.vfxGroup.add(s), this.flyingItems.push({ mesh: s, x0: t, z0: n, t: 0, dur: 0.34 });
  }
  syncEntitiesAndUnits(e, t) {
    let n = this.initialSyncSeed !== e.world.seed;
    n && (this.initialSyncSeed = e.world.seed);
    for (let [D, I] of [[1, 1.875], [2, 3.75], [3, 5.625]]) this.mats.beltTreads[D].map.offset.y -= I * t * 0.5, this.mats.beltTreads[D].bumpMap.offset.y = this.mats.beltTreads[D].map.offset.y;
    this.vfxTex.waterBump.offset.x += t * 0.045, this.vfxTex.waterBump.offset.y += t * 0.028, this.vfxTex.waterMap.offset.x -= t * 0.022, this.vfxTex.waterMap.offset.y += t * 0.018;
    let s = 26 / Math.max(0.42, this.zoom), r = s, a = s, o = this.camX - r, l = this.camX + r, c = this.camY - a, u = this.camY + a;
    if (this.treeCrownData && (!this.software || this.fullPost)) {
      let { crowns3: D, trees: I, world: W } = this.treeCrownData, ee = false;
      for (let Q = 0; Q < I.length; Q++) {
        let Me = I[Q], Ue = Me % Ye + 0.5, ke = Math.floor(Me / Ye) + 0.5;
        if (Ue < o || Ue > l || ke < c || ke > u) continue;
        let Ae = 0.84 + W.variant[Me] % 4 * 0.13, J = Math.sin(this.time * 2.2 + Ue * 0.4 + ke * 0.3) * 0.065;
        this.dummy.position.set(Ue - 0.04 + J, 1.46 * Ae, ke - 0.02 + J * 0.5), this.dummy.rotation.set(0, Me * 0.7, -J * 0.8), this.dummy.scale.set(Ae * 0.58,
 Ae * 0.56, Ae * 0.58), this.dummy.updateMatrix(), D.setMatrixAt(Q, this.dummy.matrix), ee = true;
      }
      ee && (D.instanceMatrix.needsUpdate = true);
    }
    let h = /* @__PURE__ */ new Set(), d = [], f = [], p = e.player.mining?.kind === "entity" ? e.player.mining.targetId : 0;
    for (let D of e.entities) {
      h.add(D.id);
      let I = this.entityMeshes.get(D.id), { w: W, h: ee } = Pn(D.t, D.d);
      I && I.userData.type !== D.t && (this.entityGroup.remove(I), I = null), I || (I = zs(D, this.mats), n || e.tick <= 2 ? (I.userData.spawnScale = 1,
 I.scale.set(1, 1, 1)) : (I.scale.setScalar(0.05), this.spawnSparkBurst(D.x + W / 2, 0.35, D.y + ee / 2, 10, "#78eeff", 3.4)), this.entityMeshes.set(D.id,
 I), this.entityGroup.add(I));
      let Q = D.x + W / 2, Me = D.y + ee / 2, Ue = D.id === p ? Math.sin(this.time * 55) * 0.045 : 0;
      I.position.set(Q + Ue, 0, Me);
      let ke = Q + W >= o && Q - W <= l && Me + ee >= c && Me - ee <= u;
      if (I.visible = ke, !ke) continue;
      jc(D, I, this.mats, e, this.time, t);
      let Ae = zt[D.t].kind;
      (Ae === "belt" || Ae === "ug_belt") && d.push(D), D.active && (Ae === "lamp" || Ae === "furnace" || Ae === "boiler" || Ae === "lab" || Ae === "refinery") && f.push({
 e: D, kd: Ae, cx: Q, cz: Me }), D.active && Math.random() < (this.software && !this.fullPost ? 0.04 : 0.18) && (Ae === "drill" ? this.emitParticle3D(Q + (Math.random() - 0.5) * 0.9,
 0.16, Me + (Math.random() - 0.5) * 0.9, (Math.random() - 0.5) * 2.8, 1.8 + Math.random() * 2.2, (Math.random() - 0.5) * 2.8, "#ffbe45", 0.55,
 0.3, 12) : Ae === "assembler" && this.emitParticle3D(Q + 0.15, 0.96, Me + 0.1, (Math.random() - 0.5) * 3.2, 1.4 + Math.random() * 2.4, (Math.random() - 0.5) * 3.2,
 Math.random() > 0.4 ? "#6ef2ff" : "#ffd25a", 0.48, 0.25, 11));
    }
    for (let [D, I] of this.entityMeshes) h.has(D) || (this.spawnSparkBurst(I.position.x, 0.35, I.position.z, 8, "#ffaa44", 3), this.entityGroup.remove(I),
 this.entityMeshes.delete(D));
    for (let D of this.beltPool.values()) D.used = 0;
    for (let D of d) {
      let I = D.x + 0.5, W = D.y + 0.5, ee = D.d & 3, Q = ks[ee], Me = Gs[ee], Ue = -Me, ke = Q, Ae = zt[D.t].kind === "belt" ? this.entityMeshes.get(D.id)?.userData?.curve || Qc(e,
 D) : "straight";
      for (let J = 0; J < 2; J++) {
        let ie = J === 0 ? -0.19 : 0.19;
        for (let ye of D.lanes[J]) {
          let Se = this.beltPool.get(ye.item);
          Se || (Se = { meshes: [], used: 0 }, this.beltPool.set(ye.item, Se));
          let ge = Se.meshes[Se.used];
          if (ge || (ge = zi(ye.item, this.mats), Se.meshes.push(ge), this.beltItemGroup.add(ge)), Se.used++, Ae === "from_left") {
            let Oe = J === 0 ? 0.31 : 0.69, je = ye.pos * (Math.PI * 0.5), N = -0.5 + Oe * Math.sin(je), se = -0.5 + Oe * Math.cos(je);
            ge.position.set(I + Ue * N - Q * se, 0.125, W + ke * N - Me * se), ge.rotation.y = -ee * (Math.PI / 2) - (Math.PI * 0.5 - je);
          } else if (Ae === "from_right") {
            let Oe = J === 0 ? 0.69 : 0.31, je = ye.pos * (Math.PI * 0.5), N = 0.5 - Oe * Math.sin(je), se = -0.5 + Oe * Math.cos(je);
            ge.position.set(I + Ue * N - Q * se, 0.125, W + ke * N - Me * se), ge.rotation.y = -ee * (Math.PI / 2) + (Math.PI * 0.5 - je);
          } else {
            let Oe = ye.pos - 0.5;
            ge.position.set(I + Q * Oe + Ue * ie, 0.125, W + Me * Oe + ke * ie), ge.rotation.y = -ee * (Math.PI / 2);
          }
          ge.visible = true;
        }
      }
    }
    for (let D of this.beltPool.values()) for (let I = D.used; I < D.meshes.length; I++) D.meshes[I].visible = false;
    let x = e.wires.length;
    for (let [D, I] of e.wires) x = x * 31 + D.id * 7 + I.id | 0;
    if (this.lastWireHash !== x && (this.lastWireHash = x, this.wireMesh && (this.wireGroup.remove(this.wireMesh), this.wireMesh.geometry.dispose(),
 this.wireMesh = null), e.wires.length > 0)) {
      let W = e.wires.length * 6 * 2, ee = new Ht(0.022, 0.022, 1, 6), Q = new Tt(ee, this.mats.copper, W);
      Q.castShadow = this.fullPost;
      let Me = new F(0, 1, 0), Ue = new F(), ke = new F(), Ae = new F(), J = new F(), ie = new _n(), ye = new F(), Se = 0;
      for (let [ge, Oe] of e.wires) {
        let je = zt[ge.t], N = zt[Oe.t], se = ge.x + je.w / 2, ne = ge.y + je.h / 2, j = ge.t === "pole_steel" ? 2.06 : ge.t === "substation" ? 1.8 : 1.76,
 te = Oe.x + N.w / 2, xe = Oe.y + N.h / 2, ce = Oe.t === "pole_steel" ? 2.06 : Oe.t === "substation" ? 1.8 : 1.76, me = te - se, Ve = xe - ne,
 He = Math.hypot(me, Ve) || 1, C = -Ve / He * 0.25, M = me / He * 0.25;
        for (let G of [-1, 1]) {
          let $ = C * G, ae = M * G;
          for (let K = 0; K < 6; K++) {
            let Ce = K / 6, fe = (K + 1) / 6, Pe = Math.sin(Ce * Math.PI) * 0.3, Ie = Math.sin(fe * Math.PI) * 0.3;
            Ue.set(se + $ + me * Ce, j + (ce - j) * Ce - Pe, ne + ae + Ve * Ce), ke.set(se + $ + me * fe, j + (ce - j) * fe - Ie, ne + ae + Ve * fe),
 Ae.subVectors(ke, Ue);
            let he = Ae.length();
            J.addVectors(Ue, ke).multiplyScalar(0.5), ie.setFromUnitVectors(Me, Ae.normalize()), ye.set(1, he, 1), this.dummy.matrix.compose(J,
 ie, ye), Q.setMatrixAt(Se++, this.dummy.matrix);
          }
        }
      }
      Q.count = Se, Q.instanceMatrix.needsUpdate = true, this.wireMesh = Q, this.wireGroup.add(Q);
    }
    let g = e.player;
    this.engineerRig.visible = !g.vehicle, this.roverRig.visible = g.vehicle === "rover", this.spiderRig.visible = g.vehicle === "spider_mech";
    let m = g.aimYaw ?? 0;
    g.vehicle === "rover" ? (vd(this.roverRig, g, this.time, t), m = this.roverRig.userData.visAimYaw ?? m) : g.vehicle === "spider_mech" ? (Sd(this.spiderRig,
 g, this.time, t), m = this.spiderRig.userData.visAimYaw ?? m) : (_d(this.engineerRig, g, this.time, t), m = this.engineerRig.userData.visAimYaw ?? m),
 this.ghostMatQueued.opacity = 0.28 + Math.sin(this.time * 5.2) * 0.11;
    let S = /* @__PURE__ */ new Set();
    if (e.ghosts?.length) for (let D of e.ghosts) {
      S.add(D.id);
      let I = this.queuedGhostMeshes.get(D.id), { w: W, h: ee } = Pn(D.t, D.d);
      I || (I = zs({ t: D.t, x: 0, y: 0, d: D.d, r: D.r || "" }, this.mats), I.userData.spawnScale = 1, I.scale.set(1, 1, 1), I.traverse((Q) => {

        Q.isMesh && (Q.material = this.ghostMatQueued, Q.castShadow = false, Q.receiveShadow = false);
      }), this.queuedGhostMeshes.set(D.id, I), this.queuedGhostGroup.add(I)), I.position.set(D.x + W / 2, 0.025, D.y + ee / 2), I.visible = Math.abs(D.x - this.camX) < r + 3 && Math.abs(D.y - this.camY) < a + 3;
    }
    for (let [D, I] of this.queuedGhostMeshes) S.has(D) || (this.queuedGhostGroup.remove(I), this.queuedGhostMeshes.delete(D));
    let b = /* @__PURE__ */ new Set();
    if (e.drones?.length) for (let D of e.drones) {
      b.add(D.id);
      let I = this.droneMeshes.get(D.id);
      I || (I = bd(this.mats), this.droneMeshes.set(D.id, I), this.droneGroup.add(I)), wd(D, I, this.mats, this.time), I.visible = Math.abs(D.x - this.camX) < r + 4 && Math.abs(D.y - this.camY) < a + 4,
 I.visible && D.state === "working" && Math.random() < 0.65 && this.emitParticle3D(D.x + (Math.random() - 0.5) * 0.3, 0.38, D.y + (Math.random() - 0.5) * 0.3,
 (Math.random() - 0.5) * 3.8, 1.4 + Math.random() * 2.2, (Math.random() - 0.5) * 3.8, Math.random() > 0.35 ? "#5ef2ff" : "#ffd25a", 0.48, 0.24,
 12);
    }
    for (let [D, I] of this.droneMeshes) b.has(D) || (this.droneGroup.remove(I), this.droneMeshes.delete(D));
    for (; this.beaconArcGroup.children.length; ) this.beaconArcGroup.children.pop().geometry?.dispose?.();
    let v = e.entities.filter((D) => D.t === "beacon" && D.active && Math.abs(D.x - this.camX) < r + 4 && Math.abs(D.y - this.camY) < a + 4);
    if (v.length > 0) for (let D of v) {
      let I = D.x + 1.5, W = D.y + 1.5, ee = 0;
      for (let Q of e.entities) {
        if (ee >= 6) break;
        let Me = zt[Q.t];
        if (!Me || !Me.moduleSlots || Me.kind === "beacon") continue;
        let { w: Ue, h: ke } = Pn(Q.t, Q.d), Ae = Q.x + Ue / 2, J = Q.y + ke / 2;
        if (Math.abs(Ae - I) <= 5.5 + Ue / 2 && Math.abs(J - W) <= 5.5 + ke / 2) {
          if (Math.sin(this.time * 21 + Q.id * 3.7 + D.id) < -0.25) continue;
          let ie = [new F(I, 1.72, W)];
          for (let Se = 1; Se <= 3; Se++) {
            let ge = Se / 4, Oe = Math.sin(this.time * 47 + Se * 9 + Q.id) * 0.22, je = Math.cos(this.time * 53 + Se * 7 + Q.id) * 0.18 + Math.sin(ge * Math.PI) * 0.35,
 N = Math.cos(this.time * 41 + Se * 11 + Q.id) * 0.22;
            ie.push(new F(I + (Ae - I) * ge + Oe, 1.72 + (1.05 - 1.72) * ge + je, W + (J - W) * ge + N));
          }
          ie.push(new F(Ae, 1.05, J));
          let ye = new Mt().setFromPoints(ie);
          this.beaconArcGroup.add(new vr(ye, this.beaconArcMat)), ee++;
        }
      }
    }
    if (g.fireCd > this.prevPlayerFireCd + 0.02) {
      let D = g.x + Math.sin(m) * 0.42 - Math.cos(m) * 0.18, I = g.y + Math.cos(m) * 0.42 + Math.sin(m) * 0.18;
      this.emitParticle3D(D, 0.82, I, -Math.cos(m) * (2.1 + Math.random() * 1.1) + (Math.random() - 0.5) * 0.6, 2.4 + Math.random() * 1.2, Math.sin(m) * (2.1 + Math.random() * 1.1) + (Math.random() - 0.5) * 0.6,
 "#f4c648", 0.52, 0.48, 12.5);
      let W = g.x + Math.sin(m) * 0.72 - Math.cos(m) * 0.15, ee = g.y + Math.cos(m) * 0.72 + Math.sin(m) * 0.15;
      for (let Q = 0; Q < 3; Q++) this.emitParticle3D(W, 0.78, ee, Math.sin(m) * (5 + Math.random() * 4) + (Math.random() - 0.5) * 2.2, 0.6 + Math.random() * 1.8,
 Math.cos(m) * (5 + Math.random() * 4) + (Math.random() - 0.5) * 2.2, "#ffe078", 0.46, 0.16, 8);
    }
    if (this.prevPlayerFireCd = g.fireCd, g.mining) {
      let D = g.mining, I = g.x + Math.sin(m) * 0.62 - Math.cos(m) * 0.15, W = 0.78, ee = g.y + Math.cos(m) * 0.62 + Math.sin(m) * 0.15, Q = D.tx + 0.5 + Math.sin(this.time * 42) * 0.08,
 Me = D.kind === "tree" ? 0.55 : D.kind === "entity" ? 0.45 : 0.16, Ue = D.ty + 0.5 + Math.cos(this.time * 37) * 0.08, ke = Math.hypot(Q - I,
 Me - W, Ue - ee) || 0.1;
      this.mineBeamGroup.visible = true, this.mineBeamGroup.position.set(I, W, ee), this.mineBeamGroup.lookAt(Q, Me, Ue);
      let Ae = 0.85 + Math.sin(this.time * 60) * 0.22;
      if (this.mineBeamGroup.scale.set(Ae, Ae, ke), this.mineHitSphere.visible = true, this.mineHitSphere.position.set(Q, Me, Ue), this.mineHitSphere.scale.setScalar(0.75 + Math.sin(this.time * 50) * 0.25),
 this.mineLight.position.set(Q, Me + 0.4, Ue), this.mineLight.intensity = 4.2 * Ae, Math.random() < 0.65) {
        let J = D.kind === "tree" ? "#b88344" : D.kind === "ore" ? "#6ef2ff" : "#ffd25a";
        this.emitParticle3D(Q, Me, Ue, (Math.random() - 0.5) * 4.2, 1.8 + Math.random() * 3, (Math.random() - 0.5) * 4.2, J, 0.65, 0.35, 13);
      }
      if (D.progress < this.prevMineProg && D.kind === "ore") {
        let J = e.world.oreType[hi(D.tx, D.ty)], ie = Rd[J] || "iron_ore";
        this.spawnHarvestArc(ie, D.tx + 0.5, D.ty + 0.5);
      }
      this.prevMineProg = D.progress;
    } else this.prevMineProg > 0.65 && this.spawnSparkBurst(g.x + Math.sin(m) * 1.4, 0.4, g.y + Math.cos(m) * 1.4, 8, "#ffd25a", 3.2), this.prevMineProg = 0,
 this.mineBeamGroup.visible = false, this.mineHitSphere.visible = false, this.mineLight.intensity = 0;
    for (let D = this.flyingItems.length - 1; D >= 0; D--) {
      let I = this.flyingItems[D];
      I.t += t;
      let W = Math.min(1, I.t / I.dur);
      if (W >= 1) {
        this.vfxGroup.remove(I.mesh), this.flyingItems.splice(D, 1);
        continue;
      }
      I.mesh.position.set(I.x0 + (g.x - I.x0) * W, 0.25 + Math.sin(W * Math.PI) * 1.25 + W * 0.45, I.z0 + (g.y - I.z0) * W), I.mesh.rotation.y += t * 10;
    }
    let P = /* @__PURE__ */ new Set();
    for (let D of e.world.hives) {
      P.add(D.id);
      let I = this.hiveMeshes.get(D.id);
      I || (I = Td(this.mats), this.hiveMeshes.set(D.id, I), this.unitGroup.add(I)), I.position.set(D.x + 0.5, 0, D.y + 0.5);
      let W = 1 + Math.sin(this.time * 3.2 + D.id) * 0.055;
      I.scale.set(W, 1 / W, W), I.visible = Math.abs(D.x - this.camX) < r + 3 && Math.abs(D.y - this.camY) < a + 3;
    }
    for (let [D, I] of this.hiveMeshes) P.has(D) || (this.spawnShockwaveRing(I.position.x, I.position.z, 5.5, "#ff7428"), this.spawnSparkBurst(I.position.x,
 0.5, I.position.z, 18, "#ff5c28", 5), this.unitGroup.remove(I), this.hiveMeshes.delete(D));
    let A = /* @__PURE__ */ new Set();
    for (let D of e.enemies) {
      A.add(D.id);
      let I = this.enemyMeshes.get(D.id);
      I || (I = Ed(D, this.mats), this.enemyMeshes.set(D.id, I), this.unitGroup.add(I)), Ad(D, I, t);
    }
    for (let [D, I] of this.enemyMeshes) A.has(D) || (this.unitGroup.remove(I), this.enemyMeshes.delete(D));
    let R = Ax(e.dayTime), L = Math.max(0, 1 - R), T = (e.dayTime - 0.1) * Math.PI * 1.4;
    this.sunLight.position.set(this.camX - 18 + Math.cos(T) * 10, 11 + R * 18, this.camY + 13), this.sunLight.target.position.set(this.camX,
 0, this.camY), this.sunLight.intensity = R > 0.15 ? 0.22 + R * 2.18 : 0.13, R > 0.65 ? this.sunLight.color.set("#fff0d4") : R > 0.22 ? this.sunLight.color.set("#ff8d44") : this.sunLight.color.set("#35568a"),
 this.hemiLight.intensity = R > 0.15 ? 0.15 + R * 0.45 : 0.09, this.scene.environmentIntensity = R > 0.15 ? 0.22 + R * 0.56 : 0.15;
    let w = e.weather?.intensity || 0, U = 0.03 + R * 0.12, B = 0.04 + R * 0.09, V = 0.07 + R * 0.06;
    this.scene.fog.color.setRGB(U * (1 - w * 0.45) + 0.44 * R * w * 0.45, B * (1 - w * 0.45) + 0.28 * R * w * 0.45, V * (1 - w * 0.45) + 0.14 * R * w * 0.45),
 this.scene.fog.density = 82e-4 + w * 72e-4, this.scene.background.copy(this.scene.fog.color);
    let H = g.vehicle === "rover";
    if (this.headlamp.intensity = L > 0.22 ? L * (H ? 18.5 : 12) : H ? 3.5 : 0, this.headlamp.distance = H ? 23 : 17, this.headlamp.intensity > 0) {

      let D = H ? this.roverRig.userData.visBodyYaw ?? m : m;
      this.headlamp.position.set(g.x, H ? 0.95 : 1.35, g.y), this.headlamp.target.position.set(g.x + Math.sin(D) * (H ? 8.5 : 6.2), 0, g.y + Math.cos(D) * (H ? 8.5 : 6.2));
    }
    let Z = 0, Y = 0;
    for (let D of e.entities) if (D.t === "silo" && D.rocketLaunching > 0) {
      let I = Math.hypot(D.x + 2.5 - this.camX, D.y + 2.5 - this.camY);
      if (I < 28) {
        let W = D.rocketLaunching, ee = 1 - I / 28;
        Z = Math.max(Z, (W < 1.35 ? 0.05 : 0.14) * ee), W > 1.35 && (Y = Math.max(Y, Math.min(4.2, (W - 1.35) * 1.15) * ee)), f.unshift({ e: D,
 kd: "silo_launch", cx: D.x + 2.5, cz: D.y + 2.5 });
      }
    }
    this.camShake += (Z - this.camShake) * Math.min(1, t * 12), this.launchLookY += (Y - this.launchLookY) * Math.min(1, t * 3.5), f.sort((D,
 I) => (D.kd === "silo_launch" ? -2 : D.kd === "lamp" ? -1 : 1) - (I.kd === "silo_launch" ? -2 : I.kd === "lamp" ? -1 : 1));
    for (let D = 0; D < this.pointPool.length; D++) {
      let I = this.pointPool[D], W = f[D];
      if (!W || L <= 0.15 && W.kd !== "silo_launch") {
        I.intensity = 0;
        continue;
      }
      if (I.position.set(W.cx, W.kd === "silo_launch" ? 2.6 : 1.85, W.cz), W.kd === "silo_launch") I.color.set("#ff9b38"), I.distance = 24, I.intensity = 18;
      else if (W.kd === "lamp") I.color.set("#ffdf85"), I.distance = 16, I.intensity = L * 9.8;
      else if (W.kd === "lab") I.color.set("#3ee4ff"), I.distance = 11, I.intensity = L * 5.4;
      else {
        let ee = 0.84 + Math.sin(this.time * 19 + W.e.id) * 0.16;
        I.color.set("#ff7424"), I.distance = 10, I.intensity = L * 5.2 * ee;
      }
    }
    this.stepVolumetricVfx(e, f, t);
  }
  stepVolumetricVfx(e, t, n) {
    for (; e.particles.length; ) {
      let o = e.particles.pop();
      o.kind === "fire" && Math.random() < 0.35 && this.spawnShockwaveRing(o.x, o.y, 4.8, "#ff9830"), this.emitParticle3D(o.x, 0.32, o.y, o.vx * 1.4,
 2.2 + Math.random() * 2.8, o.vy * 1.4, o.color || "#ff9636", o.kind === "fire" ? 1.35 : 0.95, o.maxLife || 0.5, 11.5);
    }
    let s = 0;
    for (let o = this.particles3D.length - 1; o >= 0; o--) {
      let l = this.particles3D[o];
      if (l.life -= n, l.life <= 0) {
        this.particles3D.splice(o, 1);
        continue;
      }
      l.vy -= l.grav * n, l.x += l.vx * n, l.y += l.vy * n, l.z += l.vz * n, l.y < 0.04 && (l.y = 0.04, l.vy *= -0.42, l.vx *= 0.78, l.vz *= 0.78);
      let c = l.size * Math.min(1, l.life / l.maxLife * 1.4);
      this.dummy.position.set(l.x, l.y, l.z), this.dummy.rotation.set(l.life * 8, l.life * 11, 0), this.dummy.scale.setScalar(c), this.dummy.updateMatrix(),
 this.particleIM.setMatrixAt(s, this.dummy.matrix), this.tmpColor.setRGB(l.r * 1.6, l.g * 1.6, l.b * 1.6), this.particleIM.setColorAt(s, this.tmpColor),
 s++;
    }
    this.particleIM.count = s, s > 0 && (this.particleIM.instanceMatrix.needsUpdate = true, this.particleIM.instanceColor && (this.particleIM.instanceColor.needsUpdate = true));
    for (let o = this.ringMeshes.length - 1; o >= 0; o--) {
      let l = this.ringMeshes[o];
      if (l.life -= n, l.life <= 0) {
        this.vfxGroup.remove(l.mesh), l.mesh.geometry.dispose(), l.mesh.material.dispose(), this.ringMeshes.splice(o, 1);
        continue;
      }
      let c = 1 - l.life / l.maxLife;
      l.mesh.scale.setScalar(0.4 + c * l.maxScale), l.mesh.material.opacity = (1 - c) * 0.85;
    }
    let r = (o, l, c, u, h) => {
      let d = -(h || 0) * (Math.PI / 2), f = Math.cos(d), p = Math.sin(d);
      return { x: o + c * f + u * p, z: l - c * p + u * f };
    };
    if (this.smokeSprites.length < (this.software && !this.fullPost ? 24 : 90) && Math.random() < 0.62) {
      for (let { e: o, kd: l, cx: c, cz: u } of t) if (l === "furnace" && o.t !== "furnace_elec" && Math.random() < 0.16) {
        let h = r(c, u, o.t === "furnace_steel" ? -0.22 : 0, -0.1, o.d);
        this.spawnSmoke(h.x, 1.74, h.z, "#3b3734", 0.48);
      } else if (l === "boiler" && Math.random() < 0.18) {
        let h = r(c, u, -0.56, -0.52, o.d);
        this.spawnSmoke(h.x, 1.98, h.z, "#4a4642", 0.5);
      }
      for (let o of e.entities) if (o.t === "wreck_pod" && Math.random() < 0.08 && this.spawnSmoke(o.x + 1.2, 0.85, o.y + 0.8, "#2b2928", 0.42),
 !!o.active) if (o.t === "steam_engine" && Math.random() < 0.26) {
        let { w: l, h: c } = Pn(o.t, o.d), u = r(o.x + l / 2, o.y + c / 2, 1.06, Math.random() > 0.5 ? 0.44 : -0.44, o.d);
        this.spawnSmoke(u.x, 1.72, u.z, "#eef6fc", 0.58);
      } else if (o.t === "drill_burner" && Math.random() < 0.16) {
        let l = r(o.x + 1, o.y + 1, -0.58, 0.52, o.d);
        this.spawnSmoke(l.x, 1.72, l.z, "#3d3936", 0.4);
      } else o.t === "silo" && o.rocketLaunching > 0 && this.spawnSmoke(o.x + 2.5 + (Math.random() - 0.5) * 1.6, 0.6, o.y + 2.5 + (Math.random() - 0.5) * 1.6,
 "#ffcf87", 1.55);
    }
    for (let o = this.smokeSprites.length - 1; o >= 0; o--) {
      let l = this.smokeSprites[o];
      if (l.life -= n, l.life <= 0) {
        this.vfxGroup.remove(l.sprite), l.sprite.material.dispose(), this.smokeSprites.splice(o, 1);
        continue;
      }
      l.sprite.position.x += l.vx * n, l.sprite.position.y += l.vy * n, l.sprite.position.z += l.vz * n;
      let c = l.baseScale + (1 - l.life / l.maxLife) * 1.25;
      l.sprite.scale.set(c, c, 1), l.sprite.material.opacity = l.life / l.maxLife * 0.44;
    }
    let a = e.weather?.intensity || 0;
    if (a > 0.08 && (!this.software || this.fullPost) && Math.random() < a * 0.75) for (let o = 0; o < 2; o++) this.emitParticle3D(this.camX - 18 + Math.random() * 14,
 0.6 + Math.random() * 4.5, this.camY + (Math.random() - 0.5) * 26, 13 + Math.random() * 5, -0.2 + Math.random() * 0.4, 2.8 + Math.random() * 1.5,
 "#d49c62", 0.85, 1.35, 0.2);
    for (; this.firePoolGroup.children.length; ) this.firePoolGroup.children.pop().geometry?.dispose?.();
    if (e.firePools?.length) for (let o of e.firePools) {
      let l = Math.min(1, o.life / o.maxLife), c = (0.75 + l * 0.45) * (0.9 + Math.sin(this.time * 18 + o.x * 5) * 0.12), u = new Ze(new Ht(c,
 c * 1.1, 0.05, 12), this.mats.moltenFire);
      u.position.set(o.x, 0.035, o.y);
      let h = new Ze(new An(c * 0.48, 0.55 + l * 0.45, 7), this.mats.moltenCore);
      h.position.set(o.x + Math.sin(this.time * 14 + o.y) * 0.12, 0.3, o.y), this.firePoolGroup.add(u, h);
    }
    for (; this.projGroup.children.length; ) this.projGroup.children.pop().geometry?.dispose?.();
    for (let o of e.projectiles) if (o.kind === "laser") {
      let l = [new F(o.x, 0.9, o.y), new F(o.tx, 0.42, o.ty)], c = new ys(l[0], l[1]);
      this.projGroup.add(new Ze(new bs(c, 1, 0.04, 6, false), this.mats.laserCore)), this.projGroup.add(new Ze(new bs(c, 1, 0.1, 6, false), this.mats.laserRed));
      let u = new Ze(new vn(0.2, 8, 8), this.mats.laserCore);
      u.position.set(o.tx, 0.42, o.ty), this.projGroup.add(u);
    } else if (o.kind === "flame") {
      let l = 0.78 + Math.sin((o.t || 0) * Math.PI) * 1.45, c = new Ze(new vn(0.22 + (o.t || 0) * 0.18, 8, 8), this.mats.moltenCore);
      c.position.set(o.x, l, o.y), this.projGroup.add(c);
    } else if (o.kind === "shell") {
      let l = o.t || 0, c = 1.25 + Math.sin(l * Math.PI) * 10.5, u = new Ze(new An(0.18, 0.62, 8), this.mats.moltenCore);
      u.position.set(o.x, c, o.y);
      let h = o.tx - o.x0, d = o.ty - o.y0, f = Math.cos(l * Math.PI) * Math.PI * 10.5;
      u.lookAt(o.x + h, c + f, o.y + d), u.rotateX(Math.PI / 2), this.projGroup.add(u), Math.random() < 0.55 && this.spawnSmoke(o.x, c, o.y,
 "#dcd6cc", 0.34);
    } else if (o.kind === "plasma") {
      let l = Math.atan2(o.vx, o.vy), c = new Ze(new Yt(0.085, 0.085, 0.78), this.mats.plasmaCyan);
      c.position.set(o.x, 1.15, o.y), c.rotation.y = l, this.projGroup.add(c);
    } else if (o.kind === "acid") {
      let l = new Ze(new vn(0.14, 8, 8), this.mats.acidGlow);
      l.position.set(o.x, 0.58, o.y), this.projGroup.add(l);
    } else {
      let l = Math.atan2(o.vx, o.vy), c = new Ze(new Yt(0.055, 0.055, 0.62), this.mats.moltenCore);
      c.position.set(o.x, 0.68, o.y), c.rotation.y = l, this.projGroup.add(c);
    }
  }
  spawnSmoke(e, t, n, s, r = 0.5) {
    let a = this.smokeMatProto.clone();
    a.color = new Fe(s);
    let o = new _r(a);
    o.position.set(e, t, n), o.scale.set(r, r, 1), this.vfxGroup.add(o), this.smokeSprites.push({ sprite: o, vx: 0.35 + (Math.random() - 0.5) * 0.25,
 vy: 1.15 + Math.random() * 0.45, vz: -0.2, life: 1.75, maxLife: 1.75, baseScale: r });
  }
  syncPlacementGhost3D(e, t, n = 1 / 60) {
    if (t.toolMode === "blueprint" && t.blueprint?.length > 0 && Vi(t.cursorTx, t.cursorTy)) {
      let f = `bp:${t.blueprintId || 0}:${t.buildDir}`;
      if (this.ghostKey !== f) {
        for (; this.ghostGroup.children.length; ) this.ghostGroup.remove(this.ghostGroup.children[0]);
        this.ghostKey = f;
        for (let p of t.blueprint) {
          let x = p.d + t.buildDir & 3, g = zs({ t: p.t, x: 0, y: 0, d: x, r: p.r || "" }, this.mats);
          g.userData.spawnScale = 1, g.scale.set(1, 1, 1), g.userData.bpEntry = p, this.ghostGroup.add(g);
        }
      }
      this.ghostGroup.visible = true, this.ghostGroup.position.set(0, 0.03, 0), this.ghostGroup.rotation.set(0, 0, 0);
      for (let p of this.ghostGroup.children) {
        let x = p.userData.bpEntry, g = x.d + t.buildDir & 3, { rx: m, ry: S } = Dx(x.dx, x.dy, t.buildDir), b = t.cursorTx + m, v = t.cursorTy + S,
 { w: P, h: A } = Pn(x.t, g);
        p.position.set(b + P / 2, 0, v + A / 2);
        let R = x.t === "pipe_ent" ? "pipe" : x.t, T = Id(e, R, b, v, g).ok ? this.ghostMatOk : this.ghostMatBad;
        p.traverse((w) => {
          w.isMesh && (w.material = T, w.castShadow = false, w.receiveShadow = false);
        });
      }
      return;
    }
    if (!t.selectedItem || t.toolMode || !Vi(t.cursorTx, t.cursorTy)) {
      this.ghostGroup.visible = false;
      return;
    }
    let r = yl[t.selectedItem]?.placeEntity;
    if (!r || !zt[r]) {
      this.ghostGroup.visible = false;
      return;
    }
    let a = t.buildDir & 3, o = `one:${r}`;
    if (this.ghostKey !== o) {
      for (; this.ghostGroup.children.length; ) this.ghostGroup.remove(this.ghostGroup.children[0]);
      this.ghostKey = o;
      let f = zs({ t: r, x: 0, y: 0, d: a, r: "" }, this.mats);
      f.userData.spawnScale = 1, f.scale.set(1, 1, 1), this.ghostGroup.add(f);
    }
    let l = this.ghostGroup.children[0];
    if (l) {
      let f = zt[r].kind === "vehicle" ? Math.PI - a * (Math.PI / 2) : -a * (Math.PI / 2), p = l.userData.parts?.inner || l.userData.parts?.swivel;
      p ? p.rotation.y = un(p.rotation.y, f, Math.min(1, n * 22)) : zt[r].rotatable && (l.rotation.y = un(l.rotation.y, f, Math.min(1, n * 22)));
    }
    let c = Id(e, t.selectedItem, t.cursorTx, t.cursorTy, a), { w: u, h } = Pn(r, a);
    this.ghostGroup.visible = true, this.ghostGroup.position.set(t.cursorTx + u / 2, 0.03, t.cursorTy + h / 2), this.ghostGroup.rotation.set(0,
 0, 0);
    let d = c.ok ? this.ghostMatOk : this.ghostMatBad;
    this.ghostGroup.traverse((f) => {
      f.isMesh && (f.material = d, f.castShadow = false, f.receiveShadow = false);
    });
  }
  renderOverlay2D(e, t) {
    let n = this.octx;
    if (n.save(), n.scale(this.dpr, this.dpr), n.clearRect(0, 0, this.width, this.height), this.showGrid) {
      n.strokeStyle = "rgba(255, 224, 170, 0.14)", n.lineWidth = 1;
      let o = Math.max(0, Math.floor(this.camX - 24)), l = Math.min(Ye, Math.ceil(this.camX + 24)), c = Math.max(0, Math.floor(this.camY - 24)),
 u = Math.min(Ye, Math.ceil(this.camY + 24));
      n.beginPath();
      for (let h = o; h <= l; h++) {
        let d = this.worldToScreen(h, c, 0.02), f = this.worldToScreen(h, u, 0.02);
        n.moveTo(d.sx, d.sy), n.lineTo(f.sx, f.sy);
      }
      for (let h = c; h <= u; h++) {
        let d = this.worldToScreen(o, h, 0.02), f = this.worldToScreen(l, h, 0.02);
        n.moveTo(d.sx, d.sy), n.lineTo(f.sx, f.sy);
      }
      n.stroke();
    }
    if (this.showPollution) {
      n.fillStyle = "rgba(225,45,35,0.22)";
      for (let o = 0; o < Ws; o++) for (let l = 0; l < Ws; l++) {
        let c = e.world.pollution[o * Ws + l];
        if (c < 2) continue;
        let u = this.worldToScreen(l * Gi, o * Gi, 0.05), h = this.worldToScreen((l + 1) * Gi, (o + 1) * Gi, 0.05);
        n.globalAlpha = Math.min(0.45, c / 140), n.fillRect(u.sx, u.sy, h.sx - u.sx, h.sy - u.sy);
      }
      n.globalAlpha = 1;
    }
    let s = t.cursorTx, r = t.cursorTy;
    if (t.selectedItem && !t.toolMode && Vi(s, r)) {
      let l = yl[t.selectedItem]?.placeEntity;
      if (l && zt[l]) {
        let c = zt[l], u = t.buildDir & 3, { w: h, h: d } = Pn(l, u), f = s + h / 2, p = r + d / 2;
        if (this.drawWorldRect(n, s, r, s + h, r + d, "rgba(255, 224, 150, 0.06)", "rgba(255, 214, 110, 0.65)"), c.rotatable && c.kind !== "inserter") {

          let x = ks[u], g = Gs[u], m = Math.max(h, d) * 0.5 + 0.58;
          this.drawWorldFlowArrow(n, f - x * (Math.max(h, d) * 0.25), p - g * (Math.max(h, d) * 0.25), f + x * m, p + g * m, c.kind === "offshore" ? "#5ec8ff" : "#ffd24c");
        }
        if (c.kind === "pole") this.drawWorldRect(n, f - c.supplyR, p - c.supplyR, f + c.supplyR, p + c.supplyR, "rgba(72,188,255,0.13)", "rgba(110,220,255,0.82)");
        else if (c.kind === "inserter") this.drawInserterGuide(n, f, p, u, c.reach);
        else if (c.kind === "drill") {
          let x = c.mineRadius || 0;
          this.drawWorldRect(n, s - x, r - x, s + h + x, r + d + x, "rgba(82,235,120,0.13)", "rgba(104,255,140,0.78)");
          let g = 0, m = "";
          for (let S = -x; S < d + x; S++) for (let b = -x; b < h + x; b++) {
            if (!Vi(s + b, r + S)) continue;
            let v = hi(s + b, r + S), P = e.world.oreType[v];
            P >= Vs && P <= Hs && e.world.oreAmount[v] > 0 && (g += e.world.oreAmount[v], m = yl[Rd[P]]?.name || "Ore");
          }
          if (g > 0) {
            let S = this.worldToScreen(f, p, 1.65);
            this.drawPillLabel(n, S.sx, S.sy - 14, `⛏ ${g.toLocaleString("en")} ${m}`, "#75ff96");
          }
        } else if (c.kind.startsWith("turret_")) this.drawWorldCircle(n, f, p, c.range || 14, "rgba(255,186,66,0.08)", "rgba(255,196,76,0.72)");
        else if (c.kind === "roboport") this.drawWorldRect(n, f - 26, p - 26, f + 26, p + 26, "rgba(62,216,255,0.07)", "rgba(72,226,255,0.72)");
        else if (c.kind === "beacon") this.drawWorldRect(n, f - 5.5, p - 5.5, f + 5.5, p + 5.5, "rgba(62,216,255,0.12)", "rgba(94,242,255,0.84)");
        else if (c.kind === "offshore") {
          let x = this.worldToScreen(f + ks[u] * 0.85, p + Gs[u] * 0.85, 0.35);
          this.drawPillLabel(n, x.sx, x.sy, "💧 WATER OUT", "#5ec8ff");
        }
      }
    }
    if (!t.selectedItem && !t.toolMode && Vi(s, r)) {
      let o = Cx(e, s, r);
      if (o) {
        let l = zt[o.t], { w: c, h: u } = Pn(o.t, o.d), h = o.x + c / 2, d = o.y + u / 2;
        if (this.drawWorldRect(n, o.x, o.y, o.x + c, o.y + u, "rgba(255,214,110,0.05)", "rgba(255,214,110,0.48)"), l.kind === "inserter") this.drawInserterGuide(n,
 h, d, o.d, l.reach);
        else if (l.kind.startsWith("turret_")) this.drawWorldCircle(n, h, d, l.range || 14, "rgba(255,186,66,0.06)", "rgba(255,196,76,0.55)");
        else if (l.kind === "roboport") this.drawWorldRect(n, h - 26, d - 26, h + 26, d + 26, "rgba(62,216,255,0.05)", "rgba(72,226,255,0.55)");
        else if (l.kind === "beacon") this.drawWorldRect(n, h - 5.5, d - 5.5, h + 5.5, d + 5.5, "rgba(62,216,255,0.09)", "rgba(94,242,255,0.68)");
        else if (l.kind === "vehicle") {
          let f = this.worldToScreen(h, d, 1.35);
          this.drawPillLabel(n, f.sx, f.sy, "🚗 CLICK OR [ENTER] TO BOARD", "#5ef2ff");
        } else if (l.rotatable) {
          let f = ks[o.d & 3], p = Gs[o.d & 3], x = Math.max(c, u) * 0.5 + 0.45;
          this.drawWorldFlowArrow(n, h, d, h + f * x, d + p * x, "rgba(255, 210, 82, 0.85)");
        }
      }
    }
    if (!t.isTitleDiorama && e.stats.built === 0 && e.tick < 10800 && this.orePatchLabels.length > 0) {
      let o = null, l = 999;
      for (let c of this.orePatchLabels) {
        if (c.ot !== Vs) continue;
        let u = Math.hypot(c.x - e.player.x, c.y - e.player.y);
        u < l && (l = u, o = c);
      }
      if (o) {
        let c = 1.9 + Math.sin(this.time * 4.2) * 0.25;
        this.drawWorldCircle(n, o.x, o.y, c, "rgba(255,204,76,0.10)", "rgba(255,214,92,0.82)");
        let u = this.worldToScreen(o.x, o.y, 1.15);
        u.sx > 20 && u.sx < this.width - 20 && u.sy > 20 && u.sy < this.height - 20 && this.drawPillLabel(n, u.sx, u.sy, "⛏ FERRITE VEIN — RIGHT-CLICK TO MINE",
 "#ffd166");
      }
    }
    if (this.showFlow) {
      let o = this.time * 0.9 % 1;
      for (let [l, c] of e.wires) {
        let u = zt[l.t], h = zt[c.t], d = l.x + u.w / 2, f = l.y + u.h / 2, p = c.x + h.w / 2, x = c.y + h.h / 2, g = d + (p - d) * o, m = f + (x - f) * o,
 S = this.worldToScreen(g, m, 1.65);
        S.sx > 0 && S.sx < this.width && S.sy > 0 && S.sy < this.height && (n.fillStyle = "#5ef2ff", n.beginPath(), n.arc(S.sx, S.sy, 3.6, 0,
 Math.PI * 2), n.fill());
      }
      if (e.drones?.length) {
        n.save(), n.strokeStyle = "rgba(94, 242, 255, 0.45)", n.lineWidth = 1.4, n.setLineDash([4, 4]);
        for (let l of e.drones) {
          if (l.state === "returning") continue;
          let c = this.worldToScreen(l.x, l.y, l.z || 1.8), u = this.worldToScreen(l.targetX, l.targetY, 0.4);
          n.beginPath(), n.moveTo(c.sx, c.sy), n.lineTo(u.sx, u.sy), n.stroke();
        }
        n.restore();
      }
      for (let l of e.entities) {
        let c = zt[l.t];
        if (!c) continue;
        let u = c.kind;
        if (u === "belt" || u === "ug_belt" || u === "splitter" || u === "wall" || u === "gate" || u === "pole" || u === "lamp") continue;
        if (u === "pipe" || u === "ug_pipe") {
          if (l.fluid && l.fluidAmt > 0.5) {
            let v = this.worldToScreen(l.x + 0.5, l.y + 0.5, 0.45);
            n.fillStyle = Tx[l.fluid]?.glow || "#5ec8ff", n.beginPath(), n.arc(v.sx, v.sy, 3.2, 0, Math.PI * 2), n.fill();
          }
          continue;
        }
        if (u === "chest" || u === "tank" || u === "vehicle") continue;
        let { w: h, h: d } = Pn(l.t, l.d), f = l.x + h / 2, p = l.y + d / 2, x = this.worldToScreen(f, p, 0.2);
        if (x.sx < -40 || x.sx > this.width + 40 || x.sy < -40 || x.sy > this.height + 40) continue;
        let g = "#4cf078", m = "rgba(76, 240, 120, 0.14)", S = "WORKING";
        l.status === "full" ? (g = "#ffd24c", m = "rgba(255, 210, 76, 0.16)", S = "OUTPUT FULL") : l.status === "no_power" || l.status === "no_fuel" || l.status === "no_fluid" || l.status === "no_recipe" ? (g = "#ff4d42",
 m = "rgba(255, 77, 66, 0.18)", S = l.status === "no_power" ? "NO POWER" : l.status === "no_fuel" ? "NO FUEL/AMMO" : l.status === "no_fluid" ? "NO FLUID" : "NO RECIPE") : l.status !== "working" && (g = "#ffae42",
 m = "rgba(255, 174, 66, 0.14)", S = "STARVED / IDLE"), this.drawWorldRect(n, l.x + 0.06, l.y + 0.06, l.x + h - 0.06, l.y + d - 0.06, m, g);
        let b = this.worldToScreen(f, p, 1.65);
        this.drawPillLabel(n, b.sx, b.sy, S, g);
      }
    }
    if (t.dragBox) {
      let { x0: o, y0: l, x1: c, y1: u, mode: h } = t.dragBox, d = h === "deconstruct", f = Math.min(o, c), p = Math.max(o, c) + 1, x = Math.min(l,
 u), g = Math.max(l, u) + 1;
      this.drawWorldRect(n, f, x, p, g, d ? "rgba(235,58,48,0.18)" : "rgba(62,212,255,0.18)", d ? "#ff5247" : "#4ce0ff");
      let m = this.worldToScreen((f + p) / 2, x, 0.6);
      this.drawPillLabel(n, m.sx, m.sy - 10, d ? "✖ RELEASE TO CLEAR / DECONSTRUCT" : "📐 RELEASE TO COPY BLUEPRINT", d ? "#ff7b72" : "#7ae8ff");
    }
    if (this.altMode) {
      let o = Math.sin(this.time * 7) > 0, l = (c, u, h, d = 26) => {
        let f = this.atlas.icons[h];
        !f || c < -40 || c > this.width + 40 || u < -40 || u > this.height + 40 || (n.fillStyle = "rgba(16,14,12,0.88)", n.beginPath(), n.arc(c,
 u, d * 0.62, 0, Math.PI * 2), n.fill(), n.strokeStyle = "rgba(235,172,68,0.82)", n.lineWidth = 1.6, n.stroke(), n.drawImage(f, c - d / 2, u - d / 2,
 d, d));
      };
      for (let c of e.entities) {
        let u = zt[c.t], { w: h, h: d } = Pn(c.t, c.d), f = c.x + h / 2, p = c.y + d / 2, x = this.worldToScreen(f, p, 1.15);
        if (!(x.sx < -40 || x.sx > this.width + 40 || x.sy < -40 || x.sy > this.height + 40)) {
          if ((u.kind === "assembler" || u.kind === "chem" || u.kind === "furnace") && c.r && this.atlas.icons[c.r]) l(x.sx, x.sy, c.r, 26);
          else if (u.kind === "chest" && c.t !== "wreck_pod") {
            let g = c.t === "chest_requester" && c.r ? c.r : Object.keys(c.inv)[0];
            g && l(x.sx, x.sy + 6, g, 20);
          } else c.t === "wreck_pod" && Object.keys(c.inv).some((g) => c.inv[g] > 0) ? this.drawPillLabel(n, x.sx, x.sy - 14, "📦 SALVAGE CACHE [CLICK]",
 "#ffd166") : u.kind === "refinery" ? l(x.sx, x.sy - 8, "petrol_gas", 26) : u.kind === "inserter" && u.filter && c.r && l(x.sx, x.sy + 8, c.r,
 18);
          o && (c.status === "no_power" || c.status === "no_fuel" || u.kind === "turret_flame" && c.status === "no_fluid") && (n.fillStyle = "rgba(218,36,30,0.94)",
 n.beginPath(), n.arc(x.sx, x.sy - 24, 11, 0, Math.PI * 2), n.fill(), n.fillStyle = "#fff3c4", n.font = "bold 13px system-ui", n.textAlign = "center",
 n.textBaseline = "middle", n.fillText(c.status === "no_power" ? "⚡" : c.status === "no_fluid" ? "💧" : "⛽", x.sx, x.sy - 24)), c.hp < c.maxHp && (n.fillStyle = "#141210",
 n.fillRect(x.sx - 20, x.sy + 18, 40, 5), n.fillStyle = c.hp / c.maxHp > 0.4 ? "#58d954" : "#e84538", n.fillRect(x.sx - 20, x.sy + 18, 40 * (c.hp / c.maxHp),
 5));
        }
      }
    }
    let a = e.player.mining;
    if (a) {
      let o = this.worldToScreen(a.tx + 0.5, a.ty + 0.5, 0.35);
      n.strokeStyle = "rgba(14,12,10,0.86)", n.lineWidth = 6, n.beginPath(), n.arc(o.sx, o.sy, 19, 0, Math.PI * 2), n.stroke(), n.strokeStyle = "#5eeeff",
 n.lineWidth = 3.5, n.beginPath(), n.arc(o.sx, o.sy, 19, -Math.PI / 2, -Math.PI / 2 + a.progress * Math.PI * 2), n.stroke();
    }
    n.font = 'bold 13px "Chakra Petch", system-ui, sans-serif', n.textAlign = "center";
    for (let o of e.floatingTexts) {
      let l = this.worldToScreen(o.x, o.y, 1.1 + (1 - o.life) * 0.85);
      n.globalAlpha = Math.min(1, o.life * 1.6), n.fillStyle = "#0d0b09", n.fillText(o.text, l.sx + 1.5, l.sy + 1.5), n.fillStyle = o.color,
 n.fillText(o.text, l.sx, l.sy);
    }
    n.globalAlpha = 1, e.player.hurtFlash > 0 && (n.fillStyle = `rgba(215,35,30,${e.player.hurtFlash * 0.52})`, n.fillRect(0, 0, this.width,
 this.height)), n.restore();
  }
  drawWorldRect(e, t, n, s, r, a, o) {
    let l = this.worldToScreen(t, n, 0.04), c = this.worldToScreen(s, n, 0.04), u = this.worldToScreen(s, r, 0.04), h = this.worldToScreen(t,
 r, 0.04);
    e.beginPath(), e.moveTo(l.sx, l.sy), e.lineTo(c.sx, c.sy), e.lineTo(u.sx, u.sy), e.lineTo(h.sx, h.sy), e.closePath(), e.fillStyle = a, e.fill(),
 e.strokeStyle = o, e.lineWidth = 1.8, e.stroke();
  }
  drawWorldCircle(e, t, n, s, r, a) {
    e.beginPath();
    let o = 36;
    for (let l = 0; l <= o; l++) {
      let c = l / o * Math.PI * 2, u = this.worldToScreen(t + Math.cos(c) * s, n + Math.sin(c) * s, 0.05);
      l === 0 ? e.moveTo(u.sx, u.sy) : e.lineTo(u.sx, u.sy);
    }
    e.closePath(), e.fillStyle = r, e.fill(), e.strokeStyle = a, e.lineWidth = 1.6, e.setLineDash([6, 4]), e.stroke(), e.setLineDash([]);
  }
  drawInserterGuide(e, t, n, s, r) {
    let a = this.worldToScreen(t - ks[s] * r, n - Gs[s] * r, 0.22), o = this.worldToScreen(t + ks[s] * r, n + Gs[s] * r, 0.22), l = o.sx - a.sx,
 c = o.sy - a.sy, u = Math.hypot(l, c) || 1, h = l / u, f = -(c / u) * 9, p = h * 9;
    e.save(), e.strokeStyle = "rgba(14, 12, 10, 0.85)", e.lineWidth = 5.5, e.beginPath(), e.moveTo(a.sx, a.sy), e.lineTo(o.sx, o.sy), e.stroke(),
 e.strokeStyle = "#ffdf6b", e.lineWidth = 2.8, e.beginPath(), e.moveTo(a.sx, a.sy), e.lineTo(o.sx, o.sy), e.stroke(), e.strokeStyle = "#5eeeff",
 e.lineWidth = 4, e.beginPath(), e.moveTo(a.sx - f, a.sy - p), e.lineTo(a.sx + f, a.sy + p), e.stroke(), this.drawScreenArrowHead(e, o.sx, o.sy,
 Math.atan2(c, l), "#68ff82", 10), e.restore();
  }
  drawWorldFlowArrow(e, t, n, s, r, a) {
    let o = this.worldToScreen(t, n, 0.14), l = this.worldToScreen(s, r, 0.14), c = l.sx - o.sx, u = l.sy - o.sy;
    if (Math.hypot(c, u) < 3) return;
    let h = Math.atan2(u, c);
    e.save(), e.strokeStyle = "rgba(14, 12, 10, 0.86)", e.lineWidth = 6, e.lineCap = "round", e.beginPath(), e.moveTo(o.sx, o.sy), e.lineTo(l.sx,
 l.sy), e.stroke(), e.strokeStyle = a, e.lineWidth = 3.2, e.beginPath(), e.moveTo(o.sx, o.sy), e.lineTo(l.sx, l.sy), e.stroke(), this.drawScreenArrowHead(e,
 l.sx, l.sy, h, a, 11), e.restore();
  }
  drawScreenArrowHead(e, t, n, s, r, a = 9) {
    e.save(), e.translate(t, n), e.rotate(s), e.fillStyle = r, e.strokeStyle = "#12100e", e.lineWidth = 1.8, e.beginPath(), e.moveTo(a, 0), e.lineTo(-a * 0.72,
 -a * 0.68), e.lineTo(-a * 0.42, 0), e.lineTo(-a * 0.72, a * 0.68), e.closePath(), e.fill(), e.stroke(), e.restore();
  }
  drawPillLabel(e, t, n, s, r) {
    e.save(), e.font = 'bold 11px "JetBrains Mono", monospace';
    let a = e.measureText(s).width + 12;
    e.fillStyle = "rgba(16, 14, 12, 0.88)", e.strokeStyle = r, e.lineWidth = 1.2, e.beginPath(), e.roundRect(t - a / 2, n - 10, a, 20, 4), e.fill(),
 e.stroke(), e.fillStyle = r, e.textAlign = "center", e.textBaseline = "middle", e.fillText(s, t, n), e.restore();
  }
  render(e, t, n = 1 / 60) {
    if (this.time += n, this.zoom += (this.targetZoom - this.zoom) * Math.min(1, n * 12), this.camYaw += (this.targetCamYaw - this.camYaw) * Math.min(1,
 n * 14), this.camPitch += (this.targetCamPitch - this.camPitch) * Math.min(1, n * 12), (e.player.moveBlend || 0) > 0.25) {
      let a = Math.max(0, 1 - n * 4);
      this.panOffX *= a, this.panOffY *= a;
    }
    let s = Math.max(4, Math.min(Ye - 4, e.player.x + this.panOffX)), r = Math.max(4, Math.min(Ye - 4, e.player.y + this.panOffY));
    this.camX += (s - this.camX) * Math.min(1, n * 10), this.camY += (r - this.camY) * Math.min(1, n * 10), this.builtSeed !== e.world.seed && this.buildStaticWorld(e),
 (e.tick % 20 === 0 || this.lastOreHash < 0) && this.syncWorldInstancedLayers(e), this.updateCameraTransform(), this.syncEntitiesAndUnits(e,
 n), this.syncPlacementGhost3D(e, t, n), this.composer ? this.composer.render() : this.gpu.render(this.scene, this.camera), this.renderOverlay2D(e,
 t);
  }
  refreshMapBuffer(e) {
    if (e.tick - this.mapDirtyTick < 12) return;
    this.mapDirtyTick = e.tick;
    let t = e.world, n = this.mapImg.data, s = { [dt.WATER]: [28, 76, 98], [dt.SAND]: [164, 140, 102], [dt.STEPPE]: [134, 108, 76], [dt.DESERT]: [154,
 106, 74], [dt.GRASS]: [94, 110, 64], [dt.GRAVEL]: [106, 102, 94], [dt.PAVED]: [138, 134, 126] }, r = { 1: [118, 174, 218], 2: [232, 120, 54],
 3: [30, 32, 38], 4: [210, 198, 166], 5: [198, 68, 210] };
    for (let a = 0; a < Ye * Ye; a++) {
      let o = a * 4;
      if (!t.explored[a]) {
        let u = a % Ye, h = Math.floor(a / Ye), d = u % 16 === 0 || h % 16 === 0 ? 24 : 15;
        n[o] = d, n[o + 1] = d - 1, n[o + 2] = d - 2, n[o + 3] = 255;
        continue;
      }
      let l = e.grid[a], c = s[t.biome[a]] || s[dt.STEPPE];
      if (t.oreType[a] && t.oreAmount[a] > 0 && t.biome[a] !== dt.WATER && (c = r[t.oreType[a]] || c), t.propType[a] === Pd && (c = [60, 80,
 42]), l) {
        let u = zt[l.t].kind;
        c = u === "belt" || u === "ug_belt" || u === "splitter" ? [242, 190, 56] : u === "pole" || u === "beacon" || u === "roboport" ? [96,
 214, 255] : u.startsWith("turret_") || u === "wall" ? [224, 152, 74] : [98, 196, 244];
      }
      n[o] = c[0], n[o + 1] = c[1], n[o + 2] = c[2], n[o + 3] = 255;
    }
    this.mapCtx.putImageData(this.mapImg, 0, 0);
  }
  renderMapInto(e, t, { showPollution: n = true, zoomCenterPlayer: s = true, mapZoom: r = 1, panX: a = 80, panY: o = 80 } = {}) {
    this.refreshMapBuffer(t);
    let l = e.getContext("2d"), c = e.width, u = e.height;
    l.imageSmoothingEnabled = false, l.fillStyle = "#100f0e", l.fillRect(0, 0, c, u);
    let h = s ? 48 : Math.max(28, Ye / Math.max(1, r)), d = s ? t.player.x : a, f = s ? t.player.y : o, p = Math.max(0, Math.min(Ye - h, d - h / 2)),
 x = Math.max(0, Math.min(Ye - h, f - h / 2));
    if (l.drawImage(this.mapCanvas, p, x, h, h, 0, 0, c, u), n) for (let A = 0; A < Ws; A++) for (let R = 0; R < Ws; R++) {
      let L = t.world.pollution[A * Ws + R];
      if (L < 1) continue;
      let T = (R * Gi - p) / h * c, w = (A * Gi - x) / h * u, U = Gi / h * c;
      l.fillStyle = `rgba(228,44,36,${Math.min(0.5, L / 115)})`, l.fillRect(T, w, U, U);
    }
    if (t.wires.length > 0) {
      l.strokeStyle = "rgba(235, 148, 68, 0.78)", l.lineWidth = s ? 1.1 : 1.5, l.beginPath();
      for (let [A, R] of t.wires) {
        let L = (A.x + 0.5 - p) / h * c, T = (A.y + 0.5 - x) / h * u, w = (R.x + 0.5 - p) / h * c, U = (R.y + 0.5 - x) / h * u;
        l.moveTo(L, T), l.lineTo(w, U);
      }
      l.stroke();
    }
    if (!s && c >= 360) {
      l.font = 'bold 10px "JetBrains Mono", monospace', l.textAlign = "center";
      let A = { 1: "Fe", 2: "Cu", 3: "Coal", 4: "Stone", 5: "Oil" };
      for (let R of this.orePatchLabels) {
        let L = hi(Math.floor(R.x), Math.floor(R.y));
        if (!t.world.explored[L]) continue;
        let T = (R.x - p) / h * c, w = (R.y - x) / h * u;
        if (T < 16 || T > c - 16 || w < 12 || w > u - 12) continue;
        let U = R.ot === 5 ? "Oil" : `${A[R.ot]} ${Math.max(1, Math.round(R.totalAmt / 1e3))}k`;
        l.fillStyle = "rgba(12,11,10,0.82)", l.fillRect(T - 20, w - 7, 40, 13), l.fillStyle = "#f5e9d4", l.fillText(U, T, w + 3);
      }
    }
    l.fillStyle = "#ff3838";
    for (let A of t.world.hives) {
      if (!t.world.explored[hi(A.x, A.y)]) continue;
      let R = (A.x + 0.5 - p) / h * c, L = (A.y + 0.5 - x) / h * u;
      l.fillRect(R - 3, L - 3, 6, 6);
    }
    l.fillStyle = "#ff8a2b";
    for (let A of t.enemies) {
      let R = (A.x - p) / h * c, L = (A.y - x) / h * u;
      l.fillRect(R - 2, L - 2, 4, 4);
    }
    let g = 24 / Math.max(0.45, this.zoom) / h * c, m = 15 / Math.max(0.45, this.zoom) / h * u, S = (this.camX - p) / h * c, b = (this.camY - x) / h * u;
    if (l.save(), l.translate(S, b), l.rotate(-this.camYaw), l.strokeStyle = "rgba(255, 255, 255, 0.42)", l.lineWidth = 1.1, l.strokeRect(-g / 2,
 -m / 2, g, m), l.restore(), t.drones?.length) {
      l.fillStyle = "#6cf4ff";
      for (let A of t.drones) {
        let R = (A.x - p) / h * c, L = (A.y - x) / h * u;
        l.fillRect(R - 1.5, L - 1.5, 3, 3);
      }
    }
    let v = (t.player.x - p) / h * c, P = (t.player.y - x) / h * u;
    l.fillStyle = "#4ce8ff", l.beginPath(), l.arc(v, P, s ? 3.5 : 5, 0, Math.PI * 2), l.fill(), l.strokeStyle = "#100f0e", l.lineWidth = 1.5,
 l.stroke();
  }
};
function Dx(i28, e, t = 0) {
  let n = i28, s = e;
  for (let r = 0; r < (t & 3); r++) {
    let a = -s, o = n;
    n = a, s = o;
  }
  return { rx: n, ry: s };
}
export { Dd as IronworksRenderer3D, Dx as rotateBlueprintOffset };
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
