var ih = 0, Fl = 1, sh = 2;
var Nl = 1, Ra = 2, Cn = 3, Bn = 0, Ne = 1, Ut = 2, vn = 0, xn = 1, _t = 2, Bl = 3, Ol = 4, rh = 5, ei = 100, ah = 101, oh = 102, lh = 103, ch = 104,
 hh = 200, uh = 201, dh = 202, fh = 203, ea = 204, na = 205, ph = 206, mh = 207, gh = 208, xh = 209, yh = 210, _h = 211, vh = 212, Mh = 213,
 bh = 214, Pa = 0, Ia = 1, Da = 2, vi = 3, La = 4, Ua = 5, Fa = 6, Na = 7, Ba = 0, Sh = 1, Th = 2, Vn = 0, Oa = 1, za = 2, ka = 3, us = 4, Ga = 5,
 Va = 6, Ha = 7;
var zl = 300, Ri = 301, Pi = 302, Wa = 303, Xa = 304, yr = 306, Mi = 1e3, ti = 1001, ia = 1002, Ye = 1003, wh = 1004;
var _r = 1005;
var yn = 1006, qa = 1007;
var ai = 1008;
var Mn = 1009, kl = 1010, Gl = 1011, ds = 1012, Ya = 1013, oi = 1014, bn = 1015, hn = 1016, Za = 1017, $a = 1018, fs = 1020, Vl = 35902, Hl = 35899,
 Wl = 1021, Xl = 1022, un = 1023, es = 1026, ps = 1027, Ja = 1028, Ka = 1029, ql = 1030, Qa = 1031;
var ja = 1033, vr = 33776, Mr = 33777, br = 33778, Sr = 33779, to = 35840, eo = 35841, no = 35842, io = 35843, so = 36196, ro = 37492, ao = 37496,
 oo = 37808, lo = 37809, co = 37810, ho = 37811, uo = 37812, fo = 37813, po = 37814, mo = 37815, go = 37816, xo = 37817, yo = 37818, _o = 37819,
 vo = 37820, Mo = 37821, bo = 36492, So = 36494, To = 36495, wo = 36283, Eo = 36284, Ao = 36285, Co = 36286;
var Gs = 2300, sa = 2301, ta = 2302, Ml = 2400, bl = 2401, Sl = 2402;
var Eh = 3200, Ah = 3201;
var Ro = 0, Ch = 1, Hn = "", Fe = "srgb", bi = "srgb-linear", Vs = "linear", he = "srgb";
var yi = 7680;
var Tl = 519, Rh = 512, Ph = 513, Ih = 514, Yl = 515, Dh = 516, Lh = 517, Uh = 518, Fh = 519, wl = 35044, ms = 35048;
var Zl = "300 es", gn = 2e3, Hs = 2001;
var On = class {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    let n = this._listeners;
    n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
  }
  hasEventListener(t, e) {
    let n = this._listeners;
    return n === void 0 ? false : n[t] !== void 0 && n[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    let n = this._listeners;
    if (n === void 0) return;
    let s = n[t];
    if (s !== void 0) {
      let r = s.indexOf(e);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    let e = this._listeners;
    if (e === void 0) return;
    let n = e[t.type];
    if (n !== void 0) {
      t.target = this;
      let s = n.slice(0);
      for (let r = 0, a = s.length; r < a; r++) s[r].call(this, t);
      t.target = null;
    }
  }
}, Be = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15",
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
var Yo = Math.PI / 180, Ws = 180 / Math.PI;
function gs() {
  let i27 = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (Be[i27 & 255] + Be[i27 >> 8 & 255] + Be[i27 >> 16 & 255] + Be[i27 >> 24 & 255] + "-" + Be[t & 255] + Be[t >> 8 & 255] + "-" + Be[t >> 16 & 15 | 64] + Be[t >> 24 & 255] + "-" + Be[e & 63 | 128] + Be[e >> 8 & 255] + "-" + Be[e >> 16 & 255] + Be[e >> 24 & 255] + Be[n & 255] + Be[n >> 8 & 255] + Be[n >> 16 & 255] + Be[n >> 24 & 255]).toLowerCase();
}
function se(i27, t, e) {
  return Math.max(t, Math.min(e, i27));
}
function Hu(i27, t) {
  return (i27 % t + t) % t;
}
function Zo(i27, t, e) {
  return (1 - e) * i27 + e * t;
}
function Ps(i27, t) {
  switch (t.constructor) {
    case Float32Array:
      return i27;
    case Uint32Array:
      return i27 / 4294967295;
    case Uint16Array:
      return i27 / 65535;
    case Uint8Array:
      return i27 / 255;
    case Int32Array:
      return Math.max(i27 / 2147483647, -1);
    case Int16Array:
      return Math.max(i27 / 32767, -1);
    case Int8Array:
      return Math.max(i27 / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function Xe(i27, t) {
  switch (t.constructor) {
    case Float32Array:
      return i27;
    case Uint32Array:
      return Math.round(i27 * 4294967295);
    case Uint16Array:
      return Math.round(i27 * 65535);
    case Uint8Array:
      return Math.round(i27 * 255);
    case Int32Array:
      return Math.round(i27 * 2147483647);
    case Int16Array:
      return Math.round(i27 * 32767);
    case Int8Array:
      return Math.round(i27 * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
var ct = class i {
  constructor(t = 0, e = 0) {
    i.prototype.isVector2 = true, this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    let e = this.x, n = this.y, s = t.elements;
    return this.x = s[0] * e + s[3] * n + s[6], this.y = s[1] * e + s[4] * n + s[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = se(this.x, t.x, e.x), this.y = se(this.y, t.y, e.y), this;
  }
  clampScalar(t, e) {
    return this.x = se(this.x, t, e), this.y = se(this.y, t, e), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(se(n, t, e));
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
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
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
  angleTo(t) {
    let e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    let n = this.dot(t) / e;
    return Math.acos(se(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    let e = this.x - t.x, n = this.y - t.y;
    return e * e + n * n;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    let n = Math.cos(e), s = Math.sin(e), r = this.x - t.x, a = this.y - t.y;
    return this.x = r * n - a * s + t.x, this.y = r * s + a * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}, zn = class {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    this.isQuaternion = true, this._x = t, this._y = e, this._z = n, this._w = s;
  }
  static slerpFlat(t, e, n, s, r, a, o) {
    let c = n[s + 0], l = n[s + 1], h = n[s + 2], d = n[s + 3], m = r[a + 0], g = r[a + 1], y = r[a + 2], _ = r[a + 3];
    if (o === 0) {
      t[e + 0] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = d;
      return;
    }
    if (o === 1) {
      t[e + 0] = m, t[e + 1] = g, t[e + 2] = y, t[e + 3] = _;
      return;
    }
    if (d !== _ || c !== m || l !== g || h !== y) {
      let f = 1 - o, p = c * m + l * g + h * y + d * _, b = p >= 0 ? 1 : -1, T = 1 - p * p;
      if (T > Number.EPSILON) {
        let C = Math.sqrt(T), x = Math.atan2(C, p * b);
        f = Math.sin(f * x) / C, o = Math.sin(o * x) / C;
      }
      let v = o * b;
      if (c = c * f + m * v, l = l * f + g * v, h = h * f + y * v, d = d * f + _ * v, f === 1 - o) {
        let C = 1 / Math.sqrt(c * c + l * l + h * h + d * d);
        c *= C, l *= C, h *= C, d *= C;
      }
    }
    t[e] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = d;
  }
  static multiplyQuaternionsFlat(t, e, n, s, r, a) {
    let o = n[s], c = n[s + 1], l = n[s + 2], h = n[s + 3], d = r[a], m = r[a + 1], g = r[a + 2], y = r[a + 3];
    return t[e] = o * y + h * d + c * g - l * m, t[e + 1] = c * y + h * m + l * d - o * g, t[e + 2] = l * y + h * g + o * m - c * d, t[e + 3] = h * y - o * d - c * m - l * g,
 t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, n, s) {
    return this._x = t, this._y = e, this._z = n, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = true) {
    let n = t._x, s = t._y, r = t._z, a = t._order, o = Math.cos, c = Math.sin, l = o(n / 2), h = o(s / 2), d = o(r / 2), m = c(n / 2), g = c(s / 2),
 y = c(r / 2);
    switch (a) {
      case "XYZ":
        this._x = m * h * d + l * g * y, this._y = l * g * d - m * h * y, this._z = l * h * y + m * g * d, this._w = l * h * d - m * g * y;
        break;
      case "YXZ":
        this._x = m * h * d + l * g * y, this._y = l * g * d - m * h * y, this._z = l * h * y - m * g * d, this._w = l * h * d + m * g * y;
        break;
      case "ZXY":
        this._x = m * h * d - l * g * y, this._y = l * g * d + m * h * y, this._z = l * h * y + m * g * d, this._w = l * h * d - m * g * y;
        break;
      case "ZYX":
        this._x = m * h * d - l * g * y, this._y = l * g * d + m * h * y, this._z = l * h * y - m * g * d, this._w = l * h * d + m * g * y;
        break;
      case "YZX":
        this._x = m * h * d + l * g * y, this._y = l * g * d + m * h * y, this._z = l * h * y - m * g * d, this._w = l * h * d - m * g * y;
        break;
      case "XZY":
        this._x = m * h * d - l * g * y, this._y = l * g * d - m * h * y, this._z = l * h * y + m * g * d, this._w = l * h * d + m * g * y;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return e === true && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    let n = e / 2, s = Math.sin(n);
    return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    let e = t.elements, n = e[0], s = e[4], r = e[8], a = e[1], o = e[5], c = e[9], l = e[2], h = e[6], d = e[10], m = n + o + d;
    if (m > 0) {
      let g = 0.5 / Math.sqrt(m + 1);
      this._w = 0.25 / g, this._x = (h - c) * g, this._y = (r - l) * g, this._z = (a - s) * g;
    } else if (n > o && n > d) {
      let g = 2 * Math.sqrt(1 + n - o - d);
      this._w = (h - c) / g, this._x = 0.25 * g, this._y = (s + a) / g, this._z = (r + l) / g;
    } else if (o > d) {
      let g = 2 * Math.sqrt(1 + o - n - d);
      this._w = (r - l) / g, this._x = (s + a) / g, this._y = 0.25 * g, this._z = (c + h) / g;
    } else {
      let g = 2 * Math.sqrt(1 + d - n - o);
      this._w = (a - s) / g, this._x = (r + l) / g, this._y = (c + h) / g, this._z = 0.25 * g;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < 1e-8 ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z,
 this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n),
 this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(se(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    let n = this.angleTo(t);
    if (n === 0) return this;
    let s = Math.min(1, e / n);
    return this.slerp(t, s), this;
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
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t,
 this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    let n = t._x, s = t._y, r = t._z, a = t._w, o = e._x, c = e._y, l = e._z, h = e._w;
    return this._x = n * h + a * o + s * l - r * c, this._y = s * h + a * c + r * o - n * l, this._z = r * h + a * l + n * c - s * o, this._w = a * h - n * o - s * c - r * l,
 this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    let n = this._x, s = this._y, r = this._z, a = this._w, o = a * t._w + n * t._x + s * t._y + r * t._z;
    if (o < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, o = -o) : this.copy(t), o >= 1) return this._w = a, this._x = n,
 this._y = s, this._z = r, this;
    let c = 1 - o * o;
    if (c <= Number.EPSILON) {
      let g = 1 - e;
      return this._w = g * a + e * this._w, this._x = g * n + e * this._x, this._y = g * s + e * this._y, this._z = g * r + e * this._z, this.normalize(),
 this;
    }
    let l = Math.sqrt(c), h = Math.atan2(l, o), d = Math.sin((1 - e) * h) / l, m = Math.sin(e * h) / l;
    return this._w = a * d + this._w * m, this._x = n * d + this._x * m, this._y = s * d + this._y * m, this._z = r * d + this._z * m, this._onChangeCallback(),
 this;
  }
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  random() {
    let t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(s * Math.sin(t), s * Math.cos(t), r * Math.sin(e), r * Math.cos(e));
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}, k = class i2 {
  constructor(t = 0, e = 0, n = 0) {
    i2.prototype.isVector3 = true, this.x = t, this.y = e, this.z = n;
  }
  set(t, e, n) {
    return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion(Rc.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(Rc.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    let e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * s, this.y = r[1] * e + r[4] * n + r[7] * s, this.z = r[2] * e + r[5] * n + r[8] * s, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    let e = this.x, n = this.y, s = this.z, r = t.elements, a = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * a, this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * a, this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * a,
 this;
  }
  applyQuaternion(t) {
    let e = this.x, n = this.y, s = this.z, r = t.x, a = t.y, o = t.z, c = t.w, l = 2 * (a * s - o * n), h = 2 * (o * e - r * s), d = 2 * (r * n - a * e);
    return this.x = e + c * l + a * d - o * h, this.y = n + c * h + o * l - r * d, this.z = s + c * d + r * h - a * l, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    let e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * n + r[8] * s, this.y = r[1] * e + r[5] * n + r[9] * s, this.z = r[2] * e + r[6] * n + r[10] * s, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = se(this.x, t.x, e.x), this.y = se(this.y, t.y, e.y), this.z = se(this.z, t.z, e.z), this;
  }
  clampScalar(t, e) {
    return this.x = se(this.x, t, e), this.y = se(this.y, t, e), this.z = se(this.z, t, e), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(se(n, t, e));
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
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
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
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    let n = t.x, s = t.y, r = t.z, a = e.x, o = e.y, c = e.z;
    return this.x = s * c - r * o, this.y = r * a - n * c, this.z = n * o - s * a, this;
  }
  projectOnVector(t) {
    let e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    let n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return $o.copy(this).projectOnVector(t), this.sub($o);
  }
  reflect(t) {
    return this.sub($o.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    let e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    let n = this.dot(t) / e;
    return Math.acos(se(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    let e = this.x - t.x, n = this.y - t.y, s = this.z - t.z;
    return e * e + n * n + s * s;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    let s = Math.sin(e) * t;
    return this.x = s * Math.sin(n), this.y = Math.cos(e) * t, this.z = s * Math.cos(n), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, n) {
    return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    let e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    let e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), s = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = s, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    let t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, n = Math.sqrt(1 - e * e);
    return this.x = n * Math.cos(t), this.y = e, this.z = n * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}, $o = new k(), Rc = new zn(), te = class i3 {
  constructor(t, e, n, s, r, a, o, c, l) {
    i3.prototype.isMatrix3 = true, this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, s, r, a, o, c, l);
  }
  set(t, e, n, s, r, a, o, c, l) {
    let h = this.elements;
    return h[0] = t, h[1] = s, h[2] = o, h[3] = e, h[4] = r, h[5] = c, h[6] = n, h[7] = a, h[8] = l, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
  }
  copy(t) {
    let e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    let e = t.elements;
    return this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    let n = t.elements, s = e.elements, r = this.elements, a = n[0], o = n[3], c = n[6], l = n[1], h = n[4], d = n[7], m = n[2], g = n[5], y = n[8],
 _ = s[0], f = s[3], p = s[6], b = s[1], T = s[4], v = s[7], C = s[2], x = s[5], M = s[8];
    return r[0] = a * _ + o * b + c * C, r[3] = a * f + o * T + c * x, r[6] = a * p + o * v + c * M, r[1] = l * _ + h * b + d * C, r[4] = l * f + h * T + d * x,
 r[7] = l * p + h * v + d * M, r[2] = m * _ + g * b + y * C, r[5] = m * f + g * T + y * x, r[8] = m * p + g * v + y * M, this;
  }
  multiplyScalar(t) {
    let e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    let t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], c = t[6], l = t[7], h = t[8];
    return e * a * h - e * o * l - n * r * h + n * o * c + s * r * l - s * a * c;
  }
  invert() {
    let t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], c = t[6], l = t[7], h = t[8], d = h * a - o * l, m = o * c - h * r,
 g = l * r - a * c, y = e * d + n * m + s * g;
    if (y === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    let _ = 1 / y;
    return t[0] = d * _, t[1] = (s * l - h * n) * _, t[2] = (o * n - s * a) * _, t[3] = m * _, t[4] = (h * e - s * c) * _, t[5] = (s * r - o * e) * _,
 t[6] = g * _, t[7] = (n * c - l * e) * _, t[8] = (a * e - n * r) * _, this;
  }
  transpose() {
    let t, e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    let e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, n, s, r, a, o) {
    let c = Math.cos(r), l = Math.sin(r);
    return this.set(n * c, n * l, -n * (c * a + l * o) + a + t, -s * l, s * c, -s * (-l * a + c * o) + o + e, 0, 0, 1), this;
  }
  scale(t, e) {
    return this.premultiply(Jo.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(Jo.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(Jo.makeTranslation(t, e)), this;
  }
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1), this;
  }
  makeRotation(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(e, -n, 0, n, e, 0, 0, 0, 1), this;
  }
  makeScale(t, e) {
    return this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this;
  }
  equals(t) {
    let e = this.elements, n = t.elements;
    for (let s = 0; s < 9; s++) if (e[s] !== n[s]) return false;
    return true;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    let n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7],
 t[e + 8] = n[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}, Jo = new te();
function $l(i27) {
  for (let t = i27.length - 1; t >= 0; --t) if (i27[t] >= 65535) return true;
  return false;
}
function Xs(i27) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i27);
}
function Nh() {
  let i27 = Xs("canvas");
  return i27.style.display = "block", i27;
}
var Pc = {};
function ns(i27) {
  i27 in Pc || (Pc[i27] = true, console.warn(i27));
}
function Bh(i27, t, e) {
  return new Promise(function(n, s) {
    function r() {
      switch (i27.clientWaitSync(t, i27.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i27.WAIT_FAILED:
          s();
          break;
        case i27.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
var Ic = new te().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), Dc = new te().set(3.2409699,
 -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
function Wu() {
  let i27 = { enabled: true, workingColorSpace: bi, spaces: {}, convert: function(s, r, a) {
    return this.enabled === false || r === a || !r || !a || (this.spaces[r].transfer === he && (s.r = Nn(s.r), s.g = Nn(s.g), s.b = Nn(s.b)),
 this.spaces[r].primaries !== this.spaces[a].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === he && (s.r = ts(s.r),
 s.g = ts(s.g), s.b = ts(s.b))), s;
  }, workingToColorSpace: function(s, r) {
    return this.convert(s, this.workingColorSpace, r);
  }, colorSpaceToWorking: function(s, r) {
    return this.convert(s, r, this.workingColorSpace);
  }, getPrimaries: function(s) {
    return this.spaces[s].primaries;
  }, getTransfer: function(s) {
    return s === Hn ? Vs : this.spaces[s].transfer;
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
    return ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."), i27.workingToColorSpace(s, r);
  }, toWorkingColorSpace: function(s, r) {
    return ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."), i27.colorSpaceToWorking(s, r);
  } }, t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], e = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
  return i27.define({ [bi]: { primaries: t, whitePoint: n, transfer: Vs, toXYZ: Ic, fromXYZ: Dc, luminanceCoefficients: e, workingColorSpaceConfig: {
 unpackColorSpace: Fe }, outputColorSpaceConfig: { drawingBufferColorSpace: Fe } }, [Fe]: { primaries: t, whitePoint: n, transfer: he, toXYZ: Ic,
 fromXYZ: Dc, luminanceCoefficients: e, outputColorSpaceConfig: { drawingBufferColorSpace: Fe } } }), i27;
}
var ae = Wu();
function Nn(i27) {
  return i27 < 0.04045 ? i27 * 0.0773993808 : Math.pow(i27 * 0.9478672986 + 0.0521327014, 2.4);
}
function ts(i27) {
  return i27 < 31308e-7 ? i27 * 12.92 : 1.055 * Math.pow(i27, 0.41666) - 0.055;
}
var Gi, ra = class {
  static getDataURL(t, e = "image/png") {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
    let n;
    if (t instanceof HTMLCanvasElement) n = t;
    else {
      Gi === void 0 && (Gi = Xs("canvas")), Gi.width = t.width, Gi.height = t.height;
      let s = Gi.getContext("2d");
      t instanceof ImageData ? s.putImageData(t, 0, 0) : s.drawImage(t, 0, 0, t.width, t.height), n = Gi;
    }
    return n.toDataURL(e);
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {

      let e = Xs("canvas");
      e.width = t.width, e.height = t.height;
      let n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      let s = n.getImageData(0, 0, t.width, t.height), r = s.data;
      for (let a = 0; a < r.length; a++) r[a] = Nn(r[a] / 255) * 255;
      return n.putImageData(s, 0, 0), e;
    } else if (t.data) {
      let e = t.data.slice(0);
      for (let n = 0; n < e.length; n++) e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(Nn(e[n] / 255) * 255) : e[n] = Nn(e[n]);
      return { data: e, width: t.width, height: t.height };
    } else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}, Xu = 0, is = class {
  constructor(t = null) {
    this.isSource = true, Object.defineProperty(this, "id", { value: Xu++ }), this.uuid = gs(), this.data = t, this.dataReady = true, this.version = 0;
  }
  getSize(t) {
    let e = this.data;
    return typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement ? t.set(e.videoWidth, e.videoHeight, 0) : e instanceof VideoFrame ? t.set(e.displayHeight,
 e.displayWidth, 0) : e !== null ? t.set(e.width, e.height, e.depth || 0) : t.set(0, 0, 0), t;
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
    let n = { uuid: this.uuid, url: "" }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let a = 0, o = s.length; a < o; a++) s[a].isDataTexture ? r.push(Ko(s[a].image)) : r.push(Ko(s[a]));
      } else r = Ko(s);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
};
function Ko(i27) {
  return typeof HTMLImageElement < "u" && i27 instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i27 instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i27 instanceof ImageBitmap ? ra.getDataURL(i27) : i27.data ? {
 data: Array.from(i27.data), width: i27.width, height: i27.height, type: i27.data.constructor.name } : (console.warn("THREE.Texture: Unable to serialize Texture."),
 {});
}
var qu = 0, Qo = new k(), He = class i4 extends On {
  constructor(t = i4.DEFAULT_IMAGE, e = i4.DEFAULT_MAPPING, n = ti, s = ti, r = yn, a = ai, o = un, c = Mn, l = i4.DEFAULT_ANISOTROPY, h = Hn) {

    super(), this.isTexture = true, Object.defineProperty(this, "id", { value: qu++ }), this.uuid = gs(), this.name = "", this.source = new is(t),
 this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = a, this.anisotropy = l,
 this.format = o, this.internalFormat = null, this.type = c, this.offset = new ct(0, 0), this.repeat = new ct(1, 1), this.center = new ct(0,
 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new te(), this.generateMipmaps = true, this.premultiplyAlpha = false, this.flipY = true,
 this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null,
 this.isRenderTargetTexture = false, this.isArrayTexture = !!(t && t.depth && t.depth > 1), this.pmremVersion = 0;
  }
  get width() {
    return this.source.getSize(Qo).x;
  }
  get height() {
    return this.source.getSize(Qo).y;
  }
  get depth() {
    return this.source.getSize(Qo).z;
  }
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel,
 this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format,
 this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center),
 this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps,
 this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace,
 this.renderTarget = t.renderTarget, this.isRenderTargetTexture = t.isRenderTargetTexture, this.isArrayTexture = t.isArrayTexture, this.userData = JSON.parse(JSON.stringify(t.userData)),
 this.needsUpdate = true, this;
  }
  setValues(t) {
    for (let e in t) {
      let n = t[e];
      if (n === void 0) {
        console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);
        continue;
      }
      let s = this[e];
      if (s === void 0) {
        console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);
        continue;
      }
      s && n && s.isVector2 && n.isVector2 || s && n && s.isVector3 && n.isVector3 || s && n && s.isMatrix3 && n.isMatrix3 ? s.copy(n) : this[e] = n;
    }
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
    let n = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(t).uuid,
 mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x,
 this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type,
 colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps,
 premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== zl) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1) switch (this.wrapS) {
      case Mi:
        t.x = t.x - Math.floor(t.x);
        break;
      case ti:
        t.x = t.x < 0 ? 0 : 1;
        break;
      case ia:
        Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
        break;
    }
    if (t.y < 0 || t.y > 1) switch (this.wrapT) {
      case Mi:
        t.y = t.y - Math.floor(t.y);
        break;
      case ti:
        t.y = t.y < 0 ? 0 : 1;
        break;
      case ia:
        Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
        break;
    }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === true && (this.version++, this.source.needsUpdate = true);
  }
  set needsPMREMUpdate(t) {
    t === true && this.pmremVersion++;
  }
};
He.DEFAULT_IMAGE = null;
He.DEFAULT_MAPPING = zl;
He.DEFAULT_ANISOTROPY = 1;
var de = class i5 {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    i5.prototype.isVector4 = true, this.x = t, this.y = e, this.z = n, this.w = s;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, n, s) {
    return this.x = t, this.y = e, this.z = n, this.w = s, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    let e = this.x, n = this.y, s = this.z, r = this.w, a = t.elements;
    return this.x = a[0] * e + a[4] * n + a[8] * s + a[12] * r, this.y = a[1] * e + a[5] * n + a[9] * s + a[13] * r, this.z = a[2] * e + a[6] * n + a[10] * s + a[14] * r,
 this.w = a[3] * e + a[7] * n + a[11] * s + a[15] * r, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    let e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, n, s, r, c = t.elements, l = c[0], h = c[4], d = c[8], m = c[1], g = c[5], y = c[9], _ = c[2], f = c[6], p = c[10];
    if (Math.abs(h - m) < 0.01 && Math.abs(d - _) < 0.01 && Math.abs(y - f) < 0.01) {
      if (Math.abs(h + m) < 0.1 && Math.abs(d + _) < 0.1 && Math.abs(y + f) < 0.1 && Math.abs(l + g + p - 3) < 0.1) return this.set(1, 0, 0,
 0), this;
      e = Math.PI;
      let T = (l + 1) / 2, v = (g + 1) / 2, C = (p + 1) / 2, x = (h + m) / 4, M = (d + _) / 4, u = (y + f) / 4;
      return T > v && T > C ? T < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(T), s = x / n, r = M / n) : v > C ? v < 0.01 ? (n = 0.707106781,
 s = 0, r = 0.707106781) : (s = Math.sqrt(v), n = x / s, r = u / s) : C < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(C),
 n = M / r, s = u / r), this.set(n, s, r, e), this;
    }
    let b = Math.sqrt((f - y) * (f - y) + (d - _) * (d - _) + (m - h) * (m - h));
    return Math.abs(b) < 1e-3 && (b = 1), this.x = (f - y) / b, this.y = (d - _) / b, this.z = (m - h) / b, this.w = Math.acos((l + g + p - 1) / 2),
 this;
  }
  setFromMatrixPosition(t) {
    let e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = se(this.x, t.x, e.x), this.y = se(this.y, t.y, e.y), this.z = se(this.z, t.z, e.z), this.w = se(this.w, t.w, e.w), this;
  }
  clampScalar(t, e) {
    return this.x = se(this.x, t, e), this.y = se(this.y, t, e), this.z = se(this.z, t, e), this.w = se(this.w, t, e), this;
  }
  clampLength(t, e) {
    let n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(se(n, t, e));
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
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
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
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}, aa = class extends On {
  constructor(t = 1, e = 1, n = {}) {
    super(), n = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: yn, depthBuffer: true, stencilBuffer: false, resolveDepthBuffer: true,
 resolveStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false }, n), this.isRenderTarget = true, this.width = t,
 this.height = e, this.depth = n.depth, this.scissor = new de(0, 0, t, e), this.scissorTest = false, this.viewport = new de(0, 0, t, e);
    let s = { width: t, height: e, depth: n.depth }, r = new He(s);
    this.textures = [];
    let a = n.count;
    for (let o = 0; o < a; o++) this.textures[o] = r.clone(), this.textures[o].isRenderTargetTexture = true, this.textures[o].renderTarget = this;
    this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer,
 this.resolveStencilBuffer = n.resolveStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples,
 this.multiview = n.multiview;
  }
  _setTextureOptions(t = {}) {
    let e = { minFilter: yn, generateMipmaps: false, flipY: false, internalFormat: null };
    t.mapping !== void 0 && (e.mapping = t.mapping), t.wrapS !== void 0 && (e.wrapS = t.wrapS), t.wrapT !== void 0 && (e.wrapT = t.wrapT), t.wrapR !== void 0 && (e.wrapR = t.wrapR),
 t.magFilter !== void 0 && (e.magFilter = t.magFilter), t.minFilter !== void 0 && (e.minFilter = t.minFilter), t.format !== void 0 && (e.format = t.format),
 t.type !== void 0 && (e.type = t.type), t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy), t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace),
 t.flipY !== void 0 && (e.flipY = t.flipY), t.generateMipmaps !== void 0 && (e.generateMipmaps = t.generateMipmaps), t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat);
    for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(e);
  }
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  set depthTexture(t) {
    this._depthTexture !== null && (this._depthTexture.renderTarget = null), t !== null && (t.renderTarget = this), this._depthTexture = t;
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(t, e, n = 1) {
    if (this.width !== t || this.height !== e || this.depth !== n) {
      this.width = t, this.height = e, this.depth = n;
      for (let s = 0, r = this.textures.length; s < r; s++) this.textures[s].image.width = t, this.textures[s].image.height = e, this.textures[s].image.depth = n,
 this.textures[s].isArrayTexture = this.textures[s].image.depth > 1;
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport),
 this.textures.length = 0;
    for (let e = 0, n = t.textures.length; e < n; e++) {
      this.textures[e] = t.textures[e].clone(), this.textures[e].isRenderTargetTexture = true, this.textures[e].renderTarget = this;
      let s = Object.assign({}, t.textures[e].image);
      this.textures[e].source = new is(s);
    }
    return this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer,
 t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, ze = class extends aa {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = true;
  }
}, qs = class extends He {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isDataArrayTexture = true, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = Ye, this.minFilter = Ye,
 this.wrapR = ti, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
};
var oa = class extends He {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = true, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = Ye, this.minFilter = Ye,
 this.wrapR = ti, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
  }
};
var Tn = class {
  constructor(t = new k(1 / 0, 1 / 0, 1 / 0), e = new k(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = true, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3) this.expandByPoint(fn.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++) this.expandByPoint(fn.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    let n = fn.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
  }
  setFromObject(t, e = false) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, e = false) {
    t.updateWorldMatrix(false, false);
    let n = t.geometry;
    if (n !== void 0) {
      let r = n.getAttribute("position");
      if (e === true && r !== void 0 && t.isInstancedMesh !== true) for (let a = 0, o = r.count; a < o; a++) t.isMesh === true ? t.getVertexPosition(a,
 fn) : fn.fromBufferAttribute(r, a), fn.applyMatrix4(t.matrixWorld), this.expandByPoint(fn);
      else t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Dr.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(),
 Dr.copy(n.boundingBox)), Dr.applyMatrix4(t.matrixWorld), this.union(Dr);
    }
    let s = t.children;
    for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], e);
    return this;
  }
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e.set((t.x - this.min.x) / (this.max.x - this.min.x), (t.y - this.min.y) / (this.max.y - this.min.y), (t.z - this.min.z) / (this.max.z - this.min.z));
  }
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, fn), fn.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x),
 t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y),
 t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z),
 e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty()) return false;
    this.getCenter(Is), Lr.subVectors(this.max, Is), Vi.subVectors(t.a, Is), Hi.subVectors(t.b, Is), Wi.subVectors(t.c, Is), Yn.subVectors(Hi,
 Vi), Zn.subVectors(Wi, Hi), pi.subVectors(Vi, Wi);
    let e = [0, -Yn.z, Yn.y, 0, -Zn.z, Zn.y, 0, -pi.z, pi.y, Yn.z, 0, -Yn.x, Zn.z, 0, -Zn.x, pi.z, 0, -pi.x, -Yn.y, Yn.x, 0, -Zn.y, Zn.x, 0,
 -pi.y, pi.x, 0];
    return !jo(e, Vi, Hi, Wi, Lr) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !jo(e, Vi, Hi, Wi, Lr)) ? false : (Ur.crossVectors(Yn, Zn), e = [Ur.x,
 Ur.y, Ur.z], jo(e, Vi, Hi, Wi, Lr));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, fn).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(fn).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (In[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), In[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t),
 In[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), In[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), In[4].set(this.max.x,
 this.min.y, this.min.z).applyMatrix4(t), In[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), In[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t),
 In[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(In), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
  toJSON() {
    return { min: this.min.toArray(), max: this.max.toArray() };
  }
  fromJSON(t) {
    return this.min.fromArray(t.min), this.max.fromArray(t.max), this;
  }
}, In = [new k(), new k(), new k(), new k(), new k(), new k(), new k(), new k()], fn = new k(), Dr = new Tn(), Vi = new k(), Hi = new k(), Wi = new k(),
 Yn = new k(), Zn = new k(), pi = new k(), Is = new k(), Lr = new k(), Ur = new k(), mi = new k();
function jo(i27, t, e, n, s) {
  for (let r = 0, a = i27.length - 3; r <= a; r += 3) {
    mi.fromArray(i27, r);
    let o = s.x * Math.abs(mi.x) + s.y * Math.abs(mi.y) + s.z * Math.abs(mi.z), c = t.dot(mi), l = e.dot(mi), h = n.dot(mi);
    if (Math.max(-Math.max(c, l, h), Math.min(c, l, h)) > o) return false;
  }
  return true;
}
var Yu = new Tn(), Ds = new k(), tl = new k(), ni = class {
  constructor(t = new k(), e = -1) {
    this.isSphere = true, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    let n = this.center;
    e !== void 0 ? n.copy(e) : Yu.setFromPoints(t).getCenter(n);
    let s = 0;
    for (let r = 0, a = t.length; r < a; r++) s = Math.max(s, n.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(s), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    let e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    let n = this.center.distanceToSquared(t);
    return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty()) return this.center.copy(t), this.radius = 0, this;
    Ds.subVectors(t, this.center);
    let e = Ds.lengthSq();
    if (e > this.radius * this.radius) {
      let n = Math.sqrt(e), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(Ds, s / n), this.radius += s;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === true ? this.radius = Math.max(this.radius,
 t.radius) : (tl.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Ds.copy(t.center).add(tl)), this.expandByPoint(Ds.copy(t.center).sub(tl))),
 this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    return { radius: this.radius, center: this.center.toArray() };
  }
  fromJSON(t) {
    return this.radius = t.radius, this.center.fromArray(t.center), this;
  }
}, Dn = new k(), el = new k(), Fr = new k(), $n = new k(), nl = new k(), Nr = new k(), il = new k(), Ys = class {
  constructor(t = new k(), e = new k(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, Dn)), this;
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    let n = e.dot(this.direction);
    return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    let e = Dn.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (Dn.copy(this.origin).addScaledVector(this.direction, e), Dn.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, s) {
    el.copy(t).add(e).multiplyScalar(0.5), Fr.copy(e).sub(t).normalize(), $n.copy(this.origin).sub(el);
    let r = t.distanceTo(e) * 0.5, a = -this.direction.dot(Fr), o = $n.dot(this.direction), c = -$n.dot(Fr), l = $n.lengthSq(), h = Math.abs(1 - a * a),
 d, m, g, y;
    if (h > 0) if (d = a * c - o, m = a * o - c, y = r * h, d >= 0) if (m >= -y) if (m <= y) {
      let _ = 1 / h;
      d *= _, m *= _, g = d * (d + a * m + 2 * o) + m * (a * d + m + 2 * c) + l;
    } else m = r, d = Math.max(0, -(a * m + o)), g = -d * d + m * (m + 2 * c) + l;
    else m = -r, d = Math.max(0, -(a * m + o)), g = -d * d + m * (m + 2 * c) + l;
    else m <= -y ? (d = Math.max(0, -(-a * r + o)), m = d > 0 ? -r : Math.min(Math.max(-r, -c), r), g = -d * d + m * (m + 2 * c) + l) : m <= y ? (d = 0,
 m = Math.min(Math.max(-r, -c), r), g = m * (m + 2 * c) + l) : (d = Math.max(0, -(a * r + o)), m = d > 0 ? r : Math.min(Math.max(-r, -c), r),
 g = -d * d + m * (m + 2 * c) + l);
    else m = a > 0 ? -r : r, d = Math.max(0, -(a * m + o)), g = -d * d + m * (m + 2 * c) + l;
    return n && n.copy(this.origin).addScaledVector(this.direction, d), s && s.copy(el).addScaledVector(Fr, m), g;
  }
  intersectSphere(t, e) {
    Dn.subVectors(t.center, this.origin);
    let n = Dn.dot(this.direction), s = Dn.dot(Dn) - n * n, r = t.radius * t.radius;
    if (s > r) return null;
    let a = Math.sqrt(r - s), o = n - a, c = n + a;
    return c < 0 ? null : o < 0 ? this.at(c, e) : this.at(o, e);
  }
  intersectsSphere(t) {
    return t.radius < 0 ? false : this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    let e = t.normal.dot(this.direction);
    if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    let n = -(this.origin.dot(t.normal) + t.constant) / e;
    return n >= 0 ? n : null;
  }
  intersectPlane(t, e) {
    let n = this.distanceToPlane(t);
    return n === null ? null : this.at(n, e);
  }
  intersectsPlane(t) {
    let e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let n, s, r, a, o, c, l = 1 / this.direction.x, h = 1 / this.direction.y, d = 1 / this.direction.z, m = this.origin;
    return l >= 0 ? (n = (t.min.x - m.x) * l, s = (t.max.x - m.x) * l) : (n = (t.max.x - m.x) * l, s = (t.min.x - m.x) * l), h >= 0 ? (r = (t.min.y - m.y) * h,
 a = (t.max.y - m.y) * h) : (r = (t.max.y - m.y) * h, a = (t.min.y - m.y) * h), n > a || r > s || ((r > n || isNaN(n)) && (n = r), (a < s || isNaN(s)) && (s = a),
 d >= 0 ? (o = (t.min.z - m.z) * d, c = (t.max.z - m.z) * d) : (o = (t.max.z - m.z) * d, c = (t.min.z - m.z) * d), n > c || o > s) || ((o > n || n !== n) && (n = o),
 (c < s || s !== s) && (s = c), s < 0) ? null : this.at(n >= 0 ? n : s, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, Dn) !== null;
  }
  intersectTriangle(t, e, n, s, r) {
    nl.subVectors(e, t), Nr.subVectors(n, t), il.crossVectors(nl, Nr);
    let a = this.direction.dot(il), o;
    if (a > 0) {
      if (s) return null;
      o = 1;
    } else if (a < 0) o = -1, a = -a;
    else return null;
    $n.subVectors(this.origin, t);
    let c = o * this.direction.dot(Nr.crossVectors($n, Nr));
    if (c < 0) return null;
    let l = o * this.direction.dot(nl.cross($n));
    if (l < 0 || c + l > a) return null;
    let h = -o * $n.dot(il);
    return h < 0 ? null : this.at(h / a, r);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, ge = class i6 {
  constructor(t, e, n, s, r, a, o, c, l, h, d, m, g, y, _, f) {
    i6.prototype.isMatrix4 = true, this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], t !== void 0 && this.set(t, e, n, s, r,
 a, o, c, l, h, d, m, g, y, _, f);
  }
  set(t, e, n, s, r, a, o, c, l, h, d, m, g, y, _, f) {
    let p = this.elements;
    return p[0] = t, p[4] = e, p[8] = n, p[12] = s, p[1] = r, p[5] = a, p[9] = o, p[13] = c, p[2] = l, p[6] = h, p[10] = d, p[14] = m, p[3] = g,
 p[7] = y, p[11] = _, p[15] = f, this;
  }
  identity() {
    return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  clone() {
    return new i6().fromArray(this.elements);
  }
  copy(t) {
    let e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9],
 e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
  }
  copyPosition(t) {
    let e = this.elements, n = t.elements;
    return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
  }
  setFromMatrix3(t) {
    let e = t.elements;
    return this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1), this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(t, e, n) {
    return this.set(t.x, e.x, n.x, 0, t.y, e.y, n.y, 0, t.z, e.z, n.z, 0, 0, 0, 0, 1), this;
  }
  extractRotation(t) {
    let e = this.elements, n = t.elements, s = 1 / Xi.setFromMatrixColumn(t, 0).length(), r = 1 / Xi.setFromMatrixColumn(t, 1).length(), a = 1 / Xi.setFromMatrixColumn(t,
 2).length();
    return e[0] = n[0] * s, e[1] = n[1] * s, e[2] = n[2] * s, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * a,
 e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    let e = this.elements, n = t.x, s = t.y, r = t.z, a = Math.cos(n), o = Math.sin(n), c = Math.cos(s), l = Math.sin(s), h = Math.cos(r), d = Math.sin(r);
    if (t.order === "XYZ") {
      let m = a * h, g = a * d, y = o * h, _ = o * d;
      e[0] = c * h, e[4] = -c * d, e[8] = l, e[1] = g + y * l, e[5] = m - _ * l, e[9] = -o * c, e[2] = _ - m * l, e[6] = y + g * l, e[10] = a * c;
    } else if (t.order === "YXZ") {
      let m = c * h, g = c * d, y = l * h, _ = l * d;
      e[0] = m + _ * o, e[4] = y * o - g, e[8] = a * l, e[1] = a * d, e[5] = a * h, e[9] = -o, e[2] = g * o - y, e[6] = _ + m * o, e[10] = a * c;
    } else if (t.order === "ZXY") {
      let m = c * h, g = c * d, y = l * h, _ = l * d;
      e[0] = m - _ * o, e[4] = -a * d, e[8] = y + g * o, e[1] = g + y * o, e[5] = a * h, e[9] = _ - m * o, e[2] = -a * l, e[6] = o, e[10] = a * c;
    } else if (t.order === "ZYX") {
      let m = a * h, g = a * d, y = o * h, _ = o * d;
      e[0] = c * h, e[4] = y * l - g, e[8] = m * l + _, e[1] = c * d, e[5] = _ * l + m, e[9] = g * l - y, e[2] = -l, e[6] = o * c, e[10] = a * c;
    } else if (t.order === "YZX") {
      let m = a * c, g = a * l, y = o * c, _ = o * l;
      e[0] = c * h, e[4] = _ - m * d, e[8] = y * d + g, e[1] = d, e[5] = a * h, e[9] = -o * h, e[2] = -l * h, e[6] = g * d + y, e[10] = m - _ * d;
    } else if (t.order === "XZY") {
      let m = a * c, g = a * l, y = o * c, _ = o * l;
      e[0] = c * h, e[4] = -d, e[8] = l * h, e[1] = m * d + _, e[5] = a * h, e[9] = g * d - y, e[2] = y * d - g, e[6] = o * h, e[10] = _ * d + m;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(Zu, t, $u);
  }
  lookAt(t, e, n) {
    let s = this.elements;
    return Ke.subVectors(t, e), Ke.lengthSq() === 0 && (Ke.z = 1), Ke.normalize(), Jn.crossVectors(n, Ke), Jn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Ke.x += 1e-4 : Ke.z += 1e-4,
 Ke.normalize(), Jn.crossVectors(n, Ke)), Jn.normalize(), Br.crossVectors(Ke, Jn), s[0] = Jn.x, s[4] = Br.x, s[8] = Ke.x, s[1] = Jn.y, s[5] = Br.y,
 s[9] = Ke.y, s[2] = Jn.z, s[6] = Br.z, s[10] = Ke.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    let n = t.elements, s = e.elements, r = this.elements, a = n[0], o = n[4], c = n[8], l = n[12], h = n[1], d = n[5], m = n[9], g = n[13],
 y = n[2], _ = n[6], f = n[10], p = n[14], b = n[3], T = n[7], v = n[11], C = n[15], x = s[0], M = s[4], u = s[8], S = s[12], w = s[1], A = s[5],
 L = s[9], B = s[13], O = s[2], N = s[6], z = s[10], H = s[14], Z = s[3], lt = s[7], ht = s[11], ut = s[15];
    return r[0] = a * x + o * w + c * O + l * Z, r[4] = a * M + o * A + c * N + l * lt, r[8] = a * u + o * L + c * z + l * ht, r[12] = a * S + o * B + c * H + l * ut,
 r[1] = h * x + d * w + m * O + g * Z, r[5] = h * M + d * A + m * N + g * lt, r[9] = h * u + d * L + m * z + g * ht, r[13] = h * S + d * B + m * H + g * ut,
 r[2] = y * x + _ * w + f * O + p * Z, r[6] = y * M + _ * A + f * N + p * lt, r[10] = y * u + _ * L + f * z + p * ht, r[14] = y * S + _ * B + f * H + p * ut,
 r[3] = b * x + T * w + v * O + C * Z, r[7] = b * M + T * A + v * N + C * lt, r[11] = b * u + T * L + v * z + C * ht, r[15] = b * S + T * B + v * H + C * ut,
 this;
  }
  multiplyScalar(t) {
    let e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t,
 e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    let t = this.elements, e = t[0], n = t[4], s = t[8], r = t[12], a = t[1], o = t[5], c = t[9], l = t[13], h = t[2], d = t[6], m = t[10], g = t[14],
 y = t[3], _ = t[7], f = t[11], p = t[15];
    return y * (+r * c * d - s * l * d - r * o * m + n * l * m + s * o * g - n * c * g) + _ * (+e * c * g - e * l * m + r * a * m - s * a * g + s * l * h - r * c * h) + f * (+e * l * d - e * o * g - r * a * d + n * a * g + r * o * h - n * l * h) + p * (-s * o * h - e * c * d + e * o * m + s * a * d - n * a * m + n * c * h);
  }
  transpose() {
    let t = this.elements, e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e,
 e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, n) {
    let s = this.elements;
    return t.isVector3 ? (s[12] = t.x, s[13] = t.y, s[14] = t.z) : (s[12] = t, s[13] = e, s[14] = n), this;
  }
  invert() {
    let t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], c = t[6], l = t[7], h = t[8], d = t[9], m = t[10], g = t[11],
 y = t[12], _ = t[13], f = t[14], p = t[15], b = d * f * l - _ * m * l + _ * c * g - o * f * g - d * c * p + o * m * p, T = y * m * l - h * f * l - y * c * g + a * f * g + h * c * p - a * m * p,
 v = h * _ * l - y * d * l + y * o * g - a * _ * g - h * o * p + a * d * p, C = y * d * c - h * _ * c - y * o * m + a * _ * m + h * o * f - a * d * f,
 x = e * b + n * T + s * v + r * C;
    if (x === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    let M = 1 / x;
    return t[0] = b * M, t[1] = (_ * m * r - d * f * r - _ * s * g + n * f * g + d * s * p - n * m * p) * M, t[2] = (o * f * r - _ * c * r + _ * s * l - n * f * l - o * s * p + n * c * p) * M,
 t[3] = (d * c * r - o * m * r - d * s * l + n * m * l + o * s * g - n * c * g) * M, t[4] = T * M, t[5] = (h * f * r - y * m * r + y * s * g - e * f * g - h * s * p + e * m * p) * M,
 t[6] = (y * c * r - a * f * r - y * s * l + e * f * l + a * s * p - e * c * p) * M, t[7] = (a * m * r - h * c * r + h * s * l - e * m * l - a * s * g + e * c * g) * M,
 t[8] = v * M, t[9] = (y * d * r - h * _ * r - y * n * g + e * _ * g + h * n * p - e * d * p) * M, t[10] = (a * _ * r - y * o * r + y * n * l - e * _ * l - a * n * p + e * o * p) * M,
 t[11] = (h * o * r - a * d * r - h * n * l + e * d * l + a * n * g - e * o * g) * M, t[12] = C * M, t[13] = (h * _ * s - y * d * s + y * n * m - e * _ * m - h * n * f + e * d * f) * M,
 t[14] = (y * o * s - a * _ * s - y * n * c + e * _ * c + a * n * f - e * o * f) * M, t[15] = (a * d * s - h * o * s + h * n * c - e * d * c - a * n * m + e * o * m) * M,
 this;
  }
  scale(t) {
    let e = this.elements, n = t.x, s = t.y, r = t.z;
    return e[0] *= n, e[4] *= s, e[8] *= r, e[1] *= n, e[5] *= s, e[9] *= r, e[2] *= n, e[6] *= s, e[10] *= r, e[3] *= n, e[7] *= s, e[11] *= r,
 this;
  }
  getMaxScaleOnAxis() {
    let t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, s));
  }
  makeTranslation(t, e, n) {
    return t.isVector3 ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1) : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0,
 0, 1), this;
  }
  makeRotationX(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1), this;
  }
  makeRotationY(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1), this;
  }
  makeRotationZ(t) {
    let e = Math.cos(t), n = Math.sin(t);
    return this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
  }
  makeRotationAxis(t, e) {
    let n = Math.cos(e), s = Math.sin(e), r = 1 - n, a = t.x, o = t.y, c = t.z, l = r * a, h = r * o;
    return this.set(l * a + n, l * o - s * c, l * c + s * o, 0, l * o + s * c, h * o + n, h * c - s * a, 0, l * c - s * o, h * c + s * a, r * c * c + n,
 0, 0, 0, 0, 1), this;
  }
  makeScale(t, e, n) {
    return this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
  }
  makeShear(t, e, n, s, r, a) {
    return this.set(1, n, r, 0, t, 1, a, 0, e, s, 1, 0, 0, 0, 0, 1), this;
  }
  compose(t, e, n) {
    let s = this.elements, r = e._x, a = e._y, o = e._z, c = e._w, l = r + r, h = a + a, d = o + o, m = r * l, g = r * h, y = r * d, _ = a * h,
 f = a * d, p = o * d, b = c * l, T = c * h, v = c * d, C = n.x, x = n.y, M = n.z;
    return s[0] = (1 - (_ + p)) * C, s[1] = (g + v) * C, s[2] = (y - T) * C, s[3] = 0, s[4] = (g - v) * x, s[5] = (1 - (m + p)) * x, s[6] = (f + b) * x,
 s[7] = 0, s[8] = (y + T) * M, s[9] = (f - b) * M, s[10] = (1 - (m + _)) * M, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
  }
  decompose(t, e, n) {
    let s = this.elements, r = Xi.set(s[0], s[1], s[2]).length(), a = Xi.set(s[4], s[5], s[6]).length(), o = Xi.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), t.x = s[12], t.y = s[13], t.z = s[14], pn.copy(this);
    let l = 1 / r, h = 1 / a, d = 1 / o;
    return pn.elements[0] *= l, pn.elements[1] *= l, pn.elements[2] *= l, pn.elements[4] *= h, pn.elements[5] *= h, pn.elements[6] *= h, pn.elements[8] *= d,
 pn.elements[9] *= d, pn.elements[10] *= d, e.setFromRotationMatrix(pn), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(t, e, n, s, r, a, o = gn, c = false) {
    let l = this.elements, h = 2 * r / (e - t), d = 2 * r / (n - s), m = (e + t) / (e - t), g = (n + s) / (n - s), y, _;
    if (c) y = r / (a - r), _ = a * r / (a - r);
    else if (o === gn) y = -(a + r) / (a - r), _ = -2 * a * r / (a - r);
    else if (o === Hs) y = -a / (a - r), _ = -a * r / (a - r);
    else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return l[0] = h, l[4] = 0, l[8] = m, l[12] = 0, l[1] = 0, l[5] = d, l[9] = g, l[13] = 0, l[2] = 0, l[6] = 0, l[10] = y, l[14] = _, l[3] = 0,
 l[7] = 0, l[11] = -1, l[15] = 0, this;
  }
  makeOrthographic(t, e, n, s, r, a, o = gn, c = false) {
    let l = this.elements, h = 2 / (e - t), d = 2 / (n - s), m = -(e + t) / (e - t), g = -(n + s) / (n - s), y, _;
    if (c) y = 1 / (a - r), _ = a / (a - r);
    else if (o === gn) y = -2 / (a - r), _ = -(a + r) / (a - r);
    else if (o === Hs) y = -1 / (a - r), _ = -r / (a - r);
    else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return l[0] = h, l[4] = 0, l[8] = 0, l[12] = m, l[1] = 0, l[5] = d, l[9] = 0, l[13] = g, l[2] = 0, l[6] = 0, l[10] = y, l[14] = _, l[3] = 0,
 l[7] = 0, l[11] = 0, l[15] = 1, this;
  }
  equals(t) {
    let e = this.elements, n = t.elements;
    for (let s = 0; s < 16; s++) if (e[s] !== n[s]) return false;
    return true;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    let n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7],
 t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15],
 t;
  }
}, Xi = new k(), pn = new ge(), Zu = new k(0, 0, 0), $u = new k(1, 1, 1), Jn = new k(), Br = new k(), Ke = new k(), Lc = new ge(), Uc = new zn(),
 cn = class i7 {
  constructor(t = 0, e = 0, n = 0, s = i7.DEFAULT_ORDER) {
    this.isEuler = true, this._x = t, this._y = e, this._z = n, this._order = s;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, e, n, s = this._order) {
    return this._x = t, this._y = e, this._z = n, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, n = true) {
    let s = t.elements, r = s[0], a = s[4], o = s[8], c = s[1], l = s[5], h = s[9], d = s[2], m = s[6], g = s[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(se(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, g), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(m,
 l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-se(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, g), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-d,
 r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(se(m, -1, 1)), Math.abs(m) < 0.9999999 ? (this._y = Math.atan2(-d, g), this._z = Math.atan2(-a, l)) : (this._y = 0,
 this._z = Math.atan2(c, r));
        break;
      case "ZYX":
        this._y = Math.asin(-se(d, -1, 1)), Math.abs(d) < 0.9999999 ? (this._x = Math.atan2(m, g), this._z = Math.atan2(c, r)) : (this._x = 0,
 this._z = Math.atan2(-a, l));
        break;
      case "YZX":
        this._z = Math.asin(se(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-h, l), this._y = Math.atan2(-d, r)) : (this._x = 0,
 this._y = Math.atan2(o, g));
        break;
      case "XZY":
        this._z = Math.asin(-se(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(m, l), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h,
 g), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === true && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return Lc.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Lc, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return Uc.setFromEuler(this), this.setFromQuaternion(Uc, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
};
cn.DEFAULT_ORDER = "XYZ";
var ss = class {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}, Ju = 0, Fc = new k(), qi = new zn(), Ln = new ge(), Or = new k(), Ls = new k(), Ku = new k(), Qu = new zn(), Nc = new k(1, 0, 0), Bc = new k(0,
 1, 0), Oc = new k(0, 0, 1), zc = { type: "added" }, ju = { type: "removed" }, Yi = { type: "childadded", child: null }, sl = { type: "childremoved",
 child: null }, ve = class i8 extends On {
  constructor() {
    super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: Ju++ }), this.uuid = gs(), this.name = "", this.type = "Object3D",
 this.parent = null, this.children = [], this.up = i8.DEFAULT_UP.clone();
    let t = new k(), e = new cn(), n = new zn(), s = new k(1, 1, 1);
    function r() {
      n.setFromEuler(e, false);
    }
    function a() {
      e.setFromQuaternion(n, void 0, false);
    }
    e._onChange(r), n._onChange(a), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: t }, rotation: {
 configurable: true, enumerable: true, value: e }, quaternion: { configurable: true, enumerable: true, value: n }, scale: { configurable: true,
 enumerable: true, value: s }, modelViewMatrix: { value: new ge() }, normalMatrix: { value: new te() } }), this.matrix = new ge(), this.matrixWorld = new ge(),
 this.matrixAutoUpdate = i8.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = i8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = false,
 this.layers = new ss(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0,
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
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, true);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return qi.setFromAxisAngle(t, e), this.quaternion.multiply(qi), this;
  }
  rotateOnWorldAxis(t, e) {
    return qi.setFromAxisAngle(t, e), this.quaternion.premultiply(qi), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(Nc, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(Bc, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(Oc, t);
  }
  translateOnAxis(t, e) {
    return Fc.copy(t).applyQuaternion(this.quaternion), this.position.add(Fc.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(Nc, t);
  }
  translateY(t) {
    return this.translateOnAxis(Bc, t);
  }
  translateZ(t) {
    return this.translateOnAxis(Oc, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(true, false), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(true, false), t.applyMatrix4(Ln.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? Or.copy(t) : Or.set(t, e, n);
    let s = this.parent;
    this.updateWorldMatrix(true, false), Ls.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Ln.lookAt(Ls, Or, this.up) : Ln.lookAt(Or,
 Ls, this.up), this.quaternion.setFromRotationMatrix(Ln), s && (Ln.extractRotation(s.matrixWorld), qi.setFromRotationMatrix(Ln), this.quaternion.premultiply(qi.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(),
 t.parent = this, this.children.push(t), t.dispatchEvent(zc), Yi.child = t, this.dispatchEvent(Yi), Yi.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",
 t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
      return this;
    }
    let e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(ju), sl.child = t, this.dispatchEvent(sl), sl.child = null),
 this;
  }
  removeFromParent() {
    let t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(true, false), Ln.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(true, false),
 Ln.multiply(t.parent.matrixWorld)), t.applyMatrix4(Ln), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(false,
 true), t.dispatchEvent(zc), Yi.child = t, this.dispatchEvent(Yi), Yi.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, s = this.children.length; n < s; n++) {
      let a = this.children[n].getObjectByProperty(t, e);
      if (a !== void 0) return a;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    let s = this.children;
    for (let r = 0, a = s.length; r < a; r++) s[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(true, false), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Ls, t, Ku), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(Ls, Qu, t), t;
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(true, false);
    let e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    let e = this.children;
    for (let n = 0, s = e.length; n < s; n++) e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === false) return;
    t(this);
    let e = this.children;
    for (let n = 0, s = e.length; n < s; n++) e[n].traverseVisible(t);
  }
  traverseAncestors(t) {
    let e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = true;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,
 this.matrix)), this.matrixWorldNeedsUpdate = false, t = true);
    let e = this.children;
    for (let n = 0, s = e.length; n < s; n++) e[n].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    let n = this.parent;
    if (t === true && n !== null && n.updateWorldMatrix(true, false), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,
 this.matrix)), e === true) {
      let s = this.children;
      for (let r = 0, a = s.length; r < a; r++) s[r].updateWorldMatrix(false, true);
    }
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string", n = {};
    e && (t = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = {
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
 s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.matricesTexture = this._matricesTexture.toJSON(t),
 s.indirectTexture = this._indirectTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()),
 this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON()));
    function r(o, c) {
      return o[c.uuid] === void 0 && (o[c.uuid] = c.toJSON(t)), c.uuid;
    }
    if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)),
 this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (s.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(t.geometries, this.geometry);
      let o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        let c = o.shapes;
        if (Array.isArray(c)) for (let l = 0, h = c.length; l < h; l++) {
          let d = c[l];
          r(t.shapes, d);
        }
        else r(t.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons,
 this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
      let o = [];
      for (let c = 0, l = this.material.length; c < l; c++) o.push(r(t.materials, this.material[c]));
      s.material = o;
    } else s.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let o = 0; o < this.children.length; o++) s.children.push(this.children[o].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        let c = this.animations[o];
        s.animations.push(r(t.animations, c));
      }
    }
    if (e) {
      let o = a(t.geometries), c = a(t.materials), l = a(t.textures), h = a(t.images), d = a(t.shapes), m = a(t.skeletons), g = a(t.animations),
 y = a(t.nodes);
      o.length > 0 && (n.geometries = o), c.length > 0 && (n.materials = c), l.length > 0 && (n.textures = l), h.length > 0 && (n.images = h),
 d.length > 0 && (n.shapes = d), m.length > 0 && (n.skeletons = m), g.length > 0 && (n.animations = g), y.length > 0 && (n.nodes = y);
    }
    return n.object = s, n;
    function a(o) {
      let c = [];
      for (let l in o) {
        let h = o[l];
        delete h.metadata, c.push(h);
      }
      return c;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = true) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion),
 this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate,
 this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow,
 this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(),
 this.userData = JSON.parse(JSON.stringify(t.userData)), e === true) for (let n = 0; n < t.children.length; n++) {
      let s = t.children[n];
      this.add(s.clone());
    }
    return this;
  }
};
ve.DEFAULT_UP = new k(0, 1, 0);
ve.DEFAULT_MATRIX_AUTO_UPDATE = true;
ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = true;
var mn = new k(), Un = new k(), rl = new k(), Fn = new k(), Zi = new k(), $i = new k(), kc = new k(), al = new k(), ol = new k(), ll = new k(),
 cl = new de(), hl = new de(), ul = new de(), jn = class i9 {
  constructor(t = new k(), e = new k(), n = new k()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, s) {
    s.subVectors(n, e), mn.subVectors(t, e), s.cross(mn);
    let r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  static getBarycoord(t, e, n, s, r) {
    mn.subVectors(s, e), Un.subVectors(n, e), rl.subVectors(t, e);
    let a = mn.dot(mn), o = mn.dot(Un), c = mn.dot(rl), l = Un.dot(Un), h = Un.dot(rl), d = a * l - o * o;
    if (d === 0) return r.set(0, 0, 0), null;
    let m = 1 / d, g = (l * c - o * h) * m, y = (a * h - o * c) * m;
    return r.set(1 - g - y, y, g);
  }
  static containsPoint(t, e, n, s) {
    return this.getBarycoord(t, e, n, s, Fn) === null ? false : Fn.x >= 0 && Fn.y >= 0 && Fn.x + Fn.y <= 1;
  }
  static getInterpolation(t, e, n, s, r, a, o, c) {
    return this.getBarycoord(t, e, n, s, Fn) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0),
 c.addScaledVector(r, Fn.x), c.addScaledVector(a, Fn.y), c.addScaledVector(o, Fn.z), c);
  }
  static getInterpolatedAttribute(t, e, n, s, r, a) {
    return cl.setScalar(0), hl.setScalar(0), ul.setScalar(0), cl.fromBufferAttribute(t, e), hl.fromBufferAttribute(t, n), ul.fromBufferAttribute(t,
 s), a.setScalar(0), a.addScaledVector(cl, r.x), a.addScaledVector(hl, r.y), a.addScaledVector(ul, r.z), a;
  }
  static isFrontFacing(t, e, n, s) {
    return mn.subVectors(n, e), Un.subVectors(t, e), mn.cross(Un).dot(s) < 0;
  }
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  setFromPointsAndIndices(t, e, n, s) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this;
  }
  setFromAttributeAndIndices(t, e, n, s) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, s), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return mn.subVectors(this.c, this.b), Un.subVectors(this.a, this.b), mn.cross(Un).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return i9.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return i9.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, s, r) {
    return i9.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
  }
  containsPoint(t) {
    return i9.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return i9.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    let n = this.a, s = this.b, r = this.c, a, o;
    Zi.subVectors(s, n), $i.subVectors(r, n), al.subVectors(t, n);
    let c = Zi.dot(al), l = $i.dot(al);
    if (c <= 0 && l <= 0) return e.copy(n);
    ol.subVectors(t, s);
    let h = Zi.dot(ol), d = $i.dot(ol);
    if (h >= 0 && d <= h) return e.copy(s);
    let m = c * d - h * l;
    if (m <= 0 && c >= 0 && h <= 0) return a = c / (c - h), e.copy(n).addScaledVector(Zi, a);
    ll.subVectors(t, r);
    let g = Zi.dot(ll), y = $i.dot(ll);
    if (y >= 0 && g <= y) return e.copy(r);
    let _ = g * l - c * y;
    if (_ <= 0 && l >= 0 && y <= 0) return o = l / (l - y), e.copy(n).addScaledVector($i, o);
    let f = h * y - g * d;
    if (f <= 0 && d - h >= 0 && g - y >= 0) return kc.subVectors(r, s), o = (d - h) / (d - h + (g - y)), e.copy(s).addScaledVector(kc, o);
    let p = 1 / (f + _ + m);
    return a = _ * p, o = m * p, e.copy(n).addScaledVector(Zi, a).addScaledVector($i, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}, Oh = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244,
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
 Kn = { h: 0, s: 0, l: 0 }, zr = { h: 0, s: 0, l: 0 };
function dl(i27, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? i27 + (t - i27) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i27 + (t - i27) * 6 * (2 / 3 - e) : i27;
}
var Ht = class {
  constructor(t, e, n) {
    return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
  }
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      let s = t;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else this.setRGB(t, e, n);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = Fe) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, ae.colorSpaceToWorking(this,
 e), this;
  }
  setRGB(t, e, n, s = ae.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, ae.colorSpaceToWorking(this, s), this;
  }
  setHSL(t, e, n, s = ae.workingColorSpace) {
    if (t = Hu(t, 1), e = se(e, 0, 1), n = se(n, 0, 1), e === 0) this.r = this.g = this.b = n;
    else {
      let r = n <= 0.5 ? n * (1 + e) : n + e - n * e, a = 2 * n - r;
      this.r = dl(a, r, t + 1 / 3), this.g = dl(a, r, t), this.b = dl(a, r, t - 1 / 3);
    }
    return ae.colorSpaceToWorking(this, s), this;
  }
  setStyle(t, e = Fe) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r, a = s[1], o = s[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1],
 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, e);
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(100, parseInt(r[1],
 10)) / 100, Math.min(100, parseInt(r[2], 10)) / 100, Math.min(100, parseInt(r[3], 10)) / 100, e);
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360,
 parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, e);
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      let r = s[1], a = r.length;
      if (a === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, e);
      if (a === 6) return this.setHex(parseInt(r, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0) return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = Fe) {
    let n = Oh[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = Nn(t.r), this.g = Nn(t.g), this.b = Nn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = ts(t.r), this.g = ts(t.g), this.b = ts(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Fe) {
    return ae.workingToColorSpace(Oe.copy(this), t), Math.round(se(Oe.r * 255, 0, 255)) * 65536 + Math.round(se(Oe.g * 255, 0, 255)) * 256 + Math.round(se(Oe.b * 255,
 0, 255));
  }
  getHexString(t = Fe) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = ae.workingColorSpace) {
    ae.workingToColorSpace(Oe.copy(this), e);
    let n = Oe.r, s = Oe.g, r = Oe.b, a = Math.max(n, s, r), o = Math.min(n, s, r), c, l, h = (o + a) / 2;
    if (o === a) c = 0, l = 0;
    else {
      let d = a - o;
      switch (l = h <= 0.5 ? d / (a + o) : d / (2 - a - o), a) {
        case n:
          c = (s - r) / d + (s < r ? 6 : 0);
          break;
        case s:
          c = (r - n) / d + 2;
          break;
        case r:
          c = (n - s) / d + 4;
          break;
      }
      c /= 6;
    }
    return t.h = c, t.s = l, t.l = h, t;
  }
  getRGB(t, e = ae.workingColorSpace) {
    return ae.workingToColorSpace(Oe.copy(this), e), t.r = Oe.r, t.g = Oe.g, t.b = Oe.b, t;
  }
  getStyle(t = Fe) {
    ae.workingToColorSpace(Oe.copy(this), t);
    let e = Oe.r, n = Oe.g, s = Oe.b;
    return t !== Fe ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(Kn), this.setHSL(Kn.h + t, Kn.s + e, Kn.l + n);
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, n) {
    return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this;
  }
  lerpHSL(t, e) {
    this.getHSL(Kn), t.getHSL(zr);
    let n = Zo(Kn.h, zr.h, e), s = Zo(Kn.s, zr.s, e), r = Zo(Kn.l, zr.l, e);
    return this.setHSL(n, s, r), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    let e = this.r, n = this.g, s = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * n + r[6] * s, this.g = r[1] * e + r[4] * n + r[7] * s, this.b = r[2] * e + r[5] * n + r[8] * s, this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}, Oe = new Ht();
Ht.NAMES = Oh;
var td = 0, kn = class extends On {
  constructor() {
    super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: td++ }), this.uuid = gs(), this.name = "", this.type = "Material",
 this.blending = xn, this.side = Bn, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = ea,
 this.blendDst = na, this.blendEquation = ei, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Ht(0,
 0, 0), this.blendAlpha = 0, this.depthFunc = vi, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = Tl,
 this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = yi, this.stencilZFail = yi, this.stencilZPass = yi, this.stencilWrite = false,
 this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null,
 this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false,
 this.premultipliedAlpha = false, this.forceSinglePass = false, this.allowOverride = true, this.visible = true, this.toneMapped = true, this.userData = {
}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0) for (let e in t) {
      let n = t[e];
      if (n === void 0) {
        console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
        continue;
      }
      let s = this[e];
      if (s === void 0) {
        console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
        continue;
      }
      s && s.isColor ? s.set(n) : s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[e] = n;
    }
  }
  toJSON(t) {
    let e = t === void 0 || typeof t == "string";
    e && (t = { textures: {}, images: {} });
    let n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()),
 this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen),
 this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness),
 this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity),
 this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity),
 this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess),
 this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness),
 this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid),
 this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()),
 this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(t).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid),
 this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR),
 this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid),
 this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid),
 this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation),
 this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid),
 this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid),
 this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid,
 n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, n.bumpScale = this.bumpScale),
 this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()),
 this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, n.displacementScale = this.displacementScale,
 n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid),
 this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid),
 this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid),
 this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid,
 this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()),
 this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
 this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid),
 this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid),
 this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid),
 this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()),
 this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation),
 this.blending !== xn && (n.blending = this.blending), this.side !== Bn && (n.side = this.side), this.vertexColors === true && (n.vertexColors = true),
 this.opacity < 1 && (n.opacity = this.opacity), this.transparent === true && (n.transparent = true), this.blendSrc !== ea && (n.blendSrc = this.blendSrc),
 this.blendDst !== na && (n.blendDst = this.blendDst), this.blendEquation !== ei && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
 this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha),
 this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
 this.depthFunc !== vi && (n.depthFunc = this.depthFunc), this.depthTest === false && (n.depthTest = this.depthTest), this.depthWrite === false && (n.depthWrite = this.depthWrite),
 this.colorWrite === false && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask),
 this.stencilFunc !== Tl && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask),
 this.stencilFail !== yi && (n.stencilFail = this.stencilFail), this.stencilZFail !== yi && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== yi && (n.stencilZPass = this.stencilZPass),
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
        let c = r[o];
        delete c.metadata, a.push(c);
      }
      return a;
    }
    if (e) {
      let r = s(t.textures), a = s(t.images);
      r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a);
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent,
 this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha,
 this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc,
 this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc,
 this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail,
 this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    let e = t.clippingPlanes, n = null;
    if (e !== null) {
      let s = e.length;
      n = new Array(s);
      for (let r = 0; r !== s; ++r) n[r] = e[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide,
 this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor,
 this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage,
 this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped,
 this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
}, gt = class extends kn {
  constructor(t) {
    super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new Ht(16777215), this.map = null, this.lightMap = null,
 this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new cn(),
 this.combine = Ba, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round",
 this.wireframeLinejoin = "round", this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity,
 this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap,
 this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio,
 this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin,
 this.fog = t.fog, this;
  }
};
var Ae = new k(), kr = new ct(), ed = 0, qe = class {
  constructor(t, e, n = false) {
    if (Array.isArray(t)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: ed++ }), this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0,
 this.normalized = n, this.usage = wl, this.updateRanges = [], this.gpuType = bn, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === true && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized,
 this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  copyAt(t, e, n) {
    t *= this.itemSize, n *= e.itemSize;
    for (let s = 0, r = this.itemSize; s < r; s++) this.array[t + s] = e.array[n + s];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2) for (let e = 0, n = this.count; e < n; e++) kr.fromBufferAttribute(this, e), kr.applyMatrix3(t), this.setXY(e, kr.x,
 kr.y);
    else if (this.itemSize === 3) for (let e = 0, n = this.count; e < n; e++) Ae.fromBufferAttribute(this, e), Ae.applyMatrix3(t), this.setXYZ(e,
 Ae.x, Ae.y, Ae.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++) Ae.fromBufferAttribute(this, e), Ae.applyMatrix4(t), this.setXYZ(e, Ae.x, Ae.y, Ae.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++) Ae.fromBufferAttribute(this, e), Ae.applyNormalMatrix(t), this.setXYZ(e, Ae.x, Ae.y, Ae.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++) Ae.fromBufferAttribute(this, e), Ae.transformDirection(t), this.setXYZ(e, Ae.x, Ae.y, Ae.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = Ps(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = Xe(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = Ps(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = Xe(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = Ps(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = Xe(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = Ps(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = Xe(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = Ps(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = Xe(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = Xe(e, this.array), n = Xe(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n,
 this;
  }
  setXYZ(t, e, n, s) {
    return t *= this.itemSize, this.normalized && (e = Xe(e, this.array), n = Xe(n, this.array), s = Xe(s, this.array)), this.array[t + 0] = e,
 this.array[t + 1] = n, this.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t *= this.itemSize, this.normalized && (e = Xe(e, this.array), n = Xe(n, this.array), s = Xe(s, this.array), r = Xe(r, this.array)),
 this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this.array[t + 3] = r, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    let t = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
    return this.name !== "" && (t.name = this.name), this.usage !== wl && (t.usage = this.usage), t;
  }
};
var Zs = class extends qe {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
};
var $s = class extends qe {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
};
var oe = class extends qe {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}, nd = 0, on = new ge(), fl = new ve(), Ji = new k(), Qe = new Tn(), Us = new Tn(), Le = new k(), Ue = class i10 extends On {
  constructor() {
    super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: nd++ }), this.uuid = gs(), this.name = "", this.type = "BufferGeometry",
 this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [],
 this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new ($l(t) ? $s : Zs)(t, 1) : this.index = t, this;
  }
  setIndirect(t) {
    return this.indirect = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, n = 0) {
    this.groups.push({ start: t, count: e, materialIndex: n });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  applyMatrix4(t) {
    let e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = true);
    let n = this.attributes.normal;
    if (n !== void 0) {
      let r = new te().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = true;
    }
    let s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(t), s.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(),
 this;
  }
  applyQuaternion(t) {
    return on.makeRotationFromQuaternion(t), this.applyMatrix4(on), this;
  }
  rotateX(t) {
    return on.makeRotationX(t), this.applyMatrix4(on), this;
  }
  rotateY(t) {
    return on.makeRotationY(t), this.applyMatrix4(on), this;
  }
  rotateZ(t) {
    return on.makeRotationZ(t), this.applyMatrix4(on), this;
  }
  translate(t, e, n) {
    return on.makeTranslation(t, e, n), this.applyMatrix4(on), this;
  }
  scale(t, e, n) {
    return on.makeScale(t, e, n), this.applyMatrix4(on), this;
  }
  lookAt(t) {
    return fl.lookAt(t), fl.updateMatrix(), this.applyMatrix4(fl.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Ji).negate(), this.translate(Ji.x, Ji.y, Ji.z), this;
  }
  setFromPoints(t) {
    let e = this.getAttribute("position");
    if (e === void 0) {
      let n = [];
      for (let s = 0, r = t.length; s < r; s++) {
        let a = t[s];
        n.push(a.x, a.y, a.z || 0);
      }
      this.setAttribute("position", new oe(n, 3));
    } else {
      let n = Math.min(t.length, e.count);
      for (let s = 0; s < n; s++) {
        let r = t[s];
        e.setXYZ(s, r.x, r.y, r.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),
 e.needsUpdate = true;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Tn());
    let t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new k(-1 / 0,
 -1 / 0, -1 / 0), new k(1 / 0, 1 / 0, 1 / 0));
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e) for (let n = 0, s = e.length; n < s; n++) {
        let r = e[n];
        Qe.setFromBufferAttribute(r), this.morphTargetsRelative ? (Le.addVectors(this.boundingBox.min, Qe.min), this.boundingBox.expandByPoint(Le),
 Le.addVectors(this.boundingBox.max, Qe.max), this.boundingBox.expandByPoint(Le)) : (this.boundingBox.expandByPoint(Qe.min), this.boundingBox.expandByPoint(Qe.max));
      }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
 this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new ni());
    let t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new k(),
 1 / 0);
      return;
    }
    if (t) {
      let n = this.boundingSphere.center;
      if (Qe.setFromBufferAttribute(t), e) for (let r = 0, a = e.length; r < a; r++) {
        let o = e[r];
        Us.setFromBufferAttribute(o), this.morphTargetsRelative ? (Le.addVectors(Qe.min, Us.min), Qe.expandByPoint(Le), Le.addVectors(Qe.max,
 Us.max), Qe.expandByPoint(Le)) : (Qe.expandByPoint(Us.min), Qe.expandByPoint(Us.max));
      }
      Qe.getCenter(n);
      let s = 0;
      for (let r = 0, a = t.count; r < a; r++) Le.fromBufferAttribute(t, r), s = Math.max(s, n.distanceToSquared(Le));
      if (e) for (let r = 0, a = e.length; r < a; r++) {
        let o = e[r], c = this.morphTargetsRelative;
        for (let l = 0, h = o.count; l < h; l++) Le.fromBufferAttribute(o, l), c && (Ji.fromBufferAttribute(t, l), Le.add(Ji)), s = Math.max(s,
 n.distanceToSquared(Le));
      }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
 this);
    }
  }
  computeTangents() {
    let t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    let n = e.position, s = e.normal, r = e.uv;
    this.hasAttribute("tangent") === false && this.setAttribute("tangent", new qe(new Float32Array(4 * n.count), 4));
    let a = this.getAttribute("tangent"), o = [], c = [];
    for (let u = 0; u < n.count; u++) o[u] = new k(), c[u] = new k();
    let l = new k(), h = new k(), d = new k(), m = new ct(), g = new ct(), y = new ct(), _ = new k(), f = new k();
    function p(u, S, w) {
      l.fromBufferAttribute(n, u), h.fromBufferAttribute(n, S), d.fromBufferAttribute(n, w), m.fromBufferAttribute(r, u), g.fromBufferAttribute(r,
 S), y.fromBufferAttribute(r, w), h.sub(l), d.sub(l), g.sub(m), y.sub(m);
      let A = 1 / (g.x * y.y - y.x * g.y);
      isFinite(A) && (_.copy(h).multiplyScalar(y.y).addScaledVector(d, -g.y).multiplyScalar(A), f.copy(d).multiplyScalar(g.x).addScaledVector(h,
 -y.x).multiplyScalar(A), o[u].add(_), o[S].add(_), o[w].add(_), c[u].add(f), c[S].add(f), c[w].add(f));
    }
    let b = this.groups;
    b.length === 0 && (b = [{ start: 0, count: t.count }]);
    for (let u = 0, S = b.length; u < S; ++u) {
      let w = b[u], A = w.start, L = w.count;
      for (let B = A, O = A + L; B < O; B += 3) p(t.getX(B + 0), t.getX(B + 1), t.getX(B + 2));
    }
    let T = new k(), v = new k(), C = new k(), x = new k();
    function M(u) {
      C.fromBufferAttribute(s, u), x.copy(C);
      let S = o[u];
      T.copy(S), T.sub(C.multiplyScalar(C.dot(S))).normalize(), v.crossVectors(x, S);
      let A = v.dot(c[u]) < 0 ? -1 : 1;
      a.setXYZW(u, T.x, T.y, T.z, A);
    }
    for (let u = 0, S = b.length; u < S; ++u) {
      let w = b[u], A = w.start, L = w.count;
      for (let B = A, O = A + L; B < O; B += 3) M(t.getX(B + 0)), M(t.getX(B + 1)), M(t.getX(B + 2));
    }
  }
  computeVertexNormals() {
    let t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0) n = new qe(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else for (let m = 0, g = n.count; m < g; m++) n.setXYZ(m, 0, 0, 0);
      let s = new k(), r = new k(), a = new k(), o = new k(), c = new k(), l = new k(), h = new k(), d = new k();
      if (t) for (let m = 0, g = t.count; m < g; m += 3) {
        let y = t.getX(m + 0), _ = t.getX(m + 1), f = t.getX(m + 2);
        s.fromBufferAttribute(e, y), r.fromBufferAttribute(e, _), a.fromBufferAttribute(e, f), h.subVectors(a, r), d.subVectors(s, r), h.cross(d),
 o.fromBufferAttribute(n, y), c.fromBufferAttribute(n, _), l.fromBufferAttribute(n, f), o.add(h), c.add(h), l.add(h), n.setXYZ(y, o.x, o.y, o.z),
 n.setXYZ(_, c.x, c.y, c.z), n.setXYZ(f, l.x, l.y, l.z);
      }
      else for (let m = 0, g = e.count; m < g; m += 3) s.fromBufferAttribute(e, m + 0), r.fromBufferAttribute(e, m + 1), a.fromBufferAttribute(e,
 m + 2), h.subVectors(a, r), d.subVectors(s, r), h.cross(d), n.setXYZ(m + 0, h.x, h.y, h.z), n.setXYZ(m + 1, h.x, h.y, h.z), n.setXYZ(m + 2,
 h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = true;
    }
  }
  normalizeNormals() {
    let t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++) Le.fromBufferAttribute(t, e), Le.normalize(), t.setXYZ(e, Le.x, Le.y, Le.z);
  }
  toNonIndexed() {
    function t(o, c) {
      let l = o.array, h = o.itemSize, d = o.normalized, m = new l.constructor(c.length * h), g = 0, y = 0;
      for (let _ = 0, f = c.length; _ < f; _++) {
        o.isInterleavedBufferAttribute ? g = c[_] * o.data.stride + o.offset : g = c[_] * h;
        for (let p = 0; p < h; p++) m[y++] = l[g++];
      }
      return new qe(m, h, d);
    }
    if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    let e = new i10(), n = this.index.array, s = this.attributes;
    for (let o in s) {
      let c = s[o], l = t(c, n);
      e.setAttribute(o, l);
    }
    let r = this.morphAttributes;
    for (let o in r) {
      let c = [], l = r[o];
      for (let h = 0, d = l.length; h < d; h++) {
        let m = l[h], g = t(m, n);
        c.push(g);
      }
      e.morphAttributes[o] = c;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    let a = this.groups;
    for (let o = 0, c = a.length; o < c; o++) {
      let l = a[o];
      e.addGroup(l.start, l.count, l.materialIndex);
    }
    return e;
  }
  toJSON() {
    let t = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData),
 this.parameters !== void 0) {
      let c = this.parameters;
      for (let l in c) c[l] !== void 0 && (t[l] = c[l]);
      return t;
    }
    t.data = { attributes: {} };
    let e = this.index;
    e !== null && (t.data.index = { type: e.array.constructor.name, array: Array.prototype.slice.call(e.array) });
    let n = this.attributes;
    for (let c in n) {
      let l = n[c];
      t.data.attributes[c] = l.toJSON(t.data);
    }
    let s = {}, r = false;
    for (let c in this.morphAttributes) {
      let l = this.morphAttributes[c], h = [];
      for (let d = 0, m = l.length; d < m; d++) {
        let g = l[d];
        h.push(g.toJSON(t.data));
      }
      h.length > 0 && (s[c] = h, r = true);
    }
    r && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
    let a = this.groups;
    a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
    let o = this.boundingSphere;
    return o !== null && (t.data.boundingSphere = o.toJSON()), t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    let e = {};
    this.name = t.name;
    let n = t.index;
    n !== null && this.setIndex(n.clone());
    let s = t.attributes;
    for (let l in s) {
      let h = s[l];
      this.setAttribute(l, h.clone(e));
    }
    let r = t.morphAttributes;
    for (let l in r) {
      let h = [], d = r[l];
      for (let m = 0, g = d.length; m < g; m++) h.push(d[m].clone(e));
      this.morphAttributes[l] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    let a = t.groups;
    for (let l = 0, h = a.length; l < h; l++) {
      let d = a[l];
      this.addGroup(d.start, d.count, d.materialIndex);
    }
    let o = t.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    let c = t.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count,
 this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}, Gc = new ge(), gi = new Ys(), Gr = new ni(), Vc = new k(), Vr = new k(), Hr = new k(), Wr = new k(), pl = new k(), Xr = new k(), Hc = new k(),
 qr = new k(), tt = class extends ve {
  constructor(t = new Ue(), e = new gt()) {
    super(), this.isMesh = true, this.type = "Mesh", this.geometry = t, this.material = e, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0,
 this.count = 1, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({
}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    let e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      let s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          let o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    let n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, a = n.morphTargetsRelative;
    e.fromBufferAttribute(s, t);
    let o = this.morphTargetInfluences;
    if (r && o) {
      Xr.set(0, 0, 0);
      for (let c = 0, l = r.length; c < l; c++) {
        let h = o[c], d = r[c];
        h !== 0 && (pl.fromBufferAttribute(d, t), a ? Xr.addScaledVector(pl, h) : Xr.addScaledVector(pl.sub(e), h));
      }
      e.add(Xr);
    }
    return e;
  }
  raycast(t, e) {
    let n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Gr.copy(n.boundingSphere), Gr.applyMatrix4(r), gi.copy(t.ray).recast(t.near),
 !(Gr.containsPoint(gi.origin) === false && (gi.intersectSphere(Gr, Vc) === null || gi.origin.distanceToSquared(Vc) > (t.far - t.near) ** 2)) && (Gc.copy(r).invert(),
 gi.copy(t.ray).applyMatrix4(Gc), !(n.boundingBox !== null && gi.intersectsBox(n.boundingBox) === false) && this._computeIntersections(t, e,
 gi)));
  }
  _computeIntersections(t, e, n) {
    let s, r = this.geometry, a = this.material, o = r.index, c = r.attributes.position, l = r.attributes.uv, h = r.attributes.uv1, d = r.attributes.normal,
 m = r.groups, g = r.drawRange;
    if (o !== null) if (Array.isArray(a)) for (let y = 0, _ = m.length; y < _; y++) {
      let f = m[y], p = a[f.materialIndex], b = Math.max(f.start, g.start), T = Math.min(o.count, Math.min(f.start + f.count, g.start + g.count));
      for (let v = b, C = T; v < C; v += 3) {
        let x = o.getX(v), M = o.getX(v + 1), u = o.getX(v + 2);
        s = Yr(this, p, t, n, l, h, d, x, M, u), s && (s.faceIndex = Math.floor(v / 3), s.face.materialIndex = f.materialIndex, e.push(s));
      }
    }
    else {
      let y = Math.max(0, g.start), _ = Math.min(o.count, g.start + g.count);
      for (let f = y, p = _; f < p; f += 3) {
        let b = o.getX(f), T = o.getX(f + 1), v = o.getX(f + 2);
        s = Yr(this, a, t, n, l, h, d, b, T, v), s && (s.faceIndex = Math.floor(f / 3), e.push(s));
      }
    }
    else if (c !== void 0) if (Array.isArray(a)) for (let y = 0, _ = m.length; y < _; y++) {
      let f = m[y], p = a[f.materialIndex], b = Math.max(f.start, g.start), T = Math.min(c.count, Math.min(f.start + f.count, g.start + g.count));
      for (let v = b, C = T; v < C; v += 3) {
        let x = v, M = v + 1, u = v + 2;
        s = Yr(this, p, t, n, l, h, d, x, M, u), s && (s.faceIndex = Math.floor(v / 3), s.face.materialIndex = f.materialIndex, e.push(s));
      }
    }
    else {
      let y = Math.max(0, g.start), _ = Math.min(c.count, g.start + g.count);
      for (let f = y, p = _; f < p; f += 3) {
        let b = f, T = f + 1, v = f + 2;
        s = Yr(this, a, t, n, l, h, d, b, T, v), s && (s.faceIndex = Math.floor(f / 3), e.push(s));
      }
    }
  }
};
function id(i27, t, e, n, s, r, a, o) {
  let c;
  if (t.side === Ne ? c = n.intersectTriangle(a, r, s, true, o) : c = n.intersectTriangle(s, r, a, t.side === Bn, o), c === null) return null;
  qr.copy(o), qr.applyMatrix4(i27.matrixWorld);
  let l = e.ray.origin.distanceTo(qr);
  return l < e.near || l > e.far ? null : { distance: l, point: qr.clone(), object: i27 };
}
function Yr(i27, t, e, n, s, r, a, o, c, l) {
  i27.getVertexPosition(o, Vr), i27.getVertexPosition(c, Hr), i27.getVertexPosition(l, Wr);
  let h = id(i27, t, e, n, Vr, Hr, Wr, Hc);
  if (h) {
    let d = new k();
    jn.getBarycoord(Hc, Vr, Hr, Wr, d), s && (h.uv = jn.getInterpolatedAttribute(s, o, c, l, d, new ct())), r && (h.uv1 = jn.getInterpolatedAttribute(r,
 o, c, l, d, new ct())), a && (h.normal = jn.getInterpolatedAttribute(a, o, c, l, d, new k()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    let m = { a: o, b: c, c: l, normal: new k(), materialIndex: 0 };
    jn.getNormal(Vr, Hr, Wr, m.normal), h.face = m, h.barycoord = d;
  }
  return h;
}
var Pe = class i11 extends Ue {
  constructor(t = 1, e = 1, n = 1, s = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = { width: t, height: e, depth: n, widthSegments: s, heightSegments: r, depthSegments: a };
    let o = this;
    s = Math.floor(s), r = Math.floor(r), a = Math.floor(a);
    let c = [], l = [], h = [], d = [], m = 0, g = 0;
    y("z", "y", "x", -1, -1, n, e, t, a, r, 0), y("z", "y", "x", 1, -1, n, e, -t, a, r, 1), y("x", "z", "y", 1, 1, t, n, e, s, a, 2), y("x",
 "z", "y", 1, -1, t, n, -e, s, a, 3), y("x", "y", "z", 1, -1, t, e, n, s, r, 4), y("x", "y", "z", -1, -1, t, e, -n, s, r, 5), this.setIndex(c),
 this.setAttribute("position", new oe(l, 3)), this.setAttribute("normal", new oe(h, 3)), this.setAttribute("uv", new oe(d, 2));
    function y(_, f, p, b, T, v, C, x, M, u, S) {
      let w = v / M, A = C / u, L = v / 2, B = C / 2, O = x / 2, N = M + 1, z = u + 1, H = 0, Z = 0, lt = new k();
      for (let ht = 0; ht < z; ht++) {
        let ut = ht * A - B;
        for (let dt = 0; dt < N; dt++) {
          let Pt = dt * w - L;
          lt[_] = Pt * b, lt[f] = ut * T, lt[p] = O, l.push(lt.x, lt.y, lt.z), lt[_] = 0, lt[f] = 0, lt[p] = x > 0 ? 1 : -1, h.push(lt.x, lt.y,
 lt.z), d.push(dt / M), d.push(1 - ht / u), H += 1;
        }
      }
      for (let ht = 0; ht < u; ht++) for (let ut = 0; ut < M; ut++) {
        let dt = m + ut + N * ht, Pt = m + ut + N * (ht + 1), mt = m + (ut + 1) + N * (ht + 1), Tt = m + (ut + 1) + N * ht;
        c.push(dt, Pt, Tt), c.push(Pt, mt, Tt), Z += 6;
      }
      o.addGroup(g, Z, S), g += Z, m += H;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i11(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
};
function Ii(i27) {
  let t = {};
  for (let e in i27) {
    t[e] = {};
    for (let n in i27[e]) {
      let s = i27[e][n];
      s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),
 t[e][n] = null) : t[e][n] = s.clone() : Array.isArray(s) ? t[e][n] = s.slice() : t[e][n] = s;
    }
  }
  return t;
}
function Ge(i27) {
  let t = {};
  for (let e = 0; e < i27.length; e++) {
    let n = Ii(i27[e]);
    for (let s in n) t[s] = n[s];
  }
  return t;
}
function sd(i27) {
  let t = [];
  for (let e = 0; e < i27.length; e++) t.push(i27[e].clone());
  return t;
}
function Jl(i27) {
  let t = i27.getRenderTarget();
  return t === null ? i27.outputColorSpace : t.isXRRenderTarget === true ? t.texture.colorSpace : ae.workingColorSpace;
}
var Wn = { clone: Ii, merge: Ge }, rd = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, ad = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, Ce = class extends kn {
  constructor(t) {
    super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = rd,
 this.fragmentShader = ad, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false,
 this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1,
 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = Ii(t.uniforms), this.uniformsGroups = sd(t.uniformsGroups),
 this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog,
 this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (let s in this.uniforms) {
      let a = this.uniforms[s].value;
      a && a.isTexture ? e.uniforms[s] = { type: "t", value: a.toJSON(t).uuid } : a && a.isColor ? e.uniforms[s] = { type: "c", value: a.getHex() } : a && a.isVector2 ? e.uniforms[s] = {
 type: "v2", value: a.toArray() } : a && a.isVector3 ? e.uniforms[s] = { type: "v3", value: a.toArray() } : a && a.isVector4 ? e.uniforms[s] = {
 type: "v4", value: a.toArray() } : a && a.isMatrix3 ? e.uniforms[s] = { type: "m3", value: a.toArray() } : a && a.isMatrix4 ? e.uniforms[s] = {
 type: "m4", value: a.toArray() } : e.uniforms[s] = { value: a };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader,
 e.lights = this.lights, e.clipping = this.clipping;
    let n = {};
    for (let s in this.extensions) this.extensions[s] === true && (n[s] = true);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}, Js = class extends ve {
  constructor() {
    super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new ge(), this.projectionMatrix = new ge(), this.projectionMatrixInverse = new ge(),
 this.coordinateSystem = gn, this._reversedDepth = false;
  }
  get reversedDepth() {
    return this._reversedDepth;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse),
 this.coordinateSystem = t.coordinateSystem, this;
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(t, e) {
    super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, Qn = new k(), Wc = new ct(), Xc = new ct(), Re = class extends Js {
  constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = s, this.focus = 10,
 this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect,
 this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  setFocalLength(t) {
    let e = 0.5 * this.getFilmHeight() / t;
    this.fov = Ws * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  getFocalLength() {
    let t = Math.tan(Yo * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return Ws * 2 * Math.atan(Math.tan(Yo * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(t, e, n) {
    Qn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(Qn.x, Qn.y).multiplyScalar(-t / Qn.z), Qn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
 n.set(Qn.x, Qn.y).multiplyScalar(-t / Qn.z);
  }
  getViewSize(t, e) {
    return this.getViewBounds(t, Wc, Xc), e.subVectors(Xc, Wc);
  }
  setViewOffset(t, e, n, s, r, a) {
    this.aspect = t / e, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }),
 this.view.enabled = true, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r,
 this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let t = this.near, e = t * Math.tan(Yo * 0.5 * this.fov) / this.zoom, n = 2 * e, s = this.aspect * n, r = -0.5 * s, a = this.view;
    if (this.view !== null && this.view.enabled) {
      let c = a.fullWidth, l = a.fullHeight;
      r += a.offsetX * s / c, e -= a.offsetY * n / l, s *= a.width / c, n *= a.height / l;
    }
    let o = this.filmOffset;
    o !== 0 && (r += t * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, e, e - n, t, this.far, this.coordinateSystem,
 this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus,
 e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset,
 e;
  }
}, Ki = -90, Qi = 1, la = class extends ve {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    let s = new Re(Ki, Qi, t, e);
    s.layers = this.layers, this.add(s);
    let r = new Re(Ki, Qi, t, e);
    r.layers = this.layers, this.add(r);
    let a = new Re(Ki, Qi, t, e);
    a.layers = this.layers, this.add(a);
    let o = new Re(Ki, Qi, t, e);
    o.layers = this.layers, this.add(o);
    let c = new Re(Ki, Qi, t, e);
    c.layers = this.layers, this.add(c);
    let l = new Re(Ki, Qi, t, e);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    let t = this.coordinateSystem, e = this.children.concat(), [n, s, r, a, o, c] = e;
    for (let l of e) this.remove(l);
    if (t === gn) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0,
 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
    else if (t === Hs) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0,
 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
    else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (let l of e) this.add(l), l.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    let { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    let [r, a, o, c, l, h] = this.children, d = t.getRenderTarget(), m = t.getActiveCubeFace(), g = t.getActiveMipmapLevel(), y = t.xr.enabled;
    t.xr.enabled = false;
    let _ = n.texture.generateMipmaps;
    n.texture.generateMipmaps = false, t.setRenderTarget(n, 0, s), t.render(e, r), t.setRenderTarget(n, 1, s), t.render(e, a), t.setRenderTarget(n,
 2, s), t.render(e, o), t.setRenderTarget(n, 3, s), t.render(e, c), t.setRenderTarget(n, 4, s), t.render(e, l), n.texture.generateMipmaps = _,
 t.setRenderTarget(n, 5, s), t.render(e, h), t.setRenderTarget(d, m, g), t.xr.enabled = y, n.texture.needsPMREMUpdate = true;
  }
}, Ks = class extends He {
  constructor(t = [], e = Ri, n, s, r, a, o, c, l, h) {
    super(t, e, n, s, r, a, o, c, l, h), this.isCubeTexture = true, this.flipY = false;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}, ca = class extends ze {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = true;
    let n = { width: t, height: t, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new Ks(s), this._setTextureOptions(e), this.texture.isRenderTargetTexture = true;
  }
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter,
 this.texture.magFilter = e.magFilter;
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
			` }, s = new Pe(5, 5, 5), r = new Ce({ name: "CubemapFromEquirect", uniforms: Ii(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader,
 side: Ne, blending: vn });
    r.uniforms.tEquirect.value = e;
    let a = new tt(s, r), o = e.minFilter;
    return e.minFilter === ai && (e.minFilter = yn), new la(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(),
 this;
  }
  clear(t, e = true, n = true, s = true) {
    let r = t.getRenderTarget();
    for (let a = 0; a < 6; a++) t.setRenderTarget(this, a), t.clear(e, n, s);
    t.setRenderTarget(r);
  }
}, bt = class extends ve {
  constructor() {
    super(), this.isGroup = true, this.type = "Group";
  }
}, od = { type: "move" }, rs = class {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new bt(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {
}, this._hand.inputState = { pinching: false }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new bt(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false,
 this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new k(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new k()),
 this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new bt(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false,
 this._grip.linearVelocity = new k(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new k()), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t),
 this;
  }
  connect(t) {
    if (t && t.hand) {
      let e = this._hand;
      if (e) for (let n of t.hand.values()) this._getHandJoint(e, n);
    }
    return this.dispatchEvent({ type: "connected", data: t }), this;
  }
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false),
 this._hand !== null && (this._hand.visible = false), this;
  }
  update(t, e, n) {
    let s = null, r = null, a = null, o = this._targetRay, c = this._grip, l = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (l && t.hand) {
        a = true;
        for (let _ of t.hand.values()) {
          let f = e.getJointPose(_, n), p = this._getHandJoint(l, _);
          f !== null && (p.matrix.fromArray(f.transform.matrix), p.matrix.decompose(p.position, p.rotation, p.scale), p.matrixWorldNeedsUpdate = true,
 p.jointRadius = f.radius), p.visible = f !== null;
        }
        let h = l.joints["index-finger-tip"], d = l.joints["thumb-tip"], m = h.position.distanceTo(d.position), g = 0.02, y = 5e-3;
        l.inputState.pinching && m > g + y ? (l.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: t.handedness,
 target: this })) : !l.inputState.pinching && m <= g - y && (l.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: t.handedness,
 target: this }));
      } else c !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (c.matrix.fromArray(r.transform.matrix), c.matrix.decompose(c.position,
 c.rotation, c.scale), c.matrixWorldNeedsUpdate = true, r.linearVelocity ? (c.hasLinearVelocity = true, c.linearVelocity.copy(r.linearVelocity)) : c.hasLinearVelocity = false,
 r.angularVelocity ? (c.hasAngularVelocity = true, c.angularVelocity.copy(r.angularVelocity)) : c.hasAngularVelocity = false));
      o !== null && (s = e.getPose(t.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (o.matrix.fromArray(s.transform.matrix),
 o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = true, s.linearVelocity ? (o.hasLinearVelocity = true, o.linearVelocity.copy(s.linearVelocity)) : o.hasLinearVelocity = false,
 s.angularVelocity ? (o.hasAngularVelocity = true, o.angularVelocity.copy(s.angularVelocity)) : o.hasAngularVelocity = false, this.dispatchEvent(od)));
    }
    return o !== null && (o.visible = s !== null), c !== null && (c.visible = r !== null), l !== null && (l.visible = a !== null), this;
  }
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      let n = new bt();
      n.matrixAutoUpdate = false, n.visible = false, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}, as = class i12 {
  constructor(t, e = 25e-5) {
    this.isFogExp2 = true, this.name = "", this.color = new Ht(t), this.density = e;
  }
  clone() {
    return new i12(this.color, this.density);
  }
  toJSON() {
    return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
  }
};
var ii = class extends ve {
  constructor() {
    super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0,
 this.backgroundIntensity = 1, this.backgroundRotation = new cn(), this.environmentIntensity = 1, this.environmentRotation = new cn(), this.overrideMaterial = null,
 typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()),
 t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity,
 this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation),
 t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness),
 this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(),
 this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(),
 e;
  }
};
var ha = class extends He {
  constructor(t = null, e = 1, n = 1, s, r, a, o, c, l = Ye, h = Ye, d, m) {
    super(null, a, o, c, l, h, s, r, d, m), this.isDataTexture = true, this.image = { data: t, width: e, height: n }, this.generateMipmaps = false,
 this.flipY = false, this.unpackAlignment = 1;
  }
};
var Qs = class extends qe {
  constructor(t, e, n, s = 1) {
    super(t, e, n), this.isInstancedBufferAttribute = true, this.meshPerAttribute = s;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = true, t;
  }
}, ji = new ge(), qc = new ge(), Zr = [], Yc = new Tn(), ld = new ge(), Fs = new tt(), Ns = new ni(), Ze = class extends tt {
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = true, this.instanceMatrix = new Qs(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null,
 this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < n; s++) this.setMatrixAt(s, ld);
  }
  computeBoundingBox() {
    let t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new Tn()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++) this.getMatrixAt(n, ji), Yc.copy(t.boundingBox).applyMatrix4(ji), this.boundingBox.union(Yc);
  }
  computeBoundingSphere() {
    let t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new ni()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++) this.getMatrixAt(n, ji), Ns.copy(t.boundingSphere).applyMatrix4(ji), this.boundingSphere.union(Ns);
  }
  copy(t, e) {
    return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), t.morphTexture !== null && (this.morphTexture = t.morphTexture.clone()),
 t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()), this.count = t.count, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()),
 t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  getColorAt(t, e) {
    e.fromArray(this.instanceColor.array, t * 3);
  }
  getMatrixAt(t, e) {
    e.fromArray(this.instanceMatrix.array, t * 16);
  }
  getMorphAt(t, e) {
    let n = e.morphTargetInfluences, s = this.morphTexture.source.data.data, r = n.length + 1, a = t * r + 1;
    for (let o = 0; o < n.length; o++) n[o] = s[a + o];
  }
  raycast(t, e) {
    let n = this.matrixWorld, s = this.count;
    if (Fs.geometry = this.geometry, Fs.material = this.material, Fs.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(),
 Ns.copy(this.boundingSphere), Ns.applyMatrix4(n), t.ray.intersectsSphere(Ns) !== false)) for (let r = 0; r < s; r++) {
      this.getMatrixAt(r, ji), qc.multiplyMatrices(n, ji), Fs.matrixWorld = qc, Fs.raycast(t, Zr);
      for (let a = 0, o = Zr.length; a < o; a++) {
        let c = Zr[a];
        c.instanceId = r, c.object = this, e.push(c);
      }
      Zr.length = 0;
    }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new Qs(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array,
 t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    let n = e.morphTargetInfluences, s = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new ha(new Float32Array(s * this.count), s, this.count, Ja, bn));
    let r = this.morphTexture.source.data.data, a = 0;
    for (let l = 0; l < n.length; l++) a += n[l];
    let o = this.geometry.morphTargetsRelative ? 1 : 1 - a, c = s * t;
    r[c] = o, r.set(n, c + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null);
  }
}, ml = new k(), cd = new k(), hd = new te(), ln = class {
  constructor(t = new k(1, 0, 0), e = 0) {
    this.isPlane = true, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, n, s) {
    return this.normal.set(t, e, n), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, n) {
    let s = ml.subVectors(n, e).cross(cd.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    let t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e) {
    let n = t.delta(ml), s = this.normal.dot(n);
    if (s === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    let r = -(t.start.dot(this.normal) + this.constant) / s;
    return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
  }
  intersectsLine(t) {
    let e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end);
    return e < 0 && n > 0 || n < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    let n = e || hd.getNormalMatrix(t), s = this.coplanarPoint(ml).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -s.dot(r), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}, xi = new ni(), ud = new ct(0.5, 0.5), $r = new k(), os = class {
  constructor(t = new ln(), e = new ln(), n = new ln(), s = new ln(), r = new ln(), a = new ln()) {
    this.planes = [t, e, n, s, r, a];
  }
  set(t, e, n, s, r, a) {
    let o = this.planes;
    return o[0].copy(t), o[1].copy(e), o[2].copy(n), o[3].copy(s), o[4].copy(r), o[5].copy(a), this;
  }
  copy(t) {
    let e = this.planes;
    for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = gn, n = false) {
    let s = this.planes, r = t.elements, a = r[0], o = r[1], c = r[2], l = r[3], h = r[4], d = r[5], m = r[6], g = r[7], y = r[8], _ = r[9],
 f = r[10], p = r[11], b = r[12], T = r[13], v = r[14], C = r[15];
    if (s[0].setComponents(l - a, g - h, p - y, C - b).normalize(), s[1].setComponents(l + a, g + h, p + y, C + b).normalize(), s[2].setComponents(l + o,
 g + d, p + _, C + T).normalize(), s[3].setComponents(l - o, g - d, p - _, C - T).normalize(), n) s[4].setComponents(c, m, f, v).normalize(),
 s[5].setComponents(l - c, g - m, p - f, C - v).normalize();
    else if (s[4].setComponents(l - c, g - m, p - f, C - v).normalize(), e === gn) s[5].setComponents(l + c, g + m, p + f, C + v).normalize();
    else if (e === Hs) s[5].setComponents(c, m, f, v).normalize();
    else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0) t.boundingSphere === null && t.computeBoundingSphere(), xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      let e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(xi);
  }
  intersectsSprite(t) {
    xi.center.set(0, 0, 0);
    let e = ud.distanceTo(t.center);
    return xi.radius = 0.7071067811865476 + e, xi.applyMatrix4(t.matrixWorld), this.intersectsSphere(xi);
  }
  intersectsSphere(t) {
    let e = this.planes, n = t.center, s = -t.radius;
    for (let r = 0; r < 6; r++) if (e[r].distanceToPoint(n) < s) return false;
    return true;
  }
  intersectsBox(t) {
    let e = this.planes;
    for (let n = 0; n < 6; n++) {
      let s = e[n];
      if ($r.x = s.normal.x > 0 ? t.max.x : t.min.x, $r.y = s.normal.y > 0 ? t.max.y : t.min.y, $r.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint($r) < 0) return false;
    }
    return true;
  }
  containsPoint(t) {
    let e = this.planes;
    for (let n = 0; n < 6; n++) if (e[n].distanceToPoint(t) < 0) return false;
    return true;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
var js = class extends He {
  constructor(t, e, n, s, r, a, o, c, l) {
    super(t, e, n, s, r, a, o, c, l), this.isCanvasTexture = true, this.needsUpdate = true;
  }
}, tr = class extends He {
  constructor(t, e, n = oi, s, r, a, o = Ye, c = Ye, l, h = es, d = 1) {
    if (h !== es && h !== ps) throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    let m = { width: t, height: e, depth: d };
    super(m, s, r, a, o, c, h, n, l), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.source = new is(Object.assign({}, t.image)), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}, er = class extends He {
  constructor(t = null) {
    super(), this.sourceTexture = t, this.isExternalTexture = true;
  }
  copy(t) {
    return super.copy(t), this.sourceTexture = t.sourceTexture, this;
  }
};
var le = class i13 extends Ue {
  constructor(t = 1, e = 1, n = 1, s = 32, r = 1, a = false, o = 0, c = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: t, radiusBottom: e, height: n, radialSegments: s, heightSegments: r,
 openEnded: a, thetaStart: o, thetaLength: c };
    let l = this;
    s = Math.floor(s), r = Math.floor(r);
    let h = [], d = [], m = [], g = [], y = 0, _ = [], f = n / 2, p = 0;
    b(), a === false && (t > 0 && T(true), e > 0 && T(false)), this.setIndex(h), this.setAttribute("position", new oe(d, 3)), this.setAttribute("normal",
 new oe(m, 3)), this.setAttribute("uv", new oe(g, 2));
    function b() {
      let v = new k(), C = new k(), x = 0, M = (e - t) / n;
      for (let u = 0; u <= r; u++) {
        let S = [], w = u / r, A = w * (e - t) + t;
        for (let L = 0; L <= s; L++) {
          let B = L / s, O = B * c + o, N = Math.sin(O), z = Math.cos(O);
          C.x = A * N, C.y = -w * n + f, C.z = A * z, d.push(C.x, C.y, C.z), v.set(N, M, z).normalize(), m.push(v.x, v.y, v.z), g.push(B, 1 - w),
 S.push(y++);
        }
        _.push(S);
      }
      for (let u = 0; u < s; u++) for (let S = 0; S < r; S++) {
        let w = _[S][u], A = _[S + 1][u], L = _[S + 1][u + 1], B = _[S][u + 1];
        (t > 0 || S !== 0) && (h.push(w, A, B), x += 3), (e > 0 || S !== r - 1) && (h.push(A, L, B), x += 3);
      }
      l.addGroup(p, x, 0), p += x;
    }
    function T(v) {
      let C = y, x = new ct(), M = new k(), u = 0, S = v === true ? t : e, w = v === true ? 1 : -1;
      for (let L = 1; L <= s; L++) d.push(0, f * w, 0), m.push(0, w, 0), g.push(0.5, 0.5), y++;
      let A = y;
      for (let L = 0; L <= s; L++) {
        let O = L / s * c + o, N = Math.cos(O), z = Math.sin(O);
        M.x = S * z, M.y = f * w, M.z = S * N, d.push(M.x, M.y, M.z), m.push(0, w, 0), x.x = N * 0.5 + 0.5, x.y = z * 0.5 * w + 0.5, g.push(x.x,
 x.y), y++;
      }
      for (let L = 0; L < s; L++) {
        let B = C + L, O = A + L;
        v === true ? h.push(O, O + 1, B) : h.push(O + 1, O, B), u += 3;
      }
      l.addGroup(p, u, v === true ? 1 : 2), p += u;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i13(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}, je = class i14 extends le {
  constructor(t = 1, e = 1, n = 32, s = 1, r = false, a = 0, o = Math.PI * 2) {
    super(0, t, e, n, s, r, a, o), this.type = "ConeGeometry", this.parameters = { radius: t, height: e, radialSegments: n, heightSegments: s,
 openEnded: r, thetaStart: a, thetaLength: o };
  }
  static fromJSON(t) {
    return new i14(t.radius, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}, nr = class i15 extends Ue {
  constructor(t = [], e = [], n = 1, s = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = { vertices: t, indices: e, radius: n, detail: s };
    let r = [], a = [];
    o(s), l(n), h(), this.setAttribute("position", new oe(r, 3)), this.setAttribute("normal", new oe(r.slice(), 3)), this.setAttribute("uv",
 new oe(a, 2)), s === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function o(b) {
      let T = new k(), v = new k(), C = new k();
      for (let x = 0; x < e.length; x += 3) g(e[x + 0], T), g(e[x + 1], v), g(e[x + 2], C), c(T, v, C, b);
    }
    function c(b, T, v, C) {
      let x = C + 1, M = [];
      for (let u = 0; u <= x; u++) {
        M[u] = [];
        let S = b.clone().lerp(v, u / x), w = T.clone().lerp(v, u / x), A = x - u;
        for (let L = 0; L <= A; L++) L === 0 && u === x ? M[u][L] = S : M[u][L] = S.clone().lerp(w, L / A);
      }
      for (let u = 0; u < x; u++) for (let S = 0; S < 2 * (x - u) - 1; S++) {
        let w = Math.floor(S / 2);
        S % 2 === 0 ? (m(M[u][w + 1]), m(M[u + 1][w]), m(M[u][w])) : (m(M[u][w + 1]), m(M[u + 1][w + 1]), m(M[u + 1][w]));
      }
    }
    function l(b) {
      let T = new k();
      for (let v = 0; v < r.length; v += 3) T.x = r[v + 0], T.y = r[v + 1], T.z = r[v + 2], T.normalize().multiplyScalar(b), r[v + 0] = T.x,
 r[v + 1] = T.y, r[v + 2] = T.z;
    }
    function h() {
      let b = new k();
      for (let T = 0; T < r.length; T += 3) {
        b.x = r[T + 0], b.y = r[T + 1], b.z = r[T + 2];
        let v = f(b) / 2 / Math.PI + 0.5, C = p(b) / Math.PI + 0.5;
        a.push(v, 1 - C);
      }
      y(), d();
    }
    function d() {
      for (let b = 0; b < a.length; b += 6) {
        let T = a[b + 0], v = a[b + 2], C = a[b + 4], x = Math.max(T, v, C), M = Math.min(T, v, C);
        x > 0.9 && M < 0.1 && (T < 0.2 && (a[b + 0] += 1), v < 0.2 && (a[b + 2] += 1), C < 0.2 && (a[b + 4] += 1));
      }
    }
    function m(b) {
      r.push(b.x, b.y, b.z);
    }
    function g(b, T) {
      let v = b * 3;
      T.x = t[v + 0], T.y = t[v + 1], T.z = t[v + 2];
    }
    function y() {
      let b = new k(), T = new k(), v = new k(), C = new k(), x = new ct(), M = new ct(), u = new ct();
      for (let S = 0, w = 0; S < r.length; S += 9, w += 6) {
        b.set(r[S + 0], r[S + 1], r[S + 2]), T.set(r[S + 3], r[S + 4], r[S + 5]), v.set(r[S + 6], r[S + 7], r[S + 8]), x.set(a[w + 0], a[w + 1]),
 M.set(a[w + 2], a[w + 3]), u.set(a[w + 4], a[w + 5]), C.copy(b).add(T).add(v).divideScalar(3);
        let A = f(C);
        _(x, w + 0, b, A), _(M, w + 2, T, A), _(u, w + 4, v, A);
      }
    }
    function _(b, T, v, C) {
      C < 0 && b.x === 1 && (a[T] = b.x - 1), v.x === 0 && v.z === 0 && (a[T] = C / 2 / Math.PI + 0.5);
    }
    function f(b) {
      return Math.atan2(b.z, -b.x);
    }
    function p(b) {
      return Math.atan2(-b.y, Math.sqrt(b.x * b.x + b.z * b.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i15(t.vertices, t.indices, t.radius, t.details);
  }
};
var tn = class {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200, this.needsUpdate = false, this.cacheArcLengths = null;
  }
  getPoint() {
    console.warn("THREE.Curve: .getPoint() not implemented.");
  }
  getPointAt(t, e) {
    let n = this.getUtoTmapping(t);
    return this.getPoint(n, e);
  }
  getPoints(t = 5) {
    let e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
    return e;
  }
  getSpacedPoints(t = 5) {
    let e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPointAt(n / t));
    return e;
  }
  getLength() {
    let t = this.getLengths();
    return t[t.length - 1];
  }
  getLengths(t = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate) return this.cacheArcLengths;
    this.needsUpdate = false;
    let e = [], n, s = this.getPoint(0), r = 0;
    e.push(0);
    for (let a = 1; a <= t; a++) n = this.getPoint(a / t), r += n.distanceTo(s), e.push(r), s = n;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = true, this.getLengths();
  }
  getUtoTmapping(t, e = null) {
    let n = this.getLengths(), s = 0, r = n.length, a;
    e ? a = e : a = t * n[r - 1];
    let o = 0, c = r - 1, l;
    for (; o <= c; ) if (s = Math.floor(o + (c - o) / 2), l = n[s] - a, l < 0) o = s + 1;
    else if (l > 0) c = s - 1;
    else {
      c = s;
      break;
    }
    if (s = c, n[s] === a) return s / (r - 1);
    let h = n[s], m = n[s + 1] - h, g = (a - h) / m;
    return (s + g) / (r - 1);
  }
  getTangent(t, e) {
    let s = t - 1e-4, r = t + 1e-4;
    s < 0 && (s = 0), r > 1 && (r = 1);
    let a = this.getPoint(s), o = this.getPoint(r), c = e || (a.isVector2 ? new ct() : new k());
    return c.copy(o).sub(a).normalize(), c;
  }
  getTangentAt(t, e) {
    let n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e = false) {
    let n = new k(), s = [], r = [], a = [], o = new k(), c = new ge();
    for (let g = 0; g <= t; g++) {
      let y = g / t;
      s[g] = this.getTangentAt(y, new k());
    }
    r[0] = new k(), a[0] = new k();
    let l = Number.MAX_VALUE, h = Math.abs(s[0].x), d = Math.abs(s[0].y), m = Math.abs(s[0].z);
    h <= l && (l = h, n.set(1, 0, 0)), d <= l && (l = d, n.set(0, 1, 0)), m <= l && n.set(0, 0, 1), o.crossVectors(s[0], n).normalize(), r[0].crossVectors(s[0],
 o), a[0].crossVectors(s[0], r[0]);
    for (let g = 1; g <= t; g++) {
      if (r[g] = r[g - 1].clone(), a[g] = a[g - 1].clone(), o.crossVectors(s[g - 1], s[g]), o.length() > Number.EPSILON) {
        o.normalize();
        let y = Math.acos(se(s[g - 1].dot(s[g]), -1, 1));
        r[g].applyMatrix4(c.makeRotationAxis(o, y));
      }
      a[g].crossVectors(s[g], r[g]);
    }
    if (e === true) {
      let g = Math.acos(se(r[0].dot(r[t]), -1, 1));
      g /= t, s[0].dot(o.crossVectors(r[0], r[t])) > 0 && (g = -g);
      for (let y = 1; y <= t; y++) r[y].applyMatrix4(c.makeRotationAxis(s[y], g * y)), a[y].crossVectors(s[y], r[y]);
    }
    return { tangents: s, normals: r, binormals: a };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
  toJSON() {
    let t = { metadata: { version: 4.7, type: "Curve", generator: "Curve.toJSON" } };
    return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
  }
  fromJSON(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
}, ls = class extends tn {
  constructor(t = 0, e = 0, n = 1, s = 1, r = 0, a = Math.PI * 2, o = false, c = 0) {
    super(), this.isEllipseCurve = true, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = s, this.aStartAngle = r,
 this.aEndAngle = a, this.aClockwise = o, this.aRotation = c;
  }
  getPoint(t, e = new ct()) {
    let n = e, s = Math.PI * 2, r = this.aEndAngle - this.aStartAngle, a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += s;
    for (; r > s; ) r -= s;
    r < Number.EPSILON && (a ? r = 0 : r = s), this.aClockwise === true && !a && (r === s ? r = -s : r = r - s);
    let o = this.aStartAngle + t * r, c = this.aX + this.xRadius * Math.cos(o), l = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      let h = Math.cos(this.aRotation), d = Math.sin(this.aRotation), m = c - this.aX, g = l - this.aY;
      c = m * h - g * d + this.aX, l = m * d + g * h + this.aY;
    }
    return n.set(c, l);
  }
  copy(t) {
    return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle,
 this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle,
 t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle,
 this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
}, ua = class extends ls {
  constructor(t, e, n, s, r, a) {
    super(t, e, n, n, s, r, a), this.isArcCurve = true, this.type = "ArcCurve";
  }
};
function Kl() {
  let i27 = 0, t = 0, e = 0, n = 0;
  function s(r, a, o, c) {
    i27 = r, t = o, e = -3 * r + 3 * a - 2 * o - c, n = 2 * r - 2 * a + o + c;
  }
  return { initCatmullRom: function(r, a, o, c, l) {
    s(a, o, l * (o - r), l * (c - a));
  }, initNonuniformCatmullRom: function(r, a, o, c, l, h, d) {
    let m = (a - r) / l - (o - r) / (l + h) + (o - a) / h, g = (o - a) / h - (c - a) / (h + d) + (c - o) / d;
    m *= h, g *= h, s(a, o, m, g);
  }, calc: function(r) {
    let a = r * r, o = a * r;
    return i27 + t * r + e * a + n * o;
  } };
}
var Jr = new k(), gl = new Kl(), xl = new Kl(), yl = new Kl(), da = class extends tn {
  constructor(t = [], e = false, n = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = true, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = s;
  }
  getPoint(t, e = new k()) {
    let n = e, s = this.points, r = s.length, a = (r - (this.closed ? 0 : 1)) * t, o = Math.floor(a), c = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : c === 0 && o === r - 1 && (o = r - 2, c = 1);
    let l, h;
    this.closed || o > 0 ? l = s[(o - 1) % r] : (Jr.subVectors(s[0], s[1]).add(s[0]), l = Jr);
    let d = s[o % r], m = s[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = s[(o + 2) % r] : (Jr.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), h = Jr), this.curveType === "centripetal" || this.curveType === "chordal") {

      let g = this.curveType === "chordal" ? 0.5 : 0.25, y = Math.pow(l.distanceToSquared(d), g), _ = Math.pow(d.distanceToSquared(m), g), f = Math.pow(m.distanceToSquared(h),
 g);
      _ < 1e-4 && (_ = 1), y < 1e-4 && (y = _), f < 1e-4 && (f = _), gl.initNonuniformCatmullRom(l.x, d.x, m.x, h.x, y, _, f), xl.initNonuniformCatmullRom(l.y,
 d.y, m.y, h.y, y, _, f), yl.initNonuniformCatmullRom(l.z, d.z, m.z, h.z, y, _, f);
    } else this.curveType === "catmullrom" && (gl.initCatmullRom(l.x, d.x, m.x, h.x, this.tension), xl.initCatmullRom(l.y, d.y, m.y, h.y, this.tension),
 yl.initCatmullRom(l.z, d.z, m.z, h.z, this.tension));
    return n.set(gl.calc(c), xl.calc(c), yl.calc(c)), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      let s = t.points[e];
      this.points.push(s.clone());
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
  toJSON() {
    let t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      let s = this.points[e];
      t.points.push(s.toArray());
    }
    return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      let s = t.points[e];
      this.points.push(new k().fromArray(s));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
};
function Zc(i27, t, e, n, s) {
  let r = (n - t) * 0.5, a = (s - e) * 0.5, o = i27 * i27, c = i27 * o;
  return (2 * e - 2 * n + r + a) * c + (-3 * e + 3 * n - 2 * r - a) * o + r * i27 + e;
}
function dd(i27, t) {
  let e = 1 - i27;
  return e * e * t;
}
function fd(i27, t) {
  return 2 * (1 - i27) * i27 * t;
}
function pd(i27, t) {
  return i27 * i27 * t;
}
function zs(i27, t, e, n) {
  return dd(i27, t) + fd(i27, e) + pd(i27, n);
}
function md(i27, t) {
  let e = 1 - i27;
  return e * e * e * t;
}
function gd(i27, t) {
  let e = 1 - i27;
  return 3 * e * e * i27 * t;
}
function xd(i27, t) {
  return 3 * (1 - i27) * i27 * i27 * t;
}
function yd(i27, t) {
  return i27 * i27 * i27 * t;
}
function ks(i27, t, e, n, s) {
  return md(i27, t) + gd(i27, e) + xd(i27, n) + yd(i27, s);
}
var ir = class extends tn {
  constructor(t = new ct(), e = new ct(), n = new ct(), s = new ct()) {
    super(), this.isCubicBezierCurve = true, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new ct()) {
    let n = e, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(ks(t, s.x, r.x, a.x, o.x), ks(t, s.y, r.y, a.y, o.y)), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}, fa = class extends tn {
  constructor(t = new k(), e = new k(), n = new k(), s = new k()) {
    super(), this.isCubicBezierCurve3 = true, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new k()) {
    let n = e, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(ks(t, s.x, r.x, a.x, o.x), ks(t, s.y, r.y, a.y, o.y), ks(t, s.z, r.z, a.z, o.z)), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}, sr = class extends tn {
  constructor(t = new ct(), e = new ct()) {
    super(), this.isLineCurve = true, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new ct()) {
    let n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new ct()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}, pa = class extends tn {
  constructor(t = new k(), e = new k()) {
    super(), this.isLineCurve3 = true, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new k()) {
    let n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new k()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}, rr = class extends tn {
  constructor(t = new ct(), e = new ct(), n = new ct()) {
    super(), this.isQuadraticBezierCurve = true, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new ct()) {
    let n = e, s = this.v0, r = this.v1, a = this.v2;
    return n.set(zs(t, s.x, r.x, a.x), zs(t, s.y, r.y, a.y)), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}, ma = class extends tn {
  constructor(t = new k(), e = new k(), n = new k()) {
    super(), this.isQuadraticBezierCurve3 = true, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new k()) {
    let n = e, s = this.v0, r = this.v1, a = this.v2;
    return n.set(zs(t, s.x, r.x, a.x), zs(t, s.y, r.y, a.y), zs(t, s.z, r.z, a.z)), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}, ar = class extends tn {
  constructor(t = []) {
    super(), this.isSplineCurve = true, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new ct()) {
    let n = e, s = this.points, r = (s.length - 1) * t, a = Math.floor(r), o = r - a, c = s[a === 0 ? a : a - 1], l = s[a], h = s[a > s.length - 2 ? s.length - 1 : a + 1],
 d = s[a > s.length - 3 ? s.length - 1 : a + 2];
    return n.set(Zc(o, c.x, l.x, h.x, d.x), Zc(o, c.y, l.y, h.y, d.y)), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      let s = t.points[e];
      this.points.push(s.clone());
    }
    return this;
  }
  toJSON() {
    let t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      let s = this.points[e];
      t.points.push(s.toArray());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      let s = t.points[e];
      this.points.push(new ct().fromArray(s));
    }
    return this;
  }
}, El = Object.freeze({ __proto__: null, ArcCurve: ua, CatmullRomCurve3: da, CubicBezierCurve: ir, CubicBezierCurve3: fa, EllipseCurve: ls, LineCurve: sr,
 LineCurve3: pa, QuadraticBezierCurve: rr, QuadraticBezierCurve3: ma, SplineCurve: ar }), ga = class extends tn {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = false;
  }
  add(t) {
    this.curves.push(t);
  }
  closePath() {
    let t = this.curves[0].getPoint(0), e = this.curves[this.curves.length - 1].getPoint(1);
    if (!t.equals(e)) {
      let n = t.isVector2 === true ? "LineCurve" : "LineCurve3";
      this.curves.push(new El[n](e, t));
    }
    return this;
  }
  getPoint(t, e) {
    let n = t * this.getLength(), s = this.getCurveLengths(), r = 0;
    for (; r < s.length; ) {
      if (s[r] >= n) {
        let a = s[r] - n, o = this.curves[r], c = o.getLength(), l = c === 0 ? 0 : 1 - a / c;
        return o.getPointAt(l, e);
      }
      r++;
    }
    return null;
  }
  getLength() {
    let t = this.getCurveLengths();
    return t[t.length - 1];
  }
  updateArcLengths() {
    this.needsUpdate = true, this.cacheLengths = null, this.getCurveLengths();
  }
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
    let t = [], e = 0;
    for (let n = 0, s = this.curves.length; n < s; n++) e += this.curves[n].getLength(), t.push(e);
    return this.cacheLengths = t, t;
  }
  getSpacedPoints(t = 40) {
    let e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
    return this.autoClose && e.push(e[0]), e;
  }
  getPoints(t = 12) {
    let e = [], n;
    for (let s = 0, r = this.curves; s < r.length; s++) {
      let a = r[s], o = a.isEllipseCurve ? t * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? t * a.points.length : t, c = a.getPoints(o);
      for (let l = 0; l < c.length; l++) {
        let h = c[l];
        n && n.equals(h) || (e.push(h), n = h);
      }
    }
    return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e;
  }
  copy(t) {
    super.copy(t), this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      let s = t.curves[e];
      this.curves.push(s.clone());
    }
    return this.autoClose = t.autoClose, this;
  }
  toJSON() {
    let t = super.toJSON();
    t.autoClose = this.autoClose, t.curves = [];
    for (let e = 0, n = this.curves.length; e < n; e++) {
      let s = this.curves[e];
      t.curves.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      let s = t.curves[e];
      this.curves.push(new El[s.type]().fromJSON(s));
    }
    return this;
  }
}, or = class extends ga {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new ct(), t && this.setFromPoints(t);
  }
  setFromPoints(t) {
    this.moveTo(t[0].x, t[0].y);
    for (let e = 1, n = t.length; e < n; e++) this.lineTo(t[e].x, t[e].y);
    return this;
  }
  moveTo(t, e) {
    return this.currentPoint.set(t, e), this;
  }
  lineTo(t, e) {
    let n = new sr(this.currentPoint.clone(), new ct(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, s) {
    let r = new rr(this.currentPoint.clone(), new ct(t, e), new ct(n, s));
    return this.curves.push(r), this.currentPoint.set(n, s), this;
  }
  bezierCurveTo(t, e, n, s, r, a) {
    let o = new ir(this.currentPoint.clone(), new ct(t, e), new ct(n, s), new ct(r, a));
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(t) {
    let e = [this.currentPoint.clone()].concat(t), n = new ar(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, s, r, a) {
    let o = this.currentPoint.x, c = this.currentPoint.y;
    return this.absarc(t + o, e + c, n, s, r, a), this;
  }
  absarc(t, e, n, s, r, a) {
    return this.absellipse(t, e, n, n, s, r, a), this;
  }
  ellipse(t, e, n, s, r, a, o, c) {
    let l = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + l, e + h, n, s, r, a, o, c), this;
  }
  absellipse(t, e, n, s, r, a, o, c) {
    let l = new ls(t, e, n, s, r, a, o, c);
    if (this.curves.length > 0) {
      let d = l.getPoint(0);
      d.equals(this.currentPoint) || this.lineTo(d.x, d.y);
    }
    this.curves.push(l);
    let h = l.getPoint(1);
    return this.currentPoint.copy(h), this;
  }
  copy(t) {
    return super.copy(t), this.currentPoint.copy(t.currentPoint), this;
  }
  toJSON() {
    let t = super.toJSON();
    return t.currentPoint = this.currentPoint.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this;
  }
}, wn = class extends or {
  constructor(t) {
    super(t), this.uuid = gs(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(t) {
    let e = [];
    for (let n = 0, s = this.holes.length; n < s; n++) e[n] = this.holes[n].getPoints(t);
    return e;
  }
  extractPoints(t) {
    return { shape: this.getPoints(t), holes: this.getPointsHoles(t) };
  }
  copy(t) {
    super.copy(t), this.holes = [];
    for (let e = 0, n = t.holes.length; e < n; e++) {
      let s = t.holes[e];
      this.holes.push(s.clone());
    }
    return this;
  }
  toJSON() {
    let t = super.toJSON();
    t.uuid = this.uuid, t.holes = [];
    for (let e = 0, n = this.holes.length; e < n; e++) {
      let s = this.holes[e];
      t.holes.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.uuid = t.uuid, this.holes = [];
    for (let e = 0, n = t.holes.length; e < n; e++) {
      let s = t.holes[e];
      this.holes.push(new or().fromJSON(s));
    }
    return this;
  }
};
function _d(i27, t, e = 2) {
  let n = t && t.length, s = n ? t[0] * e : i27.length, r = zh(i27, 0, s, e, true), a = [];
  if (!r || r.next === r.prev) return a;
  let o, c, l;
  if (n && (r = Td(i27, t, r, e)), i27.length > 80 * e) {
    o = 1 / 0, c = 1 / 0;
    let h = -1 / 0, d = -1 / 0;
    for (let m = e; m < s; m += e) {
      let g = i27[m], y = i27[m + 1];
      g < o && (o = g), y < c && (c = y), g > h && (h = g), y > d && (d = y);
    }
    l = Math.max(h - o, d - c), l = l !== 0 ? 32767 / l : 0;
  }
  return lr(r, a, e, o, c, l, 0), a;
}
function zh(i27, t, e, n, s) {
  let r;
  if (s === Fd(i27, t, e, n) > 0) for (let a = t; a < e; a += n) r = $c(a / n | 0, i27[a], i27[a + 1], r);
  else for (let a = e - n; a >= t; a -= n) r = $c(a / n | 0, i27[a], i27[a + 1], r);
  return r && cs(r, r.next) && (hr(r), r = r.next), r;
}
function Si(i27, t) {
  if (!i27) return i27;
  t || (t = i27);
  let e = i27, n;
  do
    if (n = false, !e.steiner && (cs(e, e.next) || Se(e.prev, e, e.next) === 0)) {
      if (hr(e), e = t = e.prev, e === e.next) break;
      n = true;
    } else e = e.next;
  while (n || e !== t);
  return t;
}
function lr(i27, t, e, n, s, r, a) {
  if (!i27) return;
  !a && r && Rd(i27, n, s, r);
  let o = i27;
  for (; i27.prev !== i27.next; ) {
    let c = i27.prev, l = i27.next;
    if (r ? Md(i27, n, s, r) : vd(i27)) {
      t.push(c.i, i27.i, l.i), hr(i27), i27 = l.next, o = l.next;
      continue;
    }
    if (i27 = l, i27 === o) {
      a ? a === 1 ? (i27 = bd(Si(i27), t), lr(i27, t, e, n, s, r, 2)) : a === 2 && Sd(i27, t, e, n, s, r) : lr(Si(i27), t, e, n, s, r, 1);
      break;
    }
  }
}
function vd(i27) {
  let t = i27.prev, e = i27, n = i27.next;
  if (Se(t, e, n) >= 0) return false;
  let s = t.x, r = e.x, a = n.x, o = t.y, c = e.y, l = n.y, h = Math.min(s, r, a), d = Math.min(o, c, l), m = Math.max(s, r, a), g = Math.max(o,
 c, l), y = n.next;
  for (; y !== t; ) {
    if (y.x >= h && y.x <= m && y.y >= d && y.y <= g && Os(s, o, r, c, a, l, y.x, y.y) && Se(y.prev, y, y.next) >= 0) return false;
    y = y.next;
  }
  return true;
}
function Md(i27, t, e, n) {
  let s = i27.prev, r = i27, a = i27.next;
  if (Se(s, r, a) >= 0) return false;
  let o = s.x, c = r.x, l = a.x, h = s.y, d = r.y, m = a.y, g = Math.min(o, c, l), y = Math.min(h, d, m), _ = Math.max(o, c, l), f = Math.max(h,
 d, m), p = Al(g, y, t, e, n), b = Al(_, f, t, e, n), T = i27.prevZ, v = i27.nextZ;
  for (; T && T.z >= p && v && v.z <= b; ) {
    if (T.x >= g && T.x <= _ && T.y >= y && T.y <= f && T !== s && T !== a && Os(o, h, c, d, l, m, T.x, T.y) && Se(T.prev, T, T.next) >= 0 || (T = T.prevZ,
 v.x >= g && v.x <= _ && v.y >= y && v.y <= f && v !== s && v !== a && Os(o, h, c, d, l, m, v.x, v.y) && Se(v.prev, v, v.next) >= 0)) return false;
    v = v.nextZ;
  }
  for (; T && T.z >= p; ) {
    if (T.x >= g && T.x <= _ && T.y >= y && T.y <= f && T !== s && T !== a && Os(o, h, c, d, l, m, T.x, T.y) && Se(T.prev, T, T.next) >= 0) return false;
    T = T.prevZ;
  }
  for (; v && v.z <= b; ) {
    if (v.x >= g && v.x <= _ && v.y >= y && v.y <= f && v !== s && v !== a && Os(o, h, c, d, l, m, v.x, v.y) && Se(v.prev, v, v.next) >= 0) return false;
    v = v.nextZ;
  }
  return true;
}
function bd(i27, t) {
  let e = i27;
  do {
    let n = e.prev, s = e.next.next;
    !cs(n, s) && Gh(n, e, e.next, s) && cr(n, s) && cr(s, n) && (t.push(n.i, e.i, s.i), hr(e), hr(e.next), e = i27 = s), e = e.next;
  } while (e !== i27);
  return Si(e);
}
function Sd(i27, t, e, n, s, r) {
  let a = i27;
  do {
    let o = a.next.next;
    for (; o !== a.prev; ) {
      if (a.i !== o.i && Dd(a, o)) {
        let c = Vh(a, o);
        a = Si(a, a.next), c = Si(c, c.next), lr(a, t, e, n, s, r, 0), lr(c, t, e, n, s, r, 0);
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== i27);
}
function Td(i27, t, e, n) {
  let s = [];
  for (let r = 0, a = t.length; r < a; r++) {
    let o = t[r] * n, c = r < a - 1 ? t[r + 1] * n : i27.length, l = zh(i27, o, c, n, false);
    l === l.next && (l.steiner = true), s.push(Id(l));
  }
  s.sort(wd);
  for (let r = 0; r < s.length; r++) e = Ed(s[r], e);
  return e;
}
function wd(i27, t) {
  let e = i27.x - t.x;
  if (e === 0 && (e = i27.y - t.y, e === 0)) {
    let n = (i27.next.y - i27.y) / (i27.next.x - i27.x), s = (t.next.y - t.y) / (t.next.x - t.x);
    e = n - s;
  }
  return e;
}
function Ed(i27, t) {
  let e = Ad(i27, t);
  if (!e) return t;
  let n = Vh(e, i27);
  return Si(n, n.next), Si(e, e.next);
}
function Ad(i27, t) {
  let e = t, n = i27.x, s = i27.y, r = -1 / 0, a;
  if (cs(i27, e)) return e;
  do {
    if (cs(i27, e.next)) return e.next;
    if (s <= e.y && s >= e.next.y && e.next.y !== e.y) {
      let d = e.x + (s - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
      if (d <= n && d > r && (r = d, a = e.x < e.next.x ? e : e.next, d === n)) return a;
    }
    e = e.next;
  } while (e !== t);
  if (!a) return null;
  let o = a, c = a.x, l = a.y, h = 1 / 0;
  e = a;
  do {
    if (n >= e.x && e.x >= c && n !== e.x && kh(s < l ? n : r, s, c, l, s < l ? r : n, s, e.x, e.y)) {
      let d = Math.abs(s - e.y) / (n - e.x);
      cr(e, i27) && (d < h || d === h && (e.x > a.x || e.x === a.x && Cd(a, e))) && (a = e, h = d);
    }
    e = e.next;
  } while (e !== o);
  return a;
}
function Cd(i27, t) {
  return Se(i27.prev, i27, t.prev) < 0 && Se(t.next, i27, i27.next) < 0;
}
function Rd(i27, t, e, n) {
  let s = i27;
  do
    s.z === 0 && (s.z = Al(s.x, s.y, t, e, n)), s.prevZ = s.prev, s.nextZ = s.next, s = s.next;
  while (s !== i27);
  s.prevZ.nextZ = null, s.prevZ = null, Pd(s);
}
function Pd(i27) {
  let t, e = 1;
  do {
    let n = i27, s;
    i27 = null;
    let r = null;
    for (t = 0; n; ) {
      t++;
      let a = n, o = 0;
      for (let l = 0; l < e && (o++, a = a.nextZ, !!a); l++) ;
      let c = e;
      for (; o > 0 || c > 0 && a; ) o !== 0 && (c === 0 || !a || n.z <= a.z) ? (s = n, n = n.nextZ, o--) : (s = a, a = a.nextZ, c--), r ? r.nextZ = s : i27 = s,
 s.prevZ = r, r = s;
      n = a;
    }
    r.nextZ = null, e *= 2;
  } while (t > 1);
  return i27;
}
function Al(i27, t, e, n, s) {
  return i27 = (i27 - e) * s | 0, t = (t - n) * s | 0, i27 = (i27 | i27 << 8) & 16711935, i27 = (i27 | i27 << 4) & 252645135, i27 = (i27 | i27 << 2) & 858993459,
 i27 = (i27 | i27 << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765,
 i27 | t << 1;
}
function Id(i27) {
  let t = i27, e = i27;
  do
    (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
  while (t !== i27);
  return e;
}
function kh(i27, t, e, n, s, r, a, o) {
  return (s - a) * (t - o) >= (i27 - a) * (r - o) && (i27 - a) * (n - o) >= (e - a) * (t - o) && (e - a) * (r - o) >= (s - a) * (n - o);
}
function Os(i27, t, e, n, s, r, a, o) {
  return !(i27 === a && t === o) && kh(i27, t, e, n, s, r, a, o);
}
function Dd(i27, t) {
  return i27.next.i !== t.i && i27.prev.i !== t.i && !Ld(i27, t) && (cr(i27, t) && cr(t, i27) && Ud(i27, t) && (Se(i27.prev, i27, t.prev) || Se(i27,
 t.prev, t)) || cs(i27, t) && Se(i27.prev, i27, i27.next) > 0 && Se(t.prev, t, t.next) > 0);
}
function Se(i27, t, e) {
  return (t.y - i27.y) * (e.x - t.x) - (t.x - i27.x) * (e.y - t.y);
}
function cs(i27, t) {
  return i27.x === t.x && i27.y === t.y;
}
function Gh(i27, t, e, n) {
  let s = Qr(Se(i27, t, e)), r = Qr(Se(i27, t, n)), a = Qr(Se(e, n, i27)), o = Qr(Se(e, n, t));
  return !!(s !== r && a !== o || s === 0 && Kr(i27, e, t) || r === 0 && Kr(i27, n, t) || a === 0 && Kr(e, i27, n) || o === 0 && Kr(e, t, n));
}
function Kr(i27, t, e) {
  return t.x <= Math.max(i27.x, e.x) && t.x >= Math.min(i27.x, e.x) && t.y <= Math.max(i27.y, e.y) && t.y >= Math.min(i27.y, e.y);
}
function Qr(i27) {
  return i27 > 0 ? 1 : i27 < 0 ? -1 : 0;
}
function Ld(i27, t) {
  let e = i27;
  do {
    if (e.i !== i27.i && e.next.i !== i27.i && e.i !== t.i && e.next.i !== t.i && Gh(e, e.next, i27, t)) return true;
    e = e.next;
  } while (e !== i27);
  return false;
}
function cr(i27, t) {
  return Se(i27.prev, i27, i27.next) < 0 ? Se(i27, t, i27.next) >= 0 && Se(i27, i27.prev, t) >= 0 : Se(i27, t, i27.prev) < 0 || Se(i27, i27.next,
 t) < 0;
}
function Ud(i27, t) {
  let e = i27, n = false, s = (i27.x + t.x) / 2, r = (i27.y + t.y) / 2;
  do
    e.y > r != e.next.y > r && e.next.y !== e.y && s < (e.next.x - e.x) * (r - e.y) / (e.next.y - e.y) + e.x && (n = !n), e = e.next;
  while (e !== i27);
  return n;
}
function Vh(i27, t) {
  let e = Cl(i27.i, i27.x, i27.y), n = Cl(t.i, t.x, t.y), s = i27.next, r = t.prev;
  return i27.next = t, t.prev = i27, e.next = s, s.prev = e, n.next = e, e.prev = n, r.next = n, n.prev = r, n;
}
function $c(i27, t, e, n) {
  let s = Cl(i27, t, e);
  return n ? (s.next = n.next, s.prev = n, n.next.prev = s, n.next = s) : (s.prev = s, s.next = s), s;
}
function hr(i27) {
  i27.next.prev = i27.prev, i27.prev.next = i27.next, i27.prevZ && (i27.prevZ.nextZ = i27.nextZ), i27.nextZ && (i27.nextZ.prevZ = i27.prevZ);
}
function Cl(i27, t, e) {
  return { i: i27, x: t, y: e, prev: null, next: null, z: 0, prevZ: null, nextZ: null, steiner: false };
}
function Fd(i27, t, e, n) {
  let s = 0;
  for (let r = t, a = e - n; r < e; r += n) s += (i27[a] - i27[r]) * (i27[r + 1] + i27[a + 1]), a = r;
  return s;
}
var Rl = class {
  static triangulate(t, e, n = 2) {
    return _d(t, e, n);
  }
}, _i = class i16 {
  static area(t) {
    let e = t.length, n = 0;
    for (let s = e - 1, r = 0; r < e; s = r++) n += t[s].x * t[r].y - t[r].x * t[s].y;
    return n * 0.5;
  }
  static isClockWise(t) {
    return i16.area(t) < 0;
  }
  static triangulateShape(t, e) {
    let n = [], s = [], r = [];
    Jc(t), Kc(n, t);
    let a = t.length;
    e.forEach(Jc);
    for (let c = 0; c < e.length; c++) s.push(a), a += e[c].length, Kc(n, e[c]);
    let o = Rl.triangulate(n, s);
    for (let c = 0; c < o.length; c += 3) r.push(o.slice(c, c + 3));
    return r;
  }
};
function Jc(i27) {
  let t = i27.length;
  t > 2 && i27[t - 1].equals(i27[0]) && i27.pop();
}
function Kc(i27, t) {
  for (let e = 0; e < t.length; e++) i27.push(t[e].x), i27.push(t[e].y);
}
var Gn = class i17 extends Ue {
  constructor(t = new wn([new ct(0.5, 0.5), new ct(-0.5, 0.5), new ct(-0.5, -0.5), new ct(0.5, -0.5)]), e = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = { shapes: t, options: e }, t = Array.isArray(t) ? t : [t];
    let n = this, s = [], r = [];
    for (let o = 0, c = t.length; o < c; o++) {
      let l = t[o];
      a(l);
    }
    this.setAttribute("position", new oe(s, 3)), this.setAttribute("uv", new oe(r, 2)), this.computeVertexNormals();
    function a(o) {
      let c = [], l = e.curveSegments !== void 0 ? e.curveSegments : 12, h = e.steps !== void 0 ? e.steps : 1, d = e.depth !== void 0 ? e.depth : 1,
 m = e.bevelEnabled !== void 0 ? e.bevelEnabled : true, g = e.bevelThickness !== void 0 ? e.bevelThickness : 0.2, y = e.bevelSize !== void 0 ? e.bevelSize : g - 0.1,
 _ = e.bevelOffset !== void 0 ? e.bevelOffset : 0, f = e.bevelSegments !== void 0 ? e.bevelSegments : 3, p = e.extrudePath, b = e.UVGenerator !== void 0 ? e.UVGenerator : Nd,
 T, v = false, C, x, M, u;
      p && (T = p.getSpacedPoints(h), v = true, m = false, C = p.computeFrenetFrames(h, false), x = new k(), M = new k(), u = new k()), m || (f = 0,
 g = 0, y = 0, _ = 0);
      let S = o.extractPoints(l), w = S.shape, A = S.holes;
      if (!_i.isClockWise(w)) {
        w = w.reverse();
        for (let G = 0, K = A.length; G < K; G++) {
          let it = A[G];
          _i.isClockWise(it) && (A[G] = it.reverse());
        }
      }
      function B(G) {
        let it = 10000000000000001e-36, rt = G[0];
        for (let xt = 1; xt <= G.length; xt++) {
          let yt = xt % G.length, At = G[yt], Yt = At.x - rt.x, $t = At.y - rt.y, F = Yt * Yt + $t * $t, R = Math.max(Math.abs(At.x), Math.abs(At.y),
 Math.abs(rt.x), Math.abs(rt.y)), j = it * R * R;
          if (F <= j) {
            G.splice(yt, 1), xt--;
            continue;
          }
          rt = At;
        }
      }
      B(w), A.forEach(B);
      let O = A.length, N = w;
      for (let G = 0; G < O; G++) {
        let K = A[G];
        w = w.concat(K);
      }
      function z(G, K, it) {
        return K || console.error("THREE.ExtrudeGeometry: vec does not exist"), G.clone().addScaledVector(K, it);
      }
      let H = w.length;
      function Z(G, K, it) {
        let rt, xt, yt, At = G.x - K.x, Yt = G.y - K.y, $t = it.x - G.x, F = it.y - G.y, R = At * At + Yt * Yt, j = At * F - Yt * $t;
        if (Math.abs(j) > Number.EPSILON) {
          let at = Math.sqrt(R), pt = Math.sqrt($t * $t + F * F), ot = K.x - Yt / at, Gt = K.y + At / at, Et = it.x - F / pt, Ot = it.y + $t / pt,
 zt = ((Et - ot) * F - (Ot - Gt) * $t) / (At * F - Yt * $t);
          rt = ot + At * zt - G.x, xt = Gt + Yt * zt - G.y;
          let vt = rt * rt + xt * xt;
          if (vt <= 2) return new ct(rt, xt);
          yt = Math.sqrt(vt / 2);
        } else {
          let at = false;
          At > Number.EPSILON ? $t > Number.EPSILON && (at = true) : At < -Number.EPSILON ? $t < -Number.EPSILON && (at = true) : Math.sign(Yt) === Math.sign(F) && (at = true),
 at ? (rt = -Yt, xt = At, yt = Math.sqrt(R)) : (rt = At, xt = Yt, yt = Math.sqrt(R / 2));
        }
        return new ct(rt / yt, xt / yt);
      }
      let lt = [];
      for (let G = 0, K = N.length, it = K - 1, rt = G + 1; G < K; G++, it++, rt++) it === K && (it = 0), rt === K && (rt = 0), lt[G] = Z(N[G],
 N[it], N[rt]);
      let ht = [], ut, dt = lt.concat();
      for (let G = 0, K = O; G < K; G++) {
        let it = A[G];
        ut = [];
        for (let rt = 0, xt = it.length, yt = xt - 1, At = rt + 1; rt < xt; rt++, yt++, At++) yt === xt && (yt = 0), At === xt && (At = 0), ut[rt] = Z(it[rt],
 it[yt], it[At]);
        ht.push(ut), dt = dt.concat(ut);
      }
      let Pt;
      if (f === 0) Pt = _i.triangulateShape(N, A);
      else {
        let G = [], K = [];
        for (let it = 0; it < f; it++) {
          let rt = it / f, xt = g * Math.cos(rt * Math.PI / 2), yt = y * Math.sin(rt * Math.PI / 2) + _;
          for (let At = 0, Yt = N.length; At < Yt; At++) {
            let $t = z(N[At], lt[At], yt);
            Q($t.x, $t.y, -xt), rt === 0 && G.push($t);
          }
          for (let At = 0, Yt = O; At < Yt; At++) {
            let $t = A[At];
            ut = ht[At];
            let F = [];
            for (let R = 0, j = $t.length; R < j; R++) {
              let at = z($t[R], ut[R], yt);
              Q(at.x, at.y, -xt), rt === 0 && F.push(at);
            }
            rt === 0 && K.push(F);
          }
        }
        Pt = _i.triangulateShape(G, K);
      }
      let mt = Pt.length, Tt = y + _;
      for (let G = 0; G < H; G++) {
        let K = m ? z(w[G], dt[G], Tt) : w[G];
        v ? (M.copy(C.normals[0]).multiplyScalar(K.x), x.copy(C.binormals[0]).multiplyScalar(K.y), u.copy(T[0]).add(M).add(x), Q(u.x, u.y, u.z)) : Q(K.x,
 K.y, 0);
      }
      for (let G = 1; G <= h; G++) for (let K = 0; K < H; K++) {
        let it = m ? z(w[K], dt[K], Tt) : w[K];
        v ? (M.copy(C.normals[G]).multiplyScalar(it.x), x.copy(C.binormals[G]).multiplyScalar(it.y), u.copy(T[G]).add(M).add(x), Q(u.x, u.y,
 u.z)) : Q(it.x, it.y, d / h * G);
      }
      for (let G = f - 1; G >= 0; G--) {
        let K = G / f, it = g * Math.cos(K * Math.PI / 2), rt = y * Math.sin(K * Math.PI / 2) + _;
        for (let xt = 0, yt = N.length; xt < yt; xt++) {
          let At = z(N[xt], lt[xt], rt);
          Q(At.x, At.y, d + it);
        }
        for (let xt = 0, yt = A.length; xt < yt; xt++) {
          let At = A[xt];
          ut = ht[xt];
          for (let Yt = 0, $t = At.length; Yt < $t; Yt++) {
            let F = z(At[Yt], ut[Yt], rt);
            v ? Q(F.x, F.y + T[h - 1].y, T[h - 1].x + it) : Q(F.x, F.y, d + it);
          }
        }
      }
      V(), P();
      function V() {
        let G = s.length / 3;
        if (m) {
          let K = 0, it = H * K;
          for (let rt = 0; rt < mt; rt++) {
            let xt = Pt[rt];
            et(xt[2] + it, xt[1] + it, xt[0] + it);
          }
          K = h + f * 2, it = H * K;
          for (let rt = 0; rt < mt; rt++) {
            let xt = Pt[rt];
            et(xt[0] + it, xt[1] + it, xt[2] + it);
          }
        } else {
          for (let K = 0; K < mt; K++) {
            let it = Pt[K];
            et(it[2], it[1], it[0]);
          }
          for (let K = 0; K < mt; K++) {
            let it = Pt[K];
            et(it[0] + H * h, it[1] + H * h, it[2] + H * h);
          }
        }
        n.addGroup(G, s.length / 3 - G, 0);
      }
      function P() {
        let G = s.length / 3, K = 0;
        X(N, K), K += N.length;
        for (let it = 0, rt = A.length; it < rt; it++) {
          let xt = A[it];
          X(xt, K), K += xt.length;
        }
        n.addGroup(G, s.length / 3 - G, 1);
      }
      function X(G, K) {
        let it = G.length;
        for (; --it >= 0; ) {
          let rt = it, xt = it - 1;
          xt < 0 && (xt = G.length - 1);
          for (let yt = 0, At = h + f * 2; yt < At; yt++) {
            let Yt = H * yt, $t = H * (yt + 1), F = K + rt + Yt, R = K + xt + Yt, j = K + xt + $t, at = K + rt + $t;
            W(F, R, j, at);
          }
        }
      }
      function Q(G, K, it) {
        c.push(G), c.push(K), c.push(it);
      }
      function et(G, K, it) {
        Y(G), Y(K), Y(it);
        let rt = s.length / 3, xt = b.generateTopUV(n, s, rt - 3, rt - 2, rt - 1);
        E(xt[0]), E(xt[1]), E(xt[2]);
      }
      function W(G, K, it, rt) {
        Y(G), Y(K), Y(rt), Y(K), Y(it), Y(rt);
        let xt = s.length / 3, yt = b.generateSideWallUV(n, s, xt - 6, xt - 3, xt - 2, xt - 1);
        E(yt[0]), E(yt[1]), E(yt[3]), E(yt[1]), E(yt[2]), E(yt[3]);
      }
      function Y(G) {
        s.push(c[G * 3 + 0]), s.push(c[G * 3 + 1]), s.push(c[G * 3 + 2]);
      }
      function E(G) {
        r.push(G.x), r.push(G.y);
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    let t = super.toJSON(), e = this.parameters.shapes, n = this.parameters.options;
    return Bd(e, n, t);
  }
  static fromJSON(t, e) {
    let n = [];
    for (let r = 0, a = t.shapes.length; r < a; r++) {
      let o = e[t.shapes[r]];
      n.push(o);
    }
    let s = t.options.extrudePath;
    return s !== void 0 && (t.options.extrudePath = new El[s.type]().fromJSON(s)), new i17(n, t.options);
  }
}, Nd = { generateTopUV: function(i27, t, e, n, s) {
  let r = t[e * 3], a = t[e * 3 + 1], o = t[n * 3], c = t[n * 3 + 1], l = t[s * 3], h = t[s * 3 + 1];
  return [new ct(r, a), new ct(o, c), new ct(l, h)];
}, generateSideWallUV: function(i27, t, e, n, s, r) {
  let a = t[e * 3], o = t[e * 3 + 1], c = t[e * 3 + 2], l = t[n * 3], h = t[n * 3 + 1], d = t[n * 3 + 2], m = t[s * 3], g = t[s * 3 + 1], y = t[s * 3 + 2],
 _ = t[r * 3], f = t[r * 3 + 1], p = t[r * 3 + 2];
  return Math.abs(o - h) < Math.abs(a - l) ? [new ct(a, 1 - c), new ct(l, 1 - d), new ct(m, 1 - y), new ct(_, 1 - p)] : [new ct(o, 1 - c), new ct(h,
 1 - d), new ct(g, 1 - y), new ct(f, 1 - p)];
} };
function Bd(i27, t, e) {
  if (e.shapes = [], Array.isArray(i27)) for (let n = 0, s = i27.length; n < s; n++) {
    let r = i27[n];
    e.shapes.push(r.uuid);
  }
  else e.shapes.push(i27.uuid);
  return e.options = Object.assign({}, t), t.extrudePath !== void 0 && (e.options.extrudePath = t.extrudePath.toJSON()), e;
}
var En = class i18 extends nr {
  constructor(t = 1, e = 0) {
    let n = (1 + Math.sqrt(5)) / 2, s = [-1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, 0, 0, -1, n, 0, 1, n, 0, -1, -n, 0, 1, -n, n, 0, -1, n, 0, 1, -n,
 0, -1, -n, 0, 1], r = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3,
 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
    super(s, r, t, e), this.type = "IcosahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new i18(t.radius, t.detail);
  }
}, Ti = class i19 extends Ue {
  constructor(t = [new ct(0, -0.5), new ct(0.5, 0), new ct(0, 0.5)], e = 12, n = 0, s = Math.PI * 2) {
    super(), this.type = "LatheGeometry", this.parameters = { points: t, segments: e, phiStart: n, phiLength: s }, e = Math.floor(e), s = se(s,
 0, Math.PI * 2);
    let r = [], a = [], o = [], c = [], l = [], h = 1 / e, d = new k(), m = new ct(), g = new k(), y = new k(), _ = new k(), f = 0, p = 0;
    for (let b = 0; b <= t.length - 1; b++) switch (b) {
      case 0:
        f = t[b + 1].x - t[b].x, p = t[b + 1].y - t[b].y, g.x = p * 1, g.y = -f, g.z = p * 0, _.copy(g), g.normalize(), c.push(g.x, g.y, g.z);
        break;
      case t.length - 1:
        c.push(_.x, _.y, _.z);
        break;
      default:
        f = t[b + 1].x - t[b].x, p = t[b + 1].y - t[b].y, g.x = p * 1, g.y = -f, g.z = p * 0, y.copy(g), g.x += _.x, g.y += _.y, g.z += _.z,
 g.normalize(), c.push(g.x, g.y, g.z), _.copy(y);
    }
    for (let b = 0; b <= e; b++) {
      let T = n + b * h * s, v = Math.sin(T), C = Math.cos(T);
      for (let x = 0; x <= t.length - 1; x++) {
        d.x = t[x].x * v, d.y = t[x].y, d.z = t[x].x * C, a.push(d.x, d.y, d.z), m.x = b / e, m.y = x / (t.length - 1), o.push(m.x, m.y);
        let M = c[3 * x + 0] * v, u = c[3 * x + 1], S = c[3 * x + 0] * C;
        l.push(M, u, S);
      }
    }
    for (let b = 0; b < e; b++) for (let T = 0; T < t.length - 1; T++) {
      let v = T + b * t.length, C = v, x = v + t.length, M = v + t.length + 1, u = v + 1;
      r.push(C, x, u), r.push(M, u, x);
    }
    this.setIndex(r), this.setAttribute("position", new oe(a, 3)), this.setAttribute("uv", new oe(o, 2)), this.setAttribute("normal", new oe(l,
 3));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i19(t.points, t.segments, t.phiStart, t.phiLength);
  }
}, ke = class i20 extends nr {
  constructor(t = 1, e = 0) {
    let n = [1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1], s = [0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1,
 4, 2];
    super(n, s, t, e), this.type = "OctahedronGeometry", this.parameters = { radius: t, detail: e };
  }
  static fromJSON(t) {
    return new i20(t.radius, t.detail);
  }
}, Qt = class i21 extends Ue {
  constructor(t = 1, e = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = { width: t, height: e, widthSegments: n, heightSegments: s };
    let r = t / 2, a = e / 2, o = Math.floor(n), c = Math.floor(s), l = o + 1, h = c + 1, d = t / o, m = e / c, g = [], y = [], _ = [], f = [];
    for (let p = 0; p < h; p++) {
      let b = p * m - a;
      for (let T = 0; T < l; T++) {
        let v = T * d - r;
        y.push(v, -b, 0), _.push(0, 0, 1), f.push(T / o), f.push(1 - p / c);
      }
    }
    for (let p = 0; p < c; p++) for (let b = 0; b < o; b++) {
      let T = b + l * p, v = b + l * (p + 1), C = b + 1 + l * (p + 1), x = b + 1 + l * p;
      g.push(T, v, x), g.push(v, C, x);
    }
    this.setIndex(g), this.setAttribute("position", new oe(y, 3)), this.setAttribute("normal", new oe(_, 3)), this.setAttribute("uv", new oe(f,
 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i21(t.width, t.height, t.widthSegments, t.heightSegments);
  }
};
var An = class i22 extends Ue {
  constructor(t = 1, e = 32, n = 16, s = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = { radius: t, widthSegments: e, heightSegments: n, phiStart: s, phiLength: r, thetaStart: a,
 thetaLength: o }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    let c = Math.min(a + o, Math.PI), l = 0, h = [], d = new k(), m = new k(), g = [], y = [], _ = [], f = [];
    for (let p = 0; p <= n; p++) {
      let b = [], T = p / n, v = 0;
      p === 0 && a === 0 ? v = 0.5 / e : p === n && c === Math.PI && (v = -0.5 / e);
      for (let C = 0; C <= e; C++) {
        let x = C / e;
        d.x = -t * Math.cos(s + x * r) * Math.sin(a + T * o), d.y = t * Math.cos(a + T * o), d.z = t * Math.sin(s + x * r) * Math.sin(a + T * o),
 y.push(d.x, d.y, d.z), m.copy(d).normalize(), _.push(m.x, m.y, m.z), f.push(x + v, 1 - T), b.push(l++);
      }
      h.push(b);
    }
    for (let p = 0; p < n; p++) for (let b = 0; b < e; b++) {
      let T = h[p][b + 1], v = h[p][b], C = h[p + 1][b], x = h[p + 1][b + 1];
      (p !== 0 || a > 0) && g.push(T, v, x), (p !== n - 1 || c < Math.PI) && g.push(v, C, x);
    }
    this.setIndex(g), this.setAttribute("position", new oe(y, 3)), this.setAttribute("normal", new oe(_, 3)), this.setAttribute("uv", new oe(f,
 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i22(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
};
var pe = class i23 extends Ue {
  constructor(t = 1, e = 0.4, n = 12, s = 48, r = Math.PI * 2) {
    super(), this.type = "TorusGeometry", this.parameters = { radius: t, tube: e, radialSegments: n, tubularSegments: s, arc: r }, n = Math.floor(n),
 s = Math.floor(s);
    let a = [], o = [], c = [], l = [], h = new k(), d = new k(), m = new k();
    for (let g = 0; g <= n; g++) for (let y = 0; y <= s; y++) {
      let _ = y / s * r, f = g / n * Math.PI * 2;
      d.x = (t + e * Math.cos(f)) * Math.cos(_), d.y = (t + e * Math.cos(f)) * Math.sin(_), d.z = e * Math.sin(f), o.push(d.x, d.y, d.z), h.x = t * Math.cos(_),
 h.y = t * Math.sin(_), m.subVectors(d, h).normalize(), c.push(m.x, m.y, m.z), l.push(y / s), l.push(g / n);
    }
    for (let g = 1; g <= n; g++) for (let y = 1; y <= s; y++) {
      let _ = (s + 1) * g + y - 1, f = (s + 1) * (g - 1) + y - 1, p = (s + 1) * (g - 1) + y, b = (s + 1) * g + y;
      a.push(_, f, b), a.push(f, p, b);
    }
    this.setIndex(a), this.setAttribute("position", new oe(o, 3)), this.setAttribute("normal", new oe(c, 3)), this.setAttribute("uv", new oe(l,
 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new i23(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
};
var ur = class extends Ce {
  constructor(t) {
    super(t), this.isRawShaderMaterial = true, this.type = "RawShaderMaterial";
  }
}, en = class extends kn {
  constructor(t) {
    super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new Ht(16777215),
 this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1,
 this.emissive = new Ht(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null,
 this.normalMapType = Ro, this.normalScale = new ct(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0,
 this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new cn(), this.envMapIntensity = 1,
 this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false,
 this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness,
 this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity,
 this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale,
 this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap,
 this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap,
 this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe,
 this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading,
 this.fog = t.fog, this;
  }
};
var dr = class extends kn {
  constructor(t) {
    super(), this.isMeshLambertMaterial = true, this.type = "MeshLambertMaterial", this.color = new Ht(16777215), this.map = null, this.lightMap = null,
 this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Ht(0), this.emissiveIntensity = 1, this.emissiveMap = null,
 this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Ro, this.normalScale = new ct(1, 1), this.displacementMap = null,
 this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new cn(),
 this.combine = Ba, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round",
 this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity,
 this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity,
 this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale),
 this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap,
 this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity,
 this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap,
 this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}, xa = class extends kn {
  constructor(t) {
    super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = Eh, this.map = null, this.alphaMap = null,
 this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap,
 this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth,
 this;
  }
}, ya = class extends kn {
  constructor(t) {
    super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null,
 this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale,
 this.displacementBias = t.displacementBias, this;
  }
};
function jr(i27, t) {
  return !i27 || i27.constructor === t ? i27 : typeof t.BYTES_PER_ELEMENT == "number" ? new t(i27) : Array.prototype.slice.call(i27);
}
function Od(i27) {
  return ArrayBuffer.isView(i27) && !(i27 instanceof DataView);
}
var wi = class {
  constructor(t, e, n, s) {
    this.parameterPositions = t, this._cachedIndex = 0, this.resultBuffer = s !== void 0 ? s : new e.constructor(n), this.sampleValues = e, this.valueSize = n,
 this.settings = null, this.DefaultSettings_ = {};
  }
  evaluate(t) {
    let e = this.parameterPositions, n = this._cachedIndex, s = e[n], r = e[n - 1];
    n: {
      t: {
        let a;
        e: {
          i: if (!(t < s)) {
            for (let o = n + 2; ; ) {
              if (s === void 0) {
                if (t < r) break i;
                return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
              }
              if (n === o) break;
              if (r = s, s = e[++n], t < s) break t;
            }
            a = e.length;
            break e;
          }
          if (!(t >= r)) {
            let o = e[1];
            t < o && (n = 2, r = o);
            for (let c = n - 2; ; ) {
              if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
              if (n === c) break;
              if (s = r, r = e[--n - 1], t >= r) break t;
            }
            a = n, n = 0;
            break e;
          }
          break n;
        }
        for (; n < a; ) {
          let o = n + a >>> 1;
          t < e[o] ? a = o : n = o + 1;
        }
        if (s = e[n], r = e[n - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
        if (s === void 0) return n = e.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
      }
      this._cachedIndex = n, this.intervalChanged_(n, r, s);
    }
    return this.interpolate_(n, r, t, s);
  }
  getSettings_() {
    return this.settings || this.DefaultSettings_;
  }
  copySampleValue_(t) {
    let e = this.resultBuffer, n = this.sampleValues, s = this.valueSize, r = t * s;
    for (let a = 0; a !== s; ++a) e[a] = n[r + a];
    return e;
  }
  interpolate_() {
    throw new Error("call to abstract method");
  }
  intervalChanged_() {
  }
}, _a = class extends wi {
  constructor(t, e, n, s) {
    super(t, e, n, s), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
 endingStart: Ml, endingEnd: Ml };
  }
  intervalChanged_(t, e, n) {
    let s = this.parameterPositions, r = t - 2, a = t + 1, o = s[r], c = s[a];
    if (o === void 0) switch (this.getSettings_().endingStart) {
      case bl:
        r = t, o = 2 * e - n;
        break;
      case Sl:
        r = s.length - 2, o = e + s[r] - s[r + 1];
        break;
      default:
        r = t, o = n;
    }
    if (c === void 0) switch (this.getSettings_().endingEnd) {
      case bl:
        a = t, c = 2 * n - e;
        break;
      case Sl:
        a = 1, c = n + s[1] - s[0];
        break;
      default:
        a = t - 1, c = e;
    }
    let l = (n - e) * 0.5, h = this.valueSize;
    this._weightPrev = l / (e - o), this._weightNext = l / (c - n), this._offsetPrev = r * h, this._offsetNext = a * h;
  }
  interpolate_(t, e, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, c = t * o, l = c - o, h = this._offsetPrev, d = this._offsetNext, m = this._weightPrev,
 g = this._weightNext, y = (n - e) / (s - e), _ = y * y, f = _ * y, p = -m * f + 2 * m * _ - m * y, b = (1 + m) * f + (-1.5 - 2 * m) * _ + (-0.5 + m) * y + 1,
 T = (-1 - g) * f + (1.5 + g) * _ + 0.5 * y, v = g * f - g * _;
    for (let C = 0; C !== o; ++C) r[C] = p * a[h + C] + b * a[l + C] + T * a[c + C] + v * a[d + C];
    return r;
  }
}, va = class extends wi {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
  interpolate_(t, e, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, c = t * o, l = c - o, h = (n - e) / (s - e), d = 1 - h;
    for (let m = 0; m !== o; ++m) r[m] = a[l + m] * d + a[c + m] * h;
    return r;
  }
}, Ma = class extends wi {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
  interpolate_(t) {
    return this.copySampleValue_(t - 1);
  }
}, nn = class {
  constructor(t, e, n, s) {
    if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
    if (e === void 0 || e.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
    this.name = t, this.times = jr(e, this.TimeBufferType), this.values = jr(n, this.ValueBufferType), this.setInterpolation(s || this.DefaultInterpolation);
  }
  static toJSON(t) {
    let e = t.constructor, n;
    if (e.toJSON !== this.toJSON) n = e.toJSON(t);
    else {
      n = { name: t.name, times: jr(t.times, Array), values: jr(t.values, Array) };
      let s = t.getInterpolation();
      s !== t.DefaultInterpolation && (n.interpolation = s);
    }
    return n.type = t.ValueTypeName, n;
  }
  InterpolantFactoryMethodDiscrete(t) {
    return new Ma(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodLinear(t) {
    return new va(this.times, this.values, this.getValueSize(), t);
  }
  InterpolantFactoryMethodSmooth(t) {
    return new _a(this.times, this.values, this.getValueSize(), t);
  }
  setInterpolation(t) {
    let e;
    switch (t) {
      case Gs:
        e = this.InterpolantFactoryMethodDiscrete;
        break;
      case sa:
        e = this.InterpolantFactoryMethodLinear;
        break;
      case ta:
        e = this.InterpolantFactoryMethodSmooth;
        break;
    }
    if (e === void 0) {
      let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
      if (this.createInterpolant === void 0) if (t !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
      else throw new Error(n);
      return console.warn("THREE.KeyframeTrack:", n), this;
    }
    return this.createInterpolant = e, this;
  }
  getInterpolation() {
    switch (this.createInterpolant) {
      case this.InterpolantFactoryMethodDiscrete:
        return Gs;
      case this.InterpolantFactoryMethodLinear:
        return sa;
      case this.InterpolantFactoryMethodSmooth:
        return ta;
    }
  }
  getValueSize() {
    return this.values.length / this.times.length;
  }
  shift(t) {
    if (t !== 0) {
      let e = this.times;
      for (let n = 0, s = e.length; n !== s; ++n) e[n] += t;
    }
    return this;
  }
  scale(t) {
    if (t !== 1) {
      let e = this.times;
      for (let n = 0, s = e.length; n !== s; ++n) e[n] *= t;
    }
    return this;
  }
  trim(t, e) {
    let n = this.times, s = n.length, r = 0, a = s - 1;
    for (; r !== s && n[r] < t; ) ++r;
    for (; a !== -1 && n[a] > e; ) --a;
    if (++a, r !== 0 || a !== s) {
      r >= a && (a = Math.max(a, 1), r = a - 1);
      let o = this.getValueSize();
      this.times = n.slice(r, a), this.values = this.values.slice(r * o, a * o);
    }
    return this;
  }
  validate() {
    let t = true, e = this.getValueSize();
    e - Math.floor(e) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), t = false);
    let n = this.times, s = this.values, r = n.length;
    r === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), t = false);
    let a = null;
    for (let o = 0; o !== r; o++) {
      let c = n[o];
      if (typeof c == "number" && isNaN(c)) {
        console.error("THREE.KeyframeTrack: Time is not a valid number.", this, o, c), t = false;
        break;
      }
      if (a !== null && a > c) {
        console.error("THREE.KeyframeTrack: Out of order keys.", this, o, c, a), t = false;
        break;
      }
      a = c;
    }
    if (s !== void 0 && Od(s)) for (let o = 0, c = s.length; o !== c; ++o) {
      let l = s[o];
      if (isNaN(l)) {
        console.error("THREE.KeyframeTrack: Value is not a valid number.", this, o, l), t = false;
        break;
      }
    }
    return t;
  }
  optimize() {
    let t = this.times.slice(), e = this.values.slice(), n = this.getValueSize(), s = this.getInterpolation() === ta, r = t.length - 1, a = 1;
    for (let o = 1; o < r; ++o) {
      let c = false, l = t[o], h = t[o + 1];
      if (l !== h && (o !== 1 || l !== t[0])) if (s) c = true;
      else {
        let d = o * n, m = d - n, g = d + n;
        for (let y = 0; y !== n; ++y) {
          let _ = e[d + y];
          if (_ !== e[m + y] || _ !== e[g + y]) {
            c = true;
            break;
          }
        }
      }
      if (c) {
        if (o !== a) {
          t[a] = t[o];
          let d = o * n, m = a * n;
          for (let g = 0; g !== n; ++g) e[m + g] = e[d + g];
        }
        ++a;
      }
    }
    if (r > 0) {
      t[a] = t[r];
      for (let o = r * n, c = a * n, l = 0; l !== n; ++l) e[c + l] = e[o + l];
      ++a;
    }
    return a !== t.length ? (this.times = t.slice(0, a), this.values = e.slice(0, a * n)) : (this.times = t, this.values = e), this;
  }
  clone() {
    let t = this.times.slice(), e = this.values.slice(), n = this.constructor, s = new n(this.name, t, e);
    return s.createInterpolant = this.createInterpolant, s;
  }
};
nn.prototype.ValueTypeName = "";
nn.prototype.TimeBufferType = Float32Array;
nn.prototype.ValueBufferType = Float32Array;
nn.prototype.DefaultInterpolation = sa;
var si = class extends nn {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
si.prototype.ValueTypeName = "bool";
si.prototype.ValueBufferType = Array;
si.prototype.DefaultInterpolation = Gs;
si.prototype.InterpolantFactoryMethodLinear = void 0;
si.prototype.InterpolantFactoryMethodSmooth = void 0;
var ba = class extends nn {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
ba.prototype.ValueTypeName = "color";
var Sa = class extends nn {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
Sa.prototype.ValueTypeName = "number";
var Ta = class extends wi {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
  interpolate_(t, e, n, s) {
    let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, c = (n - e) / (s - e), l = t * o;
    for (let h = l + o; l !== h; l += 4) zn.slerpFlat(r, 0, a, l - o, a, l, c);
    return r;
  }
}, fr = class extends nn {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
  InterpolantFactoryMethodLinear(t) {
    return new Ta(this.times, this.values, this.getValueSize(), t);
  }
};
fr.prototype.ValueTypeName = "quaternion";
fr.prototype.InterpolantFactoryMethodSmooth = void 0;
var ri = class extends nn {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
ri.prototype.ValueTypeName = "string";
ri.prototype.ValueBufferType = Array;
ri.prototype.DefaultInterpolation = Gs;
ri.prototype.InterpolantFactoryMethodLinear = void 0;
ri.prototype.InterpolantFactoryMethodSmooth = void 0;
var wa = class extends nn {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
wa.prototype.ValueTypeName = "vector";
var Ea = class {
  constructor(t, e, n) {
    let s = this, r = false, a = 0, o = 0, c, l = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.abortController = new AbortController(), this.itemStart = function(h) {

      o++, r === false && s.onStart !== void 0 && s.onStart(h, a, o), r = true;
    }, this.itemEnd = function(h) {
      a++, s.onProgress !== void 0 && s.onProgress(h, a, o), a === o && (r = false, s.onLoad !== void 0 && s.onLoad());
    }, this.itemError = function(h) {
      s.onError !== void 0 && s.onError(h);
    }, this.resolveURL = function(h) {
      return c ? c(h) : h;
    }, this.setURLModifier = function(h) {
      return c = h, this;
    }, this.addHandler = function(h, d) {
      return l.push(h, d), this;
    }, this.removeHandler = function(h) {
      let d = l.indexOf(h);
      return d !== -1 && l.splice(d, 2), this;
    }, this.getHandler = function(h) {
      for (let d = 0, m = l.length; d < m; d += 2) {
        let g = l[d], y = l[d + 1];
        if (g.global && (g.lastIndex = 0), g.test(h)) return y;
      }
      return null;
    }, this.abort = function() {
      return this.abortController.abort(), this.abortController = new AbortController(), this;
    };
  }
}, Hh = new Ea(), Aa = class {
  constructor(t) {
    this.manager = t !== void 0 ? t : Hh, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "",
 this.requestHeader = {};
  }
  load() {
  }
  loadAsync(t, e) {
    let n = this;
    return new Promise(function(s, r) {
      n.load(t, s, e, r);
    });
  }
  parse() {
  }
  setCrossOrigin(t) {
    return this.crossOrigin = t, this;
  }
  setWithCredentials(t) {
    return this.withCredentials = t, this;
  }
  setPath(t) {
    return this.path = t, this;
  }
  setResourcePath(t) {
    return this.resourcePath = t, this;
  }
  setRequestHeader(t) {
    return this.requestHeader = t, this;
  }
  abort() {
    return this;
  }
};
Aa.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var Ei = class extends ve {
  constructor(t, e = 1) {
    super(), this.isLight = true, this.type = "Light", this.color = new Ht(t), this.intensity = e;
  }
  dispose() {
  }
  copy(t, e) {
    return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()),
 this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay),
 this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid),
 e;
  }
}, hs = class extends Ei {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(ve.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Ht(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}, _l = new ge(), Qc = new k(), jc = new k(), pr = class {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new ct(512,
 512), this.mapType = Mn, this.map = null, this.mapPass = null, this.matrix = new ge(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new os(),
 this._frameExtents = new ct(1, 1), this._viewportCount = 1, this._viewports = [new de(0, 0, 1, 1)];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    let e = this.camera, n = this.matrix;
    Qc.setFromMatrixPosition(t.matrixWorld), e.position.copy(Qc), jc.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(jc), e.updateMatrixWorld(),
 _l.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(_l, e.coordinateSystem, e.reversedDepth),
 e.reversedDepth ? n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 1, 0, 0, 0, 0, 1) : n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0,
 0, 1), n.multiply(_l);
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(t) {
    return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.autoUpdate = t.autoUpdate,
 this.needsUpdate = t.needsUpdate, this.normalBias = t.normalBias, this.blurSamples = t.blurSamples, this.mapSize.copy(t.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    let t = {};
    return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias),
 this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(false).object,
 delete t.camera.matrix, t;
  }
}, Pl = class extends pr {
  constructor() {
    super(new Re(50, 1, 0.5, 500)), this.isSpotLightShadow = true, this.focus = 1, this.aspect = 1;
  }
  updateMatrices(t) {
    let e = this.camera, n = Ws * 2 * t.angle * this.focus, s = this.mapSize.width / this.mapSize.height * this.aspect, r = t.distance || e.far;
    (n !== e.fov || s !== e.aspect || r !== e.far) && (e.fov = n, e.aspect = s, e.far = r, e.updateProjectionMatrix()), super.updateMatrices(t);
  }
  copy(t) {
    return super.copy(t), this.focus = t.focus, this;
  }
}, mr = class extends Ei {
  constructor(t, e, n = 0, s = Math.PI / 3, r = 0, a = 2) {
    super(t, e), this.isSpotLight = true, this.type = "SpotLight", this.position.copy(ve.DEFAULT_UP), this.updateMatrix(), this.target = new ve(),
 this.distance = n, this.angle = s, this.penumbra = r, this.decay = a, this.map = null, this.shadow = new Pl();
  }
  get power() {
    return this.intensity * Math.PI;
  }
  set power(t) {
    this.intensity = t / Math.PI;
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t, e) {
    return super.copy(t, e), this.distance = t.distance, this.angle = t.angle, this.penumbra = t.penumbra, this.decay = t.decay, this.target = t.target.clone(),
 this.shadow = t.shadow.clone(), this;
  }
}, th = new ge(), Bs = new k(), vl = new k(), Il = class extends pr {
  constructor() {
    super(new Re(90, 1, 0.5, 500)), this.isPointLightShadow = true, this._frameExtents = new ct(4, 2), this._viewportCount = 6, this._viewports = [new de(2,
 1, 1, 1), new de(0, 1, 1, 1), new de(3, 1, 1, 1), new de(1, 1, 1, 1), new de(3, 0, 1, 1), new de(1, 0, 1, 1)], this._cubeDirections = [new k(1,
 0, 0), new k(-1, 0, 0), new k(0, 0, 1), new k(0, 0, -1), new k(0, 1, 0), new k(0, -1, 0)], this._cubeUps = [new k(0, 1, 0), new k(0, 1, 0),
 new k(0, 1, 0), new k(0, 1, 0), new k(0, 0, 1), new k(0, 0, -1)];
  }
  updateMatrices(t, e = 0) {
    let n = this.camera, s = this.matrix, r = t.distance || n.far;
    r !== n.far && (n.far = r, n.updateProjectionMatrix()), Bs.setFromMatrixPosition(t.matrixWorld), n.position.copy(Bs), vl.copy(n.position),
 vl.add(this._cubeDirections[e]), n.up.copy(this._cubeUps[e]), n.lookAt(vl), n.updateMatrixWorld(), s.makeTranslation(-Bs.x, -Bs.y, -Bs.z), th.multiplyMatrices(n.projectionMatrix,
 n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(th, n.coordinateSystem, n.reversedDepth);
  }
}, _n = class extends Ei {
  constructor(t, e, n = 0, s = 2) {
    super(t, e), this.isPointLight = true, this.type = "PointLight", this.distance = n, this.decay = s, this.shadow = new Il();
  }
  get power() {
    return this.intensity * 4 * Math.PI;
  }
  set power(t) {
    this.intensity = t / (4 * Math.PI);
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t, e) {
    return super.copy(t, e), this.distance = t.distance, this.decay = t.decay, this.shadow = t.shadow.clone(), this;
  }
}, Ai = class extends Js {
  constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e,
 this.top = n, this.bottom = s, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far,
 this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, s, r, a) {
    this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true,
 this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a,
 this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    let t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2,
 r = n - t, a = n + t, o = s + e, c = s - e;
    if (this.view !== null && this.view.enabled) {
      let l = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += l * this.view.offsetX, a = r + l * this.view.width, o -= h * this.view.offsetY, c = o - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, a, o, c, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom,
 e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}, Dl = class extends pr {
  constructor() {
    super(new Ai(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
  }
}, Ci = class extends Ei {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(ve.DEFAULT_UP), this.updateMatrix(), this.target = new ve(),
 this.shadow = new Dl();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
};
var Ca = class extends Re {
  constructor(t = []) {
    super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = t;
  }
}, gr = class {
  constructor(t = true) {
    this.autoStart = t, this.startTime = 0, this.oldTime = 0, this.elapsedTime = 0, this.running = false;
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
    let t = 0;
    if (this.autoStart && !this.running) return this.start(), 0;
    if (this.running) {
      let e = performance.now();
      t = (e - this.oldTime) / 1e3, this.oldTime = e, this.elapsedTime += t;
    }
    return t;
  }
};
var Ql = "\\[\\]\\.:\\/", zd = new RegExp("[" + Ql + "]", "g"), jl = "[^" + Ql + "]", kd = "[^" + Ql.replace("\\.", "") + "]", Gd = /((?:WC+[\/:])*)/.source.replace("WC",
 jl), Vd = /(WCOD+)?/.source.replace("WCOD", kd), Hd = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", jl), Wd = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC",
 jl), Xd = new RegExp("^" + Gd + Vd + Hd + Wd + "$"), qd = ["material", "materials", "bones", "map"], Ll = class {
  constructor(t, e, n) {
    let s = n || _e.parseTrackName(e);
    this._targetGroup = t, this._bindings = t.subscribe_(e, s);
  }
  getValue(t, e) {
    this.bind();
    let n = this._targetGroup.nCachedObjects_, s = this._bindings[n];
    s !== void 0 && s.getValue(t, e);
  }
  setValue(t, e) {
    let n = this._bindings;
    for (let s = this._targetGroup.nCachedObjects_, r = n.length; s !== r; ++s) n[s].setValue(t, e);
  }
  bind() {
    let t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].bind();
  }
  unbind() {
    let t = this._bindings;
    for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].unbind();
  }
}, _e = class i24 {
  constructor(t, e, n) {
    this.path = e, this.parsedPath = n || i24.parseTrackName(e), this.node = i24.findNode(t, this.parsedPath.nodeName), this.rootNode = t, this.getValue = this._getValue_unbound,
 this.setValue = this._setValue_unbound;
  }
  static create(t, e, n) {
    return t && t.isAnimationObjectGroup ? new i24.Composite(t, e, n) : new i24(t, e, n);
  }
  static sanitizeNodeName(t) {
    return t.replace(/\s/g, "_").replace(zd, "");
  }
  static parseTrackName(t) {
    let e = Xd.exec(t);
    if (e === null) throw new Error("PropertyBinding: Cannot parse trackName: " + t);
    let n = { nodeName: e[2], objectName: e[3], objectIndex: e[4], propertyName: e[5], propertyIndex: e[6] }, s = n.nodeName && n.nodeName.lastIndexOf(".");
    if (s !== void 0 && s !== -1) {
      let r = n.nodeName.substring(s + 1);
      qd.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, s), n.objectName = r);
    }
    if (n.propertyName === null || n.propertyName.length === 0) throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t);
    return n;
  }
  static findNode(t, e) {
    if (e === void 0 || e === "" || e === "." || e === -1 || e === t.name || e === t.uuid) return t;
    if (t.skeleton) {
      let n = t.skeleton.getBoneByName(e);
      if (n !== void 0) return n;
    }
    if (t.children) {
      let n = function(r) {
        for (let a = 0; a < r.length; a++) {
          let o = r[a];
          if (o.name === e || o.uuid === e) return o;
          let c = n(o.children);
          if (c) return c;
        }
        return null;
      }, s = n(t.children);
      if (s) return s;
    }
    return null;
  }
  _getValue_unavailable() {
  }
  _setValue_unavailable() {
  }
  _getValue_direct(t, e) {
    t[e] = this.targetObject[this.propertyName];
  }
  _getValue_array(t, e) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) t[e++] = n[s];
  }
  _getValue_arrayElement(t, e) {
    t[e] = this.resolvedProperty[this.propertyIndex];
  }
  _getValue_toArray(t, e) {
    this.resolvedProperty.toArray(t, e);
  }
  _setValue_direct(t, e) {
    this.targetObject[this.propertyName] = t[e];
  }
  _setValue_direct_setNeedsUpdate(t, e) {
    this.targetObject[this.propertyName] = t[e], this.targetObject.needsUpdate = true;
  }
  _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
    this.targetObject[this.propertyName] = t[e], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_array(t, e) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
  }
  _setValue_array_setNeedsUpdate(t, e) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
    this.targetObject.needsUpdate = true;
  }
  _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
    let n = this.resolvedProperty;
    for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
    this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_arrayElement(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e];
  }
  _setValue_arrayElement_setNeedsUpdate(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.needsUpdate = true;
  }
  _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
    this.resolvedProperty[this.propertyIndex] = t[e], this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _setValue_fromArray(t, e) {
    this.resolvedProperty.fromArray(t, e);
  }
  _setValue_fromArray_setNeedsUpdate(t, e) {
    this.resolvedProperty.fromArray(t, e), this.targetObject.needsUpdate = true;
  }
  _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
    this.resolvedProperty.fromArray(t, e), this.targetObject.matrixWorldNeedsUpdate = true;
  }
  _getValue_unbound(t, e) {
    this.bind(), this.getValue(t, e);
  }
  _setValue_unbound(t, e) {
    this.bind(), this.setValue(t, e);
  }
  bind() {
    let t = this.node, e = this.parsedPath, n = e.objectName, s = e.propertyName, r = e.propertyIndex;
    if (t || (t = i24.findNode(this.rootNode, e.nodeName), this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable,
 !t) {
      console.warn("THREE.PropertyBinding: No target node found for track: " + this.path + ".");
      return;
    }
    if (n) {
      let l = e.objectIndex;
      switch (n) {
        case "materials":
          if (!t.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!t.material.materials) {
            console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
            return;
          }
          t = t.material.materials;
          break;
        case "bones":
          if (!t.skeleton) {
            console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
            return;
          }
          t = t.skeleton.bones;
          for (let h = 0; h < t.length; h++) if (t[h].name === l) {
            l = h;
            break;
          }
          break;
        case "map":
          if ("map" in t) {
            t = t.map;
            break;
          }
          if (!t.material) {
            console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
            return;
          }
          if (!t.material.map) {
            console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
            return;
          }
          t = t.material.map;
          break;
        default:
          if (t[n] === void 0) {
            console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
            return;
          }
          t = t[n];
      }
      if (l !== void 0) {
        if (t[l] === void 0) {
          console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
          return;
        }
        t = t[l];
      }
    }
    let a = t[s];
    if (a === void 0) {
      let l = e.nodeName;
      console.error("THREE.PropertyBinding: Trying to update property for track: " + l + "." + s + " but it wasn't found.", t);
      return;
    }
    let o = this.Versioning.None;
    this.targetObject = t, t.isMaterial === true ? o = this.Versioning.NeedsUpdate : t.isObject3D === true && (o = this.Versioning.MatrixWorldNeedsUpdate);
    let c = this.BindingType.Direct;
    if (r !== void 0) {
      if (s === "morphTargetInfluences") {
        if (!t.geometry) {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
          return;
        }
        if (!t.geometry.morphAttributes) {
          console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
 this);
          return;
        }
        t.morphTargetDictionary[r] !== void 0 && (r = t.morphTargetDictionary[r]);
      }
      c = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = r;
    } else a.fromArray !== void 0 && a.toArray !== void 0 ? (c = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (c = this.BindingType.EntireArray,
 this.resolvedProperty = a) : this.propertyName = s;
    this.getValue = this.GetterByBindingType[c], this.setValue = this.SetterByBindingTypeAndVersioning[c][o];
  }
  unbind() {
    this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
  }
};
_e.Composite = Ll;
_e.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
_e.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
_e.prototype.GetterByBindingType = [_e.prototype._getValue_direct, _e.prototype._getValue_array, _e.prototype._getValue_arrayElement, _e.prototype._getValue_toArray];
_e.prototype.SetterByBindingTypeAndVersioning = [[_e.prototype._setValue_direct, _e.prototype._setValue_direct_setNeedsUpdate, _e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],
 [_e.prototype._setValue_array, _e.prototype._setValue_array_setNeedsUpdate, _e.prototype._setValue_array_setMatrixWorldNeedsUpdate], [_e.prototype._setValue_arrayElement,
 _e.prototype._setValue_arrayElement_setNeedsUpdate, _e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [_e.prototype._setValue_fromArray,
 _e.prototype._setValue_fromArray_setNeedsUpdate, _e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
var Ig = new Float32Array(1);
var eh = new ge(), xr = class {
  constructor(t, e, n = 0, s = 1 / 0) {
    this.ray = new Ys(t, e), this.near = n, this.far = s, this.camera = null, this.layers = new ss(), this.params = { Mesh: {}, Line: { threshold: 1 },
 LOD: {}, Points: { threshold: 1 }, Sprite: {} };
  }
  set(t, e) {
    this.ray.set(t, e);
  }
  setFromCamera(t, e) {
    e.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(t.x, t.y, 0.5).unproject(e).sub(this.ray.origin).normalize(),
 this.camera = e) : e.isOrthographicCamera ? (this.ray.origin.set(t.x, t.y, (e.near + e.far) / (e.near - e.far)).unproject(e), this.ray.direction.set(0,
 0, -1).transformDirection(e.matrixWorld), this.camera = e) : console.error("THREE.Raycaster: Unsupported camera type: " + e.type);
  }
  setFromXRController(t) {
    return eh.identity().extractRotation(t.matrixWorld), this.ray.origin.setFromMatrixPosition(t.matrixWorld), this.ray.direction.set(0, 0, -1).applyMatrix4(eh),
 this;
  }
  intersectObject(t, e = true, n = []) {
    return Ul(t, this, n, e), n.sort(nh), n;
  }
  intersectObjects(t, e = true, n = []) {
    for (let s = 0, r = t.length; s < r; s++) Ul(t[s], this, n, e);
    return n.sort(nh), n;
  }
};
function nh(i27, t) {
  return i27.distance - t.distance;
}
function Ul(i27, t, e, n) {
  let s = true;
  if (i27.layers.test(t.layers) && i27.raycast(t, e) === false && (s = false), s === true && n === true) {
    let r = i27.children;
    for (let a = 0, o = r.length; a < o; a++) Ul(r[a], t, e, true);
  }
}
function tc(i27, t, e, n) {
  let s = Yd(n);
  switch (e) {
    case Wl:
      return i27 * t;
    case Ja:
      return i27 * t / s.components * s.byteLength;
    case Ka:
      return i27 * t / s.components * s.byteLength;
    case ql:
      return i27 * t * 2 / s.components * s.byteLength;
    case Qa:
      return i27 * t * 2 / s.components * s.byteLength;
    case Xl:
      return i27 * t * 3 / s.components * s.byteLength;
    case un:
      return i27 * t * 4 / s.components * s.byteLength;
    case ja:
      return i27 * t * 4 / s.components * s.byteLength;
    case vr:
    case Mr:
      return Math.floor((i27 + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case br:
    case Sr:
      return Math.floor((i27 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case eo:
    case io:
      return Math.max(i27, 16) * Math.max(t, 8) / 4;
    case to:
    case no:
      return Math.max(i27, 8) * Math.max(t, 8) / 2;
    case so:
    case ro:
      return Math.floor((i27 + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case ao:
      return Math.floor((i27 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case oo:
      return Math.floor((i27 + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case lo:
      return Math.floor((i27 + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case co:
      return Math.floor((i27 + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case ho:
      return Math.floor((i27 + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case uo:
      return Math.floor((i27 + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case fo:
      return Math.floor((i27 + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case po:
      return Math.floor((i27 + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case mo:
      return Math.floor((i27 + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case go:
      return Math.floor((i27 + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case xo:
      return Math.floor((i27 + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case yo:
      return Math.floor((i27 + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case _o:
      return Math.floor((i27 + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case vo:
      return Math.floor((i27 + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case Mo:
      return Math.floor((i27 + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case bo:
    case So:
    case To:
      return Math.ceil(i27 / 4) * Math.ceil(t / 4) * 16;
    case wo:
    case Eo:
      return Math.ceil(i27 / 4) * Math.ceil(t / 4) * 8;
    case Ao:
    case Co:
      return Math.ceil(i27 / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${e} format.`);
}
function Yd(i27) {
  switch (i27) {
    case Mn:
    case kl:
      return { byteLength: 1, components: 1 };
    case ds:
    case Gl:
    case hn:
      return { byteLength: 2, components: 1 };
    case Za:
    case $a:
      return { byteLength: 2, components: 4 };
    case oi:
    case Ya:
    case bn:
      return { byteLength: 4, components: 1 };
    case Vl:
    case Hl:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i27}.`);
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "180" } }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "180");
function fu() {
  let i27 = null, t = false, e = null, n = null;
  function s(r, a) {
    e(r, a), n = i27.requestAnimationFrame(s);
  }
  return { start: function() {
    t !== true && e !== null && (n = i27.requestAnimationFrame(s), t = true);
  }, stop: function() {
    i27.cancelAnimationFrame(n), t = false;
  }, setAnimationLoop: function(r) {
    e = r;
  }, setContext: function(r) {
    i27 = r;
  } };
}
function $d(i27) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(o, c) {
    let l = o.array, h = o.usage, d = l.byteLength, m = i27.createBuffer();
    i27.bindBuffer(c, m), i27.bufferData(c, l, h), o.onUploadCallback();
    let g;
    if (l instanceof Float32Array) g = i27.FLOAT;
    else if (typeof Float16Array < "u" && l instanceof Float16Array) g = i27.HALF_FLOAT;
    else if (l instanceof Uint16Array) o.isFloat16BufferAttribute ? g = i27.HALF_FLOAT : g = i27.UNSIGNED_SHORT;
    else if (l instanceof Int16Array) g = i27.SHORT;
    else if (l instanceof Uint32Array) g = i27.UNSIGNED_INT;
    else if (l instanceof Int32Array) g = i27.INT;
    else if (l instanceof Int8Array) g = i27.BYTE;
    else if (l instanceof Uint8Array) g = i27.UNSIGNED_BYTE;
    else if (l instanceof Uint8ClampedArray) g = i27.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + l);
    return { buffer: m, type: g, bytesPerElement: l.BYTES_PER_ELEMENT, version: o.version, size: d };
  }
  function n(o, c, l) {
    let h = c.array, d = c.updateRanges;
    if (i27.bindBuffer(l, o), d.length === 0) i27.bufferSubData(l, 0, h);
    else {
      d.sort((g, y) => g.start - y.start);
      let m = 0;
      for (let g = 1; g < d.length; g++) {
        let y = d[m], _ = d[g];
        _.start <= y.start + y.count + 1 ? y.count = Math.max(y.count, _.start + _.count - y.start) : (++m, d[m] = _);
      }
      d.length = m + 1;
      for (let g = 0, y = d.length; g < y; g++) {
        let _ = d[g];
        i27.bufferSubData(l, _.start * h.BYTES_PER_ELEMENT, h, _.start, _.count);
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function s(o) {
    return o.isInterleavedBufferAttribute && (o = o.data), t.get(o);
  }
  function r(o) {
    o.isInterleavedBufferAttribute && (o = o.data);
    let c = t.get(o);
    c && (i27.deleteBuffer(c.buffer), t.delete(o));
  }
  function a(o, c) {
    if (o.isInterleavedBufferAttribute && (o = o.data), o.isGLBufferAttribute) {
      let h = t.get(o);
      (!h || h.version < o.version) && t.set(o, { buffer: o.buffer, type: o.type, bytesPerElement: o.elementSize, version: o.version });
      return;
    }
    let l = t.get(o);
    if (l === void 0) t.set(o, e(o, c));
    else if (l.version < o.version) {
      if (l.size !== o.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(l.buffer, o, c), l.version = o.version;
    }
  }
  return { get: s, remove: r, update: a };
}
var Jd = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Kd = `#ifdef USE_ALPHAHASH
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
#endif`, Qd = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, jd = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, tf = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, ef = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, nf = `#ifdef USE_AOMAP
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
#endif`, sf = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, rf = `#ifdef USE_BATCHING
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
#endif`, af = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, of = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, lf = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, cf = `float G_BlinnPhong_Implicit( ) {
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
} // validated`, hf = `#ifdef USE_IRIDESCENCE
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
#endif`, uf = `#ifdef USE_BUMPMAP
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
#endif`, df = `#if NUM_CLIPPING_PLANES > 0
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
#endif`, ff = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, pf = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, mf = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, gf = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, xf = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, yf = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, _f = `#if defined( USE_COLOR_ALPHA )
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
#endif`, vf = `#define PI 3.141592653589793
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
} // validated`, Mf = `#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`, bf = `vec3 transformedNormal = objectNormal;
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
#endif`, Sf = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Tf = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, wf = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Ef = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Af = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Cf = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, Rf = `#ifdef USE_ENVMAP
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
#endif`, Pf = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, If = `#ifdef USE_ENVMAP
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
#endif`, Df = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Lf = `#ifdef USE_ENVMAP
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
#endif`, Uf = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Ff = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Nf = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Bf = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Of = `#ifdef USE_GRADIENTMAP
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
}`, zf = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, kf = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, Gf = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Vf = `uniform bool receiveShadow;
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
#endif`, Hf = `#ifdef USE_ENVMAP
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
#endif`, Wf = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Xf = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, qf = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Yf = `varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Zf = `PhysicalMaterial material;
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
#endif`, $f = `struct PhysicalMaterial {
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
}`, Jf = `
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
#endif`, Kf = `#if defined( RE_IndirectDiffuse )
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
#endif`, Qf = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, jf = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, tp = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, ep = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, np = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, ip = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, sp = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, rp = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`, ap = `#if defined( USE_POINTS_UV )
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
#endif`, op = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, lp = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, cp = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, hp = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, up = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, dp = `#ifdef USE_MORPHTARGETS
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
#endif`, fp = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, pp = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`, mp = `#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`, gp = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, xp = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, yp = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, _p = `#ifdef USE_NORMALMAP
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
#endif`, vp = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Mp = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, bp = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Sp = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, Tp = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, wp = `vec3 packNormalToRGB( const in vec3 normal ) {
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
}`, Ep = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Ap = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Cp = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Rp = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Pp = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Ip = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Dp = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Lp = `#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`, Up = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`, Fp = `float getShadowMask() {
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
}`, Np = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Bp = `#ifdef USE_SKINNING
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
#endif`, Op = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, zp = `#ifdef USE_SKINNING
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
#endif`, kp = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Gp = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Vp = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Hp = `#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`, Wp = `#ifdef USE_TRANSMISSION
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
#endif`, Xp = `#ifdef USE_TRANSMISSION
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
#endif`, qp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Yp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, Zp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`, $p = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, Jp = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Kp = `uniform sampler2D t2D;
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
}`, Qp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, jp = `#ifdef ENVMAP_TYPE_CUBE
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
}`, t0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, e0 = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, n0 = `#include <common>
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
}`, i0 = `#if DEPTH_PACKING == 3200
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
}`, s0 = `#define DISTANCE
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
}`, r0 = `#define DISTANCE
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
}`, a0 = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, o0 = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, l0 = `uniform float scale;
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
}`, c0 = `uniform vec3 diffuse;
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
}`, h0 = `#include <common>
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
}`, u0 = `uniform vec3 diffuse;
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
}`, d0 = `#define LAMBERT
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
}`, f0 = `#define LAMBERT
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
}`, p0 = `#define MATCAP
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
}`, m0 = `#define MATCAP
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
}`, g0 = `#define NORMAL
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
}`, x0 = `#define NORMAL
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
}`, y0 = `#define PHONG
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
}`, _0 = `#define PHONG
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
}`, v0 = `#define STANDARD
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
}`, M0 = `#define STANDARD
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
}`, S0 = `#define TOON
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
}`, T0 = `uniform float size;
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
}`, w0 = `uniform vec3 diffuse;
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
}`, E0 = `#include <common>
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
}`, A0 = `uniform vec3 color;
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
}`, C0 = `uniform float rotation;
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
}`, R0 = `uniform vec3 diffuse;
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
}`, ne = { alphahash_fragment: Jd, alphahash_pars_fragment: Kd, alphamap_fragment: Qd, alphamap_pars_fragment: jd, alphatest_fragment: tf, alphatest_pars_fragment: ef,
 aomap_fragment: nf, aomap_pars_fragment: sf, batching_pars_vertex: rf, batching_vertex: af, begin_vertex: of, beginnormal_vertex: lf, bsdfs: cf,
 iridescence_fragment: hf, bumpmap_pars_fragment: uf, clipping_planes_fragment: df, clipping_planes_pars_fragment: ff, clipping_planes_pars_vertex: pf,
 clipping_planes_vertex: mf, color_fragment: gf, color_pars_fragment: xf, color_pars_vertex: yf, color_vertex: _f, common: vf, cube_uv_reflection_fragment: Mf,
 defaultnormal_vertex: bf, displacementmap_pars_vertex: Sf, displacementmap_vertex: Tf, emissivemap_fragment: wf, emissivemap_pars_fragment: Ef,
 colorspace_fragment: Af, colorspace_pars_fragment: Cf, envmap_fragment: Rf, envmap_common_pars_fragment: Pf, envmap_pars_fragment: If, envmap_pars_vertex: Df,
 envmap_physical_pars_fragment: Hf, envmap_vertex: Lf, fog_vertex: Uf, fog_pars_vertex: Ff, fog_fragment: Nf, fog_pars_fragment: Bf, gradientmap_pars_fragment: Of,
 lightmap_pars_fragment: zf, lights_lambert_fragment: kf, lights_lambert_pars_fragment: Gf, lights_pars_begin: Vf, lights_toon_fragment: Wf,
 lights_toon_pars_fragment: Xf, lights_phong_fragment: qf, lights_phong_pars_fragment: Yf, lights_physical_fragment: Zf, lights_physical_pars_fragment: $f,
 lights_fragment_begin: Jf, lights_fragment_maps: Kf, lights_fragment_end: Qf, logdepthbuf_fragment: jf, logdepthbuf_pars_fragment: tp, logdepthbuf_pars_vertex: ep,
 logdepthbuf_vertex: np, map_fragment: ip, map_pars_fragment: sp, map_particle_fragment: rp, map_particle_pars_fragment: ap, metalnessmap_fragment: op,
 metalnessmap_pars_fragment: lp, morphinstance_vertex: cp, morphcolor_vertex: hp, morphnormal_vertex: up, morphtarget_pars_vertex: dp, morphtarget_vertex: fp,
 normal_fragment_begin: pp, normal_fragment_maps: mp, normal_pars_fragment: gp, normal_pars_vertex: xp, normal_vertex: yp, normalmap_pars_fragment: _p,
 clearcoat_normal_fragment_begin: vp, clearcoat_normal_fragment_maps: Mp, clearcoat_pars_fragment: bp, iridescence_pars_fragment: Sp, opaque_fragment: Tp,
 packing: wp, premultiplied_alpha_fragment: Ep, project_vertex: Ap, dithering_fragment: Cp, dithering_pars_fragment: Rp, roughnessmap_fragment: Pp,
 roughnessmap_pars_fragment: Ip, shadowmap_pars_fragment: Dp, shadowmap_pars_vertex: Lp, shadowmap_vertex: Up, shadowmask_pars_fragment: Fp,
 skinbase_vertex: Np, skinning_pars_vertex: Bp, skinning_vertex: Op, skinnormal_vertex: zp, specularmap_fragment: kp, specularmap_pars_fragment: Gp,
 tonemapping_fragment: Vp, tonemapping_pars_fragment: Hp, transmission_fragment: Wp, transmission_pars_fragment: Xp, uv_pars_fragment: qp, uv_pars_vertex: Yp,
 uv_vertex: Zp, worldpos_vertex: $p, background_vert: Jp, background_frag: Kp, backgroundCube_vert: Qp, backgroundCube_frag: jp, cube_vert: t0,
 cube_frag: e0, depth_vert: n0, depth_frag: i0, distanceRGBA_vert: s0, distanceRGBA_frag: r0, equirect_vert: a0, equirect_frag: o0, linedashed_vert: l0,
 linedashed_frag: c0, meshbasic_vert: h0, meshbasic_frag: u0, meshlambert_vert: d0, meshlambert_frag: f0, meshmatcap_vert: p0, meshmatcap_frag: m0,
 meshnormal_vert: g0, meshnormal_frag: x0, meshphong_vert: y0, meshphong_frag: _0, meshphysical_vert: v0, meshphysical_frag: M0, meshtoon_vert: b0,
 meshtoon_frag: S0, points_vert: T0, points_frag: w0, shadow_vert: E0, shadow_frag: A0, sprite_vert: C0, sprite_frag: R0 }, Rt = { common: {
 diffuse: { value: new Ht(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new te() }, alphaMap: { value: null },
 alphaMapTransform: { value: new te() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new te() } },
 envmap: { envMap: { value: null }, envMapRotation: { value: new te() }, flipEnvMap: { value: -1 }, reflectivity: { value: 1 }, ior: { value: 1.5 },
 refractionRatio: { value: 0.98 } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new te() } }, lightmap: {
 lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new te() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: {
 value: new te() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new te() }, normalScale: {
 value: new ct(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new te() }, displacementScale: {
 value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new te() } }, metalnessmap: {
 metalnessMap: { value: null }, metalnessMapTransform: { value: new te() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: {
 value: new te() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 },
 fogColor: { value: new Ht(16777215) } }, lights: { ambientLightColor: { value: [] }, lightProbe: { value: [] }, directionalLights: { value: [],
 properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {
}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMap: { value: [] }, directionalShadowMatrix: { value: [] }, spotLights: { value: [],
 properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [],
 properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] },
 spotShadowMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {
} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {
}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMap: { value: [] }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [],
 properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {
}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null } }, points: { diffuse: { value: new Ht(16777215) }, opacity: { value: 1 }, size: {
 value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new te() }, alphaTest: { value: 0 },
 uvTransform: { value: new te() } }, sprite: { diffuse: { value: new Ht(16777215) }, opacity: { value: 1 }, center: { value: new ct(0.5, 0.5) },
 rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new te() }, alphaMap: { value: null }, alphaMapTransform: { value: new te() },
 alphaTest: { value: 0 } } }, Rn = { basic: { uniforms: Ge([Rt.common, Rt.specularmap, Rt.envmap, Rt.aomap, Rt.lightmap, Rt.fog]), vertexShader: ne.meshbasic_vert,
 fragmentShader: ne.meshbasic_frag }, lambert: { uniforms: Ge([Rt.common, Rt.specularmap, Rt.envmap, Rt.aomap, Rt.lightmap, Rt.emissivemap, Rt.bumpmap,
 Rt.normalmap, Rt.displacementmap, Rt.fog, Rt.lights, { emissive: { value: new Ht(0) } }]), vertexShader: ne.meshlambert_vert, fragmentShader: ne.meshlambert_frag },
 phong: { uniforms: Ge([Rt.common, Rt.specularmap, Rt.envmap, Rt.aomap, Rt.lightmap, Rt.emissivemap, Rt.bumpmap, Rt.normalmap, Rt.displacementmap,
 Rt.fog, Rt.lights, { emissive: { value: new Ht(0) }, specular: { value: new Ht(1118481) }, shininess: { value: 30 } }]), vertexShader: ne.meshphong_vert,
 fragmentShader: ne.meshphong_frag }, standard: { uniforms: Ge([Rt.common, Rt.envmap, Rt.aomap, Rt.lightmap, Rt.emissivemap, Rt.bumpmap, Rt.normalmap,
 Rt.displacementmap, Rt.roughnessmap, Rt.metalnessmap, Rt.fog, Rt.lights, { emissive: { value: new Ht(0) }, roughness: { value: 1 }, metalness: {
 value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: ne.meshphysical_vert, fragmentShader: ne.meshphysical_frag }, toon: { uniforms: Ge([Rt.common,
 Rt.aomap, Rt.lightmap, Rt.emissivemap, Rt.bumpmap, Rt.normalmap, Rt.displacementmap, Rt.gradientmap, Rt.fog, Rt.lights, { emissive: { value: new Ht(0) } }]),
 vertexShader: ne.meshtoon_vert, fragmentShader: ne.meshtoon_frag }, matcap: { uniforms: Ge([Rt.common, Rt.bumpmap, Rt.normalmap, Rt.displacementmap,
 Rt.fog, { matcap: { value: null } }]), vertexShader: ne.meshmatcap_vert, fragmentShader: ne.meshmatcap_frag }, points: { uniforms: Ge([Rt.points,
 Rt.fog]), vertexShader: ne.points_vert, fragmentShader: ne.points_frag }, dashed: { uniforms: Ge([Rt.common, Rt.fog, { scale: { value: 1 },
 dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: ne.linedashed_vert, fragmentShader: ne.linedashed_frag }, depth: { uniforms: Ge([Rt.common,
 Rt.displacementmap]), vertexShader: ne.depth_vert, fragmentShader: ne.depth_frag }, normal: { uniforms: Ge([Rt.common, Rt.bumpmap, Rt.normalmap,
 Rt.displacementmap, { opacity: { value: 1 } }]), vertexShader: ne.meshnormal_vert, fragmentShader: ne.meshnormal_frag }, sprite: { uniforms: Ge([Rt.sprite,
 Rt.fog]), vertexShader: ne.sprite_vert, fragmentShader: ne.sprite_frag }, background: { uniforms: { uvTransform: { value: new te() }, t2D: {
 value: null }, backgroundIntensity: { value: 1 } }, vertexShader: ne.background_vert, fragmentShader: ne.background_frag }, backgroundCube: {
 uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: {
 value: new te() } }, vertexShader: ne.backgroundCube_vert, fragmentShader: ne.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null },
 tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: ne.cube_vert, fragmentShader: ne.cube_frag }, equirect: { uniforms: { tEquirect: {
 value: null } }, vertexShader: ne.equirect_vert, fragmentShader: ne.equirect_frag }, distanceRGBA: { uniforms: Ge([Rt.common, Rt.displacementmap,
 { referencePosition: { value: new k() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: ne.distanceRGBA_vert, fragmentShader: ne.distanceRGBA_frag },
 shadow: { uniforms: Ge([Rt.lights, Rt.fog, { color: { value: new Ht(0) }, opacity: { value: 1 } }]), vertexShader: ne.shadow_vert, fragmentShader: ne.shadow_frag } };
Rn.physical = { uniforms: Ge([Rn.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new te() },
 clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new te() }, clearcoatNormalScale: { value: new ct(1, 1) }, clearcoatRoughness: {
 value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new te() }, dispersion: { value: 0 }, iridescence: {
 value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new te() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: {
 value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new te() },
 sheen: { value: 0 }, sheenColor: { value: new Ht(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new te() }, sheenRoughness: {
 value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new te() }, transmission: { value: 0 }, transmissionMap: {
 value: null }, transmissionMapTransform: { value: new te() }, transmissionSamplerSize: { value: new ct() }, transmissionSamplerMap: { value: null },
 thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new te() }, attenuationDistance: { value: 0 }, attenuationColor: {
 value: new Ht(0) }, specularColor: { value: new Ht(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new te() },
 specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new te() }, anisotropyVector: {
 value: new ct() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new te() } }]), vertexShader: ne.meshphysical_vert, fragmentShader: ne.meshphysical_frag };
var Po = { r: 0, b: 0, g: 0 }, Di = new cn(), P0 = new ge();
function I0(i27, t, e, n, s, r, a) {
  let o = new Ht(0), c = r === true ? 0 : 1, l, h, d = null, m = 0, g = null;
  function y(T) {
    let v = T.isScene === true ? T.background : null;
    return v && v.isTexture && (v = (T.backgroundBlurriness > 0 ? e : t).get(v)), v;
  }
  function _(T) {
    let v = false, C = y(T);
    C === null ? p(o, c) : C && C.isColor && (p(C, 1), v = true);
    let x = i27.xr.getEnvironmentBlendMode();
    x === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : x === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (i27.autoClear || v) && (n.buffers.depth.setTest(true),
 n.buffers.depth.setMask(true), n.buffers.color.setMask(true), i27.clear(i27.autoClearColor, i27.autoClearDepth, i27.autoClearStencil));
  }
  function f(T, v) {
    let C = y(v);
    C && (C.isCubeTexture || C.mapping === yr) ? (h === void 0 && (h = new tt(new Pe(1, 1, 1), new Ce({ name: "BackgroundCubeMaterial", uniforms: Ii(Rn.backgroundCube.uniforms),
 vertexShader: Rn.backgroundCube.vertexShader, fragmentShader: Rn.backgroundCube.fragmentShader, side: Ne, depthTest: false, depthWrite: false,
 fog: false, allowOverride: false })), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(x,
 M, u) {
      this.matrixWorld.copyPosition(u.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", { get: function() {
      return this.uniforms.envMap.value;
    } }), s.update(h)), Di.copy(v.backgroundRotation), Di.x *= -1, Di.y *= -1, Di.z *= -1, C.isCubeTexture && C.isRenderTargetTexture === false && (Di.y *= -1,
 Di.z *= -1), h.material.uniforms.envMap.value = C, h.material.uniforms.flipEnvMap.value = C.isCubeTexture && C.isRenderTargetTexture === false ? -1 : 1,
 h.material.uniforms.backgroundBlurriness.value = v.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = v.backgroundIntensity,
 h.material.uniforms.backgroundRotation.value.setFromMatrix4(P0.makeRotationFromEuler(Di)), h.material.toneMapped = ae.getTransfer(C.colorSpace) !== he,
 (d !== C || m !== C.version || g !== i27.toneMapping) && (h.material.needsUpdate = true, d = C, m = C.version, g = i27.toneMapping), h.layers.enableAll(),
 T.unshift(h, h.geometry, h.material, 0, 0, null)) : C && C.isTexture && (l === void 0 && (l = new tt(new Qt(2, 2), new Ce({ name: "BackgroundMaterial",
 uniforms: Ii(Rn.background.uniforms), vertexShader: Rn.background.vertexShader, fragmentShader: Rn.background.fragmentShader, side: Bn, depthTest: false,
 depthWrite: false, fog: false, allowOverride: false })), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", { get: function() {

      return this.uniforms.t2D.value;
    } }), s.update(l)), l.material.uniforms.t2D.value = C, l.material.uniforms.backgroundIntensity.value = v.backgroundIntensity, l.material.toneMapped = ae.getTransfer(C.colorSpace) !== he,
 C.matrixAutoUpdate === true && C.updateMatrix(), l.material.uniforms.uvTransform.value.copy(C.matrix), (d !== C || m !== C.version || g !== i27.toneMapping) && (l.material.needsUpdate = true,
 d = C, m = C.version, g = i27.toneMapping), l.layers.enableAll(), T.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function p(T, v) {
    T.getRGB(Po, Jl(i27)), n.buffers.color.setClear(Po.r, Po.g, Po.b, v, a);
  }
  function b() {
    h !== void 0 && (h.geometry.dispose(), h.material.dispose(), h = void 0), l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0);
  }
  return { getClearColor: function() {
    return o;
  }, setClearColor: function(T, v = 1) {
    o.set(T), c = v, p(o, c);
  }, getClearAlpha: function() {
    return c;
  }, setClearAlpha: function(T) {
    c = T, p(o, c);
  }, render: _, addToRenderList: f, dispose: b };
}
function D0(i27, t) {
  let e = i27.getParameter(i27.MAX_VERTEX_ATTRIBS), n = {}, s = m(null), r = s, a = false;
  function o(w, A, L, B, O) {
    let N = false, z = d(B, L, A);
    r !== z && (r = z, l(r.object)), N = g(w, B, L, O), N && y(w, B, L, O), O !== null && t.update(O, i27.ELEMENT_ARRAY_BUFFER), (N || a) && (a = false,
 v(w, A, L, B), O !== null && i27.bindBuffer(i27.ELEMENT_ARRAY_BUFFER, t.get(O).buffer));
  }
  function c() {
    return i27.createVertexArray();
  }
  function l(w) {
    return i27.bindVertexArray(w);
  }
  function h(w) {
    return i27.deleteVertexArray(w);
  }
  function d(w, A, L) {
    let B = L.wireframe === true, O = n[w.id];
    O === void 0 && (O = {}, n[w.id] = O);
    let N = O[A.id];
    N === void 0 && (N = {}, O[A.id] = N);
    let z = N[B];
    return z === void 0 && (z = m(c()), N[B] = z), z;
  }
  function m(w) {
    let A = [], L = [], B = [];
    for (let O = 0; O < e; O++) A[O] = 0, L[O] = 0, B[O] = 0;
    return { geometry: null, program: null, wireframe: false, newAttributes: A, enabledAttributes: L, attributeDivisors: B, object: w, attributes: {
}, index: null };
  }
  function g(w, A, L, B) {
    let O = r.attributes, N = A.attributes, z = 0, H = L.getAttributes();
    for (let Z in H) if (H[Z].location >= 0) {
      let ht = O[Z], ut = N[Z];
      if (ut === void 0 && (Z === "instanceMatrix" && w.instanceMatrix && (ut = w.instanceMatrix), Z === "instanceColor" && w.instanceColor && (ut = w.instanceColor)),
 ht === void 0 || ht.attribute !== ut || ut && ht.data !== ut.data) return true;
      z++;
    }
    return r.attributesNum !== z || r.index !== B;
  }
  function y(w, A, L, B) {
    let O = {}, N = A.attributes, z = 0, H = L.getAttributes();
    for (let Z in H) if (H[Z].location >= 0) {
      let ht = N[Z];
      ht === void 0 && (Z === "instanceMatrix" && w.instanceMatrix && (ht = w.instanceMatrix), Z === "instanceColor" && w.instanceColor && (ht = w.instanceColor));
      let ut = {};
      ut.attribute = ht, ht && ht.data && (ut.data = ht.data), O[Z] = ut, z++;
    }
    r.attributes = O, r.attributesNum = z, r.index = B;
  }
  function _() {
    let w = r.newAttributes;
    for (let A = 0, L = w.length; A < L; A++) w[A] = 0;
  }
  function f(w) {
    p(w, 0);
  }
  function p(w, A) {
    let L = r.newAttributes, B = r.enabledAttributes, O = r.attributeDivisors;
    L[w] = 1, B[w] === 0 && (i27.enableVertexAttribArray(w), B[w] = 1), O[w] !== A && (i27.vertexAttribDivisor(w, A), O[w] = A);
  }
  function b() {
    let w = r.newAttributes, A = r.enabledAttributes;
    for (let L = 0, B = A.length; L < B; L++) A[L] !== w[L] && (i27.disableVertexAttribArray(L), A[L] = 0);
  }
  function T(w, A, L, B, O, N, z) {
    z === true ? i27.vertexAttribIPointer(w, A, L, O, N) : i27.vertexAttribPointer(w, A, L, B, O, N);
  }
  function v(w, A, L, B) {
    _();
    let O = B.attributes, N = L.getAttributes(), z = A.defaultAttributeValues;
    for (let H in N) {
      let Z = N[H];
      if (Z.location >= 0) {
        let lt = O[H];
        if (lt === void 0 && (H === "instanceMatrix" && w.instanceMatrix && (lt = w.instanceMatrix), H === "instanceColor" && w.instanceColor && (lt = w.instanceColor)),
 lt !== void 0) {
          let ht = lt.normalized, ut = lt.itemSize, dt = t.get(lt);
          if (dt === void 0) continue;
          let Pt = dt.buffer, mt = dt.type, Tt = dt.bytesPerElement, V = mt === i27.INT || mt === i27.UNSIGNED_INT || lt.gpuType === Ya;
          if (lt.isInterleavedBufferAttribute) {
            let P = lt.data, X = P.stride, Q = lt.offset;
            if (P.isInstancedInterleavedBuffer) {
              for (let et = 0; et < Z.locationSize; et++) p(Z.location + et, P.meshPerAttribute);
              w.isInstancedMesh !== true && B._maxInstanceCount === void 0 && (B._maxInstanceCount = P.meshPerAttribute * P.count);
            } else for (let et = 0; et < Z.locationSize; et++) f(Z.location + et);
            i27.bindBuffer(i27.ARRAY_BUFFER, Pt);
            for (let et = 0; et < Z.locationSize; et++) T(Z.location + et, ut / Z.locationSize, mt, ht, X * Tt, (Q + ut / Z.locationSize * et) * Tt,
 V);
          } else {
            if (lt.isInstancedBufferAttribute) {
              for (let P = 0; P < Z.locationSize; P++) p(Z.location + P, lt.meshPerAttribute);
              w.isInstancedMesh !== true && B._maxInstanceCount === void 0 && (B._maxInstanceCount = lt.meshPerAttribute * lt.count);
            } else for (let P = 0; P < Z.locationSize; P++) f(Z.location + P);
            i27.bindBuffer(i27.ARRAY_BUFFER, Pt);
            for (let P = 0; P < Z.locationSize; P++) T(Z.location + P, ut / Z.locationSize, mt, ht, ut * Tt, ut / Z.locationSize * P * Tt, V);
          }
        } else if (z !== void 0) {
          let ht = z[H];
          if (ht !== void 0) switch (ht.length) {
            case 2:
              i27.vertexAttrib2fv(Z.location, ht);
              break;
            case 3:
              i27.vertexAttrib3fv(Z.location, ht);
              break;
            case 4:
              i27.vertexAttrib4fv(Z.location, ht);
              break;
            default:
              i27.vertexAttrib1fv(Z.location, ht);
          }
        }
      }
    }
    b();
  }
  function C() {
    u();
    for (let w in n) {
      let A = n[w];
      for (let L in A) {
        let B = A[L];
        for (let O in B) h(B[O].object), delete B[O];
        delete A[L];
      }
      delete n[w];
    }
  }
  function x(w) {
    if (n[w.id] === void 0) return;
    let A = n[w.id];
    for (let L in A) {
      let B = A[L];
      for (let O in B) h(B[O].object), delete B[O];
      delete A[L];
    }
    delete n[w.id];
  }
  function M(w) {
    for (let A in n) {
      let L = n[A];
      if (L[w.id] === void 0) continue;
      let B = L[w.id];
      for (let O in B) h(B[O].object), delete B[O];
      delete L[w.id];
    }
  }
  function u() {
    S(), a = true, r !== s && (r = s, l(r.object));
  }
  function S() {
    s.geometry = null, s.program = null, s.wireframe = false;
  }
  return { setup: o, reset: u, resetDefaultState: S, dispose: C, releaseStatesOfGeometry: x, releaseStatesOfProgram: M, initAttributes: _, enableAttribute: f,
 disableUnusedAttributes: b };
}
function L0(i27, t, e) {
  let n;
  function s(l) {
    n = l;
  }
  function r(l, h) {
    i27.drawArrays(n, l, h), e.update(h, n, 1);
  }
  function a(l, h, d) {
    d !== 0 && (i27.drawArraysInstanced(n, l, h, d), e.update(h, n, d));
  }
  function o(l, h, d) {
    if (d === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, h, 0, d);
    let g = 0;
    for (let y = 0; y < d; y++) g += h[y];
    e.update(g, n, 1);
  }
  function c(l, h, d, m) {
    if (d === 0) return;
    let g = t.get("WEBGL_multi_draw");
    if (g === null) for (let y = 0; y < l.length; y++) a(l[y], h[y], m[y]);
    else {
      g.multiDrawArraysInstancedWEBGL(n, l, 0, h, 0, m, 0, d);
      let y = 0;
      for (let _ = 0; _ < d; _++) y += h[_] * m[_];
      e.update(y, n, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = a, this.renderMultiDraw = o, this.renderMultiDrawInstances = c;
}
function U0(i27, t, e, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has("EXT_texture_filter_anisotropic") === true) {
      let M = t.get("EXT_texture_filter_anisotropic");
      s = i27.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function a(M) {
    return !(M !== un && n.convert(M) !== i27.getParameter(i27.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function o(M) {
    let u = M === hn && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(M !== Mn && n.convert(M) !== i27.getParameter(i27.IMPLEMENTATION_COLOR_READ_TYPE) && M !== bn && !u);
  }
  function c(M) {
    if (M === "highp") {
      if (i27.getShaderPrecisionFormat(i27.VERTEX_SHADER, i27.HIGH_FLOAT).precision > 0 && i27.getShaderPrecisionFormat(i27.FRAGMENT_SHADER,
 i27.HIGH_FLOAT).precision > 0) return "highp";
      M = "mediump";
    }
    return M === "mediump" && i27.getShaderPrecisionFormat(i27.VERTEX_SHADER, i27.MEDIUM_FLOAT).precision > 0 && i27.getShaderPrecisionFormat(i27.FRAGMENT_SHADER,
 i27.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let l = e.precision !== void 0 ? e.precision : "highp", h = c(l);
  h !== l && (console.warn("THREE.WebGLRenderer:", l, "not supported, using", h, "instead."), l = h);
  let d = e.logarithmicDepthBuffer === true, m = e.reversedDepthBuffer === true && t.has("EXT_clip_control"), g = i27.getParameter(i27.MAX_TEXTURE_IMAGE_UNITS),
 y = i27.getParameter(i27.MAX_VERTEX_TEXTURE_IMAGE_UNITS), _ = i27.getParameter(i27.MAX_TEXTURE_SIZE), f = i27.getParameter(i27.MAX_CUBE_MAP_TEXTURE_SIZE),
 p = i27.getParameter(i27.MAX_VERTEX_ATTRIBS), b = i27.getParameter(i27.MAX_VERTEX_UNIFORM_VECTORS), T = i27.getParameter(i27.MAX_VARYING_VECTORS),
 v = i27.getParameter(i27.MAX_FRAGMENT_UNIFORM_VECTORS), C = y > 0, x = i27.getParameter(i27.MAX_SAMPLES);
  return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: c, textureFormatReadable: a, textureTypeReadable: o, precision: l, logarithmicDepthBuffer: d,
 reversedDepthBuffer: m, maxTextures: g, maxVertexTextures: y, maxTextureSize: _, maxCubemapSize: f, maxAttributes: p, maxVertexUniforms: b,
 maxVaryings: T, maxFragmentUniforms: v, vertexTextures: C, maxSamples: x };
}
function F0(i27) {
  let t = this, e = null, n = 0, s = false, r = false, a = new ln(), o = new te(), c = { value: null, needsUpdate: false };
  this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(d, m) {
    let g = d.length !== 0 || m || n !== 0 || s;
    return s = m, n = d.length, g;
  }, this.beginShadows = function() {
    r = true, h(null);
  }, this.endShadows = function() {
    r = false;
  }, this.setGlobalState = function(d, m) {
    e = h(d, m, 0);
  }, this.setState = function(d, m, g) {
    let y = d.clippingPlanes, _ = d.clipIntersection, f = d.clipShadows, p = i27.get(d);
    if (!s || y === null || y.length === 0 || r && !f) r ? h(null) : l();
    else {
      let b = r ? 0 : n, T = b * 4, v = p.clippingState || null;
      c.value = v, v = h(y, m, T, g);
      for (let C = 0; C !== T; ++C) v[C] = e[C];
      p.clippingState = v, this.numIntersection = _ ? this.numPlanes : 0, this.numPlanes += b;
    }
  };
  function l() {
    c.value !== e && (c.value = e, c.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(d, m, g, y) {
    let _ = d !== null ? d.length : 0, f = null;
    if (_ !== 0) {
      if (f = c.value, y !== true || f === null) {
        let p = g + _ * 4, b = m.matrixWorldInverse;
        o.getNormalMatrix(b), (f === null || f.length < p) && (f = new Float32Array(p));
        for (let T = 0, v = g; T !== _; ++T, v += 4) a.copy(d[T]).applyMatrix4(b, o), a.normal.toArray(f, v), f[v + 3] = a.constant;
      }
      c.value = f, c.needsUpdate = true;
    }
    return t.numPlanes = _, t.numIntersection = 0, f;
  }
}
function N0(i27) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(a, o) {
    return o === Wa ? a.mapping = Ri : o === Xa && (a.mapping = Pi), a;
  }
  function n(a) {
    if (a && a.isTexture) {
      let o = a.mapping;
      if (o === Wa || o === Xa) if (t.has(a)) {
        let c = t.get(a).texture;
        return e(c, a.mapping);
      } else {
        let c = a.image;
        if (c && c.height > 0) {
          let l = new ca(c.height);
          return l.fromEquirectangularTexture(i27, a), t.set(a, l), a.addEventListener("dispose", s), e(l.texture, a.mapping);
        } else return null;
      }
    }
    return a;
  }
  function s(a) {
    let o = a.target;
    o.removeEventListener("dispose", s);
    let c = t.get(o);
    c !== void 0 && (t.delete(o), c.dispose());
  }
  function r() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return { get: n, dispose: r };
}
var ys = 4, Wh = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Fi = 20, ec = new Ai(), Xh = new Ht(), nc = null, ic = 0, sc = 0, rc = false, Ui = (1 + Math.sqrt(5)) / 2,
 xs = 1 / Ui, qh = [new k(-Ui, xs, 0), new k(Ui, xs, 0), new k(-xs, 0, Ui), new k(xs, 0, Ui), new k(0, Ui, -xs), new k(0, Ui, xs), new k(-1,
 1, -1), new k(1, 1, -1), new k(-1, 1, 1), new k(1, 1, 1)], B0 = new k(), vs = class {
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [],
 this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  fromScene(t, e = 0, n = 0.1, s = 100, r = {}) {
    let { size: a = 256, position: o = B0 } = r;
    nc = this._renderer.getRenderTarget(), ic = this._renderer.getActiveCubeFace(), sc = this._renderer.getActiveMipmapLevel(), rc = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false, this._setSize(a);
    let c = this._allocateTargets();
    return c.depthBuffer = true, this._sceneToCubeUV(t, n, s, c, o), e > 0 && this._blur(c, 0, 0, e), this._applyPMREM(c), this._cleanup(c),
 c;
  }
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = $h(), this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Zh(), this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  _setSize(t) {
    this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let t = 0; t < this._lodPlanes.length; t++) this._lodPlanes[t].dispose();
  }
  _cleanup(t) {
    this._renderer.setRenderTarget(nc, ic, sc), this._renderer.xr.enabled = rc, t.scissorTest = false, Io(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === Ri || t.mapping === Pi ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4),
 nc = this._renderer.getRenderTarget(), ic = this._renderer.getActiveCubeFace(), sc = this._renderer.getActiveMipmapLevel(), rc = this._renderer.xr.enabled,
 this._renderer.xr.enabled = false;
    let n = e || this._allocateTargets();
    return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    let t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = { magFilter: yn, minFilter: yn, generateMipmaps: false, type: hn,
 format: un, colorSpace: bi, depthBuffer: false }, s = Yh(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Yh(t, e, n);
      let { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = O0(r)), this._blurMaterial = z0(r, t, e);
    }
    return s;
  }
  _compileMaterial(t) {
    let e = new tt(this._lodPlanes[0], t);
    this._renderer.compile(e, ec);
  }
  _sceneToCubeUV(t, e, n, s, r) {
    let c = new Re(90, 1, e, n), l = [1, -1, 1, 1, 1, 1], h = [1, 1, 1, -1, -1, -1], d = this._renderer, m = d.autoClear, g = d.toneMapping;
    d.getClearColor(Xh), d.toneMapping = Vn, d.autoClear = false, d.state.buffers.depth.getReversed() && (d.setRenderTarget(s), d.clearDepth(),
 d.setRenderTarget(null));
    let _ = new gt({ name: "PMREM.Background", side: Ne, depthWrite: false, depthTest: false }), f = new tt(new Pe(), _), p = false, b = t.background;
    b ? b.isColor && (_.color.copy(b), t.background = null, p = true) : (_.color.copy(Xh), p = true);
    for (let T = 0; T < 6; T++) {
      let v = T % 3;
      v === 0 ? (c.up.set(0, l[T], 0), c.position.set(r.x, r.y, r.z), c.lookAt(r.x + h[T], r.y, r.z)) : v === 1 ? (c.up.set(0, 0, l[T]), c.position.set(r.x,
 r.y, r.z), c.lookAt(r.x, r.y + h[T], r.z)) : (c.up.set(0, l[T], 0), c.position.set(r.x, r.y, r.z), c.lookAt(r.x, r.y, r.z + h[T]));
      let C = this._cubeSize;
      Io(s, v * C, T > 2 ? C : 0, C, C), d.setRenderTarget(s), p && d.render(f, c), d.render(t, c);
    }
    f.geometry.dispose(), f.material.dispose(), d.toneMapping = g, d.autoClear = m, t.background = b;
  }
  _textureToCubeUV(t, e) {
    let n = this._renderer, s = t.mapping === Ri || t.mapping === Pi;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = $h()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === false ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Zh());
    let r = s ? this._cubemapMaterial : this._equirectMaterial, a = new tt(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = t;
    let c = this._cubeSize;
    Io(e, 0, 0, 3 * c, 2 * c), n.setRenderTarget(e), n.render(a, ec);
  }
  _applyPMREM(t) {
    let e = this._renderer, n = e.autoClear;
    e.autoClear = false;
    let s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      let a = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), o = qh[(s - r - 1) % qh.length];
      this._blur(t, r - 1, r, a, o);
    }
    e.autoClear = n;
  }
  _blur(t, e, n, s, r) {
    let a = this._pingPongRenderTarget;
    this._halfBlur(t, a, e, n, s, "latitudinal", r), this._halfBlur(a, t, n, n, s, "longitudinal", r);
  }
  _halfBlur(t, e, n, s, r, a, o) {
    let c = this._renderer, l = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && console.error("blur direction must be either latitudinal or longitudinal!");
    let h = 3, d = new tt(this._lodPlanes[s], l), m = l.uniforms, g = this._sizeLods[n] - 1, y = isFinite(r) ? Math.PI / (2 * g) : 2 * Math.PI / (2 * Fi - 1),
 _ = r / y, f = isFinite(r) ? 1 + Math.floor(h * _) : Fi;
    f > Fi && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Fi}`);
    let p = [], b = 0;
    for (let M = 0; M < Fi; ++M) {
      let u = M / _, S = Math.exp(-u * u / 2);
      p.push(S), M === 0 ? b += S : M < f && (b += 2 * S);
    }
    for (let M = 0; M < p.length; M++) p[M] = p[M] / b;
    m.envMap.value = t.texture, m.samples.value = f, m.weights.value = p, m.latitudinal.value = a === "latitudinal", o && (m.poleAxis.value = o);
    let { _lodMax: T } = this;
    m.dTheta.value = y, m.mipInt.value = T - n;
    let v = this._sizeLods[s], C = 3 * v * (s > T - ys ? s - T + ys : 0), x = 4 * (this._cubeSize - v);
    Io(e, C, x, 3 * v, 2 * v), c.setRenderTarget(e), c.render(d, ec);
  }
};
function O0(i27) {
  let t = [], e = [], n = [], s = i27, r = i27 - ys + 1 + Wh.length;
  for (let a = 0; a < r; a++) {
    let o = Math.pow(2, s);
    e.push(o);
    let c = 1 / o;
    a > i27 - ys ? c = Wh[a - i27 + ys - 1] : a === 0 && (c = 0), n.push(c);
    let l = 1 / (o - 2), h = -l, d = 1 + l, m = [h, h, d, h, d, d, h, h, d, d, h, d], g = 6, y = 6, _ = 3, f = 2, p = 1, b = new Float32Array(_ * y * g),
 T = new Float32Array(f * y * g), v = new Float32Array(p * y * g);
    for (let x = 0; x < g; x++) {
      let M = x % 3 * 2 / 3 - 1, u = x > 2 ? 0 : -1, S = [M, u, 0, M + 2 / 3, u, 0, M + 2 / 3, u + 1, 0, M, u, 0, M + 2 / 3, u + 1, 0, M, u + 1,
 0];
      b.set(S, _ * y * x), T.set(m, f * y * x);
      let w = [x, x, x, x, x, x];
      v.set(w, p * y * x);
    }
    let C = new Ue();
    C.setAttribute("position", new qe(b, _)), C.setAttribute("uv", new qe(T, f)), C.setAttribute("faceIndex", new qe(v, p)), t.push(C), s > ys && s--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function Yh(i27, t, e) {
  let n = new ze(i27, t, e);
  return n.texture.mapping = yr, n.texture.name = "PMREM.cubeUv", n.scissorTest = true, n;
}
function Io(i27, t, e, n, s) {
  i27.viewport.set(t, e, n, s), i27.scissor.set(t, e, n, s);
}
function z0(i27, t, e) {
  let n = new Float32Array(Fi), s = new k(0, 1, 0);
  return new Ce({ name: "SphericalGaussianBlur", defines: { n: Fi, CUBEUV_TEXEL_WIDTH: 1 / t, CUBEUV_TEXEL_HEIGHT: 1 / e, CUBEUV_MAX_MIP: `${i27}.0` },
 uniforms: { envMap: { value: null }, samples: { value: 1 }, weights: { value: n }, latitudinal: { value: false }, dTheta: { value: 0 }, mipInt: {
 value: 0 }, poleAxis: { value: s } }, vertexShader: mc(), fragmentShader: `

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
		`, blending: vn, depthTest: false, depthWrite: false });
}
function Zh() {
  return new Ce({ name: "EquirectangularToCubeUV", uniforms: { envMap: { value: null } }, vertexShader: mc(), fragmentShader: `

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
		`, blending: vn, depthTest: false, depthWrite: false });
}
function $h() {
  return new Ce({ name: "CubemapToCubeUV", uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } }, vertexShader: mc(), fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`, blending: vn, depthTest: false, depthWrite: false });
}
function mc() {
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
function k0(i27) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(o) {
    if (o && o.isTexture) {
      let c = o.mapping, l = c === Wa || c === Xa, h = c === Ri || c === Pi;
      if (l || h) {
        let d = t.get(o), m = d !== void 0 ? d.texture.pmremVersion : 0;
        if (o.isRenderTargetTexture && o.pmremVersion !== m) return e === null && (e = new vs(i27)), d = l ? e.fromEquirectangular(o, d) : e.fromCubemap(o,
 d), d.texture.pmremVersion = o.pmremVersion, t.set(o, d), d.texture;
        if (d !== void 0) return d.texture;
        {
          let g = o.image;
          return l && g && g.height > 0 || h && g && s(g) ? (e === null && (e = new vs(i27)), d = l ? e.fromEquirectangular(o) : e.fromCubemap(o),
 d.texture.pmremVersion = o.pmremVersion, t.set(o, d), o.addEventListener("dispose", r), d.texture) : null;
        }
      }
    }
    return o;
  }
  function s(o) {
    let c = 0, l = 6;
    for (let h = 0; h < l; h++) o[h] !== void 0 && c++;
    return c === l;
  }
  function r(o) {
    let c = o.target;
    c.removeEventListener("dispose", r);
    let l = t.get(c);
    l !== void 0 && (t.delete(c), l.dispose());
  }
  function a() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return { get: n, dispose: a };
}
function G0(i27) {
  let t = {};
  function e(n) {
    if (t[n] !== void 0) return t[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s = i27.getExtension("WEBGL_depth_texture") || i27.getExtension("MOZ_WEBGL_depth_texture") || i27.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s = i27.getExtension("EXT_texture_filter_anisotropic") || i27.getExtension("MOZ_EXT_texture_filter_anisotropic") || i27.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s = i27.getExtension("WEBGL_compressed_texture_s3tc") || i27.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i27.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s = i27.getExtension("WEBGL_compressed_texture_pvrtc") || i27.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i27.getExtension(n);
    }
    return t[n] = s, s;
  }
  return { has: function(n) {
    return e(n) !== null;
  }, init: function() {
    e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"),
 e("WEBGL_render_shared_exponent");
  }, get: function(n) {
    let s = e(n);
    return s === null && ns("THREE.WebGLRenderer: " + n + " extension not supported."), s;
  } };
}
function V0(i27, t, e, n) {
  let s = {}, r = /* @__PURE__ */ new WeakMap();
  function a(d) {
    let m = d.target;
    m.index !== null && t.remove(m.index);
    for (let y in m.attributes) t.remove(m.attributes[y]);
    m.removeEventListener("dispose", a), delete s[m.id];
    let g = r.get(m);
    g && (t.remove(g), r.delete(m)), n.releaseStatesOfGeometry(m), m.isInstancedBufferGeometry === true && delete m._maxInstanceCount, e.memory.geometries--;
  }
  function o(d, m) {
    return s[m.id] === true || (m.addEventListener("dispose", a), s[m.id] = true, e.memory.geometries++), m;
  }
  function c(d) {
    let m = d.attributes;
    for (let g in m) t.update(m[g], i27.ARRAY_BUFFER);
  }
  function l(d) {
    let m = [], g = d.index, y = d.attributes.position, _ = 0;
    if (g !== null) {
      let b = g.array;
      _ = g.version;
      for (let T = 0, v = b.length; T < v; T += 3) {
        let C = b[T + 0], x = b[T + 1], M = b[T + 2];
        m.push(C, x, x, M, M, C);
      }
    } else if (y !== void 0) {
      let b = y.array;
      _ = y.version;
      for (let T = 0, v = b.length / 3 - 1; T < v; T += 3) {
        let C = T + 0, x = T + 1, M = T + 2;
        m.push(C, x, x, M, M, C);
      }
    } else return;
    let f = new ($l(m) ? $s : Zs)(m, 1);
    f.version = _;
    let p = r.get(d);
    p && t.remove(p), r.set(d, f);
  }
  function h(d) {
    let m = r.get(d);
    if (m) {
      let g = d.index;
      g !== null && m.version < g.version && l(d);
    } else l(d);
    return r.get(d);
  }
  return { get: o, update: c, getWireframeAttribute: h };
}
function H0(i27, t, e) {
  let n;
  function s(m) {
    n = m;
  }
  let r, a;
  function o(m) {
    r = m.type, a = m.bytesPerElement;
  }
  function c(m, g) {
    i27.drawElements(n, g, r, m * a), e.update(g, n, 1);
  }
  function l(m, g, y) {
    y !== 0 && (i27.drawElementsInstanced(n, g, r, m * a, y), e.update(g, n, y));
  }
  function h(m, g, y) {
    if (y === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, g, 0, r, m, 0, y);
    let f = 0;
    for (let p = 0; p < y; p++) f += g[p];
    e.update(f, n, 1);
  }
  function d(m, g, y, _) {
    if (y === 0) return;
    let f = t.get("WEBGL_multi_draw");
    if (f === null) for (let p = 0; p < m.length; p++) l(m[p] / a, g[p], _[p]);
    else {
      f.multiDrawElementsInstancedWEBGL(n, g, 0, r, m, 0, _, 0, y);
      let p = 0;
      for (let b = 0; b < y; b++) p += g[b] * _[b];
      e.update(p, n, 1);
    }
  }
  this.setMode = s, this.setIndex = o, this.render = c, this.renderInstances = l, this.renderMultiDraw = h, this.renderMultiDrawInstances = d;
}
function W0(i27) {
  let t = { geometries: 0, textures: 0 }, e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, a, o) {
    switch (e.calls++, a) {
      case i27.TRIANGLES:
        e.triangles += o * (r / 3);
        break;
      case i27.LINES:
        e.lines += o * (r / 2);
        break;
      case i27.LINE_STRIP:
        e.lines += o * (r - 1);
        break;
      case i27.LINE_LOOP:
        e.lines += o * r;
        break;
      case i27.POINTS:
        e.points += o * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function s() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return { memory: t, render: e, programs: null, autoReset: true, reset: s, update: n };
}
function X0(i27, t, e) {
  let n = /* @__PURE__ */ new WeakMap(), s = new de();
  function r(a, o, c) {
    let l = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, d = h !== void 0 ? h.length : 0,
 m = n.get(o);
    if (m === void 0 || m.count !== d) {
      let S = function() {
        M.dispose(), n.delete(o), o.removeEventListener("dispose", S);
      };
      m !== void 0 && m.texture.dispose();
      let g = o.morphAttributes.position !== void 0, y = o.morphAttributes.normal !== void 0, _ = o.morphAttributes.color !== void 0, f = o.morphAttributes.position || [],
 p = o.morphAttributes.normal || [], b = o.morphAttributes.color || [], T = 0;
      g === true && (T = 1), y === true && (T = 2), _ === true && (T = 3);
      let v = o.attributes.position.count * T, C = 1;
      v > t.maxTextureSize && (C = Math.ceil(v / t.maxTextureSize), v = t.maxTextureSize);
      let x = new Float32Array(v * C * 4 * d), M = new qs(x, v, C, d);
      M.type = bn, M.needsUpdate = true;
      let u = T * 4;
      for (let w = 0; w < d; w++) {
        let A = f[w], L = p[w], B = b[w], O = v * C * 4 * w;
        for (let N = 0; N < A.count; N++) {
          let z = N * u;
          g === true && (s.fromBufferAttribute(A, N), x[O + z + 0] = s.x, x[O + z + 1] = s.y, x[O + z + 2] = s.z, x[O + z + 3] = 0), y === true && (s.fromBufferAttribute(L,
 N), x[O + z + 4] = s.x, x[O + z + 5] = s.y, x[O + z + 6] = s.z, x[O + z + 7] = 0), _ === true && (s.fromBufferAttribute(B, N), x[O + z + 8] = s.x,
 x[O + z + 9] = s.y, x[O + z + 10] = s.z, x[O + z + 11] = B.itemSize === 4 ? s.w : 1);
        }
      }
      m = { count: d, texture: M, size: new ct(v, C) }, n.set(o, m), o.addEventListener("dispose", S);
    }
    if (a.isInstancedMesh === true && a.morphTexture !== null) c.getUniforms().setValue(i27, "morphTexture", a.morphTexture, e);
    else {
      let g = 0;
      for (let _ = 0; _ < l.length; _++) g += l[_];
      let y = o.morphTargetsRelative ? 1 : 1 - g;
      c.getUniforms().setValue(i27, "morphTargetBaseInfluence", y), c.getUniforms().setValue(i27, "morphTargetInfluences", l);
    }
    c.getUniforms().setValue(i27, "morphTargetsTexture", m.texture, e), c.getUniforms().setValue(i27, "morphTargetsTextureSize", m.size);
  }
  return { update: r };
}
function q0(i27, t, e, n) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(c) {
    let l = n.render.frame, h = c.geometry, d = t.get(c, h);
    if (s.get(d) !== l && (t.update(d), s.set(d, l)), c.isInstancedMesh && (c.hasEventListener("dispose", o) === false && c.addEventListener("dispose",
 o), s.get(c) !== l && (e.update(c.instanceMatrix, i27.ARRAY_BUFFER), c.instanceColor !== null && e.update(c.instanceColor, i27.ARRAY_BUFFER),
 s.set(c, l))), c.isSkinnedMesh) {
      let m = c.skeleton;
      s.get(m) !== l && (m.update(), s.set(m, l));
    }
    return d;
  }
  function a() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function o(c) {
    let l = c.target;
    l.removeEventListener("dispose", o), e.remove(l.instanceMatrix), l.instanceColor !== null && e.remove(l.instanceColor);
  }
  return { update: r, dispose: a };
}
var pu = new He(), Jh = new tr(1, 1), mu = new qs(), gu = new oa(), xu = new Ks(), Kh = [], Qh = [], jh = new Float32Array(16), tu = new Float32Array(9),
 eu = new Float32Array(4);
function Ms(i27, t, e) {
  let n = i27[0];
  if (n <= 0 || n > 0) return i27;
  let s = t * e, r = Kh[s];
  if (r === void 0 && (r = new Float32Array(s), Kh[s] = r), t !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a) o += e, i27[a].toArray(r, o);
  }
  return r;
}
function Ie(i27, t) {
  if (i27.length !== t.length) return false;
  for (let e = 0, n = i27.length; e < n; e++) if (i27[e] !== t[e]) return false;
  return true;
}
function De(i27, t) {
  for (let e = 0, n = t.length; e < n; e++) i27[e] = t[e];
}
function Uo(i27, t) {
  let e = Qh[t];
  e === void 0 && (e = new Int32Array(t), Qh[t] = e);
  for (let n = 0; n !== t; ++n) e[n] = i27.allocateTextureUnit();
  return e;
}
function Y0(i27, t) {
  let e = this.cache;
  e[0] !== t && (i27.uniform1f(this.addr, t), e[0] = t);
}
function Z0(i27, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i27.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Ie(e, t)) return;
    i27.uniform2fv(this.addr, t), De(e, t);
  }
}
function $0(i27, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i27.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0) (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i27.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g,
 e[2] = t.b);
  else {
    if (Ie(e, t)) return;
    i27.uniform3fv(this.addr, t), De(e, t);
  }
}
function J0(i27, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i27.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x,
 e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Ie(e, t)) return;
    i27.uniform4fv(this.addr, t), De(e, t);
  }
}
function K0(i27, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Ie(e, t)) return;
    i27.uniformMatrix2fv(this.addr, false, t), De(e, t);
  } else {
    if (Ie(e, n)) return;
    eu.set(n), i27.uniformMatrix2fv(this.addr, false, eu), De(e, n);
  }
}
function Q0(i27, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Ie(e, t)) return;
    i27.uniformMatrix3fv(this.addr, false, t), De(e, t);
  } else {
    if (Ie(e, n)) return;
    tu.set(n), i27.uniformMatrix3fv(this.addr, false, tu), De(e, n);
  }
}
function j0(i27, t) {
  let e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Ie(e, t)) return;
    i27.uniformMatrix4fv(this.addr, false, t), De(e, t);
  } else {
    if (Ie(e, n)) return;
    jh.set(n), i27.uniformMatrix4fv(this.addr, false, jh), De(e, n);
  }
}
function tm(i27, t) {
  let e = this.cache;
  e[0] !== t && (i27.uniform1i(this.addr, t), e[0] = t);
}
function em(i27, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i27.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Ie(e, t)) return;
    i27.uniform2iv(this.addr, t), De(e, t);
  }
}
function nm(i27, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i27.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Ie(e, t)) return;
    i27.uniform3iv(this.addr, t), De(e, t);
  }
}
function im(i27, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i27.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x,
 e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Ie(e, t)) return;
    i27.uniform4iv(this.addr, t), De(e, t);
  }
}
function sm(i27, t) {
  let e = this.cache;
  e[0] !== t && (i27.uniform1ui(this.addr, t), e[0] = t);
}
function rm(i27, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y) && (i27.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Ie(e, t)) return;
    i27.uniform2uiv(this.addr, t), De(e, t);
  }
}
function am(i27, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i27.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Ie(e, t)) return;
    i27.uniform3uiv(this.addr, t), De(e, t);
  }
}
function om(i27, t) {
  let e = this.cache;
  if (t.x !== void 0) (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i27.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x,
 e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Ie(e, t)) return;
    i27.uniform4uiv(this.addr, t), De(e, t);
  }
}
function lm(i27, t, e) {
  let n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i27.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i27.SAMPLER_2D_SHADOW ? (Jh.compareFunction = Yl, r = Jh) : r = pu, e.setTexture2D(t || r, s);
}
function cm(i27, t, e) {
  let n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i27.uniform1i(this.addr, s), n[0] = s), e.setTexture3D(t || gu, s);
}
function hm(i27, t, e) {
  let n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i27.uniform1i(this.addr, s), n[0] = s), e.setTextureCube(t || xu, s);
}
function um(i27, t, e) {
  let n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i27.uniform1i(this.addr, s), n[0] = s), e.setTexture2DArray(t || mu, s);
}
function dm(i27) {
  switch (i27) {
    case 5126:
      return Y0;
    case 35664:
      return Z0;
    case 35665:
      return $0;
    case 35666:
      return J0;
    case 35674:
      return K0;
    case 35675:
      return Q0;
    case 35676:
      return j0;
    case 5124:
    case 35670:
      return tm;
    case 35667:
    case 35671:
      return em;
    case 35668:
    case 35672:
      return nm;
    case 35669:
    case 35673:
      return im;
    case 5125:
      return sm;
    case 36294:
      return rm;
    case 36295:
      return am;
    case 36296:
      return om;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return lm;
    case 35679:
    case 36299:
    case 36307:
      return cm;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return hm;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return um;
  }
}
function fm(i27, t) {
  i27.uniform1fv(this.addr, t);
}
function pm(i27, t) {
  let e = Ms(t, this.size, 2);
  i27.uniform2fv(this.addr, e);
}
function mm(i27, t) {
  let e = Ms(t, this.size, 3);
  i27.uniform3fv(this.addr, e);
}
function gm(i27, t) {
  let e = Ms(t, this.size, 4);
  i27.uniform4fv(this.addr, e);
}
function xm(i27, t) {
  let e = Ms(t, this.size, 4);
  i27.uniformMatrix2fv(this.addr, false, e);
}
function ym(i27, t) {
  let e = Ms(t, this.size, 9);
  i27.uniformMatrix3fv(this.addr, false, e);
}
function _m(i27, t) {
  let e = Ms(t, this.size, 16);
  i27.uniformMatrix4fv(this.addr, false, e);
}
function vm(i27, t) {
  i27.uniform1iv(this.addr, t);
}
function Mm(i27, t) {
  i27.uniform2iv(this.addr, t);
}
function bm(i27, t) {
  i27.uniform3iv(this.addr, t);
}
function Sm(i27, t) {
  i27.uniform4iv(this.addr, t);
}
function Tm(i27, t) {
  i27.uniform1uiv(this.addr, t);
}
function wm(i27, t) {
  i27.uniform2uiv(this.addr, t);
}
function Em(i27, t) {
  i27.uniform3uiv(this.addr, t);
}
function Am(i27, t) {
  i27.uniform4uiv(this.addr, t);
}
function Cm(i27, t, e) {
  let n = this.cache, s = t.length, r = Uo(e, s);
  Ie(n, r) || (i27.uniform1iv(this.addr, r), De(n, r));
  for (let a = 0; a !== s; ++a) e.setTexture2D(t[a] || pu, r[a]);
}
function Rm(i27, t, e) {
  let n = this.cache, s = t.length, r = Uo(e, s);
  Ie(n, r) || (i27.uniform1iv(this.addr, r), De(n, r));
  for (let a = 0; a !== s; ++a) e.setTexture3D(t[a] || gu, r[a]);
}
function Pm(i27, t, e) {
  let n = this.cache, s = t.length, r = Uo(e, s);
  Ie(n, r) || (i27.uniform1iv(this.addr, r), De(n, r));
  for (let a = 0; a !== s; ++a) e.setTextureCube(t[a] || xu, r[a]);
}
function Im(i27, t, e) {
  let n = this.cache, s = t.length, r = Uo(e, s);
  Ie(n, r) || (i27.uniform1iv(this.addr, r), De(n, r));
  for (let a = 0; a !== s; ++a) e.setTexture2DArray(t[a] || mu, r[a]);
}
function Dm(i27) {
  switch (i27) {
    case 5126:
      return fm;
    case 35664:
      return pm;
    case 35665:
      return mm;
    case 35666:
      return gm;
    case 35674:
      return xm;
    case 35675:
      return ym;
    case 35676:
      return _m;
    case 5124:
    case 35670:
      return vm;
    case 35667:
    case 35671:
      return Mm;
    case 35668:
    case 35672:
      return bm;
    case 35669:
    case 35673:
      return Sm;
    case 5125:
      return Tm;
    case 36294:
      return wm;
    case 36295:
      return Em;
    case 36296:
      return Am;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Cm;
    case 35679:
    case 36299:
    case 36307:
      return Rm;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Pm;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Im;
  }
}
var oc = class {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = dm(e.type);
  }
}, lc = class {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = Dm(e.type);
  }
}, cc = class {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    let s = this.seq;
    for (let r = 0, a = s.length; r !== a; ++r) {
      let o = s[r];
      o.setValue(t, e[o.id], n);
    }
  }
}, ac = /(\w+)(\])?(\[|\.)?/g;
function nu(i27, t) {
  i27.seq.push(t), i27.map[t.id] = t;
}
function Lm(i27, t, e) {
  let n = i27.name, s = n.length;
  for (ac.lastIndex = 0; ; ) {
    let r = ac.exec(n), a = ac.lastIndex, o = r[1], c = r[2] === "]", l = r[3];
    if (c && (o = o | 0), l === void 0 || l === "[" && a + 2 === s) {
      nu(e, l === void 0 ? new oc(o, i27, t) : new lc(o, i27, t));
      break;
    } else {
      let d = e.map[o];
      d === void 0 && (d = new cc(o), nu(e, d)), e = d;
    }
  }
}
var _s = class {
  constructor(t, e) {
    this.seq = [], this.map = {};
    let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      let r = t.getActiveUniform(e, s), a = t.getUniformLocation(e, r.name);
      Lm(r, a, this);
    }
  }
  setValue(t, e, n, s) {
    let r = this.map[e];
    r !== void 0 && r.setValue(t, n, s);
  }
  setOptional(t, e, n) {
    let s = e[n];
    s !== void 0 && this.setValue(t, n, s);
  }
  static upload(t, e, n, s) {
    for (let r = 0, a = e.length; r !== a; ++r) {
      let o = e[r], c = n[o.id];
      c.needsUpdate !== false && o.setValue(t, c.value, s);
    }
  }
  static seqWithValue(t, e) {
    let n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      let a = t[s];
      a.id in e && n.push(a);
    }
    return n;
  }
};
function iu(i27, t, e) {
  let n = i27.createShader(t);
  return i27.shaderSource(n, e), i27.compileShader(n), n;
}
var Um = 37297, Fm = 0;
function Nm(i27, t) {
  let e = i27.split(`
`), n = [], s = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let a = s; a < r; a++) {
    let o = a + 1;
    n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
var su = new te();
function Bm(i27) {
  ae._getMatrix(su, ae.workingColorSpace, i27);
  let t = `mat3( ${su.elements.map((e) => e.toFixed(4))} )`;
  switch (ae.getTransfer(i27)) {
    case Vs:
      return [t, "LinearTransferOETF"];
    case he:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i27), [t, "LinearTransferOETF"];
  }
}
function ru(i27, t, e) {
  let n = i27.getShaderParameter(t, i27.COMPILE_STATUS), r = (i27.getShaderInfoLog(t) || "").trim();
  if (n && r === "") return "";
  let a = /ERROR: 0:(\d+)/.exec(r);
  if (a) {
    let o = parseInt(a[1]);
    return e.toUpperCase() + `

` + r + `

` + Nm(i27.getShaderSource(t), o);
  } else return r;
}
function Om(i27, t) {
  let e = Bm(t);
  return [`vec4 ${i27}( vec4 value ) {`, `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`, "}"].join(`
`);
}
function zm(i27, t) {
  let e;
  switch (t) {
    case Oa:
      e = "Linear";
      break;
    case za:
      e = "Reinhard";
      break;
    case ka:
      e = "Cineon";
      break;
    case us:
      e = "ACESFilmic";
      break;
    case Va:
      e = "AgX";
      break;
    case Ha:
      e = "Neutral";
      break;
    case Ga:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + i27 + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
var Do = new k();
function km() {
  ae.getLuminanceCoefficients(Do);
  let i27 = Do.x.toFixed(4), t = Do.y.toFixed(4), e = Do.z.toFixed(4);
  return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i27}, ${t}, ${e} );`, "	return dot( weights, rgb );", "}"].join(`
`);
}
function Gm(i27) {
  return [i27.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i27.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(Tr).join(`
`);
}
function Vm(i27) {
  let t = [];
  for (let e in i27) {
    let n = i27[e];
    n !== false && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function Hm(i27, t) {
  let e = {}, n = i27.getProgramParameter(t, i27.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    let r = i27.getActiveAttrib(t, s), a = r.name, o = 1;
    r.type === i27.FLOAT_MAT2 && (o = 2), r.type === i27.FLOAT_MAT3 && (o = 3), r.type === i27.FLOAT_MAT4 && (o = 4), e[a] = { type: r.type,
 location: i27.getAttribLocation(t, a), locationSize: o };
  }
  return e;
}
function Tr(i27) {
  return i27 !== "";
}
function au(i27, t) {
  let e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i27.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,
 e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,
 t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,
 t.numPointLightShadows);
}
function ou(i27, t) {
  return i27.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var Wm = /^[ \t]*#include +<([\w\d./]+)>/gm;
function hc(i27) {
  return i27.replace(Wm, qm);
}
var Xm = /* @__PURE__ */ new Map();
function qm(i27, t) {
  let e = ne[t];
  if (e === void 0) {
    let n = Xm.get(t);
    if (n !== void 0) e = ne[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else throw new Error("Can not resolve #include <" + t + ">");
  }
  return hc(e);
}
var Ym = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function lu(i27) {
  return i27.replace(Ym, Zm);
}
function Zm(i27, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++) s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function cu(i27) {
  let t = `precision ${i27.precision} float;
	precision ${i27.precision} int;
	precision ${i27.precision} sampler2D;
	precision ${i27.precision} samplerCube;
	precision ${i27.precision} sampler3D;
	precision ${i27.precision} sampler2DArray;
	precision ${i27.precision} sampler2DShadow;
	precision ${i27.precision} samplerCubeShadow;
	precision ${i27.precision} sampler2DArrayShadow;
	precision ${i27.precision} isampler2D;
	precision ${i27.precision} isampler3D;
	precision ${i27.precision} isamplerCube;
	precision ${i27.precision} isampler2DArray;
	precision ${i27.precision} usampler2D;
	precision ${i27.precision} usampler3D;
	precision ${i27.precision} usamplerCube;
	precision ${i27.precision} usampler2DArray;
	`;
  return i27.precision === "highp" ? t += `
#define HIGH_PRECISION` : i27.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : i27.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function $m(i27) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return i27.shadowMapType === Nl ? t = "SHADOWMAP_TYPE_PCF" : i27.shadowMapType === Ra ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i27.shadowMapType === Cn && (t = "SHADOWMAP_TYPE_VSM"),
 t;
}
function Jm(i27) {
  let t = "ENVMAP_TYPE_CUBE";
  if (i27.envMap) switch (i27.envMapMode) {
    case Ri:
    case Pi:
      t = "ENVMAP_TYPE_CUBE";
      break;
    case yr:
      t = "ENVMAP_TYPE_CUBE_UV";
      break;
  }
  return t;
}
function Km(i27) {
  let t = "ENVMAP_MODE_REFLECTION";
  return i27.envMap && i27.envMapMode === Pi && (t = "ENVMAP_MODE_REFRACTION"), t;
}
function Qm(i27) {
  let t = "ENVMAP_BLENDING_NONE";
  if (i27.envMap) switch (i27.combine) {
    case Ba:
      t = "ENVMAP_BLENDING_MULTIPLY";
      break;
    case Sh:
      t = "ENVMAP_BLENDING_MIX";
      break;
    case Th:
      t = "ENVMAP_BLENDING_ADD";
      break;
  }
  return t;
}
function jm(i27) {
  let t = i27.envMapCubeUVHeight;
  if (t === null) return null;
  let e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function tg(i27, t, e, n) {
  let s = i27.getContext(), r = e.defines, a = e.vertexShader, o = e.fragmentShader, c = $m(e), l = Jm(e), h = Km(e), d = Qm(e), m = jm(e), g = Gm(e),
 y = Vm(r), _ = s.createProgram(), f, p, b = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (f = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, y].filter(Tr).join(`
`), f.length > 0 && (f += `
`), p = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, y].filter(Tr).join(`
`), p.length > 0 && (p += `
`)) : (f = [cu(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, y, e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
 e.batching ? "#define USE_BATCHING" : "", e.batchingColor ? "#define USE_BATCHING_COLOR" : "", e.instancing ? "#define USE_INSTANCING" : "",
 e.instancingColor ? "#define USE_INSTANCING_COLOR" : "", e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", e.useFog && e.fog ? "#define USE_FOG" : "",
 e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.map ? "#define USE_MAP" : "", e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + h : "",
 e.lightMap ? "#define USE_LIGHTMAP" : "", e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "",
 e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
 e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "", e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
 e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
 e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", e.specularMap ? "#define USE_SPECULARMAP" : "",
 e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
 e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.transmission ? "#define USE_TRANSMISSION" : "",
 e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
 e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.mapUv ? "#define MAP_UV " + e.mapUv : "", e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
 e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "", e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "", e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
 e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "", e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "", e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "",
 e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "", e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
 e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "", e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
 e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "", e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "",
 e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "", e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "",
 e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "", e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "",
 e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "", e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "",
 e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "", e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "",
 e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "", e.vertexTangents && e.flatShading === false ? "#define USE_TANGENT" : "",
 e.vertexColors ? "#define USE_COLOR" : "", e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "",
 e.vertexUv3s ? "#define USE_UV3" : "", e.pointsUvs ? "#define USE_POINTS_UV" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.skinning ? "#define USE_SKINNING" : "",
 e.morphTargets ? "#define USE_MORPHTARGETS" : "", e.morphNormals && e.flatShading === false ? "#define USE_MORPHNORMALS" : "", e.morphColors ? "#define USE_MORPHCOLORS" : "",
 e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "", e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "",
 e.doubleSided ? "#define DOUBLE_SIDED" : "", e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + c : "",
 e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
 e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;",
 "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING",
 "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH",
 "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1",
 "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT",
 "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;",
 "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(Tr).join(`
`), p = [cu(e), "#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, y, e.useFog && e.fog ? "#define USE_FOG" : "",
 e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "", e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", e.map ? "#define USE_MAP" : "", e.matcap ? "#define USE_MATCAP" : "",
 e.envMap ? "#define USE_ENVMAP" : "", e.envMap ? "#define " + l : "", e.envMap ? "#define " + h : "", e.envMap ? "#define " + d : "", m ? "#define CUBEUV_TEXEL_WIDTH " + m.texelWidth : "",
 m ? "#define CUBEUV_TEXEL_HEIGHT " + m.texelHeight : "", m ? "#define CUBEUV_MAX_MIP " + m.maxMip + ".0" : "", e.lightMap ? "#define USE_LIGHTMAP" : "",
 e.aoMap ? "#define USE_AOMAP" : "", e.bumpMap ? "#define USE_BUMPMAP" : "", e.normalMap ? "#define USE_NORMALMAP" : "", e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
 e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", e.emissiveMap ? "#define USE_EMISSIVEMAP" : "", e.anisotropy ? "#define USE_ANISOTROPY" : "",
 e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", e.clearcoat ? "#define USE_CLEARCOAT" : "", e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
 e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", e.dispersion ? "#define USE_DISPERSION" : "",
 e.iridescence ? "#define USE_IRIDESCENCE" : "", e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
 e.specularMap ? "#define USE_SPECULARMAP" : "", e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
 e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", e.metalnessMap ? "#define USE_METALNESSMAP" : "", e.alphaMap ? "#define USE_ALPHAMAP" : "",
 e.alphaTest ? "#define USE_ALPHATEST" : "", e.alphaHash ? "#define USE_ALPHAHASH" : "", e.sheen ? "#define USE_SHEEN" : "", e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
 e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", e.transmission ? "#define USE_TRANSMISSION" : "", e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
 e.thicknessMap ? "#define USE_THICKNESSMAP" : "", e.vertexTangents && e.flatShading === false ? "#define USE_TANGENT" : "", e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "",
 e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", e.vertexUv1s ? "#define USE_UV1" : "", e.vertexUv2s ? "#define USE_UV2" : "", e.vertexUv3s ? "#define USE_UV3" : "",
 e.pointsUvs ? "#define USE_POINTS_UV" : "", e.gradientMap ? "#define USE_GRADIENTMAP" : "", e.flatShading ? "#define FLAT_SHADED" : "", e.doubleSided ? "#define DOUBLE_SIDED" : "",
 e.flipSided ? "#define FLIP_SIDED" : "", e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", e.shadowMapEnabled ? "#define " + c : "", e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
 e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "", e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
 e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;",
 "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", e.toneMapping !== Vn ? "#define TONE_MAPPING" : "", e.toneMapping !== Vn ? ne.tonemapping_pars_fragment : "",
 e.toneMapping !== Vn ? zm("toneMapping", e.toneMapping) : "", e.dithering ? "#define DITHERING" : "", e.opaque ? "#define OPAQUE" : "", ne.colorspace_pars_fragment,
 Om("linearToOutputTexel", e.outputColorSpace), km(), e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "", `
`].filter(Tr).join(`
`)), a = hc(a), a = au(a, e), a = ou(a, e), o = hc(o), o = au(o, e), o = ou(o, e), a = lu(a), o = lu(o), e.isRawShaderMaterial !== true && (b = `#version 300 es
`, f = [g, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + f, p = ["#define varying in", e.glslVersion === Zl ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", e.glslVersion === Zl ? "" : "#define gl_FragColor pc_fragColor",
 "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod",
 "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad",
 "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + p);
  let T = b + f + a, v = b + p + o, C = iu(s, s.VERTEX_SHADER, T), x = iu(s, s.FRAGMENT_SHADER, v);
  s.attachShader(_, C), s.attachShader(_, x), e.index0AttributeName !== void 0 ? s.bindAttribLocation(_, 0, e.index0AttributeName) : e.morphTargets === true && s.bindAttribLocation(_,
 0, "position"), s.linkProgram(_);
  function M(A) {
    if (i27.debug.checkShaderErrors) {
      let L = s.getProgramInfoLog(_) || "", B = s.getShaderInfoLog(C) || "", O = s.getShaderInfoLog(x) || "", N = L.trim(), z = B.trim(), H = O.trim(),
 Z = true, lt = true;
      if (s.getProgramParameter(_, s.LINK_STATUS) === false) if (Z = false, typeof i27.debug.onShaderError == "function") i27.debug.onShaderError(s,
 _, C, x);
      else {
        let ht = ru(s, C, "vertex"), ut = ru(s, x, "fragment");
        console.error("THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(_, s.VALIDATE_STATUS) + `

Material Name: ` + A.name + `
Material Type: ` + A.type + `

Program Info Log: ` + N + `
` + ht + `
` + ut);
      }
      else N !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", N) : (z === "" || H === "") && (lt = false);
      lt && (A.diagnostics = { runnable: Z, programLog: N, vertexShader: { log: z, prefix: f }, fragmentShader: { log: H, prefix: p } });
    }
    s.deleteShader(C), s.deleteShader(x), u = new _s(s, _), S = Hm(s, _);
  }
  let u;
  this.getUniforms = function() {
    return u === void 0 && M(this), u;
  };
  let S;
  this.getAttributes = function() {
    return S === void 0 && M(this), S;
  };
  let w = e.rendererExtensionParallelShaderCompile === false;
  return this.isReady = function() {
    return w === false && (w = s.getProgramParameter(_, Um)), w;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(_), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = Fm++, this.cacheKey = t, this.usedTimes = 1, this.program = _, this.vertexShader = C,
 this.fragmentShader = x, this;
}
var eg = 0, uc = class {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    let e = t.vertexShader, n = t.fragmentShader, s = this._getShaderStage(e), r = this._getShaderStage(n), a = this._getShaderCacheForMaterial(t);
    return a.has(s) === false && (a.add(s), s.usedTimes++), a.has(r) === false && (a.add(r), r.usedTimes++), this;
  }
  remove(t) {
    let e = this.materialCache.get(t);
    for (let n of e) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(t), this;
  }
  getVertexShaderID(t) {
    return this._getShaderStage(t.vertexShader).id;
  }
  getFragmentShaderID(t) {
    return this._getShaderStage(t.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(t) {
    let e = this.materialCache, n = e.get(t);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), e.set(t, n)), n;
  }
  _getShaderStage(t) {
    let e = this.shaderCache, n = e.get(t);
    return n === void 0 && (n = new dc(t), e.set(t, n)), n;
  }
}, dc = class {
  constructor(t) {
    this.id = eg++, this.code = t, this.usedTimes = 0;
  }
};
function ng(i27, t, e, n, s, r, a) {
  let o = new ss(), c = new uc(), l = /* @__PURE__ */ new Set(), h = [], d = s.logarithmicDepthBuffer, m = s.vertexTextures, g = s.precision,
 y = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distanceRGBA", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert",
 MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap",
 LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
  function _(S) {
    return l.add(S), S === 0 ? "uv" : `uv${S}`;
  }
  function f(S, w, A, L, B) {
    let O = L.fog, N = B.geometry, z = S.isMeshStandardMaterial ? L.environment : null, H = (S.isMeshStandardMaterial ? e : t).get(S.envMap || z),
 Z = H && H.mapping === yr ? H.image.height : null, lt = y[S.type];
    S.precision !== null && (g = s.getMaxPrecision(S.precision), g !== S.precision && console.warn("THREE.WebGLProgram.getParameters:", S.precision,
 "not supported, using", g, "instead."));
    let ht = N.morphAttributes.position || N.morphAttributes.normal || N.morphAttributes.color, ut = ht !== void 0 ? ht.length : 0, dt = 0;
    N.morphAttributes.position !== void 0 && (dt = 1), N.morphAttributes.normal !== void 0 && (dt = 2), N.morphAttributes.color !== void 0 && (dt = 3);
    let Pt, mt, Tt, V;
    if (lt) {
      let ue = Rn[lt];
      Pt = ue.vertexShader, mt = ue.fragmentShader;
    } else Pt = S.vertexShader, mt = S.fragmentShader, c.update(S), Tt = c.getVertexShaderID(S), V = c.getFragmentShaderID(S);
    let P = i27.getRenderTarget(), X = i27.state.buffers.depth.getReversed(), Q = B.isInstancedMesh === true, et = B.isBatchedMesh === true,
 W = !!S.map, Y = !!S.matcap, E = !!H, G = !!S.aoMap, K = !!S.lightMap, it = !!S.bumpMap, rt = !!S.normalMap, xt = !!S.displacementMap, yt = !!S.emissiveMap,
 At = !!S.metalnessMap, Yt = !!S.roughnessMap, $t = S.anisotropy > 0, F = S.clearcoat > 0, R = S.dispersion > 0, j = S.iridescence > 0, at = S.sheen > 0,
 pt = S.transmission > 0, ot = $t && !!S.anisotropyMap, Gt = F && !!S.clearcoatMap, Et = F && !!S.clearcoatNormalMap, Ot = F && !!S.clearcoatRoughnessMap,
 zt = j && !!S.iridescenceMap, vt = j && !!S.iridescenceThicknessMap, Lt = at && !!S.sheenColorMap, Zt = at && !!S.sheenRoughnessMap, Vt = !!S.specularMap,
 It = !!S.specularColorMap, ee = !!S.specularIntensityMap, q = pt && !!S.transmissionMap, wt = pt && !!S.thicknessMap, Ct = !!S.gradientMap,
 Nt = !!S.alphaMap, Mt = S.alphaTest > 0, ft = !!S.alphaHash, kt = !!S.extensions, Kt = Vn;
    S.toneMapped && (P === null || P.isXRRenderTarget === true) && (Kt = i27.toneMapping);
    let xe = { shaderID: lt, shaderType: S.type, shaderName: S.name, vertexShader: Pt, fragmentShader: mt, defines: S.defines, customVertexShaderID: Tt,
 customFragmentShaderID: V, isRawShaderMaterial: S.isRawShaderMaterial === true, glslVersion: S.glslVersion, precision: g, batching: et, batchingColor: et && B._colorsTexture !== null,
 instancing: Q, instancingColor: Q && B.instanceColor !== null, instancingMorph: Q && B.morphTexture !== null, supportsVertexTextures: m, outputColorSpace: P === null ? i27.outputColorSpace : P.isXRRenderTarget === true ? P.texture.colorSpace : bi,
 alphaToCoverage: !!S.alphaToCoverage, map: W, matcap: Y, envMap: E, envMapMode: E && H.mapping, envMapCubeUVHeight: Z, aoMap: G, lightMap: K,
 bumpMap: it, normalMap: rt, displacementMap: m && xt, emissiveMap: yt, normalMapObjectSpace: rt && S.normalMapType === Ch, normalMapTangentSpace: rt && S.normalMapType === Ro,
 metalnessMap: At, roughnessMap: Yt, anisotropy: $t, anisotropyMap: ot, clearcoat: F, clearcoatMap: Gt, clearcoatNormalMap: Et, clearcoatRoughnessMap: Ot,
 dispersion: R, iridescence: j, iridescenceMap: zt, iridescenceThicknessMap: vt, sheen: at, sheenColorMap: Lt, sheenRoughnessMap: Zt, specularMap: Vt,
 specularColorMap: It, specularIntensityMap: ee, transmission: pt, transmissionMap: q, thicknessMap: wt, gradientMap: Ct, opaque: S.transparent === false && S.blending === xn && S.alphaToCoverage === false,
 alphaMap: Nt, alphaTest: Mt, alphaHash: ft, combine: S.combine, mapUv: W && _(S.map.channel), aoMapUv: G && _(S.aoMap.channel), lightMapUv: K && _(S.lightMap.channel),
 bumpMapUv: it && _(S.bumpMap.channel), normalMapUv: rt && _(S.normalMap.channel), displacementMapUv: xt && _(S.displacementMap.channel), emissiveMapUv: yt && _(S.emissiveMap.channel),
 metalnessMapUv: At && _(S.metalnessMap.channel), roughnessMapUv: Yt && _(S.roughnessMap.channel), anisotropyMapUv: ot && _(S.anisotropyMap.channel),
 clearcoatMapUv: Gt && _(S.clearcoatMap.channel), clearcoatNormalMapUv: Et && _(S.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: Ot && _(S.clearcoatRoughnessMap.channel),
 iridescenceMapUv: zt && _(S.iridescenceMap.channel), iridescenceThicknessMapUv: vt && _(S.iridescenceThicknessMap.channel), sheenColorMapUv: Lt && _(S.sheenColorMap.channel),
 sheenRoughnessMapUv: Zt && _(S.sheenRoughnessMap.channel), specularMapUv: Vt && _(S.specularMap.channel), specularColorMapUv: It && _(S.specularColorMap.channel),
 specularIntensityMapUv: ee && _(S.specularIntensityMap.channel), transmissionMapUv: q && _(S.transmissionMap.channel), thicknessMapUv: wt && _(S.thicknessMap.channel),
 alphaMapUv: Nt && _(S.alphaMap.channel), vertexTangents: !!N.attributes.tangent && (rt || $t), vertexColors: S.vertexColors, vertexAlphas: S.vertexColors === true && !!N.attributes.color && N.attributes.color.itemSize === 4,
 pointsUvs: B.isPoints === true && !!N.attributes.uv && (W || Nt), fog: !!O, useFog: S.fog === true, fogExp2: !!O && O.isFogExp2, flatShading: S.flatShading === true && S.wireframe === false,
 sizeAttenuation: S.sizeAttenuation === true, logarithmicDepthBuffer: d, reversedDepthBuffer: X, skinning: B.isSkinnedMesh === true, morphTargets: N.morphAttributes.position !== void 0,
 morphNormals: N.morphAttributes.normal !== void 0, morphColors: N.morphAttributes.color !== void 0, morphTargetsCount: ut, morphTextureStride: dt,
 numDirLights: w.directional.length, numPointLights: w.point.length, numSpotLights: w.spot.length, numSpotLightMaps: w.spotLightMap.length, numRectAreaLights: w.rectArea.length,
 numHemiLights: w.hemi.length, numDirLightShadows: w.directionalShadowMap.length, numPointLightShadows: w.pointShadowMap.length, numSpotLightShadows: w.spotShadowMap.length,
 numSpotLightShadowsWithMaps: w.numSpotLightShadowsWithMaps, numLightProbes: w.numLightProbes, numClippingPlanes: a.numPlanes, numClipIntersection: a.numIntersection,
 dithering: S.dithering, shadowMapEnabled: i27.shadowMap.enabled && A.length > 0, shadowMapType: i27.shadowMap.type, toneMapping: Kt, decodeVideoTexture: W && S.map.isVideoTexture === true && ae.getTransfer(S.map.colorSpace) === he,
 decodeVideoTextureEmissive: yt && S.emissiveMap.isVideoTexture === true && ae.getTransfer(S.emissiveMap.colorSpace) === he, premultipliedAlpha: S.premultipliedAlpha,
 doubleSided: S.side === Ut, flipSided: S.side === Ne, useDepthPacking: S.depthPacking >= 0, depthPacking: S.depthPacking || 0, index0AttributeName: S.index0AttributeName,
 extensionClipCullDistance: kt && S.extensions.clipCullDistance === true && n.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (kt && S.extensions.multiDraw === true || et) && n.has("WEBGL_multi_draw"),
 rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"), customProgramCacheKey: S.customProgramCacheKey() };
    return xe.vertexUv1s = l.has(1), xe.vertexUv2s = l.has(2), xe.vertexUv3s = l.has(3), l.clear(), xe;
  }
  function p(S) {
    let w = [];
    if (S.shaderID ? w.push(S.shaderID) : (w.push(S.customVertexShaderID), w.push(S.customFragmentShaderID)), S.defines !== void 0) for (let A in S.defines) w.push(A),
 w.push(S.defines[A]);
    return S.isRawShaderMaterial === false && (b(w, S), T(w, S), w.push(i27.outputColorSpace)), w.push(S.customProgramCacheKey), w.join();
  }
  function b(S, w) {
    S.push(w.precision), S.push(w.outputColorSpace), S.push(w.envMapMode), S.push(w.envMapCubeUVHeight), S.push(w.mapUv), S.push(w.alphaMapUv),
 S.push(w.lightMapUv), S.push(w.aoMapUv), S.push(w.bumpMapUv), S.push(w.normalMapUv), S.push(w.displacementMapUv), S.push(w.emissiveMapUv), S.push(w.metalnessMapUv),
 S.push(w.roughnessMapUv), S.push(w.anisotropyMapUv), S.push(w.clearcoatMapUv), S.push(w.clearcoatNormalMapUv), S.push(w.clearcoatRoughnessMapUv),
 S.push(w.iridescenceMapUv), S.push(w.iridescenceThicknessMapUv), S.push(w.sheenColorMapUv), S.push(w.sheenRoughnessMapUv), S.push(w.specularMapUv),
 S.push(w.specularColorMapUv), S.push(w.specularIntensityMapUv), S.push(w.transmissionMapUv), S.push(w.thicknessMapUv), S.push(w.combine), S.push(w.fogExp2),
 S.push(w.sizeAttenuation), S.push(w.morphTargetsCount), S.push(w.morphAttributeCount), S.push(w.numDirLights), S.push(w.numPointLights), S.push(w.numSpotLights),
 S.push(w.numSpotLightMaps), S.push(w.numHemiLights), S.push(w.numRectAreaLights), S.push(w.numDirLightShadows), S.push(w.numPointLightShadows),
 S.push(w.numSpotLightShadows), S.push(w.numSpotLightShadowsWithMaps), S.push(w.numLightProbes), S.push(w.shadowMapType), S.push(w.toneMapping),
 S.push(w.numClippingPlanes), S.push(w.numClipIntersection), S.push(w.depthPacking);
  }
  function T(S, w) {
    o.disableAll(), w.supportsVertexTextures && o.enable(0), w.instancing && o.enable(1), w.instancingColor && o.enable(2), w.instancingMorph && o.enable(3),
 w.matcap && o.enable(4), w.envMap && o.enable(5), w.normalMapObjectSpace && o.enable(6), w.normalMapTangentSpace && o.enable(7), w.clearcoat && o.enable(8),
 w.iridescence && o.enable(9), w.alphaTest && o.enable(10), w.vertexColors && o.enable(11), w.vertexAlphas && o.enable(12), w.vertexUv1s && o.enable(13),
 w.vertexUv2s && o.enable(14), w.vertexUv3s && o.enable(15), w.vertexTangents && o.enable(16), w.anisotropy && o.enable(17), w.alphaHash && o.enable(18),
 w.batching && o.enable(19), w.dispersion && o.enable(20), w.batchingColor && o.enable(21), w.gradientMap && o.enable(22), S.push(o.mask), o.disableAll(),
 w.fog && o.enable(0), w.useFog && o.enable(1), w.flatShading && o.enable(2), w.logarithmicDepthBuffer && o.enable(3), w.reversedDepthBuffer && o.enable(4),
 w.skinning && o.enable(5), w.morphTargets && o.enable(6), w.morphNormals && o.enable(7), w.morphColors && o.enable(8), w.premultipliedAlpha && o.enable(9),
 w.shadowMapEnabled && o.enable(10), w.doubleSided && o.enable(11), w.flipSided && o.enable(12), w.useDepthPacking && o.enable(13), w.dithering && o.enable(14),
 w.transmission && o.enable(15), w.sheen && o.enable(16), w.opaque && o.enable(17), w.pointsUvs && o.enable(18), w.decodeVideoTexture && o.enable(19),
 w.decodeVideoTextureEmissive && o.enable(20), w.alphaToCoverage && o.enable(21), S.push(o.mask);
  }
  function v(S) {
    let w = y[S.type], A;
    if (w) {
      let L = Rn[w];
      A = Wn.clone(L.uniforms);
    } else A = S.uniforms;
    return A;
  }
  function C(S, w) {
    let A;
    for (let L = 0, B = h.length; L < B; L++) {
      let O = h[L];
      if (O.cacheKey === w) {
        A = O, ++A.usedTimes;
        break;
      }
    }
    return A === void 0 && (A = new tg(i27, w, S, r), h.push(A)), A;
  }
  function x(S) {
    if (--S.usedTimes === 0) {
      let w = h.indexOf(S);
      h[w] = h[h.length - 1], h.pop(), S.destroy();
    }
  }
  function M(S) {
    c.remove(S);
  }
  function u() {
    c.dispose();
  }
  return { getParameters: f, getProgramCacheKey: p, getUniforms: v, acquireProgram: C, releaseProgram: x, releaseShaderCache: M, programs: h,
 dispose: u };
}
function ig() {
  let i27 = /* @__PURE__ */ new WeakMap();
  function t(a) {
    return i27.has(a);
  }
  function e(a) {
    let o = i27.get(a);
    return o === void 0 && (o = {}, i27.set(a, o)), o;
  }
  function n(a) {
    i27.delete(a);
  }
  function s(a, o, c) {
    i27.get(a)[o] = c;
  }
  function r() {
    i27 = /* @__PURE__ */ new WeakMap();
  }
  return { has: t, get: e, remove: n, update: s, dispose: r };
}
function sg(i27, t) {
  return i27.groupOrder !== t.groupOrder ? i27.groupOrder - t.groupOrder : i27.renderOrder !== t.renderOrder ? i27.renderOrder - t.renderOrder : i27.material.id !== t.material.id ? i27.material.id - t.material.id : i27.z !== t.z ? i27.z - t.z : i27.id - t.id;
}
function hu(i27, t) {
  return i27.groupOrder !== t.groupOrder ? i27.groupOrder - t.groupOrder : i27.renderOrder !== t.renderOrder ? i27.renderOrder - t.renderOrder : i27.z !== t.z ? t.z - i27.z : i27.id - t.id;
}
function uu() {
  let i27 = [], t = 0, e = [], n = [], s = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, s.length = 0;
  }
  function a(d, m, g, y, _, f) {
    let p = i27[t];
    return p === void 0 ? (p = { id: d.id, object: d, geometry: m, material: g, groupOrder: y, renderOrder: d.renderOrder, z: _, group: f },
 i27[t] = p) : (p.id = d.id, p.object = d, p.geometry = m, p.material = g, p.groupOrder = y, p.renderOrder = d.renderOrder, p.z = _, p.group = f),
 t++, p;
  }
  function o(d, m, g, y, _, f) {
    let p = a(d, m, g, y, _, f);
    g.transmission > 0 ? n.push(p) : g.transparent === true ? s.push(p) : e.push(p);
  }
  function c(d, m, g, y, _, f) {
    let p = a(d, m, g, y, _, f);
    g.transmission > 0 ? n.unshift(p) : g.transparent === true ? s.unshift(p) : e.unshift(p);
  }
  function l(d, m) {
    e.length > 1 && e.sort(d || sg), n.length > 1 && n.sort(m || hu), s.length > 1 && s.sort(m || hu);
  }
  function h() {
    for (let d = t, m = i27.length; d < m; d++) {
      let g = i27[d];
      if (g.id === null) break;
      g.id = null, g.object = null, g.geometry = null, g.material = null, g.group = null;
    }
  }
  return { opaque: e, transmissive: n, transparent: s, init: r, push: o, unshift: c, finish: h, sort: l };
}
function rg() {
  let i27 = /* @__PURE__ */ new WeakMap();
  function t(n, s) {
    let r = i27.get(n), a;
    return r === void 0 ? (a = new uu(), i27.set(n, [a])) : s >= r.length ? (a = new uu(), r.push(a)) : a = r[s], a;
  }
  function e() {
    i27 = /* @__PURE__ */ new WeakMap();
  }
  return { get: t, dispose: e };
}
function ag() {
  let i27 = {};
  return { get: function(t) {
    if (i27[t.id] !== void 0) return i27[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { direction: new k(), color: new Ht() };
        break;
      case "SpotLight":
        e = { position: new k(), direction: new k(), color: new Ht(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
        break;
      case "PointLight":
        e = { position: new k(), color: new Ht(), distance: 0, decay: 0 };
        break;
      case "HemisphereLight":
        e = { direction: new k(), skyColor: new Ht(), groundColor: new Ht() };
        break;
      case "RectAreaLight":
        e = { color: new Ht(), position: new k(), halfWidth: new k(), halfHeight: new k() };
        break;
    }
    return i27[t.id] = e, e;
  } };
}
function og() {
  let i27 = {};
  return { get: function(t) {
    if (i27[t.id] !== void 0) return i27[t.id];
    let e;
    switch (t.type) {
      case "DirectionalLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ct() };
        break;
      case "SpotLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ct() };
        break;
      case "PointLight":
        e = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new ct(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
        break;
    }
    return i27[t.id] = e, e;
  } };
}
var lg = 0;
function cg(i27, t) {
  return (t.castShadow ? 2 : 0) - (i27.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i27.map ? 1 : 0);
}
function hg(i27) {
  let t = new ag(), e = og(), n = { version: 0, hash: { directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1,
 numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1, numLightProbes: -1 }, ambient: [0, 0, 0], probe: [], directional: [],
 directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [],
 spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [],
 hemi: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0 };
  for (let l = 0; l < 9; l++) n.probe.push(new k());
  let s = new k(), r = new ge(), a = new ge();
  function o(l) {
    let h = 0, d = 0, m = 0;
    for (let S = 0; S < 9; S++) n.probe[S].set(0, 0, 0);
    let g = 0, y = 0, _ = 0, f = 0, p = 0, b = 0, T = 0, v = 0, C = 0, x = 0, M = 0;
    l.sort(cg);
    for (let S = 0, w = l.length; S < w; S++) {
      let A = l[S], L = A.color, B = A.intensity, O = A.distance, N = A.shadow && A.shadow.map ? A.shadow.map.texture : null;
      if (A.isAmbientLight) h += L.r * B, d += L.g * B, m += L.b * B;
      else if (A.isLightProbe) {
        for (let z = 0; z < 9; z++) n.probe[z].addScaledVector(A.sh.coefficients[z], B);
        M++;
      } else if (A.isDirectionalLight) {
        let z = t.get(A);
        if (z.color.copy(A.color).multiplyScalar(A.intensity), A.castShadow) {
          let H = A.shadow, Z = e.get(A);
          Z.shadowIntensity = H.intensity, Z.shadowBias = H.bias, Z.shadowNormalBias = H.normalBias, Z.shadowRadius = H.radius, Z.shadowMapSize = H.mapSize,
 n.directionalShadow[g] = Z, n.directionalShadowMap[g] = N, n.directionalShadowMatrix[g] = A.shadow.matrix, b++;
        }
        n.directional[g] = z, g++;
      } else if (A.isSpotLight) {
        let z = t.get(A);
        z.position.setFromMatrixPosition(A.matrixWorld), z.color.copy(L).multiplyScalar(B), z.distance = O, z.coneCos = Math.cos(A.angle), z.penumbraCos = Math.cos(A.angle * (1 - A.penumbra)),
 z.decay = A.decay, n.spot[_] = z;
        let H = A.shadow;
        if (A.map && (n.spotLightMap[C] = A.map, C++, H.updateMatrices(A), A.castShadow && x++), n.spotLightMatrix[_] = H.matrix, A.castShadow) {

          let Z = e.get(A);
          Z.shadowIntensity = H.intensity, Z.shadowBias = H.bias, Z.shadowNormalBias = H.normalBias, Z.shadowRadius = H.radius, Z.shadowMapSize = H.mapSize,
 n.spotShadow[_] = Z, n.spotShadowMap[_] = N, v++;
        }
        _++;
      } else if (A.isRectAreaLight) {
        let z = t.get(A);
        z.color.copy(L).multiplyScalar(B), z.halfWidth.set(A.width * 0.5, 0, 0), z.halfHeight.set(0, A.height * 0.5, 0), n.rectArea[f] = z, f++;
      } else if (A.isPointLight) {
        let z = t.get(A);
        if (z.color.copy(A.color).multiplyScalar(A.intensity), z.distance = A.distance, z.decay = A.decay, A.castShadow) {
          let H = A.shadow, Z = e.get(A);
          Z.shadowIntensity = H.intensity, Z.shadowBias = H.bias, Z.shadowNormalBias = H.normalBias, Z.shadowRadius = H.radius, Z.shadowMapSize = H.mapSize,
 Z.shadowCameraNear = H.camera.near, Z.shadowCameraFar = H.camera.far, n.pointShadow[y] = Z, n.pointShadowMap[y] = N, n.pointShadowMatrix[y] = A.shadow.matrix,
 T++;
        }
        n.point[y] = z, y++;
      } else if (A.isHemisphereLight) {
        let z = t.get(A);
        z.skyColor.copy(A.color).multiplyScalar(B), z.groundColor.copy(A.groundColor).multiplyScalar(B), n.hemi[p] = z, p++;
      }
    }
    f > 0 && (i27.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = Rt.LTC_FLOAT_1, n.rectAreaLTC2 = Rt.LTC_FLOAT_2) : (n.rectAreaLTC1 = Rt.LTC_HALF_1,
 n.rectAreaLTC2 = Rt.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = d, n.ambient[2] = m;
    let u = n.hash;
    (u.directionalLength !== g || u.pointLength !== y || u.spotLength !== _ || u.rectAreaLength !== f || u.hemiLength !== p || u.numDirectionalShadows !== b || u.numPointShadows !== T || u.numSpotShadows !== v || u.numSpotMaps !== C || u.numLightProbes !== M) && (n.directional.length = g,
 n.spot.length = _, n.rectArea.length = f, n.point.length = y, n.hemi.length = p, n.directionalShadow.length = b, n.directionalShadowMap.length = b,
 n.pointShadow.length = T, n.pointShadowMap.length = T, n.spotShadow.length = v, n.spotShadowMap.length = v, n.directionalShadowMatrix.length = b,
 n.pointShadowMatrix.length = T, n.spotLightMatrix.length = v + C - x, n.spotLightMap.length = C, n.numSpotLightShadowsWithMaps = x, n.numLightProbes = M,
 u.directionalLength = g, u.pointLength = y, u.spotLength = _, u.rectAreaLength = f, u.hemiLength = p, u.numDirectionalShadows = b, u.numPointShadows = T,
 u.numSpotShadows = v, u.numSpotMaps = C, u.numLightProbes = M, n.version = lg++);
  }
  function c(l, h) {
    let d = 0, m = 0, g = 0, y = 0, _ = 0, f = h.matrixWorldInverse;
    for (let p = 0, b = l.length; p < b; p++) {
      let T = l[p];
      if (T.isDirectionalLight) {
        let v = n.directional[d];
        v.direction.setFromMatrixPosition(T.matrixWorld), s.setFromMatrixPosition(T.target.matrixWorld), v.direction.sub(s), v.direction.transformDirection(f),
 d++;
      } else if (T.isSpotLight) {
        let v = n.spot[g];
        v.position.setFromMatrixPosition(T.matrixWorld), v.position.applyMatrix4(f), v.direction.setFromMatrixPosition(T.matrixWorld), s.setFromMatrixPosition(T.target.matrixWorld),
 v.direction.sub(s), v.direction.transformDirection(f), g++;
      } else if (T.isRectAreaLight) {
        let v = n.rectArea[y];
        v.position.setFromMatrixPosition(T.matrixWorld), v.position.applyMatrix4(f), a.identity(), r.copy(T.matrixWorld), r.premultiply(f), a.extractRotation(r),
 v.halfWidth.set(T.width * 0.5, 0, 0), v.halfHeight.set(0, T.height * 0.5, 0), v.halfWidth.applyMatrix4(a), v.halfHeight.applyMatrix4(a), y++;
      } else if (T.isPointLight) {
        let v = n.point[m];
        v.position.setFromMatrixPosition(T.matrixWorld), v.position.applyMatrix4(f), m++;
      } else if (T.isHemisphereLight) {
        let v = n.hemi[_];
        v.direction.setFromMatrixPosition(T.matrixWorld), v.direction.transformDirection(f), _++;
      }
    }
  }
  return { setup: o, setupView: c, state: n };
}
function du(i27) {
  let t = new hg(i27), e = [], n = [];
  function s(h) {
    l.camera = h, e.length = 0, n.length = 0;
  }
  function r(h) {
    e.push(h);
  }
  function a(h) {
    n.push(h);
  }
  function o() {
    t.setup(e);
  }
  function c(h) {
    t.setupView(e, h);
  }
  let l = { lightsArray: e, shadowsArray: n, camera: null, lights: t, transmissionRenderTarget: {} };
  return { init: s, state: l, setupLights: o, setupLightsView: c, pushLight: r, pushShadow: a };
}
function ug(i27) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(s, r = 0) {
    let a = t.get(s), o;
    return a === void 0 ? (o = new du(i27), t.set(s, [o])) : r >= a.length ? (o = new du(i27), a.push(o)) : o = a[r], o;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return { get: e, dispose: n };
}
var dg = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, fg = `uniform sampler2D shadow_pass;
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
function pg(i27, t, e) {
  let n = new os(), s = new ct(), r = new ct(), a = new de(), o = new xa({ depthPacking: Ah }), c = new ya(), l = {}, h = e.maxTextureSize, d = {
 [Bn]: Ne, [Ne]: Bn, [Ut]: Ut }, m = new Ce({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new ct() },
 radius: { value: 4 } }, vertexShader: dg, fragmentShader: fg }), g = m.clone();
  g.defines.HORIZONTAL_PASS = 1;
  let y = new Ue();
  y.setAttribute("position", new qe(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let _ = new tt(y, m), f = this;
  this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = Nl;
  let p = this.type;
  this.render = function(x, M, u) {
    if (f.enabled === false || f.autoUpdate === false && f.needsUpdate === false || x.length === 0) return;
    let S = i27.getRenderTarget(), w = i27.getActiveCubeFace(), A = i27.getActiveMipmapLevel(), L = i27.state;
    L.setBlending(vn), L.buffers.depth.getReversed() === true ? L.buffers.color.setClear(0, 0, 0, 0) : L.buffers.color.setClear(1, 1, 1, 1),
 L.buffers.depth.setTest(true), L.setScissorTest(false);
    let B = p !== Cn && this.type === Cn, O = p === Cn && this.type !== Cn;
    for (let N = 0, z = x.length; N < z; N++) {
      let H = x[N], Z = H.shadow;
      if (Z === void 0) {
        console.warn("THREE.WebGLShadowMap:", H, "has no shadow.");
        continue;
      }
      if (Z.autoUpdate === false && Z.needsUpdate === false) continue;
      s.copy(Z.mapSize);
      let lt = Z.getFrameExtents();
      if (s.multiply(lt), r.copy(Z.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / lt.x), s.x = r.x * lt.x, Z.mapSize.x = r.x),
 s.y > h && (r.y = Math.floor(h / lt.y), s.y = r.y * lt.y, Z.mapSize.y = r.y)), Z.map === null || B === true || O === true) {
        let ut = this.type !== Cn ? { minFilter: Ye, magFilter: Ye } : {};
        Z.map !== null && Z.map.dispose(), Z.map = new ze(s.x, s.y, ut), Z.map.texture.name = H.name + ".shadowMap", Z.camera.updateProjectionMatrix();
      }
      i27.setRenderTarget(Z.map), i27.clear();
      let ht = Z.getViewportCount();
      for (let ut = 0; ut < ht; ut++) {
        let dt = Z.getViewport(ut);
        a.set(r.x * dt.x, r.y * dt.y, r.x * dt.z, r.y * dt.w), L.viewport(a), Z.updateMatrices(H, ut), n = Z.getFrustum(), v(M, u, Z.camera,
 H, this.type);
      }
      Z.isPointLightShadow !== true && this.type === Cn && b(Z, u), Z.needsUpdate = false;
    }
    p = this.type, f.needsUpdate = false, i27.setRenderTarget(S, w, A);
  };
  function b(x, M) {
    let u = t.update(_);
    m.defines.VSM_SAMPLES !== x.blurSamples && (m.defines.VSM_SAMPLES = x.blurSamples, g.defines.VSM_SAMPLES = x.blurSamples, m.needsUpdate = true,
 g.needsUpdate = true), x.mapPass === null && (x.mapPass = new ze(s.x, s.y)), m.uniforms.shadow_pass.value = x.map.texture, m.uniforms.resolution.value = x.mapSize,
 m.uniforms.radius.value = x.radius, i27.setRenderTarget(x.mapPass), i27.clear(), i27.renderBufferDirect(M, null, u, m, _, null), g.uniforms.shadow_pass.value = x.mapPass.texture,
 g.uniforms.resolution.value = x.mapSize, g.uniforms.radius.value = x.radius, i27.setRenderTarget(x.map), i27.clear(), i27.renderBufferDirect(M,
 null, u, g, _, null);
  }
  function T(x, M, u, S) {
    let w = null, A = u.isPointLight === true ? x.customDistanceMaterial : x.customDepthMaterial;
    if (A !== void 0) w = A;
    else if (w = u.isPointLight === true ? c : o, i27.localClippingEnabled && M.clipShadows === true && Array.isArray(M.clippingPlanes) && M.clippingPlanes.length !== 0 || M.displacementMap && M.displacementScale !== 0 || M.alphaMap && M.alphaTest > 0 || M.map && M.alphaTest > 0 || M.alphaToCoverage === true) {

      let L = w.uuid, B = M.uuid, O = l[L];
      O === void 0 && (O = {}, l[L] = O);
      let N = O[B];
      N === void 0 && (N = w.clone(), O[B] = N, M.addEventListener("dispose", C)), w = N;
    }
    if (w.visible = M.visible, w.wireframe = M.wireframe, S === Cn ? w.side = M.shadowSide !== null ? M.shadowSide : M.side : w.side = M.shadowSide !== null ? M.shadowSide : d[M.side],
 w.alphaMap = M.alphaMap, w.alphaTest = M.alphaToCoverage === true ? 0.5 : M.alphaTest, w.map = M.map, w.clipShadows = M.clipShadows, w.clippingPlanes = M.clippingPlanes,
 w.clipIntersection = M.clipIntersection, w.displacementMap = M.displacementMap, w.displacementScale = M.displacementScale, w.displacementBias = M.displacementBias,
 w.wireframeLinewidth = M.wireframeLinewidth, w.linewidth = M.linewidth, u.isPointLight === true && w.isMeshDistanceMaterial === true) {
      let L = i27.properties.get(w);
      L.light = u;
    }
    return w;
  }
  function v(x, M, u, S, w) {
    if (x.visible === false) return;
    if (x.layers.test(M.layers) && (x.isMesh || x.isLine || x.isPoints) && (x.castShadow || x.receiveShadow && w === Cn) && (!x.frustumCulled || n.intersectsObject(x))) {

      x.modelViewMatrix.multiplyMatrices(u.matrixWorldInverse, x.matrixWorld);
      let B = t.update(x), O = x.material;
      if (Array.isArray(O)) {
        let N = B.groups;
        for (let z = 0, H = N.length; z < H; z++) {
          let Z = N[z], lt = O[Z.materialIndex];
          if (lt && lt.visible) {
            let ht = T(x, lt, S, w);
            x.onBeforeShadow(i27, x, M, u, B, ht, Z), i27.renderBufferDirect(u, null, B, ht, x, Z), x.onAfterShadow(i27, x, M, u, B, ht, Z);
          }
        }
      } else if (O.visible) {
        let N = T(x, O, S, w);
        x.onBeforeShadow(i27, x, M, u, B, N, null), i27.renderBufferDirect(u, null, B, N, x, null), x.onAfterShadow(i27, x, M, u, B, N, null);
      }
    }
    let L = x.children;
    for (let B = 0, O = L.length; B < O; B++) v(L[B], M, u, S, w);
  }
  function C(x) {
    x.target.removeEventListener("dispose", C);
    for (let u in l) {
      let S = l[u], w = x.target.uuid;
      w in S && (S[w].dispose(), delete S[w]);
    }
  }
}
var mg = { [Pa]: Ia, [Da]: Fa, [La]: Na, [vi]: Ua, [Ia]: Pa, [Fa]: Da, [Na]: La, [Ua]: vi };
function gg(i27, t) {
  function e() {
    let q = false, wt = new de(), Ct = null, Nt = new de(0, 0, 0, 0);
    return { setMask: function(Mt) {
      Ct !== Mt && !q && (i27.colorMask(Mt, Mt, Mt, Mt), Ct = Mt);
    }, setLocked: function(Mt) {
      q = Mt;
    }, setClear: function(Mt, ft, kt, Kt, xe) {
      xe === true && (Mt *= Kt, ft *= Kt, kt *= Kt), wt.set(Mt, ft, kt, Kt), Nt.equals(wt) === false && (i27.clearColor(Mt, ft, kt, Kt), Nt.copy(wt));
    }, reset: function() {
      q = false, Ct = null, Nt.set(-1, 0, 0, 0);
    } };
  }
  function n() {
    let q = false, wt = false, Ct = null, Nt = null, Mt = null;
    return { setReversed: function(ft) {
      if (wt !== ft) {
        let kt = t.get("EXT_clip_control");
        ft ? kt.clipControlEXT(kt.LOWER_LEFT_EXT, kt.ZERO_TO_ONE_EXT) : kt.clipControlEXT(kt.LOWER_LEFT_EXT, kt.NEGATIVE_ONE_TO_ONE_EXT), wt = ft;
        let Kt = Mt;
        Mt = null, this.setClear(Kt);
      }
    }, getReversed: function() {
      return wt;
    }, setTest: function(ft) {
      ft ? P(i27.DEPTH_TEST) : X(i27.DEPTH_TEST);
    }, setMask: function(ft) {
      Ct !== ft && !q && (i27.depthMask(ft), Ct = ft);
    }, setFunc: function(ft) {
      if (wt && (ft = mg[ft]), Nt !== ft) {
        switch (ft) {
          case Pa:
            i27.depthFunc(i27.NEVER);
            break;
          case Ia:
            i27.depthFunc(i27.ALWAYS);
            break;
          case Da:
            i27.depthFunc(i27.LESS);
            break;
          case vi:
            i27.depthFunc(i27.LEQUAL);
            break;
          case La:
            i27.depthFunc(i27.EQUAL);
            break;
          case Ua:
            i27.depthFunc(i27.GEQUAL);
            break;
          case Fa:
            i27.depthFunc(i27.GREATER);
            break;
          case Na:
            i27.depthFunc(i27.NOTEQUAL);
            break;
          default:
            i27.depthFunc(i27.LEQUAL);
        }
        Nt = ft;
      }
    }, setLocked: function(ft) {
      q = ft;
    }, setClear: function(ft) {
      Mt !== ft && (wt && (ft = 1 - ft), i27.clearDepth(ft), Mt = ft);
    }, reset: function() {
      q = false, Ct = null, Nt = null, Mt = null, wt = false;
    } };
  }
  function s() {
    let q = false, wt = null, Ct = null, Nt = null, Mt = null, ft = null, kt = null, Kt = null, xe = null;
    return { setTest: function(ue) {
      q || (ue ? P(i27.STENCIL_TEST) : X(i27.STENCIL_TEST));
    }, setMask: function(ue) {
      wt !== ue && !q && (i27.stencilMask(ue), wt = ue);
    }, setFunc: function(ue, Pn, Sn) {
      (Ct !== ue || Nt !== Pn || Mt !== Sn) && (i27.stencilFunc(ue, Pn, Sn), Ct = ue, Nt = Pn, Mt = Sn);
    }, setOp: function(ue, Pn, Sn) {
      (ft !== ue || kt !== Pn || Kt !== Sn) && (i27.stencilOp(ue, Pn, Sn), ft = ue, kt = Pn, Kt = Sn);
    }, setLocked: function(ue) {
      q = ue;
    }, setClear: function(ue) {
      xe !== ue && (i27.clearStencil(ue), xe = ue);
    }, reset: function() {
      q = false, wt = null, Ct = null, Nt = null, Mt = null, ft = null, kt = null, Kt = null, xe = null;
    } };
  }
  let r = new e(), a = new n(), o = new s(), c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap(), h = {}, d = {}, m = /* @__PURE__ */ new WeakMap(),
 g = [], y = null, _ = false, f = null, p = null, b = null, T = null, v = null, C = null, x = null, M = new Ht(0, 0, 0), u = 0, S = false, w = null,
 A = null, L = null, B = null, O = null, N = i27.getParameter(i27.MAX_COMBINED_TEXTURE_IMAGE_UNITS), z = false, H = 0, Z = i27.getParameter(i27.VERSION);
  Z.indexOf("WebGL") !== -1 ? (H = parseFloat(/^WebGL (\d)/.exec(Z)[1]), z = H >= 1) : Z.indexOf("OpenGL ES") !== -1 && (H = parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),
 z = H >= 2);
  let lt = null, ht = {}, ut = i27.getParameter(i27.SCISSOR_BOX), dt = i27.getParameter(i27.VIEWPORT), Pt = new de().fromArray(ut), mt = new de().fromArray(dt);
  function Tt(q, wt, Ct, Nt) {
    let Mt = new Uint8Array(4), ft = i27.createTexture();
    i27.bindTexture(q, ft), i27.texParameteri(q, i27.TEXTURE_MIN_FILTER, i27.NEAREST), i27.texParameteri(q, i27.TEXTURE_MAG_FILTER, i27.NEAREST);
    for (let kt = 0; kt < Ct; kt++) q === i27.TEXTURE_3D || q === i27.TEXTURE_2D_ARRAY ? i27.texImage3D(wt, 0, i27.RGBA, 1, 1, Nt, 0, i27.RGBA,
 i27.UNSIGNED_BYTE, Mt) : i27.texImage2D(wt + kt, 0, i27.RGBA, 1, 1, 0, i27.RGBA, i27.UNSIGNED_BYTE, Mt);
    return ft;
  }
  let V = {};
  V[i27.TEXTURE_2D] = Tt(i27.TEXTURE_2D, i27.TEXTURE_2D, 1), V[i27.TEXTURE_CUBE_MAP] = Tt(i27.TEXTURE_CUBE_MAP, i27.TEXTURE_CUBE_MAP_POSITIVE_X,
 6), V[i27.TEXTURE_2D_ARRAY] = Tt(i27.TEXTURE_2D_ARRAY, i27.TEXTURE_2D_ARRAY, 1, 1), V[i27.TEXTURE_3D] = Tt(i27.TEXTURE_3D, i27.TEXTURE_3D, 1,
 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), P(i27.DEPTH_TEST), a.setFunc(vi), it(false), rt(Fl), P(i27.CULL_FACE), G(vn);
  function P(q) {
    h[q] !== true && (i27.enable(q), h[q] = true);
  }
  function X(q) {
    h[q] !== false && (i27.disable(q), h[q] = false);
  }
  function Q(q, wt) {
    return d[q] !== wt ? (i27.bindFramebuffer(q, wt), d[q] = wt, q === i27.DRAW_FRAMEBUFFER && (d[i27.FRAMEBUFFER] = wt), q === i27.FRAMEBUFFER && (d[i27.DRAW_FRAMEBUFFER] = wt),
 true) : false;
  }
  function et(q, wt) {
    let Ct = g, Nt = false;
    if (q) {
      Ct = m.get(wt), Ct === void 0 && (Ct = [], m.set(wt, Ct));
      let Mt = q.textures;
      if (Ct.length !== Mt.length || Ct[0] !== i27.COLOR_ATTACHMENT0) {
        for (let ft = 0, kt = Mt.length; ft < kt; ft++) Ct[ft] = i27.COLOR_ATTACHMENT0 + ft;
        Ct.length = Mt.length, Nt = true;
      }
    } else Ct[0] !== i27.BACK && (Ct[0] = i27.BACK, Nt = true);
    Nt && i27.drawBuffers(Ct);
  }
  function W(q) {
    return y !== q ? (i27.useProgram(q), y = q, true) : false;
  }
  let Y = { [ei]: i27.FUNC_ADD, [ah]: i27.FUNC_SUBTRACT, [oh]: i27.FUNC_REVERSE_SUBTRACT };
  Y[lh] = i27.MIN, Y[ch] = i27.MAX;
  let E = { [hh]: i27.ZERO, [uh]: i27.ONE, [dh]: i27.SRC_COLOR, [ea]: i27.SRC_ALPHA, [yh]: i27.SRC_ALPHA_SATURATE, [gh]: i27.DST_COLOR, [ph]: i27.DST_ALPHA,
 [fh]: i27.ONE_MINUS_SRC_COLOR, [na]: i27.ONE_MINUS_SRC_ALPHA, [xh]: i27.ONE_MINUS_DST_COLOR, [mh]: i27.ONE_MINUS_DST_ALPHA, [_h]: i27.CONSTANT_COLOR,
 [vh]: i27.ONE_MINUS_CONSTANT_COLOR, [Mh]: i27.CONSTANT_ALPHA, [bh]: i27.ONE_MINUS_CONSTANT_ALPHA };
  function G(q, wt, Ct, Nt, Mt, ft, kt, Kt, xe, ue) {
    if (q === vn) {
      _ === true && (X(i27.BLEND), _ = false);
      return;
    }
    if (_ === false && (P(i27.BLEND), _ = true), q !== rh) {
      if (q !== f || ue !== S) {
        if ((p !== ei || v !== ei) && (i27.blendEquation(i27.FUNC_ADD), p = ei, v = ei), ue) switch (q) {
          case xn:
            i27.blendFuncSeparate(i27.ONE, i27.ONE_MINUS_SRC_ALPHA, i27.ONE, i27.ONE_MINUS_SRC_ALPHA);
            break;
          case _t:
            i27.blendFunc(i27.ONE, i27.ONE);
            break;
          case Bl:
            i27.blendFuncSeparate(i27.ZERO, i27.ONE_MINUS_SRC_COLOR, i27.ZERO, i27.ONE);
            break;
          case Ol:
            i27.blendFuncSeparate(i27.DST_COLOR, i27.ONE_MINUS_SRC_ALPHA, i27.ZERO, i27.ONE);
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", q);
            break;
        }
        else switch (q) {
          case xn:
            i27.blendFuncSeparate(i27.SRC_ALPHA, i27.ONE_MINUS_SRC_ALPHA, i27.ONE, i27.ONE_MINUS_SRC_ALPHA);
            break;
          case _t:
            i27.blendFuncSeparate(i27.SRC_ALPHA, i27.ONE, i27.ONE, i27.ONE);
            break;
          case Bl:
            console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
            break;
          case Ol:
            console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
            break;
          default:
            console.error("THREE.WebGLState: Invalid blending: ", q);
            break;
        }
        b = null, T = null, C = null, x = null, M.set(0, 0, 0), u = 0, f = q, S = ue;
      }
      return;
    }
    Mt = Mt || wt, ft = ft || Ct, kt = kt || Nt, (wt !== p || Mt !== v) && (i27.blendEquationSeparate(Y[wt], Y[Mt]), p = wt, v = Mt), (Ct !== b || Nt !== T || ft !== C || kt !== x) && (i27.blendFuncSeparate(E[Ct],
 E[Nt], E[ft], E[kt]), b = Ct, T = Nt, C = ft, x = kt), (Kt.equals(M) === false || xe !== u) && (i27.blendColor(Kt.r, Kt.g, Kt.b, xe), M.copy(Kt),
 u = xe), f = q, S = false;
  }
  function K(q, wt) {
    q.side === Ut ? X(i27.CULL_FACE) : P(i27.CULL_FACE);
    let Ct = q.side === Ne;
    wt && (Ct = !Ct), it(Ct), q.blending === xn && q.transparent === false ? G(vn) : G(q.blending, q.blendEquation, q.blendSrc, q.blendDst, q.blendEquationAlpha,
 q.blendSrcAlpha, q.blendDstAlpha, q.blendColor, q.blendAlpha, q.premultipliedAlpha), a.setFunc(q.depthFunc), a.setTest(q.depthTest), a.setMask(q.depthWrite),
 r.setMask(q.colorWrite);
    let Nt = q.stencilWrite;
    o.setTest(Nt), Nt && (o.setMask(q.stencilWriteMask), o.setFunc(q.stencilFunc, q.stencilRef, q.stencilFuncMask), o.setOp(q.stencilFail, q.stencilZFail,
 q.stencilZPass)), yt(q.polygonOffset, q.polygonOffsetFactor, q.polygonOffsetUnits), q.alphaToCoverage === true ? P(i27.SAMPLE_ALPHA_TO_COVERAGE) : X(i27.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function it(q) {
    w !== q && (q ? i27.frontFace(i27.CW) : i27.frontFace(i27.CCW), w = q);
  }
  function rt(q) {
    q !== ih ? (P(i27.CULL_FACE), q !== A && (q === Fl ? i27.cullFace(i27.BACK) : q === sh ? i27.cullFace(i27.FRONT) : i27.cullFace(i27.FRONT_AND_BACK))) : X(i27.CULL_FACE),
 A = q;
  }
  function xt(q) {
    q !== L && (z && i27.lineWidth(q), L = q);
  }
  function yt(q, wt, Ct) {
    q ? (P(i27.POLYGON_OFFSET_FILL), (B !== wt || O !== Ct) && (i27.polygonOffset(wt, Ct), B = wt, O = Ct)) : X(i27.POLYGON_OFFSET_FILL);
  }
  function At(q) {
    q ? P(i27.SCISSOR_TEST) : X(i27.SCISSOR_TEST);
  }
  function Yt(q) {
    q === void 0 && (q = i27.TEXTURE0 + N - 1), lt !== q && (i27.activeTexture(q), lt = q);
  }
  function $t(q, wt, Ct) {
    Ct === void 0 && (lt === null ? Ct = i27.TEXTURE0 + N - 1 : Ct = lt);
    let Nt = ht[Ct];
    Nt === void 0 && (Nt = { type: void 0, texture: void 0 }, ht[Ct] = Nt), (Nt.type !== q || Nt.texture !== wt) && (lt !== Ct && (i27.activeTexture(Ct),
 lt = Ct), i27.bindTexture(q, wt || V[q]), Nt.type = q, Nt.texture = wt);
  }
  function F() {
    let q = ht[lt];
    q !== void 0 && q.type !== void 0 && (i27.bindTexture(q.type, null), q.type = void 0, q.texture = void 0);
  }
  function R() {
    try {
      i27.compressedTexImage2D(...arguments);
    } catch (q) {
      console.error("THREE.WebGLState:", q);
    }
  }
  function j() {
    try {
      i27.compressedTexImage3D(...arguments);
    } catch (q) {
      console.error("THREE.WebGLState:", q);
    }
  }
  function at() {
    try {
      i27.texSubImage2D(...arguments);
    } catch (q) {
      console.error("THREE.WebGLState:", q);
    }
  }
  function pt() {
    try {
      i27.texSubImage3D(...arguments);
    } catch (q) {
      console.error("THREE.WebGLState:", q);
    }
  }
  function ot() {
    try {
      i27.compressedTexSubImage2D(...arguments);
    } catch (q) {
      console.error("THREE.WebGLState:", q);
    }
  }
  function Gt() {
    try {
      i27.compressedTexSubImage3D(...arguments);
    } catch (q) {
      console.error("THREE.WebGLState:", q);
    }
  }
  function Et() {
    try {
      i27.texStorage2D(...arguments);
    } catch (q) {
      console.error("THREE.WebGLState:", q);
    }
  }
  function Ot() {
    try {
      i27.texStorage3D(...arguments);
    } catch (q) {
      console.error("THREE.WebGLState:", q);
    }
  }
  function zt() {
    try {
      i27.texImage2D(...arguments);
    } catch (q) {
      console.error("THREE.WebGLState:", q);
    }
  }
  function vt() {
    try {
      i27.texImage3D(...arguments);
    } catch (q) {
      console.error("THREE.WebGLState:", q);
    }
  }
  function Lt(q) {
    Pt.equals(q) === false && (i27.scissor(q.x, q.y, q.z, q.w), Pt.copy(q));
  }
  function Zt(q) {
    mt.equals(q) === false && (i27.viewport(q.x, q.y, q.z, q.w), mt.copy(q));
  }
  function Vt(q, wt) {
    let Ct = l.get(wt);
    Ct === void 0 && (Ct = /* @__PURE__ */ new WeakMap(), l.set(wt, Ct));
    let Nt = Ct.get(q);
    Nt === void 0 && (Nt = i27.getUniformBlockIndex(wt, q.name), Ct.set(q, Nt));
  }
  function It(q, wt) {
    let Nt = l.get(wt).get(q);
    c.get(wt) !== Nt && (i27.uniformBlockBinding(wt, Nt, q.__bindingPointIndex), c.set(wt, Nt));
  }
  function ee() {
    i27.disable(i27.BLEND), i27.disable(i27.CULL_FACE), i27.disable(i27.DEPTH_TEST), i27.disable(i27.POLYGON_OFFSET_FILL), i27.disable(i27.SCISSOR_TEST),
 i27.disable(i27.STENCIL_TEST), i27.disable(i27.SAMPLE_ALPHA_TO_COVERAGE), i27.blendEquation(i27.FUNC_ADD), i27.blendFunc(i27.ONE, i27.ZERO),
 i27.blendFuncSeparate(i27.ONE, i27.ZERO, i27.ONE, i27.ZERO), i27.blendColor(0, 0, 0, 0), i27.colorMask(true, true, true, true), i27.clearColor(0,
 0, 0, 0), i27.depthMask(true), i27.depthFunc(i27.LESS), a.setReversed(false), i27.clearDepth(1), i27.stencilMask(4294967295), i27.stencilFunc(i27.ALWAYS,
 0, 4294967295), i27.stencilOp(i27.KEEP, i27.KEEP, i27.KEEP), i27.clearStencil(0), i27.cullFace(i27.BACK), i27.frontFace(i27.CCW), i27.polygonOffset(0,
 0), i27.activeTexture(i27.TEXTURE0), i27.bindFramebuffer(i27.FRAMEBUFFER, null), i27.bindFramebuffer(i27.DRAW_FRAMEBUFFER, null), i27.bindFramebuffer(i27.READ_FRAMEBUFFER,
 null), i27.useProgram(null), i27.lineWidth(1), i27.scissor(0, 0, i27.canvas.width, i27.canvas.height), i27.viewport(0, 0, i27.canvas.width,
 i27.canvas.height), h = {}, lt = null, ht = {}, d = {}, m = /* @__PURE__ */ new WeakMap(), g = [], y = null, _ = false, f = null, p = null,
 b = null, T = null, v = null, C = null, x = null, M = new Ht(0, 0, 0), u = 0, S = false, w = null, A = null, L = null, B = null, O = null, Pt.set(0,
 0, i27.canvas.width, i27.canvas.height), mt.set(0, 0, i27.canvas.width, i27.canvas.height), r.reset(), a.reset(), o.reset();
  }
  return { buffers: { color: r, depth: a, stencil: o }, enable: P, disable: X, bindFramebuffer: Q, drawBuffers: et, useProgram: W, setBlending: G,
 setMaterial: K, setFlipSided: it, setCullFace: rt, setLineWidth: xt, setPolygonOffset: yt, setScissorTest: At, activeTexture: Yt, bindTexture: $t,
 unbindTexture: F, compressedTexImage2D: R, compressedTexImage3D: j, texImage2D: zt, texImage3D: vt, updateUBOMapping: Vt, uniformBlockBinding: It,
 texStorage2D: Et, texStorage3D: Ot, texSubImage2D: at, texSubImage3D: pt, compressedTexSubImage2D: ot, compressedTexSubImage3D: Gt, scissor: Lt,
 viewport: Zt, reset: ee };
}
function xg(i27, t, e, n, s, r, a) {
  let o = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent),
 l = new ct(), h = /* @__PURE__ */ new WeakMap(), d, m = /* @__PURE__ */ new WeakMap(), g = false;
  try {
    g = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function y(F, R) {
    return g ? new OffscreenCanvas(F, R) : Xs("canvas");
  }
  function _(F, R, j) {
    let at = 1, pt = $t(F);
    if ((pt.width > j || pt.height > j) && (at = j / Math.max(pt.width, pt.height)), at < 1) if (typeof HTMLImageElement < "u" && F instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && F instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && F instanceof ImageBitmap || typeof VideoFrame < "u" && F instanceof VideoFrame) {

      let ot = Math.floor(at * pt.width), Gt = Math.floor(at * pt.height);
      d === void 0 && (d = y(ot, Gt));
      let Et = R ? y(ot, Gt) : d;
      return Et.width = ot, Et.height = Gt, Et.getContext("2d").drawImage(F, 0, 0, ot, Gt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + pt.width + "x" + pt.height + ") to (" + ot + "x" + Gt + ")."),
 Et;
    } else return "data" in F && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + pt.width + "x" + pt.height + ")."),
 F;
    return F;
  }
  function f(F) {
    return F.generateMipmaps;
  }
  function p(F) {
    i27.generateMipmap(F);
  }
  function b(F) {
    return F.isWebGLCubeRenderTarget ? i27.TEXTURE_CUBE_MAP : F.isWebGL3DRenderTarget ? i27.TEXTURE_3D : F.isWebGLArrayRenderTarget || F.isCompressedArrayTexture ? i27.TEXTURE_2D_ARRAY : i27.TEXTURE_2D;
  }
  function T(F, R, j, at, pt = false) {
    if (F !== null) {
      if (i27[F] !== void 0) return i27[F];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + F + "'");
    }
    let ot = R;
    if (R === i27.RED && (j === i27.FLOAT && (ot = i27.R32F), j === i27.HALF_FLOAT && (ot = i27.R16F), j === i27.UNSIGNED_BYTE && (ot = i27.R8)),
 R === i27.RED_INTEGER && (j === i27.UNSIGNED_BYTE && (ot = i27.R8UI), j === i27.UNSIGNED_SHORT && (ot = i27.R16UI), j === i27.UNSIGNED_INT && (ot = i27.R32UI),
 j === i27.BYTE && (ot = i27.R8I), j === i27.SHORT && (ot = i27.R16I), j === i27.INT && (ot = i27.R32I)), R === i27.RG && (j === i27.FLOAT && (ot = i27.RG32F),
 j === i27.HALF_FLOAT && (ot = i27.RG16F), j === i27.UNSIGNED_BYTE && (ot = i27.RG8)), R === i27.RG_INTEGER && (j === i27.UNSIGNED_BYTE && (ot = i27.RG8UI),
 j === i27.UNSIGNED_SHORT && (ot = i27.RG16UI), j === i27.UNSIGNED_INT && (ot = i27.RG32UI), j === i27.BYTE && (ot = i27.RG8I), j === i27.SHORT && (ot = i27.RG16I),
 j === i27.INT && (ot = i27.RG32I)), R === i27.RGB_INTEGER && (j === i27.UNSIGNED_BYTE && (ot = i27.RGB8UI), j === i27.UNSIGNED_SHORT && (ot = i27.RGB16UI),
 j === i27.UNSIGNED_INT && (ot = i27.RGB32UI), j === i27.BYTE && (ot = i27.RGB8I), j === i27.SHORT && (ot = i27.RGB16I), j === i27.INT && (ot = i27.RGB32I)),
 R === i27.RGBA_INTEGER && (j === i27.UNSIGNED_BYTE && (ot = i27.RGBA8UI), j === i27.UNSIGNED_SHORT && (ot = i27.RGBA16UI), j === i27.UNSIGNED_INT && (ot = i27.RGBA32UI),
 j === i27.BYTE && (ot = i27.RGBA8I), j === i27.SHORT && (ot = i27.RGBA16I), j === i27.INT && (ot = i27.RGBA32I)), R === i27.RGB && (j === i27.UNSIGNED_INT_5_9_9_9_REV && (ot = i27.RGB9_E5),
 j === i27.UNSIGNED_INT_10F_11F_11F_REV && (ot = i27.R11F_G11F_B10F)), R === i27.RGBA) {
      let Gt = pt ? Vs : ae.getTransfer(at);
      j === i27.FLOAT && (ot = i27.RGBA32F), j === i27.HALF_FLOAT && (ot = i27.RGBA16F), j === i27.UNSIGNED_BYTE && (ot = Gt === he ? i27.SRGB8_ALPHA8 : i27.RGBA8),
 j === i27.UNSIGNED_SHORT_4_4_4_4 && (ot = i27.RGBA4), j === i27.UNSIGNED_SHORT_5_5_5_1 && (ot = i27.RGB5_A1);
    }
    return (ot === i27.R16F || ot === i27.R32F || ot === i27.RG16F || ot === i27.RG32F || ot === i27.RGBA16F || ot === i27.RGBA32F) && t.get("EXT_color_buffer_float"),
 ot;
  }
  function v(F, R) {
    let j;
    return F ? R === null || R === oi || R === fs ? j = i27.DEPTH24_STENCIL8 : R === bn ? j = i27.DEPTH32F_STENCIL8 : R === ds && (j = i27.DEPTH24_STENCIL8,
 console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : R === null || R === oi || R === fs ? j = i27.DEPTH_COMPONENT24 : R === bn ? j = i27.DEPTH_COMPONENT32F : R === ds && (j = i27.DEPTH_COMPONENT16),
 j;
  }
  function C(F, R) {
    return f(F) === true || F.isFramebufferTexture && F.minFilter !== Ye && F.minFilter !== yn ? Math.log2(Math.max(R.width, R.height)) + 1 : F.mipmaps !== void 0 && F.mipmaps.length > 0 ? F.mipmaps.length : F.isCompressedTexture && Array.isArray(F.image) ? R.mipmaps.length : 1;
  }
  function x(F) {
    let R = F.target;
    R.removeEventListener("dispose", x), u(R), R.isVideoTexture && h.delete(R);
  }
  function M(F) {
    let R = F.target;
    R.removeEventListener("dispose", M), w(R);
  }
  function u(F) {
    let R = n.get(F);
    if (R.__webglInit === void 0) return;
    let j = F.source, at = m.get(j);
    if (at) {
      let pt = at[R.__cacheKey];
      pt.usedTimes--, pt.usedTimes === 0 && S(F), Object.keys(at).length === 0 && m.delete(j);
    }
    n.remove(F);
  }
  function S(F) {
    let R = n.get(F);
    i27.deleteTexture(R.__webglTexture);
    let j = F.source, at = m.get(j);
    delete at[R.__cacheKey], a.memory.textures--;
  }
  function w(F) {
    let R = n.get(F);
    if (F.depthTexture && (F.depthTexture.dispose(), n.remove(F.depthTexture)), F.isWebGLCubeRenderTarget) for (let at = 0; at < 6; at++) {
      if (Array.isArray(R.__webglFramebuffer[at])) for (let pt = 0; pt < R.__webglFramebuffer[at].length; pt++) i27.deleteFramebuffer(R.__webglFramebuffer[at][pt]);
      else i27.deleteFramebuffer(R.__webglFramebuffer[at]);
      R.__webglDepthbuffer && i27.deleteRenderbuffer(R.__webglDepthbuffer[at]);
    }
    else {
      if (Array.isArray(R.__webglFramebuffer)) for (let at = 0; at < R.__webglFramebuffer.length; at++) i27.deleteFramebuffer(R.__webglFramebuffer[at]);
      else i27.deleteFramebuffer(R.__webglFramebuffer);
      if (R.__webglDepthbuffer && i27.deleteRenderbuffer(R.__webglDepthbuffer), R.__webglMultisampledFramebuffer && i27.deleteFramebuffer(R.__webglMultisampledFramebuffer),
 R.__webglColorRenderbuffer) for (let at = 0; at < R.__webglColorRenderbuffer.length; at++) R.__webglColorRenderbuffer[at] && i27.deleteRenderbuffer(R.__webglColorRenderbuffer[at]);
      R.__webglDepthRenderbuffer && i27.deleteRenderbuffer(R.__webglDepthRenderbuffer);
    }
    let j = F.textures;
    for (let at = 0, pt = j.length; at < pt; at++) {
      let ot = n.get(j[at]);
      ot.__webglTexture && (i27.deleteTexture(ot.__webglTexture), a.memory.textures--), n.remove(j[at]);
    }
    n.remove(F);
  }
  let A = 0;
  function L() {
    A = 0;
  }
  function B() {
    let F = A;
    return F >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + F + " texture units while this GPU supports only " + s.maxTextures),
 A += 1, F;
  }
  function O(F) {
    let R = [];
    return R.push(F.wrapS), R.push(F.wrapT), R.push(F.wrapR || 0), R.push(F.magFilter), R.push(F.minFilter), R.push(F.anisotropy), R.push(F.internalFormat),
 R.push(F.format), R.push(F.type), R.push(F.generateMipmaps), R.push(F.premultiplyAlpha), R.push(F.flipY), R.push(F.unpackAlignment), R.push(F.colorSpace),
 R.join();
  }
  function N(F, R) {
    let j = n.get(F);
    if (F.isVideoTexture && At(F), F.isRenderTargetTexture === false && F.isExternalTexture !== true && F.version > 0 && j.__version !== F.version) {

      let at = F.image;
      if (at === null) console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (at.complete === false) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        V(j, F, R);
        return;
      }
    } else F.isExternalTexture && (j.__webglTexture = F.sourceTexture ? F.sourceTexture : null);
    e.bindTexture(i27.TEXTURE_2D, j.__webglTexture, i27.TEXTURE0 + R);
  }
  function z(F, R) {
    let j = n.get(F);
    if (F.isRenderTargetTexture === false && F.version > 0 && j.__version !== F.version) {
      V(j, F, R);
      return;
    }
    e.bindTexture(i27.TEXTURE_2D_ARRAY, j.__webglTexture, i27.TEXTURE0 + R);
  }
  function H(F, R) {
    let j = n.get(F);
    if (F.isRenderTargetTexture === false && F.version > 0 && j.__version !== F.version) {
      V(j, F, R);
      return;
    }
    e.bindTexture(i27.TEXTURE_3D, j.__webglTexture, i27.TEXTURE0 + R);
  }
  function Z(F, R) {
    let j = n.get(F);
    if (F.version > 0 && j.__version !== F.version) {
      P(j, F, R);
      return;
    }
    e.bindTexture(i27.TEXTURE_CUBE_MAP, j.__webglTexture, i27.TEXTURE0 + R);
  }
  let lt = { [Mi]: i27.REPEAT, [ti]: i27.CLAMP_TO_EDGE, [ia]: i27.MIRRORED_REPEAT }, ht = { [Ye]: i27.NEAREST, [wh]: i27.NEAREST_MIPMAP_NEAREST,
 [_r]: i27.NEAREST_MIPMAP_LINEAR, [yn]: i27.LINEAR, [qa]: i27.LINEAR_MIPMAP_NEAREST, [ai]: i27.LINEAR_MIPMAP_LINEAR }, ut = { [Rh]: i27.NEVER,
 [Fh]: i27.ALWAYS, [Ph]: i27.LESS, [Yl]: i27.LEQUAL, [Ih]: i27.EQUAL, [Uh]: i27.GEQUAL, [Dh]: i27.GREATER, [Lh]: i27.NOTEQUAL };
  function dt(F, R) {
    if (R.type === bn && t.has("OES_texture_float_linear") === false && (R.magFilter === yn || R.magFilter === qa || R.magFilter === _r || R.magFilter === ai || R.minFilter === yn || R.minFilter === qa || R.minFilter === _r || R.minFilter === ai) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),
 i27.texParameteri(F, i27.TEXTURE_WRAP_S, lt[R.wrapS]), i27.texParameteri(F, i27.TEXTURE_WRAP_T, lt[R.wrapT]), (F === i27.TEXTURE_3D || F === i27.TEXTURE_2D_ARRAY) && i27.texParameteri(F,
 i27.TEXTURE_WRAP_R, lt[R.wrapR]), i27.texParameteri(F, i27.TEXTURE_MAG_FILTER, ht[R.magFilter]), i27.texParameteri(F, i27.TEXTURE_MIN_FILTER,
 ht[R.minFilter]), R.compareFunction && (i27.texParameteri(F, i27.TEXTURE_COMPARE_MODE, i27.COMPARE_REF_TO_TEXTURE), i27.texParameteri(F, i27.TEXTURE_COMPARE_FUNC,
 ut[R.compareFunction])), t.has("EXT_texture_filter_anisotropic") === true) {
      if (R.magFilter === Ye || R.minFilter !== _r && R.minFilter !== ai || R.type === bn && t.has("OES_texture_float_linear") === false) return;
      if (R.anisotropy > 1 || n.get(R).__currentAnisotropy) {
        let j = t.get("EXT_texture_filter_anisotropic");
        i27.texParameterf(F, j.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(R.anisotropy, s.getMaxAnisotropy())), n.get(R).__currentAnisotropy = R.anisotropy;
      }
    }
  }
  function Pt(F, R) {
    let j = false;
    F.__webglInit === void 0 && (F.__webglInit = true, R.addEventListener("dispose", x));
    let at = R.source, pt = m.get(at);
    pt === void 0 && (pt = {}, m.set(at, pt));
    let ot = O(R);
    if (ot !== F.__cacheKey) {
      pt[ot] === void 0 && (pt[ot] = { texture: i27.createTexture(), usedTimes: 0 }, a.memory.textures++, j = true), pt[ot].usedTimes++;
      let Gt = pt[F.__cacheKey];
      Gt !== void 0 && (pt[F.__cacheKey].usedTimes--, Gt.usedTimes === 0 && S(R)), F.__cacheKey = ot, F.__webglTexture = pt[ot].texture;
    }
    return j;
  }
  function mt(F, R, j) {
    return Math.floor(Math.floor(F / j) / R);
  }
  function Tt(F, R, j, at) {
    let ot = F.updateRanges;
    if (ot.length === 0) e.texSubImage2D(i27.TEXTURE_2D, 0, 0, 0, R.width, R.height, j, at, R.data);
    else {
      ot.sort((vt, Lt) => vt.start - Lt.start);
      let Gt = 0;
      for (let vt = 1; vt < ot.length; vt++) {
        let Lt = ot[Gt], Zt = ot[vt], Vt = Lt.start + Lt.count, It = mt(Zt.start, R.width, 4), ee = mt(Lt.start, R.width, 4);
        Zt.start <= Vt + 1 && It === ee && mt(Zt.start + Zt.count - 1, R.width, 4) === It ? Lt.count = Math.max(Lt.count, Zt.start + Zt.count - Lt.start) : (++Gt,
 ot[Gt] = Zt);
      }
      ot.length = Gt + 1;
      let Et = i27.getParameter(i27.UNPACK_ROW_LENGTH), Ot = i27.getParameter(i27.UNPACK_SKIP_PIXELS), zt = i27.getParameter(i27.UNPACK_SKIP_ROWS);
      i27.pixelStorei(i27.UNPACK_ROW_LENGTH, R.width);
      for (let vt = 0, Lt = ot.length; vt < Lt; vt++) {
        let Zt = ot[vt], Vt = Math.floor(Zt.start / 4), It = Math.ceil(Zt.count / 4), ee = Vt % R.width, q = Math.floor(Vt / R.width), wt = It,
 Ct = 1;
        i27.pixelStorei(i27.UNPACK_SKIP_PIXELS, ee), i27.pixelStorei(i27.UNPACK_SKIP_ROWS, q), e.texSubImage2D(i27.TEXTURE_2D, 0, ee, q, wt,
 Ct, j, at, R.data);
      }
      F.clearUpdateRanges(), i27.pixelStorei(i27.UNPACK_ROW_LENGTH, Et), i27.pixelStorei(i27.UNPACK_SKIP_PIXELS, Ot), i27.pixelStorei(i27.UNPACK_SKIP_ROWS,
 zt);
    }
  }
  function V(F, R, j) {
    let at = i27.TEXTURE_2D;
    (R.isDataArrayTexture || R.isCompressedArrayTexture) && (at = i27.TEXTURE_2D_ARRAY), R.isData3DTexture && (at = i27.TEXTURE_3D);
    let pt = Pt(F, R), ot = R.source;
    e.bindTexture(at, F.__webglTexture, i27.TEXTURE0 + j);
    let Gt = n.get(ot);
    if (ot.version !== Gt.__version || pt === true) {
      e.activeTexture(i27.TEXTURE0 + j);
      let Et = ae.getPrimaries(ae.workingColorSpace), Ot = R.colorSpace === Hn ? null : ae.getPrimaries(R.colorSpace), zt = R.colorSpace === Hn || Et === Ot ? i27.NONE : i27.BROWSER_DEFAULT_WEBGL;
      i27.pixelStorei(i27.UNPACK_FLIP_Y_WEBGL, R.flipY), i27.pixelStorei(i27.UNPACK_PREMULTIPLY_ALPHA_WEBGL, R.premultiplyAlpha), i27.pixelStorei(i27.UNPACK_ALIGNMENT,
 R.unpackAlignment), i27.pixelStorei(i27.UNPACK_COLORSPACE_CONVERSION_WEBGL, zt);
      let vt = _(R.image, false, s.maxTextureSize);
      vt = Yt(R, vt);
      let Lt = r.convert(R.format, R.colorSpace), Zt = r.convert(R.type), Vt = T(R.internalFormat, Lt, Zt, R.colorSpace, R.isVideoTexture);
      dt(at, R);
      let It, ee = R.mipmaps, q = R.isVideoTexture !== true, wt = Gt.__version === void 0 || pt === true, Ct = ot.dataReady, Nt = C(R, vt);
      if (R.isDepthTexture) Vt = v(R.format === ps, R.type), wt && (q ? e.texStorage2D(i27.TEXTURE_2D, 1, Vt, vt.width, vt.height) : e.texImage2D(i27.TEXTURE_2D,
 0, Vt, vt.width, vt.height, 0, Lt, Zt, null));
      else if (R.isDataTexture) if (ee.length > 0) {
        q && wt && e.texStorage2D(i27.TEXTURE_2D, Nt, Vt, ee[0].width, ee[0].height);
        for (let Mt = 0, ft = ee.length; Mt < ft; Mt++) It = ee[Mt], q ? Ct && e.texSubImage2D(i27.TEXTURE_2D, Mt, 0, 0, It.width, It.height,
 Lt, Zt, It.data) : e.texImage2D(i27.TEXTURE_2D, Mt, Vt, It.width, It.height, 0, Lt, Zt, It.data);
        R.generateMipmaps = false;
      } else q ? (wt && e.texStorage2D(i27.TEXTURE_2D, Nt, Vt, vt.width, vt.height), Ct && Tt(R, vt, Lt, Zt)) : e.texImage2D(i27.TEXTURE_2D,
 0, Vt, vt.width, vt.height, 0, Lt, Zt, vt.data);
      else if (R.isCompressedTexture) if (R.isCompressedArrayTexture) {
        q && wt && e.texStorage3D(i27.TEXTURE_2D_ARRAY, Nt, Vt, ee[0].width, ee[0].height, vt.depth);
        for (let Mt = 0, ft = ee.length; Mt < ft; Mt++) if (It = ee[Mt], R.format !== un) if (Lt !== null) if (q) {
          if (Ct) if (R.layerUpdates.size > 0) {
            let kt = tc(It.width, It.height, R.format, R.type);
            for (let Kt of R.layerUpdates) {
              let xe = It.data.subarray(Kt * kt / It.data.BYTES_PER_ELEMENT, (Kt + 1) * kt / It.data.BYTES_PER_ELEMENT);
              e.compressedTexSubImage3D(i27.TEXTURE_2D_ARRAY, Mt, 0, 0, Kt, It.width, It.height, 1, Lt, xe);
            }
            R.clearLayerUpdates();
          } else e.compressedTexSubImage3D(i27.TEXTURE_2D_ARRAY, Mt, 0, 0, 0, It.width, It.height, vt.depth, Lt, It.data);
        } else e.compressedTexImage3D(i27.TEXTURE_2D_ARRAY, Mt, Vt, It.width, It.height, vt.depth, 0, It.data, 0, 0);
        else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
        else q ? Ct && e.texSubImage3D(i27.TEXTURE_2D_ARRAY, Mt, 0, 0, 0, It.width, It.height, vt.depth, Lt, Zt, It.data) : e.texImage3D(i27.TEXTURE_2D_ARRAY,
 Mt, Vt, It.width, It.height, vt.depth, 0, Lt, Zt, It.data);
      } else {
        q && wt && e.texStorage2D(i27.TEXTURE_2D, Nt, Vt, ee[0].width, ee[0].height);
        for (let Mt = 0, ft = ee.length; Mt < ft; Mt++) It = ee[Mt], R.format !== un ? Lt !== null ? q ? Ct && e.compressedTexSubImage2D(i27.TEXTURE_2D,
 Mt, 0, 0, It.width, It.height, Lt, It.data) : e.compressedTexImage2D(i27.TEXTURE_2D, Mt, Vt, It.width, It.height, 0, It.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : q ? Ct && e.texSubImage2D(i27.TEXTURE_2D,
 Mt, 0, 0, It.width, It.height, Lt, Zt, It.data) : e.texImage2D(i27.TEXTURE_2D, Mt, Vt, It.width, It.height, 0, Lt, Zt, It.data);
      }
      else if (R.isDataArrayTexture) if (q) {
        if (wt && e.texStorage3D(i27.TEXTURE_2D_ARRAY, Nt, Vt, vt.width, vt.height, vt.depth), Ct) if (R.layerUpdates.size > 0) {
          let Mt = tc(vt.width, vt.height, R.format, R.type);
          for (let ft of R.layerUpdates) {
            let kt = vt.data.subarray(ft * Mt / vt.data.BYTES_PER_ELEMENT, (ft + 1) * Mt / vt.data.BYTES_PER_ELEMENT);
            e.texSubImage3D(i27.TEXTURE_2D_ARRAY, 0, 0, 0, ft, vt.width, vt.height, 1, Lt, Zt, kt);
          }
          R.clearLayerUpdates();
        } else e.texSubImage3D(i27.TEXTURE_2D_ARRAY, 0, 0, 0, 0, vt.width, vt.height, vt.depth, Lt, Zt, vt.data);
      } else e.texImage3D(i27.TEXTURE_2D_ARRAY, 0, Vt, vt.width, vt.height, vt.depth, 0, Lt, Zt, vt.data);
      else if (R.isData3DTexture) q ? (wt && e.texStorage3D(i27.TEXTURE_3D, Nt, Vt, vt.width, vt.height, vt.depth), Ct && e.texSubImage3D(i27.TEXTURE_3D,
 0, 0, 0, 0, vt.width, vt.height, vt.depth, Lt, Zt, vt.data)) : e.texImage3D(i27.TEXTURE_3D, 0, Vt, vt.width, vt.height, vt.depth, 0, Lt, Zt,
 vt.data);
      else if (R.isFramebufferTexture) {
        if (wt) if (q) e.texStorage2D(i27.TEXTURE_2D, Nt, Vt, vt.width, vt.height);
        else {
          let Mt = vt.width, ft = vt.height;
          for (let kt = 0; kt < Nt; kt++) e.texImage2D(i27.TEXTURE_2D, kt, Vt, Mt, ft, 0, Lt, Zt, null), Mt >>= 1, ft >>= 1;
        }
      } else if (ee.length > 0) {
        if (q && wt) {
          let Mt = $t(ee[0]);
          e.texStorage2D(i27.TEXTURE_2D, Nt, Vt, Mt.width, Mt.height);
        }
        for (let Mt = 0, ft = ee.length; Mt < ft; Mt++) It = ee[Mt], q ? Ct && e.texSubImage2D(i27.TEXTURE_2D, Mt, 0, 0, Lt, Zt, It) : e.texImage2D(i27.TEXTURE_2D,
 Mt, Vt, Lt, Zt, It);
        R.generateMipmaps = false;
      } else if (q) {
        if (wt) {
          let Mt = $t(vt);
          e.texStorage2D(i27.TEXTURE_2D, Nt, Vt, Mt.width, Mt.height);
        }
        Ct && e.texSubImage2D(i27.TEXTURE_2D, 0, 0, 0, Lt, Zt, vt);
      } else e.texImage2D(i27.TEXTURE_2D, 0, Vt, Lt, Zt, vt);
      f(R) && p(at), Gt.__version = ot.version, R.onUpdate && R.onUpdate(R);
    }
    F.__version = R.version;
  }
  function P(F, R, j) {
    if (R.image.length !== 6) return;
    let at = Pt(F, R), pt = R.source;
    e.bindTexture(i27.TEXTURE_CUBE_MAP, F.__webglTexture, i27.TEXTURE0 + j);
    let ot = n.get(pt);
    if (pt.version !== ot.__version || at === true) {
      e.activeTexture(i27.TEXTURE0 + j);
      let Gt = ae.getPrimaries(ae.workingColorSpace), Et = R.colorSpace === Hn ? null : ae.getPrimaries(R.colorSpace), Ot = R.colorSpace === Hn || Gt === Et ? i27.NONE : i27.BROWSER_DEFAULT_WEBGL;
      i27.pixelStorei(i27.UNPACK_FLIP_Y_WEBGL, R.flipY), i27.pixelStorei(i27.UNPACK_PREMULTIPLY_ALPHA_WEBGL, R.premultiplyAlpha), i27.pixelStorei(i27.UNPACK_ALIGNMENT,
 R.unpackAlignment), i27.pixelStorei(i27.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ot);
      let zt = R.isCompressedTexture || R.image[0].isCompressedTexture, vt = R.image[0] && R.image[0].isDataTexture, Lt = [];
      for (let ft = 0; ft < 6; ft++) !zt && !vt ? Lt[ft] = _(R.image[ft], true, s.maxCubemapSize) : Lt[ft] = vt ? R.image[ft].image : R.image[ft],
 Lt[ft] = Yt(R, Lt[ft]);
      let Zt = Lt[0], Vt = r.convert(R.format, R.colorSpace), It = r.convert(R.type), ee = T(R.internalFormat, Vt, It, R.colorSpace), q = R.isVideoTexture !== true,
 wt = ot.__version === void 0 || at === true, Ct = pt.dataReady, Nt = C(R, Zt);
      dt(i27.TEXTURE_CUBE_MAP, R);
      let Mt;
      if (zt) {
        q && wt && e.texStorage2D(i27.TEXTURE_CUBE_MAP, Nt, ee, Zt.width, Zt.height);
        for (let ft = 0; ft < 6; ft++) {
          Mt = Lt[ft].mipmaps;
          for (let kt = 0; kt < Mt.length; kt++) {
            let Kt = Mt[kt];
            R.format !== un ? Vt !== null ? q ? Ct && e.compressedTexSubImage2D(i27.TEXTURE_CUBE_MAP_POSITIVE_X + ft, kt, 0, 0, Kt.width, Kt.height,
 Vt, Kt.data) : e.compressedTexImage2D(i27.TEXTURE_CUBE_MAP_POSITIVE_X + ft, kt, ee, Kt.width, Kt.height, 0, Kt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : q ? Ct && e.texSubImage2D(i27.TEXTURE_CUBE_MAP_POSITIVE_X + ft,
 kt, 0, 0, Kt.width, Kt.height, Vt, It, Kt.data) : e.texImage2D(i27.TEXTURE_CUBE_MAP_POSITIVE_X + ft, kt, ee, Kt.width, Kt.height, 0, Vt, It,
 Kt.data);
          }
        }
      } else {
        if (Mt = R.mipmaps, q && wt) {
          Mt.length > 0 && Nt++;
          let ft = $t(Lt[0]);
          e.texStorage2D(i27.TEXTURE_CUBE_MAP, Nt, ee, ft.width, ft.height);
        }
        for (let ft = 0; ft < 6; ft++) if (vt) {
          q ? Ct && e.texSubImage2D(i27.TEXTURE_CUBE_MAP_POSITIVE_X + ft, 0, 0, 0, Lt[ft].width, Lt[ft].height, Vt, It, Lt[ft].data) : e.texImage2D(i27.TEXTURE_CUBE_MAP_POSITIVE_X + ft,
 0, ee, Lt[ft].width, Lt[ft].height, 0, Vt, It, Lt[ft].data);
          for (let kt = 0; kt < Mt.length; kt++) {
            let xe = Mt[kt].image[ft].image;
            q ? Ct && e.texSubImage2D(i27.TEXTURE_CUBE_MAP_POSITIVE_X + ft, kt + 1, 0, 0, xe.width, xe.height, Vt, It, xe.data) : e.texImage2D(i27.TEXTURE_CUBE_MAP_POSITIVE_X + ft,
 kt + 1, ee, xe.width, xe.height, 0, Vt, It, xe.data);
          }
        } else {
          q ? Ct && e.texSubImage2D(i27.TEXTURE_CUBE_MAP_POSITIVE_X + ft, 0, 0, 0, Vt, It, Lt[ft]) : e.texImage2D(i27.TEXTURE_CUBE_MAP_POSITIVE_X + ft,
 0, ee, Vt, It, Lt[ft]);
          for (let kt = 0; kt < Mt.length; kt++) {
            let Kt = Mt[kt];
            q ? Ct && e.texSubImage2D(i27.TEXTURE_CUBE_MAP_POSITIVE_X + ft, kt + 1, 0, 0, Vt, It, Kt.image[ft]) : e.texImage2D(i27.TEXTURE_CUBE_MAP_POSITIVE_X + ft,
 kt + 1, ee, Vt, It, Kt.image[ft]);
          }
        }
      }
      f(R) && p(i27.TEXTURE_CUBE_MAP), ot.__version = pt.version, R.onUpdate && R.onUpdate(R);
    }
    F.__version = R.version;
  }
  function X(F, R, j, at, pt, ot) {
    let Gt = r.convert(j.format, j.colorSpace), Et = r.convert(j.type), Ot = T(j.internalFormat, Gt, Et, j.colorSpace), zt = n.get(R), vt = n.get(j);
    if (vt.__renderTarget = R, !zt.__hasExternalTextures) {
      let Lt = Math.max(1, R.width >> ot), Zt = Math.max(1, R.height >> ot);
      pt === i27.TEXTURE_3D || pt === i27.TEXTURE_2D_ARRAY ? e.texImage3D(pt, ot, Ot, Lt, Zt, R.depth, 0, Gt, Et, null) : e.texImage2D(pt, ot,
 Ot, Lt, Zt, 0, Gt, Et, null);
    }
    e.bindFramebuffer(i27.FRAMEBUFFER, F), yt(R) ? o.framebufferTexture2DMultisampleEXT(i27.FRAMEBUFFER, at, pt, vt.__webglTexture, 0, xt(R)) : (pt === i27.TEXTURE_2D || pt >= i27.TEXTURE_CUBE_MAP_POSITIVE_X && pt <= i27.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i27.framebufferTexture2D(i27.FRAMEBUFFER,
 at, pt, vt.__webglTexture, ot), e.bindFramebuffer(i27.FRAMEBUFFER, null);
  }
  function Q(F, R, j) {
    if (i27.bindRenderbuffer(i27.RENDERBUFFER, F), R.depthBuffer) {
      let at = R.depthTexture, pt = at && at.isDepthTexture ? at.type : null, ot = v(R.stencilBuffer, pt), Gt = R.stencilBuffer ? i27.DEPTH_STENCIL_ATTACHMENT : i27.DEPTH_ATTACHMENT,
 Et = xt(R);
      yt(R) ? o.renderbufferStorageMultisampleEXT(i27.RENDERBUFFER, Et, ot, R.width, R.height) : j ? i27.renderbufferStorageMultisample(i27.RENDERBUFFER,
 Et, ot, R.width, R.height) : i27.renderbufferStorage(i27.RENDERBUFFER, ot, R.width, R.height), i27.framebufferRenderbuffer(i27.FRAMEBUFFER,
 Gt, i27.RENDERBUFFER, F);
    } else {
      let at = R.textures;
      for (let pt = 0; pt < at.length; pt++) {
        let ot = at[pt], Gt = r.convert(ot.format, ot.colorSpace), Et = r.convert(ot.type), Ot = T(ot.internalFormat, Gt, Et, ot.colorSpace),
 zt = xt(R);
        j && yt(R) === false ? i27.renderbufferStorageMultisample(i27.RENDERBUFFER, zt, Ot, R.width, R.height) : yt(R) ? o.renderbufferStorageMultisampleEXT(i27.RENDERBUFFER,
 zt, Ot, R.width, R.height) : i27.renderbufferStorage(i27.RENDERBUFFER, Ot, R.width, R.height);
      }
    }
    i27.bindRenderbuffer(i27.RENDERBUFFER, null);
  }
  function et(F, R) {
    if (R && R.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(i27.FRAMEBUFFER, F), !(R.depthTexture && R.depthTexture.isDepthTexture)) throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    let at = n.get(R.depthTexture);
    at.__renderTarget = R, (!at.__webglTexture || R.depthTexture.image.width !== R.width || R.depthTexture.image.height !== R.height) && (R.depthTexture.image.width = R.width,
 R.depthTexture.image.height = R.height, R.depthTexture.needsUpdate = true), N(R.depthTexture, 0);
    let pt = at.__webglTexture, ot = xt(R);
    if (R.depthTexture.format === es) yt(R) ? o.framebufferTexture2DMultisampleEXT(i27.FRAMEBUFFER, i27.DEPTH_ATTACHMENT, i27.TEXTURE_2D, pt,
 0, ot) : i27.framebufferTexture2D(i27.FRAMEBUFFER, i27.DEPTH_ATTACHMENT, i27.TEXTURE_2D, pt, 0);
    else if (R.depthTexture.format === ps) yt(R) ? o.framebufferTexture2DMultisampleEXT(i27.FRAMEBUFFER, i27.DEPTH_STENCIL_ATTACHMENT, i27.TEXTURE_2D,
 pt, 0, ot) : i27.framebufferTexture2D(i27.FRAMEBUFFER, i27.DEPTH_STENCIL_ATTACHMENT, i27.TEXTURE_2D, pt, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function W(F) {
    let R = n.get(F), j = F.isWebGLCubeRenderTarget === true;
    if (R.__boundDepthTexture !== F.depthTexture) {
      let at = F.depthTexture;
      if (R.__depthDisposeCallback && R.__depthDisposeCallback(), at) {
        let pt = () => {
          delete R.__boundDepthTexture, delete R.__depthDisposeCallback, at.removeEventListener("dispose", pt);
        };
        at.addEventListener("dispose", pt), R.__depthDisposeCallback = pt;
      }
      R.__boundDepthTexture = at;
    }
    if (F.depthTexture && !R.__autoAllocateDepthBuffer) {
      if (j) throw new Error("target.depthTexture not supported in Cube render targets");
      let at = F.texture.mipmaps;
      at && at.length > 0 ? et(R.__webglFramebuffer[0], F) : et(R.__webglFramebuffer, F);
    } else if (j) {
      R.__webglDepthbuffer = [];
      for (let at = 0; at < 6; at++) if (e.bindFramebuffer(i27.FRAMEBUFFER, R.__webglFramebuffer[at]), R.__webglDepthbuffer[at] === void 0) R.__webglDepthbuffer[at] = i27.createRenderbuffer(),
 Q(R.__webglDepthbuffer[at], F, false);
      else {
        let pt = F.stencilBuffer ? i27.DEPTH_STENCIL_ATTACHMENT : i27.DEPTH_ATTACHMENT, ot = R.__webglDepthbuffer[at];
        i27.bindRenderbuffer(i27.RENDERBUFFER, ot), i27.framebufferRenderbuffer(i27.FRAMEBUFFER, pt, i27.RENDERBUFFER, ot);
      }
    } else {
      let at = F.texture.mipmaps;
      if (at && at.length > 0 ? e.bindFramebuffer(i27.FRAMEBUFFER, R.__webglFramebuffer[0]) : e.bindFramebuffer(i27.FRAMEBUFFER, R.__webglFramebuffer),
 R.__webglDepthbuffer === void 0) R.__webglDepthbuffer = i27.createRenderbuffer(), Q(R.__webglDepthbuffer, F, false);
      else {
        let pt = F.stencilBuffer ? i27.DEPTH_STENCIL_ATTACHMENT : i27.DEPTH_ATTACHMENT, ot = R.__webglDepthbuffer;
        i27.bindRenderbuffer(i27.RENDERBUFFER, ot), i27.framebufferRenderbuffer(i27.FRAMEBUFFER, pt, i27.RENDERBUFFER, ot);
      }
    }
    e.bindFramebuffer(i27.FRAMEBUFFER, null);
  }
  function Y(F, R, j) {
    let at = n.get(F);
    R !== void 0 && X(at.__webglFramebuffer, F, F.texture, i27.COLOR_ATTACHMENT0, i27.TEXTURE_2D, 0), j !== void 0 && W(F);
  }
  function E(F) {
    let R = F.texture, j = n.get(F), at = n.get(R);
    F.addEventListener("dispose", M);
    let pt = F.textures, ot = F.isWebGLCubeRenderTarget === true, Gt = pt.length > 1;
    if (Gt || (at.__webglTexture === void 0 && (at.__webglTexture = i27.createTexture()), at.__version = R.version, a.memory.textures++), ot) {

      j.__webglFramebuffer = [];
      for (let Et = 0; Et < 6; Et++) if (R.mipmaps && R.mipmaps.length > 0) {
        j.__webglFramebuffer[Et] = [];
        for (let Ot = 0; Ot < R.mipmaps.length; Ot++) j.__webglFramebuffer[Et][Ot] = i27.createFramebuffer();
      } else j.__webglFramebuffer[Et] = i27.createFramebuffer();
    } else {
      if (R.mipmaps && R.mipmaps.length > 0) {
        j.__webglFramebuffer = [];
        for (let Et = 0; Et < R.mipmaps.length; Et++) j.__webglFramebuffer[Et] = i27.createFramebuffer();
      } else j.__webglFramebuffer = i27.createFramebuffer();
      if (Gt) for (let Et = 0, Ot = pt.length; Et < Ot; Et++) {
        let zt = n.get(pt[Et]);
        zt.__webglTexture === void 0 && (zt.__webglTexture = i27.createTexture(), a.memory.textures++);
      }
      if (F.samples > 0 && yt(F) === false) {
        j.__webglMultisampledFramebuffer = i27.createFramebuffer(), j.__webglColorRenderbuffer = [], e.bindFramebuffer(i27.FRAMEBUFFER, j.__webglMultisampledFramebuffer);
        for (let Et = 0; Et < pt.length; Et++) {
          let Ot = pt[Et];
          j.__webglColorRenderbuffer[Et] = i27.createRenderbuffer(), i27.bindRenderbuffer(i27.RENDERBUFFER, j.__webglColorRenderbuffer[Et]);
          let zt = r.convert(Ot.format, Ot.colorSpace), vt = r.convert(Ot.type), Lt = T(Ot.internalFormat, zt, vt, Ot.colorSpace, F.isXRRenderTarget === true),
 Zt = xt(F);
          i27.renderbufferStorageMultisample(i27.RENDERBUFFER, Zt, Lt, F.width, F.height), i27.framebufferRenderbuffer(i27.FRAMEBUFFER, i27.COLOR_ATTACHMENT0 + Et,
 i27.RENDERBUFFER, j.__webglColorRenderbuffer[Et]);
        }
        i27.bindRenderbuffer(i27.RENDERBUFFER, null), F.depthBuffer && (j.__webglDepthRenderbuffer = i27.createRenderbuffer(), Q(j.__webglDepthRenderbuffer,
 F, true)), e.bindFramebuffer(i27.FRAMEBUFFER, null);
      }
    }
    if (ot) {
      e.bindTexture(i27.TEXTURE_CUBE_MAP, at.__webglTexture), dt(i27.TEXTURE_CUBE_MAP, R);
      for (let Et = 0; Et < 6; Et++) if (R.mipmaps && R.mipmaps.length > 0) for (let Ot = 0; Ot < R.mipmaps.length; Ot++) X(j.__webglFramebuffer[Et][Ot],
 F, R, i27.COLOR_ATTACHMENT0, i27.TEXTURE_CUBE_MAP_POSITIVE_X + Et, Ot);
      else X(j.__webglFramebuffer[Et], F, R, i27.COLOR_ATTACHMENT0, i27.TEXTURE_CUBE_MAP_POSITIVE_X + Et, 0);
      f(R) && p(i27.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (Gt) {
      for (let Et = 0, Ot = pt.length; Et < Ot; Et++) {
        let zt = pt[Et], vt = n.get(zt), Lt = i27.TEXTURE_2D;
        (F.isWebGL3DRenderTarget || F.isWebGLArrayRenderTarget) && (Lt = F.isWebGL3DRenderTarget ? i27.TEXTURE_3D : i27.TEXTURE_2D_ARRAY), e.bindTexture(Lt,
 vt.__webglTexture), dt(Lt, zt), X(j.__webglFramebuffer, F, zt, i27.COLOR_ATTACHMENT0 + Et, Lt, 0), f(zt) && p(Lt);
      }
      e.unbindTexture();
    } else {
      let Et = i27.TEXTURE_2D;
      if ((F.isWebGL3DRenderTarget || F.isWebGLArrayRenderTarget) && (Et = F.isWebGL3DRenderTarget ? i27.TEXTURE_3D : i27.TEXTURE_2D_ARRAY),
 e.bindTexture(Et, at.__webglTexture), dt(Et, R), R.mipmaps && R.mipmaps.length > 0) for (let Ot = 0; Ot < R.mipmaps.length; Ot++) X(j.__webglFramebuffer[Ot],
 F, R, i27.COLOR_ATTACHMENT0, Et, Ot);
      else X(j.__webglFramebuffer, F, R, i27.COLOR_ATTACHMENT0, Et, 0);
      f(R) && p(Et), e.unbindTexture();
    }
    F.depthBuffer && W(F);
  }
  function G(F) {
    let R = F.textures;
    for (let j = 0, at = R.length; j < at; j++) {
      let pt = R[j];
      if (f(pt)) {
        let ot = b(F), Gt = n.get(pt).__webglTexture;
        e.bindTexture(ot, Gt), p(ot), e.unbindTexture();
      }
    }
  }
  let K = [], it = [];
  function rt(F) {
    if (F.samples > 0) {
      if (yt(F) === false) {
        let R = F.textures, j = F.width, at = F.height, pt = i27.COLOR_BUFFER_BIT, ot = F.stencilBuffer ? i27.DEPTH_STENCIL_ATTACHMENT : i27.DEPTH_ATTACHMENT,
 Gt = n.get(F), Et = R.length > 1;
        if (Et) for (let zt = 0; zt < R.length; zt++) e.bindFramebuffer(i27.FRAMEBUFFER, Gt.__webglMultisampledFramebuffer), i27.framebufferRenderbuffer(i27.FRAMEBUFFER,
 i27.COLOR_ATTACHMENT0 + zt, i27.RENDERBUFFER, null), e.bindFramebuffer(i27.FRAMEBUFFER, Gt.__webglFramebuffer), i27.framebufferTexture2D(i27.DRAW_FRAMEBUFFER,
 i27.COLOR_ATTACHMENT0 + zt, i27.TEXTURE_2D, null, 0);
        e.bindFramebuffer(i27.READ_FRAMEBUFFER, Gt.__webglMultisampledFramebuffer);
        let Ot = F.texture.mipmaps;
        Ot && Ot.length > 0 ? e.bindFramebuffer(i27.DRAW_FRAMEBUFFER, Gt.__webglFramebuffer[0]) : e.bindFramebuffer(i27.DRAW_FRAMEBUFFER, Gt.__webglFramebuffer);
        for (let zt = 0; zt < R.length; zt++) {
          if (F.resolveDepthBuffer && (F.depthBuffer && (pt |= i27.DEPTH_BUFFER_BIT), F.stencilBuffer && F.resolveStencilBuffer && (pt |= i27.STENCIL_BUFFER_BIT)),
 Et) {
            i27.framebufferRenderbuffer(i27.READ_FRAMEBUFFER, i27.COLOR_ATTACHMENT0, i27.RENDERBUFFER, Gt.__webglColorRenderbuffer[zt]);
            let vt = n.get(R[zt]).__webglTexture;
            i27.framebufferTexture2D(i27.DRAW_FRAMEBUFFER, i27.COLOR_ATTACHMENT0, i27.TEXTURE_2D, vt, 0);
          }
          i27.blitFramebuffer(0, 0, j, at, 0, 0, j, at, pt, i27.NEAREST), c === true && (K.length = 0, it.length = 0, K.push(i27.COLOR_ATTACHMENT0 + zt),
 F.depthBuffer && F.resolveDepthBuffer === false && (K.push(ot), it.push(ot), i27.invalidateFramebuffer(i27.DRAW_FRAMEBUFFER, it)), i27.invalidateFramebuffer(i27.READ_FRAMEBUFFER,
 K));
        }
        if (e.bindFramebuffer(i27.READ_FRAMEBUFFER, null), e.bindFramebuffer(i27.DRAW_FRAMEBUFFER, null), Et) for (let zt = 0; zt < R.length;
 zt++) {
          e.bindFramebuffer(i27.FRAMEBUFFER, Gt.__webglMultisampledFramebuffer), i27.framebufferRenderbuffer(i27.FRAMEBUFFER, i27.COLOR_ATTACHMENT0 + zt,
 i27.RENDERBUFFER, Gt.__webglColorRenderbuffer[zt]);
          let vt = n.get(R[zt]).__webglTexture;
          e.bindFramebuffer(i27.FRAMEBUFFER, Gt.__webglFramebuffer), i27.framebufferTexture2D(i27.DRAW_FRAMEBUFFER, i27.COLOR_ATTACHMENT0 + zt,
 i27.TEXTURE_2D, vt, 0);
        }
        e.bindFramebuffer(i27.DRAW_FRAMEBUFFER, Gt.__webglMultisampledFramebuffer);
      } else if (F.depthBuffer && F.resolveDepthBuffer === false && c) {
        let R = F.stencilBuffer ? i27.DEPTH_STENCIL_ATTACHMENT : i27.DEPTH_ATTACHMENT;
        i27.invalidateFramebuffer(i27.DRAW_FRAMEBUFFER, [R]);
      }
    }
  }
  function xt(F) {
    return Math.min(s.maxSamples, F.samples);
  }
  function yt(F) {
    let R = n.get(F);
    return F.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === true && R.__useRenderToTexture !== false;
  }
  function At(F) {
    let R = a.render.frame;
    h.get(F) !== R && (h.set(F, R), F.update());
  }
  function Yt(F, R) {
    let j = F.colorSpace, at = F.format, pt = F.type;
    return F.isCompressedTexture === true || F.isVideoTexture === true || j !== bi && j !== Hn && (ae.getTransfer(j) === he ? (at !== un || pt !== Mn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:",
 j)), R;
  }
  function $t(F) {
    return typeof HTMLImageElement < "u" && F instanceof HTMLImageElement ? (l.width = F.naturalWidth || F.width, l.height = F.naturalHeight || F.height) : typeof VideoFrame < "u" && F instanceof VideoFrame ? (l.width = F.displayWidth,
 l.height = F.displayHeight) : (l.width = F.width, l.height = F.height), l;
  }
  this.allocateTextureUnit = B, this.resetTextureUnits = L, this.setTexture2D = N, this.setTexture2DArray = z, this.setTexture3D = H, this.setTextureCube = Z,
 this.rebindTextures = Y, this.setupRenderTarget = E, this.updateRenderTargetMipmap = G, this.updateMultisampleRenderTarget = rt, this.setupDepthRenderbuffer = W,
 this.setupFrameBufferTexture = X, this.useMultisampledRTT = yt;
}
function yg(i27, t) {
  function e(n, s = Hn) {
    let r, a = ae.getTransfer(s);
    if (n === Mn) return i27.UNSIGNED_BYTE;
    if (n === Za) return i27.UNSIGNED_SHORT_4_4_4_4;
    if (n === $a) return i27.UNSIGNED_SHORT_5_5_5_1;
    if (n === Vl) return i27.UNSIGNED_INT_5_9_9_9_REV;
    if (n === Hl) return i27.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === kl) return i27.BYTE;
    if (n === Gl) return i27.SHORT;
    if (n === ds) return i27.UNSIGNED_SHORT;
    if (n === Ya) return i27.INT;
    if (n === oi) return i27.UNSIGNED_INT;
    if (n === bn) return i27.FLOAT;
    if (n === hn) return i27.HALF_FLOAT;
    if (n === Wl) return i27.ALPHA;
    if (n === Xl) return i27.RGB;
    if (n === un) return i27.RGBA;
    if (n === es) return i27.DEPTH_COMPONENT;
    if (n === ps) return i27.DEPTH_STENCIL;
    if (n === Ja) return i27.RED;
    if (n === Ka) return i27.RED_INTEGER;
    if (n === ql) return i27.RG;
    if (n === Qa) return i27.RG_INTEGER;
    if (n === ja) return i27.RGBA_INTEGER;
    if (n === vr || n === Mr || n === br || n === Sr) if (a === he) if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
      if (n === vr) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
      if (n === Mr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
      if (n === br) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
      if (n === Sr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
    } else return null;
    else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) {
      if (n === vr) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
      if (n === Mr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
      if (n === br) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
      if (n === Sr) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
    } else return null;
    if (n === to || n === eo || n === no || n === io) if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
      if (n === to) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
      if (n === eo) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
      if (n === no) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
      if (n === io) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
    } else return null;
    if (n === so || n === ro || n === ao) if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) {
      if (n === so || n === ro) return a === he ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
      if (n === ao) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
    } else return null;
    if (n === oo || n === lo || n === co || n === ho || n === uo || n === fo || n === po || n === mo || n === go || n === xo || n === yo || n === _o || n === vo || n === Mo) if (r = t.get("WEBGL_compressed_texture_astc"),
 r !== null) {
      if (n === oo) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
      if (n === lo) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
      if (n === co) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
      if (n === ho) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
      if (n === uo) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
      if (n === fo) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
      if (n === po) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
      if (n === mo) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
      if (n === go) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
      if (n === xo) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
      if (n === yo) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
      if (n === _o) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
      if (n === vo) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
      if (n === Mo) return a === he ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
    } else return null;
    if (n === bo || n === So || n === To) if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
      if (n === bo) return a === he ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
      if (n === So) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
      if (n === To) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
    } else return null;
    if (n === wo || n === Eo || n === Ao || n === Co) if (r = t.get("EXT_texture_compression_rgtc"), r !== null) {
      if (n === wo) return r.COMPRESSED_RED_RGTC1_EXT;
      if (n === Eo) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
      if (n === Ao) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
      if (n === Co) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
    } else return null;
    return n === fs ? i27.UNSIGNED_INT_24_8 : i27[n] !== void 0 ? i27[n] : null;
  }
  return { convert: e };
}
var _g = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, vg = `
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

}`, fc = class {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e) {
    if (this.texture === null) {
      let n = new er(t.texture);
      (t.depthNear !== e.depthNear || t.depthFar !== e.depthFar) && (this.depthNear = t.depthNear, this.depthFar = t.depthFar), this.texture = n;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      let e = t.cameras[0].viewport, n = new Ce({ vertexShader: _g, fragmentShader: vg, uniforms: { depthColor: { value: this.texture }, depthWidth: {
 value: e.z }, depthHeight: { value: e.w } } });
      this.mesh = new tt(new Qt(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}, pc = class extends On {
  constructor(t, e) {
    super();
    let n = this, s = null, r = 1, a = null, o = "local-floor", c = 1, l = null, h = null, d = null, m = null, g = null, y = null, _ = typeof XRWebGLBinding < "u",
 f = new fc(), p = {}, b = e.getContextAttributes(), T = null, v = null, C = [], x = [], M = new ct(), u = null, S = new Re();
    S.viewport = new de();
    let w = new Re();
    w.viewport = new de();
    let A = [S, w], L = new Ca(), B = null, O = null;
    this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(V) {
      let P = C[V];
      return P === void 0 && (P = new rs(), C[V] = P), P.getTargetRaySpace();
    }, this.getControllerGrip = function(V) {
      let P = C[V];
      return P === void 0 && (P = new rs(), C[V] = P), P.getGripSpace();
    }, this.getHand = function(V) {
      let P = C[V];
      return P === void 0 && (P = new rs(), C[V] = P), P.getHandSpace();
    };
    function N(V) {
      let P = x.indexOf(V.inputSource);
      if (P === -1) return;
      let X = C[P];
      X !== void 0 && (X.update(V.inputSource, V.frame, l || a), X.dispatchEvent({ type: V.type, data: V.inputSource }));
    }
    function z() {
      s.removeEventListener("select", N), s.removeEventListener("selectstart", N), s.removeEventListener("selectend", N), s.removeEventListener("squeeze",
 N), s.removeEventListener("squeezestart", N), s.removeEventListener("squeezeend", N), s.removeEventListener("end", z), s.removeEventListener("inputsourceschange",
 H);
      for (let V = 0; V < C.length; V++) {
        let P = x[V];
        P !== null && (x[V] = null, C[V].disconnect(P));
      }
      B = null, O = null, f.reset();
      for (let V in p) delete p[V];
      t.setRenderTarget(T), g = null, m = null, d = null, s = null, v = null, Tt.stop(), n.isPresenting = false, t.setPixelRatio(u), t.setSize(M.width,
 M.height, false), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(V) {
      r = V, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(V) {
      o = V, n.isPresenting === true && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return l || a;
    }, this.setReferenceSpace = function(V) {
      l = V;
    }, this.getBaseLayer = function() {
      return m !== null ? m : g;
    }, this.getBinding = function() {
      return d === null && _ && (d = new XRWebGLBinding(s, e)), d;
    }, this.getFrame = function() {
      return y;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(V) {
      if (s = V, s !== null) {
        if (T = t.getRenderTarget(), s.addEventListener("select", N), s.addEventListener("selectstart", N), s.addEventListener("selectend", N),
 s.addEventListener("squeeze", N), s.addEventListener("squeezestart", N), s.addEventListener("squeezeend", N), s.addEventListener("end", z),
 s.addEventListener("inputsourceschange", H), b.xrCompatible !== true && await e.makeXRCompatible(), u = t.getPixelRatio(), t.getSize(M), _ && "createProjectionLayer" in XRWebGLBinding.prototype) {

          let X = null, Q = null, et = null;
          b.depth && (et = b.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, X = b.stencil ? ps : es, Q = b.stencil ? fs : oi);
          let W = { colorFormat: e.RGBA8, depthFormat: et, scaleFactor: r };
          d = this.getBinding(), m = d.createProjectionLayer(W), s.updateRenderState({ layers: [m] }), t.setPixelRatio(1), t.setSize(m.textureWidth,
 m.textureHeight, false), v = new ze(m.textureWidth, m.textureHeight, { format: un, type: Mn, depthTexture: new tr(m.textureWidth, m.textureHeight,
 Q, void 0, void 0, void 0, void 0, void 0, void 0, X), stencilBuffer: b.stencil, colorSpace: t.outputColorSpace, samples: b.antialias ? 4 : 0,
 resolveDepthBuffer: m.ignoreDepthValues === false, resolveStencilBuffer: m.ignoreDepthValues === false });
        } else {
          let X = { antialias: b.antialias, alpha: true, depth: b.depth, stencil: b.stencil, framebufferScaleFactor: r };
          g = new XRWebGLLayer(s, e, X), s.updateRenderState({ baseLayer: g }), t.setPixelRatio(1), t.setSize(g.framebufferWidth, g.framebufferHeight,
 false), v = new ze(g.framebufferWidth, g.framebufferHeight, { format: un, type: Mn, colorSpace: t.outputColorSpace, stencilBuffer: b.stencil,
 resolveDepthBuffer: g.ignoreDepthValues === false, resolveStencilBuffer: g.ignoreDepthValues === false });
        }
        v.isXRRenderTarget = true, this.setFoveation(c), l = null, a = await s.requestReferenceSpace(o), Tt.setContext(s), Tt.start(), n.isPresenting = true,
 n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null) return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return f.getDepthTexture();
    };
    function H(V) {
      for (let P = 0; P < V.removed.length; P++) {
        let X = V.removed[P], Q = x.indexOf(X);
        Q >= 0 && (x[Q] = null, C[Q].disconnect(X));
      }
      for (let P = 0; P < V.added.length; P++) {
        let X = V.added[P], Q = x.indexOf(X);
        if (Q === -1) {
          for (let W = 0; W < C.length; W++) if (W >= x.length) {
            x.push(X), Q = W;
            break;
          } else if (x[W] === null) {
            x[W] = X, Q = W;
            break;
          }
          if (Q === -1) break;
        }
        let et = C[Q];
        et && et.connect(X);
      }
    }
    let Z = new k(), lt = new k();
    function ht(V, P, X) {
      Z.setFromMatrixPosition(P.matrixWorld), lt.setFromMatrixPosition(X.matrixWorld);
      let Q = Z.distanceTo(lt), et = P.projectionMatrix.elements, W = X.projectionMatrix.elements, Y = et[14] / (et[10] - 1), E = et[14] / (et[10] + 1),
 G = (et[9] + 1) / et[5], K = (et[9] - 1) / et[5], it = (et[8] - 1) / et[0], rt = (W[8] + 1) / W[0], xt = Y * it, yt = Y * rt, At = Q / (-it + rt),
 Yt = At * -it;
      if (P.matrixWorld.decompose(V.position, V.quaternion, V.scale), V.translateX(Yt), V.translateZ(At), V.matrixWorld.compose(V.position, V.quaternion,
 V.scale), V.matrixWorldInverse.copy(V.matrixWorld).invert(), et[10] === -1) V.projectionMatrix.copy(P.projectionMatrix), V.projectionMatrixInverse.copy(P.projectionMatrixInverse);
      else {
        let $t = Y + At, F = E + At, R = xt - Yt, j = yt + (Q - Yt), at = G * E / F * $t, pt = K * E / F * $t;
        V.projectionMatrix.makePerspective(R, j, at, pt, $t, F), V.projectionMatrixInverse.copy(V.projectionMatrix).invert();
      }
    }
    function ut(V, P) {
      P === null ? V.matrixWorld.copy(V.matrix) : V.matrixWorld.multiplyMatrices(P.matrixWorld, V.matrix), V.matrixWorldInverse.copy(V.matrixWorld).invert();
    }
    this.updateCamera = function(V) {
      if (s === null) return;
      let P = V.near, X = V.far;
      f.texture !== null && (f.depthNear > 0 && (P = f.depthNear), f.depthFar > 0 && (X = f.depthFar)), L.near = w.near = S.near = P, L.far = w.far = S.far = X,
 (B !== L.near || O !== L.far) && (s.updateRenderState({ depthNear: L.near, depthFar: L.far }), B = L.near, O = L.far), L.layers.mask = V.layers.mask | 6,
 S.layers.mask = L.layers.mask & 3, w.layers.mask = L.layers.mask & 5;
      let Q = V.parent, et = L.cameras;
      ut(L, Q);
      for (let W = 0; W < et.length; W++) ut(et[W], Q);
      et.length === 2 ? ht(L, S, w) : L.projectionMatrix.copy(S.projectionMatrix), dt(V, L, Q);
    };
    function dt(V, P, X) {
      X === null ? V.matrix.copy(P.matrixWorld) : (V.matrix.copy(X.matrixWorld), V.matrix.invert(), V.matrix.multiply(P.matrixWorld)), V.matrix.decompose(V.position,
 V.quaternion, V.scale), V.updateMatrixWorld(true), V.projectionMatrix.copy(P.projectionMatrix), V.projectionMatrixInverse.copy(P.projectionMatrixInverse),
 V.isPerspectiveCamera && (V.fov = Ws * 2 * Math.atan(1 / V.projectionMatrix.elements[5]), V.zoom = 1);
    }
    this.getCamera = function() {
      return L;
    }, this.getFoveation = function() {
      if (!(m === null && g === null)) return c;
    }, this.setFoveation = function(V) {
      c = V, m !== null && (m.fixedFoveation = V), g !== null && g.fixedFoveation !== void 0 && (g.fixedFoveation = V);
    }, this.hasDepthSensing = function() {
      return f.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return f.getMesh(L);
    }, this.getCameraTexture = function(V) {
      return p[V];
    };
    let Pt = null;
    function mt(V, P) {
      if (h = P.getViewerPose(l || a), y = P, h !== null) {
        let X = h.views;
        g !== null && (t.setRenderTargetFramebuffer(v, g.framebuffer), t.setRenderTarget(v));
        let Q = false;
        X.length !== L.cameras.length && (L.cameras.length = 0, Q = true);
        for (let E = 0; E < X.length; E++) {
          let G = X[E], K = null;
          if (g !== null) K = g.getViewport(G);
          else {
            let rt = d.getViewSubImage(m, G);
            K = rt.viewport, E === 0 && (t.setRenderTargetTextures(v, rt.colorTexture, rt.depthStencilTexture), t.setRenderTarget(v));
          }
          let it = A[E];
          it === void 0 && (it = new Re(), it.layers.enable(E), it.viewport = new de(), A[E] = it), it.matrix.fromArray(G.transform.matrix),
 it.matrix.decompose(it.position, it.quaternion, it.scale), it.projectionMatrix.fromArray(G.projectionMatrix), it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),
 it.viewport.set(K.x, K.y, K.width, K.height), E === 0 && (L.matrix.copy(it.matrix), L.matrix.decompose(L.position, L.quaternion, L.scale)),
 Q === true && L.cameras.push(it);
        }
        let et = s.enabledFeatures;
        if (et && et.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && _) {
          d = n.getBinding();
          let E = d.getDepthInformation(X[0]);
          E && E.isValid && E.texture && f.init(E, s.renderState);
        }
        if (et && et.includes("camera-access") && _) {
          t.state.unbindTexture(), d = n.getBinding();
          for (let E = 0; E < X.length; E++) {
            let G = X[E].camera;
            if (G) {
              let K = p[G];
              K || (K = new er(), p[G] = K);
              let it = d.getCameraImage(G);
              K.sourceTexture = it;
            }
          }
        }
      }
      for (let X = 0; X < C.length; X++) {
        let Q = x[X], et = C[X];
        Q !== null && et !== void 0 && et.update(Q, P, l || a);
      }
      Pt && Pt(V, P), P.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: P }), y = null;
    }
    let Tt = new fu();
    Tt.setAnimationLoop(mt), this.setAnimationLoop = function(V) {
      Pt = V;
    }, this.dispose = function() {
    };
  }
}, Li = new cn(), Mg = new ge();
function bg(i27, t) {
  function e(f, p) {
    f.matrixAutoUpdate === true && f.updateMatrix(), p.value.copy(f.matrix);
  }
  function n(f, p) {
    p.color.getRGB(f.fogColor.value, Jl(i27)), p.isFog ? (f.fogNear.value = p.near, f.fogFar.value = p.far) : p.isFogExp2 && (f.fogDensity.value = p.density);
  }
  function s(f, p, b, T, v) {
    p.isMeshBasicMaterial || p.isMeshLambertMaterial ? r(f, p) : p.isMeshToonMaterial ? (r(f, p), d(f, p)) : p.isMeshPhongMaterial ? (r(f, p),
 h(f, p)) : p.isMeshStandardMaterial ? (r(f, p), m(f, p), p.isMeshPhysicalMaterial && g(f, p, v)) : p.isMeshMatcapMaterial ? (r(f, p), y(f, p)) : p.isMeshDepthMaterial ? r(f,
 p) : p.isMeshDistanceMaterial ? (r(f, p), _(f, p)) : p.isMeshNormalMaterial ? r(f, p) : p.isLineBasicMaterial ? (a(f, p), p.isLineDashedMaterial && o(f,
 p)) : p.isPointsMaterial ? c(f, p, b, T) : p.isSpriteMaterial ? l(f, p) : p.isShadowMaterial ? (f.color.value.copy(p.color), f.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = false);
  }
  function r(f, p) {
    f.opacity.value = p.opacity, p.color && f.diffuse.value.copy(p.color), p.emissive && f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),
 p.map && (f.map.value = p.map, e(p.map, f.mapTransform)), p.alphaMap && (f.alphaMap.value = p.alphaMap, e(p.alphaMap, f.alphaMapTransform)),
 p.bumpMap && (f.bumpMap.value = p.bumpMap, e(p.bumpMap, f.bumpMapTransform), f.bumpScale.value = p.bumpScale, p.side === Ne && (f.bumpScale.value *= -1)),
 p.normalMap && (f.normalMap.value = p.normalMap, e(p.normalMap, f.normalMapTransform), f.normalScale.value.copy(p.normalScale), p.side === Ne && f.normalScale.value.negate()),
 p.displacementMap && (f.displacementMap.value = p.displacementMap, e(p.displacementMap, f.displacementMapTransform), f.displacementScale.value = p.displacementScale,
 f.displacementBias.value = p.displacementBias), p.emissiveMap && (f.emissiveMap.value = p.emissiveMap, e(p.emissiveMap, f.emissiveMapTransform)),
 p.specularMap && (f.specularMap.value = p.specularMap, e(p.specularMap, f.specularMapTransform)), p.alphaTest > 0 && (f.alphaTest.value = p.alphaTest);
    let b = t.get(p), T = b.envMap, v = b.envMapRotation;
    T && (f.envMap.value = T, Li.copy(v), Li.x *= -1, Li.y *= -1, Li.z *= -1, T.isCubeTexture && T.isRenderTargetTexture === false && (Li.y *= -1,
 Li.z *= -1), f.envMapRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(Li)), f.flipEnvMap.value = T.isCubeTexture && T.isRenderTargetTexture === false ? -1 : 1,
 f.reflectivity.value = p.reflectivity, f.ior.value = p.ior, f.refractionRatio.value = p.refractionRatio), p.lightMap && (f.lightMap.value = p.lightMap,
 f.lightMapIntensity.value = p.lightMapIntensity, e(p.lightMap, f.lightMapTransform)), p.aoMap && (f.aoMap.value = p.aoMap, f.aoMapIntensity.value = p.aoMapIntensity,
 e(p.aoMap, f.aoMapTransform));
  }
  function a(f, p) {
    f.diffuse.value.copy(p.color), f.opacity.value = p.opacity, p.map && (f.map.value = p.map, e(p.map, f.mapTransform));
  }
  function o(f, p) {
    f.dashSize.value = p.dashSize, f.totalSize.value = p.dashSize + p.gapSize, f.scale.value = p.scale;
  }
  function c(f, p, b, T) {
    f.diffuse.value.copy(p.color), f.opacity.value = p.opacity, f.size.value = p.size * b, f.scale.value = T * 0.5, p.map && (f.map.value = p.map,
 e(p.map, f.uvTransform)), p.alphaMap && (f.alphaMap.value = p.alphaMap, e(p.alphaMap, f.alphaMapTransform)), p.alphaTest > 0 && (f.alphaTest.value = p.alphaTest);
  }
  function l(f, p) {
    f.diffuse.value.copy(p.color), f.opacity.value = p.opacity, f.rotation.value = p.rotation, p.map && (f.map.value = p.map, e(p.map, f.mapTransform)),
 p.alphaMap && (f.alphaMap.value = p.alphaMap, e(p.alphaMap, f.alphaMapTransform)), p.alphaTest > 0 && (f.alphaTest.value = p.alphaTest);
  }
  function h(f, p) {
    f.specular.value.copy(p.specular), f.shininess.value = Math.max(p.shininess, 1e-4);
  }
  function d(f, p) {
    p.gradientMap && (f.gradientMap.value = p.gradientMap);
  }
  function m(f, p) {
    f.metalness.value = p.metalness, p.metalnessMap && (f.metalnessMap.value = p.metalnessMap, e(p.metalnessMap, f.metalnessMapTransform)), f.roughness.value = p.roughness,
 p.roughnessMap && (f.roughnessMap.value = p.roughnessMap, e(p.roughnessMap, f.roughnessMapTransform)), p.envMap && (f.envMapIntensity.value = p.envMapIntensity);
  }
  function g(f, p, b) {
    f.ior.value = p.ior, p.sheen > 0 && (f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), f.sheenRoughness.value = p.sheenRoughness,
 p.sheenColorMap && (f.sheenColorMap.value = p.sheenColorMap, e(p.sheenColorMap, f.sheenColorMapTransform)), p.sheenRoughnessMap && (f.sheenRoughnessMap.value = p.sheenRoughnessMap,
 e(p.sheenRoughnessMap, f.sheenRoughnessMapTransform))), p.clearcoat > 0 && (f.clearcoat.value = p.clearcoat, f.clearcoatRoughness.value = p.clearcoatRoughness,
 p.clearcoatMap && (f.clearcoatMap.value = p.clearcoatMap, e(p.clearcoatMap, f.clearcoatMapTransform)), p.clearcoatRoughnessMap && (f.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap,
 e(p.clearcoatRoughnessMap, f.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (f.clearcoatNormalMap.value = p.clearcoatNormalMap, e(p.clearcoatNormalMap,
 f.clearcoatNormalMapTransform), f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === Ne && f.clearcoatNormalScale.value.negate())),
 p.dispersion > 0 && (f.dispersion.value = p.dispersion), p.iridescence > 0 && (f.iridescence.value = p.iridescence, f.iridescenceIOR.value = p.iridescenceIOR,
 f.iridescenceThicknessMinimum.value = p.iridescenceThicknessRange[0], f.iridescenceThicknessMaximum.value = p.iridescenceThicknessRange[1],
 p.iridescenceMap && (f.iridescenceMap.value = p.iridescenceMap, e(p.iridescenceMap, f.iridescenceMapTransform)), p.iridescenceThicknessMap && (f.iridescenceThicknessMap.value = p.iridescenceThicknessMap,
 e(p.iridescenceThicknessMap, f.iridescenceThicknessMapTransform))), p.transmission > 0 && (f.transmission.value = p.transmission, f.transmissionSamplerMap.value = b.texture,
 f.transmissionSamplerSize.value.set(b.width, b.height), p.transmissionMap && (f.transmissionMap.value = p.transmissionMap, e(p.transmissionMap,
 f.transmissionMapTransform)), f.thickness.value = p.thickness, p.thicknessMap && (f.thicknessMap.value = p.thicknessMap, e(p.thicknessMap, f.thicknessMapTransform)),
 f.attenuationDistance.value = p.attenuationDistance, f.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (f.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation),
 p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (f.anisotropyMap.value = p.anisotropyMap, e(p.anisotropyMap, f.anisotropyMapTransform))),
 f.specularIntensity.value = p.specularIntensity, f.specularColor.value.copy(p.specularColor), p.specularColorMap && (f.specularColorMap.value = p.specularColorMap,
 e(p.specularColorMap, f.specularColorMapTransform)), p.specularIntensityMap && (f.specularIntensityMap.value = p.specularIntensityMap, e(p.specularIntensityMap,
 f.specularIntensityMapTransform));
  }
  function y(f, p) {
    p.matcap && (f.matcap.value = p.matcap);
  }
  function _(f, p) {
    let b = t.get(p).light;
    f.referencePosition.value.setFromMatrixPosition(b.matrixWorld), f.nearDistance.value = b.shadow.camera.near, f.farDistance.value = b.shadow.camera.far;
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: s };
}
function Sg(i27, t, e, n) {
  let s = {}, r = {}, a = [], o = i27.getParameter(i27.MAX_UNIFORM_BUFFER_BINDINGS);
  function c(b, T) {
    let v = T.program;
    n.uniformBlockBinding(b, v);
  }
  function l(b, T) {
    let v = s[b.id];
    v === void 0 && (y(b), v = h(b), s[b.id] = v, b.addEventListener("dispose", f));
    let C = T.program;
    n.updateUBOMapping(b, C);
    let x = t.render.frame;
    r[b.id] !== x && (m(b), r[b.id] = x);
  }
  function h(b) {
    let T = d();
    b.__bindingPointIndex = T;
    let v = i27.createBuffer(), C = b.__size, x = b.usage;
    return i27.bindBuffer(i27.UNIFORM_BUFFER, v), i27.bufferData(i27.UNIFORM_BUFFER, C, x), i27.bindBuffer(i27.UNIFORM_BUFFER, null), i27.bindBufferBase(i27.UNIFORM_BUFFER,
 T, v), v;
  }
  function d() {
    for (let b = 0; b < o; b++) if (a.indexOf(b) === -1) return a.push(b), b;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function m(b) {
    let T = s[b.id], v = b.uniforms, C = b.__cache;
    i27.bindBuffer(i27.UNIFORM_BUFFER, T);
    for (let x = 0, M = v.length; x < M; x++) {
      let u = Array.isArray(v[x]) ? v[x] : [v[x]];
      for (let S = 0, w = u.length; S < w; S++) {
        let A = u[S];
        if (g(A, x, S, C) === true) {
          let L = A.__offset, B = Array.isArray(A.value) ? A.value : [A.value], O = 0;
          for (let N = 0; N < B.length; N++) {
            let z = B[N], H = _(z);
            typeof z == "number" || typeof z == "boolean" ? (A.__data[0] = z, i27.bufferSubData(i27.UNIFORM_BUFFER, L + O, A.__data)) : z.isMatrix3 ? (A.__data[0] = z.elements[0],
 A.__data[1] = z.elements[1], A.__data[2] = z.elements[2], A.__data[3] = 0, A.__data[4] = z.elements[3], A.__data[5] = z.elements[4], A.__data[6] = z.elements[5],
 A.__data[7] = 0, A.__data[8] = z.elements[6], A.__data[9] = z.elements[7], A.__data[10] = z.elements[8], A.__data[11] = 0) : (z.toArray(A.__data,
 O), O += H.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i27.bufferSubData(i27.UNIFORM_BUFFER, L, A.__data);
        }
      }
    }
    i27.bindBuffer(i27.UNIFORM_BUFFER, null);
  }
  function g(b, T, v, C) {
    let x = b.value, M = T + "_" + v;
    if (C[M] === void 0) return typeof x == "number" || typeof x == "boolean" ? C[M] = x : C[M] = x.clone(), true;
    {
      let u = C[M];
      if (typeof x == "number" || typeof x == "boolean") {
        if (u !== x) return C[M] = x, true;
      } else if (u.equals(x) === false) return u.copy(x), true;
    }
    return false;
  }
  function y(b) {
    let T = b.uniforms, v = 0, C = 16;
    for (let M = 0, u = T.length; M < u; M++) {
      let S = Array.isArray(T[M]) ? T[M] : [T[M]];
      for (let w = 0, A = S.length; w < A; w++) {
        let L = S[w], B = Array.isArray(L.value) ? L.value : [L.value];
        for (let O = 0, N = B.length; O < N; O++) {
          let z = B[O], H = _(z), Z = v % C, lt = Z % H.boundary, ht = Z + lt;
          v += lt, ht !== 0 && C - ht < H.storage && (v += C - ht), L.__data = new Float32Array(H.storage / Float32Array.BYTES_PER_ELEMENT),
 L.__offset = v, v += H.storage;
        }
      }
    }
    let x = v % C;
    return x > 0 && (v += C - x), b.__size = v, b.__cache = {}, this;
  }
  function _(b) {
    let T = { boundary: 0, storage: 0 };
    return typeof b == "number" || typeof b == "boolean" ? (T.boundary = 4, T.storage = 4) : b.isVector2 ? (T.boundary = 8, T.storage = 8) : b.isVector3 || b.isColor ? (T.boundary = 16,
 T.storage = 12) : b.isVector4 ? (T.boundary = 16, T.storage = 16) : b.isMatrix3 ? (T.boundary = 48, T.storage = 48) : b.isMatrix4 ? (T.boundary = 64,
 T.storage = 64) : b.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",
 b), T;
  }
  function f(b) {
    let T = b.target;
    T.removeEventListener("dispose", f);
    let v = a.indexOf(T.__bindingPointIndex);
    a.splice(v, 1), i27.deleteBuffer(s[T.id]), delete s[T.id], delete r[T.id];
  }
  function p() {
    for (let b in s) i27.deleteBuffer(s[b]);
    a = [], s = {}, r = {};
  }
  return { bind: c, update: l, dispose: p };
}
var Lo = class {
  constructor(t = {}) {
    let { canvas: e = Nh(), context: n = null, depth: s = true, stencil: r = false, alpha: a = false, antialias: o = false, premultipliedAlpha: c = true,
 preserveDrawingBuffer: l = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: d = false, reversedDepthBuffer: m = false } = t;
    this.isWebGLRenderer = true;
    let g;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      g = n.getContextAttributes().alpha;
    } else g = a;
    let y = new Uint32Array(4), _ = new Int32Array(4), f = null, p = null, b = [], T = [];
    this.domElement = e, this.debug = { checkShaderErrors: true, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true,
 this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = Vn, this.toneMappingExposure = 1,
 this.transmissionResolutionScale = 1;
    let v = this, C = false;
    this._outputColorSpace = Fe;
    let x = 0, M = 0, u = null, S = -1, w = null, A = new de(), L = new de(), B = null, O = new Ht(0), N = 0, z = e.width, H = e.height, Z = 1,
 lt = null, ht = null, ut = new de(0, 0, z, H), dt = new de(0, 0, z, H), Pt = false, mt = new os(), Tt = false, V = false, P = new ge(), X = new k(),
 Q = new de(), et = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, W = false;
    function Y() {
      return u === null ? Z : 1;
    }
    let E = n;
    function G(I, $) {
      return e.getContext(I, $);
    }
    try {
      let I = { alpha: true, depth: s, stencil: r, antialias: o, premultipliedAlpha: c, preserveDrawingBuffer: l, powerPreference: h, failIfMajorPerformanceCaveat: d };
      if ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${"180"}`), e.addEventListener("webglcontextlost", Ct, false), e.addEventListener("webglcontextrestored",
 Nt, false), e.addEventListener("webglcontextcreationerror", Mt, false), E === null) {
        let $ = "webgl2";
        if (E = G($, I), E === null) throw G($) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (I) {
      throw console.error("THREE.WebGLRenderer: " + I.message), I;
    }
    let K, it, rt, xt, yt, At, Yt, $t, F, R, j, at, pt, ot, Gt, Et, Ot, zt, vt, Lt, Zt, Vt, It, ee;
    function q() {
      K = new G0(E), K.init(), Vt = new yg(E, K), it = new U0(E, K, t, Vt), rt = new gg(E, K), it.reversedDepthBuffer && m && rt.buffers.depth.setReversed(true),
 xt = new W0(E), yt = new ig(), At = new xg(E, K, rt, yt, it, Vt, xt), Yt = new N0(v), $t = new k0(v), F = new $d(E), It = new D0(E, F), R = new V0(E,
 F, xt, It), j = new q0(E, R, F, xt), vt = new X0(E, it, At), Et = new F0(yt), at = new ng(v, Yt, $t, K, it, It, Et), pt = new bg(v, yt), ot = new rg(),
 Gt = new ug(K), zt = new I0(v, Yt, $t, rt, j, g, c), Ot = new pg(v, j, it), ee = new Sg(E, xt, it, rt), Lt = new L0(E, K, xt), Zt = new H0(E,
 K, xt), xt.programs = at.programs, v.capabilities = it, v.extensions = K, v.properties = yt, v.renderLists = ot, v.shadowMap = Ot, v.state = rt,
 v.info = xt;
    }
    q();
    let wt = new pc(v, E);
    this.xr = wt, this.getContext = function() {
      return E;
    }, this.getContextAttributes = function() {
      return E.getContextAttributes();
    }, this.forceContextLoss = function() {
      let I = K.get("WEBGL_lose_context");
      I && I.loseContext();
    }, this.forceContextRestore = function() {
      let I = K.get("WEBGL_lose_context");
      I && I.restoreContext();
    }, this.getPixelRatio = function() {
      return Z;
    }, this.setPixelRatio = function(I) {
      I !== void 0 && (Z = I, this.setSize(z, H, false));
    }, this.getSize = function(I) {
      return I.set(z, H);
    }, this.setSize = function(I, $, nt = true) {
      if (wt.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      z = I, H = $, e.width = Math.floor(I * Z), e.height = Math.floor($ * Z), nt === true && (e.style.width = I + "px", e.style.height = $ + "px"),
 this.setViewport(0, 0, I, $);
    }, this.getDrawingBufferSize = function(I) {
      return I.set(z * Z, H * Z).floor();
    }, this.setDrawingBufferSize = function(I, $, nt) {
      z = I, H = $, Z = nt, e.width = Math.floor(I * nt), e.height = Math.floor($ * nt), this.setViewport(0, 0, I, $);
    }, this.getCurrentViewport = function(I) {
      return I.copy(A);
    }, this.getViewport = function(I) {
      return I.copy(ut);
    }, this.setViewport = function(I, $, nt, st) {
      I.isVector4 ? ut.set(I.x, I.y, I.z, I.w) : ut.set(I, $, nt, st), rt.viewport(A.copy(ut).multiplyScalar(Z).round());
    }, this.getScissor = function(I) {
      return I.copy(dt);
    }, this.setScissor = function(I, $, nt, st) {
      I.isVector4 ? dt.set(I.x, I.y, I.z, I.w) : dt.set(I, $, nt, st), rt.scissor(L.copy(dt).multiplyScalar(Z).round());
    }, this.getScissorTest = function() {
      return Pt;
    }, this.setScissorTest = function(I) {
      rt.setScissorTest(Pt = I);
    }, this.setOpaqueSort = function(I) {
      lt = I;
    }, this.setTransparentSort = function(I) {
      ht = I;
    }, this.getClearColor = function(I) {
      return I.copy(zt.getClearColor());
    }, this.setClearColor = function() {
      zt.setClearColor(...arguments);
    }, this.getClearAlpha = function() {
      return zt.getClearAlpha();
    }, this.setClearAlpha = function() {
      zt.setClearAlpha(...arguments);
    }, this.clear = function(I = true, $ = true, nt = true) {
      let st = 0;
      if (I) {
        let J = false;
        if (u !== null) {
          let St = u.texture.format;
          J = St === ja || St === Qa || St === Ka;
        }
        if (J) {
          let St = u.texture.type, Dt = St === Mn || St === oi || St === ds || St === fs || St === Za || St === $a, Bt = zt.getClearColor(),
 Ft = zt.getClearAlpha(), qt = Bt.r, Jt = Bt.g, Wt = Bt.b;
          Dt ? (y[0] = qt, y[1] = Jt, y[2] = Wt, y[3] = Ft, E.clearBufferuiv(E.COLOR, 0, y)) : (_[0] = qt, _[1] = Jt, _[2] = Wt, _[3] = Ft, E.clearBufferiv(E.COLOR,
 0, _));
        } else st |= E.COLOR_BUFFER_BIT;
      }
      $ && (st |= E.DEPTH_BUFFER_BIT), nt && (st |= E.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), E.clear(st);
    }, this.clearColor = function() {
      this.clear(true, false, false);
    }, this.clearDepth = function() {
      this.clear(false, true, false);
    }, this.clearStencil = function() {
      this.clear(false, false, true);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", Ct, false), e.removeEventListener("webglcontextrestored", Nt, false), e.removeEventListener("webglcontextcreationerror",
 Mt, false), zt.dispose(), ot.dispose(), Gt.dispose(), yt.dispose(), Yt.dispose(), $t.dispose(), j.dispose(), It.dispose(), ee.dispose(), at.dispose(),
 wt.dispose(), wt.removeEventListener("sessionstart", Sn), wt.removeEventListener("sessionend", Sc), di.stop();
    };
    function Ct(I) {
      I.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), C = true;
    }
    function Nt() {
      console.log("THREE.WebGLRenderer: Context Restored."), C = false;
      let I = xt.autoReset, $ = Ot.enabled, nt = Ot.autoUpdate, st = Ot.needsUpdate, J = Ot.type;
      q(), xt.autoReset = I, Ot.enabled = $, Ot.autoUpdate = nt, Ot.needsUpdate = st, Ot.type = J;
    }
    function Mt(I) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", I.statusMessage);
    }
    function ft(I) {
      let $ = I.target;
      $.removeEventListener("dispose", ft), kt($);
    }
    function kt(I) {
      Kt(I), yt.remove(I);
    }
    function Kt(I) {
      let $ = yt.get(I).programs;
      $ !== void 0 && ($.forEach(function(nt) {
        at.releaseProgram(nt);
      }), I.isShaderMaterial && at.releaseShaderCache(I));
    }
    this.renderBufferDirect = function(I, $, nt, st, J, St) {
      $ === null && ($ = et);
      let Dt = J.isMesh && J.matrixWorld.determinant() < 0, Bt = Bu(I, $, nt, st, J);
      rt.setMaterial(st, Dt);
      let Ft = nt.index, qt = 1;
      if (st.wireframe === true) {
        if (Ft = R.getWireframeAttribute(nt), Ft === void 0) return;
        qt = 2;
      }
      let Jt = nt.drawRange, Wt = nt.attributes.position, re = Jt.start * qt, fe = (Jt.start + Jt.count) * qt;
      St !== null && (re = Math.max(re, St.start * qt), fe = Math.min(fe, (St.start + St.count) * qt)), Ft !== null ? (re = Math.max(re, 0),
 fe = Math.min(fe, Ft.count)) : Wt != null && (re = Math.max(re, 0), fe = Math.min(fe, Wt.count));
      let Ee = fe - re;
      if (Ee < 0 || Ee === 1 / 0) return;
      It.setup(J, st, Bt, nt, Ft);
      let ye, me = Lt;
      if (Ft !== null && (ye = F.get(Ft), me = Zt, me.setIndex(ye)), J.isMesh) st.wireframe === true ? (rt.setLineWidth(st.wireframeLinewidth * Y()),
 me.setMode(E.LINES)) : me.setMode(E.TRIANGLES);
      else if (J.isLine) {
        let Xt = st.linewidth;
        Xt === void 0 && (Xt = 1), rt.setLineWidth(Xt * Y()), J.isLineSegments ? me.setMode(E.LINES) : J.isLineLoop ? me.setMode(E.LINE_LOOP) : me.setMode(E.LINE_STRIP);
      } else J.isPoints ? me.setMode(E.POINTS) : J.isSprite && me.setMode(E.TRIANGLES);
      if (J.isBatchedMesh) if (J._multiDrawInstances !== null) ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),
 me.renderMultiDrawInstances(J._multiDrawStarts, J._multiDrawCounts, J._multiDrawCount, J._multiDrawInstances);
      else if (K.get("WEBGL_multi_draw")) me.renderMultiDraw(J._multiDrawStarts, J._multiDrawCounts, J._multiDrawCount);
      else {
        let Xt = J._multiDrawStarts, Me = J._multiDrawCounts, ce = J._multiDrawCount, $e = Ft ? F.get(Ft).bytesPerElement : 1, ki = yt.get(st).currentProgram.getUniforms();
        for (let Je = 0; Je < ce; Je++) ki.setValue(E, "_gl_DrawID", Je), me.render(Xt[Je] / $e, Me[Je]);
      }
      else if (J.isInstancedMesh) me.renderInstances(re, Ee, J.count);
      else if (nt.isInstancedBufferGeometry) {
        let Xt = nt._maxInstanceCount !== void 0 ? nt._maxInstanceCount : 1 / 0, Me = Math.min(nt.instanceCount, Xt);
        me.renderInstances(re, Ee, Me);
      } else me.render(re, Ee);
    };
    function xe(I, $, nt) {
      I.transparent === true && I.side === Ut && I.forceSinglePass === false ? (I.side = Ne, I.needsUpdate = true, Ir(I, $, nt), I.side = Bn,
 I.needsUpdate = true, Ir(I, $, nt), I.side = Ut) : Ir(I, $, nt);
    }
    this.compile = function(I, $, nt = null) {
      nt === null && (nt = I), p = Gt.get(nt), p.init($), T.push(p), nt.traverseVisible(function(J) {
        J.isLight && J.layers.test($.layers) && (p.pushLight(J), J.castShadow && p.pushShadow(J));
      }), I !== nt && I.traverseVisible(function(J) {
        J.isLight && J.layers.test($.layers) && (p.pushLight(J), J.castShadow && p.pushShadow(J));
      }), p.setupLights();
      let st = /* @__PURE__ */ new Set();
      return I.traverse(function(J) {
        if (!(J.isMesh || J.isPoints || J.isLine || J.isSprite)) return;
        let St = J.material;
        if (St) if (Array.isArray(St)) for (let Dt = 0; Dt < St.length; Dt++) {
          let Bt = St[Dt];
          xe(Bt, nt, J), st.add(Bt);
        }
        else xe(St, nt, J), st.add(St);
      }), p = T.pop(), st;
    }, this.compileAsync = function(I, $, nt = null) {
      let st = this.compile(I, $, nt);
      return new Promise((J) => {
        function St() {
          if (st.forEach(function(Dt) {
            yt.get(Dt).currentProgram.isReady() && st.delete(Dt);
          }), st.size === 0) {
            J(I);
            return;
          }
          setTimeout(St, 10);
        }
        K.get("KHR_parallel_shader_compile") !== null ? St() : setTimeout(St, 10);
      });
    };
    let ue = null;
    function Pn(I) {
      ue && ue(I);
    }
    function Sn() {
      di.stop();
    }
    function Sc() {
      di.start();
    }
    let di = new fu();
    di.setAnimationLoop(Pn), typeof self < "u" && di.setContext(self), this.setAnimationLoop = function(I) {
      ue = I, wt.setAnimationLoop(I), I === null ? di.stop() : di.start();
    }, wt.addEventListener("sessionstart", Sn), wt.addEventListener("sessionend", Sc), this.render = function(I, $) {
      if ($ !== void 0 && $.isCamera !== true) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (C === true) return;
      if (I.matrixWorldAutoUpdate === true && I.updateMatrixWorld(), $.parent === null && $.matrixWorldAutoUpdate === true && $.updateMatrixWorld(),
 wt.enabled === true && wt.isPresenting === true && (wt.cameraAutoUpdate === true && wt.updateCamera($), $ = wt.getCamera()), I.isScene === true && I.onBeforeRender(v,
 I, $, u), p = Gt.get(I, T.length), p.init($), T.push(p), P.multiplyMatrices($.projectionMatrix, $.matrixWorldInverse), mt.setFromProjectionMatrix(P,
 gn, $.reversedDepth), V = this.localClippingEnabled, Tt = Et.init(this.clippingPlanes, V), f = ot.get(I, b.length), f.init(), b.push(f), wt.enabled === true && wt.isPresenting === true) {

        let St = v.xr.getDepthSensingMesh();
        St !== null && Xo(St, $, -1 / 0, v.sortObjects);
      }
      Xo(I, $, 0, v.sortObjects), f.finish(), v.sortObjects === true && f.sort(lt, ht), W = wt.enabled === false || wt.isPresenting === false || wt.hasDepthSensing() === false,
 W && zt.addToRenderList(f, I), this.info.render.frame++, Tt === true && Et.beginShadows();
      let nt = p.state.shadowsArray;
      Ot.render(nt, I, $), Tt === true && Et.endShadows(), this.info.autoReset === true && this.info.reset();
      let st = f.opaque, J = f.transmissive;
      if (p.setupLights(), $.isArrayCamera) {
        let St = $.cameras;
        if (J.length > 0) for (let Dt = 0, Bt = St.length; Dt < Bt; Dt++) {
          let Ft = St[Dt];
          wc(st, J, I, Ft);
        }
        W && zt.render(I);
        for (let Dt = 0, Bt = St.length; Dt < Bt; Dt++) {
          let Ft = St[Dt];
          Tc(f, I, Ft, Ft.viewport);
        }
      } else J.length > 0 && wc(st, J, I, $), W && zt.render(I), Tc(f, I, $);
      u !== null && M === 0 && (At.updateMultisampleRenderTarget(u), At.updateRenderTargetMipmap(u)), I.isScene === true && I.onAfterRender(v,
 I, $), It.resetDefaultState(), S = -1, w = null, T.pop(), T.length > 0 ? (p = T[T.length - 1], Tt === true && Et.setGlobalState(v.clippingPlanes,
 p.state.camera)) : p = null, b.pop(), b.length > 0 ? f = b[b.length - 1] : f = null;
    };
    function Xo(I, $, nt, st) {
      if (I.visible === false) return;
      if (I.layers.test($.layers)) {
        if (I.isGroup) nt = I.renderOrder;
        else if (I.isLOD) I.autoUpdate === true && I.update($);
        else if (I.isLight) p.pushLight(I), I.castShadow && p.pushShadow(I);
        else if (I.isSprite) {
          if (!I.frustumCulled || mt.intersectsSprite(I)) {
            st && Q.setFromMatrixPosition(I.matrixWorld).applyMatrix4(P);
            let Dt = j.update(I), Bt = I.material;
            Bt.visible && f.push(I, Dt, Bt, nt, Q.z, null);
          }
        } else if ((I.isMesh || I.isLine || I.isPoints) && (!I.frustumCulled || mt.intersectsObject(I))) {
          let Dt = j.update(I), Bt = I.material;
          if (st && (I.boundingSphere !== void 0 ? (I.boundingSphere === null && I.computeBoundingSphere(), Q.copy(I.boundingSphere.center)) : (Dt.boundingSphere === null && Dt.computeBoundingSphere(),
 Q.copy(Dt.boundingSphere.center)), Q.applyMatrix4(I.matrixWorld).applyMatrix4(P)), Array.isArray(Bt)) {
            let Ft = Dt.groups;
            for (let qt = 0, Jt = Ft.length; qt < Jt; qt++) {
              let Wt = Ft[qt], re = Bt[Wt.materialIndex];
              re && re.visible && f.push(I, Dt, re, nt, Q.z, Wt);
            }
          } else Bt.visible && f.push(I, Dt, Bt, nt, Q.z, null);
        }
      }
      let St = I.children;
      for (let Dt = 0, Bt = St.length; Dt < Bt; Dt++) Xo(St[Dt], $, nt, st);
    }
    function Tc(I, $, nt, st) {
      let J = I.opaque, St = I.transmissive, Dt = I.transparent;
      p.setupLightsView(nt), Tt === true && Et.setGlobalState(v.clippingPlanes, nt), st && rt.viewport(A.copy(st)), J.length > 0 && Pr(J, $,
 nt), St.length > 0 && Pr(St, $, nt), Dt.length > 0 && Pr(Dt, $, nt), rt.buffers.depth.setTest(true), rt.buffers.depth.setMask(true), rt.buffers.color.setMask(true),
 rt.setPolygonOffset(false);
    }
    function wc(I, $, nt, st) {
      if ((nt.isScene === true ? nt.overrideMaterial : null) !== null) return;
      p.state.transmissionRenderTarget[st.id] === void 0 && (p.state.transmissionRenderTarget[st.id] = new ze(1, 1, { generateMipmaps: true,
 type: K.has("EXT_color_buffer_half_float") || K.has("EXT_color_buffer_float") ? hn : Mn, minFilter: ai, samples: 4, stencilBuffer: r, resolveDepthBuffer: false,
 resolveStencilBuffer: false, colorSpace: ae.workingColorSpace }));
      let St = p.state.transmissionRenderTarget[st.id], Dt = st.viewport || A;
      St.setSize(Dt.z * v.transmissionResolutionScale, Dt.w * v.transmissionResolutionScale);
      let Bt = v.getRenderTarget(), Ft = v.getActiveCubeFace(), qt = v.getActiveMipmapLevel();
      v.setRenderTarget(St), v.getClearColor(O), N = v.getClearAlpha(), N < 1 && v.setClearColor(16777215, 0.5), v.clear(), W && zt.render(nt);
      let Jt = v.toneMapping;
      v.toneMapping = Vn;
      let Wt = st.viewport;
      if (st.viewport !== void 0 && (st.viewport = void 0), p.setupLightsView(st), Tt === true && Et.setGlobalState(v.clippingPlanes, st), Pr(I,
 nt, st), At.updateMultisampleRenderTarget(St), At.updateRenderTargetMipmap(St), K.has("WEBGL_multisampled_render_to_texture") === false) {
        let re = false;
        for (let fe = 0, Ee = $.length; fe < Ee; fe++) {
          let ye = $[fe], me = ye.object, Xt = ye.geometry, Me = ye.material, ce = ye.group;
          if (Me.side === Ut && me.layers.test(st.layers)) {
            let $e = Me.side;
            Me.side = Ne, Me.needsUpdate = true, Ec(me, nt, st, Xt, Me, ce), Me.side = $e, Me.needsUpdate = true, re = true;
          }
        }
        re === true && (At.updateMultisampleRenderTarget(St), At.updateRenderTargetMipmap(St));
      }
      v.setRenderTarget(Bt, Ft, qt), v.setClearColor(O, N), Wt !== void 0 && (st.viewport = Wt), v.toneMapping = Jt;
    }
    function Pr(I, $, nt) {
      let st = $.isScene === true ? $.overrideMaterial : null;
      for (let J = 0, St = I.length; J < St; J++) {
        let Dt = I[J], Bt = Dt.object, Ft = Dt.geometry, qt = Dt.group, Jt = Dt.material;
        Jt.allowOverride === true && st !== null && (Jt = st), Bt.layers.test(nt.layers) && Ec(Bt, $, nt, Ft, Jt, qt);
      }
    }
    function Ec(I, $, nt, st, J, St) {
      I.onBeforeRender(v, $, nt, st, J, St), I.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse, I.matrixWorld), I.normalMatrix.getNormalMatrix(I.modelViewMatrix),
 J.onBeforeRender(v, $, nt, st, I, St), J.transparent === true && J.side === Ut && J.forceSinglePass === false ? (J.side = Ne, J.needsUpdate = true,
 v.renderBufferDirect(nt, $, st, J, I, St), J.side = Bn, J.needsUpdate = true, v.renderBufferDirect(nt, $, st, J, I, St), J.side = Ut) : v.renderBufferDirect(nt,
 $, st, J, I, St), I.onAfterRender(v, $, nt, st, J, St);
    }
    function Ir(I, $, nt) {
      $.isScene !== true && ($ = et);
      let st = yt.get(I), J = p.state.lights, St = p.state.shadowsArray, Dt = J.state.version, Bt = at.getParameters(I, J.state, St, $, nt),
 Ft = at.getProgramCacheKey(Bt), qt = st.programs;
      st.environment = I.isMeshStandardMaterial ? $.environment : null, st.fog = $.fog, st.envMap = (I.isMeshStandardMaterial ? $t : Yt).get(I.envMap || st.environment),
 st.envMapRotation = st.environment !== null && I.envMap === null ? $.environmentRotation : I.envMapRotation, qt === void 0 && (I.addEventListener("dispose",
 ft), qt = /* @__PURE__ */ new Map(), st.programs = qt);
      let Jt = qt.get(Ft);
      if (Jt !== void 0) {
        if (st.currentProgram === Jt && st.lightsStateVersion === Dt) return Cc(I, Bt), Jt;
      } else Bt.uniforms = at.getUniforms(I), I.onBeforeCompile(Bt, v), Jt = at.acquireProgram(Bt, Ft), qt.set(Ft, Jt), st.uniforms = Bt.uniforms;
      let Wt = st.uniforms;
      return (!I.isShaderMaterial && !I.isRawShaderMaterial || I.clipping === true) && (Wt.clippingPlanes = Et.uniform), Cc(I, Bt), st.needsLights = zu(I),
 st.lightsStateVersion = Dt, st.needsLights && (Wt.ambientLightColor.value = J.state.ambient, Wt.lightProbe.value = J.state.probe, Wt.directionalLights.value = J.state.directional,
 Wt.directionalLightShadows.value = J.state.directionalShadow, Wt.spotLights.value = J.state.spot, Wt.spotLightShadows.value = J.state.spotShadow,
 Wt.rectAreaLights.value = J.state.rectArea, Wt.ltc_1.value = J.state.rectAreaLTC1, Wt.ltc_2.value = J.state.rectAreaLTC2, Wt.pointLights.value = J.state.point,
 Wt.pointLightShadows.value = J.state.pointShadow, Wt.hemisphereLights.value = J.state.hemi, Wt.directionalShadowMap.value = J.state.directionalShadowMap,
 Wt.directionalShadowMatrix.value = J.state.directionalShadowMatrix, Wt.spotShadowMap.value = J.state.spotShadowMap, Wt.spotLightMatrix.value = J.state.spotLightMatrix,
 Wt.spotLightMap.value = J.state.spotLightMap, Wt.pointShadowMap.value = J.state.pointShadowMap, Wt.pointShadowMatrix.value = J.state.pointShadowMatrix),
 st.currentProgram = Jt, st.uniformsList = null, Jt;
    }
    function Ac(I) {
      if (I.uniformsList === null) {
        let $ = I.currentProgram.getUniforms();
        I.uniformsList = _s.seqWithValue($.seq, I.uniforms);
      }
      return I.uniformsList;
    }
    function Cc(I, $) {
      let nt = yt.get(I);
      nt.outputColorSpace = $.outputColorSpace, nt.batching = $.batching, nt.batchingColor = $.batchingColor, nt.instancing = $.instancing, nt.instancingColor = $.instancingColor,
 nt.instancingMorph = $.instancingMorph, nt.skinning = $.skinning, nt.morphTargets = $.morphTargets, nt.morphNormals = $.morphNormals, nt.morphColors = $.morphColors,
 nt.morphTargetsCount = $.morphTargetsCount, nt.numClippingPlanes = $.numClippingPlanes, nt.numIntersection = $.numClipIntersection, nt.vertexAlphas = $.vertexAlphas,
 nt.vertexTangents = $.vertexTangents, nt.toneMapping = $.toneMapping;
    }
    function Bu(I, $, nt, st, J) {
      $.isScene !== true && ($ = et), At.resetTextureUnits();
      let St = $.fog, Dt = st.isMeshStandardMaterial ? $.environment : null, Bt = u === null ? v.outputColorSpace : u.isXRRenderTarget === true ? u.texture.colorSpace : bi,
 Ft = (st.isMeshStandardMaterial ? $t : Yt).get(st.envMap || Dt), qt = st.vertexColors === true && !!nt.attributes.color && nt.attributes.color.itemSize === 4,
 Jt = !!nt.attributes.tangent && (!!st.normalMap || st.anisotropy > 0), Wt = !!nt.morphAttributes.position, re = !!nt.morphAttributes.normal,
 fe = !!nt.morphAttributes.color, Ee = Vn;
      st.toneMapped && (u === null || u.isXRRenderTarget === true) && (Ee = v.toneMapping);
      let ye = nt.morphAttributes.position || nt.morphAttributes.normal || nt.morphAttributes.color, me = ye !== void 0 ? ye.length : 0, Xt = yt.get(st),
 Me = p.state.lights;
      if (Tt === true && (V === true || I !== w)) {
        let Ve = I === w && st.id === S;
        Et.setState(st, I, Ve);
      }
      let ce = false;
      st.version === Xt.__version ? (Xt.needsLights && Xt.lightsStateVersion !== Me.state.version || Xt.outputColorSpace !== Bt || J.isBatchedMesh && Xt.batching === false || !J.isBatchedMesh && Xt.batching === true || J.isBatchedMesh && Xt.batchingColor === true && J.colorTexture === null || J.isBatchedMesh && Xt.batchingColor === false && J.colorTexture !== null || J.isInstancedMesh && Xt.instancing === false || !J.isInstancedMesh && Xt.instancing === true || J.isSkinnedMesh && Xt.skinning === false || !J.isSkinnedMesh && Xt.skinning === true || J.isInstancedMesh && Xt.instancingColor === true && J.instanceColor === null || J.isInstancedMesh && Xt.instancingColor === false && J.instanceColor !== null || J.isInstancedMesh && Xt.instancingMorph === true && J.morphTexture === null || J.isInstancedMesh && Xt.instancingMorph === false && J.morphTexture !== null || Xt.envMap !== Ft || st.fog === true && Xt.fog !== St || Xt.numClippingPlanes !== void 0 && (Xt.numClippingPlanes !== Et.numPlanes || Xt.numIntersection !== Et.numIntersection) || Xt.vertexAlphas !== qt || Xt.vertexTangents !== Jt || Xt.morphTargets !== Wt || Xt.morphNormals !== re || Xt.morphColors !== fe || Xt.toneMapping !== Ee || Xt.morphTargetsCount !== me) && (ce = true) : (ce = true,
 Xt.__version = st.version);
      let $e = Xt.currentProgram;
      ce === true && ($e = Ir(st, $, J));
      let ki = false, Je = false, Rs = false, be = $e.getUniforms(), rn = Xt.uniforms;
      if (rt.useProgram($e.program) && (ki = true, Je = true, Rs = true), st.id !== S && (S = st.id, Je = true), ki || w !== I) {
        rt.buffers.depth.getReversed() && I.reversedDepth !== true && (I._reversedDepth = true, I.updateProjectionMatrix()), be.setValue(E, "projectionMatrix",
 I.projectionMatrix), be.setValue(E, "viewMatrix", I.matrixWorldInverse);
        let We = be.map.cameraPosition;
        We !== void 0 && We.setValue(E, X.setFromMatrixPosition(I.matrixWorld)), it.logarithmicDepthBuffer && be.setValue(E, "logDepthBufFC",
 2 / (Math.log(I.far + 1) / Math.LN2)), (st.isMeshPhongMaterial || st.isMeshToonMaterial || st.isMeshLambertMaterial || st.isMeshBasicMaterial || st.isMeshStandardMaterial || st.isShaderMaterial) && be.setValue(E,
 "isOrthographic", I.isOrthographicCamera === true), w !== I && (w = I, Je = true, Rs = true);
      }
      if (J.isSkinnedMesh) {
        be.setOptional(E, J, "bindMatrix"), be.setOptional(E, J, "bindMatrixInverse");
        let Ve = J.skeleton;
        Ve && (Ve.boneTexture === null && Ve.computeBoneTexture(), be.setValue(E, "boneTexture", Ve.boneTexture, At));
      }
      J.isBatchedMesh && (be.setOptional(E, J, "batchingTexture"), be.setValue(E, "batchingTexture", J._matricesTexture, At), be.setOptional(E,
 J, "batchingIdTexture"), be.setValue(E, "batchingIdTexture", J._indirectTexture, At), be.setOptional(E, J, "batchingColorTexture"), J._colorsTexture !== null && be.setValue(E,
 "batchingColorTexture", J._colorsTexture, At));
      let an = nt.morphAttributes;
      if ((an.position !== void 0 || an.normal !== void 0 || an.color !== void 0) && vt.update(J, nt, $e), (Je || Xt.receiveShadow !== J.receiveShadow) && (Xt.receiveShadow = J.receiveShadow,
 be.setValue(E, "receiveShadow", J.receiveShadow)), st.isMeshGouraudMaterial && st.envMap !== null && (rn.envMap.value = Ft, rn.flipEnvMap.value = Ft.isCubeTexture && Ft.isRenderTargetTexture === false ? -1 : 1),
 st.isMeshStandardMaterial && st.envMap === null && $.environment !== null && (rn.envMapIntensity.value = $.environmentIntensity), Je && (be.setValue(E,
 "toneMappingExposure", v.toneMappingExposure), Xt.needsLights && Ou(rn, Rs), St && st.fog === true && pt.refreshFogUniforms(rn, St), pt.refreshMaterialUniforms(rn,
 st, Z, H, p.state.transmissionRenderTarget[I.id]), _s.upload(E, Ac(Xt), rn, At)), st.isShaderMaterial && st.uniformsNeedUpdate === true && (_s.upload(E,
 Ac(Xt), rn, At), st.uniformsNeedUpdate = false), st.isSpriteMaterial && be.setValue(E, "center", J.center), be.setValue(E, "modelViewMatrix",
 J.modelViewMatrix), be.setValue(E, "normalMatrix", J.normalMatrix), be.setValue(E, "modelMatrix", J.matrixWorld), st.isShaderMaterial || st.isRawShaderMaterial) {

        let Ve = st.uniformsGroups;
        for (let We = 0, qo = Ve.length; We < qo; We++) {
          let fi = Ve[We];
          ee.update(fi, $e), ee.bind(fi, $e);
        }
      }
      return $e;
    }
    function Ou(I, $) {
      I.ambientLightColor.needsUpdate = $, I.lightProbe.needsUpdate = $, I.directionalLights.needsUpdate = $, I.directionalLightShadows.needsUpdate = $,
 I.pointLights.needsUpdate = $, I.pointLightShadows.needsUpdate = $, I.spotLights.needsUpdate = $, I.spotLightShadows.needsUpdate = $, I.rectAreaLights.needsUpdate = $,
 I.hemisphereLights.needsUpdate = $;
    }
    function zu(I) {
      return I.isMeshLambertMaterial || I.isMeshToonMaterial || I.isMeshPhongMaterial || I.isMeshStandardMaterial || I.isShadowMaterial || I.isShaderMaterial && I.lights === true;
    }
    this.getActiveCubeFace = function() {
      return x;
    }, this.getActiveMipmapLevel = function() {
      return M;
    }, this.getRenderTarget = function() {
      return u;
    }, this.setRenderTargetTextures = function(I, $, nt) {
      let st = yt.get(I);
      st.__autoAllocateDepthBuffer = I.resolveDepthBuffer === false, st.__autoAllocateDepthBuffer === false && (st.__useRenderToTexture = false),
 yt.get(I.texture).__webglTexture = $, yt.get(I.depthTexture).__webglTexture = st.__autoAllocateDepthBuffer ? void 0 : nt, st.__hasExternalTextures = true;
    }, this.setRenderTargetFramebuffer = function(I, $) {
      let nt = yt.get(I);
      nt.__webglFramebuffer = $, nt.__useDefaultFramebuffer = $ === void 0;
    };
    let ku = E.createFramebuffer();
    this.setRenderTarget = function(I, $ = 0, nt = 0) {
      u = I, x = $, M = nt;
      let st = true, J = null, St = false, Dt = false;
      if (I) {
        let Ft = yt.get(I);
        if (Ft.__useDefaultFramebuffer !== void 0) rt.bindFramebuffer(E.FRAMEBUFFER, null), st = false;
        else if (Ft.__webglFramebuffer === void 0) At.setupRenderTarget(I);
        else if (Ft.__hasExternalTextures) At.rebindTextures(I, yt.get(I.texture).__webglTexture, yt.get(I.depthTexture).__webglTexture);
        else if (I.depthBuffer) {
          let Wt = I.depthTexture;
          if (Ft.__boundDepthTexture !== Wt) {
            if (Wt !== null && yt.has(Wt) && (I.width !== Wt.image.width || I.height !== Wt.image.height)) throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            At.setupDepthRenderbuffer(I);
          }
        }
        let qt = I.texture;
        (qt.isData3DTexture || qt.isDataArrayTexture || qt.isCompressedArrayTexture) && (Dt = true);
        let Jt = yt.get(I).__webglFramebuffer;
        I.isWebGLCubeRenderTarget ? (Array.isArray(Jt[$]) ? J = Jt[$][nt] : J = Jt[$], St = true) : I.samples > 0 && At.useMultisampledRTT(I) === false ? J = yt.get(I).__webglMultisampledFramebuffer : Array.isArray(Jt) ? J = Jt[nt] : J = Jt,
 A.copy(I.viewport), L.copy(I.scissor), B = I.scissorTest;
      } else A.copy(ut).multiplyScalar(Z).floor(), L.copy(dt).multiplyScalar(Z).floor(), B = Pt;
      if (nt !== 0 && (J = ku), rt.bindFramebuffer(E.FRAMEBUFFER, J) && st && rt.drawBuffers(I, J), rt.viewport(A), rt.scissor(L), rt.setScissorTest(B),
 St) {
        let Ft = yt.get(I.texture);
        E.framebufferTexture2D(E.FRAMEBUFFER, E.COLOR_ATTACHMENT0, E.TEXTURE_CUBE_MAP_POSITIVE_X + $, Ft.__webglTexture, nt);
      } else if (Dt) {
        let Ft = $;
        for (let qt = 0; qt < I.textures.length; qt++) {
          let Jt = yt.get(I.textures[qt]);
          E.framebufferTextureLayer(E.FRAMEBUFFER, E.COLOR_ATTACHMENT0 + qt, Jt.__webglTexture, nt, Ft);
        }
      } else if (I !== null && nt !== 0) {
        let Ft = yt.get(I.texture);
        E.framebufferTexture2D(E.FRAMEBUFFER, E.COLOR_ATTACHMENT0, E.TEXTURE_2D, Ft.__webglTexture, nt);
      }
      S = -1;
    }, this.readRenderTargetPixels = function(I, $, nt, st, J, St, Dt, Bt = 0) {
      if (!(I && I.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Ft = yt.get(I).__webglFramebuffer;
      if (I.isWebGLCubeRenderTarget && Dt !== void 0 && (Ft = Ft[Dt]), Ft) {
        rt.bindFramebuffer(E.FRAMEBUFFER, Ft);
        try {
          let qt = I.textures[Bt], Jt = qt.format, Wt = qt.type;
          if (!it.textureFormatReadable(Jt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!it.textureTypeReadable(Wt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          $ >= 0 && $ <= I.width - st && nt >= 0 && nt <= I.height - J && (I.textures.length > 1 && E.readBuffer(E.COLOR_ATTACHMENT0 + Bt), E.readPixels($,
 nt, st, J, Vt.convert(Jt), Vt.convert(Wt), St));
        } finally {
          let qt = u !== null ? yt.get(u).__webglFramebuffer : null;
          rt.bindFramebuffer(E.FRAMEBUFFER, qt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(I, $, nt, st, J, St, Dt, Bt = 0) {
      if (!(I && I.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let Ft = yt.get(I).__webglFramebuffer;
      if (I.isWebGLCubeRenderTarget && Dt !== void 0 && (Ft = Ft[Dt]), Ft) if ($ >= 0 && $ <= I.width - st && nt >= 0 && nt <= I.height - J) {

        rt.bindFramebuffer(E.FRAMEBUFFER, Ft);
        let qt = I.textures[Bt], Jt = qt.format, Wt = qt.type;
        if (!it.textureFormatReadable(Jt)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!it.textureTypeReadable(Wt)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        let re = E.createBuffer();
        E.bindBuffer(E.PIXEL_PACK_BUFFER, re), E.bufferData(E.PIXEL_PACK_BUFFER, St.byteLength, E.STREAM_READ), I.textures.length > 1 && E.readBuffer(E.COLOR_ATTACHMENT0 + Bt),
 E.readPixels($, nt, st, J, Vt.convert(Jt), Vt.convert(Wt), 0);
        let fe = u !== null ? yt.get(u).__webglFramebuffer : null;
        rt.bindFramebuffer(E.FRAMEBUFFER, fe);
        let Ee = E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE, 0);
        return E.flush(), await Bh(E, Ee, 4), E.bindBuffer(E.PIXEL_PACK_BUFFER, re), E.getBufferSubData(E.PIXEL_PACK_BUFFER, 0, St), E.deleteBuffer(re),
 E.deleteSync(Ee), St;
      } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
    }, this.copyFramebufferToTexture = function(I, $ = null, nt = 0) {
      let st = Math.pow(2, -nt), J = Math.floor(I.image.width * st), St = Math.floor(I.image.height * st), Dt = $ !== null ? $.x : 0, Bt = $ !== null ? $.y : 0;
      At.setTexture2D(I, 0), E.copyTexSubImage2D(E.TEXTURE_2D, nt, 0, 0, Dt, Bt, J, St), rt.unbindTexture();
    };
    let Gu = E.createFramebuffer(), Vu = E.createFramebuffer();
    this.copyTextureToTexture = function(I, $, nt = null, st = null, J = 0, St = null) {
      St === null && (J !== 0 ? (ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),
 St = J, J = 0) : St = 0);
      let Dt, Bt, Ft, qt, Jt, Wt, re, fe, Ee, ye = I.isCompressedTexture ? I.mipmaps[St] : I.image;
      if (nt !== null) Dt = nt.max.x - nt.min.x, Bt = nt.max.y - nt.min.y, Ft = nt.isBox3 ? nt.max.z - nt.min.z : 1, qt = nt.min.x, Jt = nt.min.y,
 Wt = nt.isBox3 ? nt.min.z : 0;
      else {
        let an = Math.pow(2, -J);
        Dt = Math.floor(ye.width * an), Bt = Math.floor(ye.height * an), I.isDataArrayTexture ? Ft = ye.depth : I.isData3DTexture ? Ft = Math.floor(ye.depth * an) : Ft = 1,
 qt = 0, Jt = 0, Wt = 0;
      }
      st !== null ? (re = st.x, fe = st.y, Ee = st.z) : (re = 0, fe = 0, Ee = 0);
      let me = Vt.convert($.format), Xt = Vt.convert($.type), Me;
      $.isData3DTexture ? (At.setTexture3D($, 0), Me = E.TEXTURE_3D) : $.isDataArrayTexture || $.isCompressedArrayTexture ? (At.setTexture2DArray($,
 0), Me = E.TEXTURE_2D_ARRAY) : (At.setTexture2D($, 0), Me = E.TEXTURE_2D), E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL, $.flipY), E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,
 $.premultiplyAlpha), E.pixelStorei(E.UNPACK_ALIGNMENT, $.unpackAlignment);
      let ce = E.getParameter(E.UNPACK_ROW_LENGTH), $e = E.getParameter(E.UNPACK_IMAGE_HEIGHT), ki = E.getParameter(E.UNPACK_SKIP_PIXELS), Je = E.getParameter(E.UNPACK_SKIP_ROWS),
 Rs = E.getParameter(E.UNPACK_SKIP_IMAGES);
      E.pixelStorei(E.UNPACK_ROW_LENGTH, ye.width), E.pixelStorei(E.UNPACK_IMAGE_HEIGHT, ye.height), E.pixelStorei(E.UNPACK_SKIP_PIXELS, qt),
 E.pixelStorei(E.UNPACK_SKIP_ROWS, Jt), E.pixelStorei(E.UNPACK_SKIP_IMAGES, Wt);
      let be = I.isDataArrayTexture || I.isData3DTexture, rn = $.isDataArrayTexture || $.isData3DTexture;
      if (I.isDepthTexture) {
        let an = yt.get(I), Ve = yt.get($), We = yt.get(an.__renderTarget), qo = yt.get(Ve.__renderTarget);
        rt.bindFramebuffer(E.READ_FRAMEBUFFER, We.__webglFramebuffer), rt.bindFramebuffer(E.DRAW_FRAMEBUFFER, qo.__webglFramebuffer);
        for (let fi = 0; fi < Ft; fi++) be && (E.framebufferTextureLayer(E.READ_FRAMEBUFFER, E.COLOR_ATTACHMENT0, yt.get(I).__webglTexture, J,
 Wt + fi), E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER, E.COLOR_ATTACHMENT0, yt.get($).__webglTexture, St, Ee + fi)), E.blitFramebuffer(qt,
 Jt, Dt, Bt, re, fe, Dt, Bt, E.DEPTH_BUFFER_BIT, E.NEAREST);
        rt.bindFramebuffer(E.READ_FRAMEBUFFER, null), rt.bindFramebuffer(E.DRAW_FRAMEBUFFER, null);
      } else if (J !== 0 || I.isRenderTargetTexture || yt.has(I)) {
        let an = yt.get(I), Ve = yt.get($);
        rt.bindFramebuffer(E.READ_FRAMEBUFFER, Gu), rt.bindFramebuffer(E.DRAW_FRAMEBUFFER, Vu);
        for (let We = 0; We < Ft; We++) be ? E.framebufferTextureLayer(E.READ_FRAMEBUFFER, E.COLOR_ATTACHMENT0, an.__webglTexture, J, Wt + We) : E.framebufferTexture2D(E.READ_FRAMEBUFFER,
 E.COLOR_ATTACHMENT0, E.TEXTURE_2D, an.__webglTexture, J), rn ? E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER, E.COLOR_ATTACHMENT0, Ve.__webglTexture,
 St, Ee + We) : E.framebufferTexture2D(E.DRAW_FRAMEBUFFER, E.COLOR_ATTACHMENT0, E.TEXTURE_2D, Ve.__webglTexture, St), J !== 0 ? E.blitFramebuffer(qt,
 Jt, Dt, Bt, re, fe, Dt, Bt, E.COLOR_BUFFER_BIT, E.NEAREST) : rn ? E.copyTexSubImage3D(Me, St, re, fe, Ee + We, qt, Jt, Dt, Bt) : E.copyTexSubImage2D(Me,
 St, re, fe, qt, Jt, Dt, Bt);
        rt.bindFramebuffer(E.READ_FRAMEBUFFER, null), rt.bindFramebuffer(E.DRAW_FRAMEBUFFER, null);
      } else rn ? I.isDataTexture || I.isData3DTexture ? E.texSubImage3D(Me, St, re, fe, Ee, Dt, Bt, Ft, me, Xt, ye.data) : $.isCompressedArrayTexture ? E.compressedTexSubImage3D(Me,
 St, re, fe, Ee, Dt, Bt, Ft, me, ye.data) : E.texSubImage3D(Me, St, re, fe, Ee, Dt, Bt, Ft, me, Xt, ye) : I.isDataTexture ? E.texSubImage2D(E.TEXTURE_2D,
 St, re, fe, Dt, Bt, me, Xt, ye.data) : I.isCompressedTexture ? E.compressedTexSubImage2D(E.TEXTURE_2D, St, re, fe, ye.width, ye.height, me,
 ye.data) : E.texSubImage2D(E.TEXTURE_2D, St, re, fe, Dt, Bt, me, Xt, ye);
      E.pixelStorei(E.UNPACK_ROW_LENGTH, ce), E.pixelStorei(E.UNPACK_IMAGE_HEIGHT, $e), E.pixelStorei(E.UNPACK_SKIP_PIXELS, ki), E.pixelStorei(E.UNPACK_SKIP_ROWS,
 Je), E.pixelStorei(E.UNPACK_SKIP_IMAGES, Rs), St === 0 && $.generateMipmaps && E.generateMipmap(Me), rt.unbindTexture();
    }, this.initRenderTarget = function(I) {
      yt.get(I).__webglFramebuffer === void 0 && At.setupRenderTarget(I);
    }, this.initTexture = function(I) {
      I.isCubeTexture ? At.setTextureCube(I, 0) : I.isData3DTexture ? At.setTexture3D(I, 0) : I.isDataArrayTexture || I.isCompressedArrayTexture ? At.setTexture2DArray(I,
 0) : At.setTexture2D(I, 0), rt.unbindTexture();
    }, this.resetState = function() {
      x = 0, M = 0, u = null, rt.reset(), It.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return gn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    let e = this.getContext();
    e.drawingBufferColorSpace = ae._getDrawingBufferColorSpace(t), e.unpackColorSpace = ae._getUnpackColorSpace();
  }
};
var bs = { name: "CopyShader", uniforms: { tDiffuse: { value: null }, opacity: { value: 1 } }, vertexShader: `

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
var sn = class {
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
}, Tg = new Ai(-1, 1, 1, -1, 0, 1), gc = class extends Ue {
  constructor() {
    super(), this.setAttribute("position", new oe([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new oe([0, 2, 0, 0, 2, 0], 2));
  }
}, wg = new gc(), li = class {
  constructor(t) {
    this._mesh = new tt(wg, t);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(t) {
    t.render(this._mesh, Tg);
  }
  get material() {
    return this._mesh.material;
  }
  set material(t) {
    this._mesh.material = t;
  }
};
var Ss = class extends sn {
  constructor(t, e = "tDiffuse") {
    super(), this.textureID = e, this.uniforms = null, this.material = null, t instanceof Ce ? (this.uniforms = t.uniforms, this.material = t) : t && (this.uniforms = Wn.clone(t.uniforms),
 this.material = new Ce({ name: t.name !== void 0 ? t.name : "unspecified", defines: Object.assign({}, t.defines), uniforms: this.uniforms, vertexShader: t.vertexShader,
 fragmentShader: t.fragmentShader })), this._fsQuad = new li(this.material);
  }
  render(t, e, n) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this._fsQuad.material = this.material, this.renderToScreen ? (t.setRenderTarget(null),
 this._fsQuad.render(t)) : (t.setRenderTarget(e), this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this._fsQuad.render(t));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
};
var wr = class extends sn {
  constructor(t, e) {
    super(), this.scene = t, this.camera = e, this.clear = true, this.needsSwap = false, this.inverse = false;
  }
  render(t, e, n) {
    let s = t.getContext(), r = t.state;
    r.buffers.color.setMask(false), r.buffers.depth.setMask(false), r.buffers.color.setLocked(true), r.buffers.depth.setLocked(true);
    let a, o;
    this.inverse ? (a = 0, o = 1) : (a = 1, o = 0), r.buffers.stencil.setTest(true), r.buffers.stencil.setOp(s.REPLACE, s.REPLACE, s.REPLACE),
 r.buffers.stencil.setFunc(s.ALWAYS, a, 4294967295), r.buffers.stencil.setClear(o), r.buffers.stencil.setLocked(true), t.setRenderTarget(n),
 this.clear && t.clear(), t.render(this.scene, this.camera), t.setRenderTarget(e), this.clear && t.clear(), t.render(this.scene, this.camera),
 r.buffers.color.setLocked(false), r.buffers.depth.setLocked(false), r.buffers.color.setMask(true), r.buffers.depth.setMask(true), r.buffers.stencil.setLocked(false),
 r.buffers.stencil.setFunc(s.EQUAL, 1, 4294967295), r.buffers.stencil.setOp(s.KEEP, s.KEEP, s.KEEP), r.buffers.stencil.setLocked(true);
  }
}, No = class extends sn {
  constructor() {
    super(), this.needsSwap = false;
  }
  render(t) {
    t.state.buffers.stencil.setLocked(false), t.state.buffers.stencil.setTest(false);
  }
};
var Bo = class {
  constructor(t, e) {
    if (this.renderer = t, this._pixelRatio = t.getPixelRatio(), e === void 0) {
      let n = t.getSize(new ct());
      this._width = n.width, this._height = n.height, e = new ze(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: hn }),
 e.texture.name = "EffectComposer.rt1";
    } else this._width = e.width, this._height = e.height;
    this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1,
 this.readBuffer = this.renderTarget2, this.renderToScreen = true, this.passes = [], this.copyPass = new Ss(bs), this.copyPass.material.blending = vn,
 this.clock = new gr();
  }
  swapBuffers() {
    let t = this.readBuffer;
    this.readBuffer = this.writeBuffer, this.writeBuffer = t;
  }
  addPass(t) {
    this.passes.push(t), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  insertPass(t, e) {
    this.passes.splice(e, 0, t), t.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  removePass(t) {
    let e = this.passes.indexOf(t);
    e !== -1 && this.passes.splice(e, 1);
  }
  isLastEnabledPass(t) {
    for (let e = t + 1; e < this.passes.length; e++) if (this.passes[e].enabled) return false;
    return true;
  }
  render(t) {
    t === void 0 && (t = this.clock.getDelta());
    let e = this.renderer.getRenderTarget(), n = false;
    for (let s = 0, r = this.passes.length; s < r; s++) {
      let a = this.passes[s];
      if (a.enabled !== false) {
        if (a.renderToScreen = this.renderToScreen && this.isLastEnabledPass(s), a.render(this.renderer, this.writeBuffer, this.readBuffer, t,
 n), a.needsSwap) {
          if (n) {
            let o = this.renderer.getContext(), c = this.renderer.state.buffers.stencil;
            c.setFunc(o.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, t), c.setFunc(o.EQUAL,
 1, 4294967295);
          }
          this.swapBuffers();
        }
        wr !== void 0 && (a instanceof wr ? n = true : a instanceof No && (n = false));
      }
    }
    this.renderer.setRenderTarget(e);
  }
  reset(t) {
    if (t === void 0) {
      let e = this.renderer.getSize(new ct());
      this._pixelRatio = this.renderer.getPixelRatio(), this._width = e.width, this._height = e.height, t = this.renderTarget1.clone(), t.setSize(this._width * this._pixelRatio,
 this._height * this._pixelRatio);
    }
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.writeBuffer = this.renderTarget1,
 this.readBuffer = this.renderTarget2;
  }
  setSize(t, e) {
    this._width = t, this._height = e;
    let n = this._width * this._pixelRatio, s = this._height * this._pixelRatio;
    this.renderTarget1.setSize(n, s), this.renderTarget2.setSize(n, s);
    for (let r = 0; r < this.passes.length; r++) this.passes[r].setSize(n, s);
  }
  setPixelRatio(t) {
    this._pixelRatio = t, this.setSize(this._width, this._height);
  }
  dispose() {
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
  }
};
var Oo = class extends sn {
  constructor(t, e, n = null, s = null, r = null) {
    super(), this.scene = t, this.camera = e, this.overrideMaterial = n, this.clearColor = s, this.clearAlpha = r, this.clear = true, this.clearDepth = false,
 this.needsSwap = false, this._oldClearColor = new Ht();
  }
  render(t, e, n) {
    let s = t.autoClear;
    t.autoClear = false;
    let r, a;
    this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (t.getClearColor(this._oldClearColor),
 t.setClearColor(this.clearColor, t.getClearAlpha())), this.clearAlpha !== null && (r = t.getClearAlpha(), t.setClearAlpha(this.clearAlpha)),
 this.clearDepth == true && t.clearDepth(), t.setRenderTarget(this.renderToScreen ? null : n), this.clear === true && t.clear(t.autoClearColor,
 t.autoClearDepth, t.autoClearStencil), t.render(this.scene, this.camera), this.clearColor !== null && t.setClearColor(this._oldClearColor),
 this.clearAlpha !== null && t.setClearAlpha(r), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), t.autoClear = s;
  }
};
var yu = { name: "LuminosityHighPassShader", uniforms: { tDiffuse: { value: null }, luminosityThreshold: { value: 1 }, smoothWidth: { value: 1 },
 defaultColor: { value: new Ht(0) }, defaultOpacity: { value: 0 } }, vertexShader: `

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
var Ts = class i25 extends sn {
  constructor(t, e = 1, n, s) {
    super(), this.strength = e, this.radius = n, this.threshold = s, this.resolution = t !== void 0 ? new ct(t.x, t.y) : new ct(256, 256), this.clearColor = new Ht(0,
 0, 0), this.needsSwap = false, this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
    let r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    this.renderTargetBright = new ze(r, a, { type: hn }), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = false;
    for (let h = 0; h < this.nMips; h++) {
      let d = new ze(r, a, { type: hn });
      d.texture.name = "UnrealBloomPass.h" + h, d.texture.generateMipmaps = false, this.renderTargetsHorizontal.push(d);
      let m = new ze(r, a, { type: hn });
      m.texture.name = "UnrealBloomPass.v" + h, m.texture.generateMipmaps = false, this.renderTargetsVertical.push(m), r = Math.round(r / 2),
 a = Math.round(a / 2);
    }
    let o = yu;
    this.highPassUniforms = Wn.clone(o.uniforms), this.highPassUniforms.luminosityThreshold.value = s, this.highPassUniforms.smoothWidth.value = 0.01,
 this.materialHighPassFilter = new Ce({ uniforms: this.highPassUniforms, vertexShader: o.vertexShader, fragmentShader: o.fragmentShader }), this.separableBlurMaterials = [];
    let c = [3, 5, 7, 9, 11];
    r = Math.round(this.resolution.x / 2), a = Math.round(this.resolution.y / 2);
    for (let h = 0; h < this.nMips; h++) this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])), this.separableBlurMaterials[h].uniforms.invSize.value = new ct(1 / r,
 1 / a), r = Math.round(r / 2), a = Math.round(a / 2);
    this.compositeMaterial = this._getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture,
 this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture,
 this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture,
 this.compositeMaterial.uniforms.bloomStrength.value = e, this.compositeMaterial.uniforms.bloomRadius.value = 0.1;
    let l = [1, 0.8, 0.6, 0.4, 0.2];
    this.compositeMaterial.uniforms.bloomFactors.value = l, this.bloomTintColors = [new k(1, 1, 1), new k(1, 1, 1), new k(1, 1, 1), new k(1,
 1, 1), new k(1, 1, 1)], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, this.copyUniforms = Wn.clone(bs.uniforms),
 this.blendMaterial = new Ce({ uniforms: this.copyUniforms, vertexShader: bs.vertexShader, fragmentShader: bs.fragmentShader, blending: _t, depthTest: false,
 depthWrite: false, transparent: true }), this._oldClearColor = new Ht(), this._oldClearAlpha = 1, this._basic = new gt(), this._fsQuad = new li(null);
  }
  dispose() {
    for (let t = 0; t < this.renderTargetsHorizontal.length; t++) this.renderTargetsHorizontal[t].dispose();
    for (let t = 0; t < this.renderTargetsVertical.length; t++) this.renderTargetsVertical[t].dispose();
    this.renderTargetBright.dispose();
    for (let t = 0; t < this.separableBlurMaterials.length; t++) this.separableBlurMaterials[t].dispose();
    this.compositeMaterial.dispose(), this.blendMaterial.dispose(), this._basic.dispose(), this._fsQuad.dispose();
  }
  setSize(t, e) {
    let n = Math.round(t / 2), s = Math.round(e / 2);
    this.renderTargetBright.setSize(n, s);
    for (let r = 0; r < this.nMips; r++) this.renderTargetsHorizontal[r].setSize(n, s), this.renderTargetsVertical[r].setSize(n, s), this.separableBlurMaterials[r].uniforms.invSize.value = new ct(1 / n,
 1 / s), n = Math.round(n / 2), s = Math.round(s / 2);
  }
  render(t, e, n, s, r) {
    t.getClearColor(this._oldClearColor), this._oldClearAlpha = t.getClearAlpha();
    let a = t.autoClear;
    t.autoClear = false, t.setClearColor(this.clearColor, 0), r && t.state.buffers.stencil.setTest(false), this.renderToScreen && (this._fsQuad.material = this._basic,
 this._basic.map = n.texture, t.setRenderTarget(null), t.clear(), this._fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = n.texture,
 this.highPassUniforms.luminosityThreshold.value = this.threshold, this._fsQuad.material = this.materialHighPassFilter, t.setRenderTarget(this.renderTargetBright),
 t.clear(), this._fsQuad.render(t);
    let o = this.renderTargetBright;
    for (let c = 0; c < this.nMips; c++) this._fsQuad.material = this.separableBlurMaterials[c], this.separableBlurMaterials[c].uniforms.colorTexture.value = o.texture,
 this.separableBlurMaterials[c].uniforms.direction.value = i25.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[c]), t.clear(),
 this._fsQuad.render(t), this.separableBlurMaterials[c].uniforms.colorTexture.value = this.renderTargetsHorizontal[c].texture, this.separableBlurMaterials[c].uniforms.direction.value = i25.BlurDirectionY,
 t.setRenderTarget(this.renderTargetsVertical[c]), t.clear(), this._fsQuad.render(t), o = this.renderTargetsVertical[c];
    this._fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius,
 this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(),
 this._fsQuad.render(t), this._fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture,
 r && t.state.buffers.stencil.setTest(true), this.renderToScreen ? (t.setRenderTarget(null), this._fsQuad.render(t)) : (t.setRenderTarget(n),
 this._fsQuad.render(t)), t.setClearColor(this._oldClearColor, this._oldClearAlpha), t.autoClear = a;
  }
  _getSeparableBlurMaterial(t) {
    let e = [];
    for (let n = 0; n < t; n++) e.push(0.39894 * Math.exp(-0.5 * n * n / (t * t)) / t);
    return new Ce({ defines: { KERNEL_RADIUS: t }, uniforms: { colorTexture: { value: null }, invSize: { value: new ct(0.5, 0.5) }, direction: {
 value: new ct(0.5, 0.5) }, gaussianCoefficients: { value: e } }, vertexShader: `varying vec2 vUv;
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
  _getCompositeMaterial(t) {
    return new Ce({ defines: { NUM_MIPS: t }, uniforms: { blurTexture1: { value: null }, blurTexture2: { value: null }, blurTexture3: { value: null },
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
Ts.BlurDirectionX = new ct(1, 0);
Ts.BlurDirectionY = new ct(0, 1);
var Er = { name: "OutputShader", uniforms: { tDiffuse: { value: null }, toneMappingExposure: { value: 1 } }, vertexShader: `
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
var zo = class extends sn {
  constructor() {
    super(), this.uniforms = Wn.clone(Er.uniforms), this.material = new ur({ name: Er.name, uniforms: this.uniforms, vertexShader: Er.vertexShader,
 fragmentShader: Er.fragmentShader }), this._fsQuad = new li(this.material), this._outputColorSpace = null, this._toneMapping = null;
  }
  render(t, e, n) {
    this.uniforms.tDiffuse.value = n.texture, this.uniforms.toneMappingExposure.value = t.toneMappingExposure, (this._outputColorSpace !== t.outputColorSpace || this._toneMapping !== t.toneMapping) && (this._outputColorSpace = t.outputColorSpace,
 this._toneMapping = t.toneMapping, this.material.defines = {}, ae.getTransfer(this._outputColorSpace) === he && (this.material.defines.SRGB_TRANSFER = ""),
 this._toneMapping === Oa ? this.material.defines.LINEAR_TONE_MAPPING = "" : this._toneMapping === za ? this.material.defines.REINHARD_TONE_MAPPING = "" : this._toneMapping === ka ? this.material.defines.CINEON_TONE_MAPPING = "" : this._toneMapping === us ? this.material.defines.ACES_FILMIC_TONE_MAPPING = "" : this._toneMapping === Va ? this.material.defines.AGX_TONE_MAPPING = "" : this._toneMapping === Ha ? this.material.defines.NEUTRAL_TONE_MAPPING = "" : this._toneMapping === Ga && (this.material.defines.CUSTOM_TONE_MAPPING = ""),
 this.material.needsUpdate = true), this.renderToScreen === true ? (t.setRenderTarget(null), this._fsQuad.render(t)) : (t.setRenderTarget(e),
 this.clear && t.clear(t.autoClearColor, t.autoClearDepth, t.autoClearStencil), this._fsQuad.render(t));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
};
var _u = { name: "FXAAShader", uniforms: { tDiffuse: { value: null }, resolution: { value: new ct(1 / 1024, 1 / 512) } }, vertexShader: `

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
var ko = class extends ii {
  constructor() {
    super();
    let t = new Pe();
    t.deleteAttribute("uv");
    let e = new en({ side: Ne }), n = new en(), s = new _n(16777215, 900, 28, 2);
    s.position.set(0.418, 16.199, 0.3), this.add(s);
    let r = new tt(t, e);
    r.position.set(-0.757, 13.219, 0.717), r.scale.set(31.713, 28.305, 28.591), this.add(r);
    let a = new Ze(t, n, 6), o = new ve();
    o.position.set(-10.906, 2.009, 1.846), o.rotation.set(0, -0.195, 0), o.scale.set(2.328, 7.905, 4.651), o.updateMatrix(), a.setMatrixAt(0,
 o.matrix), o.position.set(-5.607, -0.754, -0.758), o.rotation.set(0, 0.994, 0), o.scale.set(1.97, 1.534, 3.955), o.updateMatrix(), a.setMatrixAt(1,
 o.matrix), o.position.set(6.167, 0.857, 7.803), o.rotation.set(0, 0.561, 0), o.scale.set(3.927, 6.285, 3.687), o.updateMatrix(), a.setMatrixAt(2,
 o.matrix), o.position.set(-2.017, 0.018, 6.124), o.rotation.set(0, 0.333, 0), o.scale.set(2.002, 4.566, 2.064), o.updateMatrix(), a.setMatrixAt(3,
 o.matrix), o.position.set(2.291, -0.756, -2.621), o.rotation.set(0, -0.286, 0), o.scale.set(1.546, 1.552, 1.496), o.updateMatrix(), a.setMatrixAt(4,
 o.matrix), o.position.set(-2.193, -0.369, -5.547), o.rotation.set(0, 0.516, 0), o.scale.set(3.875, 3.487, 2.986), o.updateMatrix(), a.setMatrixAt(5,
 o.matrix), this.add(a);
    let c = new tt(t, ws(50));
    c.position.set(-16.116, 14.37, 8.208), c.scale.set(0.1, 2.428, 2.739), this.add(c);
    let l = new tt(t, ws(50));
    l.position.set(-16.109, 18.021, -8.207), l.scale.set(0.1, 2.425, 2.751), this.add(l);
    let h = new tt(t, ws(17));
    h.position.set(14.904, 12.198, -1.832), h.scale.set(0.15, 4.265, 6.331), this.add(h);
    let d = new tt(t, ws(43));
    d.position.set(-0.462, 8.89, 14.52), d.scale.set(4.38, 5.441, 0.088), this.add(d);
    let m = new tt(t, ws(20));
    m.position.set(3.235, 11.486, -12.541), m.scale.set(2.5, 2, 0.1), this.add(m);
    let g = new tt(t, ws(100));
    g.position.set(0, 20, 0), g.scale.set(1, 0.1, 1), this.add(g);
  }
  dispose() {
    let t = /* @__PURE__ */ new Set();
    this.traverse((e) => {
      e.isMesh && (t.add(e.geometry), t.add(e.material));
    });
    for (let e of t) e.dispose();
  }
};
function ws(i27) {
  return new dr({ color: 0, emissive: 16777215, emissiveIntensity: i27 });
}
import { RARITIES as Mc, CLASS_DEFS as Wo, itemName as Cg } from "./catalog.js";
import { bossAliveOnFloor as Rg } from "./core.js";
function Es(i27) {
  let t = i27 >>> 0;
  return () => (t = Math.imul(t, 1664525) + 1013904223 >>> 0, t / 4294967296);
}
function Te(i27, t = i27) {
  let e = document.createElement("canvas");
  return e.width = i27, e.height = t, e;
}
function we(i27, t, { srgb: e = true, repeat: n = true } = {}) {
  let s = new js(i27);
  return e && (s.colorSpace = Fe), n && (s.wrapS = Mi, s.wrapT = Mi), t && (s.anisotropy = Math.min(8, t.capabilities.getMaxAnisotropy())), s;
}
function Ni(i27, t = "sanctum", e = false) {
  let n = e ? 256 : 512, s = Es(t === "sanctum" ? 101 : t === "inlay" ? 202 : t === "biome0" ? 303 : t === "biome1" ? 404 : t === "biome2" ? 505 : 606),
 r = Te(n), a = Te(n), o = Te(n), c = Te(n), l = r.getContext("2d"), h = a.getContext("2d"), d = o.getContext("2d"), m = c.getContext("2d"),
 g = { sanctum: { mortar: "#111017", stones: ["#2c2934", "#35313e", "#26242f", "#3b3643"], trace: "#ff9d42", traceRate: 0.08, wet: 0.35, metal: 0.18 },
 inlay: { mortar: "#0c0b12", stones: ["#181722", "#1e1c2a", "#15141e", "#221f2e"], trace: "#e5b35c", traceRate: 0.45, wet: 0.65, metal: 0.42 },
 biome0: { mortar: "#0a0d16", stones: ["#232838", "#2a3042", "#1e2332", "#30364a"], trace: "#2ae8ff", traceRate: 0.22, wet: 0.42, metal: 0.24 },
 biome1: { mortar: "#09111a", stones: ["#22303f", "#293a4b", "#1c2836", "#314457"], trace: "#6ceeff", traceRate: 0.24, wet: 0.58, metal: 0.22 },
 biome2: { mortar: "#0d0a0c", stones: ["#2b2528", "#352c30", "#241f22", "#3d3236"], trace: "#ff6a2b", traceRate: 0.32, wet: 0.38, metal: 0.62 },
 biome3: { mortar: "#0b0912", stones: ["#231d30", "#2b243b", "#1d1828", "#332b45"], trace: "#b85cff", traceRate: 0.26, wet: 0.44, metal: 0.28 } },
 y = g[t] || g.sanctum;
  if (l.fillStyle = y.mortar, l.fillRect(0, 0, n, n), h.fillStyle = "#141414", h.fillRect(0, 0, n, n), d.fillStyle = "#e0e0e0", d.fillRect(0,
 0, n, n), m.fillStyle = "#000000", m.fillRect(0, 0, n, n), t === "inlay") {
    let v = n / 2;
    for (let C = 0; C < 2; C++) for (let x = 0; x < 2; x++) {
      let M = x * v, u = C * v, S = Math.max(2, n * 8e-3);
      l.fillStyle = y.stones[(x + C * 2) % y.stones.length], l.fillRect(M + S, u + S, v - S * 2, v - S * 2), h.fillStyle = "#d4d4d4", h.fillRect(M + S + 1,
 u + S + 1, v - S * 2 - 2, v - S * 2 - 2), d.fillStyle = "#383838", d.fillRect(M + S, u + S, v - S * 2, v - S * 2);
      let w = M + v * 0.5, A = u + v * 0.5, L = v * 0.38;
      l.strokeStyle = "#b98b45", l.lineWidth = Math.max(2, n * 6e-3), l.strokeRect(M + v * 0.08, u + v * 0.08, v * 0.84, v * 0.84), l.beginPath(),
 l.moveTo(w, A - L), l.lineTo(w + L, A), l.lineTo(w, A + L), l.lineTo(w - L, A), l.closePath(), l.stroke(), h.strokeStyle = "#ffffff", h.lineWidth = Math.max(1.5,
 n * 5e-3), h.stroke(), d.strokeStyle = "#222222", d.lineWidth = Math.max(2, n * 6e-3), d.stroke(), (x + C) % 2 === 0 && (m.strokeStyle = "#664418",
 m.lineWidth = Math.max(1.2, n * 3e-3), m.beginPath(), m.arc(w, A, L * 0.36, 0, Math.PI * 2), m.stroke());
    }
  } else {
    let C = n / 8, x = Math.max(2, Math.round(n * 7e-3));
    for (let M = 0; M < 8; M++) {
      let u = Math.round(M * C), S = Math.round((M + 1) * C) - u, w = 4 + M % 2, A = Array.from({ length: w }, () => 0.65 + s() * 0.85), L = A.reduce((N,
 z) => N + z, 0), B = Math.round(s() * n), O = 0;
      for (let N = 0; N < w; N++) {
        let z = N === w - 1 ? n - O : Math.round(A[N] / L * n), H = O + B;
        O += z;
        let Z = y.stones[Math.floor(s() * y.stones.length)], lt = Math.round(95 + s() * 85), ht = Math.round(175 + s() * 55), ut = s() < y.traceRate;
        for (let dt of [0, -n]) {
          let Pt = H + dt;
          if (Pt + z <= 0 || Pt >= n) continue;
          let mt = Pt + x, Tt = u + x, V = z - x * 2, P = S - x * 2;
          if (!(V <= 2 || P <= 2)) if (l.fillStyle = Z, l.fillRect(mt, Tt, V, P), l.strokeStyle = "rgba(255, 245, 230, 0.07)", l.lineWidth = 1.5,
 l.strokeRect(mt + 1, Tt + 1, V - 2, P - 2), h.fillStyle = `rgb(${ht - 35}, ${ht - 35}, ${ht - 35})`, h.fillRect(mt, Tt, V, P), h.fillStyle = `rgb(${ht}, ${ht}, ${ht})`,
 h.fillRect(mt + 3, Tt + 3, Math.max(1, V - 6), Math.max(1, P - 6)), d.fillStyle = `rgb(${lt}, ${lt}, ${lt})`, d.fillRect(mt, Tt, V, P), t === "biome2" && (N + M) % 3 === 0) {

            l.fillStyle = "#141012";
            for (let X = mt + 6; X < mt + V - 6; X += 8) l.fillRect(X, Tt + 5, 4, P - 10), m.fillStyle = "#7a2508", m.fillRect(X + 1, Tt + 6,
 2, P - 12);
          } else ut && (m.strokeStyle = y.trace, m.lineWidth = Math.max(1.2, n * 35e-4), m.beginPath(), m.moveTo(mt + V * 0.18, Tt + P * 0.5),
 m.lineTo(mt + V * 0.5, Tt + P * 0.5), m.lineTo(mt + V * 0.68, Tt + P * 0.25), m.stroke());
        }
      }
    }
  }
  for (let v = 0; v < 220; v++) {
    let C = s() * n, x = s() * n, M = (0.01 + s() * 0.045) * n, u = s() < 0.55;
    l.fillStyle = u ? "rgba(6, 7, 12, 0.14)" : "rgba(220, 215, 205, 0.05)", l.beginPath(), l.arc(C, x, M, 0, Math.PI * 2), l.fill();
  }
  let _ = Math.round(14 * y.wet);
  for (let v = 0; v < _; v++) {
    let C = s() * n, x = s() * n, M = (0.05 + s() * 0.11) * n;
    for (let [u, S] of [[0, 0], [-n, 0], [n, 0], [0, -n], [0, n]]) {
      let w = d.createRadialGradient(C + u, x + S, M * 0.1, C + u, x + S, M);
      w.addColorStop(0, "rgba(26, 26, 26, 0.85)"), w.addColorStop(1, "rgba(26, 26, 26, 0)"), d.fillStyle = w, d.beginPath(), d.arc(C + u, x + S,
 M, 0, Math.PI * 2), d.fill();
    }
  }
  let f = we(r, i27, { srgb: true }), p = we(a, i27, { srgb: false }), b = we(o, i27, { srgb: false }), T = we(c, i27, { srgb: true });
  return new en({ map: f, bumpMap: p, bumpScale: 0.045, roughnessMap: b, roughness: 0.88, metalness: y.metal, emissive: new Ht("#ffffff"), emissiveMap: T,
 emissiveIntensity: t === "inlay" ? 0.65 : 0.48 });
}
function xc(i27, t = "#ff9a3d", e = false) {
  let n = e ? 256 : 512, s = Es(9091), r = Te(n), a = Te(n), o = Te(n), c = r.getContext("2d"), l = a.getContext("2d"), h = o.getContext("2d");
  c.fillStyle = "#15141c", c.fillRect(0, 0, n, n), l.fillStyle = "#181818", l.fillRect(0, 0, n, n), h.fillStyle = "#000000", h.fillRect(0, 0,
 n, n);
  let d = 6, m = n / d;
  for (let _ = 0; _ < d; _++) {
    let f = _ * m, p = 3 + _ % 2, b = n / p, T = _ % 2 * (b * 0.5);
    for (let v = -1; v <= p; v++) {
      let C = v * b + T, x = 38 + Math.floor(s() * 18);
      c.fillStyle = `rgb(${x + 4}, ${x + 2}, ${x + 10})`, c.fillRect(C + 2, f + 2, b - 4, m - 4), l.fillStyle = `rgb(${155 + Math.floor(s() * 60)}, 170, 170)`,
 l.fillRect(C + 4, f + 4, b - 8, m - 8);
    }
  }
  let g = n * 0.5;
  c.strokeStyle = "#5c4d3c", c.lineWidth = n * 0.028, c.beginPath(), c.moveTo(n * 0.18, n * 0.84), c.lineTo(n * 0.18, n * 0.42), c.quadraticCurveTo(n * 0.18,
 n * 0.16, g, n * 0.11), c.quadraticCurveTo(n * 0.82, n * 0.16, n * 0.82, n * 0.42), c.lineTo(n * 0.82, n * 0.84), c.stroke(), l.strokeStyle = "#ffffff",
 l.lineWidth = n * 0.025, l.stroke(), h.fillStyle = t, h.globalAlpha = 0.55, h.fillRect(0, n * 0.22, n, n * 0.014), h.globalAlpha = 1;
  let y = c.createLinearGradient(0, n * 0.62, 0, n);
  return y.addColorStop(0, "rgba(4, 5, 10, 0)"), y.addColorStop(1, "rgba(3, 4, 8, 0.78)"), c.fillStyle = y, c.fillRect(0, n * 0.62, n, n * 0.38),
 new en({ map: we(r, i27, { srgb: true }), bumpMap: we(a, i27, { srgb: false }), bumpScale: 0.06, roughness: 0.72, metalness: 0.22, emissive: new Ht("#ffffff"),
 emissiveMap: we(o, i27, { srgb: true }), emissiveIntensity: 0.42 });
}
function vu(i27, t = false) {
  let e = t ? 128 : 256, n = Es(7741), s = Te(e), r = Te(e), a = Te(e), o = s.getContext("2d"), c = r.getContext("2d"), l = a.getContext("2d");
  o.fillStyle = "#121118", o.fillRect(0, 0, e, e), c.fillStyle = "#161616", c.fillRect(0, 0, e, e), l.fillStyle = "#c8c8c8", l.fillRect(0, 0,
 e, e);
  let h = Math.max(3, e * 0.025);
  o.fillStyle = "#292633", o.fillRect(h, h, e - h * 2, e - h * 2), c.fillStyle = "#b8b8b8", c.fillRect(h, h, e - h * 2, e - h * 2), l.fillStyle = "#787878",
 l.fillRect(h, h, e - h * 2, e - h * 2);
  let d = Math.max(8, e * 0.09);
  o.fillStyle = "#211e2a", o.fillRect(d, d, e - d * 2, e - d * 2), c.fillStyle = "#dcdcdc", c.fillRect(d, d, e - d * 2, e - d * 2), o.strokeStyle = "#14121b",
 o.lineWidth = Math.max(2, e * 0.014), o.strokeRect(d, d, e - d * 2, e - d * 2), c.strokeStyle = "#303030", c.lineWidth = Math.max(2, e * 0.014),
 c.strokeRect(d, d, e - d * 2, e - d * 2);
  for (let m = 0; m < 360; m++) {
    let g = n() * e, y = n() * e, _ = 1 + n() * 2.5, f = 24 + Math.floor(n() * 26);
    o.fillStyle = `rgba(${f + 6}, ${f + 4}, ${f + 12}, 0.35)`, o.fillRect(g, y, _, _);
    let p = Math.floor(n() * 255);
    c.fillStyle = `rgba(${p},${p},${p},0.16)`, c.fillRect(g, y, _, _);
  }
  o.fillStyle = "#8b6b3e", l.fillStyle = "#323232";
  for (let [m, g] of [[d, d], [e - d, d], [d, e - d], [e - d, e - d]]) o.beginPath(), o.arc(m, g, e * 0.022, 0, Math.PI * 2), o.fill(), l.beginPath(),
 l.arc(m, g, e * 0.022, 0, Math.PI * 2), l.fill();
  return new en({ map: we(s, i27, { srgb: true }), bumpMap: we(r, i27, { srgb: false }), bumpScale: 0.045, roughnessMap: we(a, i27, { srgb: false }),
 roughness: 0.78, metalness: 0.28 });
}
function Mu(i27) {
  let t = Te(256);
  {
    let f = t.getContext("2d"), p = f.createRadialGradient(128, 128, 0, 128, 128, 128);
    p.addColorStop(0, "rgba(255, 255, 255, 1)"), p.addColorStop(0.18, "rgba(255, 255, 255, 0.72)"), p.addColorStop(0.5, "rgba(255, 255, 255, 0.22)"),
 p.addColorStop(1, "rgba(255, 255, 255, 0)"), f.fillStyle = p, f.fillRect(0, 0, 256, 256);
  }
  let e = Te(512);
  {
    let f = e.getContext("2d"), p = 256, b = 256, T = f.createRadialGradient(p, b, 20, p, b, 248);
    T.addColorStop(0, "rgba(255, 255, 255, 0.28)"), T.addColorStop(0.7, "rgba(255, 255, 255, 0.14)"), T.addColorStop(0.95, "rgba(255, 255, 255, 0.45)"),
 T.addColorStop(1, "rgba(255, 255, 255, 0)"), f.fillStyle = T, f.beginPath(), f.arc(p, b, 248, 0, Math.PI * 2), f.fill(), f.strokeStyle = "#ffffff",
 f.lineWidth = 5, f.beginPath(), f.arc(p, b, 232, 0, Math.PI * 2), f.stroke(), f.lineWidth = 2.5, f.beginPath(), f.arc(p, b, 206, 0, Math.PI * 2),
 f.stroke();
    for (let v = 0; v < 36; v++) {
      let C = v / 36 * Math.PI * 2, x = v % 3 === 0 ? 198 : 210;
      f.lineWidth = v % 3 === 0 ? 3.5 : 1.8, f.beginPath(), f.moveTo(p + Math.cos(C) * x, b + Math.sin(C) * x), f.lineTo(p + Math.cos(C) * 230,
 b + Math.sin(C) * 230), f.stroke();
    }
    for (let v of [0, Math.PI / 6]) {
      f.lineWidth = 2.8, f.beginPath();
      for (let C = 0; C < 6; C++) {
        let x = v + C / 6 * Math.PI * 2, M = p + Math.cos(x) * 204, u = b + Math.sin(x) * 204;
        C === 0 ? f.moveTo(M, u) : f.lineTo(M, u);
      }
      f.closePath(), f.stroke();
    }
    f.fillStyle = "#ffffff";
    for (let v = 0; v < 12; v++) {
      let C = v / 12 * Math.PI * 2;
      f.beginPath(), f.arc(p + Math.cos(C) * 204, b + Math.sin(C) * 204, 5.5, 0, Math.PI * 2), f.fill();
    }
  }
  let n = Te(512);
  {
    let f = n.getContext("2d"), p = 256, b = 256;
    for (let T = 0; T < 110; T++) {
      let v = T / 109, C = -1.38 + v * 2.76, x = C + 0.046, M = Math.pow(Math.sin(v * Math.PI), 0.72);
      f.strokeStyle = `rgba(255, 255, 255, ${(M * 0.44).toFixed(3)})`, f.lineWidth = 12 + M * 98, f.beginPath(), f.arc(p, b, 172, C, x), f.stroke();
    }
    for (let T = 0; T < 84; T++) {
      let v = T / 83, C = -1.12 + v * 2.24, x = C + 0.044, M = Math.sin(v * Math.PI);
      f.strokeStyle = `rgba(255, 255, 255, ${(M * 0.36).toFixed(3)})`, f.lineWidth = 3 + M * 16, f.beginPath(), f.arc(p, b, 128, C, x), f.stroke();
    }
    for (let T = 0; T < 110; T++) {
      let v = T / 109, C = -1.32 + v * 2.64, x = C + 0.042, M = Math.sin(v * Math.PI);
      f.strokeStyle = `rgba(255, 255, 255, ${(M * 0.88).toFixed(3)})`, f.lineWidth = 6 + M * 46, f.beginPath(), f.arc(p, b, 198, C, x), f.stroke();
    }
    for (let T = 0; T < 110; T++) {
      let v = T / 109, C = -1.28 + v * 2.56, x = C + 0.038, M = Math.pow(Math.sin(v * Math.PI), 0.58);
      f.strokeStyle = `rgba(255, 255, 255, ${(M * 1).toFixed(3)})`, f.lineWidth = 2.5 + M * 16, f.beginPath(), f.arc(p, b, 220, C, x), f.stroke();
    }
    for (let T = 0; T < 20; T++) {
      let v = -1.22 + T / 19 * 2.44, C = 0.18 + T % 4 * 0.1, x = 136 + T % 6 * 15;
      f.strokeStyle = T % 2 === 0 ? "rgba(255, 255, 255, 0.72)" : "rgba(255, 255, 255, 0.42)", f.lineWidth = T % 3 === 0 ? 3 : 1.8, f.beginPath(),
 f.arc(p, b, x, v, v + C), f.stroke();
    }
  }
  let s = Te(256);
  {
    let f = s.getContext("2d"), p = 128, b = 128, T = f.createRadialGradient(p, b, 18, p, b, 124);
    T.addColorStop(0, "rgba(255, 255, 255, 0)"), T.addColorStop(0.55, "rgba(255, 255, 255, 0.08)"), T.addColorStop(0.8, "rgba(255, 255, 255, 0.55)"),
 T.addColorStop(0.91, "rgba(255, 255, 255, 1.0)"), T.addColorStop(0.97, "rgba(255, 255, 255, 0.35)"), T.addColorStop(1, "rgba(255, 255, 255, 0)"),
 f.fillStyle = T, f.beginPath(), f.arc(p, b, 124, 0, Math.PI * 2), f.fill(), f.strokeStyle = "rgba(255, 255, 255, 0.45)", f.lineWidth = 2.5,
 f.beginPath(), f.arc(p, b, 82, 0, Math.PI * 2), f.stroke();
    for (let v = 0; v < 24; v++) {
      let C = v / 24 * Math.PI * 2, x = v % 2 === 0 ? 68 : 88, M = v % 2 === 0 ? 122 : 114;
      f.strokeStyle = v % 2 === 0 ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.35)", f.lineWidth = v % 2 === 0 ? 2.4 : 1.4, f.beginPath(),
 f.moveTo(p + Math.cos(C) * x, b + Math.sin(C) * x), f.lineTo(p + Math.cos(C) * M, b + Math.sin(C) * M), f.stroke();
    }
  }
  let r = Te(256, 64);
  {
    let f = Es(8821), p = r.getContext("2d"), b = (C, x, M) => {
      p.strokeStyle = `rgba(255, 255, 255, ${M})`, p.lineWidth = x, p.lineJoin = "round", p.lineCap = "round", p.beginPath(), C.forEach(([u,
 S], w) => w === 0 ? p.moveTo(u, S) : p.lineTo(u, S)), p.stroke();
    }, T = [[4, 32]], v = 14;
    for (let C = 1; C < v; C++) T.push([C / v * 248 + 4, 32 + (f() - 0.5) * 28]);
    T.push([252, 32]), b(T, 11, 0.24), b(T, 5.5, 0.58), b(T, 2.2, 0.98);
    for (let C = 2; C < v - 2; C += 3) {
      let [x, M] = T[C], u = C % 2 === 0 ? 1 : -1, S = [[x, M], [x + 18, M + u * (8 + f() * 8)], [x + 36, M + u * (14 + f() * 10)]];
      b(S, 4, 0.3), b(S, 1.5, 0.82);
    }
  }
  let a = Te(64, 256);
  {
    let f = a.getContext("2d"), p = f.createLinearGradient(0, 256, 0, 0);
    p.addColorStop(0, "rgba(255, 255, 255, 0.0)"), p.addColorStop(0.08, "rgba(255, 255, 255, 0.95)"), p.addColorStop(0.45, "rgba(255, 255, 255, 0.55)"),
 p.addColorStop(0.82, "rgba(255, 255, 255, 0.16)"), p.addColorStop(1, "rgba(255, 255, 255, 0.0)"), f.fillStyle = p, f.fillRect(0, 0, 64, 256),
 f.globalCompositeOperation = "destination-in";
    let b = f.createLinearGradient(0, 0, 64, 0);
    b.addColorStop(0, "rgba(255, 255, 255, 0.25)"), b.addColorStop(0.25, "rgba(255, 255, 255, 0.85)"), b.addColorStop(0.5, "rgba(255, 255, 255, 1.0)"),
 b.addColorStop(0.75, "rgba(255, 255, 255, 0.85)"), b.addColorStop(1, "rgba(255, 255, 255, 0.25)"), f.fillStyle = b, f.fillRect(0, 0, 64, 256),
 f.globalCompositeOperation = "source-over";
  }
  let o = Te(256);
  {
    let f = o.getContext("2d"), p = (T, v, C, x, M) => {
      let u = f.createLinearGradient(T, 244, v, C);
      u.addColorStop(0, `rgba(255, 255, 255, ${M})`), u.addColorStop(0.35, `rgba(255, 235, 190, ${M * 0.92})`), u.addColorStop(0.75, `rgba(255, 165, 80, ${M * 0.55})`),
 u.addColorStop(1, "rgba(255, 90, 20, 0)"), f.fillStyle = u, f.beginPath(), f.moveTo(T, 246), f.quadraticCurveTo(T - x, 196, v, C), f.quadraticCurveTo(T + x,
 196, T, 246), f.closePath(), f.fill();
    };
    p(128, 128, 14, 72, 0.95), p(104, 82, 54, 46, 0.72), p(152, 174, 48, 46, 0.72);
    let b = f.createRadialGradient(128, 212, 4, 128, 212, 64);
    b.addColorStop(0, "rgba(255,255,255,0.95)"), b.addColorStop(1, "rgba(255,255,255,0)"), f.fillStyle = b, f.fillRect(0, 140, 256, 116);
  }
  let c = Te(256);
  {
    let f = c.getContext("2d"), p = 128, b = 128, T = f.createRadialGradient(p, b, 0, p, b, 98);
    T.addColorStop(0, "rgba(255, 255, 255, 1.0)"), T.addColorStop(0.18, "rgba(255, 255, 255, 0.82)"), T.addColorStop(0.45, "rgba(255, 255, 255, 0.24)"),
 T.addColorStop(1, "rgba(255, 255, 255, 0.0)"), f.fillStyle = T, f.fillRect(0, 0, 256, 256);
    let v = (C, x, M, u) => {
      f.save(), f.translate(p, b), f.rotate(C);
      let S = f.createLinearGradient(-x, 0, x, 0);
      S.addColorStop(0, "rgba(255, 255, 255, 0)"), S.addColorStop(0.36, `rgba(255, 255, 255, ${(u * 0.55).toFixed(3)})`), S.addColorStop(0.5,
 `rgba(255, 255, 255, ${u.toFixed(3)})`), S.addColorStop(0.64, `rgba(255, 255, 255, ${(u * 0.55).toFixed(3)})`), S.addColorStop(1, "rgba(255, 255, 255, 0)"),
 f.fillStyle = S, f.beginPath(), f.moveTo(-x, 0), f.quadraticCurveTo(0, -M, x, 0), f.quadraticCurveTo(0, M, -x, 0), f.closePath(), f.fill(),
 f.restore();
    };
    v(0, 124, 11, 1), v(Math.PI / 2, 124, 11, 1), v(Math.PI / 4, 92, 7.5, 0.82), v(-Math.PI / 4, 92, 7.5, 0.82);
    for (let C = 0; C < 8; C++) v(C * Math.PI / 8 + Math.PI / 16, 62, 3.2, 0.42);
  }
  let l = Te(512);
  {
    let f = Es(6193), p = l.getContext("2d"), b = 256, T = 256, v = p.createRadialGradient(b, T, 4, b, T, 185);
    v.addColorStop(0, "rgba(255, 255, 255, 0.92)"), v.addColorStop(0.18, "rgba(255, 255, 255, 0.52)"), v.addColorStop(0.55, "rgba(255, 255, 255, 0.12)"),
 v.addColorStop(1, "rgba(255, 255, 255, 0.0)"), p.fillStyle = v, p.beginPath(), p.arc(b, T, 190, 0, Math.PI * 2), p.fill();
    let C = (M, u, S) => {
      p.lineCap = "round", p.lineJoin = "round";
      for (let w = 0; w < M.length - 1; w++) {
        let A = 1 - w / Math.max(1, M.length - 1);
        p.strokeStyle = `rgba(255, 255, 255, ${(S * (0.25 + A * 0.75)).toFixed(3)})`, p.lineWidth = Math.max(1.1, u * (0.2 + A * 0.8)), p.beginPath(),
 p.moveTo(M[w][0], M[w][1]), p.lineTo(M[w + 1][0], M[w + 1][1]), p.stroke();
      }
    }, x = 11;
    for (let M = 0; M < x; M++) {
      let u = M / x * Math.PI * 2 + (f() - 0.5) * 0.28, S = b + Math.cos(u) * 14, w = T + Math.sin(u) * 14, A = [[S, w]], L = 7;
      for (let B = 1; B <= L; B++) {
        u += (f() - 0.5) * 0.48;
        let O = 22 + f() * 14;
        if (S += Math.cos(u) * O, w += Math.sin(u) * O, A.push([S, w]), B === 3 || B === 5) {
          let N = u + (B % 2 === 0 ? 0.65 : -0.65), z = [[S, w], [S + Math.cos(N) * 24, w + Math.sin(N) * 24], [S + Math.cos(N + (f() - 0.5) * 0.5) * 48,
 w + Math.sin(N + (f() - 0.5) * 0.5) * 48]];
          C(z, 7.5, 0.28), C(z, 2.6, 0.86);
        }
      }
      C(A, 12.5, 0.26), C(A, 4.2, 0.96);
    }
    for (let M = 0; M < 10; M++) {
      let u = M / 10 * Math.PI * 2 + f() * 0.2, S = 82 + M % 3 * 44;
      p.strokeStyle = "rgba(255, 255, 255, 0.45)", p.lineWidth = 2.2, p.beginPath(), p.arc(b, T, S, u, u + 0.34), p.stroke();
    }
  }
  let h = Te(512);
  {
    let f = h.getContext("2d"), p = 256, b = 256, T = f.createRadialGradient(p, b, 12, p, b, 240);
    T.addColorStop(0, "rgba(255, 255, 255, 0.08)"), T.addColorStop(0.16, "rgba(255, 255, 255, 0.72)"), T.addColorStop(0.55, "rgba(255, 255, 255, 0.26)"),
 T.addColorStop(1, "rgba(255, 255, 255, 0.0)"), f.fillStyle = T, f.beginPath(), f.arc(p, b, 244, 0, Math.PI * 2), f.fill();
    let v = 4;
    for (let C = 0; C < v; C++) {
      let x = C / v * Math.PI * 2;
      for (let M = 0; M < 2; M++) for (let S = 0; S < 95; S++) {
        let w = S / 94, A = 22 + w * 212, L = 22 + (S + 1.4) / 94 * 212, B = x + w * 4.4 + M * 0.16, O = x + (S + 1.4) / 94 * 4.4 + M * 0.16,
 N = Math.sin(w * Math.PI);
        f.strokeStyle = `rgba(255, 255, 255, ${(N * (M === 0 ? 0.34 : 0.85)).toFixed(3)})`, f.lineWidth = M === 0 ? 6 + N * 28 : 2 + N * 8, f.lineCap = "round",
 f.beginPath(), f.moveTo(p + Math.cos(B) * A, b + Math.sin(B) * A), f.lineTo(p + Math.cos(O) * L, b + Math.sin(O) * L), f.stroke();
      }
    }
  }
  let d = Te(256, 64);
  {
    let f = d.getContext("2d"), p = f.createLinearGradient(0, 0, 256, 0);
    p.addColorStop(0, "rgba(255, 255, 255, 0.0)"), p.addColorStop(0.35, "rgba(255, 255, 255, 0.28)"), p.addColorStop(0.78, "rgba(255, 255, 255, 0.82)"),
 p.addColorStop(0.95, "rgba(255, 255, 255, 1.0)"), p.addColorStop(1, "rgba(255, 255, 255, 0.0)"), f.fillStyle = p, f.beginPath(), f.moveTo(0,
 32), f.quadraticCurveTo(160, 4, 252, 26), f.lineTo(256, 32), f.lineTo(252, 38), f.quadraticCurveTo(160, 60, 0, 32), f.closePath(), f.fill();
    let b = f.createLinearGradient(24, 0, 252, 0);
    b.addColorStop(0, "rgba(255, 255, 255, 0.0)"), b.addColorStop(0.7, "rgba(255, 255, 255, 0.95)"), b.addColorStop(1, "rgba(255, 255, 255, 0.2)"),
 f.fillStyle = b, f.fillRect(24, 27, 228, 10);
  }
  let m = Te(128);
  {
    let f = Es(4412), p = m.getContext("2d");
    p.fillStyle = "#808080", p.fillRect(0, 0, 128, 128);
    for (let b = 0; b < 420; b++) {
      let T = f() * 128, v = 105 + Math.floor(f() * 50);
      p.fillStyle = `rgba(${v},${v},${v},0.28)`, p.fillRect(0, T, 128, 1.2);
    }
    for (let b = 0; b < 180; b++) {
      let T = f() * 128, v = f() * 128, C = 90 + Math.floor(f() * 80);
      p.fillStyle = `rgba(${C},${C},${C},0.22)`, p.beginPath(), p.arc(T, v, 1.2 + f() * 2.4, 0, Math.PI * 2), p.fill();
    }
  }
  let g = Te(128);
  {
    let f = g.getContext("2d");
    f.fillStyle = "#787878", f.fillRect(0, 0, 128, 128), f.strokeStyle = "rgba(210,210,210,0.28)", f.lineWidth = 1.4;
    for (let p = -128; p < 256; p += 6) f.beginPath(), f.moveTo(p, 0), f.lineTo(p + 128, 128), f.stroke(), f.beginPath(), f.moveTo(p + 128, 0),
 f.lineTo(p, 128), f.stroke();
  }
  let y = we(m, i27, { srgb: false, repeat: true });
  y.repeat.set(3, 3);
  let _ = we(g, i27, { srgb: false, repeat: true });
  return _.repeat.set(4, 4), { radial: we(t, i27, { srgb: true, repeat: false }), rune: we(e, i27, { srgb: true, repeat: false }), slash: we(n,
 i27, { srgb: true, repeat: false }), shockwave: we(s, i27, { srgb: true, repeat: false }), lightning: we(r, i27, { srgb: true, repeat: true }),
 beamGrad: we(a, i27, { srgb: true, repeat: false }), flame: we(o, i27, { srgb: true, repeat: false }), starburst: we(c, i27, { srgb: true, repeat: false }),
 cracks: we(l, i27, { srgb: true, repeat: false }), vortexSpiral: we(h, i27, { srgb: true, repeat: false }), ribbonTrail: we(d, i27, { srgb: true,
 repeat: false }), armorBump: y, clothBump: _ };
}
var Ar = new k();
function dn(i27, t, e, n, s, r) {
  let a = 2 * Math.PI * s / 4, o = Math.max(r - 2 * s, 0), c = Math.PI / 4;
  Ar.copy(t), Ar[n] = 0, Ar.normalize();
  let l = 0.5 * a / (a + o), h = 1 - Ar.angleTo(i27) / c;
  return Math.sign(Ar[e]) === 1 ? h * l : o / (a + o) + l + l * (1 - h);
}
var Bi = class i26 extends Pe {
  constructor(t = 1, e = 1, n = 1, s = 2, r = 0.1) {
    let a = s * 2 + 1;
    if (r = Math.min(t / 2, e / 2, n / 2, r), super(1, 1, 1, a, a, a), this.type = "RoundedBoxGeometry", this.parameters = { width: t, height: e,
 depth: n, segments: s, radius: r }, a === 1) return;
    let o = this.toNonIndexed();
    this.index = null, this.attributes.position = o.attributes.position, this.attributes.normal = o.attributes.normal, this.attributes.uv = o.attributes.uv;
    let c = new k(), l = new k(), h = new k(t, e, n).divideScalar(2).subScalar(r), d = this.attributes.position.array, m = this.attributes.normal.array,
 g = this.attributes.uv.array, y = d.length / 6, _ = new k(), f = 0.5 / a;
    for (let p = 0, b = 0; p < d.length; p += 3, b += 2) switch (c.fromArray(d, p), l.copy(c), l.x -= Math.sign(l.x) * f, l.y -= Math.sign(l.y) * f,
 l.z -= Math.sign(l.z) * f, l.normalize(), d[p + 0] = h.x * Math.sign(c.x) + l.x * r, d[p + 1] = h.y * Math.sign(c.y) + l.y * r, d[p + 2] = h.z * Math.sign(c.z) + l.z * r,
 m[p + 0] = l.x, m[p + 1] = l.y, m[p + 2] = l.z, Math.floor(p / y)) {
      case 0:
        _.set(1, 0, 0), g[b + 0] = dn(_, l, "z", "y", r, n), g[b + 1] = 1 - dn(_, l, "y", "z", r, e);
        break;
      case 1:
        _.set(-1, 0, 0), g[b + 0] = 1 - dn(_, l, "z", "y", r, n), g[b + 1] = 1 - dn(_, l, "y", "z", r, e);
        break;
      case 2:
        _.set(0, 1, 0), g[b + 0] = 1 - dn(_, l, "x", "z", r, t), g[b + 1] = dn(_, l, "z", "x", r, n);
        break;
      case 3:
        _.set(0, -1, 0), g[b + 0] = 1 - dn(_, l, "x", "z", r, t), g[b + 1] = 1 - dn(_, l, "z", "x", r, n);
        break;
      case 4:
        _.set(0, 0, 1), g[b + 0] = 1 - dn(_, l, "x", "y", r, t), g[b + 1] = 1 - dn(_, l, "y", "x", r, e);
        break;
      case 5:
        _.set(0, 0, -1), g[b + 0] = dn(_, l, "x", "y", r, t), g[b + 1] = 1 - dn(_, l, "y", "x", r, e);
        break;
    }
  }
  static fromJSON(t) {
    return new i26(t.width, t.height, t.depth, t.segments, t.radius);
  }
};
var U = { box: new Pe(1, 1, 1), rbox: new Bi(1, 1, 1, 3, 0.16), cyl: new le(0.5, 0.5, 1, 16), taperCyl: new le(0.36, 0.5, 1, 16), flareCyl: new le(0.52,
 0.36, 1, 16), cone: new je(0.5, 1, 16), oct: new ke(0.5, 0), ico: new En(0.5, 1), sphere: new An(0.5, 18, 14), dome: new An(0.5, 16, 10, 0,
 Math.PI * 2, 0, Math.PI * 0.56), torus: new pe(0.5, 0.075, 10, 32), thinTorus: new pe(0.5, 0.032, 8, 36), arcTorus: new pe(0.5, 0.055, 8, 24,
 Math.PI * 1.15), plane: new Qt(1, 1) }, ci = (() => {
  let i27 = [new ct(0.01, -0.04), new ct(0.165, -0.03), new ct(0.132, 0.08), new ct(0.148, 0.19), new ct(0.208, 0.33), new ct(0.202, 0.43), new ct(0.138,
 0.5), new ct(0.112, 0.55), new ct(0.095, 0.56), new ct(0.01, 0.55)], t = new Ti(i27, 20);
  return t.scale(1.24, 1, 0.8), t.computeVertexNormals(), t;
})(), Cr = (() => {
  let i27 = [new ct(0.056, -0.14), new ct(0.064, -0.06), new ct(0.084, 0.05), new ct(0.076, 0.14), new ct(0.05, 0.15)], t = new Ti(i27, 14);
  return t.scale(1, 1, 1.08), t.computeVertexNormals(), t;
})(), yc = (() => {
  let i27 = new wn();
  i27.moveTo(-0.065, -0.09), i27.lineTo(0.065, -0.09), i27.quadraticCurveTo(0.075, 0.04, 0.048, 0.14), i27.quadraticCurveTo(0, 0.2, -0.048, 0.14),
 i27.quadraticCurveTo(-0.075, 0.04, -0.065, -0.09);
  let t = new Gn(i27, { depth: 0.075, bevelEnabled: true, bevelSize: 0.016, bevelThickness: 0.018, bevelSegments: 2 });
  return t.rotateX(Math.PI / 2), t.translate(0, 0.045, 0.02), t.computeVertexNormals(), t;
})(), Oi = (() => {
  let i27 = [new ct(0.148, 0.04), new ct(0.185, -0.1), new ct(0.235, -0.28), new ct(0.275, -0.44)], t = new Ti(i27, 20, 0.56, Math.PI * 2 - 1.12);
  return t.scale(1.18, 1, 0.92), t.computeVertexNormals(), t;
})(), Eg = (() => {
  let i27 = new Qt(0.52, 0.78, 12, 10), t = i27.attributes.position;
  for (let e = 0; e < t.count; e++) {
    let n = t.getX(e), s = t.getY(e), r = (0.39 - s) / 0.78, a = 0.72 + r * 0.72, o = n * a, c = Math.cos(n / 0.26 * Math.PI * 1.5) * 0.028 * r,
 l = -Math.pow(r, 1.45) * 0.14 - (1 - Math.min(1, (n / 0.26) ** 2)) * 0.035;
    t.setXYZ(e, o, s - 0.39, l + c);
  }
  return i27.computeVertexNormals(), i27;
})(), Su = (() => {
  let i27 = new An(0.168, 20, 14, Math.PI * 0.5 + 0.58, Math.PI * 2 - 1.16), t = i27.attributes.position;
  for (let e = 0; e < t.count; e++) {
    let n = t.getX(e), s = t.getY(e), r = t.getZ(e);
    if (s < -0.02) {
      let a = 1 + (-0.02 - s) * 3;
      n *= a, r *= a;
    }
    if (s > 0.03) {
      let a = (s - 0.03) / 0.138;
      s += a * 0.085, r -= a * 0.065;
    }
    s > 0.05 && r > -0.02 && (r += 0.055), t.setXYZ(e, n, s, r);
  }
  return i27.computeVertexNormals(), i27;
})(), Ag = (() => {
  let i27 = new le(0.3, 0.31, 0.018, 28, 1), t = i27.attributes.position;
  for (let e = 0; e < t.count; e++) {
    let n = t.getX(e), s = t.getY(e), r = t.getZ(e);
    if (Math.hypot(n, r) > 0.12) {
      let o = n * n * 0.42, c = r > 0 ? -r * 0.11 : r * 0.04;
      t.setY(e, s + o + c);
    }
  }
  return i27.computeVertexNormals(), i27;
})(), bu = (() => {
  let i27 = new wn();
  i27.moveTo(0, -0.44), i27.quadraticCurveTo(0.25, -0.2, 0.26, 0.24), i27.quadraticCurveTo(0.13, 0.31, 0, 0.27), i27.quadraticCurveTo(-0.13,
 0.31, -0.26, 0.24), i27.quadraticCurveTo(-0.25, -0.2, 0, -0.44);
  let t = new Gn(i27, { depth: 0.036, bevelEnabled: true, bevelSize: 0.016, bevelThickness: 0.016, bevelSegments: 2 }), e = t.attributes.position;
  for (let n = 0; n < e.count; n++) {
    let s = e.getX(n), r = e.getZ(n);
    e.setZ(n, r - s * s * 1.15);
  }
  return t.computeVertexNormals(), t;
})();
function Tu(i27 = false) {
  let t = i27 ? -1 : 1, e = new wn();
  i27 ? (e.moveTo(0, -0.03), e.quadraticCurveTo(t * 0.09, -0.01, t * 0.21, 0.05), e.lineTo(t * 0.16, 0.09), e.lineTo(t * 0.26, 0.16), e.lineTo(t * 0.2,
 0.19), e.lineTo(t * 0.28, 0.3), e.quadraticCurveTo(t * 0.08, 0.18, 0, 0)) : (e.moveTo(0, 0), e.quadraticCurveTo(0.08, 0.18, 0.28, 0.3), e.lineTo(0.2,
 0.19), e.lineTo(0.26, 0.16), e.lineTo(0.16, 0.09), e.lineTo(0.21, 0.05), e.quadraticCurveTo(0.09, -0.01, 0, -0.03)), e.closePath();
  let n = new Gn(e, { depth: 0.018, bevelEnabled: true, bevelSize: 5e-3, bevelThickness: 5e-3, bevelSegments: 1 });
  return n.translate(0, 0, -9e-3), n.computeVertexNormals(), n;
}
var As = Tu(false), Cs = Tu(true), Xn = (() => {
  let i27 = new wn();
  i27.moveTo(-0.026, 0), i27.quadraticCurveTo(-0.035, 0.65, 0.055, 1.32), i27.quadraticCurveTo(0.092, 1.44, 0.018, 1.5), i27.quadraticCurveTo(-8e-3,
 0.72, 0.022, 0), i27.closePath();
  let t = new Gn(i27, { depth: 0.018, bevelEnabled: true, bevelSize: 6e-3, bevelThickness: 6e-3, bevelSegments: 1 });
  return t.translate(0, 0, -9e-3), t;
})(), Go = (() => {
  let i27 = new wn();
  i27.moveTo(0, 0.04), i27.quadraticCurveTo(0.42, 0.16, 0.82, -0.18), i27.quadraticCurveTo(0.95, -0.34, 0.78, -0.4), i27.quadraticCurveTo(0.38,
 -0.04, 0, -0.1), i27.closePath();
  let t = new Gn(i27, { depth: 0.024, bevelEnabled: true, bevelSize: 8e-3, bevelThickness: 8e-3, bevelSegments: 1 });
  return t.translate(0, 0, -0.012), t;
})();
function ie(i27, t = 0.68, e = 0.34, n = {}) {
  return new en({ color: i27, metalness: t, roughness: e, ...n });
}
function jt(i27, t = 2, e = false) {
  return new en({ color: new Ht(i27).multiplyScalar(0.28), emissive: new Ht(i27), emissiveIntensity: t, metalness: 0.18, roughness: 0.25, toneMapped: e });
}
function D(i27, t, e, n = 0, s = 0, r = 0, a = 1, o = 1, c = 1, l = 0, h = 0, d = 0, m = true) {
  let g = new tt(t, e);
  return g.position.set(n, s, r), g.scale.set(a, o, c), (l || h || d) && g.rotation.set(l, h, d), g.castShadow = m, g.receiveShadow = m, i27.add(g),
 g;
}
function Rr(i27) {
  return i27 ? i27.isTexture ? { radial: i27, flame: i27, armorBump: null, clothBump: null } : i27 : { radial: null, flame: null, armorBump: null,
 clothBump: null };
}
function hi(i27, t = "#ff7b24", e = "#fff4c4", n = 1) {
  let s = new bt(), r = Rr(i27), a = r.flame || r.radial, o = new tt(U.dome, jt(t, 2.2));
  o.scale.set(0.42 * n, 0.16 * n, 0.42 * n), o.position.y = -0.02 * n, o.castShadow = false, s.add(o);
  let c = new gt({ map: a, color: t, transparent: true, opacity: 0.92, depthWrite: false, blending: _t, side: Ut, toneMapped: false }), l = new gt({
 map: a, color: e, transparent: true, opacity: 0.96, depthWrite: false, blending: _t, side: Ut, toneMapped: false }), h = [];
  for (let d = 0; d < 4; d++) {
    let m = d >= 2, g = new tt(U.plane, m ? l : c);
    g.rotation.y = d * Math.PI / 4;
    let y = (m ? 0.44 : 0.68) * n, _ = (m ? 0.68 : 1.02) * n;
    g.scale.set(y, _, 1), g.position.y = _ * 0.44, s.add(g), h.push({ mesh: g, baseW: y, baseH: _, phase: d * 1.7 });
  }
  return s.userData.tongues = h, s;
}
function zi(i27, t, e = 0) {
  let n = i27?.userData?.tongues;
  if (n) for (let s = 0; s < n.length; s++) {
    let r = n[s], a = 0.88 + 0.18 * Math.sin(t * 14 + e * 3.1 + r.phase) + 0.09 * Math.cos(t * 24 + e);
    r.mesh.scale.set(r.baseW * (0.92 + 0.12 * a), r.baseH * a, 1), r.mesh.position.x = Math.sin(t * 8.6 + e + r.phase) * 0.035, r.mesh.rotation.z = Math.sin(t * 7.2 + e + r.phase) * 0.08;
  }
}
function ui(i27 = "technomancer", t = null) {
  let e = new bt(), n = new bt();
  e.add(n);
  let s = Rr(t), r = { technomancer: { armor: "#1c263b", secondary: "#111726", trim: "#dfa954", glow: "#3bf0ff", cape: "#15223d" }, ronin: {
 armor: "#211922", secondary: "#451524", trim: "#d6a24f", glow: "#ff2e7e", cape: "#33111c" }, paladin: { armor: "#cfc2ab", secondary: "#363140",
 trim: "#f4bf48", glow: "#ffbe3b", cape: "#6b1929" }, hexslinger: { armor: "#271e33", secondary: "#181322", trim: "#c7934c", glow: "#b86bff",
 cape: "#231830" }, necrorigger: { armor: "#1a2622", secondary: "#101816", trim: "#9cb5aa", glow: "#2dffb5", cape: "#13211c" } }, a = r[i27] || r.technomancer,
 o = s.armorBump ? { bumpMap: s.armorBump, bumpScale: 0.015 } : {}, c = s.clothBump ? { bumpMap: s.clothBump, bumpScale: 0.022, side: Ut } : {
 side: Ut }, l = ie(a.armor, i27 === "paladin" ? 0.88 : 0.76, i27 === "paladin" ? 0.22 : 0.3, { ...o, side: Ut }), h = ie(a.secondary, 0.45,
 0.52, { ...o, side: Ut }), d = ie(a.trim, 0.92, 0.2, { ...o, side: Ut }), m = ie(a.cape, 0.14, 0.78, c), g = ie("#090a10", 0.55, 0.45, { side: Ut }),
 y = ie("#e4eef8", 0.96, 0.12, { side: Ut }), _ = jt(a.glow, 2.1, false);
  _.side = Ut;
  let f = jt(a.glow, 1.35, false);
  if (f.side = Ut, s.radial) {
    let E = new tt(U.plane, new gt({ map: s.radial, color: a.glow, transparent: true, opacity: 0.34, depthWrite: false, blending: _t, toneMapped: false }));
    E.rotation.x = -Math.PI / 2, E.position.y = 0.03, E.scale.set(1.35, 1.35, 1), e.add(E), e.userData.aura = E;
  }
  let p = (E) => {
    let G = new bt();
    G.position.set(E * 0.135, 0.64, 0), n.add(G), D(G, U.taperCyl, h, 0, -0.15, 0, 0.165, 0.3, 0.175, 0, 0, Math.PI), D(G, U.arcTorus, d, 0,
 -0.14, 0.01, 0.17, 0.17, 0.17, Math.PI / 2, 0, -Math.PI * 0.08), D(G, U.oct, d, 0, -0.3, 0.075, 0.11, 0.14, 0.07, 0.2, 0, 0);
    let K = new bt();
    return K.position.set(0, -0.3, 0), G.add(K), D(K, Cr, l, 0, -0.13, 5e-3, 1, 1, 1), D(K, yc, l, 0, -0.32, 0.015, 1, 1, 1), D(K, U.arcTorus,
 d, 0, -0.25, 0.03, 0.14, 0.14, 0.14, Math.PI / 2 - 0.3, 0, 0), { leg: G, knee: K };
  }, { leg: b, knee: T } = p(-1), { leg: v, knee: C } = p(1), x = new bt();
  x.position.set(0, 0.64, 0), n.add(x);
  let M = i27 === "paladin" ? 1.14 : i27 === "ronin" ? 0.98 : 0.95;
  if (D(x, ci, l, 0, 0.02, 0, M, 1, M), D(x, U.torus, d, 0, 0.07, 0, 0.35 * M, 0.26 * M, 0.32, Math.PI / 2, 0, 0), D(x, U.oct, d, 0, 0.07, 0.135 * M,
 0.11, 0.13, 0.06), D(x, U.oct, f, 0, 0.36, 0.168 * M, 0.095, 0.13, 0.05), D(x, U.taperCyl, d, -0.1 * M, 0.31, 0.148 * M, 0.03, 0.22, 0.03, 0.18,
 0, -0.52), D(x, U.taperCyl, d, 0.1 * M, 0.31, 0.148 * M, 0.03, 0.22, 0.03, 0.18, 0, 0.52), D(x, U.flareCyl, d, 0, 0.55, -0.01, 0.27 * M, 0.11,
 0.24 * M), i27 === "technomancer" || i27 === "hexslinger" || i27 === "necrorigger") D(x, Oi, m, 0, 0.05, 0, M, 1.02, M), D(x, U.box, h, 0, -0.16,
 0.135, 0.11, 0.38, 0.02, -0.06, 0, 0), D(x, U.box, d, 0, -0.34, 0.148, 0.12, 0.03, 0.024, -0.06, 0, 0);
  else if (i27 === "paladin") D(x, Oi, l, 0, 0.05, 0, 1.04, 0.72, 1.02), D(x, U.box, m, 0, -0.15, 0.155, 0.17, 0.42, 0.022, -0.05, 0, 0), D(x,
 U.box, d, 0, -0.18, 0.168, 0.035, 0.3, 0.02), D(x, U.box, d, 0, -0.12, 0.168, 0.11, 0.035, 0.02);
  else for (let E of [-1, 1]) for (let G = 0; G < 3; G++) D(x, U.dome, G === 2 ? d : h, E * 0.18, -0.02 - G * 0.08, 0, 0.16, 0.13, 0.26, 0, 0,
 -E * 1.25);
  let u = new bt();
  u.position.set(0, 0.54, -0.12 * M), x.add(u);
  let S = Eg.clone(), w = new Float32Array(S.attributes.position.array);
  D(u, S, m, 0, 0, 0, M * 1.05, 1, 1);
  let A = new bt();
  A.position.set(0, 0.6, 0.01), x.add(A);
  let L = null;
  if (i27 === "technomancer") D(A, U.sphere, g, 0, 0.14, 0, 0.21, 0.24, 0.22), D(A, Su, m, 0, 0.15, -0.01, 1.08, 1.08, 1.08), D(A, U.cone, m,
 0, 0.28, -0.03, 0.25, 0.2, 0.28, -0.28, 0, 0), D(A, U.oct, d, 0, 0.08, 0.105, 0.11, 0.09, 0.08), D(A, U.sphere, _, -0.046, 0.155, 0.108, 0.052,
 0.026, 0.03, 0, 0, -0.18, false), D(A, U.sphere, _, 0.046, 0.155, 0.108, 0.052, 0.026, 0.03, 0, 0, 0.18, false), L = D(x, U.thinTorus, d, 0,
 0.68, -0.08, 0.48, 0.48, 0.48, -0.35, 0, 0);
  else if (i27 === "ronin") D(A, U.sphere, g, 0, 0.13, 0.01, 0.22, 0.24, 0.23), D(A, U.dome, l, 0, 0.15, -0.01, 0.3, 0.26, 0.32, -0.08, 0, 0),
 D(A, Oi, h, 0, 0.16, -0.02, 0.86, 0.42, 0.88), D(A, U.oct, h, 0, 0.08, 0.1, 0.16, 0.11, 0.12), D(A, U.taperCyl, _, 0, 0.145, 0.122, 0.025, 0.17,
 0.025, 0, 0, Math.PI / 2, false), D(A, As, d, 0.02, 0.21, 0.125, 0.85, 0.92, 0.85, 0.15, -0.18, 0.12), D(A, Cs, d, -0.02, 0.21, 0.125, 0.85,
 0.92, 0.85, 0.15, 0.18, -0.12), D(A, U.oct, f, 0, 0.23, 0.14, 0.06, 0.08, 0.04, 0, 0, 0, false);
  else if (i27 === "paladin") D(A, U.taperCyl, l, 0, 0.14, 0, 0.25, 0.25, 0.26), D(A, U.dome, l, 0, 0.25, 0, 0.23, 0.16, 0.24), D(A, U.taperCyl,
 d, 0, 0.14, 0.132, 0.028, 0.23, 0.025), D(A, U.taperCyl, _, 0, 0.17, 0.13, 0.026, 0.16, 0.022, 0, 0, Math.PI / 2, false), D(A, U.taperCyl, _,
 0, 0.12, 0.132, 0.018, 0.11, 0.02, 0, 0, 0, false), D(A, As, d, 0.12, 0.16, 0.02, 0.95, 1.05, 0.95, 0.1, -0.65, 0.08), D(A, Cs, d, -0.12, 0.16,
 0.02, 0.95, 1.05, 0.95, 0.1, 0.65, -0.08), L = new bt(), L.position.set(0, 0.66, -0.15), x.add(L), D(L, U.thinTorus, f, 0, 0, 0, 0.56, 0.56,
 0.56, 0, 0, 0, false), D(L, U.thinTorus, d, 0, 0, -5e-3, 0.62, 0.62, 0.62);
  else if (i27 === "hexslinger") D(A, U.sphere, g, 0, 0.14, 0.01, 0.22, 0.24, 0.22), D(A, Oi, l, 0, 0.14, 0, 0.72, 0.34, 0.72), D(A, Ag, h, 0,
 0.21, 0.01, 1.05, 1, 1.08, -0.06, 0, 0.04), D(A, U.taperCyl, l, 0, 0.31, 0, 0.25, 0.2, 0.27, -0.08, 0, 0.04), D(A, U.torus, d, 0, 0.23, 5e-3,
 0.26, 0.27, 0.2, Math.PI / 2 - 0.08, 0, 0), D(A, U.oct, d, 0, 0.24, 0.135, 0.06, 0.07, 0.03), D(A, U.sphere, _, -0.048, 0.145, 0.112, 0.038,
 0.032, 0.03, 0, 0, 0, false), D(A, U.sphere, _, 0.052, 0.145, 0.115, 0.056, 0.056, 0.035, 0, 0, 0, false), D(x, U.torus, d, 0, 0.28, 0.01, 0.42,
 0.34, 0.34, 0.85, 0.62, 0);
  else {
    D(A, U.sphere, g, 0, 0.14, 0, 0.21, 0.24, 0.22), D(A, U.taperCyl, d, 0, 0.13, 0.03, 0.21, 0.2, 0.19, 0, 0, Math.PI), D(A, U.sphere, _, -0.048,
 0.145, 0.118, 0.048, 0.036, 0.03, 0, 0, -0.15, false), D(A, U.sphere, _, 0.048, 0.145, 0.118, 0.048, 0.036, 0.03, 0, 0, 0.15, false), D(A, U.flareCyl,
 l, 0, 0.25, 0, 0.24, 0.14, 0.24);
    for (let E = -2; E <= 2; E++) {
      let G = E * 0.36, K = 0.22 - Math.abs(E) * 0.035;
      D(A, U.cone, d, Math.sin(G) * 0.11, 0.34 + K * 0.3, Math.cos(G) * 0.1, 0.038, K, 0.038, 0.12, 0, -E * 0.14);
    }
    D(x, U.cyl, f, 0, 0.34, -0.17, 0.1, 0.3, 0.1, 0, 0, 0, false);
    for (let E of [0.44, 0.34, 0.24]) D(x, U.arcTorus, d, 0, E, -0.14, 0.24, 0.22, 0.22, Math.PI / 2, 0, Math.PI * 0.42);
  }
  let B = i27 === "paladin" ? 1.28 : i27 === "necrorigger" ? 1.12 : 1, O = (E) => {
    let G = new bt();
    G.position.set(E * (0.245 * M), 0.47, 0), x.add(G), D(G, U.dome, l, E * 0.03, -0.02, 0, 0.26 * B, 0.22 * B, 0.28 * B, 0, 0, -E * 0.55), D(G,
 U.dome, h, E * 0.045, -0.07, 0, 0.23 * B, 0.16 * B, 0.25 * B, 0, 0, -E * 0.72), D(G, U.arcTorus, d, E * 0.03, -0.01, 0, 0.265 * B, 0.265 * B,
 0.28 * B, 0, Math.PI / 2, -E * 0.55), (i27 === "necrorigger" || i27 === "ronin") && D(G, U.cone, d, E * 0.09, 0.11, 0, 0.045, 0.15, 0.045, 0,
 0, -E * 0.45), D(G, U.taperCyl, h, E * 0.02, -0.16, 0.01, 0.125, 0.22, 0.125, 0, 0, Math.PI), D(G, U.sphere, d, E * 0.02, -0.26, 0.01, 0.11,
 0.09, 0.11);
    let K = new bt();
    return K.position.set(E * 0.02, -0.26, 0.01), G.add(K), D(K, U.flareCyl, l, 0, -0.1, 0.045, 0.138, 0.21, 0.138, -0.28, 0, 0), D(K, U.sphere,
 g, 0, -0.19, 0.08, 0.105, 0.105, 0.12), { arm: G, elbow: K };
  }, { arm: N, elbow: z } = O(-1), { arm: H, elbow: Z } = O(1), lt = new bt();
  lt.position.set(0, -0.18, 0.1), Z.add(lt);
  let ht = new bt();
  ht.position.set(0, -0.18, 0.1), z.add(ht);
  let ut = new gt({ color: a.glow, transparent: true, opacity: 0.24, depthWrite: false, blending: _t, side: Ut, toneMapped: false }), dt = null,
 Pt = null, mt = null, Tt = null, V = null, P = [], X = [];
  if ((s.rune || s.starburst) && (V = new tt(U.plane, new gt({ map: s.rune || s.starburst, color: a.glow, transparent: true, opacity: 0, depthWrite: false,
 blending: _t, side: Ut, toneMapped: false })), V.visible = false), i27 === "technomancer") {
    let E = new bt();
    E.rotation.x = 0.22, lt.add(E), D(E, U.taperCyl, g, 0, 0.22, 0, 0.042, 1.38, 0.042), D(E, U.cyl, d, 0, 0.78, 0, 0.075, 0.16, 0.075), D(E,
 U.cyl, d, 0, -0.38, 0, 0.06, 0.14, 0.06), D(E, U.arcTorus, d, 0, 0.98, 0, 0.32, 0.32, 0.32, 0, 0, Math.PI * 0.92), dt = new bt(), dt.position.set(0,
 1, 0), E.add(dt), D(dt, U.oct, _, 0, 0, 0, 0.16, 0.23, 0.16, 0, 0, 0, false), D(dt, U.thinTorus, d, 0, 0, 0, 0.3, 0.3, 0.3, 0.5, 0.3, 0, false),
 D(dt, U.thinTorus, f, 0, 0, 0, 0.23, 0.23, 0.23, -0.6, 0.4, 0, false), Tt = D(dt, U.sphere, ut, 0, 0, 0, 0.42, 0.42, 0.42, 0, 0, 0, false),
 D(ht, U.oct, _, 0, 0, 0.09, 0.11, 0.14, 0.11, 0, 0, 0, false), Pt = D(ht, U.thinTorus, d, 0, 0, 0.09, 0.22, 0.22, 0.22, Math.PI / 2, 0, 0, false),
 V && (V.position.set(0, 0, 0.18), ht.add(V));
  } else if (i27 === "ronin") {
    let E = new bt();
    E.rotation.x = 0.92, lt.add(E), D(E, U.cyl, h, 0, -0.14, 0, 0.042, 0.28, 0.048), D(E, U.oct, d, 0, -0.29, 0, 0.06, 0.05, 0.06), D(E, U.cyl,
 d, 0, 0.01, 0, 0.13, 0.022, 0.13);
    let G = D(E, Xn, y, 0, 0.02, 0, 0.92, 0.92, 0.92);
    G.rotation.y = Math.PI / 2;
    let K = D(E, Xn, _, 0, 0.02, 0.012, 0.93, 0.93, 0.55, 0, 0, 0, false);
    K.rotation.y = Math.PI / 2, Tt = D(E, Xn, ut, 0, 0.02, -0.02, 1.04, 1.04, 2.4, 0, 0, 0, false), Tt.rotation.y = Math.PI / 2, D(x, U.cyl,
 g, -0.22, 0.04, -0.06, 0.038, 0.92, 0.052, 1.28, 0, 0.14), D(x, U.cyl, h, -0.24, 0.08, 0.02, 0.032, 0.62, 0.044, 1.15, 0, 0.18), V && (V.material.map = s.starburst || s.rune,
 V.position.set(-0.22, 0.18, 0.18), x.add(V));
  } else if (i27 === "paladin") {
    let E = new bt();
    E.rotation.x = 0.58, lt.add(E), D(E, U.taperCyl, g, 0, 0.34, 0, 0.048, 1.25, 0.048), D(E, U.cyl, d, 0, 0.84, 0, 0.09, 0.18, 0.09), D(E, U.cyl,
 l, 0, 0.96, 0, 0.22, 0.44, 0.22, Math.PI / 2, 0, 0), D(E, U.cone, d, 0, 0.96, -0.28, 0.14, 0.18, 0.14, -Math.PI / 2, 0, 0), D(E, U.torus, d,
 0, 0.96, 0.14, 0.23, 0.23, 0.22), D(E, U.oct, _, 0, 0.96, 0, 0.25, 0.18, 0.22, 0, 0, 0, false), D(E, As, d, 0.08, 0.96, 0, 0.55, 0.55, 0.55,
 0, 0, 0.2), D(E, Cs, d, -0.08, 0.96, 0, 0.55, 0.55, 0.55, 0, 0, -0.2), Tt = D(E, U.sphere, ut, 0, 0.96, 0, 0.52, 0.42, 0.58, 0, 0, 0, false),
 V && (V.position.set(0, 0.96, 0.22), E.add(V));
    let G = new bt();
    G.position.set(-0.09, 0.12, 0.11), G.rotation.set(-0.12, 0.42, 0.08), ht.add(G), D(G, bu, d, 0, 0, -8e-3, 1.06, 1.05, 1), D(G, bu, m, 0,
 0, 6e-3, 0.94, 0.93, 1), D(G, U.taperCyl, d, 0, -0.04, 0.048, 0.048, 0.52, 0.03), D(G, U.taperCyl, d, 0, 0.08, 0.044, 0.045, 0.34, 0.03, 0,
 0, Math.PI / 2), D(G, U.oct, _, 0, 0.08, 0.062, 0.11, 0.13, 0.05, 0, 0, 0, false);
  } else if (i27 === "hexslinger") for (let E of [lt, ht]) {
    let G = new bt();
    G.rotation.x = 1.38, E.add(G), D(G, U.taperCyl, g, 0, -0.05, -0.04, 0.055, 0.16, 0.07, -0.45, 0, 0);
    let K = D(G, U.cyl, f, 0, 0.08, 0.01, 0.095, 0.13, 0.095, 0, 0, 0, false);
    if (P.push(K), D(G, U.cyl, l, 0, 0.28, 0.025, 0.048, 0.36, 0.048), D(G, U.taperCyl, d, 0, 0.26, -0.015, 0.032, 0.32, 0.032), D(G, U.oct,
 _, 0, 0.44, 0.045, 0.03, 0.06, 0.03, 0, 0, 0, false), s.starburst || s.radial) {
      let it = new tt(U.plane, new gt({ map: s.starburst || s.radial, color: a.glow, transparent: true, opacity: 0, depthWrite: false, blending: _t,
 side: Ut, toneMapped: false }));
      it.position.set(0, 0.52, 0.025), it.rotation.x = Math.PI / 2, it.visible = false, G.add(it), X.push(it);
    }
    E === lt && (Tt = D(G, U.thinTorus, ut, 0, 0.34, 0.02, 0.16, 0.16, 0.28, Math.PI / 2, 0, 0, false));
  }
  else {
    let E = new bt();
    E.rotation.x = 0.38, lt.add(E), D(E, U.taperCyl, l, 0, 0.36, 0, 0.046, 1.54, 0.046), D(E, U.torus, d, 0, 1.08, 0, 0.14, 0.14, 0.14, Math.PI / 2,
 0, 0), D(E, U.oct, _, 0, 1.14, 0, 0.16, 0.2, 0.16, 0, 0, 0, false);
    let G = D(E, Go, y, 0, 1.16, 0, 0.98, 0.98, 0.98);
    G.rotation.y = -Math.PI / 2;
    let K = D(E, Go, _, 0, 1.14, 0, 1.02, 1.02, 0.65, 0, 0, 0, false);
    K.rotation.y = -Math.PI / 2, Tt = D(E, Go, ut, 0, 1.14, 0, 1.12, 1.14, 2.2, 0, 0, 0, false), Tt.rotation.y = -Math.PI / 2, mt = new bt(),
 mt.position.set(0, 0, 0.09), ht.add(mt), D(mt, U.thinTorus, d, 0, -0.03, 0, 0.11, 0.11, 0.11), D(mt, U.cone, d, 0, -0.11, 0, 0.15, 0.09, 0.15),
 D(mt, U.oct, _, 0, -0.19, 0, 0.14, 0.22, 0.14, 0, 0, 0, false), D(mt, U.cone, d, 0, -0.29, 0, 0.11, 0.09, 0.11, Math.PI, 0, 0), V && (V.rotation.x = Math.PI / 2,
 V.position.set(0, -0.19, 0), mt.add(V));
  }
  let Q = new bt();
  Q.visible = false, x.add(Q);
  let et = jt(a.glow, 2.8, false);
  et.side = Ut;
  let W = jt("#ffd86b", 2.5, false);
  W.side = Ut;
  let Y = { rings: [], wings: [], orbs: [] };
  if (i27 === "paladin") {
    for (let G of [-1, 1]) for (let K of [0, 1]) {
      let it = new bt();
      it.position.set(G * 0.16, 0.48 - K * 0.18, -0.16), Q.add(it);
      let rt = G > 0 ? As : Cs, xt = K === 0 ? 3.1 : 2.25;
      D(it, rt, W, 0, 0, 0, xt, xt * 0.95, 1.4, 0.08, -G * 0.26, G * (K === 0 ? 0.22 : -0.12), false), D(it, rt, et, 0, -0.02, 0.015, xt * 0.82,
 xt * 0.78, 1.1, 0.08, -G * 0.26, G * (K === 0 ? 0.22 : -0.12), false), Y.wings.push({ piv: it, dir: G, tier: K });
    }
    let E = D(Q, U.thinTorus, W, 0, 0.98, 0, 0.56, 0.56, 0.56, Math.PI / 2, 0, 0, false);
    Y.rings.push(E);
  } else if (i27 === "technomancer") {
    let E = new bt();
    E.position.set(0, 0.42, -0.08), Q.add(E);
    let G = D(E, U.thinTorus, et, 0, 0, 0, 1.18, 1.18, 1.18, 0.35, 0, 0, false), K = D(E, U.thinTorus, W, 0, 0, 0, 0.96, 0.96, 0.96, -0.55, 0.4,
 0, false), it = D(E, U.thinTorus, et, 0, 0, 0, 0.76, 0.76, 0.76, Math.PI / 2, 0, 0, false);
    Y.rings.push(G, K, it);
    for (let rt = 0; rt < 4; rt++) {
      let xt = D(E, U.oct, et, 0, 0, 0, 0.14, 0.22, 0.14, 0, 0, 0, false);
      Y.orbs.push({ mesh: xt, idx: rt, rad: 0.64 });
    }
  } else if (i27 === "ronin") {
    D(Q, U.cone, et, -0.09, 0.92, 0.1, 0.065, 0.34, 0.065, 0.42, 0, 0.32, false), D(Q, U.cone, et, 0.09, 0.92, 0.1, 0.065, 0.34, 0.065, 0.42,
 0, -0.32, false);
    let E = new bt();
    E.position.set(0, 0.56, -0.22), Q.add(E), D(E, U.thinTorus, et, 0, 0, 0, 0.92, 0.92, 0.92, 0, 0, 0, false);
    for (let G = 0; G < 6; G++) {
      let K = G * Math.PI * 2 / 6;
      D(E, U.oct, G % 2 === 0 ? et : W, Math.cos(K) * 0.46, Math.sin(K) * 0.46, 0, 0.12, 0.16, 0.09, 0, 0, K, false);
    }
    Y.rings.push(E);
  } else if (i27 === "hexslinger") {
    let E = new bt();
    E.position.set(0, 0.54, -0.22), Q.add(E), D(E, U.thinTorus, et, 0, 0, 0, 1.08, 1.08, 1.08, 0, 0, 0, false), D(E, U.thinTorus, W, 0, 0, 0,
 0.78, 0.78, 0.78, 0, 0, 0, false), D(E, U.oct, et, 0, 0, 0, 0.22, 0.22, 0.1, 0, 0, 0, false);
    for (let G = 0; G < 8; G++) {
      let K = G * Math.PI * 2 / 8;
      D(E, U.cone, G % 2 === 0 ? W : et, Math.cos(K) * 0.58, Math.sin(K) * 0.58, 0, 0.055, 0.2, 0.04, 0, 0, K - Math.PI / 2, false);
    }
    Y.rings.push(E);
  } else {
    let E = D(Q, U.thinTorus, et, 0, 0.96, 0, 0.62, 0.62, 0.62, Math.PI / 2, 0, 0, false);
    Y.rings.push(E);
    for (let G = 0; G < 3; G++) {
      let K = D(Q, U.oct, et, 0, 0.58, 0, 0.15, 0.28, 0.15, 0, 0, 0, false);
      Y.orbs.push({ mesh: K, idx: G, rad: 0.54 });
    }
  }
  return e.userData = { ...e.userData, classId: i27, body: n, torso: x, head: A, cape: u, capeGeo: S, capeBase: w, leftLeg: b, rightLeg: v, leftKnee: T,
 rightKnee: C, leftArm: N, rightArm: H, leftElbow: z, rightElbow: Z, weapon: lt, offhand: ht, spinner: dt, offhandRing: Pt, backHalo: L, censer: mt,
 gunDrums: P, gunFlashes: X, castSigil: V, weaponAura: Tt, ultGroup: Q, ultParts: Y, mUltGlow: et, defaultWeaponColor: a.glow, yaw: 0, bank: 0 },
 e;
}
function qn(i27, { moving: t = false, walkDist: e = 0, attackAnim: n = 0, attackMaxAnim: s = 0.24, attackFinisher: r = false, comboStep: a = -1,
 skillAnim: o = 0, skillMaxAnim: c = 0.36, skillPose: l = "cast", evadeLock: h = 0, castCount: d = 0, whirlwind: m = false, overdrive: g = false,
 ultActive: y = false, ultMorph: _ = 0, facingX: f = 0, facingY: p = 1, flourish: b = 0, clothSim: T = true, weaponAuraTint: v = null, weaponSurge: C = false },
 x, M = 0.016) {
  let u = i27.userData;
  if (!u) return;
  let S = n > 2e-3 || b > 5e-3, w = n > 2e-3 ? 1 - Math.min(1, n / Math.max(0.14, s || 0.24)) : Math.min(1, 1 - b), A = n > 2e-3 ? Math.sin(w * Math.PI) : Math.sin(Math.min(1,
 b) * Math.PI), L = o > 4e-3 && o >= n, B = L ? 1 - Math.min(1, o / Math.max(0.18, c || 0.36)) : 0, O = L ? Math.sin(B * Math.PI) : 0, N = a >= 0 ? a : d % 3,
 z = r || n > 2e-3 && N === 2, H = m ? x * 24 : Math.atan2(f || 0, p || 1e-3), Z = H - u.yaw;
  for (; Z > Math.PI; ) Z -= Math.PI * 2;
  for (; Z < -Math.PI; ) Z += Math.PI * 2;
  u.yaw = m ? H : u.yaw + Z * Math.min(1, M * 19);
  let lt = 0;
  m || (L && l === "pirouette" ? lt = Math.pow(B, 0.82) * Math.PI * 2 : S && z && u.classId === "ronin" && (lt = Math.pow(w, 0.78) * Math.PI * 2)),
 i27.rotation.y = u.yaw + lt;
  let ht = t && !m ? Math.max(-0.22, Math.min(0.22, -Z * 0.45)) : 0;
  u.bank += (ht - u.bank) * Math.min(1, M * 12), u.body.rotation.z = u.bank;
  let ut = e * 3.8, dt = t ? Math.sin(ut) : 0, Pt = t ? Math.max(0, Math.cos(ut)) : 0, mt = t ? Math.max(0, -Math.cos(ut)) : 0, Tt = t ? Math.abs(Math.cos(ut)) * 0.072 : Math.sin(x * 2.4) * 0.024,
 V = y && (u.classId === "paladin" || u.classId === "technomancer") ? 0.24 + Math.sin(x * 3.8) * 0.05 : 0, P = 0;
  if (L ? l === "leap-slam" ? P = Math.sin(B * Math.PI) * 0.68 : l === "pirouette" ? P = O * 0.24 : l === "smite-call" || u.classId === "technomancer" ? P = O * 0.2 : l === "iaido" ? P = -O * 0.15 : (l === "dash" || l === "blink") && (P = O * 0.09) : S && z && (u.classId === "paladin" ? P = Math.sin(w * Math.PI) * 0.44 : u.classId === "technomancer" ? P = A * 0.26 : u.classId === "ronin" && (P = -A * 0.1)),
 u.body.position.y = Math.max(-0.14, Tt + V + P), u.ultGroup && (u.ultGroup.visible = !!y, y && u.ultParts)) {
    if (u.mUltGlow) {
      let W = u.defaultWeaponColor || "#3bf0ff";
      u.classId === "paladin" ? W = _ === 2 ? "#6bf4ff" : _ === 1 ? "#ff7c38" : "#ffd86b" : u.classId === "technomancer" ? W = _ === 2 ? "#ffd86b" : _ === 1 ? "#d46bff" : "#5ceeff" : u.classId === "ronin" ? W = _ === 2 ? "#7cf5ff" : _ === 1 ? "#ff4733" : "#ff2e7e" : u.classId === "hexslinger" ? W = _ === 2 ? "#ff3ec9" : _ === 1 ? "#ffd86b" : "#b86bff" : u.classId === "necrorigger" && (W = _ === 2 ? "#ff4f7e" : _ === 1 ? "#7bff42" : "#2dffb5"),
 u.mUltGlow.emissive.set(W);
    }
    for (let W of u.ultParts.wings) {
      let Y = Math.sin(x * 4.8 + W.tier * 0.9);
      W.piv.rotation.y = Y * 0.34 * W.dir, W.piv.rotation.z = Math.cos(x * 4.8 + W.tier) * 0.14 * W.dir;
    }
    for (let W = 0; W < u.ultParts.rings.length; W++) u.ultParts.rings[W].rotation.z = x * (W % 2 === 0 ? 3.2 : -2.6);
    for (let W of u.ultParts.orbs) {
      let Y = x * 3.4 + W.idx * Math.PI * 2 / Math.max(1, u.ultParts.orbs.length);
      W.mesh.position.x = Math.cos(Y) * W.rad, W.mesh.position.z = Math.sin(Y) * W.rad, W.mesh.rotation.y = x * 5.2;
    }
  }
  let X = t ? 0 : Math.max(A * 0.85, O * 0.9);
  if (L && l === "leap-slam") u.leftLeg.rotation.x = 0.48 * O, u.rightLeg.rotation.x = -0.36 * O, u.leftKnee && u.rightKnee && (u.leftKnee.rotation.x = 0.75 * O,
 u.rightKnee.rotation.x = 0.52 * O);
  else if (X > 0.04) {
    let W = L && l === "iaido" ? 1.35 : 1;
    u.leftLeg.rotation.x = 0.34 * X * W, u.rightLeg.rotation.x = -0.42 * X * W, u.leftKnee && u.rightKnee && (u.leftKnee.rotation.x = 0.24 * X * W,
 u.rightKnee.rotation.x = 0.48 * X * W);
  } else u.leftLeg.rotation.x = dt * 0.72, u.rightLeg.rotation.x = -dt * 0.72, u.leftKnee && u.rightKnee && (u.leftKnee.rotation.x = t ? 0.08 + Pt * 0.92 + Math.max(0,
 dt) * 0.25 : 0.05, u.rightKnee.rotation.x = t ? 0.08 + mt * 0.92 + Math.max(0, -dt) * 0.25 : 0.05);
  u.torso.rotation.x = (t ? 0.16 : Math.sin(x * 2.4) * 0.028) - O * 0.1, u.torso.rotation.z = t ? -dt * 0.055 : Math.cos(x * 1.4) * 0.015;
  let Q = lt > 0 || m ? 0.52 : 0;
  if (u.cape.rotation.x = 0.08 + (t ? 0.38 + Math.sin(ut * 2) * 0.09 : Math.sin(x * 2.1) * 0.055) + O * 0.28 + A * 0.18 + Q, u.cape.rotation.z = Math.max(-0.38,
 Math.min(0.38, -Z * 0.65)) + (t ? dt * 0.08 : Math.sin(x * 1.7) * 0.03), T && u.capeGeo && u.capeBase && x > 0) {
    let W = u.capeGeo.attributes.position, Y = W.array, E = u.capeBase, G = t || S || L || m, K = G ? 0.062 : 0.024, it = G ? 11 : 3.6;
    for (let rt = 0; rt < Y.length; rt += 3) {
      let xt = E[rt], yt = E[rt + 1], At = E[rt + 2], Yt = Math.max(0, -yt / 0.78), $t = Math.sin(x * it - Yt * 4.2 + xt * 5) * K * Yt * Yt,
 F = Math.cos(x * (it * 1.35) + xt * 9) * (K * 0.45) * Yt;
      Y[rt] = xt + F * 0.45, Y[rt + 2] = At + $t;
    }
    W.needsUpdate = true;
  }
  if (u.spinner) {
    let W = 1 + Math.max(A * 4.5, O * 6);
    u.spinner.rotation.y = x * 2.8 * W, u.spinner.rotation.z = Math.sin(x * 2.1) * 0.38;
  }
  if (u.offhandRing && (u.offhandRing.rotation.z = -x * (3.4 + O * 6 + A * 3)), u.backHalo && (u.backHalo.rotation.z = x * (0.65 + O * 2.5)),
 u.censer && (u.censer.rotation.x = (t ? 0.28 + Math.sin(ut * 2) * 0.18 : Math.sin(x * 2.6) * 0.12) + A * 0.65 + O * 0.45, u.censer.rotation.z = Math.cos(x * 2.2) * 0.14 - Z * 0.45),
 u.aura) {
    u.aura.rotation.z = x * 0.8;
    let W = 1.32 + Math.sin(x * 3.4) * 0.08 + O * 0.42 + (z ? A * 0.28 : 0);
    u.aura.scale.set(W, W, 1);
  }
  if (u.castSigil) {
    let W = Math.max(O, z ? A * 0.85 : u.classId === "technomancer" && N === 1 ? A * 0.65 : 0);
    if (u.castSigil.visible = W > 0.06, u.castSigil.visible) {
      u.castSigil.material.color.set(v || u.defaultWeaponColor || "#3bf0ff"), u.castSigil.material.opacity = Math.min(0.92, W * 0.92);
      let Y = 0.42 + W * 0.56;
      u.castSigil.scale.set(Y, Y, 1), u.castSigil.rotation.z = x * 5.2;
    }
  }
  if (u.gunFlashes?.length) for (let W of u.gunFlashes) W.visible = false;
  if (u.weaponAura) {
    u.weaponAura.material.color.set(v || u.defaultWeaponColor || "#3bf0ff");
    let W = C ? 0.36 + 0.16 * Math.sin(x * 9.5) : 0;
    u.weaponAura.material.opacity = m || g ? 0.82 : Math.min(0.92, 0.16 + W + A * (z ? 0.74 : 0.56) + O * 0.62);
  }
  u.body.position.z = 0;
  let et = (W) => W < 0.18 ? -Math.sin(W / 0.18 * (Math.PI * 0.5)) * 0.26 : W < 0.52 ? Math.pow((W - 0.18) / 0.34, 0.58) : Math.pow(1 - (W - 0.52) / 0.48,
 1.35);
  if (m) u.torso.rotation.x = 0.24, u.rightArm.rotation.set(-0.22, 0, -1.46), u.rightElbow.rotation.set(-0.28, 0, 0), u.leftArm.rotation.set(-0.22,
 0, 1.32), u.leftElbow.rotation.set(-0.38, 0, 0), u.torso.rotation.y = 0.42;
  else if (L || h > 0.02) {
    let W = h > 0.02 && !L ? "dash" : l || "cast", Y = Math.max(O, Math.min(1, h / 0.22));
    if (W === "dash" || W === "blink") u.body.position.z = Y * 0.26, u.torso.rotation.x = 0.54 * Y, u.torso.rotation.y = -0.22 * Y, u.rightArm.rotation.set(0.45 * Y - 0.2,
 0, -0.38), u.rightElbow.rotation.set(-0.48, 0, 0), u.leftArm.rotation.set(0.52 * Y - 0.15, 0, 0.38), u.leftElbow.rotation.set(-0.52, 0, 0);
    else if (W === "leap-slam") {
      let E = B < 0.46 ? -(B / 0.46) : Math.min(1, (B - 0.46) / 0.26);
      u.body.position.z = Math.max(0, E) * 0.28, u.torso.rotation.x = E * 0.42, u.rightArm.rotation.set(-1.35 + E * 1.65, 0, -0.16), u.rightElbow.rotation.set(-0.45 + Math.max(0,
 E) * 0.35, 0, 0), u.leftArm.rotation.set(-0.62, 0.52, 0.18), u.leftElbow.rotation.set(-0.38, 0, 0), u.torso.rotation.y = E * 0.36;
    } else if (W === "pirouette") {
      u.torso.rotation.x = -0.1 * Y, u.rightArm.rotation.set(-1.46, -0.58, -0.35), u.rightElbow.rotation.set(-0.08, 0, 0), u.leftArm.rotation.set(-1.46,
 0.58, 0.35), u.leftElbow.rotation.set(-0.08, 0, 0), u.torso.rotation.y = 0;
      for (let E of u.gunFlashes) E.visible = Y > 0.18, E.material.opacity = Y * 0.88, E.scale.setScalar(0.38 + Y * 0.32), E.rotation.z = x * 18;
    } else if (W === "rail-snipe") {
      let E = B < 0.22 ? B / 0.22 : Math.max(0, 1 - (B - 0.22) / 0.78);
      u.body.position.z = -E * 0.24, u.torso.rotation.x = -E * 0.22, u.rightArm.rotation.set(-1.52 - E * 0.38, 0.12, -0.05), u.rightElbow.rotation.set(-0.08 - E * 0.25,
 0, 0), u.leftArm.rotation.set(-1.48 - E * 0.34, -0.18, 0.05), u.leftElbow.rotation.set(-0.14 - E * 0.22, 0, 0), u.torso.rotation.y = -0.12;
      for (let G of u.gunFlashes) G.visible = E > 0.22, G.material.opacity = E * 0.95, G.scale.setScalar(0.45 + E * 0.45), G.rotation.z = x * 16;
    } else if (W === "iaido") {
      let E = et(B);
      u.body.position.z = Math.max(0, E) * 0.3, u.torso.rotation.x = 0.26 * Y, u.rightArm.rotation.set(-0.85 - E * 0.75, 0.82 - E * 1.95, -0.62),
 u.rightElbow.rotation.set(-0.72 + Math.max(0, E) * 0.58, 0, 0), u.leftArm.rotation.set(-0.22, 0.48, 0.28), u.leftElbow.rotation.set(-0.58, 0,
 0), u.torso.rotation.y = 0.56 - E * 1.18;
    } else if (W === "nova-hurl") {
      let E = et(B);
      u.body.position.z = Math.max(0, E) * 0.18, u.torso.rotation.x = 0.18 * Math.max(0, E) - 0.12 * (1 - Math.max(0, E)), u.rightArm.rotation.set(-1.55 * Y - 0.25,
 -0.15, -0.22), u.rightElbow.rotation.set(-0.22, 0, 0), u.leftArm.rotation.set(-1.62 * Y - 0.25, 0.18, 0.18), u.leftElbow.rotation.set(-0.18,
 0, 0), u.torso.rotation.y = E * 0.28;
    } else if (W === "summon-rite") u.torso.rotation.x = -0.14 * Y, u.rightArm.rotation.set(-0.78 * Y - 0.32, -0.22, -0.24), u.rightElbow.rotation.set(-0.28,
 0, 0), u.leftArm.rotation.set(-2.28 * Y - 0.25, 0.18, 0.22), u.leftElbow.rotation.set(-0.22, 0, 0), u.torso.rotation.y = -0.24 * Y;
    else if (W === "fan-fire") {
      u.rightArm.rotation.set(-1.48, -0.52 + B * 1.04, -0.18), u.rightElbow.rotation.set(-0.12, 0, 0), u.leftArm.rotation.set(-1.48, 0.52 - B * 1.04,
 0.18), u.leftElbow.rotation.set(-0.12, 0, 0), u.torso.rotation.y = Math.sin(B * Math.PI * 2) * 0.28;
      for (let E of u.gunFlashes) E.visible = Y > 0.2, E.material.opacity = Y * 0.85, E.scale.setScalar(0.36 + Y * 0.3);
    } else u.torso.rotation.x = -0.18 * Y, u.rightArm.rotation.set(-2.58 * Y - 0.32 * (1 - Y), 0, -0.18), u.rightElbow.rotation.set(-0.22, 0,
 0), u.leftArm.rotation.set(-1.35 * Y - 0.45 * (1 - Y), 0.42, 0.22), u.leftElbow.rotation.set(-0.32, 0, 0), u.torso.rotation.y = 0.2 * Y;
  } else if (S) {
    let W = n > 2e-3 ? et(w) : Math.pow(A, 0.7), Y = Math.max(-0.3, W);
    if (u.classId === "ronin") z ? (u.body.position.z = A * 0.24, u.torso.rotation.x = 0.28 * A, u.rightArm.rotation.set(-0.35, -0.15, -1.48),
 u.rightElbow.rotation.set(-0.18, 0, 0), u.leftArm.rotation.set(-0.35, 0.35, 0.95), u.leftElbow.rotation.set(-0.42, 0, 0), u.torso.rotation.y = 0.42) : N === 1 ? (u.body.position.z = Math.max(0,
 Y) * 0.14, u.rightArm.rotation.set(-0.92 - Y * 0.42, 0.85 - Y * 1.95, -0.68), u.rightElbow.rotation.set(-0.68 + Math.max(0, Y) * 0.56, 0, 0),
 u.leftArm.rotation.set(-0.42, -0.38, 0.24), u.leftElbow.rotation.set(-0.42, 0, 0), u.torso.rotation.y = 0.54 - Y * 1.12) : (u.body.position.z = Math.max(0,
 Y) * 0.18, u.rightArm.rotation.set(-1.78 + Y * 2.15, -0.62 + Y * 1.48, -0.48), u.rightElbow.rotation.set(-0.62 + Math.max(0, Y) * 0.54, 0, 0),
 u.leftArm.rotation.set(-0.35, 0.25, 0.24), u.leftElbow.rotation.set(-0.38, 0, 0), u.torso.rotation.y = -0.48 + Y * 1.02);
    else if (u.classId === "necrorigger") z ? (u.body.position.z = Math.max(0, Y) * 0.24, u.torso.rotation.x = 0.24 * Math.max(0, Y), u.rightArm.rotation.set(-2.35 + Y * 2.68,
 -0.18 + Y * 0.55, -0.22), u.rightElbow.rotation.set(-0.48 + Math.max(0, Y) * 0.42, 0, 0), u.leftArm.rotation.set(-2.05 * A - 0.35, 0.25, 0.28),
 u.leftElbow.rotation.set(-0.24, 0, 0), u.torso.rotation.y = -0.32 + Y * 0.78) : N === 1 ? (u.rightArm.rotation.set(-0.72 - Y * 0.95, 0.65 - Y * 1.45,
 -0.58), u.rightElbow.rotation.set(-0.55 + Math.max(0, Y) * 0.38, 0, 0), u.leftArm.rotation.set(-1.45 * Math.max(0, Y) - 0.35, 0.22, 0.16), u.leftElbow.rotation.set(-0.28,
 0, 0), u.torso.rotation.y = 0.42 - Y * 0.88) : (u.body.position.z = Math.max(0, Y) * 0.16, u.rightArm.rotation.set(-1.18, -0.82 + Y * 1.78,
 -0.64), u.rightElbow.rotation.set(-0.48 + Math.max(0, Y) * 0.4, 0, 0), u.leftArm.rotation.set(-0.68, -0.35 * Y, 0.32), u.leftElbow.rotation.set(-0.36,
 0, 0), u.torso.rotation.y = -0.52 + Y * 1.08);
    else if (u.classId === "paladin") z ? (u.body.position.z = Math.max(0, Y) * 0.26, u.torso.rotation.x = Math.max(0, Y) * 0.34 - Math.max(0,
 -Y) * 0.25, u.rightArm.rotation.set(-2.45 + Y * 2.82, 0, -0.14), u.rightElbow.rotation.set(-0.52 + Math.max(0, Y) * 0.48, 0, 0), u.leftArm.rotation.set(-0.68,
 0.52, 0.18), u.leftElbow.rotation.set(-0.35, 0, 0), u.torso.rotation.y = Y * 0.52) : N === 1 ? (u.body.position.z = Math.max(0, Y) * 0.18, u.rightArm.rotation.set(-1.12,
 0.68 - Y * 1.52, -0.58), u.rightElbow.rotation.set(-0.48 + Math.max(0, Y) * 0.36, 0, 0), u.leftArm.rotation.set(-1.18 * Math.max(0, Y) - 0.48,
 0.35, 0.14), u.leftElbow.rotation.set(-0.28, 0, 0), u.torso.rotation.y = 0.38 - Y * 0.82) : (u.body.position.z = Math.max(0, Y) * 0.16, u.rightArm.rotation.set(-1.95 + Y * 2.25,
 -0.42 + Y * 0.95, -0.24), u.rightElbow.rotation.set(-0.55 + Math.max(0, Y) * 0.48, 0, 0), u.leftArm.rotation.set(-0.52, 0.44, 0.15), u.leftElbow.rotation.set(-0.35,
 0, 0), u.torso.rotation.y = -0.34 + Y * 0.76);
    else if (u.classId === "hexslinger") {
      let E = Math.max(0, Y);
      if (z) {
        u.body.position.z = -E * 0.18, u.torso.rotation.x = -E * 0.16, u.rightArm.rotation.set(-1.48 - E * 0.46, -0.08, -0.08), u.rightElbow.rotation.set(-0.1 - E * 0.32,
 0, 0), u.leftArm.rotation.set(-1.48 - E * 0.46, 0.08, 0.08), u.leftElbow.rotation.set(-0.1 - E * 0.32, 0, 0), u.torso.rotation.y = 0;
        for (let G of u.gunDrums) G && (G.rotation.y += M * 36);
        for (let G of u.gunFlashes) G.visible = w < 0.48, G.material.opacity = (1 - w / 0.48) * 0.95, G.scale.setScalar(0.42 + E * 0.38), G.rotation.z = x * 20;
      } else d % 2 === 0 ? (u.body.position.z = -E * 0.08, u.rightArm.rotation.set(-1.44 - E * 0.52, 0, -0.06), u.rightElbow.rotation.set(-0.1 - E * 0.4,
 0, 0), u.leftArm.rotation.set(-1.12, 0.16, 0.12), u.leftElbow.rotation.set(-0.24, 0, 0), u.torso.rotation.y = -E * 0.24, u.gunDrums[0] && (u.gunDrums[0].rotation.y += M * 30),
 u.gunFlashes[0] && w < 0.44 && (u.gunFlashes[0].visible = true, u.gunFlashes[0].material.opacity = (1 - w / 0.44) * 0.92, u.gunFlashes[0].scale.setScalar(0.34 + E * 0.3),
 u.gunFlashes[0].rotation.z = x * 18)) : (u.body.position.z = -E * 0.08, u.leftArm.rotation.set(-1.44 - E * 0.52, -0.06, 0.06), u.leftElbow.rotation.set(-0.1 - E * 0.4,
 0, 0), u.rightArm.rotation.set(-1.12, -0.16, -0.12), u.rightElbow.rotation.set(-0.24, 0, 0), u.torso.rotation.y = E * 0.24, u.gunDrums[1] && (u.gunDrums[1].rotation.y += M * 30),
 u.gunFlashes[1] && w < 0.44 && (u.gunFlashes[1].visible = true, u.gunFlashes[1].material.opacity = (1 - w / 0.44) * 0.92, u.gunFlashes[1].scale.setScalar(0.34 + E * 0.3),
 u.gunFlashes[1].rotation.z = -x * 18));
    } else {
      let E = Math.max(0, Y);
      z ? (u.body.position.z = E * 0.14, u.torso.rotation.x = -0.14 * A, u.rightArm.rotation.set(-1.82 * A - 0.35, -0.18, -0.24), u.rightElbow.rotation.set(-0.22,
 0, 0), u.leftArm.rotation.set(-1.72 * A - 0.3, 0.22, 0.22), u.leftElbow.rotation.set(-0.2, 0, 0), u.torso.rotation.y = Math.sin(w * Math.PI * 2) * 0.24) : N === 1 ? (u.leftArm.rotation.set(-1.62 * E - 0.35,
 0.18, 0.12), u.leftElbow.rotation.set(-0.45 + E * 0.42, 0, 0), u.rightArm.rotation.set(-0.62, -0.22, -0.18), u.rightElbow.rotation.set(-0.3,
 0, 0), u.torso.rotation.y = -E * 0.34) : (u.rightArm.rotation.set(-1.18 - E * 0.62, 0, -0.14), u.rightElbow.rotation.set(-0.35 + E * 0.3, 0,
 0), u.leftArm.rotation.set(-0.85 * E - 0.25, 0.22, 0.15), u.leftElbow.rotation.set(-0.35, 0, 0), u.torso.rotation.y = E * 0.32);
    }
  } else {
    u.torso.rotation.y = t ? -dt * 0.12 : Math.sin(x * 1.5) * 0.055;
    let W = Math.sin(x * 2.4) * 0.035;
    u.classId === "hexslinger" ? (u.rightArm.rotation.set(-0.52 - dt * 0.42 + W, 0, -0.09), u.rightElbow.rotation.set(-0.38 - Math.max(0, dt) * 0.25,
 0, 0), u.leftArm.rotation.set(-0.52 + dt * 0.42 + W, 0, 0.09), u.leftElbow.rotation.set(-0.38 - Math.max(0, -dt) * 0.25, 0, 0)) : u.classId === "paladin" ? (u.rightArm.rotation.set(-0.32 - dt * 0.45 + W,
 0, -0.14), u.rightElbow.rotation.set(-0.28 - Math.max(0, dt) * 0.22, 0, 0), u.leftArm.rotation.set(-0.44 + dt * 0.22, 0.34, 0.12), u.leftElbow.rotation.set(-0.32,
 0, 0)) : (u.rightArm.rotation.set(-0.34 - dt * 0.48 + W, 0, -0.13), u.rightElbow.rotation.set(-0.26 - Math.max(0, dt) * 0.24, 0, 0), u.leftArm.rotation.set(-0.22 + dt * 0.48 - W,
 0, 0.13), u.leftElbow.rotation.set(-0.32 - Math.max(0, -dt) * 0.24, 0, 0));
  }
  u.head.rotation.y = -u.torso.rotation.y * 0.52, u.head.rotation.x = t ? -0.08 : Math.sin(x * 1.9) * 0.025;
}
function wu(i27 = false) {
  let t = new bt(), e = i27 ? "#3bf0ff" : "#2dffb5", n = ie(i27 ? "#c9a050" : "#1f2b28", 0.88, 0.22), s = jt(e, 2.2);
  if (i27) {
    D(t, U.ico, s, 0, 0, 0, 0.26, 0.26, 0.26, 0, 0, 0, false);
    let r = D(t, U.thinTorus, n, 0, 0, 0, 0.5, 0.5, 0.5, 0.4, 0, 0, false), a = D(t, U.thinTorus, s, 0, 0, 0, 0.38, 0.38, 0.38, -0.5, 0.4, 0,
 false);
    t.userData.rings = [r, a];
  } else {
    D(t, U.dome, n, 0, 0.02, 0, 0.36, 0.3, 0.4);
    let r = D(t, U.oct, s, 0, 0, 0.18, 0.16, 0.08, 0.08, 0, 0, 0, false), a = D(t, U.torus, n, 0, 0.06, 0, 0.6, 0.6, 0.6, Math.PI / 2, 0, 0,
 false);
    D(t, U.cone, s, -0.12, -0.18, 0, 0.07, 0.22, 0.07, Math.PI, 0, 0, false), D(t, U.cone, s, 0.12, -0.18, 0, 0.07, 0.22, 0.07, Math.PI, 0, 0,
 false);
    let o = new bt();
    o.visible = false;
    let c = jt("#ff4d7e", 2.7, false);
    c.side = Ut, D(o, U.thinTorus, c, 0, 0.02, 0, 0.94, 0.94, 0.94, Math.PI / 2, 0, 0, false);
    for (let d = 0; d < 4; d++) {
      let m = d * Math.PI / 2;
      D(o, Xn, c, Math.cos(m) * 0.38, 0.02, Math.sin(m) * 0.38, 0.38, 0.38, 0.55, Math.PI / 2, 0, m, false).rotation.set(Math.PI / 2, 0, m + 0.5);
    }
    t.add(o);
    let l = new bt();
    l.visible = false;
    let h = jt("#5ceeff", 2.7, false);
    D(l, U.oct, h, 0, 0.28, 0, 0.22, 0.34, 0.22, 0, 0, 0, false), D(l, U.thinTorus, h, 0, 0.28, 0, 0.52, 0.52, 0.52, 0.55, 0, 0, false), t.add(l),
 t.userData = { rings: [a], reaperRing: o, prismCore: l, visor: r, mGlow: s };
  }
  return t;
}
function Eu(i27, t = null) {
  let e = new bt(), n = Rr(t);
  if (i27.kind === "turret") {
    let a = ie("#d4a052", 0.9, 0.22), o = ie("#231d30", 0.78, 0.32), c = jt(i27.color || "#d28cff", 2.4, false);
    if (n.rune) {
      let y = new tt(U.plane, new gt({ map: n.rune, color: i27.color || "#d28cff", transparent: true, opacity: 0.72, depthWrite: false, blending: _t,
 toneMapped: false }));
      y.rotation.x = -Math.PI / 2, y.position.y = 0.035, y.scale.set(1.45, 1.45, 1), e.add(y), e.userData.baseRune = y;
    }
    D(e, U.cyl, o, 0, 0.42, 0, 0.36, 0.28, 0.36), D(e, U.torus, a, 0, 0.54, 0, 0.42, 0.42, 0.42, Math.PI / 2, 0, 0);
    for (let y = 0; y < 3; y++) {
      let _ = y * Math.PI * 2 / 3 + 0.35, f = new bt();
      f.rotation.y = _, e.add(f), D(f, U.taperCyl, o, 0, 0.24, 0.34, 0.11, 0.62, 0.11, 0.68, 0, 0), D(f, U.oct, a, 0, 0.08, 0.56, 0.14, 0.12,
 0.18);
    }
    let l = new bt();
    l.position.set(0, 0.68, 0), e.add(l), D(l, U.dome, o, 0, 0.04, -0.04, 0.48, 0.36, 0.54), D(l, U.arcTorus, a, 0, 0.14, -0.02, 0.48, 0.48,
 0.48, 0, 0, 0);
    let h = D(l, U.cyl, c, 0, 0.08, -0.08, 0.3, 0.22, 0.3, 0, 0, Math.PI / 2, false), d = D(l, U.thinTorus, c, 0, 0.38, 0, 0.46, 0.46, 0.46,
 Math.PI / 3, 0, 0, false), m = new bt();
    l.add(m);
    let g = [];
    for (let y of [-0.13, 0.13]) if (D(m, U.cyl, o, y, 0.08, 0.34, 0.075, 0.64, 0.075, Math.PI / 2, 0, 0), D(m, U.torus, a, y, 0.08, 0.56, 0.11,
 0.11, 0.11), D(m, U.oct, c, y, 0.08, 0.66, 0.07, 0.07, 0.12, 0, 0, 0, false), n.starburst || n.radial) {
      let _ = new tt(U.plane, new gt({ map: n.starburst || n.radial, color: i27.color || "#3bf0ff", transparent: true, opacity: 0, depthWrite: false,
 blending: _t, side: Ut, toneMapped: false }));
      _.position.set(y, 0.08, 0.76), _.visible = false, m.add(_), g.push(_);
    }
    return e.userData = { ...e.userData, kind: "turret", yawGroup: l, barrelGroup: m, drum: h, halo: d, muzzleFlashes: g, yaw: 0 }, e;
  }
  if (i27.kind === "colossus") {
    let a = new bt();
    e.add(a);
    let o = i27.morph || 0, c = o === 1 ? "#7bff42" : o === 2 ? "#ff4f7e" : "#2dffb5", l = n.armorBump ? { bumpMap: n.armorBump, bumpScale: 0.02,
 side: Ut } : { side: Ut }, h = ie(o === 1 ? "#1c291b" : "#162120", 0.82, 0.28, l), d = ie(o === 2 ? "#d8b06a" : "#aebfb6", 0.72, 0.32, l), m = ie("#0c1012",
 0.6, 0.42, { side: Ut }), g = jt(c, 2.5, false);
    if (g.side = Ut, n.rune || n.radial) {
      let C = new tt(U.plane, new gt({ map: o === 1 && n.rune ? n.rune : n.radial || n.rune, color: c, transparent: true, opacity: o === 1 ? 0.62 : 0.44,
 depthWrite: false, blending: _t, toneMapped: false }));
      C.rotation.x = -Math.PI / 2, C.position.y = 0.035;
      let x = o === 1 ? 3.4 : 2.3;
      C.scale.set(x, x, 1), e.add(C), e.userData.aura = C, e.userData.auraRad = x;
    }
    let y = null, _ = null;
    for (let [C, x] of [[-1, (M) => {
      y = M;
    }], [1, (M) => {
      _ = M;
    }]]) {
      let M = new bt();
      M.position.set(C * 0.22, 0.66, 0), a.add(M), D(M, U.taperCyl, m, 0, -0.18, 0, 0.24, 0.36, 0.25, 0, 0, Math.PI), D(M, Cr, d, 0, -0.44, 0,
 1.42, 1.25, 1.42), D(M, yc, h, 0, -0.64, 0.02, 1.4, 1.2, 1.4), x(M);
    }
    D(a, ci, h, 0, 0.66, 0, 1.56, 1.32, 1.46), D(a, Oi, m, 0, 0.68, 0, 1.32, 0.95, 1.28);
    let f = D(a, U.oct, g, 0, 1.08, 0.22, 0.26, 0.36, 0.18, 0, 0, 0, false);
    for (let C of [1.22, 1.08, 0.94]) D(a, U.arcTorus, d, 0, C, 0.06, 0.56, 0.48, 0.48, Math.PI / 2, 0, -Math.PI * 0.08);
    for (let C of [-0.22, 0.22]) D(a, U.taperCyl, d, C, 1.38, -0.22, 0.14, 0.52, 0.14, -0.35, 0, C * 0.5), D(a, U.oct, g, C, 1.64, -0.3, 0.12,
 0.18, 0.12, 0, 0, 0, false);
    D(a, U.dome, d, 0, 1.48, 0.05, 0.36, 0.34, 0.38), D(a, U.oct, m, 0, 1.42, 0.18, 0.24, 0.2, 0.18), D(a, U.sphere, g, -0.08, 1.48, 0.24, 0.075,
 0.045, 0.04, 0, 0, -0.18, false), D(a, U.sphere, g, 0.08, 1.48, 0.24, 0.075, 0.045, 0.04, 0, 0, 0.18, false), D(a, U.cone, d, -0.19, 1.78, 0.02,
 0.1, 0.48, 0.1, 0.22, 0, 0.42), D(a, U.cone, d, 0.19, 1.78, 0.02, 0.1, 0.48, 0.1, 0.22, 0, -0.42);
    let p = null;
    o === 2 && (p = D(a, U.thinTorus, g, 0, 1.96, 0, 0.78, 0.78, 0.78, Math.PI / 2, 0, 0, false));
    let b = new bt();
    b.position.set(0.46, 1.28, 0), a.add(b), D(b, U.dome, d, 0.05, 0.02, 0, 0.4, 0.32, 0.42, 0, 0, -0.55), D(b, U.flareCyl, h, 0.06, -0.28, 0.08,
 0.22, 0.44, 0.22, -0.32, 0, 0), D(b, Go, g, 0.06, -0.44, 0.24, 1.15, 1.15, 1.35, 0, 0, 0, false).rotation.set(1.15, -Math.PI / 2, 0);
    let v = new bt();
    return v.position.set(-0.46, 1.28, 0), a.add(v), D(v, U.dome, d, -0.05, 0.02, 0, 0.4, 0.32, 0.42, 0, 0, 0.55), D(v, U.cyl, h, -0.06, -0.26,
 0.22, 0.24, 0.62, 0.24, Math.PI / 3, 0, 0), D(v, U.oct, g, -0.06, -0.42, 0.48, 0.18, 0.18, 0.22, 0, 0, 0, false), a.scale.setScalar(1.62), e.userData = {
 ...e.userData, kind: "colossus", body: a, leftLeg: y, rightLeg: _, leftArm: v, rightArm: b, reactor: f, crownHalo: p, yaw: 0 }, e;
  }
  let s = ui(i27.classId || "technomancer", null), r = new gt({ color: i27.color || "#3bf0ff", transparent: true, opacity: 0.58, depthWrite: false,
 blending: _t, toneMapped: false });
  if (s.traverse((a) => {
    a.isMesh && (a.material = r, a.castShadow = false, a.receiveShadow = false);
  }), e.add(s), n.rune) {
    let a = new tt(U.plane, new gt({ map: n.rune, color: i27.color || "#3bf0ff", transparent: true, opacity: 0.72, depthWrite: false, blending: _t,
 toneMapped: false }));
    a.rotation.x = -Math.PI / 2, a.position.y = 0.035, a.scale.set(1.55, 1.55, 1), e.add(a), e.userData.baseRune = a;
  }
  return e.userData = { ...e.userData, kind: i27.kind, holo: s, ghostMat: r }, e;
}
function Au(i27, t, e, n, s = 0.016) {
  let r = i27.userData;
  if (!r) return;
  let a = t.until !== void 0 ? Math.min(1, Math.max(0.15, (t.until - e) / 0.35)) : 1, o = t.born !== void 0 ? Math.min(1, Math.max(0.15, (e - t.born) / 0.22)) : 1;
  if (r.kind === "turret") {
    i27.scale.setScalar(o * a);
    let l = Math.atan2(t.facingX || 0, t.facingY || 1e-3) - r.yaw;
    for (; l > Math.PI; ) l -= Math.PI * 2;
    for (; l < -Math.PI; ) l += Math.PI * 2;
    r.yaw += l * Math.min(1, s * 16), r.yawGroup.rotation.y = r.yaw;
    let h = Math.min(1, (t.recoil || 0) / 0.16);
    if (r.barrelGroup.position.z = -h * 0.16, r.barrelGroup.rotation.x = -h * 0.1, r.muzzleFlashes?.length) {
      let d = (t.barrelSide || 0) % r.muzzleFlashes.length;
      for (let m = 0; m < r.muzzleFlashes.length; m++) {
        let g = r.muzzleFlashes[m], y = h > 0.32 && m === d;
        g.visible = y, y && (g.material.opacity = h * 0.95, g.scale.setScalar(0.32 + h * 0.36), g.rotation.z = n * 22);
      }
    }
    r.drum && (r.drum.rotation.x = n * 4.5 + h * 1.6), r.halo && (r.halo.rotation.z = -n * 2.8), r.baseRune && (r.baseRune.rotation.z = n * 1.4);
    return;
  }
  if (r.kind === "colossus") {
    let l = Math.atan2(t.facingX || 0, t.facingY || 1e-3) - r.yaw;
    for (; l > Math.PI; ) l -= Math.PI * 2;
    for (; l < -Math.PI; ) l += Math.PI * 2;
    r.yaw += l * Math.min(1, s * 10), i27.rotation.y = r.yaw;
    let h = t.walkDist || 0, d = Math.sin(h * 3.1), m = t.attackAnim > 0 ? 1 - Math.min(1, t.attackAnim / 0.3) : -1, g = m >= 0 ? m < 0.28 ? -0.35 * (m / 0.28) : Math.sin((m - 0.28) / 0.72 * Math.PI) : 0;
    if (r.body.position.y = Math.abs(Math.cos(h * 3.1)) * 0.08 + Math.max(0, g) * 0.12, r.body.position.z = Math.max(0, g) * 0.36, r.body.rotation.x = 0.08 + g * 0.28,
 r.body.scale.setScalar(1.62 * o * a), r.leftLeg && r.rightLeg && (r.leftLeg.rotation.x = d * 0.56, r.rightLeg.rotation.x = -d * 0.56), r.rightArm && (r.rightArm.rotation.x = d * 0.35 - 0.65 * Math.max(0,
 -g) - Math.max(0, g) * 1.85), r.leftArm && (r.leftArm.rotation.x = -0.35 - d * 0.25 - Math.max(0, g) * 0.65), r.reactor && (r.reactor.rotation.y = n * 2.6),
 r.crownHalo && (r.crownHalo.rotation.z = n * 2.1), r.aura) {
      r.aura.rotation.z = -n * 1.25;
      let y = (r.auraRad || 2.3) * (1 + Math.sin(n * 3.8) * 0.06);
      r.aura.scale.set(y, y, 1);
    }
    return;
  }
  if (r.holo) {
    if (r.ghostMat) {
      let c = 0.52 + 0.14 * Math.sin(n * 18 + t.id);
      r.ghostMat.opacity = c * a;
    }
    if (r.baseRune) {
      r.baseRune.rotation.z = -n * 2.6;
      let c = 1.45 + Math.sin(n * 6) * 0.14;
      r.baseRune.scale.set(c, c, 1);
    }
    qn(r.holo, { moving: false, walkDist: 0, attackAnim: t.attackAnim || 0, skillAnim: r.kind === "decoy" ? 0.22 : 0, castCount: t.id || 0, facingX: t.facingX || 0,
 facingY: t.facingY || 1, clothSim: false }, n, s);
  }
}
function Cu(i27, t = null) {
  let e = new bt(), n = new bt();
  e.add(n);
  let s = Rr(t), r = i27.rank >= 3, a = i27.rank === 2, o = r ? 1.78 : a ? 1.24 : 1, c = r ? ["#ff3d7f", "#42e8ff", "#ff6e24", "#ffd147"][(i27.bossIdx ?? 0) % 4] : a ? "#ffd147" : i27.color || "#ff4a68",
 l = s.armorBump ? { bumpMap: s.armorBump, bumpScale: 0.02, side: Ut } : { side: Ut }, h = ie(r ? "#1c1424" : a ? "#2e2418" : "#231f2e", 0.8,
 0.28, l), d = ie(a ? "#dfa948" : "#6c6578", 0.76, 0.32, l), m = ie("#0d0c13", 0.6, 0.42, { side: Ut }), g = jt(c, r ? 2.4 : 1.9);
  if (g.side = Ut, i27.rank >= 2 && s.radial) {
    let N = new tt(U.plane, new gt({ map: s.radial, color: r ? "#ff6a29" : "#ffd147", transparent: true, opacity: r ? 0.48 : 0.36, depthWrite: false,
 blending: _t, toneMapped: false }));
    N.rotation.x = -Math.PI / 2, N.position.y = 0.03, N.scale.set(r ? 3.2 : 1.9, r ? 3.2 : 1.9, 1), e.add(N), e.userData.aura = N;
  }
  let y = null, _ = null, f = null, p = null, b = [];
  if (r) {
    for (let [N, z] of [[-1, (H) => {
      f = H;
    }], [1, (H) => {
      p = H;
    }]]) {
      let H = new bt();
      H.position.set(N * 0.22, 0.68, 0), n.add(H), D(H, U.taperCyl, h, 0, -0.2, 0, 0.24, 0.38, 0.25, 0, 0, Math.PI), D(H, Cr, d, 0, -0.46, 0,
 1.35, 1.25, 1.35), D(H, yc, h, 0, -0.66, 0.02, 1.35, 1.2, 1.35), z(H);
    }
    D(n, ci, h, 0, 0.68, 0, 1.55, 1.35, 1.45), D(n, Oi, m, 0, 0.72, 0, 1.38, 1.25, 1.35), D(n, U.oct, g, 0, 1.12, 0.24, 0.24, 0.34, 0.14, 0,
 0, 0, false);
    for (let N of [-1, 1]) {
      let z = new bt();
      z.position.set(N * 0.24, 1.28, -0.16), n.add(z);
      let H = N > 0 ? As : Cs;
      D(z, H, d, 0, -0.1, 0, 3.2, 2.8, 1.6, 0.12, -N * 0.32, N * 0.15), D(z, H, g, 0, -0.14, -0.02, 2.8, 2.3, 1.1, 0.12, -N * 0.32, N * 0.15,
 false), b.push({ wing: z, dir: N });
    }
    D(n, U.dome, h, 0, 1.48, 0.04, 0.36, 0.36, 0.38), D(n, U.oct, d, 0, 1.44, 0.18, 0.24, 0.22, 0.18), D(n, U.taperCyl, g, 0, 1.5, 0.25, 0.04,
 0.22, 0.04, 0, 0, Math.PI / 2, false), D(n, U.cone, d, -0.18, 1.82, 0.02, 0.11, 0.54, 0.11, 0.25, 0, 0.48), D(n, U.cone, d, 0.18, 1.82, 0.02,
 0.11, 0.54, 0.11, 0.25, 0, -0.48);
    for (let [N, z] of [[-1, (H) => {
      y = H;
    }], [1, (H) => {
      _ = H;
    }]]) {
      let H = new bt();
      H.position.set(N * 0.44, 1.28, 0), n.add(H), D(H, U.dome, d, N * 0.05, 0.02, 0, 0.38, 0.3, 0.4, 0, 0, -N * 0.55), D(H, U.cone, d, N * 0.16,
 0.18, 0, 0.08, 0.28, 0.08, 0, 0, -N * 0.55), D(H, U.flareCyl, h, N * 0.06, -0.28, 0.08, 0.2, 0.44, 0.2, -0.32, 0, 0), D(H, Xn, g, N * 0.06,
 -0.46, 0.22, 1.1, 1.1, 1.2, 0, 0, 0, false).rotation.set(1.25, Math.PI / 2, 0), z(H);
    }
  } else if (i27.kind === "weaver") {
    D(n, U.sphere, h, 0, 0.44, -0.26, 0.58, 0.46, 0.72), D(n, U.oct, g, 0, 0.5, -0.28, 0.36, 0.32, 0.46, 0, 0, 0, false), D(n, U.dome, h, 0,
 0.38, 0.22, 0.38, 0.32, 0.4), D(n, U.sphere, g, -0.08, 0.43, 0.38, 0.07, 0.05, 0.04, 0, 0, 0, false), D(n, U.sphere, g, 0.08, 0.43, 0.38, 0.07,
 0.05, 0.04, 0, 0, 0, false);
    let N = [];
    for (let z of [-1, 1]) for (let H = -1; H <= 1; H++) {
      let Z = new bt();
      Z.position.set(z * 0.18, 0.38, H * 0.2), n.add(Z), D(Z, U.taperCyl, d, z * 0.24, 0.1, 0, 0.065, 0.48, 0.065, 0, 0, -z * 1.12), D(Z, U.cone,
 h, z * 0.48, -0.16, 0, 0.075, 0.5, 0.075, Math.PI, 0, z * 0.22), N.push({ piv: Z, dir: z, k: H });
    }
    e.userData.spiderLegs = N;
  } else if (i27.kind === "acolyte") D(n, Oi, h, 0, 0.92, 0, 1.25, 1.95, 1.2), D(n, ci, h, 0, 0.68, 0, 0.9, 0.78, 0.88), D(n, Su, m, 0, 1.26,
 0.02, 1.05, 1.12, 1.05), D(n, U.taperCyl, g, 0, 1.26, 0.14, 0.03, 0.14, 0.03, 0, 0, Math.PI / 2, false), _ = new bt(), _.position.set(0.26,
 1.04, 0.06), n.add(_), D(_, U.taperCyl, d, 0, 0.05, 0.18, 0.04, 1.28, 0.04, 0.35, 0, 0), D(_, U.oct, g, 0, 0.62, 0.38, 0.18, 0.24, 0.18, 0,
 0, 0, false);
  else if (i27.kind === "juggernaut") {
    for (let [N, z] of [[-1, (H) => {
      f = H;
    }], [1, (H) => {
      p = H;
    }]]) {
      let H = new bt();
      H.position.set(N * 0.21, 0.54, 0), n.add(H), D(H, Cr, h, 0, -0.26, 0, 1.55, 1.35, 1.55), z(H);
    }
    D(n, ci, h, 0, 0.52, 0, 1.52, 1.28, 1.48), D(n, U.oct, g, 0, 0.92, 0.22, 0.28, 0.24, 0.12, 0, 0, 0, false), D(n, U.dome, d, 0, 1.22, 0.08,
 0.34, 0.28, 0.34), D(n, U.taperCyl, g, 0, 1.26, 0.24, 0.035, 0.18, 0.035, 0, 0, Math.PI / 2, false);
    for (let [N, z] of [[-1, (H) => {
      y = H;
    }], [1, (H) => {
      _ = H;
    }]]) {
      let H = new bt();
      H.position.set(N * 0.44, 1.06, 0), n.add(H), D(H, U.dome, d, N * 0.04, 0, 0, 0.34, 0.28, 0.36, 0, 0, -N * 0.5), D(H, U.flareCyl, h, N * 0.06,
 -0.32, 0.1, 0.26, 0.46, 0.28, -0.35, 0, 0), z(H);
    }
  } else {
    for (let [N, z] of [[-1, (H) => {
      f = H;
    }], [1, (H) => {
      p = H;
    }]]) {
      let H = new bt();
      H.position.set(N * 0.14, 0.54, 0), n.add(H), D(H, Cr, h, 0, -0.26, 0, 1, 1.25, 1.05), z(H);
    }
    D(n, ci, h, 0, 0.52, 0.02, 0.92, 0.92, 0.92, 0.38, 0, 0);
    for (let N = 0; N < 3; N++) D(n, U.cone, g, 0, 0.74 + N * 0.13, -0.1 + N * 0.04, 0.06, 0.2, 0.08, -0.85, 0, 0, false);
    D(n, U.dome, d, 0, 1.04, 0.22, 0.26, 0.22, 0.3, 0.25, 0, 0), D(n, U.taperCyl, g, 0, 1.04, 0.35, 0.03, 0.15, 0.03, 0, 0, Math.PI / 2, false);
    for (let [N, z] of [[-1, (H) => {
      y = H;
    }], [1, (H) => {
      _ = H;
    }]]) {
      let H = new bt();
      H.position.set(N * 0.25, 0.92, 0.12), n.add(H), D(H, U.taperCyl, h, 0, -0.12, 0.06, 0.1, 0.26, 0.1, -0.5, 0, 0), D(H, Xn, g, 0, -0.18,
 0.16, 0.55, 0.55, 0.85, 0, 0, 0, false).rotation.set(1.48, Math.PI / 2, 0), z(H);
    }
  }
  let T = new tt(U.ico, new gt({ color: "#3bf0ff", wireframe: true, transparent: true, opacity: 0.36, depthWrite: false, blending: _t, toneMapped: false }));
  T.position.y = 0.85, T.scale.set(1.5, 1.8, 1.5), T.visible = false, n.add(T);
  let v = new bt();
  v.position.y = r ? 2.15 : 1.58, v.visible = false;
  let C = jt("#ffe066", 2.6, false);
  for (let N = 0; N < 3; N++) {
    let z = N * Math.PI * 2 / 3;
    D(v, U.oct, C, Math.cos(z) * 0.32, 0, Math.sin(z) * 0.32, 0.11, 0.15, 0.11, 0, 0, 0, false);
  }
  n.add(v);
  let x = s.flame ? hi(s, "#ff5e1a", "#ffea9f", 0.65) : null;
  x && (x.position.y = 0.55, x.visible = false, n.add(x));
  let M = s.rune ? new tt(U.plane, new gt({ map: s.rune, color: "#38e8ff", transparent: true, opacity: 0.68, depthWrite: false, blending: _t,
 toneMapped: false })) : null;
  M && (M.rotation.x = -Math.PI / 2, M.position.y = 0.04, M.scale.set(1.25 * o, 1.25 * o, 1), M.visible = false, e.add(M));
  let u = new bt();
  u.position.y = 0.78 * o, u.visible = false;
  let S = jt("#d278ff", 2.6, false), w = [];
  for (let N = 0; N < 3; N++) {
    let z = D(u, U.oct, S, 0, 0, 0, 0.1 * o, 0.2 * o, 0.1 * o, 0, 0, 0, false);
    w.push(z);
  }
  e.add(u);
  let A = s.vortexSpiral || s.rune ? new tt(U.plane, new gt({ map: s.vortexSpiral || s.rune, color: "#8aff3b", transparent: true, opacity: 0.62,
 depthWrite: false, blending: _t, toneMapped: false })) : null;
  A && (A.rotation.x = -Math.PI / 2, A.position.y = 0.042, A.scale.set(1.38 * o, 1.38 * o, 1), A.visible = false, e.add(A));
  let L = new bt();
  L.position.y = (r ? 2.42 : 1.78) * (r ? 1 : o), L.visible = false;
  let B = jt("#ffd859", 2.8, false);
  D(L, U.thinTorus, B, 0, 0, 0, 0.42, 0.42, 0.42, Math.PI / 2, 0, 0, false), D(L, U.oct, B, 0, 0.04, 0, 0.13, 0.18, 0.05, 0, 0, 0, false), n.add(L);
  let O = r && (s.shockwave || s.rune) ? new tt(U.plane, new gt({ map: s.shockwave || s.rune, color: "#ff6e24", transparent: true, opacity: 0,
 depthWrite: false, blending: _t, toneMapped: false })) : null;
  return O && (O.rotation.x = -Math.PI / 2, O.position.y = 0.045, O.visible = false, e.add(O)), n.scale.setScalar(o), e.userData = { ...e.userData,
 body: n, leftArm: y, rightArm: _, leftLeg: f, rightLeg: p, extraSpin: b, shieldMesh: T, stunHalo: v, burnFire: x, frostRing: M, hexGroup: u,
 hexShards: w, plagueRing: A, coinHalo: L, novaTelegraph: O, mCarapace: h, baseColor: new Ht(h.color), yaw: 0, scale: o }, e;
}
function Ru(i27, t, e, n, s = 0.016) {
  let r = i27.userData;
  if (!r) return;
  let a = e < t.stunUntil, o = e < t.burnUntil, c = e < t.slowUntil, l = !!(t.plaguedUntil && e < t.plaguedUntil), h = !!(t.coinMarkedUntil && e < t.coinMarkedUntil),
 d = Math.min(3, t.hexStacks || 0), m = Math.max(0, (t.hitUntil || 0) - e), g = Math.min(1, m / 0.13), _ = Math.atan2(t.facingX || 0, t.facingY || 1e-3) - r.yaw;
  for (; _ > Math.PI; ) _ -= Math.PI * 2;
  for (; _ < -Math.PI; ) _ += Math.PI * 2;
  r.yaw += _ * Math.min(1, s * (a ? 3 : 14)), i27.rotation.y = r.yaw;
  let f = t.walkDist || 0, p = a ? 0 : Math.sin(f * 4.4 + t.id), b = Math.sin(n * 2.8 + t.id * 1.3), T = t.attackAnim > 0 ? 1 - Math.min(1, t.attackAnim / 0.28) : -1,
 v = T >= 0 ? T < 0.26 ? -0.32 * (T / 0.26) : Math.sin((T - 0.26) / 0.74 * Math.PI) : 0;
  t.kind === "acolyte" ? r.body.position.y = 0.18 + Math.sin(n * 3.3 + t.id) * 0.09 + Math.max(0, v) * 0.16 : r.body.position.y = Math.abs(Math.cos(f * 4.4 + t.id)) * 0.048 + Math.max(0,
 b) * 0.018 + Math.max(0, v) * 0.06, r.body.position.z = v * 0.34 - g * 0.18, r.body.rotation.x = v * 0.26 - g * 0.28 + (a ? Math.sin(n * 9 + t.id) * 0.12 : 0),
 r.body.rotation.z = a ? Math.cos(n * 8 + t.id) * 0.14 : p * 0.05;
  let C = r.scale * (1 + g * 0.085);
  if (r.body.scale.set(C, r.scale * (1 - g * 0.06), C), r.leftLeg && r.rightLeg && (r.leftLeg.rotation.x = p * 0.62, r.rightLeg.rotation.x = -p * 0.62),
 r.leftArm && (r.leftArm.rotation.x = -p * 0.48 - v * 1.48 + b * 0.06), r.rightArm && (r.rightArm.rotation.x = p * 0.48 - v * 1.72 - b * 0.06),
 r.spiderLegs) for (let x of r.spiderLegs) {
    let M = Math.sin(f * 7.2 + n * 3.2 + x.k * 1.6 + x.dir);
    x.piv.rotation.y = x.k * 0.35 + M * 0.32, x.piv.rotation.z = Math.max(0, M * x.dir) * 0.18;
  }
  if (r.extraSpin) for (let x of r.extraSpin) {
    let M = Math.sin(n * 3.4 + t.id) + Math.max(0, v) * 0.5;
    x.wing.rotation.y = M * 0.32 * x.dir, x.wing.rotation.z = Math.cos(n * 3.4 + t.id) * 0.12 * x.dir;
  }
  if (r.aura) {
    r.aura.rotation.z = n * (t.rank >= 3 ? -1.1 : 1.4);
    let x = (t.rank >= 3 ? 3.2 : 1.9) * (1 + Math.sin(n * 3.8 + t.id) * 0.06);
    r.aura.scale.set(x, x, 1);
  }
  if (r.shieldMesh.visible = t.shield > 0, r.shieldMesh.visible && (r.shieldMesh.rotation.y = n * 2.1, r.shieldMesh.rotation.x = Math.sin(n * 1.5) * 0.3),
 r.stunHalo && (r.stunHalo.visible = a, a && (r.stunHalo.rotation.y = n * 6.5)), r.burnFire && (r.burnFire.visible = o, o && zi(r.burnFire, n,
 t.id)), r.frostRing && (r.frostRing.visible = c, c && (r.frostRing.rotation.z = -n * 1.5)), r.hexGroup && r.hexShards && (r.hexGroup.visible = d > 0,
 d > 0)) {
    let x = 0.56 * r.scale;
    for (let M = 0; M < 3; M++) {
      let u = r.hexShards[M];
      if (u.visible = M < d, u.visible) {
        let S = n * 3.8 + M * Math.PI * 2 / d;
        u.position.set(Math.cos(S) * x, Math.sin(n * 5.2 + M) * 0.08, Math.sin(S) * x), u.rotation.y = n * 6;
      }
    }
  }
  if (r.plagueRing && (r.plagueRing.visible = l, l && (r.plagueRing.rotation.z = n * 2.4)), r.coinHalo && (r.coinHalo.visible = h, h && (r.coinHalo.rotation.y = n * 4.8)),
 r.novaTelegraph) {
    let x = t.rank >= 3 && t.aggro && t.novaTimer > 0 && t.novaTimer < 1.1;
    if (r.novaTelegraph.visible = x, x) {
      let M = 1 - t.novaTimer / 1.1, u = 1.6 + M * 3.2;
      r.novaTelegraph.scale.set(u, u, 1), r.novaTelegraph.rotation.z = n * 3.5, r.novaTelegraph.material.opacity = 0.25 + M * 0.65;
    }
  }
  g > 0 ? (r.mCarapace.emissive.set("#fff2d0"), r.mCarapace.emissiveIntensity = 1.65 * g + 0.35) : c ? (r.mCarapace.emissive.set("#28d8ff"),
 r.mCarapace.emissiveIntensity = 0.58) : o ? (r.mCarapace.emissive.set("#ff5e1a"), r.mCarapace.emissiveIntensity = 0.6 + Math.sin(n * 14) * 0.2) : l ? (r.mCarapace.emissive.set("#6aff29"),
 r.mCarapace.emissiveIntensity = 0.45) : (r.mCarapace.emissive.set("#000000"), r.mCarapace.emissiveIntensity = 0);
}
function Pu(i27, t) {
  let e = new bt(), n = t?.armorBump ? { bumpMap: t.armorBump, bumpScale: 0.02 } : {}, s = ie("#2d2a38", 0.28, 0.72, n), r = ie("#161520", 0.65,
 0.38, n), a = ie("#d4a454", 0.9, 0.22, n);
  if (i27.kind === "healer") {
    let o = jt("#2dff9e", 1.15), c = jt("#52ffb8", 1.8);
    D(e, U.cyl, s, 0, 0.11, 0, 2.55, 0.22, 2.55), D(e, U.cyl, r, 0, 0.34, 0, 1.82, 0.34, 1.82), D(e, U.torus, a, 0, 0.5, 0, 1.82, 1.82, 1.4,
 Math.PI / 2, 0, 0), D(e, U.cyl, o, 0, 0.49, 0, 1.56, 0.05, 1.56, 0, 0, 0, false), D(e, U.taperCyl, s, 0, 0.92, 0, 0.38, 0.86, 0.38);
    let l = D(e, U.oct, c, 0, 1.58, 0, 0.28, 0.48, 0.28, 0, 0, 0, false), h = D(e, U.thinTorus, c, 0, 1.58, 0, 0.66, 0.66, 0.66, Math.PI / 3,
 0, 0, false), d = D(e, U.thinTorus, a, 0, 1.58, 0, 0.52, 0.52, 0.52, -Math.PI / 4, 0, 0, false), m = [];
    for (let y = 0; y < 5; y++) {
      let _ = D(e, U.oct, c, 0, 0.6, 0, 0.07, 0.1, 0.07, 0, 0, 0, false);
      m.push({ mesh: _, seed: y * 1.25 });
    }
    D(e, U.taperCyl, s, -0.96, 1.22, -1.05, 0.32, 2.25, 0.32), D(e, U.taperCyl, s, 0.96, 1.22, -1.05, 0.32, 2.25, 0.32), D(e, U.arcTorus, a,
 0, 1.75, -1.05, 1.92, 1.45, 1.2, 0, 0, -0.08);
    for (let y of [-0.46, 0, 0.46]) D(e, U.box, jt("#1ad984", 0.72), y, 1.22, -1.08, 0.32, 1.55, 0.04, 0, 0, 0, false);
    let g = ui("necrorigger", t);
    g.position.set(1.25, 0.12, 0.36), g.rotation.y = -0.5, e.add(g), e.userData.anim = (y) => {
      l.rotation.y = y * 1.5, l.position.y = 1.58 + Math.sin(y * 2.4) * 0.08, h.rotation.z = -y * 1.8, d.rotation.y = y * 2.1;
      for (let _ of m) {
        let f = (y * 0.55 + _.seed) % 1, p = _.seed * 2.4 + y * 1.2;
        _.mesh.position.set(Math.cos(p) * (0.55 - f * 0.25), 0.55 + f * 1.35, Math.sin(p) * (0.55 - f * 0.25));
        let b = Math.sin(f * Math.PI) * 0.08;
        _.mesh.scale.set(b, b * 1.35, b);
      }
      qn(g, { facingX: -0.4, facingY: 0.9, clothSim: false }, y, 0.016);
    };
  } else if (i27.kind === "armory") {
    let o = jt("#ff6218", 1.6), c = jt("#ffdf78", 2.8);
    D(e, U.cyl, s, 0, 0.09, 0, 2.85, 0.18, 2.85), D(e, U.rbox, s, -0.68, 0.92, -0.58, 1.25, 1.65, 1.05), D(e, U.taperCyl, r, -0.68, 2.18, -0.58,
 0.82, 1.05, 0.82), D(e, U.dome, o, -0.52, 0.56, -0.02, 0.72, 0.36, 0.38, 0, 0, 0, false);
    let l = hi(t, "#ff6e1f", "#fff3b8", 1.15);
    l.position.set(-0.52, 0.62, 0.04), e.add(l), D(e, U.cyl, r, 0.36, 0.32, 0.38, 0.5, 0.36, 0.5), D(e, U.rbox, ie("#8892a2", 0.94, 0.2), 0.36,
 0.6, 0.38, 0.56, 0.22, 0.26), D(e, U.cone, ie("#8892a2", 0.94, 0.2), 0.74, 0.62, 0.38, 0.2, 0.34, 0.2, 0, 0, -Math.PI / 2);
    let h = D(e, U.box, o, 0.36, 0.72, 0.38, 0.34, 0.025, 0.07, 0, 0.2, 0, false), d = Array.from({ length: 5 }, (_, f) => ({ mesh: D(e, U.oct,
 c, 0.36, 0.74, 0.38, 0.05, 0.05, 0.05, 0, 0, 0, false), ang: f / 5 * Math.PI * 2 + 0.4 }));
    D(e, U.rbox, a, 1.08, 0.88, -0.45, 0.16, 1.45, 0.98);
    let m = D(e, Xn, jt("#3bf0ff", 1.5), 0.96, 0.32, -0.64, 0.78, 0.78, 0.78, 0, 0, 0, false);
    m.rotation.y = Math.PI / 2;
    let g = D(e, Xn, jt("#ff2e7e", 1.5), 0.96, 0.32, -0.26, 0.78, 0.78, 0.78, 0, 0, 0, false);
    g.rotation.y = Math.PI / 2;
    let y = ui("paladin", t);
    y.position.set(0.35, 0.16, -0.22), e.add(y), e.userData.anim = (_) => {
      zi(l, _, 3);
      let f = _ * 0.95 % 1, p = f < 0.42 ? Math.sin(f / 0.42 * Math.PI) : 0;
      qn(y, { facingX: 0, facingY: 1, flourish: p * 0.92, clothSim: false }, _, 0.016);
      let b = f > 0.2 && f < 0.62 ? (f - 0.2) / 0.42 : -1;
      h.material.emissiveIntensity = b >= 0 ? 1.6 + (1 - b) * 1.4 : 1.4;
      for (let T of d) if (b < 0) T.mesh.visible = false;
      else {
        T.mesh.visible = true;
        let v = b * 0.52, C = 0.74 + Math.sin(b * Math.PI) * 0.38 - b * b * 0.22;
        T.mesh.position.set(0.36 + Math.cos(T.ang) * v, C, 0.38 + Math.sin(T.ang) * v), T.mesh.scale.setScalar(Math.max(0.01, (1 - b) * 0.075));
      }
    };
  } else if (i27.kind === "stash") {
    let o = jt("#b86bff", 1.8);
    D(e, U.cyl, s, 0, 0.09, 0, 2.35, 0.18, 2.35), D(e, U.torus, a, 0, 0.18, 0, 2.32, 2.32, 1.2, Math.PI / 2, 0, 0), D(e, U.rbox, r, -0.42, 0.42,
 0.18, 0.96, 0.48, 0.62), D(e, U.cyl, s, -0.42, 0.66, 0.18, 0.62, 0.96, 0.48, 0, 0, Math.PI / 2);
    for (let d of [-0.74, -0.42, -0.1]) D(e, U.rbox, a, d, 0.5, 0.18, 0.08, 0.64, 0.66);
    D(e, U.oct, o, -0.42, 0.52, 0.51, 0.14, 0.18, 0.06, 0, 0, 0, false), D(e, U.taperCyl, r, 0.54, 0.44, -0.24, 0.56, 0.56, 0.56), D(e, U.torus,
 a, 0.54, 0.72, -0.24, 0.52, 0.52, 0.52, Math.PI / 2, 0, 0);
    let c = D(e, ci, o, 0.54, 0.96, -0.24, 0.85, 0.85, 0.85, 0, 0, 0, false), l = D(e, U.thinTorus, o, 0.54, 1.18, -0.24, 0.76, 0.76, 0.76, 0.6,
 0, 0, false), h = D(e, U.thinTorus, a, 0.54, 1.18, -0.24, 0.62, 0.62, 0.62, -0.5, 0.3, 0, false);
    e.userData.anim = (d) => {
      c.rotation.y = d * 1.3, c.position.y = 0.96 + Math.sin(d * 2.5) * 0.07, l.rotation.z = -d * 1.9, h.rotation.y = d * 2.2;
    };
  } else if (i27.kind === "waypoint") {
    let o = jt("#38e8ff", 2);
    D(e, U.cyl, s, 0, 0.08, 0, 2.6, 0.16, 2.6), D(e, U.torus, a, 0, 0.16, 0, 2.52, 2.52, 1.1, Math.PI / 2, 0, 0);
    let c = new tt(U.plane, new gt({ map: t.rune, color: "#38e8ff", transparent: true, opacity: 0.88, depthWrite: false, blending: _t, toneMapped: false }));
    c.rotation.x = -Math.PI / 2, c.position.y = 0.18, c.scale.set(2.25, 2.25, 1), e.add(c);
    let l = new tt(U.plane, new gt({ map: t.shockwave || t.rune, color: "#8cf6ff", transparent: true, opacity: 0.55, depthWrite: false, blending: _t,
 toneMapped: false }));
    l.rotation.x = -Math.PI / 2, l.position.y = 0.19, l.scale.set(1.45, 1.45, 1), e.add(l);
    let h = [];
    for (let d = 0; d < 4; d++) {
      let m = d * Math.PI / 2 + Math.PI / 4, g = Math.cos(m) * 1.12, y = Math.sin(m) * 1.12;
      D(e, U.taperCyl, r, g, 0.36, y, 0.24, 0.42, 0.24);
      let _ = D(e, U.oct, o, g, 0.92, y, 0.18, 0.46, 0.18, 0, 0, 0, false);
      h.push({ mesh: _, phase: d * 1.5 });
    }
    e.userData.anim = (d) => {
      c.rotation.z = d * 0.55, l.rotation.z = -d * 1.15;
      let m = 1.38 + Math.sin(d * 3) * 0.12;
      l.scale.set(m, m, 1);
      for (let g of h) g.mesh.position.y = 0.92 + Math.sin(d * 2.6 + g.phase) * 0.11, g.mesh.rotation.y = d * 1.6;
    };
  } else if (i27.kind === "town-portal") {
    let o = jt("#4ef2ff", 2.2), c = D(e, U.torus, o, 0, 1.25, 0, 1.15, 1.75, 0.65, 0, 0.35, 0, false), l = new tt(U.plane, new gt({ map: t.rune,
 color: "#6df6ff", transparent: true, opacity: 0.78, depthWrite: false, blending: _t, side: Ut, toneMapped: false }));
    l.position.set(0, 1.25, 0), l.rotation.y = 0.35, l.scale.set(1.18, 1.82, 1), e.add(l);
    let h = new tt(U.plane, new gt({ map: t.radial, color: "#2be4ff", transparent: true, opacity: 0.85, depthWrite: false, blending: _t, side: Ut,
 toneMapped: false }));
    h.position.set(0, 1.25, 0), h.rotation.y = 0.35, h.scale.set(1.32, 2.05, 1), e.add(h), e.userData.anim = (d) => {
      c.rotation.z = d * 2.2, l.rotation.z = -d * 1.8;
      let m = 1.25 + Math.sin(d * 3) * 0.07;
      h.position.y = m, l.position.y = m;
    };
  } else if (i27.kind === "dungeon-gate") {
    D(e, U.cyl, r, 0, 0.1, 0, 3.4, 0.2, 3), D(e, U.taperCyl, r, 0.25, 1.55, -1.18, 0.62, 2.9, 0.62), D(e, U.taperCyl, r, 0.25, 1.55, 1.18, 0.62,
 2.9, 0.62), D(e, U.rbox, a, 0.25, 2.98, 0, 0.68, 0.42, 3.05), D(e, U.cone, a, 0.25, 3.55, -1.15, 0.22, 0.85, 0.22, -0.35, 0, 0.15), D(e, U.cone,
 a, 0.25, 3.55, 1.15, 0.22, 0.85, 0.22, 0.35, 0, 0.15);
    let o = new tt(U.plane, new gt({ map: t.rune, color: "#ff2e68", transparent: true, opacity: 0.92, depthWrite: false, blending: _t, side: Ut,
 toneMapped: false }));
    o.position.set(0.22, 1.52, 0), o.rotation.y = -Math.PI / 2, o.scale.set(2.1, 2.65, 1), e.add(o);
    let c = new tt(U.plane, new gt({ map: t.shockwave || t.rune, color: "#ff8a47", transparent: true, opacity: 0.68, depthWrite: false, blending: _t,
 side: Ut, toneMapped: false }));
    c.position.set(0.19, 1.52, 0), c.rotation.y = -Math.PI / 2, c.scale.set(1.55, 2, 1), e.add(c);
    let l = new tt(U.plane, new gt({ map: t.radial, color: "#ff477e", transparent: true, opacity: 0.82, depthWrite: false, blending: _t, side: Ut,
 toneMapped: false }));
    l.position.set(0.2, 1.52, 0), l.rotation.y = -Math.PI / 2, l.scale.set(2.25, 2.85, 1), e.add(l);
    let h = hi(t, "#ff5524", "#fff0b2", 1.15);
    h.position.set(-0.55, 0.88, -1.25), D(e, U.taperCyl, a, -0.55, 0.48, -1.25, 0.44, 0.76, 0.44), e.add(h);
    let d = hi(t, "#ff5524", "#fff0b2", 1.15);
    d.position.set(-0.55, 0.88, 1.25), D(e, U.taperCyl, a, -0.55, 0.48, 1.25, 0.44, 0.76, 0.44), e.add(d), e.userData.anim = (m) => {
      o.rotation.z = -m * 1.35, c.rotation.z = m * 2.4;
      let g = 1 + Math.sin(m * 4.2) * 0.08;
      c.scale.set(1.55 * g, 2 * g, 1), zi(h, m, 11), zi(d, m, 17);
    };
  } else {
    let o = i27.kind === "stairs-down", c = o ? "#ff4a6e" : "#3bf0ff", l = jt(c, 1.15), h = jt(c, 2);
    D(e, U.rbox, r, 0, 0.46, -0.84, 1.92, 0.92, 0.24), D(e, U.rbox, r, 0, 0.46, 0.84, 1.92, 0.92, 0.24), D(e, U.rbox, a, 0, 0.94, -0.84, 1.98,
 0.08, 0.28), D(e, U.rbox, a, 0, 0.94, 0.84, 1.98, 0.08, 0.28), D(e, U.taperCyl, s, -0.86, 0.72, -0.84, 0.34, 1.28, 0.34), D(e, U.taperCyl, s,
 -0.86, 0.72, 0.84, 0.34, 1.28, 0.34);
    let d = D(e, U.oct, h, -0.86, 1.52, -0.84, 0.2, 0.3, 0.2, 0, 0, 0, false), m = D(e, U.oct, h, -0.86, 1.52, 0.84, 0.2, 0.3, 0.2, 0, 0, 0,
 false);
    for (let y = 0; y < 6; y++) {
      let _ = o ? 0.48 - y * 0.085 : 0.08 + y * 0.145, f = -0.68 + y * 0.27;
      D(e, U.rbox, s, f, _, 0, 0.29, 0.16, 1.44), D(e, U.box, a, f - 0.13, _ + 0.075, 0, 0.03, 0.025, 1.42), y % 2 === 0 && D(e, U.box, l, f,
 _ + 0.082, 0, 0.035, 0.015, 0.88, 0, 0, 0, false);
    }
    o || (D(e, U.taperCyl, r, 0.78, 1.05, -0.84, 0.3, 1.65, 0.3), D(e, U.taperCyl, r, 0.78, 1.05, 0.84, 0.3, 1.65, 0.3), D(e, U.rbox, a, 0.78,
 1.92, 0, 0.34, 0.2, 1.98));
    let g = new tt(U.plane, new gt({ map: t.radial, color: c, transparent: true, opacity: 0.52, depthWrite: false, blending: _t, toneMapped: false }));
    g.rotation.x = -Math.PI / 2, g.position.set(0.42, o ? 0.08 : 0.82, 0), g.scale.set(1.35, 1.35, 1), e.add(g), e.userData.mist = g, e.userData.anim = (y) => {

      d.rotation.y = y * 1.4, m.rotation.y = -y * 1.4, d.position.y = 1.52 + Math.sin(y * 2.5) * 0.05, m.position.y = 1.52 + Math.cos(y * 2.5) * 0.05;
      let _ = 1.35 + Math.sin(y * 2.8) * 0.14;
      g.scale.set(_, _, 1);
    };
  }
  return e;
}
function Iu(i27) {
  let t = new bt(), e = ie("#2f2c3a", 0.35, 0.68), n = ie("#3a3e4c", 0.84, 0.32), s = ie("#dfab4e", 0.9, 0.22, { side: Ut }), r = ie("#473022",
 0.18, 0.78);
  if (i27.kind === "shrine") {
    let a = i27.shrineKind === "heal" ? "#3dff9e" : i27.shrineKind === "haste" ? "#3bf0ff" : i27.shrineKind === "conduit" ? "#c266ff" : "#ffd147",
 o = jt(a, 2.2);
    D(t, U.cyl, e, 0, 0.14, 0, 0.95, 0.28, 0.95), D(t, U.taperCyl, e, 0, 0.78, 0, 0.42, 1.12, 0.42), D(t, As, s, 0.14, 1.08, -0.02, 1.65, 1.55,
 1.2, 0, -0.15, 0.1), D(t, Cs, s, -0.14, 1.08, -0.02, 1.65, 1.55, 1.2, 0, 0.15, -0.1);
    let c = D(t, U.oct, o, 0, 1.58, 0, 0.3, 0.46, 0.3, 0, 0, 0, false), l = D(t, U.thinTorus, o, 0, 1.58, 0, 0.62, 0.62, 0.62, Math.PI / 3, 0,
 0, false);
    t.userData.gem = c, t.userData.halo = l;
  } else if (i27.kind === "chest") {
    let a = i27.rarity === "gilded", o = a ? s : n, c = jt(a ? "#ffd147" : "#38e8ff", 1.8);
    D(t, U.rbox, a ? ie("#2a1c28", 0.55, 0.38) : r, 0, 0.24, 0, 0.78, 0.44, 0.54), D(t, U.cyl, a ? ie("#2a1c28", 0.55, 0.38) : r, 0, 0.46, 0,
 0.52, 0.78, 0.42, 0, 0, Math.PI / 2);
    for (let l of [-0.26, 0, 0.26]) D(t, U.rbox, o, l, 0.32, 0, 0.07, 0.54, 0.58);
    D(t, U.oct, c, 0, 0.36, 0.29, 0.12, 0.15, 0.06, 0, 0, 0, false);
  } else D(t, U.cyl, r, 0, 0.36, 0, 0.56, 0.72, 0.56), D(t, U.torus, n, 0, 0.54, 0, 0.56, 0.56, 0.45, Math.PI / 2, 0, 0), D(t, U.torus, n, 0,
 0.18, 0, 0.56, 0.56, 0.45, Math.PI / 2, 0, 0), D(t, U.cyl, jt("#38e8ff", 1.5), 0, 0.36, 0, 0.57, 0.06, 0.57, 0, 0, 0, false);
  return t;
}
function Du(i27, t, e, n) {
  let s = new bt(), r = new bt();
  r.position.y = 0.32, s.add(r);
  let a = Rr(n), o = a.radial, c = a.beamGrad || null;
  if (i27.kind === "creds") {
    let l = jt("#ffd147", 1.9);
    D(r, U.rbox, l, -0.08, 0, 0, 0.14, 0.08, 0.24, 0, 0.3, 0, false), D(r, U.rbox, l, 0.08, 0.02, 0.04, 0.14, 0.08, 0.24, 0, -0.4, 0, false);
  } else if (i27.kind === "hp-pot" || i27.kind === "flux-pot") {
    let l = i27.kind === "hp-pot" ? "#ff3864" : "#38b6ff";
    D(r, U.sphere, jt(l, 2.2), 0, 0, 0, 0.26, 0.3, 0.26, 0, 0, 0, false), D(r, U.cyl, ie("#d4a656", 0.9, 0.2), 0, 0.18, 0, 0.1, 0.1, 0.1, 0,
 0, 0, false);
  } else {
    let l = jt(t, 2), h = ie("#e0b464", 0.9, 0.2), d = i27.item?.slot;
    if (d === "weapon") {
      let m = D(r, Xn, l, 0, -0.35, 0, 0.55, 0.55, 0.9, 0, 0, 0.55, false);
      m.rotation.z = 0.65;
    } else d === "armor" || d === "helm" ? (D(r, ci, l, 0, -0.18, 0, 0.72, 0.68, 0.72, 0.2, 0.4, 0, false), D(r, U.thinTorus, h, 0, 0, 0, 0.48,
 0.48, 0.48, 0.5, 0, 0, false)) : (D(r, U.oct, l, 0, 0, 0, 0.3, 0.38, 0.3, 0, 0, 0, false), D(r, U.thinTorus, h, 0, 0, 0, 0.46, 0.46, 0.46, Math.PI / 3,
 0, 0, false));
    if (o) {
      let m = new tt(U.plane, new gt({ map: o, color: t, transparent: true, opacity: 0.65, depthWrite: false, blending: _t, toneMapped: false }));
      m.rotation.x = -Math.PI / 2, m.position.y = 0.04, m.scale.set(1.25, 1.25, 1), s.add(m);
    }
    if (e) {
      let m = i27.item?.rarity || 2, g = 3 + m * 0.95, y = 0.08 + m * 0.03, _ = new tt(new le(y * 0.5, y * 1.85, g, 14, 1, true), new gt({ map: c,
 color: t, transparent: true, opacity: c ? 0.68 : 0.4, depthWrite: false, blending: _t, side: Ut, toneMapped: false }));
      _.position.y = g * 0.5, s.add(_);
      let f = new tt(new le(0.018, 0.04, g * 0.88, 8, 1, true), new gt({ map: c, color: "#ffffff", transparent: true, opacity: c ? 0.92 : 0.75,
 depthWrite: false, blending: _t, toneMapped: false }));
      f.position.y = g * 0.44, s.add(f);
      let p = new tt(U.thinTorus, new gt({ color: t, transparent: true, opacity: 0.75, depthWrite: false, blending: _t, toneMapped: false }));
      p.rotation.x = Math.PI / 2, s.add(p), s.userData.beamRing = p, s.userData.beamH = g;
    }
  }
  return s.userData.spin = r, s;
}
var _c = ["technomancer", "ronin", "paladin", "hexslinger", "necrorigger"];
function vc(i27, t, e = 0.22, n = 0) {
  let s = [], r = [], a = [], o = [], c = 0;
  for (let h = 0; h < i27.height; h++) {
    let d = i27.explored[h], m = i27.tiles[h];
    for (let g = 0; g < i27.width; g++) {
      if (!d[g] || !t(m[g], g, h)) continue;
      let y = g, _ = g + 1, f = h, p = h + 1;
      s.push(y, n, f, y, n, p, _, n, p, _, n, f), r.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0), a.push(y * e, f * e, y * e, p * e, _ * e, p * e,
 _ * e, f * e), o.push(c, c + 1, c + 2, c, c + 2, c + 3), c += 4;
    }
  }
  let l = new Ue();
  return l.setAttribute("position", new oe(s, 3)), l.setAttribute("normal", new oe(r, 3)), l.setAttribute("uv", new oe(a, 2)), l.setIndex(o),
 l;
}
var Vo = class {
  constructor(t, e, n) {
    this.scene = t, this.materials = e, this.vfxTex = n, this.group = new bt(), this.scene.add(this.group), this.worldRef = null, this.exploredCount = -1,
 this.wallRecords = [], this.fires = [], this.dummy = new ve(), this.mPlinth = ie("#171520", 0.35, 0.72), this.mCornice = e.wallCap || ie("#25222f",
 0.42, 0.68), this.mGold = ie("#cfa052", 0.88, 0.24), this.mIron = ie("#272936", 0.8, 0.35), this.mCarpet = ie("#591527", 0.12, 0.86, n?.clothBump ? {
 bumpMap: n.clothBump, bumpScale: 0.025 } : {}), this.plinthGeo = new Bi(1.04, 0.34, 1.04, 2, 0.04), this.shaftGeo = new Pe(0.96, 1, 0.96), this.capGeo = new Bi(1.05,
 0.15, 1.05, 2, 0.04), this.pillarShaftGeo = new le(0.34, 0.38, 2.35, 8), this.pillarBaseGeo = new le(0.46, 0.52, 0.32, 8), this.brazierBowlGeo = new le(0.32,
 0.18, 0.28, 10);
  }
  countExplored(t) {
    let e = 0;
    for (let n = 0; n < t.height; n++) {
      let s = t.explored[n];
      for (let r = 0; r < t.width; r++) s[r] && e++;
    }
    return e;
  }
  clearGroup() {
    for (; this.group.children.length; ) this.group.children.pop().traverse((e) => {
      e.isMesh && e.userData?.ownGeo && e.geometry.dispose();
    });
    this.wallRecords.length = 0, this.fires.length = 0, this.wallPlinths = null, this.wallShafts = null, this.wallCaps = null, this.townSeal = null;
  }
  sync(t, e, n, s = 0.016) {
    let r = this.countExplored(t);
    (t !== this.worldRef || r !== this.exploredCount) && this.rebuild(t, r), this.updateCutaways(t, e, s), this.townSeal && (this.townSeal.rotation.z = n * 0.16);
    for (let a = 0; a < this.fires.length; a++) zi(this.fires[a].mesh, n, this.fires[a].seed);
  }
  rebuild(t, e) {
    this.clearGroup(), this.worldRef = t, this.exploredCount = e;
    let n = t.zone === "town" ? "sanctum" : `biome${(t.theme.matIndex ?? 2) === 0 ? 0 : (t.floor - 1) % 4}`, s = this.materials.floors[n] || this.materials.floors.sanctum,
 r = this.materials.floors.inlay, a = t.zone === "town" ? this.materials.wallTown : this.materials.wallDungeon, o = vc(t, (_) => _ > 0 && _ !== 2,
 0.22, 0), c = new tt(o, s);
    c.receiveShadow = true, c.userData.ownGeo = true, this.group.add(c);
    let l = vc(t, (_) => _ === 2, 0.42, 0.022), h = new tt(l, r);
    h.receiveShadow = true, h.userData.ownGeo = true, this.group.add(h);
    let d = vc(t, (_) => _ > 0, 0.22, -0.18), m = new tt(d, this.mPlinth);
    if (m.userData.ownGeo = true, this.group.add(m), t.zone === "town") {
      let _ = new tt(new pe(2.15, 0.042, 8, 48), this.mGold);
      if (_.rotation.x = Math.PI / 2, _.position.set(13.5, 0.032, 11.5), _.userData.ownGeo = true, this.group.add(_), this.vfxTex?.rune) {
        let v = new tt(new Qt(3.9, 3.9), new gt({ map: this.vfxTex.rune, color: "#e6b865", transparent: true, opacity: 0.34, depthWrite: false,
 blending: _t, toneMapped: false }));
        v.rotation.x = -Math.PI / 2, v.position.set(13.5, 0.034, 11.5), v.userData.ownGeo = true, this.group.add(v), this.townSeal = v;
      }
      let f = new tt(new Pe(9.6, 0.03, 1.75), this.mCarpet);
      f.position.set(22.6, 0.018, 11.5), f.receiveShadow = true, f.userData.ownGeo = true, this.group.add(f);
      let p = new tt(new Pe(9.6, 0.036, 0.09), this.mGold);
      p.position.set(22.6, 0.02, 10.62), p.userData.ownGeo = true, this.group.add(p);
      let b = new tt(new Pe(9.6, 0.036, 0.09), this.mGold);
      b.position.set(22.6, 0.02, 12.38), b.userData.ownGeo = true, this.group.add(b);
      let T = jt("#38e8ff", 2.4);
      for (let v of [19.4, 22.5, 25.6]) {
        let C = new bt();
        C.position.set(v, 0, 11.5);
        for (let w of [-1.88, 1.88]) {
          let A = new tt(new le(0.14, 0.19, 2.75, 8), a);
          A.position.set(0, 1.38, w), A.castShadow = true, A.userData.ownGeo = true, C.add(A);
          let L = new tt(new le(0.22, 0.16, 0.16, 8), this.mGold);
          L.position.set(0, 2.76, w), L.userData.ownGeo = true, C.add(L);
        }
        let x = new tt(new Pe(0.18, 0.16, 2.15), this.mCornice);
        x.position.set(0, 3.18, -0.92), x.rotation.x = -0.38, x.userData.ownGeo = true, C.add(x);
        let M = new tt(new Pe(0.18, 0.16, 2.15), this.mCornice);
        M.position.set(0, 3.18, 0.92), M.rotation.x = 0.38, M.userData.ownGeo = true, C.add(M);
        let u = new tt(new ke(0.18, 0), this.mGold);
        u.position.set(0, 3.55, 0), u.userData.ownGeo = true, C.add(u);
        let S = new tt(new ke(0.09, 0), T);
        S.position.set(0, 3.3, 0), S.userData.ownGeo = true, C.add(S), this.group.add(C);
      }
    }
    let g = [];
    for (let _ = 0; _ < t.height; _++) {
      let f = t.explored[_], p = t.tiles[_];
      for (let b = 0; b < t.width; b++) {
        if (!f[b]) continue;
        let T = p[b];
        if (T === 0) {
          if (!(_ + 1 < t.height && t.tiles[_ + 1][b] > 0 || _ - 1 >= 0 && t.tiles[_ - 1][b] > 0 || b + 1 < t.width && t.tiles[_][b + 1] > 0 || b - 1 >= 0 && t.tiles[_][b - 1] > 0)) continue;
          let C = _ - 1 >= 0 && t.tiles[_ - 1][b] > 0 || b + 1 < t.width && t.tiles[_][b + 1] > 0 || _ - 1 >= 0 && b + 1 < t.width && t.tiles[_ - 1][b + 1] > 0;
          this.wallRecords.push({ wx: b + 0.5, wz: _ + 0.5, hidesFloorBehind: C, curH: 2.35 });
        } else T === 3 && g.push({ wx: b + 0.5, wz: _ + 0.5, seed: b * 7 + _ });
      }
    }
    let y = this.wallRecords.length;
    if (y > 0) {
      this.wallPlinths = new Ze(this.plinthGeo, this.mPlinth, y), this.wallShafts = new Ze(this.shaftGeo, a, y), this.wallCaps = new Ze(this.capGeo,
 this.mCornice, y), this.wallShafts.instanceMatrix.setUsage(ms), this.wallCaps.instanceMatrix.setUsage(ms), this.wallPlinths.castShadow = true,
 this.wallPlinths.receiveShadow = true, this.wallShafts.castShadow = true, this.wallShafts.receiveShadow = true, this.wallCaps.castShadow = true,
 this.wallCaps.receiveShadow = true;
      for (let _ = 0; _ < y; _++) {
        let f = this.wallRecords[_];
        this.dummy.position.set(f.wx, 0.17, f.wz), this.dummy.rotation.set(0, 0, 0), this.dummy.scale.set(1, 1, 1), this.dummy.updateMatrix(),
 this.wallPlinths.setMatrixAt(_, this.dummy.matrix);
      }
      this.wallPlinths.instanceMatrix.needsUpdate = true, this.group.add(this.wallPlinths, this.wallShafts, this.wallCaps);
    }
    if (g.length > 0) {
      let _ = new Ze(this.pillarBaseGeo, this.mPlinth, g.length), f = new Ze(this.pillarShaftGeo, a, g.length), p = new Ze(this.brazierBowlGeo,
 this.mGold, g.length);
      f.castShadow = true, f.receiveShadow = true;
      for (let b = 0; b < g.length; b++) {
        let T = g[b];
        this.dummy.rotation.set(0, 0, 0), this.dummy.scale.set(1, 1, 1), this.dummy.position.set(T.wx, 0.16, T.wz), this.dummy.updateMatrix(),
 _.setMatrixAt(b, this.dummy.matrix), this.dummy.position.set(T.wx, 1.48, T.wz), this.dummy.updateMatrix(), f.setMatrixAt(b, this.dummy.matrix),
 this.dummy.position.set(T.wx, 2.74, T.wz), this.dummy.updateMatrix(), p.setMatrixAt(b, this.dummy.matrix);
        let v = hi(this.vfxTex, t.theme.torchColor || "#ff882b", "#fff3bc", 0.95);
        v.position.set(T.wx, 2.86, T.wz), this.group.add(v), this.fires.push({ mesh: v, seed: T.seed });
      }
      _.instanceMatrix.needsUpdate = true, f.instanceMatrix.needsUpdate = true, p.instanceMatrix.needsUpdate = true, this.group.add(_, f, p);
    }
    if (t.lights) for (let _ = 0; _ < t.lights.length; _++) {
      let f = t.lights[_];
      if (!f.brazier) continue;
      let p = Math.floor(f.x), b = Math.floor(f.y);
      if (t.zone === "dungeon" && !t.explored[b]?.[p]) continue;
      let T = new bt();
      T.position.set(f.x, 0, f.y);
      let v = new tt(new le(0.14, 0.28, 0.62, 8), this.mIron);
      v.position.y = 0.31, v.castShadow = true, T.add(v);
      let C = new tt(this.brazierBowlGeo, this.mGold);
      C.position.y = 0.68, C.scale.setScalar(0.92), T.add(C);
      let x = hi(this.vfxTex, f.color || "#ff8426", "#fff4c2", 0.96);
      x.position.y = 0.8, T.add(x), this.group.add(T), this.fires.push({ mesh: x, seed: _ * 5 + 1 });
    }
  }
  updateCutaways(t, e, n) {
    if (!this.wallShafts || !this.wallCaps) return;
    let s = e.x, r = e.y, a = false;
    for (let o = 0; o < this.wallRecords.length; o++) {
      let c = this.wallRecords[o], l = c.wx - s, h = c.wz - r, d = -l * 0.394 + h * 0.919, m = Math.abs(l * 0.919 + h * 0.394), y = c.hidesFloorBehind && d > -0.2 && d < 5.6 && m < 3.4 ? 0.32 : 2.35;
      (Math.abs(c.curH - y) > 4e-3 || c.init !== true) && (c.curH = c.init ? c.curH + (y - c.curH) * Math.min(1, n * 14) : y, c.init = true,
 a = true, this.dummy.rotation.set(0, 0, 0), this.dummy.position.set(c.wx, 0.34 + c.curH * 0.5, c.wz), this.dummy.scale.set(1, c.curH, 1), this.dummy.updateMatrix(),
 this.wallShafts.setMatrixAt(o, this.dummy.matrix), this.dummy.position.set(c.wx, 0.34 + c.curH + 0.07, c.wz), this.dummy.scale.set(1, 1, 1),
 this.dummy.updateMatrix(), this.wallCaps.setMatrixAt(o, this.dummy.matrix));
    }
    a && (this.wallShafts.instanceMatrix.needsUpdate = true, this.wallCaps.instanceMatrix.needsUpdate = true);
  }
}, Ho = class {
  constructor(t, e) {
    this.group = new bt(), this.vfxTex = e, this.fires = [], this.heroes = /* @__PURE__ */ new Map();
    let n = ie("#d4a454", 0.9, 0.22), s = ie("#161420", 0.55, 0.44), r = t.wallCap || s, a = new Qt(26, 26), o = a.attributes.uv;
    for (let T = 0; T < o.count; T++) o.setXY(T, o.getX(T) * 5.6, o.getY(T) * 5.6);
    let c = new tt(a, t.floors.sanctum);
    c.rotation.x = -Math.PI / 2, c.position.y = 0, c.receiveShadow = true, this.group.add(c);
    let l = new tt(new le(2.55, 2.82, 0.16, 40), r);
    l.position.y = 0.08, l.receiveShadow = true, this.group.add(l);
    let h = new tt(new pe(2.6, 0.038, 8, 48), n);
    h.rotation.x = Math.PI / 2, h.position.y = 0.16, this.group.add(h);
    let d = new le(1.68, 1.84, 0.16, 40), m = new tt(d, t.floors.inlay);
    m.position.y = 0.24, m.receiveShadow = true, this.group.add(m);
    let g = new tt(new pe(1.72, 0.048, 10, 48), n);
    g.rotation.x = Math.PI / 2, g.position.y = 0.32, this.group.add(g), this.lastClass = "", this.surgeTimer = 0, this.godRays = [], this.seal = new tt(new Qt(3.15,
 3.15), new gt({ map: e.rune, color: "#3bf0ff", transparent: true, opacity: 0.78, depthWrite: false, blending: _t, toneMapped: false })), this.seal.rotation.x = -Math.PI / 2,
 this.seal.position.y = 0.335, this.group.add(this.seal), this.innerSeal = new tt(new Qt(2.05, 2.05), new gt({ map: e.shockwave || e.rune, color: "#ffe4a8",
 transparent: true, opacity: 0.42, depthWrite: false, blending: _t, toneMapped: false })), this.innerSeal.rotation.x = -Math.PI / 2, this.innerSeal.position.y = 0.342,
 this.group.add(this.innerSeal), this.surgeRing = new tt(new Qt(2.4, 2.4), new gt({ map: e.shockwave || e.radial, color: "#3bf0ff", transparent: true,
 opacity: 0, depthWrite: false, blending: _t, toneMapped: false })), this.surgeRing.rotation.x = -Math.PI / 2, this.surgeRing.position.y = 0.348,
 this.surgeRing.visible = false, this.group.add(this.surgeRing);
    let y = new le(0.34, 0.42, 5.2, 12), _ = new le(0.5, 0.56, 0.38, 10);
    for (let T = 0; T < 6; T++) {
      let v = Math.PI + (T - 2.5) / 5 * 2.05, C = 5.6, x = Math.sin(v) * C, M = Math.cos(v) * C, u = new tt(_, r);
      u.position.set(x, 0.19, M), u.receiveShadow = true, this.group.add(u);
      let S = new tt(y, t.wallTown);
      S.position.set(x, 2.6, M), S.castShadow = true, S.receiveShadow = true, this.group.add(S);
    }
    let f = new tt(new pe(2.35, 0.11, 10, 48, Math.PI), n);
    if (f.position.set(0, 2.55, -5.8), this.group.add(f), this.roseWindow = new tt(new Qt(3.8, 3.8), new gt({ map: e.rune, color: "#3bf0ff",
 transparent: true, opacity: 0.38, depthWrite: false, blending: _t, toneMapped: false })), this.roseWindow.position.set(0, 2.55, -5.85), this.group.add(this.roseWindow),
 e.beamGrad) {
      let T = new Qt(1.25, 6.2);
      for (let v = -1; v <= 1; v++) {
        let C = new gt({ map: e.beamGrad, color: "#3bf0ff", transparent: true, opacity: v === 0 ? 0.16 : 0.11, depthWrite: false, side: Ut, blending: _t,
 toneMapped: false }), x = new tt(T, C);
        x.position.set(v * 0.62, 1.92, -2.52), x.rotation.set(-1.04, 0, -v * 0.11), this.group.add(x), this.godRays.push({ mesh: x, baseOp: v === 0 ? 0.16 : 0.11,
 idx: v });
      }
    }
    let p = new le(0.36, 0.18, 0.28, 12), b = new le(0.15, 0.3, 0.86, 10);
    for (let [T, v, C] of [[-1.72, 0.85, 1], [1.72, 0.85, 2], [-2.65, -1.65, 3], [2.65, -1.65, 4]]) {
      let x = new tt(b, r);
      x.position.set(T, 0.43, v), x.castShadow = true, this.group.add(x);
      let M = new tt(p, n);
      M.position.set(T, 0.92, v), this.group.add(M);
      let u = hi(e, "#ff7d26", "#fff4c4", 1.05);
      u.position.set(T, 1.05, v), this.group.add(u), this.fires.push({ mesh: u, seed: C });
    }
    for (let T of _c) {
      let v = ui(T, e);
      this.group.add(v), this.heroes.set(T, v);
    }
  }
  update(t, e, n, s = 0.016) {
    let r = e || "#3bf0ff";
    this.lastClass && this.lastClass !== t && (this.surgeTimer = 0.78), this.lastClass = t, this.seal.rotation.z = n * 0.32, this.seal.material.color.set(r),
 this.innerSeal && (this.innerSeal.rotation.z = -n * 0.52, this.innerSeal.scale.setScalar(0.96 + Math.sin(n * 2.6) * 0.05), this.innerSeal.material.color.set(r)),
 this.roseWindow && (this.roseWindow.rotation.z = -n * 0.14, this.roseWindow.material.color.set(r));
    for (let c = 0; c < this.godRays.length; c++) {
      let l = this.godRays[c];
      l.mesh.material.color.set(r);
      let h = 0.82 + 0.24 * Math.sin(n * 1.4 + l.idx * 1.7), d = this.surgeTimer > 0 ? this.surgeTimer / 0.78 * 0.14 : 0;
      l.mesh.material.opacity = l.baseOp * h + d, l.mesh.rotation.z = -l.idx * 0.11 + Math.sin(n * 0.7 + c) * 0.025;
    }
    if (this.surgeTimer > 0) {
      this.surgeTimer = Math.max(0, this.surgeTimer - s);
      let c = 1 - this.surgeTimer / 0.78;
      this.surgeRing.visible = true, this.surgeRing.scale.setScalar(0.55 + c * 1.95), this.surgeRing.rotation.z = c * 1.8, this.surgeRing.material.color.set(r),
 this.surgeRing.material.opacity = Math.sin((1 - c) * Math.PI * 0.5) * 0.92;
    } else this.surgeRing && (this.surgeRing.visible = false);
    for (let c of this.fires) zi(c.mesh, n, c.seed);
    let a = _c.filter((c) => c !== t), o = [[-1.78, 0, -1.15, 0.36], [-0.76, 0, -1.95, 0.15], [0.76, 0, -1.95, -0.15], [1.78, 0, -1.15, -0.36]];
    for (let c of _c) {
      let l = this.heroes.get(c), h = c === t, d = h ? [0, 0.32, 0.16] : o[a.indexOf(c)], m = h ? 1.12 : 0.94;
      l.position.x += (d[0] - l.position.x) * Math.min(1, s * 8), l.position.y += (d[1] - l.position.y) * Math.min(1, s * 8), l.position.z += (d[2] - l.position.z) * Math.min(1,
 s * 8);
      let g = l.scale.x + (m - l.scale.x) * Math.min(1, s * 8);
      l.scale.setScalar(g);
      let y = n * 0.42 % 1, _ = h && y > 0.78 ? Math.sin((y - 0.78) / 0.22 * Math.PI) : 0, f = h && this.surgeTimer > 0 ? Math.sin(this.surgeTimer / 0.78 * Math.PI) : 0,
 p = Math.max(_, f), b = h ? Math.sin(n * 0.65) * 0.22 : Math.sin(d[3]);
      qn(l, { facingX: b, facingY: 1, flourish: p, clothSim: h && n > 0 }, n, s);
    }
  }
};
var bc = new k(-7.2, 20.6, 16.6), Pg = 0.72, Lu = 0.91734, Uu = 0.3981;
function Fu(i27, t = "#3bf0ff", e = 0.5) {
  let n = ui(i27, null), s = new gt({ color: t, transparent: true, opacity: e, depthWrite: false, blending: _t, toneMapped: false });
  return n.traverse((r) => {
    r.isMesh && (r.material = s, r.castShadow = false, r.receiveShadow = false);
  }), n.userData.ghostMat = s, n.visible = false, n;
}
var Nu = class {
  constructor(t) {
    this.canvas = t, this.kind = "webgl2", this.width = 1280, this.height = 720, this.dpr = 1, this.camX = 12.5, this.camZ = 11.5, this.leadX = 0,
 this.leadZ = 0, this.lastTime = 0, this.contextLost = false, this.pose = { frames: 0, zone: "title", artReady: 6, projection: "webgl2-pbr-3d",
 renderer: "webgl2" }, this.gpu = new Lo({ canvas: t, antialias: false, alpha: false, powerPreference: "high-performance" }), t.dataset.renderer = "webgl2",
 this.gpu.outputColorSpace = Fe, this.gpu.toneMapping = us, this.gpu.toneMappingExposure = 1.18, this.gpu.shadowMap.enabled = true, this.gpu.shadowMap.type = Ra;
    let e = this.gpu.getContext(), n = e.getExtension("WEBGL_debug_renderer_info"), s = n ? String(e.getParameter(n.UNMASKED_RENDERER_WEBGL)) : "";
    this.software = /swiftshader|llvmpipe|software/i.test(s), this.fullPost = !this.software || !!globalThis.__SANCTUM_CINEMATIC_3D, this.gpu.shadowMap.enabled = this.fullPost,
 this.overlay = document.createElement("canvas"), this.overlay.className = "hud-overlay-canvas", this.overlay.setAttribute("aria-hidden", "true"),
 this.overlay.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;", t.parentElement && t.after(this.overlay),
 this.octx = this.overlay.getContext("2d"), this.minimapRect = null, this.labelRects = [], this.scene = new ii(), this.scene.background = new Ht("#04050a"),
 this.scene.fog = new as("#04050a", 0.022), this.titleScene = new ii(), this.titleScene.background = new Ht("#05060c"), this.titleScene.fog = new as("#05060c",
 0.048), this.camera = new Re(26.5, 16 / 9, 1, 110), this.titleCamera = new Re(30, 16 / 9, 0.5, 65), this.raycaster = new xr(), this.groundPlane = new ln(new k(0,
 1, 0), -0.35), this.tmpVec = new k(), this.tmpNdc = new ct(), this.dummy = new ve(), this.vfxTex = Mu(this.gpu), this.materials = { floors: {
 sanctum: Ni(this.gpu, "sanctum", this.software), inlay: Ni(this.gpu, "inlay", this.software), biome0: Ni(this.gpu, "biome0", this.software),
 biome1: Ni(this.gpu, "biome1", this.software), biome2: Ni(this.gpu, "biome2", this.software), biome3: Ni(this.gpu, "biome3", this.software) },
 wallTown: xc(this.gpu, "#ff9d42", this.software), wallDungeon: xc(this.gpu, "#38e8ff", this.software), wallCap: vu(this.gpu, this.software) },
 this.setupEnvironment(), this.setupLights(), this.setupTitleLights(), this.arch = new Vo(this.scene, this.materials, this.vfxTex), this.titleStage = new Ho(this.materials,
 this.vfxTex), this.titleScene.add(this.titleStage.group), this.heroClass = "", this.heroRig = null, this.phantomRig = null, this.wardSphere = null,
 this.whirlwindGroup = null, this.heroBuffGroup = null, this.stationMap = /* @__PURE__ */ new Map(), this.propMap = /* @__PURE__ */ new Map(),
 this.lootMap = /* @__PURE__ */ new Map(), this.monsterMap = /* @__PURE__ */ new Map(), this.droneMap = /* @__PURE__ */ new Map(), this.allyMap = /* @__PURE__ */ new Map(),
 this.hpTrails = /* @__PURE__ */ new Map(), this.dyingMonsters = [], this.breakingProps = [], this.orbitalPool = [], this.zonePool = [], this.delayedPool = [],
 this.slashPool = [], this.boltPool = [], this.burstPool = [], this.impactPool = [], this.dashGhostPool = [], this.projPool = [], this.decalPool = [],
 this.entityRoot = new bt(), this.vfxRoot = new bt(), this.scene.add(this.entityRoot, this.vfxRoot), this.walkRing = new tt(new Qt(1.15, 1.15),
 new gt({ map: this.vfxTex.shockwave || this.vfxTex.rune, color: "#ffd86b", transparent: true, opacity: 0, depthWrite: false, blending: _t, toneMapped: false })),
 this.walkRing.rotation.x = -Math.PI / 2, this.walkRing.position.y = 0.04, this.walkRing.visible = false, this.vfxRoot.add(this.walkRing), this.aimReticle = new tt(new Qt(1.05,
 1.05), new gt({ map: this.vfxTex.rune, color: "#38e8ff", transparent: true, opacity: 0, depthWrite: false, blending: _t, toneMapped: false })),
 this.aimReticle.rotation.x = -Math.PI / 2, this.aimReticle.position.y = 0.045, this.aimReticle.visible = false, this.vfxRoot.add(this.aimReticle),
 this.sparkGeo = new ke(0.075, 0), this.sparkMat = new gt({ color: "#ffffff", toneMapped: false }), this.sparks = new Ze(this.sparkGeo, this.sparkMat,
 520), this.sparks.instanceMatrix.setUsage(ms), this.sparks.frustumCulled = false, this.sparks.count = 0, this.vfxRoot.add(this.sparks), this.tmpColor = new Ht(),
 this.fullPost && (this.composer = new Bo(this.gpu), this.renderPass = new Oo(this.scene, this.camera), this.composer.addPass(this.renderPass),
 this.bloomPass = new Ts(new ct(800, 450), 0.4, 0.34, 0.88), this.composer.addPass(this.bloomPass), this.outputPass = new zo(), this.composer.addPass(this.outputPass),
 this.fxaaPass = new Ss(_u), this.composer.addPass(this.fxaaPass)), t.addEventListener("webglcontextlost", (r) => {
      r.preventDefault(), this.contextLost = true;
    }), t.addEventListener("webglcontextrestored", () => {
      this.contextLost = false, requestAnimationFrame(() => {
        if (!this.contextLost) try {
          this.setupEnvironment();
        } catch {
        }
      });
    }), this.resize();
  }
  setupEnvironment() {
    if (!this.fullPost) return;
    this.envRT?.dispose();
    let t = new vs(this.gpu), e = new ko();
    this.envRT = t.fromScene(e, 0.04), this.scene.environment = this.envRT.texture, this.titleScene.environment = this.envRT.texture, this.scene.environmentIntensity = 0.42,
 this.titleScene.environmentIntensity = 0.55, e.dispose(), t.dispose();
  }
  setupLights() {
    this.hemi = new hs("#7288b8", "#0d0a12", 0.65), this.scene.add(this.hemi), this.dirLight = new Ci("#ffdcb8", 1.45), this.dirLight.castShadow = true;
    let t = this.software ? 512 : 1024;
    this.dirLight.shadow.mapSize.set(t, t), this.dirLight.shadow.camera.near = 4, this.dirLight.shadow.camera.far = 48;
    let e = 14.5;
    this.dirLight.shadow.camera.left = -e, this.dirLight.shadow.camera.right = e, this.dirLight.shadow.camera.top = e, this.dirLight.shadow.camera.bottom = -e,
 this.dirLight.shadow.bias = -8e-4, this.scene.add(this.dirLight), this.scene.add(this.dirLight.target), this.rimLight = new Ci("#4ca8ff", 0.78),
 this.scene.add(this.rimLight), this.scene.add(this.rimLight.target), this.heroLight = new _n("#ffcf91", 12.5, 13.5, 1.55), this.scene.add(this.heroLight),
 this.classLight = new _n("#3bf0ff", 3.5, 5.5, 1.8), this.scene.add(this.classLight), this.pointPool = Array.from({ length: 6 }, () => {
      let n = new _n("#ff8a30", 0, 9.5, 1.65);
      return this.scene.add(n), n;
    });
  }
  setupTitleLights() {
    this.titleScene.add(new hs("#7c92c4", "#120d16", 0.72));
    let t = new mr("#ffe2b8", 36, 26, Math.PI * 0.28, 0.55, 1.4);
    t.position.set(2.8, 9.5, 6.2), t.target.position.set(0, 1.1, 0), t.castShadow = true, t.shadow.mapSize.set(this.software ? 512 : 1024, this.software ? 512 : 1024),
 this.titleScene.add(t, t.target);
    let e = new Ci("#3bf0ff", 1.45);
    e.position.set(-6, 4.5, -5), this.titleScene.add(e), this.titleRim = e, this.titleFireLightL = new _n("#ff7c24", 11, 9, 1.6), this.titleFireLightL.position.set(-2.4,
 1.6, 1.1), this.titleFireLightR = new _n("#ff7c24", 11, 9, 1.6), this.titleFireLightR.position.set(2.4, 1.6, 1.1), this.titleScene.add(this.titleFireLightL,
 this.titleFireLightR);
  }
  resize() {
    let t = this.canvas.parentElement?.getBoundingClientRect() || this.canvas.getBoundingClientRect(), e = Math.max(1, Math.round(t.width || window.innerWidth)),
 n = Math.max(1, Math.round(t.height || window.innerHeight)), s = window.devicePixelRatio || 1, r = this.software ? 1 : Math.min(1.6, s);
    this.width = e, this.height = n, this.dpr = Math.min(2, s), this.gpu.setPixelRatio(r), this.gpu.setSize(e, n, false), this.composer?.setPixelRatio(r),
 this.composer?.setSize(e, n), this.fxaaPass && this.fxaaPass.material.uniforms.resolution.value.set(1 / (e * r), 1 / (n * r)), this.overlay && (!this.overlay.parentElement && this.canvas.parentElement && this.canvas.after(this.overlay),
 this.overlay.width = Math.round(e * this.dpr), this.overlay.height = Math.round(n * this.dpr));
    let a = e / n;
    this.camera.aspect = a, this.camera.fov = a < 0.78 ? 33.5 : a < 1.1 ? 29.5 : 26.5, this.camera.updateProjectionMatrix(), this.titleCamera.aspect = a,
 this.titleCamera.fov = a < 0.78 ? 41 : 30, this.titleCamera.updateProjectionMatrix();
  }
  screenToWorld(t, e) {
    this.tmpNdc.set(t / this.width * 2 - 1, -(e / this.height) * 2 + 1), this.raycaster.setFromCamera(this.tmpNdc, this.camera);
    let n = this.raycaster.ray.intersectPlane(this.groundPlane, this.tmpVec);
    return n ? { x: n.x, y: n.z } : { x: this.camX, y: this.camZ };
  }
  screenVecToWorld(t, e) {
    let n = t * Lu - e * Uu, s = t * Uu + e * Lu, r = Math.hypot(n, s);
    if (r < 1e-4) return { x: 0, y: 0 };
    let a = r > 1 ? 1 / r : 1;
    return { x: n * a, y: s * a };
  }
  projectToScreen(t, e, n) {
    return this.tmpVec.set(t, e, n).project(this.camera), { x: (this.tmpVec.x * 0.5 + 0.5) * this.width, y: (-this.tmpVec.y * 0.5 + 0.5) * this.height,
 visible: this.tmpVec.z >= -1 && this.tmpVec.z <= 1 };
  }
  drawTitleBackdrop(t, e = "technomancer", n = false) {
    if (this.contextLost || this.gpu.getContext()?.isContextLost?.()) return;
    let s = n ? 0 : t, r = Math.min(0.05, Math.max(1e-3, t - this.lastTime || 0.016));
    this.lastTime = t;
    let a = Wo[e] || Wo.technomancer;
    this.titleStage.update(e, a.color, s, r), this.titleRim.color.set(a.color);
    let o = 0.88 + 0.12 * Math.sin(s * 9.5);
    this.titleFireLightL.intensity = 11 * o, this.titleFireLightR.intensity = 11 * (0.88 + 0.12 * Math.cos(s * 10.3));
    let c = this.width < 780, l = Math.sin(s * 0.35) * 0.28, h = c ? 10.6 : 9.6, d = c ? 3.45 : 3.05, m = c ? 0.72 : 1.12;
    if (this.titleCamera.position.set(l, d, h), this.titleCamera.lookAt(0, m, 0), this.bloomPass) {
      let _ = this.titleStage.surgeTimer > 0 ? this.titleStage.surgeTimer / 0.78 * 0.16 : 0;
      this.bloomPass.strength = 0.4 + _;
    }
    this.composer ? (this.renderPass.scene = this.titleScene, this.renderPass.camera = this.titleCamera, this.composer.render()) : this.gpu.render(this.titleScene,
 this.titleCamera);
    let g = this.octx;
    g.save(), g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0), g.clearRect(0, 0, this.width, this.height);
    let y = g.createRadialGradient(this.width * 0.5, this.height * 0.44, this.height * 0.22, this.width * 0.5, this.height * 0.5, Math.max(this.width,
 this.height) * 0.76);
    y.addColorStop(0, "rgba(0, 0, 0, 0)"), y.addColorStop(0.72, "rgba(4, 5, 11, 0.38)"), y.addColorStop(1, "rgba(2, 3, 8, 0.82)"), g.fillStyle = y,
 g.fillRect(0, 0, this.width, this.height);
    for (let _ = 0; _ < 28; _++) {
      let f = (_ * 0.37 + s * (0.06 + _ % 4 * 0.016)) % 1, p = ((Math.sin(_ * 23.1) * 0.5 + 0.5) * this.width + Math.sin(s * 1.2 + _) * 22 + this.width) % this.width,
 b = this.height * (1.02 - f * 1.04);
      g.fillStyle = _ % 3 === 0 ? a.color : "#ffb457", g.globalAlpha = Math.sin(f * Math.PI) * 0.65, g.beginPath(), g.arc(p, b, 1.2 + _ % 3 * 0.7,
 0, Math.PI * 2), g.fill();
    }
    g.restore(), this.pose.frames += 1, this.pose.zone = "title";
  }
  clearDynamicEntities() {
    for (let t of [this.stationMap, this.propMap, this.lootMap, this.monsterMap, this.droneMap, this.allyMap]) {
      for (let e of t.values()) e.removeFromParent();
      t.clear();
    }
    for (let t of this.dyingMonsters) t.rig.removeFromParent();
    this.dyingMonsters.length = 0;
    for (let t of this.breakingProps) t.model.removeFromParent();
    this.breakingProps.length = 0, this.hpTrails.clear();
    for (let t of this.dashGhostPool) t.visible = false;
  }
  ensureHero(t) {
    if (!(this.heroRig && this.heroClass === t)) {
      this.heroRig?.removeFromParent(), this.phantomRig?.removeFromParent();
      for (let e of this.dashGhostPool) e.removeFromParent();
      this.dashGhostPool.length = 0, this.heroClass = t, this.heroRig = ui(t, this.vfxTex), this.phantomRig = Fu(t, "#ff2e7e", 0.42), this.entityRoot.add(this.heroRig,
 this.phantomRig);
      for (let e = 0; e < 4; e++) {
        let n = Fu(t, "#3bf0ff", 0.5);
        this.vfxRoot.add(n), this.dashGhostPool.push(n);
      }
      if (!this.heroBuffGroup) {
        this.heroBuffGroup = new bt();
        let e = new tt(new Qt(1.85, 1.85), new gt({ map: this.vfxTex.rune, color: "#ffd86b", transparent: true, opacity: 0, depthWrite: false,
 blending: _t, toneMapped: false }));
        e.rotation.x = -Math.PI / 2, e.position.y = 0.04, e.visible = false;
        let n = new bt();
        n.visible = false;
        let s = new tt(new pe(1.18, 0.026, 6, 36), new gt({ color: "#c266ff", transparent: true, opacity: 0.78, depthWrite: false, blending: _t,
 toneMapped: false }));
        s.rotation.x = Math.PI / 2, s.position.y = 0.55, n.add(s);
        let r = [];
        for (let o = 0; o < 3; o++) {
          let c = new tt(new ke(0.1, 0), jt("#e2a8ff", 2.8, false));
          n.add(c), r.push(c);
        }
        let a = new tt(new le(0.72, 0.96, 1.65, 20, 1, true), new gt({ map: this.vfxTex.beamGrad || null, color: "#ff2e7e", transparent: true,
 opacity: 0.42, depthWrite: false, side: Ut, blending: _t, toneMapped: false }));
        a.position.y = 0.84, a.visible = false, this.heroBuffGroup.add(e, n, a), this.heroBuffGroup.userData = { critRing: e, conduitGroup: n,
 condRing: s, condNodes: r, furyVortex: a }, this.entityRoot.add(this.heroBuffGroup);
      }
      if (!this.wardSphere) {
        this.wardSphere = new bt();
        let e = new tt(new En(0.92, 2), new gt({ color: "#4ef2ff", wireframe: true, transparent: true, opacity: 0.26, depthWrite: false, blending: _t,
 toneMapped: false })), n = new gt({ color: "#4ef2ff", transparent: true, opacity: 0.58, depthWrite: false, blending: _t, toneMapped: false }),
 s = new tt(new pe(1.02, 0.024, 6, 40), n);
        s.rotation.x = Math.PI * 0.42;
        let r = new tt(new pe(1.02, 0.024, 6, 40), n);
        r.rotation.x = -Math.PI * 0.42, this.wardSphere.add(e, s, r), this.wardSphere.userData = { dome: e, ringMat: n, ringA: s, ringB: r },
 this.entityRoot.add(this.wardSphere);
      }
      if (!this.whirlwindGroup) {
        this.whirlwindGroup = new bt();
        for (let e = 0; e < 3; e++) {
          let n = new tt(new pe(1.85 + e * 0.22, 0.045, 6, 36, Math.PI * 1.45), new gt({ color: e === 0 ? "#ffffff" : e === 1 ? "#ff2e7e" : "#3bf0ff",
 transparent: true, opacity: 0.85, depthWrite: false, blending: _t, toneMapped: false }));
          n.rotation.x = Math.PI / 2 + (e - 1) * 0.14, n.position.y = 0.65 + e * 0.18, this.whirlwindGroup.add(n);
        }
        for (let e = 0; e < 2; e++) {
          let n = new tt(new Qt(4.4, 4.4), new gt({ map: this.vfxTex.slash, color: e === 0 ? "#3bf0ff" : "#ff2e7e", transparent: true, opacity: 0.72,
 depthWrite: false, side: Ut, blending: _t, toneMapped: false }));
          n.rotation.x = -Math.PI / 2, n.rotation.z = e * Math.PI, n.position.y = 0.78 + e * 0.14, this.whirlwindGroup.add(n);
        }
        this.entityRoot.add(this.whirlwindGroup);
      }
    }
  }
  draw(t, { time: e = 0, showMinimap: n = true, mapExpanded: s = false, targetId: r = null, hoveredLabelKey: a = null, reducedMotion: o = false,
 walkTo: c = null, aimReticle: l = null, interactGlyph: h = "R" } = {}) {
    if (!t) {
      this.minimapRect = null, this.labelRects = [], this.drawTitleBackdrop(e, "technomancer", o);
      return;
    }
    if (this.contextLost || this.gpu.getContext()?.isContextLost?.()) return;
    let d = Math.min(0.05, Math.max(1e-3, e - this.lastTime || 0.016));
    this.lastTime = e;
    let m = o ? 0 : e, g = t.world, y = t.player, _ = Wo[t.classId] || Wo.technomancer;
    this.lastWorldRef !== g && (this.clearDynamicEntities(), this.lastWorldRef = g, this.leadX = 0, this.leadZ = 0);
    let f = !o && y.moving ? y.facingX * 0.42 : 0, p = !o && y.moving ? y.facingY * 0.42 : 0, b = Math.min(1, d * 4.5);
    this.leadX += (f - this.leadX) * b, this.leadZ += (p - this.leadZ) * b;
    let T = o ? 0 : t.shake * 0.24, v = T > 0 ? Math.sin(m * 54) * T : 0, C = T > 0 ? Math.cos(m * 47) * T : 0;
    this.camX = y.x + this.leadX, this.camZ = y.y + this.leadZ, this.camera.position.set(this.camX + bc.x + v, bc.y, this.camZ + bc.z + C), this.camera.lookAt(this.camX + v,
 Pg, this.camZ + C);
    let x = g.zone === "town";
    this.hemi.intensity = x ? 0.92 : 0.44, this.dirLight.intensity = x ? 1.55 : 0.92, this.dirLight.color.set(x ? "#ffdfb8" : g.theme.torchColor || "#c8dcff"),
 this.dirLight.position.set(this.camX + 9.5, 19.5, this.camZ + 8.5), this.dirLight.target.position.set(this.camX, 0, this.camZ), this.rimLight.position.set(this.camX - 11,
 10, this.camZ - 9), this.rimLight.target.position.set(this.camX, 0.8, this.camZ), this.arch.sync(g, y, m, d), this.ensureHero(t.classId), this.heroRig.position.set(y.x,
 0, y.y);
    let M = t.time < y.whirlwindUntil, u = t.time < y.overdriveUntil, S = t.time < (y.oniFuryUntil || 0), w = t.time < (y.hyperTriggerUntil || 0),
 A = t.time < (y.ultActiveUntil || 0), B = t.state?.heroes?.[t.classId]?.equipped?.weapon, O = (y.comboWindow || 0) > 0.05 && y.comboStep === 1,
 N = t.time < (y.guaranteedCritUntil || 0) || t.time < (y.chronoCritUntil || 0), z = B?.rarity >= 5 ? "#ff3d8b" : B?.rarity === 4 ? "#ff8829" : null,
 H = S ? "#ff4733" : N || O || A ? "#ffd86b" : z, Z = N || O || A || S || !!z;
    if (qn(this.heroRig, { moving: y.moving && !o, walkDist: y.walkDist || 0, attackAnim: y.attackAnim || 0, attackMaxAnim: y.attackMaxAnim || 0.24,
 attackFinisher: !!y.attackFinisher, comboStep: y.comboStep ?? -1, skillAnim: y.skillAnim || 0, skillMaxAnim: y.skillMaxAnim || 0.36, skillPose: y.skillPose || "cast",
 evadeLock: y.evadeLock || 0, castCount: y.castCount || 0, whirlwind: M, overdrive: u || A, ultActive: A, ultMorph: y.ultMorph || 0, facingX: y.facingX,
 facingY: y.facingY, clothSim: !o && !this.software, weaponAuraTint: H, weaponSurge: Z }, m, d), this.heroBuffGroup) {
      this.heroBuffGroup.position.set(y.x, 0, y.y);
      let P = this.heroBuffGroup.userData, X = N || O;
      if (P.critRing.visible = X, X) {
        P.critRing.rotation.z = -m * 2.8;
        let Y = (N ? 1.05 : 0.85) + Math.sin(m * 9) * 0.08;
        P.critRing.scale.set(Y, Y, 1), P.critRing.material.color.set(N ? "#ffd86b" : _.secondary), P.critRing.material.opacity = N ? 0.78 : 0.46;
      }
      let Q = t.time < (y.shrineConduitUntil || 0), et = t.time < (y.shrineHasteUntil || 0);
      if (P.conduitGroup.visible = Q || et, P.conduitGroup.visible) {
        let Y = Q ? "#c266ff" : "#3bf0ff";
        P.condRing.material.color.set(Y), P.condRing.rotation.z = m * 4.2;
        for (let E = 0; E < P.condNodes.length; E++) {
          let G = m * 4.6 + E * Math.PI * 2 / P.condNodes.length;
          P.condNodes[E].position.set(Math.cos(G) * 1.18, 0.55 + Math.sin(m * 7 + E) * 0.14, Math.sin(G) * 1.18), P.condNodes[E].rotation.y = m * 8;
        }
      }
      let W = (u || S || w) && !o;
      if (P.furyVortex.visible = W, W) {
        P.furyVortex.material.color.set(S ? "#ff4733" : w ? "#2dffb5" : "#ff2e7e"), P.furyVortex.rotation.y = -m * 4.8;
        let Y = 0.92 + Math.sin(m * 10) * 0.1;
        P.furyVortex.scale.set(Y, 1, Y);
      }
    }
    if ((u || S || w) && !o) {
      if (this.phantomRig.visible = true, this.phantomRig.position.set(y.x - y.facingX * 0.48, 0.02, y.y - y.facingY * 0.48), this.phantomRig.userData.ghostMat) {

        let P = S ? "#ff4733" : w ? "#ffd86b" : "#ff2e7e";
        this.phantomRig.userData.ghostMat.color.set(P), this.phantomRig.userData.ghostMat.opacity = 0.38 + Math.sin(m * 14) * 0.09;
      }
      qn(this.phantomRig, { moving: y.moving, walkDist: Math.max(0, (y.walkDist || 0) - 0.35), attackAnim: y.attackAnim || 0, attackMaxAnim: y.attackMaxAnim || 0.24,
 attackFinisher: !!y.attackFinisher, comboStep: y.comboStep ?? -1, skillAnim: y.skillAnim || 0, skillMaxAnim: y.skillMaxAnim || 0.36, skillPose: y.skillPose || "cast",
 castCount: y.castCount || 0, whirlwind: M, overdrive: true, facingX: y.facingX, facingY: y.facingY, clothSim: false }, m, d);
    } else this.phantomRig.visible = false;
    let lt = y.ward > 0 || t.time < y.radiantUntil;
    if (this.wardSphere.visible = lt, lt) {
      let P = t.time < y.radiantUntil ? "#ffbe3b" : "#4ef2ff";
      this.wardSphere.position.set(y.x, 0.88, y.y), this.wardSphere.rotation.y = m * 1.4;
      let X = this.wardSphere.userData;
      X && (X.dome.material.color.set(P), X.ringMat.color.set(P), X.ringA.rotation.z = m * 2.6, X.ringB.rotation.z = -m * 2.2);
    }
    this.whirlwindGroup.visible = M, M && (this.whirlwindGroup.position.set(y.x, 0, y.y), this.whirlwindGroup.rotation.y = -m * (y.whirlwindVacuum ? 24 : 19),
 this.whirlwindGroup.scale.setScalar(y.whirlwindVacuum ? 1.24 : 1)), c && y.moving ? (this.walkRing.visible = true, this.walkRing.position.set(c.x,
 0.04, c.y), this.walkRing.rotation.z = m * 2.4, this.walkRing.scale.setScalar(0.75 + Math.sin(m * 7) * 0.12), this.walkRing.material.color.set(_.color),
 this.walkRing.material.opacity = 0.65) : this.walkRing.visible = false, l && Number.isFinite(l.x) && Number.isFinite(l.y) ? (this.aimReticle.visible = true,
 this.aimReticle.position.set(l.x, 0.045, l.y), this.aimReticle.rotation.z = -m * 2.8, this.aimReticle.scale.setScalar(0.82 + Math.sin(m * 8) * 0.08),
 this.aimReticle.material.color.set(N || O ? "#ffd86b" : _.color), this.aimReticle.material.opacity = 0.72) : this.aimReticle.visible = false;
    let ht = 0.92 + 0.08 * Math.sin(m * 10.4);
    this.heroLight.position.set(y.x, 2.5, y.y), this.heroLight.intensity = (x ? 9.5 : 13.5) * ht, this.classLight.position.set(y.x, 1.3, y.y),
 this.classLight.color.set(_.color);
    let ut = Rg(t), dt = [];
    for (let P of g.stations) {
      let X = Math.floor(P.x), Q = Math.floor(P.y), et = x || !!g.explored[Q]?.[X], W = this.stationMap.get(P.id);
      if (W || (W = Pu(P, this.vfxTex), W.position.set(P.x, 0, P.y), this.entityRoot.add(W), this.stationMap.set(P.id, W)), W.visible = et, !et) continue;
      if (W.userData.anim && W.userData.anim(m), P.kind === "stairs-down" && W.userData.mist && W.userData.mist.material.color.set(ut ? "#ff334b" : "#38e8ff"),
 Math.hypot(P.x - y.x, P.y - y.y) < 14.5) {
        let E = t.nearbyStation?.id === P.id;
        dt.push({ kind: "station", id: P.id, key: `station:${P.id}`, wx: P.x, wy: P.kind === "dungeon-gate" ? 3.45 : P.kind === "healer" || P.kind === "armory" ? 2.65 : 2.1,
 wz: P.y, title: P.kind === "stairs-down" && ut ? "SEALED · SLAY FLOOR BOSS" : P.label, sub: E ? `[${h} / CLICK TO INTERACT]` : P.sub, color: P.kind === "stairs-down" && ut ? "#ff4458" : P.color,
 highlight: E });
      }
    }
    for (let [P, X] of this.stationMap) g.stations.some((Q) => Q.id === P) || (X.removeFromParent(), this.stationMap.delete(P));
    for (let P of g.props) {
      let X = Math.floor(P.x), Q = Math.floor(P.y), et = !!g.explored[Q]?.[X], W = !P.opened && et, Y = this.propMap.get(P.id);
      if (!Y && W && (Y = Iu(P, this.vfxTex), Y.position.set(P.x, 0, P.y), Y.userData.wasClosed = true, this.entityRoot.add(Y), this.propMap.set(P.id,
 Y)), Y) {
        if (P.opened && Y.userData.wasClosed && (Y.userData.wasClosed = false, !o && (P.kind === "barrel" || P.kind === "chest") && this.breakingProps.length < 16)) {

          this.propMap.delete(P.id), this.breakingProps.push({ model: Y, kind: P.kind, baseY: Y.position.y, age: 0, dur: 0.34 });
          continue;
        }
        Y.visible = W, W && Y.userData.gem && (Y.userData.gem.rotation.y = m * 1.8, Y.userData.gem.position.y = 1.58 + Math.sin(m * 2.8 + P.id) * 0.08),
 W && Y.userData.halo && (Y.userData.halo.rotation.z = -m * 1.5);
      }
      if (W && (P.kind === "chest" || P.kind === "shrine") && Math.hypot(P.x - y.x, P.y - y.y) < 9.2) {
        let G = t.nearbyStation?.prop?.id === P.id, K = P.kind === "chest", it = P.rarity === "gilded", rt = { heal: ["SANCTUARY WELL", "#3dff9e"],
 haste: ["OVERCLOCK SHRINE", "#3bf0ff"], conduit: ["ARC-CONDUIT SHRINE", "#c266ff"] }, [xt, yt] = rt[P.shrineKind] || ["ASTRAL OBELISK", "#ffd147"];
        dt.push({ kind: "prop", id: P.id, key: `prop:${P.id}`, wx: P.x, wy: K ? 1.45 : 2.05, wz: P.y, title: K ? it ? "GILDED RELIC CHEST" : "RELIC CHEST" : xt,
 sub: G ? `[${h} / CLICK]` : K ? "CLICK TO OPEN" : "CLICK TO ATTUNE", color: K ? it ? "#ffd147" : "#d8a657" : yt, highlight: G });
      }
    }
    for (let P = this.breakingProps.length - 1; P >= 0; P--) {
      let X = this.breakingProps[P];
      X.age += d;
      let Q = Math.min(1, X.age / X.dur);
      if (X.kind === "barrel") X.model.scale.set(1 + Q * 0.68, Math.max(0.04, 1 - Q * 0.92), 1 + Q * 0.68), X.model.rotation.y += d * 7.5;
      else {
        let et = Math.sin(Q * Math.PI);
        X.model.position.y = X.baseY + et * 0.26, X.model.scale.setScalar(Math.max(0.05, 1 + et * 0.18 - Q * 0.65));
      }
      X.age >= X.dur && (X.model.removeFromParent(), this.breakingProps.splice(P, 1));
    }
    let Pt = /* @__PURE__ */ new Set();
    for (let P of g.groundLoot) {
      Pt.add(P.id);
      let X = Math.floor(P.x), Q = Math.floor(P.y), et = x || !!g.explored[Q]?.[X], W = this.lootMap.get(P.id);
      if (!W) {
        let K = P.kind === "item" ? Mc[P.item.rarity] : null;
        W = Du(P, K?.color || "#ffd147", K?.beam || null, this.vfxTex), this.entityRoot.add(W), this.lootMap.set(P.id, W);
      }
      W.visible = et;
      let Y = P.born !== void 0 ? t.time - P.born : 99, E = 0;
      if (!o && Y >= 0 && Y < 0.44 && (E = Math.sin(Y / 0.44 * Math.PI) * 0.92), W.position.set(P.x, E, P.y), et && W.userData.spin && (W.userData.spin.rotation.y = m * 2.1 + P.id,
 W.userData.spin.rotation.x = !o && Y >= 0 && Y < 0.44 ? (1 - Y / 0.44) * Math.PI * 2 : 0, W.userData.spin.position.y = 0.34 + Math.sin(m * 3.2 + P.id) * 0.06),
 et && W.userData.beamRing) {
        let K = ((m * 0.72 + P.id * 0.29) % 1 + 1) % 1, it = W.userData.beamH || 4.5;
        W.userData.beamRing.position.y = 0.08 + K * it * 0.8, W.userData.beamRing.scale.setScalar(0.76 + K * 0.62), W.userData.beamRing.material.opacity = Math.sin(K * Math.PI) * 0.78;
      }
      let G = P.kind === "item" && Math.hypot(P.x - y.x, P.y - y.y) < 9.5;
      et && P.kind === "item" && (t.nearbyLoot?.id === P.id || P.item.rarity >= 2 || G) && dt.push({ kind: "loot", id: P.id, key: `loot:${P.id}`,
 wx: P.x, wy: 0.95 + E, wz: P.y, text: Cg(P.item), color: Mc[P.item.rarity].color, highlight: t.nearbyLoot?.id === P.id });
    }
    for (let [P, X] of this.lootMap) Pt.has(P) || (X.removeFromParent(), this.lootMap.delete(P));
    let mt = /* @__PURE__ */ new Set();
    for (let P of g.monsters) {
      if (P.hp <= 0) continue;
      mt.add(P.id);
      let Q = Math.hypot(P.x - y.x, P.y - y.y) <= 13.2, et = this.monsterMap.get(P.id);
      !et && Q && (et = Cu(P, this.vfxTex), this.entityRoot.add(et), this.monsterMap.set(P.id, et)), et && (et.visible = Q, et.userData.lastRank = P.rank,
 et.userData.lastKbX = P.kbVx || P.x - y.x, et.userData.lastKbZ = P.kbVy || P.y - y.y, Q && (et.position.set(P.x, 0, P.y), Ru(et, P, t.time,
 m, d), dt.push({ kind: "monster", m: P, wx: P.x, wy: P.rank >= 3 ? 3.25 : P.rank === 2 ? 2.05 : 1.65, wz: P.y })));
    }
    for (let [P, X] of this.monsterMap) if (!mt.has(P)) if (this.monsterMap.delete(P), this.hpTrails.delete(P), !o && X.visible && this.dyingMonsters.length < 18) {

      let Q = X.userData || {};
      Q.stunHalo && (Q.stunHalo.visible = false), Q.burnFire && (Q.burnFire.visible = false), Q.frostRing && (Q.frostRing.visible = false), Q.hexGroup && (Q.hexGroup.visible = false),
 Q.plagueRing && (Q.plagueRing.visible = false), Q.coinHalo && (Q.coinHalo.visible = false), Q.novaTelegraph && (Q.novaTelegraph.visible = false),
 Q.shieldMesh && (Q.shieldMesh.visible = false), Q.aura && (Q.aura.visible = false);
      let et = X.userData.lastKbX || 0, W = X.userData.lastKbZ || 0, Y = Math.hypot(et, W) || 1;
      this.dyingMonsters.push({ rig: X, baseScale: X.scale.x || 1, kx: et / Y * 0.65, kz: W / Y * 0.65, age: 0, dur: (X.userData.lastRank || 1) >= 3 ? 0.86 : 0.48 });
    } else X.removeFromParent();
    for (let P = this.dyingMonsters.length - 1; P >= 0; P--) {
      let X = this.dyingMonsters[P];
      X.age += d;
      let Q = Math.min(1, X.age / X.dur), et = 1 - Math.pow(1 - Q, 2.2), W = X.rig.userData;
      W?.body && (W.body.rotation.x = -et * 1.42, W.body.rotation.z = et * 0.38), W?.mCarapace && (W.mCarapace.emissive.set(Q < 0.35 ? "#fff2c6" : "#ff5529"),
 W.mCarapace.emissiveIntensity = (1 - Q) * 2.1), X.rig.position.x += (X.kx || 0) * (1 - Q) * d * 2.4, X.rig.position.z += (X.kz || 0) * (1 - Q) * d * 2.4;
      let Y = Math.sin(Math.min(1, Q * 2.4) * Math.PI) * 0.28;
      X.rig.position.y = Y - Q * Q * 0.72, X.rig.scale.setScalar(X.baseScale * Math.max(0.05, 1 - Math.pow(Q, 1.8) * 0.88)), X.age >= X.dur && (X.rig.removeFromParent(),
 this.dyingMonsters.splice(P, 1));
    }
    let Tt = /* @__PURE__ */ new Set();
    for (let P of t.drones) {
      Tt.add(P.id);
      let X = this.droneMap.get(P.id);
      X || (X = wu(!!P.wisp), this.entityRoot.add(X), this.droneMap.set(P.id, X));
      let Q = Math.min(1, (P.recoil || 0) / 0.16), et = o ? 1.18 : 1.18 + Math.sin(m * 4.5 + P.id) * 0.14 + Q * 0.06, W = P.targetX !== void 0 ? P.targetX - P.x : Math.cos(P.angle || 0),
 Y = P.targetY !== void 0 ? P.targetY - P.y : Math.sin(P.angle || 0), E = Math.hypot(W, Y) || 1;
      if (X.position.set(P.x - W / E * Q * 0.14, et, P.y - Y / E * Q * 0.14), X.rotation.y = P.wisp ? m * 1.8 + P.id : Math.atan2(W, Y), X.rotation.x = -Q * 0.24,
 X.userData.mGlow && (X.userData.mGlow.emissiveIntensity = 2.2 + Q * 2.4), X.userData.rings) for (let G = 0; G < X.userData.rings.length; G++) X.userData.rings[G].rotation.z = m * (G % 2 === 0 ? 4.5 : -3.8);
      if (X.userData.reaperRing) {
        let G = (P.morph || 0) === 1;
        X.userData.reaperRing.visible = G, G && (X.userData.reaperRing.rotation.y = -m * 16);
      }
      if (X.userData.prismCore) {
        let G = (P.morph || 0) === 2;
        X.userData.prismCore.visible = G, G && (X.userData.prismCore.rotation.y = m * 7.5);
      }
    }
    for (let [P, X] of this.droneMap) Tt.has(P) || (X.removeFromParent(), this.droneMap.delete(P));
    let V = /* @__PURE__ */ new Set();
    for (let P of t.allies || []) {
      V.add(P.id);
      let X = this.allyMap.get(P.id);
      if (X || (X = Eu(P, this.vfxTex), this.entityRoot.add(X), this.allyMap.set(P.id, X)), X.position.set(P.x, 0, P.y), Au(X, P, t.time, m,
 d), P.kind === "colossus" || P.kind === "turret") {
        let Q = Math.max(0, Math.ceil((P.until || 0) - t.time)), et = P.kind === "colossus" ? P.morph === 1 ? "PLAGUE TITAN" : P.morph === 2 ? "SOUL-LINK OVERLORD" : "DREAD-COLOSSUS" : "HEX-TURRET";
        dt.push({ kind: "loot", wx: P.x, wy: P.kind === "colossus" ? 3.25 : 1.45, wz: P.y, text: `${et} · ${Q}s`, color: P.color || "#2dffb5",
 highlight: P.kind === "colossus" });
      }
    }
    for (let [P, X] of this.allyMap) V.has(P) || (X.removeFromParent(), this.allyMap.delete(P));
    if (this.syncDynamicLights(t, m), this.syncCombatVFX(t, m, o), this.bloomPass) {
      let P = 0;
      if (t.fx) for (let X = 0; X < t.fx.length; X++) {
        let Q = t.fx[X];
        Q.pillar && (P = Math.max(P, Q.life / (Q.maxLife || 0.6)));
      }
      this.bloomPass.strength = 0.4 + (o ? 0 : P * 0.24);
    }
    this.composer ? (this.renderPass.scene = this.scene, this.renderPass.camera = this.camera, this.composer.render()) : this.gpu.render(this.scene,
 this.camera), this.drawDiegeticOverlay(t, dt, n, m, d, o, { mapExpanded: s, targetId: r, hoveredLabelKey: a }), this.pose.frames += 1, this.pose.zone = g.zone;
  }
  syncDynamicLights(t, e) {
    let n = t.world, s = t.player, r = [];
    if (n.lights) for (let a = 0; a < n.lights.length; a++) {
      let o = n.lights[a], c = Math.floor(o.x), l = Math.floor(o.y);
      if (n.zone === "dungeon" && !n.explored[l]?.[c]) continue;
      let h = (o.x - s.x) ** 2 + (o.y - s.y) ** 2;
      h < 240 && r.push({ x: o.x, y: o.brazier ? 1.35 : 2.9, z: o.y, color: o.color, intensity: o.intensity * 7.5, dist: h, seed: a });
    }
    for (let a of n.stations) {
      let o = Math.floor(a.x), c = Math.floor(a.y);
      if (n.zone === "dungeon" && !n.explored[c]?.[o]) continue;
      let l = (a.x - s.x) ** 2 + (a.y - s.y) ** 2;
      l < 280 && r.push({ x: a.x, y: 1.8, z: a.y, color: a.color, intensity: a.kind === "dungeon-gate" ? 12 : 7.5, dist: l * 0.7, seed: 9 });
    }
    for (let a of t.zones) {
      let o = (a.x - s.x) ** 2 + (a.y - s.y) ** 2;
      r.push({ x: a.x, y: 1.1, z: a.y, color: a.color, intensity: a.kind === "chronosphere" || a.kind === "prismbeam" ? 14 : 9.5, dist: o * 0.4,
 seed: -1 });
    }
    for (let a of t.allies || []) {
      let o = (a.x - s.x) ** 2 + (a.y - s.y) ** 2;
      r.push({ x: a.x, y: a.kind === "colossus" ? 1.85 : 1.05, z: a.y, color: a.color || "#2dffb5", intensity: a.kind === "colossus" ? 13.5 : 8.5,
 dist: o * 0.35, seed: -1 });
    }
    for (let a of t.projectiles) (a.kind === "supernova" || a.kind === "cryocomet" || a.kind === "dragonwave") && r.push({ x: a.x, y: 1.1, z: a.y,
 color: a.color, intensity: 10.5, dist: 0, seed: -1 });
    if (t.fx) {
      for (let a of t.fx) if (a.kind === "shockwave") {
        let o = Math.max(0, a.life / (a.maxLife || 0.5)), c = (a.x - s.x) ** 2 + (a.y - s.y) ** 2;
        r.push({ x: a.x, y: a.pillar ? 2.2 : 1.05, z: a.y, color: a.color, intensity: (a.pillar ? 16 : 11) * o, dist: c * 0.25, seed: -1 });
      }
    }
    r.sort((a, o) => a.dist - o.dist);
    for (let a = 0; a < this.pointPool.length; a++) {
      let o = this.pointPool[a], c = r[a];
      if (!c) {
        o.intensity = 0;
        continue;
      }
      let l = c.seed >= 0 ? 0.88 + 0.12 * Math.sin(e * 11.2 + c.seed * 2.7) : 1;
      o.position.set(c.x, c.y, c.z), o.color.set(c.color), o.intensity = c.intensity * l;
    }
  }
  syncCombatVFX(t, e, n = false) {
    let s = t.world, r = t.decals || [];
    for (; this.decalPool.length < r.length; ) {
      let x = new tt(new Qt(1, 1), new gt({ map: this.vfxTex.radial, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false }));
      x.rotation.x = -Math.PI / 2, this.vfxRoot.add(x), this.decalPool.push(x);
    }
    for (let x = 0; x < this.decalPool.length; x++) {
      let M = this.decalPool[x], u = r[x];
      if (!u || s.zone === "dungeon" && !s.explored[Math.floor(u.y)]?.[Math.floor(u.x)]) {
        M.visible = false;
        continue;
      }
      M.visible = true;
      let S = u.born !== void 0 ? Math.max(0, t.time - u.born) : 9, w = Math.min(1, Math.max(0.25, S / 0.12)), A = u.kind === "cracks" && !!this.vfxTex.cracks,
 L = A ? this.vfxTex.cracks : this.vfxTex.radial;
      M.material.map !== L && (M.material.map = L, M.material.needsUpdate = true), M.position.set(u.x, A ? 0.032 : 0.025, u.y), M.rotation.z = u.angle;
      let B = u.radius * (A ? 2.15 : 1.65) * w;
      if (M.scale.set(B, B, 1), A) {
        let O = Math.max(0, 1 - S / 3.2), N = O > 0.08 ? _t : xn;
        M.material.blending !== N && (M.material.blending = N, M.material.needsUpdate = true), M.material.color.set(O > 0.08 ? u.color : "#141018"),
 M.material.opacity = (O > 0.08 ? 0.35 + O * 0.62 : 0.42) * w;
      } else M.material.blending !== xn && (M.material.blending = xn, M.material.needsUpdate = true), M.material.color.set(u.kind === "scorch" ? "#090709" : u.color),
 M.material.opacity = (u.kind === "scorch" ? 0.68 : 0.54) * w;
    }
    let a = t.delayedStrikes || [];
    for (; this.delayedPool.length < a.length; ) {
      let x = new bt(), M = new tt(new Qt(2, 2), new gt({ map: this.vfxTex.rune, transparent: true, opacity: 0.75, depthWrite: false, blending: _t,
 toneMapped: false }));
      M.rotation.x = -Math.PI / 2;
      let u = new tt(new Qt(2, 2), new gt({ map: this.vfxTex.shockwave || this.vfxTex.radial, color: "#ffffff", transparent: true, opacity: 0.85,
 depthWrite: false, blending: _t, toneMapped: false }));
      u.rotation.x = -Math.PI / 2, u.position.y = 8e-3, x.add(M, u), x.userData = { outer: M, inner: u }, this.vfxRoot.add(x), this.delayedPool.push(x);
    }
    for (let x = 0; x < this.delayedPool.length; x++) {
      let M = this.delayedPool[x], u = a[x];
      if (!u || t.time >= u.at) {
        M.visible = false;
        continue;
      }
      M.visible = true;
      let S = Math.max(0.06, u.at - (u.born ?? u.at - 0.3)), w = Math.min(1, Math.max(0, 1 - (u.at - t.time) / S));
      M.position.set(u.x, 0.046, u.y);
      let { outer: A, inner: L } = M.userData, B = u.radius * 0.92;
      A.scale.set(B, B, 1), A.rotation.z = e * 4.5 + x, A.material.color.set(u.color || "#3bf0ff"), A.material.opacity = 0.35 + w * 0.62;
      let O = Math.max(0.18, B * (1.05 - w * 0.78));
      L.scale.set(O, O, 1), L.rotation.z = -e * 6, L.material.opacity = 0.3 + w * 0.68;
    }
    let o = t.orbitals || [];
    for (; this.orbitalPool.length < o.length; ) {
      let x = new bt(), M = new bt(), u = jt("#5ceeff", 2.8, false), S = ie("#dce8f5", 0.94, 0.14), w = new tt(new pe(0.32, 0.036, 8, 28), u);
      w.rotation.x = Math.PI / 2, M.add(w);
      for (let Pt = 0; Pt < 4; Pt++) {
        let mt = new tt(new ke(0.18, 0), Pt % 2 === 0 ? S : u), Tt = Pt * Math.PI / 2;
        mt.position.set(Math.cos(Tt) * 0.34, 0, Math.sin(Tt) * 0.34), mt.scale.set(1.45, 0.22, 0.48), mt.rotation.y = -Tt, M.add(mt);
      }
      let A = new tt(new Qt(1.15, 1.15), new gt({ map: this.vfxTex.slash, color: "#5ceeff", transparent: true, opacity: 0.72, depthWrite: false,
 side: Ut, blending: _t, toneMapped: false }));
      A.rotation.x = -Math.PI / 2, M.add(A), x.add(M);
      let L = new bt(), B = ie("#f4bf48", 0.92, 0.2), O = jt("#ffd86b", 2.8, false), N = new tt(new le(0.032, 0.032, 0.78, 10), B), z = new tt(new le(0.14,
 0.14, 0.42, 12), B);
      z.position.y = 0.28, z.rotation.z = Math.PI / 2;
      let H = new tt(new ke(0.16, 0), O);
      H.position.y = 0.28;
      let Z = new tt(new pe(0.36, 0.025, 6, 24), new gt({ color: "#ffd86b", transparent: true, opacity: 0.75, depthWrite: false, blending: _t,
 toneMapped: false }));
      Z.rotation.x = Math.PI / 2, L.add(N, z, H, Z), x.add(L);
      let lt = new bt(), ht = jt("#5ceeff", 3, false), ut = new tt(new En(0.22, 1), ht), dt = new tt(new En(0.38, 1), new gt({ color: "#9cf6ff",
 wireframe: true, transparent: true, opacity: 0.78, depthWrite: false, blending: _t, toneMapped: false }));
      lt.add(ut, dt), x.add(lt), x.userData = { chakram: M, chakTrail: A, hammer: L, volt: lt, vCage: dt }, this.vfxRoot.add(x), this.orbitalPool.push(x);
    }
    for (let x = 0; x < this.orbitalPool.length; x++) {
      let M = this.orbitalPool[x], u = o[x];
      if (!u) {
        M.visible = false;
        continue;
      }
      M.visible = true;
      let S = u.until !== void 0 ? Math.min(1, Math.max(0.15, (u.until - t.time) / 0.3)) : 1;
      M.position.set(u.x, 0.88 + Math.sin(e * 6 + x * 1.7) * 0.08, u.y), M.scale.setScalar(S);
      let { chakram: w, chakTrail: A, hammer: L, volt: B, vCage: O } = M.userData;
      w.visible = u.kind === "chakram", L.visible = u.kind === "hammer", B.visible = u.kind === "volt", w.visible ? (w.rotation.y = -e * 22,
 A.material.color.set(u.color || "#5ceeff")) : L.visible ? L.rotation.set(Math.PI * 0.38, -u.angle + Math.PI / 2, e * 14) : B.visible && (B.rotation.y = e * 8,
 O.rotation.x = -e * 11);
    }
    let c = [...t.zones, ...t.mines.map((x) => ({ kind: "mine", x: x.x, y: x.y, radius: 0.56, color: "#2dffb5" }))];
    for (; this.zonePool.length < c.length; ) {
      let x = new bt(), M = new tt(new Qt(2, 2), new gt({ map: this.vfxTex.rune, transparent: true, opacity: 0.88, depthWrite: false, blending: _t,
 toneMapped: false }));
      M.rotation.x = -Math.PI / 2, x.add(M);
      let u = new tt(new Qt(1.4, 1.4), new gt({ map: this.vfxTex.shockwave || this.vfxTex.rune, transparent: true, opacity: 0.62, depthWrite: false,
 blending: _t, toneMapped: false }));
      u.rotation.x = -Math.PI / 2, u.position.y = 0.012, x.add(u);
      let S = new tt(new le(0.85, 0.98, 1.65, 24, 1, true), new gt({ map: this.vfxTex.beamGrad || null, transparent: true, opacity: 0.48, depthWrite: false,
 side: Ut, blending: _t, toneMapped: false }));
      S.position.y = 0.82, x.add(S);
      let w = new tt(new An(0.42, 18, 14), new gt({ color: "#05020a", toneMapped: false }));
      w.position.y = 0.72, x.add(w);
      let A = new gt({ color: "#d896ff", transparent: true, opacity: 0.88, depthWrite: false, blending: _t, toneMapped: false }), L = new tt(new pe(0.76,
 0.036, 8, 36), A);
      L.position.y = 0.72, L.rotation.x = Math.PI * 0.38;
      let B = new tt(new pe(0.56, 0.026, 8, 32), A);
      B.position.y = 0.72, B.rotation.x = -Math.PI * 0.34, x.add(L, B);
      let O = new tt(new En(1, 2), new gt({ color: "#5ceeff", wireframe: true, transparent: true, opacity: 0.36, depthWrite: false, blending: _t,
 toneMapped: false }));
      O.visible = false, x.add(O);
      let N = new bt(), z = new tt(new le(0.16, 0.16, 1, 12, 1, true), new gt({ transparent: true, opacity: 0.88, depthWrite: false, side: Ut,
 blending: _t, toneMapped: false })), H = new tt(new le(0.065, 0.065, 1, 8), new gt({ color: "#ffffff", transparent: true, opacity: 0.96, depthWrite: false,
 blending: _t, toneMapped: false }));
      N.add(z, H);
      let Z = (Pt) => {
        let mt = new tt(new Qt(0.68, 1), new gt({ map: this.vfxTex.lightning || null, color: "#ffffff", transparent: true, opacity: 0.85, depthWrite: false,
 side: Ut, blending: _t, toneMapped: false }));
        return mt.rotation.z = Math.PI / 2, mt.rotation.y = Pt, mt;
      }, lt = Z(0), ht = Z(Math.PI / 2), ut = new tt(new Qt(1.6, 1.6), new gt({ map: this.vfxTex.starburst || this.vfxTex.radial, color: "#ffffff",
 transparent: true, opacity: 0.92, depthWrite: false, side: Ut, blending: _t, toneMapped: false }));
      ut.rotation.x = Math.PI / 2, N.add(lt, ht, ut);
      let dt = [];
      for (let Pt = 0; Pt < 5; Pt++) {
        let mt = new tt(new pe(0.36, 0.028, 6, 24), new gt({ color: "#ffffff", transparent: true, opacity: 0.85, depthWrite: false, blending: _t,
 toneMapped: false }));
        mt.rotation.x = Math.PI / 2, N.add(mt), dt.push(mt);
      }
      x.add(N), x.userData = { disc: M, innerDisc: u, vortex: S, core: w, accA: L, accB: B, accMat: A, chronoDome: O, beamGroup: N, beam: z,
 coreBeam: H, helixA: lt, helixB: ht, beamOriginStar: ut, railRings: dt }, this.vfxRoot.add(x), this.zonePool.push(x);
    }
    for (let x = 0; x < this.zonePool.length; x++) {
      let M = this.zonePool[x], u = c[x];
      if (!u) {
        M.visible = false;
        continue;
      }
      M.visible = true;
      let { disc: S, innerDisc: w, vortex: A, core: L, accA: B, accB: O, accMat: N, chronoDome: z, beamGroup: H, beam: Z, coreBeam: lt, helixA: ht,
 helixB: ut, beamOriginStar: dt, railRings: Pt } = M.userData, mt = u.born !== void 0 ? Math.min(1, Math.max(0.15, (t.time - u.born) / 0.16)) : 1,
 Tt = u.until !== void 0 ? Math.min(1, Math.max(0, (u.until - t.time) / 0.24)) : 1, V = mt * Tt;
      if (u.kind === "railbeam" || u.kind === "prismbeam") {
        let P = u.kind === "prismbeam";
        S.visible = false, w.visible = false, A.visible = false, L.visible = false, B.visible = false, O.visible = false, z.visible = false,
 H.visible = true;
        let X = (u.x2 ?? u.x) - u.x, Q = (u.y2 ?? u.y) - u.y, et = Math.max(0.1, Math.hypot(X, Q));
        M.position.set(u.x + X * 0.5, 0.88, u.y + Q * 0.5), H.rotation.set(Math.PI / 2, 0, -Math.atan2(X, Q));
        let W = P ? 2.25 + Math.sin(e * 28) * 0.38 : 0.62 + Tt * 0.82;
        Z.scale.set(W, et, W), lt.scale.set(W * 0.92, et, W * 0.92), Z.material.color.set(u.color), Z.material.opacity = 0.9 * V, lt.material.opacity = 0.98 * V,
 ht.scale.set(et, W * 0.95, 1), ut.scale.set(et, W * 0.95, 1), ht.rotation.set(0, e * 22 + x, Math.PI / 2), ut.rotation.set(0, -e * 22 + Math.PI / 2,
 Math.PI / 2), ht.material.color.set(u.color), ut.material.color.set("#ffffff"), ht.material.opacity = 0.85 * V, ut.material.opacity = 0.72 * V,
 dt.position.y = -et * 0.48, dt.scale.setScalar((P ? 1.85 : 1.15) * (0.85 + Math.sin(e * 32) * 0.15)), dt.rotation.z = e * 14, dt.material.color.set(u.color),
 dt.material.opacity = 0.94 * V;
        for (let Y = 0; Y < Pt.length; Y++) {
          let E = Pt[Y], G = P ? (e * 2.4 + Y * 0.2) % 1 : Y / (Pt.length - 1);
          E.position.y = -et * 0.46 + et * 0.92 * G, E.scale.setScalar((P ? 1.95 : 0.78 + (1 - Tt) * 1.05) * (1 + Y % 2 * 0.18)), E.material.color.set(Y % 2 === 0 ? "#ffffff" : u.color),
 E.material.opacity = 0.86 * V;
        }
      } else {
        H.visible = false, S.visible = true, w.visible = true, A.visible = u.kind !== "mine";
        let P = u.kind === "singularity", X = u.kind === "plague", Q = u.kind === "chronosphere", et = (P || X) && this.vfxTex.vortexSpiral ? this.vfxTex.vortexSpiral : this.vfxTex.rune;
        if (S.material.map !== et && (S.material.map = et, S.material.needsUpdate = true), L.visible = P, B.visible = P || Q, O.visible = P || Q,
 z.visible = Q, M.position.set(u.x, 0.045, u.y), u.telegraph) {
          let W = Math.max(0.22, (u.until ?? t.time + 1) - (u.born ?? t.time) - 0.08), Y = Math.min(1, Math.max(0.12, (t.time - (u.born ?? t.time)) / W)),
 E = Y > 0.8 ? 0.85 + 0.15 * Math.sin(e * 36) : 0.92;
          S.scale.set(u.radius, u.radius, 1), S.rotation.z = e * 1.8, S.material.color.set(u.color), S.material.opacity = E * Tt, w.scale.set(u.radius * Y,
 u.radius * Y, 1), w.rotation.z = -e * 2.6, w.material.color.set(Y > 0.82 ? "#ffffff" : u.color), w.material.opacity = (0.38 + Y * 0.54) * Tt,
 A.visible && (A.scale.set(u.radius * 0.96, 0.32 + Y * 0.95, u.radius * 0.96), A.material.color.set(u.color), A.material.opacity = (0.24 + Y * 0.48) * Tt,
 A.rotation.y = e * 3.4);
        } else {
          let W = u.radius * (0.65 + 0.35 * mt);
          if (S.scale.set(W, W, 1), S.rotation.z = e * (P ? -2.4 : Q ? 0.45 : 1.15), S.material.color.set(u.color), S.material.opacity = (Q ? 0.72 : 0.86) * V,
 w.scale.set(W * 0.92, W * 0.92, 1), w.rotation.z = -e * (P ? 3.4 : Q ? 0.75 : 1.75), w.material.color.set(P ? "#e5b8ff" : "#ffffff"), w.material.opacity = (u.kind === "mine" ? 0.52 + Math.sin(e * 9 + x) * 0.2 : 0.46) * V,
 A.visible && (A.scale.set(W * 0.92, Q ? 1.55 : 0.85 + 0.25 * Math.sin(e * 3.5 + x), W * 0.92), A.material.color.set(u.color), A.material.opacity = (Q ? 0.3 : 0.46) * V,
 A.rotation.y = -e * (Q ? 0.8 : 2.1)), Q) z.position.y = 0.2, z.scale.set(W * 0.96, W * 0.72, W * 0.96), z.rotation.y = e * 0.65, z.material.color.set(u.color),
 z.material.opacity = 0.34 * V, N.color.set("#ffd86b"), N.opacity = 0.72 * V, B.scale.setScalar(W * 0.88), O.scale.setScalar(W * 0.88), B.rotation.z = e * 1.4,
 O.rotation.z = -e * 1.9;
          else if (P) {
            B.scale.setScalar(1), O.scale.setScalar(1);
            let Y = 0.92 + Math.sin(e * 8) * 0.08;
            L.scale.setScalar(Y * Tt), N.color.set("#d88cff"), N.opacity = 0.88 * V, B.rotation.z = e * 5.2, O.rotation.z = -e * 6.8;
          }
        }
      }
    }
    let l = t.slashes || [];
    for (; this.slashPool.length < l.length; ) {
      let x = new bt(), M = new tt(new Qt(2, 2), new gt({ map: this.vfxTex.slash, transparent: true, depthWrite: false, side: Ut, blending: _t,
 toneMapped: false }));
      M.rotation.x = -Math.PI / 2, x.add(M);
      let u = new tt(new Qt(1.74, 1.74), new gt({ map: this.vfxTex.slash, color: "#ffffff", transparent: true, depthWrite: false, side: Ut, blending: _t,
 toneMapped: false }));
      u.rotation.x = -Math.PI / 2, u.position.y = 0.015, x.add(u);
      let S = new tt(new Qt(2, 2), new gt({ map: this.vfxTex.slash, transparent: true, depthWrite: false, side: Ut, blending: _t, toneMapped: false }));
      S.visible = false, x.add(S);
      let w = new tt(new Qt(2, 2), new gt({ map: this.vfxTex.shockwave || this.vfxTex.radial, transparent: true, depthWrite: false, blending: _t,
 toneMapped: false }));
      w.rotation.x = -Math.PI / 2, w.visible = false, x.add(w);
      let A = new bt();
      A.visible = false;
      let L = new tt(new Qt(1.5, 1.5), new gt({ map: this.vfxTex.starburst || this.vfxTex.radial, transparent: true, depthWrite: false, side: Ut,
 blending: _t, toneMapped: false })), B = new tt(new Qt(1.3, 1.3), new gt({ map: this.vfxTex.starburst || this.vfxTex.radial, color: "#ffffff",
 transparent: true, depthWrite: false, side: Ut, blending: _t, toneMapped: false }));
      B.rotation.y = Math.PI / 2;
      let O = new tt(new je(0.42, 1.35, 12, 1, true), new gt({ map: this.vfxTex.beamGrad || null, transparent: true, depthWrite: false, side: Ut,
 blending: _t, toneMapped: false }));
      O.rotation.x = Math.PI / 2, O.position.z = 0.62, A.add(L, B, O), x.add(A);
      let N = new bt();
      N.visible = false;
      let z = new tt(new An(0.68, 18, 14), new gt({ color: "#080212", transparent: true, opacity: 0.72, depthWrite: false, toneMapped: false }));
      N.add(z);
      let H = [];
      for (let ut = 0; ut < 3; ut++) {
        let dt = new tt(new pe(1, 0.028, 6, 36), new gt({ color: ut === 0 ? "#ffffff" : "#ff2e7e", transparent: true, depthWrite: false, blending: _t,
 toneMapped: false }));
        dt.rotation.set(0.65 * (ut - 1), ut * 1.05, 0.45 * ut), N.add(dt), H.push(dt);
      }
      let Z = [];
      for (let ut = 0; ut < 5; ut++) {
        let dt = new tt(new Qt(2.15, 2.15), new gt({ map: this.vfxTex.slash, color: ut % 2 === 0 ? "#ffffff" : "#ff2e7e", transparent: true,
 depthWrite: false, side: Ut, blending: _t, toneMapped: false }));
        dt.rotation.set(ut * 0.72, ut * 1.25, ut * 0.54), N.add(dt), Z.push(dt);
      }
      x.add(N);
      let lt = new tt(new le(0.65, 1.05, 13, 20, 1, true), new gt({ map: this.vfxTex.beamGrad || null, transparent: true, depthWrite: false,
 side: Ut, blending: _t, toneMapped: false }));
      lt.position.y = 6.5, x.add(lt);
      let ht = new tt(new pe(1.15, 0.055, 8, 36), new gt({ color: "#fff4c2", transparent: true, depthWrite: false, blending: _t, toneMapped: false }));
      ht.rotation.x = Math.PI / 2, x.add(ht), x.userData = { arc: M, coreArc: u, crossArc: S, slamShock: w, muzzleGroup: A, muzzleStar: L, muzzleStarCross: B,
 muzzleCone: O, cageGroup: N, voidCore: z, cageRings: H, cageSlashes: Z, pillar: lt, smiteRing: ht }, this.vfxRoot.add(x), this.slashPool.push(x);
    }
    let h = null;
    for (let x = 0; x < this.slashPool.length; x++) {
      let M = this.slashPool[x], u = l[x];
      if (!u) {
        M.visible = false;
        continue;
      }
      M.visible = true;
      let S = Math.max(0, u.life / u.maxLife), w = 1 - S, A = 1 - Math.pow(1 - w, 2.4), { arc: L, coreArc: B, crossArc: O, slamShock: N, muzzleGroup: z,
 muzzleStar: H, muzzleStarCross: Z, muzzleCone: lt, cageGroup: ht, voidCore: ut, cageRings: dt, cageSlashes: Pt, pillar: mt, smiteRing: Tt } = M.userData;
      if (M.rotation.set(0, 0, 0), O.visible = false, N.visible = false, z.visible = false, ht.visible = false, u.kind === "smite") {
        L.visible = true, B.visible = false, mt.visible = true, Tt.visible = true, N.visible = true, M.position.set(u.x, 0.05, u.y), mt.position.set(0,
 6.5, 0), mt.rotation.set(0, e * 3, 0), mt.material.color.set(u.color || "#ffe494"), mt.material.opacity = S * 0.9;
        let V = 0.62 + w * 0.92;
        mt.scale.set(V, 1, V), L.position.y = 0, L.rotation.set(-Math.PI / 2, 0, e * 2.4), L.scale.set(u.radius * V, u.radius * V, 1), L.material.color.set(u.color || "#ffbe3b"),
 L.material.opacity = S, N.position.y = 0.02, N.scale.set(u.radius * (0.45 + A * 0.85), u.radius * (0.45 + A * 0.85), 1), N.material.color.set("#ffffff"),
 N.material.opacity = S * 0.85, Tt.position.set(0, S * 5.8 + 0.15, 0), Tt.scale.setScalar(0.65 + w * 1.45), Tt.material.opacity = S * 0.95;
      } else if (u.kind === "judgementcut") {
        L.visible = true, B.visible = false, mt.visible = false, Tt.visible = false, ht.visible = true, M.position.set(u.x, 1.08, u.y);
        let V = Math.max(1.5, u.radius || 4.8);
        ht.scale.setScalar(V * (0.78 + A * 0.28)), ht.rotation.set(e * 9 + x, -e * 12, e * 7), ut.material.opacity = Math.sin(S * Math.PI) * 0.68;
        for (let P = 0; P < dt.length; P++) dt[P].material.color.set(P === 0 ? "#ffffff" : u.color || "#c95bff"), dt[P].material.opacity = S * 0.95;
        for (let P = 0; P < Pt.length; P++) Pt[P].rotation.z = e * (P % 2 === 0 ? 18 : -16) + P * 1.2, Pt[P].material.color.set(P % 2 === 0 ? "#ffffff" : u.color || "#ff2e7e"),
 Pt[P].material.opacity = S * 0.88;
        L.position.y = -0.98, L.rotation.set(-Math.PI / 2, 0, e * 6 + x), L.scale.set(V * 0.95, V * 0.95, 1), L.material.color.set(u.color || "#c95bff"),
 L.material.opacity = S * 0.72;
      } else if (u.kind === "dash" || u.kind === "blink") {
        h = u, L.visible = false, B.visible = false, Tt.visible = false, mt.visible = true;
        let V = (u.x2 ?? u.x) - u.x, P = (u.y2 ?? u.y) - u.y, X = Math.max(0.2, Math.hypot(V, P));
        M.position.set(u.x + V * 0.5, 0.82, u.y + P * 0.5), mt.position.set(0, 0, 0), mt.scale.set(0.32 * S + 0.09, X / 13, 0.32 * S + 0.09),
 mt.rotation.set(Math.PI / 2, 0, -Math.atan2(V, P)), mt.material.color.set(u.color), mt.material.opacity = S * 0.92;
      } else if (u.kind === "muzzle") {
        L.visible = false, B.visible = false, mt.visible = false, Tt.visible = false, z.visible = true;
        let V = (u.handSide || 0) * 0.14, P = -(u.dy || 0) * V, X = (u.dx || 1) * V;
        M.position.set(u.x + P, 0.92, u.y + X), M.rotation.y = Math.atan2(u.dx || 0, u.dy || 1e-3);
        let Q = Math.max(0.55, (u.radius || 1) * (0.65 + A * 0.45));
        z.scale.setScalar(Q), H.rotation.z = w * 2.4 + x, H.material.color.set(u.color), H.material.opacity = S, Z.material.opacity = S * 0.92,
 lt.material.color.set(u.color), lt.material.opacity = S * 0.78;
      } else {
        L.position.y = 0, mt.visible = false, Tt.visible = false, mt.position.set(0, 6.5, 0), mt.rotation.set(0, 0, 0), L.visible = true, B.visible = true;
        let V = u.kind === "slam", P = u.kind === "hammer", X = u.kind === "xslash", Q = !!u.finisher, et = Q && u.kind === "cleave" && t.classId === "ronin",
 W = u.swingDir || (x % 2 === 0 ? 1 : -1);
        M.position.set(u.x, V ? 0.12 : 0.88, u.y);
        let Y = V ? 0.68 + A * 0.52 : 0.84 + A * (Q ? 0.34 : 0.24), E = Math.max(0.7, u.radius || 1.6) * Y, G = -Math.atan2(u.dy || 0, u.dx || 1),
 K = V || X ? 0 : et ? -A * Math.PI * 1.85 : W * (-0.48 + A * 0.92), it = G + K, rt = X ? 0.46 : V || et ? 0 : W * (P ? 0.16 : 0.26);
        if (L.rotation.set(-Math.PI / 2, rt, it), L.scale.set(E, E, 1), L.material.color.set(u.color), L.material.opacity = Math.pow(S, 0.75),
 B.rotation.set(-Math.PI / 2, rt, it + W * 0.06), B.scale.set(E * 0.93, E * 0.93, 1), B.material.opacity = S * (Q ? 0.92 : 0.8), (X || et) && (O.visible = true,
 O.rotation.set(-Math.PI / 2, et ? 0 : -0.46, et ? it + Math.PI : it), O.scale.set(E * (et ? 0.96 : 1.05), E * (et ? 0.96 : 1.05), 1), O.material.color.set(et ? "#ffffff" : "#3bf0ff"),
 O.material.opacity = S * (et ? 0.85 : 0.96)), V || P && Q) {
          N.visible = true, N.position.y = V ? 0.01 : -0.78;
          let xt = E * (0.55 + A * 0.65);
          N.scale.set(xt, xt, 1), N.rotation.z = w * 1.5, N.material.color.set(u.color), N.material.opacity = S * 0.82;
        }
      }
    }
    if (h && !n && this.dashGhostPool.length >= 4) {
      let x = Math.max(0, h.life / h.maxLife), M = (h.x2 ?? h.x) - h.x, u = (h.y2 ?? h.y) - h.y;
      for (let S = 0; S < 4; S++) {
        let w = this.dashGhostPool[S], A = 0.16 + S * 0.24;
        w.visible = true, w.position.set(h.x + M * A, 0.02, h.y + u * A), w.userData.ghostMat && (w.userData.ghostMat.color.set(S === 3 ? "#ffffff" : h.color),
 w.userData.ghostMat.opacity = x * (0.2 + S * 0.16)), qn(w, { moving: true, walkDist: S * 0.95, attackAnim: h.kind === "dash" ? 0.24 - S * 0.04 : 0,
 skillAnim: h.kind === "blink" ? 0.26 - S * 0.04 : 0, skillPose: h.kind === "dash" ? "iaido" : "blink", castCount: S, facingX: M || 1, facingY: u || 0,
 clothSim: false }, e, 0.016);
      }
    } else for (let x = 0; x < this.dashGhostPool.length; x++) this.dashGhostPool[x].visible = false;
    let d = t.fx || [], m = [], g = [], y = [];
    for (let x = 0; x < d.length; x++) {
      let M = d[x];
      M.kind === "lightning" ? m.push(M) : M.kind === "shockwave" ? g.push(M) : M.kind === "impact" && y.push(M);
    }
    for (; this.boltPool.length < m.length; ) {
      let x = new bt(), M = (A, L) => new tt(new Qt(1, A), new gt({ map: this.vfxTex.lightning || null, color: L, transparent: true, depthWrite: false,
 side: Ut, blending: _t, toneMapped: false })), u = M(0.58, "#3bf0ff"), S = M(0.58, "#3bf0ff");
      S.rotation.x = Math.PI / 2;
      let w = M(0.26, "#ffffff");
      w.rotation.x = Math.PI * 0.28, x.add(u, S, w), x.userData = { ribA: u, ribB: S, coreRib: w }, this.vfxRoot.add(x), this.boltPool.push(x);
    }
    for (let x = 0; x < this.boltPool.length; x++) {
      let M = this.boltPool[x], u = m[x];
      if (!u) {
        M.visible = false;
        continue;
      }
      M.visible = true;
      let S = u.x2 - u.x1, w = u.y2 - u.y1, A = Math.max(0.15, Math.hypot(S, w)), L = Math.max(0, u.life / (u.maxLife || 0.22));
      M.position.set((u.x1 + u.x2) * 0.5, 0.88, (u.y1 + u.y2) * 0.5), M.rotation.set(0, -Math.atan2(w, S), 0), M.scale.set(A, 0.85 + Math.sin(e * 70 + x) * 0.25,
 1);
      let { ribA: B, ribB: O, coreRib: N } = M.userData;
      B.rotation.x = Math.sin(e * 58 + x * 2.1) * 0.45, B.material.color.set(u.color), O.material.color.set(u.color), B.material.opacity = L,
 O.material.opacity = L * 0.9, N.material.opacity = L;
    }
    for (; this.burstPool.length < g.length; ) {
      let x = new bt(), M = new tt(new Qt(2, 2), new gt({ map: this.vfxTex.shockwave || this.vfxTex.radial, transparent: true, depthWrite: false,
 blending: _t, toneMapped: false }));
      M.rotation.x = -Math.PI / 2, x.add(M);
      let u = new tt(new le(0.55, 0.88, 8.5, 20, 1, true), new gt({ map: this.vfxTex.beamGrad || null, transparent: true, depthWrite: false,
 side: Ut, blending: _t, toneMapped: false }));
      u.position.y = 4.25, x.add(u);
      let S = new tt(new pe(0.95, 0.042, 8, 36), new gt({ color: "#ffffff", transparent: true, depthWrite: false, blending: _t, toneMapped: false }));
      S.rotation.x = Math.PI / 2, x.add(S), x.userData = { ring: M, pillar: u, halo: S }, this.vfxRoot.add(x), this.burstPool.push(x);
    }
    for (let x = 0; x < this.burstPool.length; x++) {
      let M = this.burstPool[x], u = g[x];
      if (!u) {
        M.visible = false;
        continue;
      }
      M.visible = true;
      let S = Math.max(0, u.life / (u.maxLife || 0.45)), w = 1 - S, A = 1 - Math.pow(1 - w, 2.3);
      M.position.set(u.x, 0.055, u.y);
      let { ring: L, pillar: B, halo: O } = M.userData, N = u.radius * (0.22 + A * 0.86);
      if (L.scale.set(N, N, 1), L.rotation.z = w * 1.4, L.material.color.set(u.color), L.material.opacity = Math.sin(S * Math.PI * 0.5) * 0.95,
 B.visible = !!u.pillar, O.visible = !!u.pillar, u.pillar) {
        let z = Math.max(0.55, u.radius * 0.34) * (0.65 + A * 0.55);
        B.scale.set(z, 1, z), B.rotation.y = e * 2.4, B.material.color.set(u.color), B.material.opacity = S * 0.72, O.position.y = 0.2 + A * 3.6,
 O.scale.setScalar(z * (0.85 + A * 0.65)), O.material.color.set("#ffffff"), O.material.opacity = S * 0.88;
      }
    }
    for (; this.impactPool.length < y.length; ) {
      let x = new bt(), M = new tt(new Qt(1.6, 1.6), new gt({ map: this.vfxTex.starburst || this.vfxTex.radial, transparent: true, depthWrite: false,
 side: Ut, blending: _t, toneMapped: false }));
      M.rotation.x = -Math.PI / 2;
      let u = new tt(new Qt(1.5, 1.5), new gt({ map: this.vfxTex.starburst || this.vfxTex.radial, color: "#ffffff", transparent: true, depthWrite: false,
 side: Ut, blending: _t, toneMapped: false }));
      u.rotation.x = -0.55;
      let S = new tt(new pe(0.62, 0.032, 6, 28), new gt({ color: "#ffd86b", transparent: true, depthWrite: false, blending: _t, toneMapped: false }));
      S.rotation.x = Math.PI / 2, x.add(M, u, S), x.userData = { starFlat: M, starVert: u, critRing: S }, this.vfxRoot.add(x), this.impactPool.push(x);
    }
    for (let x = 0; x < this.impactPool.length; x++) {
      let M = this.impactPool[x], u = y[x];
      if (!u) {
        M.visible = false;
        continue;
      }
      M.visible = true;
      let S = Math.max(0, u.life / (u.maxLife || 0.2)), w = 1 - S, A = 1 - Math.pow(1 - w, 2.5);
      M.position.set(u.x, 0.88, u.y);
      let { starFlat: L, starVert: B, critRing: O } = M.userData, N = (u.radius || 0.9) * (0.45 + A * 0.78);
      L.scale.setScalar(N), L.rotation.z = w * 1.8 + x, L.material.color.set(u.color || "#ffffff"), L.material.opacity = S * 0.96, B.scale.setScalar(N * (u.crit ? 1.15 : 0.88)),
 B.rotation.z = -w * 1.6 + x * 0.7, B.material.opacity = S * (u.crit ? 0.98 : 0.78), O.visible = !!u.crit, u.crit && (O.scale.setScalar(N * (0.55 + A * 0.9)),
 O.material.color.set(u.color || "#ffd86b"), O.material.opacity = S * 0.9);
    }
    let _ = [...t.projectiles.map((x) => ({ ...x, hostile: false })), ...t.enemyProjectiles.map((x) => ({ ...x, hostile: true, radius: 0.24 }))];
    for (; this.projPool.length < _.length; ) {
      let x = new bt(), M = new tt(new ke(0.22, 1), jt("#ffffff", 3.4)), u = new tt(new je(0.16, 0.95, 8), new gt({ transparent: true, opacity: 0.74,
 depthWrite: false, blending: _t, toneMapped: false }));
      u.rotation.x = -Math.PI / 2, u.position.z = -0.44;
      let S = new tt(new Qt(1.65, 0.34), new gt({ map: this.vfxTex.ribbonTrail || null, transparent: true, opacity: 0.86, depthWrite: false,
 side: Ut, blending: _t, toneMapped: false }));
      S.rotation.set(Math.PI / 2, 0, Math.PI / 2), S.position.z = -0.82;
      let w = new tt(new pe(0.32, 0.032, 6, 24), new gt({ color: "#ffffff", transparent: true, opacity: 0.85, depthWrite: false, blending: _t,
 toneMapped: false })), A = new tt(new pe(0.26, 0.024, 6, 22), new gt({ color: "#ffd86b", transparent: true, opacity: 0.78, depthWrite: false,
 blending: _t, toneMapped: false }));
      A.visible = false;
      let L = new bt();
      L.visible = false;
      let B = ie("#d8e4dc", 0.65, 0.28), O = new tt(new le(0.036, 0.018, 1.32, 8), B);
      O.rotation.x = Math.PI / 2, O.position.z = -0.18;
      let N = new tt(new je(0.12, 0.44, 6), jt("#52ffb8", 3.2));
      N.rotation.x = Math.PI / 2, N.position.z = 0.44, L.add(O, N);
      let z = new tt(new Qt(1.85, 1.85), new gt({ map: this.vfxTex.slash, transparent: true, opacity: 0.94, depthWrite: false, side: Ut, blending: _t,
 toneMapped: false }));
      z.rotation.set(-Math.PI / 2, 0, -Math.PI / 2);
      let H = new tt(new Qt(1.52, 1.52), new gt({ map: this.vfxTex.slash, color: "#ffffff", transparent: true, opacity: 0.84, depthWrite: false,
 side: Ut, blending: _t, toneMapped: false }));
      H.rotation.set(-Math.PI / 2, 0, -Math.PI / 2), H.position.y = 0.015, H.visible = false;
      let Z = new bt();
      Z.visible = false;
      let lt = jt("#5ceeff", 3, false), ht = jt("#ffd86b", 2.8, false), ut = new tt(new je(0.24, 0.68, 6), lt);
      ut.rotation.x = Math.PI / 2, ut.position.set(0, 0.08, 0.34);
      let dt = new tt(new je(0.18, 0.52, 5), lt);
      dt.rotation.x = Math.PI / 2 + 0.24, dt.position.set(0, -0.08, 0.28);
      let Pt = new tt(new je(0.065, 0.58, 5), ht);
      Pt.rotation.set(-1.15, 0, 0.34), Pt.position.set(-0.16, 0.22, -0.05);
      let mt = new tt(new je(0.065, 0.58, 5), ht);
      mt.rotation.set(-1.15, 0, -0.34), mt.position.set(0.16, 0.22, -0.05), Z.add(ut, dt, Pt, mt);
      let Tt = [];
      for (let P = 0; P < 4; P++) {
        let X = new tt(new ke(0.18 - P * 0.025, 0), P % 2 === 0 ? lt : ht);
        Z.add(X), Tt.push(X);
      }
      let V = new tt(new ke(0.34, 0), new gt({ color: "#ff3864", wireframe: true, transparent: true, opacity: 0.85, depthWrite: false, blending: _t,
 toneMapped: false }));
      V.visible = false, x.add(M, u, S, w, A, L, z, H, Z, V), x.userData = { core: M, tail: u, ribbon: S, corona: w, coronaB: A, lanceGroup: L,
 lanceTip: N, waveArc: z, waveCoreArc: H, dragonGroup: Z, mDragBody: lt, dragonSegs: Tt, hostileCage: V }, this.vfxRoot.add(x), this.projPool.push(x);
    }
    for (let x = 0; x < this.projPool.length; x++) {
      let M = this.projPool[x], u = _[x];
      if (!u) {
        M.visible = false;
        continue;
      }
      M.visible = true;
      let S = u.kind === "seeker", w = S && !n ? Math.sin(e * 24 + x * 1.9) * 0.14 : 0;
      M.position.set(u.x, 0.86 + (S && !n ? Math.cos(e * 20 + x) * 0.08 : 0), u.y), M.rotation.y = Math.atan2(u.vx || 0, u.vy || 1e-3) + w;
      let { core: A, tail: L, ribbon: B, corona: O, coronaB: N, lanceGroup: z, lanceTip: H, waveArc: Z, waveCoreArc: lt, dragonGroup: ht, mDragBody: ut,
 dragonSegs: dt, hostileCage: Pt } = M.userData, mt = u.kind === "supernova", Tt = u.kind === "dragonwave", V = u.kind === "cryocomet", P = u.kind === "lance",
 X = u.kind === "wave" || Tt, Q = u.kind === "revolver" || u.kind === "fan", et = u.kind === "bolt", W = !!u.hostile, Y = Tt ? 2.15 : mt ? 2.1 : V ? 1.85 : Math.max(0.78,
 (u.radius || 0.25) * 2.85);
      if (M.scale.setScalar(Y), Z.visible = X, lt.visible = X, ht.visible = Tt, z.visible = P, Pt.visible = W, O.visible = mt || V || S || et || Tt || W,
 N.visible = mt || et || V, B.visible = !X && !W, A.visible = !X && !P, L.visible = !X, X) {
        if (Z.material.color.set(u.color), Tt) {
          ut.emissive.set(u.color || "#00f5d4");
          for (let E = 0; E < dt.length; E++) {
            let G = -0.28 - E * 0.32;
            dt[E].position.set(Math.sin(e * 22 - E * 1.1 + x) * 0.16, Math.cos(e * 22 - E * 1.1 + x) * 0.1, G), dt[E].rotation.z = e * 12 + E;
          }
          O.rotation.set(Math.PI / 2, 0, e * 10), O.material.color.set("#ffd86b");
        }
      } else P ? (H.material.emissive.set(u.color || "#2dffb5"), z.rotation.z = e * 16, L.scale.set(0.82, 1.65, 0.82), L.material.color.set(u.color || "#2dffb5"),
 B.scale.set(1.45, 0.9, 1), B.material.color.set(u.color || "#2dffb5")) : (A.scale.set(Q ? 0.48 : V ? 0.78 : W ? 0.95 : 1, Q ? 0.48 : V ? 0.78 : W ? 0.95 : 1,
 V ? 2.95 : Q ? 2.45 : 1.1), L.scale.set(Q ? 0.52 : V ? 1.15 : 1, V ? 2.35 : Q ? 1.95 : 1.1, Q ? 0.52 : V ? 1.15 : 1), A.rotation.z = e * (V ? 16 : 10),
 A.material.emissive.set(W ? "#1a0612" : V ? "#e0fdff" : u.color), L.material.color.set(u.color), B.visible && (B.scale.set(Q ? 1.85 : V ? 1.65 : 1.25,
 Q ? 0.65 : 1, 1), B.material.color.set(u.color)), Pt.visible && (Pt.rotation.set(e * 9 + x, -e * 7, 0), Pt.material.color.set(u.color || "#ff4a68")),
 O.visible && (O.rotation.set(e * 7 + x, e * 5, 0), O.material.color.set(mt || V ? "#ffffff" : u.color)), N.visible && (N.rotation.set(-e * 8,
 e * 6 + 1.1, Math.PI / 2), N.material.color.set(et ? "#ffd86b" : u.color)));
    }
    let f = t.particles || [], p = Math.min(420, f.length);
    for (let x = 0; x < p; x++) {
      let M = f[x], u = M.x, S = M.z ?? 0.72 + Math.sin(M.life * 9) * 0.22, w = M.y, A = M.vx || 0, L = M.vz || 0, B = M.vy || 0, O = Math.hypot(A,
 L, B), N = Math.max(0.18, Math.min(1, M.life / (M.maxLife || 0.5))), z = Math.max(0.32, M.size * 0.28) * N;
      this.dummy.position.set(u, S, w), !n && O > 0.15 ? (this.dummy.lookAt(u + A, S + L, w + B), this.dummy.scale.set(z * 0.68, z * 0.68, z * Math.min(3.3,
 1 + O * 0.24))) : (this.dummy.rotation.set(e * 6 + x, e * 4, 0), this.dummy.scale.setScalar(z)), this.dummy.updateMatrix(), this.sparks.setMatrixAt(x,
 this.dummy.matrix), this.tmpColor.set(M.color), this.sparks.setColorAt(x, this.tmpColor);
    }
    let b = n ? 0 : 34, T = s.zone === "town" ? "#ffbe66" : s.theme.torchColor || "#38e8ff", v = s.zone === "town" ? "#38e8ff" : s.theme.accent || "#a86bff";
    for (let x = 0; x < b; x++) {
      let M = p + x, u = x * 17.371, S = ((e * (0.09 + x % 5 * 0.022) + u) % 1 + 1) % 1, w = Math.sin(u * 1.9 + e * 0.28) * 8.5, A = Math.cos(u * 2.3 + e * 0.24) * 7.5,
 L = 0.25 + S * 3.3, B = Math.sin(S * Math.PI) * (0.28 + x % 3 * 0.11);
      this.dummy.position.set(this.camX + w, L, this.camZ + A), this.dummy.rotation.set(e * 1.5 + x, e * 1.1, 0), this.dummy.scale.setScalar(Math.max(0.01,
 B)), this.dummy.updateMatrix(), this.sparks.setMatrixAt(M, this.dummy.matrix), this.tmpColor.set(x % 3 === 0 ? v : T), this.sparks.setColorAt(M,
 this.tmpColor);
    }
    let C = !n && s.zone === "town" ? 28 : 0;
    for (let x = 0; x < C; x++) {
      let M = p + b + x, u = x * 23.917, S = ((e * (1.55 + x % 4 * 0.22) + u) % 1 + 1) % 1, w = Math.sin(u * 3.1) * 9.8 - S * 1.1, A = Math.cos(u * 2.7) * 8.6 + S * 0.6,
 L = 5.4 - S * 5.2;
      this.dummy.position.set(this.camX + w, L, this.camZ + A), this.dummy.rotation.set(0.12, 0, -0.22), this.dummy.scale.set(0.11, 2.65, 0.11),
 this.dummy.updateMatrix(), this.sparks.setMatrixAt(M, this.dummy.matrix), this.tmpColor.set(x % 4 === 0 ? "#72e8ff" : "#4a6899"), this.sparks.setColorAt(M,
 this.tmpColor);
    }
    this.sparks.count = p + b + C, this.sparks.instanceMatrix.needsUpdate = true, this.sparks.instanceColor && (this.sparks.instanceColor.needsUpdate = true);
  }
  drawDiegeticOverlay(t, e, n, s, r = 0.016, a = false, { mapExpanded: o = false, targetId: c = null, hoveredLabelKey: l = null } = {}) {
    let h = this.octx, d = this.width, m = this.height;
    this.minimapRect = null, this.labelRects = [], h.save(), h.setTransform(this.dpr, 0, 0, this.dpr, 0, 0), h.clearRect(0, 0, d, m);
    let g = t.player.hp / Math.max(1, t.stats.maxHp), y = g < 0.32 ? (1 - g / 0.32) * (a ? 0.28 : 0.24 + 0.12 * Math.sin(s * 7.5)) : 0, _ = h.createRadialGradient(d * 0.5,
 m * 0.48, Math.min(d, m) * 0.34, d * 0.5, m * 0.5, Math.max(d, m) * 0.75);
    _.addColorStop(0, "rgba(0, 0, 0, 0)"), y > 0.01 ? (_.addColorStop(0.76, `rgba(92, 6, 22, ${(y * 0.48).toFixed(3)})`), _.addColorStop(1, `rgba(48, 3, 12, ${(0.58 + y * 0.32).toFixed(3)})`)) : _.addColorStop(1,
 "rgba(2, 3, 8, 0.58)"), h.fillStyle = _, h.fillRect(0, 0, d, m);
    for (let f of e) {
      let p = this.projectToScreen(f.wx, f.wy, f.wz);
      if (!(!p.visible || p.x < -80 || p.x > d + 80 || p.y < 14 || p.y > m - 20)) {
        if (f.kind === "monster") {
          let b = f.m, T = b.id === c, v = b.rank >= 3 ? 78 : b.rank === 2 ? 54 : 38, C = b.rank >= 3 ? 6.5 : 4.8, x = p.x - v * 0.5, M = p.y,
 u = Math.max(0, Math.min(1, b.hp / b.maxHp)), S = this.hpTrails.get(b.id) ?? u, w = S > u ? Math.max(u, S - r * 0.9) : u;
          if (this.hpTrails.set(b.id, w), T) {
            let A = this.projectToScreen(b.x, 0.08, b.y);
            if (A.visible) {
              let L = b.rank >= 3 ? 34 : b.rank === 2 ? 25 : 19, B = L * 0.52;
              h.save(), h.strokeStyle = "#ffd86b", h.lineWidth = 1.8, h.setLineDash([6, 4]), h.beginPath(), h.ellipse(A.x, A.y, L, B, 0, 0, Math.PI * 2),
 h.stroke(), h.restore();
            }
          }
          if (h.fillStyle = "rgba(6, 6, 12, 0.92)", h.fillRect(x - 1.5, M - 1.5, v + 3, C + 3), h.strokeStyle = T ? "#ffd86b" : b.rank >= 2 ? "rgba(218, 174, 92, 0.78)" : "rgba(120, 95, 65, 0.55)",
 h.lineWidth = T ? 1.8 : 1, h.strokeRect(x - 1.5, M - 1.5, v + 3, C + 3), w > u + 4e-3 && (h.fillStyle = "#fff1c4", h.fillRect(x, M, v * w, C)),
 h.fillStyle = b.rank >= 3 ? "#ff6a29" : b.rank === 2 ? "#e8b948" : "#cf2945", h.fillRect(x, M, v * u, C), b.shield > 0) {
            let A = Math.min(1, b.shield / Math.max(1, b.maxHp * 0.4));
            h.fillStyle = "#4ef2ff", h.fillRect(x, M - 2.2, v * A, 1.8);
          }
          if (b.hexStacks > 0) {
            h.fillStyle = "#c87eff";
            for (let A = 0; A < b.hexStacks; A++) h.fillRect(p.x - 8 + A * 6, M - 6.5, 4, 4);
          }
          if (T && b.rank === 2 && b.affixes?.length) {
            h.font = '700 9.5px "Barlow", system-ui, sans-serif', h.textAlign = "center", h.lineWidth = 2.5, h.strokeStyle = "rgba(4, 4, 8, 0.92)";
            let A = b.affixes.join(" · ").toUpperCase();
            h.strokeText(A, p.x, M - 8), h.fillStyle = "#ffe082", h.fillText(A, p.x, M - 8);
          }
        } else if (f.kind === "loot") {
          let b = !!(f.highlight || l && f.key === l);
          h.font = '700 10.5px "DM Sans", system-ui, sans-serif', h.textAlign = "center";
          let T = h.measureText(f.text).width + 18, v = Math.max(8, Math.min(d - T - 8, p.x - T * 0.5)), C = Math.max(52, Math.min(m - 125, p.y - 10)),
 x = v + T * 0.5;
          h.fillStyle = b ? "rgba(22, 18, 28, 0.96)" : "rgba(8, 8, 14, 0.93)", h.fillRect(v, C, T, 18), h.strokeStyle = b ? "#ffd86b" : f.color,
 h.lineWidth = b ? 1.8 : 1.1, h.strokeRect(v, C, T, 18), h.fillStyle = b ? "#fff6dc" : f.color, h.fillText(f.text, x, C + 12.5), f.key && this.labelRects.push({
 key: f.key, kind: f.kind, id: f.id, wx: f.wx, wz: f.wz, x: v, y: C, w: T, h: 18 });
        } else if (f.kind === "station" || f.kind === "prop") {
          let b = !!(f.highlight || l && f.key === l);
          h.font = '800 11px "Barlow", system-ui, sans-serif', h.textAlign = "center";
          let T = h.measureText(f.title).width + 24, v = 0;
          f.sub && (h.font = '600 9.5px "DM Sans", system-ui, sans-serif', v = h.measureText(f.sub).width + 20);
          let C = Math.max(T, v), x = f.sub ? 31 : 20, M = Math.max(8, Math.min(d - C - 8, p.x - C * 0.5)), u = Math.max(52, Math.min(m - x - 108,
 p.y - x)), S = M + C * 0.5;
          h.fillStyle = b ? "rgba(22, 18, 28, 0.95)" : "rgba(10, 10, 17, 0.88)", h.fillRect(M, u, C, x), h.strokeStyle = b ? "#f5cb5c" : f.color + "aa",
 h.lineWidth = b ? 1.6 : 1.1, h.strokeRect(M, u, C, x), h.fillStyle = b ? "#f5cb5c" : f.color, h.fillRect(M - 2, u + x * 0.5 - 2, 4, 4), h.fillRect(M + C - 2,
 u + x * 0.5 - 2, 4, 4), h.font = '800 11px "Barlow", system-ui, sans-serif', h.fillStyle = "#f6efe0", h.fillText(f.title, S, u + 13), f.sub && (h.font = '600 9.5px "DM Sans", system-ui, sans-serif',
 h.fillStyle = b ? "#ffd86b" : "#b7bfd4", h.fillText(f.sub, S, u + 25)), f.key && this.labelRects.push({ key: f.key, kind: f.kind, id: f.id,
 wx: f.wx, wz: f.wz, x: M, y: u, w: C, h: x });
        }
      }
    }
    for (let f of t.texts) {
      let p = 1 - f.life / f.maxLife, b = this.projectToScreen(f.x, 1.85 + p * 0.92, f.y);
      if (!b.visible) continue;
      let T = f.big && f.text.endsWith("!"), v = !a && f.big && p < 0.22 ? 1 + Math.sin(p / 0.22 * Math.PI) * 0.36 : 1;
      h.save(), h.translate(b.x, b.y), v !== 1 && h.scale(v, v), h.globalAlpha = Math.max(0, Math.min(1, f.life / (f.maxLife * 0.45))), T && (h.fillStyle = "rgba(255, 224, 115, 0.32)",
 h.beginPath(), h.moveTo(0, -13), h.lineTo(4, -3), h.lineTo(18, 0), h.lineTo(4, 3), h.lineTo(0, 13), h.lineTo(-4, 3), h.lineTo(-18, 0), h.lineTo(-4,
 -3), h.closePath(), h.fill()), h.font = f.big ? '800 15px "Barlow", system-ui, sans-serif' : '700 12px "Barlow", system-ui, sans-serif', h.textAlign = "center",
 h.lineWidth = 3, h.strokeStyle = "rgba(4, 4, 8, 0.92)", h.strokeText(f.text, 0, 0), h.fillStyle = f.color, h.fillText(f.text, 0, 0), h.restore();
    }
    o ? this.drawExpandedAutomap(h, t, d, m, s) : n && d >= 520 && m >= 420 && this.drawAutomap(h, t, d, s), h.restore();
  }
  drawAutomap(t, e, n) {
    let s = e.world, r = Math.min(154, Math.floor(n * 0.17)), a = Math.max(2, Math.min(4, Math.floor(r / Math.max(s.width, s.height)))), o = s.width * a,
 c = s.height * a, l = n - o - 16, h = 56;
    this.minimapRect = { x: l - 6, y: h - 6, w: o + 12, h: c + 12 }, t.save(), t.fillStyle = "rgba(8, 9, 15, 0.88)", t.strokeStyle = "rgba(208, 162, 86, 0.68)",
 t.lineWidth = 1.5, t.fillRect(l - 6, h - 6, o + 12, c + 12), t.strokeRect(l - 6, h - 6, o + 12, c + 12), t.strokeStyle = "rgba(208, 162, 86, 0.25)",
 t.lineWidth = 1, t.strokeRect(l - 3, h - 3, o + 6, c + 6);
    for (let d = 0; d < s.height; d++) for (let m = 0; m < s.width; m++) !s.explored[d][m] || s.tiles[d][m] === 0 || (t.fillStyle = s.tiles[d][m] === 3 ? "#cf9f52" : s.tiles[d][m] === 2 ? "#3e4462" : "#252a3d",
 t.fillRect(l + m * a, h + d * a, a, a));
    for (let d of s.props) d.opened || d.kind === "barrel" || s.explored[Math.floor(d.y)]?.[Math.floor(d.x)] && (t.fillStyle = d.kind === "shrine" ? "#c266ff" : "#ffd147",
 t.fillRect(l + d.x * a - 1.5, h + d.y * a - 1.5, 3, 3));
    for (let d of s.monsters) d.hp <= 0 || s.explored[Math.floor(d.y)]?.[Math.floor(d.x)] && (t.fillStyle = d.rank >= 3 ? "#ff7726" : d.rank === 2 ? "#ffd147" : "#e43850",
 t.fillRect(l + d.x * a - 1.5, h + d.y * a - 1.5, 3, 3));
    for (let d of s.stations) s.zone === "dungeon" && !s.explored[Math.floor(d.y)]?.[Math.floor(d.x)] || (t.fillStyle = d.color, t.fillRect(l + d.x * a - 2.5,
 h + d.y * a - 2.5, 5, 5));
    t.fillStyle = "#ffffff", t.fillRect(l + e.player.x * a - 2.5, h + e.player.y * a - 2.5, 5, 5), t.restore();
  }
  drawExpandedAutomap(t, e, n, s) {
    let r = e.world, a = Math.max(220, Math.min(540, n - 36)), o = Math.max(150, Math.min(360, s - 170)), c = Math.max(2.5, Math.min(9, Math.min(a / r.width,
 o / r.height))), l = r.width * c, h = r.height * c, d = Math.round((n - l) * 0.5), m = Math.round(Math.max(54, (s - h - 74) * 0.5));
    this.minimapRect = { x: d - 14, y: m - 30, w: l + 28, h: h + 54 }, t.save(), t.fillStyle = "rgba(7, 8, 15, 0.86)", t.strokeStyle = "rgba(224, 179, 98, 0.85)",
 t.lineWidth = 1.8, t.fillRect(d - 14, m - 30, l + 28, h + 54), t.strokeRect(d - 14, m - 30, l + 28, h + 54), t.font = '800 11px "Barlow", system-ui, sans-serif',
 t.textAlign = "left", t.fillStyle = "#f5dc9c";
    let g = r.zone === "town" ? "BASTION SANCTUM · TACTICAL AUTOMAP" : `FLOOR ${r.floor} · ${r.theme.name.toUpperCase()}`;
    t.fillText(g, d - 4, m - 12), t.textAlign = "right", t.fillStyle = "#a8b4cf", t.font = '700 10px "Barlow", system-ui, sans-serif', t.fillText("[TAB / TAP] CLOSE",
 d + l + 4, m - 12);
    for (let p = 0; p < r.height; p++) for (let b = 0; b < r.width; b++) {
      if (!r.explored[p][b]) continue;
      let T = r.tiles[p][b];
      if (T === 0) {
        (p + 1 < r.height && r.tiles[p + 1][b] > 0 || p - 1 >= 0 && r.tiles[p - 1][b] > 0 || b + 1 < r.width && r.tiles[p][b + 1] > 0 || b - 1 >= 0 && r.tiles[p][b - 1] > 0) && (t.fillStyle = "#5a6486",
 t.fillRect(d + b * c, m + p * c, Math.max(1.5, c * 0.85), Math.max(1.5, c * 0.85)));
        continue;
      }
      t.fillStyle = T === 3 ? "#d4a353" : T === 2 ? "#3d4568" : "#23293e", t.fillRect(d + b * c, m + p * c, c + 0.4, c + 0.4);
    }
    for (let p of r.props) p.opened || p.kind === "barrel" || r.explored[Math.floor(p.y)]?.[Math.floor(p.x)] && (t.fillStyle = p.kind === "shrine" ? "#d480ff" : "#ffd147",
 t.fillRect(d + p.x * c - 3, m + p.y * c - 3, 6, 6));
    for (let p of r.groundLoot) p.kind === "item" && (r.zone === "dungeon" && !r.explored[Math.floor(p.y)]?.[Math.floor(p.x)] || (t.fillStyle = Mc[p.item.rarity]?.color || "#38e8ff",
 t.beginPath(), t.arc(d + p.x * c, m + p.y * c, 3.2, 0, Math.PI * 2), t.fill()));
    for (let p of r.monsters) {
      if (p.hp <= 0 || !r.explored[Math.floor(p.y)]?.[Math.floor(p.x)]) continue;
      let b = d + p.x * c, T = m + p.y * c;
      t.fillStyle = p.rank >= 3 ? "#ff6a29" : p.rank === 2 ? "#ffd147" : "#eb3b55";
      let v = p.rank >= 3 ? 5 : p.rank === 2 ? 3.5 : 2.3;
      t.beginPath(), t.arc(b, T, v, 0, Math.PI * 2), t.fill();
    }
    for (let p of r.stations) r.zone === "dungeon" && !r.explored[Math.floor(p.y)]?.[Math.floor(p.x)] || (t.fillStyle = p.color, t.strokeStyle = "#ffffff",
 t.lineWidth = 1, t.fillRect(d + p.x * c - 4, m + p.y * c - 4, 8, 8), t.strokeRect(d + p.x * c - 4, m + p.y * c - 4, 8, 8));
    let y = d + e.player.x * c, _ = m + e.player.y * c, f = Math.atan2(e.player.facingY || 0, e.player.facingX || 1);
    t.save(), t.translate(y, _), t.rotate(f), t.fillStyle = "#38f2ff", t.strokeStyle = "#04050a", t.lineWidth = 1.4, t.beginPath(), t.moveTo(6.5,
 0), t.lineTo(-4.5, 4.2), t.lineTo(-2.5, 0), t.lineTo(-4.5, -4.2), t.closePath(), t.fill(), t.stroke(), t.restore(), t.font = '600 9.5px "DM Sans", system-ui, sans-serif',
 t.textAlign = "center", t.fillStyle = "#b9c2db", t.fillText("▲ You   ■ Stairs/Portal   ● Boss/Elite   ◆ Shrine/Cache   • Loot", d + l * 0.5,
 m + h + 16), t.restore();
  }
};
export { Nu as SanctumRenderer3D };
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
